import { n as e, t } from "./rolldown-runtime.Bi-D_2cA.mjs";
import {
  F as n,
  L as r,
  M as i,
  O as a,
  R as o,
  T as s,
  _ as c,
  b as l,
  j as u,
  k as d,
  l as f,
  o as p,
  p as m,
  s as h,
  w as g,
  y as _,
  z as v,
} from "./react.BF5K0J5z.mjs";
import { C as y, a as b, r as x, t as S } from "./motion.Cn2ykAj0.mjs";
import {
  A as C,
  At as w,
  B as T,
  C as ee,
  D as E,
  Dt as D,
  E as O,
  Et as k,
  J as A,
  M as j,
  N as M,
  O as N,
  Ot as P,
  P as F,
  Pt as I,
  T as L,
  Tt as te,
  V as R,
  a as ne,
  dt as z,
  gt as re,
  ht as ie,
  i as B,
  it as V,
  jt as ae,
  k as H,
  kt as oe,
  mt as se,
  o as U,
  p as ce,
  ut as W,
  v as G,
  wt as le,
  yt as K,
} from "./framer.Dcw9ntq7.mjs";
var ue, de, fe, pe, me, he, ge;
function _e() {
  return (_e = t(() => {
    (h(),
      A(),
      s(),
      (ue = `var(--framer-icon-mask)`),
      (de = /*#__PURE__*/ m(function (e, t) {
        return /*#__PURE__*/ p(`svg`, { ...e, ref: t, children: e.children });
      })),
      (fe = y.create(de)),
      (pe = /*#__PURE__*/ m((e, t) => {
        let { animated: n, layoutId: r, children: i, ...a } = e;
        return n
          ? /*#__PURE__*/ p(fe, { ...a, layoutId: r, ref: t, children: i })
          : /*#__PURE__*/ p(`svg`, { ...a, ref: t, children: i });
      })),
      (me = `<svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M 10.5 0 L 9 7.5 L 15 9.75 L 4.5 21 L 6 13.5 L 0 11.25 Z" fill-opacity="var(--1m6trwb, 0)" fill="var(--21h8s6, rgb(0, 0, 0))" height="21px" id="C0XRUgMsp" transform="translate(4.5 1.5)" width="15px"/><path d="M 10.5 0 L 9 7.5 L 15 9.75 L 4.5 21 L 6 13.5 L 0 11.25 Z" fill="transparent" height="21px" id="z9XZNqukS" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--pgex8v, 1.5)" stroke="var(--21h8s6, rgb(0, 0, 0))" transform="translate(4.5 1.5)" width="15px"/></svg>`),
      (he = ({ alpha: e, color: t, height: n, id: r, width: i, width1: a, ...o }) => ({
        ...o,
        ezTt3ayMo: t ?? o.ezTt3ayMo ?? `rgb(0, 0, 0)`,
        lschgej4H: a ?? o.lschgej4H ?? 1.5,
        qxTvv_EBh: e ?? o.qxTvv_EBh,
      })),
      (ge = D(
        /* @__PURE__ */ m(function (e, t) {
          let {
              style: n,
              className: r,
              layoutId: i,
              variant: a,
              ezTt3ayMo: o,
              lschgej4H: s,
              qxTvv_EBh: c,
              ...l
            } = he(e),
            u = te(`1028000027`, me);
          return /*#__PURE__*/ p(pe, {
            ...l,
            className: j(`framer-JrhtI`, r),
            layoutId: i,
            ref: t,
            role: `presentation`,
            style: { "--1m6trwb": c, "--21h8s6": o, "--pgex8v": s, ...n },
            viewBox: `0 0 24 24`,
            children: /*#__PURE__*/ p(`use`, { href: u }),
          });
        }),
        [
          `.framer-JrhtI { -webkit-mask: ${ue}; aspect-ratio: 1; display: block; mask: ${ue}; width: 24px; }`,
        ],
        `framer-JrhtI`
      )),
      (ge.displayName = `Lightning`),
      C(ge, {
        ezTt3ayMo: { defaultValue: `rgb(0, 0, 0)`, hidden: !1, title: `Color`, type: U.Color },
        lschgej4H: {
          defaultValue: 1.5,
          displayStepper: !0,
          hidden: !1,
          max: 6,
          min: 0,
          step: 0.5,
          title: `Width`,
          type: U.Number,
        },
        qxTvv_EBh: {
          defaultValue: 0,
          displayStepper: !0,
          hidden: !1,
          max: 1,
          min: 0,
          step: 0.1,
          title: `Alpha`,
          type: U.Number,
        },
      }));
  }))();
}
function ve(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var ye, be, xe, Se, Ce, we, Te, Ee, De, Oe, ke, Ae;
function je() {
  return (je = t(() => {
    (h(),
      A(),
      S(),
      s(),
      _e(),
      (ye = T(ge)),
      (be = { pHjI4Wz62: { hover: !0 } }),
      (xe = [`pHjI4Wz62`, `JYxwVi4Vy`]),
      (Se = `framer-gkYUb`),
      (Ce = { JYxwVi4Vy: `framer-v-ja1ma5`, pHjI4Wz62: `framer-v-2cmp65` }),
      (we = { bounce: 0.4, delay: 0, duration: 0.5, type: `spring` }),
      (Te = ({ value: e, children: t }) => {
        let n = u(b),
          r = e ?? n.transition,
          a = i(() => ({ ...n, transition: r }), [JSON.stringify(r)]);
        return /*#__PURE__*/ p(b.Provider, { value: a, children: t });
      }),
      (Ee = { "Mac (Desktop)": `pHjI4Wz62`, Mobile: `JYxwVi4Vy` }),
      (De = y.create(n)),
      (Oe = ({ buttonText: e, height: t, id: n, link: r, width: i, ...a }) => ({
        ...a,
        uP3OxlQer: r ?? a.uP3OxlQer,
        variant: Ee[a.variant] ?? a.variant ?? `pHjI4Wz62`,
        ygwi_EoXc: e ?? a.ygwi_EoXc ?? `Get Template`,
      })),
      (ke = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (Ae = D(
        /* @__PURE__ */ m(function (e, t) {
          let r = l(null),
            i = t ?? r,
            a = g(),
            { activeLocale: o, setLocale: s } = K();
          z();
          let {
              style: c,
              className: u,
              layoutId: d,
              variant: m,
              uP3OxlQer: h,
              ygwi_EoXc: _,
              ...v
            } = Oe(e),
            {
              baseVariant: b,
              classNames: S,
              clearLoadingGesture: C,
              gestureHandlers: w,
              gestureVariant: T,
              isLoading: ee,
              setGestureState: E,
              setVariant: D,
              variants: A,
            } = k({
              cycleOrder: xe,
              defaultVariant: `pHjI4Wz62`,
              enabledGestures: be,
              ref: i,
              variant: m,
              variantClassNames: Ce,
            }),
            M = ke(e, A),
            N = j(Se);
          return /*#__PURE__*/ p(x, {
            id: d ?? a,
            children: /*#__PURE__*/ p(De, {
              animate: A,
              initial: !1,
              children: /*#__PURE__*/ p(Te, {
                value: we,
                children: /*#__PURE__*/ p(G, {
                  href: h,
                  motionChild: !0,
                  nodeId: `pHjI4Wz62`,
                  openInNewTab: !0,
                  scopeId: `THJFtIFeX`,
                  children: /*#__PURE__*/ f(y.a, {
                    ...v,
                    ...w,
                    className: `${j(N, `framer-2cmp65`, u, S)} framer-o07d1d`,
                    "data-border": !0,
                    "data-framer-name": `Mac (Desktop)`,
                    layoutDependency: M,
                    layoutId: `pHjI4Wz62`,
                    ref: i,
                    style: {
                      "--border-bottom-width": `1px`,
                      "--border-color": `rgba(255, 255, 255, 0.08)`,
                      "--border-left-width": `1px`,
                      "--border-right-width": `1px`,
                      "--border-style": `solid`,
                      "--border-top-width": `1px`,
                      backgroundColor: `rgb(0, 85, 255)`,
                      borderBottomLeftRadius: 10,
                      borderBottomRightRadius: 10,
                      borderTopLeftRadius: 10,
                      borderTopRightRadius: 10,
                      boxShadow: `0px 1px 2px 1px rgba(0, 0, 0, 0.25)`,
                      ...c,
                    },
                    variants: { "pHjI4Wz62-hover": { backgroundColor: `rgb(0, 153, 255)` } },
                    ...ve(
                      {
                        "pHjI4Wz62-hover": { "data-framer-name": void 0 },
                        JYxwVi4Vy: { "data-framer-name": `Mobile` },
                      },
                      b,
                      T
                    ),
                    children: [
                      /*#__PURE__*/ f(y.div, {
                        className: `framer-ulvxwm`,
                        "data-framer-name": `Icon`,
                        layoutDependency: M,
                        layoutId: `Ceqc6D5on`,
                        children: [
                          /*#__PURE__*/ p(ge, {
                            animated: !0,
                            className: `framer-18sskit`,
                            layoutDependency: M,
                            layoutId: `z5Q9AjPNR`,
                            style: {
                              "--1m6trwb": 1,
                              "--21h8s6": `rgb(255, 255, 255)`,
                              "--pgex8v": 1.5,
                            },
                          }),
                          /*#__PURE__*/ p(ge, {
                            animated: !0,
                            className: `framer-1fgodhp`,
                            layoutDependency: M,
                            layoutId: `GBsAKgZbu`,
                            style: {
                              "--1m6trwb": 1,
                              "--21h8s6": `rgb(255, 255, 255)`,
                              "--pgex8v": 1.5,
                            },
                          }),
                        ],
                      }),
                      /*#__PURE__*/ f(y.div, {
                        className: `framer-1qg6vnq`,
                        "data-framer-name": `Text Wrapper`,
                        layoutDependency: M,
                        layoutId: `mhanE0FtD`,
                        children: [
                          /*#__PURE__*/ p(O, {
                            __fromCanvasComponent: !0,
                            children: /*#__PURE__*/ p(n, {
                              children: /*#__PURE__*/ p(y.p, {
                                dir: `auto`,
                                style: {
                                  "--font-selector": `SW50ZXItTWVkaXVt`,
                                  "--framer-font-size": `14px`,
                                  "--framer-font-weight": `500`,
                                  "--framer-letter-spacing": `-0.4px`,
                                  "--framer-text-alignment": `center`,
                                  "--framer-text-color": `var(--extracted-r6o4lv, rgb(255, 255, 255))`,
                                },
                                children: `Get Template`,
                              }),
                            }),
                            className: `framer-1cyy1gr`,
                            fonts: [`Inter-Medium`],
                            layoutDependency: M,
                            layoutId: `hPh3AjSEH`,
                            style: {
                              "--extracted-r6o4lv": `rgb(255, 255, 255)`,
                              "--framer-link-text-color": `rgb(0, 153, 255)`,
                              "--framer-link-text-decoration": `underline`,
                            },
                            text: _,
                            verticalAlignment: `top`,
                            withExternalLayout: !0,
                          }),
                          /*#__PURE__*/ p(O, {
                            __fromCanvasComponent: !0,
                            children: /*#__PURE__*/ p(n, {
                              children: /*#__PURE__*/ p(y.h4, {
                                dir: `auto`,
                                style: {
                                  "--font-selector": `SW50ZXItTWVkaXVt`,
                                  "--framer-font-size": `14px`,
                                  "--framer-font-weight": `500`,
                                  "--framer-letter-spacing": `-0.4px`,
                                  "--framer-text-alignment": `center`,
                                  "--framer-text-color": `var(--extracted-1eung3n, rgb(255, 255, 255))`,
                                },
                                children: `Get Template`,
                              }),
                            }),
                            className: `framer-1umvpee`,
                            fonts: [`Inter-Medium`],
                            layoutDependency: M,
                            layoutId: `ZCTUfui33`,
                            style: {
                              "--extracted-1eung3n": `rgb(255, 255, 255)`,
                              "--framer-link-text-color": `rgb(0, 153, 255)`,
                              "--framer-link-text-decoration": `underline`,
                            },
                            text: _,
                            verticalAlignment: `top`,
                            withExternalLayout: !0,
                          }),
                        ],
                      }),
                    ],
                  }),
                }),
              }),
            }),
          });
        }),
        [
          `@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }`,
          `.framer-gkYUb.framer-o07d1d, .framer-gkYUb .framer-o07d1d { display: block; }`,
          `.framer-gkYUb.framer-2cmp65 { align-content: center; align-items: center; cursor: pointer; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 6px; height: min-content; justify-content: center; min-width: 100px; overflow: var(--overflow-clip-fallback, clip); padding: 11px 22px 11px 16px; position: relative; text-decoration: none; width: 140px; will-change: var(--framer-will-change-override, transform); }`,
          `.framer-gkYUb .framer-ulvxwm { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: 14px; justify-content: flex-end; overflow: hidden; padding: 0px; position: relative; width: min-content; }`,
          `.framer-gkYUb .framer-18sskit, .framer-gkYUb .framer-1fgodhp { aspect-ratio: 1 / 1; flex: none; height: var(--framer-aspect-ratio-supported, 14px); position: relative; width: 14px; }`,
          `.framer-gkYUb .framer-1qg6vnq { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: 17px; justify-content: flex-start; overflow: hidden; padding: 0px; position: relative; width: min-content; }`,
          `.framer-gkYUb .framer-1cyy1gr, .framer-gkYUb .framer-1umvpee { -webkit-user-select: none; flex: none; height: auto; position: relative; user-select: none; white-space: pre; width: auto; }`,
          `.framer-gkYUb.framer-v-ja1ma5.framer-2cmp65 { cursor: unset; }`,
          `.framer-gkYUb.framer-v-2cmp65.hover .framer-ulvxwm { justify-content: flex-start; }`,
          `.framer-gkYUb.framer-v-2cmp65.hover .framer-1qg6vnq { justify-content: flex-end; }`,
          `.framer-gkYUb[data-border="true"]::after, .framer-gkYUb [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; corner-shape: inherit; pointer-events: none; }`,
        ],
        `framer-gkYUb`
      )),
      (Ae.displayName = `Button (Delete)`),
      (Ae.defaultProps = { height: 39, width: 140 }),
      C(Ae, {
        variant: {
          options: [`pHjI4Wz62`, `JYxwVi4Vy`],
          optionTitles: [`Mac (Desktop)`, `Mobile`],
          title: `Variant`,
          type: U.Enum,
        },
        uP3OxlQer: { title: `Link`, type: U.Link },
        ygwi_EoXc: {
          defaultValue: `Get Template`,
          displayTextArea: !1,
          title: `Button text`,
          type: U.String,
        },
        onygwi_EoXcChange: { changes: `ygwi_EoXc`, type: U.ChangeHandler },
      }),
      H(
        Ae,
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
                url: `../../assets/fonts/5A3Ce6C9YYmCjpQx9M4inSaKU.woff2`,
                weight: `500`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
                url: `../../assets/fonts/Qx95Xyt0Ka3SGhinnbXIGpEIyP4.woff2`,
                weight: `500`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+1F00-1FFF`,
                url: `../../assets/fonts/6mJuEAguuIuMog10gGvH5d3cl8.woff2`,
                weight: `500`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0370-03FF`,
                url: `../../assets/fonts/xYYWaj7wCU5zSQH0eXvSaS19wo.woff2`,
                weight: `500`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
                url: `../../assets/fonts/otTaNuNpVK4RbdlT7zDDdKvQBA.woff2`,
                weight: `500`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
                url: `../../assets/fonts/UjlFhCnUjxhNfep4oYBPqnEssyo.woff2`,
                weight: `500`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
                url: `../../assets/fonts/DolVirEGb34pEXEp8t8FQBSK4.woff2`,
                weight: `500`,
              },
            ],
          },
          ...ye,
        ],
        { supportsExplicitInterCodegen: !0 }
      ));
  }))();
}
function Me(e) {
  let { opacity: t, backgroundSize: n, borderRadius: r } = e;
  return /*#__PURE__*/ p(`div`, {
    style: { ...Ne, opacity: t, backgroundSize: n, borderRadius: r },
  });
}
var Ne;
function Pe() {
  return (Pe = t(() => {
    (h(),
      A(),
      (Me.defaultProps = { opacity: 0.5, backgroundSize: 128, radius: 0 }),
      C(Me, {
        backgroundSize: { title: `Size`, type: U.Number, min: 64, max: 256 },
        opacity: {
          title: `Opacity`,
          type: U.Number,
          step: 0.1,
          displayStepper: !0,
          max: 1,
          min: 0,
        },
        borderRadius: {
          title: `Radius`,
          type: U.Number,
          min: 0,
          max: 1e3,
          step: 1,
          displayStepper: !0,
        },
      }),
      (Ne = {
        width: `100%`,
        height: `100%`,
        backgroundSize: `256px 256px`,
        backgroundRepeat: `repeat`,
        backgroundImage: `url('../../assets/images/rR6HYXBrMmX4cRpXfXUOvpvpB0.png')`,
      }));
  }))();
}
function Fe() {
  return (
    v.matchMedia(`(max-width: 767px)`).matches ||
    /iPhone|iPod|Android.+Mobile|Windows Phone|webOS|BlackBerry/i.test(o.userAgent)
  );
}
function Ie(e, t) {
  let n = e.scrollHeight - e.clientHeight;
  return (t > 0 && e.scrollTop < n - 1) || (t < 0 && e.scrollTop > 1);
}
function Le(e, t) {
  for (let n of e) {
    if (!(n instanceof HTMLElement)) continue;
    if (n === document.documentElement || n === document.body) break;
    if (n.scrollHeight - n.clientHeight < 1) continue;
    let e = getComputedStyle(n);
    if (
      /^(auto|scroll|overlay)$/.test(e.overflowY) &&
      (Ie(n, t) || /^(contain|none)$/.test(e.overscrollBehaviorY))
    )
      return n;
  }
  return null;
}
function Re() {
  let e = v.innerWidth,
    t = v.innerHeight,
    n = t * 0.1,
    r = [t * 0.12, t * 0.2, t * 0.3];
  for (let e = 1; e <= n + 12; e += 12) r.push(e);
  let i = /* @__PURE__ */ new Set(),
    a = 0;
  for (let o of r)
    for (let r of [0.25, 0.5, 0.75])
      for (let s of document.elementsFromPoint(e * r, o))
        for (let r = s; r && !(r === document.body || i.has(r)); r = r.parentElement) {
          i.add(r);
          let o = getComputedStyle(r);
          if (
            (o.position !== `fixed` && o.position !== `sticky`) ||
            o.visibility === `hidden` ||
            o.opacity === `0`
          )
            continue;
          let s = r.getBoundingClientRect();
          if (s.height <= 0 || s.height >= t * 0.4) continue;
          let c = s.left <= e / 2 && s.right >= e / 2 && s.width >= 120;
          if (s.width < e * 0.4 && !c) continue;
          let l = s.top;
          if (o.position === `sticky`) {
            let e = Number.parseFloat(o.top),
              n = r.parentElement;
            for (; n && getComputedStyle(n).display === `contents`;) n = n.parentElement;
            if (Number.isNaN(e) || !n) continue;
            let i = n.getBoundingClientRect();
            if (i.top + v.scrollY > t || i.height - s.height < t) continue;
            l = e;
          }
          l > n || l + s.height <= 0 || (a = Math.max(a, l + s.height));
        }
  return Math.round(a);
}
function ze(e) {
  let { enabled: t = !0, intensity: n = 50 } = e,
    r = I.current() === I.canvas;
  return (
    _(() => {
      if (!t || r || v === void 0 || (v.__framerUniversitySmoothScroll?.release(), Fe())) return;
      let e = v.matchMedia(`(prefers-reduced-motion: reduce)`),
        i = document.documentElement.style,
        a = i.scrollPaddingTop,
        o =
          !a &&
          (Number.parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0) > 0,
        s = v.scrollY,
        c = s,
        l = s,
        u = 0,
        d = 0,
        f = !1,
        p = -1 / 0,
        m = 0,
        h = 0,
        g = !1,
        _ = null,
        y = Be(n, 0, 100) / 100,
        b = y <= 0.5 ? 0.22 - (y / 0.5) * 0.12 : 0.1 - 0.07 * ((y - 0.5) / 0.5),
        x = (e) => {
          let t = Math.sign(e - l);
          if (!t) return;
          let n = u;
          v.scrollTo({ top: e + u, behavior: `instant` });
          let r = v.scrollY;
          for (let n = 0; n < 3 && (r - l) * t < 0; n++)
            ((u = Be(u + t, -3, 3)),
              v.scrollTo({ top: e + u, behavior: `instant` }),
              (r = v.scrollY));
          ((r - l) * t < 0 && (u = n), (l = r));
        },
        S = () => {
          s = c = l = v.scrollY;
        },
        C = /* @__PURE__ */ new Set(),
        w = (e) => {
          let t = requestAnimationFrame((n) => {
            (C.delete(t), e(n));
          });
          return (C.add(t), t);
        },
        T = !1,
        ee = (e) => {
          e.target === document &&
            (m && e.isTrusted ? (e.stopImmediatePropagation(), (T = !0)) : (T = !1));
        },
        E = () => {
          T &&
            w(() => {
              T &&
                !m &&
                ((T = !1), document.dispatchEvent(new Event(`scrollend`, { bubbles: !0 })));
            });
        },
        D = () => {
          (m && cancelAnimationFrame(m), (m = 0), (h = 0), (d = 0), (f = !1), S(), E());
        },
        O = () => {
          if (document.querySelector(`style[data-frameruni-stop-scroll]`)) return !0;
          let e = getComputedStyle(document.documentElement).overflowY,
            t = getComputedStyle(document.body).overflowY;
          return e === `hidden` || e === `clip` || t === `hidden` || t === `clip`;
        },
        k = () => {
          let e = O();
          (e && !g && D(), !e && g && S(), (g = e));
        },
        A = () => {
          m = requestAnimationFrame(j);
        },
        j = (t) => {
          if (g || e.matches) {
            D();
            return;
          }
          let n = h ? (t - h) / 1e3 : 1 / 60,
            r = Number.isFinite(n) ? Math.max(0, n) : 0;
          ((h = Math.max(h, t)), M(r) ? A() : ((m = 0), (h = 0), E()));
        },
        M = (e) => {
          let t = 1 - Math.exp(-b * 60 * e);
          return (
            (s += (c - s) * t),
            Math.abs(c - s) < 0.35 && (s = c),
            x(s),
            s !== c || ((d = c - l), (s = c = l), !1)
          );
        },
        N = 0,
        P = () => {
          if (!N) {
            let e = document.documentElement,
              t = v.visualViewport,
              n = t
                ? Math.min(
                    (t.width * t.scale) / e.clientWidth,
                    (t.height * t.scale) / e.clientHeight
                  )
                : 1;
            N = Number.isFinite(n) && n > 0 && Math.abs(n - 1) > 0.02 ? n : 1;
          }
          return N;
        },
        F = -1,
        I = () => (
          F < 0 && (F = Math.max(0, document.documentElement.scrollHeight - v.innerHeight)),
          F
        ),
        L = (e) => {
          (m && cancelAnimationFrame(m),
            (m = 0),
            (h = 0),
            (d = 0),
            (l = v.scrollY),
            x(e),
            (s = c = l),
            E());
        },
        te = (t) => {
          e.matches
            ? L(t)
            : ((d = 0), (f = !1), (s = l = v.scrollY), (c = t), (h = 0), s !== c && (m || A()));
        },
        R = () => {
          if (a || o) return;
          let e = Re();
          i.scrollPaddingTop = e ? `${e}px` : a;
        },
        ne = () => {
          if (g || !v.location.hash) return;
          let e = v.location.hash.slice(1);
          try {
            e = decodeURIComponent(e);
          } catch {
            return;
          }
          let t = document.getElementById(e);
          if (!t) return;
          R();
          let n =
              Number.parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0,
            r = Number.parseFloat(getComputedStyle(t).scrollMarginTop) || 0;
          n < 1 || Math.abs(t.getBoundingClientRect().top - r) > 2 || L(z(t));
        },
        z = (e) => {
          let t = Math.max(0, document.documentElement.scrollHeight - v.innerHeight);
          if (typeof e == `number`) return Be(e, 0, t);
          let n =
            e instanceof HTMLElement
              ? e
              : e === `#` || e === `#top`
                ? null
                : document.getElementById(e.replace(/^#/, ``));
          if (!n) return 0;
          let r = getComputedStyle(n),
            i = getComputedStyle(document.documentElement),
            a = Number.parseFloat(r.scrollMarginTop) || 0,
            o = Number.parseFloat(i.scrollPaddingTop) || 0;
          return Be(n.getBoundingClientRect().top + v.scrollY - a - o, 0, t);
        },
        re = (t) => {
          if (g || e.matches || t.ctrlKey) return;
          let n = t.composedPath(),
            r = _ && t.timeStamp - _.time < 150 && (!_.node || n.includes(_.node));
          r || (N = 0);
          let i =
              t.deltaMode === WheelEvent.DOM_DELTA_LINE
                ? 16 * P()
                : t.deltaMode === WheelEvent.DOM_DELTA_PAGE
                  ? v.innerHeight
                  : P(),
            a = t.deltaY * i;
          if (!a) return;
          let o = r ? _.node : Le(n, a);
          if (((_ = { node: o, time: t.timeStamp }), o)) {
            t.cancelable && !Ie(o, a) && t.preventDefault();
            return;
          }
          if (!t.cancelable) {
            (m && (cancelAnimationFrame(m), (m = 0), (h = 0), (d += c - s)),
              (f = !0),
              (p = t.timeStamp),
              E());
            return;
          }
          (t.preventDefault(), f && ((f = !1), S()));
          let u = r && Math.sign(d) === Math.sign(a) ? d : 0;
          ((d = 0), (!r || c + u + a > I()) && (F = -1));
          let y = Be(c + u + a, 0, I());
          y !== c &&
            ((c = y),
            !m &&
              ((s = l = v.scrollY),
              A(),
              (h = performance.now()),
              M(1 / 60) || (cancelAnimationFrame(m), (m = 0), (h = 0), E())));
        },
        ie = () => {
          let e = v.scrollY,
            t = e - l;
          (m && Math.abs(t) < 1) ||
            (m && performance.now() - p < 250 && Math.sign(t) === Math.sign(c - s)
              ? ((s += t), (c += t), (l = e))
              : (m && cancelAnimationFrame(m),
                (m = 0),
                (h = 0),
                !f && Math.abs(t) >= 1 && (d = 0),
                (s = c = l = e),
                E()));
        },
        B = (e) => {
          let t = e
            .composedPath()
            .find((e) => e instanceof HTMLElement && e.matches(`a[href], button`));
          if (
            !t ||
            (D(), !(t instanceof HTMLAnchorElement)) ||
            e.defaultPrevented ||
            e.button !== 0 ||
            e.metaKey ||
            e.ctrlKey ||
            e.shiftKey ||
            e.altKey ||
            t.hasAttribute(`download`) ||
            (t.target && t.target !== `` && t.target !== `_self`)
          )
            return;
          let n = new URL(t.href, v.location.href),
            r = new URL(v.location.href);
          if (
            n.origin !== r.origin ||
            n.pathname !== r.pathname ||
            n.search !== r.search ||
            !n.hash
          )
            return;
          let i = n.hash;
          try {
            i = decodeURIComponent(n.hash);
          } catch {
            return;
          }
          let a = document.getElementById(i.slice(1));
          (a || i === `#top` || i === `#`) &&
            (e.preventDefault(),
            v.location.hash === n.hash
              ? history.replaceState(history.state, ``, n.hash)
              : history.pushState(history.state, ``, n.hash),
            te(z(a ?? i)));
        },
        V = () => w(ne),
        ae = (e) => {
          e.composedPath().find((e) => e instanceof HTMLAnchorElement && e.hash) && R();
        },
        H = 0,
        oe = () => {
          ((F = -1), clearTimeout(H), (H = v.setTimeout(R, 100)));
        },
        se = requestAnimationFrame(() => {
          se = requestAnimationFrame(ne);
        }),
        U = new MutationObserver((e) => {
          e.some(
            (e) =>
              e.type === `attributes` &&
              (e.target === document.documentElement || e.target === document.body)
          ) && k();
        }),
        ce = new MutationObserver((e) => {
          e.some((e) =>
            [...e.addedNodes, ...e.removedNodes].some(
              (e) =>
                e instanceof Element &&
                (e.matches(`style[data-frameruni-stop-scroll]`) ||
                  !!e.querySelector(`style[data-frameruni-stop-scroll]`))
            )
          ) && k();
        });
      (U.observe(document.documentElement, { attributes: !0, attributeFilter: [`style`, `class`] }),
        U.observe(document.body, { attributes: !0, attributeFilter: [`style`, `class`] }),
        ce.observe(document.head, { subtree: !0, childList: !0 }),
        ce.observe(document.body, { subtree: !0, childList: !0 }));
      let W = () => {
        (D(),
          cancelAnimationFrame(se),
          C.forEach(cancelAnimationFrame),
          C.clear(),
          clearTimeout(H),
          (i.scrollPaddingTop = a),
          v.removeEventListener(`hashchange`, V),
          v.removeEventListener(`popstate`, V),
          v.removeEventListener(`resize`, oe),
          v.removeEventListener(`load`, oe),
          v.removeEventListener(`click`, ae, !0),
          U.disconnect(),
          ce.disconnect(),
          v.removeEventListener(`wheel`, re),
          v.removeEventListener(`scroll`, ie),
          v.removeEventListener(`scrollend`, ee, !0),
          v.removeEventListener(`touchstart`, D),
          v.removeEventListener(`click`, B),
          e.removeEventListener(`change`, D),
          v.__framerUniversitySmoothScroll?.release === W &&
            delete v.__framerUniversitySmoothScroll);
      };
      return (
        (v.__framerUniversitySmoothScroll = { release: W }),
        v.addEventListener(`wheel`, re, { passive: !1 }),
        v.addEventListener(`scroll`, ie, { passive: !0 }),
        v.addEventListener(`scrollend`, ee, !0),
        v.addEventListener(`touchstart`, D, { passive: !0 }),
        v.addEventListener(`click`, B),
        v.addEventListener(`hashchange`, V),
        v.addEventListener(`popstate`, V),
        v.addEventListener(`resize`, oe),
        v.addEventListener(`load`, oe),
        v.addEventListener(`click`, ae, !0),
        e.addEventListener(`change`, D),
        k(),
        R(),
        W
      );
    }, [t, n, r]),
    /*#__PURE__*/ p(`div`, {
      "data-build": `smooth-scroll-prod-20261031-01`,
      "aria-hidden": `true`,
      "data-smooth-scroll-host": ``,
      style: {
        position: `relative`,
        width: `100%`,
        height: `100%`,
        minWidth: r ? 24 : 0,
        minHeight: r ? 24 : 0,
        boxSizing: `border-box`,
        border: `none`,
        borderRadius: 0,
        pointerEvents: `none`,
      },
    })
  );
}
var Be;
function Ve() {
  return (Ve = t(() => {
    (r(),
      h(),
      s(),
      A(),
      (Be = (e, t, n) => Math.max(t, Math.min(n, e))),
      C(ze, {
        enabled: {
          type: U.Boolean,
          title: `Enabled`,
          defaultValue: !0,
          enabledTitle: `Yes`,
          disabledTitle: `No`,
        },
        intensity: {
          type: U.Number,
          title: `Intensity`,
          min: 0,
          max: 100,
          step: 1,
          defaultValue: 50,
          unit: `%`,
          displayStepper: !0,
          description: `More components at [Framer University](https://frameruni.link/cc).`,
        },
      }),
      (ze.displayName = `Smooth Scroll`));
  }))();
}
var He, Ue, We;
function Ge() {
  return (Ge = t(() => {
    (A(),
      M.loadFonts([]),
      (He = [{ explicitInter: !0, fonts: [] }]),
      (Ue = [
        `.framer-QaCqT .framer-styles-preset-znu3gd:not(.rich-text-wrapper), .framer-QaCqT .framer-styles-preset-znu3gd.rich-text-wrapper a { --framer-link-hover-text-color: var(--token-1ef9e3a0-a7df-44ca-bec3-2c6070b20405, #ffffff); --framer-link-text-color: var(--token-7a4abf4f-f022-4317-96d1-4d64f8c7d124, rgba(255, 255, 255, 0.8)); }`,
      ]),
      (We = `framer-QaCqT`));
  }))();
}
var Ke, qe, Je;
function Ye() {
  return (Ye = t(() => {
    (A(),
      M.loadFonts([`GF;Onest-regular`, `GF;Onest-700`]),
      (Ke = [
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
      (qe = [
        `.framer-m08MX .framer-styles-preset-1jyfdru:not(.rich-text-wrapper), .framer-m08MX .framer-styles-preset-1jyfdru.rich-text-wrapper p { --framer-font-family: "Onest", "Onest Placeholder", sans-serif; --framer-font-family-bold: "Onest", "Onest Placeholder", sans-serif; --framer-font-open-type-features: normal; --framer-font-size: 18px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-variation-axes: normal; --framer-font-weight: 400; --framer-font-weight-bold: 700; --framer-letter-spacing: 0em; --framer-line-height: 1.4em; --framer-paragraph-spacing: 18px; --framer-text-alignment: start; --framer-text-color: var(--token-7a4abf4f-f022-4317-96d1-4d64f8c7d124, rgba(17, 17, 17, 0.7)); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; }`,
      ]),
      (Je = `framer-m08MX`));
  }))();
}
var Xe, Ze, Qe;
function $e() {
  return ($e = t(() => {
    (A(),
      M.loadFonts([`GF;Onest-regular`, `GF;Onest-700`]),
      (Xe = [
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
      (Ze = [
        `.framer-tQdiR .framer-styles-preset-o2x06q:not(.rich-text-wrapper), .framer-tQdiR .framer-styles-preset-o2x06q.rich-text-wrapper p { --framer-font-family: "Onest", "Onest Placeholder", sans-serif; --framer-font-family-bold: "Onest", "Onest Placeholder", sans-serif; --framer-font-open-type-features: normal; --framer-font-size: 16px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-variation-axes: normal; --framer-font-weight: 400; --framer-font-weight-bold: 700; --framer-letter-spacing: 0em; --framer-line-height: 1.45em; --framer-paragraph-spacing: 16px; --framer-text-alignment: start; --framer-text-color: var(--token-7a4abf4f-f022-4317-96d1-4d64f8c7d124, rgba(17, 17, 17, 0.7)); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; }`,
      ]),
      (Qe = `framer-tQdiR`));
  }))();
}
var et, tt, nt;
function rt() {
  return (rt = t(() => {
    (A(),
      M.loadFonts([]),
      (et = [{ explicitInter: !0, fonts: [] }]),
      (tt = [
        `.framer-lCDwo .framer-styles-preset-a8sao0:not(.rich-text-wrapper), .framer-lCDwo .framer-styles-preset-a8sao0.rich-text-wrapper a { --framer-link-hover-text-color: var(--token-1ef9e3a0-a7df-44ca-bec3-2c6070b20405, #ffffff); --framer-link-text-color: var(--token-1ef9e3a0-a7df-44ca-bec3-2c6070b20405, #ffffff); }`,
      ]),
      (nt = `framer-lCDwo`));
  }))();
}
function it(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var at, ot, st, ct, lt, ut, dt, ft, pt, q;
function mt() {
  return (mt = t(() => {
    (h(),
      A(),
      S(),
      s(),
      (at = [`jZftvXPB_`, `KSp7KvK14`, `HcAe95x2i`]),
      (ot = `framer-lvG6i`),
      (st = {
        HcAe95x2i: `framer-v-fxe773`,
        jZftvXPB_: `framer-v-uot63a`,
        KSp7KvK14: `framer-v-km38h2`,
      }),
      (ct = { bounce: 0.2, delay: 0, duration: 0.4, type: `spring` }),
      (lt = ({ value: e, children: t }) => {
        let n = u(b),
          r = e ?? n.transition,
          a = i(() => ({ ...n, transition: r }), [JSON.stringify(r)]);
        return /*#__PURE__*/ p(b.Provider, { value: a, children: t });
      }),
      (ut = { L: `KSp7KvK14`, M: `jZftvXPB_`, S: `HcAe95x2i` }),
      (dt = y.create(n)),
      (ft = ({ click: e, height: t, id: n, link: r, width: i, ...a }) => ({
        ...a,
        fg_ufzJ_Q: r ?? a.fg_ufzJ_Q,
        l8ew1vJj0: e ?? a.l8ew1vJj0,
        variant: ut[a.variant] ?? a.variant ?? `jZftvXPB_`,
      })),
      (pt = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (q = D(
        /* @__PURE__ */ m(function (e, t) {
          let r = l(null),
            i = t ?? r,
            a = g(),
            { activeLocale: o, setLocale: s } = K();
          z();
          let {
              style: c,
              className: u,
              layoutId: d,
              variant: m,
              l8ew1vJj0: h,
              fg_ufzJ_Q: _,
              ...v
            } = ft(e),
            {
              baseVariant: b,
              classNames: S,
              clearLoadingGesture: C,
              gestureHandlers: w,
              gestureVariant: T,
              isLoading: ee,
              setGestureState: D,
              setVariant: A,
              variants: M,
            } = k({
              cycleOrder: at,
              defaultVariant: `jZftvXPB_`,
              ref: i,
              variant: m,
              variantClassNames: st,
            }),
            N = pt(e, M),
            { activeVariantCallback: P, delay: F } = W(b),
            I = P(async (...e) => {
              if ((D({ isPressed: !1 }), h && (await h(...e)) === !1)) return !1;
            }),
            L = j(ot);
          return /*#__PURE__*/ p(x, {
            id: d ?? a,
            children: /*#__PURE__*/ p(dt, {
              animate: M,
              initial: !1,
              children: /*#__PURE__*/ p(lt, {
                value: ct,
                children: /*#__PURE__*/ p(G, {
                  href: _,
                  motionChild: !0,
                  nodeId: `jZftvXPB_`,
                  openInNewTab: !1,
                  scopeId: `Fgc_o_Jpo`,
                  smoothScroll: !0,
                  children: /*#__PURE__*/ f(y.a, {
                    ...v,
                    ...w,
                    className: `${j(L, `framer-uot63a`, u, S)} framer-mki1j3`,
                    "data-framer-name": `M`,
                    "data-highlight": !0,
                    layoutDependency: N,
                    layoutId: `jZftvXPB_`,
                    onTap: I,
                    ref: i,
                    style: { ...c },
                    ...it(
                      {
                        HcAe95x2i: { "data-framer-name": `S` },
                        KSp7KvK14: { "data-framer-name": `L` },
                      },
                      b,
                      T
                    ),
                    children: [
                      /*#__PURE__*/ p(y.div, {
                        className: `framer-1xspomc`,
                        "data-framer-name": `Icon`,
                        layoutDependency: N,
                        layoutId: `i_K1iXvv8`,
                        children: /*#__PURE__*/ f(E, {
                          className: `framer-1sk10be`,
                          "data-framer-name": `Icon`,
                          layoutDependency: N,
                          layoutId: `sB9lVQGfO`,
                          requiresOverflowVisible: !1,
                          svg: `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 22.001 22" overflow="visible"><path d="M 14.669 1.391 L 14.669 5.95 C 14.669 6.724 14.053 7.34 13.279 7.34 L 8.725 7.34 C 7.951 7.34 7.335 6.724 7.335 5.95 L 7.335 1.391 C 7.335 0.616 7.951 0 8.725 0 L 13.279 0 C 14.036 0 14.669 0.616 14.669 1.391 Z M 7.335 20.61 L 7.335 16.051 C 7.335 15.276 7.951 14.66 8.725 14.66 L 13.279 14.66 C 14.053 14.66 14.669 15.276 14.669 16.051 L 14.669 20.61 C 14.669 21.384 14.053 22 13.279 22 L 8.725 22 C 7.968 22 7.335 21.366 7.335 20.61 Z M 16.057 7.318 L 20.612 7.318 C 21.385 7.318 22.001 7.934 22.001 8.708 L 22.001 13.267 C 22.001 14.042 21.385 14.658 20.612 14.658 L 16.057 14.658 C 15.283 14.658 14.668 14.042 14.668 13.267 L 14.668 8.708 C 14.668 7.951 15.283 7.318 16.057 7.318 Z M 1.389 7.318 L 5.944 7.318 C 6.718 7.318 7.333 7.934 7.333 8.708 L 7.333 13.267 C 7.333 14.042 6.718 14.658 5.944 14.658 L 1.389 14.658 C 0.616 14.658 0 14.042 0 13.267 L 0 8.708 C 0 7.951 0.633 7.318 1.389 7.318 Z" fill="rgb(255, 255, 255)"></path></svg>`,
                          withExternalLayout: !0,
                          ...it(
                            {
                              KSp7KvK14: {
                                svg: `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 26.073 26.072" overflow="visible"><path d="M 17.384 1.648 L 17.384 7.051 C 17.384 7.969 16.654 8.699 15.737 8.699 L 10.34 8.699 C 9.423 8.699 8.693 7.969 8.693 7.051 L 8.693 1.648 C 8.693 0.73 9.423 0 10.34 0 L 15.737 0 C 16.634 0 17.384 0.73 17.384 1.648 Z M 8.693 24.424 L 8.693 19.022 C 8.693 18.104 9.423 17.374 10.34 17.374 L 15.737 17.374 C 16.654 17.374 17.384 18.104 17.384 19.022 L 17.384 24.424 C 17.384 25.342 16.654 26.072 15.737 26.072 L 10.34 26.072 C 9.443 26.072 8.693 25.321 8.693 24.424 Z M 19.029 8.672 L 24.427 8.672 C 25.344 8.672 26.073 9.402 26.073 10.32 L 26.073 15.723 C 26.073 16.641 25.344 17.371 24.427 17.371 L 19.029 17.371 C 18.112 17.371 17.383 16.641 17.383 15.723 L 17.383 10.32 C 17.383 9.423 18.112 8.672 19.029 8.672 Z M 1.646 8.672 L 7.044 8.672 C 7.961 8.672 8.691 9.402 8.691 10.32 L 8.691 15.723 C 8.691 16.641 7.961 17.371 7.044 17.371 L 1.646 17.371 C 0.729 17.371 0 16.641 0 15.723 L 0 10.32 C 0 9.423 0.75 8.672 1.646 8.672 Z" fill="rgb(255, 255, 255)"></path></svg>`,
                              },
                            },
                            b,
                            T
                          ),
                          children: [
                            /*#__PURE__*/ p(E, {
                              className: `framer-13i72z9`,
                              layoutDependency: N,
                              layoutId: `MXrq3rxeh`,
                              requiresOverflowVisible: !1,
                              svg: `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 7.333 7.34" overflow="visible"><path d="M 5.944 0 L 1.389 0 C 0.615 0 0 0.616 0 1.391 L 0 5.95 C 0 6.724 0.615 7.34 1.389 7.34 L 5.944 7.34 C 6.718 7.34 7.333 6.724 7.333 5.95 L 7.333 1.391 C 7.333 0.616 6.7 0 5.944 0 Z" fill="rgb(255, 255, 255)"></path></svg>`,
                              withExternalLayout: !0,
                              ...it(
                                {
                                  KSp7KvK14: {
                                    svg: `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 8.691 8.699" overflow="visible"><path d="M 7.044 0 L 1.646 0 C 0.729 0 0 0.73 0 1.648 L 0 7.051 C 0 7.969 0.729 8.699 1.646 8.699 L 7.044 8.699 C 7.961 8.699 8.691 7.969 8.691 7.051 L 8.691 1.648 C 8.691 0.73 7.94 0 7.044 0 Z" fill="rgb(255, 255, 255)"></path></svg>`,
                                  },
                                },
                                b,
                                T
                              ),
                            }),
                            /*#__PURE__*/ p(E, {
                              className: `framer-t967et`,
                              layoutDependency: N,
                              layoutId: `dS_wIq0gq`,
                              requiresOverflowVisible: !1,
                              svg: `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 7.333 7.34" overflow="visible"><path d="M 1.389 7.34 L 5.944 7.34 C 6.718 7.34 7.333 6.724 7.333 5.95 L 7.333 1.391 C 7.333 0.616 6.718 0 5.944 0 L 1.389 0 C 0.615 0 0 0.616 0 1.391 L 0 5.95 C 0 6.706 0.633 7.34 1.389 7.34 Z" fill="rgb(255, 255, 255)"></path></svg>`,
                              withExternalLayout: !0,
                              ...it(
                                {
                                  KSp7KvK14: {
                                    svg: `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 8.691 8.699" overflow="visible"><path d="M 1.646 8.699 L 7.044 8.699 C 7.961 8.699 8.691 7.969 8.691 7.051 L 8.691 1.648 C 8.691 0.73 7.961 0 7.044 0 L 1.646 0 C 0.729 0 0 0.73 0 1.648 L 0 7.051 C 0 7.948 0.75 8.699 1.646 8.699 Z" fill="rgb(255, 255, 255)"></path></svg>`,
                                  },
                                },
                                b,
                                T
                              ),
                            }),
                            /*#__PURE__*/ p(E, {
                              className: `framer-1yhlyjq`,
                              layoutDependency: N,
                              layoutId: `Z3hl5DTN9`,
                              requiresOverflowVisible: !1,
                              svg: `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 7.333 7.34" overflow="visible"><path d="M 0 1.391 L 0 5.95 C 0 6.724 0.616 7.34 1.389 7.34 L 5.944 7.34 C 6.718 7.34 7.333 6.724 7.333 5.95 L 7.333 1.391 C 7.333 0.616 6.718 0 5.944 0 L 1.389 0 C 0.616 0 0 0.634 0 1.391 Z" fill="rgb(255, 255, 255)"></path></svg>`,
                              withExternalLayout: !0,
                              ...it(
                                {
                                  KSp7KvK14: {
                                    svg: `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 8.691 8.699" overflow="visible"><path d="M 0 1.648 L 0 7.051 C 0 7.969 0.729 8.699 1.646 8.699 L 7.044 8.699 C 7.961 8.699 8.691 7.969 8.691 7.051 L 8.691 1.648 C 8.691 0.73 7.961 0 7.044 0 L 1.646 0 C 0.729 0 0 0.751 0 1.648 Z" fill="rgb(255, 255, 255)"></path></svg>`,
                                  },
                                },
                                b,
                                T
                              ),
                            }),
                            /*#__PURE__*/ p(E, {
                              className: `framer-19ekpf`,
                              layoutDependency: N,
                              layoutId: `F0TWlXLEq`,
                              requiresOverflowVisible: !1,
                              svg: `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 7.333 7.34" overflow="visible"><path d="M 0 1.391 L 0 5.95 C 0 6.724 0.616 7.34 1.389 7.34 L 5.944 7.34 C 6.718 7.34 7.333 6.724 7.333 5.95 L 7.333 1.391 C 7.333 0.616 6.718 0 5.944 0 L 1.389 0 C 0.633 0 0 0.634 0 1.391 Z" fill="rgb(255, 255, 255)"></path></svg>`,
                              withExternalLayout: !0,
                              ...it(
                                {
                                  KSp7KvK14: {
                                    svg: `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 8.691 8.699" overflow="visible"><path d="M 0 1.648 L 0 7.051 C 0 7.969 0.729 8.699 1.646 8.699 L 7.044 8.699 C 7.961 8.699 8.691 7.969 8.691 7.051 L 8.691 1.648 C 8.691 0.73 7.961 0 7.044 0 L 1.646 0 C 0.75 0 0 0.751 0 1.648 Z" fill="rgb(255, 255, 255)"></path></svg>`,
                                  },
                                },
                                b,
                                T
                              ),
                            }),
                          ],
                        }),
                      }),
                      /*#__PURE__*/ p(O, {
                        __fromCanvasComponent: !0,
                        children: /*#__PURE__*/ p(n, {
                          children: /*#__PURE__*/ p(y.p, {
                            dir: `auto`,
                            style: {
                              "--font-selector": `R0Y7T25lc3QtNTAw`,
                              "--framer-font-family": `"Onest", "Onest Placeholder", sans-serif`,
                              "--framer-font-size": `24px`,
                              "--framer-font-weight": `500`,
                              "--framer-letter-spacing": `-0.04em`,
                              "--framer-line-height": `1.3em`,
                              "--framer-text-alignment": `left`,
                              "--framer-text-color": `var(--extracted-r6o4lv, var(--token-1ef9e3a0-a7df-44ca-bec3-2c6070b20405, rgb(17, 17, 17)))`,
                            },
                            children: `Nouva`,
                          }),
                        }),
                        className: `framer-1xfl1k`,
                        "data-framer-name": `Logo`,
                        fonts: [`GF;Onest-500`],
                        layoutDependency: N,
                        layoutId: `J8wu3lxVM`,
                        style: {
                          "--extracted-r6o4lv": `var(--token-1ef9e3a0-a7df-44ca-bec3-2c6070b20405, rgb(17, 17, 17))`,
                          "--framer-link-text-color": `rgb(0, 153, 255)`,
                          "--framer-link-text-decoration": `underline`,
                        },
                        verticalAlignment: `top`,
                        withExternalLayout: !0,
                        ...it(
                          {
                            KSp7KvK14: {
                              children: /*#__PURE__*/ p(n, {
                                children: /*#__PURE__*/ p(y.p, {
                                  dir: `auto`,
                                  style: {
                                    "--font-selector": `R0Y7T25lc3QtNTAw`,
                                    "--framer-font-family": `"Onest", "Onest Placeholder", sans-serif`,
                                    "--framer-font-size": `28px`,
                                    "--framer-font-weight": `500`,
                                    "--framer-letter-spacing": `-0.04em`,
                                    "--framer-line-height": `1.3em`,
                                    "--framer-text-alignment": `left`,
                                    "--framer-text-color": `var(--extracted-r6o4lv, var(--token-1ef9e3a0-a7df-44ca-bec3-2c6070b20405, rgb(17, 17, 17)))`,
                                  },
                                  children: `Nouva`,
                                }),
                              }),
                            },
                          },
                          b,
                          T
                        ),
                      }),
                    ],
                  }),
                }),
              }),
            }),
          });
        }),
        [
          `@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }`,
          `.framer-lvG6i.framer-mki1j3, .framer-lvG6i .framer-mki1j3 { display: block; }`,
          `.framer-lvG6i.framer-uot63a { align-content: center; align-items: center; cursor: pointer; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 6px; height: min-content; justify-content: center; overflow: hidden; padding: 0px; position: relative; text-decoration: none; width: min-content; }`,
          `.framer-lvG6i .framer-1xspomc { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: center; overflow: visible; padding: 0px 0px 1px 0px; position: relative; width: min-content; }`,
          `.framer-lvG6i .framer-1sk10be { height: 22px; position: relative; width: 22px; }`,
          `.framer-lvG6i .framer-13i72z9 { height: 8px; left: 8px; position: absolute; top: 0px; width: 8px; }`,
          `.framer-lvG6i .framer-t967et { height: 8px; left: 8px; position: absolute; top: 15px; width: 8px; }`,
          `.framer-lvG6i .framer-1yhlyjq { height: 8px; left: 15px; position: absolute; top: 8px; width: 8px; }`,
          `.framer-lvG6i .framer-19ekpf { height: 8px; left: 0px; position: absolute; top: 8px; width: 8px; }`,
          `.framer-lvG6i .framer-1xfl1k { flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
          `.framer-lvG6i.framer-v-km38h2.framer-uot63a { gap: 8px; }`,
          `.framer-lvG6i.framer-v-km38h2 .framer-1xspomc { padding: 0px 0px 3px 0px; }`,
          `.framer-lvG6i.framer-v-km38h2 .framer-1sk10be { height: 26px; width: 26px; }`,
          `.framer-lvG6i.framer-v-km38h2 .framer-13i72z9 { height: 9px; left: 9px; width: 9px; }`,
          `.framer-lvG6i.framer-v-km38h2 .framer-t967et { height: 9px; left: 9px; top: 18px; width: 9px; }`,
          `.framer-lvG6i.framer-v-km38h2 .framer-1yhlyjq { height: 9px; left: 18px; top: 9px; width: 9px; }`,
          `.framer-lvG6i.framer-v-km38h2 .framer-19ekpf { height: 9px; top: 9px; width: 9px; }`,
        ],
        `framer-lvG6i`
      )),
      (q.displayName = `Logo`),
      (q.defaultProps = { height: 31, width: 96 }),
      C(q, {
        variant: {
          options: [`jZftvXPB_`, `KSp7KvK14`, `HcAe95x2i`],
          optionTitles: [`M`, `L`, `S`],
          title: `Variant`,
          type: U.Enum,
        },
        l8ew1vJj0: { title: `Click`, type: U.EventHandler },
        fg_ufzJ_Q: { title: `Link`, type: U.Link },
      }),
      H(
        q,
        [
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
            ],
          },
        ],
        { supportsExplicitInterCodegen: !0 }
      ));
  }))();
}
function ht(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var gt, _t, vt, yt, bt, xt, St, Ct, wt, Tt, Et, Dt, Ot, J;
function kt() {
  return (kt = t(() => {
    (h(),
      A(),
      S(),
      s(),
      Ge(),
      Ye(),
      $e(),
      rt(),
      mt(),
      (gt = T(q)),
      (_t = [`GnrE7xu1m`, `ZuRd3e5Nf`, `A3b0PetlB`]),
      (vt = `framer-eSWN4`),
      (yt = {
        A3b0PetlB: `framer-v-1v2rzo7`,
        GnrE7xu1m: `framer-v-jxq1fo`,
        ZuRd3e5Nf: `framer-v-16ke99w`,
      }),
      (bt = { bounce: 0.2, delay: 0, duration: 0.4, type: `spring` }),
      (xt = (...e) => {
        for (let t of e) if (t && typeof t == `string`) return t;
      }),
      (St = ({ value: e, children: t }) => {
        let n = u(b),
          r = e ?? n.transition,
          a = i(() => ({ ...n, transition: r }), [JSON.stringify(r)]);
        return /*#__PURE__*/ p(b.Provider, { value: a, children: t });
      }),
      (Ct = { Desktop: `GnrE7xu1m`, Phone: `A3b0PetlB`, Tablet: `ZuRd3e5Nf` }),
      (wt = y.create(n)),
      (Tt = ({ height: e, id: t, width: n, ...r }) => ({
        ...r,
        variant: Ct[r.variant] ?? r.variant ?? `GnrE7xu1m`,
      })),
      (Et = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (Dt = /*#__PURE__*/ m(function (e, t) {
        let r = l(null),
          i = t ?? r,
          a = g(),
          { activeLocale: o, setLocale: s } = K(),
          c = z(),
          { style: u, className: d, layoutId: m, variant: h, ..._ } = Tt(e),
          {
            baseVariant: v,
            classNames: b,
            clearLoadingGesture: S,
            gestureHandlers: C,
            gestureVariant: w,
            isLoading: T,
            setGestureState: ee,
            setVariant: E,
            variants: D,
          } = k({
            cycleOrder: _t,
            defaultVariant: `GnrE7xu1m`,
            ref: i,
            variant: h,
            variantClassNames: yt,
          }),
          A = Et(e, D),
          M = j(vt, Qe, Je, We, nt);
        return (
          le(),
          /*#__PURE__*/ p(x, {
            id: m ?? a,
            children: /*#__PURE__*/ p(wt, {
              animate: D,
              initial: !1,
              children: /*#__PURE__*/ p(St, {
                value: bt,
                children: /*#__PURE__*/ p(y.footer, {
                  ..._,
                  ...C,
                  className: j(M, `framer-jxq1fo`, d, b),
                  "data-framer-name": `Desktop`,
                  layoutDependency: A,
                  layoutId: `GnrE7xu1m`,
                  ref: i,
                  style: {
                    backgroundColor: `var(--token-8c339a8e-efec-400b-a87f-40a292101076, rgb(14, 19, 29))`,
                    ...u,
                  },
                  ...ht(
                    {
                      A3b0PetlB: { "data-framer-name": `Phone` },
                      ZuRd3e5Nf: { "data-framer-name": `Tablet` },
                    },
                    v,
                    w
                  ),
                  children: /*#__PURE__*/ f(y.div, {
                    className: `framer-1tdknte`,
                    "data-framer-name": `Container`,
                    layoutDependency: A,
                    layoutId: `leY5A1pKa`,
                    children: [
                      /*#__PURE__*/ f(y.div, {
                        className: `framer-1j6pab0`,
                        "data-framer-name": `Content`,
                        layoutDependency: A,
                        layoutId: `fuLEkpIoL`,
                        children: [
                          /*#__PURE__*/ f(y.div, {
                            className: `framer-1xprkwy`,
                            "data-framer-name": `Info`,
                            layoutDependency: A,
                            layoutId: `nZZoH2C9h`,
                            children: [
                              /*#__PURE__*/ p(L, {
                                links: [
                                  {
                                    href: { hash: `:hfnUkahzr`, webPageId: `augiA20Il` },
                                    implicitPathVariables: void 0,
                                  },
                                  {
                                    href: { hash: `:hfnUkahzr`, webPageId: `augiA20Il` },
                                    implicitPathVariables: void 0,
                                  },
                                  {
                                    href: { hash: `:hfnUkahzr`, webPageId: `augiA20Il` },
                                    implicitPathVariables: void 0,
                                  },
                                ],
                                children: (e) =>
                                  /*#__PURE__*/ p(B, {
                                    height: 31,
                                    y:
                                      (c?.y || 0) +
                                      96 +
                                      (((c?.height || 337) - 120 - 689.2) / 2 + 0 + 0) +
                                      0 +
                                      0 +
                                      0 +
                                      0 +
                                      0,
                                    ...ht(
                                      {
                                        A3b0PetlB: {
                                          y:
                                            (c?.y || 0) +
                                            48 +
                                            (((c?.height || 200) - 72 - 1550.2) / 2 + 0 + 0) +
                                            0 +
                                            0 +
                                            0 +
                                            0 +
                                            0 +
                                            0,
                                        },
                                      },
                                      v,
                                      w
                                    ),
                                    children: /*#__PURE__*/ p(N, {
                                      className: `framer-1jg93g6-container`,
                                      layoutDependency: A,
                                      layoutId: `JGNKEm_j6-container`,
                                      nodeId: `JGNKEm_j6`,
                                      rendersWithMotion: !0,
                                      scopeId: `wjXjpGyuV`,
                                      children: /*#__PURE__*/ p(q, {
                                        fg_ufzJ_Q: e[0],
                                        height: `100%`,
                                        id: `JGNKEm_j6`,
                                        layoutId: `JGNKEm_j6`,
                                        variant: xt(`jZftvXPB_`),
                                        width: `100%`,
                                        ...ht(
                                          {
                                            A3b0PetlB: { fg_ufzJ_Q: e[2] },
                                            ZuRd3e5Nf: { fg_ufzJ_Q: e[1] },
                                          },
                                          v,
                                          w
                                        ),
                                      }),
                                    }),
                                  }),
                              }),
                              /*#__PURE__*/ p(O, {
                                __fromCanvasComponent: !0,
                                children: /*#__PURE__*/ p(n, {
                                  children: /*#__PURE__*/ p(y.p, {
                                    className: `framer-styles-preset-o2x06q`,
                                    "data-styles-preset": `pWARBbc57`,
                                    dir: `auto`,
                                    children: `The AI platform that helps teams work faster, smarter, and at scale.`,
                                  }),
                                }),
                                className: `framer-196n7qu`,
                                fonts: [`Inter`],
                                layoutDependency: A,
                                layoutId: `pIvcELb0k`,
                                style: { "--framer-paragraph-spacing": `0px` },
                                verticalAlignment: `top`,
                                withExternalLayout: !0,
                              }),
                            ],
                          }),
                          /*#__PURE__*/ f(y.div, {
                            className: `framer-gy70xz`,
                            "data-framer-name": `Menu`,
                            layoutDependency: A,
                            layoutId: `UlI4SiiUK`,
                            children: [
                              /*#__PURE__*/ f(y.nav, {
                                className: `framer-1s63wmh`,
                                "data-framer-name": `Navigation`,
                                layoutDependency: A,
                                layoutId: `LwAHtDvTI`,
                                children: [
                                  /*#__PURE__*/ p(O, {
                                    __fromCanvasComponent: !0,
                                    children: /*#__PURE__*/ p(n, {
                                      children: /*#__PURE__*/ p(y.p, {
                                        className: `framer-styles-preset-1jyfdru`,
                                        "data-styles-preset": `nBG6kvhVn`,
                                        dir: `auto`,
                                        style: {
                                          "--framer-text-color": `var(--extracted-r6o4lv, var(--token-cecf886f-35d1-4207-a045-acf7164ed7a9, rgb(255, 255, 255)))`,
                                        },
                                        children: `Navigation`,
                                      }),
                                    }),
                                    className: `framer-1ggpepk`,
                                    fonts: [`Inter`],
                                    layoutDependency: A,
                                    layoutId: `bLrfvqLHm`,
                                    style: {
                                      "--extracted-r6o4lv": `var(--token-cecf886f-35d1-4207-a045-acf7164ed7a9, rgb(255, 255, 255))`,
                                      "--framer-paragraph-spacing": `0px`,
                                    },
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                  /*#__PURE__*/ f(y.div, {
                                    className: `framer-187f96w`,
                                    "data-framer-name": `Links`,
                                    layoutDependency: A,
                                    layoutId: `YjufgGZKG`,
                                    children: [
                                      /*#__PURE__*/ p(O, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ p(n, {
                                          children: /*#__PURE__*/ p(y.p, {
                                            className: `framer-styles-preset-o2x06q`,
                                            "data-styles-preset": `pWARBbc57`,
                                            dir: `auto`,
                                            children: /*#__PURE__*/ p(G, {
                                              href: { hash: `:NaRQBQQTm`, webPageId: `augiA20Il` },
                                              motionChild: !0,
                                              nodeId: `sWkKPnAp9`,
                                              openInNewTab: !1,
                                              relValues: [],
                                              scopeId: `wjXjpGyuV`,
                                              smoothScroll: !1,
                                              children: /*#__PURE__*/ p(y.a, {
                                                className: `framer-styles-preset-znu3gd`,
                                                "data-styles-preset": `HNT3wvBos`,
                                                children: `Why It Matters`,
                                              }),
                                            }),
                                          }),
                                        }),
                                        className: `framer-1no5hv5`,
                                        fonts: [`Inter`],
                                        layoutDependency: A,
                                        layoutId: `sWkKPnAp9`,
                                        style: { "--framer-paragraph-spacing": `0px` },
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      /*#__PURE__*/ p(O, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ p(n, {
                                          children: /*#__PURE__*/ p(y.p, {
                                            className: `framer-styles-preset-o2x06q`,
                                            "data-styles-preset": `pWARBbc57`,
                                            dir: `auto`,
                                            children: /*#__PURE__*/ p(G, {
                                              href: { hash: `:cxd8oMBHa`, webPageId: `augiA20Il` },
                                              motionChild: !0,
                                              nodeId: `oFYWD7Slv`,
                                              openInNewTab: !1,
                                              relValues: [],
                                              scopeId: `wjXjpGyuV`,
                                              smoothScroll: !1,
                                              children: /*#__PURE__*/ p(y.a, {
                                                className: `framer-styles-preset-znu3gd`,
                                                "data-styles-preset": `HNT3wvBos`,
                                                children: `Features`,
                                              }),
                                            }),
                                          }),
                                        }),
                                        className: `framer-1ysuayk`,
                                        fonts: [`Inter`],
                                        layoutDependency: A,
                                        layoutId: `oFYWD7Slv`,
                                        style: { "--framer-paragraph-spacing": `0px` },
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      /*#__PURE__*/ p(O, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ p(n, {
                                          children: /*#__PURE__*/ p(y.p, {
                                            className: `framer-styles-preset-o2x06q`,
                                            "data-styles-preset": `pWARBbc57`,
                                            dir: `auto`,
                                            children: /*#__PURE__*/ p(G, {
                                              href: { hash: `:P4Z2SoAIK`, webPageId: `augiA20Il` },
                                              motionChild: !0,
                                              nodeId: `uPx5rqbft`,
                                              openInNewTab: !1,
                                              relValues: [],
                                              scopeId: `wjXjpGyuV`,
                                              smoothScroll: !1,
                                              children: /*#__PURE__*/ p(y.a, {
                                                className: `framer-styles-preset-znu3gd`,
                                                "data-styles-preset": `HNT3wvBos`,
                                                children: `Pricing`,
                                              }),
                                            }),
                                          }),
                                        }),
                                        className: `framer-v58ajj`,
                                        fonts: [`Inter`],
                                        layoutDependency: A,
                                        layoutId: `uPx5rqbft`,
                                        style: { "--framer-paragraph-spacing": `0px` },
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      /*#__PURE__*/ p(O, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ p(n, {
                                          children: /*#__PURE__*/ p(y.p, {
                                            className: `framer-styles-preset-o2x06q`,
                                            "data-styles-preset": `pWARBbc57`,
                                            dir: `auto`,
                                            children: /*#__PURE__*/ p(G, {
                                              href: { hash: `:RWILkE9kk`, webPageId: `augiA20Il` },
                                              motionChild: !0,
                                              nodeId: `gye_cVvxG`,
                                              openInNewTab: !1,
                                              relValues: [],
                                              scopeId: `wjXjpGyuV`,
                                              smoothScroll: !1,
                                              children: /*#__PURE__*/ p(y.a, {
                                                className: `framer-styles-preset-znu3gd`,
                                                "data-styles-preset": `HNT3wvBos`,
                                                children: `FAQ`,
                                              }),
                                            }),
                                          }),
                                        }),
                                        className: `framer-1mr30es`,
                                        fonts: [`Inter`],
                                        layoutDependency: A,
                                        layoutId: `gye_cVvxG`,
                                        style: { "--framer-paragraph-spacing": `0px` },
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                              /*#__PURE__*/ f(y.nav, {
                                className: `framer-1koz4hb`,
                                "data-framer-name": `Info`,
                                layoutDependency: A,
                                layoutId: `tRSN7lMzI`,
                                children: [
                                  /*#__PURE__*/ p(O, {
                                    __fromCanvasComponent: !0,
                                    children: /*#__PURE__*/ p(n, {
                                      children: /*#__PURE__*/ p(y.p, {
                                        className: `framer-styles-preset-1jyfdru`,
                                        "data-styles-preset": `nBG6kvhVn`,
                                        dir: `auto`,
                                        style: {
                                          "--framer-text-color": `var(--extracted-r6o4lv, var(--token-cecf886f-35d1-4207-a045-acf7164ed7a9, rgb(255, 255, 255)))`,
                                        },
                                        children: `Information`,
                                      }),
                                    }),
                                    className: `framer-1idazig`,
                                    fonts: [`Inter`],
                                    layoutDependency: A,
                                    layoutId: `ZWwWtNK4e`,
                                    style: {
                                      "--extracted-r6o4lv": `var(--token-cecf886f-35d1-4207-a045-acf7164ed7a9, rgb(255, 255, 255))`,
                                      "--framer-paragraph-spacing": `0px`,
                                    },
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                  /*#__PURE__*/ f(y.div, {
                                    className: `framer-1sjyry2`,
                                    "data-framer-name": `Links`,
                                    layoutDependency: A,
                                    layoutId: `vyabuN1tM`,
                                    children: [
                                      /*#__PURE__*/ p(O, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ p(n, {
                                          children: /*#__PURE__*/ p(y.p, {
                                            className: `framer-styles-preset-o2x06q`,
                                            "data-styles-preset": `pWARBbc57`,
                                            dir: `auto`,
                                            children: /*#__PURE__*/ p(G, {
                                              href: { hash: `:La_zfFYhh`, webPageId: `G9l6HTB3t` },
                                              motionChild: !0,
                                              nodeId: `VTVVA3WF7`,
                                              openInNewTab: !0,
                                              relValues: [],
                                              scopeId: `wjXjpGyuV`,
                                              smoothScroll: !1,
                                              children: /*#__PURE__*/ p(y.a, {
                                                className: `framer-styles-preset-znu3gd`,
                                                "data-styles-preset": `HNT3wvBos`,
                                                children: `Contact`,
                                              }),
                                            }),
                                          }),
                                        }),
                                        className: `framer-1mj1870`,
                                        fonts: [`Inter`],
                                        layoutDependency: A,
                                        layoutId: `VTVVA3WF7`,
                                        style: { "--framer-paragraph-spacing": `0px` },
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      /*#__PURE__*/ p(O, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ p(n, {
                                          children: /*#__PURE__*/ p(y.p, {
                                            className: `framer-styles-preset-o2x06q`,
                                            "data-styles-preset": `pWARBbc57`,
                                            dir: `auto`,
                                            children: /*#__PURE__*/ p(G, {
                                              href: {
                                                pathVariables: { GgRfnAjMq: `privacy-policy` },
                                                unresolvedPathSlugs: {
                                                  GgRfnAjMq: {
                                                    collectionId: `IypiBklYh`,
                                                    collectionItemId: `ZwI_HT7ji`,
                                                  },
                                                },
                                                webPageId: `wW89XhahX`,
                                              },
                                              motionChild: !0,
                                              nodeId: `M5O7PgBxV`,
                                              openInNewTab: !0,
                                              relValues: [],
                                              scopeId: `wjXjpGyuV`,
                                              smoothScroll: !1,
                                              children: /*#__PURE__*/ p(y.a, {
                                                className: `framer-styles-preset-znu3gd`,
                                                "data-styles-preset": `HNT3wvBos`,
                                                children: `Privacy Policy`,
                                              }),
                                            }),
                                          }),
                                        }),
                                        className: `framer-1jsr6ua`,
                                        fonts: [`Inter`],
                                        layoutDependency: A,
                                        layoutId: `M5O7PgBxV`,
                                        style: { "--framer-paragraph-spacing": `0px` },
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      /*#__PURE__*/ p(O, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ p(n, {
                                          children: /*#__PURE__*/ p(y.p, {
                                            className: `framer-styles-preset-o2x06q`,
                                            "data-styles-preset": `pWARBbc57`,
                                            dir: `auto`,
                                            children: /*#__PURE__*/ p(G, {
                                              href: {
                                                pathVariables: { GgRfnAjMq: `terms-of-service` },
                                                unresolvedPathSlugs: {
                                                  GgRfnAjMq: {
                                                    collectionId: `IypiBklYh`,
                                                    collectionItemId: `IqnUUWEp6`,
                                                  },
                                                },
                                                webPageId: `wW89XhahX`,
                                              },
                                              motionChild: !0,
                                              nodeId: `rVWdbU9vC`,
                                              openInNewTab: !0,
                                              relValues: [],
                                              scopeId: `wjXjpGyuV`,
                                              smoothScroll: !1,
                                              children: /*#__PURE__*/ p(y.a, {
                                                className: `framer-styles-preset-znu3gd`,
                                                "data-styles-preset": `HNT3wvBos`,
                                                children: `Terms of Service`,
                                              }),
                                            }),
                                          }),
                                        }),
                                        className: `framer-yh8hac`,
                                        fonts: [`Inter`],
                                        layoutDependency: A,
                                        layoutId: `rVWdbU9vC`,
                                        style: { "--framer-paragraph-spacing": `0px` },
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      /*#__PURE__*/ p(O, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ p(n, {
                                          children: /*#__PURE__*/ p(y.p, {
                                            className: `framer-styles-preset-o2x06q`,
                                            "data-styles-preset": `pWARBbc57`,
                                            dir: `auto`,
                                            children: /*#__PURE__*/ p(G, {
                                              href: { webPageId: `Nvv2EHdv3` },
                                              motionChild: !0,
                                              nodeId: `hppMn2KtV`,
                                              openInNewTab: !0,
                                              relValues: [],
                                              scopeId: `wjXjpGyuV`,
                                              smoothScroll: !1,
                                              children: /*#__PURE__*/ p(y.a, {
                                                className: `framer-styles-preset-znu3gd`,
                                                "data-styles-preset": `HNT3wvBos`,
                                                children: `404`,
                                              }),
                                            }),
                                          }),
                                        }),
                                        className: `framer-anxg1g`,
                                        fonts: [`Inter`],
                                        layoutDependency: A,
                                        layoutId: `hppMn2KtV`,
                                        style: { "--framer-paragraph-spacing": `0px` },
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                              /*#__PURE__*/ f(y.nav, {
                                className: `framer-1mt58vp`,
                                "data-framer-name": `Social`,
                                layoutDependency: A,
                                layoutId: `XtY79PwFB`,
                                children: [
                                  /*#__PURE__*/ p(O, {
                                    __fromCanvasComponent: !0,
                                    children: /*#__PURE__*/ p(n, {
                                      children: /*#__PURE__*/ p(y.p, {
                                        className: `framer-styles-preset-1jyfdru`,
                                        "data-styles-preset": `nBG6kvhVn`,
                                        dir: `auto`,
                                        style: {
                                          "--framer-text-color": `var(--extracted-r6o4lv, var(--token-cecf886f-35d1-4207-a045-acf7164ed7a9, rgb(255, 255, 255)))`,
                                        },
                                        children: `Socials`,
                                      }),
                                    }),
                                    className: `framer-ueatcg`,
                                    fonts: [`Inter`],
                                    layoutDependency: A,
                                    layoutId: `JjKHfxffy`,
                                    style: {
                                      "--extracted-r6o4lv": `var(--token-cecf886f-35d1-4207-a045-acf7164ed7a9, rgb(255, 255, 255))`,
                                      "--framer-paragraph-spacing": `0px`,
                                    },
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                  /*#__PURE__*/ f(y.div, {
                                    className: `framer-1s78t4w`,
                                    "data-framer-name": `Links`,
                                    layoutDependency: A,
                                    layoutId: `lk_T_2Bec`,
                                    children: [
                                      /*#__PURE__*/ p(O, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ p(n, {
                                          children: /*#__PURE__*/ p(y.p, {
                                            className: `framer-styles-preset-o2x06q`,
                                            "data-styles-preset": `pWARBbc57`,
                                            dir: `auto`,
                                            children: /*#__PURE__*/ p(G, {
                                              href: `https://x.com/kadircalik`,
                                              motionChild: !0,
                                              nodeId: `EffvnPt7L`,
                                              openInNewTab: !0,
                                              relValues: [],
                                              scopeId: `wjXjpGyuV`,
                                              smoothScroll: !1,
                                              children: /*#__PURE__*/ p(y.a, {
                                                className: `framer-styles-preset-znu3gd`,
                                                "data-styles-preset": `HNT3wvBos`,
                                                children: `X (Twitter)`,
                                              }),
                                            }),
                                          }),
                                        }),
                                        className: `framer-r2mcz2`,
                                        fonts: [`Inter`],
                                        layoutDependency: A,
                                        layoutId: `EffvnPt7L`,
                                        style: { "--framer-paragraph-spacing": `0px` },
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      /*#__PURE__*/ p(O, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ p(n, {
                                          children: /*#__PURE__*/ p(y.p, {
                                            className: `framer-styles-preset-o2x06q`,
                                            "data-styles-preset": `pWARBbc57`,
                                            dir: `auto`,
                                            children: /*#__PURE__*/ p(G, {
                                              href: `https://linkedin.com`,
                                              motionChild: !0,
                                              nodeId: `Z4LNLvpbC`,
                                              openInNewTab: !0,
                                              relValues: [],
                                              scopeId: `wjXjpGyuV`,
                                              smoothScroll: !1,
                                              children: /*#__PURE__*/ p(y.a, {
                                                className: `framer-styles-preset-znu3gd`,
                                                "data-styles-preset": `HNT3wvBos`,
                                                children: `LinkedIn`,
                                              }),
                                            }),
                                          }),
                                        }),
                                        className: `framer-zw6w1h`,
                                        fonts: [`Inter`],
                                        layoutDependency: A,
                                        layoutId: `Z4LNLvpbC`,
                                        style: { "--framer-paragraph-spacing": `0px` },
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      /*#__PURE__*/ p(O, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ p(n, {
                                          children: /*#__PURE__*/ p(y.p, {
                                            className: `framer-styles-preset-o2x06q`,
                                            "data-styles-preset": `pWARBbc57`,
                                            dir: `auto`,
                                            children: /*#__PURE__*/ p(G, {
                                              href: `https://instagram.com`,
                                              motionChild: !0,
                                              nodeId: `I41Dd3xBo`,
                                              openInNewTab: !0,
                                              relValues: [],
                                              scopeId: `wjXjpGyuV`,
                                              smoothScroll: !1,
                                              children: /*#__PURE__*/ p(y.a, {
                                                className: `framer-styles-preset-znu3gd`,
                                                "data-styles-preset": `HNT3wvBos`,
                                                children: `Instagram`,
                                              }),
                                            }),
                                          }),
                                        }),
                                        className: `framer-2uqdl4`,
                                        fonts: [`Inter`],
                                        layoutDependency: A,
                                        layoutId: `I41Dd3xBo`,
                                        style: { "--framer-paragraph-spacing": `0px` },
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                            ],
                          }),
                        ],
                      }),
                      /*#__PURE__*/ f(y.div, {
                        className: `framer-12uk6mf`,
                        "data-framer-name": `Copyright`,
                        layoutDependency: A,
                        layoutId: `H7zl_p94v`,
                        style: {
                          borderBottomLeftRadius: 8,
                          borderBottomRightRadius: 8,
                          borderTopLeftRadius: 8,
                          borderTopRightRadius: 8,
                        },
                        children: [
                          /*#__PURE__*/ p(O, {
                            __fromCanvasComponent: !0,
                            children: /*#__PURE__*/ p(n, {
                              children: /*#__PURE__*/ p(y.p, {
                                className: `framer-styles-preset-o2x06q`,
                                "data-styles-preset": `pWARBbc57`,
                                dir: `auto`,
                                children: `© 2026 Nouva by`,
                              }),
                            }),
                            className: `framer-7juj1t`,
                            fonts: [`Inter`],
                            layoutDependency: A,
                            layoutId: `Wy7WyT0GR`,
                            style: { "--framer-paragraph-spacing": `0px` },
                            verticalAlignment: `top`,
                            withExternalLayout: !0,
                          }),
                          /*#__PURE__*/ p(O, {
                            __fromCanvasComponent: !0,
                            children: /*#__PURE__*/ p(n, {
                              children: /*#__PURE__*/ p(y.p, {
                                className: `framer-styles-preset-o2x06q`,
                                "data-styles-preset": `pWARBbc57`,
                                dir: `auto`,
                                style: {
                                  "--framer-text-color": `var(--extracted-r6o4lv, var(--token-1ef9e3a0-a7df-44ca-bec3-2c6070b20405, rgb(255, 255, 255)))`,
                                },
                                children: /*#__PURE__*/ p(G, {
                                  href: `https://x.com/kadircalik`,
                                  motionChild: !0,
                                  nodeId: `Q_KZWjHNh`,
                                  openInNewTab: !0,
                                  relValues: [],
                                  scopeId: `wjXjpGyuV`,
                                  smoothScroll: !1,
                                  children: /*#__PURE__*/ p(y.a, {
                                    className: `framer-styles-preset-a8sao0`,
                                    "data-styles-preset": `UNcxjJxku`,
                                    children: `Kadir Calik`,
                                  }),
                                }),
                              }),
                            }),
                            className: `framer-iwjvcu`,
                            fonts: [`Inter`],
                            layoutDependency: A,
                            layoutId: `Q_KZWjHNh`,
                            style: {
                              "--extracted-r6o4lv": `var(--token-1ef9e3a0-a7df-44ca-bec3-2c6070b20405, rgb(255, 255, 255))`,
                              "--framer-paragraph-spacing": `0px`,
                            },
                            verticalAlignment: `top`,
                            withExternalLayout: !0,
                          }),
                        ],
                      }),
                    ],
                  }),
                }),
              }),
            }),
          })
        );
      })),
      (Ot = [
        `@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }`,
        `.framer-eSWN4.framer-1f8ak4w, .framer-eSWN4 .framer-1f8ak4w { display: block; }`,
        `.framer-eSWN4.framer-jxq1fo { align-content: center; align-items: center; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: center; overflow: hidden; padding: 96px 40px 24px 40px; position: relative; width: 1120px; }`,
        `.framer-eSWN4 .framer-1tdknte { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: center; max-width: 1120px; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
        `.framer-eSWN4 .framer-1j6pab0 { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 32px; height: min-content; justify-content: flex-start; overflow: hidden; padding: 0px; position: relative; width: 100%; }`,
        `.framer-eSWN4 .framer-1xprkwy { align-content: flex-start; align-items: flex-start; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 16px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 1px; }`,
        `.framer-eSWN4 .framer-1jg93g6-container { flex: none; height: auto; position: relative; width: auto; }`,
        `.framer-eSWN4 .framer-196n7qu { flex: none; height: auto; max-width: 260px; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-eSWN4 .framer-gy70xz { align-content: flex-start; align-items: flex-start; display: flex; flex: 2 0 0px; flex-direction: row; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: 1px; }`,
        `.framer-eSWN4 .framer-1s63wmh, .framer-eSWN4 .framer-1koz4hb, .framer-eSWN4 .framer-1mt58vp { align-content: flex-start; align-items: flex-start; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 16px; height: min-content; justify-content: center; overflow: hidden; padding: 0px; position: relative; width: 1px; }`,
        `.framer-eSWN4 .framer-1ggpepk, .framer-eSWN4 .framer-1no5hv5, .framer-eSWN4 .framer-1ysuayk, .framer-eSWN4 .framer-v58ajj, .framer-eSWN4 .framer-1mr30es, .framer-eSWN4 .framer-1idazig, .framer-eSWN4 .framer-1mj1870, .framer-eSWN4 .framer-1jsr6ua, .framer-eSWN4 .framer-yh8hac, .framer-eSWN4 .framer-anxg1g, .framer-eSWN4 .framer-ueatcg, .framer-eSWN4 .framer-r2mcz2, .framer-eSWN4 .framer-zw6w1h, .framer-eSWN4 .framer-2uqdl4 { flex: none; height: auto; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-eSWN4 .framer-187f96w, .framer-eSWN4 .framer-1sjyry2, .framer-eSWN4 .framer-1s78t4w { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 12px; height: min-content; justify-content: flex-start; overflow: hidden; padding: 0px; position: relative; width: 100%; }`,
        `.framer-eSWN4 .framer-12uk6mf { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 5px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
        `.framer-eSWN4 .framer-7juj1t, .framer-eSWN4 .framer-iwjvcu { flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
        `.framer-eSWN4.framer-v-16ke99w.framer-jxq1fo { width: 810px; }`,
        `.framer-eSWN4.framer-v-1v2rzo7.framer-jxq1fo { padding: 48px 24px 24px 24px; width: 318px; }`,
        `.framer-eSWN4.framer-v-1v2rzo7 .framer-1j6pab0 { flex-direction: column; }`,
        `.framer-eSWN4.framer-v-1v2rzo7 .framer-1xprkwy { flex: none; width: 100%; }`,
        `.framer-eSWN4.framer-v-1v2rzo7 .framer-gy70xz { align-content: unset; align-items: unset; display: grid; flex: none; grid-auto-rows: minmax(0, 1fr); grid-template-columns: repeat(2, minmax(50px, 1fr)); grid-template-rows: repeat(2, minmax(0, 1fr)); width: 100%; }`,
        `.framer-eSWN4.framer-v-1v2rzo7 .framer-1s63wmh, .framer-eSWN4.framer-v-1v2rzo7 .framer-1koz4hb, .framer-eSWN4.framer-v-1v2rzo7 .framer-1mt58vp { align-self: start; flex: none; justify-self: start; width: 100%; }`,
        ...Ze,
        ...qe,
        ...Ue,
        ...tt,
      ]),
      (J = D(Dt, Ot, `framer-eSWN4`)),
      (J.displayName = `Footer`),
      (J.defaultProps = { height: 337, width: 1120 }),
      C(J, {
        variant: {
          options: [`GnrE7xu1m`, `ZuRd3e5Nf`, `A3b0PetlB`],
          optionTitles: [`Desktop`, `Tablet`, `Phone`],
          title: `Variant`,
          type: U.Enum,
        },
      }),
      H(
        J,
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
          ...gt,
          ...R(Xe),
          ...R(Ke),
          ...R(He),
          ...R(et),
        ],
        { supportsExplicitInterCodegen: !0 }
      ),
      (J.loader = { load: (e, t) => (t.locale, Promise.allSettled([F(q, {}, t)])) }));
  }))();
}
async function At(e) {
  let t = sn();
  if (!t) return { data: null, error: { message: on } };
  try {
    return await t.auth.signInOTP(e);
  } catch (e) {
    return { data: null, error: { message: e instanceof Error ? e.message : `Unknown error` } };
  }
}
async function jt(e) {
  let t = sn();
  if (!t) return { data: null, error: { message: on } };
  try {
    return await t.auth.sendOTP(e);
  } catch (e) {
    return { data: null, error: { message: e instanceof Error ? e.message : `Unknown error` } };
  }
}
async function Mt(e) {
  let t = sn();
  if (!t) return { data: null, error: { message: on } };
  try {
    return await t.auth.updateProfile(e);
  } catch (e) {
    return { data: null, error: { message: e instanceof Error ? e.message : `Unknown error` } };
  }
}
async function Nt(e) {
  let t = sn();
  if (!t) return { data: null, error: { message: on } };
  try {
    return await t.auth.updateProfilePicture(e);
  } catch (e) {
    return { data: null, error: { message: e instanceof Error ? e.message : `Unknown error` } };
  }
}
function Pt(e) {
  if (typeof e == `number`) return new yn({ type: `linear`, attempts: e, delay: 1e3 });
  switch (e.type) {
    case `linear`:
      return new yn(e);
    case `exponential`:
      return new bn(e);
    default:
      throw Error(`Invalid retry strategy`);
  }
}
function Ft(e) {
  let t = e.headers.get(`content-type`),
    n = /* @__PURE__ */ new Set([
      `image/svg`,
      `application/xml`,
      `application/xhtml`,
      `application/html`,
    ]);
  if (!t) return `json`;
  let r = t.split(`;`).shift() || ``;
  return Sn.test(r) ? `json` : n.has(r) || r.startsWith(`text/`) ? `text` : `blob`;
}
function It(e) {
  try {
    return (JSON.parse(e), !0);
  } catch {
    return !1;
  }
}
function Lt(e) {
  if (e === void 0) return !1;
  let t = typeof e;
  return t === `string` || t === `number` || t === `boolean` || t === null
    ? !0
    : t === `object`
      ? Array.isArray(e)
        ? !0
        : e.buffer
          ? !1
          : (e.constructor && e.constructor.name === `Object`) || typeof e.toJSON == `function`
      : !1;
}
function Rt(e) {
  try {
    return JSON.parse(e);
  } catch {
    return e;
  }
}
function zt(e) {
  return typeof e == `function`;
}
function Bt(e) {
  if (e?.customFetchImpl) return e.customFetchImpl;
  if (typeof globalThis < `u` && zt(globalThis.fetch)) return globalThis.fetch;
  if (typeof v < `u` && zt(v.fetch)) return v.fetch;
  throw Error(`No fetch implementation found`);
}
async function Vt(e) {
  let t = new Headers(e?.headers),
    n = await xn(e);
  for (let [e, r] of Object.entries(n || {})) t.set(e, r);
  if (!t.has(`content-type`)) {
    let n = Ht(e?.body);
    n && t.set(`content-type`, n);
  }
  return t;
}
function Ht(e) {
  return Lt(e) ? `application/json` : null;
}
function Ut(e) {
  if (!e?.body) return null;
  let t = new Headers(e?.headers);
  if (Lt(e.body) && !t.has(`content-type`)) {
    for (let [t, n] of Object.entries(e?.body)) n instanceof Date && (e.body[t] = n.toISOString());
    return JSON.stringify(e.body);
  }
  return e.body;
}
function Wt(e, t) {
  if (t?.method) return t.method.toUpperCase();
  if (e.startsWith(`@`)) {
    let n = e.split(`@`)[1]?.split(`/`)[0];
    return wn.includes(n) ? n.toUpperCase() : t?.body ? `POST` : `GET`;
  }
  return t?.body ? `POST` : `GET`;
}
function Gt(e, t) {
  let n;
  return (
    !e?.signal && e?.timeout && (n = setTimeout(() => t?.abort(), e?.timeout)),
    {
      abortTimeout: n,
      clearTimeout: () => {
        n && clearTimeout(n);
      },
    }
  );
}
async function Kt(e, t) {
  let n = await e[`~standard`].validate(t);
  if (n.issues) throw new Cn(n.issues);
  return n.value;
}
function qt(e, t) {
  let { baseURL: n, params: r, query: i } = t || { query: {}, params: {}, baseURL: `` },
    a = e.startsWith(`http`) ? e.split(`/`).slice(0, 3).join(`/`) : n || ``;
  if (e.startsWith(`@`)) {
    let t = e.toString().split(`@`)[1].split(`/`)[0];
    wn.includes(t) && (e = e.replace(`@${t}/`, `/`));
  }
  a.endsWith(`/`) || (a += `/`);
  let [o, s] = e.replace(a, ``).split(`?`),
    c = new URLSearchParams(s);
  for (let [e, t] of Object.entries(i || {})) t != null && c.set(e, String(t));
  if (r) {
    if (Array.isArray(r)) {
      let e = o.split(`/`).filter((e) => e.startsWith(`:`));
      for (let [t, n] of e.entries()) {
        let e = r[t];
        o = o.replace(n, e);
      }
    } else for (let [e, t] of Object.entries(r)) o = o.replace(`:${e}`, String(t));
  }
  ((o = o.split(`/`).map(encodeURIComponent).join(`/`)), o.startsWith(`/`) && (o = o.slice(1)));
  let l = c.toString();
  return (
    (l = l.length > 0 ? `?${l}`.replace(/\+/g, `%20`) : ``),
    a.startsWith(`http`) ? new URL(`${o}${l}`, a) : `${a}${o}${l}`
  );
}
function Jt(e, t, n) {
  let r = new Set(t).add(void 0);
  return e.listen((e, t, i) => {
    r.has(i) && n(e, t, i);
  });
}
function Yt(e, { keys: t, deps: n = [e, t] } = {}) {
  let r = l();
  r.current = e.get();
  let i = d((n) => (En(r, n)(e.value), t?.length > 0 ? Jt(e, t, En(r, n)) : e.listen(En(r, n))), n),
    o = () => r.current;
  return a(i, o, o);
}
function Xt() {
  if (!On() || kn() || !v?.FramerAuth) return { initializing: !0, setInitializing: () => {} };
  let e = v.FramerAuth;
  return { initializing: Yt(e.state.initializing) };
}
function Zt() {
  if (!On() || kn() || !v?.FramerAuth)
    return { session: null, loading: !1, setSession: () => {}, setLoading: () => {} };
  let e = v.FramerAuth;
  return {
    session: Yt(e.data.session),
    loading: Yt(e.state.sessionLoading),
    setSession: (t) => e.data.session.set(t),
    setLoading: (t) => e.state.sessionLoading.set(t),
  };
}
function Qt() {
  if (!On() || kn() || !v?.FramerAuth)
    return { user: null, loading: !1, setUser: () => {}, setLoading: () => {} };
  let e = v.FramerAuth,
    t = Yt(e.data.user),
    n = Yt(e.state.userLoading);
  return (
    t && !Object.prototype.hasOwnProperty.call(t, `tags`) && (t.tags = []),
    {
      user: t,
      loading: n,
      setUser: (t) => e.data.user.set(t),
      setLoading: (t) => e.state.userLoading.set(t),
    }
  );
}
function $t() {
  let [e, t] = c(null),
    [n, r] = c(!1);
  if (!On())
    return {
      project: null,
      loading: !1,
      setProject: () => {},
      setLoading: () => {},
      fetchProject: async () => ({ data: null, error: { message: `Browser not available` } }),
    };
  if (!v?.FramerAuth) {
    let i = (e) => t(e),
      a = (e) => r(e);
    return {
      project: e,
      loading: n,
      setProject: i,
      setLoading: a,
      fetchProject: async () => {
        a(!0);
        let e = await jn();
        return (e.data && i(e.data), a(!1), e);
      },
    };
  }
  let i = v.FramerAuth,
    a = Yt(i.data.project),
    o = Yt(i.state.projectLoading),
    s = (e) => i.data.project.set(e),
    l = (e) => i.state.projectLoading.set(e);
  return {
    project: a,
    loading: o,
    setProject: s,
    setLoading: l,
    fetchProject: async () => {
      l(!0);
      let e = await i.api.fetchProject();
      return (e.data && s(e.data), l(!1), e);
    },
  };
}
function en(e) {
  return (t) => {
    let { session: n } = Zt();
    return n ? p(e, { ...t }) : null;
  };
}
function tn(e) {
  return (t) => {
    let { session: n } = Zt();
    return n ? null : p(e, { ...t });
  };
}
function nn(e, t) {
  return (n) => {
    let { session: r } = Zt();
    return r
      ? p(e, {
          ...n,
          onClick: async (e) => {
            v?.FramerAuth.auth.signOut({ redirectTo: t.redirectTo });
          },
        })
      : null;
  };
}
var rn,
  an,
  on,
  sn,
  cn,
  ln,
  un,
  dn,
  fn,
  pn,
  mn,
  hn,
  gn,
  _n,
  vn,
  yn,
  bn,
  xn,
  Sn,
  Cn,
  wn,
  Tn,
  En,
  Dn,
  On,
  kn,
  An,
  jn;
function Mn() {
  return (Mn = t(() => {
    (r(),
      s(),
      A(),
      h(),
      (rn = () => typeof v < `u`),
      (an = () => v.location.host.endsWith(`framercanvas.com`)),
      (on = `FramerAuth snippet missing from start of <body>`),
      (sn = () => (!rn() || an() || !v?.FramerAuth ? null : v.FramerAuth)),
      (cn = Object.defineProperty),
      (ln = Object.defineProperties),
      (un = Object.getOwnPropertyDescriptors),
      (dn = Object.getOwnPropertySymbols),
      (fn = Object.prototype.hasOwnProperty),
      (pn = Object.prototype.propertyIsEnumerable),
      (mn = (e, t, n) =>
        t in e
          ? cn(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n })
          : (e[t] = n)),
      (hn = (e, t) => {
        for (var n in (t ||= {})) fn.call(t, n) && mn(e, n, t[n]);
        if (dn) for (var n of dn(t)) pn.call(t, n) && mn(e, n, t[n]);
        return e;
      }),
      (gn = (e, t) => ln(e, un(t))),
      (_n = class extends Error {
        constructor(e, t, n) {
          (super(t || e.toString(), { cause: n }),
            (this.status = e),
            (this.statusText = t),
            (this.error = n));
        }
      }),
      (vn = async (e, t) => {
        let n = t || {},
          r = {
            onRequest: [t?.onRequest],
            onResponse: [t?.onResponse],
            onSuccess: [t?.onSuccess],
            onError: [t?.onError],
            onRetry: [t?.onRetry],
          };
        if (!t || !t?.plugins) return { url: e, options: n, hooks: r };
        for (let i of t?.plugins || []) {
          if (i.init) {
            let r = await i.init?.call(i, e.toString(), t);
            ((n = r.options || n), (e = r.url));
          }
          (r.onRequest.push(i.hooks?.onRequest),
            r.onResponse.push(i.hooks?.onResponse),
            r.onSuccess.push(i.hooks?.onSuccess),
            r.onError.push(i.hooks?.onError),
            r.onRetry.push(i.hooks?.onRetry));
        }
        return { url: e, options: n, hooks: r };
      }),
      (yn = class {
        constructor(e) {
          this.options = e;
        }
        shouldAttemptRetry(e, t) {
          return this.options.shouldRetry
            ? Promise.resolve(e < this.options.attempts && this.options.shouldRetry(t))
            : Promise.resolve(e < this.options.attempts);
        }
        getDelay() {
          return this.options.delay;
        }
      }),
      (bn = class {
        constructor(e) {
          this.options = e;
        }
        shouldAttemptRetry(e, t) {
          return this.options.shouldRetry
            ? Promise.resolve(e < this.options.attempts && this.options.shouldRetry(t))
            : Promise.resolve(e < this.options.attempts);
        }
        getDelay(e) {
          return Math.min(this.options.maxDelay, this.options.baseDelay * 2 ** e);
        }
      }),
      (xn = async (e) => {
        let t = {},
          n = async (e) => (typeof e == `function` ? await e() : e);
        if (e?.auth) {
          if (e.auth.type === `Bearer`) {
            let r = await n(e.auth.token);
            if (!r) return t;
            t.authorization = `Bearer ${r}`;
          } else if (e.auth.type === `Basic`) {
            let r = n(e.auth.username),
              i = n(e.auth.password);
            if (!r || !i) return t;
            t.authorization = `Basic ${btoa(`${r}:${i}`)}`;
          } else if (e.auth.type === `Custom`) {
            let r = n(e.auth.value);
            if (!r) return t;
            t.authorization = `${n(e.auth.prefix)} ${r}`;
          }
        }
        return t;
      }),
      (Sn = /^application\/(?:[\w!#$%&*.^`~-]*\+)?json(;.+)?$/i),
      (Cn = class e extends Error {
        constructor(t, n) {
          (super(n || JSON.stringify(t, null, 2)),
            (this.issues = t),
            Object.setPrototypeOf(this, e.prototype));
        }
      }),
      (wn = [`get`, `post`, `put`, `patch`, `delete`]),
      (Tn = async (e, t) => {
        var n, r, i;
        let { hooks: a, url: o, options: s } = await vn(e, t),
          c = Bt(s),
          l = new AbortController(),
          u = s.signal ?? l.signal,
          d = qt(o, s),
          f = Ut(s),
          p = await Vt(s),
          m = Wt(o, s),
          h = gn(hn({}, s), { url: d, headers: p, body: f, method: m, signal: u });
        for (let e of a.onRequest)
          if (e) {
            let t = await e(h);
            t instanceof Object && (h = t);
          }
        ((`pipeTo` in h && typeof h.pipeTo == `function`) || typeof t?.body?.pipe == `function`) &&
          (`duplex` in h || (h.duplex = `half`));
        let { clearTimeout: g } = Gt(s, l),
          _ = await c(h.url, h);
        g();
        let v = { response: _, request: h };
        for (let e of a.onResponse)
          if (e) {
            let r = await e(
              gn(hn({}, v), {
                response: (n = t?.hookOptions) != null && n.cloneResponse ? _.clone() : _,
              })
            );
            r instanceof Response ? (_ = r) : r instanceof Object && (_ = r.response);
          }
        if (_.ok) {
          if (h.method === `HEAD`) return { data: ``, error: null };
          let e = Ft(_),
            n = { data: ``, response: _, request: h };
          if (e === `json` || e === `text`) {
            let e = await _.text();
            n.data = await (h.jsonParser ?? Rt)(e);
          } else n.data = await _[e]();
          h?.output && h.output && !h.disableValidation && (n.data = await Kt(h.output, n.data));
          for (let e of a.onSuccess)
            e &&
              (await e(
                gn(hn({}, n), {
                  response: (r = t?.hookOptions) != null && r.cloneResponse ? _.clone() : _,
                })
              ));
          return t?.throw ? n.data : { data: n.data, error: null };
        }
        let y = t?.jsonParser ?? Rt,
          b = await _.text(),
          x = It(b),
          S = x ? await y(b) : null,
          C = {
            response: _,
            responseText: b,
            request: h,
            error: gn(hn({}, S), { status: _.status, statusText: _.statusText }),
          };
        for (let e of a.onError)
          e &&
            (await e(
              gn(hn({}, C), {
                response: (i = t?.hookOptions) != null && i.cloneResponse ? _.clone() : _,
              })
            ));
        if (t?.retry) {
          let n = Pt(t.retry),
            r = t.retryAttempt ?? 0;
          if (await n.shouldAttemptRetry(r, _)) {
            for (let e of a.onRetry) e && (await e(v));
            let i = n.getDelay(r);
            return (
              await new Promise((e) => setTimeout(e, i)),
              await Tn(e, gn(hn({}, t), { retryAttempt: r + 1 }))
            );
          }
        }
        if (t?.throw) throw new _n(_.status, _.statusText, x ? S : b);
        return { data: null, error: gn(hn({}, S), { status: _.status, statusText: _.statusText }) };
      }),
      (En = (e, t) => (n) => {
        e.current !== n && ((e.current = n), t());
      }),
      (Dn = `https://core.framerauth.com/v2`),
      (On = () => typeof v < `u`),
      (kn = () => v.location.host.endsWith(`framercanvas.com`)),
      (An = () => {
        let e = Object.keys(v.parent);
        for (let t = e.length - 1; t >= 0; t--)
          try {
            let n = new URLSearchParams(v.parent[e[t]].location.search).get(`siteId`);
            if (n) return n;
          } catch {}
      }),
      (jn = async () => {
        let e = An() || ``;
        return await Tn(`${Dn}/public/project/config`, { headers: { "x-framer-project-id": e } });
      }),
      typeof v < `u` && v.FramerAuth && console.log(`FramerAuth SDK (React): 2.1.12`));
  }))();
}
function Nn(e) {
  return tn(e);
}
function Pn(e) {
  return en(e);
}
function Fn(e) {
  return nn(e, { redirectTo: `/` });
}
function In(e) {
  return (t) => {
    let n = Qt();
    if (!n || !n.user) return null;
    let r = n.user.email;
    return /*#__PURE__*/ p(e, { ...t, text: r });
  };
}
function Ln(e) {
  return (t) => {
    let n = Qt();
    if (!n || !n.user) return null;
    let r = n.user.name;
    return /*#__PURE__*/ p(e, { ...t, text: r });
  };
}
function Rn() {
  return (Rn = t(() => {
    (h(), Mn());
  }))();
}
function zn(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var Bn, Vn, Hn, Un, Wn, Gn, Kn, qn, Jn, Yn;
function Xn() {
  return (Xn = t(() => {
    (h(),
      A(),
      S(),
      s(),
      (Bn = [`qLnEELEvJ`, `fXFopsGxy`]),
      (Vn = `framer-GfGm4`),
      (Hn = { fXFopsGxy: `framer-v-1xpqofo`, qLnEELEvJ: `framer-v-12lyvms` }),
      (Un = { damping: 40, delay: 0, mass: 1, stiffness: 600, type: `spring` }),
      (Wn = ({ value: e, children: t }) => {
        let n = u(b),
          r = e ?? n.transition,
          a = i(() => ({ ...n, transition: r }), [JSON.stringify(r)]);
        return /*#__PURE__*/ p(b.Provider, { value: a, children: t });
      }),
      (Gn = { Close: `fXFopsGxy`, Open: `qLnEELEvJ` }),
      (Kn = y.create(n)),
      (qn = ({ height: e, id: t, tap: n, width: r, ...i }) => ({
        ...i,
        variant: Gn[i.variant] ?? i.variant ?? `qLnEELEvJ`,
        XKaY3MrGu: n ?? i.XKaY3MrGu,
      })),
      (Jn = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (Yn = D(
        /* @__PURE__ */ m(function (e, t) {
          let n = l(null),
            r = t ?? n,
            i = g(),
            { activeLocale: a, setLocale: o } = K();
          z();
          let { style: s, className: c, layoutId: u, variant: d, XKaY3MrGu: m, ...h } = qn(e),
            {
              baseVariant: _,
              classNames: v,
              clearLoadingGesture: b,
              gestureHandlers: S,
              gestureVariant: C,
              isLoading: w,
              setGestureState: T,
              setVariant: ee,
              variants: E,
            } = k({
              cycleOrder: Bn,
              defaultVariant: `qLnEELEvJ`,
              ref: r,
              variant: d,
              variantClassNames: Hn,
            }),
            D = Jn(e, E),
            { activeVariantCallback: O, delay: A } = W(_),
            M = O(async (...e) => {
              if ((T({ isPressed: !1 }), m && (await m(...e)) === !1)) return !1;
            }),
            N = j(Vn),
            P = () => _ !== `fXFopsGxy`;
          return /*#__PURE__*/ p(x, {
            id: u ?? i,
            children: /*#__PURE__*/ p(Kn, {
              animate: E,
              initial: !1,
              children: /*#__PURE__*/ p(Wn, {
                value: Un,
                children: /*#__PURE__*/ f(y.div, {
                  ...h,
                  ...S,
                  className: j(N, `framer-12lyvms`, c, v),
                  "data-framer-name": `Open`,
                  "data-highlight": !0,
                  layoutDependency: D,
                  layoutId: `qLnEELEvJ`,
                  onTap: M,
                  ref: r,
                  style: { ...s },
                  ...zn({ fXFopsGxy: { "data-framer-name": `Close` } }, _, C),
                  children: [
                    /*#__PURE__*/ p(y.div, {
                      className: `framer-1k1yjzp`,
                      "data-framer-name": `Bottom`,
                      layoutDependency: D,
                      layoutId: `RYnjGjapC`,
                      style: {
                        backgroundColor: `var(--token-cecf886f-35d1-4207-a045-acf7164ed7a9, rgb(255, 255, 255))`,
                        borderBottomLeftRadius: 1,
                        borderBottomRightRadius: 1,
                        borderTopLeftRadius: 1,
                        borderTopRightRadius: 1,
                        rotate: 0,
                      },
                      variants: { fXFopsGxy: { rotate: -45 } },
                    }),
                    P() &&
                      /*#__PURE__*/ p(y.div, {
                        className: `framer-azqdv0`,
                        "data-framer-name": `Center`,
                        layoutDependency: D,
                        layoutId: `qUgfm_c4L`,
                        style: {
                          backgroundColor: `var(--token-cecf886f-35d1-4207-a045-acf7164ed7a9, rgb(255, 255, 255))`,
                          borderBottomLeftRadius: 1,
                          borderBottomRightRadius: 1,
                          borderTopLeftRadius: 1,
                          borderTopRightRadius: 1,
                        },
                      }),
                    /*#__PURE__*/ p(y.div, {
                      className: `framer-pshfkl`,
                      "data-framer-name": `Top`,
                      layoutDependency: D,
                      layoutId: `vUI6EWXYc`,
                      style: {
                        backgroundColor: `var(--token-cecf886f-35d1-4207-a045-acf7164ed7a9, rgb(255, 255, 255))`,
                        borderBottomLeftRadius: 1,
                        borderBottomRightRadius: 1,
                        borderTopLeftRadius: 1,
                        borderTopRightRadius: 1,
                        rotate: 0,
                      },
                      variants: { fXFopsGxy: { rotate: 45 } },
                    }),
                  ],
                }),
              }),
            }),
          });
        }),
        [
          `@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }`,
          `.framer-GfGm4.framer-1wqesju, .framer-GfGm4 .framer-1wqesju { display: block; }`,
          `.framer-GfGm4.framer-12lyvms { cursor: pointer; height: 40px; overflow: hidden; position: relative; width: 40px; }`,
          `.framer-GfGm4 .framer-1k1yjzp { flex: none; height: 2px; left: calc(50.00000000000002% - 20px / 2); overflow: hidden; position: absolute; top: calc(67.50000000000003% - 2px / 2); width: 20px; will-change: var(--framer-will-change-override, transform); }`,
          `.framer-GfGm4 .framer-azqdv0 { bottom: 26px; flex: none; height: 2px; left: calc(50.00000000000002% - 20px / 2); overflow: hidden; position: absolute; width: 20px; will-change: var(--framer-will-change-override, transform); }`,
          `.framer-GfGm4 .framer-pshfkl { flex: none; height: 2px; left: calc(50.00000000000002% - 20px / 2); overflow: hidden; position: absolute; top: calc(50.00000000000002% - 2px / 2); width: 20px; will-change: var(--framer-will-change-override, transform); }`,
          `.framer-GfGm4.framer-v-1xpqofo .framer-1k1yjzp { top: calc(50.00000000000002% - 2px / 2); }`,
        ],
        `framer-GfGm4`
      )),
      (Yn.displayName = `Hamburger Menu`),
      (Yn.defaultProps = { height: 40, width: 40 }),
      C(Yn, {
        variant: {
          options: [`qLnEELEvJ`, `fXFopsGxy`],
          optionTitles: [`Open`, `Close`],
          title: `Variant`,
          type: U.Enum,
        },
        XKaY3MrGu: { title: `Tap`, type: U.EventHandler },
      }),
      H(Yn, [{ explicitInter: !0, fonts: [] }], { supportsExplicitInterCodegen: !0 }));
  }))();
}
var Zn, Qn, $n;
function er() {
  return (er = t(() => {
    (A(),
      M.loadFonts([`GF;Onest-regular`, `GF;Onest-700`]),
      (Zn = [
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
      (Qn = [
        `.framer-lZ6wu .framer-styles-preset-19n25u9:not(.rich-text-wrapper), .framer-lZ6wu .framer-styles-preset-19n25u9.rich-text-wrapper h4 { --framer-font-family: "Onest", "Onest Placeholder", sans-serif; --framer-font-family-bold: "Onest", "Onest Placeholder", sans-serif; --framer-font-open-type-features: normal; --framer-font-size: 28px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-variation-axes: normal; --framer-font-weight: 400; --framer-font-weight-bold: 700; --framer-letter-spacing: -0.02em; --framer-line-height: 1.3em; --framer-paragraph-spacing: 28px; --framer-text-alignment: start; --framer-text-color: var(--token-1ef9e3a0-a7df-44ca-bec3-2c6070b20405, #111111); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; }`,
        `@media (max-width: 1199px) and (min-width: 810px) { .framer-lZ6wu .framer-styles-preset-19n25u9:not(.rich-text-wrapper), .framer-lZ6wu .framer-styles-preset-19n25u9.rich-text-wrapper h4 { --framer-font-family: "Onest", "Onest Placeholder", sans-serif; --framer-font-family-bold: "Onest", "Onest Placeholder", sans-serif; --framer-font-open-type-features: normal; --framer-font-size: 23px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-variation-axes: normal; --framer-font-weight: 400; --framer-font-weight-bold: 700; --framer-letter-spacing: -0.02em; --framer-line-height: 1.3em; --framer-paragraph-spacing: 23px; --framer-text-alignment: start; --framer-text-color: var(--token-1ef9e3a0-a7df-44ca-bec3-2c6070b20405, #111111); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }`,
        `@media (max-width: 809px) and (min-width: 0px) { .framer-lZ6wu .framer-styles-preset-19n25u9:not(.rich-text-wrapper), .framer-lZ6wu .framer-styles-preset-19n25u9.rich-text-wrapper h4 { --framer-font-family: "Onest", "Onest Placeholder", sans-serif; --framer-font-family-bold: "Onest", "Onest Placeholder", sans-serif; --framer-font-open-type-features: normal; --framer-font-size: 23px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-variation-axes: normal; --framer-font-weight: 400; --framer-font-weight-bold: 700; --framer-letter-spacing: -0.02em; --framer-line-height: 1.3em; --framer-paragraph-spacing: 23px; --framer-text-alignment: start; --framer-text-color: var(--token-1ef9e3a0-a7df-44ca-bec3-2c6070b20405, #111111); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }`,
      ]),
      ($n = `framer-lZ6wu`));
  }))();
}
var tr = /* @__PURE__ */ e({ __FramerMetadata__: () => hr, default: () => Y });
function nr(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var rr, ir, ar, or, sr, cr, lr, ur, dr, fr, pr, mr, Y, hr;
function gr() {
  return (gr = t(() => {
    (h(),
      A(),
      S(),
      s(),
      $e(),
      er(),
      (rr = { iRDZrtoG2: { hover: !0 } }),
      (ir = [`iRDZrtoG2`, `UfD_N7ZBE`]),
      (ar = `framer-FrPYc`),
      (or = { iRDZrtoG2: `framer-v-19ub7eh`, UfD_N7ZBE: `framer-v-b5a7so` }),
      (sr = { bounce: 0, delay: 0, duration: 0.4, type: `spring` }),
      (cr = ({ value: e, children: t }) => {
        let n = u(b),
          r = e ?? n.transition,
          a = i(() => ({ ...n, transition: r }), [JSON.stringify(r)]);
        return /*#__PURE__*/ p(b.Provider, { value: a, children: t });
      }),
      (lr = { Desktop: `iRDZrtoG2`, Mobile: `UfD_N7ZBE` }),
      (ur = y.create(n)),
      (dr = ({ click: e, height: t, id: n, link: r, text: i, width: a, ...o }) => ({
        ...o,
        CFgvpbOXo: i ?? o.CFgvpbOXo ?? `Link`,
        Csz6e7LzT: e ?? o.Csz6e7LzT,
        PQk8ogjKU: r ?? o.PQk8ogjKU,
        variant: lr[o.variant] ?? o.variant ?? `iRDZrtoG2`,
      })),
      (fr = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (pr = /*#__PURE__*/ m(function (e, t) {
        let r = l(null),
          i = t ?? r,
          a = g(),
          { activeLocale: o, setLocale: s } = K();
        z();
        let {
            style: c,
            className: u,
            layoutId: d,
            variant: f,
            CFgvpbOXo: m,
            PQk8ogjKU: h,
            Csz6e7LzT: _,
            ...v
          } = dr(e),
          {
            baseVariant: b,
            classNames: S,
            clearLoadingGesture: C,
            gestureHandlers: w,
            gestureVariant: T,
            isLoading: ee,
            setGestureState: E,
            setVariant: D,
            variants: A,
          } = k({
            cycleOrder: ir,
            defaultVariant: `iRDZrtoG2`,
            enabledGestures: rr,
            ref: i,
            variant: f,
            variantClassNames: or,
          }),
          M = fr(e, A),
          { activeVariantCallback: N, delay: P } = W(b),
          F = N(async (...e) => {
            if ((E({ isPressed: !1 }), _ && (await _(...e)) === !1)) return !1;
          }),
          I = j(ar, Qe, $n);
        return /*#__PURE__*/ p(x, {
          id: d ?? a,
          children: /*#__PURE__*/ p(ur, {
            animate: A,
            initial: !1,
            children: /*#__PURE__*/ p(cr, {
              value: sr,
              children: /*#__PURE__*/ p(G, {
                href: h,
                motionChild: !0,
                nodeId: `iRDZrtoG2`,
                scopeId: `S7dob5F1W`,
                smoothScroll: !0,
                children: /*#__PURE__*/ p(y.a, {
                  ...v,
                  ...w,
                  className: `${j(I, `framer-19ub7eh`, u, S)} framer-mtzqa5`,
                  "data-framer-name": `Desktop`,
                  "data-highlight": !0,
                  layoutDependency: M,
                  layoutId: `iRDZrtoG2`,
                  onTap: F,
                  ref: i,
                  style: {
                    borderBottomLeftRadius: 10,
                    borderBottomRightRadius: 10,
                    borderTopLeftRadius: 10,
                    borderTopRightRadius: 10,
                    ...c,
                  },
                  ...nr(
                    {
                      "iRDZrtoG2-hover": { "data-framer-name": void 0 },
                      UfD_N7ZBE: { "data-framer-name": `Mobile` },
                    },
                    b,
                    T
                  ),
                  children: /*#__PURE__*/ p(O, {
                    __fromCanvasComponent: !0,
                    children: /*#__PURE__*/ p(n, {
                      children: /*#__PURE__*/ p(y.p, {
                        className: `framer-styles-preset-o2x06q`,
                        "data-styles-preset": `pWARBbc57`,
                        dir: `auto`,
                        style: {
                          "--framer-text-color": `var(--extracted-r6o4lv, var(--token-1ef9e3a0-a7df-44ca-bec3-2c6070b20405, rgb(255, 255, 255)))`,
                        },
                        children: `Link`,
                      }),
                    }),
                    className: `framer-168icbn`,
                    "data-framer-name": `About Us`,
                    fonts: [`Inter`],
                    layoutDependency: M,
                    layoutId: `gCUa1vWRq`,
                    style: {
                      "--extracted-r6o4lv": `var(--token-1ef9e3a0-a7df-44ca-bec3-2c6070b20405, rgb(255, 255, 255))`,
                      "--framer-paragraph-spacing": `0px`,
                    },
                    text: m,
                    variants: {
                      "iRDZrtoG2-hover": {
                        "--extracted-r6o4lv": `var(--token-7a4abf4f-f022-4317-96d1-4d64f8c7d124, rgb(153, 160, 176))`,
                      },
                      UfD_N7ZBE: {
                        "--extracted-1eung3n": `var(--token-1ef9e3a0-a7df-44ca-bec3-2c6070b20405, rgb(255, 255, 255))`,
                      },
                    },
                    verticalAlignment: `top`,
                    withExternalLayout: !0,
                    ...nr(
                      {
                        "iRDZrtoG2-hover": {
                          children: /*#__PURE__*/ p(n, {
                            children: /*#__PURE__*/ p(y.p, {
                              className: `framer-styles-preset-o2x06q`,
                              "data-styles-preset": `pWARBbc57`,
                              dir: `auto`,
                              style: {
                                "--framer-text-color": `var(--extracted-r6o4lv, var(--token-7a4abf4f-f022-4317-96d1-4d64f8c7d124, rgb(153, 160, 176)))`,
                              },
                              children: `Link`,
                            }),
                          }),
                        },
                        UfD_N7ZBE: {
                          children: /*#__PURE__*/ p(n, {
                            children: /*#__PURE__*/ p(y.h4, {
                              className: `framer-styles-preset-19n25u9`,
                              "data-styles-preset": `qtCKPWAzU`,
                              dir: `auto`,
                              style: {
                                "--framer-text-alignment": `left`,
                                "--framer-text-color": `var(--extracted-1eung3n, var(--token-1ef9e3a0-a7df-44ca-bec3-2c6070b20405, rgb(255, 255, 255)))`,
                              },
                              children: `Link`,
                            }),
                          }),
                        },
                      },
                      b,
                      T
                    ),
                  }),
                }),
              }),
            }),
          }),
        });
      })),
      (mr = [
        `@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }`,
        `.framer-FrPYc.framer-mtzqa5, .framer-FrPYc .framer-mtzqa5 { display: block; }`,
        `.framer-FrPYc.framer-19ub7eh { align-content: center; align-items: center; cursor: pointer; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: visible; padding: 4px; position: relative; text-decoration: none; width: min-content; }`,
        `.framer-FrPYc .framer-168icbn { flex: none; height: auto; position: relative; white-space: pre; width: auto; z-index: 1; }`,
        `.framer-FrPYc.framer-v-b5a7so.framer-19ub7eh { justify-content: flex-start; }`,
        ...Ze,
        ...Qn,
      ]),
      (Y = D(pr, mr, `framer-FrPYc`)),
      (Y.displayName = `Link`),
      (Y.defaultProps = { height: 31, width: 38.5 }),
      C(Y, {
        variant: {
          options: [`iRDZrtoG2`, `UfD_N7ZBE`],
          optionTitles: [`Desktop`, `Mobile`],
          title: `Variant`,
          type: U.Enum,
        },
        CFgvpbOXo: { defaultValue: `Link`, displayTextArea: !1, title: `Text`, type: U.String },
        onCFgvpbOXoChange: { changes: `CFgvpbOXo`, type: U.ChangeHandler },
        PQk8ogjKU: { title: `Link`, type: U.Link },
        Csz6e7LzT: { title: `Click`, type: U.EventHandler },
      }),
      H(
        Y,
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
          ...R(Xe),
          ...R(Zn),
        ],
        { supportsExplicitInterCodegen: !0 }
      ),
      (hr = {
        exports: {
          Props: { type: `tsType`, annotations: { framerContractVersion: `1` } },
          default: {
            type: `reactComponent`,
            name: `FramerS7dob5F1W`,
            slots: [],
            annotations: {
              framerComponentViewportWidth: `true`,
              framerDisplayContentsDiv: `false`,
              framerVariables: `{"CFgvpbOXo":"text","PQk8ogjKU":"link","Csz6e7LzT":"click"}`,
              framerImmutableVariables: `true`,
              framerCanvasComponentVariantDetails: `{"propertyName":"variant","data":{"default":{"layout":["auto","auto"]},"UfD_N7ZBE":{"layout":["auto","auto"]},"S3bB8qQri":{"layout":["auto","auto"]}}}`,
              framerColorSyntax: `true`,
              framerContractVersion: `1`,
              framerIntrinsicWidth: `38.5`,
              framerAutoSizeImages: `true`,
              framerIntrinsicHeight: `31`,
            },
          },
          __FramerMetadata__: { type: `variable` },
        },
      }));
  }))();
}
var _r, vr, yr;
function br() {
  return (br = t(() => {
    (A(),
      M.loadFonts([`GF;Onest-500`, `GF;Onest-700`]),
      (_r = [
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
      (vr = [
        `.framer-xqL9t .framer-styles-preset-1iun52a:not(.rich-text-wrapper), .framer-xqL9t .framer-styles-preset-1iun52a.rich-text-wrapper p { --framer-font-family: "Onest", "Onest Placeholder", sans-serif; --framer-font-family-bold: "Onest", "Onest Placeholder", sans-serif; --framer-font-open-type-features: normal; --framer-font-size: 15px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-variation-axes: normal; --framer-font-weight: 500; --framer-font-weight-bold: 700; --framer-letter-spacing: 0em; --framer-line-height: 1.5em; --framer-paragraph-spacing: 14px; --framer-text-alignment: start; --framer-text-color: var(--token-142de566-1cef-4aec-a905-86f484066d50, #0d0d0d); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; }`,
      ]),
      (yr = `framer-xqL9t`));
  }))();
}
var xr = /* @__PURE__ */ e({ __FramerMetadata__: () => Fr, default: () => X });
function Sr(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var Cr, wr, Tr, Er, Dr, Or, kr, Ar, jr, Mr, Nr, Pr, X, Fr;
function Ir() {
  return (Ir = t(() => {
    (h(),
      A(),
      S(),
      s(),
      br(),
      (Cr = { PQ0WKckqL: { hover: !0 }, sdqZYQAlU: { hover: !0 } }),
      (wr = [`sdqZYQAlU`, `PQ0WKckqL`, `eZWJxuKbN`, `A0duPvBGZ`]),
      (Tr = `framer-BUMgg`),
      (Er = {
        A0duPvBGZ: `framer-v-1478tb3`,
        eZWJxuKbN: `framer-v-ujtxs0`,
        PQ0WKckqL: `framer-v-14ww8z6`,
        sdqZYQAlU: `framer-v-udx8ne`,
      }),
      (Dr = { bounce: 0.2, delay: 0, duration: 0.5, type: `spring` }),
      (Or = ({ value: e, children: t }) => {
        let n = u(b),
          r = e ?? n.transition,
          a = i(() => ({ ...n, transition: r }), [JSON.stringify(r)]);
        return /*#__PURE__*/ p(b.Provider, { value: a, children: t });
      }),
      (kr = {
        "Outline - Mobile": `A0duPvBGZ`,
        "Outline White": `PQ0WKckqL`,
        "Primary - Mobile": `eZWJxuKbN`,
        Primary: `sdqZYQAlU`,
      }),
      (Ar = y.create(n)),
      (jr = ({ click: e, height: t, id: n, link: r, newTab: i, title: a, width: o, ...s }) => ({
        ...s,
        El9F8HrxX: i ?? s.El9F8HrxX,
        gQthYzA39: r ?? s.gQthYzA39,
        jMQ3m6yRn: a ?? s.jMQ3m6yRn ?? `Get started`,
        R6NCLFTs0: e ?? s.R6NCLFTs0,
        variant: kr[s.variant] ?? s.variant ?? `sdqZYQAlU`,
      })),
      (Mr = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (Nr = /*#__PURE__*/ m(function (e, t) {
        let r = l(null),
          i = t ?? r,
          a = g(),
          { activeLocale: o, setLocale: s } = K();
        z();
        let {
            style: c,
            className: u,
            layoutId: d,
            variant: m,
            jMQ3m6yRn: h,
            gQthYzA39: _,
            El9F8HrxX: v,
            R6NCLFTs0: b,
            ...S
          } = jr(e),
          {
            baseVariant: C,
            classNames: w,
            clearLoadingGesture: T,
            gestureHandlers: ee,
            gestureVariant: E,
            isLoading: D,
            setGestureState: A,
            setVariant: M,
            variants: N,
          } = k({
            cycleOrder: wr,
            defaultVariant: `sdqZYQAlU`,
            enabledGestures: Cr,
            ref: i,
            variant: m,
            variantClassNames: Er,
          }),
          P = Mr(e, N),
          { activeVariantCallback: F, delay: I } = W(C),
          L = F(async (...e) => {
            if ((A({ isPressed: !1 }), b && (await b(...e)) === !1)) return !1;
          }),
          te = j(Tr, yr);
        return /*#__PURE__*/ p(x, {
          id: d ?? a,
          children: /*#__PURE__*/ p(Ar, {
            animate: N,
            initial: !1,
            children: /*#__PURE__*/ p(Or, {
              value: Dr,
              children: /*#__PURE__*/ p(G, {
                href: _,
                motionChild: !0,
                nodeId: `sdqZYQAlU`,
                openInNewTab: v,
                scopeId: `WZAkN1_Ab`,
                smoothScroll: !0,
                children: /*#__PURE__*/ p(y.a, {
                  ...S,
                  ...ee,
                  className: `${j(te, `framer-udx8ne`, u, w)} framer-mvt4j4`,
                  "data-framer-name": `Primary`,
                  "data-highlight": !0,
                  layoutDependency: P,
                  layoutId: `sdqZYQAlU`,
                  onTap: L,
                  ref: i,
                  style: {
                    "--border-bottom-width": `0px`,
                    "--border-color": `rgba(0, 0, 0, 0)`,
                    "--border-left-width": `0px`,
                    "--border-right-width": `0px`,
                    "--border-style": `solid`,
                    "--border-top-width": `0px`,
                    backgroundColor: `var(--token-cecf886f-35d1-4207-a045-acf7164ed7a9, rgb(255, 255, 255))`,
                    borderBottomLeftRadius: 12,
                    borderBottomRightRadius: 12,
                    borderTopLeftRadius: 12,
                    borderTopRightRadius: 12,
                    ...c,
                  },
                  variants: {
                    "PQ0WKckqL-hover": {
                      "--border-color": `rgba(255, 255, 255, 0.5)`,
                      backgroundColor: `var(--token-891636ab-fba1-4e2b-b7de-942af9e88b66, rgba(255, 255, 255, 0.05))`,
                    },
                    "sdqZYQAlU-hover": {
                      "--border-bottom-width": `0px`,
                      "--border-left-width": `0px`,
                      "--border-right-width": `0px`,
                      "--border-top-width": `0px`,
                      backgroundColor: `var(--token-d6160fc8-f2dd-479f-9029-96abd6f25f70, rgb(212, 212, 216))`,
                    },
                    A0duPvBGZ: {
                      "--border-bottom-width": `1px`,
                      "--border-color": `rgba(255, 255, 255, 0.5)`,
                      "--border-left-width": `1px`,
                      "--border-right-width": `1px`,
                      "--border-style": `solid`,
                      "--border-top-width": `1px`,
                      backgroundColor: `rgba(0, 0, 0, 0)`,
                    },
                    eZWJxuKbN: {
                      "--border-bottom-width": `0px`,
                      "--border-left-width": `0px`,
                      "--border-right-width": `0px`,
                      "--border-top-width": `0px`,
                    },
                    PQ0WKckqL: {
                      "--border-bottom-width": `1px`,
                      "--border-color": `var(--token-c90aa6a2-c2b4-49b3-97eb-b953018ec8ab, rgba(255, 255, 255, 0.5))`,
                      "--border-left-width": `1px`,
                      "--border-right-width": `1px`,
                      "--border-style": `solid`,
                      "--border-top-width": `1px`,
                      backgroundColor: `rgba(0, 0, 0, 0)`,
                    },
                  },
                  ...Sr(
                    {
                      "PQ0WKckqL-hover": { "data-framer-name": void 0 },
                      "sdqZYQAlU-hover": { "data-framer-name": void 0 },
                      A0duPvBGZ: { "data-border": !0, "data-framer-name": `Outline - Mobile` },
                      eZWJxuKbN: { "data-framer-name": `Primary - Mobile` },
                      PQ0WKckqL: { "data-border": !0, "data-framer-name": `Outline White` },
                    },
                    C,
                    E
                  ),
                  children: /*#__PURE__*/ f(y.div, {
                    className: `framer-kgmn41`,
                    "data-framer-name": `Wrapper`,
                    layoutDependency: P,
                    layoutId: `Pkl8JyVSL`,
                    children: [
                      /*#__PURE__*/ p(O, {
                        __fromCanvasComponent: !0,
                        children: /*#__PURE__*/ p(n, {
                          children: /*#__PURE__*/ p(y.p, {
                            className: `framer-styles-preset-1iun52a`,
                            "data-styles-preset": `IxrtyZU42`,
                            dir: `auto`,
                            children: `Get started`,
                          }),
                        }),
                        className: `framer-sakshj`,
                        fonts: [`Inter`],
                        layoutDependency: P,
                        layoutId: `Tp8ubLM6p`,
                        style: {
                          "--framer-link-text-color": `rgb(0, 153, 255)`,
                          "--framer-link-text-decoration": `underline`,
                        },
                        text: h,
                        variants: {
                          A0duPvBGZ: {
                            "--extracted-r6o4lv": `var(--token-1ef9e3a0-a7df-44ca-bec3-2c6070b20405, rgb(255, 255, 255))`,
                          },
                          PQ0WKckqL: {
                            "--extracted-r6o4lv": `var(--token-1ef9e3a0-a7df-44ca-bec3-2c6070b20405, rgb(255, 255, 255))`,
                          },
                        },
                        verticalAlignment: `top`,
                        withExternalLayout: !0,
                        ...Sr(
                          {
                            A0duPvBGZ: {
                              children: /*#__PURE__*/ p(n, {
                                children: /*#__PURE__*/ p(y.p, {
                                  className: `framer-styles-preset-1iun52a`,
                                  "data-styles-preset": `IxrtyZU42`,
                                  dir: `auto`,
                                  style: {
                                    "--framer-text-color": `var(--extracted-r6o4lv, var(--token-1ef9e3a0-a7df-44ca-bec3-2c6070b20405, rgb(255, 255, 255)))`,
                                  },
                                  children: `Get started`,
                                }),
                              }),
                            },
                            PQ0WKckqL: {
                              children: /*#__PURE__*/ p(n, {
                                children: /*#__PURE__*/ p(y.p, {
                                  className: `framer-styles-preset-1iun52a`,
                                  "data-styles-preset": `IxrtyZU42`,
                                  dir: `auto`,
                                  style: {
                                    "--framer-text-color": `var(--extracted-r6o4lv, var(--token-1ef9e3a0-a7df-44ca-bec3-2c6070b20405, rgb(255, 255, 255)))`,
                                  },
                                  children: `Get started`,
                                }),
                              }),
                            },
                          },
                          C,
                          E
                        ),
                      }),
                      /*#__PURE__*/ p(O, {
                        __fromCanvasComponent: !0,
                        children: /*#__PURE__*/ p(n, {
                          children: /*#__PURE__*/ p(y.p, {
                            className: `framer-styles-preset-1iun52a`,
                            "data-styles-preset": `IxrtyZU42`,
                            dir: `auto`,
                            children: `Get started`,
                          }),
                        }),
                        className: `framer-1rl0ecq`,
                        fonts: [`Inter`],
                        layoutDependency: P,
                        layoutId: `AfbIxLUvU`,
                        style: {
                          "--framer-link-text-color": `rgb(0, 153, 255)`,
                          "--framer-link-text-decoration": `underline`,
                        },
                        text: h,
                        variants: {
                          A0duPvBGZ: {
                            "--extracted-r6o4lv": `var(--token-1ef9e3a0-a7df-44ca-bec3-2c6070b20405, rgb(255, 255, 255))`,
                          },
                          PQ0WKckqL: {
                            "--extracted-r6o4lv": `var(--token-1ef9e3a0-a7df-44ca-bec3-2c6070b20405, rgb(255, 255, 255))`,
                          },
                        },
                        verticalAlignment: `top`,
                        withExternalLayout: !0,
                        ...Sr(
                          {
                            A0duPvBGZ: {
                              children: /*#__PURE__*/ p(n, {
                                children: /*#__PURE__*/ p(y.p, {
                                  className: `framer-styles-preset-1iun52a`,
                                  "data-styles-preset": `IxrtyZU42`,
                                  dir: `auto`,
                                  style: {
                                    "--framer-text-color": `var(--extracted-r6o4lv, var(--token-1ef9e3a0-a7df-44ca-bec3-2c6070b20405, rgb(255, 255, 255)))`,
                                  },
                                  children: `Get started`,
                                }),
                              }),
                            },
                            PQ0WKckqL: {
                              children: /*#__PURE__*/ p(n, {
                                children: /*#__PURE__*/ p(y.p, {
                                  className: `framer-styles-preset-1iun52a`,
                                  "data-styles-preset": `IxrtyZU42`,
                                  dir: `auto`,
                                  style: {
                                    "--framer-text-color": `var(--extracted-r6o4lv, var(--token-1ef9e3a0-a7df-44ca-bec3-2c6070b20405, rgb(255, 255, 255)))`,
                                  },
                                  children: `Get started`,
                                }),
                              }),
                            },
                          },
                          C,
                          E
                        ),
                      }),
                    ],
                  }),
                }),
              }),
            }),
          }),
        });
      })),
      (Pr = [
        `@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }`,
        `.framer-BUMgg.framer-mvt4j4, .framer-BUMgg .framer-mvt4j4 { display: block; }`,
        `.framer-BUMgg.framer-udx8ne { align-content: center; align-items: center; cursor: pointer; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: 44px; justify-content: center; overflow: visible; padding: 1px 16px 0px 16px; position: relative; text-decoration: none; width: min-content; }`,
        `.framer-BUMgg .framer-kgmn41 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: 23px; justify-content: flex-start; overflow: hidden; padding: 0px; position: relative; width: min-content; }`,
        `.framer-BUMgg .framer-sakshj, .framer-BUMgg .framer-1rl0ecq { flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
        `.framer-BUMgg.framer-v-udx8ne.hover .framer-kgmn41, .framer-BUMgg.framer-v-14ww8z6.hover .framer-kgmn41 { justify-content: flex-end; }`,
        ...vr,
        `.framer-BUMgg[data-border="true"]::after, .framer-BUMgg [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; corner-shape: inherit; pointer-events: none; }`,
      ]),
      (X = D(Nr, Pr, `framer-BUMgg`)),
      (X.displayName = `Button`),
      (X.defaultProps = { height: 44, width: 113 }),
      C(X, {
        variant: {
          options: [`sdqZYQAlU`, `PQ0WKckqL`, `eZWJxuKbN`, `A0duPvBGZ`],
          optionTitles: [`Primary`, `Outline White`, `Primary - Mobile`, `Outline - Mobile`],
          title: `Variant`,
          type: U.Enum,
        },
        jMQ3m6yRn: {
          defaultValue: `Get started`,
          displayTextArea: !1,
          title: `Title`,
          type: U.String,
        },
        onjMQ3m6yRnChange: { changes: `jMQ3m6yRn`, type: U.ChangeHandler },
        gQthYzA39: { title: `Link`, type: U.Link },
        El9F8HrxX: { defaultValue: !1, title: `New Tab`, type: U.Boolean },
        onEl9F8HrxXChange: { changes: `El9F8HrxX`, type: U.ChangeHandler },
        R6NCLFTs0: { title: `Click`, type: U.EventHandler },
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
            ],
          },
          ...R(_r),
        ],
        { supportsExplicitInterCodegen: !0 }
      ),
      (Fr = {
        exports: {
          default: {
            type: `reactComponent`,
            name: `FramerWZAkN1_Ab`,
            slots: [],
            annotations: {
              framerIntrinsicHeight: `44`,
              framerColorSyntax: `true`,
              framerVariables: `{"jMQ3m6yRn":"title","gQthYzA39":"link","El9F8HrxX":"newTab","R6NCLFTs0":"click"}`,
              framerDisplayContentsDiv: `false`,
              framerComponentViewportWidth: `true`,
              framerIntrinsicWidth: `113`,
              framerAutoSizeImages: `true`,
              framerImmutableVariables: `true`,
              framerCanvasComponentVariantDetails: `{"propertyName":"variant","data":{"default":{"layout":["auto","fixed"]},"PQ0WKckqL":{"layout":["auto","fixed"]},"eZWJxuKbN":{"layout":["auto","fixed"]},"A0duPvBGZ":{"layout":["auto","fixed"]},"OdNWGC2WW":{"layout":["auto","fixed"]},"DVqeAqQVn":{"layout":["auto","fixed"]}}}`,
              framerContractVersion: `1`,
            },
          },
          Props: { type: `tsType`, annotations: { framerContractVersion: `1` } },
          __FramerMetadata__: { type: `variable` },
        },
      }));
  }))();
}
function Z(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var Lr,
  Rr,
  zr,
  Br,
  Vr,
  Hr,
  Ur,
  Wr,
  Gr,
  Kr,
  qr,
  Jr,
  Yr,
  Xr,
  Zr,
  Q,
  Qr,
  $r,
  ei,
  ti,
  ni,
  ri,
  ii,
  ai,
  oi,
  si,
  ci,
  $;
function li() {
  return (li = t(() => {
    (h(),
      A(),
      S(),
      s(),
      Rn(),
      mt(),
      Xn(),
      gr(),
      Ir(),
      (Lr = T(q)),
      (Rr = T(Yn)),
      (zr = T(Y)),
      (Br = oe(N)),
      (Vr = ae(Br)),
      (Hr = P(Y, { nodeId: `e98xaUJZ7`, override: Pn, scopeId: `Zw5SFO1SJ` })),
      (Ur = w(Hr, tr)),
      (Wr = P(Y, { nodeId: `gAQyIT1RG`, override: Nn, scopeId: `Zw5SFO1SJ` })),
      (Gr = w(Wr, tr)),
      (Kr = T(X)),
      (qr = [`I9AutO6ZG`, `kzEtfZJ8B`, `YKlC6vwaV`, `bB9b6guiB`]),
      (Jr = `framer-Q6bIa`),
      (Yr = {
        bB9b6guiB: `framer-v-x51bsb`,
        I9AutO6ZG: `framer-v-12l7cg2`,
        kzEtfZJ8B: `framer-v-1o3jsy2`,
        YKlC6vwaV: `framer-v-1nbj940`,
      }),
      (Xr = { bounce: 0, delay: 0, duration: 0.7, type: `spring` }),
      (Zr = { bounce: 0.2, delay: 0, duration: 0.5, type: `spring` }),
      (Q = (...e) => {
        for (let t of e) if (t && typeof t == `string`) return t;
      }),
      (Qr = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: { bounce: 0, delay: 0, duration: 0.5, type: `spring` },
        x: 0,
        y: 0,
      }),
      ($r = {
        opacity: 0.001,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1.2,
        skewX: 0,
        skewY: 0,
        x: 0,
        y: -15,
      }),
      (ei = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: { bounce: 0, delay: 0.1, duration: 0.5, type: `spring` },
        x: 0,
        y: 0,
      }),
      (ti = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: { bounce: 0, delay: 0.2, duration: 0.5, type: `spring` },
        x: 0,
        y: 0,
      }),
      (ni = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: { bounce: 0, delay: 0.3, duration: 0.5, type: `spring` },
        x: 0,
        y: 0,
      }),
      (ri = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: { bounce: 0, delay: 0.4, duration: 0.5, type: `spring` },
        x: 0,
        y: 0,
      }),
      (ii = ({ value: e, children: t }) => {
        let n = u(b),
          r = e ?? n.transition,
          a = i(() => ({ ...n, transition: r }), [JSON.stringify(r)]);
        return /*#__PURE__*/ p(b.Provider, { value: a, children: t });
      }),
      (ai = {
        "Mobile Open": `bB9b6guiB`,
        Desktop: `I9AutO6ZG`,
        Mobile: `YKlC6vwaV`,
        Tablet: `kzEtfZJ8B`,
      }),
      (oi = y.create(n)),
      (si = ({ height: e, id: t, width: n, ...r }) => ({
        ...r,
        variant: ai[r.variant] ?? r.variant ?? `I9AutO6ZG`,
      })),
      (ci = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      ($ = D(
        /* @__PURE__ */ m(function (e, t) {
          let n = l(null),
            r = t ?? n,
            i = g(),
            { activeLocale: a, contentLocale: o, setLocale: s } = K(),
            c = z(),
            {
              style: u,
              className: d,
              layoutId: m,
              variant: h,
              MR5hhMDqJ: _,
              ix4WlnPD7: v,
              KuUCvsnpL: b,
              ...S
            } = si(e),
            {
              baseVariant: C,
              classNames: w,
              clearLoadingGesture: T,
              gestureHandlers: ee,
              gestureVariant: E,
              isLoading: D,
              setGestureState: O,
              setVariant: A,
              variants: M,
            } = k({
              cycleOrder: qr,
              defaultVariant: `I9AutO6ZG`,
              ref: r,
              variant: h,
              variantClassNames: Yr,
            }),
            P = ci(e, M),
            F = j(Jr);
          le();
          let { activeVariantCallback: I, delay: te } = W(C),
            R = I(async (...e) => {
              A(`YKlC6vwaV`);
            }),
            ne = () => !![`YKlC6vwaV`, `bB9b6guiB`].includes(C),
            re = I(async (...e) => {
              A(`GgkGw_2D9`);
            }),
            ie = I(async (...e) => {
              A(`bB9b6guiB`);
            }),
            V = () => C !== `YKlC6vwaV`,
            ae = I(async (...e) => {
              await te(() => A(`YKlC6vwaV`), 75);
            }),
            H = () => C === `bB9b6guiB`;
          return /*#__PURE__*/ p(x, {
            id: m ?? i,
            children: /*#__PURE__*/ p(oi, {
              animate: M,
              initial: !1,
              children: /*#__PURE__*/ p(ii, {
                value: Xr,
                ...Z({ bB9b6guiB: { value: Zr }, YKlC6vwaV: { value: Zr } }, C, E),
                children: /*#__PURE__*/ f(y.nav, {
                  ...S,
                  ...ee,
                  className: j(F, `framer-12l7cg2`, d, w),
                  "data-framer-name": `Desktop`,
                  layoutDependency: P,
                  layoutId: `I9AutO6ZG`,
                  ref: r,
                  style: { borderBottomLeftRadius: 0, borderBottomRightRadius: 0, ...u },
                  variants: {
                    bB9b6guiB: { borderBottomLeftRadius: 24, borderBottomRightRadius: 24 },
                  },
                  ...Z(
                    {
                      bB9b6guiB: { "data-framer-name": `Mobile Open` },
                      kzEtfZJ8B: { "data-framer-name": `Tablet` },
                      YKlC6vwaV: { "data-framer-name": `Mobile` },
                    },
                    C,
                    E
                  ),
                  children: [
                    /*#__PURE__*/ f(y.div, {
                      className: `framer-3eup8o`,
                      "data-framer-name": `Container`,
                      layoutDependency: P,
                      layoutId: `d0R1skKtx`,
                      children: [
                        /*#__PURE__*/ f(y.div, {
                          className: `framer-1ayfgqp`,
                          "data-framer-name": `Left`,
                          layoutDependency: P,
                          layoutId: `h09YVjEA_`,
                          children: [
                            /*#__PURE__*/ p(L, {
                              links: [
                                {
                                  href: { hash: `:hfnUkahzr`, webPageId: `augiA20Il` },
                                  implicitPathVariables: void 0,
                                },
                                {
                                  href: { hash: `:hfnUkahzr`, webPageId: `augiA20Il` },
                                  implicitPathVariables: void 0,
                                },
                                {
                                  href: { hash: `:hfnUkahzr`, webPageId: `augiA20Il` },
                                  implicitPathVariables: void 0,
                                },
                                {
                                  href: { hash: `:hfnUkahzr`, webPageId: `augiA20Il` },
                                  implicitPathVariables: void 0,
                                },
                              ],
                              children: (e) =>
                                /*#__PURE__*/ p(B, {
                                  height: 31,
                                  y: (c?.y || 0) + 22.5 + ((c?.height || 76) - 76) / 2,
                                  ...Z(
                                    {
                                      bB9b6guiB: {
                                        y: (c?.y || 0) + 20.5 + ((c?.height || 200) - 392) / 2,
                                      },
                                      YKlC6vwaV: { y: (c?.y || 0) + 20.5 },
                                    },
                                    C,
                                    E
                                  ),
                                  children: /*#__PURE__*/ p(N, {
                                    className: `framer-1pbgcla-container`,
                                    layoutDependency: P,
                                    layoutId: `f1Hyqmijs-container`,
                                    nodeId: `f1Hyqmijs`,
                                    rendersWithMotion: !0,
                                    scopeId: `Zw5SFO1SJ`,
                                    children: /*#__PURE__*/ p(q, {
                                      fg_ufzJ_Q: e[0],
                                      height: `100%`,
                                      id: `f1Hyqmijs`,
                                      layoutId: `f1Hyqmijs`,
                                      variant: Q(`jZftvXPB_`),
                                      width: `100%`,
                                      ...Z(
                                        {
                                          bB9b6guiB: { fg_ufzJ_Q: e[3], l8ew1vJj0: R },
                                          kzEtfZJ8B: { fg_ufzJ_Q: e[1] },
                                          YKlC6vwaV: { fg_ufzJ_Q: e[2] },
                                        },
                                        C,
                                        E
                                      ),
                                    }),
                                  }),
                                }),
                            }),
                            ne() &&
                              /*#__PURE__*/ p(B, {
                                ...Z(
                                  {
                                    bB9b6guiB: {
                                      height: 40,
                                      width: `40px`,
                                      y: (c?.y || 0) + 16 + ((c?.height || 200) - 392) / 2,
                                    },
                                    YKlC6vwaV: { height: 40, width: `40px`, y: (c?.y || 0) + 16 },
                                  },
                                  C,
                                  E
                                ),
                                children: /*#__PURE__*/ p(N, {
                                  className: `framer-8sisx5-container`,
                                  "data-framer-name": `Menu Icon`,
                                  layoutDependency: P,
                                  layoutId: `SKQiuGWyj-container`,
                                  name: `Menu Icon`,
                                  nodeId: `SKQiuGWyj`,
                                  rendersWithMotion: !0,
                                  scopeId: `Zw5SFO1SJ`,
                                  children: /*#__PURE__*/ p(Yn, {
                                    height: `100%`,
                                    id: `SKQiuGWyj`,
                                    layoutId: `SKQiuGWyj`,
                                    MRTLThQzV: `var(--token-ad8867e5-6b13-467c-ae97-4038e8d2fbe8, rgb(10, 11, 16))`,
                                    name: `Menu Icon`,
                                    style: { height: `100%`, width: `100%` },
                                    variant: Q(`qLnEELEvJ`),
                                    width: `100%`,
                                    XKaY3MrGu: re,
                                    ...Z(
                                      {
                                        bB9b6guiB: { variant: Q(`fXFopsGxy`), XKaY3MrGu: R },
                                        YKlC6vwaV: { XKaY3MrGu: ie },
                                      },
                                      C,
                                      E
                                    ),
                                  }),
                                }),
                              }),
                          ],
                        }),
                        V() &&
                          /*#__PURE__*/ p(y.div, {
                            className: `framer-19uu6bx`,
                            "data-framer-name": `Center`,
                            layoutDependency: P,
                            layoutId: `YMmBLfkvC`,
                            children: /*#__PURE__*/ f(y.div, {
                              className: `framer-1816igk`,
                              "data-framer-name": `Links`,
                              layoutDependency: P,
                              layoutId: `mZC5LPjDG`,
                              children: [
                                /*#__PURE__*/ p(L, {
                                  links: [
                                    {
                                      href: { hash: `:NaRQBQQTm`, webPageId: `augiA20Il` },
                                      implicitPathVariables: void 0,
                                    },
                                    {
                                      href: { hash: `:NaRQBQQTm`, webPageId: `augiA20Il` },
                                      implicitPathVariables: void 0,
                                    },
                                    {
                                      href: { hash: `:NaRQBQQTm`, webPageId: `augiA20Il` },
                                      implicitPathVariables: void 0,
                                    },
                                  ],
                                  children: (e) =>
                                    /*#__PURE__*/ p(B, {
                                      height: 31,
                                      y: (c?.y || 0) + 22.5 + ((c?.height || 76) - 76) / 2,
                                      ...Z(
                                        {
                                          bB9b6guiB: {
                                            width: `min(max(${c?.width || `100vw`} - 48px, 1px), 1120px)`,
                                            y: (c?.y || 0) + 72 + ((c?.height || 200) - 392) / 2,
                                          },
                                        },
                                        C,
                                        E
                                      ),
                                      children: /*#__PURE__*/ p(Vr, {
                                        __perspectiveFX: !1,
                                        __smartComponentFX: !0,
                                        __targetOpacity: 1,
                                        className: `framer-cfzg68-container`,
                                        "data-framer-appear-id": `cfzg68`,
                                        layoutDependency: P,
                                        layoutId: `yrzbWUKPB-container`,
                                        nodeId: `yrzbWUKPB`,
                                        rendersWithMotion: !0,
                                        scopeId: `Zw5SFO1SJ`,
                                        ...Z(
                                          {
                                            bB9b6guiB: { animate: Qr, initial: $r, optimized: !0 },
                                          },
                                          C,
                                          E
                                        ),
                                        children: /*#__PURE__*/ p(Y, {
                                          CFgvpbOXo: `Benefits`,
                                          height: `100%`,
                                          id: `yrzbWUKPB`,
                                          layoutId: `yrzbWUKPB`,
                                          PQk8ogjKU: e[0],
                                          variant: Q(_),
                                          width: `100%`,
                                          ...Z(
                                            {
                                              bB9b6guiB: {
                                                Csz6e7LzT: ae,
                                                PQk8ogjKU: e[2],
                                                style: { width: `100%` },
                                                variant: Q(`UfD_N7ZBE`),
                                              },
                                              kzEtfZJ8B: {
                                                PQk8ogjKU: e[1],
                                                variant: Q(`iRDZrtoG2`),
                                              },
                                            },
                                            C,
                                            E
                                          ),
                                        }),
                                      }),
                                    }),
                                }),
                                /*#__PURE__*/ p(L, {
                                  links: [
                                    {
                                      href: { hash: `:cxd8oMBHa`, webPageId: `augiA20Il` },
                                      implicitPathVariables: void 0,
                                    },
                                    {
                                      href: { hash: `:cxd8oMBHa`, webPageId: `augiA20Il` },
                                      implicitPathVariables: void 0,
                                    },
                                    {
                                      href: { hash: `:cxd8oMBHa`, webPageId: `augiA20Il` },
                                      implicitPathVariables: void 0,
                                    },
                                  ],
                                  children: (e) =>
                                    /*#__PURE__*/ p(B, {
                                      height: 31,
                                      y: (c?.y || 0) + 22.5 + ((c?.height || 76) - 76) / 2,
                                      ...Z(
                                        {
                                          bB9b6guiB: {
                                            width: `min(max(${c?.width || `100vw`} - 48px, 1px), 1120px)`,
                                            y: (c?.y || 0) + 109 + ((c?.height || 200) - 392) / 2,
                                          },
                                        },
                                        C,
                                        E
                                      ),
                                      children: /*#__PURE__*/ p(Vr, {
                                        __perspectiveFX: !1,
                                        __smartComponentFX: !0,
                                        __targetOpacity: 1,
                                        className: `framer-3e4m6i-container`,
                                        "data-framer-appear-id": `3e4m6i`,
                                        layoutDependency: P,
                                        layoutId: `Qwvk5Q2yN-container`,
                                        nodeId: `Qwvk5Q2yN`,
                                        rendersWithMotion: !0,
                                        scopeId: `Zw5SFO1SJ`,
                                        ...Z(
                                          {
                                            bB9b6guiB: { animate: ei, initial: $r, optimized: !0 },
                                          },
                                          C,
                                          E
                                        ),
                                        children: /*#__PURE__*/ p(Y, {
                                          CFgvpbOXo: `Features`,
                                          height: `100%`,
                                          id: `Qwvk5Q2yN`,
                                          layoutId: `Qwvk5Q2yN`,
                                          PQk8ogjKU: e[0],
                                          variant: Q(v),
                                          width: `100%`,
                                          ...Z(
                                            {
                                              bB9b6guiB: {
                                                Csz6e7LzT: R,
                                                PQk8ogjKU: e[2],
                                                style: { width: `100%` },
                                                variant: Q(`UfD_N7ZBE`),
                                              },
                                              kzEtfZJ8B: {
                                                PQk8ogjKU: e[1],
                                                variant: Q(`iRDZrtoG2`),
                                              },
                                            },
                                            C,
                                            E
                                          ),
                                        }),
                                      }),
                                    }),
                                }),
                                /*#__PURE__*/ p(L, {
                                  links: [
                                    {
                                      href: { hash: `:P4Z2SoAIK`, webPageId: `augiA20Il` },
                                      implicitPathVariables: void 0,
                                    },
                                    {
                                      href: { hash: `:P4Z2SoAIK`, webPageId: `augiA20Il` },
                                      implicitPathVariables: void 0,
                                    },
                                    {
                                      href: { hash: `:P4Z2SoAIK`, webPageId: `augiA20Il` },
                                      implicitPathVariables: void 0,
                                    },
                                  ],
                                  children: (e) =>
                                    /*#__PURE__*/ p(B, {
                                      height: 31,
                                      y: (c?.y || 0) + 22.5 + ((c?.height || 76) - 76) / 2,
                                      ...Z(
                                        {
                                          bB9b6guiB: {
                                            width: `min(max(${c?.width || `100vw`} - 48px, 1px), 1120px)`,
                                            y: (c?.y || 0) + 146 + ((c?.height || 200) - 392) / 2,
                                          },
                                        },
                                        C,
                                        E
                                      ),
                                      children: /*#__PURE__*/ p(Vr, {
                                        __perspectiveFX: !1,
                                        __smartComponentFX: !0,
                                        __targetOpacity: 1,
                                        className: `framer-1srmlca-container`,
                                        "data-framer-appear-id": `1srmlca`,
                                        layoutDependency: P,
                                        layoutId: `Yxfo1Zqrd-container`,
                                        nodeId: `Yxfo1Zqrd`,
                                        rendersWithMotion: !0,
                                        scopeId: `Zw5SFO1SJ`,
                                        ...Z(
                                          {
                                            bB9b6guiB: { animate: ti, initial: $r, optimized: !0 },
                                          },
                                          C,
                                          E
                                        ),
                                        children: /*#__PURE__*/ p(Y, {
                                          CFgvpbOXo: `Pricing`,
                                          height: `100%`,
                                          id: `Yxfo1Zqrd`,
                                          layoutId: `Yxfo1Zqrd`,
                                          PQk8ogjKU: e[0],
                                          variant: Q(b),
                                          width: `100%`,
                                          ...Z(
                                            {
                                              bB9b6guiB: {
                                                Csz6e7LzT: R,
                                                PQk8ogjKU: e[2],
                                                style: { width: `100%` },
                                                variant: Q(`UfD_N7ZBE`),
                                              },
                                              kzEtfZJ8B: {
                                                PQk8ogjKU: e[1],
                                                variant: Q(`iRDZrtoG2`),
                                              },
                                            },
                                            C,
                                            E
                                          ),
                                        }),
                                      }),
                                    }),
                                }),
                                /*#__PURE__*/ p(L, {
                                  links: [
                                    {
                                      href: { hash: `:RWILkE9kk`, webPageId: `augiA20Il` },
                                      implicitPathVariables: void 0,
                                    },
                                    {
                                      href: { hash: `:RWILkE9kk`, webPageId: `augiA20Il` },
                                      implicitPathVariables: void 0,
                                    },
                                    {
                                      href: { hash: `:RWILkE9kk`, webPageId: `augiA20Il` },
                                      implicitPathVariables: void 0,
                                    },
                                  ],
                                  children: (e) =>
                                    /*#__PURE__*/ p(B, {
                                      height: 31,
                                      y: (c?.y || 0) + 22.5 + ((c?.height || 76) - 76) / 2,
                                      ...Z(
                                        {
                                          bB9b6guiB: {
                                            width: `min(max(${c?.width || `100vw`} - 48px, 1px), 1120px)`,
                                            y: (c?.y || 0) + 183 + ((c?.height || 200) - 392) / 2,
                                          },
                                        },
                                        C,
                                        E
                                      ),
                                      children: /*#__PURE__*/ p(Vr, {
                                        __perspectiveFX: !1,
                                        __smartComponentFX: !0,
                                        __targetOpacity: 1,
                                        className: `framer-13crwnp-container`,
                                        "data-framer-appear-id": `13crwnp`,
                                        layoutDependency: P,
                                        layoutId: `xkQJJqcjg-container`,
                                        nodeId: `xkQJJqcjg`,
                                        rendersWithMotion: !0,
                                        scopeId: `Zw5SFO1SJ`,
                                        ...Z(
                                          {
                                            bB9b6guiB: { animate: ni, initial: $r, optimized: !0 },
                                          },
                                          C,
                                          E
                                        ),
                                        children: /*#__PURE__*/ p(Y, {
                                          CFgvpbOXo: `FAQ`,
                                          height: `100%`,
                                          id: `xkQJJqcjg`,
                                          layoutId: `xkQJJqcjg`,
                                          PQk8ogjKU: e[0],
                                          variant: Q(_),
                                          width: `100%`,
                                          ...Z(
                                            {
                                              bB9b6guiB: {
                                                Csz6e7LzT: ae,
                                                PQk8ogjKU: e[2],
                                                style: { width: `100%` },
                                                variant: Q(`UfD_N7ZBE`),
                                              },
                                              kzEtfZJ8B: {
                                                PQk8ogjKU: e[1],
                                                variant: Q(`iRDZrtoG2`),
                                              },
                                            },
                                            C,
                                            E
                                          ),
                                        }),
                                      }),
                                    }),
                                }),
                              ],
                            }),
                          }),
                        V() &&
                          /*#__PURE__*/ f(y.div, {
                            className: `framer-132ah6d`,
                            "data-framer-name": `Right`,
                            layoutDependency: P,
                            layoutId: `xRA_b6TNy`,
                            children: [
                              /*#__PURE__*/ p(L, {
                                links: [
                                  {
                                    href: { webPageId: `wMu38orLk` },
                                    implicitPathVariables: void 0,
                                  },
                                  {
                                    href: { webPageId: `wMu38orLk` },
                                    implicitPathVariables: void 0,
                                  },
                                  {
                                    href: { webPageId: `wMu38orLk` },
                                    implicitPathVariables: void 0,
                                  },
                                ],
                                children: (e) =>
                                  /*#__PURE__*/ p(B, {
                                    height: 31,
                                    y: (c?.y || 0) + 22.5 + ((c?.height || 76) - 76) / 2,
                                    ...Z(
                                      {
                                        bB9b6guiB: {
                                          y: (c?.y || 0) + 230 + ((c?.height || 200) - 392) / 2,
                                        },
                                      },
                                      C,
                                      E
                                    ),
                                    children: /*#__PURE__*/ p(N, {
                                      className: `framer-yknxgp-container`,
                                      "data-framer-name": `Account`,
                                      layoutDependency: P,
                                      layoutId: `e98xaUJZ7-container`,
                                      name: `Account`,
                                      nodeId: `e98xaUJZ7`,
                                      rendersWithMotion: !0,
                                      scopeId: `Zw5SFO1SJ`,
                                      children: /*#__PURE__*/ p(Ur, {
                                        CFgvpbOXo: `Account`,
                                        height: `100%`,
                                        id: `e98xaUJZ7`,
                                        layoutId: `e98xaUJZ7`,
                                        name: `Account`,
                                        PQk8ogjKU: e[0],
                                        variant: Q(`iRDZrtoG2`),
                                        width: `100%`,
                                        ...Z(
                                          {
                                            bB9b6guiB: { PQk8ogjKU: e[2] },
                                            kzEtfZJ8B: { PQk8ogjKU: e[1] },
                                          },
                                          C,
                                          E
                                        ),
                                      }),
                                    }),
                                  }),
                              }),
                              /*#__PURE__*/ p(L, {
                                links: [
                                  {
                                    href: { webPageId: `JStnfmVcQ` },
                                    implicitPathVariables: void 0,
                                  },
                                  {
                                    href: { webPageId: `JStnfmVcQ` },
                                    implicitPathVariables: void 0,
                                  },
                                  {
                                    href: { webPageId: `JStnfmVcQ` },
                                    implicitPathVariables: void 0,
                                  },
                                ],
                                children: (e) =>
                                  /*#__PURE__*/ p(B, {
                                    height: 31,
                                    y: (c?.y || 0) + 22.5 + ((c?.height || 76) - 76) / 2,
                                    ...Z(
                                      {
                                        bB9b6guiB: {
                                          y: (c?.y || 0) + 273 + ((c?.height || 200) - 392) / 2,
                                        },
                                      },
                                      C,
                                      E
                                    ),
                                    children: /*#__PURE__*/ p(N, {
                                      className: `framer-1babzcu-container`,
                                      "data-framer-name": `Sign In`,
                                      layoutDependency: P,
                                      layoutId: `gAQyIT1RG-container`,
                                      name: `Sign In`,
                                      nodeId: `gAQyIT1RG`,
                                      rendersWithMotion: !0,
                                      scopeId: `Zw5SFO1SJ`,
                                      children: /*#__PURE__*/ p(Gr, {
                                        CFgvpbOXo: `Sign In`,
                                        height: `100%`,
                                        id: `gAQyIT1RG`,
                                        layoutId: `gAQyIT1RG`,
                                        name: `Sign In`,
                                        PQk8ogjKU: e[0],
                                        variant: Q(`iRDZrtoG2`),
                                        width: `100%`,
                                        ...Z(
                                          {
                                            bB9b6guiB: { PQk8ogjKU: e[2] },
                                            kzEtfZJ8B: { PQk8ogjKU: e[1] },
                                          },
                                          C,
                                          E
                                        ),
                                      }),
                                    }),
                                  }),
                              }),
                              /*#__PURE__*/ p(L, {
                                links: [
                                  {
                                    href: { hash: `:La_zfFYhh`, webPageId: `G9l6HTB3t` },
                                    implicitPathVariables: void 0,
                                  },
                                  {
                                    href: { hash: `:La_zfFYhh`, webPageId: `G9l6HTB3t` },
                                    implicitPathVariables: void 0,
                                  },
                                  {
                                    href: { hash: `:La_zfFYhh`, webPageId: `G9l6HTB3t` },
                                    implicitPathVariables: void 0,
                                  },
                                ],
                                children: (e) =>
                                  /*#__PURE__*/ p(B, {
                                    height: 44,
                                    y: (c?.y || 0) + 16 + ((c?.height || 76) - 76) / 2,
                                    ...Z(
                                      {
                                        bB9b6guiB: {
                                          y: (c?.y || 0) + 316 + ((c?.height || 200) - 392) / 2,
                                        },
                                      },
                                      C,
                                      E
                                    ),
                                    children: /*#__PURE__*/ p(Vr, {
                                      __perspectiveFX: !1,
                                      __smartComponentFX: !0,
                                      __targetOpacity: 1,
                                      className: `framer-1xukv4c-container`,
                                      "data-framer-appear-id": `1xukv4c`,
                                      layoutDependency: P,
                                      layoutId: `D9Or1TBNQ-container`,
                                      nodeId: `D9Or1TBNQ`,
                                      rendersWithMotion: !0,
                                      scopeId: `Zw5SFO1SJ`,
                                      ...Z(
                                        { bB9b6guiB: { animate: ri, initial: $r, optimized: !0 } },
                                        C,
                                        E
                                      ),
                                      children: /*#__PURE__*/ p(X, {
                                        El9F8HrxX: !1,
                                        gQthYzA39: e[0],
                                        height: `100%`,
                                        id: `D9Or1TBNQ`,
                                        jMQ3m6yRn: `Try Nouva`,
                                        layoutId: `D9Or1TBNQ`,
                                        style: { height: `100%` },
                                        variant: Q(`PQ0WKckqL`),
                                        width: `100%`,
                                        ...Z(
                                          {
                                            bB9b6guiB: { gQthYzA39: e[2], R6NCLFTs0: R },
                                            kzEtfZJ8B: { gQthYzA39: e[1] },
                                          },
                                          C,
                                          E
                                        ),
                                      }),
                                    }),
                                  }),
                              }),
                            ],
                          }),
                      ],
                    }),
                    H() &&
                      /*#__PURE__*/ p(y.div, {
                        className: `framer-kj90mt`,
                        "data-framer-name": `Backdrop`,
                        layoutDependency: P,
                        layoutId: `iWph0JQfh`,
                        style: {
                          backgroundColor: `var(--token-16f611a0-10c0-49b1-98b2-1a599986ff2e, rgb(8, 12, 18))`,
                        },
                      }),
                  ],
                }),
              }),
            }),
          });
        }),
        [
          `.framer-Q6bIa.framer-1u9hxhk, .framer-Q6bIa .framer-1u9hxhk { display: block; }`,
          `.framer-Q6bIa.framer-12l7cg2 { align-content: center; align-items: center; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 20px; height: min-content; justify-content: center; overflow: visible; padding: 16px 40px 16px 40px; position: relative; width: 1200px; }`,
          `.framer-Q6bIa .framer-3eup8o { align-content: center; align-items: center; display: flex; flex: 1 0 0px; flex-direction: row; flex-wrap: nowrap; height: min-content; justify-content: space-between; max-width: 1120px; overflow: visible; padding: 0px; position: relative; width: 1px; }`,
          `.framer-Q6bIa .framer-1ayfgqp { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: flex-start; min-width: 260px; overflow: visible; padding: 0px; position: relative; width: min-content; }`,
          `.framer-Q6bIa .framer-1pbgcla-container, .framer-Q6bIa .framer-cfzg68-container, .framer-Q6bIa .framer-3e4m6i-container, .framer-Q6bIa .framer-1srmlca-container, .framer-Q6bIa .framer-13crwnp-container, .framer-Q6bIa .framer-yknxgp-container, .framer-Q6bIa .framer-1babzcu-container { flex: none; height: auto; position: relative; width: auto; }`,
          `.framer-Q6bIa .framer-8sisx5-container { aspect-ratio: 1 / 1; flex: none; height: auto; position: relative; width: 40px; }`,
          `.framer-Q6bIa .framer-19uu6bx { align-content: center; align-items: center; display: flex; flex: 1 0 0px; flex-direction: row; flex-wrap: nowrap; gap: 32px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: 1px; }`,
          `.framer-Q6bIa .framer-1816igk { align-content: center; align-items: center; display: flex; flex: 1 0 0px; flex-direction: row; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: 1px; }`,
          `.framer-Q6bIa .framer-132ah6d { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 12px; height: min-content; justify-content: flex-end; min-width: 260px; overflow: visible; padding: 0px; position: relative; width: min-content; }`,
          `.framer-Q6bIa .framer-1xukv4c-container { flex: none; height: 44px; position: relative; width: auto; }`,
          `.framer-Q6bIa .framer-kj90mt { flex: none; height: calc(var(--framer-viewport-height, 100vh) * 1); left: calc(50.00000000000002% - 100% / 2); overflow: hidden; pointer-events: none; position: absolute; top: 0px; width: 100%; z-index: -1; }`,
          `.framer-Q6bIa.framer-v-1o3jsy2.framer-12l7cg2 { padding: 16px 24px 16px 24px; width: 810px; }`,
          `.framer-Q6bIa.framer-v-1o3jsy2 .framer-1816igk { gap: 10px; }`,
          `.framer-Q6bIa.framer-v-1nbj940.framer-12l7cg2 { flex-direction: column; gap: 0px; justify-content: flex-start; overflow: hidden; padding: 16px 24px 16px 24px; width: 390px; }`,
          `.framer-Q6bIa.framer-v-1nbj940 .framer-3eup8o { flex: none; order: 0; width: 100%; }`,
          `.framer-Q6bIa.framer-v-1nbj940 .framer-1ayfgqp { flex: 1 0 0px; gap: unset; justify-content: space-between; order: 0; width: 1px; }`,
          `.framer-Q6bIa.framer-v-x51bsb.framer-12l7cg2 { overflow: hidden; padding: 16px 24px 32px 24px; width: 390px; will-change: var(--framer-will-change-override, transform); }`,
          `.framer-Q6bIa.framer-v-x51bsb .framer-3eup8o { align-content: flex-start; align-items: flex-start; flex-direction: column; gap: 16px; justify-content: center; z-index: 2; }`,
          `.framer-Q6bIa.framer-v-x51bsb .framer-1ayfgqp { gap: unset; justify-content: space-between; order: 0; width: 100%; }`,
          `.framer-Q6bIa.framer-v-x51bsb .framer-19uu6bx { flex: none; flex-direction: column; gap: 12px; order: 1; width: 100%; z-index: 1; }`,
          `.framer-Q6bIa.framer-v-x51bsb .framer-1816igk { align-content: flex-start; align-items: flex-start; flex: none; flex-direction: column; gap: 6px; justify-content: flex-start; width: 100%; }`,
          `.framer-Q6bIa.framer-v-x51bsb .framer-cfzg68-container { order: 0; width: 100%; }`,
          `.framer-Q6bIa.framer-v-x51bsb .framer-3e4m6i-container { order: 1; width: 100%; }`,
          `.framer-Q6bIa.framer-v-x51bsb .framer-1srmlca-container { order: 2; width: 100%; }`,
          `.framer-Q6bIa.framer-v-x51bsb .framer-13crwnp-container { order: 3; width: 100%; }`,
          `.framer-Q6bIa.framer-v-x51bsb .framer-132ah6d { flex-direction: column; justify-content: center; order: 2; }`,
        ],
        `framer-Q6bIa`
      )),
      ($.displayName = `Navbar`),
      ($.defaultProps = { height: 76, width: 1200 }),
      C($, {
        variant: {
          options: [`I9AutO6ZG`, `kzEtfZJ8B`, `YKlC6vwaV`, `bB9b6guiB`],
          optionTitles: [`Desktop`, `Tablet`, `Mobile`, `Mobile Open`],
          title: `Variant`,
          type: U.Enum,
        },
      }),
      H($, [{ explicitInter: !0, fonts: [] }, ...Lr, ...Rr, ...zr, ...Kr], {
        supportsExplicitInterCodegen: !0,
      }),
      ($.loader = {
        load: (e, t) =>
          V([() => F(q, {}, t), () => F(Yn, {}, t), () => F(Y, {}, t), () => F(X, {}, t)], t),
      }));
  }))();
}
var ui,
  di,
  fi,
  pi,
  mi,
  hi,
  gi,
  _i,
  vi,
  yi,
  bi,
  xi,
  Si,
  Ci,
  wi,
  Ti,
  Ei,
  Di,
  Oi,
  ki,
  Ai,
  ji,
  Mi,
  Ni,
  Pi;
function Fi() {
  return (Fi = t(() => {
    (h(),
      A(),
      S(),
      s(),
      je(),
      Pe(),
      Ve(),
      kt(),
      li(),
      (ui = T($)),
      (di = ae(ne)),
      (fi = T(J)),
      (pi = T(Me)),
      (mi = T(ze)),
      (hi = T(Ae)),
      (gi = {
        GpxDm6E12: `(max-width: 809.98px)`,
        NagR0oc7d: `(min-width: 810px) and (max-width: 1199.98px)`,
        Zwl82n_i7: `(min-width: 1200px)`,
      }),
      (_i = `framer-CvosU`),
      (vi = {
        GpxDm6E12: `framer-v-1f1jfde`,
        NagR0oc7d: `framer-v-1b9tf6r`,
        Zwl82n_i7: `framer-v-1cfletj`,
      }),
      (yi = void 0),
      (bi = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: { bounce: 0.1, delay: 0.8, duration: 1.2, type: `spring` },
        x: 0,
        y: 0,
      }),
      (xi = {
        opacity: 0.001,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        x: 0,
        y: -12,
      }),
      (Si = (...e) => {
        for (let t of e) if (t && typeof t == `string`) return t;
      }),
      (Ci = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: { bounce: 0.2, delay: 2, duration: 0.5, type: `spring` },
        x: 0,
        y: 0,
      }),
      (wi = {
        opacity: 0.001,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        x: 0,
        y: 12,
      }),
      (Ti = {}),
      (Ei = Object.keys(Ti)),
      (Di = [
        `.framer-CvosU.framer-1lcv4dn, .framer-CvosU .framer-1lcv4dn { display: block; }`,
        `.framer-CvosU.framer-1cfletj { --selection-background-color: var(--token-7a4abf4f-f022-4317-96d1-4d64f8c7d124, #99a0b0) /* {"name":"Text Secondary"} */; --selection-color: var(--token-75e23f88-2be4-4419-9a63-e203f01eaad8, #09090b) /* {"name":"Text Primary Dark"} */; align-content: center; align-items: center; background-color: var(--token-16f611a0-10c0-49b1-98b2-1a599986ff2e, #080c12); display: flex; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-CvosU .framer-ppdf93-container { flex: none; height: auto; left: 0px; order: -1000; position: var(--framer-canvas-fixed-position, fixed); right: 0px; top: 0px; will-change: var(--framer-will-change-effect-override, transform); z-index: 10; }`,
        `.framer-CvosU .framer-1hsdgwb { background: transparent; flex-grow: 1; height: 0px; margin: 0px; margin-bottom: -0px; position: relative; width: 0px; }`,
        `.framer-CvosU .framer-n2gvyo-container { flex: none; height: auto; order: 1002; position: relative; width: 100%; }`,
        `.framer-CvosU .framer-bnk1bh-container { bottom: 0px; flex: none; left: 0px; order: 1003; pointer-events: none; position: absolute; right: 0px; top: 0px; z-index: 10; }`,
        `.framer-CvosU .framer-1sfha-container { flex: none; height: auto; order: 1004; position: relative; width: auto; }`,
        `.framer-CvosU .framer-uzhmmj-container { bottom: calc(calc(100% - min(var(--framer-viewport-height, 100%), 100%)) + 64px); flex: none; height: auto; order: 1005; position: var(--framer-canvas-fixed-position, fixed); right: 20px; width: 140px; will-change: var(--framer-will-change-effect-override, transform); z-index: 10; }`,
        `[data-layout-template="true"] > #overlay { margin-bottom: -0px; }`,
        `.framer-CvosU[data-selection="true"] * ::selection, .framer-CvosU [data-selection="true"] * ::selection { color: var(--selection-color, none); background-color: var(--selection-background-color, none); }`,
      ]),
      (Oi = {
        GpxDm6E12: `(max-width: 809.98px)`,
        NagR0oc7d: `(min-width: 810px) and (max-width: 1199.98px)`,
        Zwl82n_i7: `(min-width: 1200px)`,
      }),
      (ki = { Desktop: `Zwl82n_i7`, Phone: `GpxDm6E12`, Tablet: `NagR0oc7d` }),
      (Ai = ({ value: e }) =>
        re()
          ? null
          : /*#__PURE__*/ p(`style`, {
              dangerouslySetInnerHTML: { __html: e },
              "data-framer-html-style": ``,
            })),
      (ji = ({ height: e, id: t, width: n, ...r }) => ({
        ...r,
        variant: ki[r.variant] ?? r.variant ?? `Zwl82n_i7`,
      })),
      (Mi = /*#__PURE__*/ m(function (e, t) {
        let n = l(null),
          r = t ?? n;
        g();
        let { activeLocale: i, contentLocale: a, setLocale: o } = K(),
          { style: s, className: c, layoutId: u, variant: d, children: m, ...h } = ji(e),
          [_, v] = ie(d, gi, !1),
          b = j(_i);
        return (
          se({}),
          /*#__PURE__*/ p(ce.Provider, {
            value: {
              activeVariantId: _,
              humanReadableVariantMap: ki,
              isLayoutTemplate: !0,
              primaryVariantId: `Zwl82n_i7`,
              variantClassNames: vi,
            },
            children: /*#__PURE__*/ f(x, {
              id: u ?? `vLUWo2njy`,
              children: [
                /*#__PURE__*/ p(Ai, {
                  value: `:root body { background: var(--token-16f611a0-10c0-49b1-98b2-1a599986ff2e, rgb(8, 12, 18)); }`,
                }),
                /*#__PURE__*/ f(y.div, {
                  ...h,
                  className: j(b, `framer-1cfletj`, c),
                  "data-layout-template": !0,
                  "data-selection": !0,
                  ref: r,
                  style: { ...s },
                  children: [
                    /*#__PURE__*/ p(B, {
                      height: 76,
                      width: `100vw`,
                      y: 0,
                      children: /*#__PURE__*/ p(di, {
                        animate: bi,
                        className: `framer-ppdf93-container`,
                        "data-framer-appear-id": `ppdf93`,
                        initial: xi,
                        layoutScroll: !0,
                        nodeId: `BNaF9_up6`,
                        optimized: !0,
                        rendersWithMotion: !0,
                        scopeId: `vLUWo2njy`,
                        children: /*#__PURE__*/ p(ee, {
                          breakpoint: _,
                          overrides: {
                            GpxDm6E12: { variant: Si(`YKlC6vwaV`) },
                            NagR0oc7d: { variant: Si(`kzEtfZJ8B`) },
                          },
                          children: /*#__PURE__*/ p($, {
                            dT7UguQDC: yi,
                            height: `100%`,
                            id: `BNaF9_up6`,
                            KoOqOsUaX: `0px 40px 0px 40px`,
                            layoutId: `BNaF9_up6`,
                            style: { width: `100%` },
                            variant: Si(`I9AutO6ZG`),
                            width: `100%`,
                          }),
                        }),
                      }),
                    }),
                    m,
                    /*#__PURE__*/ p(`div`, { className: `framer-1hsdgwb` }),
                    /*#__PURE__*/ p(B, {
                      height: 337,
                      width: `100vw`,
                      y: 1e3,
                      children: /*#__PURE__*/ p(ne, {
                        className: `framer-n2gvyo-container`,
                        nodeId: `bIFcolqii`,
                        scopeId: `vLUWo2njy`,
                        children: /*#__PURE__*/ p(ee, {
                          breakpoint: _,
                          overrides: {
                            GpxDm6E12: { variant: Si(`A3b0PetlB`) },
                            NagR0oc7d: { variant: Si(`ZuRd3e5Nf`) },
                          },
                          children: /*#__PURE__*/ p(J, {
                            CUGSIdkbo: `m.`,
                            fDQmoLJgh: `mailto: hello@mikeminimal.com`,
                            height: `100%`,
                            id: `bIFcolqii`,
                            kZfUITxcE: `Whether it’s your brand, logotype, or another graphic project, I am dedicated. You are too.`,
                            layoutId: `bIFcolqii`,
                            mfdMvRhXu: `https://www.behance.net/_Inee_`,
                            NN6u1UzWw: `https://dribbble.com/Inee`,
                            qezFyXhcQ: `Dribble`,
                            RsC5HsdrN: `Behance`,
                            SHY0ORiB3: `Twitter`,
                            style: { width: `100%` },
                            unmjVEces: `hello@formo.studio`,
                            variant: Si(`GnrE7xu1m`),
                            VxXXgrXJf: `https://x.com/_mayweather`,
                            width: `100%`,
                          }),
                        }),
                      }),
                    }),
                    /*#__PURE__*/ p(B, {
                      children: /*#__PURE__*/ p(ne, {
                        className: `framer-bnk1bh-container`,
                        isAuthoredByUser: !0,
                        isModuleExternal: !0,
                        nodeId: `BAm79mczV`,
                        scopeId: `vLUWo2njy`,
                        children: /*#__PURE__*/ p(Me, {
                          backgroundSize: 120,
                          borderRadius: 0,
                          height: `100%`,
                          id: `BAm79mczV`,
                          layoutId: `BAm79mczV`,
                          opacity: 0.06,
                          style: { height: `100%`, width: `100%` },
                          width: `100%`,
                        }),
                      }),
                    }),
                    /*#__PURE__*/ p(B, {
                      children: /*#__PURE__*/ p(ne, {
                        className: `framer-1sfha-container`,
                        isAuthoredByUser: !0,
                        isModuleExternal: !0,
                        nodeId: `h2LUQCf4_`,
                        scopeId: `vLUWo2njy`,
                        children: /*#__PURE__*/ p(ze, {
                          enabled: !0,
                          height: `100%`,
                          id: `h2LUQCf4_`,
                          intensity: 40,
                          layoutId: `h2LUQCf4_`,
                          width: `100%`,
                        }),
                      }),
                    }),
                    /*#__PURE__*/ p(B, {
                      height: 39,
                      width: `140px`,
                      y: 897,
                      children: /*#__PURE__*/ p(di, {
                        animate: Ci,
                        className: `framer-uzhmmj-container`,
                        "data-framer-appear-id": `uzhmmj`,
                        initial: wi,
                        isModuleExternal: !0,
                        layoutScroll: !0,
                        nodeId: `UQilgRUuB`,
                        optimized: !0,
                        rendersWithMotion: !0,
                        scopeId: `vLUWo2njy`,
                        children: /*#__PURE__*/ p(Ae, {
                          height: `100%`,
                          id: `UQilgRUuB`,
                          layoutId: `UQilgRUuB`,
                          style: { width: `100%` },
                          uP3OxlQer: `https://framer.link/nqgq00S`,
                          variant: Si(`pHjI4Wz62`),
                          width: `100%`,
                          ygwi_EoXc: `Get Template`,
                        }),
                      }),
                    }),
                  ],
                }),
                /*#__PURE__*/ p(`div`, { id: `template-overlay` }),
              ],
            }),
          })
        );
      })),
      (Ni = (e) =>
        e !== I.canvas && e !== I.export
          ? [...Di, ...Ei.map((e) => `@media ${Oi[e]} { ${Ti[e].join(` `)} }`)]
          : [
              ...Di,
              ...Ei.flatMap((e) => {
                let t = Ti[e];
                return Ti[e].map((e) => `${t} {${e}}`);
              }),
            ]),
      (Pi = D(Mi, Ni, `framer-CvosU`)),
      (Pi.displayName = `Main`),
      (Pi.defaultProps = { height: 2e3, width: 1200 }),
      H(Pi, [{ explicitInter: !0, fonts: [] }, ...ui, ...fi, ...pi, ...mi, ...hi], {
        supportsExplicitInterCodegen: !0,
      }),
      (Pi.loader = {
        load: (e, t) => V([() => F($, {}, t), () => F(J, {}, t), () => F(Ae, {}, t)], t),
      }));
  }))();
}
export {
  et as A,
  Nt as C,
  mt as D,
  q as E,
  $e as F,
  Je as I,
  qe as L,
  Qe as M,
  Ze as N,
  nt as O,
  Xe as P,
  Ke as R,
  Mn as S,
  $t as T,
  Rn as _,
  Ir as a,
  At as b,
  _r as c,
  Qn as d,
  Zn as f,
  Fn as g,
  Ln as h,
  xr as i,
  rt as j,
  tt as k,
  br as l,
  In as m,
  Fi as n,
  yr as o,
  er as p,
  X as r,
  vr as s,
  Pi as t,
  $n as u,
  Qt as v,
  Mt as w,
  jt as x,
  Xt as y,
  Ye as z,
};
//# sourceMappingURL=toplevel-deps.D1h51CO2.mjs.map
