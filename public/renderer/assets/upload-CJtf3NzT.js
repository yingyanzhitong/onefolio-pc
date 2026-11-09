import { eb as It, ea as Ut, g1 as Nt, g2 as Et } from "./index-H5P69xwE.js";
var At = { exports: {} };
(function (Be, We) {
  (function (ce, E) {
    Be.exports = E();
  })(Ut, function () {
    return (function (z) {
      var ce = {};
      function E(N) {
        if (ce[N]) return ce[N].exports;
        var O = (ce[N] = { i: N, l: !1, exports: {} });
        return (z[N].call(O.exports, O, O.exports, E), (O.l = !0), O.exports);
      }
      return (
        (E.m = z),
        (E.c = ce),
        (E.d = function (N, O, L) {
          E.o(N, O) || Object.defineProperty(N, O, { enumerable: !0, get: L });
        }),
        (E.r = function (N) {
          (typeof Symbol < "u" &&
            Symbol.toStringTag &&
            Object.defineProperty(N, Symbol.toStringTag, { value: "Module" }),
            Object.defineProperty(N, "__esModule", { value: !0 }));
        }),
        (E.t = function (N, O) {
          if (
            (O & 1 && (N = E(N)),
            O & 8 || (O & 4 && typeof N == "object" && N && N.__esModule))
          )
            return N;
          var L = Object.create(null);
          if (
            (E.r(L),
            Object.defineProperty(L, "default", { enumerable: !0, value: N }),
            O & 2 && typeof N != "string")
          )
            for (var j in N)
              E.d(
                L,
                j,
                function (M) {
                  return N[M];
                }.bind(null, j),
              );
          return L;
        }),
        (E.n = function (N) {
          var O =
            N && N.__esModule
              ? function () {
                  return N.default;
                }
              : function () {
                  return N;
                };
          return (E.d(O, "a", O), O);
        }),
        (E.o = function (N, O) {
          return Object.prototype.hasOwnProperty.call(N, O);
        }),
        (E.p = "/dist/"),
        E((E.s = "./index.js"))
      );
    })({
      "./index.js": function (z, ce, E) {
        var N = E("./src/cos.js");
        z.exports = N;
      },
      "./lib/base64.js": function (z, ce) {
        var E = (function (N) {
          N = N || {};
          var O = N.Base64,
            L = "2.1.9",
            j =
              "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",
            M = (function (r) {
              for (var c = {}, p = 0, I = r.length; p < I; p++)
                c[r.charAt(p)] = p;
              return c;
            })(j),
            i = String.fromCharCode,
            S = function (c) {
              if (c.length < 2) {
                var p = c.charCodeAt(0);
                return p < 128
                  ? c
                  : p < 2048
                    ? i(192 | (p >>> 6)) + i(128 | (p & 63))
                    : i(224 | ((p >>> 12) & 15)) +
                      i(128 | ((p >>> 6) & 63)) +
                      i(128 | (p & 63));
              } else {
                var p =
                  65536 +
                  (c.charCodeAt(0) - 55296) * 1024 +
                  (c.charCodeAt(1) - 56320);
                return (
                  i(240 | ((p >>> 18) & 7)) +
                  i(128 | ((p >>> 12) & 63)) +
                  i(128 | ((p >>> 6) & 63)) +
                  i(128 | (p & 63))
                );
              }
            },
            d = /[\uD800-\uDBFF][\uDC00-\uDFFFF]|[^\x00-\x7F]/g,
            y = function (c) {
              return c.replace(d, S);
            },
            f = function (c) {
              var p = [0, 2, 1][c.length % 3],
                I =
                  (c.charCodeAt(0) << 16) |
                  ((c.length > 1 ? c.charCodeAt(1) : 0) << 8) |
                  (c.length > 2 ? c.charCodeAt(2) : 0),
                x = [
                  j.charAt(I >>> 18),
                  j.charAt((I >>> 12) & 63),
                  p >= 2 ? "=" : j.charAt((I >>> 6) & 63),
                  p >= 1 ? "=" : j.charAt(I & 63),
                ];
              return x.join("");
            },
            C = N.btoa
              ? function (r) {
                  return N.btoa(r);
                }
              : function (r) {
                  return r.replace(/[\s\S]{1,3}/g, f);
                },
            R = function (r) {
              return C(y(r));
            },
            m = function (c, p) {
              return p
                ? R(String(c))
                    .replace(/[+\/]/g, function (I) {
                      return I == "+" ? "-" : "_";
                    })
                    .replace(/=/g, "")
                : R(String(c));
            },
            w = function (c) {
              return m(c, !0);
            },
            U = new RegExp(
              ["[À-ß][-¿]", "[à-ï][-¿]{2}", "[ð-÷][-¿]{3}"].join("|"),
              "g",
            ),
            H = function (c) {
              switch (c.length) {
                case 4:
                  var p =
                      ((7 & c.charCodeAt(0)) << 18) |
                      ((63 & c.charCodeAt(1)) << 12) |
                      ((63 & c.charCodeAt(2)) << 6) |
                      (63 & c.charCodeAt(3)),
                    I = p - 65536;
                  return i((I >>> 10) + 55296) + i((I & 1023) + 56320);
                case 3:
                  return i(
                    ((15 & c.charCodeAt(0)) << 12) |
                      ((63 & c.charCodeAt(1)) << 6) |
                      (63 & c.charCodeAt(2)),
                  );
                default:
                  return i(
                    ((31 & c.charCodeAt(0)) << 6) | (63 & c.charCodeAt(1)),
                  );
              }
            },
            q = function (c) {
              return c.replace(U, H);
            },
            h = function (c) {
              var p = c.length,
                I = p % 4,
                x =
                  (p > 0 ? M[c.charAt(0)] << 18 : 0) |
                  (p > 1 ? M[c.charAt(1)] << 12 : 0) |
                  (p > 2 ? M[c.charAt(2)] << 6 : 0) |
                  (p > 3 ? M[c.charAt(3)] : 0),
                F = [i(x >>> 16), i((x >>> 8) & 255), i(x & 255)];
              return ((F.length -= [0, 0, 2, 1][I]), F.join(""));
            },
            l = N.atob
              ? function (r) {
                  return N.atob(r);
                }
              : function (r) {
                  return r.replace(/[\s\S]{1,4}/g, h);
                },
            T = function (r) {
              return q(l(r));
            },
            s = function (c) {
              return T(
                String(c)
                  .replace(/[-_]/g, function (p) {
                    return p == "-" ? "+" : "/";
                  })
                  .replace(/[^A-Za-z0-9\+\/]/g, ""),
              );
            },
            o = function () {
              var c = N.Base64;
              return ((N.Base64 = O), c);
            },
            t = {
              VERSION: L,
              atob: l,
              btoa: C,
              fromBase64: s,
              toBase64: m,
              utob: y,
              encode: m,
              encodeURI: w,
              btou: q,
              decode: s,
              noConflict: o,
            };
          return t;
        })();
        z.exports = E;
      },
      "./lib/crypto.js": function (z, ce, E) {
        (function (N) {
          var O = E("./node_modules/@babel/runtime/helpers/typeof.js"),
            L =
              L ||
              (function (j, M) {
                var i = {},
                  S = (i.lib = {}),
                  d = function () {},
                  y = (S.Base = {
                    extend: function (h) {
                      d.prototype = this;
                      var l = new d();
                      return (
                        h && l.mixIn(h),
                        l.hasOwnProperty("init") ||
                          (l.init = function () {
                            l.$super.init.apply(this, arguments);
                          }),
                        (l.init.prototype = l),
                        (l.$super = this),
                        l
                      );
                    },
                    create: function () {
                      var h = this.extend();
                      return (h.init.apply(h, arguments), h);
                    },
                    init: function () {},
                    mixIn: function (h) {
                      for (var l in h) h.hasOwnProperty(l) && (this[l] = h[l]);
                      h.hasOwnProperty("toString") &&
                        (this.toString = h.toString);
                    },
                    clone: function () {
                      return this.init.prototype.extend(this);
                    },
                  }),
                  f = (S.WordArray = y.extend({
                    init: function (h, l) {
                      ((h = this.words = h || []),
                        (this.sigBytes = l != M ? l : 4 * h.length));
                    },
                    toString: function (h) {
                      return (h || R).stringify(this);
                    },
                    concat: function (h) {
                      var l = this.words,
                        T = h.words,
                        s = this.sigBytes;
                      if (((h = h.sigBytes), this.clamp(), s % 4))
                        for (var o = 0; o < h; o++)
                          l[(s + o) >>> 2] |=
                            ((T[o >>> 2] >>> (24 - 8 * (o % 4))) & 255) <<
                            (24 - 8 * ((s + o) % 4));
                      else if (65535 < T.length)
                        for (o = 0; o < h; o += 4)
                          l[(s + o) >>> 2] = T[o >>> 2];
                      else l.push.apply(l, T);
                      return ((this.sigBytes += h), this);
                    },
                    clamp: function () {
                      var h = this.words,
                        l = this.sigBytes;
                      ((h[l >>> 2] &= 4294967295 << (32 - 8 * (l % 4))),
                        (h.length = j.ceil(l / 4)));
                    },
                    clone: function () {
                      var h = y.clone.call(this);
                      return ((h.words = this.words.slice(0)), h);
                    },
                    random: function (h) {
                      for (var l = [], T = 0; T < h; T += 4)
                        l.push((4294967296 * j.random()) | 0);
                      return new f.init(l, h);
                    },
                  })),
                  C = (i.enc = {}),
                  R = (C.Hex = {
                    stringify: function (h) {
                      var l = h.words;
                      h = h.sigBytes;
                      for (var T = [], s = 0; s < h; s++) {
                        var o = (l[s >>> 2] >>> (24 - 8 * (s % 4))) & 255;
                        (T.push((o >>> 4).toString(16)),
                          T.push((o & 15).toString(16)));
                      }
                      return T.join("");
                    },
                    parse: function (h) {
                      for (var l = h.length, T = [], s = 0; s < l; s += 2)
                        T[s >>> 3] |=
                          parseInt(h.substr(s, 2), 16) << (24 - 4 * (s % 8));
                      return new f.init(T, l / 2);
                    },
                  }),
                  m = (C.Latin1 = {
                    stringify: function (h) {
                      var l = h.words;
                      h = h.sigBytes;
                      for (var T = [], s = 0; s < h; s++)
                        T.push(
                          String.fromCharCode(
                            (l[s >>> 2] >>> (24 - 8 * (s % 4))) & 255,
                          ),
                        );
                      return T.join("");
                    },
                    parse: function (h) {
                      for (var l = h.length, T = [], s = 0; s < l; s++)
                        T[s >>> 2] |=
                          (h.charCodeAt(s) & 255) << (24 - 8 * (s % 4));
                      return new f.init(T, l);
                    },
                  }),
                  w = (C.Utf8 = {
                    stringify: function (h) {
                      try {
                        return decodeURIComponent(escape(m.stringify(h)));
                      } catch {
                        throw Error("Malformed UTF-8 data");
                      }
                    },
                    parse: function (h) {
                      return m.parse(unescape(encodeURIComponent(h)));
                    },
                  }),
                  U = (S.BufferedBlockAlgorithm = y.extend({
                    reset: function () {
                      ((this._data = new f.init()), (this._nDataBytes = 0));
                    },
                    _append: function (h) {
                      (typeof h == "string" && (h = w.parse(h)),
                        this._data.concat(h),
                        (this._nDataBytes += h.sigBytes));
                    },
                    _process: function (h) {
                      var l = this._data,
                        T = l.words,
                        s = l.sigBytes,
                        o = this.blockSize,
                        t = s / (4 * o),
                        t = h
                          ? j.ceil(t)
                          : j.max((t | 0) - this._minBufferSize, 0);
                      if (((h = t * o), (s = j.min(4 * h, s)), h)) {
                        for (var r = 0; r < h; r += o)
                          this._doProcessBlock(T, r);
                        ((r = T.splice(0, h)), (l.sigBytes -= s));
                      }
                      return new f.init(r, s);
                    },
                    clone: function () {
                      var h = y.clone.call(this);
                      return ((h._data = this._data.clone()), h);
                    },
                    _minBufferSize: 0,
                  }));
                S.Hasher = U.extend({
                  cfg: y.extend(),
                  init: function (h) {
                    ((this.cfg = this.cfg.extend(h)), this.reset());
                  },
                  reset: function () {
                    (U.reset.call(this), this._doReset());
                  },
                  update: function (h) {
                    return (this._append(h), this._process(), this);
                  },
                  finalize: function (h) {
                    return (h && this._append(h), this._doFinalize());
                  },
                  blockSize: 16,
                  _createHelper: function (h) {
                    return function (l, T) {
                      return new h.init(T).finalize(l);
                    };
                  },
                  _createHmacHelper: function (h) {
                    return function (l, T) {
                      return new H.HMAC.init(h, T).finalize(l);
                    };
                  },
                });
                var H = (i.algo = {});
                return i;
              })(Math);
          ((function () {
            var j = L,
              d = j.lib,
              M = d.WordArray,
              i = d.Hasher,
              S = [],
              d = (j.algo.SHA1 = i.extend({
                _doReset: function () {
                  this._hash = new M.init([
                    1732584193, 4023233417, 2562383102, 271733878, 3285377520,
                  ]);
                },
                _doProcessBlock: function (f, C) {
                  for (
                    var R = this._hash.words,
                      m = R[0],
                      w = R[1],
                      U = R[2],
                      H = R[3],
                      q = R[4],
                      h = 0;
                    80 > h;
                    h++
                  ) {
                    if (16 > h) S[h] = f[C + h] | 0;
                    else {
                      var l = S[h - 3] ^ S[h - 8] ^ S[h - 14] ^ S[h - 16];
                      S[h] = (l << 1) | (l >>> 31);
                    }
                    ((l = ((m << 5) | (m >>> 27)) + q + S[h]),
                      (l =
                        20 > h
                          ? l + (((w & U) | (~w & H)) + 1518500249)
                          : 40 > h
                            ? l + ((w ^ U ^ H) + 1859775393)
                            : 60 > h
                              ? l + (((w & U) | (w & H) | (U & H)) - 1894007588)
                              : l + ((w ^ U ^ H) - 899497514)),
                      (q = H),
                      (H = U),
                      (U = (w << 30) | (w >>> 2)),
                      (w = m),
                      (m = l));
                  }
                  ((R[0] = (R[0] + m) | 0),
                    (R[1] = (R[1] + w) | 0),
                    (R[2] = (R[2] + U) | 0),
                    (R[3] = (R[3] + H) | 0),
                    (R[4] = (R[4] + q) | 0));
                },
                _doFinalize: function () {
                  var f = this._data,
                    C = f.words,
                    R = 8 * this._nDataBytes,
                    m = 8 * f.sigBytes;
                  return (
                    (C[m >>> 5] |= 128 << (24 - (m % 32))),
                    (C[(((m + 64) >>> 9) << 4) + 14] = Math.floor(
                      R / 4294967296,
                    )),
                    (C[(((m + 64) >>> 9) << 4) + 15] = R),
                    (f.sigBytes = 4 * C.length),
                    this._process(),
                    this._hash
                  );
                },
                clone: function () {
                  var f = i.clone.call(this);
                  return ((f._hash = this._hash.clone()), f);
                },
              }));
            ((j.SHA1 = i._createHelper(d)),
              (j.HmacSHA1 = i._createHmacHelper(d)));
          })(),
            (function () {
              var j = L,
                M = j.enc.Utf8;
              j.algo.HMAC = j.lib.Base.extend({
                init: function (S, d) {
                  ((S = this._hasher = new S.init()),
                    typeof d == "string" && (d = M.parse(d)));
                  var y = S.blockSize,
                    f = 4 * y;
                  (d.sigBytes > f && (d = S.finalize(d)), d.clamp());
                  for (
                    var C = (this._oKey = d.clone()),
                      R = (this._iKey = d.clone()),
                      m = C.words,
                      w = R.words,
                      U = 0;
                    U < y;
                    U++
                  )
                    ((m[U] ^= 1549556828), (w[U] ^= 909522486));
                  ((C.sigBytes = R.sigBytes = f), this.reset());
                },
                reset: function () {
                  var S = this._hasher;
                  (S.reset(), S.update(this._iKey));
                },
                update: function (S) {
                  return (this._hasher.update(S), this);
                },
                finalize: function (S) {
                  var d = this._hasher;
                  return (
                    (S = d.finalize(S)),
                    d.reset(),
                    d.finalize(this._oKey.clone().concat(S))
                  );
                },
              });
            })(),
            (function () {
              var j = L,
                M = j.lib,
                i = M.WordArray,
                S = j.enc;
              S.Base64 = {
                stringify: function (y) {
                  var f = y.words,
                    C = y.sigBytes,
                    R = this._map;
                  y.clamp();
                  for (var m = [], w = 0; w < C; w += 3)
                    for (
                      var U = (f[w >>> 2] >>> (24 - (w % 4) * 8)) & 255,
                        H =
                          (f[(w + 1) >>> 2] >>> (24 - ((w + 1) % 4) * 8)) & 255,
                        q =
                          (f[(w + 2) >>> 2] >>> (24 - ((w + 2) % 4) * 8)) & 255,
                        h = (U << 16) | (H << 8) | q,
                        l = 0;
                      l < 4 && w + l * 0.75 < C;
                      l++
                    )
                      m.push(R.charAt((h >>> (6 * (3 - l))) & 63));
                  var T = R.charAt(64);
                  if (T) for (; m.length % 4;) m.push(T);
                  return m.join("");
                },
                parse: function (y) {
                  var f = y.length,
                    C = this._map,
                    R = C.charAt(64);
                  if (R) {
                    var m = y.indexOf(R);
                    m != -1 && (f = m);
                  }
                  for (var w = [], U = 0, H = 0; H < f; H++)
                    if (H % 4) {
                      var q = C.indexOf(y.charAt(H - 1)) << ((H % 4) * 2),
                        h = C.indexOf(y.charAt(H)) >>> (6 - (H % 4) * 2);
                      ((w[U >>> 2] |= (q | h) << (24 - (U % 4) * 8)), U++);
                    }
                  return i.create(w, U);
                },
                _map: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=",
              };
            })(),
            O(N) === "object" ? (N.exports = L) : (window.CryptoJS = L));
        }).call(this, E("./node_modules/webpack/buildin/module.js")(z));
      },
      "./lib/md5.js": function (z, ce, E) {
        (function (N) {
          var O,
            L = E("./node_modules/@babel/runtime/helpers/typeof.js");
          (function () {
            var j =
                (typeof window > "u" ? "undefined" : L(window)) === "object",
              M = j ? window : {};
            M.JS_MD5_NO_WINDOW && (j = !1);
            var i =
              !j && (typeof self > "u" ? "undefined" : L(self)) === "object";
            i && (M = self);
            var S = !M.JS_MD5_NO_COMMON_JS && L(N) === "object" && N.exports,
              d = E("./node_modules/webpack/buildin/amd-options.js"),
              y = !M.JS_MD5_NO_ARRAY_BUFFER && typeof ArrayBuffer < "u",
              f = "0123456789abcdef".split(""),
              C = [128, 32768, 8388608, -2147483648],
              R = [0, 8, 16, 24],
              m = ["hex", "array", "digest", "buffer", "arrayBuffer", "base64"],
              w =
                "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".split(
                  "",
                ),
              U = [],
              H;
            if (y) {
              var q = new ArrayBuffer(68);
              ((H = new Uint8Array(q)), (U = new Uint32Array(q)));
            }
            ((M.JS_MD5_NO_NODE_JS || !Array.isArray) &&
              (Array.isArray = function (o) {
                return Object.prototype.toString.call(o) === "[object Array]";
              }),
              y &&
                (M.JS_MD5_NO_ARRAY_BUFFER_IS_VIEW || !ArrayBuffer.isView) &&
                (ArrayBuffer.isView = function (o) {
                  return (
                    L(o) === "object" &&
                    o.buffer &&
                    o.buffer.constructor === ArrayBuffer
                  );
                }));
            var h = function (t) {
                return function (r, c) {
                  return new T(!0).update(r, c)[t]();
                };
              },
              l = function () {
                var t = h("hex");
                ((t.getCtx = t.create =
                  function () {
                    return new T();
                  }),
                  (t.update = function (p) {
                    return t.create().update(p);
                  }));
                for (var r = 0; r < m.length; ++r) {
                  var c = m[r];
                  t[c] = h(c);
                }
                return t;
              };
            function T(o) {
              if (o)
                ((U[0] =
                  U[16] =
                  U[1] =
                  U[2] =
                  U[3] =
                  U[4] =
                  U[5] =
                  U[6] =
                  U[7] =
                  U[8] =
                  U[9] =
                  U[10] =
                  U[11] =
                  U[12] =
                  U[13] =
                  U[14] =
                  U[15] =
                    0),
                  (this.blocks = U),
                  (this.buffer8 = H));
              else if (y) {
                var t = new ArrayBuffer(68);
                ((this.buffer8 = new Uint8Array(t)),
                  (this.blocks = new Uint32Array(t)));
              } else
                this.blocks = [
                  0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
                ];
              ((this.h0 =
                this.h1 =
                this.h2 =
                this.h3 =
                this.start =
                this.bytes =
                this.hBytes =
                  0),
                (this.finalized = this.hashed = !1),
                (this.first = !0));
            }
            ((T.prototype.update = function (o, t) {
              if (!this.finalized) {
                for (
                  var r,
                    c = 0,
                    p,
                    I = o.length,
                    x = this.blocks,
                    F = this.buffer8;
                  c < I;
                ) {
                  if (
                    (this.hashed &&
                      ((this.hashed = !1),
                      (x[0] = x[16]),
                      (x[16] =
                        x[1] =
                        x[2] =
                        x[3] =
                        x[4] =
                        x[5] =
                        x[6] =
                        x[7] =
                        x[8] =
                        x[9] =
                        x[10] =
                        x[11] =
                        x[12] =
                        x[13] =
                        x[14] =
                        x[15] =
                          0)),
                    y)
                  )
                    for (p = this.start; c < I && p < 64; ++c)
                      ((r = o.charCodeAt(c)),
                        t || r < 128
                          ? (F[p++] = r)
                          : r < 2048
                            ? ((F[p++] = 192 | (r >> 6)),
                              (F[p++] = 128 | (r & 63)))
                            : r < 55296 || r >= 57344
                              ? ((F[p++] = 224 | (r >> 12)),
                                (F[p++] = 128 | ((r >> 6) & 63)),
                                (F[p++] = 128 | (r & 63)))
                              : ((r =
                                  65536 +
                                  (((r & 1023) << 10) |
                                    (o.charCodeAt(++c) & 1023))),
                                (F[p++] = 240 | (r >> 18)),
                                (F[p++] = 128 | ((r >> 12) & 63)),
                                (F[p++] = 128 | ((r >> 6) & 63)),
                                (F[p++] = 128 | (r & 63))));
                  else
                    for (p = this.start; c < I && p < 64; ++c)
                      ((r = o.charCodeAt(c)),
                        t || r < 128
                          ? (x[p >> 2] |= r << R[p++ & 3])
                          : r < 2048
                            ? ((x[p >> 2] |= (192 | (r >> 6)) << R[p++ & 3]),
                              (x[p >> 2] |= (128 | (r & 63)) << R[p++ & 3]))
                            : r < 55296 || r >= 57344
                              ? ((x[p >> 2] |= (224 | (r >> 12)) << R[p++ & 3]),
                                (x[p >> 2] |=
                                  (128 | ((r >> 6) & 63)) << R[p++ & 3]),
                                (x[p >> 2] |= (128 | (r & 63)) << R[p++ & 3]))
                              : ((r =
                                  65536 +
                                  (((r & 1023) << 10) |
                                    (o.charCodeAt(++c) & 1023))),
                                (x[p >> 2] |= (240 | (r >> 18)) << R[p++ & 3]),
                                (x[p >> 2] |=
                                  (128 | ((r >> 12) & 63)) << R[p++ & 3]),
                                (x[p >> 2] |=
                                  (128 | ((r >> 6) & 63)) << R[p++ & 3]),
                                (x[p >> 2] |= (128 | (r & 63)) << R[p++ & 3])));
                  ((this.lastByteIndex = p),
                    (this.bytes += p - this.start),
                    p >= 64
                      ? ((this.start = p - 64), this.hash(), (this.hashed = !0))
                      : (this.start = p));
                }
                return (
                  this.bytes > 4294967295 &&
                    ((this.hBytes += (this.bytes / 4294967296) << 0),
                    (this.bytes = this.bytes % 4294967296)),
                  this
                );
              }
            }),
              (T.prototype.finalize = function () {
                if (!this.finalized) {
                  this.finalized = !0;
                  var o = this.blocks,
                    t = this.lastByteIndex;
                  ((o[t >> 2] |= C[t & 3]),
                    t >= 56 &&
                      (this.hashed || this.hash(),
                      (o[0] = o[16]),
                      (o[16] =
                        o[1] =
                        o[2] =
                        o[3] =
                        o[4] =
                        o[5] =
                        o[6] =
                        o[7] =
                        o[8] =
                        o[9] =
                        o[10] =
                        o[11] =
                        o[12] =
                        o[13] =
                        o[14] =
                        o[15] =
                          0)),
                    (o[14] = this.bytes << 3),
                    (o[15] = (this.hBytes << 3) | (this.bytes >>> 29)),
                    this.hash());
                }
              }),
              (T.prototype.hash = function () {
                var o,
                  t,
                  r,
                  c,
                  p,
                  I,
                  x = this.blocks;
                (this.first
                  ? ((o = x[0] - 680876937),
                    (o = (((o << 7) | (o >>> 25)) - 271733879) << 0),
                    (c = (-1732584194 ^ (o & 2004318071)) + x[1] - 117830708),
                    (c = (((c << 12) | (c >>> 20)) + o) << 0),
                    (r =
                      (-271733879 ^ (c & (o ^ -271733879))) +
                      x[2] -
                      1126478375),
                    (r = (((r << 17) | (r >>> 15)) + c) << 0),
                    (t = (o ^ (r & (c ^ o))) + x[3] - 1316259209),
                    (t = (((t << 22) | (t >>> 10)) + r) << 0))
                  : ((o = this.h0),
                    (t = this.h1),
                    (r = this.h2),
                    (c = this.h3),
                    (o += (c ^ (t & (r ^ c))) + x[0] - 680876936),
                    (o = (((o << 7) | (o >>> 25)) + t) << 0),
                    (c += (r ^ (o & (t ^ r))) + x[1] - 389564586),
                    (c = (((c << 12) | (c >>> 20)) + o) << 0),
                    (r += (t ^ (c & (o ^ t))) + x[2] + 606105819),
                    (r = (((r << 17) | (r >>> 15)) + c) << 0),
                    (t += (o ^ (r & (c ^ o))) + x[3] - 1044525330),
                    (t = (((t << 22) | (t >>> 10)) + r) << 0)),
                  (o += (c ^ (t & (r ^ c))) + x[4] - 176418897),
                  (o = (((o << 7) | (o >>> 25)) + t) << 0),
                  (c += (r ^ (o & (t ^ r))) + x[5] + 1200080426),
                  (c = (((c << 12) | (c >>> 20)) + o) << 0),
                  (r += (t ^ (c & (o ^ t))) + x[6] - 1473231341),
                  (r = (((r << 17) | (r >>> 15)) + c) << 0),
                  (t += (o ^ (r & (c ^ o))) + x[7] - 45705983),
                  (t = (((t << 22) | (t >>> 10)) + r) << 0),
                  (o += (c ^ (t & (r ^ c))) + x[8] + 1770035416),
                  (o = (((o << 7) | (o >>> 25)) + t) << 0),
                  (c += (r ^ (o & (t ^ r))) + x[9] - 1958414417),
                  (c = (((c << 12) | (c >>> 20)) + o) << 0),
                  (r += (t ^ (c & (o ^ t))) + x[10] - 42063),
                  (r = (((r << 17) | (r >>> 15)) + c) << 0),
                  (t += (o ^ (r & (c ^ o))) + x[11] - 1990404162),
                  (t = (((t << 22) | (t >>> 10)) + r) << 0),
                  (o += (c ^ (t & (r ^ c))) + x[12] + 1804603682),
                  (o = (((o << 7) | (o >>> 25)) + t) << 0),
                  (c += (r ^ (o & (t ^ r))) + x[13] - 40341101),
                  (c = (((c << 12) | (c >>> 20)) + o) << 0),
                  (r += (t ^ (c & (o ^ t))) + x[14] - 1502002290),
                  (r = (((r << 17) | (r >>> 15)) + c) << 0),
                  (t += (o ^ (r & (c ^ o))) + x[15] + 1236535329),
                  (t = (((t << 22) | (t >>> 10)) + r) << 0),
                  (o += (r ^ (c & (t ^ r))) + x[1] - 165796510),
                  (o = (((o << 5) | (o >>> 27)) + t) << 0),
                  (c += (t ^ (r & (o ^ t))) + x[6] - 1069501632),
                  (c = (((c << 9) | (c >>> 23)) + o) << 0),
                  (r += (o ^ (t & (c ^ o))) + x[11] + 643717713),
                  (r = (((r << 14) | (r >>> 18)) + c) << 0),
                  (t += (c ^ (o & (r ^ c))) + x[0] - 373897302),
                  (t = (((t << 20) | (t >>> 12)) + r) << 0),
                  (o += (r ^ (c & (t ^ r))) + x[5] - 701558691),
                  (o = (((o << 5) | (o >>> 27)) + t) << 0),
                  (c += (t ^ (r & (o ^ t))) + x[10] + 38016083),
                  (c = (((c << 9) | (c >>> 23)) + o) << 0),
                  (r += (o ^ (t & (c ^ o))) + x[15] - 660478335),
                  (r = (((r << 14) | (r >>> 18)) + c) << 0),
                  (t += (c ^ (o & (r ^ c))) + x[4] - 405537848),
                  (t = (((t << 20) | (t >>> 12)) + r) << 0),
                  (o += (r ^ (c & (t ^ r))) + x[9] + 568446438),
                  (o = (((o << 5) | (o >>> 27)) + t) << 0),
                  (c += (t ^ (r & (o ^ t))) + x[14] - 1019803690),
                  (c = (((c << 9) | (c >>> 23)) + o) << 0),
                  (r += (o ^ (t & (c ^ o))) + x[3] - 187363961),
                  (r = (((r << 14) | (r >>> 18)) + c) << 0),
                  (t += (c ^ (o & (r ^ c))) + x[8] + 1163531501),
                  (t = (((t << 20) | (t >>> 12)) + r) << 0),
                  (o += (r ^ (c & (t ^ r))) + x[13] - 1444681467),
                  (o = (((o << 5) | (o >>> 27)) + t) << 0),
                  (c += (t ^ (r & (o ^ t))) + x[2] - 51403784),
                  (c = (((c << 9) | (c >>> 23)) + o) << 0),
                  (r += (o ^ (t & (c ^ o))) + x[7] + 1735328473),
                  (r = (((r << 14) | (r >>> 18)) + c) << 0),
                  (t += (c ^ (o & (r ^ c))) + x[12] - 1926607734),
                  (t = (((t << 20) | (t >>> 12)) + r) << 0),
                  (p = t ^ r),
                  (o += (p ^ c) + x[5] - 378558),
                  (o = (((o << 4) | (o >>> 28)) + t) << 0),
                  (c += (p ^ o) + x[8] - 2022574463),
                  (c = (((c << 11) | (c >>> 21)) + o) << 0),
                  (I = c ^ o),
                  (r += (I ^ t) + x[11] + 1839030562),
                  (r = (((r << 16) | (r >>> 16)) + c) << 0),
                  (t += (I ^ r) + x[14] - 35309556),
                  (t = (((t << 23) | (t >>> 9)) + r) << 0),
                  (p = t ^ r),
                  (o += (p ^ c) + x[1] - 1530992060),
                  (o = (((o << 4) | (o >>> 28)) + t) << 0),
                  (c += (p ^ o) + x[4] + 1272893353),
                  (c = (((c << 11) | (c >>> 21)) + o) << 0),
                  (I = c ^ o),
                  (r += (I ^ t) + x[7] - 155497632),
                  (r = (((r << 16) | (r >>> 16)) + c) << 0),
                  (t += (I ^ r) + x[10] - 1094730640),
                  (t = (((t << 23) | (t >>> 9)) + r) << 0),
                  (p = t ^ r),
                  (o += (p ^ c) + x[13] + 681279174),
                  (o = (((o << 4) | (o >>> 28)) + t) << 0),
                  (c += (p ^ o) + x[0] - 358537222),
                  (c = (((c << 11) | (c >>> 21)) + o) << 0),
                  (I = c ^ o),
                  (r += (I ^ t) + x[3] - 722521979),
                  (r = (((r << 16) | (r >>> 16)) + c) << 0),
                  (t += (I ^ r) + x[6] + 76029189),
                  (t = (((t << 23) | (t >>> 9)) + r) << 0),
                  (p = t ^ r),
                  (o += (p ^ c) + x[9] - 640364487),
                  (o = (((o << 4) | (o >>> 28)) + t) << 0),
                  (c += (p ^ o) + x[12] - 421815835),
                  (c = (((c << 11) | (c >>> 21)) + o) << 0),
                  (I = c ^ o),
                  (r += (I ^ t) + x[15] + 530742520),
                  (r = (((r << 16) | (r >>> 16)) + c) << 0),
                  (t += (I ^ r) + x[2] - 995338651),
                  (t = (((t << 23) | (t >>> 9)) + r) << 0),
                  (o += (r ^ (t | ~c)) + x[0] - 198630844),
                  (o = (((o << 6) | (o >>> 26)) + t) << 0),
                  (c += (t ^ (o | ~r)) + x[7] + 1126891415),
                  (c = (((c << 10) | (c >>> 22)) + o) << 0),
                  (r += (o ^ (c | ~t)) + x[14] - 1416354905),
                  (r = (((r << 15) | (r >>> 17)) + c) << 0),
                  (t += (c ^ (r | ~o)) + x[5] - 57434055),
                  (t = (((t << 21) | (t >>> 11)) + r) << 0),
                  (o += (r ^ (t | ~c)) + x[12] + 1700485571),
                  (o = (((o << 6) | (o >>> 26)) + t) << 0),
                  (c += (t ^ (o | ~r)) + x[3] - 1894986606),
                  (c = (((c << 10) | (c >>> 22)) + o) << 0),
                  (r += (o ^ (c | ~t)) + x[10] - 1051523),
                  (r = (((r << 15) | (r >>> 17)) + c) << 0),
                  (t += (c ^ (r | ~o)) + x[1] - 2054922799),
                  (t = (((t << 21) | (t >>> 11)) + r) << 0),
                  (o += (r ^ (t | ~c)) + x[8] + 1873313359),
                  (o = (((o << 6) | (o >>> 26)) + t) << 0),
                  (c += (t ^ (o | ~r)) + x[15] - 30611744),
                  (c = (((c << 10) | (c >>> 22)) + o) << 0),
                  (r += (o ^ (c | ~t)) + x[6] - 1560198380),
                  (r = (((r << 15) | (r >>> 17)) + c) << 0),
                  (t += (c ^ (r | ~o)) + x[13] + 1309151649),
                  (t = (((t << 21) | (t >>> 11)) + r) << 0),
                  (o += (r ^ (t | ~c)) + x[4] - 145523070),
                  (o = (((o << 6) | (o >>> 26)) + t) << 0),
                  (c += (t ^ (o | ~r)) + x[11] - 1120210379),
                  (c = (((c << 10) | (c >>> 22)) + o) << 0),
                  (r += (o ^ (c | ~t)) + x[2] + 718787259),
                  (r = (((r << 15) | (r >>> 17)) + c) << 0),
                  (t += (c ^ (r | ~o)) + x[9] - 343485551),
                  (t = (((t << 21) | (t >>> 11)) + r) << 0),
                  this.first
                    ? ((this.h0 = (o + 1732584193) << 0),
                      (this.h1 = (t - 271733879) << 0),
                      (this.h2 = (r - 1732584194) << 0),
                      (this.h3 = (c + 271733878) << 0),
                      (this.first = !1))
                    : ((this.h0 = (this.h0 + o) << 0),
                      (this.h1 = (this.h1 + t) << 0),
                      (this.h2 = (this.h2 + r) << 0),
                      (this.h3 = (this.h3 + c) << 0)));
              }),
              (T.prototype.hex = function () {
                this.finalize();
                var o = this.h0,
                  t = this.h1,
                  r = this.h2,
                  c = this.h3;
                return (
                  f[(o >> 4) & 15] +
                  f[o & 15] +
                  f[(o >> 12) & 15] +
                  f[(o >> 8) & 15] +
                  f[(o >> 20) & 15] +
                  f[(o >> 16) & 15] +
                  f[(o >> 28) & 15] +
                  f[(o >> 24) & 15] +
                  f[(t >> 4) & 15] +
                  f[t & 15] +
                  f[(t >> 12) & 15] +
                  f[(t >> 8) & 15] +
                  f[(t >> 20) & 15] +
                  f[(t >> 16) & 15] +
                  f[(t >> 28) & 15] +
                  f[(t >> 24) & 15] +
                  f[(r >> 4) & 15] +
                  f[r & 15] +
                  f[(r >> 12) & 15] +
                  f[(r >> 8) & 15] +
                  f[(r >> 20) & 15] +
                  f[(r >> 16) & 15] +
                  f[(r >> 28) & 15] +
                  f[(r >> 24) & 15] +
                  f[(c >> 4) & 15] +
                  f[c & 15] +
                  f[(c >> 12) & 15] +
                  f[(c >> 8) & 15] +
                  f[(c >> 20) & 15] +
                  f[(c >> 16) & 15] +
                  f[(c >> 28) & 15] +
                  f[(c >> 24) & 15]
                );
              }),
              (T.prototype.toString = T.prototype.hex),
              (T.prototype.digest = function (o) {
                if (o === "hex") return this.hex();
                this.finalize();
                var t = this.h0,
                  r = this.h1,
                  c = this.h2,
                  p = this.h3,
                  I = [
                    t & 255,
                    (t >> 8) & 255,
                    (t >> 16) & 255,
                    (t >> 24) & 255,
                    r & 255,
                    (r >> 8) & 255,
                    (r >> 16) & 255,
                    (r >> 24) & 255,
                    c & 255,
                    (c >> 8) & 255,
                    (c >> 16) & 255,
                    (c >> 24) & 255,
                    p & 255,
                    (p >> 8) & 255,
                    (p >> 16) & 255,
                    (p >> 24) & 255,
                  ];
                return I;
              }),
              (T.prototype.array = T.prototype.digest),
              (T.prototype.arrayBuffer = function () {
                this.finalize();
                var o = new ArrayBuffer(16),
                  t = new Uint32Array(o);
                return (
                  (t[0] = this.h0),
                  (t[1] = this.h1),
                  (t[2] = this.h2),
                  (t[3] = this.h3),
                  o
                );
              }),
              (T.prototype.buffer = T.prototype.arrayBuffer),
              (T.prototype.base64 = function () {
                for (var o, t, r, c = "", p = this.array(), I = 0; I < 15;)
                  ((o = p[I++]),
                    (t = p[I++]),
                    (r = p[I++]),
                    (c +=
                      w[o >>> 2] +
                      w[((o << 4) | (t >>> 4)) & 63] +
                      w[((t << 2) | (r >>> 6)) & 63] +
                      w[r & 63]));
                return (
                  (o = p[I]),
                  (c += w[o >>> 2] + w[(o << 4) & 63] + "=="),
                  c
                );
              }));
            var s = l();
            S
              ? (N.exports = s)
              : ((M.md5 = s),
                d &&
                  ((O = function () {
                    return s;
                  }.call(s, E, s, N)),
                  O !== void 0 && (N.exports = O)));
          })();
        }).call(this, E("./node_modules/webpack/buildin/module.js")(z));
      },
      "./lib/request.js": function (z, ce, E) {
        var N = E("./node_modules/@babel/runtime/helpers/typeof.js"),
          O = function (d) {
            switch (N(d)) {
              case "string":
                return d;
              case "boolean":
                return d ? "true" : "false";
              case "number":
                return isFinite(d) ? d : "";
              default:
                return "";
            }
          },
          L = function (d, y, f, C) {
            return (
              (y = y || "&"),
              (f = f || "="),
              d === null && (d = void 0),
              N(d) === "object"
                ? Object.keys(d)
                    .map(function (R) {
                      var m = encodeURIComponent(O(R)) + f;
                      return Array.isArray(d[R])
                        ? d[R].map(function (w) {
                            return m + encodeURIComponent(O(w));
                          }).join(y)
                        : m + encodeURIComponent(O(d[R]));
                    })
                    .filter(Boolean)
                    .join(y)
                : ""
            );
          },
          j = function (d, y, f) {
            var C = {},
              R = y.getAllResponseHeaders();
            return (
              R &&
                R.length > 0 &&
                R.trim()
                  .split(
                    `
`,
                  )
                  .forEach(function (m) {
                    if (m) {
                      var w = m.indexOf(":"),
                        U = m.substr(0, w).trim().toLowerCase(),
                        H = m.substr(w + 1).trim();
                      C[U] = H;
                    }
                  }),
              {
                error: d,
                statusCode: y.status,
                statusMessage: y.statusText,
                headers: C,
                body: f,
              }
            );
          },
          M = function (d, y) {
            return !y && y === "text" ? d.responseText : d.response;
          },
          i = function (d, y) {
            var f = (d.method || "GET").toUpperCase(),
              C = d.url;
            if (d.qs) {
              var R = L(d.qs);
              R && (C += (C.indexOf("?") === -1 ? "?" : "&") + R);
            }
            var m = new XMLHttpRequest();
            if (
              (m.open(f, C, !0),
              (m.responseType = d.dataType || "text"),
              d.xhrFields)
            )
              for (var w in d.xhrFields) m[w] = d.xhrFields[w];
            var U = d.headers;
            if (U)
              for (var H in U)
                U.hasOwnProperty(H) &&
                  H.toLowerCase() !== "content-length" &&
                  H.toLowerCase() !== "user-agent" &&
                  H.toLowerCase() !== "origin" &&
                  H.toLowerCase() !== "host" &&
                  m.setRequestHeader(H, U[H]);
            return (
              d.onProgress && m.upload && (m.upload.onprogress = d.onProgress),
              d.onDownloadProgress && (m.onprogress = d.onDownloadProgress),
              d.timeout && (m.timeout = d.timeout),
              (m.ontimeout = function (q) {
                var h = new Error("timeout");
                y(j(h, m));
              }),
              (m.onload = function () {
                y(j(null, m, M(m, d.dataType)));
              }),
              (m.onerror = function (q) {
                var h = M(m, d.dataType);
                if (h) y(j(null, m, h));
                else {
                  var l = m.statusText;
                  (!l &&
                    m.status === 0 &&
                    (l = new Error("CORS blocked or network error")),
                    y(j(l, m, h)));
                }
              }),
              m.send(d.body || ""),
              m
            );
          };
        z.exports = i;
      },
      "./node_modules/@babel/runtime/helpers/classCallCheck.js": function (
        z,
        ce,
      ) {
        function E(N, O) {
          if (!(N instanceof O))
            throw new TypeError("Cannot call a class as a function");
        }
        ((z.exports = E),
          (z.exports.__esModule = !0),
          (z.exports.default = z.exports));
      },
      "./node_modules/@babel/runtime/helpers/createClass.js": function (
        z,
        ce,
        E,
      ) {
        var N = E("./node_modules/@babel/runtime/helpers/toPropertyKey.js");
        function O(j, M) {
          for (var i = 0; i < M.length; i++) {
            var S = M[i];
            ((S.enumerable = S.enumerable || !1),
              (S.configurable = !0),
              "value" in S && (S.writable = !0),
              Object.defineProperty(j, N(S.key), S));
          }
        }
        function L(j, M, i) {
          return (
            M && O(j.prototype, M),
            i && O(j, i),
            Object.defineProperty(j, "prototype", { writable: !1 }),
            j
          );
        }
        ((z.exports = L),
          (z.exports.__esModule = !0),
          (z.exports.default = z.exports));
      },
      "./node_modules/@babel/runtime/helpers/defineProperty.js": function (
        z,
        ce,
        E,
      ) {
        var N = E("./node_modules/@babel/runtime/helpers/toPropertyKey.js");
        function O(L, j, M) {
          return (
            (j = N(j)) in L
              ? Object.defineProperty(L, j, {
                  value: M,
                  enumerable: !0,
                  configurable: !0,
                  writable: !0,
                })
              : (L[j] = M),
            L
          );
        }
        ((z.exports = O),
          (z.exports.__esModule = !0),
          (z.exports.default = z.exports));
      },
      "./node_modules/@babel/runtime/helpers/toPrimitive.js": function (
        z,
        ce,
        E,
      ) {
        var N = E("./node_modules/@babel/runtime/helpers/typeof.js").default;
        function O(L, j) {
          if (N(L) != "object" || !L) return L;
          var M = L[Symbol.toPrimitive];
          if (M !== void 0) {
            var i = M.call(L, j || "default");
            if (N(i) != "object") return i;
            throw new TypeError("@@toPrimitive must return a primitive value.");
          }
          return (j === "string" ? String : Number)(L);
        }
        ((z.exports = O),
          (z.exports.__esModule = !0),
          (z.exports.default = z.exports));
      },
      "./node_modules/@babel/runtime/helpers/toPropertyKey.js": function (
        z,
        ce,
        E,
      ) {
        var N = E("./node_modules/@babel/runtime/helpers/typeof.js").default,
          O = E("./node_modules/@babel/runtime/helpers/toPrimitive.js");
        function L(j) {
          var M = O(j, "string");
          return N(M) == "symbol" ? M : M + "";
        }
        ((z.exports = L),
          (z.exports.__esModule = !0),
          (z.exports.default = z.exports));
      },
      "./node_modules/@babel/runtime/helpers/typeof.js": function (z, ce) {
        function E(N) {
          "@babel/helpers - typeof";
          return (
            (z.exports = E =
              typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
                ? function (O) {
                    return typeof O;
                  }
                : function (O) {
                    return O &&
                      typeof Symbol == "function" &&
                      O.constructor === Symbol &&
                      O !== Symbol.prototype
                      ? "symbol"
                      : typeof O;
                  }),
            (z.exports.__esModule = !0),
            (z.exports.default = z.exports),
            E(N)
          );
        }
        ((z.exports = E),
          (z.exports.__esModule = !0),
          (z.exports.default = z.exports));
      },
      "./node_modules/fast-xml-parser/src/fxp.js": function (z, ce, E) {
        const N = E("./node_modules/fast-xml-parser/src/validator.js"),
          O = E("./node_modules/fast-xml-parser/src/xmlparser/XMLParser.js"),
          L = E("./node_modules/fast-xml-parser/src/xmlbuilder/json2xml.js");
        z.exports = { XMLParser: O, XMLValidator: N, XMLBuilder: L };
      },
      "./node_modules/fast-xml-parser/src/ignoreAttributes.js": function (
        z,
        ce,
      ) {
        function E(N) {
          return typeof N == "function"
            ? N
            : Array.isArray(N)
              ? (O) => {
                  for (const L of N)
                    if (
                      (typeof L == "string" && O === L) ||
                      (L instanceof RegExp && L.test(O))
                    )
                      return !0;
                }
              : () => !1;
        }
        z.exports = E;
      },
      "./node_modules/fast-xml-parser/src/util.js": function (z, ce, E) {
        const N =
            ":A-Za-z_\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD",
          O = N + "\\-.\\d\\u00B7\\u0300-\\u036F\\u203F-\\u2040",
          L = "[" + N + "][" + O + "]*",
          j = new RegExp("^" + L + "$"),
          M = function (S, d) {
            const y = [];
            let f = d.exec(S);
            for (; f;) {
              const C = [];
              C.startIndex = d.lastIndex - f[0].length;
              const R = f.length;
              for (let m = 0; m < R; m++) C.push(f[m]);
              (y.push(C), (f = d.exec(S)));
            }
            return y;
          },
          i = function (S) {
            const d = j.exec(S);
            return !(d === null || typeof d > "u");
          };
        ((ce.isExist = function (S) {
          return typeof S < "u";
        }),
          (ce.isEmptyObject = function (S) {
            return Object.keys(S).length === 0;
          }),
          (ce.merge = function (S, d, y) {
            if (d) {
              const f = Object.keys(d),
                C = f.length;
              for (let R = 0; R < C; R++)
                y === "strict" ? (S[f[R]] = [d[f[R]]]) : (S[f[R]] = d[f[R]]);
            }
          }),
          (ce.getValue = function (S) {
            return ce.isExist(S) ? S : "";
          }),
          (ce.isName = i),
          (ce.getAllMatches = M),
          (ce.nameRegexp = L));
      },
      "./node_modules/fast-xml-parser/src/validator.js": function (z, ce, E) {
        const N = E("./node_modules/fast-xml-parser/src/util.js"),
          O = { allowBooleanAttributes: !1, unpairedTags: [] };
        ce.validate = function (h, l) {
          l = Object.assign({}, O, l);
          const T = [];
          let s = !1,
            o = !1;
          h[0] === "\uFEFF" && (h = h.substr(1));
          for (let t = 0; t < h.length; t++)
            if (h[t] === "<" && h[t + 1] === "?") {
              if (((t += 2), (t = j(h, t)), t.err)) return t;
            } else if (h[t] === "<") {
              let r = t;
              if ((t++, h[t] === "!")) {
                t = M(h, t);
                continue;
              } else {
                let c = !1;
                h[t] === "/" && ((c = !0), t++);
                let p = "";
                for (
                  ;
                  t < h.length &&
                  h[t] !== ">" &&
                  h[t] !== " " &&
                  h[t] !== "	" &&
                  h[t] !==
                    `
` &&
                  h[t] !== "\r";
                  t++
                )
                  p += h[t];
                if (
                  ((p = p.trim()),
                  p[p.length - 1] === "/" &&
                    ((p = p.substring(0, p.length - 1)), t--),
                  !U(p))
                ) {
                  let F;
                  return (
                    p.trim().length === 0
                      ? (F = "Invalid space after '<'.")
                      : (F = "Tag '" + p + "' is an invalid name."),
                    m("InvalidTag", F, H(h, t))
                  );
                }
                const I = d(h, t);
                if (I === !1)
                  return m(
                    "InvalidAttr",
                    "Attributes for '" + p + "' have open quote.",
                    H(h, t),
                  );
                let x = I.value;
                if (((t = I.index), x[x.length - 1] === "/")) {
                  const F = t - x.length;
                  x = x.substring(0, x.length - 1);
                  const K = f(x, l);
                  if (K === !0) s = !0;
                  else return m(K.err.code, K.err.msg, H(h, F + K.err.line));
                } else if (c)
                  if (I.tagClosed) {
                    if (x.trim().length > 0)
                      return m(
                        "InvalidTag",
                        "Closing tag '" +
                          p +
                          "' can't have attributes or invalid starting.",
                        H(h, r),
                      );
                    if (T.length === 0)
                      return m(
                        "InvalidTag",
                        "Closing tag '" + p + "' has not been opened.",
                        H(h, r),
                      );
                    {
                      const F = T.pop();
                      if (p !== F.tagName) {
                        let K = H(h, F.tagStartPos);
                        return m(
                          "InvalidTag",
                          "Expected closing tag '" +
                            F.tagName +
                            "' (opened in line " +
                            K.line +
                            ", col " +
                            K.col +
                            ") instead of closing tag '" +
                            p +
                            "'.",
                          H(h, r),
                        );
                      }
                      T.length == 0 && (o = !0);
                    }
                  } else
                    return m(
                      "InvalidTag",
                      "Closing tag '" + p + "' doesn't have proper closing.",
                      H(h, t),
                    );
                else {
                  const F = f(x, l);
                  if (F !== !0)
                    return m(
                      F.err.code,
                      F.err.msg,
                      H(h, t - x.length + F.err.line),
                    );
                  if (o === !0)
                    return m(
                      "InvalidXml",
                      "Multiple possible root nodes found.",
                      H(h, t),
                    );
                  (l.unpairedTags.indexOf(p) !== -1 ||
                    T.push({ tagName: p, tagStartPos: r }),
                    (s = !0));
                }
                for (t++; t < h.length; t++)
                  if (h[t] === "<")
                    if (h[t + 1] === "!") {
                      (t++, (t = M(h, t)));
                      continue;
                    } else if (h[t + 1] === "?") {
                      if (((t = j(h, ++t)), t.err)) return t;
                    } else break;
                  else if (h[t] === "&") {
                    const F = R(h, t);
                    if (F == -1)
                      return m(
                        "InvalidChar",
                        "char '&' is not expected.",
                        H(h, t),
                      );
                    t = F;
                  } else if (o === !0 && !L(h[t]))
                    return m("InvalidXml", "Extra text at the end", H(h, t));
                h[t] === "<" && t--;
              }
            } else {
              if (L(h[t])) continue;
              return m(
                "InvalidChar",
                "char '" + h[t] + "' is not expected.",
                H(h, t),
              );
            }
          if (s) {
            if (T.length == 1)
              return m(
                "InvalidTag",
                "Unclosed tag '" + T[0].tagName + "'.",
                H(h, T[0].tagStartPos),
              );
            if (T.length > 0)
              return m(
                "InvalidXml",
                "Invalid '" +
                  JSON.stringify(
                    T.map((t) => t.tagName),
                    null,
                    4,
                  ).replace(/\r?\n/g, "") +
                  "' found.",
                { line: 1, col: 1 },
              );
          } else return m("InvalidXml", "Start tag expected.", 1);
          return !0;
        };
        function L(h) {
          return (
            h === " " ||
            h === "	" ||
            h ===
              `
` ||
            h === "\r"
          );
        }
        function j(h, l) {
          const T = l;
          for (; l < h.length; l++)
            if (h[l] == "?" || h[l] == " ") {
              const s = h.substr(T, l - T);
              if (l > 5 && s === "xml")
                return m(
                  "InvalidXml",
                  "XML declaration allowed only at the start of the document.",
                  H(h, l),
                );
              if (h[l] == "?" && h[l + 1] == ">") {
                l++;
                break;
              } else continue;
            }
          return l;
        }
        function M(h, l) {
          if (h.length > l + 5 && h[l + 1] === "-" && h[l + 2] === "-") {
            for (l += 3; l < h.length; l++)
              if (h[l] === "-" && h[l + 1] === "-" && h[l + 2] === ">") {
                l += 2;
                break;
              }
          } else if (
            h.length > l + 8 &&
            h[l + 1] === "D" &&
            h[l + 2] === "O" &&
            h[l + 3] === "C" &&
            h[l + 4] === "T" &&
            h[l + 5] === "Y" &&
            h[l + 6] === "P" &&
            h[l + 7] === "E"
          ) {
            let T = 1;
            for (l += 8; l < h.length; l++)
              if (h[l] === "<") T++;
              else if (h[l] === ">" && (T--, T === 0)) break;
          } else if (
            h.length > l + 9 &&
            h[l + 1] === "[" &&
            h[l + 2] === "C" &&
            h[l + 3] === "D" &&
            h[l + 4] === "A" &&
            h[l + 5] === "T" &&
            h[l + 6] === "A" &&
            h[l + 7] === "["
          ) {
            for (l += 8; l < h.length; l++)
              if (h[l] === "]" && h[l + 1] === "]" && h[l + 2] === ">") {
                l += 2;
                break;
              }
          }
          return l;
        }
        const i = '"',
          S = "'";
        function d(h, l) {
          let T = "",
            s = "",
            o = !1;
          for (; l < h.length; l++) {
            if (h[l] === i || h[l] === S)
              s === "" ? (s = h[l]) : s !== h[l] || (s = "");
            else if (h[l] === ">" && s === "") {
              o = !0;
              break;
            }
            T += h[l];
          }
          return s !== "" ? !1 : { value: T, index: l, tagClosed: o };
        }
        const y = new RegExp(
          `(\\s*)([^\\s=]+)(\\s*=)?(\\s*(['"])(([\\s\\S])*?)\\5)?`,
          "g",
        );
        function f(h, l) {
          const T = N.getAllMatches(h, y),
            s = {};
          for (let o = 0; o < T.length; o++) {
            if (T[o][1].length === 0)
              return m(
                "InvalidAttr",
                "Attribute '" + T[o][2] + "' has no space in starting.",
                q(T[o]),
              );
            if (T[o][3] !== void 0 && T[o][4] === void 0)
              return m(
                "InvalidAttr",
                "Attribute '" + T[o][2] + "' is without value.",
                q(T[o]),
              );
            if (T[o][3] === void 0 && !l.allowBooleanAttributes)
              return m(
                "InvalidAttr",
                "boolean attribute '" + T[o][2] + "' is not allowed.",
                q(T[o]),
              );
            const t = T[o][2];
            if (!w(t))
              return m(
                "InvalidAttr",
                "Attribute '" + t + "' is an invalid name.",
                q(T[o]),
              );
            if (!s.hasOwnProperty(t)) s[t] = 1;
            else
              return m(
                "InvalidAttr",
                "Attribute '" + t + "' is repeated.",
                q(T[o]),
              );
          }
          return !0;
        }
        function C(h, l) {
          let T = /\d/;
          for (h[l] === "x" && (l++, (T = /[\da-fA-F]/)); l < h.length; l++) {
            if (h[l] === ";") return l;
            if (!h[l].match(T)) break;
          }
          return -1;
        }
        function R(h, l) {
          if ((l++, h[l] === ";")) return -1;
          if (h[l] === "#") return (l++, C(h, l));
          let T = 0;
          for (; l < h.length; l++, T++)
            if (!(h[l].match(/\w/) && T < 20)) {
              if (h[l] === ";") break;
              return -1;
            }
          return l;
        }
        function m(h, l, T) {
          return { err: { code: h, msg: l, line: T.line || T, col: T.col } };
        }
        function w(h) {
          return N.isName(h);
        }
        function U(h) {
          return N.isName(h);
        }
        function H(h, l) {
          const T = h.substring(0, l).split(/\r?\n/);
          return { line: T.length, col: T[T.length - 1].length + 1 };
        }
        function q(h) {
          return h.startIndex + h[1].length;
        }
      },
      "./node_modules/fast-xml-parser/src/xmlbuilder/json2xml.js": function (
        z,
        ce,
        E,
      ) {
        const N = E(
            "./node_modules/fast-xml-parser/src/xmlbuilder/orderedJs2Xml.js",
          ),
          O = E("./node_modules/fast-xml-parser/src/ignoreAttributes.js"),
          L = {
            attributeNamePrefix: "@_",
            attributesGroupName: !1,
            textNodeName: "#text",
            ignoreAttributes: !0,
            cdataPropName: !1,
            format: !1,
            indentBy: "  ",
            suppressEmptyNode: !1,
            suppressUnpairedNode: !0,
            suppressBooleanAttributes: !0,
            tagValueProcessor: function (d, y) {
              return y;
            },
            attributeValueProcessor: function (d, y) {
              return y;
            },
            preserveOrder: !1,
            commentPropName: !1,
            unpairedTags: [],
            entities: [
              { regex: new RegExp("&", "g"), val: "&amp;" },
              { regex: new RegExp(">", "g"), val: "&gt;" },
              { regex: new RegExp("<", "g"), val: "&lt;" },
              { regex: new RegExp("'", "g"), val: "&apos;" },
              { regex: new RegExp('"', "g"), val: "&quot;" },
            ],
            processEntities: !0,
            stopNodes: [],
            oneListGroup: !1,
          };
        function j(d) {
          ((this.options = Object.assign({}, L, d)),
            this.options.ignoreAttributes === !0 ||
            this.options.attributesGroupName
              ? (this.isAttribute = function () {
                  return !1;
                })
              : ((this.ignoreAttributesFn = O(this.options.ignoreAttributes)),
                (this.attrPrefixLen = this.options.attributeNamePrefix.length),
                (this.isAttribute = S)),
            (this.processTextOrObjNode = M),
            this.options.format
              ? ((this.indentate = i),
                (this.tagEndChar = `>
`),
                (this.newLine = `
`))
              : ((this.indentate = function () {
                  return "";
                }),
                (this.tagEndChar = ">"),
                (this.newLine = "")));
        }
        ((j.prototype.build = function (d) {
          return this.options.preserveOrder
            ? N(d, this.options)
            : (Array.isArray(d) &&
                this.options.arrayNodeName &&
                this.options.arrayNodeName.length > 1 &&
                (d = { [this.options.arrayNodeName]: d }),
              this.j2x(d, 0, []).val);
        }),
          (j.prototype.j2x = function (d, y, f) {
            let C = "",
              R = "";
            const m = f.join(".");
            for (let w in d)
              if (Object.prototype.hasOwnProperty.call(d, w))
                if (typeof d[w] > "u") this.isAttribute(w) && (R += "");
                else if (d[w] === null)
                  this.isAttribute(w)
                    ? (R += "")
                    : w[0] === "?"
                      ? (R +=
                          this.indentate(y) + "<" + w + "?" + this.tagEndChar)
                      : (R +=
                          this.indentate(y) + "<" + w + "/" + this.tagEndChar);
                else if (d[w] instanceof Date)
                  R += this.buildTextValNode(d[w], w, "", y);
                else if (typeof d[w] != "object") {
                  const U = this.isAttribute(w);
                  if (U && !this.ignoreAttributesFn(U, m))
                    C += this.buildAttrPairStr(U, "" + d[w]);
                  else if (!U)
                    if (w === this.options.textNodeName) {
                      let H = this.options.tagValueProcessor(w, "" + d[w]);
                      R += this.replaceEntitiesValue(H);
                    } else R += this.buildTextValNode(d[w], w, "", y);
                } else if (Array.isArray(d[w])) {
                  const U = d[w].length;
                  let H = "",
                    q = "";
                  for (let h = 0; h < U; h++) {
                    const l = d[w][h];
                    if (!(typeof l > "u"))
                      if (l === null)
                        w[0] === "?"
                          ? (R +=
                              this.indentate(y) +
                              "<" +
                              w +
                              "?" +
                              this.tagEndChar)
                          : (R +=
                              this.indentate(y) +
                              "<" +
                              w +
                              "/" +
                              this.tagEndChar);
                      else if (typeof l == "object")
                        if (this.options.oneListGroup) {
                          const T = this.j2x(l, y + 1, f.concat(w));
                          ((H += T.val),
                            this.options.attributesGroupName &&
                              l.hasOwnProperty(
                                this.options.attributesGroupName,
                              ) &&
                              (q += T.attrStr));
                        } else H += this.processTextOrObjNode(l, w, y, f);
                      else if (this.options.oneListGroup) {
                        let T = this.options.tagValueProcessor(w, l);
                        ((T = this.replaceEntitiesValue(T)), (H += T));
                      } else H += this.buildTextValNode(l, w, "", y);
                  }
                  (this.options.oneListGroup &&
                    (H = this.buildObjectNode(H, w, q, y)),
                    (R += H));
                } else if (
                  this.options.attributesGroupName &&
                  w === this.options.attributesGroupName
                ) {
                  const U = Object.keys(d[w]),
                    H = U.length;
                  for (let q = 0; q < H; q++)
                    C += this.buildAttrPairStr(U[q], "" + d[w][U[q]]);
                } else R += this.processTextOrObjNode(d[w], w, y, f);
            return { attrStr: C, val: R };
          }),
          (j.prototype.buildAttrPairStr = function (d, y) {
            return (
              (y = this.options.attributeValueProcessor(d, "" + y)),
              (y = this.replaceEntitiesValue(y)),
              this.options.suppressBooleanAttributes && y === "true"
                ? " " + d
                : " " + d + '="' + y + '"'
            );
          }));
        function M(d, y, f, C) {
          const R = this.j2x(d, f + 1, C.concat(y));
          return d[this.options.textNodeName] !== void 0 &&
            Object.keys(d).length === 1
            ? this.buildTextValNode(
                d[this.options.textNodeName],
                y,
                R.attrStr,
                f,
              )
            : this.buildObjectNode(R.val, y, R.attrStr, f);
        }
        ((j.prototype.buildObjectNode = function (d, y, f, C) {
          if (d === "")
            return y[0] === "?"
              ? this.indentate(C) + "<" + y + f + "?" + this.tagEndChar
              : this.indentate(C) +
                  "<" +
                  y +
                  f +
                  this.closeTag(y) +
                  this.tagEndChar;
          {
            let R = "</" + y + this.tagEndChar,
              m = "";
            return (
              y[0] === "?" && ((m = "?"), (R = "")),
              (f || f === "") && d.indexOf("<") === -1
                ? this.indentate(C) + "<" + y + f + m + ">" + d + R
                : this.options.commentPropName !== !1 &&
                    y === this.options.commentPropName &&
                    m.length === 0
                  ? this.indentate(C) + `<!--${d}-->` + this.newLine
                  : this.indentate(C) +
                    "<" +
                    y +
                    f +
                    m +
                    this.tagEndChar +
                    d +
                    this.indentate(C) +
                    R
            );
          }
        }),
          (j.prototype.closeTag = function (d) {
            let y = "";
            return (
              this.options.unpairedTags.indexOf(d) !== -1
                ? this.options.suppressUnpairedNode || (y = "/")
                : this.options.suppressEmptyNode
                  ? (y = "/")
                  : (y = `></${d}`),
              y
            );
          }),
          (j.prototype.buildTextValNode = function (d, y, f, C) {
            if (
              this.options.cdataPropName !== !1 &&
              y === this.options.cdataPropName
            )
              return this.indentate(C) + `<![CDATA[${d}]]>` + this.newLine;
            if (
              this.options.commentPropName !== !1 &&
              y === this.options.commentPropName
            )
              return this.indentate(C) + `<!--${d}-->` + this.newLine;
            if (y[0] === "?")
              return this.indentate(C) + "<" + y + f + "?" + this.tagEndChar;
            {
              let R = this.options.tagValueProcessor(y, d);
              return (
                (R = this.replaceEntitiesValue(R)),
                R === ""
                  ? this.indentate(C) +
                    "<" +
                    y +
                    f +
                    this.closeTag(y) +
                    this.tagEndChar
                  : this.indentate(C) +
                    "<" +
                    y +
                    f +
                    ">" +
                    R +
                    "</" +
                    y +
                    this.tagEndChar
              );
            }
          }),
          (j.prototype.replaceEntitiesValue = function (d) {
            if (d && d.length > 0 && this.options.processEntities)
              for (let y = 0; y < this.options.entities.length; y++) {
                const f = this.options.entities[y];
                d = d.replace(f.regex, f.val);
              }
            return d;
          }));
        function i(d) {
          return this.options.indentBy.repeat(d);
        }
        function S(d) {
          return d.startsWith(this.options.attributeNamePrefix) &&
            d !== this.options.textNodeName
            ? d.substr(this.attrPrefixLen)
            : !1;
        }
        z.exports = j;
      },
      "./node_modules/fast-xml-parser/src/xmlbuilder/orderedJs2Xml.js":
        function (z, ce) {
          const E = `
`;
          function N(S, d) {
            let y = "";
            return (
              d.format && d.indentBy.length > 0 && (y = E),
              O(S, d, "", y)
            );
          }
          function O(S, d, y, f) {
            let C = "",
              R = !1;
            for (let m = 0; m < S.length; m++) {
              const w = S[m],
                U = L(w);
              if (U === void 0) continue;
              let H = "";
              if (
                (y.length === 0 ? (H = U) : (H = `${y}.${U}`),
                U === d.textNodeName)
              ) {
                let s = w[U];
                (M(H, d) || ((s = d.tagValueProcessor(U, s)), (s = i(s, d))),
                  R && (C += f),
                  (C += s),
                  (R = !1));
                continue;
              } else if (U === d.cdataPropName) {
                (R && (C += f),
                  (C += `<![CDATA[${w[U][0][d.textNodeName]}]]>`),
                  (R = !1));
                continue;
              } else if (U === d.commentPropName) {
                ((C += f + `<!--${w[U][0][d.textNodeName]}-->`), (R = !0));
                continue;
              } else if (U[0] === "?") {
                const s = j(w[":@"], d),
                  o = U === "?xml" ? "" : f;
                let t = w[U][0][d.textNodeName];
                ((t = t.length !== 0 ? " " + t : ""),
                  (C += o + `<${U}${t}${s}?>`),
                  (R = !0));
                continue;
              }
              let q = f;
              q !== "" && (q += d.indentBy);
              const h = j(w[":@"], d),
                l = f + `<${U}${h}`,
                T = O(w[U], d, H, q);
              (d.unpairedTags.indexOf(U) !== -1
                ? d.suppressUnpairedNode
                  ? (C += l + ">")
                  : (C += l + "/>")
                : (!T || T.length === 0) && d.suppressEmptyNode
                  ? (C += l + "/>")
                  : T && T.endsWith(">")
                    ? (C += l + `>${T}${f}</${U}>`)
                    : ((C += l + ">"),
                      T && f !== "" && (T.includes("/>") || T.includes("</"))
                        ? (C += f + d.indentBy + T + f)
                        : (C += T),
                      (C += `</${U}>`)),
                (R = !0));
            }
            return C;
          }
          function L(S) {
            const d = Object.keys(S);
            for (let y = 0; y < d.length; y++) {
              const f = d[y];
              if (S.hasOwnProperty(f) && f !== ":@") return f;
            }
          }
          function j(S, d) {
            let y = "";
            if (S && !d.ignoreAttributes)
              for (let f in S) {
                if (!S.hasOwnProperty(f)) continue;
                let C = d.attributeValueProcessor(f, S[f]);
                ((C = i(C, d)),
                  C === !0 && d.suppressBooleanAttributes
                    ? (y += ` ${f.substr(d.attributeNamePrefix.length)}`)
                    : (y += ` ${f.substr(d.attributeNamePrefix.length)}="${C}"`));
              }
            return y;
          }
          function M(S, d) {
            S = S.substr(0, S.length - d.textNodeName.length - 1);
            let y = S.substr(S.lastIndexOf(".") + 1);
            for (let f in d.stopNodes)
              if (d.stopNodes[f] === S || d.stopNodes[f] === "*." + y)
                return !0;
            return !1;
          }
          function i(S, d) {
            if (S && S.length > 0 && d.processEntities)
              for (let y = 0; y < d.entities.length; y++) {
                const f = d.entities[y];
                S = S.replace(f.regex, f.val);
              }
            return S;
          }
          z.exports = N;
        },
      "./node_modules/fast-xml-parser/src/xmlparser/DocTypeReader.js":
        function (z, ce, E) {
          const N = E("./node_modules/fast-xml-parser/src/util.js");
          function O(f, C) {
            const R = {};
            if (
              f[C + 3] === "O" &&
              f[C + 4] === "C" &&
              f[C + 5] === "T" &&
              f[C + 6] === "Y" &&
              f[C + 7] === "P" &&
              f[C + 8] === "E"
            ) {
              C = C + 9;
              let m = 1,
                w = !1,
                U = !1,
                H = "";
              for (; C < f.length; C++)
                if (f[C] === "<" && !U) {
                  if (w && M(f, C))
                    ((C += 7),
                      ([entityName, val, C] = L(f, C + 1)),
                      val.indexOf("&") === -1 &&
                        (R[y(entityName)] = {
                          regx: RegExp(`&${entityName};`, "g"),
                          val,
                        }));
                  else if (w && i(f, C)) C += 8;
                  else if (w && S(f, C)) C += 8;
                  else if (w && d(f, C)) C += 9;
                  else if (j) U = !0;
                  else throw new Error("Invalid DOCTYPE");
                  (m++, (H = ""));
                } else if (f[C] === ">") {
                  if (
                    (U
                      ? f[C - 1] === "-" && f[C - 2] === "-" && ((U = !1), m--)
                      : m--,
                    m === 0)
                  )
                    break;
                } else f[C] === "[" ? (w = !0) : (H += f[C]);
              if (m !== 0) throw new Error("Unclosed DOCTYPE");
            } else throw new Error("Invalid Tag instead of DOCTYPE");
            return { entities: R, i: C };
          }
          function L(f, C) {
            let R = "";
            for (; C < f.length && f[C] !== "'" && f[C] !== '"'; C++) R += f[C];
            if (((R = R.trim()), R.indexOf(" ") !== -1))
              throw new Error("External entites are not supported");
            const m = f[C++];
            let w = "";
            for (; C < f.length && f[C] !== m; C++) w += f[C];
            return [R, w, C];
          }
          function j(f, C) {
            return f[C + 1] === "!" && f[C + 2] === "-" && f[C + 3] === "-";
          }
          function M(f, C) {
            return (
              f[C + 1] === "!" &&
              f[C + 2] === "E" &&
              f[C + 3] === "N" &&
              f[C + 4] === "T" &&
              f[C + 5] === "I" &&
              f[C + 6] === "T" &&
              f[C + 7] === "Y"
            );
          }
          function i(f, C) {
            return (
              f[C + 1] === "!" &&
              f[C + 2] === "E" &&
              f[C + 3] === "L" &&
              f[C + 4] === "E" &&
              f[C + 5] === "M" &&
              f[C + 6] === "E" &&
              f[C + 7] === "N" &&
              f[C + 8] === "T"
            );
          }
          function S(f, C) {
            return (
              f[C + 1] === "!" &&
              f[C + 2] === "A" &&
              f[C + 3] === "T" &&
              f[C + 4] === "T" &&
              f[C + 5] === "L" &&
              f[C + 6] === "I" &&
              f[C + 7] === "S" &&
              f[C + 8] === "T"
            );
          }
          function d(f, C) {
            return (
              f[C + 1] === "!" &&
              f[C + 2] === "N" &&
              f[C + 3] === "O" &&
              f[C + 4] === "T" &&
              f[C + 5] === "A" &&
              f[C + 6] === "T" &&
              f[C + 7] === "I" &&
              f[C + 8] === "O" &&
              f[C + 9] === "N"
            );
          }
          function y(f) {
            if (N.isName(f)) return f;
            throw new Error(`Invalid entity name ${f}`);
          }
          z.exports = O;
        },
      "./node_modules/fast-xml-parser/src/xmlparser/OptionsBuilder.js":
        function (z, ce) {
          const E = {
              preserveOrder: !1,
              attributeNamePrefix: "@_",
              attributesGroupName: !1,
              textNodeName: "#text",
              ignoreAttributes: !0,
              removeNSPrefix: !1,
              allowBooleanAttributes: !1,
              parseTagValue: !0,
              parseAttributeValue: !1,
              trimValues: !0,
              cdataPropName: !1,
              numberParseOptions: { hex: !0, leadingZeros: !0, eNotation: !0 },
              tagValueProcessor: function (O, L) {
                return L;
              },
              attributeValueProcessor: function (O, L) {
                return L;
              },
              stopNodes: [],
              alwaysCreateTextNode: !1,
              isArray: () => !1,
              commentPropName: !1,
              unpairedTags: [],
              processEntities: !0,
              htmlEntities: !1,
              ignoreDeclaration: !1,
              ignorePiTags: !1,
              transformTagName: !1,
              transformAttributeName: !1,
              updateTag: function (O, L, j) {
                return O;
              },
            },
            N = function (O) {
              return Object.assign({}, E, O);
            };
          ((ce.buildOptions = N), (ce.defaultOptions = E));
        },
      "./node_modules/fast-xml-parser/src/xmlparser/OrderedObjParser.js":
        function (z, ce, E) {
          const N = E("./node_modules/fast-xml-parser/src/util.js"),
            O = E("./node_modules/fast-xml-parser/src/xmlparser/xmlNode.js"),
            L = E(
              "./node_modules/fast-xml-parser/src/xmlparser/DocTypeReader.js",
            ),
            j = E("./node_modules/strnum/strnum.js"),
            M = E("./node_modules/fast-xml-parser/src/ignoreAttributes.js");
          class i {
            constructor(t) {
              ((this.options = t),
                (this.currentNode = null),
                (this.tagsNodeStack = []),
                (this.docTypeEntities = {}),
                (this.lastEntities = {
                  apos: { regex: /&(apos|#39|#x27);/g, val: "'" },
                  gt: { regex: /&(gt|#62|#x3E);/g, val: ">" },
                  lt: { regex: /&(lt|#60|#x3C);/g, val: "<" },
                  quot: { regex: /&(quot|#34|#x22);/g, val: '"' },
                }),
                (this.ampEntity = { regex: /&(amp|#38|#x26);/g, val: "&" }),
                (this.htmlEntities = {
                  space: { regex: /&(nbsp|#160);/g, val: " " },
                  cent: { regex: /&(cent|#162);/g, val: "¢" },
                  pound: { regex: /&(pound|#163);/g, val: "£" },
                  yen: { regex: /&(yen|#165);/g, val: "¥" },
                  euro: { regex: /&(euro|#8364);/g, val: "€" },
                  copyright: { regex: /&(copy|#169);/g, val: "©" },
                  reg: { regex: /&(reg|#174);/g, val: "®" },
                  inr: { regex: /&(inr|#8377);/g, val: "₹" },
                  num_dec: {
                    regex: /&#([0-9]{1,7});/g,
                    val: (r, c) => String.fromCharCode(Number.parseInt(c, 10)),
                  },
                  num_hex: {
                    regex: /&#x([0-9a-fA-F]{1,6});/g,
                    val: (r, c) => String.fromCharCode(Number.parseInt(c, 16)),
                  },
                }),
                (this.addExternalEntities = S),
                (this.parseXml = R),
                (this.parseTextData = d),
                (this.resolveNameSpace = y),
                (this.buildAttributesMap = C),
                (this.isItStopNode = H),
                (this.replaceEntitiesValue = w),
                (this.readStopNodeData = T),
                (this.saveTextToParentTag = U),
                (this.addChild = m),
                (this.ignoreAttributesFn = M(this.options.ignoreAttributes)));
            }
          }
          function S(o) {
            const t = Object.keys(o);
            for (let r = 0; r < t.length; r++) {
              const c = t[r];
              this.lastEntities[c] = {
                regex: new RegExp("&" + c + ";", "g"),
                val: o[c],
              };
            }
          }
          function d(o, t, r, c, p, I, x) {
            if (
              o !== void 0 &&
              (this.options.trimValues && !c && (o = o.trim()), o.length > 0)
            ) {
              x || (o = this.replaceEntitiesValue(o));
              const F = this.options.tagValueProcessor(t, o, r, p, I);
              return F == null
                ? o
                : typeof F != typeof o || F !== o
                  ? F
                  : this.options.trimValues
                    ? s(
                        o,
                        this.options.parseTagValue,
                        this.options.numberParseOptions,
                      )
                    : o.trim() === o
                      ? s(
                          o,
                          this.options.parseTagValue,
                          this.options.numberParseOptions,
                        )
                      : o;
            }
          }
          function y(o) {
            if (this.options.removeNSPrefix) {
              const t = o.split(":"),
                r = o.charAt(0) === "/" ? "/" : "";
              if (t[0] === "xmlns") return "";
              t.length === 2 && (o = r + t[1]);
            }
            return o;
          }
          const f = new RegExp(
            `([^\\s=]+)\\s*(=\\s*(['"])([\\s\\S]*?)\\3)?`,
            "gm",
          );
          function C(o, t, r) {
            if (this.options.ignoreAttributes !== !0 && typeof o == "string") {
              const c = N.getAllMatches(o, f),
                p = c.length,
                I = {};
              for (let x = 0; x < p; x++) {
                const F = this.resolveNameSpace(c[x][1]);
                if (this.ignoreAttributesFn(F, t)) continue;
                let K = c[x][4],
                  J = this.options.attributeNamePrefix + F;
                if (F.length)
                  if (
                    (this.options.transformAttributeName &&
                      (J = this.options.transformAttributeName(J)),
                    J === "__proto__" && (J = "#__proto__"),
                    K !== void 0)
                  ) {
                    (this.options.trimValues && (K = K.trim()),
                      (K = this.replaceEntitiesValue(K)));
                    const Q = this.options.attributeValueProcessor(F, K, t);
                    Q == null
                      ? (I[J] = K)
                      : typeof Q != typeof K || Q !== K
                        ? (I[J] = Q)
                        : (I[J] = s(
                            K,
                            this.options.parseAttributeValue,
                            this.options.numberParseOptions,
                          ));
                  } else this.options.allowBooleanAttributes && (I[J] = !0);
              }
              if (!Object.keys(I).length) return;
              if (this.options.attributesGroupName) {
                const x = {};
                return ((x[this.options.attributesGroupName] = I), x);
              }
              return I;
            }
          }
          const R = function (o) {
            const t = new O("!xml");
            let r = t,
              c = "",
              p = "";
            for (let I = 0; I < o.length; I++)
              if (o[I] === "<")
                if (o[I + 1] === "/") {
                  const F = h(o, ">", I, "Closing Tag is not closed.");
                  let K = o.substring(I + 2, F).trim();
                  if (this.options.removeNSPrefix) {
                    const ee = K.indexOf(":");
                    ee !== -1 && (K = K.substr(ee + 1));
                  }
                  (this.options.transformTagName &&
                    (K = this.options.transformTagName(K)),
                    r && (c = this.saveTextToParentTag(c, r, p)));
                  const J = p.substring(p.lastIndexOf(".") + 1);
                  if (K && this.options.unpairedTags.indexOf(K) !== -1)
                    throw new Error(
                      `Unpaired tag can not be used as closing tag: </${K}>`,
                    );
                  let Q = 0;
                  (J && this.options.unpairedTags.indexOf(J) !== -1
                    ? ((Q = p.lastIndexOf(".", p.lastIndexOf(".") - 1)),
                      this.tagsNodeStack.pop())
                    : (Q = p.lastIndexOf(".")),
                    (p = p.substring(0, Q)),
                    (r = this.tagsNodeStack.pop()),
                    (c = ""),
                    (I = F));
                } else if (o[I + 1] === "?") {
                  let F = l(o, I, !1, "?>");
                  if (!F) throw new Error("Pi Tag is not closed.");
                  if (
                    ((c = this.saveTextToParentTag(c, r, p)),
                    !(
                      (this.options.ignoreDeclaration &&
                        F.tagName === "?xml") ||
                      this.options.ignorePiTags
                    ))
                  ) {
                    const K = new O(F.tagName);
                    (K.add(this.options.textNodeName, ""),
                      F.tagName !== F.tagExp &&
                        F.attrExpPresent &&
                        (K[":@"] = this.buildAttributesMap(
                          F.tagExp,
                          p,
                          F.tagName,
                        )),
                      this.addChild(r, K, p));
                  }
                  I = F.closeIndex + 1;
                } else if (o.substr(I + 1, 3) === "!--") {
                  const F = h(o, "-->", I + 4, "Comment is not closed.");
                  if (this.options.commentPropName) {
                    const K = o.substring(I + 4, F - 2);
                    ((c = this.saveTextToParentTag(c, r, p)),
                      r.add(this.options.commentPropName, [
                        { [this.options.textNodeName]: K },
                      ]));
                  }
                  I = F;
                } else if (o.substr(I + 1, 2) === "!D") {
                  const F = L(o, I);
                  ((this.docTypeEntities = F.entities), (I = F.i));
                } else if (o.substr(I + 1, 2) === "![") {
                  const F = h(o, "]]>", I, "CDATA is not closed.") - 2,
                    K = o.substring(I + 9, F);
                  c = this.saveTextToParentTag(c, r, p);
                  let J = this.parseTextData(K, r.tagname, p, !0, !1, !0, !0);
                  (J == null && (J = ""),
                    this.options.cdataPropName
                      ? r.add(this.options.cdataPropName, [
                          { [this.options.textNodeName]: K },
                        ])
                      : r.add(this.options.textNodeName, J),
                    (I = F + 2));
                } else {
                  let F = l(o, I, this.options.removeNSPrefix),
                    K = F.tagName;
                  const J = F.rawTagName;
                  let Q = F.tagExp,
                    ee = F.attrExpPresent,
                    te = F.closeIndex;
                  (this.options.transformTagName &&
                    (K = this.options.transformTagName(K)),
                    r &&
                      c &&
                      r.tagname !== "!xml" &&
                      (c = this.saveTextToParentTag(c, r, p, !1)));
                  const Ce = r;
                  if (
                    (Ce &&
                      this.options.unpairedTags.indexOf(Ce.tagname) !== -1 &&
                      ((r = this.tagsNodeStack.pop()),
                      (p = p.substring(0, p.lastIndexOf(".")))),
                    K !== t.tagname && (p += p ? "." + K : K),
                    this.isItStopNode(this.options.stopNodes, p, K))
                  ) {
                    let ae = "";
                    if (Q.length > 0 && Q.lastIndexOf("/") === Q.length - 1)
                      (K[K.length - 1] === "/"
                        ? ((K = K.substr(0, K.length - 1)),
                          (p = p.substr(0, p.length - 1)),
                          (Q = K))
                        : (Q = Q.substr(0, Q.length - 1)),
                        (I = F.closeIndex));
                    else if (this.options.unpairedTags.indexOf(K) !== -1)
                      I = F.closeIndex;
                    else {
                      const Z = this.readStopNodeData(o, J, te + 1);
                      if (!Z) throw new Error(`Unexpected end of ${J}`);
                      ((I = Z.i), (ae = Z.tagContent));
                    }
                    const re = new O(K);
                    (K !== Q &&
                      ee &&
                      (re[":@"] = this.buildAttributesMap(Q, p, K)),
                      ae && (ae = this.parseTextData(ae, K, p, !0, ee, !0, !0)),
                      (p = p.substr(0, p.lastIndexOf("."))),
                      re.add(this.options.textNodeName, ae),
                      this.addChild(r, re, p));
                  } else {
                    if (Q.length > 0 && Q.lastIndexOf("/") === Q.length - 1) {
                      (K[K.length - 1] === "/"
                        ? ((K = K.substr(0, K.length - 1)),
                          (p = p.substr(0, p.length - 1)),
                          (Q = K))
                        : (Q = Q.substr(0, Q.length - 1)),
                        this.options.transformTagName &&
                          (K = this.options.transformTagName(K)));
                      const ae = new O(K);
                      (K !== Q &&
                        ee &&
                        (ae[":@"] = this.buildAttributesMap(Q, p, K)),
                        this.addChild(r, ae, p),
                        (p = p.substr(0, p.lastIndexOf("."))));
                    } else {
                      const ae = new O(K);
                      (this.tagsNodeStack.push(r),
                        K !== Q &&
                          ee &&
                          (ae[":@"] = this.buildAttributesMap(Q, p, K)),
                        this.addChild(r, ae, p),
                        (r = ae));
                    }
                    ((c = ""), (I = te));
                  }
                }
              else c += o[I];
            return t.child;
          };
          function m(o, t, r) {
            const c = this.options.updateTag(t.tagname, r, t[":@"]);
            c === !1 ||
              (typeof c == "string" && (t.tagname = c), o.addChild(t));
          }
          const w = function (o) {
            if (this.options.processEntities) {
              for (let t in this.docTypeEntities) {
                const r = this.docTypeEntities[t];
                o = o.replace(r.regx, r.val);
              }
              for (let t in this.lastEntities) {
                const r = this.lastEntities[t];
                o = o.replace(r.regex, r.val);
              }
              if (this.options.htmlEntities)
                for (let t in this.htmlEntities) {
                  const r = this.htmlEntities[t];
                  o = o.replace(r.regex, r.val);
                }
              o = o.replace(this.ampEntity.regex, this.ampEntity.val);
            }
            return o;
          };
          function U(o, t, r, c) {
            return (
              o &&
                (c === void 0 && (c = Object.keys(t.child).length === 0),
                (o = this.parseTextData(
                  o,
                  t.tagname,
                  r,
                  !1,
                  t[":@"] ? Object.keys(t[":@"]).length !== 0 : !1,
                  c,
                )),
                o !== void 0 && o !== "" && t.add(this.options.textNodeName, o),
                (o = "")),
              o
            );
          }
          function H(o, t, r) {
            const c = "*." + r;
            for (const p in o) {
              const I = o[p];
              if (c === I || t === I) return !0;
            }
            return !1;
          }
          function q(o, t, r = ">") {
            let c,
              p = "";
            for (let I = t; I < o.length; I++) {
              let x = o[I];
              if (c) x === c && (c = "");
              else if (x === '"' || x === "'") c = x;
              else if (x === r[0])
                if (r[1]) {
                  if (o[I + 1] === r[1]) return { data: p, index: I };
                } else return { data: p, index: I };
              else x === "	" && (x = " ");
              p += x;
            }
          }
          function h(o, t, r, c) {
            const p = o.indexOf(t, r);
            if (p === -1) throw new Error(c);
            return p + t.length - 1;
          }
          function l(o, t, r, c = ">") {
            const p = q(o, t + 1, c);
            if (!p) return;
            let I = p.data;
            const x = p.index,
              F = I.search(/\s/);
            let K = I,
              J = !0;
            F !== -1 &&
              ((K = I.substring(0, F)), (I = I.substring(F + 1).trimStart()));
            const Q = K;
            if (r) {
              const ee = K.indexOf(":");
              ee !== -1 &&
                ((K = K.substr(ee + 1)), (J = K !== p.data.substr(ee + 1)));
            }
            return {
              tagName: K,
              tagExp: I,
              closeIndex: x,
              attrExpPresent: J,
              rawTagName: Q,
            };
          }
          function T(o, t, r) {
            const c = r;
            let p = 1;
            for (; r < o.length; r++)
              if (o[r] === "<")
                if (o[r + 1] === "/") {
                  const I = h(o, ">", r, `${t} is not closed`);
                  if (o.substring(r + 2, I).trim() === t && (p--, p === 0))
                    return { tagContent: o.substring(c, r), i: I };
                  r = I;
                } else if (o[r + 1] === "?")
                  r = h(o, "?>", r + 1, "StopNode is not closed.");
                else if (o.substr(r + 1, 3) === "!--")
                  r = h(o, "-->", r + 3, "StopNode is not closed.");
                else if (o.substr(r + 1, 2) === "![")
                  r = h(o, "]]>", r, "StopNode is not closed.") - 2;
                else {
                  const I = l(o, r, ">");
                  I &&
                    ((I && I.tagName) === t &&
                      I.tagExp[I.tagExp.length - 1] !== "/" &&
                      p++,
                    (r = I.closeIndex));
                }
          }
          function s(o, t, r) {
            if (t && typeof o == "string") {
              const c = o.trim();
              return c === "true" ? !0 : c === "false" ? !1 : j(o, r);
            } else return N.isExist(o) ? o : "";
          }
          z.exports = i;
        },
      "./node_modules/fast-xml-parser/src/xmlparser/XMLParser.js": function (
        z,
        ce,
        E,
      ) {
        const { buildOptions: N } = E(
            "./node_modules/fast-xml-parser/src/xmlparser/OptionsBuilder.js",
          ),
          O = E(
            "./node_modules/fast-xml-parser/src/xmlparser/OrderedObjParser.js",
          ),
          { prettify: L } = E(
            "./node_modules/fast-xml-parser/src/xmlparser/node2json.js",
          ),
          j = E("./node_modules/fast-xml-parser/src/validator.js");
        class M {
          constructor(S) {
            ((this.externalEntities = {}), (this.options = N(S)));
          }
          parse(S, d) {
            if (typeof S != "string")
              if (S.toString) S = S.toString();
              else
                throw new Error(
                  "XML data is accepted in String or Bytes[] form.",
                );
            if (d) {
              d === !0 && (d = {});
              const C = j.validate(S, d);
              if (C !== !0)
                throw Error(`${C.err.msg}:${C.err.line}:${C.err.col}`);
            }
            const y = new O(this.options);
            y.addExternalEntities(this.externalEntities);
            const f = y.parseXml(S);
            return this.options.preserveOrder || f === void 0
              ? f
              : L(f, this.options);
          }
          addEntity(S, d) {
            if (d.indexOf("&") !== -1)
              throw new Error("Entity value can't have '&'");
            if (S.indexOf("&") !== -1 || S.indexOf(";") !== -1)
              throw new Error(
                "An entity must be set without '&' and ';'. Eg. use '#xD' for '&#xD;'",
              );
            if (d === "&")
              throw new Error("An entity with value '&' is not permitted");
            this.externalEntities[S] = d;
          }
        }
        z.exports = M;
      },
      "./node_modules/fast-xml-parser/src/xmlparser/node2json.js": function (
        z,
        ce,
        E,
      ) {
        function N(i, S) {
          return O(i, S);
        }
        function O(i, S, d) {
          let y;
          const f = {};
          for (let C = 0; C < i.length; C++) {
            const R = i[C],
              m = L(R);
            let w = "";
            if (
              (d === void 0 ? (w = m) : (w = d + "." + m), m === S.textNodeName)
            )
              y === void 0 ? (y = R[m]) : (y += "" + R[m]);
            else {
              if (m === void 0) continue;
              if (R[m]) {
                let U = O(R[m], S, w);
                const H = M(U, S);
                (R[":@"]
                  ? j(U, R[":@"], w, S)
                  : Object.keys(U).length === 1 &&
                      U[S.textNodeName] !== void 0 &&
                      !S.alwaysCreateTextNode
                    ? (U = U[S.textNodeName])
                    : Object.keys(U).length === 0 &&
                      (S.alwaysCreateTextNode
                        ? (U[S.textNodeName] = "")
                        : (U = "")),
                  f[m] !== void 0 && f.hasOwnProperty(m)
                    ? (Array.isArray(f[m]) || (f[m] = [f[m]]), f[m].push(U))
                    : S.isArray(m, w, H)
                      ? (f[m] = [U])
                      : (f[m] = U));
              }
            }
          }
          return (
            typeof y == "string"
              ? y.length > 0 && (f[S.textNodeName] = y)
              : y !== void 0 && (f[S.textNodeName] = y),
            f
          );
        }
        function L(i) {
          const S = Object.keys(i);
          for (let d = 0; d < S.length; d++) {
            const y = S[d];
            if (y !== ":@") return y;
          }
        }
        function j(i, S, d, y) {
          if (S) {
            const f = Object.keys(S),
              C = f.length;
            for (let R = 0; R < C; R++) {
              const m = f[R];
              y.isArray(m, d + "." + m, !0, !0)
                ? (i[m] = [S[m]])
                : (i[m] = S[m]);
            }
          }
        }
        function M(i, S) {
          const { textNodeName: d } = S,
            y = Object.keys(i).length;
          return !!(
            y === 0 ||
            (y === 1 && (i[d] || typeof i[d] == "boolean" || i[d] === 0))
          );
        }
        ce.prettify = N;
      },
      "./node_modules/fast-xml-parser/src/xmlparser/xmlNode.js": function (
        z,
        ce,
        E,
      ) {
        class N {
          constructor(L) {
            ((this.tagname = L), (this.child = []), (this[":@"] = {}));
          }
          add(L, j) {
            (L === "__proto__" && (L = "#__proto__"),
              this.child.push({ [L]: j }));
          }
          addChild(L) {
            (L.tagname === "__proto__" && (L.tagname = "#__proto__"),
              L[":@"] && Object.keys(L[":@"]).length > 0
                ? this.child.push({ [L.tagname]: L.child, ":@": L[":@"] })
                : this.child.push({ [L.tagname]: L.child }));
          }
        }
        z.exports = N;
      },
      "./node_modules/process/browser.js": function (z, ce) {
        var E = (z.exports = {}),
          N,
          O;
        function L() {
          throw new Error("setTimeout has not been defined");
        }
        function j() {
          throw new Error("clearTimeout has not been defined");
        }
        (function () {
          try {
            typeof setTimeout == "function" ? (N = setTimeout) : (N = L);
          } catch {
            N = L;
          }
          try {
            typeof clearTimeout == "function" ? (O = clearTimeout) : (O = j);
          } catch {
            O = j;
          }
        })();
        function M(U) {
          if (N === setTimeout) return setTimeout(U, 0);
          if ((N === L || !N) && setTimeout)
            return ((N = setTimeout), setTimeout(U, 0));
          try {
            return N(U, 0);
          } catch {
            try {
              return N.call(null, U, 0);
            } catch {
              return N.call(this, U, 0);
            }
          }
        }
        function i(U) {
          if (O === clearTimeout) return clearTimeout(U);
          if ((O === j || !O) && clearTimeout)
            return ((O = clearTimeout), clearTimeout(U));
          try {
            return O(U);
          } catch {
            try {
              return O.call(null, U);
            } catch {
              return O.call(this, U);
            }
          }
        }
        var S = [],
          d = !1,
          y,
          f = -1;
        function C() {
          !d ||
            !y ||
            ((d = !1),
            y.length ? (S = y.concat(S)) : (f = -1),
            S.length && R());
        }
        function R() {
          if (!d) {
            var U = M(C);
            d = !0;
            for (var H = S.length; H;) {
              for (y = S, S = []; ++f < H;) y && y[f].run();
              ((f = -1), (H = S.length));
            }
            ((y = null), (d = !1), i(U));
          }
        }
        E.nextTick = function (U) {
          var H = new Array(arguments.length - 1);
          if (arguments.length > 1)
            for (var q = 1; q < arguments.length; q++) H[q - 1] = arguments[q];
          (S.push(new m(U, H)), S.length === 1 && !d && M(R));
        };
        function m(U, H) {
          ((this.fun = U), (this.array = H));
        }
        ((m.prototype.run = function () {
          this.fun.apply(null, this.array);
        }),
          (E.title = "browser"),
          (E.browser = !0),
          (E.env = {}),
          (E.argv = []),
          (E.version = ""),
          (E.versions = {}));
        function w() {}
        ((E.on = w),
          (E.addListener = w),
          (E.once = w),
          (E.off = w),
          (E.removeListener = w),
          (E.removeAllListeners = w),
          (E.emit = w),
          (E.prependListener = w),
          (E.prependOnceListener = w),
          (E.listeners = function (U) {
            return [];
          }),
          (E.binding = function (U) {
            throw new Error("process.binding is not supported");
          }),
          (E.cwd = function () {
            return "/";
          }),
          (E.chdir = function (U) {
            throw new Error("process.chdir is not supported");
          }),
          (E.umask = function () {
            return 0;
          }));
      },
      "./node_modules/strnum/strnum.js": function (z, ce) {
        const E = /^[-+]?0x[a-fA-F0-9]+$/,
          N = /^([\-\+])?(0*)([0-9]*(\.[0-9]*)?)$/,
          O = { hex: !0, leadingZeros: !0, decimalPoint: ".", eNotation: !0 };
        function L(i, S = {}) {
          if (((S = Object.assign({}, O, S)), !i || typeof i != "string"))
            return i;
          let d = i.trim();
          if (S.skipLike !== void 0 && S.skipLike.test(d)) return i;
          if (i === "0") return 0;
          if (S.hex && E.test(d)) return M(d, 16);
          if (d.search(/[eE]/) !== -1) {
            const y = d.match(
              /^([-\+])?(0*)([0-9]*(\.[0-9]*)?[eE][-\+]?[0-9]+)$/,
            );
            if (y) {
              if (S.leadingZeros) d = (y[1] || "") + y[3];
              else if (!(y[2] === "0" && y[3][0] === ".")) return i;
              return S.eNotation ? Number(d) : i;
            } else return i;
          } else {
            const y = N.exec(d);
            if (y) {
              const f = y[1],
                C = y[2];
              let R = j(y[3]);
              if (!S.leadingZeros && C.length > 0 && f && d[2] !== ".")
                return i;
              if (!S.leadingZeros && C.length > 0 && !f && d[1] !== ".")
                return i;
              if (S.leadingZeros && C === i) return 0;
              {
                const m = Number(d),
                  w = "" + m;
                return w.search(/[eE]/) !== -1
                  ? S.eNotation
                    ? m
                    : i
                  : d.indexOf(".") !== -1
                    ? (w === "0" && R === "") || w === R || (f && w === "-" + R)
                      ? m
                      : i
                    : C
                      ? R === w || f + R === w
                        ? m
                        : i
                      : d === w || d === f + w
                        ? m
                        : i;
              }
            } else return i;
          }
        }
        function j(i) {
          return (
            i &&
              i.indexOf(".") !== -1 &&
              ((i = i.replace(/0+$/, "")),
              i === "."
                ? (i = "0")
                : i[0] === "."
                  ? (i = "0" + i)
                  : i[i.length - 1] === "." && (i = i.substr(0, i.length - 1))),
            i
          );
        }
        function M(i, S) {
          if (parseInt) return parseInt(i, S);
          if (Number.parseInt) return Number.parseInt(i, S);
          if (window && window.parseInt) return window.parseInt(i, S);
          throw new Error(
            "parseInt, Number.parseInt, window.parseInt are not supported",
          );
        }
        z.exports = L;
      },
      "./node_modules/webpack/buildin/amd-options.js": function (z, ce) {
        (function (E) {
          z.exports = E;
        }).call(this, {});
      },
      "./node_modules/webpack/buildin/module.js": function (z, ce) {
        z.exports = function (E) {
          return (
            E.webpackPolyfill ||
              ((E.deprecate = function () {}),
              (E.paths = []),
              E.children || (E.children = []),
              Object.defineProperty(E, "loaded", {
                enumerable: !0,
                get: function () {
                  return E.l;
                },
              }),
              Object.defineProperty(E, "id", {
                enumerable: !0,
                get: function () {
                  return E.i;
                },
              }),
              (E.webpackPolyfill = 1)),
            E
          );
        };
      },
      "./package.json": function (z) {
        z.exports = JSON.parse(
          '{"name":"cos-js-sdk-v5","version":"1.10.1","description":"JavaScript SDK for [腾讯云对象存储](https://cloud.tencent.com/product/cos)","main":"dist/cos-js-sdk-v5.js","types":"index.d.ts","scripts":{"prettier":"prettier --write src demo/demo.js demo/CIDemos/*.js test/test.js server/sts.js lib/request.js index.d.ts","server":"node server/sts.js","dev":"cross-env NODE_ENV=development webpack -w --mode=development","build":"cross-env NODE_ENV=production webpack --mode=production","cos-auth.min.js":"uglifyjs ./demo/common/cos-auth.js -o ./demo/common/cos-auth.min.js -c -m","test":"jest --runInBand --coverage","postinstall":"node scripts/patch-check.js"},"repository":{"type":"git","url":"git+https://github.com/tencentyun/cos-js-sdk-v5.git"},"keywords":[],"author":"carsonxu","license":"ISC","bugs":{"url":"https://github.com/tencentyun/cos-js-sdk-v5/issues"},"homepage":"https://github.com/tencentyun/cos-js-sdk-v5#readme","dependencies":{"fast-xml-parser":"4.5.0"},"devDependencies":{"@babel/core":"7.17.9","@babel/plugin-transform-runtime":"7.18.10","@babel/preset-env":"7.16.11","babel-loader":"8.2.5","body-parser":"^1.18.3","cross-env":"^5.2.0","express":"^4.16.4","jest":"29.7.0","jest-environment-jsdom":"29.7.0","patch-package":"^8.0.0","prettier":"^3.0.1","qcloud-cos-sts":"^3.0.2","request":"^2.87.0","terser-webpack-plugin":"4.2.3","uglifyjs":"^2.4.11","webpack":"4.46.0","webpack-cli":"4.10.0"}}',
        );
      },
      "./src/advance.js": function (z, ce, E) {
        var N = E("./node_modules/@babel/runtime/helpers/typeof.js"),
          O = E("./src/session.js"),
          L = E("./src/async.js"),
          j = E("./src/event.js").EventProxy,
          M = E("./src/util.js"),
          i = E("./src/tracker.js");
        function S(s, o) {
          var t = this,
            r = new j(),
            c = s.TaskId,
            p = s.Bucket,
            I = s.Region,
            x = s.Key,
            F = s.Body,
            K = s.ChunkSize || s.SliceSize || t.options.ChunkSize,
            J = s.AsyncLimit,
            Q = s.StorageClass,
            ee = s.ServerSideEncryption,
            te,
            Ce,
            ae = s.onHashProgress,
            re = s.tracker;
          (re && re.setParams({ chunkSize: K }),
            t.logger.info({
              cate: "PROCESS",
              tag: "upload",
              msg: "[key=".concat(s.Key, "] 分块上传开始"),
            }),
            r.on("error", function (Z) {
              if (t._isRunningTask(c))
                return (
                  s.UploadData.UploadId && O.removeUsing(s.UploadData.UploadId),
                  (Z.UploadId = s.UploadData.UploadId || ""),
                  t.logger.error({
                    cate: "RESULT",
                    tag: "upload",
                    msg: "[key="
                      .concat(s.Key, "] 分块上传失败: ")
                      .concat(JSON.stringify(Z)),
                  }),
                  o(Z)
                );
            }),
            r.on("upload_complete", function (Z) {
              var D = M.extend({ UploadId: s.UploadData.UploadId || "" }, Z);
              o(null, D);
            }),
            r.on("upload_slice_complete", function (Z) {
              var D = {};
              (M.each(s.Headers, function (Y, le) {
                var de = le.toLowerCase();
                (de.indexOf("x-cos-meta-") === 0 ||
                  [
                    "pic-operations",
                    "x-cos-callback",
                    "x-cos-callback-var",
                    "x-cos-return-body",
                  ].includes(de)) &&
                  (D[le] = Y);
              }),
                t.logger.info({
                  cate: "PROCESS",
                  tag: "upload",
                  msg: "[key=".concat(s.Key, "] 开始完成分块请求"),
                }),
                m.call(
                  t,
                  {
                    Bucket: p,
                    Region: I,
                    Key: x,
                    UploadId: Z.UploadId,
                    SliceList: Z.SliceList,
                    Headers: D,
                    tracker: re,
                  },
                  function (Y, le) {
                    if (t._isRunningTask(c)) {
                      if ((O.removeUsing(Z.UploadId), Y))
                        return (
                          Ce(null, !0),
                          t.logger.error({
                            cate: "RESULT",
                            tag: "upload",
                            msg: "[key=".concat(s.Key, "] 完成分块请求失败"),
                          }),
                          r.emit("error", Y)
                        );
                      (O.removeUploadId.call(t, Z.UploadId),
                        Ce({ loaded: te, total: te }, !0),
                        t.logger.info({
                          cate: "RESULT",
                          tag: "upload",
                          msg: "[key=".concat(s.Key, "] 完成分块请求成功"),
                        }),
                        r.emit("upload_complete", le));
                    }
                  },
                ));
            }),
            r.on("get_upload_data_finish", function (Z) {
              var D = O.getFileId(F, s.ChunkSize, p, x);
              (D &&
                O.saveUploadId.call(
                  t,
                  D,
                  Z.UploadId,
                  t.options.UploadIdCacheLimit,
                ),
                O.setUsing(Z.UploadId),
                Ce(null, !0),
                t.logger.info({
                  cate: "PROCESS",
                  tag: "upload",
                  msg: "[key=".concat(s.Key, "] 开始上传各个分块"),
                }),
                C.call(
                  t,
                  {
                    TaskId: c,
                    Bucket: p,
                    Region: I,
                    Key: x,
                    Body: F,
                    FileSize: te,
                    SliceSize: K,
                    AsyncLimit: J,
                    ServerSideEncryption: ee,
                    UploadData: Z,
                    Headers: s.Headers,
                    onProgress: Ce,
                    tracker: re,
                  },
                  function (Y, le) {
                    if (t._isRunningTask(c)) {
                      if (Y)
                        return (
                          Ce(null, !0),
                          t.logger.error({
                            cate: "PROCESS",
                            tag: "upload",
                            msg: "[key=".concat(s.Key, "] 分块上传失败"),
                          }),
                          r.emit("error", Y)
                        );
                      (t.logger.info({
                        cate: "PROCESS",
                        tag: "upload",
                        msg: "[key=".concat(s.Key, "] 所有分块上传完成"),
                      }),
                        r.emit("upload_slice_complete", le));
                    }
                  },
                ));
            }),
            r.on("get_file_size_finish", function () {
              if (
                ((Ce = M.throttleOnProgress.call(t, te, s.onProgress)),
                s.UploadData.UploadId)
              )
                (t.logger.info({
                  cate: "PROCESS",
                  tag: "upload",
                  msg: "[key="
                    .concat(s.Key, "] 已经获取到 uploadId, ")
                    .concat(s.UploadData.UploadId),
                }),
                  r.emit("get_upload_data_finish", s.UploadData));
              else {
                var Z = M.extend(
                  {
                    TaskId: c,
                    Bucket: p,
                    Region: I,
                    Key: x,
                    Headers: s.Headers,
                    StorageClass: Q,
                    Body: F,
                    FileSize: te,
                    SliceSize: K,
                    onHashProgress: ae,
                    tracker: re,
                  },
                  s,
                );
                (t.logger.info({
                  cate: "PROCESS",
                  tag: "upload",
                  msg: "[key=".concat(s.Key, "] 去获取 uploadId"),
                }),
                  d.call(t, Z, function (D, Y) {
                    if (t._isRunningTask(c)) {
                      if (D) return r.emit("error", D);
                      ((s.UploadData.UploadId = Y.UploadId),
                        (s.UploadData.PartList = Y.PartList),
                        t.logger.info({
                          cate: "PROCESS",
                          tag: "upload",
                          msg: "[key="
                            .concat(s.Key, "] 获取到 uploadId, ")
                            .concat(s.UploadData.UploadId),
                        }),
                        r.emit("get_upload_data_finish", s.UploadData));
                    }
                  }));
              }
            }),
            (te = s.ContentLength),
            delete s.ContentLength,
            !s.Headers && (s.Headers = {}),
            M.each(s.Headers, function (Z, D) {
              D.toLowerCase() === "content-length" && delete s.Headers[D];
            }),
            (function () {
              for (
                var Z = [
                    1, 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024, 2048, 4096,
                    5120,
                  ],
                  D = 1024 * 1024,
                  Y = 0;
                Y < Z.length &&
                ((D = Z[Y] * 1024 * 1024),
                !(te / D <= t.options.MaxPartNumber));
                Y++
              );
              s.ChunkSize = s.SliceSize = K = Math.max(K, D);
            })(),
            te === 0
              ? ((s.Body = ""),
                (s.ContentLength = 0),
                (s.SkipTask = !0),
                t.logger.info({
                  cate: "PROCESS",
                  tag: "upload",
                  msg: "[key=".concat(s.Key, "] 文件大小为 0，执行简单上传"),
                }),
                t.putObject(s, o))
              : r.emit("get_file_size_finish"));
        }
        function d(s, o) {
          var t = s.TaskId,
            r = s.Bucket,
            c = s.Region,
            p = s.Key,
            I = s.StorageClass,
            x = this,
            F = {},
            K = s.FileSize,
            J = s.SliceSize,
            Q = Math.ceil(K / J),
            ee = 0,
            te = M.throttleOnProgress.call(x, K, s.onHashProgress),
            Ce = function (D, Y) {
              var le = J * (D - 1),
                de = Math.min(le + J, K),
                ne = de - le;
              F[D]
                ? Y(null, { PartNumber: D, ETag: F[D], Size: ne })
                : M.fileSlice(s.Body, le, de, !1, function (se) {
                    M.getFileMd5(se, function (he, ge) {
                      if (he) return Y(M.error(he));
                      var pe = '"' + ge + '"';
                      ((F[D] = pe),
                        (ee += ne),
                        te({ loaded: ee, total: K }),
                        Y(null, { PartNumber: D, ETag: pe, Size: ne }));
                    });
                  });
            },
            ae = function (D, Y) {
              var le = D.length;
              if (le === 0) return Y(null, !0);
              if (le > Q) return Y(null, !1);
              if (le > 1) {
                var de = Math.max(D[0].Size, D[1].Size);
                if (de !== J) return Y(null, !1);
              }
              var ne = function (he) {
                if (he < le) {
                  var ge = D[he];
                  Ce(ge.PartNumber, function (pe, Ee) {
                    Ee && Ee.ETag === ge.ETag && Ee.Size === ge.Size
                      ? ne(he + 1)
                      : Y(null, !1);
                  });
                } else Y(null, !0);
              };
              ne(0);
            },
            re = new j();
          (re.on("error", function (Z) {
            if (x._isRunningTask(t)) return o(Z);
          }),
            re.on("upload_id_available", function (Z) {
              var D = {},
                Y = [];
              M.each(Z.PartList, function (ne) {
                D[ne.PartNumber] = ne;
              });
              for (var le = 1; le <= Q; le++) {
                var de = D[le];
                (de
                  ? ((de.PartNumber = le), (de.Uploaded = !0))
                  : (de = { PartNumber: le, ETag: null, Uploaded: !1 }),
                  Y.push(de));
              }
              ((Z.PartList = Y), o(null, Z));
            }),
            re.on("no_available_upload_id", function () {
              if (x._isRunningTask(t)) {
                var Z = M.extend(
                    {
                      Bucket: r,
                      Region: c,
                      Key: p,
                      Query: M.clone(s.Query),
                      StorageClass: I,
                      Body: s.Body,
                      calledBySdk: "sliceUploadFile",
                      tracker: s.tracker,
                    },
                    s,
                  ),
                  D = M.clone(s.Headers);
                (delete D["x-cos-mime-limit"],
                  (Z.Headers = D),
                  x.logger.info({
                    cate: "PROCESS",
                    tag: "upload",
                    msg: "[key=".concat(s.Key, "] 准备初始化分块上传"),
                  }),
                  x.multipartInit(Z, function (Y, le) {
                    if (x._isRunningTask(t)) {
                      if (Y)
                        return (
                          x.logger.error({
                            cate: "PROCESS",
                            tag: "upload",
                            msg: "[key="
                              .concat(s.Key, "] 初始化分块上传失败, ")
                              .concat(JSON.stringify(Y)),
                          }),
                          re.emit("error", Y)
                        );
                      var de = le.UploadId;
                      if (!de)
                        return o(M.error(new Error("no such upload id")));
                      (x.logger.info({
                        cate: "PROCESS",
                        tag: "upload",
                        msg: "[key=".concat(s.Key, "] 初始化分块上传成功"),
                      }),
                        re.emit("upload_id_available", {
                          UploadId: de,
                          PartList: [],
                        }));
                    }
                  }));
              }
            }),
            re.on("has_and_check_upload_id", function (Z) {
              ((Z = Z.reverse()),
                L.eachLimit(
                  Z,
                  1,
                  function (D, Y) {
                    if (x._isRunningTask(t)) {
                      if (O.using[D]) {
                        Y();
                        return;
                      }
                      f.call(
                        x,
                        {
                          Bucket: r,
                          Region: c,
                          Key: p,
                          UploadId: D,
                          tracker: s.tracker,
                        },
                        function (le, de) {
                          if (x._isRunningTask(t)) {
                            if (le)
                              return (O.removeUsing(D), re.emit("error", le));
                            var ne = de.PartList;
                            (ne.forEach(function (se) {
                              ((se.PartNumber *= 1),
                                (se.Size *= 1),
                                (se.ETag = se.ETag || ""));
                            }),
                              ae(ne, function (se, he) {
                                if (x._isRunningTask(t)) {
                                  if (se) return re.emit("error", se);
                                  he ? Y({ UploadId: D, PartList: ne }) : Y();
                                }
                              }));
                          }
                        },
                      );
                    }
                  },
                  function (D) {
                    x._isRunningTask(t) &&
                      (te(null, !0),
                      D && D.UploadId
                        ? re.emit("upload_id_available", D)
                        : re.emit("no_available_upload_id"));
                  },
                ));
            }),
            re.on("seek_local_avail_upload_id", function (Z) {
              var D = O.getFileId(s.Body, s.ChunkSize, r, p),
                Y = O.getUploadIdList.call(x, D);
              if (!D || !Y) {
                re.emit("has_and_check_upload_id", Z);
                return;
              }
              var le = function (ne) {
                if (ne >= Y.length) {
                  re.emit("has_and_check_upload_id", Z);
                  return;
                }
                var se = Y[ne];
                if (!M.isInArray(Z, se)) {
                  (O.removeUploadId.call(x, se), le(ne + 1));
                  return;
                }
                if (O.using[se]) {
                  le(ne + 1);
                  return;
                }
                f.call(
                  x,
                  {
                    Bucket: r,
                    Region: c,
                    Key: p,
                    UploadId: se,
                    tracker: s.tracker,
                  },
                  function (he, ge) {
                    x._isRunningTask(t) &&
                      (he
                        ? (O.removeUploadId.call(x, se), le(ne + 1))
                        : re.emit("upload_id_available", {
                            UploadId: se,
                            PartList: ge.PartList,
                          }));
                  },
                );
              };
              le(0);
            }),
            re.on("get_remote_upload_id_list", function () {
              y.call(
                x,
                { Bucket: r, Region: c, Key: p, tracker: s.tracker },
                function (Z, D) {
                  if (x._isRunningTask(t)) {
                    if (Z) return re.emit("error", Z);
                    var Y = M.filter(D.UploadList, function (ne) {
                      return (
                        ne.Key === p &&
                        (!I ||
                          ne.StorageClass.toUpperCase() === I.toUpperCase())
                      );
                    })
                      .reverse()
                      .map(function (ne) {
                        return ne.UploadId || ne.UploadID;
                      });
                    if (Y.length) re.emit("seek_local_avail_upload_id", Y);
                    else {
                      var le = O.getFileId(s.Body, s.ChunkSize, r, p),
                        de;
                      (le &&
                        (de = O.getUploadIdList.call(x, le)) &&
                        M.each(de, function (ne) {
                          O.removeUploadId.call(x, ne);
                        }),
                        re.emit("no_available_upload_id"));
                    }
                  }
                },
              );
            }),
            re.emit("get_remote_upload_id_list"));
        }
        function y(s, o) {
          var t = this,
            r = [],
            c = {
              Bucket: s.Bucket,
              Region: s.Region,
              Prefix: s.Key,
              calledBySdk: s.calledBySdk || "sliceUploadFile",
              tracker: s.tracker,
            },
            p = function () {
              t.multipartList(c, function (x, F) {
                if (x) return o(x);
                (r.push.apply(r, F.Upload || []),
                  F.IsTruncated === "true"
                    ? ((c.KeyMarker = F.NextKeyMarker),
                      (c.UploadIdMarker = F.NextUploadIdMarker),
                      p())
                    : o(null, { UploadList: r }));
              });
            };
          p();
        }
        function f(s, o) {
          var t = this,
            r = [],
            c = {
              Bucket: s.Bucket,
              Region: s.Region,
              Key: s.Key,
              UploadId: s.UploadId,
              calledBySdk: "sliceUploadFile",
              tracker: s.tracker,
            },
            p = function () {
              t.multipartListPart(c, function (x, F) {
                if (x) return o(x);
                (r.push.apply(r, F.Part || []),
                  F.IsTruncated === "true"
                    ? ((c.PartNumberMarker = F.NextPartNumberMarker), p())
                    : o(null, { PartList: r }));
              });
            };
          p();
        }
        function C(s, o) {
          var t = this,
            r = s.TaskId,
            c = s.Bucket,
            p = s.Region,
            I = s.Key,
            x = s.UploadData,
            F = s.FileSize,
            K = s.SliceSize,
            J = Math.min(
              s.AsyncLimit || t.options.ChunkParallelLimit || 1,
              256,
            ),
            Q = s.Body,
            ee = Math.ceil(F / K),
            te = 0,
            Ce = s.ServerSideEncryption,
            ae = s.Headers,
            re = M.filter(x.PartList, function (D) {
              return (
                D.Uploaded && (te += (D.PartNumber >= ee && F % K) || K),
                !D.Uploaded
              );
            }),
            Z = s.onProgress;
          (t.logger.info({
            cate: "PROCESS",
            tag: "upload",
            msg: "[key=".concat(s.Key, "] 开始并发上传各个分块"),
          }),
            L.eachLimit(
              re,
              J,
              function (D, Y) {
                if (t._isRunningTask(r)) {
                  var le = D.PartNumber,
                    de = Math.min(F, D.PartNumber * K) - (D.PartNumber - 1) * K,
                    ne = 0;
                  (t.logger.info({
                    cate: "PROCESS",
                    tag: "upload",
                    msg: "[key=".concat(s.Key, "] 分块").concat(le, "开始上传"),
                  }),
                    R.call(
                      t,
                      {
                        TaskId: r,
                        Bucket: c,
                        Region: p,
                        Key: I,
                        SliceSize: K,
                        FileSize: F,
                        PartNumber: le,
                        ServerSideEncryption: Ce,
                        Body: Q,
                        UploadData: x,
                        Headers: ae,
                        onProgress: function (he) {
                          ((te += he.loaded - ne),
                            (ne = he.loaded),
                            Z({ loaded: te, total: F }));
                        },
                        tracker: s.tracker,
                      },
                      function (se, he) {
                        t._isRunningTask(r) &&
                          (!se &&
                            !he.ETag &&
                            ((se =
                              'get ETag error, please add "ETag" to CORS ExposeHeader setting.( 获取ETag失败，请在CORS ExposeHeader设置中添加ETag，请参考文档：https://cloud.tencent.com/document/product/436/13318 )'),
                            t.logger.error({
                              cate: "PROCESS",
                              tag: "upload",
                              msg: "[key="
                                .concat(s.Key, "] 分块")
                                .concat(le, "上传请求成功，但是未获取到 eTag"),
                            })),
                          se
                            ? ((te -= ne),
                              t.logger.info({
                                cate: "RESULT",
                                tag: "upload",
                                msg: "[key="
                                  .concat(s.Key, "] 分块")
                                  .concat(le, "上传失败"),
                              }))
                            : ((te += de - ne), (D.ETag = he.ETag)),
                          t.logger.info({
                            cate: "RESULT",
                            tag: "upload",
                            msg: "[key="
                              .concat(s.Key, "] 分块")
                              .concat(le, "上传成功"),
                          }),
                          Z({ loaded: te, total: F }),
                          Y(se || null, he));
                      },
                    ));
                }
              },
              function (D) {
                if (t._isRunningTask(r)) {
                  if (D) return o(D);
                  o(null, { UploadId: x.UploadId, SliceList: x.PartList });
                }
              },
            ));
        }
        function R(s, o) {
          var t = this,
            r = s.TaskId,
            c = s.Bucket,
            p = s.Region,
            I = s.Key,
            x = s.FileSize,
            F = s.Body,
            K = s.PartNumber * 1,
            J = s.SliceSize,
            Q = s.ServerSideEncryption,
            ee = s.UploadData,
            te = s.Headers || {},
            Ce = t.options.ChunkRetryTimes + 1,
            ae = J * (K - 1),
            re = J,
            Z = ae + J;
          Z > x && ((Z = x), (re = Z - ae));
          var D = ["x-cos-traffic-limit", "x-cos-mime-limit"],
            Y = {};
          M.each(te, function (de, ne) {
            D.indexOf(ne) > -1 && (Y[ne] = de);
          });
          var le = ee.PartList[K - 1];
          L.retry(
            Ce,
            function (de) {
              t._isRunningTask(r) &&
                M.fileSlice(F, ae, Z, !0, function (ne) {
                  t.multipartUpload(
                    {
                      TaskId: r,
                      Bucket: c,
                      Region: p,
                      Key: I,
                      ContentLength: re,
                      PartNumber: K,
                      UploadId: ee.UploadId,
                      ServerSideEncryption: Q,
                      Body: ne,
                      Headers: Y,
                      onProgress: s.onProgress,
                      calledBySdk: "sliceUploadFile",
                      tracker: s.tracker,
                    },
                    function (se, he) {
                      if (t._isRunningTask(r))
                        return se ? de(se) : ((le.Uploaded = !0), de(null, he));
                    },
                  );
                });
            },
            function (de, ne) {
              if (t._isRunningTask(r)) return o(de, ne);
            },
          );
        }
        function m(s, o) {
          var t = s.Bucket,
            r = s.Region,
            c = s.Key,
            p = s.UploadId,
            I = s.SliceList,
            x = this,
            F = this.options.ChunkRetryTimes + 1,
            K = s.Headers,
            J = I.map(function (Q) {
              return { PartNumber: Q.PartNumber, ETag: Q.ETag };
            });
          L.retry(
            F,
            function (Q) {
              x.multipartComplete(
                {
                  Bucket: t,
                  Region: r,
                  Key: c,
                  UploadId: p,
                  Parts: J,
                  Headers: K,
                  calledBySdk: "sliceUploadFile",
                  tracker: s.tracker,
                },
                Q,
              );
            },
            function (Q, ee) {
              o(Q, ee);
            },
          );
        }
        function w(s, o) {
          var t = s.Bucket,
            r = s.Region,
            c = s.Key,
            p = s.UploadId,
            I = s.Level || "task",
            x = s.AsyncLimit,
            F = this,
            K = new j();
          if (
            (K.on("error", function (J) {
              return o(J);
            }),
            K.on("get_abort_array", function (J) {
              U.call(
                F,
                {
                  Bucket: t,
                  Region: r,
                  Key: c,
                  Headers: s.Headers,
                  AsyncLimit: x,
                  AbortArray: J,
                },
                o,
              );
            }),
            I === "bucket")
          )
            y.call(
              F,
              { Bucket: t, Region: r, calledBySdk: "abortUploadTask" },
              function (J, Q) {
                if (J) return o(J);
                K.emit("get_abort_array", Q.UploadList || []);
              },
            );
          else if (I === "file") {
            if (!c) return o(M.error(new Error("abort_upload_task_no_key")));
            y.call(
              F,
              { Bucket: t, Region: r, Key: c, calledBySdk: "abortUploadTask" },
              function (J, Q) {
                if (J) return o(J);
                K.emit("get_abort_array", Q.UploadList || []);
              },
            );
          } else if (I === "task") {
            if (!p) return o(M.error(new Error("abort_upload_task_no_id")));
            if (!c) return o(M.error(new Error("abort_upload_task_no_key")));
            K.emit("get_abort_array", [{ Key: c, UploadId: p }]);
          } else return o(M.error(new Error("abort_unknown_level")));
        }
        function U(s, o) {
          var t = s.Bucket,
            r = s.Region,
            c = s.Key,
            p = s.AbortArray,
            I = s.AsyncLimit || 1,
            x = this,
            F = 0,
            K = new Array(p.length);
          L.eachLimit(
            p,
            I,
            function (J, Q) {
              var ee = F;
              if (c && c !== J.Key) {
                ((K[ee] = { error: { KeyNotMatch: !0 } }), Q(null));
                return;
              }
              var te = J.UploadId || J.UploadID;
              (x.multipartAbort(
                {
                  Bucket: t,
                  Region: r,
                  Key: J.Key,
                  Headers: s.Headers,
                  UploadId: te,
                },
                function (Ce) {
                  var ae = { Bucket: t, Region: r, Key: J.Key, UploadId: te };
                  ((K[ee] = { error: Ce, task: ae }), Q(null));
                },
              ),
                F++);
            },
            function (J) {
              if (J) return o(J);
              for (var Q = [], ee = [], te = 0, Ce = K.length; te < Ce; te++) {
                var ae = K[te];
                ae.task && (ae.error ? ee.push(ae.task) : Q.push(ae.task));
              }
              return o(null, { successList: Q, errorList: ee });
            },
          );
        }
        function H(s, o) {
          var t = this,
            r = s.SliceSize === void 0 ? t.options.SliceSize : s.SliceSize,
            c = [],
            p = s.Body,
            I = p.size || p.length || 0,
            x = { TaskId: "" };
          if (t.options.EnableReporter) {
            var F =
                t.options.UseAccelerate ||
                (typeof t.options.Domain == "string" &&
                  t.options.Domain.includes("accelerate.")),
              K = I > r ? "sliceUploadFile" : "putObject";
            s.tracker = new i({
              Beacon: t.options.BeaconReporter,
              clsReporter: t.options.ClsReporter,
              bucket: s.Bucket,
              region: s.Region,
              apiName: "uploadFile",
              realApi: K,
              fileKey: s.Key,
              fileSize: I,
              accelerate: F,
              deepTracker: t.options.DeepTracker,
              customId: t.options.CustomId,
              delay: t.options.TrackerDelay,
            });
          }
          M.each(s, function (ae, re) {
            N(ae) !== "object" && typeof ae != "function" && (x[re] = ae);
          });
          var J = s.onTaskReady,
            Q = function (re) {
              ((x.TaskId = re), J && J(re));
            };
          s.onTaskReady = Q;
          var ee = I > r ? "sliceUploadFile" : "putObject",
            te = s.onFileFinish,
            Ce = function (re, Z) {
              (s.tracker && s.tracker.report(re, Z),
                te && te(re, Z, x),
                o && o(re, Z));
            };
          (c.push({ api: ee, params: s, callback: Ce }), t._addTasks(c));
        }
        function q(s, o) {
          var t = this,
            r = s.SliceSize === void 0 ? t.options.SliceSize : s.SliceSize,
            c = 0,
            p = 0,
            I = M.throttleOnProgress.call(t, p, s.onProgress),
            x = s.files.length,
            F = s.onFileFinish,
            K = Array(x),
            J = function (te, Ce, ae) {
              (I(null, !0),
                F && F(te, Ce, ae),
                (K[ae.Index] = { options: ae, error: te, data: Ce }),
                --x <= 0 && o && o(null, { files: K }));
            },
            Q = [];
          (M.each(s.files, function (ee, te) {
            (function () {
              var Ce = ee.Body,
                ae = Ce.size || Ce.length || 0,
                re = { Index: te, TaskId: "" };
              if (
                (!t.options.UseRawKey &&
                  ee.Key &&
                  ee.Key.substr(0, 1) === "/" &&
                  (ee.Key = ee.Key.substr(1)),
                (c += ae),
                t.options.EnableReporter)
              ) {
                var Z =
                    t.options.UseAccelerate ||
                    (typeof t.options.Domain == "string" &&
                      t.options.Domain.includes("accelerate.")),
                  D = ae > r ? "sliceUploadFile" : "putObject";
                ee.tracker = new i({
                  Beacon: t.options.BeaconReporter,
                  clsReporter: t.options.ClsReporter,
                  bucket: ee.Bucket,
                  region: ee.Region,
                  apiName: "uploadFiles",
                  realApi: D,
                  fileKey: ee.Key,
                  fileSize: ae,
                  accelerate: Z,
                  deepTracker: t.options.DeepTracker,
                  customId: t.options.CustomId,
                  delay: t.options.TrackerDelay,
                });
              }
              M.each(ee, function (Ee, ke) {
                N(Ee) !== "object" && typeof Ee != "function" && (re[ke] = Ee);
              });
              var Y = ee.onTaskReady,
                le = function (ke) {
                  ((re.TaskId = ke), Y && Y(ke));
                };
              ee.onTaskReady = le;
              var de = 0,
                ne = ee.onProgress,
                se = function (ke) {
                  ((p = p - de + ke.loaded),
                    (de = ke.loaded),
                    ne && ne(ke),
                    I({ loaded: p, total: c }));
                };
              ee.onProgress = se;
              var he = ae > r ? "sliceUploadFile" : "putObject",
                ge = ee.onFileFinish,
                pe = function (ke, we) {
                  (ee.tracker && ee.tracker.report(ke, we),
                    ge && ge(ke, we),
                    J && J(ke, we, re));
                };
              Q.push({ api: he, params: ee, callback: pe });
            })();
          }),
            t._addTasks(Q));
        }
        function h(s, o) {
          var t = new j(),
            r = this,
            c = s.Bucket,
            p = s.Region,
            I = s.Key,
            x = s.CopySource,
            F = M.getSourceParams.call(this, x);
          if (!F) {
            o(M.error(new Error("CopySource format error")));
            return;
          }
          var K = F.Bucket,
            J = F.Region,
            Q = decodeURIComponent(F.Key),
            ee =
              s.CopySliceSize === void 0
                ? r.options.CopySliceSize
                : s.CopySliceSize;
          ee = Math.max(0, ee);
          var te = s.CopyChunkSize || this.options.CopyChunkSize,
            Ce = this.options.CopyChunkParallelLimit,
            ae = this.options.ChunkRetryTimes + 1,
            re = 0,
            Z = 0,
            D,
            Y,
            le = {},
            de = {},
            ne = {};
          (t.on("copy_slice_complete", function (se) {
            M.each(s.Headers, function (ge, pe) {
              pe.toLowerCase().indexOf("x-cos-meta-");
            });
            var he = M.map(se.PartList, function (ge) {
              return { PartNumber: ge.PartNumber, ETag: ge.ETag };
            });
            L.retry(
              ae,
              function (ge) {
                r.multipartComplete(
                  {
                    Bucket: c,
                    Region: p,
                    Key: I,
                    UploadId: se.UploadId,
                    Parts: he,
                    tracker: s.tracker,
                    calledBySdk: "sliceCopyFile",
                  },
                  ge,
                );
              },
              function (ge, pe) {
                if ((O.removeUsing(se.UploadId), ge))
                  return (Y(null, !0), o(ge));
                (O.removeUploadId(se.UploadId),
                  Y({ loaded: D, total: D }, !0),
                  o(null, pe));
              },
            );
          }),
            t.on("get_copy_data_finish", function (se) {
              var he = O.getCopyFileId(x, le, te, c, I);
              (he &&
                O.saveUploadId(he, se.UploadId, r.options.UploadIdCacheLimit),
                O.setUsing(se.UploadId));
              var ge = M.filter(se.PartList, function (pe) {
                return (
                  pe.Uploaded && (Z += (pe.PartNumber >= re && D % te) || te),
                  !pe.Uploaded
                );
              });
              L.eachLimit(
                ge,
                Ce,
                function (pe, Ee) {
                  var ke = pe.PartNumber,
                    we = pe.CopySourceRange,
                    Ge = pe.end - pe.start;
                  L.retry(
                    ae,
                    function (Ke) {
                      l.call(
                        r,
                        {
                          Bucket: c,
                          Region: p,
                          Key: I,
                          CopySource: x,
                          UploadId: se.UploadId,
                          PartNumber: ke,
                          CopySourceRange: we,
                          tracker: s.tracker,
                          calledBySdk: "sliceCopyFile",
                        },
                        Ke,
                      );
                    },
                    function (Ke, $e) {
                      if (Ke) return Ee(Ke);
                      ((Z += Ge),
                        Y({ loaded: Z, total: D }),
                        (pe.ETag = $e.ETag),
                        Ee(Ke || null, $e));
                    },
                  );
                },
                function (pe) {
                  if (pe)
                    return (O.removeUsing(se.UploadId), Y(null, !0), o(pe));
                  t.emit("copy_slice_complete", se);
                },
              );
            }),
            t.on("get_chunk_size_finish", function () {
              var se = function () {
                  r.multipartInit(
                    {
                      Bucket: c,
                      Region: p,
                      Key: I,
                      Headers: ne,
                      tracker: s.tracker,
                      calledBySdk: "sliceCopyFile",
                    },
                    function (ke, we) {
                      if (ke) return o(ke);
                      ((s.UploadId = we.UploadId),
                        t.emit("get_copy_data_finish", {
                          UploadId: s.UploadId,
                          PartList: s.PartList,
                        }));
                    },
                  );
                },
                he = O.getCopyFileId(x, le, te, c, I),
                ge = O.getUploadIdList(he);
              if (!he || !ge) return se();
              var pe = function (ke) {
                if (ke >= ge.length) return se();
                var we = ge[ke];
                if (O.using[we]) return pe(ke + 1);
                f.call(
                  r,
                  {
                    Bucket: c,
                    Region: p,
                    Key: I,
                    UploadId: we,
                    tracker: s.tracker,
                    calledBySdk: "sliceCopyFile",
                  },
                  function (Ge, Ke) {
                    if (Ge) (O.removeUploadId(we), pe(ke + 1));
                    else {
                      if (O.using[we]) return pe(ke + 1);
                      var $e = {},
                        Ze = 0;
                      (M.each(Ke.PartList, function (_e) {
                        var Qe = parseInt(_e.Size),
                          rt = Ze + Qe - 1;
                        (($e[_e.PartNumber + "|" + Ze + "|" + rt] = _e.ETag),
                          (Ze += Qe));
                      }),
                        M.each(s.PartList, function (_e) {
                          var Qe =
                            $e[_e.PartNumber + "|" + _e.start + "|" + _e.end];
                          Qe && ((_e.ETag = Qe), (_e.Uploaded = !0));
                        }),
                        t.emit("get_copy_data_finish", {
                          UploadId: we,
                          PartList: s.PartList,
                        }));
                    }
                  },
                );
              };
              pe(0);
            }),
            t.on("get_file_size_finish", function () {
              if (
                ((function () {
                  for (
                    var he = [
                        1, 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024, 2048, 4096,
                        5120,
                      ],
                      ge = 1024 * 1024,
                      pe = 0;
                    pe < he.length &&
                    ((ge = he[pe] * 1024 * 1024),
                    !(D / ge <= r.options.MaxPartNumber));
                    pe++
                  );
                  ((s.ChunkSize = te = Math.max(te, ge)),
                    (re = Math.ceil(D / te)));
                  for (var Ee = [], ke = 1; ke <= re; ke++) {
                    var we = (ke - 1) * te,
                      Ge = ke * te < D ? ke * te - 1 : D - 1,
                      Ke = {
                        PartNumber: ke,
                        start: we,
                        end: Ge,
                        CopySourceRange: "bytes=" + we + "-" + Ge,
                      };
                    Ee.push(Ke);
                  }
                  s.PartList = Ee;
                })(),
                s.Headers["x-cos-metadata-directive"] === "Replaced"
                  ? (ne = s.Headers)
                  : (ne = de),
                (ne["x-cos-storage-class"] =
                  s.Headers["x-cos-storage-class"] ||
                  de["x-cos-storage-class"]),
                (ne = M.clearKey(ne)),
                de["x-cos-storage-class"] === "ARCHIVE" ||
                  de["x-cos-storage-class"] === "DEEP_ARCHIVE")
              ) {
                var se = de["x-cos-restore"];
                if (!se || se === 'ongoing-request="true"') {
                  o(
                    M.error(
                      new Error(
                        "Unrestored archive object is not allowed to be copied",
                      ),
                    ),
                  );
                  return;
                }
              }
              (delete ne["x-cos-copy-source"],
                delete ne["x-cos-metadata-directive"],
                delete ne["x-cos-copy-source-If-Modified-Since"],
                delete ne["x-cos-copy-source-If-Unmodified-Since"],
                delete ne["x-cos-copy-source-If-Match"],
                delete ne["x-cos-copy-source-If-None-Match"],
                t.emit("get_chunk_size_finish"));
            }),
            r.headObject(
              {
                Bucket: K,
                Region: J,
                Key: Q,
                tracker: s.tracker,
                calledBySdk: "sliceCopyFile",
              },
              function (se, he) {
                if (se) {
                  se.statusCode && se.statusCode === 404
                    ? o(M.error(se, { ErrorStatus: Q + " Not Exist" }))
                    : o(se);
                  return;
                }
                if (
                  ((D = s.FileSize = he.headers["content-length"]),
                  D === void 0 || !D)
                ) {
                  o(
                    M.error(
                      new Error(
                        'get Content-Length error, please add "Content-Length" to CORS ExposeHeader setting.（ 获取Content-Length失败，请在CORS ExposeHeader设置中添加Content-Length，请参考文档：https://cloud.tencent.com/document/product/436/13318 ）',
                      ),
                    ),
                  );
                  return;
                }
                if (
                  (s.tracker && s.tracker.setParams({ httpSize: D }),
                  (Y = M.throttleOnProgress.call(r, D, s.onProgress)),
                  D <= ee)
                )
                  (s.Headers["x-cos-metadata-directive"] ||
                    (s.Headers["x-cos-metadata-directive"] = "Copy"),
                    r.putObjectCopy(
                      Object.assign(s, { calledBySdk: "sliceCopyFile" }),
                      function (pe, Ee) {
                        if (pe) return (Y(null, !0), o(pe));
                        (Y({ loaded: D, total: D }, !0), o(pe, Ee));
                      },
                    ));
                else {
                  var ge = he.headers;
                  ((le = ge),
                    (de = {
                      "Cache-Control": ge["cache-control"],
                      "Content-Disposition": ge["content-disposition"],
                      "Content-Encoding": ge["content-encoding"],
                      "Content-Type": ge["content-type"],
                      Expires: ge.expires,
                      "x-cos-storage-class": ge["x-cos-storage-class"],
                    }),
                    M.each(ge, function (pe, Ee) {
                      var ke = "x-cos-meta-";
                      Ee.indexOf(ke) === 0 &&
                        Ee.length > ke.length &&
                        (de[Ee] = pe);
                    }),
                    t.emit("get_file_size_finish"));
                }
              },
            ));
        }
        function l(s, o) {
          var t = s.TaskId,
            r = s.Bucket,
            c = s.Region,
            p = s.Key,
            I = s.CopySource,
            x = s.UploadId,
            F = s.PartNumber * 1,
            K = s.CopySourceRange,
            J = this.options.ChunkRetryTimes + 1,
            Q = this;
          L.retry(
            J,
            function (ee) {
              Q.uploadPartCopy(
                {
                  TaskId: t,
                  Bucket: r,
                  Region: c,
                  Key: p,
                  CopySource: I,
                  UploadId: x,
                  PartNumber: F,
                  CopySourceRange: K,
                  tracker: s.tracker,
                  calledBySdk: s.calledBySdk,
                },
                function (te, Ce) {
                  ee(te || null, Ce);
                },
              );
            },
            function (ee, te) {
              return o(ee, te);
            },
          );
        }
        var T = {
          sliceUploadFile: S,
          abortUploadTask: w,
          uploadFile: H,
          uploadFiles: q,
          sliceCopyFile: h,
        };
        z.exports.init = function (s, o) {
          (o.transferToTaskMethod(T, "sliceUploadFile"),
            M.each(T, function (t, r) {
              s.prototype[r] = M.apiWrapper(r, t);
            }));
        };
      },
      "./src/async.js": function (z, ce) {
        var E = function (j, M, i, S) {
            if (((S = S || function () {}), !j.length || M <= 0)) return S();
            var d = 0,
              y = 0,
              f = 0;
            (function C() {
              if (d >= j.length) return S();
              for (; f < M && y < j.length;)
                ((y += 1),
                  (f += 1),
                  i(j[y - 1], function (R) {
                    R
                      ? (S(R), (S = function () {}))
                      : ((d += 1), (f -= 1), d >= j.length ? S() : C());
                  }));
            })();
          },
          N = function (j, M, i) {
            var S = function (y) {
              M(function (f, C) {
                f && y < j ? S(y + 1) : i(f, C);
              });
            };
            j < 1 ? i() : S(1);
          },
          O = { eachLimit: E, retry: N };
        z.exports = O;
      },
      "./src/base.js": function (z, ce, E) {
        var N = E("./node_modules/@babel/runtime/helpers/defineProperty.js"),
          O = E("./node_modules/@babel/runtime/helpers/typeof.js");
        function L(e, a) {
          var n = Object.keys(e);
          if (Object.getOwnPropertySymbols) {
            var u = Object.getOwnPropertySymbols(e);
            (a &&
              (u = u.filter(function (v) {
                return Object.getOwnPropertyDescriptor(e, v).enumerable;
              })),
              n.push.apply(n, u));
          }
          return n;
        }
        function j(e) {
          for (var a = 1; a < arguments.length; a++) {
            var n = arguments[a] != null ? arguments[a] : {};
            a % 2
              ? L(Object(n), !0).forEach(function (u) {
                  N(e, u, n[u]);
                })
              : Object.getOwnPropertyDescriptors
                ? Object.defineProperties(
                    e,
                    Object.getOwnPropertyDescriptors(n),
                  )
                : L(Object(n)).forEach(function (u) {
                    Object.defineProperty(
                      e,
                      u,
                      Object.getOwnPropertyDescriptor(n, u),
                    );
                  });
          }
          return e;
        }
        var M = E("./lib/request.js"),
          i = E("./src/util.js");
        function S(e, a) {
          var n =
              this.options.Protocol ||
              (i.isBrowser &&
              (typeof location > "u" ? "undefined" : O(location)) ===
                "object" &&
              location.protocol === "http:"
                ? "http:"
                : "https:"),
            u = this.options.ServiceDomain,
            v = e.AppId || this.options.appId,
            g = e.Region;
          u
            ? ((u = u
                .replace(/\{\{AppId\}\}/gi, v || "")
                .replace(/\{\{Region\}\}/gi, g || "")
                .replace(/\{\{.*?\}\}/gi, "")),
              /^[a-zA-Z]+:\/\//.test(u) || (u = n + "//" + u),
              u.slice(-1) === "/" && (u = u.slice(0, -1)))
            : g
              ? (u = n + "//cos." + g + ".myqcloud.com")
              : (u = n + "//service.cos.myqcloud.com");
          var k = "",
            B = g ? "cos." + g + ".myqcloud.com" : "service.cos.myqcloud.com",
            _ = u.replace(/^https?:\/\/([^/]+)(\/.*)?$/, "$1");
          (B === _ && (k = B),
            X.call(
              this,
              {
                Action: "name/cos:GetService",
                url: u,
                method: "GET",
                headers: e.Headers,
                SignHost: k,
                tracker: e.tracker,
              },
              function (ue, ie) {
                if (ue) return a(ue);
                var Se =
                  (ie &&
                    ie.ListAllMyBucketsResult &&
                    ie.ListAllMyBucketsResult.Buckets &&
                    ie.ListAllMyBucketsResult.Buckets.Bucket) ||
                  [];
                Se = i.isArray(Se) ? Se : [Se];
                var W =
                  (ie &&
                    ie.ListAllMyBucketsResult &&
                    ie.ListAllMyBucketsResult.Owner) ||
                  {};
                a(null, {
                  Buckets: Se,
                  Owner: W,
                  statusCode: ie.statusCode,
                  headers: ie.headers,
                });
              },
            ));
        }
        function d(e, a) {
          var n = this,
            u = "";
          if (e.BucketAZConfig) {
            var v = { BucketAZConfig: e.BucketAZConfig };
            u = i.json2xml({ CreateBucketConfiguration: v });
          }
          X.call(
            this,
            {
              Action: "name/cos:PutBucket",
              method: "PUT",
              Bucket: e.Bucket,
              Region: e.Region,
              headers: e.Headers,
              body: u,
              tracker: e.tracker,
            },
            function (g, k) {
              if (g) return a(g);
              var B = ze({
                protocol: n.options.Protocol,
                domain: n.options.Domain,
                bucket: e.Bucket,
                region: e.Region,
                isLocation: !0,
              });
              a(null, {
                Location: B,
                statusCode: k.statusCode,
                headers: k.headers,
              });
            },
          );
        }
        function y(e, a) {
          X.call(
            this,
            {
              Action: "name/cos:HeadBucket",
              Bucket: e.Bucket,
              Region: e.Region,
              headers: e.Headers,
              method: "HEAD",
              tracker: e.tracker,
            },
            a,
          );
        }
        function f(e, a) {
          var n = {};
          ((n.prefix = e.Prefix || ""),
            (n.delimiter = e.Delimiter),
            (n.marker = e.Marker),
            (n["max-keys"] = e.MaxKeys),
            (n["encoding-type"] = e.EncodingType),
            X.call(
              this,
              {
                Action: "name/cos:GetBucket",
                ResourceKey: n.prefix,
                method: "GET",
                Bucket: e.Bucket,
                Region: e.Region,
                headers: e.Headers,
                qs: n,
                tracker: e.tracker,
              },
              function (u, v) {
                if (u) return a(u);
                var g = v.ListBucketResult || {},
                  k = g.Contents || [],
                  B = g.CommonPrefixes || [];
                ((k = i.isArray(k) ? k : [k]), (B = i.isArray(B) ? B : [B]));
                var _ = i.clone(g);
                (i.extend(_, {
                  Contents: k,
                  CommonPrefixes: B,
                  statusCode: v.statusCode,
                  headers: v.headers,
                }),
                  a(null, _));
              },
            ));
        }
        function C(e, a) {
          X.call(
            this,
            {
              Action: "name/cos:DeleteBucket",
              Bucket: e.Bucket,
              Region: e.Region,
              headers: e.Headers,
              method: "DELETE",
              tracker: e.tracker,
            },
            function (n, u) {
              if (n && n.statusCode === 204)
                return a(null, { statusCode: n.statusCode });
              if (n) return a(n);
              a(null, { statusCode: u.statusCode, headers: u.headers });
            },
          );
        }
        function R(e, a) {
          var n = e.Headers,
            u = "";
          if (e.AccessControlPolicy) {
            var v = i.clone(e.AccessControlPolicy || {}),
              g = v.Grants || v.Grant;
            ((g = i.isArray(g) ? g : [g]),
              delete v.Grant,
              delete v.Grants,
              (v.AccessControlList = { Grant: g }),
              (u = i.json2xml({ AccessControlPolicy: v })),
              (n["Content-Type"] = "application/xml"),
              (n["Content-MD5"] = i.b64(i.md5(u))));
          }
          (i.each(n, function (k, B) {
            B.indexOf("x-cos-grant-") === 0 && (n[B] = De(n[B]));
          }),
            X.call(
              this,
              {
                Action: "name/cos:PutBucketACL",
                method: "PUT",
                Bucket: e.Bucket,
                Region: e.Region,
                headers: n,
                action: "acl",
                body: u,
                tracker: e.tracker,
              },
              function (k, B) {
                if (k) return a(k);
                a(null, { statusCode: B.statusCode, headers: B.headers });
              },
            ));
        }
        function m(e, a) {
          X.call(
            this,
            {
              Action: "name/cos:GetBucketACL",
              method: "GET",
              Bucket: e.Bucket,
              Region: e.Region,
              headers: e.Headers,
              action: "acl",
              tracker: e.tracker,
            },
            function (n, u) {
              if (n) return a(n);
              var v = u.AccessControlPolicy || {},
                g = v.Owner || {},
                k = v.AccessControlList.Grant || [];
              k = i.isArray(k) ? k : [k];
              var B = xe(v);
              (u.headers &&
                u.headers["x-cos-acl"] &&
                (B.ACL = u.headers["x-cos-acl"]),
                (B = i.extend(B, {
                  Owner: g,
                  Grants: k,
                  statusCode: u.statusCode,
                  headers: u.headers,
                })),
                a(null, B));
            },
          );
        }
        function w(e, a) {
          var n = e.CORSConfiguration || {},
            u = n.CORSRules || e.CORSRules || [];
          ((u = i.clone(i.isArray(u) ? u : [u])),
            i.each(u, function (B) {
              i.each(
                [
                  "AllowedOrigin",
                  "AllowedHeader",
                  "AllowedMethod",
                  "ExposeHeader",
                ],
                function (_) {
                  var ue = _ + "s",
                    ie = B[ue] || B[_] || [];
                  (delete B[ue], (B[_] = i.isArray(ie) ? ie : [ie]));
                },
              );
            }));
          var v = { CORSRule: u };
          e.ResponseVary && (v.ResponseVary = e.ResponseVary);
          var g = i.json2xml({ CORSConfiguration: v }),
            k = e.Headers;
          ((k["Content-Type"] = "application/xml"),
            (k["Content-MD5"] = i.b64(i.md5(g))),
            X.call(
              this,
              {
                Action: "name/cos:PutBucketCORS",
                method: "PUT",
                Bucket: e.Bucket,
                Region: e.Region,
                body: g,
                action: "cors",
                headers: k,
                tracker: e.tracker,
              },
              function (B, _) {
                if (B) return a(B);
                a(null, { statusCode: _.statusCode, headers: _.headers });
              },
            ));
        }
        function U(e, a) {
          X.call(
            this,
            {
              Action: "name/cos:GetBucketCORS",
              method: "GET",
              Bucket: e.Bucket,
              Region: e.Region,
              headers: e.Headers,
              action: "cors",
              tracker: e.tracker,
            },
            function (n, u) {
              if (n) {
                if (
                  n.statusCode === 404 &&
                  n.error &&
                  n.error.Code === "NoSuchCORSConfiguration"
                ) {
                  var v = { CORSRules: [], statusCode: n.statusCode };
                  (n.headers && (v.headers = n.headers), a(null, v));
                } else a(n);
                return;
              }
              var g = u.CORSConfiguration || {},
                k = g.CORSRules || g.CORSRule || [];
              k = i.clone(i.isArray(k) ? k : [k]);
              var B = g.ResponseVary;
              (i.each(k, function (_) {
                i.each(
                  [
                    "AllowedOrigin",
                    "AllowedHeader",
                    "AllowedMethod",
                    "ExposeHeader",
                  ],
                  function (ue) {
                    var ie = ue + "s",
                      Se = _[ie] || _[ue] || [];
                    (delete _[ue], (_[ie] = i.isArray(Se) ? Se : [Se]));
                  },
                );
              }),
                a(null, {
                  CORSRules: k,
                  ResponseVary: B,
                  statusCode: u.statusCode,
                  headers: u.headers,
                }));
            },
          );
        }
        function H(e, a) {
          X.call(
            this,
            {
              Action: "name/cos:DeleteBucketCORS",
              method: "DELETE",
              Bucket: e.Bucket,
              Region: e.Region,
              headers: e.Headers,
              action: "cors",
              tracker: e.tracker,
            },
            function (n, u) {
              if (n && n.statusCode === 204)
                return a(null, { statusCode: n.statusCode });
              if (n) return a(n);
              a(null, {
                statusCode: u.statusCode || n.statusCode,
                headers: u.headers,
              });
            },
          );
        }
        function q(e, a) {
          X.call(
            this,
            {
              Action: "name/cos:GetBucketLocation",
              method: "GET",
              Bucket: e.Bucket,
              Region: e.Region,
              headers: e.Headers,
              action: "location",
              tracker: e.tracker,
            },
            a,
          );
        }
        function h(e, a) {
          var n = e.Policy;
          try {
            typeof n == "string" && (n = JSON.parse(n));
          } catch {}
          if (!n || typeof n == "string")
            return a(i.error(new Error("Policy format error")));
          var u = JSON.stringify(n);
          n.version || (n.version = "2.0");
          var v = e.Headers;
          ((v["Content-Type"] = "application/json"),
            (v["Content-MD5"] = i.b64(i.md5(u))),
            X.call(
              this,
              {
                Action: "name/cos:PutBucketPolicy",
                method: "PUT",
                Bucket: e.Bucket,
                Region: e.Region,
                action: "policy",
                body: u,
                headers: v,
                tracker: e.tracker,
              },
              function (g, k) {
                if (g && g.statusCode === 204)
                  return a(null, { statusCode: g.statusCode });
                if (g) return a(g);
                a(null, { statusCode: k.statusCode, headers: k.headers });
              },
            ));
        }
        function l(e, a) {
          X.call(
            this,
            {
              Action: "name/cos:GetBucketPolicy",
              method: "GET",
              Bucket: e.Bucket,
              Region: e.Region,
              headers: e.Headers,
              action: "policy",
              rawBody: !0,
              tracker: e.tracker,
            },
            function (n, u) {
              if (n)
                return n.statusCode && n.statusCode === 403
                  ? a(i.error(n, { ErrorStatus: "Access Denied" }))
                  : n.statusCode && n.statusCode === 405
                    ? a(i.error(n, { ErrorStatus: "Method Not Allowed" }))
                    : n.statusCode && n.statusCode === 404
                      ? a(i.error(n, { ErrorStatus: "Policy Not Found" }))
                      : a(n);
              var v = {};
              try {
                v = JSON.parse(u.body);
              } catch {}
              a(null, {
                Policy: v,
                statusCode: u.statusCode,
                headers: u.headers,
              });
            },
          );
        }
        function T(e, a) {
          X.call(
            this,
            {
              Action: "name/cos:DeleteBucketPolicy",
              method: "DELETE",
              Bucket: e.Bucket,
              Region: e.Region,
              headers: e.Headers,
              action: "policy",
              tracker: e.tracker,
            },
            function (n, u) {
              if (n && n.statusCode === 204)
                return a(null, { statusCode: n.statusCode });
              if (n) return a(n);
              a(null, {
                statusCode: u.statusCode || n.statusCode,
                headers: u.headers,
              });
            },
          );
        }
        function s(e, a) {
          var n = e.Tagging || {},
            u = n.TagSet || n.Tags || e.Tags || [];
          u = i.clone(i.isArray(u) ? u : [u]);
          var v = i.json2xml({ Tagging: { TagSet: { Tag: u } } }),
            g = e.Headers;
          ((g["Content-Type"] = "application/xml"),
            (g["Content-MD5"] = i.b64(i.md5(v))),
            X.call(
              this,
              {
                Action: "name/cos:PutBucketTagging",
                method: "PUT",
                Bucket: e.Bucket,
                Region: e.Region,
                body: v,
                action: "tagging",
                headers: g,
                tracker: e.tracker,
              },
              function (k, B) {
                if (k && k.statusCode === 204)
                  return a(null, { statusCode: k.statusCode });
                if (k) return a(k);
                a(null, { statusCode: B.statusCode, headers: B.headers });
              },
            ));
        }
        function o(e, a) {
          X.call(
            this,
            {
              Action: "name/cos:GetBucketTagging",
              method: "GET",
              Bucket: e.Bucket,
              Region: e.Region,
              headers: e.Headers,
              action: "tagging",
              tracker: e.tracker,
            },
            function (n, u) {
              if (n) {
                if (
                  n.statusCode === 404 &&
                  n.error &&
                  (n.error === "Not Found" || n.error.Code === "NoSuchTagSet")
                ) {
                  var v = { Tags: [], statusCode: n.statusCode };
                  (n.headers && (v.headers = n.headers), a(null, v));
                } else a(n);
                return;
              }
              var g = [];
              try {
                g = u.Tagging.TagSet.Tag || [];
              } catch {}
              ((g = i.clone(i.isArray(g) ? g : [g])),
                a(null, {
                  Tags: g,
                  statusCode: u.statusCode,
                  headers: u.headers,
                }));
            },
          );
        }
        function t(e, a) {
          X.call(
            this,
            {
              Action: "name/cos:DeleteBucketTagging",
              method: "DELETE",
              Bucket: e.Bucket,
              Region: e.Region,
              headers: e.Headers,
              action: "tagging",
              tracker: e.tracker,
            },
            function (n, u) {
              if (n && n.statusCode === 204)
                return a(null, { statusCode: n.statusCode });
              if (n) return a(n);
              a(null, { statusCode: u.statusCode, headers: u.headers });
            },
          );
        }
        function r(e, a) {
          var n = e.LifecycleConfiguration || {},
            u = n.Rules || e.Rules || [];
          u = i.clone(u);
          var v = i.json2xml({ LifecycleConfiguration: { Rule: u } }),
            g = e.Headers;
          ((g["Content-Type"] = "application/xml"),
            (g["Content-MD5"] = i.b64(i.md5(v))),
            X.call(
              this,
              {
                Action: "name/cos:PutBucketLifecycle",
                method: "PUT",
                Bucket: e.Bucket,
                Region: e.Region,
                body: v,
                action: "lifecycle",
                headers: g,
                tracker: e.tracker,
              },
              function (k, B) {
                if (k && k.statusCode === 204)
                  return a(null, { statusCode: k.statusCode });
                if (k) return a(k);
                a(null, { statusCode: B.statusCode, headers: B.headers });
              },
            ));
        }
        function c(e, a) {
          X.call(
            this,
            {
              Action: "name/cos:GetBucketLifecycle",
              method: "GET",
              Bucket: e.Bucket,
              Region: e.Region,
              headers: e.Headers,
              action: "lifecycle",
              tracker: e.tracker,
            },
            function (n, u) {
              if (n) {
                if (
                  n.statusCode === 404 &&
                  n.error &&
                  n.error.Code === "NoSuchLifecycleConfiguration"
                ) {
                  var v = { Rules: [], statusCode: n.statusCode };
                  (n.headers && (v.headers = n.headers), a(null, v));
                } else a(n);
                return;
              }
              var g = [];
              try {
                g = u.LifecycleConfiguration.Rule || [];
              } catch {}
              ((g = i.clone(i.isArray(g) ? g : [g])),
                a(null, {
                  Rules: g,
                  statusCode: u.statusCode,
                  headers: u.headers,
                }));
            },
          );
        }
        function p(e, a) {
          X.call(
            this,
            {
              Action: "name/cos:DeleteBucketLifecycle",
              method: "DELETE",
              Bucket: e.Bucket,
              Region: e.Region,
              headers: e.Headers,
              action: "lifecycle",
              tracker: e.tracker,
            },
            function (n, u) {
              if (n && n.statusCode === 204)
                return a(null, { statusCode: n.statusCode });
              if (n) return a(n);
              a(null, { statusCode: u.statusCode, headers: u.headers });
            },
          );
        }
        function I(e, a) {
          if (!e.VersioningConfiguration) {
            a(i.error(new Error("missing param VersioningConfiguration")));
            return;
          }
          var n = e.VersioningConfiguration || {},
            u = i.json2xml({ VersioningConfiguration: n }),
            v = e.Headers;
          ((v["Content-Type"] = "application/xml"),
            (v["Content-MD5"] = i.b64(i.md5(u))),
            X.call(
              this,
              {
                Action: "name/cos:PutBucketVersioning",
                method: "PUT",
                Bucket: e.Bucket,
                Region: e.Region,
                body: u,
                action: "versioning",
                headers: v,
                tracker: e.tracker,
              },
              function (g, k) {
                if (g && g.statusCode === 204)
                  return a(null, { statusCode: g.statusCode });
                if (g) return a(g);
                a(null, { statusCode: k.statusCode, headers: k.headers });
              },
            ));
        }
        function x(e, a) {
          X.call(
            this,
            {
              Action: "name/cos:GetBucketVersioning",
              method: "GET",
              Bucket: e.Bucket,
              Region: e.Region,
              headers: e.Headers,
              action: "versioning",
              tracker: e.tracker,
            },
            function (n, u) {
              (n ||
                (!u.VersioningConfiguration &&
                  (u.VersioningConfiguration = {})),
                a(n, u));
            },
          );
        }
        function F(e, a) {
          var n = i.clone(e.ReplicationConfiguration),
            u = i.json2xml({ ReplicationConfiguration: n });
          ((u = u.replace(/<(\/?)Rules>/gi, "<$1Rule>")),
            (u = u.replace(/<(\/?)Tags>/gi, "<$1Tag>")));
          var v = e.Headers;
          ((v["Content-Type"] = "application/xml"),
            (v["Content-MD5"] = i.b64(i.md5(u))),
            X.call(
              this,
              {
                Action: "name/cos:PutBucketReplication",
                method: "PUT",
                Bucket: e.Bucket,
                Region: e.Region,
                body: u,
                action: "replication",
                headers: v,
                tracker: e.tracker,
              },
              function (g, k) {
                if (g && g.statusCode === 204)
                  return a(null, { statusCode: g.statusCode });
                if (g) return a(g);
                a(null, { statusCode: k.statusCode, headers: k.headers });
              },
            ));
        }
        function K(e, a) {
          X.call(
            this,
            {
              Action: "name/cos:GetBucketReplication",
              method: "GET",
              Bucket: e.Bucket,
              Region: e.Region,
              headers: e.Headers,
              action: "replication",
              tracker: e.tracker,
            },
            function (n, u) {
              if (n) {
                if (
                  n.statusCode === 404 &&
                  n.error &&
                  (n.error === "Not Found" ||
                    n.error.Code === "ReplicationConfigurationnotFoundError")
                ) {
                  var v = {
                    ReplicationConfiguration: { Rules: [] },
                    statusCode: n.statusCode,
                  };
                  (n.headers && (v.headers = n.headers), a(null, v));
                } else a(n);
                return;
              }
              (!u.ReplicationConfiguration && (u.ReplicationConfiguration = {}),
                u.ReplicationConfiguration.Rule &&
                  ((u.ReplicationConfiguration.Rules = i.makeArray(
                    u.ReplicationConfiguration.Rule,
                  )),
                  delete u.ReplicationConfiguration.Rule),
                a(n, u));
            },
          );
        }
        function J(e, a) {
          X.call(
            this,
            {
              Action: "name/cos:DeleteBucketReplication",
              method: "DELETE",
              Bucket: e.Bucket,
              Region: e.Region,
              headers: e.Headers,
              action: "replication",
              tracker: e.tracker,
            },
            function (n, u) {
              if (n && n.statusCode === 204)
                return a(null, { statusCode: n.statusCode });
              if (n) return a(n);
              a(null, { statusCode: u.statusCode, headers: u.headers });
            },
          );
        }
        function Q(e, a) {
          if (!e.WebsiteConfiguration) {
            a(i.error(new Error("missing param WebsiteConfiguration")));
            return;
          }
          var n = i.clone(e.WebsiteConfiguration || {}),
            u = n.RoutingRules || n.RoutingRule || [];
          ((u = i.isArray(u) ? u : [u]),
            delete n.RoutingRule,
            delete n.RoutingRules,
            u.length && (n.RoutingRules = { RoutingRule: u }));
          var v = i.json2xml({ WebsiteConfiguration: n }),
            g = e.Headers;
          ((g["Content-Type"] = "application/xml"),
            (g["Content-MD5"] = i.b64(i.md5(v))),
            X.call(
              this,
              {
                Action: "name/cos:PutBucketWebsite",
                method: "PUT",
                Bucket: e.Bucket,
                Region: e.Region,
                body: v,
                action: "website",
                headers: g,
                tracker: e.tracker,
              },
              function (k, B) {
                if (k && k.statusCode === 204)
                  return a(null, { statusCode: k.statusCode });
                if (k) return a(k);
                a(null, { statusCode: B.statusCode, headers: B.headers });
              },
            ));
        }
        function ee(e, a) {
          X.call(
            this,
            {
              Action: "name/cos:GetBucketWebsite",
              method: "GET",
              Bucket: e.Bucket,
              Region: e.Region,
              Key: e.Key,
              headers: e.Headers,
              action: "website",
              tracker: e.tracker,
            },
            function (n, u) {
              if (n) {
                if (
                  n.statusCode === 404 &&
                  n.error.Code === "NoSuchWebsiteConfiguration"
                ) {
                  var v = {
                    WebsiteConfiguration: {},
                    statusCode: n.statusCode,
                  };
                  (n.headers && (v.headers = n.headers), a(null, v));
                } else a(n);
                return;
              }
              var g = u.WebsiteConfiguration || {};
              if (g.RoutingRules) {
                var k = i.clone(g.RoutingRules.RoutingRule || []);
                ((k = i.makeArray(k)), (g.RoutingRules = k));
              }
              a(null, {
                WebsiteConfiguration: g,
                statusCode: u.statusCode,
                headers: u.headers,
              });
            },
          );
        }
        function te(e, a) {
          X.call(
            this,
            {
              Action: "name/cos:DeleteBucketWebsite",
              method: "DELETE",
              Bucket: e.Bucket,
              Region: e.Region,
              headers: e.Headers,
              action: "website",
              tracker: e.tracker,
            },
            function (n, u) {
              if (n && n.statusCode === 204)
                return a(null, { statusCode: n.statusCode });
              if (n) return a(n);
              a(null, { statusCode: u.statusCode, headers: u.headers });
            },
          );
        }
        function Ce(e, a) {
          if (!e.RefererConfiguration) {
            a(i.error(new Error("missing param RefererConfiguration")));
            return;
          }
          var n = i.clone(e.RefererConfiguration || {}),
            u = n.DomainList || {},
            v = u.Domains || u.Domain || [];
          ((v = i.isArray(v) ? v : [v]),
            v.length && (n.DomainList = { Domain: v }));
          var g = i.json2xml({ RefererConfiguration: n }),
            k = e.Headers;
          ((k["Content-Type"] = "application/xml"),
            (k["Content-MD5"] = i.b64(i.md5(g))),
            X.call(
              this,
              {
                Action: "name/cos:PutBucketReferer",
                method: "PUT",
                Bucket: e.Bucket,
                Region: e.Region,
                body: g,
                action: "referer",
                headers: k,
                tracker: e.tracker,
              },
              function (B, _) {
                if (B && B.statusCode === 204)
                  return a(null, { statusCode: B.statusCode });
                if (B) return a(B);
                a(null, { statusCode: _.statusCode, headers: _.headers });
              },
            ));
        }
        function ae(e, a) {
          X.call(
            this,
            {
              Action: "name/cos:GetBucketReferer",
              method: "GET",
              Bucket: e.Bucket,
              Region: e.Region,
              Key: e.Key,
              headers: e.Headers,
              action: "referer",
              tracker: e.tracker,
            },
            function (n, u) {
              if (n) {
                if (
                  n.statusCode === 404 &&
                  n.error.Code === "NoSuchRefererConfiguration"
                ) {
                  var v = {
                    WebsiteConfiguration: {},
                    statusCode: n.statusCode,
                  };
                  (n.headers && (v.headers = n.headers), a(null, v));
                } else a(n);
                return;
              }
              var g = u.RefererConfiguration || {};
              if (g.DomainList) {
                var k = i.makeArray(g.DomainList.Domain || []);
                g.DomainList = { Domains: k };
              }
              a(null, {
                RefererConfiguration: g,
                statusCode: u.statusCode,
                headers: u.headers,
              });
            },
          );
        }
        function re(e, a) {
          var n = e.DomainConfiguration || {},
            u = n.DomainRule || e.DomainRule || [];
          u = i.clone(u);
          var v = i.json2xml({ DomainConfiguration: { DomainRule: u } }),
            g = e.Headers;
          ((g["Content-Type"] = "application/xml"),
            (g["Content-MD5"] = i.b64(i.md5(v))),
            X.call(
              this,
              {
                Action: "name/cos:PutBucketDomain",
                method: "PUT",
                Bucket: e.Bucket,
                Region: e.Region,
                body: v,
                action: "domain",
                headers: g,
                tracker: e.tracker,
              },
              function (k, B) {
                if (k && k.statusCode === 204)
                  return a(null, { statusCode: k.statusCode });
                if (k) return a(k);
                a(null, { statusCode: B.statusCode, headers: B.headers });
              },
            ));
        }
        function Z(e, a) {
          X.call(
            this,
            {
              Action: "name/cos:GetBucketDomain",
              method: "GET",
              Bucket: e.Bucket,
              Region: e.Region,
              headers: e.Headers,
              action: "domain",
              tracker: e.tracker,
            },
            function (n, u) {
              if (n) return a(n);
              var v = [];
              try {
                v = u.DomainConfiguration.DomainRule || [];
              } catch {}
              ((v = i.clone(i.isArray(v) ? v : [v])),
                a(null, {
                  DomainRule: v,
                  statusCode: u.statusCode,
                  headers: u.headers,
                }));
            },
          );
        }
        function D(e, a) {
          X.call(
            this,
            {
              Action: "name/cos:DeleteBucketDomain",
              method: "DELETE",
              Bucket: e.Bucket,
              Region: e.Region,
              headers: e.Headers,
              action: "domain",
              tracker: e.tracker,
            },
            function (n, u) {
              if (n && n.statusCode === 204)
                return a(null, { statusCode: n.statusCode });
              if (n) return a(n);
              a(null, { statusCode: u.statusCode, headers: u.headers });
            },
          );
        }
        function Y(e, a) {
          var n = e.OriginConfiguration || {},
            u = n.OriginRule || e.OriginRule || [];
          u = i.clone(u);
          var v = i.json2xml({ OriginConfiguration: { OriginRule: u } }),
            g = e.Headers;
          ((g["Content-Type"] = "application/xml"),
            (g["Content-MD5"] = i.b64(i.md5(v))),
            X.call(
              this,
              {
                Action: "name/cos:PutBucketOrigin",
                method: "PUT",
                Bucket: e.Bucket,
                Region: e.Region,
                body: v,
                action: "origin",
                headers: g,
                tracker: e.tracker,
              },
              function (k, B) {
                if (k && k.statusCode === 204)
                  return a(null, { statusCode: k.statusCode });
                if (k) return a(k);
                a(null, { statusCode: B.statusCode, headers: B.headers });
              },
            ));
        }
        function le(e, a) {
          X.call(
            this,
            {
              Action: "name/cos:GetBucketOrigin",
              method: "GET",
              Bucket: e.Bucket,
              Region: e.Region,
              headers: e.Headers,
              action: "origin",
              tracker: e.tracker,
            },
            function (n, u) {
              if (n) return a(n);
              var v = [];
              try {
                v = u.OriginConfiguration.OriginRule || [];
              } catch {}
              ((v = i.clone(i.isArray(v) ? v : [v])),
                a(null, {
                  OriginRule: v,
                  statusCode: u.statusCode,
                  headers: u.headers,
                }));
            },
          );
        }
        function de(e, a) {
          X.call(
            this,
            {
              Action: "name/cos:DeleteBucketOrigin",
              method: "DELETE",
              Bucket: e.Bucket,
              Region: e.Region,
              headers: e.Headers,
              action: "origin",
              tracker: e.tracker,
            },
            function (n, u) {
              if (n && n.statusCode === 204)
                return a(null, { statusCode: n.statusCode });
              if (n) return a(n);
              a(null, { statusCode: u.statusCode, headers: u.headers });
            },
          );
        }
        function ne(e, a) {
          var n = i.json2xml({
              BucketLoggingStatus: e.BucketLoggingStatus || "",
            }),
            u = e.Headers;
          ((u["Content-Type"] = "application/xml"),
            (u["Content-MD5"] = i.b64(i.md5(n))),
            X.call(
              this,
              {
                Action: "name/cos:PutBucketLogging",
                method: "PUT",
                Bucket: e.Bucket,
                Region: e.Region,
                body: n,
                action: "logging",
                headers: u,
                tracker: e.tracker,
              },
              function (v, g) {
                if (v && v.statusCode === 204)
                  return a(null, { statusCode: v.statusCode });
                if (v) return a(v);
                a(null, { statusCode: g.statusCode, headers: g.headers });
              },
            ));
        }
        function se(e, a) {
          X.call(
            this,
            {
              Action: "name/cos:GetBucketLogging",
              method: "GET",
              Bucket: e.Bucket,
              Region: e.Region,
              headers: e.Headers,
              action: "logging",
              tracker: e.tracker,
            },
            function (n, u) {
              if (n) return a(n);
              a(null, {
                BucketLoggingStatus: u.BucketLoggingStatus,
                statusCode: u.statusCode,
                headers: u.headers,
              });
            },
          );
        }
        function he(e, a, n) {
          var u = i.clone(a.InventoryConfiguration);
          if (u.OptionalFields) {
            var v = u.OptionalFields || [];
            u.OptionalFields = { Field: v };
          }
          if (
            u.Destination &&
            u.Destination.COSBucketDestination &&
            u.Destination.COSBucketDestination.Encryption
          ) {
            var g = u.Destination.COSBucketDestination.Encryption;
            Object.keys(g).indexOf("SSECOS") > -1 &&
              ((g["SSE-COS"] = g.SSECOS), delete g.SSECOS);
          }
          var k = i.json2xml({ InventoryConfiguration: u }),
            B = a.Headers;
          ((B["Content-Type"] = "application/xml"),
            (B["Content-MD5"] = i.b64(i.md5(k))));
          var _ =
            e === "PUT"
              ? "name/cos:PutBucketInventory"
              : "name/cos:PostBucketInventory";
          X.call(
            this,
            {
              Action: _,
              method: e,
              Bucket: a.Bucket,
              Region: a.Region,
              body: k,
              action: "inventory",
              qs: { id: a.Id },
              headers: B,
              tracker: a.tracker,
            },
            function (ue, ie) {
              if (ue && ue.statusCode === 204)
                return n(null, { statusCode: ue.statusCode });
              if (ue) return n(ue);
              n(null, { statusCode: ie.statusCode, headers: ie.headers });
            },
          );
        }
        function ge(e, a) {
          return he.call(this, "PUT", e, a);
        }
        function pe(e, a) {
          return he.call(this, "POST", e, a);
        }
        function Ee(e, a) {
          X.call(
            this,
            {
              Action: "name/cos:GetBucketInventory",
              method: "GET",
              Bucket: e.Bucket,
              Region: e.Region,
              headers: e.Headers,
              action: "inventory",
              qs: { id: e.Id },
              tracker: e.tracker,
            },
            function (n, u) {
              if (n) return a(n);
              var v = u.InventoryConfiguration;
              if (v && v.OptionalFields && v.OptionalFields.Field) {
                var g = v.OptionalFields.Field;
                (i.isArray(g) || (g = [g]), (v.OptionalFields = g));
              }
              if (
                v.Destination &&
                v.Destination.COSBucketDestination &&
                v.Destination.COSBucketDestination.Encryption
              ) {
                var k = v.Destination.COSBucketDestination.Encryption;
                Object.keys(k).indexOf("SSE-COS") > -1 &&
                  ((k.SSECOS = k["SSE-COS"]), delete k["SSE-COS"]);
              }
              a(null, {
                InventoryConfiguration: v,
                statusCode: u.statusCode,
                headers: u.headers,
              });
            },
          );
        }
        function ke(e, a) {
          X.call(
            this,
            {
              Action: "name/cos:ListBucketInventory",
              method: "GET",
              Bucket: e.Bucket,
              Region: e.Region,
              headers: e.Headers,
              action: "inventory",
              qs: { "continuation-token": e.ContinuationToken },
              tracker: e.tracker,
            },
            function (n, u) {
              if (n) return a(n);
              var v = u.ListInventoryConfigurationResult,
                g = v.InventoryConfiguration || [];
              ((g = i.isArray(g) ? g : [g]),
                delete v.InventoryConfiguration,
                i.each(g, function (k) {
                  if (k && k.OptionalFields && k.OptionalFields.Field) {
                    var B = k.OptionalFields.Field;
                    (i.isArray(B) || (B = [B]), (k.OptionalFields = B));
                  }
                  if (
                    k.Destination &&
                    k.Destination.COSBucketDestination &&
                    k.Destination.COSBucketDestination.Encryption
                  ) {
                    var _ = k.Destination.COSBucketDestination.Encryption;
                    Object.keys(_).indexOf("SSE-COS") > -1 &&
                      ((_.SSECOS = _["SSE-COS"]), delete _["SSE-COS"]);
                  }
                }),
                (v.InventoryConfigurations = g),
                i.extend(v, { statusCode: u.statusCode, headers: u.headers }),
                a(null, v));
            },
          );
        }
        function we(e, a) {
          X.call(
            this,
            {
              Action: "name/cos:DeleteBucketInventory",
              method: "DELETE",
              Bucket: e.Bucket,
              Region: e.Region,
              headers: e.Headers,
              action: "inventory",
              qs: { id: e.Id },
              tracker: e.tracker,
            },
            function (n, u) {
              if (n && n.statusCode === 204)
                return a(null, { statusCode: n.statusCode });
              if (n) return a(n);
              a(null, { statusCode: u.statusCode, headers: u.headers });
            },
          );
        }
        function Ge(e, a) {
          if (!e.AccelerateConfiguration) {
            a(i.error(new Error("missing param AccelerateConfiguration")));
            return;
          }
          var n = { AccelerateConfiguration: e.AccelerateConfiguration || {} },
            u = i.json2xml(n),
            v = {};
          ((v["Content-Type"] = "application/xml"),
            (v["Content-MD5"] = i.b64(i.md5(u))),
            X.call(
              this,
              {
                Action: "name/cos:PutBucketAccelerate",
                method: "PUT",
                Bucket: e.Bucket,
                Region: e.Region,
                body: u,
                action: "accelerate",
                headers: v,
                tracker: e.tracker,
              },
              function (g, k) {
                if (g) return a(g);
                a(null, { statusCode: k.statusCode, headers: k.headers });
              },
            ));
        }
        function Ke(e, a) {
          X.call(
            this,
            {
              Action: "name/cos:GetBucketAccelerate",
              method: "GET",
              Bucket: e.Bucket,
              Region: e.Region,
              action: "accelerate",
              tracker: e.tracker,
            },
            function (n, u) {
              (n ||
                (!u.AccelerateConfiguration &&
                  (u.AccelerateConfiguration = {})),
                a(n, u));
            },
          );
        }
        function $e(e, a) {
          var n = e.ServerSideEncryptionConfiguration || {},
            u = n.Rule || n.Rules || [],
            v = i.json2xml({ ServerSideEncryptionConfiguration: { Rule: u } }),
            g = e.Headers;
          ((g["Content-Type"] = "application/xml"),
            (g["Content-MD5"] = i.b64(i.md5(v))),
            X.call(
              this,
              {
                Action: "name/cos:PutBucketEncryption",
                method: "PUT",
                Bucket: e.Bucket,
                Region: e.Region,
                body: v,
                action: "encryption",
                headers: g,
                tracker: e.tracker,
              },
              function (k, B) {
                if (k && k.statusCode === 204)
                  return a(null, { statusCode: k.statusCode });
                if (k) return a(k);
                a(null, { statusCode: B.statusCode, headers: B.headers });
              },
            ));
        }
        function Ze(e, a) {
          X.call(
            this,
            {
              Action: "name/cos:GetBucketEncryption",
              method: "GET",
              Bucket: e.Bucket,
              Region: e.Region,
              headers: e.Headers,
              action: "encryption",
              tracker: e.tracker,
            },
            function (n, u) {
              if (n) {
                if (
                  n.statusCode === 404 &&
                  n.code === "NoSuchEncryptionConfiguration"
                ) {
                  var v = {
                    EncryptionConfiguration: { Rules: [] },
                    statusCode: n.statusCode,
                  };
                  (n.headers && (v.headers = n.headers), a(null, v));
                } else a(n);
                return;
              }
              var g = i.makeArray(
                (u.EncryptionConfiguration && u.EncryptionConfiguration.Rule) ||
                  [],
              );
              ((u.EncryptionConfiguration = { Rules: g }), a(n, u));
            },
          );
        }
        function _e(e, a) {
          X.call(
            this,
            {
              Action: "name/cos:DeleteBucketReplication",
              method: "DELETE",
              Bucket: e.Bucket,
              Region: e.Region,
              headers: e.Headers,
              action: "encryption",
              tracker: e.tracker,
            },
            function (n, u) {
              if (n && n.statusCode === 204)
                return a(null, { statusCode: n.statusCode });
              if (n) return a(n);
              a(null, { statusCode: u.statusCode, headers: u.headers });
            },
          );
        }
        function Qe(e, a) {
          X.call(
            this,
            {
              Action: "name/cos:HeadObject",
              method: "HEAD",
              Bucket: e.Bucket,
              Region: e.Region,
              Key: e.Key,
              VersionId: e.VersionId,
              headers: e.Headers,
              tracker: e.tracker,
            },
            function (n, u) {
              if (n) {
                var v = n.statusCode;
                return e.Headers["If-Modified-Since"] && v && v === 304
                  ? a(null, { NotModified: !0, statusCode: v })
                  : a(n);
              }
              ((u.ETag = i.attr(u.headers, "etag", "")), a(null, u));
            },
          );
        }
        function rt(e, a) {
          var n = {};
          ((n.prefix = e.Prefix || ""),
            (n.delimiter = e.Delimiter),
            (n["key-marker"] = e.KeyMarker),
            (n["version-id-marker"] = e.VersionIdMarker),
            (n["max-keys"] = e.MaxKeys),
            (n["encoding-type"] = e.EncodingType),
            X.call(
              this,
              {
                Action: "name/cos:GetBucketObjectVersions",
                ResourceKey: n.prefix,
                method: "GET",
                Bucket: e.Bucket,
                Region: e.Region,
                headers: e.Headers,
                qs: n,
                action: "versions",
                tracker: e.tracker,
              },
              function (u, v) {
                if (u) return a(u);
                var g = v.ListVersionsResult || {},
                  k = g.DeleteMarker || [];
                k = i.isArray(k) ? k : [k];
                var B = g.Version || [];
                B = i.isArray(B) ? B : [B];
                var _ = i.clone(g);
                (delete _.DeleteMarker,
                  delete _.Version,
                  i.extend(_, {
                    DeleteMarkers: k,
                    Versions: B,
                    statusCode: v.statusCode,
                    headers: v.headers,
                  }),
                  a(null, _));
              },
            ));
        }
        function at(e, a) {
          var n = this;
          if (
            (n.logger.info({
              cate: "PROCESS",
              tag: "download",
              msg: "[key=".concat(e.Key, "] getObject开始"),
            }),
            this.options.ObjectKeySimplifyCheck)
          ) {
            var u = i.simplifyPath(e.Key);
            if (u === "/") {
              a(i.error(new Error("The Getobject Key is illegal")));
              return;
            }
          }
          var v = e.Query || {},
            g = e.QueryString || "",
            k = i.throttleOnProgress.call(this, 0, e.onProgress),
            B = e.tracker;
          (B && B.setParams({ signStartTime: new Date().getTime() }),
            (v["response-content-type"] = e.ResponseContentType),
            (v["response-content-language"] = e.ResponseContentLanguage),
            (v["response-expires"] = e.ResponseExpires),
            (v["response-cache-control"] = e.ResponseCacheControl),
            (v["response-content-disposition"] = e.ResponseContentDisposition),
            (v["response-content-encoding"] = e.ResponseContentEncoding),
            X.call(
              this,
              {
                Action: "name/cos:GetObject",
                method: "GET",
                Bucket: e.Bucket,
                Region: e.Region,
                Key: e.Key,
                VersionId: e.VersionId,
                DataType: e.DataType,
                headers: e.Headers,
                qs: v,
                qsStr: g,
                rawBody: !0,
                onDownloadProgress: k,
                tracker: B,
              },
              function (_, ue) {
                if ((k(null, !0), _)) {
                  var ie = _.statusCode;
                  return e.Headers["If-Modified-Since"] && ie && ie === 304
                    ? a(null, { NotModified: !0 })
                    : a(_);
                }
                (a(null, {
                  Body: ue.body,
                  ETag: i.attr(ue.headers, "etag", ""),
                  statusCode: ue.statusCode,
                  headers: ue.headers,
                }),
                  n.logger.info({
                    cate: "PROCESS",
                    tag: "download",
                    msg: "[key=".concat(e.Key, "] getObject结束"),
                  }));
              },
            ));
        }
        function lt(e, a) {
          var n = this,
            u = e.ContentLength,
            v = i.throttleOnProgress.call(n, u, e.onProgress);
          n.logger.info({
            cate: "PROCESS",
            tag: "upload",
            msg: "[key=".concat(e.Key, "] putObject开始"),
          });
          var g = e.Headers;
          (!g["Cache-Control"] &&
            !g["cache-control"] &&
            (g["Cache-Control"] = ""),
            !g["Content-Type"] &&
              !g["content-type"] &&
              (g["Content-Type"] = (e.Body && e.Body.type) || ""));
          var k =
              e.UploadAddMetaMd5 ||
              n.options.UploadAddMetaMd5 ||
              n.options.UploadCheckContentMd5,
            B = e.tracker;
          (k && B && B.setParams({ md5StartTime: new Date().getTime() }),
            k &&
              n.logger.debug({
                cate: "PROCESS",
                tag: "upload",
                msg: "[key=".concat(e.Key, "] 开始计算 md5"),
              }),
            i.getBodyMd5(
              k,
              e.Body,
              function (_) {
                (_ &&
                  (n.logger.debug({
                    cate: "PROCESS",
                    tag: "upload",
                    msg: "[key="
                      .concat(e.Key, "] md5: ")
                      .concat(_, "，md5Base64=")
                      .concat(i.b64(_)),
                  }),
                  B && B.setParams({ md5EndTime: new Date().getTime() }),
                  n.options.UploadCheckContentMd5 &&
                    (g["Content-MD5"] = i.b64(_)),
                  (e.UploadAddMetaMd5 || n.options.UploadAddMetaMd5) &&
                    (g["x-cos-meta-md5"] = _)),
                  e.ContentLength !== void 0 &&
                    (g["Content-Length"] = e.ContentLength),
                  v(null, !0),
                  X.call(
                    n,
                    {
                      Action: "name/cos:PutObject",
                      TaskId: e.TaskId,
                      method: "PUT",
                      Bucket: e.Bucket,
                      Region: e.Region,
                      Key: e.Key,
                      headers: e.Headers,
                      qs: e.Query,
                      body: e.Body,
                      onProgress: v,
                      tracker: B,
                    },
                    function (ue, ie) {
                      if (ue)
                        return (
                          n.logger.error({
                            cate: "ERROR",
                            tag: "upload",
                            msg: "上传失败，错误信息：".concat(
                              JSON.stringify(ue),
                            ),
                          }),
                          v(null, !0),
                          a(ue)
                        );
                      v({ loaded: u, total: u }, !0);
                      var Se = ze({
                        ForcePathStyle: n.options.ForcePathStyle,
                        protocol: n.options.Protocol,
                        domain: n.options.Domain,
                        bucket: e.Bucket,
                        region: n.options.UseAccelerate
                          ? "accelerate"
                          : e.Region,
                        object: e.Key,
                      });
                      ((Se = Se.substr(Se.indexOf("://") + 3)),
                        (ie.Location = Se),
                        (ie.ETag = i.attr(ie.headers, "etag", "")),
                        n.logger.info({
                          cate: "RESULT",
                          tag: "upload",
                          msg: "上传成功，Location=".concat(Se),
                        }),
                        n.logger.info({
                          cate: "PROCESS",
                          tag: "upload",
                          msg: "[key=".concat(e.Key, "] putObject结束"),
                        }),
                        a(null, ie));
                    },
                  ));
              },
              e.onHashProgress,
            ));
        }
        function dt(e, a) {
          X.call(
            this,
            {
              Action: "name/cos:DeleteObject",
              method: "DELETE",
              Bucket: e.Bucket,
              Region: e.Region,
              Key: e.Key,
              headers: e.Headers,
              VersionId: e.VersionId,
              action: e.Recursive ? "recursive" : "",
              tracker: e.tracker,
            },
            function (n, u) {
              if (n) {
                var v = n.statusCode;
                return v && v === 404
                  ? a(null, { BucketNotFound: !0, statusCode: v })
                  : a(n);
              }
              a(null, { statusCode: u.statusCode, headers: u.headers });
            },
          );
        }
        function ft(e, a) {
          var n = {};
          (e.VersionId && (n.versionId = e.VersionId),
            X.call(
              this,
              {
                Action: "name/cos:GetObjectACL",
                method: "GET",
                Bucket: e.Bucket,
                Region: e.Region,
                Key: e.Key,
                headers: e.Headers,
                qs: n,
                action: "acl",
                tracker: e.tracker,
              },
              function (u, v) {
                if (u) return a(u);
                var g = v.AccessControlPolicy || {},
                  k = g.Owner || {},
                  B = (g.AccessControlList && g.AccessControlList.Grant) || [];
                B = i.isArray(B) ? B : [B];
                var _ = xe(g);
                (delete _.GrantWrite,
                  v.headers &&
                    v.headers["x-cos-acl"] &&
                    (_.ACL = v.headers["x-cos-acl"]),
                  (_ = i.extend(_, {
                    Owner: k,
                    Grants: B,
                    statusCode: v.statusCode,
                    headers: v.headers,
                  })),
                  a(null, _));
              },
            ));
        }
        function ht(e, a) {
          var n = e.Headers,
            u = "";
          if (e.AccessControlPolicy) {
            var v = i.clone(e.AccessControlPolicy || {}),
              g = v.Grants || v.Grant;
            ((g = i.isArray(g) ? g : [g]),
              delete v.Grant,
              delete v.Grants,
              (v.AccessControlList = { Grant: g }),
              (u = i.json2xml({ AccessControlPolicy: v })),
              (n["Content-Type"] = "application/xml"),
              (n["Content-MD5"] = i.b64(i.md5(u))));
          }
          (i.each(n, function (k, B) {
            B.indexOf("x-cos-grant-") === 0 && (n[B] = De(n[B]));
          }),
            X.call(
              this,
              {
                Action: "name/cos:PutObjectACL",
                method: "PUT",
                Bucket: e.Bucket,
                Region: e.Region,
                Key: e.Key,
                action: "acl",
                headers: n,
                body: u,
                tracker: e.tracker,
              },
              function (k, B) {
                if (k) return a(k);
                a(null, { statusCode: B.statusCode, headers: B.headers });
              },
            ));
        }
        function gt(e, a) {
          var n = e.Headers;
          ((n.Origin = e.Origin),
            (n["Access-Control-Request-Method"] = e.AccessControlRequestMethod),
            (n["Access-Control-Request-Headers"] =
              e.AccessControlRequestHeaders),
            X.call(
              this,
              {
                Action: "name/cos:OptionsObject",
                method: "OPTIONS",
                Bucket: e.Bucket,
                Region: e.Region,
                Key: e.Key,
                headers: n,
                tracker: e.tracker,
              },
              function (u, v) {
                if (u)
                  return u.statusCode && u.statusCode === 403
                    ? a(null, {
                        OptionsForbidden: !0,
                        statusCode: u.statusCode,
                      })
                    : a(u);
                var g = v.headers || {};
                a(null, {
                  AccessControlAllowOrigin: g["access-control-allow-origin"],
                  AccessControlAllowMethods: g["access-control-allow-methods"],
                  AccessControlAllowHeaders: g["access-control-allow-headers"],
                  AccessControlExposeHeaders:
                    g["access-control-expose-headers"],
                  AccessControlMaxAge: g["access-control-max-age"],
                  statusCode: v.statusCode,
                  headers: v.headers,
                });
              },
            ));
        }
        function vt(e, a) {
          var n = this,
            u = e.Headers;
          !u["Cache-Control"] &&
            !u["cache-control"] &&
            (u["Cache-Control"] = "");
          var v = e.CopySource || "",
            g = i.getSourceParams.call(this, v);
          if (!g) {
            a(i.error(new Error("CopySource format error")));
            return;
          }
          var k = g.Bucket,
            B = g.Region,
            _ = decodeURIComponent(g.Key);
          X.call(
            this,
            {
              Scope: [
                {
                  action: "name/cos:GetObject",
                  bucket: k,
                  region: B,
                  prefix: _,
                },
                {
                  action: "name/cos:PutObject",
                  bucket: e.Bucket,
                  region: e.Region,
                  prefix: e.Key,
                },
              ],
              method: "PUT",
              Bucket: e.Bucket,
              Region: e.Region,
              Key: e.Key,
              VersionId: e.VersionId,
              headers: e.Headers,
              tracker: e.tracker,
            },
            function (ue, ie) {
              if (ue) return a(ue);
              var Se = i.clone(ie.CopyObjectResult || {}),
                W = ze({
                  ForcePathStyle: n.options.ForcePathStyle,
                  protocol: n.options.Protocol,
                  domain: n.options.Domain,
                  bucket: e.Bucket,
                  region: e.Region,
                  object: e.Key,
                  isLocation: !0,
                });
              (i.extend(Se, {
                Location: W,
                statusCode: ie.statusCode,
                headers: ie.headers,
              }),
                a(null, Se));
            },
          );
        }
        function Le(e, a) {
          var n = e.CopySource || "",
            u = i.getSourceParams.call(this, n);
          if (!u) {
            a(i.error(new Error("CopySource format error")));
            return;
          }
          var v = u.Bucket,
            g = u.Region,
            k = decodeURIComponent(u.Key);
          X.call(
            this,
            {
              Scope: [
                {
                  action: "name/cos:GetObject",
                  bucket: v,
                  region: g,
                  prefix: k,
                },
                {
                  action: "name/cos:PutObject",
                  bucket: e.Bucket,
                  region: e.Region,
                  prefix: e.Key,
                },
              ],
              method: "PUT",
              Bucket: e.Bucket,
              Region: e.Region,
              Key: e.Key,
              VersionId: e.VersionId,
              qs: { partNumber: e.PartNumber, uploadId: e.UploadId },
              headers: e.Headers,
              tracker: e.tracker,
            },
            function (B, _) {
              if (B) return a(B);
              var ue = i.clone(_.CopyPartResult || {});
              (i.extend(ue, { statusCode: _.statusCode, headers: _.headers }),
                a(null, ue));
            },
          );
        }
        function V(e, a) {
          var n = e.Objects || [],
            u = e.Quiet;
          n = i.isArray(n) ? n : [n];
          var v = i.json2xml({ Delete: { Object: n, Quiet: u || !1 } }),
            g = e.Headers;
          ((g["Content-Type"] = "application/xml"),
            (g["Content-MD5"] = i.b64(i.md5(v))));
          var k = i.map(n, function (B) {
            return {
              action: "name/cos:DeleteObject",
              bucket: e.Bucket,
              region: e.Region,
              prefix: B.Key,
            };
          });
          X.call(
            this,
            {
              Scope: k,
              method: "POST",
              Bucket: e.Bucket,
              Region: e.Region,
              body: v,
              action: "delete",
              headers: g,
              tracker: e.tracker,
            },
            function (B, _) {
              if (B) return a(B);
              var ue = _.DeleteResult || {},
                ie = ue.Deleted || [],
                Se = ue.Error || [];
              ((ie = i.isArray(ie) ? ie : [ie]),
                (Se = i.isArray(Se) ? Se : [Se]));
              var W = i.clone(ue);
              (i.extend(W, {
                Error: Se,
                Deleted: ie,
                statusCode: _.statusCode,
                headers: _.headers,
              }),
                a(null, W));
            },
          );
        }
        function b(e, a) {
          var n = e.Headers;
          if (!e.RestoreRequest) {
            a(i.error(new Error("missing param RestoreRequest")));
            return;
          }
          var u = e.RestoreRequest || {},
            v = i.json2xml({ RestoreRequest: u });
          ((n["Content-Type"] = "application/xml"),
            (n["Content-MD5"] = i.b64(i.md5(v))),
            X.call(
              this,
              {
                Action: "name/cos:RestoreObject",
                method: "POST",
                Bucket: e.Bucket,
                Region: e.Region,
                Key: e.Key,
                VersionId: e.VersionId,
                body: v,
                action: "restore",
                headers: n,
                tracker: e.tracker,
              },
              a,
            ));
        }
        function A(e, a) {
          var n = e.Tagging || {},
            u = n.TagSet || n.Tags || e.Tags || [];
          u = i.clone(i.isArray(u) ? u : [u]);
          var v = i.json2xml({ Tagging: { TagSet: { Tag: u } } }),
            g = e.Headers;
          ((g["Content-Type"] = "application/xml"),
            (g["Content-MD5"] = i.b64(i.md5(v))),
            X.call(
              this,
              {
                Action: "name/cos:PutObjectTagging",
                method: "PUT",
                Bucket: e.Bucket,
                Key: e.Key,
                Region: e.Region,
                body: v,
                action: "tagging",
                headers: g,
                VersionId: e.VersionId,
                tracker: e.tracker,
              },
              function (k, B) {
                if (k && k.statusCode === 204)
                  return a(null, { statusCode: k.statusCode });
                if (k) return a(k);
                a(null, { statusCode: B.statusCode, headers: B.headers });
              },
            ));
        }
        function P(e, a) {
          X.call(
            this,
            {
              Action: "name/cos:GetObjectTagging",
              method: "GET",
              Key: e.Key,
              Bucket: e.Bucket,
              Region: e.Region,
              headers: e.Headers,
              action: "tagging",
              VersionId: e.VersionId,
              tracker: e.tracker,
            },
            function (n, u) {
              if (n) {
                if (
                  n.statusCode === 404 &&
                  n.error &&
                  (n.error === "Not Found" || n.error.Code === "NoSuchTagSet")
                ) {
                  var v = { Tags: [], statusCode: n.statusCode };
                  (n.headers && (v.headers = n.headers), a(null, v));
                } else a(n);
                return;
              }
              var g = [];
              try {
                g = u.Tagging.TagSet.Tag || [];
              } catch {}
              ((g = i.clone(i.isArray(g) ? g : [g])),
                a(null, {
                  Tags: g,
                  statusCode: u.statusCode,
                  headers: u.headers,
                }));
            },
          );
        }
        function G(e, a) {
          X.call(
            this,
            {
              Action: "name/cos:DeleteObjectTagging",
              method: "DELETE",
              Bucket: e.Bucket,
              Region: e.Region,
              Key: e.Key,
              headers: e.Headers,
              action: "tagging",
              VersionId: e.VersionId,
              tracker: e.tracker,
            },
            function (n, u) {
              if (n && n.statusCode === 204)
                return a(null, { statusCode: n.statusCode });
              if (n) return a(n);
              a(null, { statusCode: u.statusCode, headers: u.headers });
            },
          );
        }
        function $(e, a) {
          var n = e.SelectType;
          if (!n) return a(i.error(new Error("missing param SelectType")));
          var u = e.SelectRequest || {},
            v = i.json2xml({ SelectRequest: u }),
            g = e.Headers;
          ((g["Content-Type"] = "application/xml"),
            (g["Content-MD5"] = i.b64(i.md5(v))),
            X.call(
              this,
              {
                Action: "name/cos:GetObject",
                method: "POST",
                Bucket: e.Bucket,
                Region: e.Region,
                Key: e.Key,
                headers: e.Headers,
                action: "select",
                qs: { "select-type": e.SelectType },
                VersionId: e.VersionId,
                body: v,
                DataType: "arraybuffer",
                rawBody: !0,
                tracker: e.tracker,
              },
              function (k, B) {
                if (k && k.statusCode === 204)
                  return a(null, { statusCode: k.statusCode });
                if (k) return a(k);
                var _ = i.parseSelectPayload(B.body);
                a(null, {
                  statusCode: B.statusCode,
                  headers: B.headers,
                  Body: _.body,
                  Payload: _.payload,
                });
              },
            ));
        }
        function oe(e, a) {
          var n = this,
            u = e.Headers,
            v = e.tracker;
          (!u["Cache-Control"] &&
            !u["cache-control"] &&
            (u["Cache-Control"] = ""),
            !u["Content-Type"] &&
              !u["content-type"] &&
              (u["Content-Type"] = (e.Body && e.Body.type) || ""));
          var g = e.Body && (e.UploadAddMetaMd5 || n.options.UploadAddMetaMd5);
          (g && v && v.setParams({ md5StartTime: new Date().getTime() }),
            i.getBodyMd5(
              g,
              e.Body,
              function (k) {
                (k && (e.Headers["x-cos-meta-md5"] = k),
                  g && v && v.setParams({ md5EndTime: new Date().getTime() }),
                  X.call(
                    n,
                    {
                      Action: "name/cos:InitiateMultipartUpload",
                      method: "POST",
                      Bucket: e.Bucket,
                      Region: e.Region,
                      Key: e.Key,
                      action: "uploads",
                      headers: e.Headers,
                      qs: e.Query,
                      tracker: v,
                    },
                    function (B, _) {
                      if (B)
                        return (
                          v &&
                            v.parent &&
                            v.parent.setParams({ errorNode: "multipartInit" }),
                          a(B)
                        );
                      if (
                        ((_ = i.clone(_ || {})),
                        _ && _.InitiateMultipartUploadResult)
                      )
                        return a(
                          null,
                          i.extend(_.InitiateMultipartUploadResult, {
                            statusCode: _.statusCode,
                            headers: _.headers,
                          }),
                        );
                      a(null, _);
                    },
                  ));
              },
              e.onHashProgress,
            ));
        }
        function fe(e, a) {
          var n = this;
          i.getFileSize("multipartUpload", e, function () {
            var u = e.tracker,
              v = n.options.UploadCheckContentMd5;
            (v && u && u.setParams({ md5StartTime: new Date().getTime() }),
              i.getBodyMd5(v, e.Body, function (g) {
                (g && (e.Headers["Content-MD5"] = i.b64(g)),
                  v && u && u.setParams({ md5EndTime: new Date().getTime() }),
                  u && u.setParams({ partNumber: e.PartNumber }),
                  X.call(
                    n,
                    {
                      Action: "name/cos:UploadPart",
                      TaskId: e.TaskId,
                      method: "PUT",
                      Bucket: e.Bucket,
                      Region: e.Region,
                      Key: e.Key,
                      qs: { partNumber: e.PartNumber, uploadId: e.UploadId },
                      headers: e.Headers,
                      onProgress: e.onProgress,
                      body: e.Body || null,
                      tracker: u,
                    },
                    function (k, B) {
                      if (k)
                        return (
                          u &&
                            u.parent &&
                            u.parent.setParams({
                              errorNode: "multipartUpload",
                            }),
                          a(k)
                        );
                      a(null, {
                        ETag: i.attr(B.headers, "etag", ""),
                        statusCode: B.statusCode,
                        headers: B.headers,
                      });
                    },
                  ));
              }));
          });
        }
        function ye(e, a) {
          for (
            var n = this,
              u = e.UploadId,
              v = e.Parts,
              g = e.tracker,
              k = 0,
              B = v.length;
            k < B;
            k++
          )
            (v[k].ETag && v[k].ETag.indexOf('"') === 0) ||
              (v[k].ETag = '"' + v[k].ETag + '"');
          var _ = i.json2xml({ CompleteMultipartUpload: { Part: v } });
          _ = _.replace(/\n\s*/g, "");
          var ue = e.Headers;
          ((ue["Content-Type"] = "application/xml"),
            (ue["Content-MD5"] = i.b64(i.md5(_))),
            X.call(
              this,
              {
                Action: "name/cos:CompleteMultipartUpload",
                method: "POST",
                Bucket: e.Bucket,
                Region: e.Region,
                Key: e.Key,
                qs: { uploadId: u },
                body: _,
                headers: ue,
                tracker: g,
              },
              function (ie, Se) {
                if (ie)
                  return (
                    g &&
                      g.parent &&
                      g.parent.setParams({ errorNode: "multipartComplete" }),
                    a(ie)
                  );
                var W = ze({
                    ForcePathStyle: n.options.ForcePathStyle,
                    protocol: n.options.Protocol,
                    domain: n.options.Domain,
                    bucket: e.Bucket,
                    region: n.options.UseAccelerate ? "accelerate" : e.Region,
                    object: e.Key,
                    isLocation: !0,
                  }),
                  Re = Se.CompleteMultipartUploadResult || {};
                if (
                  (Re.ProcessResults &&
                    ((Re.UploadResult = {
                      OriginalInfo: {
                        Key: Re.Key,
                        Location: W,
                        ETag: Re.ETag,
                        ImageInfo: Re.ImageInfo,
                      },
                      ProcessResults: Re.ProcessResults,
                    }),
                    delete Re.ImageInfo,
                    delete Re.ProcessResults),
                  Re.CallbackResult)
                ) {
                  var Ie = Re.CallbackResult;
                  if (Ie.Status === "200" && Ie.CallbackBody)
                    try {
                      Re.CallbackBody = JSON.parse(
                        i.decodeBase64(Ie.CallbackBody),
                      );
                    } catch {
                      Re.CallbackBody = {};
                    }
                  else Re.CallbackError = Ie.Error || {};
                  delete Re.CallbackResult;
                }
                if (Re.ReturnBodyResult) {
                  var je = Re.ReturnBodyResult;
                  if (je.Status === "200" && je.ReturnBody)
                    try {
                      Re.ReturnBody = JSON.parse(i.decodeBase64(je.ReturnBody));
                    } catch {
                      Re.ReturnBody = {};
                    }
                  else
                    Re.ReturnError = {
                      Code: je.Code,
                      Message: je.Message,
                      Status: je.Status,
                    };
                  delete Re.ReturnBodyResult;
                }
                var Me = i.extend(Re, {
                  Location: W,
                  statusCode: Se.statusCode,
                  headers: Se.headers,
                });
                a(null, Me);
              },
            ));
        }
        function be(e, a) {
          var n = {};
          ((n.delimiter = e.Delimiter),
            (n["encoding-type"] = e.EncodingType),
            (n.prefix = e.Prefix || ""),
            (n["max-uploads"] = e.MaxUploads),
            (n["key-marker"] = e.KeyMarker),
            (n["upload-id-marker"] = e.UploadIdMarker),
            (n = i.clearKey(n)));
          var u = e.tracker;
          (u && u.setParams({ signStartTime: new Date().getTime() }),
            X.call(
              this,
              {
                Action: "name/cos:ListMultipartUploads",
                ResourceKey: n.prefix,
                method: "GET",
                Bucket: e.Bucket,
                Region: e.Region,
                headers: e.Headers,
                qs: n,
                action: "uploads",
                tracker: u,
              },
              function (v, g) {
                if (v)
                  return (
                    u &&
                      u.parent &&
                      u.parent.setParams({ errorNode: "multipartList" }),
                    a(v)
                  );
                if (g && g.ListMultipartUploadsResult) {
                  var k = g.ListMultipartUploadsResult.Upload || [];
                  ((k = i.isArray(k) ? k : [k]),
                    (g.ListMultipartUploadsResult.Upload = k));
                }
                var B = i.clone(g.ListMultipartUploadsResult || {});
                (i.extend(B, { statusCode: g.statusCode, headers: g.headers }),
                  a(null, B));
              },
            ));
        }
        function Pe(e, a) {
          var n = {},
            u = e.tracker;
          ((n.uploadId = e.UploadId),
            (n["encoding-type"] = e.EncodingType),
            (n["max-parts"] = e.MaxParts),
            (n["part-number-marker"] = e.PartNumberMarker),
            X.call(
              this,
              {
                Action: "name/cos:ListParts",
                method: "GET",
                Bucket: e.Bucket,
                Region: e.Region,
                Key: e.Key,
                headers: e.Headers,
                qs: n,
                tracker: u,
              },
              function (v, g) {
                if (v)
                  return (
                    u &&
                      u.parent &&
                      u.parent.setParams({ errorNode: "multipartListPart" }),
                    a(v)
                  );
                var k = g.ListPartsResult || {},
                  B = k.Part || [];
                ((B = i.isArray(B) ? B : [B]), (k.Part = B));
                var _ = i.clone(k);
                (i.extend(_, { statusCode: g.statusCode, headers: g.headers }),
                  a(null, _));
              },
            ));
        }
        function Ue(e, a) {
          var n = {};
          ((n.uploadId = e.UploadId),
            X.call(
              this,
              {
                Action: "name/cos:AbortMultipartUpload",
                method: "DELETE",
                Bucket: e.Bucket,
                Region: e.Region,
                Key: e.Key,
                headers: e.Headers,
                qs: n,
                tracker: e.tracker,
              },
              function (u, v) {
                if (u) return a(u);
                a(null, { statusCode: v.statusCode, headers: v.headers });
              },
            ));
        }
        function Oe(e, a) {
          X.call(
            this,
            {
              method: e.Method,
              Bucket: e.Bucket,
              Region: e.Region,
              Key: e.Key,
              action: e.Action,
              headers: e.Headers,
              qs: e.Query,
              body: e.Body,
              Url: e.Url,
              rawBody: e.RawBody,
              DataType: e.DataType,
              tracker: e.tracker,
            },
            function (n, u) {
              if (n) return a(n);
              (u && u.body && ((u.Body = u.body), delete u.body), a(n, u));
            },
          );
        }
        function He(e, a) {
          var n = e.Headers;
          (!n["Cache-Control"] &&
            !n["cache-control"] &&
            (n["Cache-Control"] = ""),
            !n["Content-Type"] &&
              !n["content-type"] &&
              (n["Content-Type"] = (e.Body && e.Body.type) || ""),
            X.call(
              this,
              {
                Action: "name/cos:AppendObject",
                method: "POST",
                Bucket: e.Bucket,
                Region: e.Region,
                action: "append",
                Key: e.Key,
                body: e.Body,
                qs: { position: e.Position },
                headers: e.Headers,
                tracker: e.tracker,
              },
              function (u, v) {
                if (u) return a(u);
                a(null, v);
              },
            ));
        }
        function Ye(e) {
          var a = this;
          return i.getAuth({
            SecretId: e.SecretId || this.options.SecretId || "",
            SecretKey: e.SecretKey || this.options.SecretKey || "",
            Bucket: e.Bucket,
            Region: e.Region,
            Method: e.Method,
            Key: e.Key,
            Query: e.Query,
            Headers: e.Headers,
            Expires: e.Expires,
            UseRawKey: a.options.UseRawKey,
            SystemClockOffset: a.options.SystemClockOffset,
          });
        }
        function Ve(e, a) {
          var n = this,
            u =
              e.UseAccelerate === void 0
                ? n.options.UseAccelerate
                : e.UseAccelerate,
            v = ze({
              ForcePathStyle: n.options.ForcePathStyle,
              protocol: e.Protocol || n.options.Protocol,
              domain: e.Domain || n.options.Domain,
              bucket: e.Bucket,
              region: u ? "accelerate" : e.Region,
              object: e.Key,
            }),
            g = "";
          (e.Query && (g += i.obj2str(e.Query)),
            e.QueryString && (g += (g ? "&" : "") + e.QueryString));
          var k = v;
          if (e.Sign !== void 0 && !e.Sign)
            return (g && (k += "?" + g), a(null, { Url: k }), k);
          var B = nt.call(this, {
              Bucket: e.Bucket,
              Region: e.Region,
              UseAccelerate: e.UseAccelerate,
              Url: v,
            }),
            _ = it.call(
              this,
              {
                Action:
                  (e.Method || "").toUpperCase() === "PUT"
                    ? "name/cos:PutObject"
                    : "name/cos:GetObject",
                Bucket: e.Bucket || "",
                Region: e.Region || "",
                Method: e.Method || "get",
                Key: e.Key,
                Expires: e.Expires,
                Headers: e.Headers,
                Query: e.Query,
                SignHost: B,
                ForceSignHost:
                  e.ForceSignHost === !1 ? !1 : n.options.ForceSignHost,
              },
              function (ue, ie) {
                if (a) {
                  if (ue) {
                    a(ue);
                    return;
                  }
                  var Se = function (Ie) {
                      var je = Ie.match(/q-url-param-list.*?(?=&)/g)[0],
                        Me =
                          "q-url-param-list=" +
                          encodeURIComponent(
                            je.replace(/q-url-param-list=/, ""),
                          ).toLowerCase(),
                        Fe = new RegExp(je, "g"),
                        Je = Ie.replace(Fe, Me);
                      return Je;
                    },
                    W = v;
                  ((W +=
                    "?" +
                    (ie.Authorization.indexOf("q-signature") > -1
                      ? Se(ie.Authorization)
                      : "sign=" + encodeURIComponent(ie.Authorization))),
                    ie.SecurityToken &&
                      (W += "&x-cos-security-token=" + ie.SecurityToken),
                    ie.ClientIP && (W += "&clientIP=" + ie.ClientIP),
                    ie.ClientUA && (W += "&clientUA=" + ie.ClientUA),
                    ie.Token && (W += "&token=" + ie.Token),
                    g && (W += "&" + g),
                    setTimeout(function () {
                      a(null, { Url: W });
                    }));
                }
              },
            );
          return (
            _
              ? ((k +=
                  "?" +
                  _.Authorization +
                  (_.SecurityToken
                    ? "&x-cos-security-token=" + _.SecurityToken
                    : "")),
                g && (k += "&" + g))
              : g && (k += "?" + g),
            k
          );
        }
        function xe(e) {
          var a = {
              GrantFullControl: [],
              GrantWrite: [],
              GrantRead: [],
              GrantReadAcp: [],
              GrantWriteAcp: [],
              ACL: "",
            },
            n = {
              FULL_CONTROL: "GrantFullControl",
              WRITE: "GrantWrite",
              READ: "GrantRead",
              READ_ACP: "GrantReadAcp",
              WRITE_ACP: "GrantWriteAcp",
            },
            u = (e && e.AccessControlList) || {},
            v = u.Grant;
          v && (v = i.isArray(v) ? v : [v]);
          var g = { READ: 0, WRITE: 0, FULL_CONTROL: 0 };
          return (
            v &&
              v.length &&
              i.each(v, function (k) {
                var B =
                  k.Grantee.URI &&
                  k.Grantee.URI.endsWith("/groups/global/AllUsers");
                k.Grantee.ID === "qcs::cam::anyone:anyone" || B
                  ? (g[k.Permission] = 1)
                  : k.Grantee.ID !== e.Owner.ID &&
                    a[n[k.Permission]].push('id="' + k.Grantee.ID + '"');
              }),
            g.FULL_CONTROL || (g.WRITE && g.READ)
              ? (a.ACL = "public-read-write")
              : g.READ
                ? (a.ACL = "public-read")
                : (a.ACL = "private"),
            i.each(n, function (k) {
              a[k] = De(a[k].join(","));
            }),
            a
          );
        }
        function De(e) {
          var a = e.split(","),
            n = {},
            u,
            v;
          for (u = 0; u < a.length;)
            ((v = a[u].trim()),
              n[v] ? a.splice(u, 1) : ((n[v] = !0), (a[u] = v), u++));
          return a.join(",");
        }
        function ze(e) {
          var a = e.region || "",
            n = e.bucket || "",
            u = n.substr(0, n.lastIndexOf("-")),
            v = n.substr(n.lastIndexOf("-") + 1),
            g = e.domain,
            k = e.object;
          (typeof g == "function" && (g = g({ Bucket: n, Region: a })),
            ["http", "https"].includes(e.protocol) &&
              (e.protocol = e.protocol + ":"));
          var B =
            e.protocol ||
            (i.isBrowser &&
            (typeof location > "u" ? "undefined" : O(location)) === "object" &&
            location.protocol === "http:"
              ? "http:"
              : "https:");
          (g ||
            ([
              "cn-south",
              "cn-south-2",
              "cn-north",
              "cn-east",
              "cn-southwest",
              "sg",
            ].indexOf(a) > -1
              ? (g = "{Region}.myqcloud.com")
              : (g = "cos.{Region}.myqcloud.com"),
            e.ForcePathStyle || (g = "{Bucket}." + g)),
            (g = g
              .replace(/\{\{AppId\}\}/gi, v)
              .replace(/\{\{Bucket\}\}/gi, u)
              .replace(/\{\{Region\}\}/gi, a)
              .replace(/\{\{.*?\}\}/gi, "")),
            (g = g
              .replace(/\{AppId\}/gi, v)
              .replace(/\{BucketName\}/gi, u)
              .replace(/\{Bucket\}/gi, n)
              .replace(/\{Region\}/gi, a)
              .replace(/\{.*?\}/gi, "")),
            /^[a-zA-Z]+:\/\//.test(g) || (g = B + "//" + g),
            g.slice(-1) === "/" && (g = g.slice(0, -1)));
          var _ = g;
          return (
            e.ForcePathStyle && (_ += "/" + n),
            (_ += "/"),
            k && (_ += i.camSafeUrlEncode(k).replace(/%2F/g, "/")),
            e.isLocation && (_ = _.replace(/^https?:\/\//, "")),
            _
          );
        }
        var nt = function (a) {
          var n = a.Url || (a.Bucket && a.Region);
          if (!n) return "";
          var u =
              a.UseAccelerate === void 0
                ? this.options.UseAccelerate
                : a.UseAccelerate,
            v =
              a.Url ||
              ze({
                ForcePathStyle: this.options.ForcePathStyle,
                protocol: this.options.Protocol,
                domain: this.options.Domain,
                bucket: a.Bucket,
                region: u ? "accelerate" : a.Region,
              }),
            g = v.replace(/^https?:\/\/([^/]+)(\/.*)?$/, "$1");
          return g;
        };
        function it(e, a) {
          var n = i.clone(e.Headers),
            u = "";
          i.each(n, function (me, ve) {
            ((me === "" ||
              ["content-type", "cache-control", "expires"].indexOf(
                ve.toLowerCase(),
              ) > -1) &&
              delete n[ve],
              ve.toLowerCase() === "host" && (u = me));
          });
          var v = e.ForceSignHost !== !1;
          !u && e.SignHost && v && (n.Host = e.SignHost);
          var g = !1,
            k = function (ve, Ae) {
              g ||
                ((g = !0),
                Ae &&
                  Ae.XCosSecurityToken &&
                  !Ae.SecurityToken &&
                  ((Ae = i.clone(Ae)),
                  (Ae.SecurityToken = Ae.XCosSecurityToken),
                  delete Ae.XCosSecurityToken),
                a && a(ve, Ae));
            },
            B = this,
            _ = e.Bucket || "",
            ue = e.Region || "",
            ie = e.Key || "";
          B.options.ForcePathStyle && _ && (ie = _ + "/" + ie);
          var Se = "/" + ie,
            W = {},
            Re = e.Scope;
          if (!Re) {
            var Ie = e.Action || "",
              je = e.ResourceKey || e.Key || "";
            Re = e.Scope || [{ action: Ie, bucket: _, region: ue, prefix: je }];
          }
          var Me = i.md5(JSON.stringify(Re));
          ((B._StsCache = B._StsCache || []),
            (function () {
              var me, ve;
              for (me = B._StsCache.length - 1; me >= 0; me--) {
                ve = B._StsCache[me];
                var Ae =
                  Math.round(i.getSkewTime(B.options.SystemClockOffset) / 1e3) +
                  30;
                if (
                  (ve.StartTime && Ae < ve.StartTime) ||
                  Ae >= ve.ExpiredTime
                ) {
                  B._StsCache.splice(me, 1);
                  continue;
                }
                if (!ve.ScopeLimit || (ve.ScopeLimit && ve.ScopeKey === Me)) {
                  W = ve;
                  break;
                }
              }
            })());
          var Fe = function () {
              var ve = "";
              W.StartTime && e.Expires
                ? (ve = W.StartTime + ";" + (W.StartTime + e.Expires * 1))
                : W.StartTime &&
                  W.ExpiredTime &&
                  (ve = W.StartTime + ";" + W.ExpiredTime);
              var Ae = i.getAuth({
                  SecretId: W.TmpSecretId,
                  SecretKey: W.TmpSecretKey,
                  Method: e.Method,
                  Pathname: Se,
                  Query: e.Query,
                  Headers: n,
                  Expires: e.Expires,
                  UseRawKey: B.options.UseRawKey,
                  SystemClockOffset: B.options.SystemClockOffset,
                  KeyTime: ve,
                  ForceSignHost: v,
                }),
                Te = {
                  Authorization: Ae,
                  SecurityToken: W.SecurityToken || W.XCosSecurityToken || "",
                  Token: W.Token || "",
                  ClientIP: W.ClientIP || "",
                  ClientUA: W.ClientUA || "",
                  SignFrom: "client",
                };
              k(null, Te);
            },
            Je = function (ve) {
              if (ve.Authorization) {
                var Ae = !1,
                  Te = ve.Authorization;
                if (Te)
                  if (Te.indexOf(" ") > -1) Ae = !1;
                  else if (
                    Te.indexOf("q-sign-algorithm=") > -1 &&
                    Te.indexOf("q-ak=") > -1 &&
                    Te.indexOf("q-sign-time=") > -1 &&
                    Te.indexOf("q-key-time=") > -1 &&
                    Te.indexOf("q-url-param-list=") > -1
                  )
                    Ae = !0;
                  else
                    try {
                      ((Te = atob(Te)),
                        Te.indexOf("a=") > -1 &&
                          Te.indexOf("k=") > -1 &&
                          Te.indexOf("t=") > -1 &&
                          Te.indexOf("r=") > -1 &&
                          Te.indexOf("b=") > -1 &&
                          (Ae = !0));
                    } catch {}
                if (!Ae)
                  return i.error(
                    new Error("getAuthorization callback params format error"),
                  );
              } else {
                if (!ve.TmpSecretId)
                  return i.error(
                    new Error(
                      'getAuthorization callback params missing "TmpSecretId"',
                    ),
                  );
                if (!ve.TmpSecretKey)
                  return i.error(
                    new Error(
                      'getAuthorization callback params missing "TmpSecretKey"',
                    ),
                  );
                if (!ve.SecurityToken && !ve.XCosSecurityToken)
                  return i.error(
                    new Error(
                      'getAuthorization callback params missing "SecurityToken"',
                    ),
                  );
                if (!ve.ExpiredTime)
                  return i.error(
                    new Error(
                      'getAuthorization callback params missing "ExpiredTime"',
                    ),
                  );
                if (ve.ExpiredTime && ve.ExpiredTime.toString().length !== 10)
                  return i.error(
                    new Error(
                      'getAuthorization callback params "ExpiredTime" should be 10 digits',
                    ),
                  );
                if (ve.StartTime && ve.StartTime.toString().length !== 10)
                  return i.error(
                    new Error(
                      'getAuthorization callback params "StartTime" should be 10 StartTime',
                    ),
                  );
              }
              return !1;
            };
          if (
            W.ExpiredTime &&
            W.ExpiredTime - i.getSkewTime(B.options.SystemClockOffset) / 1e3 >
              60
          )
            Fe();
          else if (B.options.getAuthorization)
            B.options.getAuthorization.call(
              B,
              {
                Bucket: _,
                Region: ue,
                Method: e.Method,
                Key: ie,
                Pathname: Se,
                Query: e.Query,
                Headers: n,
                Scope: Re,
                SystemClockOffset: B.options.SystemClockOffset,
                ForceSignHost: v,
              },
              function (me) {
                typeof me == "string" && (me = { Authorization: me });
                var ve = Je(me);
                if (ve) return k(ve);
                me.Authorization
                  ? k(null, me)
                  : ((W = me || {}),
                    (W.Scope = Re),
                    (W.ScopeKey = Me),
                    B._StsCache.push(W),
                    Fe());
              },
            );
          else if (B.options.getSTS)
            B.options.getSTS.call(B, { Bucket: _, Region: ue }, function (me) {
              ((W = me || {}),
                (W.Scope = Re),
                (W.ScopeKey = Me),
                W.TmpSecretId || (W.TmpSecretId = W.SecretId),
                W.TmpSecretKey || (W.TmpSecretKey = W.SecretKey));
              var ve = Je(W);
              if (ve) return k(ve);
              (B._StsCache.push(W), Fe());
            });
          else
            return (function () {
              var me = "";
              if (B.options.StartTime && e.Expires) {
                if (B.options.StartTime.toString().length !== 10)
                  return k(
                    i.error(
                      new Error('params "StartTime" should be 10 digits'),
                    ),
                  );
                me =
                  B.options.StartTime +
                  ";" +
                  (B.options.StartTime + e.Expires * 1);
              } else if (B.options.StartTime && B.options.ExpiredTime) {
                if (B.options.StartTime.toString().length !== 10)
                  return k(
                    i.error(
                      new Error('params "StartTime" should be 10 digits'),
                    ),
                  );
                if (B.options.ExpiredTime.toString().length !== 10)
                  return k(
                    i.error(
                      new Error('params "ExpiredTime" should be 10 digits'),
                    ),
                  );
                me = B.options.StartTime + ";" + B.options.ExpiredTime * 1;
              }
              var ve = i.getAuth({
                  SecretId: e.SecretId || B.options.SecretId,
                  SecretKey: e.SecretKey || B.options.SecretKey,
                  Method: e.Method,
                  Pathname: Se,
                  Query: e.Query,
                  Headers: n,
                  Expires: e.Expires,
                  KeyTime: me,
                  UseRawKey: B.options.UseRawKey,
                  SystemClockOffset: B.options.SystemClockOffset,
                  ForceSignHost: v,
                }),
                Ae = {
                  Authorization: ve,
                  SecurityToken:
                    B.options.SecurityToken || B.options.XCosSecurityToken,
                  SignFrom: "client",
                };
              return (k(null, Ae), Ae);
            })();
          return "";
        }
        function pt(e) {
          var a = this,
            n = !1,
            u = !1,
            v = !1,
            g =
              (e.headers && (e.headers.date || e.headers.Date)) ||
              (e.error && e.error.ServerTime);
          try {
            var k = e.error.Code,
              B = e.error.Message;
            (k === "RequestTimeTooSkewed" ||
              (k === "AccessDenied" && B === "Request has expired")) &&
              (u = !0);
          } catch {}
          if (e)
            if (u && g) {
              var _ = Date.parse(g);
              this.options.CorrectClockSkew &&
                Math.abs(i.getSkewTime(this.options.SystemClockOffset) - _) >=
                  3e4 &&
                (console.error("error: Local time is too skewed."),
                (this.options.SystemClockOffset = _ - Date.now()),
                (n = !0));
            } else
              Math.floor(e.statusCode / 100) === 5
                ? ((n = !0), (v = !1))
                : (e.message === "timeout" ||
                    e.message === "CORS blocked or network error") &&
                  ((n = !0), (v = a.options.AutoSwitchHost));
          return { canRetry: n, networkError: v };
        }
        function yt(e) {
          var a = e.requestUrl,
            n = e.clientCalcSign,
            u = e.networkError;
          if (!this.options.AutoSwitchHost || !a || !n || !u) return !1;
          var v = /^https?:\/\/[^\/]*\.cos\.[^\/]*\.myqcloud\.com(\/.*)?$/,
            g = /^https?:\/\/[^\/]*\.cos\.accelerate\.myqcloud\.com(\/.*)?$/,
            k = v.test(a) && !g.test(a);
          return k;
        }
        function X(e, a) {
          var n = this;
          (!e.headers && (e.headers = {}),
            !e.qs && (e.qs = {}),
            e.VersionId && (e.qs.versionId = e.VersionId),
            (e.qs = i.clearKey(e.qs)),
            e.headers && (e.headers = i.clearKey(e.headers)),
            e.qs && (e.qs = i.clearKey(e.qs)));
          var u = i.clone(e.qs);
          e.action && (u[e.action] = "");
          var v = e.url || e.Url,
            g =
              e.SignHost ||
              nt.call(this, { Bucket: e.Bucket, Region: e.Region, Url: v }),
            k = e.tracker,
            B = function (ue) {
              var ie = n.options.SystemClockOffset;
              (k &&
                k.setParams({
                  signStartTime: new Date().getTime(),
                  httpRetryTimes: ue - 1,
                }),
                e.SwitchHost &&
                  (g = g.replace(/myqcloud.com/, "tencentcos.cn")));
              var Se = j(
                j({}, e),
                {},
                {
                  Query: u,
                  SignHost: g,
                  ForceSignHost: n.options.ForceSignHost,
                },
              );
              (delete Se.tracker,
                n.logger.debug({
                  cate: "PROCESS",
                  tag: "base",
                  msg: "开始计算签名, opt=".concat(JSON.stringify(Se)),
                }),
                it.call(
                  n,
                  {
                    Bucket: e.Bucket || "",
                    Region: e.Region || "",
                    Method: e.method,
                    Key: e.Key,
                    Query: u,
                    Headers: e.headers,
                    SignHost: g,
                    Action: e.Action,
                    ResourceKey: e.ResourceKey,
                    Scope: e.Scope,
                    ForceSignHost: n.options.ForceSignHost,
                    SwitchHost: e.SwitchHost,
                  },
                  function (W, Re) {
                    if (W) {
                      (n.logger.error({
                        cate: "PROCESS",
                        tag: "base",
                        msg: "签名获取失败, err=".concat(
                          JSON.stringify(W.message),
                        ),
                      }),
                        a(W));
                      return;
                    }
                    (k &&
                      k.setParams({
                        signEndTime: new Date().getTime(),
                        httpStartTime: new Date().getTime(),
                      }),
                      (e.AuthData = Re),
                      n.logger.debug({
                        cate: "PROCESS",
                        tag: "base",
                        msg: "签名获取成功",
                      }),
                      n.logger.info({
                        cate: "PROCESS",
                        tag: "base",
                        msg: "准备发起请求",
                      }),
                      Ct.call(n, e, function (Ie, je) {
                        k && k.setParams({ httpEndTime: new Date().getTime() });
                        var Me = !1,
                          Fe = !1;
                        if (Ie) {
                          var Je = pt.call(n, Ie);
                          ((Me =
                            Je.canRetry || ie !== n.options.SystemClockOffset),
                            (Fe = Je.networkError),
                            n.logger.error({
                              cate: "PROCESS",
                              tag: "network",
                              msg: "请求失败, err="
                                .concat(JSON.stringify(Ie), ", canRetry=")
                                .concat(Me, ", networkError=")
                                .concat(Fe, ", tryTimes=")
                                .concat(ue),
                            }));
                        }
                        if (Ie && ue < 4 && Me) {
                          e.headers &&
                            (delete e.headers.Authorization,
                            delete e.headers.token,
                            delete e.headers.clientIP,
                            delete e.headers.clientUA,
                            e.headers["x-cos-security-token"] &&
                              delete e.headers["x-cos-security-token"],
                            e.headers["x-ci-security-token"] &&
                              delete e.headers["x-ci-security-token"]);
                          var me = yt.call(n, {
                            requestUrl: (Ie == null ? void 0 : Ie.url) || "",
                            clientCalcSign: Re.SignFrom === "client",
                            networkError: Fe,
                          });
                          ((e.SwitchHost = me),
                            (e.headers["x-cos-sdk-retry"] = !0),
                            n.logger.info({
                              cate: "PROCESS",
                              tag: "base",
                              msg: "重试请求, 重试第".concat(ue, "次"),
                            }),
                            B(ue + 1));
                        } else
                          (n.logger.info({
                            cate: "PROCESS",
                            tag: "base",
                            msg: "请求完成",
                          }),
                            a(Ie, je));
                      }));
                  },
                ));
            };
          B(1);
        }
        function Ct(e, a) {
          var n = this,
            u = e.TaskId;
          if (!(u && !n._isRunningTask(u))) {
            var v = e.Bucket,
              g = e.Region,
              k = e.Key,
              B = e.method || "GET",
              _ = e.Url || e.url,
              ue = e.body,
              ie = e.rawBody;
            (n.options.UseAccelerate && (g = "accelerate"),
              (_ =
                _ ||
                ze({
                  ForcePathStyle: n.options.ForcePathStyle,
                  protocol: n.options.Protocol,
                  domain: n.options.Domain,
                  bucket: v,
                  region: g,
                  object: k,
                })),
              e.SwitchHost && (_ = _.replace(/myqcloud.com/, "tencentcos.cn")));
            var Se = k ? _ : "";
            (e.action &&
              (_ =
                _ + "?" + (i.isIOS_QQ ? "".concat(e.action, "=") : e.action)),
              e.qsStr &&
                (_.indexOf("?") > -1
                  ? (_ = _ + "&" + e.qsStr)
                  : (_ = _ + "?" + e.qsStr)));
            var W = {
                method: B,
                url: _,
                headers: e.headers,
                qs: e.qs,
                body: ue,
              },
              Re = "x-cos-security-token";
            if (
              (i.isCIHost(_) && (Re = "x-ci-security-token"),
              (W.headers.Authorization = e.AuthData.Authorization),
              e.AuthData.Token && (W.headers.token = e.AuthData.Token),
              e.AuthData.ClientIP && (W.headers.clientIP = e.AuthData.ClientIP),
              e.AuthData.ClientUA && (W.headers.clientUA = e.AuthData.ClientUA),
              e.AuthData.SecurityToken &&
                (W.headers[Re] = e.AuthData.SecurityToken),
              e.Action && (W.action = e.Action),
              (W.key = e.Key || e.ResourceKey),
              W.headers && (W.headers = i.clearKey(W.headers)),
              (W = i.clearKey(W)),
              e.onProgress && typeof e.onProgress == "function")
            ) {
              var Ie = (ue && (ue.size || ue.length)) || 0;
              W.onProgress = function (Te) {
                if (!(u && !n._isRunningTask(u))) {
                  var qe = Te ? Te.loaded : 0;
                  e.onProgress({ loaded: qe, total: Ie });
                }
              };
            }
            (e.onDownloadProgress &&
              (W.onDownloadProgress = e.onDownloadProgress),
              e.DataType && (W.dataType = e.DataType),
              this.options.Timeout && (W.timeout = this.options.Timeout),
              n.options.ForcePathStyle &&
                (W.pathStyle = n.options.ForcePathStyle));
            var je = i.uuid();
            (n.logger.info({
              cate: "PROCESS",
              tag: "network",
              msg: "[Request] "
                .concat(je, ", requestOpt=")
                .concat(JSON.stringify(W)),
            }),
              n.emit("before-send", W));
            var Me = W.url.includes("accelerate."),
              Fe = W.qs
                ? Object.keys(W.qs)
                    .map(function (Te) {
                      return "".concat(Te, "=").concat(W.qs[Te]);
                    })
                    .join("&")
                : "",
              Je = Fe ? W.url + "?" + Fe : W.url;
            if (e.tracker) {
              var me;
              (e.tracker.setParams({
                url: Je,
                httpMethod: W.method,
                accelerate: Me,
                httpSize:
                  ((me = W.body) === null || me === void 0
                    ? void 0
                    : me.size) || 0,
              }),
                e.tracker.parent &&
                  !e.tracker.parent.params.url &&
                  e.tracker.parent.setParams({ url: Se, accelerate: Me }));
            }
            var ve = (n.options.Request || M)(W, function (Te) {
                if (!(Te && Te.error === "abort")) {
                  var qe = {
                    options: W,
                    error: Te && Te.error,
                    statusCode: (Te && Te.statusCode) || 0,
                    statusMessage: (Te && Te.statusMessage) || "",
                    headers: (Te && Te.headers) || {},
                    body: Te && Te.body,
                  };
                  n.emit("after-receive", qe);
                  var St = qe.error,
                    st = qe.body,
                    Xe = {
                      statusCode: qe.statusCode,
                      statusMessage: qe.statusMessage,
                      headers: qe.headers,
                    },
                    Ot = St ? "[error]" : "[success]";
                  n.logger.info({
                    cate: "PROCESS",
                    tag: "network",
                    msg: "[Response] "
                      .concat(je, ", ")
                      .concat(Ot, ", response=")
                      .concat(JSON.stringify(Xe)),
                  });
                  var xt,
                    et = function (tt, Ne) {
                      if ((u && n.off("inner-kill-task", Ae), !xt)) {
                        xt = !0;
                        var ot = {};
                        if (
                          (Xe &&
                            Xe.statusCode &&
                            (ot.statusCode = Xe.statusCode),
                          Xe && Xe.headers && (ot.headers = Xe.headers),
                          tt)
                        )
                          (W.url && (ot.url = W.url),
                            W.method && (ot.method = W.method),
                            (tt = i.extend(tt || {}, ot)),
                            a(tt, null));
                        else {
                          if (e.Action === "name/cos:PutObject") {
                            var Tt = {};
                            for (var Bt in e.headers) {
                              var wt = Bt.toLowerCase();
                              Tt[wt] = e.headers[Bt];
                            }
                            Tt["x-cos-callback"]
                              ? Ne.Error
                                ? ((Ne.CallbackError = i.clone(Ne.Error)),
                                  delete Ne.Error)
                                : (Ne.CallbackBody = i.clone(Ne))
                              : Tt["x-cos-return-body"] &&
                                (Ne.Error
                                  ? ((Ne.ReturnError = i.clone(Ne.Error)),
                                    delete Ne.Error)
                                  : (Ne.ReturnBody = i.clone(Ne)));
                          }
                          ((Ne = i.extend(Ne || {}, ot)), a(null, Ne));
                        }
                        ve = null;
                      }
                    };
                  if (St) return et(i.error(St));
                  var ut = Xe.statusCode,
                    bt = Math.floor(ut / 100) === 2;
                  if (ie) {
                    if (bt) return et(null, { body: st });
                    if (st instanceof Blob) {
                      i.readAsBinaryString(st, function (mt) {
                        var tt = i.parseResBody(mt),
                          Ne = tt.Error || tt;
                        return et(
                          i.error(
                            new Error(Ne.Message || "response body error"),
                            { code: Ne.Code, error: Ne },
                          ),
                        );
                      });
                      return;
                    }
                  }
                  var kt = i.parseResBody(st),
                    ct = kt.Error || kt;
                  bt
                    ? et(null, kt)
                    : ct
                      ? et(
                          i.error(new Error(ct.Message), {
                            code: ct.Code,
                            error: ct,
                          }),
                        )
                      : ut
                        ? et(
                            i.error(new Error(Xe.statusMessage), {
                              code: "" + ut,
                            }),
                          )
                        : ut && et(i.error(new Error("statusCode error")));
                }
              }),
              Ae = function (qe) {
                qe.TaskId === u &&
                  (ve && ve.abort && ve.abort(), n.off("inner-kill-task", Ae));
              };
            u && n.on("inner-kill-task", Ae);
          }
        }
        var Rt = {
          getService: S,
          putBucket: d,
          headBucket: y,
          getBucket: f,
          deleteBucket: C,
          putBucketAcl: R,
          getBucketAcl: m,
          putBucketCors: w,
          getBucketCors: U,
          deleteBucketCors: H,
          getBucketLocation: q,
          getBucketPolicy: l,
          putBucketPolicy: h,
          deleteBucketPolicy: T,
          putBucketTagging: s,
          getBucketTagging: o,
          deleteBucketTagging: t,
          putBucketLifecycle: r,
          getBucketLifecycle: c,
          deleteBucketLifecycle: p,
          putBucketVersioning: I,
          getBucketVersioning: x,
          putBucketReplication: F,
          getBucketReplication: K,
          deleteBucketReplication: J,
          putBucketWebsite: Q,
          getBucketWebsite: ee,
          deleteBucketWebsite: te,
          putBucketReferer: Ce,
          getBucketReferer: ae,
          putBucketDomain: re,
          getBucketDomain: Z,
          deleteBucketDomain: D,
          putBucketOrigin: Y,
          getBucketOrigin: le,
          deleteBucketOrigin: de,
          putBucketLogging: ne,
          getBucketLogging: se,
          putBucketInventory: ge,
          postBucketInventory: pe,
          getBucketInventory: Ee,
          listBucketInventory: ke,
          deleteBucketInventory: we,
          putBucketAccelerate: Ge,
          getBucketAccelerate: Ke,
          putBucketEncryption: $e,
          getBucketEncryption: Ze,
          deleteBucketEncryption: _e,
          getObject: at,
          headObject: Qe,
          listObjectVersions: rt,
          putObject: lt,
          deleteObject: dt,
          getObjectAcl: ft,
          putObjectAcl: ht,
          optionsObject: gt,
          putObjectCopy: vt,
          deleteMultipleObject: V,
          restoreObject: b,
          putObjectTagging: A,
          getObjectTagging: P,
          deleteObjectTagging: G,
          selectObjectContent: $,
          appendObject: He,
          uploadPartCopy: Le,
          multipartInit: oe,
          multipartUpload: fe,
          multipartComplete: ye,
          multipartList: be,
          multipartListPart: Pe,
          multipartAbort: Ue,
          request: Oe,
          getObjectUrl: Ve,
          getAuth: Ye,
        };
        function Pt(e, a, n) {
          i.each(["Cors", "Acl"], function (u) {
            if (e.slice(-u.length) === u) {
              var v = e.slice(0, -u.length) + u.toUpperCase(),
                g = i.apiWrapper(e, a),
                k = !1;
              n[v] = function () {
                (!k &&
                  console.warn(
                    "warning: cos." +
                      v +
                      " has been deprecated. Please Use cos." +
                      e +
                      " instead.",
                  ),
                  (k = !0),
                  g.apply(this, arguments));
              };
            }
          });
        }
        z.exports.init = function (e, a) {
          (a.transferToTaskMethod(Rt, "putObject"),
            i.each(Rt, function (n, u) {
              ((e.prototype[u] = i.apiWrapper(u, n)), Pt(u, n, e.prototype));
            }));
        };
      },
      "./src/cos.js": function (z, ce, E) {
        var N = E("./src/util.js"),
          O = E("./src/event.js"),
          L = E("./src/task.js"),
          j = E("./src/base.js"),
          M = E("./src/advance.js"),
          i = E("./src/logger.js"),
          S = E("./package.json"),
          d = {
            AppId: "",
            SecretId: "",
            SecretKey: "",
            SecurityToken: "",
            StartTime: 0,
            ExpiredTime: 0,
            ChunkRetryTimes: 2,
            FileParallelLimit: 3,
            ChunkParallelLimit: 3,
            ChunkSize: 1024 * 1024,
            SliceSize: 1024 * 1024,
            CopyChunkParallelLimit: 20,
            CopyChunkSize: 1024 * 1024 * 10,
            CopySliceSize: 1024 * 1024 * 10,
            MaxPartNumber: 1e4,
            ProgressInterval: 1e3,
            Domain: "",
            ServiceDomain: "",
            Protocol: "",
            CompatibilityMode: !1,
            ForcePathStyle: !1,
            UseRawKey: !1,
            Timeout: 0,
            CorrectClockSkew: !0,
            SystemClockOffset: 0,
            UploadCheckContentMd5: !1,
            UploadQueueSize: 1e4,
            UploadAddMetaMd5: !1,
            UploadIdCacheLimit: 50,
            UseAccelerate: !1,
            ForceSignHost: !0,
            AutoSwitchHost: !0,
            CopySourceParser: null,
            ObjectKeySimplifyCheck: !0,
            DeepTracker: !1,
            TrackerDelay: 5e3,
            CustomId: "",
            BeaconReporter: null,
            ClsReporter: null,
            EnableLog: !1,
            EnableLogcat: !1,
            LogLevel: "VERBOSE",
            ClsLogger: null,
            LogExtras: {},
          },
          y = function (C) {
            var R,
              m,
              w = this;
            if (
              ((this.options = N.extend(N.clone(d), C || {})),
              (this.options.FileParallelLimit = Math.max(
                1,
                this.options.FileParallelLimit,
              )),
              (this.options.ChunkParallelLimit = Math.max(
                1,
                this.options.ChunkParallelLimit,
              )),
              (this.options.ChunkRetryTimes = Math.max(
                0,
                this.options.ChunkRetryTimes,
              )),
              (this.options.ChunkSize = Math.max(
                1024 * 1024,
                this.options.ChunkSize,
              )),
              (this.options.CopyChunkParallelLimit = Math.max(
                1,
                this.options.CopyChunkParallelLimit,
              )),
              (this.options.CopyChunkSize = Math.max(
                1024 * 1024,
                this.options.CopyChunkSize,
              )),
              (this.options.CopySliceSize = Math.max(
                0,
                this.options.CopySliceSize,
              )),
              (this.options.MaxPartNumber = Math.max(
                1024,
                Math.min(1e4, this.options.MaxPartNumber),
              )),
              (this.options.Timeout = Math.max(0, this.options.Timeout)),
              (this.options.EnableReporter =
                this.options.BeaconReporter || this.options.ClsReporter),
              this.options.AppId &&
                console.warn(
                  'warning: AppId has been deprecated, Please put it at the end of parameter Bucket(E.g: "test-1250000000").',
                ),
              this.options.SecretId &&
                this.options.SecretId.indexOf(" ") > -1 &&
                (console.error("error: SecretId格式错误，请检查"),
                console.error(
                  "error: SecretId format is incorrect. Please check",
                )),
              this.options.SecretKey &&
                this.options.SecretKey.indexOf(" ") > -1 &&
                (console.error("error: SecretKey格式错误，请检查"),
                console.error(
                  "error: SecretKey format is incorrect. Please check",
                )),
              N.isNode() &&
                (console.log(
                  "Tip: Next.js、Nuxt.js 等服务端渲染技术可正常使用JavaScript SDK，请忽略下方 nodejs 环境警告",
                ),
                console.warn(
                  "warning: cos-js-sdk-v5 不支持 nodejs 环境使用，请改用 cos-nodejs-sdk-v5，参考文档： https://cloud.tencent.com/document/product/436/8629",
                ),
                console.warn(
                  "warning: cos-js-sdk-v5 does not support nodejs environment. Please use cos-nodejs-sdk-v5 instead. See: https://cloud.tencent.com/document/product/436/8629",
                )),
              this.options.ForcePathStyle)
            )
              throw (
                console.warn(
                  "cos-js-sdk-v5不再支持使用path-style，仅支持使用virtual-hosted-style，参考文档：https://cloud.tencent.com/document/product/436/96243",
                ),
                new Error("ForcePathStyle is not supported")
              );
            (O.init(this),
              L.init(this),
              (this.logger = new i({
                enableLog: this.options.EnableLog,
                enableLogcat: this.options.EnableLogcat,
                level:
                  (R = this.options.LogLevel) !== null && R !== void 0
                    ? R
                    : "VERBOSE",
                clsLogger: this.options.ClsLogger,
                logExtras:
                  (m = this.options.LogExtras) !== null && m !== void 0
                    ? m
                    : {},
              })),
              this.options.EnableLog &&
                (O.init(this.logger),
                this.logger.on("log-message", function (U) {
                  w.emit("log-message", U);
                })));
          };
        (j.init(y, L),
          M.init(y, L),
          (y.util = {
            md5: N.md5,
            xml2json: N.xml2json,
            json2xml: N.json2xml,
            encodeBase64: N.encodeBase64,
          }),
          (y.getAuthorization = N.getAuth),
          (y.version = S.version),
          (z.exports = y));
      },
      "./src/event.js": function (z, ce) {
        var E = function (L) {
            var j = {},
              M = function (S) {
                return (!j[S] && (j[S] = []), j[S]);
              };
            ((L.on = function (i, S) {
              (i === "task-list-update" &&
                console.warn(
                  'warning: Event "' +
                    i +
                    '" has been deprecated. Please use "list-update" instead.',
                ),
                M(i).push(S));
            }),
              (L.off = function (i, S) {
                for (var d = M(i), y = d.length - 1; y >= 0; y--)
                  S === d[y] && d.splice(y, 1);
              }),
              (L.emit = function (i, S) {
                for (
                  var d = M(i).map(function (f) {
                      return f;
                    }),
                    y = 0;
                  y < d.length;
                  y++
                )
                  d[y](S);
              }));
          },
          N = function () {
            E(this);
          };
        ((z.exports.init = E), (z.exports.EventProxy = N));
      },
      "./src/logger.js": function (z, ce, E) {
        var N = E("./node_modules/@babel/runtime/helpers/classCallCheck.js"),
          O = E("./node_modules/@babel/runtime/helpers/createClass.js"),
          L = E("./node_modules/@babel/runtime/helpers/defineProperty.js"),
          j = E("./package.json"),
          M = j.version,
          i = ["VERBOSE", "DEBUG", "INFO", "WARN", "ERROR"],
          S = (function () {
            function d(y) {
              var f;
              (N(this, d),
                L(this, "level", "VERBOSE"),
                L(this, "clsLogger", null),
                L(this, "logExtras", {}),
                (this.enableLog =
                  (f = y.enableLog) !== null && f !== void 0 ? f : !1),
                (this.level = y.level || "VERBOSE"),
                i.includes(this.level) || (this.level = "VERBOSE"),
                (this.enableLogcat = y.enableLogcat),
                (this.clsLogger = y.clsLogger),
                (this.logExtras = y.logExtras));
            }
            return O(d, [
              {
                key: "info",
                value: function () {
                  if (["VERBOSE", "INFO"].includes(this.level)) {
                    for (
                      var f = arguments.length, C = new Array(f), R = 0;
                      R < f;
                      R++
                    )
                      C[R] = arguments[R];
                    this.log.apply(this, ["info"].concat(C));
                  }
                },
              },
              {
                key: "debug",
                value: function () {
                  if (["VERBOSE", "DEBUG"].includes(this.level)) {
                    for (
                      var f = arguments.length, C = new Array(f), R = 0;
                      R < f;
                      R++
                    )
                      C[R] = arguments[R];
                    this.log.apply(this, ["debug"].concat(C));
                  }
                },
              },
              {
                key: "warn",
                value: function () {
                  if (["VERBOSE", "WARN"].includes(this.level)) {
                    for (
                      var f = arguments.length, C = new Array(f), R = 0;
                      R < f;
                      R++
                    )
                      C[R] = arguments[R];
                    this.log.apply(this, ["warn"].concat(C));
                  }
                },
              },
              {
                key: "error",
                value: function () {
                  if (["VERBOSE", "ERROR"].includes(this.level)) {
                    for (
                      var f = arguments.length, C = new Array(f), R = 0;
                      R < f;
                      R++
                    )
                      C[R] = arguments[R];
                    this.log.apply(this, ["error"].concat(C));
                  }
                },
              },
              {
                key: "log",
                value: function () {
                  if (this.enableLog) {
                    var f = arguments.length <= 0 ? void 0 : arguments[0],
                      C = arguments.length <= 1 ? void 0 : arguments[1],
                      R = C.cate,
                      m = R === void 0 ? "base" : R,
                      w = C.tag,
                      U = w === void 0 ? "base" : w,
                      H = C.msg,
                      q = {
                        version: "cos-js-sdk-v5-".concat(M),
                        timestamp: new Date().toISOString(),
                        cate: "[".concat(m.toUpperCase(), "]"),
                        tag: "[".concat(U.toUpperCase(), "]"),
                        msg: H,
                        extras: this.logExtras,
                      };
                    (this.enableLogcat &&
                      console[f](
                        "["
                          .concat(q.version, "] ")
                          .concat(q.timestamp, " ")
                          .concat(q.cate, " ")
                          .concat(q.tag, " ")
                          .concat(q.msg, " ")
                          .concat(q.extras ? JSON.stringify(q.extras) : ""),
                      ),
                      this.clsLogger && this.clsLogger.log(q, !1),
                      this.emit("log-message", q));
                  }
                },
              },
            ]);
          })();
        z.exports = S;
      },
      "./src/session.js": function (z, ce, E) {
        var N = E("./src/util.js"),
          O = "cos_sdk_upload_cache",
          L = 30 * 24 * 3600,
          j,
          M,
          i = function () {
            try {
              var R = JSON.parse(localStorage.getItem(O));
            } catch {}
            (R || (R = []), (j = R));
          },
          S = function () {
            try {
              j.length
                ? localStorage.setItem(O, JSON.stringify(j))
                : localStorage.removeItem(O);
            } catch {}
          },
          d = function () {
            if (!j) {
              i.call(this);
              for (
                var R = !1, m = Math.round(Date.now() / 1e3), w = j.length - 1;
                w >= 0;
                w--
              ) {
                var U = j[w][2];
                (!U || U + L < m) && (j.splice(w, 1), (R = !0));
              }
              R && S();
            }
          },
          y = function () {
            M ||
              (M = setTimeout(function () {
                (S(), (M = null));
              }, 400));
          },
          f = {
            using: {},
            setUsing: function (R) {
              f.using[R] = !0;
            },
            removeUsing: function (R) {
              delete f.using[R];
            },
            getFileId: function (R, m, w, U) {
              return R.name && R.size && R.lastModifiedDate && m
                ? N.md5(
                    [R.name, R.size, R.lastModifiedDate, m, w, U].join("::"),
                  )
                : null;
            },
            getCopyFileId: function (R, m, w, U, H) {
              var q = m["content-length"],
                h = m.etag || "",
                l = m["last-modified"];
              return R && w ? N.md5([R, q, h, l, w, U, H].join("::")) : null;
            },
            getUploadIdList: function (R) {
              if (!R) return null;
              d.call(this);
              for (var m = [], w = 0; w < j.length; w++)
                j[w][0] === R && m.push(j[w][1]);
              return m.length ? m : null;
            },
            saveUploadId: function (R, m, w) {
              if ((d.call(this), !!R)) {
                for (var U = j.length - 1; U >= 0; U--) {
                  var H = j[U];
                  H[0] === R && H[1] === m && j.splice(U, 1);
                }
                (j.unshift([R, m, Math.round(Date.now() / 1e3)]),
                  j.length > w && j.splice(w),
                  y());
              }
            },
            removeUploadId: function (R) {
              (d.call(this), delete f.using[R]);
              for (var m = j.length - 1; m >= 0; m--)
                j[m][1] === R && j.splice(m, 1);
              y();
            },
          };
        z.exports = f;
      },
      "./src/task.js": function (z, ce, E) {
        var N = E("./src/session.js"),
          O = E("./src/util.js"),
          L = {},
          j = function (S, d) {
            ((L[d] = S[d]),
              (S[d] = function (y, f) {
                y.SkipTask ? L[d].call(this, y, f) : this._addTask(d, y, f);
              }));
          },
          M = function (S) {
            var d = [],
              y = {},
              f = 0,
              C = 0,
              R = function (l) {
                var T = {
                  id: l.id,
                  Bucket: l.Bucket,
                  Region: l.Region,
                  Key: l.Key,
                  FilePath: l.FilePath,
                  state: l.state,
                  loaded: l.loaded,
                  size: l.size,
                  speed: l.speed,
                  percent: l.percent,
                  hashPercent: l.hashPercent,
                  error: l.error,
                };
                return (
                  l.FilePath && (T.FilePath = l.FilePath),
                  l._custom && (T._custom = l._custom),
                  T
                );
              },
              m = (function () {
                var h,
                  l = function () {
                    ((h = 0),
                      S.emit("task-list-update", { list: O.map(d, R) }),
                      S.emit("list-update", { list: O.map(d, R) }));
                  };
                return function () {
                  h || (h = setTimeout(l));
                };
              })(),
              w = function () {
                if (!(d.length <= S.options.UploadQueueSize)) {
                  for (
                    var l = 0;
                    l < C &&
                    l < d.length &&
                    d.length > S.options.UploadQueueSize;
                  ) {
                    var T =
                      d[l].state === "waiting" ||
                      d[l].state === "checking" ||
                      d[l].state === "uploading";
                    !d[l] || !T
                      ? (y[d[l].id] && delete y[d[l].id], d.splice(l, 1), C--)
                      : l++;
                  }
                  m();
                }
              },
              U = function () {
                if (!(f >= S.options.FileParallelLimit)) {
                  for (; d[C] && d[C].state !== "waiting";) C++;
                  if (!(C >= d.length)) {
                    var l = d[C];
                    (C++,
                      f++,
                      (l.state = "checking"),
                      l.params.onTaskStart && l.params.onTaskStart(R(l)),
                      !l.params.UploadData && (l.params.UploadData = {}));
                    var T = O.formatParams(l.api, l.params);
                    (L[l.api].call(S, T, function (s, o) {
                      S._isRunningTask(l.id) &&
                        ((l.state === "checking" || l.state === "uploading") &&
                          ((l.state = s ? "error" : "success"),
                          s && (l.error = s),
                          f--,
                          m(),
                          U(),
                          l.callback && l.callback(s, o),
                          l.state === "success" &&
                            (l.params &&
                              (delete l.params.UploadData,
                              delete l.params.Body,
                              delete l.params),
                            delete l.callback)),
                        w());
                    }),
                      m(),
                      setTimeout(U));
                  }
                }
              },
              H = function (l, T) {
                var s = y[l];
                if (s) {
                  var o = s && s.state === "waiting",
                    t =
                      s && (s.state === "checking" || s.state === "uploading");
                  if (
                    (T === "canceled" && s.state !== "canceled") ||
                    (T === "paused" && o) ||
                    (T === "paused" && t)
                  ) {
                    ((s.state = T),
                      S.emit("inner-kill-task", { TaskId: l, toState: T }));
                    try {
                      var r = s && s.params && s.params.UploadData.UploadId;
                    } catch {}
                    (T === "canceled" && r && N.removeUsing(r),
                      m(),
                      t && (f--, U()),
                      T === "canceled" &&
                        (s.params &&
                          (delete s.params.UploadData,
                          delete s.params.Body,
                          delete s.params),
                        delete s.callback));
                  }
                  w();
                }
              };
            S._addTasks = function (h) {
              (O.each(h, function (l) {
                S._addTask(l.api, l.params, l.callback, !0);
              }),
                m());
            };
            var q = !0;
            ((S._addTask = function (h, l, T, s) {
              l = O.formatParams(h, l);
              var o = O.uuid();
              ((l.TaskId = o),
                l.onTaskReady && l.onTaskReady(o),
                l.TaskReady &&
                  (l.TaskReady(o),
                  q &&
                    console.warn(
                      'warning: Param "TaskReady" has been deprecated. Please use "onTaskReady" instead.',
                    ),
                  (q = !1)));
              var t = {
                  params: l,
                  callback: T,
                  api: h,
                  index: d.length,
                  id: o,
                  Bucket: l.Bucket,
                  Region: l.Region,
                  Key: l.Key,
                  FilePath: l.FilePath || "",
                  state: "waiting",
                  loaded: 0,
                  size: 0,
                  speed: 0,
                  percent: 0,
                  hashPercent: 0,
                  error: null,
                  _custom: l._custom,
                },
                r = l.onHashProgress;
              l.onHashProgress = function (p) {
                S._isRunningTask(t.id) &&
                  ((t.hashPercent = p.percent), r && r(p), m());
              };
              var c = l.onProgress;
              return (
                (l.onProgress = function (p) {
                  S._isRunningTask(t.id) &&
                    (t.state === "checking" && (t.state = "uploading"),
                    (t.loaded = p.loaded),
                    (t.speed = p.speed),
                    (t.percent = p.percent),
                    c && c(p),
                    m());
                }),
                O.getFileSize(h, l, function (p, I) {
                  if (p) return T(O.error(p));
                  ((y[o] = t), d.push(t), (t.size = I), !s && m(), U(), w());
                }),
                o
              );
            }),
              (S._isRunningTask = function (h) {
                var l = y[h];
                return !!(
                  l &&
                  (l.state === "checking" || l.state === "uploading")
                );
              }),
              (S.getTaskList = function () {
                return O.map(d, R);
              }),
              (S.cancelTask = function (h) {
                H(h, "canceled");
              }),
              (S.pauseTask = function (h) {
                H(h, "paused");
              }),
              (S.restartTask = function (h) {
                var l = y[h];
                l &&
                  (l.state === "paused" || l.state === "error") &&
                  ((l.state = "waiting"), m(), (C = Math.min(C, l.index)), U());
              }),
              (S.isUploadRunning = function () {
                return f || C < d.length;
              }));
          };
        ((z.exports.transferToTaskMethod = j), (z.exports.init = M));
      },
      "./src/tracker.js": function (z, ce, E) {
        var N = E("./node_modules/@babel/runtime/helpers/classCallCheck.js"),
          O = E("./node_modules/@babel/runtime/helpers/createClass.js"),
          L = E("./node_modules/@babel/runtime/helpers/typeof.js"),
          j = E("./package.json"),
          M = null,
          i = function (T, s) {
            if (!M) {
              if (typeof T != "function") throw new Error("Beacon not found");
              M = new T({
                appkey: "0WEB05PY6MHRGK0U",
                versionCode: j.version,
                channelID: "js_sdk",
                openid: "openid",
                unionid: "unid",
                strictMode: !1,
                delay: s,
                sessionDuration: 60 * 1e3,
              });
            }
            return M;
          },
          S = function (T) {
            return !T || T < 0 ? 0 : (T / 1e3).toFixed(3);
          },
          d = {
            getUid: function () {
              var T = function () {
                return (((1 + Math.random()) * 65536) | 0)
                  .toString(16)
                  .substring(1);
              };
              return (
                T() +
                T() +
                "-" +
                T() +
                "-" +
                T() +
                "-" +
                T() +
                "-" +
                T() +
                T() +
                T()
              );
            },
            getNetType: function () {
              if (
                (typeof navigator > "u" ? "undefined" : L(navigator)) ===
                "object"
              ) {
                var T =
                  navigator.connection ||
                  navigator.mozConnection ||
                  navigator.webkitConnection;
                return (
                  (T == null ? void 0 : T.type) ||
                  (T == null ? void 0 : T.effectiveType) ||
                  "unknown"
                );
              }
              return "unknown";
            },
            getProtocol: function () {
              return (typeof location > "u" ? "undefined" : L(location)) ===
                "object"
                ? location.protocol.replace(/:/, "")
                : "unknown protocol";
            },
            getOsType: function () {
              if (
                (typeof navigator > "u" ? "undefined" : L(navigator)) !==
                "object"
              )
                return "unknown os";
              var T = navigator.userAgent.toLowerCase(),
                s = /macintosh|mac os x/i.test(navigator.userAgent);
              return T.indexOf("win32") >= 0 || T.indexOf("wow32") >= 0
                ? "win32"
                : T.indexOf("win64") >= 0 || T.indexOf("wow64") >= 0
                  ? "win64"
                  : s
                    ? "mac"
                    : "unknown os";
            },
            isMobile: function () {
              var T =
                /(phone|pad|pod|iPhone|iPod|ios|iPad|Android|Mobile|BlackBerry|IEMobile|MQQBrowser|JUC|Fennec|wOSBrowser|BrowserNG|WebOS|Symbian|Windows Phone)/i;
              return !!(
                (typeof navigator > "u" ? "undefined" : L(navigator)) ===
                  "object" && navigator.userAgent.match(T)
              );
            },
            isAndroid: function () {
              var T = /(Android|Adr|Linux)/i;
              return !!(
                (typeof navigator > "u" ? "undefined" : L(navigator)) ===
                  "object" && navigator.userAgent.match(T)
              );
            },
            isIOS: function () {
              var T = /(iPhone|iPod|iPad|iOS)/i;
              return !!(
                (typeof navigator > "u" ? "undefined" : L(navigator)) ===
                  "object" && navigator.userAgent.match(T)
              );
            },
            isOtherMobile: function () {
              return y && !isAndroid && !isIOS;
            },
            getUA: function () {
              if (
                (typeof navigator > "u" ? "undefined" : L(navigator)) !==
                "object"
              )
                return "unknown device";
              var T = navigator.userAgent;
              return T;
            },
          },
          y = d.isMobile(),
          f = d.isAndroid() ? "android" : d.isIOS ? "ios" : "other_mobile",
          C = d.getOsType(),
          R = y ? f : C,
          m = d.getUA(),
          w = d.getProtocol(),
          U = function (T) {
            return [
              "putObject",
              "sliceUploadFile",
              "uploadFile",
              "uploadFiles",
            ].includes(T)
              ? "UploadTask"
              : T === "getObject"
                ? "DownloadTask"
                : ["putObjectCopy", "sliceCopyFile"].includes(T)
                  ? "CopyTask"
                  : T;
          };
        function H(l) {
          return l.replace(/([A-Z])/g, "_$1").toLowerCase();
        }
        function q(l) {
          var T = {},
            s = [
              "sdkVersionName",
              "sdkVersionCode",
              "osName",
              "networkType",
              "requestName",
              "requestResult",
              "bucket",
              "region",
              "appid",
              "accelerate",
              "url",
              "host",
              "requestPath",
              "userAgent",
              "networkProtocol",
              "httpMethod",
              "httpSize",
              "httpSpeed",
              "httpTookTime",
              "httpMd5",
              "httpSign",
              "httpFullTime",
              "httpDomain",
              "partNumber",
              "httpRetryTimes",
              "customId",
              "traceId",
              "realApi",
            ],
            o = [].concat(s, [
              "errorNode",
              "errorCode",
              "errorName",
              "errorMessage",
              "errorRequestId",
              "errorHttpCode",
              "errorServiceName",
              "errorType",
              "fullError",
            ]),
            t = l.requestResult === "Success" ? s : o;
          for (var r in l)
            if (t.includes(r)) {
              var c = H(r);
              T[c] = l[r];
            }
          return (
            (T.request_name = l.realApi ? U(l.realApi) : l.requestName),
            T
          );
        }
        var h = (function () {
          function l(T) {
            N(this, l);
            var s = T.parent,
              o = T.traceId,
              t = T.bucket,
              r = T.region,
              c = T.apiName,
              p = T.realApi,
              I = T.httpMethod,
              x = T.fileKey,
              F = T.fileSize,
              K = T.accelerate,
              J = T.customId,
              Q = T.delay,
              ee = T.deepTracker,
              te = T.Beacon,
              Ce = T.clsReporter,
              ae = (t && t.substr(t.lastIndexOf("-") + 1)) || "";
            ((this.parent = s),
              (this.deepTracker = ee),
              (this.delay = Q),
              Ce && !this.clsReporter && (this.clsReporter = Ce),
              (this.params = {
                sdkVersionName: "cos-js-sdk-v5",
                sdkVersionCode: j.version,
                osName: R,
                networkType: "",
                requestName: c || "",
                requestResult: "",
                realApi: p,
                bucket: t,
                region: r,
                accelerate: K,
                httpMethod: I,
                url: "",
                host: "",
                httpDomain: "",
                requestPath: x || "",
                userAgent: m,
                networkProtocol: w,
                errorType: "",
                errorCode: "",
                errorName: "",
                errorMessage: "",
                errorRequestId: "",
                errorHttpCode: 0,
                errorServiceName: "",
                errorNode: "",
                httpTookTime: 0,
                httpSize: F || 0,
                httpMd5: 0,
                httpSign: 0,
                httpFullTime: 0,
                httpSpeed: 0,
                md5StartTime: 0,
                md5EndTime: 0,
                signStartTime: 0,
                signEndTime: 0,
                httpStartTime: 0,
                httpEndTime: 0,
                startTime: new Date().getTime(),
                endTime: 0,
                traceId: o || d.getUid(),
                appid: ae,
                partNumber: 0,
                httpRetryTimes: 0,
                customId: J || "",
                partTime: 0,
              }),
              te && (this.beacon = i(te, Q)));
          }
          return O(l, [
            {
              key: "formatResult",
              value: function (s, o) {
                var t,
                  r,
                  c,
                  p,
                  I,
                  x,
                  F = new Date().getTime(),
                  K = d.getNetType(),
                  J = s
                    ? (s == null ? void 0 : s.code) ||
                      (s == null || (t = s.error) === null || t === void 0
                        ? void 0
                        : t.code) ||
                      (s == null || (r = s.error) === null || r === void 0
                        ? void 0
                        : r.Code)
                    : "",
                  Q = s
                    ? (s == null ? void 0 : s.message) ||
                      (s == null || (c = s.error) === null || c === void 0
                        ? void 0
                        : c.message) ||
                      (s == null || (p = s.error) === null || p === void 0
                        ? void 0
                        : p.Message)
                    : "",
                  ee = Q,
                  te = s
                    ? (s == null ? void 0 : s.resource) ||
                      (s == null || (I = s.error) === null || I === void 0
                        ? void 0
                        : I.resource) ||
                      (s == null || (x = s.error) === null || x === void 0
                        ? void 0
                        : x.Resource)
                    : "",
                  Ce = s ? (s == null ? void 0 : s.statusCode) : o.statusCode,
                  ae = s
                    ? (s == null ? void 0 : s.headers) &&
                      (s == null ? void 0 : s.headers["x-cos-request-id"])
                    : (o == null ? void 0 : o.headers) &&
                      (o == null ? void 0 : o.headers["x-cos-request-id"]),
                  re = s ? (ae ? "Server" : "Client") : "";
                this.params.requestName === "getObject" &&
                  (this.params.httpSize = o
                    ? o.headers && o.headers["content-length"]
                    : 0);
                var Z = this.params.realApi === "sliceUploadFile",
                  D = this.params.realApi === "sliceCopyFile";
                if (Z || D) {
                  var Y = this.params.httpSize / 1024 / this.params.partTime;
                  Object.assign(this.params, {
                    httpSpeed: Y < 0 ? 0 : Y.toFixed(3),
                  });
                } else {
                  var le = F - this.params.startTime,
                    de = this.params.httpEndTime - this.params.httpStartTime,
                    ne = this.params.httpSize / 1024 / (de / 1e3),
                    se = this.params.md5EndTime - this.params.md5StartTime,
                    he = this.params.signEndTime - this.params.signStartTime;
                  (this.parent &&
                    (this.parent.addParamValue("httpTookTime", S(de)),
                    this.parent.addParamValue("httpFullTime", S(le)),
                    this.parent.addParamValue("httpMd5", S(se)),
                    this.parent.addParamValue("httpSign", S(he)),
                    [
                      "multipartUpload",
                      "uploadPartCopy",
                      "putObjectCopy",
                    ].includes(this.params.requestName) &&
                      this.parent.addParamValue("partTime", S(de))),
                    Object.assign(this.params, {
                      httpFullTime: S(le),
                      httpMd5: S(se),
                      httpSign: S(he),
                      httpTookTime: S(de),
                      httpSpeed: ne < 0 ? 0 : ne.toFixed(3),
                    }));
                }
                if (
                  (Object.assign(this.params, {
                    networkType: K,
                    requestResult: s ? "Failure" : "Success",
                    errorType: re,
                    errorCode: J,
                    errorHttpCode: Ce,
                    errorName: ee,
                    errorMessage: Q,
                    errorServiceName: te,
                    errorRequestId: ae,
                  }),
                  s &&
                    (!J || !Q) &&
                    (this.params.fullError = s ? JSON.stringify(s) : ""),
                  this.params.url)
                ) {
                  try {
                    var ge = /^http(s)?:\/\/(.*?)\//.exec(this.params.url);
                    this.params.host = ge[2];
                  } catch {
                    this.params.host = this.params.url;
                  }
                  this.params.httpDomain = this.params.host;
                }
              },
            },
            {
              key: "report",
              value: function (s, o) {
                if (!(!this.beacon && !this.clsReporter)) {
                  this.formatResult(s, o);
                  var t = q(this.params);
                  (this.beacon && this.sendEventsToBeacon(t),
                    this.clsReporter && this.sendEventsToCLS(t));
                }
              },
            },
            {
              key: "setParams",
              value: function (s) {
                Object.assign(this.params, s);
              },
            },
            {
              key: "addParamValue",
              value: function (s, o) {
                this.params[s] = (+this.params[s] + +o).toFixed(3);
              },
            },
            {
              key: "sendEventsToBeacon",
              value: function (s) {
                var o =
                  this.params.requestName === "sliceUploadFile" ||
                  this.params.realApi === "sliceUploadFile";
                if (!(o && !this.deepTracker)) {
                  var t = "qcloud_track_cos_sdk";
                  this.delay === 0
                    ? this.beacon && this.beacon.onDirectUserAction(t, s)
                    : this.beacon && this.beacon.onUserAction(t, s);
                }
              },
            },
            {
              key: "sendEventsToCLS",
              value: function (s) {
                var o = this.delay === 0;
                this.clsReporter.log(s, o);
              },
            },
            {
              key: "generateSubTracker",
              value: function (s) {
                return (
                  Object.assign(s, {
                    parent: this,
                    deepTracker: this.deepTracker,
                    traceId: this.params.traceId,
                    bucket: this.params.bucket,
                    region: this.params.region,
                    accelerate: this.params.accelerate,
                    fileKey: this.params.requestPath,
                    customId: this.params.customId,
                    delay: this.delay,
                    clsReporter: this.clsReporter,
                  }),
                  new l(s)
                );
              },
            },
          ]);
        })();
        z.exports = h;
      },
      "./src/util.js": function (z, ce, E) {
        (function (N) {
          var O = E("./node_modules/@babel/runtime/helpers/typeof.js");
          function L(V, b) {
            var A =
              (typeof Symbol < "u" && V[Symbol.iterator]) || V["@@iterator"];
            if (!A) {
              if (Array.isArray(V) || (A = j(V)) || b) {
                A && (V = A);
                var P = 0,
                  G = function () {};
                return {
                  s: G,
                  n: function () {
                    return P >= V.length
                      ? { done: !0 }
                      : { done: !1, value: V[P++] };
                  },
                  e: function (be) {
                    throw be;
                  },
                  f: G,
                };
              }
              throw new TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
            }
            var $,
              oe = !0,
              fe = !1;
            return {
              s: function () {
                A = A.call(V);
              },
              n: function () {
                var be = A.next();
                return ((oe = be.done), be);
              },
              e: function (be) {
                ((fe = !0), ($ = be));
              },
              f: function () {
                try {
                  oe || A.return == null || A.return();
                } finally {
                  if (fe) throw $;
                }
              },
            };
          }
          function j(V, b) {
            if (V) {
              if (typeof V == "string") return M(V, b);
              var A = {}.toString.call(V).slice(8, -1);
              return (
                A === "Object" && V.constructor && (A = V.constructor.name),
                A === "Map" || A === "Set"
                  ? Array.from(V)
                  : A === "Arguments" ||
                      /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(A)
                    ? M(V, b)
                    : void 0
              );
            }
          }
          function M(V, b) {
            (b == null || b > V.length) && (b = V.length);
            for (var A = 0, P = Array(b); A < b; A++) P[A] = V[A];
            return P;
          }
          var i = E("./lib/md5.js"),
            S = E("./lib/crypto.js"),
            d = E("./node_modules/fast-xml-parser/src/fxp.js"),
            y = d.XMLParser,
            f = d.XMLBuilder,
            C = new y({
              ignoreDeclaration: !0,
              ignoreAttributes: !0,
              parseTagValue: !1,
              trimValues: !1,
            }),
            R = new f(),
            m = E("./lib/base64.js"),
            w = E("./src/tracker.js"),
            U = "#text",
            H = function (b) {
              if (le(b))
                for (var A in b) {
                  var P = b[A];
                  typeof P == "string"
                    ? A === U && delete b[A]
                    : Array.isArray(P)
                      ? P.forEach(function (G) {
                          H(G);
                        })
                      : le(P) && H(P);
                }
            },
            q = function (b) {
              var A = C.parse(b);
              return (H(A), A);
            },
            h = function (b) {
              var A = R.build(b);
              return A;
            };
          function l(V) {
            return encodeURIComponent(V)
              .replace(/!/g, "%21")
              .replace(/'/g, "%27")
              .replace(/\(/g, "%28")
              .replace(/\)/g, "%29")
              .replace(/\*/g, "%2A");
          }
          function T(V, b) {
            var A = [];
            for (var P in V)
              V.hasOwnProperty(P) && A.push(b ? l(P).toLowerCase() : P);
            return A.sort(function (G, $) {
              return (
                (G = G.toLowerCase()),
                ($ = $.toLowerCase()),
                G === $ ? 0 : G > $ ? 1 : -1
              );
            });
          }
          var s = function (b, A) {
              var P,
                G,
                $,
                oe = [],
                fe = T(b);
              for (P = 0; P < fe.length; P++)
                ((G = fe[P]),
                  ($ = b[G] === void 0 || b[G] === null ? "" : "" + b[G]),
                  (G = A ? l(G).toLowerCase() : l(G)),
                  ($ = l($) || ""),
                  oe.push(G + "=" + $));
              return oe.join("&");
            },
            o = [
              "cache-control",
              "content-disposition",
              "content-encoding",
              "content-length",
              "content-md5",
              "expect",
              "expires",
              "host",
              "if-match",
              "if-modified-since",
              "if-none-match",
              "if-unmodified-since",
              "origin",
              "range",
              "transfer-encoding",
              "pic-operations",
            ],
            t = function (b) {
              var A = {};
              for (var P in b) {
                var G = P.toLowerCase();
                (G.indexOf("x-cos-") > -1 ||
                  G.indexOf("x-ci-") > -1 ||
                  o.indexOf(G) > -1) &&
                  (A[P] = b[P]);
              }
              return A;
            },
            r = function (b) {
              b = b || {};
              var A = b.SecretId,
                P = b.SecretKey,
                G = b.KeyTime,
                $ = (b.method || b.Method || "get").toLowerCase(),
                oe = re(b.Query || b.params || {}),
                fe = t(re(b.Headers || b.headers || {})),
                ye = b.Key || "",
                be;
              b.UseRawKey
                ? (be = b.Pathname || b.pathname || "/" + ye)
                : ((be = b.Pathname || b.pathname || ye),
                  be.indexOf("/") !== 0 && (be = "/" + be));
              var Pe = b.ForceSignHost !== !1;
              if (
                (!fe.Host &&
                  !fe.host &&
                  b.Bucket &&
                  b.Region &&
                  Pe &&
                  (fe.Host = b.Bucket + ".cos." + b.Region + ".myqcloud.com"),
                !A)
              )
                throw new Error("missing param SecretId");
              if (!P) throw new Error("missing param SecretKey");
              var Ue = Math.round(Ze(b.SystemClockOffset) / 1e3) - 1,
                Oe = Ue,
                He = b.Expires || b.expires;
              He === void 0 ? (Oe += 900) : (Oe += He * 1 || 0);
              var Ye = "sha1",
                Ve = A,
                xe = G || Ue + ";" + Oe,
                De = G || Ue + ";" + Oe,
                ze = T(fe, !0).join(";").toLowerCase(),
                nt = T(oe, !0).join(";").toLowerCase(),
                it = S.HmacSHA1(De, P).toString(),
                pt = [$, be, Le.obj2str(oe, !0), Le.obj2str(fe, !0), ""].join(`
`),
                yt = ["sha1", xe, S.SHA1(pt).toString(), ""].join(`
`),
                X = S.HmacSHA1(yt, it).toString(),
                Ct = [
                  "q-sign-algorithm=" + Ye,
                  "q-ak=" + Ve,
                  "q-sign-time=" + xe,
                  "q-key-time=" + De,
                  "q-header-list=" + ze,
                  "q-url-param-list=" + nt,
                  "q-signature=" + X,
                ].join("&");
              return Ct;
            },
            c = function (b, A, P) {
              var G = A / 8,
                $ = b.slice(P, P + G);
              return (
                new Uint8Array($).reverse(),
                new { 8: Uint8Array, 16: Uint16Array, 32: Uint32Array }[A]($)[0]
              );
            },
            p = function (b, A, P, G) {
              var $ = b.slice(A, P),
                oe = "";
              return (
                new Uint8Array($).forEach(function (fe) {
                  oe += String.fromCharCode(fe);
                }),
                G && (oe = decodeURIComponent(escape(oe))),
                oe
              );
            },
            I = function (b) {
              for (var A = {}, P = p(b), G = { records: [] }; b.byteLength;) {
                var $ = c(b, 32, 0),
                  oe = c(b, 32, 4),
                  fe = $ - oe - 16,
                  ye = 0,
                  be;
                for (b = b.slice(12); ye < oe;) {
                  var Pe = c(b, 8, ye),
                    Ue = p(b, ye + 1, ye + 1 + Pe),
                    Oe = c(b, 16, ye + Pe + 2),
                    He = p(b, ye + Pe + 4, ye + Pe + 4 + Oe);
                  ((A[Ue] = He), (ye += Pe + 4 + Oe));
                }
                if (A[":event-type"] === "Records")
                  ((be = p(b, ye, ye + fe, !0)), G.records.push(be));
                else if (A[":event-type"] === "Stats")
                  ((be = p(b, ye, ye + fe, !0)),
                    (G.stats = Le.xml2json(be).Stats));
                else if (A[":event-type"] === "error") {
                  var Ye = A[":error-code"],
                    Ve = A[":error-message"],
                    xe = new Error(Ve);
                  ((xe.message = Ve), (xe.name = xe.code = Ye), (G.error = xe));
                }
                b = b.slice(ye + fe + 4);
              }
              return { payload: G.records.join(""), body: P };
            },
            x = function (b) {
              var A = this.options.CopySourceParser;
              if (A) return A(b);
              var P = b.match(
                /^([^.]+-\d+)\.cos(v6|-cdc|-cdz|-internal)?\.([^.]+)\.((myqcloud\.com)|(tencentcos\.cn))\/(.+)$/,
              );
              return P ? { Bucket: P[1], Region: P[3], Key: P[7] } : null;
            },
            F = function () {},
            K = function (b) {
              var A = {};
              for (var P in b)
                b.hasOwnProperty(P) &&
                  b[P] !== void 0 &&
                  b[P] !== null &&
                  (A[P] = b[P]);
              return A;
            },
            J = function (b, A) {
              var P,
                G = new FileReader();
              (FileReader.prototype.readAsBinaryString
                ? ((P = FileReader.prototype.readAsBinaryString),
                  (G.onload = function () {
                    A(this.result);
                  }))
                : FileReader.prototype.readAsArrayBuffer
                  ? (P = function (oe) {
                      var fe = "",
                        ye = new FileReader();
                      ((ye.onload = function (be) {
                        for (
                          var Pe = new Uint8Array(ye.result),
                            Ue = Pe.byteLength,
                            Oe = 0;
                          Oe < Ue;
                          Oe++
                        )
                          fe += String.fromCharCode(Pe[Oe]);
                        A(fe);
                      }),
                        ye.readAsArrayBuffer(oe));
                    })
                  : console.error("FileReader not support readAsBinaryString"),
                P.call(G, b));
            },
            Q = (function () {
              var V = function (P, G) {
                  ((P = P.split(".")), (G = G.split(".")));
                  for (var $ = 0; $ < G.length; $++)
                    if (P[$] !== G[$])
                      return parseInt(P[$]) > parseInt(G[$]) ? 1 : -1;
                  return 0;
                },
                b = function (P) {
                  if (!P) return !1;
                  var G = (P.match(/Chrome\/([.\d]+)/) || [])[1],
                    $ = (P.match(/QBCore\/([.\d]+)/) || [])[1],
                    oe = (P.match(/QQBrowser\/([.\d]+)/) || [])[1],
                    fe =
                      (G &&
                        V(G, "53.0.2785.116") < 0 &&
                        $ &&
                        V($, "3.53.991.400") < 0 &&
                        oe &&
                        V(oe, "9.0.2524.400") <= 0) ||
                      !1;
                  return fe;
                };
              return b(typeof navigator < "u" && navigator.userAgent);
            })(),
            ee = function (b, A, P, G, $) {
              var oe;
              if (
                (b.slice
                  ? (oe = b.slice(A, P))
                  : b.mozSlice
                    ? (oe = b.mozSlice(A, P))
                    : b.webkitSlice && (oe = b.webkitSlice(A, P)),
                G && Q)
              ) {
                var fe = new FileReader();
                ((fe.onload = function (ye) {
                  ((oe = null), $(new Blob([fe.result])));
                }),
                  fe.readAsArrayBuffer(oe));
              } else $(oe);
            },
            te = function (b, A, P, G) {
              ((P = P || F),
                b
                  ? typeof A == "string"
                    ? P(Le.md5(A, !0))
                    : Blob && A instanceof Blob
                      ? Le.getFileMd5(
                          A,
                          function ($, oe) {
                            P(oe);
                          },
                          G,
                        )
                      : P()
                  : P());
            },
            Ce = 1024 * 1024,
            ae = function (b, A, P) {
              var G = b.size,
                $ = 0,
                oe = i.getCtx(),
                fe = function (be) {
                  if (be >= G) {
                    var Pe = oe.digest("hex");
                    A(null, Pe);
                    return;
                  }
                  var Ue = Math.min(G, be + Ce);
                  Le.fileSlice(b, be, Ue, !1, function (Oe) {
                    J(Oe, function (He) {
                      ((Oe = null),
                        (oe = oe.update(He, !0)),
                        ($ += He.length),
                        (He = null),
                        P &&
                          P({
                            loaded: $,
                            total: G,
                            percent: Math.round(($ / G) * 1e4) / 1e4,
                          }),
                        fe(be + Ce));
                    });
                  });
                };
              fe(0);
            };
          function re(V) {
            return he(V, function (b) {
              return O(b) === "object" && b !== null ? re(b) : b;
            });
          }
          function Z(V, b, A) {
            return V && b in V ? V[b] : A;
          }
          function D(V, b) {
            return (
              se(b, function (A, P) {
                V[P] = b[P];
              }),
              V
            );
          }
          function Y(V) {
            return V instanceof Array;
          }
          function le(V) {
            return Object.prototype.toString.call(V) === "[object Object]";
          }
          function de(V, b) {
            for (var A = !1, P = 0; P < V.length; P++)
              if (b === V[P]) {
                A = !0;
                break;
              }
            return A;
          }
          function ne(V) {
            return Y(V) ? V : [V];
          }
          function se(V, b) {
            for (var A in V) V.hasOwnProperty(A) && b(V[A], A);
          }
          function he(V, b) {
            var A = Y(V) ? [] : {};
            for (var P in V) V.hasOwnProperty(P) && (A[P] = b(V[P], P));
            return A;
          }
          function ge(V, b) {
            var A = Y(V),
              P = A ? [] : {};
            for (var G in V)
              V.hasOwnProperty(G) &&
                b(V[G], G) &&
                (A ? P.push(V[G]) : (P[G] = V[G]));
            return P;
          }
          var pe = function (b) {
              var A,
                P,
                G,
                $ = "";
              for (A = 0, P = b.length / 2; A < P; A++)
                ((G = parseInt(b[A * 2] + b[A * 2 + 1], 16)),
                  ($ += String.fromCharCode(G)));
              return btoa($);
            },
            Ee = function () {
              var b = function () {
                return (((1 + Math.random()) * 65536) | 0)
                  .toString(16)
                  .substring(1);
              };
              return (
                b() +
                b() +
                "-" +
                b() +
                "-" +
                b() +
                "-" +
                b() +
                "-" +
                b() +
                b() +
                b()
              );
            },
            ke = function (b, A) {
              var P = A.Bucket,
                G = A.Region,
                $ = A.Key,
                oe = this.options.Domain,
                fe =
                  !oe || (typeof oe == "string" && oe.indexOf("{Bucket}") > -1),
                ye =
                  !oe || (typeof oe == "string" && oe.indexOf("{Region}") > -1);
              if (
                b.indexOf("Bucket") > -1 ||
                b === "deleteMultipleObject" ||
                b === "multipartList" ||
                b === "listObjectVersions"
              ) {
                if (fe && !P) return "Bucket";
                if (ye && !G) return "Region";
              } else if (
                b.indexOf("Object") > -1 ||
                b.indexOf("multipart") > -1 ||
                b === "sliceUploadFile" ||
                b === "abortUploadTask" ||
                b === "uploadFile"
              ) {
                if (fe && !P) return "Bucket";
                if (ye && !G) return "Region";
                if (!$) return "Key";
              }
              return !1;
            },
            we = function (b, A) {
              if (
                ((A = D({}, A)),
                b !== "getAuth" && b !== "getV4Auth" && b !== "getObjectUrl")
              ) {
                var P = A.Headers || {};
                if (A && O(A) === "object") {
                  (function () {
                    for (var $ in A)
                      A.hasOwnProperty($) &&
                        $.indexOf("x-cos-") > -1 &&
                        (P[$] = A[$]);
                  })();
                  var G = {
                    "x-cos-mfa": "MFA",
                    "Content-MD5": "ContentMD5",
                    "Content-Length": "ContentLength",
                    "Content-Type": "ContentType",
                    Expect: "Expect",
                    Expires: "Expires",
                    "Cache-Control": "CacheControl",
                    "Content-Disposition": "ContentDisposition",
                    "Content-Encoding": "ContentEncoding",
                    Range: "Range",
                    "If-Modified-Since": "IfModifiedSince",
                    "If-Unmodified-Since": "IfUnmodifiedSince",
                    "If-Match": "IfMatch",
                    "If-None-Match": "IfNoneMatch",
                    "x-cos-copy-source": "CopySource",
                    "x-cos-copy-source-Range": "CopySourceRange",
                    "x-cos-metadata-directive": "MetadataDirective",
                    "x-cos-copy-source-If-Modified-Since":
                      "CopySourceIfModifiedSince",
                    "x-cos-copy-source-If-Unmodified-Since":
                      "CopySourceIfUnmodifiedSince",
                    "x-cos-copy-source-If-Match": "CopySourceIfMatch",
                    "x-cos-copy-source-If-None-Match": "CopySourceIfNoneMatch",
                    "x-cos-acl": "ACL",
                    "x-cos-grant-read": "GrantRead",
                    "x-cos-grant-write": "GrantWrite",
                    "x-cos-grant-full-control": "GrantFullControl",
                    "x-cos-grant-read-acp": "GrantReadAcp",
                    "x-cos-grant-write-acp": "GrantWriteAcp",
                    "x-cos-storage-class": "StorageClass",
                    "x-cos-traffic-limit": "TrafficLimit",
                    "x-cos-mime-limit": "MimeLimit",
                    "x-cos-server-side-encryption-customer-algorithm":
                      "SSECustomerAlgorithm",
                    "x-cos-server-side-encryption-customer-key":
                      "SSECustomerKey",
                    "x-cos-server-side-encryption-customer-key-MD5":
                      "SSECustomerKeyMD5",
                    "x-cos-server-side-encryption": "ServerSideEncryption",
                    "x-cos-server-side-encryption-cos-kms-key-id":
                      "SSEKMSKeyId",
                    "x-cos-server-side-encryption-context": "SSEContext",
                    "Pic-Operations": "PicOperations",
                    "x-cos-callback": "Callback",
                    "x-cos-callback-var": "CallbackVar",
                    "x-cos-return-body": "ReturnBody",
                  };
                  (Le.each(G, function ($, oe) {
                    A[$] !== void 0 && (P[oe] = A[$]);
                  }),
                    (A.Headers = K(P)));
                }
              }
              return A;
            },
            Ge = function (b, A) {
              return function (P, G) {
                var $ = this;
                (typeof P == "function" && ((G = P), (P = {})), (P = we(b, P)));
                var oe;
                if ($.options.EnableReporter)
                  if (
                    P.calledBySdk === "sliceUploadFile" ||
                    P.calledBySdk === "sliceCopyFile"
                  )
                    oe =
                      P.tracker && P.tracker.generateSubTracker({ apiName: b });
                  else if (["uploadFile", "uploadFiles"].includes(b)) oe = null;
                  else {
                    var fe = 0;
                    P.Body &&
                      (fe =
                        typeof P.Body == "string"
                          ? P.Body.length
                          : P.Body.size || P.Body.byteLength || 0);
                    var ye =
                      $.options.UseAccelerate ||
                      (typeof $.options.Domain == "string" &&
                        $.options.Domain.includes("accelerate."));
                    oe = new w({
                      Beacon: $.options.BeaconReporter,
                      clsReporter: $.options.ClsReporter,
                      bucket: P.Bucket,
                      region: P.Region,
                      apiName: b,
                      realApi: b,
                      accelerate: ye,
                      fileKey: P.Key,
                      fileSize: fe,
                      deepTracker: $.options.DeepTracker,
                      customId: $.options.CustomId,
                      delay: $.options.TrackerDelay,
                    });
                  }
                P.tracker = oe;
                var be = function (xe) {
                    return (
                      xe &&
                        xe.headers &&
                        (xe.headers["x-ci-request-id"] &&
                          (xe.RequestId = xe.headers["x-ci-request-id"]),
                        xe.headers["x-cos-request-id"] &&
                          (xe.RequestId = xe.headers["x-cos-request-id"]),
                        xe.headers["x-cos-version-id"] &&
                          (xe.VersionId = xe.headers["x-cos-version-id"]),
                        xe.headers["x-cos-delete-marker"] &&
                          (xe.DeleteMarker =
                            xe.headers["x-cos-delete-marker"])),
                      xe
                    );
                  },
                  Pe = function (xe, De) {
                    (oe && oe.report(xe, De), G && G(be(xe), be(De)));
                  },
                  Ue = function () {
                    if (b !== "getService" && b !== "abortUploadTask") {
                      var xe = ke.call($, b, P);
                      if (xe) return "missing param " + xe;
                      if (P.Region) {
                        if ($.options.CompatibilityMode) {
                          if (!/^([a-z\d-.]+)$/.test(P.Region))
                            return "Region format error.";
                        } else {
                          if (P.Region.indexOf("cos.") > -1)
                            return 'param Region should not be start with "cos."';
                          if (!/^([a-z\d-]+)$/.test(P.Region))
                            return "Region format error.";
                        }
                        !$.options.CompatibilityMode &&
                          P.Region.indexOf("-") === -1 &&
                          P.Region !== "yfb" &&
                          P.Region !== "default" &&
                          P.Region !== "accelerate" &&
                          console.warn(
                            "warning: param Region format error, find help here: https://cloud.tencent.com/document/product/436/6224",
                          );
                      }
                      if (P.Bucket) {
                        if (!/^([a-z\d-]+)-(\d+)$/.test(P.Bucket))
                          if (P.AppId) P.Bucket = P.Bucket + "-" + P.AppId;
                          else if ($.options.AppId)
                            P.Bucket = P.Bucket + "-" + $.options.AppId;
                          else
                            return 'Bucket should format as "test-1250000000".';
                        P.AppId &&
                          (console.warn(
                            'warning: AppId has been deprecated, Please put it at the end of parameter Bucket(E.g Bucket:"test-1250000000" ).',
                          ),
                          delete P.AppId);
                      }
                      !$.options.UseRawKey &&
                        P.Key &&
                        P.Key.substr(0, 1) === "/" &&
                        (P.Key = P.Key.substr(1));
                    }
                  },
                  Oe = Ue(),
                  He = ["getAuth", "getObjectUrl"].includes(b);
                if (typeof Promise == "function" && !He && !G)
                  return new Promise(function (Ve, xe) {
                    if (
                      ((G = function (ze, nt) {
                        ze ? xe(ze) : Ve(nt);
                      }),
                      Oe)
                    )
                      return Pe(Le.error(new Error(Oe)));
                    A.call($, P, Pe);
                  });
                if (Oe) return Pe(Le.error(new Error(Oe)));
                var Ye = A.call($, P, Pe);
                if (He) return Ye;
              };
            },
            Ke = function (b, A) {
              var P = this,
                G = 0,
                $ = 0,
                oe = Date.now(),
                fe,
                ye;
              function be() {
                if (((ye = 0), A && typeof A == "function")) {
                  fe = Date.now();
                  var Pe =
                      Math.max(
                        0,
                        Math.round((($ - G) / ((fe - oe) / 1e3)) * 100) / 100,
                      ) || 0,
                    Ue;
                  ($ === 0 && b === 0
                    ? (Ue = 1)
                    : (Ue = Math.floor(($ / b) * 100) / 100 || 0),
                    (oe = fe),
                    (G = $));
                  try {
                    A({ loaded: $, total: b, speed: Pe, percent: Ue });
                  } catch {}
                }
              }
              return function (Pe, Ue) {
                if ((Pe && (($ = Pe.loaded), (b = Pe.total)), Ue))
                  (clearTimeout(ye), be());
                else {
                  if (ye) return;
                  ye = setTimeout(be, P.options.ProgressInterval);
                }
              };
            },
            $e = function (b, A, P) {
              var G;
              if (
                (typeof A.Body == "string"
                  ? (A.Body = new Blob([A.Body], { type: "text/plain" }))
                  : A.Body instanceof ArrayBuffer &&
                    (A.Body = new Blob([A.Body])),
                A.Body &&
                  (A.Body instanceof Blob ||
                    A.Body.toString() === "[object File]" ||
                    A.Body.toString() === "[object Blob]"))
              )
                G = A.Body.size;
              else {
                P(
                  Le.error(
                    new Error(
                      "params body format error, Only allow File|Blob|String.",
                    ),
                  ),
                );
                return;
              }
              ((A.ContentLength = G), P(null, G));
            },
            Ze = function (b) {
              return Date.now() + (b || 0);
            },
            _e = function (b, A) {
              var P = b;
              return (
                (b.message = b.message || null),
                typeof A == "string"
                  ? ((b.error = A), (b.message = A))
                  : O(A) === "object" &&
                    A !== null &&
                    (D(b, A),
                    (A.code || A.name) && (b.code = A.code || A.name),
                    A.message && (b.message = A.message),
                    A.stack && (b.stack = A.stack)),
                typeof Object.defineProperty == "function" &&
                  (Object.defineProperty(b, "name", {
                    writable: !0,
                    enumerable: !1,
                  }),
                  Object.defineProperty(b, "message", { enumerable: !0 })),
                (b.name = (A && A.name) || b.name || b.code || "Error"),
                b.code || (b.code = b.name),
                b.error || (b.error = re(P)),
                b
              );
            },
            Qe = function () {
              return (
                (typeof globalThis > "u" ? "undefined" : O(globalThis)) ===
                  "object" &&
                (globalThis.constructor.name === "DedicatedWorkerGlobalScope" ||
                  globalThis.FileReaderSync)
              );
            },
            rt = function () {
              return (
                (typeof window > "u" ? "undefined" : O(window)) !== "object" &&
                (typeof N > "u" ? "undefined" : O(N)) === "object" &&
                !0 &&
                !Qe()
              );
            },
            at = function (b) {
              return /^https?:\/\/([^/]+\.)?ci\.[^/]+/.test(b);
            },
            lt = (function () {
              if (
                (typeof navigator > "u" ? "undefined" : O(navigator)) !==
                "object"
              )
                return !1;
              var V = navigator.userAgent,
                b = !!V.match(/\(i[^;]+;( U;)? CPU.+Mac OS X/);
              return b;
            })(),
            dt = (function () {
              return (typeof navigator > "u" ? "undefined" : O(navigator)) !==
                "object"
                ? !1
                : /\sQQ/i.test(navigator.userAgent);
            })(),
            ft = function (b, A) {
              var P = m.encode(b);
              return (
                A &&
                  (P = P.replaceAll("+", "-")
                    .replaceAll("/", "_")
                    .replaceAll("=", "")),
                P
              );
            },
            ht = function (b) {
              return b ? m.decode(b) : "";
            },
            gt = function (b) {
              var A = b.split("/"),
                P = [],
                G = L(A),
                $;
              try {
                for (G.s(); !($ = G.n()).done;) {
                  var oe = $.value;
                  oe === ".."
                    ? P.length && P.pop()
                    : oe.length && oe !== "." && P.push(oe);
                }
              } catch (fe) {
                G.e(fe);
              } finally {
                G.f();
              }
              return "/" + P.join("/");
            },
            vt = function (b) {
              var A;
              if (b && typeof b == "string") {
                var P = b.trim(),
                  G = P.indexOf("<") === 0,
                  $ = P.indexOf("{") === 0;
                if (G) A = Le.xml2json(b) || {};
                else if ($)
                  try {
                    var oe = b.replace(/\n/g, " "),
                      fe = JSON.parse(oe);
                    Object.prototype.toString.call(fe) === "[object Object]"
                      ? (A = fe)
                      : (A = b);
                  } catch {
                    A = b;
                  }
                else A = b;
              } else A = b || {};
              return A;
            },
            Le = {
              noop: F,
              formatParams: we,
              apiWrapper: Ge,
              xml2json: q,
              json2xml: h,
              md5: i,
              clearKey: K,
              fileSlice: ee,
              getBodyMd5: te,
              getFileMd5: ae,
              b64: pe,
              extend: D,
              isArray: Y,
              isInArray: de,
              makeArray: ne,
              each: se,
              map: he,
              filter: ge,
              clone: re,
              attr: Z,
              uuid: Ee,
              camSafeUrlEncode: l,
              throttleOnProgress: Ke,
              getFileSize: $e,
              getSkewTime: Ze,
              error: _e,
              obj2str: s,
              getAuth: r,
              parseSelectPayload: I,
              getSourceParams: x,
              isBrowser: !0,
              isNode: rt,
              isCIHost: at,
              isIOS_QQ: lt && dt,
              encodeBase64: ft,
              decodeBase64: ht,
              simplifyPath: gt,
              readAsBinaryString: J,
              parseResBody: vt,
            };
          z.exports = Le;
        }).call(this, E("./node_modules/process/browser.js"));
      },
    });
  });
})(At);
var jt = At.exports;
const Lt = It(jt);
async function Ft(Be, We) {
  const z = Be.file;
  let ce = Nt().replace(/-/g, "");
  Be.uid = ce;
  let E, N;
  const O = () => {
    N && E && N.cancelTask(E);
  };
  N || (N = await new window.__YINGJI_COS__());
  const L = async (i) =>
      new Promise((S, d) => {
        N.deleteObject(
          { Bucket: Be.bucket, Region: Be.region, Key: i },
          function (y, f) {
            y ? d(y) : S(f);
          },
        );
      }),
    j = async (i) =>
      new Promise((S, d) => {
        N.deleteMultipleObject(
          {
            Bucket: Be.bucket,
            Region: Be.region,
            Objects: i.map((y) => ({ Key: y })),
          },
          function (y, f) {
            y ? d(y) : S(f);
          },
        );
      });
  return {
    promise: new Promise(async (i, S) => {
      if (Be.filePath)
        try {
          const d = await window.ipcRenderer.invoke(
              "read-file-buffer",
              Be.filePath,
            ),
            y = new Blob([d], { type: "video/mp4" });
          await N.uploadFile({
            Bucket: Be.bucket,
            Region: Be.region,
            Key: Be.Key,
            Body: y,
            onTaskReady: function (f) {
              E = f;
            },
            onProgress: function (f) {
              We && We(f.percent * 100);
            },
            onFileFinish: function (f, C) {
              if (C) {
                const R = /^http(s)?:\/\/(.*?)\//,
                  m = window.__YINGJI_RESOLVE_MEDIA__(C.Location);
                i(Be.cosDomain ? m.replace(R, Be.cosDomain) : m);
              } else (We && We("上传失败"), S(f));
            },
          });
        } catch (d) {
          S(d);
        }
      else {
        const d = z.buffer ? new Blob([z.buffer], { type: z.type }) : z;
        await N.uploadFile({
          Bucket: Be.bucket,
          Region: Be.region,
          Key: Be.Key,
          Body: d,
          onTaskReady: function (y) {
            E = y;
          },
          onProgress: function (y) {
            We && We(y.percent * 100);
          },
          onFileFinish: function (y, f) {
            if (f) {
              const C = /^http(s)?:\/\/(.*?)\//,
                R = window.__YINGJI_RESOLVE_MEDIA__(f.Location);
              i(Be.cosDomain ? R.replace(C, Be.cosDomain) : R);
            } else (We && We("上传失败"), S(y));
          },
        });
      }
    }),
    abort: O,
    deleteObject: L,
    deleteObjects: j,
  };
}
function Kt(Be) {
  return Et("/uploadFlowStorageRecord/add", {
    method: "POST",
    contentType: "json",
    data: Be,
  });
}
function _t(Be) {
  return Et("/uploadFlowStorageRecord/batchAdd", {
    method: "POST",
    contentType: "json",
    data: Be,
  });
}
export { Lt as C, Kt as a, _t as b, Ft as u };
