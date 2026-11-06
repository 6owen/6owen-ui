"use client"
// Extracted from Cromma toast-art-DdVb21Cg.js; see SOURCES.md.
import * as h from "react"
import * as B from "react/jsx-runtime"
var $k = {
    cornerRadius: 20,
    cornerSmoothing: 0.6,
    tailFillet: 0.05,
    groupNearRadius: 8,
    paddingH: 15,
    paddingV: 10,
    minWidth: 60,
    stackSpacing: 4,
    groupSpacing: 14,
    minInset: 56,
    metaInset: 4,
    morphDuration: 0.3,
    groupWindow: 180,
    dividerGap: 900,
  },
  eA = {
    start: [0.0038, 0],
    cubics: [
      [0, 0.0231, 0.0038, 0.0615, 0.0077, 0.0846],
      [0.0115, 0.1269, 0.0462, 0.1177, 0.0846, 0.1423],
      [0.1, 0.1485, 0.1038, 0.1931, 0.0592, 0.1762],
      [-0.0038, 0.1769, -0.1077, 0.1423, -0.1962, 0.0577],
      [-0.2154, 0.0346, -0.2308, -0.0038, -0.2923, 0],
    ],
  },
  tA = {
    start: [0, -0.2576],
    cubics: [
      [0, -0.1557, 0.0535, -0.0599, 0.1438, 0],
      [-0.0633, 0, -0.231, -0.0604, -0.231, -0.135],
    ],
  },
  nA = {
    outgoing: [
      { kind: `linear`, stops: [0, 0.58, 1] },
      {
        kind: `radial`,
        x: [`center`, 0.03],
        y: [`bottom`, 0.2092],
        radius: 0.9642,
        yScale: 0.373,
        falloff: `linear`,
      },
      {
        kind: `radial`,
        x: [`tail`, 0.45],
        y: [`top`, 0],
        radius: 1,
        yScale: 0.36,
        falloff: `gaussian`,
      },
      {
        kind: `radial`,
        x: [`far`, 0.5],
        y: [`bottom`, 0],
        radius: 0.9,
        yScale: 0.36,
        falloff: `gaussian`,
      },
      { kind: `glow`, width: 5.1179, blur: 1.2308 },
      { kind: `line`, width: 1.2923, stops: [0, 1] },
      { kind: `rim`, angle: 50, width: 1.5, blur: 0.75 },
      { kind: `rim`, angle: 230, width: 1.2, blur: 0.75 },
      { kind: `line`, width: 0.6154, stops: [0, 1] },
    ],
    incoming: [
      { kind: `linear`, stops: [0, 0.58, 1] },
      {
        kind: `radial`,
        x: [`center`, 0.03],
        y: [`bottom`, 0.2092],
        radius: 0.9642,
        yScale: 0.373,
        falloff: `linear`,
      },
      {
        kind: `radial`,
        x: [`tail`, 0.45],
        y: [`top`, 0],
        radius: 1,
        yScale: 0.36,
        falloff: `gaussian`,
      },
      {
        kind: `radial`,
        x: [`far`, 0.5],
        y: [`bottom`, 0],
        radius: 0.9,
        yScale: 0.36,
        falloff: `gaussian`,
      },
      { kind: `glow`, width: 5.1179, blur: 1.2308 },
      { kind: `line`, width: 1.2923, stops: [0, 1] },
      { kind: `rim`, angle: 50, width: 1.5, blur: 0.75 },
      { kind: `rim`, angle: 230, width: 1.2, blur: 0.75 },
      { kind: `line`, width: 0.6154, stops: [0, 1] },
    ],
  }
var GA = (e) => (e * Math.PI) / 180,
  KA = $k.cornerRadius * 2,
  qA = 0.5523
function JA(e, t, n, r) {
  let i = Math.max(0, Math.min(e, t) / 2),
    a = Math.min(1, Math.max(0, r)),
    o = Math.min(Math.max(0, n), i),
    s = (1 + a) * o,
    c = 90 * (1 - a),
    l = Math.sin(GA(c / 2)) * o * Math.SQRT2,
    u = o * Math.tan(GA((90 - c) / 4)) * Math.cos(GA(45 * a)),
    d = u * Math.tan(GA(45 * a)),
    f = (s - l - u - d) / 3,
    p = 2 * f
  if (s > i) {
    let e = i - d - l - u
    ;((f = Math.min(f, e - e / 6)), (p = e - f), (s = i))
  }
  return { r: o, s: a, p: s, a: p, b: f, c: u, d, theta: GA(c) }
}
function YA(e, t, n, r) {
  let i = (e, i) => [t[0] + n[0] * e + r[0] * i, t[1] + n[1] * e + r[1] * i],
    a = e.a + e.b + e.c,
    o = i(-e.p + a, e.d),
    s = i(-e.d, e.p - a),
    c = i(-e.r, e.r),
    l = Math.atan2(o[1] - c[1], o[0] - c[0]),
    u = l + e.theta,
    d = ((e.r * 4) / 3) * Math.tan(e.theta / 4)
  return [
    [i(-e.p, 0), i(-e.p + e.a, 0), i(-e.p + e.a + e.b, 0), o],
    [
      o,
      [o[0] - d * Math.sin(l), o[1] + d * Math.cos(l)],
      [s[0] + d * Math.sin(u), s[1] - d * Math.cos(u)],
      s,
    ],
    [s, i(0, e.p - e.a - e.b), i(0, e.p - e.a), i(0, e.p)],
  ]
}
var XA = (e, t) => [
  [
    [e, 0],
    [1, 0],
    [0, 1],
  ],
  [
    [e, t],
    [0, 1],
    [-1, 0],
  ],
  [
    [0, t],
    [-1, 0],
    [0, -1],
  ],
  [
    [0, 0],
    [0, -1],
    [1, 0],
  ],
]
function ZA(e, t) {
  let n = 1 - t,
    r = [n * n * n, 3 * n * n * t, 3 * n * t * t, t * t * t]
  return [
    r[0] * e[0][0] + r[1] * e[1][0] + r[2] * e[2][0] + r[3] * e[3][0],
    r[0] * e[0][1] + r[1] * e[1][1] + r[2] * e[2][1] + r[3] * e[3][1],
  ]
}
function QA(e, t) {
  let n = (e, n) => [e[0] + (n[0] - e[0]) * t, e[1] + (n[1] - e[1]) * t],
    r = n(e[0], e[1]),
    i = n(e[1], e[2]),
    a = n(e[2], e[3]),
    o = n(r, i),
    s = n(i, a),
    c = n(o, s)
  return [
    [e[0], r, o, c],
    [c, s, a, e[3]],
  ]
}
function $A(e, t, n) {
  let r = 0,
    i = 1,
    a = ZA(e, 1)[t] >= ZA(e, 0)[t]
  for (let o = 0; o < 24; o++) {
    let o = (r + i) / 2
    ZA(e, o)[t] < n === a ? (r = o) : (i = o)
  }
  return (r + i) / 2
}
function ej(e, t, n) {
  let r = e[0] - t[0],
    i = e[1] - t[1],
    a = Math.max(Math.hypot(r, i), 1e-4)
  return [e[0] + (r / a) * n, e[1] + (i / a) * n]
}
var tj = class {
  map
  parts = []
  current = [0, 0]
  constructor(e) {
    this.map = e
  }
  fmt(e) {
    let [t, n] = this.map(e)
    return `${+t.toFixed(3)} ${+n.toFixed(3)}`
  }
  move(e) {
    ;(this.parts.push(`M${this.fmt(e)}`), (this.current = e))
  }
  line(e) {
    ;(this.parts.push(`L${this.fmt(e)}`), (this.current = e))
  }
  curve(e, t, n) {
    ;(this.parts.push(`C${this.fmt(e)} ${this.fmt(t)} ${this.fmt(n)}`),
      (this.current = n))
  }
  cubic(e) {
    this.curve(e[1], e[2], e[3])
  }
  done() {
    return `${this.parts.join(` `)} Z`
  }
}
function nj(e, t, n, r = 1) {
  let i = YA(t, ...n)
  ;(e.line(i[0][0]),
    !(t.r <= 0) &&
      (e.cubic(i[0]), e.cubic(i[1]), e.cubic(r < 1 ? QA(i[2], r)[0] : i[2])))
}
function rj(e) {
  return [
    e.start,
    ...e.cubics.flatMap((e) => [
      [e[0], e[1]],
      [e[2], e[3]],
      [e[4], e[5]],
    ]),
  ]
}
function ij(e) {
  return e.kind !== `capsule` || !e.tail
    ? 0
    : Math.max(0, ...rj(eA).map((e) => e[1])) * KA
}
function aj(e) {
  return e.kind !== `group` || e.below
    ? 0
    : Math.max(0, ...rj(tA).map((e) => e[0])) * KA
}
function oj(e, t, n, r) {
  let i = JA(t, n, $k.cornerRadius, $k.cornerSmoothing),
    a = XA(t, n)
  ;(e.move([i.p, 0]), nj(e, i, a[0]))
  let o = eA,
    s = Math.max(0, Math.min(1, r))
  if (s > 0.001 && i.r > 0 && o.cubics.length > 0) {
    let r = t - i.p,
      c = KA * s,
      l = (e, t) => [r + e * c, n + t * c],
      u = o.cubics[0],
      d = [
        l(o.start[0], o.start[1]),
        l(u[0], u[1]),
        l(u[2], u[3]),
        l(u[4], u[5]),
      ],
      f = YA(i, ...a[1])[2],
      p = Math.min($k.tailFillet * c, (f[0][0] - r) / 2, (d[3][1] - n) / 2)
    if (p > 0.001) {
      let t = $A(f, 0, r + p)
      nj(e, i, a[1], t)
      let o = QA(f, t)[0],
        s = QA(d, $A(d, 1, n + p))[1]
      ;(e.curve(ej(o[3], o[2], p * qA), ej(s[0], s[1], p * qA), s[0]),
        e.cubic(s))
    } else (nj(e, i, a[1]), e.line(d[0]), e.cubic(d))
    for (let t of o.cubics.slice(1))
      e.curve(l(t[0], t[1]), l(t[2], t[3]), l(t[4], t[5]))
  } else nj(e, i, a[1])
  ;(nj(e, i, a[2]), nj(e, i, a[3]))
}
function sj(e, t, n, r, i) {
  let a = (e) => JA(t, n, e, $k.cornerSmoothing),
    o = a($k.cornerRadius),
    s = a($k.groupNearRadius),
    c = r ? s : o,
    l = XA(t, n)
  ;(e.move([o.p, 0]),
    nj(e, c, l[0]),
    !i && tA.cubics.length >= 2
      ? cj(e, t, n, c.p, YA(o, ...l[1]))
      : nj(e, i ? s : o, l[1]),
    nj(e, o, l[2]),
    nj(e, o, l[3]))
}
function cj(e, t, n, r, i) {
  let a = tA,
    o = (e, r) => [t + e * KA, n + r * KA],
    s = o(a.start[0], a.start[1])
  e.line([s[0], Math.max(s[1], r)])
  for (let t of a.cubics.slice(0, -1))
    e.curve(o(t[0], t[1]), o(t[2], t[3]), o(t[4], t[5]))
  let c = a.cubics[a.cubics.length - 1],
    l = [e.current, o(c[0], c[1]), o(c[2], c[3]), o(c[4], c[5])],
    u = (e) => {
      for (let t = 0; t < i.length; t++) {
        let n = i[t]
        if (e <= n[0][0] && e >= n[3][0]) {
          let r = $A(n, 0, e)
          return { segment: t, t: r, y: ZA(n, r)[1] }
        }
      }
      return null
    },
    d = (e) => {
      let r = ZA(l, e)
      return r[0] < t && r[1] < (u(r[0])?.y ?? n)
    }
  if (!d(1)) return e.cubic(l)
  let f = 0,
    p = 1
  for (let e = 0; e < 24; e++) {
    let e = (f + p) / 2
    d(e) ? (p = e) : (f = e)
  }
  let m = QA(l, p)[0]
  e.cubic(m)
  let h = u(m[3][0])
  if (h) {
    e.cubic(QA(i[h.segment], h.t)[1])
    for (let t of i.slice(h.segment + 1)) e.cubic(t)
  }
}
function lj(e, t, n, r, i = [0, 0]) {
  if (n <= 0 || r <= 0) return ``
  let a = new tj(([t, r]) => [i[0] + (e === `outgoing` ? t : n - t), i[1] + r])
  return (
    t.kind === `capsule`
      ? oj(a, n, r, +!!t.tail)
      : sj(a, n, r, t.above, t.below),
    a.done()
  )
}
function uj(e, t, n, r = [0, 0], i = $k.cornerSmoothing) {
  if (e <= 0 || t <= 0) return ``
  let a = new tj(([e, t]) => [r[0] + e, r[1] + t]),
    o = JA(e, t, n, i)
  a.move([o.p, 0])
  for (let n of XA(e, t)) nj(a, o, n)
  return a.done()
}
function dj(e, t, n, r) {
  let i = JA(Number.MAX_VALUE, e, $k.cornerRadius, $k.cornerSmoothing).p,
    a = Math.max(0, -Math.min(...rj(eA).map((e) => e[0]))) * KA,
    o = i + a,
    s = Math.max(
      Math.min(e, 2 * $k.cornerRadius * (1 + $k.cornerSmoothing)),
      2 * i + a
    ),
    c = Math.max(o, t) + r + 2
  return Math.ceil(Math.max(s, 2 * (c + Math.abs(n)) + 2))
}
var fj = $k.cornerRadius * 2,
  pj = (e, t, n) => `var(--bubble-${e}-${t}-${n})`
function mj(e) {
  return Math.max(
    0,
    ...e.map((e) => (e.kind === `shadow` ? e.blur * 3 + Math.abs(e.y) : 0))
  )
}
function hj(e, t) {
  return Math.ceil(Math.max(ij(t), aj(t)) + mj(nA[e]) + 1)
}
var gj = ({ side: e, layer: t, at: n }) =>
    (0, B.jsx)(B.Fragment, {
      children: n.map((n, r) =>
        (0, B.jsx)(`stop`, { offset: n, style: { stopColor: pj(e, t, r) } }, r)
      ),
    }),
  _j = 9
function vj(e, t) {
  return e === `linear`
    ? 1 - t
    : (Math.exp(-4.5 * t * t) - Math.exp(-4.5)) / (1 - Math.exp(-4.5))
}
var yj = (e, t) =>
    Array.from({ length: t }, (n, r) => {
      let i = r / (t - 1)
      return [i, vj(e, i)]
    }),
  bj = { linear: yj(`linear`, 2), gaussian: yj(`gaussian`, _j) },
  xj = (e) => [
    ...[...e].reverse().map(([e, t]) => [0.5 - e / 2, t]),
    ...e.slice(1).map(([e, t]) => [0.5 + e / 2, t]),
  ],
  Sj = ({ c: e, at: t }) =>
    (0, B.jsx)(B.Fragment, {
      children: t.map(([t, n], r) =>
        (0, B.jsx)(
          `stop`,
          { offset: t, style: { stopColor: e, stopOpacity: n } },
          r
        )
      ),
    })
function Cj({
  id: e,
  side: t,
  i: n,
  cx: r,
  cy: i,
  r: a,
  yScale: o,
  kind: s,
  plateau: c,
  d: l,
}) {
  let u = pj(t, n, 0),
    d = (t, n) =>
      (0, B.jsx)(
        `radialGradient`,
        {
          id: `${e}-${t}`,
          gradientUnits: `userSpaceOnUse`,
          cx: n,
          cy: i,
          r: a,
          gradientTransform: `translate(0 ${i}) scale(1 ${o}) translate(0 ${-i})`,
          children: (0, B.jsx)(Sj, { c: u, at: bj[s] }),
        },
        t
      )
  if (c <= 0)
    return (0, B.jsxs)(B.Fragment, {
      children: [
        (0, B.jsx)(`defs`, { children: d(`s`, r) }),
        (0, B.jsx)(`path`, { d: l, fill: `url(#${e}-s)` }),
      ],
    })
  let f = a + c + 1e3,
    p = a * o
  return (0, B.jsxs)(B.Fragment, {
    children: [
      (0, B.jsxs)(`defs`, {
        children: [
          d(`l`, r - c),
          d(`r`, r + c),
          (0, B.jsx)(`linearGradient`, {
            id: `${e}-m`,
            gradientUnits: `userSpaceOnUse`,
            x1: 0,
            y1: i - p,
            x2: 0,
            y2: i + p,
            children: (0, B.jsx)(Sj, { c: u, at: xj(bj[s]) }),
          }),
        ],
      }),
      (0, B.jsx)(`rect`, {
        x: r - c - f,
        y: i - f,
        width: f,
        height: f * 2,
        fill: `url(#${e}-l)`,
      }),
      (0, B.jsx)(`rect`, {
        x: r + c,
        y: i - f,
        width: f,
        height: f * 2,
        fill: `url(#${e}-r)`,
      }),
      (0, B.jsx)(`rect`, {
        x: r - c,
        y: i - p,
        width: c * 2,
        height: p * 2,
        fill: `url(#${e}-m)`,
      }),
    ],
  })
}
function wj({
  id: e,
  side: t,
  i: n,
  angle: r,
  width: i,
  blur: a,
  d: o,
  box: s,
}) {
  let c = (r * Math.PI) / 180,
    l = Math.cos(c) * (t === `outgoing` ? 1 : -1),
    u = -Math.sin(c),
    [d, f] = s
  return (0, B.jsxs)(B.Fragment, {
    children: [
      (0, B.jsxs)(`defs`, {
        children: [
          (0, B.jsxs)(`mask`, {
            id: `${e}-m`,
            maskUnits: `userSpaceOnUse`,
            x: 0,
            y: 0,
            width: d,
            height: f,
            children: [
              (0, B.jsx)(`rect`, { width: d, height: f, fill: `white` }),
              (0, B.jsx)(`path`, {
                d: o,
                fill: `black`,
                transform: `translate(${-l * i} ${-u * i})`,
              }),
            ],
          }),
          (0, B.jsx)(`filter`, {
            id: `${e}-f`,
            filterUnits: `userSpaceOnUse`,
            x: 0,
            y: 0,
            width: d,
            height: f,
            children: (0, B.jsx)(`feGaussianBlur`, { stdDeviation: a }),
          }),
        ],
      }),
      (0, B.jsx)(`g`, {
        filter: `url(#${e}-f)`,
        children: (0, B.jsx)(`path`, {
          d: o,
          style: { fill: pj(t, n, 0) },
          mask: `url(#${e}-m)`,
        }),
      }),
    ],
  })
}
function Tj({ side: e, form: t, width: n, height: r, sending: i = !1 }) {
  let a = `cb${(0, h.useId)().replace(/[^a-zA-Z0-9]/g, ``)}`,
    o = nA[e],
    s = hj(e, t),
    c = (0, h.useMemo)(() => lj(e, t, n, r, [s, s]), [e, t, n, r, s])
  if (!c) return null
  let l = s,
    u = s + n,
    d = s,
    f = s + r,
    p = e === `outgoing`,
    m = 0,
    g = null
  for (let e of o)
    e.kind === `radial` &&
      (e.x[0] === `center`
        ? (g ??= e.x[1] * fj)
        : e.falloff === `linear` && (m = Math.max(m, (e.x[1] + e.radius) * fj)))
  let _ = Math.max(0, (n - dj(r, m, g ?? 0, mj(o))) / 2),
    v = {
      position: `absolute`,
      left: -s,
      top: -s,
      width: n + s * 2,
      height: r + s * 2,
      overflow: `visible`,
      pointerEvents: `none`,
    }
  return (0, B.jsxs)(B.Fragment, {
    children: [
      (0, B.jsxs)(`svg`, {
        "aria-hidden": `true`,
        style: v,
        width: n + s * 2,
        height: r + s * 2,
        children: [
          (0, B.jsxs)(`defs`, {
            children: [
              (0, B.jsx)(`clipPath`, {
                id: `${a}-in`,
                children: (0, B.jsx)(`path`, { d: c }),
              }),
              (0, B.jsxs)(`mask`, {
                id: `${a}-out`,
                maskUnits: `userSpaceOnUse`,
                x: 0,
                y: 0,
                width: n + s * 2,
                height: r + s * 2,
                children: [
                  (0, B.jsx)(`rect`, {
                    width: n + s * 2,
                    height: r + s * 2,
                    fill: `white`,
                  }),
                  (0, B.jsx)(`path`, { d: c, fill: `black` }),
                ],
              }),
            ],
          }),
          (0, B.jsx)(`g`, {
            mask: `url(#${a}-out)`,
            children: o.map((t, i) =>
              t.kind === `shadow`
                ? (0, B.jsxs)(
                    `g`,
                    {
                      children: [
                        (0, B.jsx)(`filter`, {
                          id: `${a}-${i}`,
                          filterUnits: `userSpaceOnUse`,
                          x: -s,
                          y: -s,
                          width: n + s * 4,
                          height: r + s * 4,
                          children: (0, B.jsx)(`feGaussianBlur`, {
                            stdDeviation: t.blur,
                          }),
                        }),
                        (0, B.jsx)(`path`, {
                          d: c,
                          style: { fill: pj(e, i, 0) },
                          transform: `translate(0 ${t.y})`,
                          filter: `url(#${a}-${i})`,
                        }),
                      ],
                    },
                    i
                  )
                : null
            ),
          }),
          (0, B.jsx)(`g`, {
            clipPath: `url(#${a}-in)`,
            children: o.map((t, i) => {
              switch (t.kind) {
                case `linear`:
                  return (0, B.jsxs)(
                    `g`,
                    {
                      children: [
                        (0, B.jsx)(`defs`, {
                          children: (0, B.jsx)(`linearGradient`, {
                            id: `${a}-${i}`,
                            gradientUnits: `userSpaceOnUse`,
                            x1: 0,
                            y1: d,
                            x2: 0,
                            y2: f,
                            children: (0, B.jsx)(gj, {
                              side: e,
                              layer: i,
                              at: t.stops,
                            }),
                          }),
                        }),
                        (0, B.jsx)(`path`, { d: c, fill: `url(#${a}-${i})` }),
                      ],
                    },
                    i
                  )
                case `radial`: {
                  let n = t.x[1] * fj,
                    r =
                      t.x[0] === `far`
                        ? p
                          ? l + n
                          : u - n
                        : t.x[0] === `center`
                          ? (l + u) / 2 + (p ? n : -n)
                          : p
                            ? u - n
                            : l + n,
                    o = t.y[0] === `bottom` ? f - t.y[1] * fj : d + t.y[1] * fj
                  return (0, B.jsx)(
                    Cj,
                    {
                      id: `${a}-${i}`,
                      side: e,
                      i,
                      cx: r,
                      cy: o,
                      r: t.radius * fj,
                      yScale: t.yScale,
                      kind: t.falloff,
                      plateau: t.x[0] === `center` ? _ : 0,
                      d: c,
                    },
                    i
                  )
                }
                case `rim`:
                  return (0, B.jsx)(
                    wj,
                    {
                      id: `${a}-${i}`,
                      side: e,
                      i,
                      angle: t.angle,
                      width: t.width,
                      blur: t.blur,
                      d: c,
                      box: [n + s * 2, r + s * 2],
                    },
                    i
                  )
                case `glow`:
                  return (0, B.jsxs)(
                    `g`,
                    {
                      children: [
                        (0, B.jsx)(`filter`, {
                          id: `${a}-${i}`,
                          filterUnits: `userSpaceOnUse`,
                          x: 0,
                          y: 0,
                          width: n + s * 2,
                          height: r + s * 2,
                          children: (0, B.jsx)(`feGaussianBlur`, {
                            stdDeviation: t.blur,
                          }),
                        }),
                        (0, B.jsx)(`path`, {
                          d: c,
                          fill: `none`,
                          style: { stroke: pj(e, i, 0) },
                          strokeWidth: t.width,
                          filter: `url(#${a}-${i})`,
                        }),
                      ],
                    },
                    i
                  )
                case `line`:
                  return (0, B.jsxs)(
                    `g`,
                    {
                      children: [
                        (0, B.jsx)(`defs`, {
                          children: (0, B.jsx)(`linearGradient`, {
                            id: `${a}-${i}`,
                            gradientUnits: `userSpaceOnUse`,
                            x1: 0,
                            y1: d,
                            x2: 0,
                            y2: f,
                            children: (0, B.jsx)(gj, {
                              side: e,
                              layer: i,
                              at: t.stops,
                            }),
                          }),
                        }),
                        (0, B.jsx)(`path`, {
                          d: c,
                          fill: `none`,
                          stroke: `url(#${a}-${i})`,
                          strokeWidth: t.width * 2,
                          strokeLinejoin: `round`,
                        }),
                      ],
                    },
                    i
                  )
                default:
                  return null
              }
            }),
          }),
        ],
      }),
      i ? (0, B.jsx)(Ej, { d: c, offset: s }) : null,
    ],
  })
}
function Ej({ d: e, offset: t = 0 }) {
  return (0, B.jsx)(`div`, {
    "aria-hidden": `true`,
    className: `cromma-chat-shimmer pointer-events-none absolute`,
    style: { inset: -t, clipPath: `path('${e}')` },
  })
}
export { Tj as CrommaBubbleSurface }
