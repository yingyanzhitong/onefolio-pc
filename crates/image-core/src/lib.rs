use image::{codecs::jpeg::JpegEncoder, DynamicImage, ImageDecoder, ImageReader};
use serde::Deserialize;
use std::io::{BufRead, Cursor, Seek};

pub const MAX_FILE_BYTES: usize = 256 * 1024 * 1024;

pub fn decode<R: BufRead + Seek>(mut reader: ImageReader<R>) -> Result<DynamicImage, String> {
    reader = reader.with_guessed_format().map_err(|e| e.to_string())?;
    let mut limits = image::Limits::default();
    limits.max_image_width = Some(18000);
    limits.max_image_height = Some(18000);
    limits.max_alloc = Some(512 * 1024 * 1024);
    reader.limits(limits);
    let mut decoder = reader
        .into_decoder()
        .map_err(|e| format!("无法解码图片：{e}"))?;
    let orientation = decoder.orientation().map_err(|e| e.to_string())?;
    let mut image = DynamicImage::from_decoder(decoder).map_err(|e| e.to_string())?;
    image.apply_orientation(orientation);
    Ok(image)
}

pub fn decode_bytes(bytes: &[u8]) -> Result<DynamicImage, String> {
    if bytes.len() > MAX_FILE_BYTES {
        return Err("图片超过 256 MB。".into());
    }
    decode(ImageReader::new(Cursor::new(bytes)))
}

pub fn shooting_time<R: BufRead + Seek>(reader: &mut R) -> String {
    let Ok(exif) = exif::Reader::new().read_from_container(reader) else {
        return String::new();
    };
    exif.get_field(exif::Tag::DateTimeOriginal, exif::In::PRIMARY)
        .map(|field| field.display_value().to_string())
        .unwrap_or_default()
}

pub fn jpeg_bytes(image: &DynamicImage, quality: u8) -> Result<Vec<u8>, String> {
    let mut bytes = Vec::new();
    JpegEncoder::new_with_quality(&mut bytes, quality)
        .encode_image(&image.to_rgb8())
        .map_err(|e| e.to_string())?;
    Ok(bytes)
}

pub struct EncodedImage {
    pub bytes: Vec<u8>,
    pub width: u32,
    pub height: u32,
    pub compressed: bool,
}

impl EncodedImage {
    fn new(image: &DynamicImage, bytes: Vec<u8>, compressed: bool) -> Self {
        Self {
            bytes,
            width: image.width(),
            height: image.height(),
            compressed,
        }
    }
}

pub fn compress(mut image: DynamicImage, target_mb: f64) -> Result<EncodedImage, String> {
    if !target_mb.is_finite() || !(0.01..=256.0).contains(&target_mb) {
        return Err("目标大小需为 0.01–256 MB。".into());
    }
    let target = (target_mb * 1024.0 * 1024.0) as usize;
    for _ in 0..8 {
        for quality in [95, 90, 85, 80, 70, 60, 45] {
            let bytes = jpeg_bytes(&image, quality)?;
            if bytes.len() <= target {
                return Ok(EncodedImage::new(&image, bytes, true));
            }
        }
        if image.width() < 128 || image.height() < 128 {
            break;
        }
        image = image.resize(
            (image.width() * 3 / 4).max(1),
            (image.height() * 3 / 4).max(1),
            image::imageops::FilterType::Lanczos3,
        );
    }
    Err("无法压缩至指定大小，请提高目标大小。".into())
}

pub fn resize_for_upload(
    image: DynamicImage,
    short_side: u32,
    quality: u8,
) -> Result<EncodedImage, String> {
    if !(128..=18000).contains(&short_side) || !(1..=100).contains(&quality) {
        return Err("图片尺寸或质量不在有效范围内。".into());
    }
    let shorter_side = image.width().min(image.height());
    let resized;
    let output = if shorter_side > short_side {
        let ratio = f64::from(short_side) / f64::from(shorter_side);
        resized = image.resize(
            (f64::from(image.width()) * ratio).round() as u32,
            (f64::from(image.height()) * ratio).round() as u32,
            image::imageops::FilterType::Lanczos3,
        );
        &resized
    } else {
        &image
    };
    let bytes = jpeg_bytes(output, quality)?;
    if bytes.len() > 30 * 1024 * 1024 {
        return compress(image, 30.0);
    }
    Ok(EncodedImage::new(output, bytes, false))
}

pub fn thumbnail(image: DynamicImage) -> Result<EncodedImage, String> {
    let image = image.thumbnail(480, 480);
    Ok(EncodedImage::new(&image, jpeg_bytes(&image, 75)?, false))
}

pub fn render_export(
    mut image: DynamicImage,
    max_dimension: u32,
    quality: u8,
    watermark: Option<&DynamicImage>,
) -> Result<EncodedImage, String> {
    if !(128..=18000).contains(&max_dimension) || !(1..=100).contains(&quality) {
        return Err("尺寸需为 128–18000 px，JPEG 质量需为 1–100。".into());
    }
    if image.width() > max_dimension || image.height() > max_dimension {
        image = image.resize(
            max_dimension,
            max_dimension,
            image::imageops::FilterType::Lanczos3,
        );
    }
    if let Some(original) = watermark {
        let mark = original.thumbnail((image.width() / 3).max(1), (image.height() / 3).max(1));
        let margin = ((image.width().min(image.height()) as f32 * 0.03) as u32).max(4);
        let x = image.width().saturating_sub(mark.width() + margin);
        let y = image.height().saturating_sub(mark.height() + margin);
        image::imageops::overlay(&mut image, &mark, i64::from(x), i64::from(y));
    }
    Ok(EncodedImage::new(
        &image,
        jpeg_bytes(&image, quality)?,
        false,
    ))
}

#[derive(Deserialize)]
#[serde(tag = "operation", rename_all = "camelCase")]
pub enum ProcessingOptions {
    Thumbnail,
    Compress { target_mb: f64 },
    Resize { short_side: u32, quality: u8 },
    Export { max_dimension: u32, quality: u8 },
}

pub fn process(
    bytes: &[u8],
    options: ProcessingOptions,
    watermark: &[u8],
) -> Result<EncodedImage, String> {
    let image = decode_bytes(bytes)?;
    match options {
        ProcessingOptions::Thumbnail => thumbnail(image),
        ProcessingOptions::Compress { target_mb } => compress(image, target_mb),
        ProcessingOptions::Resize {
            short_side,
            quality,
        } => resize_for_upload(image, short_side, quality),
        ProcessingOptions::Export {
            max_dimension,
            quality,
        } => {
            let mark = if watermark.is_empty() {
                None
            } else {
                Some(decode_bytes(watermark)?)
            };
            render_export(image, max_dimension, quality, mark.as_ref())
        }
    }
}

#[cfg(target_arch = "wasm32")]
mod wasm {
    use super::*;
    use serde_json::json;
    use wasm_bindgen::prelude::*;

    #[wasm_bindgen]
    pub struct ImageResult {
        output: EncodedImage,
        shooting_time: String,
    }

    #[wasm_bindgen]
    impl ImageResult {
        pub fn metadata(&self) -> String {
            json!({"width":self.output.width,"height":self.output.height,"size":self.output.bytes.len(),"format":"jpeg","shootingTime":self.shooting_time,"compressed":self.output.compressed}).to_string()
        }

        pub fn take_bytes(&mut self) -> Vec<u8> {
            std::mem::take(&mut self.output.bytes)
        }
    }

    #[wasm_bindgen]
    pub fn image_info(bytes: &[u8]) -> Result<String, JsValue> {
        let image = decode_bytes(bytes).map_err(|e| JsValue::from_str(&e))?;
        Ok(json!({"width":image.width(),"height":image.height(),"size":bytes.len(),"shootingTime":shooting_time(&mut Cursor::new(bytes))}).to_string())
    }

    #[wasm_bindgen]
    pub fn process_image(
        bytes: &[u8],
        options: &str,
        watermark: &[u8],
    ) -> Result<ImageResult, JsValue> {
        let process = || -> Result<ImageResult, String> {
            let options: ProcessingOptions =
                serde_json::from_str(options).map_err(|e| e.to_string())?;
            let output = super::process(bytes, options, watermark)?;
            Ok(ImageResult {
                output,
                shooting_time: shooting_time(&mut Cursor::new(bytes)),
            })
        };
        process().map_err(|e| JsValue::from_str(&e))
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn byte_pipeline_preserves_upload_and_export_dimensions() {
        let image = DynamicImage::ImageRgb8(image::RgbImage::from_pixel(
            640,
            480,
            image::Rgb([40, 80, 120]),
        ));
        let mut bytes = Cursor::new(Vec::new());
        image.write_to(&mut bytes, image::ImageFormat::Png).unwrap();
        let resized = resize_for_upload(decode_bytes(bytes.get_ref()).unwrap(), 160, 90).unwrap();
        assert_eq!((resized.width, resized.height), (213, 160));
        let exported =
            render_export(decode_bytes(bytes.get_ref()).unwrap(), 320, 90, None).unwrap();
        assert_eq!((exported.width, exported.height), (320, 240));
        let thumb = thumbnail(decode_bytes(bytes.get_ref()).unwrap()).unwrap();
        assert_eq!((thumb.width, thumb.height), (480, 360));
        assert!(decode_bytes(b"invalid image").is_err());
        assert!(render_export(image, 127, 90, None).is_err());
    }
}
