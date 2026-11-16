use image::{DynamicImage, ImageFormat, Rgb, RgbImage, Rgba, RgbaImage};
use onefolio_image_core::{
    decode_bytes, process, shooting_time, ProcessingOptions, MAX_FILE_BYTES,
};
use serde::Deserialize;
use serde_json::{json, Value};
use sha2::{Digest, Sha256};
use std::{
    env, fs,
    io::{self, BufRead, Cursor, Write},
    path::{Path, PathBuf},
    time::Instant,
};

#[derive(Deserialize)]
struct Job {
    id: String,
    source: PathBuf,
    options: Value,
    watermark: Option<PathBuf>,
    save: Option<PathBuf>,
}

fn usage() -> (f64, u64) {
    #[cfg(unix)]
    {
        let mut value = std::mem::MaybeUninit::<libc::rusage>::zeroed();
        // getrusage initializes the supplied structure on success.
        if unsafe { libc::getrusage(libc::RUSAGE_SELF, value.as_mut_ptr()) } == 0 {
            let value = unsafe { value.assume_init() };
            let seconds =
                |time: libc::timeval| time.tv_sec as f64 + time.tv_usec as f64 / 1_000_000.0;
            let peak = value.ru_maxrss as u64;
            return (
                seconds(value.ru_utime) + seconds(value.ru_stime),
                if cfg!(target_os = "macos") {
                    peak
                } else {
                    peak * 1024
                },
            );
        }
    }
    (0.0, 0)
}

fn run(job: Job) -> Value {
    let start = Instant::now();
    let before = usage();
    let result = (|| -> Result<Value, String> {
        if fs::metadata(&job.source).map_err(|e| e.to_string())?.len() > MAX_FILE_BYTES as u64 {
            return Err("图片超过 256 MB。".into());
        }
        let bytes = fs::read(&job.source).map_err(|e| e.to_string())?;
        let watermark = job
            .watermark
            .as_ref()
            .map(fs::read)
            .transpose()
            .map_err(|e| e.to_string())?
            .unwrap_or_default();
        let read_ms = start.elapsed().as_secs_f64() * 1000.0;
        if job.options["operation"] == "info" {
            let image = decode_bytes(&bytes)?;
            let date = shooting_time(&mut Cursor::new(&bytes));
            let elapsed = start.elapsed().as_secs_f64() * 1000.0;
            return Ok(
                json!({"width":image.width(),"height":image.height(),"shootingTime":date,"size":bytes.len(),"elapsedMs":elapsed,"readMs":read_ms}),
            );
        }
        let options: ProcessingOptions =
            serde_json::from_value(job.options).map_err(|e| e.to_string())?;
        let output = process(&bytes, options, &watermark)?;
        let elapsed = start.elapsed().as_secs_f64() * 1000.0;
        let cpu_ms = (usage().0 - before.0) * 1000.0;
        let hash = format!("{:x}", Sha256::digest(&output.bytes));
        let checksum = output.bytes.iter().fold(2166136261u32, |hash, byte| {
            (hash ^ u32::from(*byte)).wrapping_mul(16777619)
        });
        if let Some(path) = job.save {
            fs::write(path, &output.bytes).map_err(|e| e.to_string())?;
        }
        Ok(
            json!({"width":output.width,"height":output.height,"shootingTime":shooting_time(&mut Cursor::new(&bytes)),"size":output.bytes.len(),"sha256":hash,"fnv1a":format!("{checksum:08x}"),"elapsedMs":elapsed,"readMs":read_ms,"cpuMs":cpu_ms}),
        )
    })();
    match result {
        Ok(mut result) => {
            result["id"] = json!(job.id);
            result["peakRssBytes"] = json!(usage().1);
            result
        }
        Err(error) => {
            json!({"id":job.id,"error":error,"elapsedMs":start.elapsed().as_secs_f64()*1000.0,"peakRssBytes":usage().1})
        }
    }
}

fn fixture_image(width: u32, height: u32, seed: u32) -> DynamicImage {
    let mut state = seed + 1;
    let pixels = RgbImage::from_fn(width, height, |x, y| {
        state = state.wrapping_mul(1664525).wrapping_add(1013904223);
        let noise = (state >> 24) as u8;
        Rgb([
            ((x * 255 / width + u32::from(noise) / 3) % 256) as u8,
            ((y * 255 / height + u32::from(noise) / 2) % 256) as u8,
            ((x / 11 + y / 7 + u32::from(noise)) % 256) as u8,
        ])
    });
    DynamicImage::ImageRgb8(pixels)
}

fn add_exif(jpeg: &[u8]) -> Vec<u8> {
    // Little-endian TIFF IFD0 with Orientation=6 and DateTimeOriginal.
    let mut tiff = b"II\x2a\0\x08\0\0\0".to_vec();
    tiff.extend_from_slice(&2u16.to_le_bytes());
    tiff.extend_from_slice(&[0x12, 0x01, 3, 0, 1, 0, 0, 0, 6, 0, 0, 0]);
    tiff.extend_from_slice(&[0x03, 0x90, 2, 0, 20, 0, 0, 0, 38, 0, 0, 0]);
    tiff.extend_from_slice(&[0, 0, 0, 0]);
    tiff.extend_from_slice(b"2026:11:10 08:30:00\0");
    let payload = [b"Exif\0\0".as_slice(), &tiff].concat();
    let mut result = jpeg[..2].to_vec();
    result.extend_from_slice(&[0xff, 0xe1]);
    result.extend_from_slice(&((payload.len() + 2) as u16).to_be_bytes());
    result.extend_from_slice(&payload);
    result.extend_from_slice(&jpeg[2..]);
    result
}

fn fixtures(directory: &Path) -> Result<(), Box<dyn std::error::Error>> {
    fs::create_dir_all(directory)?;
    let mut manifest = Vec::new();
    let definitions = [
        ("small-jpeg", 960, 640, ImageFormat::Jpeg, "jpg", 0),
        ("small-jpeg-2", 960, 640, ImageFormat::Jpeg, "jpg", 1),
        ("small-jpeg-3", 960, 640, ImageFormat::Jpeg, "jpg", 2),
        ("small-png", 960, 640, ImageFormat::Png, "png", 3),
        ("medium-jpeg", 3000, 2000, ImageFormat::Jpeg, "jpg", 4),
        ("medium-jpeg-2", 3000, 2000, ImageFormat::Jpeg, "jpg", 5),
        ("large-jpeg", 6000, 4000, ImageFormat::Jpeg, "jpg", 6),
        ("large-png", 6000, 4000, ImageFormat::Png, "png", 7),
        ("huge-jpeg", 8000, 6000, ImageFormat::Jpeg, "jpg", 8),
        ("wide-jpeg", 12000, 2000, ImageFormat::Jpeg, "jpg", 9),
        ("small-tiff", 960, 640, ImageFormat::Tiff, "tiff", 10),
        ("small-bmp", 960, 640, ImageFormat::Bmp, "bmp", 11),
        ("small-gif", 320, 240, ImageFormat::Gif, "gif", 12),
        ("small-webp", 960, 640, ImageFormat::WebP, "webp", 13),
        ("over-dimension", 18001, 1, ImageFormat::Png, "png", 14),
    ];
    for (name, width, height, format, extension, seed) in definitions {
        let image = fixture_image(width, height, seed);
        let path = directory.join(format!("{name}.{extension}"));
        image.save_with_format(&path, format)?;
        let bytes = fs::read(&path)?;
        manifest.push(json!({"id":name,"path":path,"width":width,"height":height,"bytes":bytes.len(),"sha256":format!("{:x}",Sha256::digest(&bytes))}));
    }
    let alpha =
        DynamicImage::ImageRgba8(RgbaImage::from_pixel(120, 80, Rgba([255, 255, 255, 192])));
    alpha.save(directory.join("watermark.png"))?;
    let oriented = add_exif(&onefolio_image_core::jpeg_bytes(
        &fixture_image(640, 480, 20),
        90,
    )?);
    fs::write(directory.join("oriented.jpg"), &oriented)?;
    manifest.push(json!({"id":"oriented","path":directory.join("oriented.jpg"),"width":480,"height":640,"bytes":oriented.len(),"sha256":format!("{:x}",Sha256::digest(&oriented))}));
    fs::write(directory.join("broken.png"), b"invalid image")?;
    fs::File::create(directory.join("oversized.png"))?.set_len(MAX_FILE_BYTES as u64 + 1)?;
    fs::write(
        directory.join("fixtures.json"),
        serde_json::to_vec_pretty(&manifest)?,
    )?;
    println!(
        "{}",
        json!({"fixtures":manifest.len(),"directory":directory})
    );
    Ok(())
}

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let args: Vec<String> = env::args().collect();
    if args.get(1).map(String::as_str) == Some("--compare") {
        let left = decode_bytes(&fs::read(args.get(2).ok_or("缺少原生输出")?)?)?.to_rgb8();
        let right = decode_bytes(&fs::read(args.get(3).ok_or("缺少 WASM 输出")?)?)?.to_rgb8();
        if left.dimensions() != right.dimensions() {
            return Err("输出尺寸不一致".into());
        }
        let mut absolute = 0u64;
        let mut squared = 0u64;
        let mut different = 0u64;
        let mut maximum = 0u8;
        for (left, right) in left.as_raw().iter().zip(right.as_raw()) {
            let difference = left.abs_diff(*right);
            absolute += u64::from(difference);
            squared += u64::from(difference) * u64::from(difference);
            if difference != 0 {
                different += 1;
            }
            maximum = maximum.max(difference);
        }
        let channels = left.as_raw().len() as f64;
        let mse = squared as f64 / channels;
        let psnr = if mse == 0.0 {
            120.0
        } else {
            10.0 * (255.0 * 255.0 / mse).log10()
        };
        println!(
            "{}",
            json!({"meanAbsoluteError":absolute as f64/channels,"maximumChannelError":maximum,"differentChannels":different,"totalChannels":left.as_raw().len(),"psnrDb":psnr,"identicalPixels":different==0})
        );
        return Ok(());
    }
    if args.get(1).map(String::as_str) == Some("--fixtures") {
        return fixtures(Path::new(args.get(2).ok_or("缺少样图目录")?));
    }
    let stdin = io::stdin();
    let mut output = io::stdout().lock();
    for line in stdin.lock().lines() {
        let result = match serde_json::from_str::<Job>(&line?) {
            Ok(job) => run(job),
            Err(error) => json!({"error":error.to_string()}),
        };
        writeln!(output, "{result}")?;
        output.flush()?;
    }
    Ok(())
}
