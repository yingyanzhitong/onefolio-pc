import {
  o as y,
  k as O,
  s as A,
  Y as I,
  f as w,
  al as M,
  j as W,
  z as k,
  t as X,
  d as L,
  H as B,
  c as N,
  _ as T,
  b,
  r as S,
  e as H,
  Z as R,
  y as d,
  l as z,
  m as Y,
  T as $,
  E as U,
  n as P,
} from "./index-H5P69xwE.js";
const E = {};
E.getData = (t) =>
  new Promise((e, i) => {
    let s = {};
    D(t)
      .then((o) => {
        s.arrayBuffer = o;
        try {
          s.orientation = F(o);
        } catch {
          s.orientation = -1;
        }
        e(s);
      })
      .catch((o) => {
        i(o);
      });
  });
function D(t) {
  let e = null;
  return new Promise((i, s) => {
    if (t.src)
      if (/^data\:/i.test(t.src)) ((e = _(t.src)), i(e));
      else if (/^blob\:/i.test(t.src)) {
        var o = new FileReader();
        ((o.onload = function (h) {
          ((e = h.target.result), i(e));
        }),
          q(t.src, function (h) {
            o.readAsArrayBuffer(h);
          }));
      } else {
        var r = new XMLHttpRequest();
        ((r.onload = function () {
          if (this.status == 200 || this.status === 0) ((e = r.response), i(e));
          else throw "Could not load image";
          r = null;
        }),
          r.open("GET", t.src, !0),
          (r.responseType = "arraybuffer"),
          r.send(null));
      }
    else s("img error");
  });
}
function q(t, e) {
  var i = new XMLHttpRequest();
  (i.open("GET", t, !0),
    (i.responseType = "blob"),
    (i.onload = function (s) {
      (this.status == 200 || this.status === 0) && e(this.response);
    }),
    i.send());
}
function _(t, e) {
  ((e = e || t.match(/^data\:([^\;]+)\;base64,/im)[1] || ""),
    (t = t.replace(/^data\:([^\;]+)\;base64,/gim, "")));
  for (
    var i = atob(t),
      s = i.length % 2 == 0 ? i.length : i.length + 1,
      o = new ArrayBuffer(s),
      r = new Uint16Array(o),
      h = 0;
    h < s;
    h++
  )
    r[h] = i.charCodeAt(h);
  return o;
}
function j(t, e, i) {
  var s = "",
    o;
  for (o = e, i += e; o < i; o++) s += String.fromCharCode(t.getUint8(o));
  return s;
}
function F(t) {
  var e = new DataView(t),
    i = e.byteLength,
    s,
    o,
    r,
    h,
    a,
    c,
    n,
    p,
    l,
    u;
  if (e.getUint8(0) === 255 && e.getUint8(1) === 216)
    for (l = 2; l < i;) {
      if (e.getUint8(l) === 255 && e.getUint8(l + 1) === 225) {
        n = l;
        break;
      }
      l++;
    }
  if (
    (n &&
      ((o = n + 4),
      (r = n + 10),
      j(e, o, 4) === "Exif" &&
        ((c = e.getUint16(r)),
        (a = c === 18761),
        (a || c === 19789) &&
          e.getUint16(r + 2, a) === 42 &&
          ((h = e.getUint32(r + 4, a)), h >= 8 && (p = r + h)))),
    p)
  ) {
    for (i = e.getUint16(p, a), u = 0; u < i; u++)
      if (((l = p + u * 12 + 2), e.getUint16(l, a) === 274)) {
        ((l += 8), (s = e.getUint16(l, a)));
        break;
      }
  }
  return s;
}
const J = (t, e) => {
    const i = t.__vccOpts || t;
    for (const [s, o] of e) i[s] = o;
    return i;
  },
  V = L({
    data: function () {
      return {
        w: 0,
        h: 0,
        scale: 1,
        x: 0,
        y: 0,
        loading: !0,
        trueWidth: 0,
        trueHeight: 0,
        move: !0,
        moveX: 0,
        moveY: 0,
        crop: !1,
        cropping: !1,
        cropW: 0,
        cropH: 0,
        cropOldW: 0,
        cropOldH: 0,
        canChangeX: !1,
        canChangeY: !1,
        changeCropTypeX: 1,
        changeCropTypeY: 1,
        cropX: 0,
        cropY: 0,
        cropChangeX: 0,
        cropChangeY: 0,
        cropOffsertX: 0,
        cropOffsertY: 0,
        support: "",
        touches: [],
        touchNow: !1,
        rotate: 0,
        isIos: !1,
        orientation: 0,
        imgs: "",
        coe: 0.2,
        scaling: !1,
        scalingSet: "",
        coeStatus: "",
        isCanShow: !0,
        imgIsQqualCrop: !1,
      };
    },
    props: {
      img: { type: [String, Blob, null, File], default: "" },
      outputSize: { type: Number, default: 1 },
      outputType: { type: String, default: "jpeg" },
      info: { type: Boolean, default: !0 },
      canScale: { type: Boolean, default: !0 },
      autoCrop: { type: Boolean, default: !1 },
      autoCropWidth: { type: [Number, String], default: 0 },
      autoCropHeight: { type: [Number, String], default: 0 },
      fixed: { type: Boolean, default: !1 },
      fixedNumber: { type: Array, default: () => [1, 1] },
      fixedBox: { type: Boolean, default: !1 },
      full: { type: Boolean, default: !1 },
      canMove: { type: Boolean, default: !0 },
      canMoveBox: { type: Boolean, default: !0 },
      original: { type: Boolean, default: !1 },
      centerBox: { type: Boolean, default: !1 },
      high: { type: Boolean, default: !0 },
      infoTrue: { type: Boolean, default: !1 },
      maxImgSize: { type: [Number, String], default: 2e3 },
      enlarge: { type: [Number, String], default: 1 },
      preW: { type: [Number, String], default: 0 },
      mode: { type: String, default: "contain" },
      limitMinSize: {
        type: [Number, Array, String],
        default: () => 10,
        validator: function (t) {
          return Array.isArray(t)
            ? Number(t[0]) >= 0 && Number(t[1]) >= 0
            : Number(t) >= 0;
        },
      },
      fillColor: { type: String, default: "" },
    },
    computed: {
      cropInfo() {
        let t = {};
        if (
          ((t.top = this.cropOffsertY > 21 ? "-21px" : "0px"),
          (t.width = this.cropW > 0 ? this.cropW : 0),
          (t.height = this.cropH > 0 ? this.cropH : 0),
          this.infoTrue)
        ) {
          let e = 1;
          (this.high && !this.full && (e = window.devicePixelRatio),
            (this.enlarge !== 1) & !this.full &&
              (e = Math.abs(Number(this.enlarge))),
            (t.width = t.width * e),
            (t.height = t.height * e),
            this.full &&
              ((t.width = t.width / this.scale),
              (t.height = t.height / this.scale)));
        }
        return (
          (t.width = t.width.toFixed(0)),
          (t.height = t.height.toFixed(0)),
          t
        );
      },
      isIE() {
        return !!window.ActiveXObject || "ActiveXObject" in window;
      },
      passive() {
        return this.isIE ? null : { passive: !1 };
      },
      isRotateRightOrLeft() {
        return [1, -1, 3, -3].includes(this.rotate);
      },
    },
    watch: {
      img() {
        this.checkedImg();
      },
      imgs(t) {
        t !== "" && this.reload();
      },
      cropW() {
        this.showPreview();
      },
      cropH() {
        this.showPreview();
      },
      cropOffsertX() {
        this.showPreview();
      },
      cropOffsertY() {
        this.showPreview();
      },
      scale(t, e) {
        this.showPreview();
      },
      x() {
        this.showPreview();
      },
      y() {
        this.showPreview();
      },
      autoCrop(t) {
        t && this.goAutoCrop();
      },
      autoCropWidth() {
        this.autoCrop && this.goAutoCrop();
      },
      autoCropHeight() {
        this.autoCrop && this.goAutoCrop();
      },
      mode() {
        this.checkedImg();
      },
      rotate() {
        (this.showPreview(),
          this.autoCrop
            ? this.goAutoCrop(this.cropW, this.cropH)
            : (this.cropW > 0 || this.cropH > 0) &&
              this.goAutoCrop(this.cropW, this.cropH));
      },
    },
    methods: {
      getVersion(t) {
        var e = navigator.userAgent.split(" "),
          i = "";
        let s = 0;
        const o = new RegExp(t, "i");
        for (var r = 0; r < e.length; r++) o.test(e[r]) && (i = e[r]);
        return (
          i ? (s = i.split("/")[1].split(".")) : (s = ["0", "0", "0"]),
          s
        );
      },
      checkOrientationImage(t, e, i, s) {
        if (this.getVersion("chrome")[0] >= 81) e = -1;
        else if (this.getVersion("safari")[0] >= 605) {
          const h = this.getVersion("version");
          h[0] > 13 && h[1] > 1 && (e = -1);
        } else {
          const h = navigator.userAgent
            .toLowerCase()
            .match(/cpu iphone os (.*?) like mac os/);
          if (h) {
            let a = h[1];
            ((a = a.split("_")),
              (a[0] > 13 || (a[0] >= 13 && a[1] >= 4)) && (e = -1));
          }
        }
        let o = document.createElement("canvas"),
          r = o.getContext("2d");
        switch ((r.save(), e)) {
          case 2:
            ((o.width = i), (o.height = s), r.translate(i, 0), r.scale(-1, 1));
            break;
          case 3:
            ((o.width = i),
              (o.height = s),
              r.translate(i / 2, s / 2),
              r.rotate((180 * Math.PI) / 180),
              r.translate(-i / 2, -s / 2));
            break;
          case 4:
            ((o.width = i), (o.height = s), r.translate(0, s), r.scale(1, -1));
            break;
          case 5:
            ((o.height = i),
              (o.width = s),
              r.rotate(0.5 * Math.PI),
              r.scale(1, -1));
            break;
          case 6:
            ((o.width = s),
              (o.height = i),
              r.translate(s / 2, i / 2),
              r.rotate((90 * Math.PI) / 180),
              r.translate(-i / 2, -s / 2));
            break;
          case 7:
            ((o.height = i),
              (o.width = s),
              r.rotate(0.5 * Math.PI),
              r.translate(i, -s),
              r.scale(-1, 1));
            break;
          case 8:
            ((o.height = i),
              (o.width = s),
              r.translate(s / 2, i / 2),
              r.rotate((-90 * Math.PI) / 180),
              r.translate(-i / 2, -s / 2));
            break;
          default:
            ((o.width = i), (o.height = s));
        }
        (r.drawImage(t, 0, 0, i, s),
          r.restore(),
          o.toBlob(
            (h) => {
              let a = URL.createObjectURL(h);
              (URL.revokeObjectURL(this.imgs), (this.imgs = a));
            },
            "image/" + this.outputType,
            1,
          ));
      },
      checkedImg() {
        if (this.img === null || this.img === "") {
          ((this.imgs = ""), this.clearCrop());
          return;
        }
        ((this.loading = !0),
          (this.scale = 1),
          (this.rotate = 0),
          (this.imgIsQqualCrop = !1),
          this.clearCrop());
        let t = new Image();
        if (
          ((t.onload = () => {
            if (this.img === "")
              return (this.$emit("img-load", new Error("图片不能为空")), !1);
            let i = t.width,
              s = t.height;
            E.getData(t)
              .then((o) => {
                this.orientation = o.orientation || 1;
                let r = Number(this.maxImgSize);
                if (!this.orientation && (i < r) & (s < r)) {
                  this.imgs = this.img;
                  return;
                }
                (i > r && ((s = (s / i) * r), (i = r)),
                  s > r && ((i = (i / s) * r), (s = r)),
                  this.checkOrientationImage(t, this.orientation, i, s));
              })
              .catch((o) => {
                (this.$emit("img-load", "error"),
                  this.$emit("img-load-error", o));
              });
          }),
          (t.onerror = (i) => {
            (this.$emit("img-load", "error"), this.$emit("img-load-error", i));
          }),
          this.img.substr(0, 4) !== "data" && (t.crossOrigin = ""),
          this.isIE)
        ) {
          var e = new XMLHttpRequest();
          ((e.onload = function () {
            var i = URL.createObjectURL(this.response);
            t.src = i;
          }),
            e.open("GET", this.img, !0),
            (e.responseType = "blob"),
            e.send());
        } else t.src = this.img;
      },
      startMove(t) {
        if ((t.preventDefault(), this.move && !this.crop)) {
          if (!this.canMove) return !1;
          ((this.moveX =
            ("clientX" in t ? t.clientX : t.touches[0].clientX) - this.x),
            (this.moveY =
              ("clientY" in t ? t.clientY : t.touches[0].clientY) - this.y),
            t.touches
              ? (window.addEventListener("touchmove", this.moveImg),
                window.addEventListener("touchend", this.leaveImg),
                t.touches.length == 2 &&
                  ((this.touches = t.touches),
                  window.addEventListener("touchmove", this.touchScale),
                  window.addEventListener("touchend", this.cancelTouchScale)))
              : (window.addEventListener("mousemove", this.moveImg),
                window.addEventListener("mouseup", this.leaveImg)),
            this.$emit("img-moving", { moving: !0, axis: this.getImgAxis() }));
        } else
          ((this.cropping = !0),
            window.addEventListener("mousemove", this.createCrop),
            window.addEventListener("mouseup", this.endCrop),
            window.addEventListener("touchmove", this.createCrop),
            window.addEventListener("touchend", this.endCrop),
            (this.cropOffsertX = t.offsetX
              ? t.offsetX
              : t.touches[0].pageX - this.$refs.cropper.offsetLeft),
            (this.cropOffsertY = t.offsetY
              ? t.offsetY
              : t.touches[0].pageY - this.$refs.cropper.offsetTop),
            (this.cropX = "clientX" in t ? t.clientX : t.touches[0].clientX),
            (this.cropY = "clientY" in t ? t.clientY : t.touches[0].clientY),
            (this.cropChangeX = this.cropOffsertX),
            (this.cropChangeY = this.cropOffsertY),
            (this.cropW = 0),
            (this.cropH = 0));
      },
      touchScale(t) {
        t.preventDefault();
        let e = this.scale;
        var i = { x: this.touches[0].clientX, y: this.touches[0].clientY },
          s = { x: t.touches[0].clientX, y: t.touches[0].clientY },
          o = { x: this.touches[1].clientX, y: this.touches[1].clientY },
          r = { x: t.touches[1].clientX, y: t.touches[1].clientY },
          h = Math.sqrt(Math.pow(i.x - o.x, 2) + Math.pow(i.y - o.y, 2)),
          a = Math.sqrt(Math.pow(s.x - r.x, 2) + Math.pow(s.y - r.y, 2)),
          c = a - h,
          n = 1;
        ((n =
          n / this.trueWidth > n / this.trueHeight
            ? n / this.trueHeight
            : n / this.trueWidth),
          (n = n > 0.1 ? 0.1 : n));
        var p = n * c;
        if (!this.touchNow) {
          if (
            ((this.touchNow = !0),
            c > 0
              ? (e += Math.abs(p))
              : c < 0 && e > Math.abs(p) && (e -= Math.abs(p)),
            (this.touches = t.touches),
            setTimeout(() => {
              this.touchNow = !1;
            }, 8),
            !this.checkoutImgAxis(this.x, this.y, e))
          )
            return !1;
          this.scale = e;
        }
      },
      cancelTouchScale(t) {
        window.removeEventListener("touchmove", this.touchScale);
      },
      moveImg(t) {
        if ((t.preventDefault(), t.touches && t.touches.length === 2))
          return (
            (this.touches = t.touches),
            window.addEventListener("touchmove", this.touchScale),
            window.addEventListener("touchend", this.cancelTouchScale),
            window.removeEventListener("touchmove", this.moveImg),
            !1
          );
        let e = "clientX" in t ? t.clientX : t.touches[0].clientX,
          i = "clientY" in t ? t.clientY : t.touches[0].clientY,
          s,
          o;
        ((s = e - this.moveX),
          (o = i - this.moveY),
          this.$nextTick(() => {
            if (this.centerBox) {
              let r = this.getImgAxis(s, o, this.scale),
                h = this.getCropAxis(),
                a = this.trueHeight * this.scale,
                c = this.trueWidth * this.scale,
                n,
                p,
                l,
                u;
              switch (this.rotate) {
                case 1:
                case -1:
                case 3:
                case -3:
                  ((n =
                    this.cropOffsertX -
                    (this.trueWidth * (1 - this.scale)) / 2 +
                    (a - c) / 2),
                    (p =
                      this.cropOffsertY -
                      (this.trueHeight * (1 - this.scale)) / 2 +
                      (c - a) / 2),
                    (l = n - a + this.cropW),
                    (u = p - c + this.cropH));
                  break;
                default:
                  ((n =
                    this.cropOffsertX -
                    (this.trueWidth * (1 - this.scale)) / 2),
                    (p =
                      this.cropOffsertY -
                      (this.trueHeight * (1 - this.scale)) / 2),
                    (l = n - c + this.cropW),
                    (u = p - a + this.cropH));
                  break;
              }
              (r.x1 >= h.x1 && (s = n),
                r.y1 >= h.y1 && (o = p),
                r.x2 <= h.x2 && (s = l),
                r.y2 <= h.y2 && (o = u));
            }
            ((this.x = s),
              (this.y = o),
              this.$emit("img-moving", {
                moving: !0,
                axis: this.getImgAxis(),
              }));
          }));
      },
      leaveImg(t) {
        (window.removeEventListener("mousemove", this.moveImg),
          window.removeEventListener("touchmove", this.moveImg),
          window.removeEventListener("mouseup", this.leaveImg),
          window.removeEventListener("touchend", this.leaveImg),
          this.$emit("img-moving", { moving: !1, axis: this.getImgAxis() }));
      },
      scaleImg() {
        this.canScale &&
          window.addEventListener(this.support, this.changeSize, this.passive);
      },
      cancelScale() {
        this.canScale &&
          window.removeEventListener(this.support, this.changeSize);
      },
      changeSize(t) {
        t.preventDefault();
        let e = this.scale;
        var i = t.deltaY || t.wheelDelta,
          s = navigator.userAgent.indexOf("Firefox");
        ((i = s > 0 ? i * 30 : i), this.isIE && (i = -i));
        var o = this.coe;
        o =
          o / this.trueWidth > o / this.trueHeight
            ? o / this.trueHeight
            : o / this.trueWidth;
        var r = o * i;
        r < 0 ? (e += Math.abs(r)) : e > Math.abs(r) && (e -= Math.abs(r));
        let h = r < 0 ? "add" : "reduce";
        if (
          (h !== this.coeStatus && ((this.coeStatus = h), (this.coe = 0.2)),
          this.scaling ||
            (this.scalingSet = setTimeout(() => {
              ((this.scaling = !1), (this.coe = this.coe += 0.01));
            }, 50)),
          (this.scaling = !0),
          !this.checkoutImgAxis(this.x, this.y, e))
        )
          return !1;
        this.scale = e;
      },
      changeScale(t) {
        let e = this.scale;
        t = t || 1;
        var i = 20;
        if (
          ((i =
            i / this.trueWidth > i / this.trueHeight
              ? i / this.trueHeight
              : i / this.trueWidth),
          (t = t * i),
          t > 0 ? (e += Math.abs(t)) : e > Math.abs(t) && (e -= Math.abs(t)),
          !this.checkoutImgAxis(this.x, this.y, e))
        )
          return !1;
        this.scale = e;
      },
      createCrop(t) {
        t.preventDefault();
        var e =
            "clientX" in t ? t.clientX : t.touches ? t.touches[0].clientX : 0,
          i = "clientY" in t ? t.clientY : t.touches ? t.touches[0].clientY : 0;
        this.$nextTick(() => {
          var s = e - this.cropX,
            o = i - this.cropY;
          if (
            (s > 0
              ? ((this.cropW =
                  s + this.cropChangeX > this.w
                    ? this.w - this.cropChangeX
                    : s),
                (this.cropOffsertX = this.cropChangeX))
              : ((this.cropW =
                  this.w - this.cropChangeX + Math.abs(s) > this.w
                    ? this.cropChangeX
                    : Math.abs(s)),
                (this.cropOffsertX =
                  this.cropChangeX + s > 0 ? this.cropChangeX + s : 0)),
            !this.fixed)
          )
            o > 0
              ? ((this.cropH =
                  o + this.cropChangeY > this.h
                    ? this.h - this.cropChangeY
                    : o),
                (this.cropOffsertY = this.cropChangeY))
              : ((this.cropH =
                  this.h - this.cropChangeY + Math.abs(o) > this.h
                    ? this.cropChangeY
                    : Math.abs(o)),
                (this.cropOffsertY =
                  this.cropChangeY + o > 0 ? this.cropChangeY + o : 0));
          else {
            var r = (this.cropW / this.fixedNumber[0]) * this.fixedNumber[1];
            (r + this.cropOffsertY > this.h
              ? ((this.cropH = this.h - this.cropOffsertY),
                (this.cropW =
                  (this.cropH / this.fixedNumber[1]) * this.fixedNumber[0]),
                s > 0
                  ? (this.cropOffsertX = this.cropChangeX)
                  : (this.cropOffsertX = this.cropChangeX - this.cropW))
              : (this.cropH = r),
              (this.cropOffsertY = this.cropOffsertY));
          }
        });
      },
      changeCropSize(t, e, i, s, o) {
        (t.preventDefault(),
          window.addEventListener("mousemove", this.changeCropNow),
          window.addEventListener("mouseup", this.changeCropEnd),
          window.addEventListener("touchmove", this.changeCropNow),
          window.addEventListener("touchend", this.changeCropEnd),
          (this.canChangeX = e),
          (this.canChangeY = i),
          (this.changeCropTypeX = s),
          (this.changeCropTypeY = o),
          (this.cropX = "clientX" in t ? t.clientX : t.touches[0].clientX),
          (this.cropY = "clientY" in t ? t.clientY : t.touches[0].clientY),
          (this.cropOldW = this.cropW),
          (this.cropOldH = this.cropH),
          (this.cropChangeX = this.cropOffsertX),
          (this.cropChangeY = this.cropOffsertY),
          this.fixed &&
            this.canChangeX &&
            this.canChangeY &&
            (this.canChangeY = 0),
          this.$emit("change-crop-size", {
            width: this.cropW,
            height: this.cropH,
          }));
      },
      changeCropNow(t) {
        t.preventDefault();
        var e =
            "clientX" in t ? t.clientX : t.touches ? t.touches[0].clientX : 0,
          i = "clientY" in t ? t.clientY : t.touches ? t.touches[0].clientY : 0;
        let s = this.w,
          o = this.h,
          r = 0,
          h = 0;
        if (this.centerBox) {
          let n = this.getImgAxis(),
            p = n.x2,
            l = n.y2;
          ((r = n.x1 > 0 ? n.x1 : 0),
            (h = n.y1 > 0 ? n.y1 : 0),
            s > p && (s = p),
            o > l && (o = l));
        }
        const [a, c] = this.checkCropLimitSize();
        this.$nextTick(() => {
          var n = e - this.cropX,
            p = i - this.cropY;
          if (
            (this.canChangeX &&
              (this.changeCropTypeX === 1
                ? this.cropOldW - n < a
                  ? ((this.cropW = a),
                    (this.cropOffsertX =
                      this.cropOldW + this.cropChangeX - r - a))
                  : this.cropOldW - n > 0
                    ? ((this.cropW =
                        s - this.cropChangeX - n <= s - r
                          ? this.cropOldW - n
                          : this.cropOldW + this.cropChangeX - r),
                      (this.cropOffsertX =
                        s - this.cropChangeX - n <= s - r
                          ? this.cropChangeX + n
                          : r))
                    : ((this.cropW =
                        Math.abs(n) + this.cropChangeX <= s
                          ? Math.abs(n) - this.cropOldW
                          : s - this.cropOldW - this.cropChangeX),
                      (this.cropOffsertX = this.cropChangeX + this.cropOldW))
                : this.changeCropTypeX === 2 &&
                  (this.cropOldW + n < a
                    ? (this.cropW = a)
                    : this.cropOldW + n > 0
                      ? ((this.cropW =
                          this.cropOldW + n + this.cropOffsertX <= s
                            ? this.cropOldW + n
                            : s - this.cropOffsertX),
                        (this.cropOffsertX = this.cropChangeX))
                      : ((this.cropW =
                          s - this.cropChangeX + Math.abs(n + this.cropOldW) <=
                          s - r
                            ? Math.abs(n + this.cropOldW)
                            : this.cropChangeX - r),
                        (this.cropOffsertX =
                          s - this.cropChangeX + Math.abs(n + this.cropOldW) <=
                          s - r
                            ? this.cropChangeX - Math.abs(n + this.cropOldW)
                            : r)))),
            this.canChangeY &&
              (this.changeCropTypeY === 1
                ? this.cropOldH - p < c
                  ? ((this.cropH = c),
                    (this.cropOffsertY =
                      this.cropOldH + this.cropChangeY - h - c))
                  : this.cropOldH - p > 0
                    ? ((this.cropH =
                        o - this.cropChangeY - p <= o - h
                          ? this.cropOldH - p
                          : this.cropOldH + this.cropChangeY - h),
                      (this.cropOffsertY =
                        o - this.cropChangeY - p <= o - h
                          ? this.cropChangeY + p
                          : h))
                    : ((this.cropH =
                        Math.abs(p) + this.cropChangeY <= o
                          ? Math.abs(p) - this.cropOldH
                          : o - this.cropOldH - this.cropChangeY),
                      (this.cropOffsertY = this.cropChangeY + this.cropOldH))
                : this.changeCropTypeY === 2 &&
                  (this.cropOldH + p < c
                    ? (this.cropH = c)
                    : this.cropOldH + p > 0
                      ? ((this.cropH =
                          this.cropOldH + p + this.cropOffsertY <= o
                            ? this.cropOldH + p
                            : o - this.cropOffsertY),
                        (this.cropOffsertY = this.cropChangeY))
                      : ((this.cropH =
                          o - this.cropChangeY + Math.abs(p + this.cropOldH) <=
                          o - h
                            ? Math.abs(p + this.cropOldH)
                            : this.cropChangeY - h),
                        (this.cropOffsertY =
                          o - this.cropChangeY + Math.abs(p + this.cropOldH) <=
                          o - h
                            ? this.cropChangeY - Math.abs(p + this.cropOldH)
                            : h)))),
            this.canChangeX && this.fixed)
          ) {
            var l = (this.cropW / this.fixedNumber[0]) * this.fixedNumber[1];
            l < c
              ? ((this.cropH = c),
                (this.cropW = (this.fixedNumber[0] * c) / this.fixedNumber[1]),
                this.changeCropTypeX === 1 &&
                  (this.cropOffsertX =
                    this.cropChangeX + (this.cropOldW - this.cropW)))
              : l + this.cropOffsertY > o
                ? ((this.cropH = o - this.cropOffsertY),
                  (this.cropW =
                    (this.cropH / this.fixedNumber[1]) * this.fixedNumber[0]),
                  this.changeCropTypeX === 1 &&
                    (this.cropOffsertX =
                      this.cropChangeX + (this.cropOldW - this.cropW)))
                : (this.cropH = l);
          }
          if (this.canChangeY && this.fixed) {
            var u = (this.cropH / this.fixedNumber[1]) * this.fixedNumber[0];
            u < a
              ? ((this.cropW = a),
                (this.cropH = (this.fixedNumber[1] * a) / this.fixedNumber[0]),
                (this.cropOffsertY =
                  this.cropOldH + this.cropChangeY - this.cropH))
              : u + this.cropOffsertX > s
                ? ((this.cropW = s - this.cropOffsertX),
                  (this.cropH =
                    (this.cropW / this.fixedNumber[0]) * this.fixedNumber[1]))
                : (this.cropW = u);
          }
        });
      },
      checkCropLimitSize() {
        let { cropW: t, cropH: e, limitMinSize: i } = this,
          s = new Array();
        return (
          Array.isArray(i) ? (s = i) : (s = [i, i]),
          (t = parseFloat(s[0])),
          (e = parseFloat(s[1])),
          [t, e]
        );
      },
      changeCropEnd(t) {
        (window.removeEventListener("mousemove", this.changeCropNow),
          window.removeEventListener("mouseup", this.changeCropEnd),
          window.removeEventListener("touchmove", this.changeCropNow),
          window.removeEventListener("touchend", this.changeCropEnd));
      },
      calculateSize(t, e, i, s, o, r) {
        const h = t / e;
        let a = o,
          c = r;
        return (
          a < i && ((a = i), (c = Math.ceil(a / h))),
          c < s &&
            ((c = s),
            (a = Math.ceil(c * h)),
            a < i && ((a = i), (c = Math.ceil(a / h)))),
          a < o && ((a = o), (c = Math.ceil(a / h))),
          c < r && ((c = r), (a = Math.ceil(c * h))),
          { width: a, height: c }
        );
      },
      endCrop() {
        this.cropW === 0 && this.cropH === 0 && (this.cropping = !1);
        let [t, e] = this.checkCropLimitSize();
        const { width: i, height: s } = this.fixed
          ? this.calculateSize(
              this.fixedNumber[0],
              this.fixedNumber[1],
              t,
              e,
              this.cropW,
              this.cropH,
            )
          : { width: t, height: e };
        (i > this.cropW &&
          ((this.cropW = i),
          this.cropOffsertX + i > this.w && (this.cropOffsertX = this.w - i)),
          s > this.cropH &&
            ((this.cropH = s),
            this.cropOffsertY + s > this.h && (this.cropOffsertY = this.h - s)),
          window.removeEventListener("mousemove", this.createCrop),
          window.removeEventListener("mouseup", this.endCrop),
          window.removeEventListener("touchmove", this.createCrop),
          window.removeEventListener("touchend", this.endCrop));
      },
      startCrop() {
        this.crop = !0;
      },
      stopCrop() {
        this.crop = !1;
      },
      clearCrop() {
        ((this.cropping = !1), (this.cropW = 0), (this.cropH = 0));
      },
      cropMove(t) {
        if ((t.preventDefault(), !this.canMoveBox))
          return ((this.crop = !1), this.startMove(t), !1);
        if (t.touches && t.touches.length === 2)
          return ((this.crop = !1), this.startMove(t), this.leaveCrop(), !1);
        (window.addEventListener("mousemove", this.moveCrop),
          window.addEventListener("mouseup", this.leaveCrop),
          window.addEventListener("touchmove", this.moveCrop),
          window.addEventListener("touchend", this.leaveCrop));
        let e = "clientX" in t ? t.clientX : t.touches[0].clientX,
          i = "clientY" in t ? t.clientY : t.touches[0].clientY,
          s,
          o;
        ((s = e - this.cropOffsertX),
          (o = i - this.cropOffsertY),
          (this.cropX = s),
          (this.cropY = o),
          this.$emit("crop-moving", { moving: !0, axis: this.getCropAxis() }));
      },
      moveCrop(t, e) {
        let i = 0,
          s = 0;
        (t &&
          (t.preventDefault(),
          (i = "clientX" in t ? t.clientX : t.touches[0].clientX),
          (s = "clientY" in t ? t.clientY : t.touches[0].clientY)),
          this.$nextTick(() => {
            let o,
              r,
              h = i - this.cropX,
              a = s - this.cropY;
            if (
              (e && ((h = this.cropOffsertX), (a = this.cropOffsertY)),
              h <= 0
                ? (o = 0)
                : h + this.cropW > this.w
                  ? (o = this.w - this.cropW)
                  : (o = h),
              a <= 0
                ? (r = 0)
                : a + this.cropH > this.h
                  ? (r = this.h - this.cropH)
                  : (r = a),
              this.centerBox)
            ) {
              let c = this.getImgAxis();
              (o <= c.x1 && (o = c.x1),
                o + this.cropW > c.x2 && (o = c.x2 - this.cropW),
                r <= c.y1 && (r = c.y1),
                r + this.cropH > c.y2 && (r = c.y2 - this.cropH));
            }
            ((this.cropOffsertX = o),
              (this.cropOffsertY = r),
              this.$emit("crop-moving", {
                moving: !0,
                axis: this.getCropAxis(),
              }));
          }));
      },
      getImgAxis(t, e, i) {
        ((t = t || this.x), (e = e || this.y), (i = i || this.scale));
        let s = { x1: 0, x2: 0, y1: 0, y2: 0 },
          o = this.trueWidth * i,
          r = this.trueHeight * i;
        switch (this.rotate) {
          case 0:
            ((s.x1 = t + (this.trueWidth * (1 - i)) / 2),
              (s.x2 = s.x1 + this.trueWidth * i),
              (s.y1 = e + (this.trueHeight * (1 - i)) / 2),
              (s.y2 = s.y1 + this.trueHeight * i));
            break;
          case 1:
          case -1:
          case 3:
          case -3:
            ((s.x1 = t + (this.trueWidth * (1 - i)) / 2 + (o - r) / 2),
              (s.x2 = s.x1 + this.trueHeight * i),
              (s.y1 = e + (this.trueHeight * (1 - i)) / 2 + (r - o) / 2),
              (s.y2 = s.y1 + this.trueWidth * i));
            break;
          default:
            ((s.x1 = t + (this.trueWidth * (1 - i)) / 2),
              (s.x2 = s.x1 + this.trueWidth * i),
              (s.y1 = e + (this.trueHeight * (1 - i)) / 2),
              (s.y2 = s.y1 + this.trueHeight * i));
            break;
        }
        return s;
      },
      getCropAxis() {
        let t = { x1: 0, x2: 0, y1: 0, y2: 0 };
        return (
          (t.x1 = this.cropOffsertX),
          (t.x2 = t.x1 + this.cropW),
          (t.y1 = this.cropOffsertY),
          (t.y2 = t.y1 + this.cropH),
          t
        );
      },
      leaveCrop(t) {
        (window.removeEventListener("mousemove", this.moveCrop),
          window.removeEventListener("mouseup", this.leaveCrop),
          window.removeEventListener("touchmove", this.moveCrop),
          window.removeEventListener("touchend", this.leaveCrop),
          this.$emit("crop-moving", { moving: !1, axis: this.getCropAxis() }));
      },
      getCropChecked(t) {
        let e = document.createElement("canvas"),
          i = e.getContext("2d"),
          s = new Image(),
          o = this.rotate,
          r = this.trueWidth,
          h = this.trueHeight,
          a = this.cropOffsertX,
          c = this.cropOffsertY;
        s.onload = () => {
          if (this.cropW !== 0) {
            let u = 1;
            (this.high & !this.full && (u = window.devicePixelRatio),
              (this.enlarge !== 1) & !this.full &&
                (u = Math.abs(Number(this.enlarge))));
            let f = this.cropW * u,
              C = this.cropH * u,
              g = r * this.scale * u,
              m = h * this.scale * u,
              v = (this.x - a + (this.trueWidth * (1 - this.scale)) / 2) * u,
              x = (this.y - c + (this.trueHeight * (1 - this.scale)) / 2) * u;
            switch ((l(f, C), i.save(), o)) {
              case 0:
                this.full
                  ? (l(f / this.scale, C / this.scale),
                    i.drawImage(
                      s,
                      v / this.scale,
                      x / this.scale,
                      g / this.scale,
                      m / this.scale,
                    ))
                  : i.drawImage(s, v, x, g, m);
                break;
              case 1:
              case -3:
                this.full
                  ? (l(f / this.scale, C / this.scale),
                    (v =
                      v / this.scale + (g / this.scale - m / this.scale) / 2),
                    (x =
                      x / this.scale + (m / this.scale - g / this.scale) / 2),
                    i.rotate((o * 90 * Math.PI) / 180),
                    i.drawImage(
                      s,
                      x,
                      -v - m / this.scale,
                      g / this.scale,
                      m / this.scale,
                    ))
                  : ((v = v + (g - m) / 2),
                    (x = x + (m - g) / 2),
                    i.rotate((o * 90 * Math.PI) / 180),
                    i.drawImage(s, x, -v - m, g, m));
                break;
              case 2:
              case -2:
                this.full
                  ? (l(f / this.scale, C / this.scale),
                    i.rotate((o * 90 * Math.PI) / 180),
                    (v = v / this.scale),
                    (x = x / this.scale),
                    i.drawImage(
                      s,
                      -v - g / this.scale,
                      -x - m / this.scale,
                      g / this.scale,
                      m / this.scale,
                    ))
                  : (i.rotate((o * 90 * Math.PI) / 180),
                    i.drawImage(s, -v - g, -x - m, g, m));
                break;
              case 3:
              case -1:
                this.full
                  ? (l(f / this.scale, C / this.scale),
                    (v =
                      v / this.scale + (g / this.scale - m / this.scale) / 2),
                    (x =
                      x / this.scale + (m / this.scale - g / this.scale) / 2),
                    i.rotate((o * 90 * Math.PI) / 180),
                    i.drawImage(
                      s,
                      -x - g / this.scale,
                      v,
                      g / this.scale,
                      m / this.scale,
                    ))
                  : ((v = v + (g - m) / 2),
                    (x = x + (m - g) / 2),
                    i.rotate((o * 90 * Math.PI) / 180),
                    i.drawImage(s, -x - g, v, g, m));
                break;
              default:
                this.full
                  ? (l(f / this.scale, C / this.scale),
                    i.drawImage(
                      s,
                      v / this.scale,
                      x / this.scale,
                      g / this.scale,
                      m / this.scale,
                    ))
                  : i.drawImage(s, v, x, g, m);
            }
            i.restore();
          } else {
            let u = r * this.scale,
              f = h * this.scale;
            switch ((i.save(), o)) {
              case 0:
                (l(u, f), i.drawImage(s, 0, 0, u, f));
                break;
              case 1:
              case -3:
                (l(f, u),
                  i.rotate((o * 90 * Math.PI) / 180),
                  i.drawImage(s, 0, -f, u, f));
                break;
              case 2:
              case -2:
                (l(u, f),
                  i.rotate((o * 90 * Math.PI) / 180),
                  i.drawImage(s, -u, -f, u, f));
                break;
              case 3:
              case -1:
                (l(f, u),
                  i.rotate((o * 90 * Math.PI) / 180),
                  i.drawImage(s, -u, 0, u, f));
                break;
              default:
                (l(u, f), i.drawImage(s, 0, 0, u, f));
            }
            i.restore();
          }
          t(e);
        };
        var n = this.img.substr(0, 4);
        (n !== "data" && (s.crossOrigin = "Anonymous"), (s.src = this.imgs));
        const p = this.fillColor;
        function l(u, f) {
          ((e.width = Math.round(u)),
            (e.height = Math.round(f)),
            p && ((i.fillStyle = p), i.fillRect(0, 0, e.width, e.height)));
        }
      },
      getCropData(t) {
        this.getCropChecked((e) => {
          t(e.toDataURL("image/" + this.outputType, this.outputSize));
        });
      },
      getCropBlob(t) {
        this.getCropChecked((e) => {
          e.toBlob((i) => t(i), "image/" + this.outputType, this.outputSize);
        });
      },
      showPreview() {
        if (this.isCanShow)
          ((this.isCanShow = !1),
            setTimeout(() => {
              this.isCanShow = !0;
            }, 16));
        else return !1;
        let t = this.cropW,
          e = this.cropH,
          i = this.scale;
        var s = {};
        s.div = { width: `${t}px`, height: `${e}px` };
        let o = (this.x - this.cropOffsertX) / i,
          r = (this.y - this.cropOffsertY) / i,
          h = 0;
        ((s.w = t),
          (s.h = e),
          (s.url = this.imgs),
          (s.img = {
            width: `${this.trueWidth}px`,
            height: `${this.trueHeight}px`,
            transform: `scale(${i})translate3d(${o}px, ${r}px, ${h}px)rotateZ(${this.rotate * 90}deg)`,
          }),
          (s.html = `
      <div class="show-preview" style="width: ${s.w}px; height: ${s.h}px,; overflow: hidden">
        <div style="width: ${t}px; height: ${e}px">
          <img src=${s.url} style="width: ${this.trueWidth}px; height: ${this.trueHeight}px; transform:
          scale(${i})translate3d(${o}px, ${r}px, ${h}px)rotateZ(${this.rotate * 90}deg)">
        </div>
      </div>`),
          this.$emit("real-time", s));
      },
      reload() {
        let t = new Image();
        ((t.onload = () => {
          ((this.w = parseFloat(
            window.getComputedStyle(this.$refs.cropper).width,
          )),
            (this.h = parseFloat(
              window.getComputedStyle(this.$refs.cropper).height,
            )),
            (this.trueWidth = t.width),
            (this.trueHeight = t.height),
            this.original
              ? (this.scale = 1)
              : (this.scale = this.checkedMode()),
            this.$nextTick(() => {
              ((this.x =
                -(this.trueWidth - this.trueWidth * this.scale) / 2 +
                (this.w - this.trueWidth * this.scale) / 2),
                (this.y =
                  -(this.trueHeight - this.trueHeight * this.scale) / 2 +
                  (this.h - this.trueHeight * this.scale) / 2),
                (this.loading = !1),
                this.autoCrop && this.goAutoCrop(),
                this.$emit("img-load", "success"),
                setTimeout(() => {
                  this.showPreview();
                }, 20));
            }));
        }),
          (t.onerror = () => {
            this.$emit("img-load", "error");
          }),
          (t.src = this.imgs));
      },
      checkedMode() {
        let t = 1,
          e = this.trueWidth,
          i = this.trueHeight;
        const s = this.mode.split(" ");
        switch (s[0]) {
          case "contain":
            (this.trueWidth > this.w && (t = this.w / this.trueWidth),
              this.trueHeight * t > this.h && (t = this.h / this.trueHeight));
            break;
          case "cover":
            ((e = this.w),
              (t = e / this.trueWidth),
              (i = i * t),
              i < this.h && ((i = this.h), (t = i / this.trueHeight)));
            break;
          default:
            try {
              let o = s[0];
              if (o.search("px") !== -1) {
                ((o = o.replace("px", "")), (e = parseFloat(o)));
                const r = e / this.trueWidth;
                let h = 1,
                  a = s[1];
                (a.search("px") !== -1 &&
                  ((a = a.replace("px", "")),
                  (i = parseFloat(a)),
                  (h = i / this.trueHeight)),
                  (t = Math.min(r, h)));
              }
              if (
                (o.search("%") !== -1 &&
                  ((o = o.replace("%", "")),
                  (e = (parseFloat(o) / 100) * this.w),
                  (t = e / this.trueWidth)),
                s.length === 2 && o === "auto")
              ) {
                let r = s[1];
                (r.search("px") !== -1 &&
                  ((r = r.replace("px", "")),
                  (i = parseFloat(r)),
                  (t = i / this.trueHeight)),
                  r.search("%") !== -1 &&
                    ((r = r.replace("%", "")),
                    (i = (parseFloat(r) / 100) * this.h),
                    (t = i / this.trueHeight)));
              }
            } catch {
              t = 1;
            }
        }
        return t;
      },
      goAutoCrop(t, e) {
        if (this.imgs === "" || this.imgs === null) return;
        (this.clearCrop(), (this.cropping = !0));
        let i = this.w,
          s = this.h;
        if (this.centerBox) {
          const h = Math.abs(this.rotate) % 2 > 0;
          let a = (h ? this.trueHeight : this.trueWidth) * this.scale,
            c = (h ? this.trueWidth : this.trueHeight) * this.scale;
          ((i = a < i ? a : i), (s = c < s ? c : s));
        }
        var o = t || parseFloat(this.autoCropWidth),
          r = e || parseFloat(this.autoCropHeight);
        ((o === 0 || r === 0) && ((o = i * 0.8), (r = s * 0.8)),
          (o = o > i ? i : o),
          (r = r > s ? s : r),
          this.fixed && (r = (o / this.fixedNumber[0]) * this.fixedNumber[1]),
          r > this.h &&
            ((r = this.h),
            (o = (r / this.fixedNumber[1]) * this.fixedNumber[0])),
          this.changeCrop(o, r));
      },
      changeCrop(t, e) {
        if (this.centerBox) {
          let i = this.getImgAxis();
          (t > i.x2 - i.x1 &&
            ((t = i.x2 - i.x1),
            (e = (t / this.fixedNumber[0]) * this.fixedNumber[1])),
            e > i.y2 - i.y1 &&
              ((e = i.y2 - i.y1),
              (t = (e / this.fixedNumber[1]) * this.fixedNumber[0])));
        }
        ((this.cropW = t),
          (this.cropH = e),
          this.checkCropLimitSize(),
          this.$nextTick(() => {
            ((this.cropOffsertX = (this.w - this.cropW) / 2),
              (this.cropOffsertY = (this.h - this.cropH) / 2),
              this.centerBox && this.moveCrop(null, !0));
          }));
      },
      refresh() {
        (this.img,
          (this.imgs = ""),
          (this.scale = 1),
          (this.crop = !1),
          (this.rotate = 0),
          (this.w = 0),
          (this.h = 0),
          (this.trueWidth = 0),
          (this.trueHeight = 0),
          (this.imgIsQqualCrop = !1),
          this.clearCrop(),
          this.$nextTick(() => {
            this.checkedImg();
          }));
      },
      rotateLeft() {
        this.rotate = this.rotate <= -3 ? 0 : this.rotate - 1;
      },
      rotateRight() {
        this.rotate = this.rotate >= 3 ? 0 : this.rotate + 1;
      },
      rotateClear() {
        this.rotate = 0;
      },
      checkoutImgAxis(t, e, i) {
        ((t = t || this.x), (e = e || this.y), (i = i || this.scale));
        let s = !0;
        if (this.centerBox) {
          let o = this.getImgAxis(t, e, i),
            r = this.getCropAxis();
          (o.x1 >= r.x1 && (s = !1),
            o.x2 <= r.x2 && (s = !1),
            o.y1 >= r.y1 && (s = !1),
            o.y2 <= r.y2 && (s = !1),
            s || this.changeImgScale(o, r, i));
        }
        return s;
      },
      changeImgScale(t, e, i) {
        let s = this.trueWidth,
          o = this.trueHeight,
          r = s * i,
          h = o * i;
        if (r >= this.cropW && h >= this.cropH) this.scale = i;
        else {
          const a = this.cropW / s,
            c = this.cropH / o,
            n = this.cropH <= o * a ? a : c;
          ((this.scale = n), (r = s * n), (h = o * n));
        }
        (this.imgIsQqualCrop ||
          (t.x1 >= e.x1 &&
            (this.isRotateRightOrLeft
              ? (this.x = e.x1 - (s - r) / 2 - (r - h) / 2)
              : (this.x = e.x1 - (s - r) / 2)),
          t.x2 <= e.x2 &&
            (this.isRotateRightOrLeft
              ? (this.x = e.x1 - (s - r) / 2 - (r - h) / 2 - h + this.cropW)
              : (this.x = e.x2 - (s - r) / 2 - r)),
          t.y1 >= e.y1 &&
            (this.isRotateRightOrLeft
              ? (this.y = e.y1 - (o - h) / 2 - (h - r) / 2)
              : (this.y = e.y1 - (o - h) / 2)),
          t.y2 <= e.y2 &&
            (this.isRotateRightOrLeft
              ? (this.y = e.y2 - (o - h) / 2 - (h - r) / 2 - r)
              : (this.y = e.y2 - (o - h) / 2 - h))),
          (r < this.cropW || h < this.cropH) && (this.imgIsQqualCrop = !0));
      },
    },
    mounted() {
      this.support =
        "onwheel" in document.createElement("div")
          ? "wheel"
          : document.onmousewheel !== void 0
            ? "mousewheel"
            : "DOMMouseScroll";
      let t = this;
      var e = navigator.userAgent;
      ((this.isIOS = !!e.match(/\(i[^;]+;( U;)? CPU.+Mac OS X/)),
        HTMLCanvasElement.prototype.toBlob ||
          Object.defineProperty(HTMLCanvasElement.prototype, "toBlob", {
            value: function (i, s, o) {
              for (
                var r = atob(this.toDataURL(s, o).split(",")[1]),
                  h = r.length,
                  a = new Uint8Array(h),
                  c = 0;
                c < h;
                c++
              )
                a[c] = r.charCodeAt(c);
              i(new Blob([a], { type: t.type || "image/png" }));
            },
          }),
        this.showPreview(),
        this.checkedImg());
    },
    unmounted() {
      (window.removeEventListener("mousemove", this.moveCrop),
        window.removeEventListener("mouseup", this.leaveCrop),
        window.removeEventListener("touchmove", this.moveCrop),
        window.removeEventListener("touchend", this.leaveCrop),
        this.cancelScale());
    },
  }),
  Q = { key: 0, class: "cropper-box" },
  G = ["src"],
  Z = { class: "cropper-view-box" },
  K = ["src"],
  tt = { key: 1 };
function et(t, e, i, s, o, r) {
  return (
    y(),
    O(
      "div",
      {
        class: "vue-cropper",
        ref: "cropper",
        onMouseover:
          e[28] || (e[28] = (...h) => t.scaleImg && t.scaleImg(...h)),
        onMouseout:
          e[29] || (e[29] = (...h) => t.cancelScale && t.cancelScale(...h)),
      },
      [
        t.imgs
          ? (y(),
            O("div", Q, [
              A(
                w(
                  "div",
                  {
                    class: "cropper-box-canvas",
                    style: M({
                      width: t.trueWidth + "px",
                      height: t.trueHeight + "px",
                      transform:
                        "scale(" +
                        t.scale +
                        "," +
                        t.scale +
                        ") translate3d(" +
                        t.x / t.scale +
                        "px," +
                        t.y / t.scale +
                        "px,0)rotateZ(" +
                        t.rotate * 90 +
                        "deg)",
                    }),
                  },
                  [
                    w(
                      "img",
                      { src: t.imgs, alt: "cropper-img", ref: "cropperImg" },
                      null,
                      8,
                      G,
                    ),
                  ],
                  4,
                ),
                [[I, !t.loading]],
              ),
            ]))
          : W("", !0),
        w(
          "div",
          {
            class: k([
              "cropper-drag-box",
              {
                "cropper-move": t.move && !t.crop,
                "cropper-crop": t.crop,
                "cropper-modal": t.cropping,
              },
            ]),
            onMousedown:
              e[0] || (e[0] = (...h) => t.startMove && t.startMove(...h)),
            onTouchstart:
              e[1] || (e[1] = (...h) => t.startMove && t.startMove(...h)),
          },
          null,
          34,
        ),
        A(
          w(
            "div",
            {
              class: "cropper-crop-box",
              style: M({
                width: t.cropW + "px",
                height: t.cropH + "px",
                transform:
                  "translate3d(" +
                  t.cropOffsertX +
                  "px," +
                  t.cropOffsertY +
                  "px,0)",
              }),
            },
            [
              w("span", Z, [
                w(
                  "img",
                  {
                    style: M({
                      width: t.trueWidth + "px",
                      height: t.trueHeight + "px",
                      transform:
                        "scale(" +
                        t.scale +
                        "," +
                        t.scale +
                        ") translate3d(" +
                        (t.x - t.cropOffsertX) / t.scale +
                        "px," +
                        (t.y - t.cropOffsertY) / t.scale +
                        "px,0)rotateZ(" +
                        t.rotate * 90 +
                        "deg)",
                    }),
                    src: t.imgs,
                    alt: "cropper-img",
                  },
                  null,
                  12,
                  K,
                ),
              ]),
              w(
                "span",
                {
                  class: "cropper-face cropper-move",
                  onMousedown:
                    e[2] || (e[2] = (...h) => t.cropMove && t.cropMove(...h)),
                  onTouchstart:
                    e[3] || (e[3] = (...h) => t.cropMove && t.cropMove(...h)),
                },
                null,
                32,
              ),
              t.info
                ? (y(),
                  O(
                    "span",
                    {
                      key: 0,
                      class: "crop-info",
                      style: M({ top: t.cropInfo.top }),
                    },
                    X(t.cropInfo.width) + " × " + X(t.cropInfo.height),
                    5,
                  ))
                : W("", !0),
              t.fixedBox
                ? W("", !0)
                : (y(),
                  O("span", tt, [
                    w(
                      "span",
                      {
                        class: "crop-line line-w",
                        onMousedown:
                          e[4] ||
                          (e[4] = (h) => t.changeCropSize(h, !1, !0, 0, 1)),
                        onTouchstart:
                          e[5] ||
                          (e[5] = (h) => t.changeCropSize(h, !1, !0, 0, 1)),
                      },
                      null,
                      32,
                    ),
                    w(
                      "span",
                      {
                        class: "crop-line line-a",
                        onMousedown:
                          e[6] ||
                          (e[6] = (h) => t.changeCropSize(h, !0, !1, 1, 0)),
                        onTouchstart:
                          e[7] ||
                          (e[7] = (h) => t.changeCropSize(h, !0, !1, 1, 0)),
                      },
                      null,
                      32,
                    ),
                    w(
                      "span",
                      {
                        class: "crop-line line-s",
                        onMousedown:
                          e[8] ||
                          (e[8] = (h) => t.changeCropSize(h, !1, !0, 0, 2)),
                        onTouchstart:
                          e[9] ||
                          (e[9] = (h) => t.changeCropSize(h, !1, !0, 0, 2)),
                      },
                      null,
                      32,
                    ),
                    w(
                      "span",
                      {
                        class: "crop-line line-d",
                        onMousedown:
                          e[10] ||
                          (e[10] = (h) => t.changeCropSize(h, !0, !1, 2, 0)),
                        onTouchstart:
                          e[11] ||
                          (e[11] = (h) => t.changeCropSize(h, !0, !1, 2, 0)),
                      },
                      null,
                      32,
                    ),
                    w(
                      "span",
                      {
                        class: "crop-point point1",
                        onMousedown:
                          e[12] ||
                          (e[12] = (h) => t.changeCropSize(h, !0, !0, 1, 1)),
                        onTouchstart:
                          e[13] ||
                          (e[13] = (h) => t.changeCropSize(h, !0, !0, 1, 1)),
                      },
                      null,
                      32,
                    ),
                    w(
                      "span",
                      {
                        class: "crop-point point2",
                        onMousedown:
                          e[14] ||
                          (e[14] = (h) => t.changeCropSize(h, !1, !0, 0, 1)),
                        onTouchstart:
                          e[15] ||
                          (e[15] = (h) => t.changeCropSize(h, !1, !0, 0, 1)),
                      },
                      null,
                      32,
                    ),
                    w(
                      "span",
                      {
                        class: "crop-point point3",
                        onMousedown:
                          e[16] ||
                          (e[16] = (h) => t.changeCropSize(h, !0, !0, 2, 1)),
                        onTouchstart:
                          e[17] ||
                          (e[17] = (h) => t.changeCropSize(h, !0, !0, 2, 1)),
                      },
                      null,
                      32,
                    ),
                    w(
                      "span",
                      {
                        class: "crop-point point4",
                        onMousedown:
                          e[18] ||
                          (e[18] = (h) => t.changeCropSize(h, !0, !1, 1, 0)),
                        onTouchstart:
                          e[19] ||
                          (e[19] = (h) => t.changeCropSize(h, !0, !1, 1, 0)),
                      },
                      null,
                      32,
                    ),
                    w(
                      "span",
                      {
                        class: "crop-point point5",
                        onMousedown:
                          e[20] ||
                          (e[20] = (h) => t.changeCropSize(h, !0, !1, 2, 0)),
                        onTouchstart:
                          e[21] ||
                          (e[21] = (h) => t.changeCropSize(h, !0, !1, 2, 0)),
                      },
                      null,
                      32,
                    ),
                    w(
                      "span",
                      {
                        class: "crop-point point6",
                        onMousedown:
                          e[22] ||
                          (e[22] = (h) => t.changeCropSize(h, !0, !0, 1, 2)),
                        onTouchstart:
                          e[23] ||
                          (e[23] = (h) => t.changeCropSize(h, !0, !0, 1, 2)),
                      },
                      null,
                      32,
                    ),
                    w(
                      "span",
                      {
                        class: "crop-point point7",
                        onMousedown:
                          e[24] ||
                          (e[24] = (h) => t.changeCropSize(h, !1, !0, 0, 2)),
                        onTouchstart:
                          e[25] ||
                          (e[25] = (h) => t.changeCropSize(h, !1, !0, 0, 2)),
                      },
                      null,
                      32,
                    ),
                    w(
                      "span",
                      {
                        class: "crop-point point8",
                        onMousedown:
                          e[26] ||
                          (e[26] = (h) => t.changeCropSize(h, !0, !0, 2, 2)),
                        onTouchstart:
                          e[27] ||
                          (e[27] = (h) => t.changeCropSize(h, !0, !0, 2, 2)),
                      },
                      null,
                      32,
                    ),
                  ])),
            ],
            4,
          ),
          [[I, t.cropping]],
        ),
      ],
      544,
    )
  );
}
const it = J(V, [
    ["render", et],
    ["__scopeId", "data-v-a742df44"],
  ]),
  st = { class: "flex h-full w-full items-center pl-6 text-[16px] text-white" },
  ot = { key: 0, class: "relative top-[1px] ml-2 text-xs" },
  rt = { class: "footer" },
  ht = L({
    __name: "imgCutterDialog",
    props: {
      visible: { type: Boolean, default: !1 },
      imgUrl: { type: String, default: "" },
      title: { type: String, default: "封面裁剪" },
      fixedNumber: { type: Array, default: [] },
      subtitle: { type: String, default: "" },
    },
    emits: ["close", "confirm"],
    setup(t, { expose: e, emit: i }) {
      const s = i,
        o = t,
        r = S(!0),
        h = S(),
        a = B({
          img: o.imgUrl,
          autoCropWidth: 500,
          autoCropHeight: 500,
          viewMode: 3,
          dragMode: "none",
          guides: !0,
          background: !0,
          initialAspectRatio: 1,
          aspectRation: 1,
          cropBoxMovable: !0,
          cropBoxResizable: !1,
          outputType: "jpeg",
          autoCrop: !0,
          fixedBox: !0,
          canMoveBox: !1,
          fixedNumber: o.fixedNumber,
          enlarge: 4,
          quality: 1,
          fixed: !0,
          centerBox: !0,
          info: !0,
          original: !1,
          infoTrue: !0,
          mode: "contain auto",
          fillColor: "#fff",
        }),
        c = (p) => {
          (p === "error" && $({ message: "图片加载失败" }), (r.value = !1));
        },
        n = async () => {
          const p = await new Promise((l) => {
            h.value.getCropData((u) => {
              l(u);
            }, 1);
          });
          (s("close"), s("confirm", p));
        };
      return (
        e({ cropper: h }),
        (p, l) => {
          const u = z,
            f = U,
            C = R;
          return (
            y(),
            N(
              T,
              {
                visible: t.visible,
                "class-name": "w-[500px]",
                onClose: l[1] || (l[1] = (g) => s("close")),
              },
              {
                title: b(() => [
                  w("div", st, [
                    Y(X(t.title) + " ", 1),
                    t.subtitle
                      ? (y(), O("span", ot, X(t.subtitle), 1))
                      : W("", !0),
                  ]),
                ]),
                default: b(() => [
                  H(
                    f,
                    { class: "p-6 pt-0" },
                    {
                      default: b(() => [
                        A(
                          H(
                            d(it),
                            {
                              ref_key: "cropper",
                              ref: h,
                              img: d(a).img,
                              outputType: d(a).outputType,
                              autoCropHeight: d(a).autoCropHeight,
                              autoCropWidth: d(a).autoCropWidth,
                              autoCrop: d(a).autoCrop,
                              aspectRation: d(a).aspectRation,
                              infoTrue: d(a).infoTrue,
                              viewMode: d(a).viewMode,
                              dragMode: d(a).dragMode,
                              guides: d(a).guides,
                              initialAspectRatio: d(a).initialAspectRatio,
                              background: d(a).background,
                              cropBoxMovable: d(a).cropBoxMovable,
                              cropBoxResizable: d(a).cropBoxResizable,
                              fixedBox: d(a).fixedBox,
                              centerBox: d(a).centerBox,
                              original: d(a).original,
                              canMoveBox: d(a).canMoveBox,
                              fixedNumber: d(a).fixedNumber,
                              mode: d(a).mode,
                              enlarge: d(a).enlarge,
                              fixed: d(a).fixed,
                              info: d(a).info,
                              fillColor: d(a).fillColor,
                              onImgLoad: c,
                              style: { width: "100%", height: "400px" },
                            },
                            null,
                            8,
                            [
                              "img",
                              "outputType",
                              "autoCropHeight",
                              "autoCropWidth",
                              "autoCrop",
                              "aspectRation",
                              "infoTrue",
                              "viewMode",
                              "dragMode",
                              "guides",
                              "initialAspectRatio",
                              "background",
                              "cropBoxMovable",
                              "cropBoxResizable",
                              "fixedBox",
                              "centerBox",
                              "original",
                              "canMoveBox",
                              "fixedNumber",
                              "mode",
                              "enlarge",
                              "fixed",
                              "info",
                              "fillColor",
                            ],
                          ),
                          [[C, d(r)]],
                        ),
                        w("div", rt, [
                          H(
                            u,
                            {
                              onClick: l[0] || (l[0] = (g) => s("close")),
                              class: "cancel-btn",
                            },
                            {
                              default: b(() => [
                                ...(l[2] || (l[2] = [Y("取消", -1)])),
                              ]),
                              _: 1,
                            },
                          ),
                          H(
                            u,
                            {
                              type: "primary",
                              onClick: n,
                              class: "confirm-btn",
                            },
                            {
                              default: b(() => [
                                ...(l[3] || (l[3] = [Y("确定", -1)])),
                              ]),
                              _: 1,
                            },
                          ),
                        ]),
                      ]),
                      _: 1,
                    },
                  ),
                ]),
                _: 1,
              },
              8,
              ["visible"],
            )
          );
        }
      );
    },
  }),
  ct = P(ht, [["__scopeId", "data-v-39e770d6"]]),
  nt =
    "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABoAAAAaCAYAAACpSkzOAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAIMSURBVEiJtVbtVcJAEBzyKCB0ECsgHRgqECsQO4AKMqmAWIFYgVoBsQKhA+wgJfhnFtYjl8Tnc9+7H7ns7ezs7cdNMCAkcwAPAHKtVL9OWh8AGpJNn51JD0ABoARQDDkjaQBUMcArIJKpANZuu5Who1hAzOYAlo4lANQCbKNAJDMArwoRZLQiuYvRkGNLOZdp+wDgnqQ5dQHSgb0DqUluYgAjInEAsDBmidMtHUgVAyGZymi43+pMpa1cNi+MdPH7GBMZ3gb30QJ4kn4b6G8dswXJxhgZ8sl55GUPYBVcuoXqU3frgTYuaUoASMTGUvgqW0guXUjfACy0au1lkRIwhwuSeeKUWhkK5c79fyTZaG2U8lBB/xBlqjn9MAVwa96GbCRPAL4AnCL/4QyG0uhe86nL/WOXJsmDUjXc37povEeAjl1AMa9CgEzJYed2PQV97iJJRKFPnh1IRfJxzKHEMckGdI2NhasmyYEj506fuPjPRzjWOsdi9+LFbJ6mAirGjANl3WwEgG+2APCRAHjRR0pyNcJAoWE4JL5dNYnS1wqv7DnoM+6q7XSwMVuN73XWLjLVx1/Fz6YKNiY0fq13rWPZpEF2A2Dmh1qgQ9e5axvtvYOvq8n2STAefgy+UaO8pw/audXoUR4w63qcvKl3+QKfqyx+9zgJAP/3uRUBLDROsqAJW2d/UZlE5Ru/2vbH77kg3AAAAABJRU5ErkJggg==";
export { ct as I, nt as _ };
