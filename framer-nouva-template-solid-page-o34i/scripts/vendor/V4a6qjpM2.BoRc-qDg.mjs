import { t as e } from "./rolldown-runtime.Bi-D_2cA.mjs";
import {
  F as t,
  L as n,
  M as r,
  T as i,
  _ as a,
  b as o,
  j as s,
  l as c,
  o as l,
  p as u,
  s as d,
  w as f,
  y as p,
  z as m,
} from "./react.BF5K0J5z.mjs";
import { C as h, V as g, a as _, p as v, r as y, t as b } from "./motion.Cn2ykAj0.mjs";
import {
  A as x,
  B as S,
  D as C,
  Dt as w,
  E as T,
  Et as E,
  H as D,
  J as O,
  M as k,
  N as A,
  O as j,
  P as M,
  T as N,
  Tt as P,
  U as F,
  V as I,
  _t as L,
  dt as R,
  g as z,
  h as ee,
  i as B,
  it as te,
  jt as V,
  k as H,
  kt as ne,
  o as U,
  s as re,
  ut as W,
  v as ie,
  wt as ae,
  xt as oe,
  yt as G,
} from "./framer.Dcw9ntq7.mjs";
import {
  F as K,
  M as se,
  N as q,
  P as J,
  a as ce,
  d as le,
  f as ue,
  p as de,
  r as fe,
  u as pe,
} from "./toplevel-deps.D1h51CO2.mjs";
import { i as me, n as he, r as ge, t as _e } from "./udeOexs7K.BdznYgY1.mjs";
import { i as ve, n as ye, r as be, t as xe } from "./AGwqkS8yv.HqAUoVK_.mjs";
import {
  a as Se,
  c as Ce,
  i as we,
  n as Te,
  o as Ee,
  r as De,
  s as Oe,
  t as ke,
} from "./cHgOnkB6N.oljun3PI.mjs";
var Ae, je, Me, Ne, Pe, Fe, Y;
function Ie() {
  return (Ie = e(() => {
    (d(),
      O(),
      i(),
      (Ae = `var(--framer-icon-mask)`),
      (je = /*#__PURE__*/ u(function (e, t) {
        return /*#__PURE__*/ l(`svg`, { ...e, ref: t, children: e.children });
      })),
      (Me = h.create(je)),
      (Ne = /*#__PURE__*/ u((e, t) => {
        let { animated: n, layoutId: r, children: i, ...a } = e;
        return n
          ? /*#__PURE__*/ l(Me, { ...a, layoutId: r, ref: t, children: i })
          : /*#__PURE__*/ l(`svg`, { ...a, ref: t, children: i });
      })),
      (Pe = `<svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M 0 6 L 6 12 L 18 0" fill="transparent" height="12px" id="KVyKpRjev" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--1ww558a, 2)" stroke="var(--4rxgx6, black)" transform="translate(3 6)" width="18px"/></svg>`),
      (Fe = ({ color: e, height: t, id: n, width: r, width1: i, ...a }) => ({
        ...a,
        CRY1Fpez4: e ?? a.CRY1Fpez4 ?? `rgb(0, 0, 0)`,
        vet7gqNu_: i ?? a.vet7gqNu_ ?? 2,
      })),
      (Y = w(
        /* @__PURE__ */ u(function (e, t) {
          let {
              style: n,
              className: r,
              layoutId: i,
              variant: a,
              CRY1Fpez4: o,
              vet7gqNu_: s,
              ...c
            } = Fe(e),
            u = P(`1839610128`, Pe);
          return /*#__PURE__*/ l(Ne, {
            ...c,
            className: k(`framer-MO1L3`, r),
            layoutId: i,
            ref: t,
            role: `presentation`,
            style: { "--1ww558a": s, "--4rxgx6": o, ...n },
            viewBox: `0 0 24 24`,
            children: /*#__PURE__*/ l(`use`, { href: u }),
          });
        }),
        [
          `.framer-MO1L3 { -webkit-mask: ${Ae}; aspect-ratio: 1; display: block; mask: ${Ae}; width: 24px; }`,
        ],
        `framer-MO1L3`
      )),
      (Y.displayName = `Check Good`),
      x(Y, {
        CRY1Fpez4: { defaultValue: `rgb(0, 0, 0)`, hidden: !1, title: `Color`, type: U.Color },
        vet7gqNu_: {
          defaultValue: 2,
          displayStepper: !0,
          hidden: !1,
          max: 4,
          min: 1,
          title: `Width`,
          type: U.Number,
        },
      }));
  }))();
}
function Le(e) {
  let t = Number(String(e).replace(/,/g, ``).trim());
  return Number.isFinite(t) ? t : 0;
}
function Re(e, t, n, r) {
  let i = String(t),
    a = typeof t == `number`,
    o = a && n !== void 0 ? n : (i.split(`.`)[1]?.split(/[eE]/)[0].length ?? 0),
    [s, c] = e.toFixed(Math.max(0, Math.min(100, o))).split(`.`);
  return (
    ((a && r !== void 0 ? r : i.includes(`,`)) ? s.replace(/\B(?=(\d{3})+(?!\d))/g, `,`) : s) +
    (c === void 0 ? `` : `.` + c)
  );
}
function ze(e) {
  let {
      mode: t = `default`,
      value: n = `0`,
      start: r = `1,000`,
      end: i = `3,100`,
      prefix: a = `Over `,
      suffix: s = `+ happy customers`,
      font: u = He,
      color: d = `#FFFFFF`,
      animation: f = {},
      transform: h = `none`,
      truncate: g = !1,
      lines: _ = 1,
      tag: y = `p`,
    } = e,
    b = L(),
    x = t === `variants`,
    S = x ? n : r,
    C = x ? n : i,
    w = Le(C),
    T = Le(S),
    E = o(null),
    D = o(null),
    O = o(T),
    k = o(t),
    A = x ? (e.transition ?? Be) : (f.transition ?? Ve),
    { delay: j = 0 } = f,
    M = JSON.stringify(A),
    N = f.trigger === `layerInView` ? `layer in view` : (f.trigger ?? `appear`),
    P = !x && N === `toggle` && f.playing === !1,
    F = e.tabular ?? e.monospace ?? !0,
    I = e.wrap ?? (e.balance ? `balance` : `auto`),
    R = e.userSelect === !0 || e.userSelect === `auto`,
    z = (t, n) => a + Re(t, n, e.decimals, e.commas) + s,
    ee = o(z(T, S));
  p(() => {
    let e = E.current,
      n = D.current;
    if (!e || !n) return;
    let r = !1,
      i = 0,
      a,
      o = !1,
      s = !1,
      c = m.matchMedia(`(prefers-reduced-motion: reduce)`),
      l = (e, t = C) => {
        O.current = e;
        let r = z(e, t);
        ((ee.current = r), n.textContent !== r && (n.textContent = r));
      };
    if (b) {
      l(T, S);
      return;
    }
    ((k.current !== t || !x) && (O.current = T), (k.current = t), x || l(O.current, S));
    let u = () => {
        if (o || r) return;
        o = !0;
        let e = x ? O.current : T;
        c.matches || e === w
          ? ((s = !0), l(w))
          : (a = v(e, w, {
              ...A,
              delay: (Number(A.delay) || 0) + (x ? 0 : Number(j) || 0),
              onUpdate: (e) => {
                r || l(e);
              },
              onComplete: () => {
                ((s = !0), l(w));
              },
            }));
      },
      d = () => {
        if (((i = 0), r)) return;
        if (P) {
          (a?.stop(), (a = void 0), (o = s = !1), l(T, S));
          return;
        }
        if (c.matches) {
          (a?.stop(), (a = void 0), (o = s = !0), l(w));
          return;
        }
        let t = e.getBoundingClientRect(),
          n = m.innerHeight,
          d = t.bottom > 0 && t.top < n && t.right > 0 && t.left < m.innerWidth;
        if (
          (!d &&
            N === `layer in view` &&
            !x &&
            f.replay !== !1 &&
            (a?.stop(), (a = void 0), (o = s = !1), l(T, S)),
          document.visibilityState !== `visible` || !d)
        ) {
          a?.pause();
          return;
        }
        let p = f.start === `bottom` ? 1 : f.start === `center` ? 0.5 : 0;
        ((x || N !== `layer in view` || t.top + t.height * p <= n) && u(), o && !s && a?.play());
      },
      p = () => {
        i ||= requestAnimationFrame(d);
      },
      h = () => {
        c.matches ? (a?.stop(), (a = void 0), (o = s = !0), l(P ? T : w, P ? S : C)) : d();
      },
      g = new IntersectionObserver(d, { threshold: [0, 0.5, 1] });
    return (
      g.observe(e),
      m.addEventListener(`scroll`, p, { passive: !0, capture: !0 }),
      m.addEventListener(`resize`, p),
      document.addEventListener(`visibilitychange`, d),
      c.addEventListener(`change`, h),
      d(),
      () => {
        ((r = !0),
          a?.stop(),
          cancelAnimationFrame(i),
          g.disconnect(),
          m.removeEventListener(`scroll`, p, !0),
          m.removeEventListener(`resize`, p),
          document.removeEventListener(`visibilitychange`, d),
          c.removeEventListener(`change`, h));
      }
    );
  }, [b, t, S, C, a, s, e.decimals, e.commas, M, N, f.start, f.replay, j, P]);
  let B = String(y).toLowerCase(),
    te = Ue.includes(B) ? B : B === `label` ? `span` : `p`,
    { openTypeFontFeatures: V, fontVariationAxes: H, variant: ne, ...U } = u,
    re = { liga: 1, clig: 1, calt: 1 };
  for (let [e, t] of Object.entries(V ?? {})) {
    if (!/^[a-zA-Z0-9]{4}$/.test(e)) continue;
    let n = typeof t == `object` && t ? t.value : t;
    re[e] = n === !1 || n === 0 || n === `0` || n === `off` ? 0 : 1;
  }
  let W = Object.entries(re)
      .map(([e, t]) => `"${e}" ${t}`)
      .join(`, `),
    ie = H
      ? Object.entries(H)
          .filter(([e, t]) => /^[a-zA-Z0-9]{4}$/.test(e) && Number.isFinite(t))
          .map(([e, t]) => `"${e}" ${t}`)
          .join(`, `)
      : void 0,
    ae = typeof d == `object` ? d : void 0,
    oe =
      ae?.mode === `gradient`
        ? {
            backgroundImage: `linear-gradient(${ae.angle ?? 180}deg, ${ae.startColor ?? `#000`}, ${ae.endColor ?? `#FFF`})`,
            WebkitBackgroundClip: `text`,
            WebkitTextFillColor: `transparent`,
          }
        : { color: typeof d == `string` ? d : (d?.value ?? d?.color ?? `#FFFFFF`) },
    G = {
      gridArea: `1 / 1`,
      minWidth: 0,
      ...(g
        ? {
            display: `-webkit-box`,
            WebkitBoxOrient: `vertical`,
            WebkitLineClamp: Math.max(1, _),
            overflow: `hidden`,
          }
        : {}),
    };
  return /*#__PURE__*/ c(te, {
    ref: E,
    "data-counter": ``,
    "data-build": `animated-number-counter-prod-20261010-01`,
    style: {
      position: `relative`,
      display: `grid`,
      width: `max-content`,
      margin: 0,
      textAlign: `center`,
      ...U,
      fontWeight: U.fontWeight ?? (ne === `Medium` ? 500 : void 0),
      fontFeatureSettings: W,
      ...(ie ? { fontVariationSettings: ie } : {}),
      ...oe,
      textTransform: h,
      textWrap: I,
      userSelect: R ? `auto` : `none`,
      fontVariantNumeric: F ? `tabular-nums` : `normal`,
      textDecoration: e.decoration,
      ...e.style,
    },
    children: [
      !x &&
        /*#__PURE__*/ l(`span`, {
          "aria-hidden": `true`,
          style: { ...G, visibility: `hidden`, pointerEvents: `none`, userSelect: `none` },
          children: z(b ? T : w, b ? S : C),
        }),
      /*#__PURE__*/ l(`span`, {
        ref: D,
        "data-visible": ``,
        style: { ...G, ...(x ? {} : { position: `absolute`, inset: 0 }) },
        children: x ? ee.current : z(b ? T : O.current, S),
      }),
    ],
  });
}
var Be, Ve, He, Ue;
function We() {
  return (We = e(() => {
    (n(),
      d(),
      O(),
      i(),
      b(),
      (Be = { type: `tween`, ease: [0.44, 0, 0.56, 1], duration: 2, delay: 0 }),
      (Ve = {
        type: `tween`,
        ease: [0.1085438829787234, 0.8664810505319149, 0.56, 1],
        duration: 3,
        delay: 0,
      }),
      (He = {
        fontFamily: `Inter`,
        variant: `Medium`,
        fontSize: 24,
        fontSizeUnit: `Px`,
        lineHeight: 1,
        lineHeightUnit: `Em`,
        letterSpacing: 0,
        letterSpacingUnit: `Em`,
      }),
      (Ue = [`h1`, `h2`, `h3`, `h4`, `h5`, `h6`, `p`, `span`, `blockquote`]),
      x(ze, {
        mode: {
          type: U.Enum,
          title: `Mode`,
          options: [`default`, `variants`],
          optionTitles: [`Default`, `Variant`],
          defaultValue: `default`,
          displaySegmentedControl: !0,
        },
        value: {
          type: U.String,
          title: `Value`,
          defaultValue: `0`,
          hidden: (e) => e.mode !== `variants`,
        },
        start: {
          type: U.String,
          title: `Start`,
          defaultValue: `1,000`,
          hidden: (e) => e.mode === `variants`,
        },
        end: {
          type: U.String,
          title: `End`,
          defaultValue: `3,100`,
          hidden: (e) => e.mode === `variants`,
        },
        prefix: { type: U.String, title: `Prefix`, defaultValue: `Over ` },
        suffix: { type: U.String, title: `Suffix`, defaultValue: `+ happy customers` },
        font: {
          type: U.Font,
          title: `Font`,
          controls: `extended`,
          displayTextAlignment: !0,
          defaultFontType: `sans-serif`,
          defaultValue: He,
        },
        color: { type: U.Color, title: `Color`, defaultValue: `#FFFFFF` },
        animation: {
          type: U.Object,
          title: `Animation`,
          buttonTitle: `Edit animation`,
          icon: `effect`,
          hidden: (e) => e.mode === `variants`,
          controls: {
            trigger: {
              type: U.Enum,
              title: `Trigger`,
              options: [`appear`, `layer in view`, `toggle`],
              optionTitles: [`On appear`, `Layer in view`, `Toggle`],
              defaultValue: `appear`,
            },
            start: {
              type: U.Enum,
              title: `Start`,
              options: [`top`, `center`, `bottom`],
              optionTitles: [`Top`, `Center`, `Bottom`],
              optionIcons: [`align-top`, `align-middle`, `align-bottom`],
              defaultValue: `top`,
              displaySegmentedControl: !0,
              hidden: (e) => e.trigger !== `layer in view`,
            },
            replay: {
              type: U.Boolean,
              title: `Replay`,
              defaultValue: !0,
              enabledTitle: `Yes`,
              disabledTitle: `No`,
              hidden: (e) => (e.animation ?? e).trigger !== `layer in view`,
            },
            playing: {
              type: U.Boolean,
              title: `Playing`,
              defaultValue: !0,
              enabledTitle: `Yes`,
              disabledTitle: `No`,
              hidden: (e) => (e.animation ?? e).trigger !== `toggle`,
            },
            delay: {
              type: U.Number,
              title: `Delay`,
              defaultValue: 0,
              min: 0,
              step: 0.1,
              unit: `s`,
              displayStepper: !0,
            },
            transition: { type: U.Transition, title: `Transition`, defaultValue: Ve },
          },
        },
        transition: {
          type: U.Transition,
          title: `Transition`,
          defaultValue: Be,
          hidden: (e) => e.mode !== `variants`,
        },
        transform: {
          type: U.Enum,
          title: `Transform`,
          options: [`none`, `capitalize`, `lowercase`, `uppercase`],
          optionTitles: [`None`, `Capitalize`, `Lowercase`, `Uppercase`],
          defaultValue: `none`,
        },
        wrap: {
          type: U.Enum,
          title: `Wrap`,
          options: [`auto`, `balance`, `pretty`],
          optionTitles: [`Auto`, `Balance`, `Pretty`],
          defaultValue: `auto`,
        },
        truncate: {
          type: U.Boolean,
          title: `Truncate`,
          defaultValue: !1,
          enabledTitle: `Yes`,
          disabledTitle: `No`,
        },
        lines: {
          type: U.Number,
          title: `Lines`,
          defaultValue: 1,
          min: 1,
          step: 1,
          unit: `L`,
          displayStepper: !0,
          hidden: (e) => !e.truncate,
        },
        userSelect: {
          type: U.Boolean,
          title: `User Select`,
          defaultValue: !1,
          enabledTitle: `Auto`,
          disabledTitle: `None`,
        },
        tag: {
          type: U.Enum,
          title: `Tag`,
          options: Ue,
          optionTitles: [`H1`, `H2`, `H3`, `H4`, `H5`, `H6`, `P`, `Span`, `Blockquote`],
          defaultValue: `p`,
        },
        tabular: {
          type: U.Boolean,
          title: `Tabular`,
          defaultValue: !0,
          enabledTitle: `Yes`,
          disabledTitle: `No`,
          description: `More components at [Framer University](https://frameruni.link/cc).`,
        },
      }),
      (ze.displayName = `Animated Counter`));
  }))();
}
var Ge, Ke, qe;
function Je() {
  return (Je = e(() => {
    (O(),
      A.loadFonts([`GF;Onest-500`, `GF;Onest-700`]),
      (Ge = [
        {
          explicitInter: !0,
          fonts: [
            {
              cssFamilyName: `Onest`,
              source: `google`,
              style: `normal`,
              uiFamilyName: `Onest`,
              url: `https://fonts.gstatic.com/s/onest/v9/gNMZW3F-SZuj7zOT0IfSjTS16cPhxx-ZtxFMQWXgSQ.woff2`,
              weight: `500`,
            },
            {
              cssFamilyName: `Onest`,
              source: `google`,
              style: `normal`,
              uiFamilyName: `Onest`,
              url: `../../assets/fonts/gNMZW3F-SZuj7zOT0IfSjTS16cPhEhiZtxFMQWXgSQ.woff2`,
              weight: `700`,
            },
          ],
        },
      ]),
      (Ke = [
        `.framer-FtQsB .framer-styles-preset-1acdznr:not(.rich-text-wrapper), .framer-FtQsB .framer-styles-preset-1acdznr.rich-text-wrapper p { --framer-font-family: "Onest", "Onest Placeholder", sans-serif; --framer-font-family-bold: "Onest", "Onest Placeholder", sans-serif; --framer-font-open-type-features: normal; --framer-font-size: 12px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-variation-axes: normal; --framer-font-weight: 500; --framer-font-weight-bold: 700; --framer-letter-spacing: 0.06em; --framer-line-height: 1em; --framer-paragraph-spacing: 12px; --framer-text-alignment: center; --framer-text-color: rgba(255, 255, 255, 0.8); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: uppercase; }`,
      ]),
      (qe = `framer-FtQsB`));
  }))();
}
function Ye(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var Xe, Ze, Qe, $e, et, tt, nt, rt, it, at, ot;
function st() {
  return (st = e(() => {
    (d(),
      O(),
      b(),
      i(),
      (Xe = { DXxghU5Lj: { pressed: !0 }, NNksHVIMz: { pressed: !0 } }),
      (Ze = [`DXxghU5Lj`, `NNksHVIMz`]),
      (Qe = `framer-QOkGz`),
      ($e = { DXxghU5Lj: `framer-v-o15xhb`, NNksHVIMz: `framer-v-ej2732` }),
      (et = { bounce: 0.2, delay: 0, duration: 0.5, type: `spring` }),
      (tt = ({ value: e, children: t }) => {
        let n = s(_),
          i = e ?? n.transition,
          a = r(() => ({ ...n, transition: i }), [JSON.stringify(i)]);
        return /*#__PURE__*/ l(_.Provider, { value: a, children: t });
      }),
      (nt = { Active: `NNksHVIMz`, Inactive: `DXxghU5Lj` }),
      (rt = h.create(t)),
      (it = ({ height: e, id: t, width: n, ...r }) => ({
        ...r,
        variant: nt[r.variant] ?? r.variant ?? `DXxghU5Lj`,
      })),
      (at = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (ot = w(
        /* @__PURE__ */ u(function (e, t) {
          let n = o(null),
            r = t ?? n,
            i = f(),
            { activeLocale: a, setLocale: s } = G();
          R();
          let { style: c, className: u, layoutId: d, variant: p, ...m } = it(e),
            {
              baseVariant: g,
              classNames: _,
              clearLoadingGesture: v,
              gestureHandlers: b,
              gestureVariant: x,
              isLoading: S,
              setGestureState: C,
              setVariant: w,
              variants: T,
            } = E({
              cycleOrder: Ze,
              defaultVariant: `DXxghU5Lj`,
              enabledGestures: Xe,
              ref: r,
              variant: p,
              variantClassNames: $e,
            }),
            D = at(e, T),
            { activeVariantCallback: O, delay: A } = W(g),
            j = O(async (...e) => {
              (C({ isPressed: !1 }), w(`NNksHVIMz`));
            }),
            M = O(async (...e) => {
              (C({ isPressed: !1 }), w(`DXxghU5Lj`));
            }),
            N = k(Qe);
          return /*#__PURE__*/ l(y, {
            id: d ?? i,
            children: /*#__PURE__*/ l(rt, {
              animate: T,
              initial: !1,
              children: /*#__PURE__*/ l(tt, {
                value: et,
                children: /*#__PURE__*/ l(h.div, {
                  ...m,
                  ...b,
                  className: k(N, `framer-o15xhb`, u, _),
                  "data-framer-name": `Inactive`,
                  "data-highlight": !0,
                  layoutDependency: D,
                  layoutId: `DXxghU5Lj`,
                  onTap: j,
                  ref: r,
                  style: {
                    backgroundColor: `var(--token-dc4f0308-0071-46a7-8845-1ba146977b2b, rgb(18, 25, 38))`,
                    borderBottomLeftRadius: 8,
                    borderBottomRightRadius: 8,
                    borderTopLeftRadius: 8,
                    borderTopRightRadius: 8,
                    ...c,
                  },
                  ...Ye(
                    {
                      "DXxghU5Lj-pressed": { "data-framer-name": void 0 },
                      "NNksHVIMz-pressed": { "data-framer-name": void 0 },
                      NNksHVIMz: { "data-framer-name": `Active`, onTap: M },
                    },
                    g,
                    x
                  ),
                  children: /*#__PURE__*/ l(h.div, {
                    className: `framer-17gvnfi`,
                    "data-framer-name": `Circle`,
                    layoutDependency: D,
                    layoutId: `Rr_TnWWN5`,
                    style: {
                      backgroundColor: `var(--token-7a4abf4f-f022-4317-96d1-4d64f8c7d124, rgb(153, 160, 176))`,
                      borderBottomLeftRadius: 5,
                      borderBottomRightRadius: 5,
                      borderTopLeftRadius: 5,
                      borderTopRightRadius: 5,
                    },
                    variants: {
                      NNksHVIMz: {
                        backgroundColor: `var(--token-cecf886f-35d1-4207-a045-acf7164ed7a9, rgb(255, 255, 255))`,
                      },
                    },
                  }),
                }),
              }),
            }),
          });
        }),
        [
          `@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }`,
          `.framer-QOkGz.framer-1nnxrt7, .framer-QOkGz .framer-1nnxrt7 { display: block; }`,
          `.framer-QOkGz.framer-o15xhb { cursor: pointer; gap: 0px; height: 28px; overflow: visible; position: relative; width: 48px; }`,
          `.framer-QOkGz .framer-17gvnfi { flex: none; height: 20px; left: 4px; position: absolute; top: calc(50.00000000000002% - 20px / 2); width: 20px; }`,
          `.framer-QOkGz.framer-v-ej2732 .framer-17gvnfi { left: unset; right: 4px; }`,
          `.framer-QOkGz.framer-v-o15xhb.pressed .framer-17gvnfi { width: 24px; }`,
          `.framer-QOkGz.framer-v-ej2732.pressed .framer-17gvnfi { left: unset; width: 24px; }`,
        ],
        `framer-QOkGz`
      )),
      (ot.displayName = `Switch`),
      (ot.defaultProps = { height: 28, width: 48 }),
      x(ot, {
        variant: {
          options: [`DXxghU5Lj`, `NNksHVIMz`],
          optionTitles: [`Inactive`, `Active`],
          title: `Variant`,
          type: U.Enum,
        },
      }),
      H(ot, [{ explicitInter: !0, fonts: [] }], { supportsExplicitInterCodegen: !0 }));
  }))();
}
function ct(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var lt, ut, dt, ft, pt, mt, ht, gt, _t, vt, yt, bt, xt, St, Ct, wt, Tt, Et, Dt, X;
function Ot() {
  return (Ot = e(() => {
    (d(),
      O(),
      b(),
      i(),
      Ie(),
      We(),
      K(),
      de(),
      me(),
      Je(),
      ce(),
      (lt = S(ze)),
      (ut = S(fe)),
      (dt = S(Y)),
      (ft = F(fe)),
      (pt = [`z_xWVLwlr`, `Yp1Hkq3Sr`, `SfLuuITRK`, `P2AbFEoPj`]),
      (mt = `framer-pbuv1`),
      (ht = {
        P2AbFEoPj: `framer-v-3sozwu`,
        SfLuuITRK: `framer-v-13xvdvt`,
        Yp1Hkq3Sr: `framer-v-1cs445d`,
        z_xWVLwlr: `framer-v-12o2sp2`,
      }),
      (gt = { delay: 0, duration: 0.3, ease: [0.68, -0.01, 0, 1.03], type: `tween` }),
      (_t = (e) => (Array.isArray(e) ? e.length > 0 : e != null && e !== ``)),
      (vt = (...e) => {
        for (let t of e) if (t && typeof t == `string`) return t;
      }),
      (yt = ({ value: e, children: t }) => {
        let n = s(_),
          i = e ?? n.transition,
          a = r(() => ({ ...n, transition: i }), [JSON.stringify(i)]);
        return /*#__PURE__*/ l(_.Provider, { value: a, children: t });
      }),
      (bt = {
        "Default - Monthly": `z_xWVLwlr`,
        "Default - Yearly": `Yp1Hkq3Sr`,
        "Popular - Monthly": `SfLuuITRK`,
        "Popular - Yearly": `P2AbFEoPj`,
      }),
      (xt = h.create(t)),
      (St = {
        "Outline - Mobile": `A0duPvBGZ`,
        "Outline White": `PQ0WKckqL`,
        "Primary - Mobile": `eZWJxuKbN`,
        Primary: `sdqZYQAlU`,
      }),
      (Ct = (e, t) => {
        let [n, r] = a(e),
          [i, o] = a(e);
        return t ? [e, t] : (e !== i && (r(e), o(e)), [n, r]);
      }),
      (wt = ({
        benefit1: e,
        benefit2: t,
        benefit3: n,
        benefit4: r,
        benefit5: i,
        buttonText: a,
        buttonVariant: o,
        description: s,
        height: c,
        id: l,
        link: u,
        newTab: d,
        planName: f,
        width: p,
        ...m
      }) => ({
        ...m,
        bT4Jr_JGT: t ?? m.bT4Jr_JGT ?? `Text`,
        ewIdoa58B: r ?? m.ewIdoa58B ?? `Text`,
        GiWOa6cnR: i ?? m.GiWOa6cnR ?? `Text`,
        KnquAyo2K: n ?? m.KnquAyo2K ?? `Text`,
        m4sda1zr9: f ?? m.m4sda1zr9 ?? `Starter`,
        SfG15QO89: St[o] ?? o ?? m.SfG15QO89 ?? `PQ0WKckqL`,
        variant: bt[m.variant] ?? m.variant ?? `z_xWVLwlr`,
        WhBicaX9E: u ?? m.WhBicaX9E,
        WkTqPR8Zv: d ?? m.WkTqPR8Zv ?? !1,
        X3CxiQZyP: s ?? m.X3CxiQZyP ?? `Subtitle`,
        X8fU5A6q5: e ?? m.X8fU5A6q5 ?? `Text`,
        ZoUlMNIrH: a ?? m.ZoUlMNIrH ?? `Get started`,
      })),
      (Tt = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (Et = /*#__PURE__*/ u(function (e, n) {
        let r = o(null),
          i = n ?? r,
          a = f(),
          { activeLocale: s, contentLocale: u, setLocale: d } = G(),
          p = R(),
          {
            style: m,
            className: g,
            layoutId: _,
            variant: v,
            m4sda1zr9: b,
            X3CxiQZyP: x,
            X8fU5A6q5: S,
            bT4Jr_JGT: C,
            KnquAyo2K: w,
            ewIdoa58B: D,
            GiWOa6cnR: O,
            SfG15QO89: A,
            ZoUlMNIrH: M,
            onZoUlMNIrHChange: N,
            WhBicaX9E: P,
            WkTqPR8Zv: F,
            onWkTqPR8ZvChange: I,
            ...L
          } = wt(e),
          [z, ee] = Ct(M, N),
          [te, V] = Ct(F, I),
          {
            baseVariant: H,
            classNames: ne,
            clearLoadingGesture: U,
            gestureHandlers: re,
            gestureVariant: W,
            isLoading: ie,
            setGestureState: ae,
            setVariant: oe,
            variants: K,
          } = E({
            cycleOrder: pt,
            defaultVariant: `z_xWVLwlr`,
            ref: i,
            variant: v,
            variantClassNames: ht,
          }),
          q = Tt(e, K),
          J = k(mt, pe, qe, _e, se),
          ce = () => !![`SfLuuITRK`, `P2AbFEoPj`].includes(H),
          le = _t(x),
          ue = _t(S),
          de = _t(C),
          me = _t(w),
          he = _t(D),
          ge = _t(O);
        return /*#__PURE__*/ l(y, {
          id: _ ?? a,
          children: /*#__PURE__*/ l(xt, {
            animate: K,
            initial: !1,
            children: /*#__PURE__*/ l(yt, {
              value: gt,
              children: /*#__PURE__*/ c(h.div, {
                ...L,
                ...re,
                className: k(J, `framer-12o2sp2`, g, ne),
                "data-border": !0,
                "data-framer-name": `Default - Monthly`,
                layoutDependency: q,
                layoutId: `z_xWVLwlr`,
                ref: i,
                style: {
                  "--border-bottom-width": `1px`,
                  "--border-color": `var(--token-891636ab-fba1-4e2b-b7de-942af9e88b66, rgba(255, 255, 255, 0.03))`,
                  "--border-left-width": `1px`,
                  "--border-right-width": `1px`,
                  "--border-style": `solid`,
                  "--border-top-width": `1px`,
                  backgroundColor: `var(--token-8c339a8e-efec-400b-a87f-40a292101076, rgb(14, 19, 29))`,
                  borderBottomLeftRadius: 16,
                  borderBottomRightRadius: 16,
                  borderTopLeftRadius: 16,
                  borderTopRightRadius: 16,
                  ...m,
                },
                variants: {
                  P2AbFEoPj: {
                    backgroundColor: `var(--token-dc4f0308-0071-46a7-8845-1ba146977b2b, rgb(18, 25, 38))`,
                  },
                  SfLuuITRK: {
                    backgroundColor: `var(--token-dc4f0308-0071-46a7-8845-1ba146977b2b, rgb(18, 25, 38))`,
                  },
                },
                ...ct(
                  {
                    P2AbFEoPj: { "data-framer-name": `Popular - Yearly` },
                    SfLuuITRK: { "data-framer-name": `Popular - Monthly` },
                    Yp1Hkq3Sr: { "data-framer-name": `Default - Yearly` },
                  },
                  H,
                  W
                ),
                children: [
                  /*#__PURE__*/ c(h.div, {
                    className: `framer-pgolkk`,
                    "data-framer-name": `Heading`,
                    layoutDependency: q,
                    layoutId: `OpMmPKLd9`,
                    children: [
                      /*#__PURE__*/ c(h.div, {
                        className: `framer-89z1xe`,
                        "data-framer-name": `Pricing Title`,
                        layoutDependency: q,
                        layoutId: `T6Hbtu53B`,
                        children: [
                          /*#__PURE__*/ l(T, {
                            __fromCanvasComponent: !0,
                            children: /*#__PURE__*/ l(t, {
                              children: /*#__PURE__*/ l(h.h3, {
                                className: `framer-styles-preset-19n25u9`,
                                "data-styles-preset": `qtCKPWAzU`,
                                dir: `auto`,
                                children: `Starter`,
                              }),
                            }),
                            className: `framer-113m16w`,
                            "data-framer-name": `Starter`,
                            fonts: [`Inter`],
                            layoutDependency: q,
                            layoutId: `OctjmkQyh`,
                            style: { "--framer-paragraph-spacing": `0px` },
                            text: b,
                            verticalAlignment: `top`,
                            withExternalLayout: !0,
                          }),
                          ce() &&
                            /*#__PURE__*/ l(h.div, {
                              className: `framer-6gp1dv`,
                              "data-border": !0,
                              "data-framer-name": `Tag`,
                              layoutDependency: q,
                              layoutId: `VYav8eFXt`,
                              style: {
                                "--border-bottom-width": `1px`,
                                "--border-color": `var(--token-891636ab-fba1-4e2b-b7de-942af9e88b66, rgba(255, 255, 255, 0.05))`,
                                "--border-left-width": `1px`,
                                "--border-right-width": `1px`,
                                "--border-style": `solid`,
                                "--border-top-width": `1px`,
                                backgroundColor: `var(--token-891636ab-fba1-4e2b-b7de-942af9e88b66, rgba(255, 255, 255, 0.05))`,
                                borderBottomLeftRadius: 6,
                                borderBottomRightRadius: 6,
                                borderTopLeftRadius: 6,
                                borderTopRightRadius: 6,
                              },
                              children: /*#__PURE__*/ l(T, {
                                __fromCanvasComponent: !0,
                                children: /*#__PURE__*/ l(t, {
                                  children: /*#__PURE__*/ l(h.p, {
                                    className: `framer-styles-preset-1acdznr`,
                                    "data-styles-preset": `v4n9EFKEE`,
                                    dir: `auto`,
                                    children: `POPULAR`,
                                  }),
                                }),
                                className: `framer-9zt7za`,
                                "data-framer-name": `POPULAR`,
                                fonts: [`Inter`],
                                layoutDependency: q,
                                layoutId: `ifkDqIUG8`,
                                style: { "--framer-paragraph-spacing": `0px` },
                                verticalAlignment: `top`,
                                withExternalLayout: !0,
                              }),
                            }),
                        ],
                      }),
                      /*#__PURE__*/ c(h.div, {
                        className: `framer-1lzyu5q`,
                        "data-framer-name": `Main info`,
                        layoutDependency: q,
                        layoutId: `dmsNYoUiJ`,
                        children: [
                          /*#__PURE__*/ c(h.div, {
                            className: `framer-ukxkb2`,
                            "data-framer-name": `Pricing`,
                            layoutDependency: q,
                            layoutId: `ULU2VqUJd`,
                            children: [
                              /*#__PURE__*/ l(B, {
                                children: /*#__PURE__*/ l(j, {
                                  className: `framer-ocln2y-container`,
                                  isAuthoredByUser: !0,
                                  isModuleExternal: !0,
                                  layoutDependency: q,
                                  layoutId: `Gf5141k3_-container`,
                                  nodeId: `Gf5141k3_`,
                                  rendersWithMotion: !0,
                                  scopeId: `PH1QV7ntJ`,
                                  children: /*#__PURE__*/ l(ze, {
                                    animation: {
                                      delay: 0,
                                      playing: !0,
                                      replay: !0,
                                      start: `top`,
                                      transition: {
                                        delay: 0,
                                        duration: 3,
                                        ease: [0.1085438829787234, 0.8664810505319149, 0.56, 1],
                                        type: `tween`,
                                      },
                                      trigger: `appear`,
                                    },
                                    color: `rgb(255, 255, 255)`,
                                    end: `3,100`,
                                    font: {
                                      fontFamily: `"Onest", "Onest Placeholder", sans-serif`,
                                      fontSize: `48px`,
                                      fontStyle: `normal`,
                                      fontWeight: 400,
                                      letterSpacing: `-0.04em`,
                                      lineHeight: `1.05em`,
                                    },
                                    height: `100%`,
                                    id: `Gf5141k3_`,
                                    layoutId: `Gf5141k3_`,
                                    lines: 1,
                                    mode: `variants`,
                                    prefix: `$`,
                                    start: `1,000`,
                                    suffix: ``,
                                    tabular: !0,
                                    tag: `p`,
                                    transform: `none`,
                                    transition: {
                                      bounce: 0.2,
                                      delay: 0,
                                      duration: 1.2,
                                      type: `spring`,
                                    },
                                    truncate: !1,
                                    userSelect: !1,
                                    value: `0`,
                                    width: `100%`,
                                    wrap: `auto`,
                                  }),
                                }),
                              }),
                              /*#__PURE__*/ l(h.div, {
                                className: `framer-1l5cbz5`,
                                "data-framer-name": `Month`,
                                layoutDependency: q,
                                layoutId: `HhfgW1cKR`,
                                children: /*#__PURE__*/ l(T, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ l(t, {
                                    children: /*#__PURE__*/ l(h.p, {
                                      className: `framer-styles-preset-tikebb`,
                                      "data-styles-preset": `udeOexs7K`,
                                      dir: `auto`,
                                      children: `user/mo`,
                                    }),
                                  }),
                                  className: `framer-o6zu43`,
                                  "data-framer-name": `/month`,
                                  fonts: [`Inter`],
                                  layoutDependency: q,
                                  layoutId: `Xh21vuigk`,
                                  style: { "--framer-paragraph-spacing": `0px` },
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                              }),
                            ],
                          }),
                          le !== !1 &&
                            /*#__PURE__*/ l(T, {
                              __fromCanvasComponent: !0,
                              children: /*#__PURE__*/ l(t, {
                                children: /*#__PURE__*/ l(h.p, {
                                  className: `framer-styles-preset-o2x06q`,
                                  "data-styles-preset": `pWARBbc57`,
                                  dir: `auto`,
                                  children: `Subtitle`,
                                }),
                              }),
                              className: `framer-1kza1i5`,
                              "data-framer-name": `Unlimited design requests for companies that need ongoing support in multiple fields of design.`,
                              fonts: [`Inter`],
                              layoutDependency: q,
                              layoutId: `BRdthtAQ1`,
                              style: { "--framer-paragraph-spacing": `0px` },
                              text: x,
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                            }),
                        ],
                      }),
                    ],
                  }),
                  /*#__PURE__*/ l(B, {
                    height: 44,
                    width: `calc(${p?.width || `100vw`} - 64px)`,
                    y: (p?.y || 0) + 263.4,
                    children: /*#__PURE__*/ l(j, {
                      className: `framer-13ivo76-container`,
                      layoutDependency: q,
                      layoutId: `x3aHW0f_c-container`,
                      nodeId: `x3aHW0f_c`,
                      rendersWithMotion: !0,
                      scopeId: `PH1QV7ntJ`,
                      children: /*#__PURE__*/ l(fe, {
                        El9F8HrxX: te,
                        gQthYzA39: P,
                        height: `100%`,
                        id: `x3aHW0f_c`,
                        jMQ3m6yRn: z,
                        layoutId: `x3aHW0f_c`,
                        onEl9F8HrxXChange: V,
                        onjMQ3m6yRnChange: ee,
                        style: { height: `100%`, width: `100%` },
                        variant: vt(A),
                        width: `100%`,
                      }),
                    }),
                  }),
                  /*#__PURE__*/ c(h.div, {
                    className: `framer-3nk9n5`,
                    "data-framer-name": `Checklist`,
                    layoutDependency: q,
                    layoutId: `G8QSUZ4L5`,
                    children: [
                      ue !== !1 &&
                        /*#__PURE__*/ c(h.div, {
                          className: `framer-1ct7e12`,
                          "data-framer-name": `List`,
                          layoutDependency: q,
                          layoutId: `DNarHwkd6`,
                          children: [
                            /*#__PURE__*/ l(Y, {
                              animated: !0,
                              className: `framer-xafile`,
                              layoutDependency: q,
                              layoutId: `riN1KqcEE`,
                              style: {
                                "--1ww558a": 1.5,
                                "--4rxgx6": `var(--token-7a4abf4f-f022-4317-96d1-4d64f8c7d124, rgb(153, 160, 176))`,
                              },
                            }),
                            /*#__PURE__*/ l(T, {
                              __fromCanvasComponent: !0,
                              children: /*#__PURE__*/ l(t, {
                                children: /*#__PURE__*/ l(h.p, {
                                  className: `framer-styles-preset-o2x06q`,
                                  "data-styles-preset": `pWARBbc57`,
                                  dir: `auto`,
                                  children: `Text`,
                                }),
                              }),
                              className: `framer-1g3g2l9`,
                              "data-framer-name": `1 active project at a time`,
                              fonts: [`Inter`],
                              layoutDependency: q,
                              layoutId: `BgOGNERl2`,
                              style: { "--framer-paragraph-spacing": `0px` },
                              text: S,
                              variants: {
                                P2AbFEoPj: {
                                  "--extracted-r6o4lv": `var(--token-1ef9e3a0-a7df-44ca-bec3-2c6070b20405, rgb(250, 250, 250))`,
                                },
                                SfLuuITRK: {
                                  "--extracted-r6o4lv": `var(--token-1ef9e3a0-a7df-44ca-bec3-2c6070b20405, rgb(250, 250, 250))`,
                                },
                              },
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                              ...ct(
                                {
                                  P2AbFEoPj: {
                                    children: /*#__PURE__*/ l(t, {
                                      children: /*#__PURE__*/ l(h.p, {
                                        className: `framer-styles-preset-o2x06q`,
                                        "data-styles-preset": `pWARBbc57`,
                                        dir: `auto`,
                                        style: {
                                          "--framer-text-color": `var(--extracted-r6o4lv, var(--token-1ef9e3a0-a7df-44ca-bec3-2c6070b20405, rgb(250, 250, 250)))`,
                                        },
                                        children: `Text`,
                                      }),
                                    }),
                                  },
                                  SfLuuITRK: {
                                    children: /*#__PURE__*/ l(t, {
                                      children: /*#__PURE__*/ l(h.p, {
                                        className: `framer-styles-preset-o2x06q`,
                                        "data-styles-preset": `pWARBbc57`,
                                        dir: `auto`,
                                        style: {
                                          "--framer-text-color": `var(--extracted-r6o4lv, var(--token-1ef9e3a0-a7df-44ca-bec3-2c6070b20405, rgb(250, 250, 250)))`,
                                        },
                                        children: `Text`,
                                      }),
                                    }),
                                  },
                                },
                                H,
                                W
                              ),
                            }),
                          ],
                        }),
                      de !== !1 &&
                        /*#__PURE__*/ c(h.div, {
                          className: `framer-7lfzrp`,
                          "data-framer-name": `List`,
                          layoutDependency: q,
                          layoutId: `lSemR7kkk`,
                          children: [
                            /*#__PURE__*/ l(Y, {
                              animated: !0,
                              className: `framer-lrc5v6`,
                              layoutDependency: q,
                              layoutId: `ERyrhCTpz`,
                              style: {
                                "--1ww558a": 1.5,
                                "--4rxgx6": `var(--token-7a4abf4f-f022-4317-96d1-4d64f8c7d124, rgb(153, 160, 176))`,
                              },
                            }),
                            /*#__PURE__*/ l(T, {
                              __fromCanvasComponent: !0,
                              children: /*#__PURE__*/ l(t, {
                                children: /*#__PURE__*/ l(h.p, {
                                  className: `framer-styles-preset-o2x06q`,
                                  "data-styles-preset": `pWARBbc57`,
                                  dir: `auto`,
                                  children: `Text`,
                                }),
                              }),
                              className: `framer-3uzvra`,
                              "data-framer-name": `1 active project at a time`,
                              fonts: [`Inter`],
                              layoutDependency: q,
                              layoutId: `kIp1mECU0`,
                              style: { "--framer-paragraph-spacing": `0px` },
                              text: C,
                              variants: {
                                P2AbFEoPj: {
                                  "--extracted-r6o4lv": `var(--token-1ef9e3a0-a7df-44ca-bec3-2c6070b20405, rgb(250, 250, 250))`,
                                },
                                SfLuuITRK: {
                                  "--extracted-r6o4lv": `var(--token-1ef9e3a0-a7df-44ca-bec3-2c6070b20405, rgb(250, 250, 250))`,
                                },
                              },
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                              ...ct(
                                {
                                  P2AbFEoPj: {
                                    children: /*#__PURE__*/ l(t, {
                                      children: /*#__PURE__*/ l(h.p, {
                                        className: `framer-styles-preset-o2x06q`,
                                        "data-styles-preset": `pWARBbc57`,
                                        dir: `auto`,
                                        style: {
                                          "--framer-text-color": `var(--extracted-r6o4lv, var(--token-1ef9e3a0-a7df-44ca-bec3-2c6070b20405, rgb(250, 250, 250)))`,
                                        },
                                        children: `Text`,
                                      }),
                                    }),
                                  },
                                  SfLuuITRK: {
                                    children: /*#__PURE__*/ l(t, {
                                      children: /*#__PURE__*/ l(h.p, {
                                        className: `framer-styles-preset-o2x06q`,
                                        "data-styles-preset": `pWARBbc57`,
                                        dir: `auto`,
                                        style: {
                                          "--framer-text-color": `var(--extracted-r6o4lv, var(--token-1ef9e3a0-a7df-44ca-bec3-2c6070b20405, rgb(250, 250, 250)))`,
                                        },
                                        children: `Text`,
                                      }),
                                    }),
                                  },
                                },
                                H,
                                W
                              ),
                            }),
                          ],
                        }),
                      me !== !1 &&
                        /*#__PURE__*/ c(h.div, {
                          className: `framer-jt56da`,
                          "data-framer-name": `List`,
                          layoutDependency: q,
                          layoutId: `qWtxR1iBE`,
                          children: [
                            /*#__PURE__*/ l(Y, {
                              animated: !0,
                              className: `framer-1dmhjbs`,
                              layoutDependency: q,
                              layoutId: `IiszGoRbC`,
                              style: {
                                "--1ww558a": 1.5,
                                "--4rxgx6": `var(--token-7a4abf4f-f022-4317-96d1-4d64f8c7d124, rgb(153, 160, 176))`,
                              },
                            }),
                            /*#__PURE__*/ l(T, {
                              __fromCanvasComponent: !0,
                              children: /*#__PURE__*/ l(t, {
                                children: /*#__PURE__*/ l(h.p, {
                                  className: `framer-styles-preset-o2x06q`,
                                  "data-styles-preset": `pWARBbc57`,
                                  dir: `auto`,
                                  children: `Text`,
                                }),
                              }),
                              className: `framer-u6cxiq`,
                              "data-framer-name": `1 active project at a time`,
                              fonts: [`Inter`],
                              layoutDependency: q,
                              layoutId: `t61KDJVdd`,
                              style: { "--framer-paragraph-spacing": `0px` },
                              text: w,
                              variants: {
                                P2AbFEoPj: {
                                  "--extracted-r6o4lv": `var(--token-1ef9e3a0-a7df-44ca-bec3-2c6070b20405, rgb(250, 250, 250))`,
                                },
                                SfLuuITRK: {
                                  "--extracted-r6o4lv": `var(--token-1ef9e3a0-a7df-44ca-bec3-2c6070b20405, rgb(250, 250, 250))`,
                                },
                              },
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                              ...ct(
                                {
                                  P2AbFEoPj: {
                                    children: /*#__PURE__*/ l(t, {
                                      children: /*#__PURE__*/ l(h.p, {
                                        className: `framer-styles-preset-o2x06q`,
                                        "data-styles-preset": `pWARBbc57`,
                                        dir: `auto`,
                                        style: {
                                          "--framer-text-color": `var(--extracted-r6o4lv, var(--token-1ef9e3a0-a7df-44ca-bec3-2c6070b20405, rgb(250, 250, 250)))`,
                                        },
                                        children: `Text`,
                                      }),
                                    }),
                                  },
                                  SfLuuITRK: {
                                    children: /*#__PURE__*/ l(t, {
                                      children: /*#__PURE__*/ l(h.p, {
                                        className: `framer-styles-preset-o2x06q`,
                                        "data-styles-preset": `pWARBbc57`,
                                        dir: `auto`,
                                        style: {
                                          "--framer-text-color": `var(--extracted-r6o4lv, var(--token-1ef9e3a0-a7df-44ca-bec3-2c6070b20405, rgb(250, 250, 250)))`,
                                        },
                                        children: `Text`,
                                      }),
                                    }),
                                  },
                                },
                                H,
                                W
                              ),
                            }),
                          ],
                        }),
                      he !== !1 &&
                        /*#__PURE__*/ c(h.div, {
                          className: `framer-1kx4gfg`,
                          "data-framer-name": `List`,
                          layoutDependency: q,
                          layoutId: `o1mXGJ6zK`,
                          children: [
                            /*#__PURE__*/ l(Y, {
                              animated: !0,
                              className: `framer-fxzgqg`,
                              layoutDependency: q,
                              layoutId: `ywt7J7hYk`,
                              style: {
                                "--1ww558a": 1.5,
                                "--4rxgx6": `var(--token-7a4abf4f-f022-4317-96d1-4d64f8c7d124, rgb(153, 160, 176))`,
                              },
                            }),
                            /*#__PURE__*/ l(T, {
                              __fromCanvasComponent: !0,
                              children: /*#__PURE__*/ l(t, {
                                children: /*#__PURE__*/ l(h.p, {
                                  className: `framer-styles-preset-o2x06q`,
                                  "data-styles-preset": `pWARBbc57`,
                                  dir: `auto`,
                                  children: `Text`,
                                }),
                              }),
                              className: `framer-z9e9u2`,
                              "data-framer-name": `1 active project at a time`,
                              fonts: [`Inter`],
                              layoutDependency: q,
                              layoutId: `nBFb_GXEU`,
                              style: { "--framer-paragraph-spacing": `0px` },
                              text: D,
                              variants: {
                                P2AbFEoPj: {
                                  "--extracted-r6o4lv": `var(--token-1ef9e3a0-a7df-44ca-bec3-2c6070b20405, rgb(250, 250, 250))`,
                                },
                                SfLuuITRK: {
                                  "--extracted-r6o4lv": `var(--token-1ef9e3a0-a7df-44ca-bec3-2c6070b20405, rgb(250, 250, 250))`,
                                },
                              },
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                              ...ct(
                                {
                                  P2AbFEoPj: {
                                    children: /*#__PURE__*/ l(t, {
                                      children: /*#__PURE__*/ l(h.p, {
                                        className: `framer-styles-preset-o2x06q`,
                                        "data-styles-preset": `pWARBbc57`,
                                        dir: `auto`,
                                        style: {
                                          "--framer-text-color": `var(--extracted-r6o4lv, var(--token-1ef9e3a0-a7df-44ca-bec3-2c6070b20405, rgb(250, 250, 250)))`,
                                        },
                                        children: `Text`,
                                      }),
                                    }),
                                  },
                                  SfLuuITRK: {
                                    children: /*#__PURE__*/ l(t, {
                                      children: /*#__PURE__*/ l(h.p, {
                                        className: `framer-styles-preset-o2x06q`,
                                        "data-styles-preset": `pWARBbc57`,
                                        dir: `auto`,
                                        style: {
                                          "--framer-text-color": `var(--extracted-r6o4lv, var(--token-1ef9e3a0-a7df-44ca-bec3-2c6070b20405, rgb(250, 250, 250)))`,
                                        },
                                        children: `Text`,
                                      }),
                                    }),
                                  },
                                },
                                H,
                                W
                              ),
                            }),
                          ],
                        }),
                      ge !== !1 &&
                        /*#__PURE__*/ c(h.div, {
                          className: `framer-1l0crp4`,
                          "data-framer-name": `List`,
                          layoutDependency: q,
                          layoutId: `WlPl73pUM`,
                          children: [
                            /*#__PURE__*/ l(Y, {
                              animated: !0,
                              className: `framer-s0lws0`,
                              layoutDependency: q,
                              layoutId: `fZMopy_Iz`,
                              style: {
                                "--1ww558a": 1.5,
                                "--4rxgx6": `var(--token-7a4abf4f-f022-4317-96d1-4d64f8c7d124, rgb(153, 160, 176))`,
                              },
                            }),
                            /*#__PURE__*/ l(T, {
                              __fromCanvasComponent: !0,
                              children: /*#__PURE__*/ l(t, {
                                children: /*#__PURE__*/ l(h.p, {
                                  className: `framer-styles-preset-o2x06q`,
                                  "data-styles-preset": `pWARBbc57`,
                                  dir: `auto`,
                                  children: `Text`,
                                }),
                              }),
                              className: `framer-1b24383`,
                              "data-framer-name": `1 active project at a time`,
                              fonts: [`Inter`],
                              layoutDependency: q,
                              layoutId: `UMfjGGw_Z`,
                              style: { "--framer-paragraph-spacing": `0px` },
                              text: O,
                              variants: {
                                P2AbFEoPj: {
                                  "--extracted-r6o4lv": `var(--token-1ef9e3a0-a7df-44ca-bec3-2c6070b20405, rgb(250, 250, 250))`,
                                },
                                SfLuuITRK: {
                                  "--extracted-r6o4lv": `var(--token-1ef9e3a0-a7df-44ca-bec3-2c6070b20405, rgb(250, 250, 250))`,
                                },
                              },
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                              ...ct(
                                {
                                  P2AbFEoPj: {
                                    children: /*#__PURE__*/ l(t, {
                                      children: /*#__PURE__*/ l(h.p, {
                                        className: `framer-styles-preset-o2x06q`,
                                        "data-styles-preset": `pWARBbc57`,
                                        dir: `auto`,
                                        style: {
                                          "--framer-text-color": `var(--extracted-r6o4lv, var(--token-1ef9e3a0-a7df-44ca-bec3-2c6070b20405, rgb(250, 250, 250)))`,
                                        },
                                        children: `Text`,
                                      }),
                                    }),
                                  },
                                  SfLuuITRK: {
                                    children: /*#__PURE__*/ l(t, {
                                      children: /*#__PURE__*/ l(h.p, {
                                        className: `framer-styles-preset-o2x06q`,
                                        "data-styles-preset": `pWARBbc57`,
                                        dir: `auto`,
                                        style: {
                                          "--framer-text-color": `var(--extracted-r6o4lv, var(--token-1ef9e3a0-a7df-44ca-bec3-2c6070b20405, rgb(250, 250, 250)))`,
                                        },
                                        children: `Text`,
                                      }),
                                    }),
                                  },
                                },
                                H,
                                W
                              ),
                            }),
                          ],
                        }),
                    ],
                  }),
                ],
              }),
            }),
          }),
        });
      })),
      (Dt = [
        `.framer-pbuv1.framer-1mezh97, .framer-pbuv1 .framer-1mezh97 { display: block; }`,
        `.framer-pbuv1.framer-12o2sp2 { align-content: center; align-items: center; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: flex-start; overflow: hidden; padding: 32px; position: relative; width: 328px; will-change: var(--framer-will-change-override, transform); }`,
        `.framer-pbuv1 .framer-pgolkk { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 16px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
        `.framer-pbuv1 .framer-89z1xe { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; height: min-content; justify-content: space-between; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
        `.framer-pbuv1 .framer-113m16w, .framer-pbuv1 .framer-1g3g2l9, .framer-pbuv1 .framer-3uzvra, .framer-pbuv1 .framer-u6cxiq, .framer-pbuv1 .framer-z9e9u2, .framer-pbuv1 .framer-1b24383 { flex: 1 0 0px; height: auto; position: relative; white-space: pre-wrap; width: 1px; word-break: break-word; word-wrap: break-word; }`,
        `.framer-pbuv1 .framer-6gp1dv { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: visible; padding: 5px 10px 4px 10px; position: relative; width: min-content; z-index: 1; }`,
        `.framer-pbuv1 .framer-9zt7za, .framer-pbuv1 .framer-o6zu43 { flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
        `.framer-pbuv1 .framer-1lzyu5q { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 12px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
        `.framer-pbuv1 .framer-ukxkb2 { align-content: flex-end; align-items: flex-end; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 6px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: min-content; }`,
        `.framer-pbuv1 .framer-ocln2y-container { flex: none; height: auto; position: relative; width: auto; }`,
        `.framer-pbuv1 .framer-1l5cbz5 { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: flex-start; overflow: hidden; padding: 0px 0px 6px 0px; position: relative; width: min-content; }`,
        `.framer-pbuv1 .framer-1kza1i5 { flex: none; height: auto; max-width: 90%; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-pbuv1 .framer-13ivo76-container { flex: none; height: 44px; position: relative; width: 100%; }`,
        `.framer-pbuv1 .framer-3nk9n5 { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
        `.framer-pbuv1 .framer-1ct7e12, .framer-pbuv1 .framer-7lfzrp, .framer-pbuv1 .framer-jt56da, .framer-pbuv1 .framer-1kx4gfg, .framer-pbuv1 .framer-1l0crp4 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 8px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
        `.framer-pbuv1 .framer-xafile, .framer-pbuv1 .framer-lrc5v6, .framer-pbuv1 .framer-1dmhjbs, .framer-pbuv1 .framer-fxzgqg, .framer-pbuv1 .framer-s0lws0 { aspect-ratio: 1 / 1; flex: none; height: auto; position: relative; width: 16px; }`,
        ...le,
        ...Ke,
        ...he,
        ...q,
        `.framer-pbuv1[data-border="true"]::after, .framer-pbuv1 [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; corner-shape: inherit; pointer-events: none; }`,
      ]),
      (X = w(Et, Dt, `framer-pbuv1`)),
      (X.displayName = `Pricing Card`),
      (X.defaultProps = { height: 450, width: 328 }),
      x(X, {
        variant: {
          options: [`z_xWVLwlr`, `Yp1Hkq3Sr`, `SfLuuITRK`, `P2AbFEoPj`],
          optionTitles: [
            `Default - Monthly`,
            `Default - Yearly`,
            `Popular - Monthly`,
            `Popular - Yearly`,
          ],
          title: `Variant`,
          type: U.Enum,
        },
        m4sda1zr9: {
          defaultValue: `Starter`,
          description: ``,
          displayTextArea: !1,
          placeholder: ``,
          title: `Plan Name`,
          type: U.String,
        },
        onm4sda1zr9Change: { changes: `m4sda1zr9`, type: U.ChangeHandler },
        X3CxiQZyP: {
          defaultValue: `Subtitle`,
          displayTextArea: !0,
          placeholder: ``,
          title: `Description`,
          type: U.String,
        },
        onX3CxiQZyPChange: { changes: `X3CxiQZyP`, type: U.ChangeHandler },
        X8fU5A6q5: {
          defaultValue: `Text`,
          displayTextArea: !1,
          title: `Benefit 1`,
          type: U.String,
        },
        onX8fU5A6q5Change: { changes: `X8fU5A6q5`, type: U.ChangeHandler },
        bT4Jr_JGT: {
          defaultValue: `Text`,
          displayTextArea: !1,
          title: `Benefit 2`,
          type: U.String,
        },
        onbT4Jr_JGTChange: { changes: `bT4Jr_JGT`, type: U.ChangeHandler },
        KnquAyo2K: {
          defaultValue: `Text`,
          displayTextArea: !1,
          title: `Benefit 3`,
          type: U.String,
        },
        onKnquAyo2KChange: { changes: `KnquAyo2K`, type: U.ChangeHandler },
        ewIdoa58B: {
          defaultValue: `Text`,
          displayTextArea: !1,
          title: `Benefit 4`,
          type: U.String,
        },
        onewIdoa58BChange: { changes: `ewIdoa58B`, type: U.ChangeHandler },
        GiWOa6cnR: {
          defaultValue: `Text`,
          displayTextArea: !1,
          title: `Benefit 5`,
          type: U.String,
        },
        onGiWOa6cnRChange: { changes: `GiWOa6cnR`, type: U.ChangeHandler },
        SfG15QO89: ft?.variant && {
          ...ft.variant,
          defaultValue: `PQ0WKckqL`,
          description: void 0,
          hidden: void 0,
          optional: void 0,
          title: `Button Variant`,
        },
        onSfG15QO89Change: { changes: `SfG15QO89`, type: U.ChangeHandler },
        ZoUlMNIrH: {
          defaultValue: `Get started`,
          displayTextArea: !1,
          title: `Button Text`,
          type: U.String,
        },
        onZoUlMNIrHChange: { changes: `ZoUlMNIrH`, type: U.ChangeHandler },
        WhBicaX9E: { title: `Link`, type: U.Link },
        WkTqPR8Zv: { defaultValue: !1, title: `New Tab`, type: U.Boolean },
        onWkTqPR8ZvChange: { changes: `WkTqPR8Zv`, type: U.ChangeHandler },
      }),
      H(
        X,
        [
          {
            explicitInter: !0,
            fonts: [
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
                url: `../../assets/fonts/5vvr9Vy74if2I6bQbJvbw7SY1pQ.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
                url: `../../assets/fonts/EOr0mi4hNtlgWNn9if640EZzXCo.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+1F00-1FFF`,
                url: `../../assets/fonts/Y9k9QrlZAqio88Klkmbd8VoMQc.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0370-03FF`,
                url: `../../assets/fonts/OYrD2tBIBPvoJXiIHnLoOXnY9M.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
                url: `../../assets/fonts/JeYwfuaPfZHQhEG8U5gtPDZ7WQ.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
                url: `../../assets/fonts/GrgcKwrN6d3Uz8EwcLHZxwEfC4.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
                url: `../../assets/fonts/b6Y37FthZeALduNqHicBT6FutY.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Onest`,
                source: `google`,
                style: `normal`,
                uiFamilyName: `Onest`,
                url: `https://fonts.gstatic.com/s/onest/v11/gNMZW3F-SZuj7zOT0IfSjTS16cPh9R-ZtxFMQWXgSQ.woff2`,
                weight: `400`,
              },
            ],
          },
          ...lt,
          ...ut,
          ...dt,
          ...I(ue),
          ...I(Ge),
          ...I(ge),
          ...I(J),
        ],
        { supportsExplicitInterCodegen: !0 }
      ),
      (X.loader = { load: (e, t) => te([() => M(fe, {}, t)], t) }));
  }))();
}
function Z(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var kt, At, jt, Mt, Nt, Pt, Q, Ft, It, Lt, Rt, zt, Bt, Vt, Ht;
function Ut() {
  return (Ut = e(() => {
    (d(),
      O(),
      b(),
      i(),
      K(),
      Je(),
      st(),
      Ot(),
      (kt = S(ot)),
      (At = S(X)),
      (jt = [`yNhYspuFC`, `LH57TGy2f`, `BTLLn86Uj`, `VACgBQF1H`, `LPrLtEf8I`, `s9LJyQpzr`]),
      (Mt = `framer-BB3Jl`),
      (Nt = {
        BTLLn86Uj: `framer-v-o9zsw8`,
        LH57TGy2f: `framer-v-th1yki`,
        LPrLtEf8I: `framer-v-cvpbjv`,
        s9LJyQpzr: `framer-v-v67sbo`,
        VACgBQF1H: `framer-v-1tz6mm8`,
        yNhYspuFC: `framer-v-a70k5q`,
      }),
      (Pt = { bounce: 0.2, delay: 0, duration: 0.5, type: `spring` }),
      (Q = (...e) => {
        for (let t of e) if (t && typeof t == `string`) return t;
      }),
      (Ft = ({ value: e, children: t }) => {
        let n = s(_),
          i = e ?? n.transition,
          a = r(() => ({ ...n, transition: i }), [JSON.stringify(i)]);
        return /*#__PURE__*/ l(_.Provider, { value: a, children: t });
      }),
      (It = {
        "Desktop - Monthly": `yNhYspuFC`,
        "Desktop - Yearly": `LH57TGy2f`,
        "Mobile - Monthly": `LPrLtEf8I`,
        "Mobile - Yearly": `s9LJyQpzr`,
        "Tablet - Monthly": `BTLLn86Uj`,
        "Tablet - Yearly": `VACgBQF1H`,
      }),
      (Lt = h.create(t)),
      (Rt = ({ height: e, id: t, width: n, ...r }) => ({
        ...r,
        variant: It[r.variant] ?? r.variant ?? `yNhYspuFC`,
      })),
      (zt = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (Bt = /*#__PURE__*/ u(function (e, n) {
        let r = o(null),
          i = n ?? r,
          a = f(),
          { activeLocale: s, setLocale: u } = G(),
          d = R(),
          { style: p, className: m, layoutId: g, variant: _, ...v } = Rt(e),
          {
            baseVariant: b,
            classNames: x,
            clearLoadingGesture: S,
            gestureHandlers: C,
            gestureVariant: w,
            isLoading: D,
            setGestureState: O,
            setVariant: A,
            variants: M,
          } = E({
            cycleOrder: jt,
            defaultVariant: `yNhYspuFC`,
            ref: i,
            variant: _,
            variantClassNames: Nt,
          }),
          P = zt(e, M),
          { activeVariantCallback: F, delay: I } = W(b),
          L = F(async (...e) => {
            A(`LH57TGy2f`);
          }),
          z = F(async (...e) => {
            A(`yNhYspuFC`);
          }),
          ee = F(async (...e) => {
            A(`VACgBQF1H`);
          }),
          te = F(async (...e) => {
            A(`BTLLn86Uj`);
          }),
          V = F(async (...e) => {
            A(`s9LJyQpzr`);
          }),
          H = F(async (...e) => {
            A(`LPrLtEf8I`);
          }),
          ne = k(Mt, se, qe);
        return (
          ae(),
          /*#__PURE__*/ l(y, {
            id: g ?? a,
            children: /*#__PURE__*/ l(Lt, {
              animate: M,
              initial: !1,
              children: /*#__PURE__*/ l(Ft, {
                value: Pt,
                children: /*#__PURE__*/ c(h.div, {
                  ...v,
                  ...C,
                  className: k(ne, `framer-a70k5q`, m, x),
                  "data-framer-name": `Desktop - Monthly`,
                  layoutDependency: P,
                  layoutId: `yNhYspuFC`,
                  ref: i,
                  style: { ...p },
                  ...Z(
                    {
                      BTLLn86Uj: { "data-framer-name": `Tablet - Monthly` },
                      LH57TGy2f: { "data-framer-name": `Desktop - Yearly` },
                      LPrLtEf8I: { "data-framer-name": `Mobile - Monthly` },
                      s9LJyQpzr: { "data-framer-name": `Mobile - Yearly` },
                      VACgBQF1H: { "data-framer-name": `Tablet - Yearly` },
                    },
                    b,
                    w
                  ),
                  children: [
                    /*#__PURE__*/ l(h.div, {
                      className: `framer-eipgtd`,
                      "data-framer-name": `Top`,
                      layoutDependency: P,
                      layoutId: `K4bOehD2z`,
                      children: /*#__PURE__*/ l(h.div, {
                        className: `framer-221z46`,
                        "data-framer-name": `Switch`,
                        layoutDependency: P,
                        layoutId: `bNzHfsk2J`,
                        children: /*#__PURE__*/ c(h.div, {
                          className: `framer-1fpd89s`,
                          "data-framer-name": `Pricing/Switch subscription`,
                          "data-highlight": !0,
                          layoutDependency: P,
                          layoutId: `efij6YZNL`,
                          onTap: L,
                          ...Z(
                            {
                              BTLLn86Uj: { onTap: ee },
                              LH57TGy2f: { onTap: z },
                              LPrLtEf8I: { onTap: V },
                              s9LJyQpzr: { onTap: H },
                              VACgBQF1H: { onTap: te },
                            },
                            b,
                            w
                          ),
                          children: [
                            /*#__PURE__*/ l(T, {
                              __fromCanvasComponent: !0,
                              children: /*#__PURE__*/ l(t, {
                                children: /*#__PURE__*/ l(h.p, {
                                  className: `framer-styles-preset-o2x06q`,
                                  "data-styles-preset": `pWARBbc57`,
                                  dir: `auto`,
                                  style: {
                                    "--framer-text-color": `var(--extracted-r6o4lv, var(--token-1ef9e3a0-a7df-44ca-bec3-2c6070b20405, rgb(250, 250, 250)))`,
                                  },
                                  children: `Monthly`,
                                }),
                              }),
                              className: `framer-qmyfg1`,
                              "data-framer-name": `Monthly`,
                              fonts: [`Inter`],
                              layoutDependency: P,
                              layoutId: `YOSvZLQ0q`,
                              style: {
                                "--extracted-r6o4lv": `var(--token-1ef9e3a0-a7df-44ca-bec3-2c6070b20405, rgb(250, 250, 250))`,
                                "--framer-paragraph-spacing": `0px`,
                              },
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                              ...Z(
                                {
                                  LH57TGy2f: {
                                    children: /*#__PURE__*/ l(t, {
                                      children: /*#__PURE__*/ l(h.p, {
                                        className: `framer-styles-preset-o2x06q`,
                                        "data-styles-preset": `pWARBbc57`,
                                        dir: `auto`,
                                        children: `Monthly`,
                                      }),
                                    }),
                                  },
                                  s9LJyQpzr: {
                                    children: /*#__PURE__*/ l(t, {
                                      children: /*#__PURE__*/ l(h.p, {
                                        className: `framer-styles-preset-o2x06q`,
                                        "data-styles-preset": `pWARBbc57`,
                                        dir: `auto`,
                                        children: `Monthly`,
                                      }),
                                    }),
                                  },
                                  VACgBQF1H: {
                                    children: /*#__PURE__*/ l(t, {
                                      children: /*#__PURE__*/ l(h.p, {
                                        className: `framer-styles-preset-o2x06q`,
                                        "data-styles-preset": `pWARBbc57`,
                                        dir: `auto`,
                                        children: `Monthly`,
                                      }),
                                    }),
                                  },
                                },
                                b,
                                w
                              ),
                            }),
                            /*#__PURE__*/ l(B, {
                              height: 28,
                              y:
                                (d?.y || 0) +
                                0 +
                                (((d?.height || 517) - 0 - 494) / 2 + 0 + 0) +
                                0 +
                                0 +
                                0 +
                                0 +
                                0,
                              ...Z(
                                {
                                  BTLLn86Uj: {
                                    y:
                                      (d?.y || 0) +
                                      0 +
                                      (((d?.height || 1053) - 0 - 960) / 2 + 0 + 0) +
                                      0 +
                                      0 +
                                      0 +
                                      0 +
                                      0,
                                  },
                                  LPrLtEf8I: {
                                    y:
                                      (d?.y || 0) +
                                      0 +
                                      (((d?.height || 1542) - 0 - 1426) / 2 + 0 + 0) +
                                      0 +
                                      0 +
                                      0 +
                                      0 +
                                      0,
                                  },
                                  s9LJyQpzr: {
                                    y:
                                      (d?.y || 0) +
                                      0 +
                                      (((d?.height || 1542) - 0 - 1426) / 2 + 0 + 0) +
                                      0 +
                                      0 +
                                      0 +
                                      0 +
                                      0,
                                  },
                                  VACgBQF1H: {
                                    y:
                                      (d?.y || 0) +
                                      0 +
                                      (((d?.height || 1053) - 0 - 960) / 2 + 0 + 0) +
                                      0 +
                                      0 +
                                      0 +
                                      0 +
                                      0,
                                  },
                                },
                                b,
                                w
                              ),
                              children: /*#__PURE__*/ l(j, {
                                className: `framer-bcdpd7-container`,
                                layoutDependency: P,
                                layoutId: `yfRFQwpep-container`,
                                nodeId: `yfRFQwpep`,
                                rendersWithMotion: !0,
                                scopeId: `gtVdSmxyt`,
                                children: /*#__PURE__*/ l(ot, {
                                  height: `100%`,
                                  id: `yfRFQwpep`,
                                  layoutId: `yfRFQwpep`,
                                  variant: Q(`DXxghU5Lj`),
                                  width: `100%`,
                                  ...Z(
                                    {
                                      LH57TGy2f: { variant: Q(`NNksHVIMz`) },
                                      s9LJyQpzr: { variant: Q(`NNksHVIMz`) },
                                      VACgBQF1H: { variant: Q(`NNksHVIMz`) },
                                    },
                                    b,
                                    w
                                  ),
                                }),
                              }),
                            }),
                            /*#__PURE__*/ c(h.div, {
                              className: `framer-bxk5as`,
                              "data-framer-name": `Monthly`,
                              layoutDependency: P,
                              layoutId: `l_1QuL3RF`,
                              children: [
                                /*#__PURE__*/ l(T, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ l(t, {
                                    children: /*#__PURE__*/ l(h.p, {
                                      className: `framer-styles-preset-o2x06q`,
                                      "data-styles-preset": `pWARBbc57`,
                                      dir: `auto`,
                                      style: {
                                        "--framer-text-color": `var(--extracted-r6o4lv, var(--token-7a4abf4f-f022-4317-96d1-4d64f8c7d124, rgb(153, 160, 176)))`,
                                      },
                                      children: `Yearly`,
                                    }),
                                  }),
                                  className: `framer-38eevl`,
                                  "data-framer-name": `Monthly`,
                                  fonts: [`Inter`],
                                  layoutDependency: P,
                                  layoutId: `eIgKPVkse`,
                                  style: {
                                    "--extracted-r6o4lv": `var(--token-7a4abf4f-f022-4317-96d1-4d64f8c7d124, rgb(153, 160, 176))`,
                                    "--framer-paragraph-spacing": `0px`,
                                  },
                                  variants: {
                                    LH57TGy2f: {
                                      "--extracted-r6o4lv": `var(--token-1ef9e3a0-a7df-44ca-bec3-2c6070b20405, rgb(255, 255, 255))`,
                                    },
                                    s9LJyQpzr: {
                                      "--extracted-r6o4lv": `var(--token-d2e3bc9a-15a4-4828-bd3c-44ef25339a7a, rgba(255, 255, 255, 0.55))`,
                                    },
                                    VACgBQF1H: {
                                      "--extracted-r6o4lv": `var(--token-d2e3bc9a-15a4-4828-bd3c-44ef25339a7a, rgba(255, 255, 255, 0.55))`,
                                    },
                                  },
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                  ...Z(
                                    {
                                      LH57TGy2f: {
                                        children: /*#__PURE__*/ l(t, {
                                          children: /*#__PURE__*/ l(h.p, {
                                            className: `framer-styles-preset-o2x06q`,
                                            "data-styles-preset": `pWARBbc57`,
                                            dir: `auto`,
                                            style: {
                                              "--framer-text-color": `var(--extracted-r6o4lv, var(--token-1ef9e3a0-a7df-44ca-bec3-2c6070b20405, rgb(255, 255, 255)))`,
                                            },
                                            children: `Yearly`,
                                          }),
                                        }),
                                      },
                                      s9LJyQpzr: {
                                        children: /*#__PURE__*/ l(t, {
                                          children: /*#__PURE__*/ l(h.p, {
                                            className: `framer-styles-preset-o2x06q`,
                                            "data-styles-preset": `pWARBbc57`,
                                            dir: `auto`,
                                            style: {
                                              "--framer-text-color": `var(--extracted-r6o4lv, var(--token-d2e3bc9a-15a4-4828-bd3c-44ef25339a7a, rgba(255, 255, 255, 0.55)))`,
                                            },
                                            children: `Yearly`,
                                          }),
                                        }),
                                      },
                                      VACgBQF1H: {
                                        children: /*#__PURE__*/ l(t, {
                                          children: /*#__PURE__*/ l(h.p, {
                                            className: `framer-styles-preset-o2x06q`,
                                            "data-styles-preset": `pWARBbc57`,
                                            dir: `auto`,
                                            style: {
                                              "--framer-text-color": `var(--extracted-r6o4lv, var(--token-d2e3bc9a-15a4-4828-bd3c-44ef25339a7a, rgba(255, 255, 255, 0.55)))`,
                                            },
                                            children: `Yearly`,
                                          }),
                                        }),
                                      },
                                    },
                                    b,
                                    w
                                  ),
                                }),
                                /*#__PURE__*/ l(h.div, {
                                  className: `framer-18wa1t7`,
                                  "data-border": !0,
                                  "data-framer-name": `Tag`,
                                  layoutDependency: P,
                                  layoutId: `gH6N5vRoN`,
                                  style: {
                                    "--border-bottom-width": `1px`,
                                    "--border-color": `var(--token-891636ab-fba1-4e2b-b7de-942af9e88b66, rgba(255, 255, 255, 0.05))`,
                                    "--border-left-width": `1px`,
                                    "--border-right-width": `1px`,
                                    "--border-style": `solid`,
                                    "--border-top-width": `1px`,
                                    backgroundColor: `var(--token-dc4f0308-0071-46a7-8845-1ba146977b2b, rgb(18, 25, 38))`,
                                    borderBottomLeftRadius: 6,
                                    borderBottomRightRadius: 6,
                                    borderTopLeftRadius: 6,
                                    borderTopRightRadius: 6,
                                  },
                                  children: /*#__PURE__*/ l(T, {
                                    __fromCanvasComponent: !0,
                                    children: /*#__PURE__*/ l(t, {
                                      children: /*#__PURE__*/ l(h.p, {
                                        className: `framer-styles-preset-1acdznr`,
                                        "data-styles-preset": `v4n9EFKEE`,
                                        dir: `auto`,
                                        style: {
                                          "--framer-text-color": `var(--extracted-r6o4lv, var(--token-7a4abf4f-f022-4317-96d1-4d64f8c7d124, rgb(153, 160, 176)))`,
                                        },
                                        children: `20% off`,
                                      }),
                                    }),
                                    className: `framer-p6bscl`,
                                    "data-framer-name": `POPULAR`,
                                    fonts: [`Inter`],
                                    layoutDependency: P,
                                    layoutId: `JygoGt8AX`,
                                    style: {
                                      "--extracted-r6o4lv": `var(--token-7a4abf4f-f022-4317-96d1-4d64f8c7d124, rgb(153, 160, 176))`,
                                      "--framer-paragraph-spacing": `0px`,
                                    },
                                    variants: {
                                      LH57TGy2f: {
                                        "--extracted-r6o4lv": `var(--token-1ef9e3a0-a7df-44ca-bec3-2c6070b20405, rgb(255, 255, 255))`,
                                      },
                                    },
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                    ...Z(
                                      {
                                        LH57TGy2f: {
                                          children: /*#__PURE__*/ l(t, {
                                            children: /*#__PURE__*/ l(h.p, {
                                              className: `framer-styles-preset-1acdznr`,
                                              "data-styles-preset": `v4n9EFKEE`,
                                              dir: `auto`,
                                              style: {
                                                "--framer-text-color": `var(--extracted-r6o4lv, var(--token-1ef9e3a0-a7df-44ca-bec3-2c6070b20405, rgb(255, 255, 255)))`,
                                              },
                                              children: `20% off`,
                                            }),
                                          }),
                                        },
                                      },
                                      b,
                                      w
                                    ),
                                  }),
                                }),
                              ],
                            }),
                          ],
                        }),
                      }),
                    }),
                    /*#__PURE__*/ c(h.div, {
                      className: `framer-anqpbs`,
                      "data-framer-name": `Center`,
                      layoutDependency: P,
                      layoutId: `H7CAJXXIX`,
                      children: [
                        /*#__PURE__*/ l(N, {
                          links: [
                            { href: { webPageId: `G9l6HTB3t` }, implicitPathVariables: void 0 },
                            { href: { webPageId: `G9l6HTB3t` }, implicitPathVariables: void 0 },
                            { href: { webPageId: `G9l6HTB3t` }, implicitPathVariables: void 0 },
                            { href: { webPageId: `G9l6HTB3t` }, implicitPathVariables: void 0 },
                            { href: { webPageId: `G9l6HTB3t` }, implicitPathVariables: void 0 },
                            { href: { webPageId: `G9l6HTB3t` }, implicitPathVariables: void 0 },
                          ],
                          children: (e) =>
                            /*#__PURE__*/ l(B, {
                              height: 450,
                              width: `max(max((${d?.width || `100vw`} - 32px) / 3, 1px), 338px)`,
                              y:
                                (d?.y || 0) +
                                0 +
                                (((d?.height || 517) - 0 - 494) / 2 + 28 + 16) +
                                0,
                              ...Z(
                                {
                                  BTLLn86Uj: {
                                    width: `max(max((${d?.width || `100vw`} - 16px) / 2, 50px), 270px)`,
                                    y:
                                      (d?.y || 0) +
                                      0 +
                                      (((d?.height || 1053) - 0 - 960) / 2 + 28 + 16) +
                                      0 +
                                      0,
                                  },
                                  LPrLtEf8I: {
                                    width: d?.width || `100vw`,
                                    y:
                                      (d?.y || 0) +
                                      0 +
                                      (((d?.height || 1542) - 0 - 1426) / 2 + 28 + 16) +
                                      0 +
                                      0,
                                  },
                                  s9LJyQpzr: {
                                    width: d?.width || `100vw`,
                                    y:
                                      (d?.y || 0) +
                                      0 +
                                      (((d?.height || 1542) - 0 - 1426) / 2 + 28 + 16) +
                                      0 +
                                      0,
                                  },
                                  VACgBQF1H: {
                                    width: `max(max((${d?.width || `100vw`} - 16px) / 2, 50px), 270px)`,
                                    y:
                                      (d?.y || 0) +
                                      0 +
                                      (((d?.height || 1053) - 0 - 960) / 2 + 28 + 16) +
                                      0 +
                                      0,
                                  },
                                },
                                b,
                                w
                              ),
                              children: /*#__PURE__*/ l(j, {
                                className: `framer-1fd7lxn-container`,
                                layoutDependency: P,
                                layoutId: `pjM8LVtiH-container`,
                                nodeId: `pjM8LVtiH`,
                                rendersWithMotion: !0,
                                scopeId: `gtVdSmxyt`,
                                children: /*#__PURE__*/ l(X, {
                                  bIg_NdRBG: 0,
                                  bT4Jr_JGT: `3 content formats`,
                                  ewIdoa58B: `Export to docs`,
                                  GiWOa6cnR: `Email support`,
                                  height: `100%`,
                                  id: `pjM8LVtiH`,
                                  KnquAyo2K: `Basic tone adjustment`,
                                  layoutId: `pjM8LVtiH`,
                                  m4sda1zr9: `Starter`,
                                  SfG15QO89: `PQ0WKckqL`,
                                  style: { width: `100%` },
                                  TIOov3a5z: 0,
                                  variant: Q(`z_xWVLwlr`),
                                  WhBicaX9E: e[0],
                                  width: `100%`,
                                  WkTqPR8Zv: !1,
                                  X3CxiQZyP: `Perfect for individuals who want to explore what AI can do.`,
                                  X8fU5A6q5: `30 drafts per month`,
                                  ZoUlMNIrH: `Get started`,
                                  ...Z(
                                    {
                                      BTLLn86Uj: { WhBicaX9E: e[2] },
                                      LH57TGy2f: { variant: Q(`Yp1Hkq3Sr`), WhBicaX9E: e[1] },
                                      LPrLtEf8I: { SfG15QO89: `A0duPvBGZ`, WhBicaX9E: e[4] },
                                      s9LJyQpzr: {
                                        SfG15QO89: `A0duPvBGZ`,
                                        variant: Q(`Yp1Hkq3Sr`),
                                        WhBicaX9E: e[5],
                                      },
                                      VACgBQF1H: { WhBicaX9E: e[3] },
                                    },
                                    b,
                                    w
                                  ),
                                }),
                              }),
                            }),
                        }),
                        /*#__PURE__*/ l(N, {
                          links: [
                            { href: { webPageId: `G9l6HTB3t` }, implicitPathVariables: void 0 },
                            { href: { webPageId: `G9l6HTB3t` }, implicitPathVariables: void 0 },
                            { href: { webPageId: `G9l6HTB3t` }, implicitPathVariables: void 0 },
                            { href: { webPageId: `G9l6HTB3t` }, implicitPathVariables: void 0 },
                            { href: { webPageId: `G9l6HTB3t` }, implicitPathVariables: void 0 },
                            { href: { webPageId: `G9l6HTB3t` }, implicitPathVariables: void 0 },
                          ],
                          children: (e) =>
                            /*#__PURE__*/ l(B, {
                              height: 450,
                              width: `max(max((${d?.width || `100vw`} - 32px) / 3, 1px), 338px)`,
                              y:
                                (d?.y || 0) +
                                0 +
                                (((d?.height || 517) - 0 - 494) / 2 + 28 + 16) +
                                0,
                              ...Z(
                                {
                                  BTLLn86Uj: {
                                    width: `max(max((${d?.width || `100vw`} - 16px) / 2, 50px), 270px)`,
                                    y:
                                      (d?.y || 0) +
                                      0 +
                                      (((d?.height || 1053) - 0 - 960) / 2 + 28 + 16) +
                                      0 +
                                      0,
                                  },
                                  LPrLtEf8I: {
                                    width: d?.width || `100vw`,
                                    y:
                                      (d?.y || 0) +
                                      0 +
                                      (((d?.height || 1542) - 0 - 1426) / 2 + 28 + 16) +
                                      0 +
                                      466,
                                  },
                                  s9LJyQpzr: {
                                    width: d?.width || `100vw`,
                                    y:
                                      (d?.y || 0) +
                                      0 +
                                      (((d?.height || 1542) - 0 - 1426) / 2 + 28 + 16) +
                                      0 +
                                      466,
                                  },
                                  VACgBQF1H: {
                                    width: `max(max((${d?.width || `100vw`} - 16px) / 2, 50px), 270px)`,
                                    y:
                                      (d?.y || 0) +
                                      0 +
                                      (((d?.height || 1053) - 0 - 960) / 2 + 28 + 16) +
                                      0 +
                                      0,
                                  },
                                },
                                b,
                                w
                              ),
                              children: /*#__PURE__*/ l(j, {
                                className: `framer-6livvg-container`,
                                layoutDependency: P,
                                layoutId: `DFcm3Cpv6-container`,
                                nodeId: `DFcm3Cpv6`,
                                rendersWithMotion: !0,
                                scopeId: `gtVdSmxyt`,
                                children: /*#__PURE__*/ l(X, {
                                  bIg_NdRBG: 19,
                                  bT4Jr_JGT: `All content formats`,
                                  ewIdoa58B: `SEO optimization`,
                                  GiWOa6cnR: `Priority support`,
                                  height: `100%`,
                                  id: `DFcm3Cpv6`,
                                  KnquAyo2K: `Brand voice training`,
                                  layoutId: `DFcm3Cpv6`,
                                  m4sda1zr9: `Pro`,
                                  SfG15QO89: `sdqZYQAlU`,
                                  style: { width: `100%` },
                                  TIOov3a5z: 15,
                                  variant: Q(`SfLuuITRK`),
                                  WhBicaX9E: e[0],
                                  width: `100%`,
                                  WkTqPR8Zv: !1,
                                  X3CxiQZyP: `For teams who need more output without adding more headcount.`,
                                  X8fU5A6q5: `Unlimited drafts`,
                                  ZoUlMNIrH: `Get started`,
                                  ...Z(
                                    {
                                      BTLLn86Uj: { WhBicaX9E: e[2] },
                                      LH57TGy2f: { variant: Q(`P2AbFEoPj`), WhBicaX9E: e[1] },
                                      LPrLtEf8I: { SfG15QO89: `eZWJxuKbN`, WhBicaX9E: e[4] },
                                      s9LJyQpzr: {
                                        SfG15QO89: `eZWJxuKbN`,
                                        variant: Q(`P2AbFEoPj`),
                                        WhBicaX9E: e[5],
                                      },
                                      VACgBQF1H: { variant: Q(`P2AbFEoPj`), WhBicaX9E: e[3] },
                                    },
                                    b,
                                    w
                                  ),
                                }),
                              }),
                            }),
                        }),
                        /*#__PURE__*/ l(N, {
                          links: [
                            { href: { webPageId: `G9l6HTB3t` }, implicitPathVariables: void 0 },
                            { href: { webPageId: `G9l6HTB3t` }, implicitPathVariables: void 0 },
                            { href: { webPageId: `G9l6HTB3t` }, implicitPathVariables: void 0 },
                            { href: { webPageId: `G9l6HTB3t` }, implicitPathVariables: void 0 },
                            { href: { webPageId: `G9l6HTB3t` }, implicitPathVariables: void 0 },
                            { href: { webPageId: `G9l6HTB3t` }, implicitPathVariables: void 0 },
                          ],
                          children: (e) =>
                            /*#__PURE__*/ l(B, {
                              height: 450,
                              width: `max(max((${d?.width || `100vw`} - 32px) / 3, 1px), 338px)`,
                              y:
                                (d?.y || 0) +
                                0 +
                                (((d?.height || 517) - 0 - 494) / 2 + 28 + 16) +
                                0,
                              ...Z(
                                {
                                  BTLLn86Uj: {
                                    width: `max(max((${d?.width || `100vw`} - 16px) / 2, 50px), 270px)`,
                                    y:
                                      (d?.y || 0) +
                                      0 +
                                      (((d?.height || 1053) - 0 - 960) / 2 + 28 + 16) +
                                      0 +
                                      466,
                                  },
                                  LPrLtEf8I: {
                                    width: d?.width || `100vw`,
                                    y:
                                      (d?.y || 0) +
                                      0 +
                                      (((d?.height || 1542) - 0 - 1426) / 2 + 28 + 16) +
                                      0 +
                                      932,
                                  },
                                  s9LJyQpzr: {
                                    width: d?.width || `100vw`,
                                    y:
                                      (d?.y || 0) +
                                      0 +
                                      (((d?.height || 1542) - 0 - 1426) / 2 + 28 + 16) +
                                      0 +
                                      932,
                                  },
                                  VACgBQF1H: {
                                    width: `max(max((${d?.width || `100vw`} - 16px) / 2, 50px), 270px)`,
                                    y:
                                      (d?.y || 0) +
                                      0 +
                                      (((d?.height || 1053) - 0 - 960) / 2 + 28 + 16) +
                                      0 +
                                      466,
                                  },
                                },
                                b,
                                w
                              ),
                              children: /*#__PURE__*/ l(j, {
                                className: `framer-1bzm1mr-container`,
                                layoutDependency: P,
                                layoutId: `ueE9AyeXW-container`,
                                nodeId: `ueE9AyeXW`,
                                rendersWithMotion: !0,
                                scopeId: `gtVdSmxyt`,
                                children: /*#__PURE__*/ l(X, {
                                  bIg_NdRBG: 29,
                                  bT4Jr_JGT: `Up to 15 members`,
                                  ewIdoa58B: `Team workspace`,
                                  GiWOa6cnR: `Dedicated support`,
                                  height: `100%`,
                                  id: `ueE9AyeXW`,
                                  KnquAyo2K: `Shared brand voice`,
                                  layoutId: `ueE9AyeXW`,
                                  m4sda1zr9: `Teams`,
                                  SfG15QO89: `PQ0WKckqL`,
                                  style: { width: `100%` },
                                  TIOov3a5z: 25,
                                  variant: Q(`z_xWVLwlr`),
                                  WhBicaX9E: e[0],
                                  width: `100%`,
                                  WkTqPR8Zv: !1,
                                  X3CxiQZyP: `For growing teams who need a scalable workflow at speed.`,
                                  X8fU5A6q5: `Everything in Pro`,
                                  ZoUlMNIrH: `Get started`,
                                  ...Z(
                                    {
                                      BTLLn86Uj: { WhBicaX9E: e[2] },
                                      LH57TGy2f: { variant: Q(`Yp1Hkq3Sr`), WhBicaX9E: e[1] },
                                      LPrLtEf8I: { SfG15QO89: `A0duPvBGZ`, WhBicaX9E: e[4] },
                                      s9LJyQpzr: {
                                        SfG15QO89: `A0duPvBGZ`,
                                        variant: Q(`Yp1Hkq3Sr`),
                                        WhBicaX9E: e[5],
                                      },
                                      VACgBQF1H: { variant: Q(`Yp1Hkq3Sr`), WhBicaX9E: e[3] },
                                    },
                                    b,
                                    w
                                  ),
                                }),
                              }),
                            }),
                        }),
                      ],
                    }),
                  ],
                }),
              }),
            }),
          })
        );
      })),
      (Vt = [
        `@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }`,
        `.framer-BB3Jl.framer-l6pvcr, .framer-BB3Jl .framer-l6pvcr { display: block; }`,
        `.framer-BB3Jl.framer-a70k5q { align-content: center; align-items: center; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 16px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: 1120px; }`,
        `.framer-BB3Jl .framer-eipgtd { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 5px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
        `.framer-BB3Jl .framer-221z46 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 12px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
        `.framer-BB3Jl .framer-1fpd89s { align-content: center; align-items: center; cursor: pointer; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 8px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: min-content; }`,
        `.framer-BB3Jl .framer-qmyfg1, .framer-BB3Jl .framer-38eevl, .framer-BB3Jl .framer-p6bscl { flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
        `.framer-BB3Jl .framer-bcdpd7-container { flex: none; height: auto; position: relative; width: auto; }`,
        `.framer-BB3Jl .framer-bxk5as { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: min-content; }`,
        `.framer-BB3Jl .framer-18wa1t7 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: visible; padding: 5px 10px 4px 10px; position: relative; width: min-content; z-index: 1; }`,
        `.framer-BB3Jl .framer-anqpbs { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 16px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
        `.framer-BB3Jl .framer-1fd7lxn-container, .framer-BB3Jl .framer-6livvg-container, .framer-BB3Jl .framer-1bzm1mr-container { flex: 1 0 0px; height: auto; min-width: 338px; position: relative; width: 1px; }`,
        `.framer-BB3Jl.framer-v-o9zsw8.framer-a70k5q, .framer-BB3Jl.framer-v-1tz6mm8.framer-a70k5q { width: 550px; }`,
        `.framer-BB3Jl.framer-v-o9zsw8 .framer-anqpbs, .framer-BB3Jl.framer-v-1tz6mm8 .framer-anqpbs { align-content: unset; align-items: unset; display: grid; grid-auto-rows: minmax(0, 1fr); grid-template-columns: repeat(2, minmax(50px, 1fr)); grid-template-rows: repeat(2, minmax(0, 1fr)); justify-content: center; }`,
        `.framer-BB3Jl.framer-v-o9zsw8 .framer-1fd7lxn-container, .framer-BB3Jl.framer-v-o9zsw8 .framer-6livvg-container, .framer-BB3Jl.framer-v-o9zsw8 .framer-1bzm1mr-container, .framer-BB3Jl.framer-v-1tz6mm8 .framer-1fd7lxn-container, .framer-BB3Jl.framer-v-1tz6mm8 .framer-6livvg-container, .framer-BB3Jl.framer-v-1tz6mm8 .framer-1bzm1mr-container { align-self: start; flex: none; justify-self: start; min-width: 270px; width: 100%; }`,
        `.framer-BB3Jl.framer-v-1tz6mm8 .framer-221z46, .framer-BB3Jl.framer-v-v67sbo .framer-221z46 { gap: 0px; }`,
        `.framer-BB3Jl.framer-v-cvpbjv.framer-a70k5q, .framer-BB3Jl.framer-v-v67sbo.framer-a70k5q { width: 320px; }`,
        `.framer-BB3Jl.framer-v-cvpbjv .framer-anqpbs, .framer-BB3Jl.framer-v-v67sbo .framer-anqpbs { flex-direction: column; }`,
        `.framer-BB3Jl.framer-v-cvpbjv .framer-1fd7lxn-container, .framer-BB3Jl.framer-v-cvpbjv .framer-6livvg-container, .framer-BB3Jl.framer-v-cvpbjv .framer-1bzm1mr-container { flex: none; min-width: unset; width: 100%; }`,
        `.framer-BB3Jl.framer-v-v67sbo .framer-1fd7lxn-container { flex: none; min-width: unset; order: 0; width: 100%; }`,
        `.framer-BB3Jl.framer-v-v67sbo .framer-6livvg-container { flex: none; min-width: unset; order: 1; width: 100%; }`,
        `.framer-BB3Jl.framer-v-v67sbo .framer-1bzm1mr-container { flex: none; min-width: unset; order: 2; width: 100%; }`,
        ...q,
        ...Ke,
        `.framer-BB3Jl[data-border="true"]::after, .framer-BB3Jl [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; corner-shape: inherit; pointer-events: none; }`,
      ]),
      (Ht = w(Bt, Vt, `framer-BB3Jl`)),
      (Ht.displayName = `Pricing`),
      (Ht.defaultProps = { height: 517, width: 1120 }),
      x(Ht, {
        variant: {
          options: [`yNhYspuFC`, `LH57TGy2f`, `BTLLn86Uj`, `VACgBQF1H`, `LPrLtEf8I`, `s9LJyQpzr`],
          optionTitles: [
            `Desktop - Monthly`,
            `Desktop - Yearly`,
            `Tablet - Monthly`,
            `Tablet - Yearly`,
            `Mobile - Monthly`,
            `Mobile - Yearly`,
          ],
          title: `Variant`,
          type: U.Enum,
        },
      }),
      H(
        Ht,
        [
          {
            explicitInter: !0,
            fonts: [
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
                url: `../../assets/fonts/5vvr9Vy74if2I6bQbJvbw7SY1pQ.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
                url: `../../assets/fonts/EOr0mi4hNtlgWNn9if640EZzXCo.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+1F00-1FFF`,
                url: `../../assets/fonts/Y9k9QrlZAqio88Klkmbd8VoMQc.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0370-03FF`,
                url: `../../assets/fonts/OYrD2tBIBPvoJXiIHnLoOXnY9M.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
                url: `../../assets/fonts/JeYwfuaPfZHQhEG8U5gtPDZ7WQ.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
                url: `../../assets/fonts/GrgcKwrN6d3Uz8EwcLHZxwEfC4.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
                url: `../../assets/fonts/b6Y37FthZeALduNqHicBT6FutY.woff2`,
                weight: `400`,
              },
            ],
          },
          ...kt,
          ...At,
          ...I(J),
          ...I(Ge),
        ],
        { supportsExplicitInterCodegen: !0 }
      ),
      (Ht.loader = {
        load: (e, t) => (t.locale, Promise.allSettled([M(ot, {}, t), M(X, {}, t)])),
      }));
  }))();
}
var Wt, Gt, Kt, qt, Jt, Yt, Xt;
function Zt() {
  return (Zt = e(() => {
    (d(),
      O(),
      i(),
      (Wt = `var(--framer-icon-mask)`),
      (Gt = /*#__PURE__*/ u(function (e, t) {
        return /*#__PURE__*/ l(`svg`, { ...e, ref: t, children: e.children });
      })),
      (Kt = h.create(Gt)),
      (qt = /*#__PURE__*/ u((e, t) => {
        let { animated: n, layoutId: r, children: i, ...a } = e;
        return n
          ? /*#__PURE__*/ l(Kt, { ...a, layoutId: r, ref: t, children: i })
          : /*#__PURE__*/ l(`svg`, { ...a, ref: t, children: i });
      })),
      (Jt = `<svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M 16 0 L 8 8 L 0 0" fill="transparent" height="8px" id="xJug7rCUu" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--1ww558a, 2)" stroke="var(--4rxgx6, black)" transform="translate(4 8)" width="16px"/></svg>`),
      (Yt = ({ color: e, height: t, id: n, width: r, width1: i, ...a }) => ({
        ...a,
        CRY1Fpez4: e ?? a.CRY1Fpez4 ?? `rgb(0, 0, 0)`,
        vet7gqNu_: i ?? a.vet7gqNu_ ?? 2,
      })),
      (Xt = w(
        /* @__PURE__ */ u(function (e, t) {
          let {
              style: n,
              className: r,
              layoutId: i,
              variant: a,
              CRY1Fpez4: o,
              vet7gqNu_: s,
              ...c
            } = Yt(e),
            u = P(`2703850162`, Jt);
          return /*#__PURE__*/ l(qt, {
            ...c,
            className: k(`framer-1REC3`, r),
            layoutId: i,
            ref: t,
            role: `presentation`,
            style: { "--1ww558a": s, "--4rxgx6": o, ...n },
            viewBox: `0 0 24 24`,
            children: /*#__PURE__*/ l(`use`, { href: u }),
          });
        }),
        [
          `.framer-1REC3 { -webkit-mask: ${Wt}; aspect-ratio: 1; display: block; mask: ${Wt}; width: 24px; }`,
        ],
        `framer-1REC3`
      )),
      (Xt.displayName = `Arrow Chevron Down`),
      x(Xt, {
        CRY1Fpez4: { defaultValue: `rgb(0, 0, 0)`, hidden: !1, title: `Color`, type: U.Color },
        vet7gqNu_: {
          defaultValue: 2,
          displayStepper: !0,
          hidden: !1,
          max: 4,
          min: 1,
          title: `Width`,
          type: U.Number,
        },
      }));
  }))();
}
function Qt(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var $t, en, tn, nn, rn, an, on, sn, cn, ln, un, dn, fn, pn;
function mn() {
  return (mn = e(() => {
    (d(),
      O(),
      b(),
      i(),
      Zt(),
      Je(),
      ($t = S(Xt)),
      (en = { BvGbG_3T5: { hover: !0 } }),
      (tn = [`BvGbG_3T5`, `DJLy469lH`]),
      (nn = `framer-GhIQ6`),
      (rn = { BvGbG_3T5: `framer-v-w5h24q`, DJLy469lH: `framer-v-6g9o49` }),
      (an = { bounce: 0.2, delay: 0, duration: 0.5, type: `spring` }),
      (on = ({ value: e, children: t }) => {
        let n = s(_),
          i = e ?? n.transition,
          a = r(() => ({ ...n, transition: i }), [JSON.stringify(i)]);
        return /*#__PURE__*/ l(_.Provider, { value: a, children: t });
      }),
      (sn = { Animated: `DJLy469lH`, Default: `BvGbG_3T5` }),
      (cn = h.create(t)),
      (ln = ({ height: e, id: t, width: n, ...r }) => ({
        ...r,
        variant: sn[r.variant] ?? r.variant ?? `BvGbG_3T5`,
      })),
      (un = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (dn = /*#__PURE__*/ u(function (e, n) {
        let r = o(null),
          i = n ?? r,
          a = f(),
          { activeLocale: s, setLocale: u } = G();
        R();
        let { style: d, className: p, layoutId: m, variant: g, ..._ } = ln(e),
          {
            baseVariant: v,
            classNames: b,
            clearLoadingGesture: x,
            gestureHandlers: S,
            gestureVariant: C,
            isLoading: w,
            setGestureState: D,
            setVariant: O,
            variants: A,
          } = E({
            cycleOrder: tn,
            defaultVariant: `BvGbG_3T5`,
            enabledGestures: en,
            ref: i,
            variant: g,
            variantClassNames: rn,
          }),
          j = un(e, A),
          { activeVariantCallback: M, delay: N } = W(v),
          P = M(async (...e) => {
            await N(() => O(re, !0), 500);
          });
        oe(v, { default: P });
        let F = k(nn, qe);
        return /*#__PURE__*/ l(y, {
          id: m ?? a,
          children: /*#__PURE__*/ l(cn, {
            animate: A,
            initial: !1,
            children: /*#__PURE__*/ l(on, {
              value: an,
              children: /*#__PURE__*/ l(ie, {
                href: { hash: `:NaRQBQQTm`, webPageId: `augiA20Il` },
                motionChild: !0,
                nodeId: `BvGbG_3T5`,
                openInNewTab: !1,
                scopeId: `GvFzxhbzR`,
                smoothScroll: !0,
                children: /*#__PURE__*/ c(h.a, {
                  ..._,
                  ...S,
                  className: `${k(F, `framer-w5h24q`, p, b)} framer-1fajlll`,
                  "data-framer-name": `Default`,
                  "data-highlight": !0,
                  layoutDependency: j,
                  layoutId: `BvGbG_3T5`,
                  ref: i,
                  style: { ...d },
                  ...Qt(
                    {
                      "BvGbG_3T5-hover": { "data-framer-name": void 0 },
                      DJLy469lH: { "data-framer-name": `Animated` },
                    },
                    v,
                    C
                  ),
                  children: [
                    /*#__PURE__*/ l(h.div, {
                      className: `framer-klvxzd`,
                      "data-framer-name": `Icon + Text`,
                      layoutDependency: j,
                      layoutId: `Q8prTqiC7`,
                      children: /*#__PURE__*/ l(T, {
                        __fromCanvasComponent: !0,
                        children: /*#__PURE__*/ l(t, {
                          children: /*#__PURE__*/ l(h.p, {
                            className: `framer-styles-preset-1acdznr`,
                            "data-styles-preset": `v4n9EFKEE`,
                            dir: `auto`,
                            style: {
                              "--framer-text-color": `var(--extracted-r6o4lv, var(--token-7a4abf4f-f022-4317-96d1-4d64f8c7d124, rgb(153, 160, 176)))`,
                            },
                            children: `Scroll to discover`,
                          }),
                        }),
                        className: `framer-2kdjqg`,
                        "data-framer-name": `Text`,
                        fonts: [`Inter`],
                        layoutDependency: j,
                        layoutId: `Hqpx7Xg1p`,
                        style: {
                          "--extracted-r6o4lv": `var(--token-7a4abf4f-f022-4317-96d1-4d64f8c7d124, rgb(153, 160, 176))`,
                          "--framer-paragraph-spacing": `0px`,
                        },
                        variants: {
                          "BvGbG_3T5-hover": {
                            "--extracted-r6o4lv": `var(--token-1ef9e3a0-a7df-44ca-bec3-2c6070b20405, rgb(255, 255, 255))`,
                          },
                        },
                        verticalAlignment: `center`,
                        withExternalLayout: !0,
                        ...Qt(
                          {
                            "BvGbG_3T5-hover": {
                              children: /*#__PURE__*/ l(t, {
                                children: /*#__PURE__*/ l(h.p, {
                                  className: `framer-styles-preset-1acdznr`,
                                  "data-styles-preset": `v4n9EFKEE`,
                                  dir: `auto`,
                                  style: {
                                    "--framer-text-color": `var(--extracted-r6o4lv, var(--token-1ef9e3a0-a7df-44ca-bec3-2c6070b20405, rgb(255, 255, 255)))`,
                                  },
                                  children: `Scroll to discover`,
                                }),
                              }),
                            },
                          },
                          v,
                          C
                        ),
                      }),
                    }),
                    /*#__PURE__*/ l(Xt, {
                      animated: !0,
                      className: `framer-i5vuiz`,
                      layoutDependency: j,
                      layoutId: `nrwOeWMoQ`,
                      style: {
                        "--1ww558a": 1.5,
                        "--4rxgx6": `var(--token-7a4abf4f-f022-4317-96d1-4d64f8c7d124, rgb(153, 160, 176))`,
                      },
                      variants: {
                        "BvGbG_3T5-hover": {
                          "--4rxgx6": `var(--token-1ef9e3a0-a7df-44ca-bec3-2c6070b20405, rgb(255, 255, 255))`,
                        },
                      },
                    }),
                  ],
                }),
              }),
            }),
          }),
        });
      })),
      (fn = [
        `@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }`,
        `.framer-GhIQ6.framer-1fajlll, .framer-GhIQ6 .framer-1fajlll { display: block; }`,
        `.framer-GhIQ6.framer-w5h24q { align-content: center; align-items: center; cursor: pointer; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 6px; height: 42px; justify-content: flex-start; overflow: hidden; padding: 0px; position: relative; text-decoration: none; width: min-content; }`,
        `.framer-GhIQ6 .framer-klvxzd { align-content: center; align-items: center; align-self: stretch; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 6px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: auto; }`,
        `.framer-GhIQ6 .framer-2kdjqg { flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
        `.framer-GhIQ6 .framer-i5vuiz { aspect-ratio: 1 / 1; flex: none; height: var(--framer-aspect-ratio-supported, 16px); position: relative; width: 16px; }`,
        `.framer-GhIQ6.framer-v-6g9o49.framer-w5h24q { cursor: unset; gap: 8px; }`,
        ...Ke,
      ]),
      (pn = w(dn, fn, `framer-GhIQ6`)),
      (pn.displayName = `Scroll Indicator`),
      (pn.defaultProps = { height: 42, width: 144.5 }),
      x(pn, {
        variant: {
          options: [`BvGbG_3T5`, `DJLy469lH`],
          optionTitles: [`Default`, `Animated`],
          title: `Variant`,
          type: U.Enum,
        },
      }),
      H(
        pn,
        [
          {
            explicitInter: !0,
            fonts: [
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
                url: `../../assets/fonts/5vvr9Vy74if2I6bQbJvbw7SY1pQ.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
                url: `../../assets/fonts/EOr0mi4hNtlgWNn9if640EZzXCo.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+1F00-1FFF`,
                url: `../../assets/fonts/Y9k9QrlZAqio88Klkmbd8VoMQc.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0370-03FF`,
                url: `../../assets/fonts/OYrD2tBIBPvoJXiIHnLoOXnY9M.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
                url: `../../assets/fonts/JeYwfuaPfZHQhEG8U5gtPDZ7WQ.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
                url: `../../assets/fonts/GrgcKwrN6d3Uz8EwcLHZxwEfC4.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
                url: `../../assets/fonts/b6Y37FthZeALduNqHicBT6FutY.woff2`,
                weight: `400`,
              },
            ],
          },
          ...$t,
          ...I(Ge),
        ],
        { supportsExplicitInterCodegen: !0 }
      ));
  }))();
}
var hn, gn, _n, vn, yn, bn, xn;
function Sn() {
  return (Sn = e(() => {
    (d(),
      O(),
      i(),
      (hn = `var(--framer-icon-mask)`),
      (gn = /*#__PURE__*/ u(function (e, t) {
        return /*#__PURE__*/ l(`svg`, { ...e, ref: t, children: e.children });
      })),
      (_n = h.create(gn)),
      (vn = /*#__PURE__*/ u((e, t) => {
        let { animated: n, layoutId: r, children: i, ...a } = e;
        return n
          ? /*#__PURE__*/ l(_n, { ...a, layoutId: r, ref: t, children: i })
          : /*#__PURE__*/ l(`svg`, { ...a, ref: t, children: i });
      })),
      (yn = `<svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M 16.5 10 L 20 10 M 5.5 5.5 L 3 3 M 14.5 5.5 L 17 3 M 5.5 14.5 L 3 17 M 0 10 L 3.5 10 M 10 0 L 10 3 M 10 16.5 L 10 20 M 20.439 19.115 L 11.853 10.529 L 9.125 9.216 L 10.439 11.943 L 19.025 20.53 C 19.415 20.92 20.049 20.92 20.439 20.53 C 20.83 20.139 20.83 19.506 20.439 19.115 Z" fill="transparent" height="20.822649603271486px" id="VoXyNB5df" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--1ww558a, 2)" stroke="var(--4rxgx6, black)" transform="translate(2 2)" width="20.73187540740967px"/></svg>`),
      (bn = ({ color: e, height: t, id: n, width: r, width1: i, ...a }) => ({
        ...a,
        CRY1Fpez4: e ?? a.CRY1Fpez4 ?? `rgb(0, 0, 0)`,
        vet7gqNu_: i ?? a.vet7gqNu_ ?? 2,
      })),
      (xn = w(
        /* @__PURE__ */ u(function (e, t) {
          let {
              style: n,
              className: r,
              layoutId: i,
              variant: a,
              CRY1Fpez4: o,
              vet7gqNu_: s,
              ...c
            } = bn(e),
            u = P(`1972913962`, yn);
          return /*#__PURE__*/ l(vn, {
            ...c,
            className: k(`framer-stXHQ`, r),
            layoutId: i,
            ref: t,
            role: `presentation`,
            style: { "--1ww558a": s, "--4rxgx6": o, ...n },
            viewBox: `0 0 24 24`,
            children: /*#__PURE__*/ l(`use`, { href: u }),
          });
        }),
        [
          `.framer-stXHQ { -webkit-mask: ${hn}; aspect-ratio: 1; display: block; mask: ${hn}; width: 24px; }`,
        ],
        `framer-stXHQ`
      )),
      (xn.displayName = `Magic Wand`),
      x(xn, {
        CRY1Fpez4: { defaultValue: `rgb(0, 0, 0)`, hidden: !1, title: `Color`, type: U.Color },
        vet7gqNu_: {
          defaultValue: 2,
          displayStepper: !0,
          hidden: !1,
          max: 4,
          min: 1,
          title: `Width`,
          type: U.Number,
        },
      }));
  }))();
}
function Cn(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var wn, Tn, En, Dn, On, kn, An, jn, Mn, Nn, Pn, Fn;
function In() {
  return (In = e(() => {
    (d(),
      O(),
      b(),
      i(),
      Sn(),
      ve(),
      K(),
      (wn = [`Oz4whlG6e`, `vN2m5h4Eg`, `Ma3QMMHBN`]),
      (Tn = `framer-ZeXZP`),
      (En = {
        Ma3QMMHBN: `framer-v-8mhxla`,
        Oz4whlG6e: `framer-v-85icgk`,
        vN2m5h4Eg: `framer-v-1wj1dbt`,
      }),
      (Dn = { bounce: 0.2, delay: 0, duration: 0.4, type: `spring` }),
      (On = ({ value: e, children: t }) => {
        let n = s(_),
          i = e ?? n.transition,
          a = r(() => ({ ...n, transition: i }), [JSON.stringify(i)]);
        return /*#__PURE__*/ l(_.Provider, { value: a, children: t });
      }),
      (kn = { Desktop: `Oz4whlG6e`, Mobile: `Ma3QMMHBN`, Tablet: `vN2m5h4Eg` }),
      (An = h.create(t)),
      (jn = ({
        benefitDescription: e,
        benefitName: t,
        height: n,
        icon: r,
        id: i,
        width: a,
        ...o
      }) => ({
        ...o,
        LTGpBi3pv: t ?? o.LTGpBi3pv ?? `Benefit Name`,
        SrOoKC4kz: e ?? o.SrOoKC4kz ?? `Benefit Description`,
        variant: kn[o.variant] ?? o.variant ?? `Oz4whlG6e`,
        XUKuYsS_x: r ?? o.XUKuYsS_x ?? xn,
      })),
      (Mn = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (Nn = /*#__PURE__*/ u(function (e, n) {
        let r = o(null),
          i = n ?? r,
          a = f(),
          { activeLocale: s, setLocale: u } = G();
        R();
        let {
            style: d,
            className: p,
            layoutId: m,
            variant: g,
            XUKuYsS_x: _,
            LTGpBi3pv: v,
            SrOoKC4kz: b,
            ...x
          } = jn(e),
          {
            baseVariant: S,
            classNames: C,
            clearLoadingGesture: w,
            gestureHandlers: D,
            gestureVariant: O,
            isLoading: A,
            setGestureState: j,
            setVariant: M,
            variants: N,
          } = E({
            cycleOrder: wn,
            defaultVariant: `Oz4whlG6e`,
            ref: i,
            variant: g,
            variantClassNames: En,
          }),
          P = Mn(e, N),
          F = k(Tn, xe, se);
        return /*#__PURE__*/ l(y, {
          id: m ?? a,
          children: /*#__PURE__*/ l(An, {
            animate: N,
            initial: !1,
            children: /*#__PURE__*/ l(On, {
              value: Dn,
              children: /*#__PURE__*/ c(h.div, {
                ...x,
                ...D,
                className: k(F, `framer-85icgk`, p, C),
                "data-border": !0,
                "data-framer-name": `Desktop`,
                layoutDependency: P,
                layoutId: `Oz4whlG6e`,
                ref: i,
                style: {
                  "--border-bottom-width": `1px`,
                  "--border-color": `var(--token-891636ab-fba1-4e2b-b7de-942af9e88b66, rgba(255, 255, 255, 0.03))`,
                  "--border-left-width": `1px`,
                  "--border-right-width": `1px`,
                  "--border-style": `solid`,
                  "--border-top-width": `1px`,
                  backgroundColor: `var(--token-8c339a8e-efec-400b-a87f-40a292101076, rgb(24, 24, 27))`,
                  borderBottomLeftRadius: 16,
                  borderBottomRightRadius: 16,
                  borderTopLeftRadius: 16,
                  borderTopRightRadius: 16,
                  ...d,
                },
                ...Cn(
                  {
                    Ma3QMMHBN: { "data-framer-name": `Mobile` },
                    vN2m5h4Eg: { "data-framer-name": `Tablet` },
                  },
                  S,
                  O
                ),
                children: [
                  /*#__PURE__*/ l(h.div, {
                    className: `framer-154ralb`,
                    "data-border": !0,
                    "data-framer-name": `Icon`,
                    layoutDependency: P,
                    layoutId: `aMHGzKFSc`,
                    style: {
                      "--border-bottom-width": `1px`,
                      "--border-color": `var(--token-891636ab-fba1-4e2b-b7de-942af9e88b66, rgba(255, 255, 255, 0.03))`,
                      "--border-left-width": `1px`,
                      "--border-right-width": `1px`,
                      "--border-style": `solid`,
                      "--border-top-width": `1px`,
                      backgroundColor: `var(--token-dc4f0308-0071-46a7-8845-1ba146977b2b, rgb(39, 39, 42))`,
                      borderBottomLeftRadius: 8,
                      borderBottomRightRadius: 8,
                      borderTopLeftRadius: 8,
                      borderTopRightRadius: 8,
                    },
                    children: /*#__PURE__*/ l(z, {
                      animated: !0,
                      className: `framer-15bp7df`,
                      Component: _,
                      layoutDependency: P,
                      layoutId: `P4lV9ULO9`,
                      style: {
                        "--1ww558a": 1,
                        "--4rxgx6": `var(--token-d6160fc8-f2dd-479f-9029-96abd6f25f70, rgb(212, 212, 216))`,
                      },
                    }),
                  }),
                  /*#__PURE__*/ c(h.div, {
                    className: `framer-oei6td`,
                    "data-framer-name": `Title + Subtitle`,
                    layoutDependency: P,
                    layoutId: `MK5AguMaK`,
                    children: [
                      /*#__PURE__*/ l(T, {
                        __fromCanvasComponent: !0,
                        children: /*#__PURE__*/ l(t, {
                          children: /*#__PURE__*/ l(h.h4, {
                            className: `framer-styles-preset-1efpdce`,
                            "data-styles-preset": `AGwqkS8yv`,
                            dir: `auto`,
                            children: `Benefit Name`,
                          }),
                        }),
                        className: `framer-jtr0jy`,
                        fonts: [`Inter`],
                        layoutDependency: P,
                        layoutId: `ezkNWBTHs`,
                        style: {
                          "--framer-link-text-color": `rgb(0, 153, 255)`,
                          "--framer-link-text-decoration": `underline`,
                        },
                        text: v,
                        verticalAlignment: `top`,
                        withExternalLayout: !0,
                      }),
                      /*#__PURE__*/ l(T, {
                        __fromCanvasComponent: !0,
                        children: /*#__PURE__*/ l(t, {
                          children: /*#__PURE__*/ l(h.p, {
                            className: `framer-styles-preset-o2x06q`,
                            "data-styles-preset": `pWARBbc57`,
                            dir: `auto`,
                            children: `Benefit Description`,
                          }),
                        }),
                        className: `framer-86aczq`,
                        fonts: [`Inter`],
                        layoutDependency: P,
                        layoutId: `mmZjdRcwV`,
                        style: {
                          "--framer-link-text-color": `rgb(0, 153, 255)`,
                          "--framer-link-text-decoration": `underline`,
                        },
                        text: b,
                        verticalAlignment: `top`,
                        withExternalLayout: !0,
                      }),
                    ],
                  }),
                ],
              }),
            }),
          }),
        });
      })),
      (Pn = [
        `@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }`,
        `.framer-ZeXZP.framer-19uqp2d, .framer-ZeXZP .framer-19uqp2d { display: block; }`,
        `.framer-ZeXZP.framer-85icgk { align-content: flex-start; align-items: flex-start; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: center; overflow: hidden; padding: 24px; position: relative; width: 320px; will-change: var(--framer-will-change-override, transform); }`,
        `.framer-ZeXZP .framer-154ralb { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: center; overflow: visible; padding: 10px; position: relative; width: min-content; }`,
        `.framer-ZeXZP .framer-15bp7df { aspect-ratio: 1 / 1; flex: none; height: var(--framer-aspect-ratio-supported, 20px); position: relative; width: 20px; }`,
        `.framer-ZeXZP .framer-oei6td { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 6px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
        `.framer-ZeXZP .framer-jtr0jy { flex: none; height: auto; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-ZeXZP .framer-86aczq { flex: none; height: auto; max-width: 95%; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-ZeXZP.framer-v-1wj1dbt.framer-85icgk { height: 360px; padding: 32px; }`,
        `.framer-ZeXZP.framer-v-8mhxla.framer-85icgk { height: 280px; padding: 20px; }`,
        ...ye,
        ...q,
        `.framer-ZeXZP[data-border="true"]::after, .framer-ZeXZP [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; corner-shape: inherit; pointer-events: none; }`,
      ]),
      (Fn = w(Nn, Pn, `framer-ZeXZP`)),
      (Fn.displayName = `Benefits Card`),
      (Fn.defaultProps = { height: 167, width: 320 }),
      x(Fn, {
        variant: {
          options: [`Oz4whlG6e`, `vN2m5h4Eg`, `Ma3QMMHBN`],
          optionTitles: [`Desktop`, `Tablet`, `Mobile`],
          title: `Variant`,
          type: U.Enum,
        },
        XUKuYsS_x: {
          defaultValue: {
            identifier: `module:hhZ3ZrNIOzneVYJLsqbC/qRnE2CxneSepB4O1HPnl/AiG3trVEn.js:default`,
            moduleId: `hhZ3ZrNIOzneVYJLsqbC`,
          },
          setModuleId: `E1vFg1A6wcWAGuFi9Hz1`,
          title: `Icon`,
          type: U.VectorSetItem,
        },
        LTGpBi3pv: {
          defaultValue: `Benefit Name`,
          displayTextArea: !1,
          title: `Benefit Name`,
          type: U.String,
        },
        onLTGpBi3pvChange: { changes: `LTGpBi3pv`, type: U.ChangeHandler },
        SrOoKC4kz: {
          defaultValue: `Benefit Description`,
          displayTextArea: !1,
          title: `Benefit Description`,
          type: U.String,
        },
        onSrOoKC4kzChange: { changes: `SrOoKC4kz`, type: U.ChangeHandler },
      }),
      H(
        Fn,
        [
          {
            explicitInter: !0,
            fonts: [
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
                url: `../../assets/fonts/5vvr9Vy74if2I6bQbJvbw7SY1pQ.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
                url: `../../assets/fonts/EOr0mi4hNtlgWNn9if640EZzXCo.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+1F00-1FFF`,
                url: `../../assets/fonts/Y9k9QrlZAqio88Klkmbd8VoMQc.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0370-03FF`,
                url: `../../assets/fonts/OYrD2tBIBPvoJXiIHnLoOXnY9M.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
                url: `../../assets/fonts/JeYwfuaPfZHQhEG8U5gtPDZ7WQ.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
                url: `../../assets/fonts/GrgcKwrN6d3Uz8EwcLHZxwEfC4.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
                url: `../../assets/fonts/b6Y37FthZeALduNqHicBT6FutY.woff2`,
                weight: `400`,
              },
            ],
          },
          ...I(be),
          ...I(J),
        ],
        { supportsExplicitInterCodegen: !0 }
      ));
  }))();
}
var Ln, Rn, zn, Bn, Vn, Hn, Un;
function Wn() {
  return (Wn = e(() => {
    (d(),
      O(),
      i(),
      (Ln = `var(--framer-icon-mask)`),
      (Rn = /*#__PURE__*/ u(function (e, t) {
        return /*#__PURE__*/ l(`svg`, { ...e, ref: t, children: e.children });
      })),
      (zn = h.create(Rn)),
      (Bn = /*#__PURE__*/ u((e, t) => {
        let { animated: n, layoutId: r, children: i, ...a } = e;
        return n
          ? /*#__PURE__*/ l(zn, { ...a, layoutId: r, ref: t, children: i })
          : /*#__PURE__*/ l(`svg`, { ...a, ref: t, children: i });
      })),
      (Vn = `<svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M 0 0 L 14 0" fill="transparent" height="1px" id="Ju0TyF4jA" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--1ww558a, 2)" stroke="var(--4rxgx6, black)" transform="translate(5 12)" width="14px"/></svg>`),
      (Hn = ({ color: e, height: t, id: n, width: r, width1: i, ...a }) => ({
        ...a,
        CRY1Fpez4: e ?? a.CRY1Fpez4 ?? `rgb(0, 0, 0)`,
        vet7gqNu_: i ?? a.vet7gqNu_ ?? 2,
      })),
      (Un = w(
        /* @__PURE__ */ u(function (e, t) {
          let {
              style: n,
              className: r,
              layoutId: i,
              variant: a,
              CRY1Fpez4: o,
              vet7gqNu_: s,
              ...c
            } = Hn(e),
            u = P(`2051581056`, Vn);
          return /*#__PURE__*/ l(Bn, {
            ...c,
            className: k(`framer-BhR24`, r),
            layoutId: i,
            ref: t,
            role: `presentation`,
            style: { "--1ww558a": s, "--4rxgx6": o, ...n },
            viewBox: `0 0 24 24`,
            children: /*#__PURE__*/ l(`use`, { href: u }),
          });
        }),
        [
          `.framer-BhR24 { -webkit-mask: ${Ln}; aspect-ratio: 1; display: block; mask: ${Ln}; width: 24px; }`,
        ],
        `framer-BhR24`
      )),
      (Un.displayName = `Subtract Minus Remove`),
      x(Un, {
        CRY1Fpez4: { defaultValue: `rgb(0, 0, 0)`, hidden: !1, title: `Color`, type: U.Color },
        vet7gqNu_: {
          defaultValue: 2,
          displayStepper: !0,
          hidden: !1,
          max: 4,
          min: 1,
          title: `Width`,
          type: U.Number,
        },
      }));
  }))();
}
var Gn, Kn, qn, Jn, Yn, Xn, Zn;
function Qn() {
  return (Qn = e(() => {
    (d(),
      O(),
      i(),
      (Gn = `var(--framer-icon-mask)`),
      (Kn = /*#__PURE__*/ u(function (e, t) {
        return /*#__PURE__*/ l(`svg`, { ...e, ref: t, children: e.children });
      })),
      (qn = h.create(Kn)),
      (Jn = /*#__PURE__*/ u((e, t) => {
        let { animated: n, layoutId: r, children: i, ...a } = e;
        return n
          ? /*#__PURE__*/ l(qn, { ...a, layoutId: r, ref: t, children: i })
          : /*#__PURE__*/ l(`svg`, { ...a, ref: t, children: i });
      })),
      (Yn = `<svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M 8 0 L 8 16 M 0 8 L 16 8" fill="transparent" height="16px" id="SStGq3XTU" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--1ww558a, 2)" stroke="var(--4rxgx6, black)" transform="translate(4 4)" width="16px"/></svg>`),
      (Xn = ({ color: e, height: t, id: n, width: r, width1: i, ...a }) => ({
        ...a,
        CRY1Fpez4: e ?? a.CRY1Fpez4 ?? `rgb(0, 0, 0)`,
        vet7gqNu_: i ?? a.vet7gqNu_ ?? 2,
      })),
      (Zn = w(
        /* @__PURE__ */ u(function (e, t) {
          let {
              style: n,
              className: r,
              layoutId: i,
              variant: a,
              CRY1Fpez4: o,
              vet7gqNu_: s,
              ...c
            } = Xn(e),
            u = P(`2934251554`, Yn);
          return /*#__PURE__*/ l(Jn, {
            ...c,
            className: k(`framer-uXX7X`, r),
            layoutId: i,
            ref: t,
            role: `presentation`,
            style: { "--1ww558a": s, "--4rxgx6": o, ...n },
            viewBox: `0 0 24 24`,
            children: /*#__PURE__*/ l(`use`, { href: u }),
          });
        }),
        [
          `.framer-uXX7X { -webkit-mask: ${Gn}; aspect-ratio: 1; display: block; mask: ${Gn}; width: 24px; }`,
        ],
        `framer-uXX7X`
      )),
      (Zn.displayName = `Add New Plus`),
      x(Zn, {
        CRY1Fpez4: { defaultValue: `rgb(0, 0, 0)`, hidden: !1, title: `Color`, type: U.Color },
        vet7gqNu_: {
          defaultValue: 2,
          displayStepper: !0,
          hidden: !1,
          max: 4,
          min: 1,
          title: `Width`,
          type: U.Number,
        },
      }));
  }))();
}
function $n({ direction: e = `vertical`, style: t, className: n }) {
  let r = L(),
    i = g() ?? !1,
    a = o(null),
    s = o(null);
  return (
    p(() => {
      if (r) return;
      let t = a.current,
        n = t?.parentElement?.parentElement,
        o = n?.parentElement;
      if (!t || !n || !o) return;
      let c = e === `vertical` || e === `both`,
        l = e === `horizontal` || e === `both`,
        u = !1,
        d = !0,
        f = document.visibilityState === `visible`,
        p = !1,
        m = !1,
        h = ``,
        g = ``,
        _ = () => {
          (s.current != null && cancelAnimationFrame(s.current), (s.current = null));
        },
        v = () => {
          (l && (o.style.width = ``), c && (o.style.height = ``));
        },
        y = () => {
          if (p) return;
          let e = getComputedStyle(o).position;
          ((m = e === `absolute` || e === `fixed`), (p = !0));
        },
        b = (e, t) => {
          if (!m && n.isConnected && (e !== 0 || t !== 0 || n.offsetParent !== null)) {
            if (l) {
              let t = er(e);
              t !== h && ((o.style.width = t), (h = t));
            }
            if (c) {
              let e = er(t);
              e !== g && ((o.style.height = e), (g = e));
            }
          }
        },
        x = () => !u && d && f;
      if (i) {
        let e = () => {
            if (!x()) return;
            y();
            let e = n.getBoundingClientRect();
            b(e.width, e.height);
          },
          t = new ResizeObserver(() => e()),
          r = new IntersectionObserver((t) => {
            ((d = t.some((e) => e.isIntersecting)), x() && e());
          }),
          i = () => {
            ((f = document.visibilityState === `visible`), x() && e());
          };
        return (
          t.observe(n),
          r.observe(n),
          document.addEventListener(`visibilitychange`, i),
          e(),
          () => {
            ((u = !0),
              t.disconnect(),
              r.disconnect(),
              document.removeEventListener(`visibilitychange`, i),
              v());
          }
        );
      }
      let S = !1,
        C = 0,
        w = () => {
          if (((s.current = null), !x() || (y(), m))) {
            S = !1;
            return;
          }
          let e = n.getBoundingClientRect(),
            t = l ? er(e.width) : h,
            r = c ? er(e.height) : g;
          (t !== h || r !== g ? ((C = 0), b(e.width, e.height)) : (C += 1),
            C < 12 ? (s.current = requestAnimationFrame(w)) : (S = !1));
        },
        T = () => {
          x() && !S && ((S = !0), (C = 0), (s.current = requestAnimationFrame(w)));
        },
        E = new ResizeObserver(() => T()),
        D = new IntersectionObserver((e) => {
          ((d = e.some((e) => e.isIntersecting)), x() ? T() : ((S = !1), _()));
        }),
        O = () => {
          ((f = document.visibilityState === `visible`), x() ? T() : ((S = !1), _()));
        },
        k = (e) => {
          let t = e.target;
          t instanceof Node && n.contains(t) && T();
        };
      return (
        E.observe(n),
        D.observe(n),
        document.addEventListener(`visibilitychange`, O),
        document.addEventListener(`pointerdown`, k, !0),
        T(),
        () => {
          ((u = !0),
            (S = !1),
            _(),
            E.disconnect(),
            D.disconnect(),
            document.removeEventListener(`visibilitychange`, O),
            document.removeEventListener(`pointerdown`, k, !0),
            v());
        }
      );
    }, [e, r, i]),
    /*#__PURE__*/ l(`div`, {
      ref: a,
      "data-build": `layout-jump-preventer-prod-20260926-01`,
      className: n,
      "aria-hidden": `true`,
      "data-layout-jump-preventer": ``,
      style: { position: `relative`, pointerEvents: `none`, ...t },
    })
  );
}
function er(e) {
  return `${Math.round(e * 100) / 100}px`;
}
function tr() {
  return (tr = e(() => {
    (d(),
      O(),
      b(),
      i(),
      ($n.displayName = `Layout Jump Preventer`),
      x($n, {
        direction: {
          type: U.Enum,
          title: `Direction`,
          defaultValue: `vertical`,
          options: [`vertical`, `horizontal`, `both`],
          optionTitles: [`Vertical`, `Horizontal`, `Both`],
          displaySegmentedControl: !0,
          segmentedControlDirection: `vertical`,
          optionIcons: [`direction-vertical`, `direction-horizontal`, `direction-all`],
          description: `More components at [Framer University](https://frameruni.link/cc).`,
        },
      }));
  }))();
}
function nr(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var rr, ir, ar, or, sr, cr, lr, ur, dr, fr, pr, mr, hr, gr, $;
function _r() {
  return (_r = e(() => {
    (d(),
      O(),
      b(),
      i(),
      Wn(),
      Qn(),
      tr(),
      Ce(),
      K(),
      (rr = S($n)),
      (ir = { mseYIrRIg: { hover: !0 } }),
      (ar = [`sHQphLqlM`, `mseYIrRIg`]),
      (or = `framer-sosKP`),
      (sr = { mseYIrRIg: `framer-v-ujeamk`, sHQphLqlM: `framer-v-3zqkmc` }),
      (cr = { bounce: 0.2, delay: 0, duration: 0.5, type: `spring` }),
      (lr = (e, t) => `translateX(-50%) ${t}`),
      (ur = ({ value: e, children: t }) => {
        let n = s(_),
          i = e ?? n.transition,
          a = r(() => ({ ...n, transition: i }), [JSON.stringify(i)]);
        return /*#__PURE__*/ l(_.Provider, { value: a, children: t });
      }),
      (dr = { Closed: `mseYIrRIg`, Open: `sHQphLqlM` }),
      (fr = h.create(t)),
      (pr = ({ height: e, id: t, text: n, title: r, width: i, ...a }) => ({
        ...a,
        AGXgjlkUg: n ?? a.AGXgjlkUg ?? `Answer`,
        fbMdJnqyQ: r ?? a.fbMdJnqyQ ?? `Question`,
        variant: dr[a.variant] ?? a.variant ?? `sHQphLqlM`,
      })),
      (mr = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (hr = /*#__PURE__*/ u(function (e, n) {
        let r = o(null),
          i = n ?? r,
          a = f(),
          { activeLocale: s, contentLocale: u, setLocale: d } = G();
        R();
        let {
            style: p,
            className: m,
            layoutId: g,
            variant: _,
            fbMdJnqyQ: v,
            AGXgjlkUg: b,
            ...x
          } = pr(e),
          {
            baseVariant: S,
            classNames: C,
            clearLoadingGesture: w,
            gestureHandlers: D,
            gestureVariant: O,
            isLoading: A,
            setGestureState: M,
            setVariant: N,
            variants: P,
          } = E({
            cycleOrder: ar,
            defaultVariant: `sHQphLqlM`,
            enabledGestures: ir,
            ref: i,
            variant: _,
            variantClassNames: sr,
          }),
          F = mr(e, P),
          I = [Se, se],
          { activeVariantCallback: L, delay: ee } = W(S),
          te = L(async (...e) => {
            (M({ isPressed: !1 }), N(`mseYIrRIg`));
          }),
          V = k(or, ...I),
          H = L(async (...e) => {
            M({ isPressed: !1 });
          }),
          ne = L(async (...e) => {
            N(`mseYIrRIg`);
          }),
          U = L(async (...e) => {
            N(`sHQphLqlM`);
          });
        return /*#__PURE__*/ l(y, {
          id: g ?? a,
          children: /*#__PURE__*/ l(fr, {
            animate: P,
            initial: !1,
            children: /*#__PURE__*/ l(ur, {
              value: cr,
              children: /*#__PURE__*/ c(h.div, {
                ...x,
                ...D,
                className: k(V, `framer-3zqkmc`, m, C),
                "data-border": !0,
                "data-framer-name": `Open`,
                "data-highlight": !0,
                layoutDependency: F,
                layoutId: `sHQphLqlM`,
                onTap: te,
                ref: i,
                style: {
                  "--border-bottom-width": `1px`,
                  "--border-color": `var(--token-891636ab-fba1-4e2b-b7de-942af9e88b66, rgba(255, 255, 255, 0.03))`,
                  "--border-left-width": `1px`,
                  "--border-right-width": `1px`,
                  "--border-style": `solid`,
                  "--border-top-width": `1px`,
                  backgroundColor: `var(--token-dc4f0308-0071-46a7-8845-1ba146977b2b, rgb(18, 25, 38))`,
                  borderBottomLeftRadius: 16,
                  borderBottomRightRadius: 16,
                  borderTopLeftRadius: 16,
                  borderTopRightRadius: 16,
                  ...p,
                },
                variants: {
                  "mseYIrRIg-hover": {
                    backgroundColor: `var(--token-dc4f0308-0071-46a7-8845-1ba146977b2b, rgb(18, 25, 38))`,
                  },
                  mseYIrRIg: {
                    backgroundColor: `var(--token-8c339a8e-efec-400b-a87f-40a292101076, rgb(14, 19, 29))`,
                  },
                },
                ...nr({ mseYIrRIg: { "data-framer-name": `Closed`, onTap: H } }, S, O),
                children: [
                  /*#__PURE__*/ c(h.div, {
                    className: `framer-vh7aow`,
                    "data-framer-name": `Content`,
                    layoutDependency: F,
                    layoutId: `GyVOBhrbz`,
                    children: [
                      /*#__PURE__*/ c(h.div, {
                        className: `framer-3lyjee`,
                        "data-framer-name": `Question`,
                        "data-highlight": !0,
                        layoutDependency: F,
                        layoutId: `RUgZq_hMa`,
                        onTap: ne,
                        ...nr({ mseYIrRIg: { onTap: U } }, S, O),
                        children: [
                          /*#__PURE__*/ l(T, {
                            __fromCanvasComponent: !0,
                            children: /*#__PURE__*/ l(t, {
                              children: /*#__PURE__*/ l(h.h3, {
                                className: `framer-styles-preset-1oliqa8`,
                                "data-styles-preset": `IUofMn8jh`,
                                dir: `auto`,
                                children: `Question`,
                              }),
                            }),
                            className: `framer-p4379m`,
                            fonts: [`Inter`],
                            layoutDependency: F,
                            layoutId: `RF10ZZezk`,
                            style: {
                              "--framer-link-text-color": `rgb(0, 153, 255)`,
                              "--framer-link-text-decoration": `underline`,
                            },
                            text: v,
                            verticalAlignment: `top`,
                            withExternalLayout: !0,
                          }),
                          /*#__PURE__*/ l(h.div, {
                            className: `framer-1mxxnrh`,
                            "data-framer-name": `Spacer`,
                            layoutDependency: F,
                            layoutId: `P5VgahIDl`,
                          }),
                          /*#__PURE__*/ l(z, {
                            animated: !0,
                            className: `framer-ifhysu`,
                            Component: Un,
                            layoutDependency: F,
                            layoutId: `D1jhT3J6P`,
                            style: {
                              "--1ww558a": 1.5,
                              "--4rxgx6": `var(--token-1ef9e3a0-a7df-44ca-bec3-2c6070b20405, rgb(255, 255, 255))`,
                              rotate: 0,
                            },
                            variants: { mseYIrRIg: { rotate: 90 } },
                            ...nr({ mseYIrRIg: { Component: Zn } }, S, O),
                          }),
                        ],
                      }),
                      /*#__PURE__*/ l(h.div, {
                        className: `framer-kpnjcu`,
                        "data-framer-name": `Answer`,
                        layoutDependency: F,
                        layoutId: `vDQCdeBbO`,
                        style: { opacity: 1 },
                        variants: { mseYIrRIg: { opacity: 0 } },
                        children: /*#__PURE__*/ l(T, {
                          __fromCanvasComponent: !0,
                          children: /*#__PURE__*/ l(t, {
                            children: /*#__PURE__*/ l(h.p, {
                              className: `framer-styles-preset-o2x06q`,
                              "data-styles-preset": `pWARBbc57`,
                              dir: `auto`,
                              children: `Answer`,
                            }),
                          }),
                          className: `framer-13uglb2`,
                          fonts: [`Inter`],
                          layoutDependency: F,
                          layoutId: `iCqCSW2qQ`,
                          style: {
                            "--framer-link-text-color": `rgb(0, 153, 255)`,
                            "--framer-link-text-decoration": `underline`,
                          },
                          text: b,
                          verticalAlignment: `top`,
                          withExternalLayout: !0,
                        }),
                      }),
                    ],
                  }),
                  /*#__PURE__*/ l(B, {
                    children: /*#__PURE__*/ l(j, {
                      className: `framer-5k5dww-container`,
                      isAuthoredByUser: !0,
                      isModuleExternal: !0,
                      layoutDependency: F,
                      layoutId: `c2SpOvvd5-container`,
                      nodeId: `c2SpOvvd5`,
                      rendersWithMotion: !0,
                      scopeId: `whatlqX48`,
                      transformTemplate: lr,
                      children: /*#__PURE__*/ l($n, {
                        direction: `vertical`,
                        height: `100%`,
                        id: `c2SpOvvd5`,
                        layoutId: `c2SpOvvd5`,
                        width: `100%`,
                      }),
                    }),
                  }),
                ],
              }),
            }),
          }),
        });
      })),
      (gr = [
        `.framer-sosKP.framer-123pzpv, .framer-sosKP .framer-123pzpv { display: block; }`,
        `.framer-sosKP.framer-3zqkmc { align-content: flex-start; align-items: flex-start; cursor: pointer; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 20px; height: min-content; justify-content: flex-start; overflow: hidden; padding: 0px 24px 0px 24px; position: relative; width: 800px; will-change: var(--framer-will-change-override, transform); }`,
        `.framer-sosKP .framer-vh7aow { align-content: center; align-items: center; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: 1px; }`,
        `.framer-sosKP .framer-3lyjee { align-content: center; align-items: center; cursor: pointer; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; height: min-content; justify-content: space-between; overflow: hidden; padding: 24px 0px 24px 0px; position: relative; width: 100%; }`,
        `.framer-sosKP .framer-p4379m { flex: 1 0 0px; height: auto; position: relative; white-space: pre-wrap; width: 1px; word-break: break-word; word-wrap: break-word; }`,
        `.framer-sosKP .framer-1mxxnrh { align-self: stretch; flex: none; height: auto; overflow: visible; position: relative; width: 20px; }`,
        `.framer-sosKP .framer-ifhysu { aspect-ratio: 1 / 1; flex: none; height: auto; position: relative; width: 20px; }`,
        `.framer-sosKP .framer-kpnjcu { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: hidden; padding: 0px 24px 24px 0px; position: relative; width: 100%; }`,
        `.framer-sosKP .framer-13uglb2 { flex: none; height: auto; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-sosKP .framer-5k5dww-container { flex: none; height: auto; left: 50%; position: absolute; top: 0px; width: 467px; z-index: 1; }`,
        `.framer-sosKP.framer-v-ujeamk .framer-kpnjcu { left: 0px; pointer-events: none; position: absolute; right: 0px; top: 71px; width: unset; z-index: 1; }`,
        `.framer-sosKP.framer-v-ujeamk.hover .framer-kpnjcu { width: unset; }`,
        ...Ee,
        ...q,
        `.framer-sosKP[data-border="true"]::after, .framer-sosKP [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; corner-shape: inherit; pointer-events: none; }`,
      ]),
      ($ = w(hr, gr, `framer-sosKP`)),
      ($.displayName = `Question`),
      ($.defaultProps = { height: 120, width: 800 }),
      x($, {
        variant: {
          options: [`sHQphLqlM`, `mseYIrRIg`],
          optionTitles: [`Open`, `Closed`],
          title: `Variant`,
          type: U.Enum,
        },
        fbMdJnqyQ: {
          defaultValue: `Question`,
          displayTextArea: !0,
          title: `Title`,
          type: U.String,
        },
        onfbMdJnqyQChange: { changes: `fbMdJnqyQ`, type: U.ChangeHandler },
        AGXgjlkUg: { defaultValue: `Answer`, displayTextArea: !0, title: `Text`, type: U.String },
        onAGXgjlkUgChange: { changes: `AGXgjlkUg`, type: U.ChangeHandler },
      }),
      H(
        $,
        [
          {
            explicitInter: !0,
            fonts: [
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
                url: `../../assets/fonts/5vvr9Vy74if2I6bQbJvbw7SY1pQ.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
                url: `../../assets/fonts/EOr0mi4hNtlgWNn9if640EZzXCo.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+1F00-1FFF`,
                url: `../../assets/fonts/Y9k9QrlZAqio88Klkmbd8VoMQc.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0370-03FF`,
                url: `../../assets/fonts/OYrD2tBIBPvoJXiIHnLoOXnY9M.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
                url: `../../assets/fonts/JeYwfuaPfZHQhEG8U5gtPDZ7WQ.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
                url: `../../assets/fonts/GrgcKwrN6d3Uz8EwcLHZxwEfC4.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
                url: `../../assets/fonts/b6Y37FthZeALduNqHicBT6FutY.woff2`,
                weight: `400`,
              },
            ],
          },
          ...rr,
          ...I(Oe),
          ...I(J),
        ],
        { supportsExplicitInterCodegen: !0 }
      ));
  }))();
}
function vr(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var yr, br, xr, Sr, Cr, wr, Tr, Er, Dr, Or, kr, Ar;
function jr() {
  return (jr = e(() => {
    (d(),
      O(),
      b(),
      i(),
      _r(),
      (yr = S($)),
      (br = [`Vht87YZ2x`, `KHjXwn_0K`]),
      (xr = `framer-Rryln`),
      (Sr = { KHjXwn_0K: `framer-v-156a1nz`, Vht87YZ2x: `framer-v-1dxal59` }),
      (Cr = { damping: 60, delay: 0, mass: 1, stiffness: 500, type: `spring` }),
      (wr = (...e) => {
        for (let t of e) if (t && typeof t == `string`) return t;
      }),
      (Tr = ({ value: e, children: t }) => {
        let n = s(_),
          i = e ?? n.transition,
          a = r(() => ({ ...n, transition: i }), [JSON.stringify(i)]);
        return /*#__PURE__*/ l(_.Provider, { value: a, children: t });
      }),
      (Er = { Desktop: `Vht87YZ2x`, Mobile: `KHjXwn_0K` }),
      (Dr = h.create(t)),
      (Or = ({ height: e, id: t, width: n, ...r }) => ({
        ...r,
        variant: Er[r.variant] ?? r.variant ?? `Vht87YZ2x`,
      })),
      (kr = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (Ar = w(
        /* @__PURE__ */ u(function (e, t) {
          let n = o(null),
            r = t ?? n,
            i = f(),
            { activeLocale: a, setLocale: s } = G(),
            u = R(),
            { style: d, className: p, layoutId: m, variant: g, ..._ } = Or(e),
            {
              baseVariant: v,
              classNames: b,
              clearLoadingGesture: x,
              gestureHandlers: S,
              gestureVariant: C,
              isLoading: w,
              setGestureState: T,
              setVariant: D,
              variants: O,
            } = E({
              cycleOrder: br,
              defaultVariant: `Vht87YZ2x`,
              ref: r,
              variant: g,
              variantClassNames: Sr,
            }),
            A = kr(e, O),
            M = k(xr);
          return /*#__PURE__*/ l(y, {
            id: m ?? i,
            children: /*#__PURE__*/ l(Dr, {
              animate: O,
              initial: !1,
              children: /*#__PURE__*/ l(Tr, {
                value: Cr,
                children: /*#__PURE__*/ c(h.div, {
                  ..._,
                  ...S,
                  className: k(M, `framer-1dxal59`, p, b),
                  "data-framer-name": `Desktop`,
                  layoutDependency: A,
                  layoutId: `Vht87YZ2x`,
                  ref: r,
                  style: { ...d },
                  ...vr({ KHjXwn_0K: { "data-framer-name": `Mobile` } }, v, C),
                  children: [
                    /*#__PURE__*/ c(h.div, {
                      className: `framer-1txqlq2`,
                      "data-framer-name": `Left`,
                      layoutDependency: A,
                      layoutId: `OnUNzQ7J9`,
                      children: [
                        /*#__PURE__*/ l(B, {
                          height: 120,
                          width: `max((${u?.width || `100vw`} - 16px) / 2, 1px)`,
                          y: (u?.y || 0) + 0 + 0 + 0,
                          ...vr(
                            {
                              KHjXwn_0K: {
                                width: u?.width || `100vw`,
                                y:
                                  (u?.y || 0) +
                                  0 +
                                  (((u?.height || 620) - 0 - 800) / 2 + 0 + 0) +
                                  0 +
                                  0,
                              },
                            },
                            v,
                            C
                          ),
                          children: /*#__PURE__*/ l(j, {
                            className: `framer-17oe9h5-container`,
                            layoutDependency: A,
                            layoutId: `yrV0oHjWL-container`,
                            nodeId: `yrV0oHjWL`,
                            rendersWithMotion: !0,
                            scopeId: `SO1U8JGIc`,
                            children: /*#__PURE__*/ l($, {
                              AGXgjlkUg: `Yes. Nouva is built specifically for team workflows — with automation, output tracking, and collaboration built in. ChatGPT is a general tool. Nouva is a productivity platform.`,
                              fbMdJnqyQ: `Is Nouva really that different from ChatGPT?`,
                              height: `100%`,
                              id: `yrV0oHjWL`,
                              layoutId: `yrV0oHjWL`,
                              style: { width: `100%` },
                              variant: wr(`mseYIrRIg`),
                              width: `100%`,
                            }),
                          }),
                        }),
                        /*#__PURE__*/ l(B, {
                          height: 120,
                          width: `max((${u?.width || `100vw`} - 16px) / 2, 1px)`,
                          y: (u?.y || 0) + 0 + 0 + 136,
                          ...vr(
                            {
                              KHjXwn_0K: {
                                width: u?.width || `100vw`,
                                y:
                                  (u?.y || 0) +
                                  0 +
                                  (((u?.height || 620) - 0 - 800) / 2 + 0 + 0) +
                                  0 +
                                  136,
                              },
                            },
                            v,
                            C
                          ),
                          children: /*#__PURE__*/ l(j, {
                            className: `framer-1vp03ly-container`,
                            layoutDependency: A,
                            layoutId: `V9XdgzCEj-container`,
                            nodeId: `V9XdgzCEj`,
                            rendersWithMotion: !0,
                            scopeId: `SO1U8JGIc`,
                            children: /*#__PURE__*/ l($, {
                              AGXgjlkUg: `That's the whole point. Nouva learns your team's processes, preferences, and patterns — so every output feels like it was made for you, not generated for everyone.`,
                              fbMdJnqyQ: `Will it actually adapt to how we work?`,
                              height: `100%`,
                              id: `V9XdgzCEj`,
                              layoutId: `V9XdgzCEj`,
                              style: { width: `100%` },
                              variant: wr(`mseYIrRIg`),
                              width: `100%`,
                            }),
                          }),
                        }),
                        /*#__PURE__*/ l(B, {
                          height: 120,
                          width: `max((${u?.width || `100vw`} - 16px) / 2, 1px)`,
                          y: (u?.y || 0) + 0 + 0 + 272,
                          ...vr(
                            {
                              KHjXwn_0K: {
                                width: u?.width || `100vw`,
                                y:
                                  (u?.y || 0) +
                                  0 +
                                  (((u?.height || 620) - 0 - 800) / 2 + 0 + 0) +
                                  0 +
                                  272,
                              },
                            },
                            v,
                            C
                          ),
                          children: /*#__PURE__*/ l(j, {
                            className: `framer-dowmqy-container`,
                            layoutDependency: A,
                            layoutId: `yv7BfuTJY-container`,
                            nodeId: `yv7BfuTJY`,
                            rendersWithMotion: !0,
                            scopeId: `SO1U8JGIc`,
                            children: /*#__PURE__*/ l($, {
                              AGXgjlkUg: `Pro and Teams plans are unlimited. Starter plans include 30 tasks per month — enough to get started and see the difference immediately.`,
                              fbMdJnqyQ: `How much can my team produce with Nouva?`,
                              height: `100%`,
                              id: `yv7BfuTJY`,
                              layoutId: `yv7BfuTJY`,
                              style: { width: `100%` },
                              variant: wr(`mseYIrRIg`),
                              width: `100%`,
                            }),
                          }),
                        }),
                      ],
                    }),
                    /*#__PURE__*/ c(h.div, {
                      className: `framer-k0sspj`,
                      "data-framer-name": `Right`,
                      layoutDependency: A,
                      layoutId: `sRKHsxC0e`,
                      children: [
                        /*#__PURE__*/ l(B, {
                          height: 120,
                          width: `max((${u?.width || `100vw`} - 16px) / 2, 1px)`,
                          y: (u?.y || 0) + 0 + 0 + 0,
                          ...vr(
                            {
                              KHjXwn_0K: {
                                width: u?.width || `100vw`,
                                y:
                                  (u?.y || 0) +
                                  0 +
                                  (((u?.height || 620) - 0 - 800) / 2 + 392 + 16) +
                                  0 +
                                  0,
                              },
                            },
                            v,
                            C
                          ),
                          children: /*#__PURE__*/ l(j, {
                            className: `framer-1k4gu1w-container`,
                            layoutDependency: A,
                            layoutId: `ZDFsrIvjG-container`,
                            nodeId: `ZDFsrIvjG`,
                            rendersWithMotion: !0,
                            scopeId: `SO1U8JGIc`,
                            children: /*#__PURE__*/ l($, {
                              AGXgjlkUg: `Content creation, task automation, team collaboration, reporting, and more. New workflow types are added regularly based on user feedback.`,
                              fbMdJnqyQ: `What kind of workflows does Nouva support?`,
                              height: `100%`,
                              id: `ZDFsrIvjG`,
                              layoutId: `ZDFsrIvjG`,
                              style: { width: `100%` },
                              variant: wr(`mseYIrRIg`),
                              width: `100%`,
                            }),
                          }),
                        }),
                        /*#__PURE__*/ l(B, {
                          height: 120,
                          width: `max((${u?.width || `100vw`} - 16px) / 2, 1px)`,
                          y: (u?.y || 0) + 0 + 0 + 136,
                          ...vr(
                            {
                              KHjXwn_0K: {
                                width: u?.width || `100vw`,
                                y:
                                  (u?.y || 0) +
                                  0 +
                                  (((u?.height || 620) - 0 - 800) / 2 + 392 + 16) +
                                  0 +
                                  136,
                              },
                            },
                            v,
                            C
                          ),
                          children: /*#__PURE__*/ l(j, {
                            className: `framer-1xcpass-container`,
                            layoutDependency: A,
                            layoutId: `jXS8XBmtj-container`,
                            nodeId: `jXS8XBmtj`,
                            rendersWithMotion: !0,
                            scopeId: `SO1U8JGIc`,
                            children: /*#__PURE__*/ l($, {
                              AGXgjlkUg: `Absolutely. No contracts, no cancellation fees. You're in full control — cancel or downgrade whenever you want.`,
                              fbMdJnqyQ: `Can I cancel anytime?`,
                              height: `100%`,
                              id: `jXS8XBmtj`,
                              layoutId: `jXS8XBmtj`,
                              style: { width: `100%` },
                              variant: wr(`mseYIrRIg`),
                              width: `100%`,
                            }),
                          }),
                        }),
                        /*#__PURE__*/ l(B, {
                          height: 120,
                          width: `max((${u?.width || `100vw`} - 16px) / 2, 1px)`,
                          y: (u?.y || 0) + 0 + 0 + 272,
                          ...vr(
                            {
                              KHjXwn_0K: {
                                width: u?.width || `100vw`,
                                y:
                                  (u?.y || 0) +
                                  0 +
                                  (((u?.height || 620) - 0 - 800) / 2 + 392 + 16) +
                                  0 +
                                  272,
                              },
                            },
                            v,
                            C
                          ),
                          children: /*#__PURE__*/ l(j, {
                            className: `framer-u6fgpt-container`,
                            layoutDependency: A,
                            layoutId: `wALnhuoQ8-container`,
                            nodeId: `wALnhuoQ8`,
                            rendersWithMotion: !0,
                            scopeId: `SO1U8JGIc`,
                            children: /*#__PURE__*/ l($, {
                              AGXgjlkUg: `Yes. Everything your team produces in Nouva is fully encrypted and never shared with third parties. Your data is yours — always.`,
                              fbMdJnqyQ: `Is my data private?`,
                              height: `100%`,
                              id: `wALnhuoQ8`,
                              layoutId: `wALnhuoQ8`,
                              style: { width: `100%` },
                              variant: wr(`mseYIrRIg`),
                              width: `100%`,
                            }),
                          }),
                        }),
                      ],
                    }),
                  ],
                }),
              }),
            }),
          });
        }),
        [
          `@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }`,
          `.framer-Rryln.framer-6e76f9, .framer-Rryln .framer-6e76f9 { display: block; }`,
          `.framer-Rryln.framer-1dxal59 { align-content: flex-start; align-items: flex-start; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 16px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: 1120px; }`,
          `.framer-Rryln .framer-1txqlq2, .framer-Rryln .framer-k0sspj { align-content: center; align-items: center; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 16px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 1px; }`,
          `.framer-Rryln .framer-17oe9h5-container, .framer-Rryln .framer-1vp03ly-container, .framer-Rryln .framer-dowmqy-container, .framer-Rryln .framer-1k4gu1w-container, .framer-Rryln .framer-1xcpass-container, .framer-Rryln .framer-u6fgpt-container { flex: none; height: auto; position: relative; width: 100%; }`,
          `.framer-Rryln.framer-v-156a1nz.framer-1dxal59 { flex-direction: column; width: 400px; }`,
          `.framer-Rryln.framer-v-156a1nz .framer-1txqlq2, .framer-Rryln.framer-v-156a1nz .framer-k0sspj { flex: none; width: 100%; }`,
        ],
        `framer-Rryln`
      )),
      (Ar.displayName = `Accordion`),
      (Ar.defaultProps = { height: 251.5, width: 1120 }),
      x(Ar, {
        variant: {
          options: [`Vht87YZ2x`, `KHjXwn_0K`],
          optionTitles: [`Desktop`, `Mobile`],
          title: `Variant`,
          type: U.Enum,
        },
      }),
      H(Ar, [{ explicitInter: !0, fonts: [] }, ...yr], { supportsExplicitInterCodegen: !0 }),
      (Ar.loader = { load: (e, t) => (t.locale, Promise.allSettled([M($, {}, t)])) }));
  }))();
}
function Mr(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var Nr, Pr, Fr, Ir, Lr, Rr, zr, Br, Vr, Hr, Ur, Wr, Gr;
function Kr() {
  return (Kr = e(() => {
    (d(),
      O(),
      b(),
      i(),
      ve(),
      K(),
      (Nr = [`wOwe7v110`, `GOvZRkahz`]),
      (Pr = `framer-IuwL7`),
      (Fr = { GOvZRkahz: `framer-v-15n693v`, wOwe7v110: `framer-v-6pfipe` }),
      (Ir = { bounce: 0.2, delay: 0, duration: 0.4, type: `spring` }),
      (Lr = (e) =>
        typeof e == `object` && e && typeof e.src == `string`
          ? e
          : typeof e == `string`
            ? { src: e }
            : void 0),
      (Rr = ({ value: e, children: t }) => {
        let n = s(_),
          i = e ?? n.transition,
          a = r(() => ({ ...n, transition: i }), [JSON.stringify(i)]);
        return /*#__PURE__*/ l(_.Provider, { value: a, children: t });
      }),
      (zr = { Desktop: `wOwe7v110`, Mobile: `GOvZRkahz` }),
      (Br = h.create(t)),
      (Vr = ({ description: e, height: t, id: n, image: r, title: i, width: a, ...o }) => ({
        ...o,
        dZm0hyh3g: r ?? o.dZm0hyh3g,
        FhiYNC0n4: i ?? o.FhiYNC0n4 ?? `Title`,
        H1Nm3K1Qg: e ?? o.H1Nm3K1Qg ?? `Subtitle`,
        variant: zr[o.variant] ?? o.variant ?? `wOwe7v110`,
      })),
      (Hr = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (Ur = /*#__PURE__*/ u(function (e, n) {
        let r = o(null),
          i = n ?? r,
          a = f(),
          { activeLocale: s, setLocale: u } = G(),
          d = R(),
          {
            style: p,
            className: m,
            layoutId: g,
            variant: _,
            dZm0hyh3g: v,
            FhiYNC0n4: b,
            H1Nm3K1Qg: x,
            ...S
          } = Vr(e),
          {
            baseVariant: C,
            classNames: w,
            clearLoadingGesture: O,
            gestureHandlers: A,
            gestureVariant: j,
            isLoading: M,
            setGestureState: N,
            setVariant: P,
            variants: F,
          } = E({
            cycleOrder: Nr,
            defaultVariant: `wOwe7v110`,
            ref: i,
            variant: _,
            variantClassNames: Fr,
          }),
          I = Hr(e, F),
          L = k(Pr, xe, se);
        return /*#__PURE__*/ l(y, {
          id: g ?? a,
          children: /*#__PURE__*/ l(Br, {
            animate: F,
            initial: !1,
            children: /*#__PURE__*/ l(Rr, {
              value: Ir,
              children: /*#__PURE__*/ c(h.div, {
                ...S,
                ...A,
                className: k(L, `framer-6pfipe`, m, w),
                "data-border": !0,
                "data-framer-name": `Desktop`,
                layoutDependency: I,
                layoutId: `wOwe7v110`,
                ref: i,
                style: {
                  "--border-bottom-width": `1px`,
                  "--border-color": `var(--token-891636ab-fba1-4e2b-b7de-942af9e88b66, rgba(255, 255, 255, 0.03))`,
                  "--border-left-width": `1px`,
                  "--border-right-width": `1px`,
                  "--border-style": `solid`,
                  "--border-top-width": `1px`,
                  backgroundColor: `var(--token-8c339a8e-efec-400b-a87f-40a292101076, rgb(24, 24, 27))`,
                  borderBottomLeftRadius: 16,
                  borderBottomRightRadius: 16,
                  borderTopLeftRadius: 16,
                  borderTopRightRadius: 16,
                  ...p,
                },
                variants: {
                  GOvZRkahz: {
                    borderBottomLeftRadius: 25,
                    borderBottomRightRadius: 25,
                    borderTopLeftRadius: 25,
                    borderTopRightRadius: 25,
                  },
                },
                ...Mr({ GOvZRkahz: { "data-framer-name": `Mobile` } }, C, j),
                children: [
                  /*#__PURE__*/ l(h.div, {
                    className: `framer-1vv6h5y`,
                    "data-framer-name": `Image`,
                    layoutDependency: I,
                    layoutId: `HkhbtXead`,
                    style: {
                      backgroundColor: `var(--token-08a3158d-f1d9-4d31-9b02-fb3c051733d3, rgba(39, 39, 42, 0.1))`,
                      borderBottomLeftRadius: 10,
                      borderBottomRightRadius: 10,
                      borderTopLeftRadius: 10,
                      borderTopRightRadius: 10,
                      mask: `linear-gradient(0deg, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 25%) add`,
                      WebkitMask: `linear-gradient(0deg, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 25%) add`,
                    },
                    children: /*#__PURE__*/ l(ee, {
                      background: {
                        alt: ``,
                        fit: `fill`,
                        intrinsicHeight: 1200,
                        intrinsicWidth: 960,
                        loading: D((d?.y || 0) + 12 + 0 + 0),
                        sizes: `calc(${d?.width || `100vw`} - 24px)`,
                        ...Lr(v),
                      },
                      className: `framer-9w3tof`,
                      "data-framer-name": `BG`,
                      layoutDependency: I,
                      layoutId: `JficgdAzw`,
                    }),
                  }),
                  /*#__PURE__*/ l(h.div, {
                    className: `framer-ur7vgu`,
                    "data-framer-name": `Content`,
                    layoutDependency: I,
                    layoutId: `bJNU3fusE`,
                    children: /*#__PURE__*/ c(h.div, {
                      className: `framer-5dbc1j`,
                      "data-framer-name": `Title + Description`,
                      layoutDependency: I,
                      layoutId: `JbtYHzpsg`,
                      children: [
                        /*#__PURE__*/ l(T, {
                          __fromCanvasComponent: !0,
                          children: /*#__PURE__*/ l(t, {
                            children: /*#__PURE__*/ l(h.h3, {
                              className: `framer-styles-preset-1efpdce`,
                              "data-styles-preset": `AGwqkS8yv`,
                              dir: `auto`,
                              children: `Title`,
                            }),
                          }),
                          className: `framer-sx6sul`,
                          fonts: [`Inter`],
                          layoutDependency: I,
                          layoutId: `Y9ZiniIHE`,
                          style: {
                            "--framer-link-text-color": `rgb(0, 153, 255)`,
                            "--framer-link-text-decoration": `underline`,
                          },
                          text: b,
                          verticalAlignment: `top`,
                          withExternalLayout: !0,
                        }),
                        /*#__PURE__*/ l(T, {
                          __fromCanvasComponent: !0,
                          children: /*#__PURE__*/ l(t, {
                            children: /*#__PURE__*/ l(h.p, {
                              className: `framer-styles-preset-o2x06q`,
                              "data-styles-preset": `pWARBbc57`,
                              dir: `auto`,
                              children: `Subtitle`,
                            }),
                          }),
                          className: `framer-di3gpy`,
                          fonts: [`Inter`],
                          layoutDependency: I,
                          layoutId: `sf2pUUiXd`,
                          style: {
                            "--framer-link-text-color": `rgb(0, 153, 255)`,
                            "--framer-link-text-decoration": `underline`,
                          },
                          text: x,
                          verticalAlignment: `top`,
                          withExternalLayout: !0,
                        }),
                      ],
                    }),
                  }),
                ],
              }),
            }),
          }),
        });
      })),
      (Wr = [
        `.framer-IuwL7.framer-16j31df, .framer-IuwL7 .framer-16j31df { display: block; }`,
        `.framer-IuwL7.framer-6pfipe { align-content: flex-start; align-items: flex-start; cursor: default; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: flex-start; padding: 12px 12px 32px 12px; position: relative; width: 360px; }`,
        `.framer-IuwL7 .framer-1vv6h5y { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: 336px; justify-content: center; overflow: hidden; padding: 0px; position: relative; width: 100%; will-change: var(--framer-will-change-override, transform); }`,
        `.framer-IuwL7 .framer-9w3tof { -webkit-user-select: none; bottom: 0px; flex: none; left: 0px; overflow: visible; pointer-events: none; position: absolute; right: 0px; top: 0px; user-select: none; z-index: 0; }`,
        `.framer-IuwL7 .framer-ur7vgu { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 16px; height: min-content; justify-content: flex-start; overflow: hidden; padding: 0px 12px 0px 12px; position: relative; width: 100%; }`,
        `.framer-IuwL7 .framer-5dbc1j { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 6px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
        `.framer-IuwL7 .framer-sx6sul, .framer-IuwL7 .framer-di3gpy { flex: none; height: auto; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-IuwL7.framer-v-15n693v.framer-6pfipe { width: 394px; }`,
        ...ye,
        ...q,
        `.framer-IuwL7[data-border="true"]::after, .framer-IuwL7 [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; corner-shape: inherit; pointer-events: none; }`,
      ]),
      (Gr = w(Ur, Wr, `framer-IuwL7`)),
      (Gr.displayName = `Feature Card`),
      (Gr.defaultProps = { height: 459, width: 360 }),
      x(Gr, {
        variant: {
          options: [`wOwe7v110`, `GOvZRkahz`],
          optionTitles: [`Desktop`, `Mobile`],
          title: `Variant`,
          type: U.Enum,
        },
        dZm0hyh3g: { title: `Image`, type: U.ResponsiveImage },
        FhiYNC0n4: { defaultValue: `Title`, displayTextArea: !1, title: `Title`, type: U.String },
        onFhiYNC0n4Change: { changes: `FhiYNC0n4`, type: U.ChangeHandler },
        H1Nm3K1Qg: {
          defaultValue: `Subtitle`,
          displayTextArea: !1,
          title: `Description`,
          type: U.String,
        },
        onH1Nm3K1QgChange: { changes: `H1Nm3K1Qg`, type: U.ChangeHandler },
      }),
      H(
        Gr,
        [
          {
            explicitInter: !0,
            fonts: [
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
                url: `../../assets/fonts/5vvr9Vy74if2I6bQbJvbw7SY1pQ.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
                url: `../../assets/fonts/EOr0mi4hNtlgWNn9if640EZzXCo.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+1F00-1FFF`,
                url: `../../assets/fonts/Y9k9QrlZAqio88Klkmbd8VoMQc.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0370-03FF`,
                url: `../../assets/fonts/OYrD2tBIBPvoJXiIHnLoOXnY9M.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
                url: `../../assets/fonts/JeYwfuaPfZHQhEG8U5gtPDZ7WQ.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
                url: `../../assets/fonts/GrgcKwrN6d3Uz8EwcLHZxwEfC4.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
                url: `../../assets/fonts/b6Y37FthZeALduNqHicBT6FutY.woff2`,
                weight: `400`,
              },
            ],
          },
          ...I(be),
          ...I(J),
        ],
        { supportsExplicitInterCodegen: !0 }
      ));
  }))();
}
function qr(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var Jr, Yr, Xr, Zr, Qr, $r, ei, ti, ni, ri, ii, ai, oi;
function si() {
  return (si = e(() => {
    (d(),
      O(),
      b(),
      i(),
      K(),
      me(),
      (Jr = [`IK5cgW028`, `FCWQN5ZHx`]),
      (Yr = `framer-1Lgmz`),
      (Xr = { FCWQN5ZHx: `framer-v-1ir7jw`, IK5cgW028: `framer-v-qr7b30` }),
      (Zr = { bounce: 0.2, delay: 0, duration: 0.4, type: `spring` }),
      (Qr = (e) =>
        typeof e == `object` && e && typeof e.src == `string`
          ? e
          : typeof e == `string`
            ? { src: e }
            : void 0),
      ($r = ({ value: e, children: t }) => {
        let n = s(_),
          i = e ?? n.transition,
          a = r(() => ({ ...n, transition: i }), [JSON.stringify(i)]);
        return /*#__PURE__*/ l(_.Provider, { value: a, children: t });
      }),
      (ei = { Default: `IK5cgW028`, Mobile: `FCWQN5ZHx` }),
      (ti = h.create(t)),
      (ni = ({
        height: e,
        id: t,
        name1: n,
        profilePicture: r,
        role: i,
        testimonial: a,
        width: o,
        ...s
      }) => ({
        ...s,
        KifsrrMzO: a ?? s.KifsrrMzO ?? `Testimonial`,
        rknUSULzQ: i ?? s.rknUSULzQ ?? `Role`,
        T4t9oIdRG: r ?? s.T4t9oIdRG,
        variant: ei[s.variant] ?? s.variant ?? `IK5cgW028`,
        wXQnJerem: n ?? s.wXQnJerem ?? `Name`,
      })),
      (ri = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (ii = /*#__PURE__*/ u(function (e, n) {
        let r = o(null),
          i = n ?? r,
          a = f(),
          { activeLocale: s, setLocale: u } = G(),
          d = R(),
          {
            style: p,
            className: m,
            layoutId: g,
            variant: _,
            KifsrrMzO: v,
            T4t9oIdRG: b,
            wXQnJerem: x,
            rknUSULzQ: S,
            ...C
          } = ni(e),
          {
            baseVariant: w,
            classNames: O,
            clearLoadingGesture: A,
            gestureHandlers: j,
            gestureVariant: M,
            isLoading: N,
            setGestureState: P,
            setVariant: F,
            variants: I,
          } = E({
            cycleOrder: Jr,
            defaultVariant: `IK5cgW028`,
            ref: i,
            variant: _,
            variantClassNames: Xr,
          }),
          L = ri(e, I),
          z = k(Yr, se, _e);
        return /*#__PURE__*/ l(y, {
          id: g ?? a,
          children: /*#__PURE__*/ l(ti, {
            animate: I,
            initial: !1,
            children: /*#__PURE__*/ l($r, {
              value: Zr,
              children: /*#__PURE__*/ l(h.div, {
                ...C,
                ...j,
                className: k(z, `framer-qr7b30`, m, O),
                "data-border": !0,
                "data-framer-name": `Default`,
                layoutDependency: L,
                layoutId: `IK5cgW028`,
                ref: i,
                style: {
                  "--border-bottom-width": `1px`,
                  "--border-color": `var(--token-891636ab-fba1-4e2b-b7de-942af9e88b66, rgba(255, 255, 255, 0.03))`,
                  "--border-left-width": `1px`,
                  "--border-right-width": `1px`,
                  "--border-style": `solid`,
                  "--border-top-width": `1px`,
                  backgroundColor: `var(--token-8c339a8e-efec-400b-a87f-40a292101076, rgb(24, 24, 27))`,
                  borderBottomLeftRadius: 16,
                  borderBottomRightRadius: 16,
                  borderTopLeftRadius: 16,
                  borderTopRightRadius: 16,
                  ...p,
                },
                ...qr({ FCWQN5ZHx: { "data-framer-name": `Mobile` } }, w, M),
                children: /*#__PURE__*/ c(h.div, {
                  className: `framer-1blzaho`,
                  "data-framer-name": `Container`,
                  layoutDependency: L,
                  layoutId: `xmKWGDLy_`,
                  children: [
                    /*#__PURE__*/ l(T, {
                      __fromCanvasComponent: !0,
                      children: /*#__PURE__*/ l(t, {
                        children: /*#__PURE__*/ l(h.p, {
                          className: `framer-styles-preset-o2x06q`,
                          "data-styles-preset": `pWARBbc57`,
                          dir: `auto`,
                          children: `Testimonial`,
                        }),
                      }),
                      className: `framer-8mgnsd`,
                      fonts: [`Inter`],
                      layoutDependency: L,
                      layoutId: `MFI4kf04Y`,
                      style: {
                        "--framer-link-text-color": `rgb(0, 153, 255)`,
                        "--framer-link-text-decoration": `underline`,
                      },
                      text: v,
                      verticalAlignment: `top`,
                      withExternalLayout: !0,
                    }),
                    /*#__PURE__*/ c(h.div, {
                      className: `framer-1o5prv2`,
                      "data-framer-name": `Customer`,
                      layoutDependency: L,
                      layoutId: `QbjbEOzSo`,
                      children: [
                        /*#__PURE__*/ l(ee, {
                          background: {
                            alt: ``,
                            fit: `fill`,
                            loading: D(
                              (d?.y || 0) +
                                24 +
                                0 +
                                0 +
                                (116 +
                                  ((Math.max(0, ((d?.height || 200) - 48 - 0) / 1) * 1 - 0 - 326) /
                                    1) *
                                    1) +
                                73
                            ),
                            pixelHeight: 1200,
                            pixelWidth: 673,
                            sizes: `40px`,
                            ...Qr(b),
                          },
                          className: `framer-h8ecs0`,
                          layoutDependency: L,
                          layoutId: `nFlbYv_oH`,
                          style: {
                            borderBottomLeftRadius: 8,
                            borderBottomRightRadius: 8,
                            borderTopLeftRadius: 8,
                            borderTopRightRadius: 8,
                            filter: `grayscale(0.75)`,
                            WebkitFilter: `grayscale(0.75)`,
                          },
                          ...qr(
                            {
                              FCWQN5ZHx: {
                                background: {
                                  alt: ``,
                                  fit: `fill`,
                                  loading: D(
                                    (d?.y || 0) +
                                      16 +
                                      0 +
                                      0 +
                                      (116 +
                                        ((Math.max(0, ((d?.height || 200) - 32 - 0) / 1) * 1 -
                                          0 -
                                          326) /
                                          1) *
                                          1) +
                                      73
                                  ),
                                  pixelHeight: 1200,
                                  pixelWidth: 673,
                                  sizes: `40px`,
                                  ...Qr(b),
                                },
                              },
                            },
                            w,
                            M
                          ),
                        }),
                        /*#__PURE__*/ c(h.div, {
                          className: `framer-1r5t54v`,
                          "data-framer-name": `Details`,
                          layoutDependency: L,
                          layoutId: `Jop8rZVFq`,
                          children: [
                            /*#__PURE__*/ l(T, {
                              __fromCanvasComponent: !0,
                              children: /*#__PURE__*/ l(t, {
                                children: /*#__PURE__*/ l(h.p, {
                                  className: `framer-styles-preset-tikebb`,
                                  "data-styles-preset": `udeOexs7K`,
                                  dir: `auto`,
                                  style: {
                                    "--framer-text-alignment": `left`,
                                    "--framer-text-color": `var(--extracted-r6o4lv, var(--token-1ef9e3a0-a7df-44ca-bec3-2c6070b20405, rgb(255, 255, 255)))`,
                                  },
                                  children: `Name`,
                                }),
                              }),
                              className: `framer-hg1mgs`,
                              fonts: [`Inter`],
                              layoutDependency: L,
                              layoutId: `KJOQ6fdBz`,
                              style: {
                                "--extracted-r6o4lv": `var(--token-1ef9e3a0-a7df-44ca-bec3-2c6070b20405, rgb(255, 255, 255))`,
                                "--framer-link-text-color": `rgb(0, 153, 255)`,
                                "--framer-link-text-decoration": `underline`,
                              },
                              text: x,
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                            }),
                            /*#__PURE__*/ l(T, {
                              __fromCanvasComponent: !0,
                              children: /*#__PURE__*/ l(t, {
                                children: /*#__PURE__*/ l(h.p, {
                                  className: `framer-styles-preset-tikebb`,
                                  "data-styles-preset": `udeOexs7K`,
                                  dir: `auto`,
                                  style: { "--framer-text-alignment": `left` },
                                  children: `Role`,
                                }),
                              }),
                              className: `framer-p30hc7`,
                              fonts: [`Inter`],
                              layoutDependency: L,
                              layoutId: `ZBMQi9hDQ`,
                              style: {
                                "--framer-link-text-color": `rgb(0, 153, 255)`,
                                "--framer-link-text-decoration": `underline`,
                              },
                              text: S,
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
              }),
            }),
          }),
        });
      })),
      (ai = [
        `.framer-1Lgmz.framer-1k9ppvm, .framer-1Lgmz .framer-1k9ppvm { display: block; }`,
        `.framer-1Lgmz.framer-qr7b30 { align-content: flex-start; align-items: flex-start; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 24px; height: 200px; justify-content: flex-start; overflow: visible; padding: 24px; position: relative; width: 300px; }`,
        `.framer-1Lgmz .framer-1blzaho { align-content: flex-start; align-items: flex-start; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; height: 1px; justify-content: space-between; overflow: hidden; padding: 0px; position: relative; width: 100%; }`,
        `.framer-1Lgmz .framer-8mgnsd, .framer-1Lgmz .framer-hg1mgs, .framer-1Lgmz .framer-p30hc7 { flex: none; height: auto; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-1Lgmz .framer-1o5prv2 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
        `.framer-1Lgmz .framer-h8ecs0 { -webkit-user-select: none; aspect-ratio: 1 / 1; flex: none; height: auto; max-width: 180px; overflow: hidden; pointer-events: none; position: relative; user-select: none; width: 40px; will-change: var(--framer-will-change-override, transform); }`,
        `.framer-1Lgmz .framer-1r5t54v { align-content: flex-start; align-items: flex-start; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; overflow: hidden; padding: 0px; position: relative; width: 1px; }`,
        `.framer-1Lgmz.framer-v-1ir7jw.framer-qr7b30 { padding: 16px; }`,
        ...q,
        ...he,
        `.framer-1Lgmz[data-border="true"]::after, .framer-1Lgmz [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; corner-shape: inherit; pointer-events: none; }`,
      ]),
      (oi = w(ii, ai, `framer-1Lgmz`)),
      (oi.displayName = `Testimonial Card`),
      (oi.defaultProps = { height: 200, width: 300 }),
      x(oi, {
        variant: {
          options: [`IK5cgW028`, `FCWQN5ZHx`],
          optionTitles: [`Default`, `Mobile`],
          title: `Variant`,
          type: U.Enum,
        },
        KifsrrMzO: {
          defaultValue: `Testimonial`,
          displayTextArea: !0,
          title: `Testimonial`,
          type: U.String,
        },
        onKifsrrMzOChange: { changes: `KifsrrMzO`, type: U.ChangeHandler },
        T4t9oIdRG: { title: `Profile Picture`, type: U.ResponsiveImage },
        wXQnJerem: { defaultValue: `Name`, title: `Name`, type: U.String },
        onwXQnJeremChange: { changes: `wXQnJerem`, type: U.ChangeHandler },
        rknUSULzQ: { defaultValue: `Role`, title: `Role`, type: U.String },
        onrknUSULzQChange: { changes: `rknUSULzQ`, type: U.ChangeHandler },
      }),
      H(
        oi,
        [
          {
            explicitInter: !0,
            fonts: [
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
                url: `../../assets/fonts/5vvr9Vy74if2I6bQbJvbw7SY1pQ.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
                url: `../../assets/fonts/EOr0mi4hNtlgWNn9if640EZzXCo.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+1F00-1FFF`,
                url: `../../assets/fonts/Y9k9QrlZAqio88Klkmbd8VoMQc.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0370-03FF`,
                url: `../../assets/fonts/OYrD2tBIBPvoJXiIHnLoOXnY9M.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
                url: `../../assets/fonts/JeYwfuaPfZHQhEG8U5gtPDZ7WQ.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
                url: `../../assets/fonts/GrgcKwrN6d3Uz8EwcLHZxwEfC4.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
                url: `../../assets/fonts/b6Y37FthZeALduNqHicBT6FutY.woff2`,
                weight: `400`,
              },
            ],
          },
          ...I(J),
          ...I(ge),
        ],
        { supportsExplicitInterCodegen: !0 }
      ));
  }))();
}
function ci(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var li, ui, di, fi, pi, mi, hi, gi, _i, vi, yi, bi, xi, Si, Ci, wi, Ti, Ei, Di;
function Oi() {
  return (Oi = e(() => {
    (d(),
      O(),
      b(),
      i(),
      we(),
      K(),
      ce(),
      (li = S(fe)),
      (ui = V(ne(j))),
      (di = [`NpzxSz9bv`, `CZ1GmtXR2`]),
      (fi = `framer-43srV`),
      (pi = { CZ1GmtXR2: `framer-v-i74lul`, NpzxSz9bv: `framer-v-1mqcgyi` }),
      (mi = { bounce: 0.2, delay: 0, duration: 0.4, type: `spring` }),
      (hi = (e) =>
        typeof e == `object` && e && typeof e.src == `string`
          ? e
          : typeof e == `string`
            ? { src: e }
            : void 0),
      (gi = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: { bounce: 0.5, delay: 0.6, duration: 0.4, type: `spring` },
        x: 0,
        y: 0,
      }),
      (_i = {
        opacity: 0.001,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        x: 0,
        y: 8,
      }),
      (vi = (...e) => {
        for (let t of e) if (t && typeof t == `string`) return t;
      }),
      (yi = ({ value: e, children: t }) => {
        let n = s(_),
          i = e ?? n.transition,
          a = r(() => ({ ...n, transition: i }), [JSON.stringify(i)]);
        return /*#__PURE__*/ l(_.Provider, { value: a, children: t });
      }),
      (bi = { Desktop: `NpzxSz9bv`, Mobile: `CZ1GmtXR2` }),
      (xi = h.create(t)),
      (Si = (e, t) => {
        let [n, r] = a(e),
          [i, o] = a(e);
        return t ? [e, t] : (e !== i && (r(e), o(e)), [n, r]);
      }),
      (Ci = ({
        buttonLink: e,
        buttonText: t,
        height: n,
        id: r,
        image: i,
        newTab: a,
        subtitle: o,
        title: s,
        width: c,
        ...l
      }) => ({
        ...l,
        c6ROAMHtA: s ?? l.c6ROAMHtA ?? `Title`,
        GrN3y4cXI: i ?? l.GrN3y4cXI,
        IHcUDPoP0: o ?? l.IHcUDPoP0 ?? `Subtitle`,
        jzxfIGfEl: a ?? l.jzxfIGfEl ?? !1,
        lXEod2_cI: t ?? l.lXEod2_cI ?? `Get started`,
        oNb9FSHbr: e ?? l.oNb9FSHbr,
        variant: bi[l.variant] ?? l.variant ?? `NpzxSz9bv`,
      })),
      (wi = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (Ti = /*#__PURE__*/ u(function (e, n) {
        let r = o(null),
          i = n ?? r,
          a = f(),
          { activeLocale: s, setLocale: u } = G(),
          d = R(),
          {
            style: p,
            className: m,
            layoutId: g,
            variant: _,
            GrN3y4cXI: v,
            c6ROAMHtA: b,
            IHcUDPoP0: x,
            lXEod2_cI: S,
            onlXEod2_cIChange: C,
            oNb9FSHbr: w,
            jzxfIGfEl: O,
            onjzxfIGfElChange: A,
            ...j
          } = Ci(e),
          [M, N] = Si(S, C),
          [P, F] = Si(O, A),
          {
            baseVariant: I,
            classNames: L,
            clearLoadingGesture: z,
            gestureHandlers: te,
            gestureVariant: V,
            isLoading: H,
            setGestureState: ne,
            setVariant: U,
            variants: re,
          } = E({
            cycleOrder: di,
            defaultVariant: `NpzxSz9bv`,
            ref: i,
            variant: _,
            variantClassNames: pi,
          }),
          W = wi(e, re),
          ie = k(fi, ke, se);
        return /*#__PURE__*/ l(y, {
          id: g ?? a,
          children: /*#__PURE__*/ l(xi, {
            animate: re,
            initial: !1,
            children: /*#__PURE__*/ l(yi, {
              value: mi,
              children: /*#__PURE__*/ l(h.div, {
                ...j,
                ...te,
                className: k(ie, `framer-1mqcgyi`, m, L),
                "data-border": !0,
                "data-framer-name": `Desktop`,
                layoutDependency: W,
                layoutId: `NpzxSz9bv`,
                ref: i,
                style: {
                  "--border-bottom-width": `1px`,
                  "--border-color": `var(--token-891636ab-fba1-4e2b-b7de-942af9e88b66, rgba(255, 255, 255, 0.03))`,
                  "--border-left-width": `1px`,
                  "--border-right-width": `1px`,
                  "--border-style": `solid`,
                  "--border-top-width": `1px`,
                  backgroundColor: `var(--token-8c339a8e-efec-400b-a87f-40a292101076, rgb(24, 24, 27))`,
                  borderBottomLeftRadius: 16,
                  borderBottomRightRadius: 16,
                  borderTopLeftRadius: 16,
                  borderTopRightRadius: 16,
                  ...p,
                },
                ...ci({ CZ1GmtXR2: { "data-framer-name": `Mobile` } }, I, V),
                children: /*#__PURE__*/ c(h.div, {
                  className: `framer-1qmw76o`,
                  "data-framer-name": `Container`,
                  layoutDependency: W,
                  layoutId: `zzrtl7zuI`,
                  children: [
                    /*#__PURE__*/ l(ee, {
                      background: {
                        alt: ``,
                        fit: `fill`,
                        loading: D((d?.y || 0) + (12 + ((d?.height || 474) - 24 - 450) / 2) + 0),
                        pixelHeight: 1856,
                        pixelWidth: 2464,
                        sizes: `min(max((max(${d?.width || `100vw`} - 24px, 1px) - 48px) / 2, 1px), max(${d?.width || `100vw`} - 24px, 1px))`,
                        ...hi(v),
                      },
                      className: `framer-8f70eo`,
                      layoutDependency: W,
                      layoutId: `bWdt4DRxM`,
                      style: {
                        borderBottomLeftRadius: 10,
                        borderBottomRightRadius: 10,
                        borderTopLeftRadius: 10,
                        borderTopRightRadius: 10,
                        mask: `linear-gradient(0deg, rgba(0,0,0,0) 0%, rgb(0, 0, 0) 25%) add`,
                        WebkitMask: `linear-gradient(0deg, rgba(0,0,0,0) 0%, rgb(0, 0, 0) 25%) add`,
                      },
                      ...ci(
                        {
                          CZ1GmtXR2: {
                            background: {
                              alt: ``,
                              fit: `fill`,
                              loading: D(
                                (d?.y || 0) +
                                  12 +
                                  (((d?.height || 628.5) - 44 - 677.4) / 2 + 0 + 0) +
                                  0 +
                                  0
                              ),
                              pixelHeight: 1856,
                              pixelWidth: 2464,
                              sizes: `calc(${d?.width || `100vw`} - 24px)`,
                              ...hi(v),
                            },
                          },
                        },
                        I,
                        V
                      ),
                    }),
                    /*#__PURE__*/ c(h.div, {
                      className: `framer-ki7qma`,
                      "data-framer-name": `Content`,
                      layoutDependency: W,
                      layoutId: `Y0ikYR9kz`,
                      children: [
                        /*#__PURE__*/ c(h.div, {
                          className: `framer-1gpq2yt`,
                          "data-framer-name": `Title + Subtitle`,
                          layoutDependency: W,
                          layoutId: `k9yE12nvA`,
                          children: [
                            /*#__PURE__*/ l(T, {
                              __fromCanvasComponent: !0,
                              children: /*#__PURE__*/ l(t, {
                                children: /*#__PURE__*/ l(h.h3, {
                                  className: `framer-styles-preset-qq5w07`,
                                  "data-styles-preset": `cHgOnkB6N`,
                                  dir: `auto`,
                                  children: `Title`,
                                }),
                              }),
                              className: `framer-bo1z0v`,
                              "data-framer-name": `Title`,
                              fonts: [`Inter`],
                              layoutDependency: W,
                              layoutId: `uTa7MKnqR`,
                              style: { "--framer-paragraph-spacing": `0px` },
                              text: b,
                              verticalAlignment: `center`,
                              withExternalLayout: !0,
                            }),
                            /*#__PURE__*/ l(T, {
                              __fromCanvasComponent: !0,
                              children: /*#__PURE__*/ l(t, {
                                children: /*#__PURE__*/ l(h.p, {
                                  className: `framer-styles-preset-o2x06q`,
                                  "data-styles-preset": `pWARBbc57`,
                                  dir: `auto`,
                                  children: `Subtitle`,
                                }),
                              }),
                              className: `framer-p4yyw8`,
                              "data-framer-name": `Subtitle`,
                              fonts: [`Inter`],
                              layoutDependency: W,
                              layoutId: `EF_wmlopX`,
                              style: { "--framer-paragraph-spacing": `0px` },
                              text: x,
                              verticalAlignment: `center`,
                              withExternalLayout: !0,
                            }),
                          ],
                        }),
                        /*#__PURE__*/ l(B, {
                          height: 44,
                          y:
                            (d?.y || 0) +
                            (12 + ((d?.height || 474) - 24 - 450) / 2) +
                            0 +
                            0 +
                            299.7,
                          ...ci(
                            {
                              CZ1GmtXR2: {
                                y:
                                  (d?.y || 0) +
                                  12 +
                                  (((d?.height || 628.5) - 44 - 677.4) / 2 + 0 + 0) +
                                  0 +
                                  440 +
                                  0 +
                                  193.4,
                              },
                            },
                            I,
                            V
                          ),
                          children: /*#__PURE__*/ l(ui, {
                            __perspectiveFX: !1,
                            __smartComponentFX: !0,
                            __targetOpacity: 1,
                            animate: gi,
                            className: `framer-1y9e7k-container`,
                            "data-framer-appear-id": `1y9e7k`,
                            initial: _i,
                            layoutDependency: W,
                            layoutId: `N2XF_ymKq-container`,
                            nodeId: `N2XF_ymKq`,
                            optimized: !0,
                            rendersWithMotion: !0,
                            scopeId: `y4Sa71CVI`,
                            children: /*#__PURE__*/ l(fe, {
                              El9F8HrxX: P,
                              gQthYzA39: w,
                              height: `100%`,
                              id: `N2XF_ymKq`,
                              jMQ3m6yRn: M,
                              layoutId: `N2XF_ymKq`,
                              onEl9F8HrxXChange: F,
                              onjMQ3m6yRnChange: N,
                              style: { height: `100%` },
                              variant: vi(`sdqZYQAlU`),
                              width: `100%`,
                              ...ci({ CZ1GmtXR2: { variant: vi(`eZWJxuKbN`) } }, I, V),
                            }),
                          }),
                        }),
                      ],
                    }),
                  ],
                }),
              }),
            }),
          }),
        });
      })),
      (Ei = [
        `.framer-43srV.framer-hatpe0, .framer-43srV .framer-hatpe0 { display: block; }`,
        `.framer-43srV.framer-1mqcgyi { align-content: center; align-items: center; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; max-height: calc(var(--framer-viewport-height, 100vh) * 0.9); overflow: hidden; padding: 12px; position: relative; width: 1120px; will-change: var(--framer-will-change-override, transform); }`,
        `.framer-43srV .framer-1qmw76o { align-content: center; align-items: center; display: flex; flex: 1 0 0px; flex-direction: row; flex-wrap: nowrap; gap: 48px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 1px; }`,
        `.framer-43srV .framer-8f70eo { -webkit-user-select: none; flex: 1 0 0px; height: 450px; max-height: 100%; max-width: 100%; overflow: hidden; pointer-events: none; position: relative; user-select: none; width: 1px; will-change: var(--framer-will-change-override, transform); }`,
        `.framer-43srV .framer-ki7qma { align-content: flex-start; align-items: flex-start; align-self: stretch; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 24px; height: auto; justify-content: center; overflow: visible; padding: 0px; position: relative; width: 1px; }`,
        `.framer-43srV .framer-1gpq2yt { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 12px; height: min-content; justify-content: center; max-width: 400px; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
        `.framer-43srV .framer-bo1z0v { flex: none; height: auto; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-43srV .framer-p4yyw8 { flex: none; height: auto; max-width: 90%; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-43srV .framer-1y9e7k-container { flex: none; height: 44px; position: relative; width: auto; }`,
        `.framer-43srV.framer-v-i74lul.framer-1mqcgyi { align-content: flex-start; align-items: flex-start; flex-direction: column; max-height: unset; padding: 12px 12px 32px 12px; width: 390px; }`,
        `.framer-43srV.framer-v-i74lul .framer-1qmw76o { flex: none; flex-direction: column; gap: 40px; order: 0; width: 100%; }`,
        `.framer-43srV.framer-v-i74lul .framer-8f70eo { flex: none; height: 400px; order: 0; width: 100%; }`,
        `.framer-43srV.framer-v-i74lul .framer-ki7qma { align-self: unset; flex: none; height: min-content; order: 1; padding: 0px 12px 0px 12px; width: 100%; }`,
        `.framer-43srV.framer-v-i74lul .framer-p4yyw8 { max-width: unset; }`,
        ...Te,
        ...q,
        `.framer-43srV[data-border="true"]::after, .framer-43srV [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; corner-shape: inherit; pointer-events: none; }`,
      ]),
      (Di = w(Ti, Ei, `framer-43srV`)),
      (Di.displayName = `Feature Block Card`),
      (Di.defaultProps = { height: 474, width: 1120 }),
      x(Di, {
        variant: {
          options: [`NpzxSz9bv`, `CZ1GmtXR2`],
          optionTitles: [`Desktop`, `Mobile`],
          title: `Variant`,
          type: U.Enum,
        },
        GrN3y4cXI: { title: `Image`, type: U.ResponsiveImage },
        c6ROAMHtA: { defaultValue: `Title`, displayTextArea: !1, title: `Title`, type: U.String },
        onc6ROAMHtAChange: { changes: `c6ROAMHtA`, type: U.ChangeHandler },
        IHcUDPoP0: {
          defaultValue: `Subtitle`,
          displayTextArea: !1,
          title: `Subtitle`,
          type: U.String,
        },
        onIHcUDPoP0Change: { changes: `IHcUDPoP0`, type: U.ChangeHandler },
        lXEod2_cI: {
          defaultValue: `Get started`,
          displayTextArea: !1,
          title: `Button text`,
          type: U.String,
        },
        onlXEod2_cIChange: { changes: `lXEod2_cI`, type: U.ChangeHandler },
        oNb9FSHbr: { title: `Button link`, type: U.Link },
        jzxfIGfEl: { defaultValue: !1, title: `New Tab`, type: U.Boolean },
        onjzxfIGfElChange: { changes: `jzxfIGfEl`, type: U.ChangeHandler },
      }),
      H(
        Di,
        [
          {
            explicitInter: !0,
            fonts: [
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
                url: `../../assets/fonts/5vvr9Vy74if2I6bQbJvbw7SY1pQ.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
                url: `../../assets/fonts/EOr0mi4hNtlgWNn9if640EZzXCo.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+1F00-1FFF`,
                url: `../../assets/fonts/Y9k9QrlZAqio88Klkmbd8VoMQc.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0370-03FF`,
                url: `../../assets/fonts/OYrD2tBIBPvoJXiIHnLoOXnY9M.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
                url: `../../assets/fonts/JeYwfuaPfZHQhEG8U5gtPDZ7WQ.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
                url: `../../assets/fonts/GrgcKwrN6d3Uz8EwcLHZxwEfC4.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
                url: `../../assets/fonts/b6Y37FthZeALduNqHicBT6FutY.woff2`,
                weight: `400`,
              },
            ],
          },
          ...li,
          ...I(De),
          ...I(J),
        ],
        { supportsExplicitInterCodegen: !0 }
      ),
      (Di.loader = { load: (e, t) => (t.locale, Promise.allSettled([M(fe, {}, t)])) }));
  }))();
}
function ki(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var Ai, ji, Mi, Ni, Pi, Fi, Ii, Li, Ri, zi, Bi, Vi;
function Hi() {
  return (Hi = e(() => {
    (d(),
      O(),
      b(),
      i(),
      Je(),
      (Ai = [`aT0fj3Xyc`, `FW4agccEA`, `q3mDf_NWY`]),
      (ji = `framer-BEyCX`),
      (Mi = {
        aT0fj3Xyc: `framer-v-1m31igb`,
        FW4agccEA: `framer-v-m4r7xj`,
        q3mDf_NWY: `framer-v-5b684`,
      }),
      (Ni = { bounce: 0.2, delay: 0, duration: 0.4, type: `spring` }),
      (Pi = ({ value: e, children: t }) => {
        let n = s(_),
          i = e ?? n.transition,
          a = r(() => ({ ...n, transition: i }), [JSON.stringify(i)]);
        return /*#__PURE__*/ l(_.Provider, { value: a, children: t });
      }),
      (Fi = { "Dark Shadow": `FW4agccEA`, Default: `aT0fj3Xyc`, Second: `q3mDf_NWY` }),
      (Ii = h.create(t)),
      (Li = ({ height: e, id: t, text: n, width: r, ...i }) => ({
        ...i,
        cxhyrQPNm: n ?? i.cxhyrQPNm ?? `Step 1`,
        variant: Fi[i.variant] ?? i.variant ?? `aT0fj3Xyc`,
      })),
      (Ri = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (zi = /*#__PURE__*/ u(function (e, n) {
        let r = o(null),
          i = n ?? r,
          a = f(),
          { activeLocale: s, setLocale: u } = G();
        R();
        let { style: d, className: p, layoutId: m, variant: g, cxhyrQPNm: _, ...v } = Li(e),
          {
            baseVariant: b,
            classNames: x,
            clearLoadingGesture: S,
            gestureHandlers: w,
            gestureVariant: D,
            isLoading: O,
            setGestureState: A,
            setVariant: j,
            variants: M,
          } = E({
            cycleOrder: Ai,
            defaultVariant: `aT0fj3Xyc`,
            ref: i,
            variant: g,
            variantClassNames: Mi,
          }),
          N = Ri(e, M),
          P = k(ji, qe);
        return /*#__PURE__*/ l(y, {
          id: m ?? a,
          children: /*#__PURE__*/ l(Ii, {
            animate: M,
            initial: !1,
            children: /*#__PURE__*/ l(Pi, {
              value: Ni,
              children: /*#__PURE__*/ c(h.div, {
                ...v,
                ...w,
                className: k(P, `framer-1m31igb`, p, x),
                "data-framer-name": `Default`,
                layoutDependency: N,
                layoutId: `aT0fj3Xyc`,
                ref: i,
                style: { ...d },
                ...ki(
                  {
                    FW4agccEA: { "data-framer-name": `Dark Shadow` },
                    q3mDf_NWY: { "data-framer-name": `Second` },
                  },
                  b,
                  D
                ),
                children: [
                  /*#__PURE__*/ l(h.div, {
                    className: `framer-akfz4j`,
                    "data-framer-name": `Icon`,
                    layoutDependency: N,
                    layoutId: `WaGqkIoU5`,
                    children: /*#__PURE__*/ l(C, {
                      className: `framer-1xj4r44`,
                      layoutDependency: N,
                      layoutId: `bsQkpHmWd`,
                      requiresOverflowVisible: !1,
                      svg: `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 11.043 11.093" overflow="visible"><path d="M 7.369 5.717 C 6.456 5.717 5.691 6.464 5.691 7.403 L 5.691 11.093 L 5.352 11.093 L 5.352 7.403 C 5.352 6.464 4.587 5.717 3.653 5.717 L 0 5.717 L 0 5.376 L 3.653 5.376 C 4.587 5.355 5.352 4.608 5.33 3.669 L 5.33 0 L 5.691 0 L 5.691 3.669 C 5.691 4.608 6.456 5.355 7.369 5.355 L 11.043 5.355 L 11.043 5.717 L 7.369 5.717 Z" fill="var(--token-7a4abf4f-f022-4317-96d1-4d64f8c7d124, rgb(153, 160, 176))"></path></svg>`,
                      withExternalLayout: !0,
                    }),
                  }),
                  /*#__PURE__*/ l(T, {
                    __fromCanvasComponent: !0,
                    children: /*#__PURE__*/ l(t, {
                      children: /*#__PURE__*/ l(h.p, {
                        className: `framer-styles-preset-1acdznr`,
                        "data-styles-preset": `v4n9EFKEE`,
                        dir: `auto`,
                        style: {
                          "--framer-text-color": `var(--extracted-r6o4lv, var(--token-7a4abf4f-f022-4317-96d1-4d64f8c7d124, rgb(139, 147, 165)))`,
                        },
                        children: `Step 1`,
                      }),
                    }),
                    className: `framer-1kevm1n`,
                    fonts: [`Inter`],
                    layoutDependency: N,
                    layoutId: `MIafV_P6I`,
                    style: {
                      "--extracted-r6o4lv": `var(--token-7a4abf4f-f022-4317-96d1-4d64f8c7d124, rgb(139, 147, 165))`,
                      "--framer-link-text-color": `rgb(0, 153, 255)`,
                      "--framer-link-text-decoration": `underline`,
                    },
                    text: _,
                    verticalAlignment: `top`,
                    withExternalLayout: !0,
                  }),
                ],
              }),
            }),
          }),
        });
      })),
      (Bi = [
        `@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }`,
        `.framer-BEyCX.framer-hcbrf4, .framer-BEyCX .framer-hcbrf4 { display: block; }`,
        `.framer-BEyCX.framer-1m31igb { align-content: center; align-items: center; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 6px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: min-content; }`,
        `.framer-BEyCX .framer-akfz4j { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: center; overflow: visible; padding: 0px 0px 1px 0px; position: relative; width: min-content; }`,
        `.framer-BEyCX .framer-1xj4r44 { height: 11px; position: relative; width: 11px; }`,
        `.framer-BEyCX .framer-1kevm1n { -webkit-user-select: none; flex: none; height: auto; position: relative; user-select: none; white-space: pre; width: auto; }`,
        ...Ke,
      ]),
      (Vi = w(zi, Bi, `framer-BEyCX`)),
      (Vi.displayName = `Eyebrow`),
      (Vi.defaultProps = { height: 12, width: 59 }),
      x(Vi, {
        variant: {
          options: [`aT0fj3Xyc`, `FW4agccEA`, `q3mDf_NWY`],
          optionTitles: [`Default`, `Dark Shadow`, `Second`],
          title: `Variant`,
          type: U.Enum,
        },
        cxhyrQPNm: { defaultValue: `Step 1`, displayTextArea: !1, title: `Text`, type: U.String },
        oncxhyrQPNmChange: { changes: `cxhyrQPNm`, type: U.ChangeHandler },
      }),
      H(
        Vi,
        [
          {
            explicitInter: !0,
            fonts: [
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
                url: `../../assets/fonts/5vvr9Vy74if2I6bQbJvbw7SY1pQ.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
                url: `../../assets/fonts/EOr0mi4hNtlgWNn9if640EZzXCo.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+1F00-1FFF`,
                url: `../../assets/fonts/Y9k9QrlZAqio88Klkmbd8VoMQc.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0370-03FF`,
                url: `../../assets/fonts/OYrD2tBIBPvoJXiIHnLoOXnY9M.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
                url: `../../assets/fonts/JeYwfuaPfZHQhEG8U5gtPDZ7WQ.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
                url: `../../assets/fonts/GrgcKwrN6d3Uz8EwcLHZxwEfC4.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
                url: `../../assets/fonts/b6Y37FthZeALduNqHicBT6FutY.woff2`,
                weight: `400`,
              },
            ],
          },
          ...I(Ge),
        ],
        { supportsExplicitInterCodegen: !0 }
      ));
  }))();
}
var Ui, Wi, Gi;
function Ki() {
  return (Ki = e(() => {
    (O(),
      A.loadFonts([`GF;Onest-regular`, `GF;Onest-700`]),
      (Ui = [
        {
          explicitInter: !0,
          fonts: [
            {
              cssFamilyName: `Onest`,
              source: `google`,
              style: `normal`,
              uiFamilyName: `Onest`,
              url: `../../assets/fonts/gNMZW3F-SZuj7zOT0IfSjTS16cPh9R-ZtxFMQWXgSQ.woff2`,
              weight: `400`,
            },
            {
              cssFamilyName: `Onest`,
              source: `google`,
              style: `normal`,
              uiFamilyName: `Onest`,
              url: `../../assets/fonts/gNMZW3F-SZuj7zOT0IfSjTS16cPhEhiZtxFMQWXgSQ.woff2`,
              weight: `700`,
            },
          ],
        },
      ]),
      (Wi = [
        `.framer-Xv8eZ .framer-styles-preset-1apj62e:not(.rich-text-wrapper), .framer-Xv8eZ .framer-styles-preset-1apj62e.rich-text-wrapper h2 { --framer-font-family: "Onest", "Onest Placeholder", sans-serif; --framer-font-family-bold: "Onest", "Onest Placeholder", sans-serif; --framer-font-open-type-features: normal; --framer-font-size: 48px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-variation-axes: normal; --framer-font-weight: 400; --framer-font-weight-bold: 700; --framer-letter-spacing: -0.04em; --framer-line-height: 1.05em; --framer-paragraph-spacing: 48px; --framer-text-alignment: start; --framer-text-color: var(--token-1ef9e3a0-a7df-44ca-bec3-2c6070b20405, #111111); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; }`,
        `@media (max-width: 1199px) and (min-width: 810px) { .framer-Xv8eZ .framer-styles-preset-1apj62e:not(.rich-text-wrapper), .framer-Xv8eZ .framer-styles-preset-1apj62e.rich-text-wrapper h2 { --framer-font-family: "Onest", "Onest Placeholder", sans-serif; --framer-font-family-bold: "Onest", "Onest Placeholder", sans-serif; --framer-font-open-type-features: normal; --framer-font-size: 40px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-variation-axes: normal; --framer-font-weight: 400; --framer-font-weight-bold: 700; --framer-letter-spacing: -0.04em; --framer-line-height: 1.05em; --framer-paragraph-spacing: 40px; --framer-text-alignment: start; --framer-text-color: var(--token-1ef9e3a0-a7df-44ca-bec3-2c6070b20405, #111111); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }`,
        `@media (max-width: 809px) and (min-width: 0px) { .framer-Xv8eZ .framer-styles-preset-1apj62e:not(.rich-text-wrapper), .framer-Xv8eZ .framer-styles-preset-1apj62e.rich-text-wrapper h2 { --framer-font-family: "Onest", "Onest Placeholder", sans-serif; --framer-font-family-bold: "Onest", "Onest Placeholder", sans-serif; --framer-font-open-type-features: normal; --framer-font-size: 38px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-variation-axes: normal; --framer-font-weight: 400; --framer-font-weight-bold: 700; --framer-letter-spacing: -0.04em; --framer-line-height: 1.05em; --framer-paragraph-spacing: 38px; --framer-text-alignment: start; --framer-text-color: var(--token-1ef9e3a0-a7df-44ca-bec3-2c6070b20405, #111111); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }`,
      ]),
      (Gi = `framer-Xv8eZ`));
  }))();
}
export {
  Ie as A,
  qe as C,
  ze as D,
  Je as E,
  We as O,
  Ut as S,
  Ge as T,
  xn as _,
  Vi as a,
  mn as b,
  Oi as c,
  Gr as d,
  Kr as f,
  In as g,
  Fn as h,
  Ki as i,
  Y as k,
  oi as l,
  jr as m,
  Wi as n,
  Hi as o,
  Ar as p,
  Ui as r,
  Di as s,
  Gi as t,
  si as u,
  Sn as v,
  Ke as w,
  Ht as x,
  pn as y,
};
//# sourceMappingURL=V4a6qjpM2.BoRc-qDg.mjs.map
