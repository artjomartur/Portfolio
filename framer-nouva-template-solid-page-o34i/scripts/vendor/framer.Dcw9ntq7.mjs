import { t as e } from "./rolldown-runtime.Bi-D_2cA.mjs";
import {
  D as t,
  E as n,
  F as r,
  I as i,
  L as a,
  M as o,
  N as s,
  O as c,
  P as l,
  R as u,
  S as d,
  T as f,
  _ as p,
  a as m,
  b as h,
  c as g,
  d as _,
  f as v,
  h as y,
  i as b,
  j as x,
  k as S,
  l as C,
  m as w,
  o as T,
  p as E,
  s as D,
  u as O,
  v as k,
  w as ee,
  x as A,
  y as j,
  z as M,
} from "./react.BF5K0J5z.mjs";
import {
  A as te,
  B as N,
  C as P,
  D as ne,
  E as re,
  F as ie,
  G as ae,
  H as oe,
  K as se,
  L as ce,
  M as le,
  N as ue,
  O as de,
  R as fe,
  S as pe,
  T as me,
  U as he,
  W as ge,
  _ as F,
  a as _e,
  b as ve,
  c as ye,
  d as be,
  f as xe,
  g as I,
  h as Se,
  i as Ce,
  j as we,
  k as Te,
  l as Ee,
  m as De,
  n as Oe,
  o as ke,
  p as Ae,
  q as je,
  r as Me,
  s as Ne,
  u as Pe,
  v as Fe,
  w as Ie,
  x as Le,
  y as Re,
  z as ze,
} from "./motion.Cn2ykAj0.mjs";
function Be(e) {
  return `data:image/svg+xml,${e.replaceAll(`#`, `%23`).replaceAll(`'`, `%27`).replaceAll(`"`, `%22`)}`;
}
function Ve(e) {
  return typeof e == `function`;
}
function He(e) {
  return typeof e == `boolean`;
}
function L(e) {
  return typeof e == `string`;
}
function R(e) {
  return Number.isFinite(e);
}
function Ue(e) {
  return Array.isArray(e);
}
function z(e) {
  return typeof e == `object` && !!e && !Ue(e);
}
function We(e) {
  for (let t in e) return !1;
  return !0;
}
function Ge(e) {
  return e === void 0;
}
function Ke(e) {
  return e === null;
}
function qe(e) {
  return e == null;
}
function Je(e) {
  return e instanceof Date && !Number.isNaN(e.getTime());
}
function Ye(e) {
  return z(e) && Ve(e.return);
}
function Xe(e) {
  return z(e) && Ve(e.then);
}
function Ze(e) {
  return e instanceof Promise;
}
function Qe(e) {
  return `url('${Be(e)}')`;
}
function $e(e, t) {
  let n = t instanceof Error ? (t.stack ?? t.message) : t;
  return `${e ? `${e}\n` : ``}In case the issue persists, report this to the Framer team via https://www.framer.com/contact/${n ? `:\n${n}` : `.`}`;
}
function B(e, t) {
  if (e) return;
  if (typeof t == `function`)
    try {
      t = t();
    } catch {
      t = `(assert message threw)`;
    }
  typeof t == `string` && t.length > 2048 && (t = t.slice(0, 2048) + `…`);
  let n = Error(t ? `Assertion Error: ` + t : `Assertion Error`);
  if (n.stack)
    try {
      let e = n.stack.split(`
`);
      e[1]?.includes(`assert`)
        ? (e.splice(1, 1),
          (n.stack = e.join(`
`)))
        : e[0]?.includes(`assert`) &&
          (e.splice(0, 1),
          (n.stack = e.join(`
`)));
    } catch {}
  throw n;
}
function V(e, t) {
  throw t instanceof Error
    ? t
    : Error(
        t === void 0
          ? e
            ? `Unexpected value: ${e}`
            : `Application entered invalid state`
          : String(t)
      );
}
function et() {
  return H.location.origin === `https://screenshot.framer.invalid`;
}
function tt(e, t, n = St) {
  if (e && !n.has(e) && typeof document < `u`) {
    if ((n.add(e), !t)) {
      if (!Ct) {
        let e = document.createElement(`style`);
        if (
          (e.setAttribute(`type`, `text/css`),
          e.setAttribute(`data-framer-css`, `true`),
          !document.head)
        ) {
          console.warn(`not injecting CSS: the document is missing a <head> element`);
          return;
        }
        if ((document.head.appendChild(e), e.sheet)) Ct = e.sheet;
        else {
          console.warn(`not injecting CSS: injected <style> element does not have a sheet`, e);
          return;
        }
      }
      t = Ct;
    }
    try {
      t.insertRule(e, t.cssRules.length);
    } catch {}
  }
}
function nt(e) {
  return typeof e == `number` ? e : e.startsWith(`--`) ? G.variable(e) : e === `` ? `""` : e;
}
function rt(e) {
  return e !== Pt && e !== Ft;
}
function it(e) {
  for (let t in e) if (rt(t) && e?.[t] === !0) return !0;
  return !1;
}
function at(e, t, n, r, i) {
  let a = A.useRef(null),
    o = A.useCallback(
      (e) => {
        t &&
          a.current !== !1 &&
          ((a.current = !1),
          e.currentTarget.setCustomValidity(` `),
          e.currentTarget.reportValidity(),
          t(e));
      },
      [t]
    ),
    s = A.useCallback(
      (r) => {
        if ((n?.(r), !t && !e)) return;
        let i = r.target.validity;
        a.current === !1 &&
          !it(i) &&
          (r.currentTarget.setCustomValidity(``),
          r.target.reportValidity(),
          (a.current = !0),
          e?.());
      },
      [t, e, n]
    ),
    c = A.useCallback(
      (e) => {
        if (!t) {
          r?.(e);
          return;
        }
        if (a.current === !1) return;
        let n = e.currentTarget.validity;
        it(n) ? o(e) : r?.(e);
      },
      [o, r, t]
    );
  return A.useMemo(() => ({ onInvalid: o, onChange: s, onBlur: c, onFocus: i }), [o, s, c, i]);
}
function ot(e, t, n) {
  let r = e + Math.max(t, 1) - 1;
  switch (n) {
    case `decimal`:
      return st(r);
    case `lower-alpha`:
    case `upper-alpha`:
    case `lower-latin`:
    case `upper-latin`:
      return ct(r);
    case `lower-roman`:
    case `upper-roman`:
      return ut(r);
    default:
      return st(r);
  }
}
function st(e) {
  return String(e).length;
}
function ct(e) {
  let t = 1;
  for (; lt(t) < e;) t++;
  return t;
}
function lt(e) {
  let t = 0;
  for (let n = 0; n < e; n++) t += 26 ** (n + 1);
  return t;
}
function ut(e) {
  let t = 0;
  for (let n of zt) {
    if (e < n) return t;
    t++;
  }
  let n = Math.floor((e - 888) / 1e3);
  return n >= 1 ? Math.max(t, n + 12) : t;
}
function dt(e, t) {
  return G.variable(...e.flatMap((e) => [`${e}-rgb`, e]), t);
}
function ft(e, t) {
  return `${e} > ${t}, ${e} > .ssr-variant > ${t}`;
}
var pt,
  mt,
  ht,
  gt,
  _t,
  vt,
  yt,
  bt,
  H,
  xt,
  U,
  St,
  Ct,
  wt,
  W,
  Tt,
  Et,
  Dt,
  Ot,
  kt,
  G,
  At,
  jt,
  Mt,
  Nt,
  Pt,
  Ft,
  It,
  Lt,
  Rt,
  zt,
  Bt,
  Vt,
  Ht,
  Ut,
  Wt,
  Gt,
  Kt,
  qt,
  Jt,
  Yt,
  Xt;
function Zt() {
  return (Zt = e(() => {
    (a(),
      f(),
      (pt = () => {}),
      (mt = M !== void 0),
      (ht =
        mt &&
        (u.webdriver || /bot|-google|google-|yandex|ia_archiver|crawl|spider/iu.test(u.userAgent))),
      (gt = mt && typeof M.requestIdleCallback == `function`),
      (_t = gt ? M.requestIdleCallback : setTimeout),
      (vt = () => pt),
      (yt = () => !0),
      (bt = () => !1),
      (H = mt
        ? M
        : {
            addEventListener: () => {},
            removeEventListener: () => {},
            dispatchEvent: () => !1,
            ResizeObserver: void 0,
            onpointerdown: !1,
            onpointermove: !1,
            onpointerup: !1,
            ontouchstart: !1,
            ontouchmove: !1,
            ontouchend: !1,
            onmousedown: !1,
            onmousemove: !1,
            onmouseup: !1,
            devicePixelRatio: 1,
            scrollX: 0,
            scrollY: 0,
            location: { hash: ``, hostname: ``, href: ``, origin: ``, pathname: ``, search: `` },
            document: { baseURI: ``, cookie: ``, referrer: null },
            setTimeout: () => 0,
            clearTimeout: () => {},
            setInterval: () => 0,
            clearInterval: () => {},
            requestAnimationFrame: () => 0,
            cancelAnimationFrame: () => {},
            requestIdleCallback: () => 0,
            getSelection: () => null,
            matchMedia: (e) => ({
              matches: !1,
              media: e,
              onchange: () => {},
              addEventListener: () => {},
              removeEventListener: () => {},
              addListener: () => {},
              removeListener: () => {},
              dispatchEvent: () => !1,
            }),
            innerHeight: 0,
            innerWidth: 0,
            SVGSVGElement: {},
            open: function (e, t, n) {},
            __framer_events: [],
          }),
      (xt = { target: et() ? `EXPORT` : `PREVIEW`, zoom: 1 }),
      (U = {
        canvas: `CANVAS`,
        export: `EXPORT`,
        thumbnail: `THUMBNAIL`,
        preview: `PREVIEW`,
        current: () => xt.target,
        hasRestrictions: () => {
          let e = xt.target;
          return e === `CANVAS` || e === `EXPORT`;
        },
      }),
      (St = /* @__PURE__ */ new Set()),
      (wt = /* @__PURE__ */ (function (e) {
        return (
          (e.Padding = `--framer-input-padding`),
          (e.BorderRadiusTopLeft = `--framer-input-border-radius-top-left`),
          (e.BorderRadiusTopRight = `--framer-input-border-radius-top-right`),
          (e.BorderRadiusBottomRight = `--framer-input-border-radius-bottom-right`),
          (e.BorderRadiusBottomLeft = `--framer-input-border-radius-bottom-left`),
          (e.CornerShape = `--framer-input-corner-shape`),
          (e.BorderColor = `--framer-input-border-color`),
          (e.BorderTopWidth = `--framer-input-border-top-width`),
          (e.BorderRightWidth = `--framer-input-border-right-width`),
          (e.BorderBottomWidth = `--framer-input-border-bottom-width`),
          (e.BorderLeftWidth = `--framer-input-border-left-width`),
          (e.BorderStyle = `--framer-input-border-style`),
          (e.Background = `--framer-input-background`),
          (e.FontFamily = `--framer-input-font-family`),
          (e.FontWeight = `--framer-input-font-weight`),
          (e.FontSize = `--framer-input-font-size`),
          (e.FontColor = `--framer-input-font-color`),
          (e.FontStyle = `--framer-input-font-style`),
          (e.FontLetterSpacing = `--framer-input-font-letter-spacing`),
          (e.FontTextAlignment = `--framer-input-font-text-alignment`),
          (e.FontLineHeight = `--framer-input-font-line-height`),
          (e.FontOpenType = `--framer-input-font-open-type-features`),
          (e.FontVariationAxes = `--framer-input-font-variation-axes`),
          (e.PlaceholderColor = `--framer-input-placeholder-color`),
          (e.BoxShadow = `--framer-input-box-shadow`),
          (e.FocusedBorderColor = `--framer-input-focused-border-color`),
          (e.FocusedBorderWidth = `--framer-input-focused-border-width`),
          (e.FocusedBorderStyle = `--framer-input-focused-border-style`),
          (e.FocusedBackground = `--framer-input-focused-background`),
          (e.FocusedBoxShadow = `--framer-input-focused-box-shadow`),
          (e.FocusedTransition = `--framer-input-focused-transition`),
          (e.BooleanCheckedBackground = `--framer-input-boolean-checked-background`),
          (e.BooleanCheckedBorderColor = `--framer-input-boolean-checked-border-color`),
          (e.BooleanCheckedBorderWidth = `--framer-input-boolean-checked-border-width`),
          (e.BooleanCheckedBorderStyle = `--framer-input-boolean-checked-border-style`),
          (e.BooleanCheckedBoxShadow = `--framer-input-boolean-checked-box-shadow`),
          (e.BooleanCheckedTransition = `--framer-input-boolean-checked-transition`),
          (e.InvalidTextColor = `--framer-input-invalid-text-color`),
          (e.IconBackgroundImage = `--framer-input-icon-image`),
          (e.IconMaskImage = `--framer-input-icon-mask-image`),
          (e.IconColor = `--framer-input-icon-color`),
          (e.IconContent = `--framer-input-icon-content`),
          (e.WrapperHeight = `--framer-input-wrapper-height`),
          e
        );
      })({})),
      (W = wt),
      (Tt = `framer-form-input`),
      (Et = `framer-form-input-wrapper`),
      (Dt = `framer-form-input-empty`),
      (Ot = `framer-form-input-forced-focus`),
      (kt = `framer-form-input-forced-checked`),
      (G = /* @__PURE__ */ (() => {
        function e(e, t) {
          let n = ` `;
          for (let e in t) {
            let r = t[e];
            (B(r !== void 0, "Encountered `undefined` in CSSDeclaration"),
              (n += `${e.replace(/([A-Z])/gu, `-$1`).toLowerCase()}: ${nt(r)}; `));
          }
          return e + ` {` + n + `}`;
        }
        return (
          (e.variable = (...e) => {
            let t = e[e.length - 1];
            B(t !== void 0, "Zero variables passed to `css.variable`");
            let n = t.startsWith(`--`) ? `var(${t})` : t;
            for (let t = e.length - 2; t >= 0; t--) n = `var(${e[t]}, ${n})`;
            return n;
          }),
          e
        );
      })()),
      (At = [
        G(`.${Tt}`, {
          padding: G.variable(W.Padding),
          background: `transparent`,
          fontFamily: G.variable(W.FontFamily),
          fontWeight: G.variable(W.FontWeight),
          fontSize: G.variable(W.FontSize),
          fontStyle: G.variable(W.FontStyle),
          color: G.variable(W.FontColor),
          fontFeatureSettings: G.variable(W.FontOpenType),
          fontVariationSettings: G.variable(W.FontVariationAxes),
          border: `none`,
          textOverflow: `ellipsis`,
          whiteSpace: `nowrap`,
          overflow: `hidden`,
          width: `100%`,
          height: G.variable(W.WrapperHeight, `100%`),
          letterSpacing: G.variable(W.FontLetterSpacing),
          textAlign: G.variable(W.FontTextAlignment),
          lineHeight: G.variable(W.FontLineHeight),
        }),
        G(`.${Tt}:focus-visible`, { outline: `none` }),
      ]),
      (jt = [G(`.${Et}`, { overflow: `hidden` })]),
      (Mt = `var(${W.BorderTopWidth}) var(${W.BorderRightWidth}) var(${W.BorderBottomWidth}) var(${W.BorderLeftWidth})`),
      (Nt = [
        `.${Et}:after {
        content: "";
        pointer-events: none;
        box-sizing: border-box;
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        border-top-left-radius: var(${W.BorderRadiusTopLeft});
        border-top-right-radius: var(${W.BorderRadiusTopRight});
        border-bottom-right-radius: var(${W.BorderRadiusBottomRight});
        border-bottom-left-radius: var(${W.BorderRadiusBottomLeft});
        corner-shape: var(${W.CornerShape});
        border-color: var(${W.BorderColor});
        border-top-width: var(${W.BorderTopWidth});
        border-right-width: var(${W.BorderRightWidth});
        border-bottom-width: var(${W.BorderBottomWidth});
        border-left-width: var(${W.BorderLeftWidth});
        border-style: var(${W.BorderStyle});
        transition: var(${W.FocusedTransition});
        transition-property: border-color, border-width, border-style, border-top-left-radius, border-top-right-radius, border-bottom-right-radius, border-bottom-left-radius, corner-shape;
    }`,
      ]),
      (Pt = `customError`),
      (Ft = `valid`),
      (It = {
        backgroundRepeat: `no-repeat`,
        backgroundSize: `16px`,
        maskRepeat: `no-repeat`,
        maskSize: `16px`,
        backgroundColor: G.variable(W.IconColor),
      }),
      (Lt = {
        content: ``,
        display: `block`,
        position: `absolute`,
        right: 0,
        top: 0,
        bottom: 0,
        width: `16px`,
        boxSizing: `content-box`,
        padding: G.variable(W.Padding),
        border: `none`,
        pointerEvents: `none`,
        ...It,
      }),
      (Rt = `--max-list-digits`),
      (zt = [1, 2, 3, 8, 18, 28, 38, 88, 188, 288, 388, 888]),
      (Bt = { display: `flex`, flexDirection: `column`, justifyContent: `flex-start` }),
      (Vt = { display: `inline-block` }),
      (Ht = { display: `block` }),
      (Ut = [
        `
        [data-framer-component-type="RichTextContainer"] {
            display: ${Bt.display};
            flex-direction: ${Bt.flexDirection};
            justify-content: ${Bt.justifyContent};
            outline: none;
            flex-shrink: 0;
        }
    `,
        `
        p.framer-text,
        div.framer-text,
        figure.framer-text,
        h1.framer-text,
        h2.framer-text,
        h3.framer-text,
        h4.framer-text,
        h5.framer-text,
        h6.framer-text,
        ol.framer-text,
        ul.framer-text {
            margin: 0;
            padding: 0;
        }
    `,
        `
        p.framer-text,
        div.framer-text,
        h1.framer-text,
        h2.framer-text,
        h3.framer-text,
        h4.framer-text,
        h5.framer-text,
        h6.framer-text,
        li.framer-text,
        ol.framer-text,
        ul.framer-text,
        mark.framer-text,
        span.framer-text:not([data-text-fill]) {
            font-family: var(--framer-font-family-preview, var(--framer-blockquote-font-family, var(--framer-font-family, Inter, Inter Placeholder, sans-serif)));
            font-style: var(--framer-font-style-preview, var(--framer-blockquote-font-style, var(--framer-font-style, normal)));
            font-weight: var(--framer-font-weight-preview, var(--framer-blockquote-font-weight, var(--framer-font-weight, 400)));
            color: var(--framer-blockquote-text-color, var(--framer-text-color, #000));
            font-size: calc(var(--framer-blockquote-font-size, var(--framer-font-size, 16px)) * var(--framer-font-size-scale, 1));
            letter-spacing: var(--framer-blockquote-letter-spacing, var(--framer-letter-spacing, 0));
            text-transform: var(--framer-blockquote-text-transform, var(--framer-text-transform, none));
            text-decoration-line: var(--framer-blockquote-text-decoration, var(--framer-text-decoration, initial));
            text-decoration-style: var(--framer-blockquote-text-decoration-style, var(--framer-text-decoration-style, initial));
            text-decoration-color: var(--framer-blockquote-text-decoration-color, var(--framer-text-decoration-color, initial));
            text-decoration-thickness: var(--framer-blockquote-text-decoration-thickness, var(--framer-text-decoration-thickness, initial));
            text-decoration-skip-ink: var(--framer-blockquote-text-decoration-skip-ink, var(--framer-text-decoration-skip-ink, initial));
            text-underline-offset: var(--framer-blockquote-text-decoration-offset, var(--framer-text-decoration-offset, initial));
            line-height: var(--framer-blockquote-line-height, var(--framer-line-height, 1.2em));
            text-align: var(--framer-blockquote-text-alignment, var(--framer-text-alignment, start));
            -webkit-text-stroke-width: var(--framer-text-stroke-width, initial);
            -webkit-text-stroke-color: var(--framer-text-stroke-color, initial);
            -moz-font-feature-settings: var(--framer-font-open-type-features, initial);
            -webkit-font-feature-settings: var(--framer-font-open-type-features, initial);
            font-feature-settings: var(--framer-font-open-type-features, initial);
            font-variation-settings: var(--framer-font-variation-axes-preview, var(--framer-font-variation-axes, normal));
            text-wrap: var(--framer-text-wrap-override, var(--framer-text-wrap));
        }
    `,
        `
        mark.framer-text,
        p.framer-text,
        div.framer-text,
        h1.framer-text,
        h2.framer-text,
        h3.framer-text,
        h4.framer-text,
        h5.framer-text,
        h6.framer-text,
        li.framer-text,
        ol.framer-text,
        ul.framer-text {
            background-color: var(--framer-blockquote-text-background-color, var(--framer-text-background-color, initial));
            border-radius: var(--framer-blockquote-text-background-radius, var(--framer-text-background-radius, initial));
            corner-shape: var(--framer-blockquote-text-background-corner-shape, var(--framer-text-background-corner-shape, initial));
            padding: var(--framer-blockquote-text-background-padding, var(--framer-text-background-padding, initial));
        }
    `,
        `
        @supports not (color: color(display-p3 1 1 1)) {
            p.framer-text,
            div.framer-text,
            h1.framer-text,
            h2.framer-text,
            h3.framer-text,
            h4.framer-text,
            h5.framer-text,
            h6.framer-text,
            li.framer-text,
            ol.framer-text,
            ul.framer-text,
            span.framer-text:not([data-text-fill]) {
                color: ${dt([`--framer-blockquote-text-color`, `--framer-text-color`], `#000`)};
                -webkit-text-stroke-color: ${dt([`--framer-text-stroke-color`], `initial`)};
            }

            mark.framer-text {
                background-color: ${dt([`--framer-blockquote-text-background-color`, `--framer-text-background-color`], `initial`)};
            }
        }
    `,
        `
        .framer-fit-text .framer-text {
            white-space: nowrap;
            white-space-collapse: preserve;
        }
    `,
        `
        strong.framer-text {
            font-family: var(--framer-blockquote-font-family-bold, var(--framer-font-family-bold));
            font-style: var(--framer-blockquote-font-style-bold, var(--framer-font-style-bold));
            font-weight: var(--framer-blockquote-font-weight-bold, var(--framer-font-weight-bold, bolder));
            font-variation-settings: var(--framer-blockquote-font-variation-axes-bold, var(--framer-font-variation-axes-bold));
        }
    `,
        `
        em.framer-text {
            font-family: var(--framer-blockquote-font-family-italic, var(--framer-font-family-italic));
            font-style: var(--framer-blockquote-font-style-italic, var(--framer-font-style-italic, italic));
            font-weight: var(--framer-blockquote-font-weight-italic, var(--framer-font-weight-italic));
            font-variation-settings: var(--framer-blockquote-font-variation-axes-italic, var(--framer-font-variation-axes-italic));
        }
    `,
        `
        em.framer-text > strong.framer-text {
            font-family: var(--framer-blockquote-font-family-bold-italic, var(--framer-font-family-bold-italic));
            font-style: var(--framer-blockquote-font-style-bold-italic, var(--framer-font-style-bold-italic, italic));
            font-weight: var(--framer-blockquote-font-weight-bold-italic, var(--framer-font-weight-bold-italic, bolder));
            font-variation-settings: var(--framer-blockquote-font-variation-axes-bold-italic, var(--framer-font-variation-axes-bold-italic));
        }
    `,
        `
        p.framer-text:not(:first-child),
        div.framer-text:not(:first-child),
        h1.framer-text:not(:first-child),
        h2.framer-text:not(:first-child),
        h3.framer-text:not(:first-child),
        h4.framer-text:not(:first-child),
        h5.framer-text:not(:first-child),
        h6.framer-text:not(:first-child),
        ol.framer-text:not(:first-child),
        ul.framer-text:not(:first-child),
        blockquote.framer-text:not(:first-child),
        table.framer-text:not(:first-child),
        figure.framer-text:not(:first-child),
        .framer-image.framer-text:not(:first-child) {
            margin-top: var(--framer-blockquote-paragraph-spacing, var(--framer-paragraph-spacing, 0));
        }
    `,
        `
        li.framer-text > ul.framer-text:nth-child(2),
        li.framer-text > ol.framer-text:nth-child(2) {
            margin-top: 0;
        }
    `,
        `
        .framer-text[data-text-fill] {
            display: ${Vt.display};
            background-clip: text;
            -webkit-background-clip: text;
            /* make this a transparent color if you want to visualise the clipping  */
            -webkit-text-fill-color: transparent;
            padding: max(0em, calc(calc(1.3em - var(--framer-blockquote-line-height, var(--framer-line-height, 1.3em))) / 2));
            margin: min(0em, calc(calc(1.3em - var(--framer-blockquote-line-height, var(--framer-line-height, 1.3em))) / -2));
        }
    `,
        `
        code.framer-text,
        code.framer-text span.framer-text:not([data-text-fill]) {
            font-family: var(--framer-code-font-family, var(--framer-font-family, Inter, Inter Placeholder, sans-serif));
            font-style: var(--framer-blockquote-font-style, var(--framer-code-font-style, var(--framer-font-style, normal)));
            font-weight: var(--framer-blockquote-font-weight, var(--framer-code-font-weight, var(--framer-font-weight, 400)));
            color: var(--framer-blockquote-text-color, var(--framer-code-text-color, var(--framer-text-color, #000)));
            font-size: calc(var(--framer-blockquote-font-size, var(--framer-font-size, 16px)) * var(--framer-font-size-scale, 1));
            letter-spacing: var(--framer-blockquote-letter-spacing, var(--framer-letter-spacing, 0));
            line-height: var(--framer-blockquote-line-height, var(--framer-line-height, 1.2em));
        }
    `,
        `
        @supports not (color: color(display-p3 1 1 1)) {
            code.framer-text,
            code.framer-text span.framer-text:not([data-text-fill]) {
                color: ${dt([`--framer-blockquote-text-color`, `--framer-code-text-color`, `--framer-text-color`], `#000`)};
            }
        }
    `,
        `
        blockquote.framer-text {
            margin-block-start: initial;
            margin-block-end: initial;
            margin-inline-start: initial;
            margin-inline-end: initial;
            unicode-bidi: initial;
        }
    `,
        `
        a.framer-text,
        a.framer-text span.framer-text:not([data-text-fill]),
        span.framer-text[data-nested-link],
        span.framer-text[data-nested-link] span.framer-text:not([data-text-fill]) {
            /* Ensure the color is inherited from the link style rather than the parent text for nested spans */
            color: inherit;
            font-family: var(--framer-font-family-preview, var(--framer-link-font-family, var(--framer-blockquote-font-family, var(--framer-font-family, Inter, Inter Placeholder, sans-serif))));
            font-style: var(--framer-font-style-preview, var(--framer-link-font-style, var(--framer-blockquote-font-style, var(--framer-font-style, normal))));
            font-weight: var(--framer-font-weight-preview, var(--framer-link-font-weight, var(--framer-blockquote-font-weight, var(--framer-font-weight, 400))));
            font-size: calc(var(--framer-blockquote-font-size, var(--framer-font-size, 16px)) * var(--framer-font-size-scale, 1));
            text-transform: var(--framer-link-text-transform, var(--framer-blockquote-text-transform, var(--framer-text-transform, none)));
            /* Cursor inherit to overwrite the user agent stylesheet on rich text links. */
            cursor: var(--framer-custom-cursors, pointer);
            /* Don't inherit background styles from any parent text style. */
            background-color: initial;
            border-radius: var(--framer-link-text-background-radius, initial);
            corner-shape: var(--framer-link-text-background-corner-shape, initial);
            padding: var(--framer-link-text-background-padding, initial);
        }
    `,
        `
        a.framer-text,
        span.framer-text[data-nested-link] {
            color: var(--framer-link-text-color, var(--framer-blockquote-text-color, var(--framer-text-color, #000)));
            text-decoration-line: var(--framer-link-text-decoration, var(--framer-blockquote-text-decoration, var(--framer-text-decoration, initial)));
            text-decoration-style: var(--framer-link-text-decoration-style, var(--framer-blockquote-text-decoration-style, var(--framer-text-decoration-style, initial)));
            text-decoration-color: var(--framer-link-text-decoration-color, var(--framer-blockquote-text-decoration-color, var(--framer-text-decoration-color, initial)));
            text-decoration-thickness: var(--framer-link-text-decoration-thickness, var(--framer-blockquote-text-decoration-thickness, var(--framer-text-decoration-thickness, initial)));
            text-decoration-skip-ink: var(--framer-link-text-decoration-skip-ink, var(--framer-blockquote-text-decoration-skip-ink, var(--framer-text-decoration-skip-ink, initial)));
            text-underline-offset: var(--framer-link-text-decoration-offset, var(--framer-blockquote-text-decoration-offset, var(--framer-text-decoration-offset, initial)));
            /* Don't inherit background styles from any parent text style. */
            background-color: var(--framer-link-text-background-color, initial);
        }
    `,
        `
        @supports not (color: color(display-p3 1 1 1)) {
            a.framer-text,
            span.framer-text[data-nested-link] {
                color: ${dt([`--framer-link-text-color`, `--framer-blockquote-text-color`, `--framer-text-color`], `#000`)};
                background-color: ${dt([`--framer-link-text-background-color`], `initial`)};
                text-decoration-color: ${dt([`--framer-link-text-decoration-color`, `--framer-text-decoration-color`], `currentcolor`)};
            }
        }
    `,
        `
    code.framer-text a.framer-text,
    code.framer-text a.framer-text span.framer-text:not([data-text-fill]),
    code.framer-text span.framer-text[data-nested-link],
    code.framer-text span.framer-text[data-nested-link] span.framer-text:not([data-text-fill]) {
        font-family: var(--framer-code-font-family, var(--framer-font-family, Inter, Inter Placeholder, sans-serif));
        font-style: var(--framer-blockquote-font-style, var(--framer-code-font-style, var(--framer-font-style, normal)));
        font-weight: var(--framer-blockquote-font-weight, var(--framer-code-font-weight, var(--framer-font-weight, 400)));
        color: inherit;
        font-size: calc(var(--framer-blockquote-font-size, var(--framer-font-size, 16px)) * var(--framer-font-size-scale, 1));
    }
`,
        `
    code.framer-text a.framer-text,
    code.framer-text span.framer-text[data-nested-link] {
        color: var(--framer-link-text-color, var(--framer-blockquote-text-color, var(--framer-code-text-color, var(--framer-text-color, #000))));
    }
`,
        `
    @supports not (color: color(display-p3 1 1 1)) {
        code.framer-text a.framer-text,
        code.framer-text a.framer-text span.framer-text:not([data-text-fill]),
        code.framer-text span.framer-text[data-nested-link],
        code.framer-text span.framer-text[data-nested-link] span.framer-text:not([data-text-fill]) {
            color: ${dt([`--framer-link-text-color`, `--framer-blockquote-text-color`, `--framer-code-text-color`, `--framer-text-color`], `#000`)};
        }
    }
`,
        `
        /* Linked images keep the radius and padding of their image style. */
        a.framer-text:where(:not(.framer-image)):hover,
        a.framer-text:hover span.framer-text:not([data-text-fill]),
        span.framer-text[data-nested-link]:hover,
        span.framer-text[data-nested-link]:hover span.framer-text:not([data-text-fill]) {
            font-family: var(--framer-font-family-preview, var(--framer-link-hover-font-family, var(--framer-link-font-family, var(--framer-blockquote-font-family, var(--framer-font-family, Inter, Inter Placeholder, sans-serif)))));
            font-style: var(--framer-font-style-preview, var(--framer-link-hover-font-style, var(--framer-link-font-style, var(--framer-blockquote-font-style, var(--framer-font-style, normal)))));
            font-weight: var(--framer-font-weight-preview, var(--framer-link-hover-font-weight, var(--framer-link-font-weight, var(--framer-blockquote-font-weight, var(--framer-font-weight, 400)))));
            font-size: calc(var(--framer-link-hover-font-size, var(--framer-blockquote-font-size, var(--framer-font-size, 16px))) * var(--framer-font-size-scale, 1));
            text-transform: var(--framer-link-hover-text-transform, var(--framer-link-text-transform, var(--framer-blockquote-text-transform, var(--framer-text-transform, none))));
            border-radius: var(--framer-link-hover-text-background-radius, var(--framer-link-text-background-radius, var(--framer-text-background-radius, initial)));
            corner-shape: var(--framer-link-hover-text-background-corner-shape, var(--framer-link-text-background-corner-shape, var(--framer-text-background-corner-shape, initial)));
            padding: var(--framer-link-hover-text-background-padding, var(--framer-link-text-background-padding, var(--framer-text-background-padding, initial)));
        }
    `,
        `
        a.framer-text:hover,
        span.framer-text[data-nested-link]:hover {
            color: var(--framer-link-hover-text-color, var(--framer-link-text-color, var(--framer-blockquote-text-color, var(--framer-text-color, #000))));
            text-decoration-line: var(--framer-link-hover-text-decoration, var(--framer-link-text-decoration, var(--framer-blockquote-text-decoration, var(--framer-text-decoration, initial))));
            text-decoration-style: var(--framer-link-hover-text-decoration-style, var(--framer-link-text-decoration-style, var(--framer-blockquote-text-decoration-style, var(--framer-text-decoration-style, initial))));
            text-decoration-color: var(--framer-link-hover-text-decoration-color, var(--framer-link-text-decoration-color, var(--framer-blockquote-text-decoration-color, var(--framer-text-decoration-color, initial))));
            text-decoration-thickness: var(--framer-link-hover-text-decoration-thickness, var(--framer-link-text-decoration-thickness, var(--framer-blockquote-text-decoration-thickness, var(--framer-text-decoration-thickness, initial))));
            text-decoration-skip-ink: var(--framer-link-hover-text-decoration-skip-ink, var(--framer-link-text-decoration-skip-ink, var(--framer-blockquote-text-decoration-skip-ink, var(--framer-text-decoration-skip-ink, initial))));
            text-underline-offset: var(--framer-link-hover-text-decoration-offset, var(--framer-link-text-decoration-offset, var(--framer-blockquote-text-decoration-offset, var(--framer-text-decoration-offset, initial))));
            background-color: var(--framer-link-hover-text-background-color, var(--framer-link-text-background-color, var(--framer-text-background-color, initial)));
        }
    `,
        `
    @supports not (color: color(display-p3 1 1 1)) {
        a.framer-text:hover,
        span.framer-text[data-nested-link]:hover {
            color: ${dt([`--framer-link-hover-text-color`, `--framer-link-text-color`, `--framer-blockquote-text-color`, `--framer-text-color`], `#000`)};
            background-color: ${dt([`--framer-link-hover-text-background-color`, `--framer-link-text-background-color`, `--framer-text-background-color`], `initial`)};
            text-decoration-color: ${dt([`--framer-link-hover-text-decoration-color`, `--framer-link-text-decoration-color`, `--framer-text-decoration-color`], `currentcolor`)};
        }
    }
    `,
        `
        code.framer-text a.framer-text:hover,
        code.framer-text span.framer-text[data-nested-link]:hover {
            color: var(--framer-link-hover-text-color, var(--framer-link-text-color, var(--framer-blockquote-text-color, var(--framer-code-text-color, var(--framer-text-color, #000)))));
        }
    `,
        `
    @supports not (color: color(display-p3 1 1 1)) {
        code.framer-text a.framer-text:hover,
        code.framer-text span.framer-text[data-nested-link]:hover {
            color: ${dt([`--framer-link-hover-text-color`, `--framer-link-text-color`, `--framer-blockquote-text-color`, `--framer-code-text-color`, `--framer-text-color`], `#000`)};
        }
    }
   `,
        `
        a.framer-text:where(:not(.framer-image))[data-framer-page-link-current],
        a.framer-text[data-framer-page-link-current] span.framer-text:not([data-text-fill]),
        span.framer-text[data-framer-page-link-current],
        span.framer-text[data-framer-page-link-current] span.framer-text:not([data-text-fill]) {
            font-family: var(--framer-font-family-preview, var(--framer-link-current-font-family, var(--framer-link-font-family, var(--framer-font-family, Inter, Inter Placeholder, sans-serif))));
            font-style: var(--framer-font-style-preview, var(--framer-link-current-font-style, var(--framer-link-font-style, var(--framer-font-style, normal))));
            font-weight: var(--framer-font-weight-preview, var(--framer-link-current-font-weight, var(--framer-link-font-weight, var(--framer-font-weight, 400))));
            font-size: calc(var(--framer-link-current-font-size, var(--framer-link-font-size, var(--framer-font-size, 16px))) * var(--framer-font-size-scale, 1));
            text-transform: var(--framer-link-current-text-transform, var(--framer-link-text-transform, var(--framer-text-transform, none)));
            border-radius: var(--framer-link-current-text-background-radius, var(--framer-link-text-background-radius, initial));
            corner-shape: var(--framer-link-current-text-background-corner-shape, var(--framer-link-text-background-corner-shape, initial));
            padding: var(--framer-link-current-text-background-padding, var(--framer-link-text-background-padding, initial));
        }
    `,
        `
        a.framer-text[data-framer-page-link-current],
        span.framer-text[data-framer-page-link-current] {
            color: var(--framer-link-current-text-color, var(--framer-link-text-color, var(--framer-text-color, #000)));
            text-decoration-line: var(--framer-link-current-text-decoration, var(--framer-link-text-decoration, var(--framer-text-decoration, initial)));
            text-decoration-style: var(--framer-link-current-text-decoration-style, var(--framer-link-text-decoration-style, var(--framer-text-decoration-style, initial)));
            text-decoration-color: var(--framer-link-current-text-decoration-color, var(--framer-link-text-decoration-color, var(--framer-text-decoration-color, initial)));
            text-decoration-thickness: var(--framer-link-current-text-decoration-thickness, var(--framer-link-text-decoration-thickness, var(--framer-text-decoration-thickness, initial)));
            text-decoration-skip-ink: var(--framer-link-current-text-decoration-skip-ink, var(--framer-link-text-decoration-skip-ink, var(--framer-text-decoration-skip-ink, initial)));
            text-underline-offset: var(--framer-link-current-text-decoration-offset, var(--framer-link-text-decoration-offset, var(--framer-text-decoration-offset, initial)));
            background-color: var(--framer-link-current-text-background-color, var(--framer-link-text-background-color, var(--framer-text-background-color, initial)));
        }
    `,
        `
        @supports not (color: color(display-p3 1 1 1)) {
            a.framer-text[data-framer-page-link-current],
            span.framer-text[data-framer-page-link-current]{
                color: ${dt([`--framer-link-current-text-color`, `--framer-link-text-color`, `--framer-text-color`], `#000`)};
                background-color: ${dt([`--framer-link-current-text-background-color`, `--framer-link-text-background-color`, `--framer-text-background-color`], `initial`)};
                text-decoration-color: ${dt([`--framer-link-current-text-decoration-color`, `--framer-link-text-decoration-color`, `--framer-text-decoration-color`], `currentcolor`)};
            }
        }
    `,
        `
        code.framer-text a.framer-text[data-framer-page-link-current],
        code.framer-text a.framer-text[data-framer-page-link-current] span.framer-text:not([data-text-fill]),
        code.framer-text span.framer-text[data-framer-page-link-current],
        code.framer-text span.framer-text[data-framer-page-link-current] span.framer-text:not([data-text-fill]) {
            font-family: var(--framer-code-font-family, var(--framer-font-family, Inter, Inter Placeholder, sans-serif));
            font-style: var(--framer-code-font-style, var(--framer-font-style, normal));
            font-weight: var(--framer-code-font-weight, var(--framer-font-weight, 400));
            color: inherit;
            font-size: calc(var(--framer-link-current-font-size, var(--framer-link-font-size, var(--framer-font-size, 16px))) * var(--framer-font-size-scale, 1));
        }
    `,
        `
        code.framer-text a.framer-text[data-framer-page-link-current],
        code.framer-text span.framer-text[data-framer-page-link-current] {
            color: var(--framer-link-current-text-color, var(--framer-link-text-color, var(--framer-code-text-color, var(--framer-text-color, #000))));
        }
    `,
        `
        @supports not (color: color(display-p3 1 1 1)) {
            code.framer-text a.framer-text[data-framer-page-link-current],
            code.framer-text a.framer-text[data-framer-page-link-current] span.framer-text:not([data-text-fill]),
            code.framer-text span.framer-text[data-framer-page-link-current],
            code.framer-text span.framer-text[data-framer-page-link-current] span.framer-text:not([data-text-fill]) {
                color: ${dt([`--framer-link-current-text-color`, `--framer-link-text-color`, `--framer-code-text-color`, `--framer-text-color`], `#000`)};
                background-color: ${dt([`--framer-link-current-text-background-color`, `--framer-link-text-background-color`, `--framer-text-background-color`], `initial`)};
            }
        }
    `,
        `
        a.framer-text:where(:not(.framer-image))[data-framer-page-link-current]:hover,
        a.framer-text[data-framer-page-link-current]:hover span.framer-text:not([data-text-fill]),
        span.framer-text[data-framer-page-link-current]:hover,
        span.framer-text[data-framer-page-link-current]:hover span.framer-text:not([data-text-fill]) {
            color: inherit;
            font-family: var(--framer-font-family-preview, var(--framer-link-hover-font-family, var(--framer-link-current-font-family, var(--framer-link-font-family, var(--framer-font-family, Inter, Inter Placeholder, sans-serif)))));
            font-style: var(--framer-font-style-preview, var(--framer-link-hover-font-style, var(--framer-link-current-font-style, var(--framer-link-font-style, var(--framer-font-style, normal)))));
            font-weight: var(--framer-font-weight-preview, var(--framer-link-hover-font-weight, var(--framer-link-current-font-weight, var(--framer-link-font-weight, var(--framer-font-weight, 400)))));
            font-size: calc(var(--framer-link-hover-font-size, var(--framer-link-current-font-size, var(--framer-link-font-size, var(--framer-font-size, 16px)))) * var(--framer-font-size-scale, 1));
            text-transform: var(--framer-link-hover-text-transform, var(--framer-link-current-text-transform, var(--framer-link-text-transform, var(--framer-text-transform, none))));
            border-radius: var(--framer-link-hover-text-background-radius, var(--framer-link-current-text-background-radius, var(--framer-link-text-background-radius, initial)));
            corner-shape: var(--framer-link-hover-text-background-corner-shape, var(--framer-link-current-text-background-corner-shape, var(--framer-link-text-background-corner-shape, initial)));
            padding: var(--framer-link-hover-text-background-padding, var(--framer-link-current-text-background-padding, var(--framer-link-text-background-padding, initial)));
        }
    `,
        `
        a.framer-text[data-framer-page-link-current]:hover,
        span.framer-text[data-framer-page-link-current]:hover {
            color: var(--framer-link-hover-text-color, var(--framer-link-current-text-color, var(--framer-link-text-color, var(--framer-text-color, #000))));
            text-decoration-line: var(--framer-link-hover-text-decoration, var(--framer-link-current-text-decoration, var(--framer-link-text-decoration, var(--framer-text-decoration, initial))));
            text-decoration-style: var(--framer-link-hover-text-decoration-style, var(--framer-link-current-text-decoration-style, var(--framer-link-text-decoration-style, var(--framer-text-decoration-style, initial))));
            text-decoration-color: var(--framer-link-hover-text-decoration-color, var(--framer-link-current-text-decoration-color, var(--framer-link-text-decoration-color, var(--framer-text-decoration-color, initial))));
            text-decoration-thickness: var(--framer-link-hover-text-decoration-thickness, var(--framer-link-current-text-decoration-thickness, var(--framer-link-text-decoration-thickness, var(--framer-text-decoration-thickness, initial))));
            text-decoration-skip-ink: var(--framer-link-hover-text-decoration-skip-ink, var(--framer-link-current-text-decoration-skip-ink, var(--framer-link-text-decoration-skip-ink, var(--framer-text-decoration-skip-ink, initial))));
            text-underline-offset: var(--framer-link-hover-text-decoration-offset, var(--framer-link-current-text-decoration-offset, var(--framer-link-text-decoration-offset, var(--framer-text-decoration-offset, initial))));
            background-color: var(--framer-link-hover-text-background-color, var(--framer-link-current-text-background-color, var(--framer-link-text-background-color, initial)));
        }
    `,
        `
        @supports not (color: color(display-p3 1 1 1)) {
            a.framer-text[data-framer-page-link-current]:hover,
            span.framer-text[data-framer-page-link-current]:hover {
                color: ${dt([`--framer-link-hover-text-color`, `--framer-link-current-text-color`, `--framer-link-text-color`, `--framer-code-text-color`, `--framer-text-color`], `#000`)};
                background-color: ${dt([`--framer-link-hover-text-background-color`, `--framer-link-current-text-background-color`, `--framer-link-text-background-color`], `initial`)};
                text-decoration-color: ${dt([`--framer-link-hover-text-decoration-color`, `--framer-link-current-text-decoration-color`, `--framer-link-text-decoration-color`, `--framer-text-decoration-color`], `currentcolor`)};
            }
        }
    `,
        `
        code.framer-text a.framer-text[data-framer-page-link-current]:hover,
        code.framer-text span.framer-text[data-framer-page-link-current]:hover {
            color: var(--framer-link-hover-text-color, var(--framer-link-current-text-color, var(--framer-link-text-color, var(--framer-code-text-color, var(--framer-text-color, #000)))));
        }
    `,
        `
        @supports not (color: color(display-p3 1 1 1)) {
            code.framer-text a.framer-text[data-framer-page-link-current]:hover,
            code.framer-text a.framer-text[data-framer-page-link-current]:hover span.framer-text:not([data-text-fill]),
            code.framer-text span.framer-text[data-framer-page-link-current]:hover,
            code.framer-text span.framer-text[data-framer-page-link-current]:hover span.framer-text:not([data-text-fill]) {
                color: ${dt([`--framer-link-hover-text-color`, `--framer-link-current-text-color`, `--framer-link-text-color`, `--framer-code-text-color`, `--framer-text-color`], `#000`)};
                background-color: ${dt([`--framer-link-hover-text-background-color`, `--framer-link-current-text-background-color`, `--framer-link-text-background-color`], `initial`)};
            }
        }
    `,
        `
        .framer-image.framer-text {
            display: ${Ht.display};
            max-width: 100%;
            height: auto;
        }
    `,
        `
        /* A linked image gets its image style on both the link and the image; only the image draws the border and shadow. */
        a.framer-image.framer-text {
            border: none;
            box-shadow: none;
        }
    `,
        `
        .text-styles-preset-reset.framer-text {
            --framer-font-family: Inter, Inter Placeholder, sans-serif;
            --framer-font-style: normal;
            --framer-font-weight: 500;
            --framer-text-color: #000;
            --framer-font-size: 16px;
            --framer-letter-spacing: 0;
            --framer-text-transform: none;
            --framer-text-decoration: none;
            --framer-text-decoration-style: none;
            --framer-text-decoration-color: none;
            --framer-text-decoration-thickness: none;
            --framer-text-decoration-skip-ink: none;
            --framer-text-decoration-offset: none;
            --framer-line-height: 1.2em;
            --framer-text-alignment: start;
            --framer-font-open-type-features: normal;
            --framer-text-background-color: initial;
            --framer-text-background-radius: initial;
            --framer-text-background-corner-shape: initial;
            --framer-text-background-padding: initial;
        }
    `,
        `
        ol.framer-text {
            --list-style-type: decimal;
        }
    `,
        `
        ul.framer-text,
        ol.framer-text {
            padding-inline-start: 0;
            position: relative;
        }
    `,
        `
        li.framer-text {
            counter-increment: list-item;
            list-style: "";
            padding-inline-start: 2ch;
        }
    `,
        `
        ol.framer-text > li.framer-text {
            padding-inline-start: calc(calc(var(${Rt}, 1) + 1) * 1ch);
        }
    `,
        `
        ol.framer-text > li.framer-text::before {
            position: absolute;
            inset-inline-start: 0;
            content: counter(list-item, var(--list-style-type)) ".";
            font-variant-numeric: tabular-nums;
        }
    `,
        `
        ul.framer-text > li.framer-text::before {
            position: absolute;
            inset-inline-start: 0;
            content: "•";
        }
    `,
        `
        .framer-table-wrapper {
            overflow-x: auto;
        }
    `,
        `
        table.framer-text,
        .framer-table-wrapper table.framer-text {
            border-collapse: separate;
            border-spacing: 0;
            table-layout: auto;
            word-break: normal;
            width: 100%;
        }
    `,
        `
        td.framer-text,
        th.framer-text {
            min-width: 16ch;
            overflow-wrap: anywhere;
            vertical-align: top;
        }
    `,
        `
        ${ft(`.framer-text-module[data-width="fill"]`, `:first-child`)} {
            width: 100% !important;
        }
    `,
      ]),
      (Wt = `--text-truncation-display-inline-for-safari-16`),
      (Gt = `--text-truncation-display-none-for-safari-16`),
      (Kt = `--text-truncation-line-break-for-safari-16`),
      (qt = [
        `div.framer-text`,
        `p.framer-text`,
        `h1.framer-text`,
        `h2.framer-text`,
        `h3.framer-text`,
        `h4.framer-text`,
        `h5.framer-text`,
        `h6.framer-text`,
        `ol.framer-text`,
        `ul.framer-text`,
        `li.framer-text`,
        `blockquote.framer-text`,
        `.framer-text.framer-image`,
      ]),
      (Jt = `(background: -webkit-named-image(i))`),
      (Yt = `(contain-intrinsic-size: inherit)`),
      (Xt = [
        `@supports ${Jt} and (not ${Yt}) {
        /* Render block-like elements inline when text is truncated, otherwise default to user agent (revert)  */
        ${qt.join(`, `)} { display: var(${Wt}, revert) }

        /* Add a line break after each block-like element that we render inline, to resemble the block-like behavior */
        ${qt.map((e) => `${e}::after`).join(`, `)} { content: var(${Kt}); white-space: pre; }

        /* Don't render modules (e.g. videos, code-blocks), or tables when text is truncated, because often these can't be truncated and their children might be block elements */
        .framer-text.framer-text-module,
        .framer-text.framer-table-wrapper { display: var(${Gt}, revert) }

        /* Render text-fill elements inline when text is truncated, otherwise default to their default value (e.g. inline-block) */
        p.framer-text[data-text-fill] { display: var(${Wt}, ${Vt.display}) }
    }`,
      ]));
  }))();
}
function Qt(e, t, n) {
  if (h_.has(e)) return;
  let r = Promise.resolve()
    .then(t)
    .then((t) => (h_.set(e, t), t))
    .catch((t) => {
      throw (h_.delete(e), console.warn(`Failed to preload lazy module from ${n}`, t), t);
    });
  (r.catch(pt), h_.set(e, r));
}
function $t(e, t) {
  mt && (g_.set(e, t), __.has(e) && Qt(e, t, `registered loader ${e}`));
}
function en() {
  if (!mt) return;
  let e = document.querySelectorAll(`[rel="modulepreload"][data-framer-lazy]`);
  for (let t of e) {
    let e = t.getAttribute(`data-framer-lazy`),
      n = t.getAttribute(`href`);
    if (!e || !n) continue;
    let r = e.startsWith(v_),
      i = r ? e.slice(1) : e;
    if (!i) continue;
    __.add(i);
    let a = g_.get(i);
    a
      ? Qt(i, a, `registered loader ${i}`)
      : r &&
        Qt(
          i,
          () =>
            import(
              /* @vite-ignore */
              n
            ),
          n
        );
  }
}
function tn(e) {
  return typeof e == `object` && !!e && !w(e) && b_ in e;
}
function nn(e, t) {
  if (t in e) return e[t];
  throw Error(`Module does not contain export '${t}'`);
}
function rn(e, t = `default`, n) {
  n && $t(n, e);
  let r,
    i,
    a,
    o = () => {
      if (i || !n || !h_.has(n)) return;
      let e = h_.get(n);
      Ze(e) ? s(() => e) : (i = nn(e, t));
    },
    s = (e) =>
      i
        ? Promise.resolve(i)
        : ((r ||= e()
            .then((e) => {
              let n = nn(e, t);
              return ((i = n), n);
            })
            .catch((e) => {
              a = e;
            })),
          r),
    c = !1,
    l = E(function (t, r) {
      if (
        (j(() => {
          c = !0;
        }, []),
        a)
      )
        throw a;
      if ((o(), n !== void 0 && y_ !== void 0 && y_.add(n), !i)) throw s(e);
      return /* @__PURE__ */ T(i, { ref: r, ...t });
    });
  return (
    (l.preload = () => (o(), s(e))),
    (l.getStatus = () => ({ hasLoaded: i !== void 0, hasRendered: c })),
    l
  );
}
function an(e, t) {
  return Object.prototype.hasOwnProperty.call(e, t);
}
function on(e) {
  return e === null || !(S_ in e) ? !1 : typeof e.equals == `function`;
}
function sn(e, t) {
  return e === t || (e !== e && t !== t);
}
function cn(e, t) {
  let n = e.length;
  if (n !== t.length) return !1;
  for (let r = n; r-- !== 0;) if (!sn(e[r], t[r])) return !1;
  return !0;
}
function ln(e, t) {
  let n = e.length;
  if (n !== t.length) return !1;
  for (let r = n; r-- !== 0;) if (!hn(e[r], t[r], !0)) return !1;
  return !0;
}
function un(e, t) {
  if (e.size !== t.size) return !1;
  for (let [n, r] of e.entries()) if (!sn(r, t.get(n))) return !1;
  return !0;
}
function dn(e, t) {
  if (e.size !== t.size) return !1;
  for (let [n, r] of e.entries()) if (!hn(r, t.get(n), !0)) return !1;
  return !0;
}
function fn(e, t) {
  if (e.size !== t.size) return !1;
  for (let n of e.keys()) if (!t.has(n)) return !1;
  return !0;
}
function pn(e, t) {
  let n = x_(e);
  if (n.length !== x_(t).length) return !1;
  for (let r of n)
    if (!an(t, r) || (!(r === `_owner` && an(e, `$$typeof`) && e.$$typeof) && !sn(e[r], t[r])))
      return !1;
  return !0;
}
function mn(e, t) {
  let n = x_(e);
  if (n.length !== x_(t).length) return !1;
  for (let r of n)
    if (!an(t, r) || (!(r === `_owner` && an(e, `$$typeof`) && e.$$typeof) && !hn(e[r], t[r], !0)))
      return !1;
  return !0;
}
function hn(e, t, n) {
  if (e === t) return !0;
  if (!e || !t) return e !== e && t !== t;
  let r = typeof e;
  if (r !== typeof t || r !== `object`) return !1;
  let i = Array.isArray(e),
    a = Array.isArray(t);
  if (i && a) return n ? ln(e, t) : cn(e, t);
  if (i !== a) return !1;
  let o = e instanceof Map,
    s = t instanceof Map;
  if (o && s) return n ? dn(e, t) : un(e, t);
  if (o !== s) return !1;
  let c = e instanceof Set,
    l = t instanceof Set;
  if (c && l) return fn(e, t);
  if (c !== l) return !1;
  let u = e instanceof Date,
    d = t instanceof Date;
  if (u && d) return e.getTime() === t.getTime();
  if (u !== d) return !1;
  let f = e instanceof RegExp,
    p = t instanceof RegExp;
  return f && p
    ? e.toString() === t.toString()
    : f === p
      ? on(e) && on(t)
        ? e.equals(t)
        : n
          ? mn(e, t)
          : pn(e, t)
      : !1;
}
function gn(e, t, n = !0) {
  try {
    return hn(e, t, n);
  } catch (e) {
    if (e instanceof Error && /stack|recursion/iu.exec(e.message))
      return (
        console.warn(`Warning: isEqual does not handle circular references.`, e.name, e.message),
        !1
      );
    throw e;
  }
}
function _n(e) {
  return A.useCallback((t) => e[t], [e]);
}
function vn({ api: e, children: t }) {
  return /* @__PURE__ */ T(C_.Provider, { value: e, children: t });
}
function yn() {
  return A.useContext(C_);
}
function bn({ routes: e, children: t }) {
  let n = _n(e),
    r = o(() => ({ getRoute: n }), [n]);
  return /* @__PURE__ */ T(C_.Provider, { value: r, children: t });
}
function xn() {
  let e = yn(),
    t = x(w_),
    n = t?.routeId ?? e.currentRouteId,
    r = t?.routeId ? t.pathVariables : e.currentPathVariables,
    i = t?.routeId ? void 0 : e.currentCanonicalPathVariables,
    a = n ? e.getRoute?.(n) : void 0;
  return o(() => {
    if (n && a) return { ...a, id: n, pathVariables: r, canonicalPathVariables: i };
  }, [i, n, r, a]);
}
function Sn() {
  let e = xn();
  if (e) return `${e.id}-${JSON.stringify(e.pathVariables)}`;
}
function Cn(e) {
  let t = xn(),
    n = A.useRef(t);
  !gn(n.current, t) && t && ((n.current = t), e(t));
}
function wn(e) {
  let t = yn();
  if (e) return t.getRoute?.(e);
}
function Tn(e, t) {
  if (t && e) return e.elements && t in e.elements ? e.elements[t] : t;
}
function En(e) {
  let t = [`pointerdown`, `pointerup`, `keydown`, `keyup`],
    n = (e) => {
      let n = e.type;
      t.includes(n) && performance.mark(`framer-navigation-input`, { detail: { type: n } });
    };
  for (let r = 0; r < t.length; r++) document.addEventListener(t[r], n, { signal: e });
  return () => {
    for (let e = 0; e < t.length; e++) document.removeEventListener(t[e], n);
  };
}
function Dn(e, t) {
  let n = xn(),
    r = wn(t) ?? n;
  return A.useMemo(() => (r ? Tn(r, e) : e), [e, r]);
}
function On() {
  return xn()?.pathVariables;
}
function kn(e) {
  return !(!Number.isInteger(e) || e < 0 || e > A_);
}
function An(e) {
  return !(!Number.isInteger(e) || e < 0 || e > k_);
}
function jn(e) {
  return Uint8Array.fromBase64(e).buffer;
}
function Mn(e) {
  return Uint8Array.from(Buffer.from(e, `base64`)).buffer;
}
function Nn(e) {
  let t = atob(e),
    n = t.length,
    r = new Uint8Array(n);
  for (let e = 0; e < n; e++) r[e] = t.charCodeAt(e);
  return r.buffer;
}
function Pn(e, t) {
  if (!t) return e;
  let n = {};
  for (let r of Object.keys(e)) n[r] = t[r] ?? e[r];
  return n;
}
function Fn(e, t, n) {
  return In(JSON.parse(e), t, n);
}
function In(e, t, n) {
  let r = Pn(I_, n?.operations);
  if (typeof e == `number`) return s(e, !0);
  if (!Array.isArray(e) || e.length === 0) throw Error(`Invalid input`);
  let i = e,
    a = Array(i.length),
    o = null;
  function s(e, n = !1) {
    if (e === -1) return r.fromPrimitive(void 0);
    if (e === -3) return r.fromPrimitive(NaN);
    if (e === -4) return r.fromPrimitive(1 / 0);
    if (e === -5) return r.fromPrimitive(-1 / 0);
    if (e === -6) return r.fromPrimitive(-0);
    if (n || typeof e != `number`) throw Error(`Invalid input`);
    if (e in a) return a[e];
    if (e >= i.length) throw Error(`Invalid input`);
    let c = i[e];
    if (!c || typeof c != `object`) a[e] = r.fromPrimitive(c);
    else if (Array.isArray(c)) {
      if (typeof c[0] == `string`) {
        let n = c[0],
          l = t && Object.hasOwn(t, n) ? t[n] : void 0;
        if (l) {
          let t = c[1];
          if ((typeof t != `number` && (t = i.push(c[1]) - 1), Object.hasOwn(a, t)))
            return (a[e] = l(a[t]));
          if (((o ??= /* @__PURE__ */ new Set()), o.has(t)))
            throw Error(`Invalid circular reference`);
          return (o.add(t), (a[e] = l(s(t))), o.delete(t), a[e]);
        }
        switch (n) {
          case `Date`:
            a[e] = r.fromISOString(c[1]);
            break;
          case `Set`:
            let t = r.createSet();
            a[e] = t;
            for (let e = 1; e < c.length; e += 1) r.addValue(t, s(c[e]));
            break;
          case `Map`:
            let o = r.createMap();
            a[e] = o;
            for (let e = 1; e < c.length; e += 2) r.addEntry(o, s(c[e]), s(c[e + 1]));
            break;
          case `RegExp`:
            a[e] = r.fromRegExpInfo(c[1], c[2]);
            break;
          case `Object`: {
            let t = c[1];
            if (typeof i[t] == `object` && i[t][0] !== `BigInt`) throw Error(`Invalid input`);
            a[e] = r.box(s(t));
            break;
          }
          case `BigInt`:
            a[e] = r.fromPrimitive(BigInt(c[1]));
            break;
          case `null`:
            let l = r.createNullPrototypeObject();
            a[e] = l;
            for (let e = 1; e < c.length; e += 2) {
              let t = c[e];
              if (typeof t != `string`) throw Error(`Cannot parse an object with a non-string key`);
              if (t === `__proto__`)
                throw Error("Cannot parse an object with a `__proto__` property");
              r.set(l, t, s(c[e + 1]));
            }
            break;
          case `Int8Array`:
          case `Uint8Array`:
          case `Uint8ClampedArray`:
          case `Int16Array`:
          case `Uint16Array`:
          case `Float16Array`:
          case `Int32Array`:
          case `Uint32Array`:
          case `Float32Array`:
          case `Float64Array`:
          case `BigInt64Array`:
          case `BigUint64Array`:
          case `DataView`: {
            if (i[c[1]][0] !== `ArrayBuffer`) throw Error(`Invalid data`);
            let t = s(c[1]);
            a[e] = r.fromViewInfo(n, t, c[2], c[3]);
            break;
          }
          case `ArrayBuffer`: {
            let t = c[1];
            if (typeof t != `string`) throw Error(`Invalid ArrayBuffer encoding`);
            a[e] = r.fromArrayBuffer(N_(t));
            break;
          }
          case `URL`:
          case `URLSearchParams`:
          case `Temporal.Duration`:
          case `Temporal.Instant`:
          case `Temporal.PlainDate`:
          case `Temporal.PlainTime`:
          case `Temporal.PlainDateTime`:
          case `Temporal.PlainMonthDay`:
          case `Temporal.PlainYearMonth`:
          case `Temporal.ZonedDateTime`:
            a[e] = r.fromStringValue(n, c[1]);
            break;
          default:
            throw Error(`Unknown type ${n}`);
        }
      } else if (c[0] === -7) {
        let t = c[1];
        if (!An(t)) throw Error(`Invalid input`);
        let n = r.createSparseArray(t);
        a[e] = n;
        for (let e = 2; e < c.length; e += 2) {
          let i = c[e];
          if (!kn(i) || i >= t) throw Error(`Invalid input`);
          r.set(n, i, s(c[e + 1]));
        }
      } else {
        let t = r.createArray(c.length);
        a[e] = t;
        for (let e = 0; e < c.length; e += 1) {
          let n = c[e];
          n !== -2 && r.set(t, e, s(n));
        }
      }
    } else {
      let t = r.createObject();
      a[e] = t;
      for (let e of Object.keys(c)) {
        if (e === `__proto__`) throw Error("Cannot parse an object with a `__proto__` property");
        r.set(t, e, s(c[e]));
      }
    }
    return a[e];
  }
  return s(0);
}
function Ln(e, t, n = `lazy`) {
  switch ((H.__framer_events?.push([e, t, n]), e)) {
    case `published_site_click`: {
      let { trackingId: e, href: n } = t;
      e &&
        document.dispatchEvent(
          new CustomEvent(`framer:click`, { detail: { trackingId: e, href: n } })
        );
      break;
    }
    case `published_site_form_submit`: {
      let { trackingId: e } = t;
      e &&
        document.dispatchEvent(new CustomEvent(`framer:formsubmit`, { detail: { trackingId: e } }));
      break;
    }
    case `published_site_pageview`: {
      let { framerLocale: e } = t;
      document.dispatchEvent(new CustomEvent(`framer:pageview`, { detail: { framerLocale: e } }));
      break;
    }
    case `published_site_trigger_invoke`: {
      let { trackingId: e } = t;
      e &&
        document.dispatchEvent(
          new CustomEvent(`framer:triggerinvoke`, { detail: { trackingId: e } })
        );
      break;
    }
  }
}
function Rn(e) {
  return L(e) && (e === `` || L_.test(e));
}
function zn() {
  return {
    [R_.QueryCache]: /* @__PURE__ */ new Map(),
    [R_.CollectionUtilsCache]: /* @__PURE__ */ new Map(),
  };
}
function Bn() {
  if (!mt) return;
  if (z_ !== void 0) return z_;
  let e = document.getElementById(`__framer__handoverData`);
  if (e) {
    try {
      z_ = Fn(e.text) ?? zn();
    } catch (e) {
      ((z_ = zn()), console.warn(`Failed to parse handover data. Falling back to network.`, e));
    }
    return (
      _t(() => {
        (e?.remove(), (e = null));
      }),
      z_
    );
  }
}
function Vn(e, t) {
  if (
    (console.warn(
      $e(
        `Failed to resolve raw query result from DOM during hydration for: ${t}. This might make the page load slightly slower.`
      )
    ),
    Math.random() < 0.01)
  ) {
    let t = e instanceof Error && typeof e.stack == `string` ? e.stack : null;
    Ln(`published_site_load_error`, { message: String(e), stack: t });
  }
}
function Hn(e, t) {
  let n = Bn();
  return n ? n[e].has(t) : !1;
}
function Un(e, t) {
  let n = Bn();
  if (!n) return;
  let r = n[e];
  if (!r.has(t)) return;
  let i = r.get(t);
  return (r.delete(t), i);
}
function Wn(e) {
  return e?.id ?? `default`;
}
function Gn(e, t, n, r) {
  return `${e}|${t}|${n}|${r}`;
}
function Kn(e) {
  return (t) => {
    if (!e) return;
    let n = e[t];
    if (!n) return;
    if (U_.has(n)) return U_.get(n);
    let r = new G_(n, t);
    return (U_.set(n, r), r);
  };
}
function qn({ children: e, collectionUtils: t }) {
  let n = o(() => ({ get: Kn(t) }), [t]);
  return /* @__PURE__ */ T(W_.Provider, { value: n, children: e });
}
function Jn() {
  return x(W_);
}
function Yn(e) {
  return new Promise((t) => {
    setTimeout(t, e);
  });
}
function Xn() {
  return u === void 0 ? void 0 : u;
}
function Zn() {
  let e = Xn();
  return e ? K_.test(e.platform) : !1;
}
function Qn() {
  let e = Xn();
  return e
    ? q_.test(e.platform)
      ? !0
      : J_.test(e.platform) && e.maxTouchPoints != null && e.maxTouchPoints > 2
    : !1;
}
function $n() {
  return Zn() || Qn();
}
function er() {
  let e = Xn();
  return e ? Y_.test(e.userAgent) : !1;
}
function tr() {
  let e = Xn();
  return e ? X_.test(e.userAgent) && Z_.test(e.vendor) && !er() : !1;
}
function nr() {
  let e = Xn();
  return e ? Q_.test(e.userAgent) && $_.test(e.vendor) : !1;
}
function rr() {
  let e = Xn();
  return e ? ev.test(e.userAgent) : !1;
}
function ir() {
  return typeof document == `object`;
}
function ar() {
  let e = Xn();
  if (!e) return -1;
  let t = tv.exec(e.userAgent);
  return t?.[1] ? parseFloat(t[1]) : -1;
}
function or() {
  let e = Xn();
  return e ? nv.test(e.userAgent) : !1;
}
function sr() {
  return !1;
}
function cr() {
  let e = Xn();
  return e && rv.test(e.userAgent) ? `tablet` : e && iv.test(e.userAgent) ? `phone` : `desktop`;
}
function lr() {
  return cr() === `desktop`;
}
function ur(e) {
  return $n() ? e.metaKey : e.ctrlKey;
}
function dr() {}
async function fr() {}
function pr(e) {
  return typeof e == `function` ? e() : e;
}
function mr(e, t) {
  return cv[e] > cv[t];
}
function hr() {
  if (typeof scheduler < `u`) return scheduler;
}
function gr(e, t) {
  let n = e?.priority,
    r = hr();
  return n === `background`
    ? (t?.() ?? Yn(1))
    : r?.yield
      ? r.yield(e).catch(dr)
      : r?.postTask
        ? r.postTask(dr, e).catch(dr)
        : t
          ? t()
          : n === `user-blocking`
            ? lv
            : Yn(0);
}
function _r(e, t, n) {
  let r = -1 / 0,
    i,
    a = /* @__PURE__ */ new Set();
  function o() {
    for (let e of a) e();
    a.clear();
  }
  function s() {
    return document.hidden ? (o(), !0) : !1;
  }
  function c() {
    ir() && (document.addEventListener(`visibilitychange`, s), M.addEventListener(`pagehide`, o));
  }
  function l(n) {
    return new Promise((r) => {
      (setTimeout(r, uv),
        e(() => {
          gr(n, t).then(r);
        }));
    });
  }
  function u(e) {
    return ir()
      ? new Promise((t) => {
          let n = !0,
            r = () => {
              n && ((n = !1), a.delete(r), t());
            };
          (a.add(r), s() || c(), e.then(r, r));
        })
      : e;
  }
  function d(e, n) {
    let { continueAfter: r, ensureContinueBeforeUnload: i, ...a } = e,
      o = (n ?? r === `paint`) ? l(a) : gr(a, t);
    return i ? u(o) : o;
  }
  function f(e, t, n) {
    n && e.pendingPaintYieldCount++;
    let a = d(t, n),
      o = t.signal,
      s = !0,
      c = (t) => {
        s &&
          ((s = !1),
          o?.removeEventListener(`abort`, l),
          t && (r = performance.now()),
          n && e.pendingPaintYieldCount--,
          i === e && e.pendingPaintYieldCount === 0 && (i = void 0));
      },
      l = () => c(!1);
    return (
      o?.aborted ? l() : o?.addEventListener(`abort`, l, { once: !0 }),
      a.then(
        () => c(!0),
        () => c(!0)
      ),
      a
    );
  }
  function p(e, t) {
    let a = i;
    if (!a) {
      let n = performance.now(),
        o = t ?? (e.priority === `user-blocking` ? av : ov),
        s = ir() && document.hidden ? sv : o;
      if (n - r < s) return;
      ((a = { pendingPaintYieldCount: 0 }), (i = a));
    }
    let o = e.continueAfter === `paint` && (a.pendingPaintYieldCount > 0 || n?.() !== !1);
    return f(a, e, o);
  }
  function m(e) {
    let { batch: n, batchDuration: r, ...i } = e ?? {};
    return !ir() && !t ? (n ? void 0 : lv) : n ? p(i, r) : d(i);
  }
  return m;
}
function vr(e, t = !1) {
  let n = ``;
  if (M !== void 0) {
    if (t) n = M.location.search;
    else {
      let e = M.history?.state?.queryParamBackAnchorSearch;
      n = e === void 0 ? M.location.search : e === `` ? `` : `?${e}`;
    }
  }
  return n ? yr(n, e) : e;
}
function yr(e, t) {
  let n = t.indexOf(`#`),
    r = n === -1 ? t : t.substring(0, n),
    i = n === -1 ? `` : t.substring(n),
    a = r.indexOf(`?`),
    o = a === -1 ? r : r.substring(0, a),
    s = a === -1 ? `` : r.substring(a),
    c = new URLSearchParams(s),
    l = new URLSearchParams(e);
  for (let [e, t] of l) c.has(e) || (e !== pv && c.append(e, t));
  let u = c.toString();
  return u === `` ? r + i : o + `?` + u + i;
}
async function br(e, t, n, r, i, a, o) {
  let s = e,
    c = !1,
    l = { ...a },
    u = Array.from(s.matchAll(mv)),
    d = await Promise.all(
      u.map(async (e) => {
        let s = e?.[0],
          u = e?.[1];
        if (!s || !u) throw Error(`Failed to replace path variables: unexpected regex match group`);
        let d = a[u];
        if (!d || !L(d)) throw Error(`No slug found for path variable ${u}`);
        let f = o?.get(i);
        if (!f || !t) return d;
        let p = f.getRecordIdBySlug(d, t),
          m = Ze(p) ? await p : p;
        if (!m) return d;
        let h = f.getSlugByRecordId(m, n),
          g = Ze(h) ? await h : h;
        if (!g) {
          c = !0;
          let e = f.getSlugByRecordId(m, r),
            t = Ze(e) ? await e : e;
          return (t && (l[u] = t), t ?? d);
        }
        return ((l[u] = g), g);
      })
    ),
    f = 0,
    p = ``,
    m = !1;
  for (let e = 0; e < u.length; e++) {
    let t = u[e],
      n = d[e];
    t &&
      n &&
      ((p += s.substring(f, t.index)),
      (f = (t.index ?? 0) + (t[0]?.length ?? 0)),
      (p += d[e]),
      (m = !0));
  }
  return (
    m && ((p += s.substring(f)), (s = p)),
    { path: s, pathVariables: l, isMissingInLocale: c }
  );
}
function xr(e, t) {
  return t ? `/${t}${e}` : e;
}
async function Sr({
  currentLocale: e,
  nextLocale: t,
  defaultLocale: n,
  route: r,
  pathVariables: i,
  collectionUtils: a,
  preserveQueryParams: o,
}) {
  let { path: s, pathLocalized: c } = r,
    l = c?.[t.id] ?? s,
    u = { path: l, pathVariables: i, isMissingInLocale: !1 };
  if (!l) return u;
  if (i && r.collectionId)
    try {
      u = await br(l, e, t, n, r.collectionId, i, a);
    } catch {}
  return (
    u.path !== void 0 && (u.path = xr(u.path, t.slug)),
    o && u.path && (u.path = vr(u.path, !0)),
    u
  );
}
async function Cr({ activeLocale: e, collectionUtils: t, currentRoute: n, pathVariables: r }) {
  let i = n?.collectionId;
  if (!i) return;
  let a = t?.get(i);
  if (!a || !r || !n?.path) return;
  let o = Array.from(n.path.matchAll(mv)).at(-1)?.[1];
  if (!o) return;
  let s = r[o];
  if (L(s)) return a.getRecordIdBySlug(s, e ?? void 0);
}
async function wr({ activeLocale: e, collectionUtils: t, currentRoute: n, pathVariables: r }) {
  if (!e || e.id === "default") return;
  let i = n?.collectionId;
  if (!i) return;
  let a = t?.get(i);
  if (!a?.getContentLocaleIdByRecordId) return;
  let o = await Cr({ activeLocale: e, collectionUtils: t, currentRoute: n, pathVariables: r });
  if (o) return a.getContentLocaleIdByRecordId(o, e);
}
async function Tr({
  activeLocale: e,
  defaultLocale: t,
  collectionUtilsCache: n,
  locales: r,
  pathVariables: i,
  route: a,
  routeId: o,
}) {
  if (!e || !a) return {};
  let s =
      (await wr({ activeLocale: e, collectionUtils: n, currentRoute: a, pathVariables: i })) ??
      a.canonicalLocaleIdByLocaleId?.[e.id],
    c = s ? r.find(({ id: e }) => e === s) : void 0;
  if (!c || c.id === e.id) return { contentLocaleId: s };
  let { pathVariables: l } = await Sr({
    currentLocale: e,
    nextLocale: c,
    defaultLocale: t,
    route: a,
    routeId: o,
    pathVariables: i,
    collectionUtils: n,
    preserveQueryParams: !1,
  });
  return gn(l ?? {}, i ?? {}, !1)
    ? { contentLocaleId: s }
    : { contentLocaleId: s, canonicalPathVariables: l };
}
function Er() {
  return A.useContext(_v);
}
function Dr() {
  return Er().activeLocale?.code ?? `en-US`;
}
function Or() {
  return A.useContext(vv);
}
function kr() {
  let e = Jn(),
    { getRoute: t } = yn(),
    { activeLocale: n, locales: r } = Er();
  return S(
    (i, a, o) => {
      if (!i || !t) return;
      let s = t(i),
        { pathVariables: c } = a;
      return jr(
        s,
        {
          routeId: i,
          pathVariables: c,
          locale: a.locale ?? n ?? void 0,
          locales: r,
          collectionUtils: e,
        },
        o
      );
    },
    [t, e, n, r]
  );
}
function Ar(e, t = !0) {
  let n = kr();
  j(() => {
    if (t && yv) for (let t of e) n(t, {});
  }, [e, t, n]);
}
async function jr(e, t, n = {}) {
  if (!yv || !e) return;
  let { priority: r = `background`, yieldBeforePreload: i = !0, shouldLoadRouteData: a = !0 } = n,
    o = e.page;
  if (!o || !tn(o)) return;
  let s = a && !!t;
  if (!o.getStatus().hasLoaded || s) {
    i && (await fv({ priority: r }));
    try {
      let n = await o.preload();
      s && t && n && (await Mr(n, e, t, r));
    } catch {}
  }
}
async function Mr(e, t, n, r) {
  let i = e.loader;
  if (!i?.load) return;
  let { canonicalPathVariables: a } = await Tr({
      activeLocale: n.locale ?? null,
      defaultLocale: n.locales?.find((e) => e.id === E_),
      collectionUtilsCache: n.collectionUtils,
      locales: n.locales ?? [],
      pathVariables: n.pathVariables,
      route: t,
      routeId: n.routeId,
    }),
    o = {
      signal: n.signal ?? new AbortController().signal,
      pathVariables: n.pathVariables ?? {},
      canonicalPathVariables: a,
      routeId: n.routeId,
      locale: n.locale,
      priority: r,
      collectionUtils: n.collectionUtils,
    };
  try {
    await i.load({}, o);
  } catch {}
}
function Nr() {
  if (bv) return;
  bv = !0;
  let e = !1,
    t = () => {
      e = !0;
    };
  (M.addEventListener(`popstate`, t, { once: !0 }),
    queueMicrotask(() => {
      if ((M.removeEventListener(`popstate`, t), e)) {
        let e = `Popstate called synchronously during pushState(). Please report this to the Framer team.`;
        (console.error(e), Ln(`published_site_load_recoverable_error`, { message: e }));
      }
    }));
}
function Pr({ children: e, value: t }) {
  return /* @__PURE__ */ T(xv.Provider, { value: t, children: e });
}
function Fr() {
  return A.useContext(xv);
}
function Ir(e, t, { global: n, routes: r }) {
  return r[e]?.[t] || n;
}
function Lr(e) {
  let t = Sv,
    n = e.next(0),
    r = [n.value];
  for (; !n.done && t < Cv;) ((n = e.next(t)), r.push(n.value), (t += Sv));
  return (
    r.length === 1 && r.push(n.value),
    { easing: `linear(${r.join(`,`)})`, duration: t - Sv }
  );
}
function Rr(e) {
  return [parseFloat(e), e.endsWith(`px`) ? `px` : `%`];
}
function zr(e) {
  let { innerWidth: t, innerHeight: n } = M,
    [r, i] = Rr(e.x),
    [a, o] = Rr(e.y);
  return { x: i === `px` ? r : (r / 100) * t, y: o === `px` ? a : (a / 100) * n };
}
function Br(e) {
  let [t, n] = Rr(e);
  return n === `px` ? `calc(100% - ${t}px)` : `${100 - t}%`;
}
function Vr(e) {
  let { x: t, y: n } = zr(e);
  return Math.hypot(Math.max(t, M.innerWidth - t), Math.max(n, M.innerHeight - n));
}
function Hr(e, t, n, r) {
  let i = `
      opacity: ${e.opacity};
      transform: translate(${e.x}, ${e.y}) scale(${e.scale}) rotateX(${e.rotateX}deg) rotateY(${e.rotateY}deg) rotateZ(${e.rotate}deg);
    `;
  return (e.mask && (i += r?.makeKeyframe?.(e.mask, t, n) || ``), i);
}
function Ur(e) {
  return e ? Ev[e] : void 0;
}
function Wr(e, { transition: t, ...n }) {
  let r = `view-transition-` + e,
    i = { duration: `0s`, easing: `linear` };
  if (t.type === `tween`)
    ((i.duration = t.duration + `s`), (i.easing = `cubic-bezier(${t.ease.join(`,`)})`));
  else if (Gr(t)) {
    let { easing: e, duration: n } = Lr(
      de({ keyframes: [0, 1], ...Kr(t), restDelta: 0.001, restSpeed: 1e-4 })
    );
    ((i.duration = n + `ms`), (i.easing = e));
  }
  let a = Ur(n?.mask?.type),
    o = Hr(n, `start`, e, a),
    s = Hr({ ...Dv, mask: n.mask }, `end`, e, a);
  return (
    e === `exit` && ([o, s] = [s, o]),
    `
        ${n.mask && a?.makePropertyRules ? a.makePropertyRules(n.mask) : ``}

        @keyframes ${r} {
            0% {
                ${o}
            }

            100% {
                ${s}
            }
        }

        ::view-transition-${e === `enter` ? `new` : `old`}(root) {
            animation-name: ${r};
            animation-duration: ${i.duration};
            animation-delay: ${t.delay}s;
            animation-timing-function: ${i.easing};
            animation-fill-mode: both;
            ${n.mask && a?.makeStyles ? a.makeStyles(n.mask, e) : ``}
        }
    `
  );
}
function Gr(e) {
  return e.type === `spring`;
}
function Kr(e) {
  return e.durationBasedSpring
    ? { duration: e.duration * 1e3, bounce: e.bounce }
    : { stiffness: e.stiffness, damping: e.damping, mass: e.mass };
}
function qr({ exit: e = kv, enter: t }) {
  let n = document.createElement(`style`);
  n.id = Ov;
  let r = `
        @media (prefers-reduced-motion) {
            ::view-transition-group(*),
            ::view-transition-old(*),
            ::view-transition-new(*) {
                animation: none !important;
            }
        }
    `;
  ((e.mask || t.mask || e.opacity || t.opacity || e.transition.delay || t.transition.delay) &&
    (r += `
            ::view-transition-old(*),
            ::view-transition-new(*) {
                mix-blend-mode: normal;
            }
        `),
    (r += `
        ::view-transition-old(*),
        ::view-transition-new(*) {
            backface-visibility: hidden;
        }
    `),
    (r += Wr(`exit`, e)),
    (r += Wr(`enter`, t)),
    (n.textContent = r),
    document.head.appendChild(n));
}
function Jr() {
  _t(() => {
    I.render(() => {
      performance.mark(`framer-vt-remove`);
      let e = document.getElementById(Ov);
      e && document.head.removeChild(e);
    });
  });
}
function Yr() {
  return !!document.startViewTransition;
}
function Xr(e) {
  return new Promise((t) => {
    I.render(() => {
      (performance.mark(`framer-vt-style`), qr(e), t());
    });
  });
}
async function Zr(e, t, n) {
  if (!Yr()) {
    e();
    return;
  }
  if ((await Xr(t), n?.aborted)) return;
  performance.mark(`framer-vt`);
  let r = document.startViewTransition(async () => {
    (performance.mark(`framer-vt-freeze`),
      !n?.aborted && (n?.addEventListener(`abort`, () => r.skipTransition()), await e()));
  });
  return (
    r.updateCallbackDone
      .then(() => {
        performance.mark(`framer-vt-unfreeze`);
      })
      .catch(Av),
    Promise.all([r.ready, r.finished])
      .then(() => {
        (performance.mark(`framer-vt-finished`), Jr());
      })
      .catch(Av),
    r
  );
}
function Qr() {
  let e = Fr(),
    t = h(void 0);
  return (
    j(() => {
      t.current &&= (t.current(), void 0);
    }),
    S(
      (n, r, i, a) => {
        let o = Ir(n, r, e);
        if (o) {
          let e = new Promise((e) => {
            t.current = e;
          });
          return Zr(
            async () => {
              (i(), await e);
            },
            o,
            a
          );
        }
        i();
      },
      [e]
    )
  );
}
function $r(e, t) {
  _t(() => {
    let n = document.querySelector(`link[rel='canonical']`);
    if (!n) return;
    let r = new URL(e, t);
    ((r.search = ``), n.setAttribute(`href`, r.toString()));
  });
}
function ei(e, t) {
  _t(() => {
    let n = document.querySelector(`link[rel='canonical'][data-framer-generated-canonical]`);
    if (
      !e ||
      document.querySelector(`link[rel='canonical']:not([data-framer-generated-canonical])`)
    ) {
      n?.remove();
      return;
    }
    let r = new URL(e, t ?? document.baseURI);
    ((r.search = ``), (r.hash = ``));
    let i = n ?? document.createElement(`link`);
    (i.setAttribute(`rel`, `canonical`),
      i.setAttribute(`data-framer-generated-canonical`, ``),
      i.setAttribute(`href`, r.toString()),
      document.head.append(i));
  });
}
function ti(e) {
  _t(() => {
    let t = Array.from(
      document.querySelectorAll(`link[rel='alternate'][hreflang][data-framer-generated-hreflang]`)
    );
    if (document.querySelector(`link[rel='canonical']:not([data-framer-generated-canonical])`)) {
      for (let e of t) e.remove();
      return;
    }
    let n = /* @__PURE__ */ new Map();
    for (let e of t) {
      let t = e.getAttribute(`hreflang`);
      t && n.set(t, e);
    }
    let r = /* @__PURE__ */ new Set();
    for (let { href: t, hrefLang: i } of e) {
      r.add(i);
      let e = n.get(i) ?? document.createElement(`link`);
      (e.setAttribute(`rel`, `alternate`),
        e.setAttribute(`data-framer-generated-hreflang`, ``),
        e.setAttribute(`href`, t),
        e.setAttribute(`hreflang`, i),
        document.head.append(e));
    }
    for (let e of t) {
      let t = e.getAttribute(`hreflang`);
      (!t || !r.has(t)) && e.remove();
    }
  });
}
//! Credit to Astro | MIT License
function ni(e, n, r, i = t) {
  i(() => {
    let t = async (e) => (await fv({ ...r, continueAfter: `paint` }), e()),
      n = t(e);
    return () => {
      (async () => {
        let e = await n;
        e && t(e);
      })();
    };
  }, n);
}
function ri(e) {
  let t = h(/* @__PURE__ */ new Set());
  return (
    ni(
      () => {
        for (let e of t.current) e();
        t.current.clear();
      },
      void 0,
      { priority: `user-blocking` }
    ),
    S(
      (n) => {
        let r,
          i = new Promise((e) => {
            ((r = e), t.current.add(e));
          });
        if (!e) return { promise: i, measureDetail: n, ignore: null };
        let a = `${e}-start`,
          o = `${e}-end`,
          s = !1;
        return (
          performance.mark(a),
          i
            .finally(() => {
              s || (performance.mark(o), performance.measure(e, { start: a, end: o, detail: n }));
            })
            .catch((e) => {
              console.error(e);
            }),
          {
            promise: i,
            measureDetail: n,
            ignore: () => {
              ((s = !0), r && (t.current.delete(r), r()));
            },
          }
        );
      },
      [e]
    )
  );
}
function ii(e) {
  return z(e) && `routeId` in e;
}
function ai(e = M.history.state) {
  return ii(e) ? e : void 0;
}
function oi(e) {
  return e?.entryId;
}
function si(e) {
  Nv = e;
}
function ci() {
  return Nv;
}
function li() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
}
function ui(e, t) {
  return di(e, oi(e) ?? oi(t));
}
function di(e, t = li()) {
  return { ...e, entryId: t };
}
function fi(e, t) {
  (performance.mark(`framer-history-replace`), si(ui(e, ai())), t && $r(t, M.location.href));
  let n =
    !t || t === M.location.href
      ? M.History.prototype.replaceState.bind(M.history)
      : M.history.replaceState.bind(M.history);
  try {
    n(Nv, ``, t);
  } catch {}
}
function pi(e) {
  (performance.mark(`framer-history-replace`),
    si(di(e)),
    History.prototype.replaceState.call(M.history, Nv, ``, void 0));
}
function mi(e, t) {
  (performance.mark(`framer-history-push`), si(di(e)), $r(t, M.location.href), Nr());
  try {
    M.history.pushState(Nv, ``, t);
  } catch {}
}
function hi({
  disabled: e,
  routeId: n,
  initialPathVariables: r,
  initialLocaleId: i,
  initialContentLocaleId: a,
  initialCanonicalPathVariables: o,
}) {
  t(() => {
    if (e) return;
    performance.mark(`framer-history-set-initial-state`);
    let t = M.location.hash ? M.location.hash.slice(1) : void 0;
    fi({
      ...ai(),
      routeId: n,
      hash: t,
      pathVariables: r,
      localeId: i,
      contentLocaleId: a,
      canonicalPathVariables: o,
    });
  }, []);
}
function gi(e, t, n) {
  let r = Qr(),
    i = ri(`framer-route-change`),
    { onHistoryTraversal: a, usesCustomScrollRestoration: o } = e,
    s = o ? `manual` : `after-transition`,
    c = h(void 0),
    l = S(() => {
      (c.current?.resolve(), (c.current = void 0));
    }, []),
    u = S(
      async ({ state: e }) => {
        if (!ii(e)) return;
        let o = i({ popstate: !0 }),
          c = En();
        (o.promise.finally(c), oi(ci()) !== (oi(e) ?? oi(ai())) && a(), si(e));
        let {
            routeId: u,
            hash: d,
            pathVariables: f,
            localeId: p,
            contentLocaleId: m,
            canonicalPathVariables: h,
          } = e,
          g = L(d) ? d : M.location.hash ? M.location.hash.slice(1) : void 0,
          _ = !1,
          v = () => {
            _ ||=
              (n(
                u,
                L(p) ? p : void 0,
                g,
                M.location.pathname + M.location.search + M.location.hash,
                z(f) ? f : void 0,
                m,
                h,
                !0,
                o,
                !1
              ),
              !0);
          },
          y = s === `after-transition`;
        (await Promise.resolve(r(t.current, u, v))
          .then((e) => e?.updateCallbackDone)
          .catch(v)
          .finally(() => {
            y || l();
          }),
          await o.promise,
          y && l(),
          await M.navigation?.transition?.finished.catch(pt),
          Mv(),
          $r(M.location.href));
      },
      [t, i, a, l, n, r, s]
    ),
    d = S(
      (e) => {
        if (e.navigationType !== `traverse` || !e.canIntercept) return;
        let t = e.destination?.getState();
        ii(t) &&
          e.intercept({
            async handler() {
              (await new Promise((e, t) => {
                c.current = { resolve: e, reject: t };
              }),
                (c.current = void 0));
            },
            scroll: s,
          });
      },
      [s]
    );
  j(
    () => (
      M.addEventListener(`popstate`, u),
      Pv && M.navigation.addEventListener(`navigate`, d),
      () => {
        (M.removeEventListener(`popstate`, u),
          Pv && M.navigation.removeEventListener(`navigate`, d));
      }
    ),
    [u, d]
  );
}
async function _i(e) {
  return (
    (await fetch(e, { method: `HEAD`, redirect: `manual` })).type === `opaqueredirect` &&
    ((M.location.href = M.location.origin + e), !0)
  );
}
function vi() {
  let e = Jn();
  return S((t) => yi({ ...t, collectionUtils: e }), [e]);
}
async function yi({ sitePrefix: e, ...t }) {
  let n = await Sr(t);
  if (n) {
    try {
      localStorage.preferredLocale = t.nextLocale.code;
    } catch {}
    try {
      if (!L(n.path)) throw Error(`Expected result.path to be a string`);
      if (
        (n.isMissingInLocale ||
          (t.route.includedLocales && !t.route.includedLocales.includes(t.nextLocale.id))) &&
        (await _i(e + n.path))
      )
        return;
    } catch {}
    return n;
  }
}
function bi(e) {
  let t = h(Promise.resolve()),
    n = h(),
    r = S(
      (r) => {
        if (r.navigationType === `traverse` || !r.canIntercept) return;
        let i = n.current;
        (i?.signal.addEventListener(`abort`, () => {
          i.abort(`user aborted`);
        }),
          r.intercept({ handler: () => t.current, scroll: e ? `manual` : `after-transition` }));
      },
      [e]
    );
  return S(
    (e, i, a) => {
      Pv
        ? ((t.current = e),
          (n.current = i),
          M.navigation.addEventListener(`navigate`, r),
          a?.(),
          e.finally(() => {
            t.current === e &&
              ((n.current = void 0), M.navigation.removeEventListener(`navigate`, r));
          }))
        : a?.();
    },
    [r]
  );
}
function xi(e) {
  let t = 0,
    n = e.length;
  for (; t < n && e[t] === `-`;) t++;
  for (; n > t && e[n - 1] === `-`;) n--;
  return e.slice(t, n);
}
function Si(e) {
  return xi(e.trim().toLowerCase().replace(Fv, `-`));
}
function Ci({ children: e, value: t }) {
  return /* @__PURE__ */ T(Lv.Provider, { value: t, children: e });
}
function wi() {
  return x(Lv);
}
function Ti(e, t) {
  let n = p(() => ({ inputs: t, result: e() }))[0],
    r = h(!0),
    i = h(n),
    a =
      r.current || (t && i.current.inputs && gn(t, i.current.inputs, !1))
        ? i.current
        : { inputs: t, result: e() };
  return (
    j(() => {
      ((r.current = !1), (i.current = a));
    }, [a]),
    a.result
  );
}
function Ei(e, t) {
  return Ti(() => e, t);
}
function Di() {
  return M.location.search;
}
function Oi() {
  return ``;
}
function ki(e) {
  return (
    zv.add(e),
    M.addEventListener(`popstate`, e),
    () => {
      (zv.delete(e), M.removeEventListener(`popstate`, e));
    }
  );
}
function Ai() {
  for (let e of zv) e();
}
function ji({ children: e, routerRenderKey: t, currentRouteId: n, isNavigationCommitPending: r }) {
  let i = wi() === `preview`,
    [a, o] = p({ routeId: n, search: `` });
  a.routeId !== n && o({ routeId: n, search: `` });
  let s = a.search,
    u = h(t);
  Rv(() => {
    u.current = t;
  }, [t]);
  let d = c(ki, Di, Oi),
    f = k(d),
    m = t !== k(t),
    g = i ? s : m ? d : f,
    _ = S(
      async (e) => {
        if (i) {
          l(() => {
            o((t) =>
              t.routeId === n
                ? { routeId: n, search: e(new URLSearchParams(t.search)).toString() }
                : t
            );
          });
          return;
        }
        let a = r(),
          s = t;
        if ((await fv({ continueAfter: `paint` }), a || r() || u.current !== s)) return;
        let c = ai();
        if (!c) return;
        let d = new URL(M.location.href),
          f = e(d.searchParams).toString();
        d.search = f;
        let p = c.queryParamBackAnchorSearch,
          m = M.location.search.slice(1),
          h = p === void 0 && f !== m,
          g = p !== void 0 && f === p,
          _ = { ...c, queryParamBackAnchorSearch: g ? void 0 : (p ?? (h ? m : void 0)) },
          v = d.toString();
        (h || g ? mi(_, v) : fi(_, v), Ai());
      },
      [n, r, i, t]
    ),
    v = Ti(() => ({ urlSearchParams: new URLSearchParams(g), replaceSearchParams: _ }), [g, _]);
  return /* @__PURE__ */ T(Bv.Provider, { value: v, children: e });
}
function Mi(e, t) {
  if (!e.startsWith(`/`) || !t.startsWith(`/`))
    throw Error(`from/to paths are expected to be absolute`);
  let [n] = Ni(e),
    [r, i] = Ni(t),
    a = Pi(n, r);
  return (
    a === `` && (a = `.`),
    !a.startsWith(`.`) && !a.startsWith(`/`) && (a = `./` + a),
    a + `/` + i
  );
}
function Ni(e) {
  let t = e.lastIndexOf(`/`);
  return [e.substring(0, t + 1), e.substring(t + 1)];
}
function Pi(e, t) {
  if (e === t || ((e = `/` + Fi(e)), (t = `/` + Fi(t)), e === t)) return ``;
  let n = e.length,
    r = n - 1,
    i = t.length - 1,
    a = r < i ? r : i,
    o = -1,
    s = 0;
  for (; s < a; s++) {
    let n = Uv(e, 1 + s);
    if (n !== Uv(t, 1 + s)) break;
    n === Hv && (o = s);
  }
  if (s === a) {
    if (i > a) {
      if (Uv(t, 1 + s) === Hv) return Gv(t, 1 + s + 1);
      if (s === 0) return Gv(t, 1 + s);
    } else r > a && (Uv(e, 1 + s) === Hv ? (o = s) : s === 0 && (o = 0));
  }
  let c = ``;
  for (s = 1 + o + 1; s <= n; ++s)
    (s === n || Uv(e, s) === Hv) && (c += c.length === 0 ? `..` : `/..`);
  return `${c}${Gv(t, 1 + o)}`;
}
function Fi(e) {
  let t = ``,
    n = 0,
    r = -1,
    i = 0,
    a = 0;
  for (let o = 0; o <= e.length; ++o) {
    if (o < e.length) a = Uv(e, o);
    else if (qv(a)) break;
    else a = Hv;
    if (qv(a)) {
      if (r !== o - 1 && i !== 1) {
        if (i === 2) {
          if (t.length < 2 || n !== 2 || Uv(t, t.length - 1) !== Vv || Uv(t, t.length - 2) !== Vv) {
            if (t.length > 2) {
              let e = Wv(t, Kv);
              (e === -1 ? ((t = ``), (n = 0)) : ((t = Gv(t, 0, e)), (n = t.length - 1 - Wv(t, Kv))),
                (r = o),
                (i = 0));
              continue;
            }
            if (t.length !== 0) {
              ((t = ``), (n = 0), (r = o), (i = 0));
              continue;
            }
          }
        } else
          (t.length > 0 ? (t += `${Kv}${Gv(e, r + 1, o)}`) : (t = Gv(e, r + 1, o)),
            (n = o - r - 1));
      }
      ((r = o), (i = 0));
    } else a === Vv && i !== -1 ? ++i : (i = -1);
  }
  return t;
}
function Ii(e) {
  if (!e) return ``;
  let t;
  try {
    t = new URL(e);
  } catch {
    return ``;
  }
  return t.pathname === `/` || M.location.origin !== t.origin
    ? ``
    : t.pathname.endsWith(`/`)
      ? t.pathname.slice(0, -1)
      : t.pathname;
}
function Li(e, t) {
  let n = e.replace(mv, (e, n) => t[n] ?? e);
  if (!n.includes(`:`)) return n;
}
function Ri(e, t, n) {
  let r = Object.assign({}, t.elements, n);
  if (e.startsWith(`:`)) {
    let n = e.slice(1),
      i = t.elementPatterns?.[n];
    if (i) return Li(i, r);
  }
  if (e.includes(`:`)) return Li(e, r);
  let i = t.elements?.[e];
  return i ? Li(i, r) : e;
}
function zi(
  e,
  {
    currentRoutePath: t,
    currentRoutePathLocalized: n,
    currentPathVariables: r,
    hash: i,
    pathVariables: a,
    hashVariables: o,
    relative: s = !0,
    preserveQueryParams: c,
    onlyHash: l = !1,
    siteCanonicalURL: u,
    localeId: d,
    localeSlug: f,
  }
) {
  let p;
  if ((i && e && (p = Ri(i, e, o)), l)) return p ?? ``;
  let m = t ?? `/`;
  (n && d && (m = n[d] ?? m), r && (m = m.replace(mv, (e, t) => String(r[t] || e))));
  let h = (d ? e?.pathLocalized?.[d] : void 0) ?? e?.path ?? `/`;
  a && (h = h.replace(mv, (e, t) => String(a[t] || e)));
  let g = !!(m === h && p),
    _ = !g && a !== void 0 && t !== void 0 && e?.path !== void 0 && t === e.path && m !== h;
  if (s) {
    if (Jv.has(m) && M !== void 0) {
      let e = Ii(u);
      h = Mi(M.location.pathname, e + h);
    } else h = Mi(m, h);
  } else h = xr(h, f);
  let v = g || _;
  return ((c || v) && (h = vr(h, v)), p && (h = `${h}#${p}`), h);
}
function Bi(e, t) {
  let n = document.currentScript?.parentElement;
  n &&
    n.addEventListener(`submit`, (r) => {
      n.hasAttribute(e) || (r.preventDefault(), n.setAttribute(t, ``));
    });
}
function Vi() {
  return `(${Bi.toString()})("${Zv}","${Qv}")`;
}
function Hi(e, t) {
  j(() => {
    let n = e.current;
    if (!n || (n.setAttribute(Zv, ``), !n.hasAttribute(Qv))) return;
    n.removeAttribute(Qv);
    let r = !1;
    return (
      queueMicrotask(() => {
        r || (n.reportValidity() && t(n));
      }),
      () => {
        r = !0;
      }
    );
  }, []);
}
function Ui() {
  let e = new Event(`change`, { bubbles: !0 });
  return ((e[Yv] = 1), e);
}
function Wi() {
  let e = new MouseEvent(`click`, { bubbles: !0 });
  return ((e[Yv] = 1), e);
}
function Gi(e) {
  return e instanceof HTMLInputElement && (e.type === `checkbox` || e.type === `radio`)
    ? `checked`
    : `value`;
}
function Ki(e) {
  return Yv in e && e[Yv] === 1;
}
function qi(e) {
  return Xv in e.nativeEvent && e.nativeEvent[Xv] === 1;
}
function Ji(e) {
  let t = h(!1),
    n = h(null),
    r = c(vt, bt, $v);
  return (
    j(() => {
      if (!r) return;
      let i = n.current;
      if (t.current || !i) return;
      t.current = !0;
      let a = Gi(i),
        o = i[a];
      if (o === (a === `checked` ? !!e : e)) return;
      if (i.type === `radio` && o === !0) {
        ((i.checked = !1), i.dispatchEvent(Wi()));
        return;
      }
      if (a === `checked`) {
        let e = Wi();
        ((e[Xv] = 1), i.dispatchEvent(e), i.dispatchEvent(Wi()));
        return;
      }
      if (i.nodeName === `SELECT`) {
        i.dispatchEvent(Ui());
        return;
      }
      let s = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(i), a)?.set;
      if (!s) return;
      s.call(i, ``);
      let c = Ui();
      ((c[Xv] = 1),
        i.dispatchEvent(c),
        queueMicrotask(() => {
          (s.call(i, o), i.dispatchEvent(Ui()));
        }));
    }, [r]),
    n
  );
}
function Yi() {
  if (!ey) return;
  ((ny = !0), performance.mark(`framer-react-event-handling-start`));
  let e = { capture: !0 },
    t = document.body;
  ey.forEach((n) => t.addEventListener(n, ty, e));
}
function Xi() {
  return (
    j(() => {
      if (!ny || !ey) return;
      let e = { capture: !0 },
        t = document.body;
      (ey.forEach((n) => t.removeEventListener(n, ty, e)),
        (ey = void 0),
        performance.mark(`framer-react-event-handling-end`));
    }, []),
    null
  );
}
function Zi(e) {
  let t = !1;
  return function (...n) {
    if (!t) return ((t = !0), e.apply(this, n));
  };
}
function Qi(e, t, n) {
  try {
    performance.measure(e, t, n);
  } catch (t) {
    console.warn(`Could not measure ${e}`, t);
  }
}
function $i() {
  ((iy = new ry()), iy.render.markStart());
}
function ea() {
  (s(() => {
    iy?.useInsertionEffects.markRouterStart();
  }, []),
    t(() => {
      iy?.useLayoutEffects.markRouterStart();
    }, []),
    j(() => {
      iy?.useEffects.markRouterStart();
    }, []));
}
function ta() {
  (s(() => {
    (iy?.render.markEnd(), iy?.useInsertionEffects.markStart());
  }, []),
    t(() => {
      (iy?.useLayoutEffects.markStart(),
        document.visibilityState === `visible`
          ? I.read(() => {
              (iy?.browserRendering.requestAnimationFrame.markStart(),
                iy?.unattributedHydrationOverhead.measure());
            })
          : (ay = !0));
    }, []),
    j(() => {
      (iy?.useEffects.markStart(),
        iy?.browserRendering.hasStarted ||
          (iy?.mutationEffects.measure(), iy?.useEffects.markAreSynchronous()));
    }, []));
}
function na() {
  (s(() => {
    iy?.useInsertionEffects.markEnd();
  }, []),
    t(() => {
      (iy?.useLayoutEffects.markEnd(),
        !(ay || document.visibilityState !== `visible`) &&
          I.read(() => {
            (iy?.browserRendering.requestAnimationFrame.markEnd(),
              fv().then(() => {
                iy?.browserRendering.layoutStylePaint.markEnd();
              }));
          }));
    }, []),
    j(() => {
      iy?.useEffects.markEnd();
    }, []));
}
function ra() {
  return (ta(), null);
}
function ia() {
  return (na(), null);
}
function aa(e, t) {
  let n = { style: t, "data-framer-root": `` };
  return A.isValidElement(e) ? A.cloneElement(e, n) : /* @__PURE__ */ T(e, { ...n });
}
function oa() {
  return ly;
}
function sa(e) {
  if (uy?.lastRoutes !== e) {
    let t = {},
      n = {},
      r = [],
      i = {},
      a = e;
    for (let r in e) {
      let i = e[r];
      B(i, `route must be defined`);
      let { path: a, pathLocalized: o } = i;
      if (a && ((t[a] = { path: a, depth: ua(a), routeId: r }), o))
        for (let e in o) {
          let t = o[e];
          B(t, `localizedPath must be defined`);
          let i = ua(t),
            a = (n[e] ||= {});
          a[t] = { path: t, depth: i, routeId: r };
        }
    }
    ((r = Object.values(t)), r.sort(({ depth: e }, { depth: t }) => t - e));
    for (let e in n) {
      let t = n[e];
      if (!t) continue;
      let r = Object.values(t);
      (r.sort(({ depth: e }, { depth: t }) => t - e), (i[e] = r));
    }
    uy = { pathRoutes: t, pathRoutesLocalized: n, paths: r, pathsLocalized: i, lastRoutes: a };
  }
  return {
    pathRoutes: uy.pathRoutes,
    paths: uy.paths,
    pathRoutesLocalized: uy.pathRoutesLocalized,
    pathsLocalized: uy.pathsLocalized,
  };
}
function ca(e, t, n = !0, r = oa()) {
  return la(e, t, r, n);
}
function la(e, t, n, r = !0) {
  let { pathRoutes: i, paths: a, pathRoutesLocalized: o, pathsLocalized: s } = sa(e),
    c,
    l,
    u = !1;
  if (n.length > 0) {
    let e = t.split(`/`).find(Boolean);
    if (
      (e &&
        ((c = n.find(({ slug: t }) => t === e)),
        c && ((l = c.id), (t = t.substring(c.slug.length + 1)), (u = !0))),
      !l)
    ) {
      let e = n.find(({ slug: e }) => e === ``);
      e && (l = e.id);
    }
  }
  if (l && u) {
    let e = o[l],
      n = e ? e[t] : void 0;
    if (n) {
      let e = da(t, n.path);
      if (e.isMatch) return { routeId: n.routeId, localeId: l, pathVariables: e.pathVariables };
    }
  }
  let d = i[t];
  if (d) {
    let e = da(t, d.path);
    if (e.isMatch) return { routeId: d.routeId, localeId: l, pathVariables: e.pathVariables };
  }
  if (l && u) {
    let e = s[l];
    if (e)
      for (let { path: n, routeId: r } of e) {
        let e = da(t, n);
        if (e.isMatch) return { routeId: r, localeId: l, pathVariables: e.pathVariables };
      }
  }
  for (let { path: e, routeId: n } of a) {
    let r = da(t, e);
    if (r.isMatch) return { routeId: n, localeId: l, pathVariables: r.pathVariables };
  }
  if (!r) throw Error(`No exact match found for path`);
  let f = i[`/`];
  if (f) return { routeId: f.routeId, localeId: l };
  let p = Object.keys(e)[0];
  if (!p) throw Error(`Router should not have undefined routes`);
  return { routeId: p, localeId: l };
}
function ua(e) {
  let t = e.replace(/^\/|\/$/gu, ``);
  return t === `` ? 0 : t.split(`/`).length;
}
function da(e, t) {
  let n = [],
    r = fa(t).replace(mv, (e, t) => (n.push(t), `([^/]+)`)),
    i = RegExp(r + `$`),
    a = e.match(i);
  if (!a) return { isMatch: !1 };
  if (a.length === 1) return { isMatch: !0 };
  let o = {},
    s = a.slice(1);
  for (let e = 0; e < n.length; ++e) {
    let t = n[e];
    if (t === void 0) continue;
    let r = s[e],
      i = o[t];
    if (i) {
      if (i !== r) return { isMatch: !1 };
    } else {
      if (r === void 0) throw Error(`Path variable values cannot be undefined`);
      o[t] = r;
    }
  }
  return { isMatch: !0, pathVariables: o };
}
function fa(e) {
  return e.replace(/[|\\{}()[\]^$+*?.]/gu, `\\$&`).replace(/-/gu, `\\x2d`);
}
async function pa({
  routes: e,
  routeId: t,
  pathVariables: n,
  localeId: r,
  locales: i,
  collectionUtils: a,
}) {
  let o = e[t],
    s = i ?? [],
    c = { get: Kn(a) },
    l = s.find(({ id: e }) => e === E_),
    u = s.find(({ id: e }) => e === (r ?? `default`)) ?? null,
    d = (
      o?.collectionId
        ? Cr({ activeLocale: u, collectionUtils: c, currentRoute: o, pathVariables: n })
        : Promise.resolve(void 0)
    )
      .then((e) => e ?? null)
      .catch(
        (e) => (console.error($e(`Failed to resolve the initial collection item id.`, e)), null)
      );
  return {
    ...(await Tr({
      activeLocale: u,
      defaultLocale: l,
      collectionUtilsCache: c,
      locales: s,
      pathVariables: n,
      route: o,
      routeId: t,
    })),
    collectionItemId: d,
  };
}
function ma(e) {
  return e.startsWith(`"`) && e.endsWith(`"`) ? e.slice(1, -1) : e;
}
function ha(e) {
  let t = /* @__PURE__ */ new Map();
  if (!e) return t;
  for (let n of e.split(`,`)) {
    let [e, ...r] = n.split(`;`),
      i = e?.trim().toLowerCase();
    if (!i) continue;
    let a = ``;
    for (let e of r) {
      let t = e.indexOf(`=`);
      t !== -1 && e.slice(0, t).trim().toLowerCase() === `desc` && (a = ma(e.slice(t + 1).trim()));
    }
    t.set(i, a);
  }
  return t;
}
function ga(e, t) {
  let n = e.toLowerCase(),
    r = ha(t).get(n);
  if (r !== void 0) return { name: n, description: r };
}
function _a(e) {
  if (M === void 0 || typeof performance > `u` || !(`PerformanceServerTiming` in M)) return;
  let t = performance.getEntriesByType(`navigation`)[0]?.serverTiming;
  if (!t || t.length === 0) return;
  let n = t.find((t) => t.name === e);
  if (n) return { name: n.name, description: n.description };
}
function va() {
  let e = _a(`abtests`);
  return new URLSearchParams(e?.description);
}
function ya(e, t, n) {
  let r = e[n];
  if (!r) return;
  let i = r.abTestingParentId ?? n,
    a = e[i];
  if (!a) return;
  let { abTestingParentId: o, ...s } = r,
    c = a.elements || r.elements ? { ...a.elements, ...r.elements } : void 0,
    l =
      a.elementPatterns || r.elementPatterns
        ? { ...a.elementPatterns, ...r.elementPatterns }
        : void 0;
  e[i] = {
    ...s,
    includedLocales: a.includedLocales,
    elements: c,
    elementPatterns: l,
    abTestingVariantId: n,
    abTestId: t,
  };
}
function ba(e, t) {
  for (let [n, r] of t) ya(e, n, r);
}
function xa(e) {
  for (let t in e) e[t]?.abTestingParentId && delete e[t];
}
function Sa(e, t) {
  if (!e[t] || !e[t].abTestingParentId) return;
  let n = e[t].abTestingParentId,
    r = e[n],
    { abTestingParentId: i, ...a } = e[t],
    o = r?.elements || a.elements ? { ...r?.elements, ...a.elements } : void 0,
    s =
      r?.elementPatterns || a.elementPatterns
        ? { ...r?.elementPatterns, ...a.elementPatterns }
        : void 0;
  e[n] = {
    ...a,
    includedLocales: r?.includedLocales,
    elements: o,
    elementPatterns: s,
    abTestingVariantId: t,
  };
}
function Ca(e, t) {
  if ((t && Sa(e, t), M === void 0)) return t;
  let n = t;
  if (t) {
    let r = e[t]?.abTestingParentId;
    r && (n = r);
  }
  return (ba(e, va()), xa(e), n);
}
function wa(e) {
  (j(() => {
    if (e.robots) {
      let t = document.querySelector(`meta[name="robots"]`);
      t
        ? t.setAttribute(`content`, e.robots)
        : ((t = document.createElement(`meta`)),
          t.setAttribute(`name`, `robots`),
          t.setAttribute(`content`, e.robots),
          document.head.appendChild(t));
    }
  }, [e.robots]),
    s(() => {
      ((document.title = e.title || ``),
        e.viewport &&
          document.querySelector(`meta[name="viewport"]`)?.setAttribute(`content`, e.viewport));
    }, [e.title, e.viewport]));
}
function Ta(e, ...t) {
  dy.has(e) || (dy.add(e), console.warn(e, ...t));
}
function Ea(e, t, n) {
  Ta(`Deprecation warning: ${e} will be removed in version ${t}${n ? `, use ${n} instead` : ``}.`);
}
function Da(e) {
  return (
    typeof e == `object` &&
    !!e &&
    my in e &&
    e[my] instanceof Function &&
    hy in e &&
    e[hy] instanceof Function
  );
}
function Oa(e, t) {
  return {
    interpolate(e, n) {
      let r = e.get(),
        i = n.get(),
        a = py(r);
      return (e) => {
        let n = t.interpolate(r, i)(e);
        return (a.set(n), a);
      };
    },
    difference(e, n) {
      let r = e.get();
      return t.difference(r, n.get());
    },
  };
}
function ka(e, t) {
  let n = 10 ** Math.round(Math.abs(t));
  return Math.round(e * n) / n;
}
function Aa(e, t) {
  return t === 0 ? Math.round(e) : ((t -= t | 0), t < 0 && (t = 1 - t), Math.round(e - t) + t);
}
function ja(e) {
  return Math.round(e * 2) / 2;
}
function Ma(e, t) {
  return { x: e, y: t };
}
function Na(e, t, n, r = !1) {
  let [i, a] = t,
    [o, s] = n,
    c = a - i;
  if (c === 0) return (s + o) / 2;
  let l = s - o;
  if (l === 0) return o;
  let u = o + ((e - i) / c) * l;
  if (r === !0) {
    if (o < s) {
      if (u < o) return o;
      if (u > s) return s;
    } else {
      if (u > o) return o;
      if (u < s) return s;
    }
  }
  return u;
}
function Pa(e) {
  return !Number.isNaN(e) && Number.isFinite(e);
}
function Fa(e) {
  let t = Ia(e);
  return t === void 0 ? 0 : e.includes(`%`) ? t / 100 : t;
}
function Ia(e) {
  let t = /\d?\.?\d+/u.exec(e);
  if (t) return Number(t[0]);
}
function La(e, t, n) {
  return (
    (yy.rgb_r = e / 255),
    (yy.rgb_g = t / 255),
    (yy.rgb_b = n / 255),
    yy.rgbToHsluv(),
    { h: yy.hsluv_h, s: yy.hsluv_s, l: yy.hsluv_l }
  );
}
function Ra(e, t, n, r = 1) {
  return (
    (yy.hsluv_h = e),
    (yy.hsluv_s = t),
    (yy.hsluv_l = n),
    yy.hsluvToRgb(),
    { r: yy.rgb_r * 255, g: yy.rgb_g * 255, b: yy.rgb_b * 255, a: r }
  );
}
function za(e, t, n, r) {
  let i = Math.round(e),
    a = Math.round(t * 100),
    o = Math.round(n * 100);
  return r === void 0 || r === 1
    ? `hsv(` + i + `, ` + a + `%, ` + o + `%)`
    : `hsva(` + i + `, ` + a + `%, ` + o + `%, ` + r + `)`;
}
function Ba(e, t, n) {
  return {
    r: Pa(e) ? qa(e, 255) * 255 : 0,
    g: Pa(t) ? qa(t, 255) * 255 : 0,
    b: Pa(n) ? qa(n, 255) * 255 : 0,
  };
}
function Va(e, t, n, r) {
  let i = [
    Xa(Math.round(e).toString(16)),
    Xa(Math.round(t).toString(16)),
    Xa(Math.round(n).toString(16)),
  ];
  return r &&
    i[0].charAt(0) === i[0].charAt(1) &&
    i[1].charAt(0) === i[1].charAt(1) &&
    i[2].charAt(0) === i[2].charAt(1)
    ? i[0].charAt(0) + i[1].charAt(0) + i[2].charAt(0)
    : i.join(``);
}
function Ha(e, t, n) {
  let r,
    i,
    a = qa(e, 255),
    o = qa(t, 255),
    s = qa(n, 255),
    c = Math.max(a, o, s),
    l = Math.min(a, o, s),
    u = (i = r = (c + l) / 2);
  if (c === l) u = i = 0;
  else {
    let e = c - l;
    switch (((i = r > 0.5 ? e / (2 - c - l) : e / (c + l)), c)) {
      case a:
        u = (o - s) / e + (o < s ? 6 : 0);
        break;
      case o:
        u = (s - a) / e + 2;
        break;
      case s:
        u = (a - o) / e + 4;
    }
    u /= 6;
  }
  return { h: u * 360, s: i, l: r };
}
function Ua(e, t, n) {
  return (
    n < 0 && (n += 1),
    n > 1 && --n,
    n < 1 / 6 ? e + (t - e) * 6 * n : n < 1 / 2 ? t : n < 2 / 3 ? e + (t - e) * (2 / 3 - n) * 6 : e
  );
}
function Wa(e, t, n) {
  let r, i, a;
  if (((e = qa(e, 360)), (t = qa(t * 100, 100)), (n = qa(n * 100, 100)), t === 0)) r = i = a = n;
  else {
    let o = n < 0.5 ? n * (1 + t) : n + t - n * t,
      s = 2 * n - o;
    ((r = Ua(s, o, e + 1 / 3)), (i = Ua(s, o, e)), (a = Ua(s, o, e - 1 / 3)));
  }
  return { r: r * 255, g: i * 255, b: a * 255 };
}
function Ga(e, t, n) {
  ((e = qa(e, 255)), (t = qa(t, 255)), (n = qa(n, 255)));
  let r = Math.max(e, t, n),
    i = Math.min(e, t, n),
    a = r - i,
    o = 0,
    s = r === 0 ? 0 : a / r,
    c = r;
  if (r === i) o = 0;
  else {
    switch (r) {
      case e:
        o = (t - n) / a + (t < n ? 6 : 0);
        break;
      case t:
        o = (n - e) / a + 2;
        break;
      case n:
        o = (e - t) / a + 4;
    }
    o /= 6;
  }
  return { h: o, s, v: c };
}
function Ka(e, t, n) {
  ((e = qa(e, 360) * 6), (t = qa(t * 100, 100)), (n = qa(n * 100, 100)));
  let r = Math.floor(e),
    i = e - r,
    a = n * (1 - t),
    o = n * (1 - i * t),
    s = n * (1 - (1 - i) * t),
    c = r % 6,
    l = [n, o, a, a, s, n][c],
    u = [s, n, n, o, a, a][c],
    d = [a, a, s, n, n, o][c];
  return { r: l * 255, g: u * 255, b: d * 255 };
}
function qa(e, t) {
  let n, r;
  if (((n = typeof t == `string` ? parseFloat(t) : t), typeof e == `string`)) {
    Ja(e) && (e = `100%`);
    let t = Ya(e);
    ((r = Math.min(n, Math.max(0, parseFloat(e)))), t && (r = Math.floor(r * n) / 100));
  } else r = e;
  return Math.abs(r - n) < 1e-6 ? 1 : (r % n) / n;
}
function Ja(e) {
  return typeof e == `string` && e.includes(`.`) && parseFloat(e) === 1;
}
function Ya(e) {
  return typeof e == `string` && e.includes(`%`);
}
function Xa(e) {
  return e.length === 1 ? `0` + e : `` + e;
}
function Za(e) {
  if (e.includes(`gradient(`) || e.includes(`var(`)) return !1;
  let t = e
      .replace(/^[\s,#]+/u, ``)
      .trimEnd()
      .toLowerCase(),
    n = _y[t];
  if ((n && (t = n), t === `transparent`)) return { r: 0, g: 0, b: 0, a: 0, format: `name` };
  let r;
  return (r = by.rgb.exec(t))
    ? {
        r: parseInt(r[1] ?? ``),
        g: parseInt(r[2] ?? ``),
        b: parseInt(r[3] ?? ``),
        a: 1,
        format: `rgb`,
      }
    : (r = by.rgba.exec(t))
      ? {
          r: parseInt(r[1] ?? ``),
          g: parseInt(r[2] ?? ``),
          b: parseInt(r[3] ?? ``),
          a: parseFloat(r[4] ?? ``),
          format: `rgb`,
        }
      : (r = by.hsl.exec(t))
        ? { h: parseInt(r[1] ?? ``), s: Fa(r[2] ?? ``), l: Fa(r[3] ?? ``), a: 1, format: `hsl` }
        : (r = by.hsla.exec(t))
          ? {
              h: parseInt(r[1] ?? ``),
              s: Fa(r[2] ?? ``),
              l: Fa(r[3] ?? ``),
              a: parseFloat(r[4] ?? ``),
              format: `hsl`,
            }
          : (r = by.hsv.exec(t))
            ? { h: parseInt(r[1] ?? ``), s: Fa(r[2] ?? ``), v: Fa(r[3] ?? ``), a: 1, format: `hsv` }
            : (r = by.hsva.exec(t))
              ? {
                  h: parseInt(r[1] ?? ``),
                  s: Fa(r[2] ?? ``),
                  v: Fa(r[3] ?? ``),
                  a: parseFloat(r[4] ?? ``),
                  format: `hsv`,
                }
              : (r = by.hex8.exec(t))
                ? {
                    r: Qa(r[1] ?? ``),
                    g: Qa(r[2] ?? ``),
                    b: Qa(r[3] ?? ``),
                    a: $a(r[4] ?? ``),
                    format: n ? `name` : `hex`,
                  }
                : (r = by.hex6.exec(t))
                  ? {
                      r: Qa(r[1] ?? ``),
                      g: Qa(r[2] ?? ``),
                      b: Qa(r[3] ?? ``),
                      a: 1,
                      format: n ? `name` : `hex`,
                    }
                  : (r = by.hex4.exec(t))
                    ? {
                        r: Qa(`${r[1]}${r[1]}`),
                        g: Qa(`${r[2]}${r[2]}`),
                        b: Qa(`${r[3]}${r[3]}`),
                        a: $a(r[4] + `` + r[4]),
                        format: n ? `name` : `hex`,
                      }
                    : (r = by.hex3.exec(t))
                      ? {
                          r: Qa(`${r[1]}${r[1]}`),
                          g: Qa(`${r[2]}${r[2]}`),
                          b: Qa(`${r[3]}${r[3]}`),
                          a: 1,
                          format: n ? `name` : `hex`,
                        }
                      : !1;
}
function Qa(e) {
  return parseInt(e, 16);
}
function $a(e) {
  return Qa(e) / 255;
}
function eo(e) {
  let t = xy.exec(e);
  if (!t) return null;
  let { r: n = `0`, g: r = `0`, b: i = `0`, a } = t.groups ?? {};
  return { r: parseFloat(n), g: parseFloat(r), b: parseFloat(i), a: a ? parseFloat(a) : 1 };
}
function to(e = 0) {
  let t = Math.abs(e);
  return t <= 0.04045 ? e / 12.92 : (Math.sign(e) || 1) * ((t + 0.055) / 1.055) ** 2.4;
}
function no({ r: e, g: t, b: n, a: r }) {
  return { r: to(e), g: to(t), b: to(n), a: r };
}
function ro(e = 0) {
  let t = Math.abs(e);
  return t > 0.0031308 ? (Math.sign(e) || 1) * (1.055 * t ** (1 / 2.4) - 0.055) : e * 12.92;
}
function io({ r: e, g: t, b: n, a: r }) {
  return { r: ro(e), g: ro(t), b: ro(n), a: r };
}
function ao({ r: e, g: t, b: n, a: r }) {
  let i = Math.max(e, t, n),
    a = Math.min(e, t, n),
    o = { h: 0, s: i === 0 ? 0 : 1 - a / i, v: i, a: r };
  return (
    i - a !== 0 &&
      (o.h =
        (i === e
          ? (t - n) / (i - a) + (t < n ? 6 : 0)
          : i === t
            ? (n - e) / (i - a) + 2
            : (e - t) / (i - a) + 4) * 60),
    o
  );
}
function oo(e) {
  return (e %= 360) < 0 ? e + 360 : e;
}
function so({ h: e = 0, s: t = 0, v: n = 0, a: r = 1 }) {
  let i = oo(e),
    a = Math.abs(((i / 60) % 2) - 1);
  switch (Math.floor(i / 60)) {
    case 0:
      return { r: n, g: n * (1 - t * a), b: n * (1 - t), a: r };
    case 1:
      return { r: n * (1 - t * a), g: n, b: n * (1 - t), a: r };
    case 2:
      return { r: n * (1 - t), g: n, b: n * (1 - t * a), a: r };
    case 3:
      return { r: n * (1 - t), g: n * (1 - t * a), b: n, a: r };
    case 4:
      return { r: n * (1 - t * a), g: n * (1 - t), b: n, a: r };
    case 5:
      return { r: n, g: n * (1 - t), b: n * (1 - t * a), a: r };
    default:
      return { r: n * (1 - t), g: n * (1 - t), b: n * (1 - t), a: r };
  }
}
function co(e) {
  return Ty(wy(e));
}
function lo(e) {
  return Cy(Sy(e));
}
function uo(e, t, n, r = 1) {
  let i;
  return (
    typeof e == `number` &&
    !Number.isNaN(e) &&
    typeof t == `number` &&
    !Number.isNaN(t) &&
    typeof n == `number` &&
    !Number.isNaN(n)
      ? (i = mo({ r: e, g: t, b: n, a: r }))
      : typeof e == `string`
        ? (i = fo(e))
        : typeof e == `object` &&
          (i =
            e.hasOwnProperty(`r`) && e.hasOwnProperty(`g`) && e.hasOwnProperty(`b`)
              ? mo(e)
              : ho(e)),
    i
  );
}
function fo(e) {
  let t = Za(e);
  if (t) return t.format === `hsl` ? ho(t) : t.format === `hsv` ? po(t) : mo(t);
}
function po(e) {
  let t = Ka(e.h, e.s, e.v);
  return { ...Ha(t.r, t.g, t.b), ...t, format: `rgb`, a: e.a === void 0 ? 1 : go(e.a) };
}
function mo(e) {
  let t = Ba(e.r, e.g, e.b);
  return { ...Ha(t.r, t.g, t.b), ...t, format: `rgb`, a: e.a === void 0 ? 1 : go(e.a) };
}
function ho(e) {
  let t,
    n,
    r,
    i = { r: 0, g: 0, b: 0 },
    a = { h: 0, s: 0, l: 0 };
  return (
    (t = Pa(e.h) ? e.h : 0),
    (t = (t + 360) % 360),
    (n = Pa(e.s) ? e.s : 1),
    typeof e.s == `string` && (n = Ia(e.s)),
    (r = Pa(e.l) ? e.l : 0.5),
    typeof e.l == `string` && (r = Ia(e.l)),
    (i = Wa(t, n, r)),
    (a = { h: t, s: n, l: r }),
    { ...i, ...a, a: e.a === void 0 ? 1 : e.a, format: `hsl` }
  );
}
function go(e) {
  return ((e = parseFloat(e)), e < 0 && (e = 0), (Number.isNaN(e) || e > 1) && (e = 1), e);
}
function _o({ children: e }) {
  if (x(zy).top) return /* @__PURE__ */ T(g, { children: e });
  let t = h({
      byId: {},
      byName: {},
      byLastId: {},
      byPossibleId: {},
      byLastName: {},
      byLayoutId: {},
      count: { byId: {}, byName: {} },
    }),
    n = h({ byId: {}, byName: {}, byLastId: {}, byPossibleId: {}, byLastName: {}, byLayoutId: {} }),
    r = h(/* @__PURE__ */ new Set()).current,
    i = S(({ id: e, name: i, duplicatedFrom: a }) => {
      if (!e) return null;
      let o = i ? `byName` : `byId`,
        s = t.current[o][e];
      if (s) return s;
      let c = i || e;
      if (!a && !r.has(c) && (!t.current.byLayoutId[c] || t.current.byLayoutId[c] === c))
        return (
          t.current.count[o][c] === void 0 &&
            ((t.current.count[o][c] = 0), (t.current.byLayoutId[c] = c), (n.current[o][e] = c)),
          r.add(c),
          c
        );
      let l;
      if (a?.length)
        for (let s = a.length - 1; s >= 0; s--) {
          let c = a[s];
          B(!!c, `duplicatedId must be defined`);
          let u = t.current[o][c],
            d = t.current.byLastId[c];
          if (d && !l) {
            let e = t.current.byLayoutId[d],
              n = !e || e === i;
            d && !r.has(d) && (!i || n) && (l = [d, c]);
          }
          let f = u ? t.current.byLayoutId[u] : void 0,
            p = !f || f === i;
          if (u && !r.has(u) && (!i || p))
            return ((n.current[o][e] = u), (n.current.byLastId[c] = u), r.add(u), u);
        }
      let u = t.current.byLastId[e];
      if (u && !r.has(u)) return (r.add(u), (n.current.byId[e] = u), u);
      if (l) {
        let [t, i] = l;
        return ((n.current[o][e] = t), (n.current.byLastId[i] = t), r.add(t), t);
      }
      let d = t.current.byPossibleId[e];
      if (d && !r.has(d)) return (r.add(d), (n.current.byId[e] = d), d);
      let f = a?.[0],
        p = i || f || e,
        { layoutId: m, value: h } = vo(p, (t.current.count[o][p] ?? -1) + 1, r);
      if (((t.current.count[o][p] = h), (n.current[o][e] = m), a?.length && !i)) {
        let e = a[a.length - 1];
        if ((e && (n.current.byLastId[e] = m), a.length > 1))
          for (let e = 0; e < a.length - 1; e++) {
            let t = a[e];
            t !== void 0 && (n.current.byPossibleId[t] || (n.current.byPossibleId[t] = m));
          }
      }
      return ((n.current.byLayoutId[m] = c), r.add(m), m);
    }, []),
    a = S(() => {
      ((t.current = {
        byId: { ...t.current.byId, ...n.current.byId },
        byLastId: { ...t.current.byLastId, ...n.current.byLastId },
        byPossibleId: { ...t.current.byPossibleId, ...n.current.byPossibleId },
        byName: { ...t.current.byName, ...n.current.byName },
        byLastName: { ...t.current.byLastName, ...n.current.byLastName },
        byLayoutId: { ...t.current.byLayoutId, ...n.current.byLayoutId },
        count: { ...t.current.count, byName: {} },
      }),
        (n.current = {
          byId: {},
          byName: {},
          byLastId: {},
          byPossibleId: {},
          byLastName: {},
          byLayoutId: {},
        }),
        r.clear());
    }, []),
    o = h({ getLayoutId: i, persistLayoutIdCache: a, top: !0, enabled: !0 }).current;
  return /* @__PURE__ */ T(zy.Provider, { value: o, children: e });
}
function vo(e, t, n) {
  let r = t,
    i = r ? `${e}-${r}` : e;
  for (; n.has(i);) (r++, (i = `${e}-${r}`));
  return { layoutId: i, value: r };
}
function yo({ enabled: e = !0, ...t }) {
  let n = x(zy),
    r = o(() => ({ ...n, enabled: e }), [e]);
  return /* @__PURE__ */ T(zy.Provider, { ...t, value: r });
}
function bo(e) {
  let t = h(null);
  return (t.current === null && (t.current = e()), t.current);
}
function xo(e) {
  let { error: t, file: n } = e,
    r = n ? `Error in ${So(n)}` : `Error`,
    i = t instanceof Error ? t.message : `` + t;
  return /* @__PURE__ */ C(`div`, {
    style: Vy,
    children: [
      /* @__PURE__ */ T(`div`, { className: `text`, style: Uy, children: r }),
      i && /* @__PURE__ */ T(`div`, { className: `text`, style: Wy, children: i }),
    ],
  });
}
function So(e) {
  return e.startsWith(`./`) ? e.replace(`./`, ``) : e;
}
function Co() {
  let e = U.current();
  return e === U.canvas || e === U.export;
}
function wo() {
  let [e] = p(() => Co());
  return e;
}
/**
 * @license Emotion v11.0.0
 * MIT License
 *
 * Copyright (c) Emotion team and other contributors
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */
function To(e) {
  let t = Object.create(Object.prototype);
  return (n) => (t[n] === void 0 && (t[n] = e(n)), t[n]);
}
function Eo(e, t) {
  if (e === void 0 || t === void 0) return;
  let n = e,
    r = t,
    i = 0;
  t > e && ((n = t), (r = e), (i = 1));
  let a = n / r,
    o = [];
  for (let e of nb) {
    if (n <= e) return o;
    o.push({ maxSideSize: e, width: i === 0 ? e : Math.trunc(e / a) });
  }
  return o;
}
function Do(e, t) {
  try {
    let n = new URL(e);
    return (
      t ? n.searchParams.set(`scale-down-to`, `${t}`) : n.searchParams.delete(`scale-down-to`),
      n.toString()
    );
  } catch {
    return e;
  }
}
function Oo(e, t, n) {
  if (!n || n.length === 0 || !t.pixelWidth) return;
  let r = [];
  for (let t of n) {
    if (t.width < 512) continue;
    let n = Do(e, t.maxSideSize);
    r.push(`${n} ${t.width}w`);
  }
  return (r.push(`${Do(e, null)} ${t.pixelWidth}w`), r.join(`, `) || void 0);
}
function ko(e, t, n) {
  if (!t.pixelWidth || !t.pixelHeight || !n?.width || !n?.height) return;
  let r = [],
    i = Math.max(t.pixelWidth, t.pixelHeight),
    a = Math.max(n.width / t.pixelWidth, n.height / t.pixelHeight);
  for (let t of tb) {
    let n = Do(e, Math.round(i * t * a));
    r.push({ src: n, scale: t });
  }
  return r;
}
function Ao(e, t, n) {
  if (![`auto`, `lossless`].includes(t.preferredSize ?? ``)) return { src: n, srcSet: void 0 };
  if (e) {
    let r = ko(n, t, e);
    if (!r?.length) return { src: n, srcSet: void 0 };
    let [i, ...a] = r;
    return { src: i?.src, srcSet: a.map(({ src: e, scale: t }) => `${e} ${t}x`).join(`, `) };
  }
  return { src: n, srcSet: Oo(n, t, Eo(t.pixelWidth, t.pixelHeight)) };
}
function jo() {
  return {
    backgroundRepeat: `repeat`,
    backgroundPosition: `left top`,
    backgroundSize: `64px auto`,
    backgroundImage: Qe(Qy.imagePlaceholderSvg),
  };
}
function Mo(e) {
  switch (e) {
    case `fit`:
      return `contain`;
    case `stretch`:
      return `fill`;
    default:
      return `cover`;
  }
}
function No(e, t) {
  let n = e ?? `center`,
    r = t ?? `center`;
  return n === `center` && r === `center` ? `center` : n + ` ` + r;
}
function Po(e) {
  return {
    display: `block`,
    width: `100%`,
    height: `100%`,
    ...eb,
    objectPosition: No(e.positionX, e.positionY),
    objectFit: Mo(e.fit),
  };
}
function Fo(e) {
  let t = A.useRef(e ? `auto` : `async`),
    n = S((e) => {
      ((t.current = `auto`), (e.decoding = `auto`));
    }, []),
    r = S(
      (e) => {
        n(e.currentTarget);
      },
      [n]
    ),
    i = S(
      (e) => {
        e?.complete && n(e);
      },
      [n]
    );
  return { decoding: t.current, onImageLoad: r, onImageMount: i };
}
function Io({
  image: e,
  containerSize: t,
  nodeId: n,
  alt: r,
  draggable: i,
  avoidAsyncDecoding: a,
}) {
  let o = Qy.useImageSource(e, t, n),
    s = Po(e),
    { decoding: c, onImageLoad: l, onImageMount: u } = Fo(a),
    { srcSet: d, src: f } =
      `srcSet` in e ? { src: o, srcSet: e.srcSet } : Ao(e.nodeFixedSize, e, o);
  return /* @__PURE__ */ T(`img`, {
    suppressHydrationWarning: !0,
    ref: u,
    decoding: c,
    fetchpriority: e.fetchPriority,
    loading: e.loading,
    width: e.pixelWidth,
    height: e.pixelHeight,
    sizes: d ? e.sizes : void 0,
    srcSet: d,
    src: f,
    onLoad: l,
    alt: r ?? e.alt ?? ``,
    style: s,
    draggable: i,
  });
}
function Lo({ image: e, containerSize: t, nodeId: n }) {
  let r = A.useRef(null),
    i = Qy.useImageElement(e, t, n),
    a = Po(e);
  return (
    A.useLayoutEffect(() => {
      let e = r.current;
      if (e !== null)
        return (
          e.appendChild(i),
          () => {
            e.removeChild(i);
          }
        );
    }, [i]),
    Object.assign(i.style, a),
    /* @__PURE__ */ T(`div`, { ref: r, style: { display: `contents`, ...eb } })
  );
}
function Ro({ nodeId: e, image: t, containerSize: n }) {
  let r = A.useRef(null),
    i = Qy.useImageSource(t, n, e);
  return (
    A.useLayoutEffect(() => {
      let n = r.current;
      if (n === null) return;
      let a = Po(t);
      Qy.renderOptimizedCanvasImage(n, i, a, e);
    }, [e, t, i]),
    /* @__PURE__ */ T(`div`, { ref: r, style: { display: `contents`, ...eb } })
  );
}
function zo({ layoutId: e, image: t, ...n }) {
  e && (e += `-background`);
  let r = null,
    i = !!e,
    a = null;
  if (L(t.src)) {
    if (t.fit === `tile` && t.pixelWidth && t.pixelHeight) {
      let e = R(t.backgroundSize) ? t.backgroundSize : 1,
        n = { width: Math.round(e * t.pixelWidth), height: Math.round(e * t.pixelHeight) },
        o = ja(e * (t.pixelWidth / 2)),
        s = Qy.useImageSource(t, n);
      ((r = {
        ...rb,
        backgroundImage: `url(${s})`,
        backgroundRepeat: `repeat`,
        backgroundPosition: No(t.positionX, t.positionY),
        opacity: void 0,
        border: 0,
        backgroundSize: `${o}px auto`,
      }),
        (a = null),
        (i = !0));
    } else
      a =
        U.current() === U.canvas
          ? Qy.canRenderOptimizedCanvasImage(Qy.useImageSource(t))
            ? /* @__PURE__ */ T(Ro, { image: t, ...n })
            : /* @__PURE__ */ T(Lo, { image: t, ...n })
          : /* @__PURE__ */ T(Io, { image: t, avoidAsyncDecoding: U.current() === U.export, ...n });
  }
  let o = a ? rb : (r ?? { ...rb, ...jo() });
  return i
    ? /* @__PURE__ */ T(P.div, {
        layoutId: e,
        style: o,
        "data-framer-background-image-wrapper": !0,
        children: a,
      })
    : /* @__PURE__ */ T(`div`, {
        style: o,
        "data-framer-background-image-wrapper": !0,
        children: a,
      });
}
function Bo(e, t, n = !0) {
  let { borderWidth: r, borderStyle: i, borderColor: a } = e;
  if (!r) return;
  let o, s, c, l;
  (typeof r == `number`
    ? (o = s = c = l = r)
    : ((o = r.top || 0), (s = r.bottom || 0), (c = r.left || 0), (l = r.right || 0)),
    (o !== 0 || s !== 0 || c !== 0 || l !== 0) &&
      (n && o === s && o === c && o === l
        ? (t.border = `${o}px ${i} ${a}`)
        : ((t.borderStyle = e.borderStyle),
          (t.borderColor = e.borderColor),
          (t.borderTopWidth = `${o}px`),
          (t.borderBottomWidth = `${s}px`),
          (t.borderLeftWidth = `${c}px`),
          (t.borderRightWidth = `${l}px`))));
}
function Vo(e) {
  let t = e.layoutId ? `${e.layoutId}-border` : void 0;
  if (!e.borderWidth) return null;
  let n = {
    position: `absolute`,
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    ...eb,
    pointerEvents: `none`,
  };
  return e.border
    ? ((n.border = e.border), /* @__PURE__ */ T(P.div, { style: n }))
    : (Bo(e, n, !1), /* @__PURE__ */ T(P.div, { "data-frame-border": !0, style: n, layoutId: t }));
}
function Ho(e, t) {
  let { _forwardedOverrideId: n, _forwardedOverrides: r, id: i } = t,
    a = n ?? i,
    o = r && a ? r[a] : void 0;
  return (o && typeof o == `string` && (e = { ...e, src: o }), e);
}
function Uo(e) {
  let { background: t, image: n } = e;
  if (n !== void 0 && t && !ab.isImageObject(t)) return;
  let r = null;
  if (((r = L(n) ? { alt: ``, src: n } : py.get(t, null)), ab.isImageObject(r))) return Ho(r, e);
}
function Wo(e) {
  return !e || (!Object.keys(e).length && e.constructor === Object);
}
function Go(e) {
  return typeof e != `string` && typeof e != `number`;
}
function Ko(e) {
  return e != null && typeof e != `boolean` && !Wo(e);
}
function K(e) {
  return Number.isFinite(e);
}
function qo(e) {
  return (Math.PI / 180) * e;
}
function Jo(e) {
  return Ge(e) ? !1 : e === 2 || e === 5;
}
function Yo(e) {
  if (typeof e == `string`) {
    let t = e.trim();
    if (t === `auto`) return 2;
    if (t.endsWith(`fr`)) return 3;
    if (t.endsWith(`%`)) return 1;
    if (t.endsWith(`vw`) || t.endsWith(`vh`)) return 4;
  }
  return 0;
}
function Xo(e, t, n, r) {
  if (typeof t == `string`) {
    if (t.endsWith(`%`) && n)
      switch (e) {
        case `maxWidth`:
        case `minWidth`:
          return (parseFloat(t) / 100) * n.width;
        case `maxHeight`:
        case `minHeight`:
          return (parseFloat(t) / 100) * n.height;
      }
    if (t.endsWith(`vh`)) {
      if (!r) return Zo(e);
      switch (e) {
        case `maxWidth`:
        case `minWidth`:
          return (parseFloat(t) / 100) * r.width;
        case `maxHeight`:
        case `minHeight`:
          return (parseFloat(t) / 100) * r.height;
      }
    }
    return parseFloat(t);
  }
  return t;
}
function Zo(e) {
  switch (e) {
    case `minWidth`:
    case `minHeight`:
      return -1 / 0;
    case `maxWidth`:
    case `maxHeight`:
      return 1 / 0;
    default:
      V(e, `unknown constraint key`);
  }
}
function Qo(e, t, n, r) {
  return (
    t.minHeight && (e = Math.max(Xo(`minHeight`, t.minHeight, n, r), e)),
    t.maxHeight && (e = Math.min(Xo(`maxHeight`, t.maxHeight, n, r), e)),
    e
  );
}
function $o(e, t, n, r) {
  return (
    t.minWidth && (e = Math.max(Xo(`minWidth`, t.minWidth, n, r), e)),
    t.maxWidth && (e = Math.min(Xo(`maxWidth`, t.maxWidth, n, r), e)),
    e
  );
}
function es(e, t, n, r, i) {
  let a = $o(K(e) ? e : ub, n, r, i),
    o = Qo(K(t) ? t : db, n, r, i);
  return (
    K(n.aspectRatio) &&
      n.aspectRatio > 0 &&
      (K(n.left) && K(n.right)
        ? (o = a / n.aspectRatio)
        : (K(n.top) && K(n.bottom)) || n.widthType === 0
          ? (a = o * n.aspectRatio)
          : (o = a / n.aspectRatio)),
    { width: a, height: o }
  );
}
function ts(e, t) {
  return !K(e) || !K(t) ? null : e + t;
}
function ns(e) {
  return (
    typeof e.right == `string` ||
    typeof e.bottom == `string` ||
    (typeof e.left == `string` && (!e.center || e.center === `y`)) ||
    (typeof e.top == `string` && (!e.center || e.center === `x`))
  );
}
function rs(e) {
  return !e._constraints || ns(e) ? !1 : e._constraints.enabled;
}
function is(e) {
  let { size: t } = e,
    { width: n, height: r } = e;
  return (
    K(t) && (n === void 0 && (n = t), r === void 0 && (r = t)),
    K(n) && K(r) ? { width: n, height: r } : null
  );
}
function as(e) {
  let t = is(e);
  if (t === null) return null;
  let { left: n, top: r } = e;
  return K(n) && K(r) ? { x: n, y: r, ...t } : null;
}
function os(e, t, n = !0) {
  if (e.positionFixed || e.positionAbsolute) return null;
  let r = t === 1 || t === 2;
  if (!rs(e) || r) return as(e);
  let i = ss(e),
    a = cs(t),
    o = a ? { sizing: a, positioning: a, viewport: null } : null;
  return lb.toRect(i, o, null, n, null);
}
function ss(e) {
  let { left: t, right: n, top: r, bottom: i, center: a, _constraints: o, size: s } = e,
    { width: c, height: l } = e;
  (c === void 0 && (c = s), l === void 0 && (l = s));
  let { aspectRatio: u, autoSize: d } = o,
    f = cb.quickfix({
      left: K(t),
      right: K(n),
      top: K(r),
      bottom: K(i),
      widthType: Yo(c),
      heightType: Yo(l),
      aspectRatio: u || null,
      fixedSize: d === !0,
    }),
    p = null,
    m = null,
    h = 0,
    g = 0;
  if (f.widthType !== 0 && typeof c == `string`) {
    let e = parseFloat(c);
    c.endsWith(`fr`) ? ((h = 3), (p = e)) : c === `auto` ? (h = 2) : ((h = 1), (p = e / 100));
  } else c !== void 0 && typeof c != `string` && (p = c);
  if (f.heightType !== 0 && typeof l == `string`) {
    let e = parseFloat(l);
    l.endsWith(`fr`)
      ? ((g = 3), (m = e))
      : l === `auto`
        ? (g = 2)
        : ((g = 1), (m = parseFloat(l) / 100));
  } else l !== void 0 && typeof l != `string` && (m = l);
  let _ = 0.5,
    v = 0.5;
  return (
    (a === !0 || a === `x`) && ((f.left = !1), typeof t == `string` && (_ = parseFloat(t) / 100)),
    (a === !0 || a === `y`) && ((f.top = !1), typeof r == `string` && (v = parseFloat(r) / 100)),
    {
      left: f.left ? t : null,
      right: f.right ? n : null,
      top: f.top ? r : null,
      bottom: f.bottom ? i : null,
      widthType: h,
      heightType: g,
      width: p,
      height: m,
      aspectRatio: f.aspectRatio || null,
      centerAnchorX: _,
      centerAnchorY: v,
      minHeight: e.minHeight,
      maxHeight: e.maxHeight,
      minWidth: e.minWidth,
      maxWidth: e.maxWidth,
    }
  );
}
function cs(e) {
  return e === 0 || e === 1 || e === 2 ? null : e;
}
function ls() {
  return A.useContext(fb).parentSize;
}
function us(e) {
  return typeof e == `object`;
}
function ds(e) {
  return us(e) ? e.width : e;
}
function fs(e) {
  return us(e) ? e.height : e;
}
function ps(e, t) {
  return /* @__PURE__ */ T(pb, { parentSize: t, children: e });
}
function ms(e) {
  return os(e, ls(), !0);
}
function hs({ width: e, height: t }) {
  return e === `auto` || e === `min-content` || t === `auto` || t === `min-content`;
}
function gs(e) {
  if (e) {
    if (e.pixelHeight && e.pixelWidth) return { width: e.pixelWidth, height: e.pixelHeight };
    if (e.src === void 0) return { width: 1, height: 1 };
  }
}
function _s(e) {
  return e && e !== `search` && e !== `slot` && e !== `template` ? P[e] : P.div;
}
function vs() {
  return !1;
}
function ys() {
  return et() ? U.preview : U.current();
}
function bs() {
  return (xb ??= import("./chunk.B3RYC8bk.DkuYEZj3.mjs").then((e) => {
    if (((Sb = e.getCombinedCSSRules), ir())) for (let e of Sb()) tt(e, void 0);
    return e;
  }));
}
function xs() {
  return Sb ? Sb() : (ir() && bs(), []);
}
function Ss(e) {
  return vb(e, xs, `framer-lib-combinedCSSRules`);
}
function Cs(e, t, n) {
  ((e[`data-framer-layout-hint-center-x`] = t === !0 || t === `x` || void 0),
    (e[`data-framer-layout-hint-center-y`] = t === !0 || t === `y` || void 0),
    (e[`data-framer-layout-hint-x`] = n?.x),
    (e[`data-framer-layout-hint-y`] = n?.y));
}
function ws(e, t) {
  let n = {};
  return (
    U.current() === U.canvas &&
      Cs(n, Cb ? e : void 0, {
        x: typeof t?.x == `number` ? t.x : void 0,
        y: typeof t?.y == `number` ? t.y : void 0,
      }),
    n
  );
}
function Ts(e) {
  return e.replace(/^id_/u, ``).replace(/\\/gu, ``);
}
function Es(e, t) {
  if (!t && ((t = e.children), !t)) return { props: e, children: t };
  let n = e._forwardedOverrides;
  return (
    n &&
      (t = A.Children.map(t, (e) =>
        A.isValidElement(e) ? A.cloneElement(e, { _forwardedOverrides: n }) : e
      )),
    { props: e, children: t }
  );
}
function Ds(e) {
  return (t, n) =>
    e === !0
      ? `translate(-50%, -50%) ${n}`
      : e === `x`
        ? `translateX(-50%) ${n}`
        : e === `y`
          ? `translateY(-50%) ${n}`
          : n || `none`;
}
function Os(e, { specificLayoutId: t, postfix: n } = {}) {
  let { name: r, layoutIdKey: i, duplicatedFrom: a, __fromCodeComponentNode: s = !1, drag: c } = e,
    { getLayoutId: l, enabled: u } = x(zy);
  return o(() => {
    if (!u) return e.layoutId;
    let o = t || e.layoutId;
    if (!o && (c || !i || s)) return;
    let d = o || l({ id: i, name: r, duplicatedFrom: a });
    if (d) return n ? `${d}-${n}` : d;
  }, [u]);
}
function ks() {
  let [e, t] = A.useState(0);
  return A.useCallback(() => t((e) => e + 1), []);
}
function As(e) {
  let t = ks();
  j(() => {
    let n = e?.current;
    if (n)
      return (
        Eb?.observeElementWithCallback(e.current, t),
        () => {
          Eb?.unobserve(n);
        }
      );
  }, [e, t]);
}
function js(e) {
  return [
    ...(e.firstElementChild &&
    e.firstElementChild.hasAttribute(`data-framer-size-compatibility-wrapper`)
      ? e.firstElementChild.children
      : e.children),
  ]
    .filter(Ms)
    .map(Ns);
}
function Ms(e) {
  return e instanceof HTMLBaseElement ||
    e instanceof HTMLHeadElement ||
    e instanceof HTMLLinkElement ||
    e instanceof HTMLMetaElement ||
    e instanceof HTMLScriptElement ||
    e instanceof HTMLStyleElement ||
    e instanceof HTMLTitleElement
    ? !1
    : e instanceof HTMLElement || e instanceof SVGElement;
}
function Ns(e) {
  if (!(e instanceof HTMLElement) || e.children.length === 0 || e.style.display !== `contents`)
    return e;
  let t = [...e.children].find(Ms);
  return t ? Ns(t) : e;
}
function Ps(e, t, n = () => [], r = {}) {
  let { id: i, visible: a, _needsMeasure: o } = e,
    { skipHook: s = !1 } = r,
    c = x(wb),
    l = U.current() === U.canvas;
  Rv(() => {
    !l ||
      c ||
      s ||
      (t.current && i && a && o && Qy.queueMeasureRequest(Ts(i), t.current, n(t.current)));
  });
}
function Fs(e) {
  let t = e.closest(`[data-framer-component-container]`);
  t && Qy.queueMeasureRequest(Ts(t.id), t, js(t));
}
function Is(e) {
  e.willChange = `transform`;
  let t = U.current() === U.canvas;
  kb && t && (e.translateZ = Db);
}
function Ls(e) {
  ((e.willChange = `transform`), Rs(e, !0));
}
function Rs(e, t) {
  let n = U.current() === U.canvas;
  if (!kb || !n) return;
  let r = (L(e.transform) && e.transform) || ``;
  t ? r.includes(Ob) || (e.transform = r + Ob) : (e.transform = r.replace(Ob, ``));
}
function zs(e, t, n, r = !0) {
  if (!e) return;
  let i = Gy(e.style),
    a = n || i[t],
    o = () => {
      Bs(a) && (i[t] = a);
    };
  ((i[t] = null), r ? Promise.resolve().then(o) : setTimeout(o, 0));
}
function Bs(e) {
  return L(e) || R(e) || Ke(e);
}
function Vs(e, t) {
  if (e.size < t) return;
  let n = Math.round(Math.random());
  for (let t of e.keys()) (++n & 1) != 1 && e.delete(t);
}
function Hs(e, t, n, r) {
  let i = t.get(n);
  if (i) return i;
  Vs(t, e);
  let a = r(n);
  return (t.set(n, a), a);
}
function Us(e, t) {
  let n = [e, t];
  return Nb.test(e) ? e : Hs(1e3, Pb, n, () => Mb.multiplyAlpha(e, t));
}
function Ws(e, t = 1) {
  let n;
  return (
    (n =
      `stops` in e
        ? e.stops
        : [
            { value: e.start, position: 0 },
            { value: e.end, position: 1 },
          ]),
    t === 1 ? n : n.map((e) => ({ ...e, value: Us(e.value, t) }))
  );
}
function Gs(e, t) {
  let n = 0;
  return (
    Ws(e, t).forEach((e) => {
      n ^= jb(e.value) ^ e.position;
    }),
    n
  );
}
function Ks(e) {
  return e && Fb.every((t) => t in e);
}
function qs(e) {
  return e && Ib.every((t) => t in e);
}
function Js({ background: e, backgroundColor: t }, n) {
  t
    ? typeof t == `string` || Oy(t)
      ? (n.backgroundColor = t)
      : Y.isColorObject(e) && (n.backgroundColor = e.initialValue || Y.toRgbString(e))
    : e &&
      ((e = py.get(e, null)),
      typeof e == `string` || Oy(e)
        ? (n.background = e)
        : Rb.isLinearGradient(e)
          ? (n.background = Rb.toCSS(e))
          : Bb.isRadialGradient(e)
            ? (n.background = Bb.toCSS(e))
            : Y.isColorObject(e) && (n.backgroundColor = e.initialValue || Y.toRgbString(e)));
}
function q(e, t, n, r) {
  (r === void 0 && (r = t), e[t] !== void 0 && (n[r] = e[t]));
}
function Ys(e) {
  return e ? e.left !== void 0 && e.right !== void 0 : !1;
}
function Xs(e) {
  return e ? e.top !== void 0 && e.bottom !== void 0 : !1;
}
function Zs(e) {
  if (!e) return {};
  let t = {};
  (e.preserve3d === !0
    ? (t.transformStyle = `preserve-3d`)
    : e.preserve3d === !1 && (t.transformStyle = `flat`),
    e.backfaceVisible === !0
      ? (t.backfaceVisibility = `visible`)
      : e.backfaceVisible === !1 && (t.backfaceVisibility = `hidden`),
    t.backfaceVisibility && (t.WebkitBackfaceVisibility = t.backfaceVisibility),
    e.perspective !== void 0 && (t.perspective = t.WebkitPerspective = e.perspective),
    e.__fromCanvasComponent ||
      (e.center === !0
        ? ((t.left = `50%`), (t.top = `50%`))
        : e.center === `x`
          ? (t.left = `50%`)
          : e.center === `y` && (t.top = `50%`)));
  let { cornerShape: n } = e;
  return (
    Le(n)
      ? (t.cornerShape = we(() => `superellipse(${n.get()})`))
      : n !== void 0 && (t.cornerShape = `superellipse(${n})`),
    q(e, `size`, t),
    q(e, `width`, t),
    q(e, `height`, t),
    q(e, `minWidth`, t),
    q(e, `minHeight`, t),
    q(e, `top`, t),
    q(e, `right`, t),
    q(e, `bottom`, t),
    q(e, `left`, t),
    q(e, `position`, t),
    q(e, `overflow`, t),
    q(e, `opacity`, t),
    e._border?.borderWidth || q(e, `border`, t),
    q(e, `borderRadius`, t),
    q(e, `radius`, t, `borderRadius`),
    q(e, `color`, t),
    q(e, `shadow`, t, `boxShadow`),
    q(e, `x`, t),
    q(e, `y`, t),
    q(e, `z`, t),
    q(e, `rotate`, t),
    q(e, `rotateX`, t),
    q(e, `rotateY`, t),
    q(e, `rotateZ`, t),
    q(e, `scale`, t),
    q(e, `scaleX`, t),
    q(e, `scaleY`, t),
    q(e, `skew`, t),
    q(e, `skewX`, t),
    q(e, `skewY`, t),
    q(e, `originX`, t),
    q(e, `originY`, t),
    q(e, `originZ`, t),
    Js(e, t),
    t
  );
}
function Qs(e) {
  for (let t in e)
    if (
      t === `drag` ||
      t.startsWith(`while`) ||
      (typeof Gy(e)[t] == `function` && t.startsWith(`on`) && !t.includes(`Animation`))
    )
      return !0;
  return !1;
}
function $s(e) {
  if (e.drag) return `grab`;
  for (let t in e) if (Hb.has(t)) return `pointer`;
}
function ec(e) {
  return tc(e) ? !0 : e.style ? !!tc(e.style) : !1;
}
function tc(e) {
  return Ub in e && (e[Ub] === `scroll` || e[Ub] === `auto`);
}
function nc(e) {
  let {
      left: t,
      top: n,
      bottom: r,
      right: i,
      width: a,
      height: o,
      center: s,
      _constraints: c,
      size: l,
      widthType: u,
      heightType: d,
      positionFixed: f,
      positionAbsolute: p,
    } = e,
    m = re(e.minWidth),
    h = re(e.minHeight),
    g = re(e.maxWidth),
    _ = re(e.maxHeight);
  return {
    top: re(n),
    left: re(t),
    bottom: re(r),
    right: re(i),
    width: re(a),
    height: re(o),
    size: re(l),
    center: s,
    _constraints: c,
    widthType: u,
    heightType: d,
    positionFixed: f,
    positionAbsolute: p,
    minWidth: m,
    minHeight: h,
    maxWidth: g,
    maxHeight: _,
  };
}
function rc(e) {
  let t = x(wb),
    { style: n, _initialStyle: r, __fromCanvasComponent: i, size: a } = e,
    o = nc(e),
    s = ms(o),
    c = {
      display: `block`,
      flex: n?.flex ?? `0 0 auto`,
      userSelect: U.current() === U.preview ? void 0 : `none`,
    };
  e.__fromCanvasComponent ||
    (c.backgroundColor = e.background === void 0 ? `rgba(0, 170, 255, 0.3)` : void 0);
  let l = !Qs(e) && !e.__fromCanvasComponent && !ec(e),
    u = !e.style || !(`pointerEvents` in e.style);
  l && u && (c.pointerEvents = `none`);
  let d = A.Children.count(e.children) > 0 &&
      A.Children.toArray(e.children).every((e) => typeof e == `string` || typeof e == `number`) && {
        display: `flex`,
        alignItems: `center`,
        justifyContent: `center`,
        textAlign: `center`,
      },
    f = Zs(e);
  (a === void 0 && !i && (Ys(f) || (c.width = Wb.width), Xs(f) || (c.height = Wb.height)),
    o.minWidth !== void 0 && (c.minWidth = o.minWidth),
    o.minHeight !== void 0 && (c.minHeight = o.minHeight));
  let p = {};
  (rs(o) &&
    s &&
    !hs(e) &&
    (p = { left: s.x, top: s.y, width: s.width, height: s.height, right: void 0, bottom: void 0 }),
    Object.assign(c, d, r, f, p, n),
    Object.assign(c, {
      overflowX: c.overflowX ?? c.overflow,
      overflowY: c.overflowY ?? c.overflow,
      overflow: void 0,
    }),
    Ab.applyWillChange(e, c, !0));
  let m = c;
  c.transform || (m = { x: 0, y: 0, ...c });
  let h = Co();
  return (
    e.positionSticky
      ? (!h || Qy.isOnPageCanvas || t) &&
        ((m.position = `sticky`),
        (m.willChange = `transform`),
        (m.top = e.positionStickyTop),
        (m.right = e.positionStickyRight),
        (m.bottom = e.positionStickyBottom),
        (m.left = e.positionStickyLeft))
      : h &&
        (e.positionFixed
          ? (m.position = Qy.isOnPageCanvas ? `fixed` : `absolute`)
          : e.positionAbsolute && (m.position = `absolute`)),
    `rotate` in m && m.rotate === void 0 && delete m.rotate,
    [m, s]
  );
}
function ic(e) {
  let t = {};
  for (let n in e)
    (pe(n) || qy(n)) && !Gb.has(n)
      ? (t[n] = Gy(e)[n])
      : (n === `positionTransition` || n === `layoutTransition`) &&
        ((t.layout = !0),
        typeof Gy(e)[n] != `boolean` && !e.transition && (t.transition = Gy(e)[n]));
  return t;
}
function ac(e) {
  return `data-framer-name` in e;
}
function oc(e, t, n, r) {
  if (r) return n ? { width: n.width, height: n.height } : 1;
  let { _usesDOMRect: i } = e,
    { widthType: a = 0, heightType: o = 0, width: s, height: c } = t;
  return n && !i
    ? n
    : a === 0 && o === 0 && typeof s == `number` && typeof c == `number`
      ? { width: s, height: c }
      : i || e.positionFixed || e.positionAbsolute
        ? 2
        : 0;
}
function sc(e) {
  return /* @__PURE__ */ T(P.div, { layoutId: Jb, style: Zb, children: e.children });
}
function cc(e, t) {
  Ve(e) ? e(t) : lc(e) && (e.current = t);
}
function lc(e) {
  return z(e) && `current` in e;
}
function uc() {
  let e = bo(() => /* @__PURE__ */ new Set()),
    t = bo(() => /* @__PURE__ */ new Map());
  return bo(() => (n, r) => ({
    get current() {
      return n.current;
    },
    set current(i) {
      i !== n.current &&
        ((n.current = i),
        r && r(i),
        t.forEach((e, t) => {
          e ? e() : t(null);
        }),
        i === null
          ? (t.clear(), e.clear())
          : e.forEach((e) => {
              let n = e(i);
              t.set(e, n);
            }));
    },
    observe(r) {
      e.add(r);
      let i = n.current;
      if (i) {
        let e = r(i);
        t.set(r, e);
      }
    },
    unobserve(n) {
      if (!n || (e.delete(n), !t.has(n))) return;
      let r = t.get(n);
      (r ? r() : n(null), t.delete(n));
    },
  }));
}
function dc(e) {
  let t = h(null),
    n = uc();
  return bo(() => (lc(e) ? n(e) : Ve(e) ? n(t, e) : n(t)));
}
function fc(e, t, n) {
  let r = h(),
    i = h();
  (Ti(
    () => {
      i.current !== void 0 && (i.current = !0);
    },
    n ?? [{}]
  ),
    e &&
      i.current !== !1 &&
      ((i.current = !1), e.unobserve(r.current), e.observe(t), (r.current = t)));
}
function pc(e, t, n, r, i, a, o) {
  let s = e.get(t);
  return (
    (!s || s.root !== r?.current) &&
      ((s = new Qb({ root: r?.current, rootMargin: a, threshold: o })), e.set(t, s)),
    s.observeElementWithCallback(n, i),
    () => {
      s.unobserve(n);
    }
  );
}
function mc(e, t, n) {
  let r = bo(() => `${n.rootMargin}`),
    i = x($b),
    { enabled: a, root: o, rootMargin: s, threshold: c } = n;
  fc(
    e,
    (e) => {
      if (a && e !== null) return pc(i, r, e, o, t, s, c);
    },
    [a, t, o, s, c]
  );
}
function hc(e, t, n) {
  let r = A.useRef({ isInView: !1, hasAnimatedOnce: !1 }),
    { enabled: i, animateOnce: a, threshold: o, rootMargin: s = `0px 0px 0px 0px` } = n,
    c = A.useCallback(
      (e) => {
        let { isInView: n, hasAnimatedOnce: i } = r.current,
          s = _c(e, o?.y ?? 0);
        if (s && !n) {
          if (a && i) return;
          ((r.current.hasAnimatedOnce = !0), (r.current.isInView = !0), t(!0));
        } else if (!s && n) {
          if (((r.current.isInView = !1), a)) return;
          t(!1);
        }
      },
      [a, o?.y, t]
    );
  ex(e, c, { threshold: tx, rootMargin: s, enabled: i ?? !0 });
}
function gc(e, t) {
  return t.height === 0 ? 0 : e.height / Math.min(t.height, H.innerHeight);
}
function _c({ boundingClientRect: e, intersectionRect: t, isIntersecting: n }, r) {
  return e.height === 0 ? n : n && gc(t, e) >= r;
}
function vc() {
  return /* @__PURE__ */ new Map();
}
function yc() {
  return bo(vc);
}
function bc(e, t = []) {
  let { register: n, deregister: r } = x(ox);
  j(() => {
    if (e) return (n(e), () => r(e));
  }, [n, r, ...t]);
}
function xc(e, t) {
  return !(
    t.isCurrent === void 0 ||
    e.isCurrent !== t.isCurrent ||
    e.isPrevious !== t.isPrevious ||
    (t.isCurrent && e.isOverlayed !== t.isOverlayed)
  );
}
function Sc(e, t, n) {
  let r = { ...e };
  return (
    t &&
      (K(t.originX) && (r.originX = t.originX),
      K(t.originY) && (r.originY = t.originY),
      K(t.originZ) && (r.originZ = t.originZ)),
    n &&
      (K(n.originX) && (r.originX = n.originX),
      K(n.originY) && (r.originY = n.originY),
      K(n.originZ) && (r.originZ = n.originZ)),
    r
  );
}
function Cc(e) {
  if (!e || !(`rotateX` in e || `rotateY` in e || `z` in e)) return !1;
  let t = e.rotateX !== 0 || e.rotateY !== 0 || e.z !== 0,
    n =
      e?.transition?.rotateX.from !== 0 ||
      e?.transition?.rotateY.from !== 0 ||
      e?.transition?.z.from !== 0;
  return t || n;
}
function wc(e) {
  switch (e?.appearsFrom ? e.appearsFrom : `right`) {
    case `right`:
      return fx.PushLeft;
    case `left`:
      return fx.PushRight;
    case `bottom`:
      return fx.PushUp;
    case `top`:
      return fx.PushDown;
  }
}
function Tc(e) {
  switch (e?.appearsFrom ? e.appearsFrom : `bottom`) {
    case `right`:
      return fx.OverlayLeft;
    case `left`:
      return fx.OverlayRight;
    case `bottom`:
      return fx.OverlayUp;
    case `top`:
      return fx.OverlayDown;
  }
}
function Ec(e) {
  switch (e?.appearsFrom ? e.appearsFrom : `bottom`) {
    case `right`:
      return fx.FlipLeft;
    case `left`:
      return fx.FlipRight;
    case `bottom`:
      return fx.FlipUp;
    case `top`:
      return fx.FlipDown;
  }
}
function Dc(e, t) {
  switch (t.type) {
    case `addOverlay`:
      return kc(e, t.transition, t.component);
    case `removeOverlay`:
      return Ac(e);
    case `add`:
      return jc(e, t.key, t.transition, t.component);
    case `remove`:
      return Pc(e);
    case `update`:
      return Oc(e, t.key, t.component);
    case `back`:
      return Mc(e);
    case `forward`:
      return Nc(e);
    default:
      return;
  }
}
function Oc(e, t, n) {
  return { ...e, containers: { ...e.containers, [t]: n } };
}
function kc(e, t, n) {
  let r = e.overlayStack[e.currentOverlay];
  if (r && r.component === n) return;
  let i = e.overlayItemId + 1,
    a = [...e.overlayStack, { key: `stack-${i}`, component: n, transition: t }];
  return {
    ...e,
    overlayStack: a,
    overlayItemId: i,
    currentOverlay: Math.max(0, Math.min(e.currentOverlay + 1, a.length - 1)),
    previousOverlay: e.currentOverlay,
  };
}
function Ac(e) {
  return { ...e, overlayStack: [], currentOverlay: -1, previousOverlay: e.currentOverlay };
}
function jc(e, t, n, r) {
  (e.containers[t] || (e.containers[t] = r),
    (e.history = e.history.slice(0, e.current + 1)),
    (e.visualIndex = Math.max(e.history.length, 0)));
  let i = e.history[e.history.length - 1],
    a = i?.key === t;
  if (((e.overlayStack = []), a && e.currentOverlay > -1))
    return { ...e, currentOverlay: -1, previousOverlay: e.currentOverlay };
  if (a) return;
  let o = e.containerVisualIndex[t],
    s = e.containerIsRemoved[t],
    c = i?.key && n.withMagicMotion ? zc(t, o, s, e.history) : !0;
  e.history.push({
    key: t,
    transition: n,
    visualIndex: c ? Math.max(e.visualIndex, 0) : e.containerVisualIndex[t],
  });
  let l = e.current + 1,
    u = e.current;
  for (let t in e.containerIndex)
    e.containerIndex[t] === l && (e.containerIndex[t] = Lc(t, e.history));
  e.containerIndex[t] = l;
  let { containerVisualIndex: d, containerIsRemoved: f } = Fc(e, t, c),
    p = Rc(l, u, e.history, e.containerIndex, e.transitionForContainer);
  return {
    ...e,
    current: l,
    previous: u,
    containerVisualIndex: d,
    containerIsRemoved: f,
    transitionForContainer: p,
    previousTransition: null,
    currentOverlay: -1,
    historyItemId: e.historyItemId + 1,
    previousOverlay: e.currentOverlay,
  };
}
function Mc(e) {
  let t = { ...e.containers },
    n = Pc(e);
  if (n) return ((n.containers = t), n);
}
function Nc(e) {
  let t = e.history[e.current + 1];
  if (!t) return;
  let { key: n, transition: r, component: i } = t,
    a = [...e.history],
    o = jc(e, n, r, i);
  if (o) return ((o.history = a), o);
}
function Pc(e) {
  let t = e.history.slice(0, e.current + 1);
  if (t.length === 1) return;
  let n = t.pop();
  if (!n) return;
  let r = t[t.length - 1];
  (B(r, `The navigation history must have at least one component`),
    (e.containerIndex[r.key] = t.length - 1),
    t.every((e) => e.key !== n.key) && delete e.containers[n.key]);
  let i = e.current - 1,
    a = e.current,
    {
      containerIsRemoved: o,
      containerVisualIndex: s,
      previousTransition: c,
      visualIndex: l,
    } = Ic(e, r, n),
    u = Rc(i, a, e.history, e.containerIndex, e.transitionForContainer);
  return {
    ...e,
    current: i,
    previous: a,
    containerIsRemoved: o,
    containerVisualIndex: s,
    previousTransition: c,
    visualIndex: l,
    transitionForContainer: u,
  };
}
function Fc(e, t, n) {
  let r = {
    containerVisualIndex: { ...e.containerVisualIndex },
    containerIsRemoved: { ...e.containerIsRemoved },
  };
  if (n) ((r.containerVisualIndex[t] = e.history.length - 1), (r.containerIsRemoved[t] = !1));
  else {
    let n = e.containerVisualIndex[t];
    for (let [t, i] of Object.entries(e.containerVisualIndex))
      n !== void 0 && i > n && (r.containerIsRemoved[t] = !0);
  }
  return r;
}
function Ic(e, t, n) {
  let r = [t.key, n.key],
    i = e.history[e.history.length - 2],
    a = e.previousTransition === null ? null : { ...e.previousTransition },
    o = {
      containerIsRemoved: { ...e.containerIsRemoved },
      containerVisualIndex: { ...e.containerVisualIndex },
      previousTransition: a,
      visualIndex: e.visualIndex,
    };
  i && r.push(i.key);
  let s = e.containerVisualIndex[t.key],
    c = e.containerVisualIndex[n.key],
    l =
      (s !== void 0 && c !== void 0 && s <= c) ||
      (t.visualIndex !== void 0 && t.visualIndex < e.history.length - 1),
    u = t.visualIndex;
  return (
    l
      ? ((o.containerIsRemoved[n.key] = !0),
        (o.containerVisualIndex[t.key] = u === void 0 ? e.history.length - 1 : u))
      : ((o.visualIndex = e.visualIndex + 1), (o.containerVisualIndex[t.key] = e.visualIndex + 1)),
    n.transition.withMagicMotion && (o.previousTransition = n.transition || null),
    (e.containerIsRemoved[t.key] = !1),
    o
  );
}
function Lc(e, t) {
  for (let n = t.length; n > t.length; n--) if (t[n]?.key === e) return n;
  return -1;
}
function Rc(e, t, n, r, i) {
  let a = { ...i };
  for (let [i, o] of Object.entries(r)) {
    let r = Bc(o, { current: e, previous: t, history: n });
    r && (a[i] = r);
  }
  return a;
}
function zc(e, t, n, r) {
  return n || t === void 0
    ? !0
    : t === 0
      ? !1
      : r.slice(t, r.length).some((t) => t.key === e)
        ? !0
        : !r.slice(0, t - 1).some((t) => t.key === e);
}
function Bc(e, t) {
  let { current: n, previous: r, history: i } = t;
  if (e === n || e === r) {
    if (e === n && n > r) {
      let t = i[e];
      return Vc(`enter`, t?.transition.enter, t?.transition.animation);
    }
    if (e === r && n > r) {
      let t = i[e + 1];
      return Vc(`exit`, t?.transition.exit, t?.transition.animation);
    }
    if (e === n && n < r) {
      let t = i[e + 1];
      return Vc(`enter`, t?.transition.exit, t?.transition.animation);
    }
    if (e === r && n < r) {
      let t = i[e];
      return Vc(`exit`, t?.transition.enter, t?.transition.animation);
    }
  }
}
function Vc(e, t, n) {
  let r = {},
    i = {};
  return (
    mx.forEach((e) => {
      ((r[e] = lx[e]), (i[e] = { ...n, from: lx[e] }));
    }),
    t &&
      Object.keys(t).forEach((a) => {
        if (t[a] === void 0) return;
        let o = t[a],
          s = typeof t[a] == `string` ? `${Gy(lx)[a]}%` : Gy(lx)[a];
        ((Gy(r)[a] = e === `enter` ? s : o),
          (i[a] = { ...n, from: e === `enter` ? o : s, velocity: 0 }));
      }),
    { ...r, transition: { ...i } }
  );
}
function Hc(e) {
  let t, n;
  return (
    e.current === -1 ? (n = e.history[e.previous]) : (t = e.history[e.current]),
    { currentOverlayItem: t, previousOverlayItem: n }
  );
}
function Uc({ currentOverlayItem: e }) {
  return e?.transition?.exit;
}
function Wc({ currentOverlayItem: e, previousOverlayItem: t }) {
  return e?.transition?.animation
    ? e.transition.animation
    : t?.transition?.animation
      ? t.transition.animation
      : vx;
}
function Gc({ currentOverlayItem: e, previousOverlayItem: t }) {
  return e ? e.transition.backfaceVisible : t?.transition?.backfaceVisible;
}
function Kc(e) {
  if (e.backdropColor) return e.backdropColor;
  if (e.overCurrentContext) return `rgba(4,4,15,.4)`;
}
function qc(e, t) {
  let { current: n, history: r } = t;
  if (e === n) {
    let t = r[e];
    return !t?.transition || t.transition.backfaceVisible;
  }
  if (e < n) {
    let t = r[e + 1];
    return !t?.transition || t.transition.backfaceVisible;
  }
  {
    let t = r[e];
    return !t?.transition || t.transition.backfaceVisible;
  }
}
function Jc(e, t) {
  let n = t.history[e];
  if (n) return n.transition.enter;
}
function Yc(e, t) {
  let { current: n, previous: r, history: i } = t;
  return (e === r && n > r) || (e === n && n < r)
    ? i[e + 1]?.transition?.backfaceVisible
    : i[e]?.transition?.backfaceVisible;
}
function Xc(e, t) {
  let { current: n, history: r } = t;
  if (e !== n) {
    if (e < n) {
      let t = r[e + 1];
      if (t?.transition) return t.transition.exit;
    } else {
      let t = r[e];
      if (t?.transition) return t.transition.enter;
    }
  }
}
function Zc(e, t) {
  let { current: n, previous: r, history: i } = t,
    a = r > n ? r : n;
  if (e < a) {
    let t = i[e + 1];
    if (t?.transition?.animation) return t.transition.animation;
  } else if (e !== a) {
    let t = i[e];
    if (t?.transition?.animation) return t.transition.animation;
  } else {
    let t = i[e];
    if (t?.transition.animation) return t.transition.animation;
  }
  return vx;
}
function Qc(e, t, n) {
  let { current: r, previous: i, history: a } = t;
  return !!((n && a.length > 1) || (e !== i && e !== r) || r === i);
}
function $c(e, t) {
  let { current: n, previous: r } = t;
  return e > n && e > r ? !1 : e === n;
}
function el(e) {
  return A.Children.map(e.component, (t) => {
    if (!Ko(t) || !Go(t) || !t.props) return t;
    let n = { style: t.props.style ?? {} },
      r = e?.transition?.position,
      i = !r || (r.left !== void 0 && r.right !== void 0),
      a = !r || (r.top !== void 0 && r.bottom !== void 0),
      o = `style` in t.props ? z(t.props.style) : !0;
    return (
      i && (`width` in t.props && (n.width = `100%`), o && (n.style.width = `100%`)),
      a && (`height` in t.props && (n.height = `100%`), o && (n.style.height = `100%`)),
      A.cloneElement(t, n)
    );
  });
}
function tl(e, t) {
  if (e.goBackOnTapOutside !== !1) return t;
}
function nl(e, t) {
  let n = he(),
    r = ce();
  return /* @__PURE__ */ T(_x, {
    ref: (e) => {
      t && (typeof t == `function` ? t(e) : (t.current = e));
    },
    ...e,
    resetProjection: n,
    skipLayoutAnimation: r,
    children: e.children,
  });
}
/** @license React v16.13.1
 * react-is.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
function rl(e) {
  return z(e) && xx in e;
}
function il(e) {
  return z(e) || Ve(e);
}
function al(e) {
  return !!e && Sx in e && e[Sx] === !0;
}
function ol(e) {
  try {
    switch (e.type) {
      case `string`:
      case `collectionreference`:
      case `color`:
      case `date`:
      case `link`:
      case `boxshadow`:
      case `padding`:
      case `borderradius`:
      case `gap`:
      case `dimension`:
        return L(e.defaultValue) ? e.defaultValue : void 0;
      case `sharedtype`: {
        if (!(`definition` in e) || !rl(e.definition)) return;
        let { definition: t } = e;
        switch (t.kind) {
          case `enum`:
            return L(e.defaultValue) && t.options.includes(e.defaultValue)
              ? e.defaultValue
              : void 0;
          default:
            t.kind;
            return;
        }
      }
      case `boolean`:
        return He(e.defaultValue) ? e.defaultValue : void 0;
      case `enum`:
        return Ge(e.defaultValue)
          ? void 0
          : e.options.includes(e.defaultValue)
            ? e.defaultValue
            : void 0;
      case `fusednumber`:
      case `number`:
        return R(e.defaultValue) ? e.defaultValue : void 0;
      case `transition`:
        return z(e.defaultValue) ? e.defaultValue : void 0;
      case `border`:
        return z(e.defaultValue) ? e.defaultValue : void 0;
      case `font`:
      case `location`:
        return z(e.defaultValue) ? e.defaultValue : void 0;
      case `linkrelvalues`:
        return Ue(e.defaultValue) ? e.defaultValue : void 0;
      case `multicollectionreference`:
        return Ue(e.defaultValue) ? e.defaultValue : void 0;
      case `object`: {
        let t = z(e.defaultValue) ? e.defaultValue : {};
        return (z(e.controls) && sl(t, e.controls), t);
      }
      case `array`:
        return Ue(e.defaultValue) ? e.defaultValue : void 0;
      case `motionvalue`:
      case `file`:
      case `image`:
      case `richtext`:
      case `pagescope`:
      case `eventhandler`:
      case `changehandler`:
      case `segmentedenum`:
      case `responsiveimage`:
      case `componentinstance`:
      case `slot`:
      case `ref`:
      case `scrollsectionref`:
      case `customcursor`:
      case `cursor`:
      case `trackingid`:
      case `vectorsetitem`:
        return;
      default:
        return;
    }
  } catch {
    return;
  }
}
function sl(e, t) {
  for (let n in t) {
    let r = t[n];
    if (!r) continue;
    let i = e[n];
    if (!Ge(i) || al(r)) continue;
    let a = ol(r);
    Ge(a) || (e[n] = a);
  }
}
function cl(e) {
  if (z(e.defaultProps)) return e.defaultProps;
  let t = {};
  return ((e.defaultProps = t), t);
}
function ll(e, t) {
  il(e) && sl(cl(e), t);
}
function ul(e, t) {
  Object.assign(e, { [Cx]: t });
}
function dl(e, t, n) {
  (Object.assign(e, { propertyControls: t }), fl(t), ll(e, t), n !== void 0 && ul(e, n));
}
function fl(e) {
  for (let t of Object.values(e))
    t?.type === `sharedtype` &&
      `definition` in t &&
      rl(t.definition) &&
      Object.isExtensible(t) &&
      Object.defineProperty(t, "options", { value: t.definition.options, configurable: !0 });
}
function pl(e) {
  return e.propertyControls;
}
function ml(e) {
  return kx in e;
}
function hl(e, t) {
  if (!ml(e)) return;
  let n = py.getNumber(e.opacity);
  n !== 1 && (t.opacity = n);
}
function gl(e) {
  let t = [];
  if (e && e.length) {
    let n = e.map((e) => `drop-shadow(${e.x}px ${e.y}px ${e.blur}px ${e.color})`);
    t.push(...n);
  }
  return t;
}
function _l(e, t) {
  if (!e.shadows || e.shadows.length === 0) return;
  let n = e.shadows.map((e) => `${e.x}px ${e.y}px ${e.blur}px ${e.color}`).join(`, `);
  n && (t.textShadow = n);
}
function vl(e, t) {
  let n = [];
  (K(e.brightness) && n.push(`brightness(${e.brightness / 100})`),
    K(e.contrast) && n.push(`contrast(${e.contrast / 100})`),
    K(e.grayscale) && n.push(`grayscale(${e.grayscale / 100})`),
    K(e.hueRotate) && n.push(`hue-rotate(${e.hueRotate}deg)`),
    K(e.invert) && n.push(`invert(${e.invert / 100})`),
    K(e.saturate) && n.push(`saturate(${e.saturate / 100})`),
    K(e.sepia) && n.push(`sepia(${e.sepia / 100})`),
    K(e.blur) && n.push(`blur(${e.blur}px)`),
    e.dropShadows && n.push(...gl(e.dropShadows)),
    n.length !== 0 && (t.filter = t.WebkitFilter = n.join(` `)));
}
function yl(e, t) {
  K(e.backgroundBlur) &&
    (t.backdropFilter = t.WebkitBackdropFilter = `blur(${e.backgroundBlur}px)`);
}
function bl(e, t) {
  (yl(e, t), vl(e, t));
}
function xl(e, t) {
  let n,
    r = (...r) => {
      (H.clearTimeout(n), (n = H.setTimeout(e, t, ...r)));
    };
  return (
    (r.cancel = () => {
      H.clearTimeout(n);
    }),
    r
  );
}
function Sl(...e) {
  return e.filter(Boolean).join(` `);
}
function Cl(e) {
  if (e.startsWith(Px)) return e.substr(Fx);
}
function wl(e, t, r) {
  let a = n.map(e, (e) => (w(e) ? i(e, t) : e));
  return r ? a : /* @__PURE__ */ T(g, { children: a });
}
function Tl(e) {
  let t = bo(() => El(e));
  return (t.useSetup(e), t.cloneAsElement);
}
function El(e) {
  let t = { forwardedRef: e, childRef: null, ref: null };
  t.ref = Dl(t);
  let r = (e, n) => {
      if (!t.forwardedRef && t.forwardedRef === e) {
        t.ref = n;
        return;
      }
      let r = !1;
      (t.childRef !== n && ((t.childRef = n), (r = !0)),
        t.forwardedRef !== e && ((t.forwardedRef = e), (r = !0)),
        r && (t.ref = Dl(t)));
    },
    a = !1;
  function o(o, s) {
    if (a)
      throw ReferenceError(
        `useCloneChildrenWithPropsAndRef: You should not call cloneChildrenWithPropsAndRef more than once during the render cycle.`
      );
    return (
      (a = !0),
      n.count(o) > 1 && e && ((t.forwardedRef = void 0), (t.ref = t.childRef)),
      n.map(o, (e) => {
        if (w(e)) {
          let n = `ref` in e ? e.ref : void 0;
          r(t.forwardedRef, n);
          let a = Ve(s) ? s(e.props) : s;
          return i(e, t.ref === n ? a : { ...a, ref: t.ref });
        }
        return e;
      })
    );
  }
  let s = function (e, t) {
    return /* @__PURE__ */ T(g, { children: o(e, t) });
  };
  return (
    (s.cloneAsArray = o),
    {
      useSetup: (e) => {
        ((a = !1), r(e, t.childRef));
      },
      cloneAsElement: s,
    }
  );
}
function Dl(e) {
  if (!e.forwardedRef) return e.childRef;
  let { forwardedRef: t, childRef: n } = e;
  return (e) => {
    (cc(n, e), cc(t, e));
  };
}
function Ol(e, t, n, r, i, a, o, s) {
  let c = A.Children.toArray(t),
    l = c[0];
  if (c.length !== 1 || !A.isValidElement(l))
    return (
      console.warn(`PropertyOverrides: expected exactly one React element for a child`, t),
      o(t, n)
    );
  let u = [],
    d = [];
  for (let [t] of Object.entries(r)) {
    if (t === i) continue;
    let n = e[t];
    if (!n || !Ml(l.props, n)) {
      d.push(t);
      continue;
    }
    let r = jl([t], a);
    r.length && u.push({ variants: r, propOverrides: n });
  }
  if (u.length === 0) return o(l, n);
  let f = jl([i, ...d], a);
  f.length && u.unshift({ variants: f });
  let p = [];
  for (let { variants: e, propOverrides: t } of u) {
    if (s && !e.includes(s)) continue;
    let c = s ? `active-branch` : e.join(`+`),
      d = /* @__PURE__ */ T(
        Lx.Provider,
        {
          value: { primaryVariantId: i, variants: new Set(e) },
          children: o(l, t ? { ...n, ...t } : n),
        },
        c
      ),
      f = Al(e, a, r);
    (f.length
      ? (B(u.length > 1, `Must branch out when there are hiddenClassNames`),
        (d = /* @__PURE__ */ T(
          `div`,
          { className: `${Rx} ${f.join(` `)}`, suppressHydrationWarning: !0, children: d },
          c
        )))
      : B(u.length === 1, `Cannot branch out when hiddenClassNames is empty`),
      p.push(d));
  }
  return (
    B(!s || p.length === 1, `Must render exactly one branch when activeVariantId is given`),
    s ? p : [...p, /* @__PURE__ */ T(`div`, { className: zx }, `property-overrides-separator`)]
  );
}
function kl(e) {
  return e.split(`-`)[2];
}
function Al(e, t, n) {
  let r = [];
  for (let [i, a] of Object.entries(n)) {
    let n = t && !t.has(i);
    e.includes(i) || n || r.push(`hidden-${kl(a)}`);
  }
  return r;
}
function jl(e, t) {
  return t ? e.filter((e) => t.has(e)) : e;
}
function Ml(e, t) {
  for (let n of Object.keys(t)) if (!gn(e[n], t[n], !0)) return !0;
  return !1;
}
function Nl(e, t, n) {
  return !n || !e ? t : { ...t, ...n[e] };
}
function Pl(e) {
  return A.forwardRef(({ optimized: t, ...n }, r) => {
    let i = A.useContext(Ix),
      a = A.useContext(Lx)?.variants,
      o = n[qx];
    o && !ir() && Gx.setAll(o, a, t ? n : null, i);
    let s = Yx(n);
    return /* @__PURE__ */ T(e, { ref: r, ...n, ...s });
  });
}
function Fl(e) {
  return L(e) || Array.isArray(e);
}
function Il(e) {
  return e in Qx;
}
function Ll(e, t) {
  let n = bo(() => ({ values: Zx(t ? e : void 0) }));
  return (
    A.useEffect(() => {
      if (!t)
        for (let e of Xx) {
          let t = Qx[e];
          Ge(t) || n.values[e].set(t);
        }
    }, [t]),
    n
  );
}
function Rl(
  {
    loopEffectEnabled: e,
    loopRepeatDelay: t,
    loopTransition: n,
    loopRepeatType: r,
    loop: i,
    loopPauseOffscreen: a,
  },
  s
) {
  let c = oe(),
    u = bo(Zx),
    d = h(!1),
    f = nS(),
    m = h(null),
    g = S(async () => {
      if (!i) return;
      let e = n || void 0,
        t = d.current && r === `mirror`,
        a = t ? Qx : i,
        o = t ? i : Qx;
      return (
        (d.current = !d.current),
        (m.current = Promise.all(
          Xx.map((t) => {
            if (!(c && t !== `opacity`))
              return (
                u[t].jump(o[t] ?? Qx[t]),
                new Promise((n) => {
                  let r = { ...e, onComplete: () => n() },
                    i = a[t] ?? o[t];
                  typeof i == `number` && Ae(u[t], i, r);
                })
              );
          })
        )),
        m.current
      );
    }, [i, r, n, c]),
    [_, v] = p(!1),
    y = h(!1),
    b = S(async () => {
      e && y.current && (await g(), await f(t ?? 0), b());
    }, [g, f, e, t]),
    x = S(() => {
      y.current || ((y.current = !0), l(() => v(!0)), b());
    }, [b]),
    C = S((e = !0) => {
      (Xx.forEach((e) => {
        u[e].stop();
      }),
        Xx.forEach((e) => {
          u[e].set(Qx[e]);
        }),
        (d.current = !1),
        e && ((y.current = !1), l(() => v(!1))));
    }, []),
    w = e && i,
    T = S(() => {
      document.hidden ? C(!1) : y.current && ((y.current = !1), x());
    }, [x, C]);
  (j(() => {
    if (w)
      return (
        document.addEventListener(`visibilitychange`, T),
        () => {
          document.removeEventListener(`visibilitychange`, T);
        }
      );
  }, [w, T]),
    j(() => {
      (w && a) || (w ? x() : C());
    }, [x, C, a, w]),
    j(() => () => C(), [C]));
  let E = h(!1),
    D = S(async () => {
      m.current && (await m.current, !E.current && C());
    }, [C]),
    O = S(
      (e) => {
        e.isIntersecting ? ((E.current = !0), x()) : ((E.current = !1), D());
      },
      [x, D]
    );
  ex(s, O, { enabled: w && a });
  let k = _ || !a;
  return o(() => ({ values: u, style: w && k ? $x : eS }), [w, k]);
}
function zl(e, t, n, r, i) {
  let a = n / 100 - 1;
  return (i ? (t - r) * a : 0) + -e * a;
}
function Bl(e, t, n) {
  let { speed: r = 100, offset: i = 0, adjustPosition: a = !1, parallaxTransformEnabled: o } = e,
    s = A.useRef(null),
    c = oe(),
    l = A.useCallback(
      (e) => (s.current === null || r === 100 ? 0 : zl(e, s.current, r, i, a)),
      [r, i, a]
    ),
    { scrollY: u } = ge(),
    d = se(u, l),
    f = ze(a && s.current === null ? `hidden` : n),
    p = ze(0),
    m = x($b);
  return (
    fc(
      t,
      (e) => {
        if (e === null || !o) return;
        let t = pc(m, `undefined`, e, null, (e) => {
          ((s.current = e.boundingClientRect.top),
            I.update(() => {
              (d.set(l(u.get())), a && f.set(n ?? `initial`));
            }),
            t());
        });
        return t;
      },
      [a, o]
    ),
    Cn(() => {
      o && d.set(0);
    }),
    { values: { y: c || !o ? p : d }, style: o ? { ...$x, visibility: f } : eS }
  );
}
function Vl(e) {
  return typeof e == `object` && !!e;
}
function Hl(e) {
  if (Vl(e)) return e?.transition;
}
function Ul(e, t, n, r, i, a) {
  let o = Hl(e);
  return Promise.all(
    Xx.map(
      (s) =>
        new Promise((c) => {
          if (n && s !== `opacity`) return c();
          let l = t.values[s];
          l.stop();
          let u = Vl(e) ? (e?.[s] ?? Qx[s]) : Qx[s];
          if ((Le(u) && (u = u.get()), !R(u))) return c();
          let d = je.get(r.current);
          d && d.setBaseTarget(s, u);
          let f;
          if (L(i) && !l?.hasAnimated && H.MotionHandoffAnimation) {
            let e = H.MotionHandoffAnimation(i, s, I);
            e && (f = e);
          } else L(i) && H.MotionCancelOptimisedAnimation?.(i, s, I);
          a ? l.set(u) : Ae(l, u, { ...o, velocity: 0, startTime: f, onComplete: () => c() });
        })
    )
  );
}
function Wl(
  { initial: e, animate: t, exit: n, presenceInitial: r, presenceAnimate: i, presenceExit: a },
  s,
  c,
  l,
  u
) {
  let d = r ?? e,
    f = i ?? t,
    p = a ?? n,
    [m, g] = N(),
    _ = h({ lastPresence: !1, lastAnimate: f, hasMounted: !1, running: !1 }),
    v = bo(() => {
      let e = d ?? l;
      if (!z(e)) return { values: Zx() };
      let t = {};
      for (let n in e) {
        let r = z(e) ? e[n] : void 0;
        R(r) && (t[n] = r);
      }
      return { values: Zx(t) };
    });
  fc(
    s,
    (e) => {
      let { hasMounted: t } = _.current;
      if (t && f) return;
      let n = je.get(e);
      if (n) {
        Object.assign(_.current, { hasMounted: !0 });
        for (let e in v.values) {
          if (!Il(e)) continue;
          let t = l?.[e];
          n.setBaseTarget(e, R(t) ? t : Qx[e]);
        }
      }
    },
    [f]
  );
  let y = oe();
  fc(s, (e) => {
    if (!c) {
      g?.();
      return;
    }
    if (e === null) return;
    if (m !== _.current.lastPresence) {
      (Object.assign(_.current, { lastPresence: m }),
        m
          ? d &&
            f &&
            (Object.assign(_.current, { running: !0 }),
            Ul(f, v, y, s, u).then(() => Object.assign(_.current, { running: !1 })))
          : p
            ? (Object.assign(_.current, { running: !0 }),
              Ul(p, v, y, s, u)
                .then(() => Object.assign(_.current, { running: !1 }))
                .then(() => g()))
            : g());
      return;
    }
    let { lastAnimate: t, running: n } = _.current;
    !gn(f, t) &&
      f &&
      (Object.assign(_.current, { lastAnimate: f }),
      Ul(f, v, y, s, u, !n).then(() => Object.assign(_.current, { running: !1 })));
  });
  let b = c && f;
  return o(() => ({ values: v.values, style: b ? $x : eS }), [b]);
}
function Gl(e, t) {
  let n = 0,
    r = e;
  for (; r && r !== t && r instanceof HTMLElement;) ((n += r.offsetTop), (r = r.offsetParent));
  return n;
}
function Kl(e, t = 0, n) {
  let r = [],
    i = [];
  for (let a = e.length; a >= 0; a--) {
    let { ref: o, offset: s } = e[a] ?? {};
    if (!o?.current) continue;
    let c = Gl(o.current, document.documentElement) - aS - (s ?? 0) - t,
      l = o.current?.clientHeight ?? 0,
      u = r[r.length - 1],
      d = Math.max(c + l, 0);
    (r.push(c),
      i.unshift(Math.max(c, 0), u === void 0 ? d : Math.min(d, Math.max(u - 1, 0))),
      n?.(a));
  }
  return i;
}
function ql(e, t = 0) {
  return e < t ? `up` : `down`;
}
function Jl(e, t, n = {}) {
  let { direction: r, target: i } = e ?? {},
    { repeat: a = !0, enabled: o = !0 } = n,
    s = Sn();
  A.useEffect(() => {
    if (!r || !o) return;
    let e,
      n = 0,
      s,
      c;
    return ne((o, { y: l }) => {
      if ((!a && c === i) || l.current > l.scrollLength || l.current < 0) return;
      let u = ql(l.current, e);
      e = l.current;
      let d = u !== s;
      if (((s = u), d)) n = l.current;
      else {
        if (Math.abs(l.current - n) < oS) return;
        let e = u === r ? i : void 0;
        (e !== c && t(e), (c = e));
      }
    });
  }, [s, r, a, i, o, t]);
}
function Yl(e, t, n) {
  let r = Kl(e, t),
    i = [...cS],
    a = r[0];
  if (!R(a)) return lS;
  if ((a > 1 && (r.unshift(0, a - 1), i.unshift(`initial`, `initial`)), n)) {
    let e = r[r.length - 1];
    if (!R(e)) return lS;
    (r.push(e + 1), i.push(`exit`));
  }
  return { inputRange: r, outputRange: i };
}
function Xl(e) {
  return {
    x: e?.x ?? Qx.x,
    y: e?.y ?? Qx.y,
    scale: e?.scale ?? Qx.scale,
    opacity: e?.opacity ?? Qx.opacity,
    transformPerspective: e?.transformPerspective ?? Qx.transformPerspective,
    rotate: e?.rotate ?? Qx.rotate,
    rotateX: e?.rotateX ?? Qx.rotateX,
    rotateY: e?.rotateY ?? Qx.rotateY,
    skewX: e?.skewX ?? Qx.skewX,
    skewY: e?.skewY ?? Qx.skewY,
    transition: e?.transition ?? void 0,
  };
}
function Zl({ opacity: e, targetOpacity: t, perspective: n, enter: r, exit: i, animate: a, ...o }) {
  return A.useMemo(
    () => ({
      initial: r ?? Xl({ ...o, opacity: e ?? t ?? 1, transformPerspective: n }),
      animate: a ?? Xl({ opacity: t }),
      exit: i ?? Xl(),
    }),
    [a, o, r, i, e, t, n]
  );
}
function Ql(e, t) {
  let n = oe(),
    r = Zl(e),
    i = e.styleAppearEffectEnabled,
    a = Ll(i ? r.initial : r.animate, i),
    s = A.useRef({
      isPlaying: !1,
      scheduledAppearState: void 0,
      lastAppearState: !e.styleAppearEffectEnabled,
    }),
    c = Sn(),
    l = A.useRef(),
    u = A.useCallback(async ({ transition: i, ...o }, s) => {
      let c = i ?? r.animate.transition ?? e.transition;
      await l.current;
      let u = je.get(t.current);
      l.current = Promise.all(
        Xx.map((e) => {
          s && a.values[e].set(r.initial[e] ?? Qx[e]);
          let t = o[e] ?? Qx[e];
          return (
            u && typeof t != `object` && u.setBaseTarget(e, t),
            new Promise((r) => {
              if (n && e !== `opacity`) (R(t) && a.values[e].set(t), r());
              else {
                let n = { restDelta: e === `scale` ? 0.001 : void 0, ...c, onComplete: () => r() };
                typeof t == `number` && Ae(a.values[e], t, n);
              }
            })
          );
        })
      );
    }, []),
    d = e.animateOnce && s.current.lastAppearState === !0;
  hc(
    t,
    (e) => {
      let { isPlaying: t, lastAppearState: n } = s.current;
      t
        ? (s.current.scheduledAppearState = e)
        : ((s.current.scheduledAppearState = void 0),
          (s.current.lastAppearState = e),
          n !== e && u(e ? r.animate : r.exit, e));
    },
    {
      enabled: !e.targets && e.styleAppearEffectEnabled && !e.scrollDirection && !d,
      animateOnce: !!e.animateOnce,
      threshold: { y: e.threshold },
    }
  );
  let f = e.targets && i && !e.scrollDirection;
  return (
    A.useEffect(() => {
      if (!f) return;
      let t = { initial: !0 },
        n = `initial`;
      return ne((i, { y: a }) => {
        let { targets: o } = e;
        if (!o || !o[0] || (o[0].ref && !o[0].ref.current)) return;
        let { inputRange: s, outputRange: c } = Yl(
          o,
          (e.threshold ?? 0) * a.containerLength,
          !!e.exit
        );
        if (s.length === 0 || s.length !== c.length) return;
        let l = te(a.current, s, c);
        if ((e.animateOnce && t[l]) || ((t[l] = !0), n === l)) return;
        n = l;
        let d = Gy(r)[l];
        d && u(d);
      });
    }, [c, f]),
    Jl(e.scrollDirection, (e) => void u(e ?? r.animate), { enabled: i, repeat: !e.animateOnce }),
    Cn(() => {
      if (i && (e.targets || e.scrollDirection))
        for (let e of Xx) a.values[e].set(r.initial?.[e] ?? Qx[e]);
    }),
    o(() => ({ values: a.values, style: i ? $x : eS }), [i])
  );
}
function $l(e, t) {
  let n = A.useRef({});
  A.useEffect(() => {
    if (t !== void 0)
      for (let r of x_(e)) {
        let i = e[r],
          a,
          o;
        function s() {
          let e = n.current[r];
          (e && e.stop(),
            (n.current[r] = De({
              keyframes: [i.get(), o],
              velocity: i.getVelocity(),
              ...t,
              restDelta: 0.001,
              onUpdate: a,
            })));
        }
        i.attach((e, t) => ((o = e), (a = t), I.postRender(s), i.get()));
      }
  }, [JSON.stringify(t)]);
}
function eu(e, t) {
  let n = fS();
  return {
    inputRange: Kl(e, t, (t) => {
      let r = e[t - 1]?.target,
        i = e[t]?.target;
      for (let e of Xx) n[e]?.unshift(r?.[e] ?? 0, i?.[e] ?? 0);
    }),
    effectKeyOutputRange: n,
  };
}
function tu(e) {
  let t = fS();
  for (let { target: n } of e) for (let e of Xx) t[e]?.push(n[e]);
  return t;
}
function nu(
  {
    transformTrigger: e,
    styleTransformEffectEnabled: n,
    transformTargets: r,
    spring: i,
    transformViewportThreshold: a = 0,
  },
  o
) {
  let s = oe(),
    c = Ll(dS(r, s), n),
    l = !n || !r,
    u = e === `onScrollTarget`,
    d = Sn();
  return (
    t(() => {
      if (!l && u)
        return ne((e, { y: t }) => {
          if (!r[0] || (r[0].ref && !r[0].ref.current)) return;
          let { inputRange: n, effectKeyOutputRange: i } = eu(r, a * t.containerLength);
          if (n.length !== 0)
            for (let e of Xx)
              (s && e !== `opacity`) ||
                (n.length === i[e].length &&
                  i[e][0] !== void 0 &&
                  c.values[e].set(te(t.current, n, i[e])));
        });
    }, [s, u, a, r, l]),
    fc(
      o,
      (t) => {
        if (l || u || t === null) return;
        let n = tu(r);
        return ne(
          (e, { y: t }) => {
            for (let e of Xx)
              (s && e !== `opacity`) ||
                (pS.length === n[e].length &&
                  n[e][0] !== void 0 &&
                  c.values[e].set(te(t.progress, pS, n[e])));
          },
          e === `onInView` ? { target: t ?? void 0, offset: [`start end`, `end end`] } : void 0
        );
      },
      [d, s, e, u, r, l]
    ),
    $l(c.values, i),
    Cn(() => {
      if (l) return;
      let e = dS(r, s);
      for (let t of Xx) c.values[t].set(e?.[t] ?? Qx[t]);
    }),
    A.useMemo(() => ({ values: c.values, style: n ? $x : eS }), [n])
  );
}
function ru(e, t, n) {
  return (!(e in n) && t in n) || n[e] === !0;
}
function iu(e) {
  let t = {
    parallax: {},
    styleAppear: {},
    styleTransform: {},
    presence: { animate: e.animate, initial: e.initial, exit: e.exit },
    loop: {},
    forwardedProps: {},
    targetOpacityValue: e.__targetOpacity,
    withPerspective: e.__perspectiveFX,
    inSmartComponent: e.__smartComponentFX,
  };
  for (let n in e) {
    if (n === `__targetOpacity` || n === `__perspectiveFX` || n === `__smartComponentFX`) continue;
    let r = Cl(n);
    if (r) {
      for (let i of hS)
        if (mS[i]?.has(r)) {
          t[i][r] = Gy(e)[n];
          break;
        }
    } else t.forwardedProps[n] = Gy(e)[n];
  }
  return (
    (t.parallax.parallaxTransformEnabled = ru(`parallaxTransformEnabled`, `speed`, t.parallax)),
    (t.styleAppear.styleAppearEffectEnabled = ru(
      `styleAppearEffectEnabled`,
      `animateOnce`,
      t.styleAppear
    )),
    t
  );
}
function au(e) {
  return z(e) && vS in e;
}
function ou(e, t) {
  if (!e || !z(e)) return t;
  for (let n in e) {
    let r = e[n];
    Le(r) && Il(n) && R(r.get()) && t[n].push(r);
  }
}
function su(e) {
  return L(e) || Array.isArray(e);
}
function cu({ componentIdentifier: e, children: t }) {
  return t(x(bS)[e] ?? {});
}
function lu() {
  return A.useContext(xS);
}
function uu(e) {
  let t = Os(e),
    { layoutIdKey: n, duplicatedFrom: r, ...i } = e;
  return { layoutId: t, ...i };
}
function du(e) {
  return (
    e instanceof Error &&
    (e.message.includes(`A component suspended while responding to synchronous input.`) ||
      e.message.includes(`Minified React error #426`))
  );
}
function fu() {
  if (M === void 0 || DS)
    return /* @__PURE__ */ T(`div`, {
      hidden: !0,
      dangerouslySetInnerHTML: { __html: `<!-- SuspenseThatPreservesDOM fallback rendered -->` },
    });
  throw kS;
}
function pu({ children: e }) {
  return x(jS)
    ? /* @__PURE__ */ T(g, { children: e })
    : /* @__PURE__ */ T(y, { fallback: AS, children: e });
}
function mu() {
  return /* @__PURE__ */ T(`div`, {
    hidden: !0,
    dangerouslySetInnerHTML: { __html: `<!-- Code boundary fallback rendered -->` },
  });
}
function hu(e, t) {
  if (!mt || Math.random() > 0.01) return;
  let n = e instanceof Error && typeof e.stack == `string` ? e.stack : null,
    r = t?.componentStack;
  Ln(`published_site_load_recoverable_error`, {
    message: String(e),
    stack: n,
    componentStack: n ? void 0 : r,
  });
}
function gu(...e) {
  console.error(...e);
}
function _u() {
  return U.current() !== U.canvas;
}
function vu({ getErrorMessage: e, fallback: t, children: n }) {
  return _u()
    ? /* @__PURE__ */ T(yu, {
        fallback: t,
        children: /* @__PURE__ */ T(NS, { fallback: t, getErrorMessage: e, children: n }),
      })
    : n;
}
function yu({ children: e, fallback: t = MS }) {
  return M === void 0
    ? /* @__PURE__ */ T(y, { fallback: t, children: e })
    : /* @__PURE__ */ T(pu, { children: e });
}
function bu() {
  return /* @__PURE__ */ T(`div`, {
    style: {
      padding: `12px 16px`,
      borderWidth: 1,
      borderRadius: 6,
      borderStyle: `solid`,
      borderColor: `rgba(149, 149, 149, 0.15)`,
      backgroundColor: `rgba(149, 149, 149, 0.1)`,
      fontSize: 12,
      color: `#a5a5a5`,
    },
    children: `Code component disabled`,
  });
}
function xu() {
  return A.useContext(FS);
}
function Su() {
  let e = xu();
  return A.useMemo(() => {
    if (!e) return;
    let t = e;
    for (; t.parent && t.parent.level > 0;) t = t.parent;
    return t;
  }, [e]);
}
function Cu({ children: e, scopeId: t, nodeId: n }) {
  let r = xu(),
    i = A.useMemo(
      () => ({ level: (r?.level ?? 0) + 1, scopeId: t, nodeId: n, parent: r }),
      [t, n, r]
    );
  return /* @__PURE__ */ T(FS.Provider, { value: i, children: e });
}
function wu(e, t) {
  return `${IS}${e}:${t}`;
}
function Tu(e, t) {
  return Du(`component`, e, t);
}
function Eu(e, t) {
  return Du(`override`, e, t);
}
function Du(e, t, n) {
  return `A code ${e} crashed while rendering due to the error above. To find and fix it, open the project in the editor → open Quick Actions (press Cmd+K or Ctrl+K) → paste this: ${wu(t, n)} → click “Show Layer”.`;
}
function Ou(e, t, n, r, i, a) {
  let o = Au(e, t, n, a);
  return (o && !i && r) || (o && i);
}
function ku(e, t, n, r) {
  return Au(e, t, n, r);
}
function Au(e, t, n, r) {
  return !!(Ge(n) || (n === 1 && r && e === t));
}
function ju(e, t, n, r, i, a) {
  let o = xu();
  if (Ge(t) || Ge(n)) return /* @__PURE__ */ T(PS, { children: e });
  let { disableCustomCode: s } = TS();
  return s && r
    ? /* @__PURE__ */ T(bu, {})
    : (Ou(t, o?.scopeId, o?.level, r ?? !1, i ?? !1, a ?? !1) &&
        (e = /* @__PURE__ */ T(vu, {
          getErrorMessage: Tu.bind(null, t, n),
          fallback: null,
          children: e,
        })),
      i && (e = /* @__PURE__ */ T(Cu, { scopeId: t, nodeId: n, children: e })),
      e);
}
function Mu() {
  if (zS !== void 0 || M === void 0) return;
  let e = H.matchMedia(`(any-hover: hover)`);
  ((zS = e.matches),
    e.addEventListener(`change`, function (e) {
      let t = e.matches;
      if (t !== zS) {
        zS = t;
        for (let e of BS) e();
      }
    }));
}
function Nu() {
  return (Mu(), Pu());
}
function Pu() {
  return zS ?? !1;
}
function Fu(e) {
  return (
    BS.add(e),
    Mu(),
    () => {
      BS.delete(e);
    }
  );
}
function Iu(e = !1) {
  let [t, n] = p(e);
  return (
    Rv(function () {
      function e(e = !0) {
        let t = Pu();
        e ? l(() => n(t)) : n(t);
      }
      let t = Fu(e);
      return (e(!1), t);
    }, []),
    t
  );
}
function Lu(e, t, n) {
  let r = {};
  for (let [, i] of e)
    for (let e of i) {
      let i = r[e] ?? t[e] ?? n[e];
      i && (r[e] = i);
    }
  return r;
}
function Ru(e) {
  return !(!e || e.placement || e.alignment);
}
function zu(e) {
  switch (e) {
    case `start`:
      return `0%`;
    case `center`:
      return `-50%`;
    case `end`:
      return `-100%`;
    default:
      V(e);
  }
}
function Bu(e, t = `center`) {
  switch (e) {
    case `top`:
      return `${zu(t)}, -100%`;
    case `right`:
      return `0%, ${zu(t)}`;
    case `bottom`:
      return `${zu(t)}, 0%`;
    case `left`:
      return `-100%, ${zu(t)}`;
    default:
      return `-50%, -50%`;
  }
}
function Vu(e, t) {
  let n = document.elementFromPoint(e, t);
  for (; n;) {
    if (n === document.body) return;
    let e = n.getAttribute(`data-framer-cursor`);
    if (e) return e;
    if (n.hasAttribute(`data-framer-portal-id`)) {
      let e = n.getAttribute(qS);
      ((n = n.parentElement), e && (n = document.getElementById(e) ?? n));
    } else n = n.parentElement;
  }
}
function Hu(e) {
  let { registerCursors: n } = x(VS),
    r = bo(() => e),
    i = ee();
  t(() => n(r, i), [n, i]);
}
function Uu(e) {
  return !!(e && typeof e == `object` && YS in e);
}
function Wu(e) {
  return `${e.scopeId}:${e.nodeId}:${e.furthestExternalComponent?.scopeId}:${e.furthestExternalComponent?.nodeId}`;
}
function Gu() {
  return U.current() === U.canvas;
}
function Ku(e) {
  return e !== void 0 && !!(e.startsWith(`#`) || e.startsWith(`/`) || e.startsWith(`.`));
}
function qu(e, t) {
  try {
    return !!new URL(e).protocol;
  } catch {}
  return t;
}
function Ju(e, t, n, r) {
  if (L(e)) {
    let i = Ku(e);
    if (!t.routes || !t.getRoute || !n || !i) return;
    let [a] = e.split(`#`, 2);
    if (a === void 0) return;
    let [o] = a.split(`?`, 2);
    if (o === void 0) return;
    try {
      let { routeId: e } = ca(t.routes, o, o === ``, r);
      return t.getRoute(e);
    } catch {
      return;
    }
  }
  let { webPageId: i } = e;
  return t.getRoute?.(i);
}
function Yu(e) {
  return L(e) && e.startsWith(`data:${nC}`);
}
function Xu(e) {
  if (Yu(e))
    try {
      let t = new URL(e),
        n = t.pathname.substring(17),
        r = t.searchParams,
        i = r.has(QS) ? r.get(QS) : void 0,
        a,
        o = r.get($S),
        s = r.get(eC),
        c = r.get(tC);
      return (
        o &&
          s &&
          c &&
          (a = {
            collection: o,
            collectionItemId: s,
            pathVariables: Object.fromEntries(new URLSearchParams(c).entries()),
          }),
        { target: n === `none` ? null : n, element: i === `none` ? void 0 : i, collectionItem: a }
      );
    } catch {
      return;
    }
}
function Zu(e, t, n) {
  let r = t.getAttribute(`data-framer-page-link-target`),
    i,
    a;
  if (r) {
    i = t.getAttribute(`data-framer-page-link-element`) ?? void 0;
    let e = t.getAttribute(`data-framer-page-link-path-variables`);
    e && (a = Object.fromEntries(new URLSearchParams(e).entries()));
  } else {
    let e = t.getAttribute(`href`);
    if (!e) return !1;
    let n = Xu(e);
    if (!n?.target) return !1;
    ((r = n.target), (i = n.element ?? void 0), (a = n.collectionItem?.pathVariables));
  }
  let o = i ? t.dataset.framerSmoothScroll !== void 0 : void 0;
  return (e(r, i, Object.assign({}, n, a), o), !0);
}
function Qu(e) {
  if (!Yu(e)) return e;
  let t = Xu(e);
  if (!t) return;
  let { target: n, element: r, collectionItem: i } = t;
  if (n) return { webPageId: n, hash: r ?? void 0, pathVariables: $u(i) };
}
function $u(e) {
  if (!e) return;
  let t = {};
  for (let n in e.pathVariables) {
    let r = e.pathVariables[n];
    r && (t[n] = r);
  }
  return t;
}
function ed(e, t, r, i, a, s) {
  let c = x(rC),
    l = Su(),
    u = o(() => ({ scopeId: t, nodeId: r, furthestExternalComponent: l }), [t, r, l]),
    d = yn(),
    f = xn(),
    { locales: p } = Er(),
    m = o(() => {
      let e = Uu(i) ? i : Qu(i);
      if (e) return Ju(e, d, f, p);
    }, [f, i, d, p]),
    h = !!(!Gu() && c?.nodeId && u.nodeId),
    g = S(
      (e) => {
        a.href &&
          (e.preventDefault(),
          e.stopPropagation(),
          ur(e) ? rd(a.href, ``, `_blank`) : m ? a.navigate?.() : rd(a.href, a.rel, a.target));
      },
      [a, m]
    ),
    v = S(
      (e) => {
        a.href && (e.preventDefault(), e.stopPropagation(), rd(a.href, ``, `_blank`));
      },
      [a]
    ),
    y = S(
      (e) => {
        a.href &&
          e.key === `Enter` &&
          (e.preventDefault(),
          e.stopPropagation(),
          m ? a.navigate?.() : rd(a.href, a.rel, a.target));
      },
      [a, m]
    );
  fc(
    s,
    (e) => {
      e !== null && h && (e.dataset.hydrated = `true`);
    },
    [h]
  );
  let b = e;
  return (
    h &&
      (n.forEach(e, (e) => {
        nd(e) &&
          (B(
            td(c),
            "outerLink must have nodeId defined at this point; this was verified with `shouldReplaceLink` above"
          ),
          B(
            td(u),
            "innerLink must have nodeId defined at this point; this was verified with `shouldReplaceLink` above"
          ),
          ZS.collectNestedLink(c, u));
      }),
      (b = n.map(e, (e) => {
        if (!nd(e)) return e;
        let t = id(e.type),
          { children: n, ...r } = e.props,
          i = {
            ...r,
            "data-nested-link": !0,
            role: `link`,
            tabIndex: 0,
            onClick: g,
            onAuxClick: v,
            onKeyDown: y,
            as: r.as && id(r.as),
          },
          a = `ref` in e ? e.ref : void 0;
        return _(t, { ...i, ref: a }, n);
      }))),
    /* @__PURE__ */ T(rC.Provider, { value: u, children: b })
  );
}
function td(e) {
  return !Ge(e?.nodeId);
}
function nd(e) {
  return w(e) && (id(e.type) !== e.type || id(e.props.as) !== e.props.as);
}
function rd(e, t, n) {
  let r = document.createElement(`a`);
  ((r.href = e),
    t && (r.rel = t),
    n && (r.target = n),
    document.body.appendChild(r),
    r.click(),
    r.remove());
}
function id(e) {
  return e === `a` ? `span` : ve(e) && le(e) === `a` ? P.span : e;
}
function ad({ component: e, props: t }) {
  let n = x(Ix),
    r = _(e, t);
  if ((`variant` in t && t.variant != null) || !n) return r;
  let { activeVariantId: i, humanReadableVariantMap: a } = n;
  if (!i || !a) return r;
  let o = {};
  for (let [e, t] of Object.entries(a)) o[t] = { variant: e };
  return /* @__PURE__ */ T(Vx, { overrides: o, breakpoint: i, children: r });
}
function od(e) {
  oC = e;
}
function sd() {
  return oC;
}
function cd(e, t) {
  return e instanceof HTMLAnchorElement
    ? e
    : e instanceof Element
      ? e === t
        ? null
        : cd(e.parentElement, t)
      : null;
}
function ld({ children: e }) {
  return /* @__PURE__ */ T(pu, { children: e });
}
function ud(e) {
  return E(function (t, n) {
    return /* @__PURE__ */ T(ld, { children: /* @__PURE__ */ T(e, { ...t, ref: n }) });
  });
}
function dd(e, t, n, r, i, a) {
  let { webPageId: o, hash: s, pathVariables: c, hashVariables: l } = n;
  return pd(e, t, o, s, a, c, l, i, r);
}
function fd(e, t, n, r) {
  if (e.routes && e.getRoute && Ku(t))
    try {
      let [i, a] = t.split(`#`, 2);
      B(i !== void 0, `A href must have a defined pathname.`);
      let [o] = i.split(`?`, 2);
      B(o !== void 0, `A href must have a defined pathname.`);
      let s = o === ``,
        { routeId: c, pathVariables: l, localeId: u } = ca(e.routes, o, s, r),
        d = e.getRoute(c);
      if (d)
        return {
          routeId: c,
          route: d,
          href: t,
          elementId: a,
          pathVariables: Object.assign({}, n, l),
          locale: u ? r?.find(({ id: e }) => e === u) : void 0,
        };
    } catch {}
}
function pd(e, t, n, r, i, a, o, s, c) {
  let l = { ...i, ...a, ...s?.path },
    u = { ...i, ...o, ...s?.hash },
    d = e.getRoute?.(n),
    f = zi(d, {
      currentRoutePath: t?.path,
      currentRoutePathLocalized: t?.pathLocalized,
      currentPathVariables: t?.pathVariables,
      hash: r,
      pathVariables: l,
      hashVariables: u,
      preserveQueryParams: e.preserveQueryParams,
      siteCanonicalURL: e.siteCanonicalURL,
      localeId: c?.id,
    });
  return {
    routeId: n,
    route: d,
    href: f,
    elementId: f.split(`#`, 2)[1],
    pathVariables: l,
    locale: c ?? void 0,
  };
}
function md() {
  let e = x(cC),
    t = xn()?.pathVariables;
  return e || t;
}
function hd(e, { webPageId: t, hash: n, pathVariables: r }, i) {
  if (t !== e.id || n) return !1;
  if (e.path && e.pathVariables) {
    let t = Object.assign({}, i, r);
    for (let [, n] of e.path.matchAll(sC)) if (!n || e.pathVariables[n] !== t[n]) return !1;
  }
  return !0;
}
function gd() {
  return !!_a(`ss-only-routes`);
}
function _d(e) {
  if (M === void 0) return;
  let t = M.location.href,
    n;
  try {
    n = new URL(e, t);
  } catch {
    return;
  }
  return ((n.hash = ``), n);
}
function vd(e) {
  return ga(`rewrite`, e)?.description === `external`;
}
function yd() {
  if (!TS().checkServerSideRouter) return !1;
  if (fC === void 0) {
    let e = gd();
    ((pC = !e && nr() && ar() < 16.4), (fC = e || pC));
  }
  return fC;
}
function bd(e, t) {
  if (e.type === `opaqueredirect` || !e.ok) return { decision: `server` };
  let n = e.headers.get(`Framer-Location`);
  if (n)
    try {
      return { decision: `server`, redirectUrl: new URL(n, t).href };
    } catch {
      return { decision: `server` };
    }
  let r = e.headers.get(`Framer-Site-Id`);
  return r === null
    ? { decision: vd(e.headers.get(`server-timing`)) ? `server` : `client` }
    : { decision: r === sd() ? `client` : `server` };
}
async function xd(e) {
  let t = await fetch(e, {
    method: `HEAD`,
    redirect: `manual`,
    credentials: `same-origin`,
    headers: { "Framer-Navigation": `true` },
  });
  if (
    (pC &&
      t.type !== `opaqueredirect` &&
      t.status !== 0 &&
      t.ok &&
      !t.headers.has(`Framer-Location`) &&
      ((pC = !1), ga(`ss-only-routes`, t.headers.get(`server-timing`)) || (fC = !1)),
    t.status >= 500)
  )
    throw Error(`Transient response status ${t.status}`);
  return bd(t, e);
}
function Sd(e, t) {
  lC.has(e) && lC.set(e, t);
}
async function Cd(e) {
  await Yn(uC);
  try {
    Sd(e, await xd(e));
  } catch {
    lC.delete(e);
  }
}
async function wd(e) {
  try {
    let t = await xd(e);
    return (Sd(e, t), t);
  } catch {
    return (Cd(e), { decision: `server` });
  }
}
function Td(e) {
  if (!yd()) return;
  let t = _d(e);
  if (!t || t.origin !== M.location.origin) return;
  let n = t.href;
  lC.has(n) || lC.set(n, wd(n));
}
function Ed(e) {
  let t = _d(e);
  if (!t) return;
  let n = lC.get(t.href);
  return n && !Ze(n) ? n : void 0;
}
async function Dd(e) {
  let t = _d(e);
  if (!t) return;
  let n = lC.get(t.href);
  if (n) return Ze(n) ? Promise.race([n, Yn(dC).then(() => void 0)]) : n;
}
function Od() {
  let e = u.connection || u.mozConnection || u.webkitConnection || {},
    t = u.deviceMemory && u.deviceMemory < gC,
    n,
    r,
    i;
  function a() {
    ((n = e.effectiveType || ``),
      (r = e.saveData || n.includes(`2g`)),
      (i = n === `3g` || t ? _C : vC));
  }
  (e.addEventListener?.(`change`, a), a());
  let o = new IntersectionObserver(l, { threshold: hC }),
    s = 0;
  async function c(e, t) {
    if (r) return;
    Td(e.navigationUrl);
    let { id: n, preload: a } = e,
      l = xC.get(n);
    if (!l?.size || bC.has(n)) return;
    if (s >= i) {
      setTimeout(() => c(e, t), mC);
      return;
    }
    (++s, bC.add(n));
    let u = a()?.catch(() => {});
    (o.unobserve(t), yC.delete(t));
    for (let e of l) (o.unobserve(e), yC.delete(e));
    (l.clear(), xC.delete(n), await u, --s);
  }
  function l(e) {
    for (let t of e) {
      let e = t.target,
        n = yC.get(e);
      if (!n || bC.has(n.id)) {
        (o.unobserve(e), yC.delete(e));
        continue;
      }
      let r = n.id,
        i = xC.get(r),
        a = xC.get(r)?.size ?? 0;
      t.isIntersecting
        ? (i ? i.add(e) : xC.set(r, /* @__PURE__ */ new Set([e])), setTimeout(() => c(n, e), mC))
        : (i && i.delete(e), a <= 1 && xC.delete(r));
    }
  }
  return (e, t, n, r) => {
    if (!bC.has(n))
      return (
        yC.set(e, { id: n, preload: t, navigationUrl: r }),
        o.observe(e),
        () => {
          (yC.delete(e), o.unobserve(e));
        }
      );
  };
}
function kd(e, t) {
  let n = Ku(e),
    r = {
      href: e === `` || qu(e, n) ? e : `https://${e}`,
      target: Ad(t?.openInNewTab, n),
      rel: n ? void 0 : t?.rel,
    };
  return (
    t?.preserveParams && ((r.href = vr(r.href ?? e)), (r[`data-framer-preserve-params`] = !0)),
    t?.trackLinkClick &&
      (r.onClick = () => {
        t.trackLinkClick(e);
      }),
    r
  );
}
function Ad(e, t) {
  return e === void 0 ? (t ? void 0 : `_blank`) : e ? `_blank` : void 0;
}
function jd(e, t) {
  console.warn(
    $e(`Failed to resolve slug: ${e instanceof Error ? e.message : (t ?? `Unknown error`)}`)
  );
}
function Md(e, t, n) {
  try {
    let r = t?.get(e.collectionId);
    if (!r)
      return jd(void 0, `Couldn't find collection utils for collection id: "${e.collectionId}"`);
    let i = r.getSlugByRecordId(e.collectionItemId, n ?? void 0);
    return Ze(i) ? i.catch(jd) : i;
  } catch (e) {
    jd(e);
  }
}
async function Nd(e, t, n, r) {
  async function i(e) {
    if (!e) return {};
    let t = {};
    for (let i in e) {
      let a = e[i];
      B(a, `unresolvedSlug should be defined`);
      let o = Md(a, r, n),
        s = Ze(o) ? await o : o;
      s && (t[i] = s);
    }
    return t;
  }
  let [a, o] = await Promise.allSettled([i(e), i(t)]);
  return {
    path: a.status === `fulfilled` ? a.value : void 0,
    hash: o.status === `fulfilled` ? o.value : void 0,
  };
}
function Pd(e, t, n, r, i = []) {
  function a(e) {
    if (!e) return;
    let t = {};
    for (let a in e) {
      let o = e[a];
      if (!o) continue;
      let s = Md(o, r, n);
      Ze(s) ? i.push(s) : s && (t[a] = s);
    }
    return t;
  }
  let o = { path: a(e), hash: a(t) };
  return i.length > 0 ? Promise.allSettled(i) : o;
}
function Fd() {
  let e = Jn();
  return S((t, n, r, i = []) => Pd(t, n, r, e, i), [e]);
}
function Id({ nodeId: e, clickTrackingId: t, router: n, href: r, activeLocale: i }) {
  let a = Jn();
  return S(
    async (o) => {
      if (!n.pageviewEventData?.current) return;
      let s =
          n.pageviewEventData.current instanceof Promise
            ? await n.pageviewEventData.current
            : n.pageviewEventData.current,
        c = Uu(r) ? r : Qu(r);
      if (!Uu(c))
        return Ln(
          `published_site_click`,
          {
            ...s,
            href: o ? Ld(o) : null,
            nodeId: e ?? null,
            trackingId: t || null,
            targetRoutePath: null,
            targetWebPageId: null,
            targetCollectionItemId: null,
          },
          `eager`
        );
      let l = c.webPageId,
        u = n?.getRoute?.(l),
        d = u?.path ?? null,
        f = null;
      if (u?.collectionId && c.pathVariables) {
        let e = a?.get(u.collectionId);
        if (!e) return;
        let [t] = Object.values(c.pathVariables);
        if (L(t)) {
          let n = e.getRecordIdBySlug(t, i || void 0);
          f = (Ze(n) ? await n : n) ?? null;
        }
      }
      return Ln(
        `published_site_click`,
        {
          ...s,
          href: o ? Ld(o) : null,
          nodeId: e ?? null,
          trackingId: t ?? null,
          targetRoutePath: d,
          targetWebPageId: l,
          targetCollectionItemId: f,
        },
        `eager`
      );
    },
    [e, t, n, r, i, a]
  );
}
function Ld(e) {
  try {
    let t = new URL(e, H.document.baseURI);
    return t.origin === H.location.origin ? t.pathname + t.search + t.hash : t.href;
  } catch {
    return e;
  }
}
function Rd(e, t, n, r, i, a, o) {
  (n(), e.navigate?.(t, r, i, a, o));
}
function zd(e, t, n) {
  return async (r) => {
    let i = ur(r),
      a = cd(r.target),
      o = !a || a.getAttribute(`target`) === `_blank`,
      s = !i && !o,
      c = () => void t(e);
    s
      ? (r.preventDefault(), n(c))
      : (await fv({
          priority: `user-blocking`,
          ensureContinueBeforeUnload: !0,
          continueAfter: `paint`,
        }),
        c());
  };
}
function Bd(e, t, n) {
  return async (r) => {
    let i = await Vd(t);
    i.decision === `client` ? n(r) : Hd(t ?? e, r, i.redirectUrl);
  };
}
async function Vd(e) {
  return !e || !yd()
    ? { decision: `client` }
    : Ed(e) || (Td(e), (await Dd(e)) ?? { decision: `server` });
}
async function Hd(e, t, n) {
  (await fv({ priority: `user-blocking`, ensureContinueBeforeUnload: !0, continueAfter: `paint` }),
    t?.(),
    M.location.assign(Ud(e, n)));
}
function Ud(e, t) {
  if (!t) return e;
  try {
    let n = new URL(e, M.location.href),
      r = new URL(t);
    return (n.hash && !r.hash && (r.hash = n.hash), r.href);
  } catch {
    return t;
  }
}
function Wd(e) {
  let t = Ii(e);
  if (t && M.location.pathname === t) {
    let e = new URL(M.location.href);
    return ((e.pathname = `${t}/`), e.href);
  }
  return M.location.href;
}
function Gd(e, t, n) {
  if (t || M === void 0) return;
  let r = Wd(n),
    i;
  try {
    i = new URL(e, r);
  } catch {
    return;
  }
  let a = new URL(r);
  if (i.origin === a.origin && (i.pathname !== a.pathname || i.search !== a.search)) return i.href;
}
function Kd(e, t, n, r, i, a, o, s) {
  if (!n) return kd(e, r);
  let c = fd(t, e, s, o);
  if (!c) return kd(e, r);
  let { routeId: l, route: u, elementId: d, pathVariables: f, locale: p } = c;
  if (!u) return kd(e, r);
  let m = zi(u, {
      currentRoutePath: n.path,
      currentRoutePathLocalized: n.pathLocalized,
      currentPathVariables: n.pathVariables,
      hash: d,
      pathVariables: f,
      preserveQueryParams: t.preserveQueryParams && !ht,
      siteCanonicalURL: t.siteCanonicalURL,
      localeId: a,
    }),
    h = Ad(r.openInNewTab, !0),
    g = h === `_blank`,
    _ = Gd(m, g, t.siteCanonicalURL),
    v = { pathVariables: f, locale: p },
    y = Bd(m, _, (e) =>
      Rd(
        t,
        l,
        () =>
          i(l, v, { priority: `user-blocking`, yieldBeforePreload: !1, shouldLoadRouteData: !g }),
        d,
        f,
        r.smoothScroll,
        e
      )
    );
  return {
    href: m,
    target: h,
    onClick: zd(m, r.trackLinkClick, y),
    navigate: y,
    "data-framer-page-link-current":
      (n && hd(n, { webPageId: l, hash: d, pathVariables: f }, s)) || void 0,
    preload: () =>
      i(l, v, { priority: `background`, yieldBeforePreload: !0, shouldLoadRouteData: !g }),
    _routeId: l,
    _pathVariables: f,
    _locale: p,
    _navigationUrl: _,
  };
}
function qd(e, t, n) {
  let r = Jd(e.style, t.style),
    i = { ...e, ...t, ...(r && { style: r }), ref: n },
    { onTap: a, onClick: o } = t;
  if (!a && !o) return i;
  let { onClick: s, onTap: c } = e;
  return {
    ...i,
    onClick:
      o || s
        ? (e) => {
            (Ve(s) && s?.(e), o?.(e));
          }
        : void 0,
    onTap:
      a || c
        ? (e, t) => {
            (Ve(c) && c?.(e, t), a?.(e, t));
          }
        : void 0,
  };
}
function Jd(e, t) {
  let n = z(e) ? e : void 0,
    r = n && !We(n),
    i = t && !We(t);
  if (r || i) return { ...n, ...t };
}
function Yd(e, t, n) {
  if (!(t && Qn())) return e;
  let { onClick: r, ...i } = e;
  return r ? (n ? { ...i, onTap: r, onClick: Xd } : { ...i, onTap: r }) : e;
}
function Xd(e) {
  let t = cd(e.target);
  t && t.getAttribute(`target`) !== `_blank` && e.preventDefault();
}
function Zd(e, t, n, r, i, a) {
  let o = Uu(e) ? e : Qu(e);
  if (!Uu(o)) return L(e) ? kd(e).href : void 0;
  if (!t.getRoute || !t.currentRouteId) return;
  let s = t.getRoute(t.currentRouteId),
    {
      webPageId: c,
      hash: l,
      pathVariables: u,
      hashVariables: d,
      unresolvedHashSlugs: f,
      unresolvedPathSlugs: p,
    } = o,
    m = t.getRoute(c),
    h = p || f ? a?.(p, f) : void 0;
  if (Ze(h)) return;
  let g = Object.assign({}, t.currentPathVariables, n, u, h?.path),
    _ = Object.assign({}, t.currentPathVariables, n, d, h?.hash);
  return zi(m, {
    currentRoutePath: s?.path,
    currentRoutePathLocalized: s?.pathLocalized,
    currentPathVariables: t.currentPathVariables,
    hash: l,
    pathVariables: g,
    hashVariables: _,
    relative: !1,
    preserveQueryParams: t.preserveQueryParams,
    onlyHash: r,
    siteCanonicalURL: t.siteCanonicalURL,
    localeId: i?.id,
    localeSlug: i?.slug,
  });
}
function Qd() {
  return function () {
    async function e(e) {
      let t = new TextEncoder().encode(e),
        n = await crypto.subtle.digest(`SHA-256`, t);
      return Array.from(new Uint8Array(n))
        .map((e) => e.toString(16).padStart(2, `0`))
        .join(``);
    }
    function t(e) {
      let t = ``;
      for (let n = 0; n < e; n++)
        t += `ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789`.charAt(
          Math.floor(Math.random() * 62)
        );
      return t;
    }
    addEventListener(`message`, async (n) => {
      let { salt: r, difficulty: i, tokenLength: a, maxTime: o } = n.data,
        s = `0`.repeat(i),
        c = performance.now(),
        l = !0;
      for (; l;) {
        if (performance.now() - c > o) {
          ((l = !1), postMessage({ success: !1 }));
          return;
        }
        let n = t(a),
          i = `${Date.now()}:${n}`,
          u = await e(r + i);
        if (u.startsWith(s)) {
          postMessage({ success: !0, secret: i, hash: u });
          return;
        }
      }
    });
  }.toString();
}
async function $d() {
  return new Promise((e, t) => {
    let n = URL.createObjectURL(new Blob([`(`, Qd(), `)()`], { type: `application/javascript` })),
      r = new Worker(n);
    ((r.onmessage = (t) => {
      (r.terminate(),
        URL.revokeObjectURL(n),
        t.data.success ? e({ secret: t.data.secret, hash: t.data.hash }) : e(void 0));
    }),
      (r.onerror = (e) => {
        (r.terminate(), URL.revokeObjectURL(n), t(e));
      }),
      r.postMessage({ salt: wC, difficulty: TC, tokenLength: EC, maxTime: DC }));
  });
}
function ef(e) {
  let t = /* @__PURE__ */ new Set();
  for (let n of e.elements)
    tf(n) && !n.disabled && n.name && (n.name.startsWith(`__framer`) || t.add(n.name));
  return Array.from(t);
}
function tf(e) {
  return (
    e instanceof HTMLSelectElement ||
    e instanceof HTMLTextAreaElement ||
    (e instanceof HTMLInputElement &&
      ![`file`, `submit`, `reset`, `button`, `image`].includes(e.type))
  );
}
function nf(e, t) {
  let n = Array.from(t.keys()).filter((t) => !e.includes(t));
  return [...e, ...n].map(encodeURIComponent).join(`,`);
}
function rf(e, t) {
  try {
    let n = t.cookie.match(`(^|;) ?framerFormsUTMTags=([^;]*)(;|$)`);
    if (n !== null && n[2]) {
      let t = JSON.parse(decodeURIComponent(n[2]));
      if (!t || typeof t != `object`) return;
      [`utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, `gclid`].forEach(
        (n) => {
          typeof t[n] == `string` && e.append(n, t[n]);
        }
      );
    }
  } catch {}
}
function af() {
  let e = A.useContext(VC),
    t = A.useMemo(
      () =>
        AC.map((e) => ({
          inputRef: A.createRef(),
          originalName: e,
          methodsUsed: { setAttribute: !1, valueProperty: !1 },
        })),
      []
    );
  return {
    states: t,
    convertHoneypotFieldsForSubmission: A.useCallback(() => {
      t.forEach((e) => {
        let t = e.inputRef.current;
        t && (t.name = `${OC}_${e.originalName}`);
      });
    }, [t]),
    replaceHoneypotWithMetadata: A.useCallback(
      (n) => {
        let r = t.length,
          i = 0,
          a = [];
        (t.forEach((e) => {
          let t = e.inputRef.current;
          if (t) {
            let r = t.name,
              o = t.value;
            if (o) {
              i++;
              let t = {
                [MC.name]: e.originalName,
                [MC.value]: o,
                [MC.setAttribute]: e.methodsUsed.setAttribute,
                [MC.valueProperty]: e.methodsUsed.valueProperty,
                [MC.isInputEventTrusted]: e.methodsUsed.isInputEventTrusted,
                [MC.inputChangeTimeSinceModuleLoad]: e.methodsUsed.inputChangeTimeSinceModuleLoad,
                [MC.wasFilledBeforeHydration]: e.methodsUsed.wasFilledBeforeHydration,
              };
              a.push(JSON.stringify(t));
            }
            (n.delete(r), (t.name = e.originalName));
          }
        }),
          n.append(`${OC}_${NC.fieldData}`, `[${a.join(`,`)}]`),
          n.append(`${OC}_${NC.fieldCount}`, r.toString()),
          n.append(`${OC}_${NC.fieldFilledCount}`, i.toString()),
          n.append(`${OC}_${NC.hpVersion}`, kC),
          n.append(`${OC}_${NC.siteId}`, e || ``),
          n.append(`${OC}_${NC.timeToSubmissionSinceModuleLoad}`, PC()));
      },
      [t, e]
    ),
  };
}
function of({ states: e }) {
  return /* @__PURE__ */ T(g, {
    children: e.map((e) => /* @__PURE__ */ T(FC, { inputStateRef: e }, `hp_${e.originalName}`)),
  });
}
function sf({ router: e, nodeId: t, submitTrackingId: n }) {
  e?.pageviewEventData?.current &&
    (e.pageviewEventData.current instanceof Promise
      ? e.pageviewEventData.current.then((e) => {
          cf(e, t, n);
        })
      : cf(e.pageviewEventData.current, t, n));
}
function cf(e, t, n) {
  return Ln(
    `published_site_form_submit`,
    { ...e, nodeId: t ?? null, trackingId: n || null },
    `eager`
  );
}
function lf({ state: e }, { type: t }) {
  switch (t) {
    case `complete`:
      return e === `error` ? BC : zC;
    case `incomplete`:
      return e === `error` ? BC : RC;
    case `submit`:
      return IC;
    case `success`:
      return LC;
    case `error`:
      return BC;
    default:
      V(t);
  }
}
function uf({ state: e }) {
  return e === `incomplete` || e === `complete`;
}
function df(e) {
  e.preventDefault();
}
function ff(e, t) {
  let n = qu(e, !1) ? e : `https://${e}`,
    r = document.createElement(`a`);
  ((r.href = n),
    (r.target = `_self`),
    (r.style.display = `none`),
    t.current && (t.current.appendChild(r), r.click(), r.remove()));
}
function pf(e) {
  if (e.children.length === 0) return !1;
  for (let t of e.children)
    if (
      t instanceof HTMLInputElement ||
      t instanceof HTMLTextAreaElement ||
      t instanceof HTMLSelectElement
    ) {
      if (t.required && t.value === ``) return !0;
    } else if (pf(t)) return !0;
  return !1;
}
async function mf(e, t, n, r) {
  let i = await $d();
  if (!i) throw Error(`Failed to calculate proof of work`);
  let a = { "Framer-Site-Id": r, "Framer-POW": i.secret, "Framer-Form-Fields": nf(n, t) },
    o = await fetch(e, { body: t, method: `POST`, headers: a });
  if (o.ok) return o;
  {
    let e = await o.json(),
      t = `Failed to submit form`;
    throw hf(e) ? Error(`${t} - ${e.error.message}`) : Error(t);
  }
}
function hf(e) {
  return (
    typeof e == `object` &&
    !!e &&
    `error` in e &&
    z(e.error) &&
    `message` in e.error &&
    typeof e.error.message == `string`
  );
}
function gf({ EditorBar: e, fast: t = !1 }) {
  let n = x(VC),
    r = c(vt, t ? GC : KC, bt),
    i = TS(),
    a = o(() => {
      let e = {},
        t;
      for (t in i)
        i.hasOwnProperty(t) &&
          (t.startsWith(`editorBar`) || t.startsWith(`onPage`)) &&
          (e[t] = i[t]);
      return e;
    }, [i]);
  return !e || !n || !r
    ? null
    : /* @__PURE__ */ T(WC, {
        children: /* @__PURE__ */ T(y, {
          children: /* @__PURE__ */ T(e, { framerSiteId: n, features: a }),
        }),
      });
}
function _f(e, t) {
  return e.replace(mv, (e, n) => {
    let r = t[n];
    return typeof r != `string` || r.length === 0 ? e : encodeURIComponent(r);
  });
}
function vf({ currentRoutePath: e, routerAPI: t, children: n }) {
  let r = h(),
    i = h(),
    a = h(t),
    o = h(null);
  ((a.current = t),
    j(() => {
      e && ((r.current ??= /* @__PURE__ */ new Set()), r.current.add(e), i.current?.(e));
    }, [e]));
  let [s] = p(() => ({
    getInitialState: () => ({
      visitedPages: r.current ?? /* @__PURE__ */ new Set(),
      getCurrentRoutePath: () =>
        a.current ? bf(a.current, a.current.currentRouteId, a.current.currentPathVariables) : ``,
      resolveRoute: (e) => (a.current ? bf(a.current, e.webPageId, e.pathVariables) : ``),
      setRouteChangeHandler: (e) => {
        i.current = e;
      },
      sendTrackingEvent: async (e) => {
        a.current && yf(a.current.pageviewEventData.current, e);
      },
    }),
    triggerStateRef: o,
  }));
  return /* @__PURE__ */ T(qC.Provider, { value: s, children: n });
}
async function yf(e, t) {
  if (!Rn(t.trackingId)) return;
  let n = e instanceof Promise ? await e : e;
  n &&
    Ln(`published_site_trigger_invoke`, { ...n, ...t, trackingId: t.trackingId || null }, `lazy`);
}
function bf(e, t, n) {
  let r = e.getRoute(t);
  return r?.path ? (n ? _f(r.path, n) : r.path) : ``;
}
function xf(e, t) {
  if (e.routeId !== t.routeId) return !1;
  if (e.pathVariables === t.pathVariables) return !0;
  let n = e.pathVariables || {},
    r = t.pathVariables || {};
  return n.length === r.length && Object.keys(n).every((e) => n[e] === r[e]);
}
function Sf() {
  let e = Intl.DateTimeFormat().resolvedOptions();
  ((JC = e.timeZone), (YC = e.locale));
}
function Cf({
  routeId: e,
  url: t,
  pathVariables: n,
  localeId: r,
  contentLocaleId: i,
  canonicalPathVariables: a,
}) {
  mi(
    {
      routeId: e,
      pathVariables: n,
      localeId: r,
      paginationInfo: ai()?.paginationInfo,
      contentLocaleId: i,
      canonicalPathVariables: a,
    },
    t
  );
}
function wf(e, t, n) {
  let { path: r } = t;
  if (!r) return;
  let {
      historyPath: i,
      hash: a,
      pathVariables: o,
      localeId: s,
      currentRoutePath: c,
      contentLocaleId: l,
      canonicalPathVariables: u,
    } = n,
    d = c !== void 0 && c === r,
    f = ai();
  mi(
    {
      routeId: e,
      hash: a,
      pathVariables: o,
      contentLocaleId: l,
      canonicalPathVariables: u,
      localeId: s,
      queryParamBackAnchorSearch: d ? f?.queryParamBackAnchorSearch : void 0,
    },
    i
  );
}
function Tf(e, t, n, r) {
  let i = ai();
  t.path &&
    i?.hash !== n.hash &&
    (r?.(),
    mi(
      {
        routeId: e,
        hash: n.hash,
        pathVariables: n.pathVariables,
        localeId: n.localeId,
        queryParamBackAnchorSearch: i?.queryParamBackAnchorSearch,
        paginationInfo: i?.paginationInfo,
        contentLocaleId: i?.contentLocaleId,
        canonicalPathVariables: i?.canonicalPathVariables,
      },
      zi(t, n)
    ));
}
function Ef() {
  return ar() >= 17 ? $C : QC;
}
function Df(e = Nf) {
  let t = (e) => {
    e.persisted && If();
  };
  nr() && (M.addEventListener(`pageshow`, t), (ZC = Date.now() - Ef()));
  let n = Of(),
    r = Pf(e);
  return function () {
    (M.removeEventListener(`pageshow`, t), n(), r());
  };
}
function Of() {
  let e = M.history.scrollRestoration;
  return (
    (M.history.scrollRestoration = `manual`),
    function () {
      M.history.scrollRestoration = e;
    }
  );
}
function kf(e) {
  return z(e) && typeof e.x == `number` && typeof e.y == `number`;
}
function Af() {
  return { x: M.scrollX, y: M.scrollY };
}
function jf() {
  let e = ai();
  if (!e) return;
  let { scrollPosition: t } = e;
  if (kf(t)) return t;
}
function Mf(e) {
  let t = ai();
  t && (fi({ ...t, scrollPosition: e }), nr() && (ZC = Date.now()));
}
function Nf(e, t = !1) {
  let n = jf();
  if (!(n && n.x === e.x && n.y === e.y)) {
    if (nr() && !t) {
      let e = Ef();
      if (Date.now() - ZC < e) return;
    }
    Mf(e);
  }
}
function Pf(e) {
  let t = () => {
      e(Af());
    },
    n = () => {
      e(Af(), !0);
    },
    r = () => {
      document.visibilityState === `hidden` && n();
    };
  (document.addEventListener(`visibilitychange`, r), M.addEventListener(`pagehide`, n));
  let i = () => {
    (document.removeEventListener(`visibilitychange`, r), M.removeEventListener(`pagehide`, n));
  };
  if (!(`onscrollend` in M)) {
    let e = Ff(t);
    return function () {
      (i(), e());
    };
  }
  return (
    M.addEventListener(`scrollend`, t),
    function () {
      (i(), M.removeEventListener(`scrollend`, t));
    }
  );
}
function Ff(e) {
  let t, n;
  function r() {
    (clearTimeout(t), (t = void 0), (n = void 0));
  }
  let i = () => {
      let t = n;
      (r(), t !== void 0 && oi(ai()) === t && e());
    },
    a = () => {
      let e = oi(ai());
      if (e === void 0) {
        r();
        return;
      }
      (clearTimeout(t), (n = e));
      let a = nr() ? Ef() : 100;
      t = M.setTimeout(i, a);
    };
  return (
    M.addEventListener(`scroll`, a),
    function () {
      (M.removeEventListener(`scroll`, a), r());
    }
  );
}
function If() {
  let e = jf();
  return e ? (M.scrollTo(e.x, e.y), !0) : !1;
}
function Lf(e, t) {
  let n = t ? { behavior: `smooth`, block: `start`, inline: `nearest` } : void 0;
  e.scrollIntoView(n);
}
function Rf(e, t) {
  let n = e && document.getElementById(e);
  if (n) return (Lf(n, t), !0);
}
function zf(e, t, n) {
  n !== `preserve-scroll-position` &&
    I.render(
      () => {
        (n === `restore-scroll-position` && If()) || Rf(e, t) || M.scrollTo(0, 0);
      },
      !1,
      !0
    );
}
function Bf(e, t) {
  I.read(() => {
    M.scrollY === 0 &&
      M.scrollX === 0 &&
      I.render(
        () => {
          If() || Rf(e, t);
        },
        !1,
        !0
      );
  });
}
function Vf(e) {
  let n = TS().scrollRestoration,
    r = h(void 0),
    i = h(!1),
    a = !(!n || e),
    o = S(
      (e) => {
        ((r.current = e), a && (i.current = !0));
      },
      [a]
    ),
    s = S((e, t = !1) => {
      i.current || Nf(e, t);
    }, []),
    c = S(() => {
      a && (i.current = !0);
    }, [a]),
    l = S(() => r.current !== void 0 || i.current, []),
    u = S((e, t) => {
      let n = r.current;
      n &&
        n.routeId === e &&
        n.remountKey === t &&
        ((r.current = void 0), (i.current = !1), zf(n.hash, n.shouldSmoothScroll, n.behavior));
    }, []);
  return (
    t(() => {
      if (a) return Df(s);
    }, [a, s]),
    {
      usesCustomScrollRestoration: a,
      isNavigationCommitPending: l,
      onHistoryTraversal: c,
      scheduleScroll: o,
      commitNavigationScroll: u,
    }
  );
}
function Hf({ currentRouteId: e, remountKey: n, scrollRestoration: r }) {
  let { commitNavigationScroll: i, usesCustomScrollRestoration: a } = r;
  return (
    t(() => {
      i(e, n);
    }),
    j(() => {
      a && Bf(M.location.hash.slice(1) || void 0, !1);
    }, []),
    null
  );
}
function Uf() {
  let [e, t] = A.useState(0);
  return [e, A.useCallback(() => t((e) => e + 1), [])];
}
function Wf({ children: e, loadSnippetsModule: t }) {
  return /* @__PURE__ */ T(uw.Provider, { value: t, children: e });
}
function Gf() {
  return A.useContext(uw);
}
function Kf(e) {
  return { start: `<!-- Snippet: ${e} -->`, end: `<!-- SnippetEnd: ${e} -->` };
}
async function qf(e, t, n = `beforeend`) {
  let r, i;
  switch (n) {
    case `beforebegin`:
      (B(t.parentNode, `Can't use 'beforebegin' with a referenceNode at the top level`),
        (r = t.parentNode),
        (i = t));
      break;
    case `afterend`:
      (B(t.parentNode, `Can't use 'afterend' with a referenceNode at the top level`),
        (r = t.parentNode),
        (i = t.nextSibling));
      break;
    case `afterbegin`:
      ((r = t), (i = t.firstChild));
      break;
    case `beforeend`:
      ((r = t), (i = null));
      break;
    default:
      V(n);
  }
  let a = document.createRange();
  (a.selectNodeContents(r), await Jf(a.createContextualFragment(e), r, i));
}
async function Jf(e, t, n) {
  for (let r = e.firstChild; r; r = r.nextSibling) {
    if (r instanceof HTMLScriptElement) {
      let e = Yf(r, t, n);
      e !== void 0 && (await e);
      continue;
    }
    let e = r.cloneNode(!1);
    (t.insertBefore(e, n), r.firstChild && (await Jf(r, e, null)));
  }
}
function Yf(e, t, n) {
  let r = e.cloneNode(!0);
  if (
    !e.hasAttribute(`src`) ||
    e.hasAttribute(`async`) ||
    e.hasAttribute(`defer`) ||
    e.getAttribute(`type`)?.toLowerCase() === `module`
  )
    t.insertBefore(r, n);
  else return Xf(r, t, n);
}
function Xf(e, t, n) {
  return new Promise((r) => {
    ((e.onload = e.onerror = r), t.insertBefore(e, n));
  });
}
function Zf(e) {
  let t, n;
  switch (e) {
    case `bodyStart`:
      ((t = ow), (n = sw));
      break;
    case `bodyEnd`:
      ((t = cw), (n = lw));
      break;
    case `headStart`:
      ((t = nw), (n = rw));
      break;
    case `headEnd`:
      ((t = iw), (n = aw));
  }
  let r = e === `bodyStart` || e === `bodyEnd` ? document.body : document.head,
    i = null,
    a = null;
  for (let e of r.childNodes) {
    if (e.nodeType !== Node.COMMENT_NODE) continue;
    let r = `<!--${e.nodeValue}-->`;
    r === t ? (i = e) : r === n && (a = e);
  }
  return { start: i, end: a };
}
function Qf(e, t, n) {
  if (!t || !n) return { start: null, end: null };
  let r = null,
    i = null,
    { start: a, end: o } = Kf(e),
    s = t.nextSibling;
  for (; s && s !== n;) {
    if (s.nodeType !== Node.COMMENT_NODE) {
      s = s.nextSibling;
      continue;
    }
    let e = `<!--${s.nodeValue}-->`;
    if (e === a) r = s;
    else if (e === o) {
      i = s;
      break;
    }
    s = s.nextSibling;
  }
  return { start: r, end: i };
}
async function $f(e, t, n) {
  if (t.length === 0) return;
  let { start: r, end: i } = Zf(e),
    a = e === `bodyStart` || e === `bodyEnd` ? document.body : document.head;
  for (let e of t) {
    let { start: t, end: o } = Qf(e.id, r, i),
      s = t && o;
    if (s && e.loadMode === `once`) continue;
    if ((ep(t, o), s)) {
      await qf(e.code, o, `beforebegin`);
      continue;
    }
    let { start: c, end: l } = Kf(e.id),
      u = `${c}\n${e.code}\n${l}`,
      d = np(e.id, n, r, i);
    d ? await qf(u, d, `afterend`) : await qf(u, r ?? a, r ? `afterend` : `beforeend`);
  }
}
function ep(e, t) {
  if (!e || !t) return;
  let n = e.nextSibling;
  for (; n && n !== t;) {
    let e = n.nextSibling;
    (tp(n) && n.remove(), (n = e));
  }
}
function tp(e) {
  if (e.nodeType !== Node.ELEMENT_NODE) return !0;
  if (e.nodeName === `SCRIPT`) {
    let t = e.type;
    if (!t || t === `text/javascript` || t === `module`) return !1;
  }
  return !0;
}
function np(e, t, n, r) {
  let i = t.indexOf(e) - 1;
  if (i < 0) return null;
  for (let e = i; e >= 0; e--) {
    let i = t[e];
    if (!i) continue;
    let a = Qf(i, n, r).end;
    if (a) return a;
  }
  return null;
}
function rp() {
  let e = Gf();
  return S(
    async (t, n, r, i) => {
      if (!e) return;
      let a = document.getElementById(ew)?.dataset[tw] !== void 0;
      if (i && a) return;
      let { getSnippets: o, snippetsSorting: s } = await e.readMaybeAsync(),
        c = await o(t, n, r);
      for (let e in c) {
        let t = e,
          n = c[t],
          r = s[t];
        await $f(t, n, r);
      }
    },
    [e]
  );
}
function ip(e, t) {
  e.startsWith(`/`) && (e = `.` + e);
  let n = new URL(t);
  return (n.pathname.endsWith(`/`) || (n.pathname += `/`), new URL(e, n).href);
}
async function ap({
  siteCanonicalURL: e,
  activeLocale: t,
  contentLocale: n,
  currentRoute: r,
  currentRouteId: i,
  currentPathVariables: a,
  locales: o,
  collectionUtils: s,
}) {
  if (!e || !t || !n || !r) return;
  let c,
    l = [],
    u = o.find((e) => e.id === E_),
    { path: d } = await Sr({
      currentLocale: t,
      nextLocale: n,
      defaultLocale: u,
      route: r,
      routeId: i,
      pathVariables: a,
      collectionUtils: s,
      preserveQueryParams: !1,
    });
  d && (c = ip(d, e));
  let f;
  for (let n of o) {
    if (r.includedLocales && !r.includedLocales.includes(n.id)) continue;
    let { path: o, isMissingInLocale: c } = await Sr({
      currentLocale: t,
      nextLocale: n,
      defaultLocale: u,
      route: r,
      routeId: i,
      pathVariables: a,
      collectionUtils: s,
      preserveQueryParams: !1,
    });
    if (!o || c) continue;
    let d = ip(o, e);
    (l.push({ href: d, hrefLang: n.code }), n.id === "default" && (f = d));
  }
  return (
    f && l.push({ href: f, hrefLang: `x-default` }),
    () => {
      (ei(c, M.location.href), ti(l));
    }
  );
}
function op({
  activeLocale: e,
  contentLocale: t,
  currentPathVariables: n,
  currentRoute: r,
  currentRouteId: i,
  isInitialNavigation: a,
  locales: o,
  siteCanonicalURL: s,
}) {
  let c = Jn(),
    l = rp();
  j(() => {
    let u = !0,
      d = () => void (u = !1);
    return !e || !t
      ? (l(i, n ?? {}, e, a).catch((e) => {
          u && hu(e);
        }),
        d)
      : ((e.id === t.id
          ? /* @__PURE__ */ fr()
          : Sr({
              currentLocale: e,
              nextLocale: t,
              defaultLocale: o.find(({ id: e }) => e === E_),
              route: r,
              routeId: i,
              pathVariables: n,
              collectionUtils: c,
              preserveQueryParams: !1,
            })
        )
          .then(async (d) => {
            if (!u) return;
            let f = d ? d.pathVariables : n;
            if ((await l(i, f ?? {}, t, a), !u)) return;
            let p = await ap({
              siteCanonicalURL: s,
              activeLocale: e,
              contentLocale: t,
              currentRoute: r,
              currentRouteId: i,
              currentPathVariables: n,
              locales: o,
              collectionUtils: c,
            });
            u && p?.();
          })
          .catch((e) => {
            u && hu(e);
          }),
        d);
  }, [e, c, t, n, r, i, a, l, o, s]);
}
function sp(e) {
  if (!e) return pt;
  let t = !1;
  return () => {
    t || ((t = !0), e?.());
  };
}
function cp(e) {
  let t = bi(e),
    n = h(void 0),
    r = S(() => {
      (n.current?.abort(), (n.current = void 0));
    }, []);
  return {
    startNavigation: S(
      async (e, i, a, o = !0) => {
        r();
        let s = o ? new AbortController() : void 0;
        n.current = s;
        let c = s?.signal,
          l = En(c);
        if ((i.promise.finally(l), a === void 0)) return (e(c), i.promise);
        let u,
          d = new Promise((e, t) => {
            ((u = e), c?.addEventListener(`abort`, t));
          }).catch(pt);
        if ((t(d, s, a), e(c), await i.promise, c?.aborted)) return;
        let f = M.navigation?.transition;
        u();
        try {
          await f?.finished;
        } catch (e) {
          console.error(`Navigation transition failed`, e);
        }
        c?.aborted || Mv();
      },
      [r, t]
    ),
    cancelPendingNavigation: r,
  };
}
function lp({
  defaultPageStyle: e,
  disableHistory: n,
  initialPathVariables: i,
  initialRoute: a,
  notFoundPage: s,
  collectionUtils: c,
  routes: u,
  initialLocaleId: d,
  initialCollectionItemId: f,
  initialContentLocaleIdOverride: p,
  locales: m = T_,
  initialCanonicalPathVariables: g,
  preserveQueryParams: _ = !1,
  LayoutTemplate: v,
  EditorBar: y,
  siteCanonicalURL: b,
  adaptLayoutToTextDirection: x,
}) {
  (ea(),
    hi({
      disabled: n,
      routeId: a,
      initialPathVariables: i,
      initialLocaleId: d,
      initialContentLocaleId: p,
      initialCanonicalPathVariables: g,
    }));
  let w = Qr(),
    [E, D] = Uf(),
    O = ri(`framer-route-change`),
    k = o(() => (!TS().synchronousNavigationOnDesktop || !lr() ? l : (e) => e()), []),
    ee = h(!0),
    A = h(),
    te = h(0),
    N = h(a),
    P = h(i),
    ne = h(),
    re = h(d),
    ie = Vf(n),
    { isNavigationCommitPending: ae, usesCustomScrollRestoration: oe } = ie,
    { startNavigation: se, cancelPendingNavigation: ce } = cp(oe),
    le = Jn(),
    ue = ie.scheduleScroll,
    de = re.current,
    fe = N.current,
    pe = P.current,
    me = u[fe],
    he = me?.path;
  if (!me) throw Error(`Router cannot find route for ${fe}`);
  let ge = o(() => m.find(({ id: e }) => e === E_), [m]),
    F = o(() => m.find(({ id: e }) => (de ? e === de : e === "default")) ?? null, [de, m]),
    {
      contentLocale: _e,
      currentCanonicalPathVariables: ve,
      pageExistsInCurrentLocale: ye,
      setRouteContentState: be,
    } = dp({
      activeLocale: F,
      currentRoute: me,
      initialCanonicalPathVariables: g,
      initialContentLocaleIdOverride: p,
      locales: m,
      routes: u,
    }),
    xe = F?.textDirection ?? `ltr`,
    I = x ? xe : `ltr`;
  t(() => {
    x && document.documentElement.setAttribute(`dir`, xe);
  }, [xe, x]);
  let Se = F?.code;
  t(() => {
    Se && document.documentElement.setAttribute(`lang`, Se);
  }, [Se]);
  let Ce = vi(),
    we = o(
      () => ({
        activeLocale: F,
        contentLocale: _e,
        locales: m,
        setLocale: async (e) => {
          let t = ++te.current,
            r = O({ localized: !0 });
          if ((await fv({ priority: `user-blocking`, continueAfter: `paint` }), t !== te.current)) {
            r.ignore?.();
            return;
          }
          let i;
          L(e) ? (i = e) : z(e) && (i = e.id);
          let a = m.find(({ id: e }) => e === i);
          if (!a) {
            r.ignore?.();
            return;
          }
          let o = N.current,
            s = u[o];
          if (!s) {
            r.ignore?.();
            return;
          }
          let c = Ii(b);
          try {
            let e = await Ce({
              currentLocale: F,
              nextLocale: a,
              route: s,
              routeId: o,
              defaultLocale: ge,
              pathVariables: P.current,
              preserveQueryParams: _,
              sitePrefix: c,
            });
            if (!e || t !== te.current) {
              r.ignore?.();
              return;
            }
            let i = e.path && c + e.path,
              { contentLocaleId: l, canonicalPathVariables: u } = await Tr({
                activeLocale: a,
                defaultLocale: ge,
                collectionUtilsCache: le,
                locales: m,
                pathVariables: e.pathVariables,
                route: s,
                routeId: o,
              });
            if (t !== te.current) {
              r.ignore?.();
              return;
            }
            ((ee.current = !1),
              (re.current = a.id),
              (A.current = i),
              (P.current = e.pathVariables),
              be(l, u));
            let d = s.path && e.pathVariables ? _f(s.path, e.pathVariables) : s.path;
            (ue({
              routeId: o,
              remountKey: `${a.id}${d}`,
              hash: void 0,
              shouldSmoothScroll: !1,
              behavior: `preserve-scroll-position`,
            }),
              se(
                () => {
                  w(o, o, () => k(D));
                },
                r,
                n
                  ? void 0
                  : i
                    ? () => {
                        Cf({
                          routeId: o,
                          url: i,
                          pathVariables: e.pathVariables,
                          localeId: a.id,
                          contentLocaleId: l,
                          canonicalPathVariables: u,
                        });
                      }
                    : void 0,
                !1
              ));
          } catch {
            r.ignore?.();
          }
        },
      }),
      [F, ge, _e, n, D, m, _, be, u, ue, se, w, O, k, Ce, le, b]
    ),
    Te = S(
      (e, t, n, r, i, a, o, s, c, l, d) => {
        ee.current = !1;
        let f = N.current,
          p = u[e],
          m = Tn(p, n),
          h = p?.path && i ? _f(p.path, i) : p?.path;
        ((N.current = e),
          (re.current = t),
          (P.current = i),
          (ne.current = void 0),
          be(a, o),
          (A.current = r),
          ue({
            routeId: e,
            remountKey: `${t}${h}`,
            hash: m,
            shouldSmoothScroll: l ?? !1,
            behavior: s
              ? oe
                ? `restore-scroll-position`
                : `preserve-scroll-position`
              : `scroll-to-hash-or-top`,
          }),
          s
            ? (ce(), k(D))
            : se(
                (t) => {
                  w(f, e, () => k(D), t);
                },
                c,
                d,
                !0
              ));
      },
      [D, be, u, oe, ue, se, w, k, ce]
    );
  (gi(ie, N, Te),
    j(() => {
      if (n) return;
      let e = () => {
        let e = ai(),
          t = M.location.hash === `` ? void 0 : M.location.hash.slice(1);
        (e && Tn(u[e.routeId], e.hash) === t) ||
          pi({
            ...(e ||
              (ci() ?? { routeId: N.current, pathVariables: P.current, localeId: re.current })),
            hash: t,
            scrollPosition: void 0,
          });
      };
      return (M.addEventListener(`hashchange`, e), () => M.removeEventListener(`hashchange`, e));
    }, [n, u]));
  let Ee = S(
      async (e, t, r, i, a) => {
        let o = u[e],
          s = tn(o?.page) ? o.page.getStatus() : void 0,
          c = s?.hasRendered,
          l = O({ cached: c, preloaded: c ? void 0 : s?.hasLoaded }),
          d = sp(a);
        if (
          (fv({
            priority: `background`,
            ensureContinueBeforeUnload: !0,
            continueAfter: `paint`,
          }).then(d),
          await fv({ priority: `user-blocking`, continueAfter: `paint` }),
          r)
        ) {
          let e = /* @__PURE__ */ new Set(),
            t = o?.path ?? `/`;
          for (let n of t.matchAll(mv)) {
            let t = n[1];
            if (t === void 0) throw Error(`A matching path variable should not be undefined`);
            e.add(t);
          }
          r = Object.fromEntries(Object.entries(r).filter(([t]) => e.has(t)));
        }
        let f = Tn(o, t),
          p = P.current,
          h = re.current;
        if (
          ne.current === void 0 &&
          xf({ routeId: N.current, pathVariables: p }, { routeId: e, pathVariables: r })
        ) {
          let a = ae();
          if (a) {
            let t = o?.path && r ? _f(o.path, r) : o?.path;
            ue({
              routeId: e,
              remountKey: `${h}${t}`,
              hash: f,
              shouldSmoothScroll: i ?? !1,
              behavior: `scroll-to-hash-or-top`,
            });
          } else ce();
          (l.ignore?.(), !a && oe && zf(f, i, `scroll-to-hash-or-top`));
          let s = u[e];
          (!n &&
            s &&
            Tf(
              e,
              s,
              {
                currentRoutePath: s.path,
                currentRoutePathLocalized: s.pathLocalized,
                currentPathVariables: p,
                pathVariables: r,
                hash: t,
                localeId: h,
                preserveQueryParams: _,
                siteCanonicalURL: b,
              },
              d
            ),
            !a && !oe && zf(f, i, `scroll-to-hash-or-top`));
          return;
        }
        if (!o) return;
        let g = u[N.current],
          v =
            Ii(b) +
            zi(o, {
              currentRoutePath: g?.path,
              currentRoutePathLocalized: g?.pathLocalized,
              currentPathVariables: p,
              hash: t,
              pathVariables: r,
              localeId: h,
              localeSlug: m.find(({ id: e }) => e === h)?.slug,
              preserveQueryParams: _,
              relative: !1,
              siteCanonicalURL: b,
            }),
          y = {};
        ne.current = y;
        let { contentLocaleId: x, canonicalPathVariables: S } = await Tr({
          activeLocale: F,
          defaultLocale: ge,
          collectionUtilsCache: le,
          locales: m,
          pathVariables: r,
          route: o,
          routeId: e,
        });
        ne.current === y &&
          Te(
            e,
            h,
            t,
            v,
            r,
            x,
            S,
            !1,
            l,
            i,
            n
              ? void 0
              : () => {
                  (d(),
                    wf(e, o, {
                      historyPath: v,
                      currentRoutePath: g?.path,
                      hash: t,
                      pathVariables: r,
                      contentLocaleId: x,
                      canonicalPathVariables: S,
                      localeId: h,
                    }));
                }
          );
      },
      [ce, u, m, Te, n, _, b, O, oe, ae, ue, le, ge, F]
    ),
    De = _n(u),
    Oe = A.current,
    ke = XC(me, fe, Oe, pe, F, f),
    Ae = ee.current;
  op({
    activeLocale: F,
    contentLocale: _e,
    currentPathVariables: pe,
    currentRoute: me,
    currentRouteId: fe,
    isInitialNavigation: Ae,
    locales: m,
    siteCanonicalURL: b,
  });
  let je = o(
      () => ({
        navigate: Ee,
        getRoute: De,
        currentRouteId: fe,
        currentPathVariables: pe,
        currentCanonicalPathVariables: ve,
        routes: u,
        collectionUtils: c,
        preserveQueryParams: _,
        pageviewEventData: ke,
        siteCanonicalURL: b,
        isInitialNavigation: Ae,
      }),
      [Ee, De, fe, pe, ve, u, c, _, b, ke, Ae]
    ),
    Me = he && pe ? _f(he, pe) : he,
    Ne = `${de}${Me}`,
    Pe = bo(() => ({ ...e, display: `contents` }));
  return /* @__PURE__ */ T(vn, {
    api: je,
    children: /* @__PURE__ */ T(_v.Provider, {
      value: we,
      children: /* @__PURE__ */ T(vv.Provider, {
        value: I,
        children: /* @__PURE__ */ T(GS, {
          children: /* @__PURE__ */ T(ji, {
            routerRenderKey: E,
            currentRouteId: fe,
            isNavigationCommitPending: ie.isNavigationCommitPending,
            children: /* @__PURE__ */ C(vf, {
              currentRoutePath: Me,
              routerAPI: je,
              children: [
                y && /* @__PURE__ */ T(gf, { EditorBar: y, fast: !0 }),
                /* @__PURE__ */ T(OS, {
                  children: /* @__PURE__ */ C(pu, {
                    children: [
                      /* @__PURE__ */ T(oy.Start, {}),
                      /* @__PURE__ */ T(Hf, {
                        currentRouteId: fe,
                        remountKey: Ne,
                        scrollRestoration: ie,
                      }),
                      /* @__PURE__ */ T(cy, {
                        notFoundPage: s,
                        defaultPageStyle: e,
                        routerRenderKey: E,
                        children: /* @__PURE__ */ T(up, {
                          LayoutTemplate: v,
                          webPageId: me?.abTestingVariantId ?? fe,
                          style: e,
                          children: (t) =>
                            /* @__PURE__ */ T(
                              r,
                              { children: ye ? aa(me.page, t ? Pe : e) : s && aa(s, e) },
                              Ne
                            ),
                        }),
                      }),
                      y && /* @__PURE__ */ T(gf, { EditorBar: y }),
                      /* @__PURE__ */ T(Xi, {}),
                      /* @__PURE__ */ T(oy.End, {}),
                    ],
                  }),
                }),
              ],
            }),
          }),
        }),
      }),
    }),
  });
}
function up({ LayoutTemplate: e, webPageId: t, style: n, children: r }) {
  return e ? /* @__PURE__ */ T(e, { webPageId: t, style: n, children: r }) : r(!1);
}
function dp({
  activeLocale: e,
  currentRoute: t,
  initialCanonicalPathVariables: n,
  initialContentLocaleIdOverride: r,
  locales: i,
  routes: a,
}) {
  let s = h(n),
    c = h(r),
    l = c.current,
    u = !e || !t.includedLocales || t.includedLocales.includes(e.id),
    d = o(() => {
      if (!e) return null;
      let n;
      return (
        (n = u
          ? (l ?? t?.canonicalLocaleIdByLocaleId?.[e.id])
          : Object.values(a).find((e) => e.path && Jv.has(e.path))?.canonicalLocaleIdByLocaleId?.[
              e.id
            ]),
        n ? (i.find(({ id: e }) => e === n) ?? e) : e
      );
    }, [e, t, i, l, u, a]),
    f = S((e, t) => {
      ((c.current = e), (s.current = t));
    }, []);
  return {
    contentLocale: d,
    currentCanonicalPathVariables: s.current,
    pageExistsInCurrentLocale: u,
    setRouteContentState: f,
  };
}
function fp(e) {
  return new Promise((t, n) => {
    try {
      new URL(e);
      let r = new Image();
      ((r.onload = () => t()), (r.onerror = n), (r.src = e));
    } catch (e) {
      n(e);
    }
  });
}
function pp(e) {
  return typeof e == `object` && !!e;
}
function mp(e, t) {
  if (t === ``) return e;
  let n = t.split(/[.[\]]+/u).filter((e) => e.length > 0),
    r = e;
  for (let e of n) {
    if (!pp(r)) return;
    r = r[e];
  }
  return r;
}
function hp(e) {
  return `${e.credentials}:${e.url}`;
}
function gp(e) {
  return L(e) && !Number.isNaN(Number(e));
}
function _p(e, t) {
  switch (e) {
    case `string`:
      return L(t) || R(t);
    case `color`:
      return L(t);
    case `boolean`:
      return He(t);
    case `number`:
      return R(t) || gp(t);
    case `link`:
    case `image`:
      return L(t) && qu(t, !1);
    default:
      return !1;
  }
}
function vp(e, t) {
  if (e.status === `loading`) return t.fallbackValue;
  if (e.status === `error`) throw e.error;
  let n = mp(e.data, t.resultKeyPath);
  if (Ge(n)) throw Error(`Key '${t.resultKeyPath}' not found in response`);
  if (!_p(t.resultOutputType, n))
    throw Error(`Resolved value '${n}' is not valid for type '${t.resultOutputType}'`);
  return n;
}
function yp(e) {
  return Math.max(e * 1e3, fw);
}
function bp(e, t) {
  if (U.current() === U.canvas) return !1;
  let n = yp(t);
  return Date.now() >= e + n;
}
function xp({ client: e, children: t }) {
  return /* @__PURE__ */ T(vw.Provider, { value: e, children: t });
}
function Sp(e) {
  let {
    RootComponent: t,
    isWebsite: n,
    environment: r,
    routeId: i,
    framerSiteId: a,
    pathVariables: o,
    canonicalPathVariables: s,
    routes: c,
    collectionUtils: l,
    serverDatabaseClient: u,
    notFoundPage: d,
    isReducedMotion: f = !1,
    skipAnimations: p = !1,
    includeDataObserver: m = !1,
    localeId: h,
    locales: g,
    preserveQueryParams: _,
    EditorBar: v,
    defaultPageStyle: y,
    disableHistory: b,
    LayoutTemplate: x,
    siteCanonicalURL: S,
    adaptLayoutToTextDirection: C,
    loadSnippetsModule: w,
    initialCollectionItemId: E,
    initialContentLocaleIdOverride: D,
  } = e;
  if (
    (A.useEffect(() => {
      n || Ly.start();
    }, []),
    n)
  )
    return /* @__PURE__ */ T(Ci, {
      value: r ?? `preview`,
      children: /* @__PURE__ */ T(Ce, {
        reducedMotion: p ? `always` : f ? `user` : `never`,
        skipAnimations: p,
        children: /* @__PURE__ */ T(qn, {
          collectionUtils: l,
          children: /* @__PURE__ */ T(xp, {
            client: u,
            children: /* @__PURE__ */ T(_w, {
              children: /* @__PURE__ */ T(VC.Provider, {
                value: a,
                children: /* @__PURE__ */ T(Wf, {
                  loadSnippetsModule: w,
                  children: /* @__PURE__ */ T(lp, {
                    initialRoute: i,
                    initialPathVariables: o,
                    initialCanonicalPathVariables: s,
                    initialLocaleId: h,
                    initialCollectionItemId: E,
                    initialContentLocaleIdOverride: D,
                    routes: c,
                    collectionUtils: l,
                    notFoundPage: d,
                    locales: g,
                    defaultPageStyle: y ?? { minHeight: `100vh`, width: `auto` },
                    preserveQueryParams: _,
                    EditorBar: v,
                    disableHistory: b,
                    LayoutTemplate: x,
                    siteCanonicalURL: S,
                    adaptLayoutToTextDirection: C,
                  }),
                }),
              }),
            }),
          }),
        }),
      }),
    });
  {
    let e = m ? Nx : A.Fragment;
    return /* @__PURE__ */ T(e, {
      children: /* @__PURE__ */ T(bn, {
        routes: c,
        children: /* @__PURE__ */ T(yx, {
          children: A.isValidElement(t) ? t : A.createElement(t, { key: i }),
        }),
      }),
    });
  }
}
function Cp(e, t) {
  let n = yn(),
    { activeLocale: r } = Er(),
    i = Fd();
  return Ti(() => {
    let t = [],
      a = (e) => {
        if (e)
          return L(e) || Uu(e)
            ? Zd(e, n, void 0, void 0, r, o)
            : Zd(e.href, n, e.implicitPathVariables, e.refKey, r, o);
      };
    function o(e, n) {
      return i(e, n, r, t);
    }
    let s = e(a);
    if (t.length > 0) throw Promise.allSettled(t);
    return s;
  }, [n, r, i, ...t]);
}
function wp(e) {
  return {
    trace(...t) {
      return Qy.getLogger(e)?.trace(...t);
    },
    debug(...t) {
      return Qy.getLogger(e)?.debug(...t);
    },
    info(...t) {
      return Qy.getLogger(e)?.info(...t);
    },
    warn(...t) {
      return Qy.getLogger(e)?.warn(...t);
    },
    error(...t) {
      return Qy.getLogger(e)?.error(...t);
    },
    get enabled() {
      return Qy.getLogger(e) !== void 0;
    },
  };
}
function Tp() {
  return (
    Symbol.dispose ||
      Object.defineProperty(Symbol, "dispose", {
        value: Symbol.for(`Symbol.dispose`),
        writable: !1,
        enumerable: !1,
        configurable: !1,
      }),
    Symbol.dispose
  );
}
function Ep() {
  var e =
      typeof SuppressedError == `function`
        ? SuppressedError
        : function (e, t) {
            var n = Error();
            return ((n.name = `SuppressedError`), (n.error = e), (n.suppressed = t), n);
          },
    t = {},
    n = [];
  function r(e, t) {
    if (t != null) {
      if (Object(t) !== t)
        throw TypeError(
          `using declarations can only be used with objects, functions, null, or undefined.`
        );
      if (e) var r = t[Symbol.asyncDispose || Symbol.for(`Symbol.asyncDispose`)];
      if (r === void 0 && ((r = t[Symbol.dispose || Symbol.for(`Symbol.dispose`)]), e)) var i = r;
      if (typeof r != `function`) throw TypeError(`Object is not disposable.`);
      (i &&
        (r = function () {
          try {
            i.call(t);
          } catch (e) {
            return Promise.reject(e);
          }
        }),
        n.push({ v: t, d: r, a: e }));
    } else e && n.push({ d: t, a: e });
    return t;
  }
  return {
    e: t,
    u: r.bind(null, !1),
    a: r.bind(null, !0),
    d: function () {
      var r,
        i = this.e,
        a = 0;
      function o() {
        for (; (r = n.pop());)
          try {
            if (!r.a && a === 1) return ((a = 0), n.push(r), Promise.resolve().then(o));
            if (r.d) {
              var e = r.d.call(r.v);
              if (r.a) return ((a |= 2), Promise.resolve(e).then(o, s));
            } else a |= 1;
          } catch (e) {
            return s(e);
          }
        if (a === 1) return i === t ? Promise.resolve() : Promise.reject(i);
        if (i !== t) throw i;
      }
      function s(n) {
        return ((i = i === t ? n : new e(n, i)), o());
      }
      return o();
    },
  };
}
function Dp() {
  return bw.priority;
}
function Op(e) {
  let t = bw;
  return (
    (bw = e),
    {
      [Tp()]() {
        bw = t;
      },
    }
  );
}
function kp(e = bw.priority, t = bw.canYield) {
  if (!t || e === void 0) return;
  let n = pr(e);
  return fv({ batch: !0, priority: n });
}
function Ap(e) {
  try {
    var t = Ep();
    t.u(Op({ priority: bw.priority, canYield: !1 }));
    let n = e.next();
    return (B(n.done, `Generator must not yield`), n.value);
  } catch (e) {
    t.e = e;
  } finally {
    t.d();
  }
}
async function jp(e, t, n = bw.priority, r = bw.canYield) {
  let i = { priority: n, canYield: r },
    a = t;
  if (a === void 0)
    try {
      var o = Ep();
      (o.u(Op(i)), (a = e.next()));
    } catch (e) {
      o.e = e;
    } finally {
      o.d();
    }
  for (; !a.done;)
    try {
      var s = Ep();
      let t = await a.value,
        o = kp(n, r);
      (o && (await o), s.u(Op(i)), (a = e.next(t)));
    } catch (e) {
      s.e = e;
    } finally {
      s.d();
    }
  return a.value;
}
function Mp(e, t = bw.priority, n = bw.canYield) {
  try {
    var r = Ep();
    r.u(Op({ priority: t, canYield: n }));
    let i = e.next();
    return i.done ? i.value : jp(e, i, t, n);
  } catch (e) {
    r.e = e;
  } finally {
    r.d();
  }
}
function* Np(e, t = bw.priority) {
  let n = {},
    r = Object.keys(e),
    i = [];
  for (let a of r) {
    let r = e[a];
    if (Ye(r)) {
      let e = r.next();
      e.done
        ? (n[a] = e.value)
        : i.push(
            jp(r, e, t).then((e) => {
              n[a] = e;
            })
          );
    } else n[a] = r;
  }
  return (i.length > 0 && (yield Promise.all(i)), n);
}
function* Pp(e, t = bw.priority) {
  let n = [],
    r = e.keys(),
    i = [];
  for (let a of r) {
    let r = kp(t);
    r && (yield r);
    let o = e[a];
    if (Ye(o)) {
      let e = o.next();
      e.done
        ? (n[a] = e.value)
        : i.push(
            jp(o, e, t).then((e) => {
              n[a] = e;
            })
          );
    } else n[a] = o;
  }
  return (i.length > 0 && (yield Promise.all(i)), n);
}
function Fp(e) {
  return Rp(e) || Vp(e);
}
function Ip(e) {
  return Ue(e) && e.every(z);
}
function Lp(e) {
  return z(e) && Ve(e.read) && Ve(e.preload);
}
function Rp(e) {
  return Ip(e) || Lp(e);
}
function zp(e) {
  return z(e) && z(e.schema);
}
function Bp(e) {
  return z(e) && z(e.collectionByLocaleId);
}
function Vp(e) {
  return zp(e) || Bp(e);
}
function Hp(e, t, n) {
  let r = e.value.length,
    i = t.value.length;
  if (r < i) return -1;
  if (r > i) return 1;
  for (let i = 0; i < r; i++) {
    let r = e.value[i],
      a = t.value[i],
      o = _m(r, a, n);
    if (o !== 0) return o;
  }
  return 0;
}
function Up(e, t) {
  return e?.type === `array`
    ? { type: `array`, value: e.value.map((e) => xw.cast(e, t.definition)) }
    : null;
}
function Wp(e, t) {
  return e.value < t.value ? -1 : +(e.value > t.value);
}
function Gp(e) {
  switch (e?.type) {
    case `boolean`:
      return e;
    case `number`:
    case `string`:
      return { type: `boolean`, value: !!e.value };
  }
  return null;
}
function Kp(e) {
  return Gp(e)?.value ?? !1;
}
function qp(e, t) {
  return e.value < t.value ? -1 : +(e.value > t.value);
}
function Jp(e) {
  return e?.type === `color` ? e : null;
}
function Yp(e, t) {
  let n = new Date(e.value),
    r = new Date(t.value);
  return n < r ? -1 : +(n > r);
}
function Xp(e) {
  switch (e?.type) {
    case `date`:
      return e;
    case `number`:
    case `string`: {
      let t = new Date(e.value);
      return Je(t) ? { type: `date`, value: t.toISOString() } : null;
    }
  }
  return null;
}
function Zp(e, t) {
  return e.value < t.value ? -1 : +(e.value > t.value);
}
function Qp(e) {
  switch (e?.type) {
    case `enum`:
      return e;
    case `string`:
      return { type: `enum`, value: e.value };
  }
  return null;
}
function $p(e, t) {
  return e.value < t.value ? -1 : +(e.value > t.value);
}
function em(e) {
  return e?.type === `file` ? e : null;
}
function tm(e, t) {
  let n = JSON.stringify(e.value),
    r = JSON.stringify(t.value);
  return n < r ? -1 : +(n > r);
}
function nm(e) {
  switch (e?.type) {
    case `link`:
      return e;
    case `string`:
      try {
        let { protocol: t } = new URL(e.value);
        return t === `http:` || t === `https:` ? { type: `link`, value: e.value } : null;
      } catch {
        return null;
      }
  }
  return null;
}
function rm(e, t) {
  return e.value < t.value ? -1 : +(e.value > t.value);
}
function im(e) {
  switch (e?.type) {
    case `number`:
    case `string`: {
      let t = Number(e.value);
      return Number.isFinite(t) ? { type: `number`, value: t } : null;
    }
  }
  return null;
}
function am(e) {
  return im(e)?.value ?? null;
}
function om(e, t, n) {
  let r = Object.keys(e.value).sort(),
    i = Object.keys(t.value).sort();
  if (r.length < i.length) return -1;
  if (r.length > i.length) return 1;
  for (let a = 0; a < r.length; a++) {
    let o = r[a],
      s = i[a];
    if (o < s) return -1;
    if (o > s) return 1;
    let c = _m(e.value[o] ?? null, t.value[s] ?? null, n);
    if (c !== 0) return c;
  }
  return 0;
}
function sm(e, t) {
  if (e?.type === `object`) {
    let n = {},
      r = Object.entries(t.definitions);
    for (let [t, i] of r) {
      let r = e.value[t] ?? null;
      n[t] = xw.cast(r, i);
    }
    return { type: `object`, value: n };
  }
  return null;
}
function cm(e, t) {
  let n = JSON.stringify(e.value),
    r = JSON.stringify(t.value);
  return n < r ? -1 : +(n > r);
}
function lm(e) {
  return e?.type === `responsiveimage` ? e : null;
}
function um(e, t) {
  let n = e.value,
    r = t.value;
  return n < r ? -1 : +(n > r);
}
function dm(e) {
  return e?.type === `richtext` ? e : null;
}
function fm(e, t) {
  let n = e.value,
    r = t.value;
  return n < r ? -1 : +(n > r);
}
function pm(e) {
  return e?.type === `vectorsetitem` ? e : null;
}
function mm(e, t, n) {
  let r = e.value,
    i = t.value;
  return (
    n.type === 0 && ((r = e.value.toLowerCase()), (i = t.value.toLowerCase())),
    r < i ? -1 : +(r > i)
  );
}
function hm(e) {
  switch (e?.type) {
    case `string`:
      return e;
    case `number`:
      return { type: `string`, value: String(e.value) };
  }
  return null;
}
function gm(e) {
  return hm(e)?.value ?? null;
}
function _m(e, t, n) {
  if (Ke(e) || Ke(t)) return (B(e === t), 0);
  switch (e.type) {
    case `array`:
      return (B(e.type === t.type), Hp(e, t, n));
    case `boolean`:
      return (B(e.type === t.type), Wp(e, t));
    case `color`:
      return (B(e.type === t.type), qp(e, t));
    case `date`:
      return (B(e.type === t.type), Yp(e, t));
    case `enum`:
      return (B(e.type === t.type), Zp(e, t));
    case `file`:
      return (B(e.type === t.type), $p(e, t));
    case `link`:
      return (B(e.type === t.type), tm(e, t));
    case `number`:
      return (B(e.type === t.type), rm(e, t));
    case `object`:
      return (B(e.type === t.type), om(e, t, n));
    case `responsiveimage`:
      return (B(e.type === t.type), cm(e, t));
    case `richtext`:
      return (B(e.type === t.type), um(e, t));
    case `vectorsetitem`:
      return (B(e.type === t.type), fm(e, t));
    case `string`:
      return (B(e.type === t.type), mm(e, t, n));
    default:
      V(e);
  }
}
async function vm(e, t) {
  return Lp(e) ? (await e.preload(t), e.read(t)) : e;
}
function ym(e) {
  return e.includes(Ew);
}
function bm(e) {
  if (!Vp(e) || !e.id) return;
  let t = ww.get(e.id);
  if (!t) return (ww.set(e.id, new WeakRef(e)), e.id);
  if (t.deref() === e) return e.id;
}
function xm(e) {
  let t = bm(e);
  if (t) return t;
  let n = Tw.get(e);
  if (n) return n;
  let r = `${Ew}${Math.random().toString(16).slice(2)}`;
  return (Tw.set(e, r), r);
}
function Sm(e, t) {
  if (Rp(e)) {
    let n = xm(e) + (t?.id ?? `default`),
      r = Dw.get(n);
    if (r) return r;
    let i = new Cw(e, t);
    return (Dw.set(n, i), i);
  }
  if (zp(e)) return e;
  if (Bp(e)) {
    for (; t;) {
      let n = e.collectionByLocaleId[t.id];
      if (n) return n;
      t = t.fallback;
    }
    return e.collectionByLocaleId.default;
  }
  V(e, `Unsupported collection type`);
}
function Cm(e) {
  return e;
}
function wm(e) {
  return Ve(e.getHash);
}
function J(e, ...t) {
  let n = `${e}(`;
  for (let e = 0; e < t.length; e++) {
    e > 0 && (n += `, `);
    let r = t[e];
    z(r) && wm(r) ? (n += r.getHash()) : (n += JSON.stringify(r) ?? ``);
  }
  return Cm(`${n})`);
}
function Tm(e) {
  if (e === void 0) return;
  if (typeof e != `function`) return e;
  let t = e();
  return () => e() ?? t;
}
function Em(e) {
  if (e !== void 0) return pr(e);
}
function Dm(e, t) {
  return { collectionId: xm(e), pointer: t };
}
function Om(e) {
  return z(e) && L(e.collectionId);
}
function km(e, t) {
  return { collectionId: xm(e), pointer: t };
}
function Am(e) {
  return z(e) && L(e.collectionId);
}
function jm(e, t) {
  let n = /* @__PURE__ */ new Map();
  function r(e) {
    if (z(e)) {
      if (e.type === `Collection` && Fp(e.data)) {
        let r = Sm(e.data, t),
          i = xm(r);
        n.set(i, r);
      } else
        for (let t in e) {
          let n = e[t];
          r(n);
        }
    } else if (Ue(e)) for (let t of e) r(t);
  }
  return (r(e), n);
}
function Mm(e) {
  return e;
}
function Nm(e) {
  return e;
}
function Pm(e) {
  return e;
}
function Fm() {
  return 25;
}
function Im() {
  return 12500;
}
function Lm(e) {
  return Array(e).fill({ type: `All` });
}
function Rm(e) {
  return e;
}
function zm(e, t) {
  if (e) return;
  if (typeof t == `function`)
    try {
      t = t();
    } catch {
      t = `(assert message threw)`;
    }
  typeof t == `string` && t.length > 2048 && (t = t.slice(0, 2048) + `…`);
  let n = new PT(t ? `Assertion Error: ` + t : `Assertion Error`);
  if (n.stack)
    try {
      let e = n.stack.split(`
`);
      e[1]?.includes(`assert`)
        ? (e.splice(1, 1),
          (n.stack = e.join(`
`)))
        : e[0]?.includes(`assert`) &&
          (e.splice(0, 1),
          (n.stack = e.join(`
`)));
    } catch {}
  throw n;
}
function Bm(e) {
  let t = /* @__PURE__ */ new Set();
  if (!e) return t;
  zm(e.type === `array`, () => `ScalarIntersection expects an array, got: ${e.type}`);
  for (let n of e.value)
    n &&
      (zm(
        n.type === `string`,
        () => `ScalarIntersection expects an array of strings, got an array with: ${n.type}`
      ),
      t.add(n.value));
  return t;
}
function Vm(e, t) {
  switch (e?.type) {
    case `array`:
      for (let n of e.value) Vm(n, t);
      return;
    case `object`:
      for (let n in e.value) Vm(e.value[n], t);
      return;
    case `richtext`:
      t.preloadRichTextValue(e);
      return;
    case `vectorsetitem`:
      t.preloadVectorSetItemValue(e);
      return;
  }
}
function Hm(e) {
  return e.collection ? `"${e.collection}"."${e.name}"` : `"${e.name}"`;
}
function Um(e) {
  return typeof e.value == `string` ? `'${e.value}'` : e.value;
}
function Wm(e) {
  return `${e.functionName}(${e.arguments.map((e) => Ym(e)).join(`, `)})`;
}
function Gm(e) {
  let t = `CASE`;
  e.value && (t += ` ${Ym(e.value)}`);
  for (let n of e.conditions) t += ` WHEN ${Ym(n.when)} THEN ${Ym(n.then)}`;
  return (e.else && (t += ` ELSE ${Ym(e.else)}`), (t += ` END`), t);
}
function Km(e) {
  let t = Ym(e.value);
  return `${e.operator.toUpperCase()} ${t}`;
}
function qm(e) {
  let t = Ym(e.left),
    n = Ym(e.right);
  return `${t} ${e.operator.toUpperCase()} ${n}`;
}
function Jm(e) {
  return `CAST(${Ym(e.value)} as ${e.dataType})`;
}
function Ym(e) {
  switch (e.type) {
    case `Identifier`:
      return Hm(e);
    case `LiteralValue`:
      return Um(e);
    case `FunctionCall`:
      return Wm(e);
    case `Case`:
      return Gm(e);
    case `UnaryOperation`:
      return Km(e);
    case `BinaryOperation`:
      return qm(e);
    case `TypeCast`:
      return Jm(e);
    case `Select`:
      return `${eh(e)}`;
    default:
      V(e);
  }
}
function Xm(e) {
  return zp(e.data)
    ? `Collection`
    : e.alias
      ? `"${e.data.displayName}" AS "${e.alias}"`
      : `"${e.data.displayName}"`;
}
function Zm(e) {
  let t = `${Qm(e.left)} LEFT JOIN ${Qm(e.right)}`;
  return (e.constraint && (t += ` ON ${Ym(e.constraint)}`), t);
}
function Qm(e) {
  switch (e.type) {
    case `Collection`:
      return Xm(e);
    case `LeftJoin`:
      return Zm(e);
    default:
      V(e);
  }
}
function $m(e) {
  let t = ``;
  return (
    e.split(/\s+/u).forEach((e) => {
      e !== `` &&
        ([`SELECT`, `FROM`, `WHERE`, `ORDER`, `LIMIT`, `OFFSET`].includes(e)
          ? (t += `\n${e}`)
          : [`AND`, `OR`].includes(e)
            ? (t += `\n\t${e}`)
            : (t += ` ${e}`));
    }),
    t.trim()
  );
}
function eh(e) {
  let t = ``;
  return (
    (t += `SELECT ${e.select
      .map((e) => {
        let t = Ym(e);
        return e.alias ? `${t} AS "${e.alias}"` : t;
      })
      .join(`, `)}`),
    (t += ` FROM ${Qm(e.from)}`),
    e.where && (t += ` WHERE ${Ym(e.where)}`),
    e.orderBy &&
      (t += ` ORDER BY ${e.orderBy.map((e) => `${Ym(e)} ${e.direction ?? `asc`}`).join(`, `)}`),
    e.limit && (t += ` LIMIT ${Ym(e.limit)}`),
    e.offset && (t += ` OFFSET ${Ym(e.offset)}`),
    $m(t)
  );
}
function th(e) {
  return z(e) && e.type === `Collection`;
}
function nh(e, t) {
  return th(t) && Fp(t.data) ? xm(t.data) : t;
}
function rh(e, t) {
  let n = t?.id ?? `default`;
  return JSON.stringify(e, nh) + n;
}
function ih(e) {
  let { activeLocale: t } = Er();
  return ZT.get(e, t).use();
}
function ah(e, t) {
  let n = Object.entries(e ?? {})
    .filter(([, e]) => !(Ge(e) || z(e)))
    .map(([e, n]) => ({
      type: `BinaryOperation`,
      operator: `==`,
      left: {
        type: `TypeCast`,
        value: { type: `Identifier`, name: e, collection: t },
        dataType: `STRING`,
      },
      right: { type: `LiteralValue`, value: String(n) },
    }));
  return n.length === 0
    ? { type: `LiteralValue`, value: !1 }
    : n.reduce((e, t) => ({ type: `BinaryOperation`, operator: `and`, left: e, right: t }));
}
function oh(e) {
  let t = h(e);
  return (
    s(() => {
      t.current = e;
    }, [e]),
    Ei((...e) => {
      let n = t.current;
      return n(...e);
    }, [])
  );
}
function sh(e, t) {
  (e.forEach((e) => clearTimeout(e)),
    e.clear(),
    t.forEach((e) => e?.(`Callback cancelled by variant change`)),
    t.clear());
}
function ch() {
  return /* @__PURE__ */ new Set();
}
function lh(e) {
  let t = bo(ch),
    n = bo(ch);
  return (
    bc(() => () => sh(n, t)),
    j(() => () => sh(n, t), []),
    j(() => {
      sh(n, t);
    }, [e]),
    h({
      activeVariantCallback:
        (e) =>
        async (...n) =>
          new Promise((r, i) => {
            (t.add(i), e(...n).then(r));
          }).catch(() => {}),
      delay: async (e, t) => {
        (await new Promise((e) => {
          n.add(globalThis.setTimeout(() => e(!0), t));
        }),
          e());
      },
    }).current
  );
}
function uh(e, t, n) {
  return A.useCallback(
    (r) => (!n || !e ? {} : t ? Object.assign({}, n[e]?.[r], n[t]?.[r]) : n[e]?.[r] || {}),
    [e, t, n]
  );
}
function dh(e) {
  for (let [t, n] of Object.entries(e)) if (H.matchMedia(n).matches) return t;
}
function fh(e) {
  let t = [];
  for (let { hash: n, mediaQuery: r } of e) r && H.matchMedia(r).matches && t.push(n);
  if (t.length > 0) return t;
  let n = e[0]?.hash;
  if (n) return [n];
}
function ph(e, t, n = !0) {
  let r = x(gx),
    i = wo(),
    a = et(),
    o = ir() && (!i || a),
    s = h(o ? (dh(t) ?? e) : e),
    c = h(n && r ? e : s.current),
    u = ks(),
    d = fe(),
    f = S(
      (e) => {
        if (e !== s.current || e !== c.current) {
          function t() {
            ((s.current = c.current = e),
              l(() => {
                u();
              }));
          }
          i
            ? t()
            : d(() => {
                t();
              });
        }
      },
      [d, u, i]
    );
  return (
    Rv(() => {
      i && f(a ? (dh(t) ?? e) : e);
    }, [e, a, i, t, f]),
    Rv(() => {
      n && r === !0 && f(s.current);
    }, []),
    j(() => {
      if (!o || a) return;
      let e = [];
      for (let [n, r] of Object.entries(t)) {
        let t = H.matchMedia(r),
          i = (e) => {
            e.matches && f(n);
          };
        (mh(t, i), e.push([t, i]));
      }
      return () => e.forEach(([e, t]) => hh(e, t));
    }, [a, t, f, o]),
    [s.current, c.current]
  );
}
function mh(e, t) {
  e.addEventListener ? e.addEventListener(`change`, t) : e.addListener(t);
}
function hh(e, t) {
  e.removeEventListener ? e.removeEventListener(`change`, t) : e.removeListener(t);
}
function gh(e) {
  setTimeout(e, 1);
}
function _h(e) {
  let t = /* @__PURE__ */ new Set(),
    n = fh(e);
  if (n)
    for (let e of n)
      for (let n of document.querySelectorAll(`.hidden-` + e))
        (vh(n.previousSibling) && t.add(n.previousSibling), n.parentNode?.removeChild(n));
  (gt ? H.requestIdleCallback : gh)(() => {
    document.querySelector(QT)?.remove();
  });
  for (let e of document.querySelectorAll(`.ssr-variant:empty`))
    (vh(e.previousSibling) && t.add(e.previousSibling), e.parentNode?.removeChild(e));
  for (let e of t)
    yh(e.nextSibling) && (e.parentNode?.removeChild(e.nextSibling), e.parentNode?.removeChild(e));
}
function vh(e) {
  return e?.nodeType === Node.COMMENT_NODE && e.textContent === `$`;
}
function yh(e) {
  return e?.nodeType === Node.COMMENT_NODE && e.textContent === `/$`;
}
function bh(e, t) {
  if (e[t]) return e[t];
  if (!(t in e)) return e.default;
}
function xh(e, t) {
  if (Co()) return;
  let n = A.useRef(!0),
    r = A.useRef(t);
  (bc((t, i) => {
    let a = t && !i;
    if (!n.current && a) {
      let t = bh(r.current, e);
      t && t();
    }
    n.current = a;
  }, []),
    A.useEffect(() => {
      if (n.current) {
        let t = bh(r.current, e);
        t && t();
      }
    }, [e]));
}
function Sh(e) {
  return z(e) && $T in e && e.page !== void 0;
}
function Ch(e, t) {
  return `${e}-${t}`;
}
function wh(e, t) {
  let n = e.indexOf(t) + 1;
  n >= e.length && (n = 0);
  let r = e[n];
  return (B(r !== void 0, `nextVariant should be defined`), r);
}
function Th(e, t) {
  if (e) {
    if (t) {
      let n = e[t];
      if (n) return n;
    }
    return e.default;
  }
}
function Eh(e, t, n, r, i) {
  let { hover: a, pressed: o, loading: s, error: c } = e || {};
  if (c && i) return `error`;
  if (s && r) return `loading`;
  if (o && n) return `pressed`;
  if (a && t) return `hover`;
}
function Dh(e, t) {
  return t[e] || `framer-v-${e}`;
}
function Oh(e, t, n) {
  return e && n.has(e) ? e : t;
}
function kh() {
  let e = h(),
    t = h(),
    n = S(() => {
      e.current &&
        (document.removeEventListener(`visibilitychange`, e.current),
        (e.current = void 0),
        (t.current = void 0));
    }, []);
  return (
    j(
      () => () => {
        n();
      },
      [n]
    ),
    S(
      (r) => {
        if (!document.hidden) {
          (r(), n());
          return;
        }
        if (((t.current = r), e.current)) return;
        let i = () => {
          document.hidden || (t.current?.(), n());
        };
        ((e.current = i), document.addEventListener(`visibilitychange`, i));
      },
      [n]
    )
  );
}
function Ah() {
  let e = h(),
    t = h(!1),
    n = h(),
    r = x($b);
  return (
    j(
      () => () => {
        (e.current?.(), (n.current = void 0), (e.current = void 0));
      },
      []
    ),
    S(
      (i, a) => {
        if (!a?.current || t.current) {
          i();
          return;
        }
        if (((n.current = i), e.current)) return;
        let o = !1;
        e.current = pc(r, `undefined`, a.current, null, (e) => {
          ((t.current = e.isIntersecting),
            !o &&
              ((o = !0),
              queueMicrotask(() => {
                ((o = !1), t.current && n.current?.());
              })));
        });
      },
      [r]
    )
  );
}
function jh(e) {
  let t = kh(),
    n = Ah();
  return S(
    (r, i = !1) => {
      ht ? r() : t(i && e ? () => n(r, e) : r);
    },
    [t, n, e]
  );
}
async function Mh() {
  return new Promise((e) => {
    let t = e;
    (setTimeout(() => {
      t && (performance.mark(`wait-for-click-fallback`), t());
    }, 150),
      (nE = () => {
        (e(), (t = void 0));
      }));
  });
}
function Nh(e) {
  e.button === 0 && (performance.mark(`pointerdown-listener`), (tE = Mh()));
}
function Ph() {
  (performance.mark(`click-received-listener`), (tE = void 0), nE?.(), (nE = void 0));
}
function Fh(e = !1) {
  j(() => {
    e &&
      (document.addEventListener(`pointerup`, Nh, !0),
      document.__proto__.addEventListener.call(document, `click`, Ph, !0));
  }, [e]);
}
function Ih({
  variant: e,
  defaultVariant: t,
  transitions: n,
  enabledGestures: r,
  cycleOrder: i = [],
  variantProps: a = {},
  variantClassNames: s = {},
  ref: c,
}) {
  let u = ks(),
    d = Gu(),
    f = bo(() => new Set(i));
  Fh(TS().yieldOnTap);
  let p = jh(c),
    m = h({
      isHovered: !1,
      isHoveredHasUpdated: !1,
      isPressed: !1,
      isPressedHasUpdated: !1,
      isError: !1,
      hasPressedVariants: !0,
      baseVariant: Oh(e, t, f),
      lastVariant: e,
      gestureVariant: void 0,
      loadedBaseVariant: {},
      defaultVariant: t,
      enabledGestures: r,
      cycleOrder: i,
      transitions: n,
    }),
    g = S((e) => {
      let {
          isHovered: t,
          isPressed: n,
          isError: r,
          enabledGestures: i,
          defaultVariant: a,
        } = m.current,
        o = Oh(e, a, f),
        s = Eh(i?.[o], t, n, !1, r);
      return [o, s ? Ch(o, s) : void 0];
    }, []),
    _ = S(
      async (e, t, n, r, i = !1, a = !1) => {
        let [o, s] = g(r);
        if (o === e && s === t) return;
        (a && (m.current.isError = !1),
          (m.current.baseVariant = o || n),
          (m.current.gestureVariant = s));
        let c = TS().yieldOnTap && m.current.isPressedHasUpdated;
        (c &&
          tE &&
          (performance.mark(`wait-for-tap-start`),
          await tE,
          performance.measure(`wait-for-tap`, `wait-for-tap-start`)),
          c &&
            (performance.mark(`yield-on-tap-start`),
            await fv({ priority: `user-blocking`, continueAfter: `paint` }),
            performance.measure(`yield-on-tap`, `yield-on-tap-start`)));
        let {
          isHovered: d,
          isPressed: f,
          isHoveredHasUpdated: h,
          isPressedHasUpdated: _,
        } = m.current;
        d || h || f || _ ? l(u) : p(() => l(u), i);
      },
      [g, u, p]
    ),
    v = S(
      ({ isHovered: e, isPressed: t, isError: n }) => {
        e && !d && TS().disableHoverOnMobile && !Nu() && (e = !1);
        let r = t !== m.current.isPressed,
          i = e !== m.current.isHovered;
        (e !== void 0 && (m.current.isHovered = e),
          t !== void 0 && (m.current.isPressed = t),
          n !== void 0 && (m.current.isError = n));
        let { baseVariant: a, gestureVariant: o, defaultVariant: s } = m.current;
        ((m.current.isPressedHasUpdated = r),
          (m.current.isHoveredHasUpdated = i),
          _(a, o, s, a, !1));
      },
      [_, d]
    ),
    y = S(
      (e, t = !1) => {
        let { defaultVariant: n, cycleOrder: r, baseVariant: i, gestureVariant: a } = m.current,
          o = e === eE ? wh(r || [], i || n) : e;
        _(i, a, n, o, t, !0);
      },
      [_]
    ),
    b = S(() => {
      let { baseVariant: e } = m.current;
      ((m.current.loadedBaseVariant[e] = !0), p(() => l(u), !0));
    }, [u, p]);
  if (e !== m.current.lastVariant) {
    let [t, n] = g(e);
    ((m.current.lastVariant = t),
      (t !== m.current.baseVariant || n !== m.current.gestureVariant) &&
        ((m.current.baseVariant = t), (m.current.gestureVariant = n)));
  }
  let {
      baseVariant: x,
      gestureVariant: C,
      defaultVariant: w,
      enabledGestures: T,
      isHovered: E,
      isPressed: D,
      isError: O,
      loadedBaseVariant: k,
    } = m.current,
    ee = uh(m.current.baseVariant, m.current.gestureVariant, a);
  return o(() => {
    let e = [];
    x !== w && e.push(x);
    let t = T?.[x]?.loading,
      n = !O && !d && !!t && !k[x],
      r = n ? Ch(x, `loading`) : C;
    r && e.push(r);
    let i = T?.[x],
      a = { onMouseEnter: () => v({ isHovered: !0 }), onMouseLeave: () => v({ isHovered: !1 }) };
    return (
      i?.pressed &&
        Object.assign(a, {
          onTapStart: () => v({ isPressed: !0 }),
          onTapCancel: () => v({ isPressed: !1 }),
          onTap: () => v({ isPressed: !1 }),
        }),
      {
        variants: e,
        baseVariant: x,
        gestureVariant: r,
        isLoading: n,
        transition: Th(m.current.transitions, x),
        setVariant: y,
        setGestureState: v,
        clearLoadingGesture: b,
        addVariantProps: ee,
        gestureHandlers: a,
        classNames: Sl(Dh(x, s), Eh(i, E, D, n, O)),
      }
    );
  }, [x, C, E, D, k, ee, y, w, T, v, b, s]);
}
function Lh(e, { scopeId: t, nodeId: n, override: r, inComponentSlot: i }) {
  if (TS().disableCustomCode) return e;
  if (!_u()) return zh(e, r, t, n);
  let a = Rh(e, r, t, n),
    o = !1;
  function s(r, s) {
    let c = xu();
    if (ku(t, c?.scopeId, c?.level, i ?? !1))
      return a.status === `success`
        ? /* @__PURE__ */ T(Iv.Provider, {
            value: n,
            children: /* @__PURE__ */ T(vu, {
              getErrorMessage: Eu.bind(null, t, n),
              fallback: /* @__PURE__ */ T(e, { ...r, ref: s }),
              children: /* @__PURE__ */ T(a.Component, { ...r, ref: s }),
            }),
          })
        : ((o ||= (gu(a.error), gu(Eu(t, n)), hu(a.error), !0)),
          /* @__PURE__ */ T(e, { ...r, ref: s }));
    if (a.status === `success`)
      return /* @__PURE__ */ T(Iv.Provider, {
        value: n,
        children: /* @__PURE__ */ T(a.Component, { ...r, ref: s }),
      });
    throw a.error;
  }
  return A.forwardRef(s);
}
function Rh(e, t, n, r) {
  try {
    return { status: `success`, Component: zh(e, t, n, r) };
  } catch (e) {
    return { status: `error`, error: e };
  }
}
function zh(e, t, n, r) {
  let i = rE.get(t);
  i || ((i = /* @__PURE__ */ new WeakMap()), rE.set(t, i));
  let a = i.get(e);
  a || ((a = /* @__PURE__ */ new Map()), i.set(e, a));
  let o = `${n}:${r}`;
  if (a.has(o)) return a.get(o);
  let s = t(e);
  return (a.set(o, s), s);
}
function Bh(e) {
  let t = e.__FramerMetadata__.exports.default.annotations?.framerVariables;
  if (t)
    try {
      return JSON.parse(t);
    } catch {
      return;
    }
}
function Vh(e, t) {
  return (n) => {
    let r = {},
      i = Bh(t);
    for (let e in n) Gy(r)[i?.[e] ?? e] = n[e];
    return /* @__PURE__ */ T(e, { ...r });
  };
}
function Hh(e, t, n, r = sE) {
  let [i, a] = A.useState(e),
    [o, s] = A.useState(e);
  return (
    t && e !== o && (s(e), a(e)),
    [
      i,
      a,
      A.useCallback(
        (e) => {
          qi(e) ||
            (t && a(r(e)),
            n &&
              A.startTransition(() => {
                n(e);
              }));
        },
        [r, n, t]
      ),
    ]
  );
}
function Uh(e, t) {
  return !e || t !== `date` ? e : e.includes(`T`) ? e.split(`T`)[0] : e;
}
function Wh() {
  return /* @__PURE__ */ T(`svg`, {
    xmlns: `http://www.w3.org/2000/svg`,
    width: `8`,
    height: `8`,
    viewBox: `0 0 8 8`,
    "aria-hidden": `true`,
    children: /* @__PURE__ */ T(`path`, {
      d: `m1.5 6.5 5-5M6.5 6.5l-5-5`,
      fill: `none`,
      stroke: `currentColor`,
      strokeWidth: `1.5`,
      strokeLinecap: `round`,
    }),
  });
}
function Gh(e, t = !0) {
  let [n, r] = p(e);
  return (n !== t && n !== e && r(e), n);
}
function Kh(e) {
  return e === void 0 ? `__undefined__` : R(e) ? String(e) : e === `` ? `__empty__` : e;
}
function qh(e, t) {
  switch (e) {
    case `left`:
      return !1;
    case `right`:
      return !0;
    case `end`:
      return t === `ltr`;
    case void 0:
    case `start`:
    case `center`:
    case `justify`:
      return t === `rtl`;
    default:
      return V(e);
  }
}
function Jh(e, t) {
  j(() => {
    function n(n) {
      n.key === `Escape` && e && (n.preventDefault(), n.stopPropagation(), t());
    }
    return (M.addEventListener(`keyup`, n), () => M.removeEventListener(`keyup`, n));
  }, [e, t]);
}
function Yh(e, t, n, r) {
  let i = M.innerHeight - r,
    a = Math.min(M.innerWidth - n, t),
    o = i / e;
  return Math.min(a, o);
}
function Xh(e, { width: t, height: n }) {
  if (!e.src || !e.srcSet) return;
  let r = new M.Image();
  return (
    (r.src = e.src),
    (r.srcset = e.srcSet),
    (r.sizes = e.sizes || ``),
    (r.width = t),
    (r.height = n),
    r.decode()
  );
}
function Zh() {
  return (
    document.getElementById(`template-overlay`) ??
    document.getElementById(`overlay`) ??
    document.body
  );
}
function Qh(e, t) {
  return R(e) ? e : (t ?? 0);
}
function $h(e) {
  return Qh(e?.paddingTop, e?.padding) + Qh(e?.paddingBottom, e?.padding);
}
function eg(e) {
  return Qh(e?.paddingLeft, e?.padding) + Qh(e?.paddingRight, e?.padding);
}
function tg(e, t) {
  if (!e || !t?.src) return t;
  let n = new URL(t.src);
  return (
    n.searchParams.delete(`scale-down-to`),
    n.searchParams.delete(`lossless`),
    {
      ...t,
      sizes: `min(100vw, ${e.maxWidth - eg(e)}px)`,
      srcSet: Ao(t.nodeFixedSize, t, t.src).srcSet,
    }
  );
}
function ng(e) {
  if (!e) return !1;
  for (let t in e) {
    if (!(t in AE)) continue;
    let n = AE[t],
      r = e[t];
    if (R(n) && R(r) && n !== r) return !0;
  }
  return !1;
}
function rg(e) {
  let t = je.get(e.current);
  if (!t) return !1;
  if (ng(t.projection?.latestValues)) return !0;
  let n = t.projection?.path;
  if (!n || n.length === 0) return !1;
  for (let e of n) if (ng(e.latestValues)) return !0;
  return !1;
}
function ig(e) {
  return E(function ({ lightbox: t, lightboxClassName: n, onClick: i, ...a }, s) {
    let c = x(_e),
      u = x(iE),
      d = !!u,
      f = h(null),
      m = s ?? f,
      _ = h(),
      v = o(() => tg(t, a.background), [t, a.background]),
      [y, w] = p(!1),
      [E, D] = p(),
      O = S(() => {
        t &&
          (y
            ? l(() => {
                w(!0);
              })
            : I.read(() => {
                if (!m.current) return;
                let e = getComputedStyle(m.current),
                  n =
                    m.current.getAttribute(`data-border`) === `true`
                      ? getComputedStyle(m.current, `::after`)
                      : void 0,
                  r = m.current.offsetWidth ?? 1,
                  i = m.current.offsetHeight ?? 1,
                  a = rg(m) || d ? { duration: 0 } : t.transition;
                l(() => {
                  (D({
                    borderRadius: e.borderRadius,
                    aspectRatio: r / (i || 1),
                    borderTop: n?.borderTopWidth,
                    borderRight: n?.borderRightWidth,
                    borderBottom: n?.borderBottomWidth,
                    borderLeft: n?.borderLeftWidth,
                    borderStyle: n?.borderStyle,
                    borderColor: n?.borderColor,
                    transition: a,
                    imageRendering: e.imageRendering,
                    filter: e.filter,
                  }),
                    w(!0),
                    u?.stop());
                });
              }));
      }, [t, y, m, u?.stop, d]),
      k = E?.aspectRatio ?? 1,
      A = oh(() => {
        if (!t || !v?.src) return;
        let e = _.current?.[v.src];
        if (e) return e;
        let n = Yh(k, t.maxWidth, eg(t), $h(t)),
          r = Xh(v, { width: n, height: n * k });
        return ((_.current = { [v.src]: r }), r);
      }),
      M = S(
        async (e) => {
          (i?.(e), !y && t && v && (await A(), O()));
        },
        [i, O, y, v, t, A]
      ),
      te = S((e) => {
        (e?.stopPropagation(),
          l(() => {
            w(!1);
          }));
      }, []);
    (Jh(y, te),
      j(() => {
        if (!t) return;
        let e;
        function n() {
          e = setTimeout(() => {
            A();
          }, 50);
        }
        function r() {
          clearTimeout(e);
        }
        let i = m.current;
        return (
          i?.addEventListener(`mouseenter`, n),
          i?.addEventListener(`mouseleave`, r),
          i?.addEventListener(`pointerdown`, A),
          () => {
            (r(),
              i?.removeEventListener(`mouseenter`, n),
              i?.removeEventListener(`mouseleave`, r),
              i?.removeEventListener(`pointerdown`, A));
          }
        );
      }, [A, m, t]));
    let N = ee(),
      ne = E?.transition ?? a.transition ?? c.transition,
      re = E?.borderRadius,
      ie = E?.imageRendering,
      ae = E?.filter,
      oe = E?.borderTop,
      se = E?.borderRight,
      ce = E?.borderBottom,
      le = E?.borderLeft,
      ue = E?.borderStyle,
      de = E?.borderColor,
      fe = !!(oe || se || ce || le || ue || de),
      pe = fe
        ? {
            "--border-top-width": oe,
            "--border-right-width": se,
            "--border-bottom-width": ce,
            "--border-left-width": le,
            "--border-style": ue,
            "--border-color": de,
          }
        : void 0,
      me = { [qS]: a.id },
      he = Qh(t?.paddingTop, t?.padding),
      ge = Qh(t?.paddingBottom, t?.padding),
      F = Qh(t?.paddingLeft, t?.padding),
      ve = Qh(t?.paddingRight, t?.padding),
      ye = E?.borderRadius ? { ...a.style, borderRadius: E.borderRadius } : a.style,
      be = y ? (a.layoutDependency ? `${a.layoutDependency}-open` : `open`) : a.layoutDependency,
      xe = d && y ? void 0 : (a.layoutId ?? (t ? N : void 0));
    return /* @__PURE__ */ C(g, {
      children: [
        /* @__PURE__ */ T(e, {
          ...a,
          style: ye,
          onClick: M,
          layoutId: xe,
          ref: m,
          layoutDependency: be,
          transition: ne,
        }),
        /* @__PURE__ */ T(Oe, {
          onExitComplete: () => {
            l(() => {
              (D(void 0), u?.start());
            });
          },
          children:
            y &&
            t &&
            v &&
            /* @__PURE__ */ T(
              r,
              {
                children: b(
                  /* @__PURE__ */ C(g, {
                    children: [
                      /* @__PURE__ */ T(P.div, {
                        ...me,
                        className: n,
                        onClick: te,
                        style: {
                          position: `fixed`,
                          inset: 0,
                          zIndex: t.zIndex,
                          backgroundColor: t.backdrop ?? `transparent`,
                        },
                        transition: ne,
                        initial: jE,
                        animate: ME,
                        exit: jE,
                      }),
                      /* @__PURE__ */ T(P.div, {
                        ...me,
                        className: n,
                        style: {
                          alignItems: `center`,
                          display: `flex`,
                          inset: `${he}px ${ve}px ${ge}px ${F}px`,
                          justifyContent: `center`,
                          pointerEvents: `none`,
                          position: `fixed`,
                          zIndex: t.zIndex,
                        },
                        children: /* @__PURE__ */ T(`div`, {
                          style: {
                            alignItems: `center`,
                            aspectRatio: k,
                            display: `flex`,
                            justifyContent: `center`,
                            maxHeight: `100%`,
                            position: `relative`,
                            width: `100%`,
                            maxWidth: t.maxWidth,
                          },
                          children: /* @__PURE__ */ T(P.div, {
                            layoutId: xe,
                            transition: ne,
                            onClick: O,
                            className: `framer-lightbox-container`,
                            "data-border": fe,
                            style: {
                              aspectRatio: k,
                              borderRadius: re,
                              bottom: 0,
                              position: `absolute`,
                              top: 0,
                              userSelect: `none`,
                              imageRendering: ie,
                              filter: ae,
                              ...pe,
                            },
                            children: /* @__PURE__ */ T(zo, {
                              image: v,
                              alt: v.alt,
                              draggable: a.draggable,
                            }),
                          }),
                        }),
                      }),
                    ],
                  }),
                  Zh()
                ),
              },
              `backdrop`
            ),
        }),
      ],
    });
  });
}
function ag(e) {
  let t = {};
  for (let n in e) (pe(n) || qy(n)) && (t[n] = e[n]);
  return t;
}
function og(e, t) {
  return FE && !t
    ? Document.parseHTMLUnsafe(e)
    : ((PE ??= new DOMParser()), PE.parseFromString(e, t ?? `text/html`));
}
function sg(e) {
  return e
    .replaceAll(`&`, `&amp;`)
    .replaceAll(`<`, `&lt;`)
    .replaceAll(`>`, `&gt;`)
    .replaceAll(`"`, `&quot;`)
    .replaceAll(`'`, `&#39;`);
}
function cg(e, t, n, r) {
  return e.replace(IE, (e, i, a, o, s, c, l) => {
    if (a.toLowerCase() !== `a`) return e;
    let u = s || c,
      d = Xu(u.replace(/&amp;/gu, `&`));
    if (!d?.target) return e;
    let f = t(d.target);
    if (!Sh(f) || !Sh(n)) return e;
    let p = f.path,
      m = n.path;
    if (!p || !m) return e;
    let h = ` data-framer-page-link-target="${d.target}"`,
      g = Tn(f, d.element ?? void 0);
    g && (h += ` data-framer-page-link-element="${d.element}"`);
    let _ = Qu(u);
    if (!_ || L(_)) return e;
    hd(n, _, r) && (h += ` data-framer-page-link-current`);
    let v = p,
      y = Object.assign({}, r, d.collectionItem?.pathVariables);
    if (
      (Object.keys(y).length > 0 && (v = v.replace(sC, (e, t) => `` + y[t])),
      d.collectionItem?.pathVariables)
    ) {
      let e = new URLSearchParams(d.collectionItem.pathVariables);
      h += ` data-framer-page-link-path-variables="${e}"`;
    }
    return ((v = Mi(m, v)), i + o + `"${sg(v + (g ? `#${g}` : ``))}"` + h + l);
  });
}
function lg(e, t) {
  return e.length === t.length && e.every((e, n) => e === t[n]);
}
function ug(e) {
  switch (e) {
    case `top`:
      return `flex-start`;
    case `center`:
      return `center`;
    case `bottom`:
      return `flex-end`;
  }
}
function dg(e, t, n) {
  let r = h([]);
  lg(r.current, e) ||
    ((r.current = e),
    Qy.fontStore.loadFonts(e).then(({ newlyLoadedFontCount: e }) => {
      t && n.current && U.current() === U.canvas && e > 0 && Fs(n.current);
    }));
}
function fg() {
  return { current: null };
}
async function pg(e, t) {
  let n = e.current;
  if (n) return n;
  let r,
    i = new Promise((e, n) => {
      ((r = e), t.signal.addEventListener(`abort`, () => n()));
    });
  return (
    Object.defineProperty(e, "current", {
      get() {
        return n;
      },
      set(e) {
        ((n = e), e === null ? t.abort() : r(e));
      },
      configurable: !0,
    }),
    i
  );
}
function mg(e) {
  return e in BE;
}
function hg(e, t) {
  let n = {};
  for (let r in e) {
    if (!mg(r)) continue;
    let i = e[r],
      a = BE[r];
    Ge(i) || Ge(a) || (t && r !== `opacity`) || (n[r] = [i, a]);
  }
  return n;
}
function gg(e, t = `character`, n, i, a) {
  if (i) {
    let t = fg();
    return (n.add(t), /* @__PURE__ */ T(`span`, { ref: t, style: a, children: e }));
  }
  switch (t) {
    case `character`:
    case `line`: {
      let t = e.split(` `),
        i = t.length - 1;
      return t.map((e, t) => {
        let o = t === i,
          s = e.length <= 12;
        return /* @__PURE__ */ C(
          r,
          {
            children: [
              /* @__PURE__ */ T(`span`, {
                style: { whiteSpace: s ? `nowrap` : `unset` },
                children: e.match(VE)?.map((e, t) => {
                  let r = fg();
                  return (
                    n.add(r),
                    /* @__PURE__ */ T(`span`, { ref: r, style: a, children: e }, e + t)
                  );
                }),
              }),
              o ? null : ` `,
            ],
          },
          e + t + o
        );
      });
    }
    case `word`: {
      let t = e.split(` `),
        i = t.length - 1;
      return t.map((e, t) => {
        let o = t === i,
          s = fg();
        return (
          n.add(s),
          /* @__PURE__ */ C(
            r,
            {
              children: [
                /* @__PURE__ */ T(`span`, { ref: s, style: a, children: e }),
                o ? null : ` `,
              ],
            },
            e + t + o
          )
        );
      });
    }
    default:
      return e;
  }
}
function _g(e) {
  let t = e.type;
  switch (t) {
    case `appear`:
      return e.tokenization ?? `character`;
    default:
      V(t);
  }
}
function vg(e) {
  let t = [];
  return (
    R(e.x) && t.push(`translateX(${e.x}px)`),
    R(e.y) && t.push(`translateY(${e.y}px)`),
    R(e.scale) && t.push(`scale(${e.scale})`),
    R(e.rotate) && t.push(`rotate(${e.rotate}deg)`),
    R(e.rotateX) && t.push(`rotateX(${e.rotateX}deg)`),
    R(e.rotateY) && t.push(`rotateY(${e.rotateY}deg)`),
    R(e.skewX) && t.push(`skewX(${e.skewX}deg)`),
    R(e.skewY) && t.push(`skewY(${e.skewY}deg)`),
    t.join(` `)
  );
}
function yg(e, t, n, r) {
  if (!n?.effect) return;
  let i = n.type;
  switch (i) {
    case `appear`:
      switch (n.tokenization) {
        case `element`:
          return !e || !t
            ? void 0
            : {
                opacity: n.effect.opacity,
                filter: r ? void 0 : n.effect.filter,
                transform: r ? void 0 : vg(n.effect),
              };
        default:
          return !e || !t
            ? { display: `inline-block` }
            : {
                display: `inline-block`,
                opacity: n.effect.opacity,
                filter: r ? void 0 : n.effect.filter,
                transform: r ? void 0 : vg(n.effect),
              };
      }
    default:
      V(i);
  }
}
function bg(e, t, n) {
  let r = bo(() => /* @__PURE__ */ new Set()),
    i = Co(),
    a = n || !i,
    s = oe(),
    c = h({ hasMounted: !1, hasAnimatedOnce: !1, isAnimating: !1, effect: e });
  c.current.effect = e;
  let l = e?.trigger ?? `onMount`,
    u = e?.target,
    d = e?.threshold;
  j(() => {
    if (!a || n) return;
    c.current.hasMounted = !0;
    function e() {
      let { effect: e } = c.current;
      if (
        !a ||
        !e ||
        (e?.repeat !== !0 && c.current.hasAnimatedOnce) ||
        (e?.type === `appear` && c.current.isAnimating)
      )
        return;
      Object.assign(c.current, { hasAnimatedOnce: !0, isAnimating: !0 });
      let t = e.type;
      switch (t) {
        case `appear`: {
          let { transition: t, startDelay: n, repeat: i, tokenization: a } = e,
            o = { current: void 0 };
          return (
            Sg(
              a,
              e.effect,
              r,
              t,
              n,
              i,
              s,
              () => {
                Object.assign(c.current, { isAnimating: !1 });
              },
              o
            ),
            () => o.current?.()
          );
        }
        default:
          V(t);
      }
    }
    switch (l) {
      case `onMount`:
        e();
        return;
      case `onInView`: {
        let n = t?.current;
        return n ? F(n, e, { amount: d ?? 0 }) : void 0;
      }
      case `onScrollTarget`: {
        let t = u?.ref?.current;
        return t
          ? F(t, e, {
              amount: d ?? 0,
              root: document,
              margin: u?.offset ? `${u.offset}px 0px 0px 0px` : void 0,
            })
          : void 0;
      }
      default:
        V(l);
    }
  }, [a, r, n, t, u, d, l]);
  let f = !!e,
    p = e ? _g(e) : void 0;
  return o(
    () => ({
      getTokenizer: () => {
        if ((r.clear(), !f)) return;
        let { hasMounted: e, hasAnimatedOnce: t, effect: i } = c.current,
          o = yg(a, n || xg(e, t, i), c.current.effect, s);
        return {
          text: (e) => gg(e, p, r, s, o),
          props: (e) => {
            if (i?.tokenization !== `element`) return;
            let t = fg();
            return (r.add(t), { ref: t, style: { ...e, ...o } });
          },
        };
      },
      play: () => {
        let { effect: e } = c.current;
        if (!e) return;
        let t = e.type;
        switch (t) {
          case `appear`: {
            let { transition: t, startDelay: n } = e;
            Sg(p, e.effect, r, t, n, !1, s);
            break;
          }
          default:
            V(t);
        }
      },
    }),
    [a, f, r, n, p]
  );
}
function xg(e, t, n) {
  return !(
    (e && n?.trigger === `onMount`) ||
    (t && !n?.repeat && (n?.trigger === `onInView` || n?.trigger === `onScrollTarget`))
  );
}
async function Sg(e = `character`, t, n, r, i = 0, a = !1, o, s, c) {
  let l = hg(t, o),
    u = new AbortController();
  switch ((c && (c.current = () => u.abort()), e)) {
    case `character`:
    case `element`:
    case `word`: {
      let e = await Cg(n, u);
      if (
        e === null ||
        (Ae(e, l, { ...r, restDelta: 0.001, delay: Te(r?.delay ?? 0, { startDelay: i }) }).then(
          () => s?.()
        ),
        !a || !c)
      )
        return;
      c.current = () => {
        let n = o ? { opacity: t.opacity } : t;
        Ae(e, n, { ...r, restDelta: 0.001, delay: Te(r?.delay ?? 0, { startDelay: i }) });
      };
      return;
    }
    case `line`: {
      try {
        for (let e of n) await pg(e, u);
      } catch {
        return;
      }
      let e;
      if (
        (I.read(() => {
          ((e = wg(n)),
            e.length !== 0 &&
              I.update(() => {
                let t = e.map((e, t) =>
                  Ae(e, l, { ...r, restDelta: 0.001, delay: i + t * (r?.delay ?? 0) })
                );
                Promise.all(t).then(() => s?.());
              }));
        }),
        !a || !c)
      )
        return;
      c.current = () => {
        if (e.length === 0) return;
        let n = o ? { opacity: t.opacity } : t;
        e.forEach((e, t) => {
          Ae(e, n, { ...r, restDelta: 0.001, delay: i + t * (r?.delay ?? 0) });
        });
      };
      return;
    }
    default:
      V(e);
  }
}
async function Cg(e, t) {
  if (e.size === 0) return null;
  let n = [];
  for (let r of e)
    try {
      let e = await pg(r, t);
      e && n.push(e);
    } catch {
      return null;
    }
  return n;
}
function wg(e) {
  let t = [],
    n = [],
    r = null;
  for (let i of e) {
    if (!i.current) continue;
    let e = i.current.offsetTop,
      a = i.current.offsetHeight;
    (!a || r === null || e === r ? n.push(i.current) : (t.push(n), (n = [i.current])),
      a && (r = e));
  }
  return (t.push(n), t);
}
function Tg(e) {
  return e.type === r;
}
function Eg(e) {
  return e.type === `br`;
}
function Dg(e, t, r, a, o = {}, s, c = Tg(e) ? -1 : 0) {
  let l = n.toArray(e.props.children);
  Ge(r) || (l = l.slice(0, 1));
  let u = !0;
  l = l.map((e) => {
    if (((!w(e) || !Eg(e)) && (u = !1), w(e))) return Dg(e, t, r, a, o, s, c + 1);
    let n = Ge(r) ? e : r;
    return L(n) && s ? s.text(n) : n;
  });
  let { "data-preset-tag": d, ...f } = e.props;
  if (L(e.type) || ve(e.type)) {
    let r = le(e.type) || e.type,
      i = d || r,
      p = L(i) ? t?.[i] : void 0;
    ((f.className = Sl(`framer-text`, f.className, p)),
      s && c === 0 && !u && Object.assign(f, s.props(f.style)));
    let m = r === `h1` || r === `h2` || r === `h3` || r === `h4` || r === `h5` || r === `h6`,
      h = t?.anchor;
    if (m && h) {
      let e = Og(l, o);
      f.id = e;
      let t = Sl(`framer-text`, h),
        n = /* @__PURE__ */ T(`a`, { href: `#${e}`, className: t, children: l });
      ((f.style = { ...f.style, scrollMarginTop: a }), (l = [n]));
    }
    i === `ol` &&
      (f.style = {
        ...f.style,
        [Rt]: Ag(f.start ?? 1, n.count(f.children), f.style?.[`--list-style-type`] ?? ``),
      });
  }
  return i(e, f, ...l);
}
function Og(e, t) {
  let n = Si(e.map(kg).join(``)),
    r = t[n] ?? 0;
  return (r > 0 && (n += `-${r}`), (t[n] = r + 1), n);
}
function kg(e) {
  return L(e) || R(e)
    ? e.toString()
    : w(e)
      ? kg(e.props.children)
      : Array.isArray(e)
        ? e.map(kg).join(``)
        : ``;
}
function Ag(e, t, n) {
  return ot(Number(e) || 1, t, n);
}
function jg(e) {
  let t = (e * Math.PI) / 180,
    n = { x: -Math.sin(t) * 100, y: Math.cos(t) * 100 },
    r = Ma(n.x, n.y),
    i = ob(Ma(0.5, 0.5), r),
    a = X.points({ x: 0, y: 0, width: 1, height: 1 }),
    o = a
      .map((e) => ({ point: e, distance: Ma.distance(r, e) }))
      .sort((e, t) => e.distance - t.distance),
    s = o[0]?.point,
    c = o[1]?.point;
  B(s && c, `linearGradientLine: Must have 2 closest points.`);
  let [l, u] = a.filter((e) => !Ma.isEqual(e, s) && !Ma.isEqual(e, c));
  B(l && u, `linearGradientLine: Must have 2 opposing points.`);
  let d = ob.intersection(i, ob(s, c)),
    f = ob.intersection(i, ob(l, u));
  return (B(d && f, `linearGradientLine: Must have a start and end point.`), ob(d, f));
}
function Mg(e, t) {
  let n = jg(e.angle),
    r = Ws(e),
    i = r[0]?.position ?? 0,
    a = r[r.length - 1]?.position ?? 1,
    o = ob.pointAtPercentDistance(n, i),
    s = ob.pointAtPercentDistance(n, a),
    c = Re([i, a], [0, 1]);
  return {
    id: `id${t}g${Rb.hash(e)}`,
    x1: o.x,
    y1: o.y,
    x2: s.x,
    y2: s.y,
    stops: r.map((t) => ({
      color: t.value,
      alpha: Mb.getAlpha(t.value) * e.alpha,
      position: c(t.position),
    })),
  };
}
function Ng(e, t) {
  return {
    id: `id${t}g${Bb.hash(e)}`,
    widthFactor: e.widthFactor,
    heightFactor: e.heightFactor,
    centerAnchorX: e.centerAnchorX,
    centerAnchorY: e.centerAnchorY,
    stops: Ws(e).map((t) => ({
      color: t.value,
      alpha: Mb.getAlpha(t.value) * e.alpha,
      position: t.position,
    })),
  };
}
function Pg(e) {
  if (!L(e) || e.charAt(e.length - 1) !== `%`) return !1;
  let t = e.slice(0, -1);
  return R(parseFloat(t));
}
function Fg(e) {
  let t = e.slice(0, -1),
    n = parseFloat(t);
  return R(n) ? n : 50;
}
function Ig(e) {
  return Pg(e) ? Fg(e) / 100 : e === `left` ? 0 : e === `right` ? 1 : 0.5;
}
function Lg(e) {
  return Pg(e) ? Fg(e) / 100 : e === `top` ? 0 : e === `bottom` ? 1 : 0.5;
}
function Rg(e, t, n, r) {
  if (((e = py.get(e, `#09F`)), !ab.isImageObject(e) || !e.pixelWidth || !e.pixelHeight)) return;
  let i = e.pixelWidth,
    a = e.pixelHeight,
    o,
    { fit: s } = e,
    c = 1,
    l = 1,
    u = 0,
    d = 0;
  if (s === `fill` || s === `fit` || s === `tile` || !s) {
    let n = 1,
      f = 1,
      p = i / a,
      m = t.height * p,
      h = t.width / p,
      g = m / t.width,
      _ = h / t.height;
    if (s === `tile`) {
      ((e.backgroundSize ??= 1),
        (c = Math.round(e.backgroundSize * (i / 2))),
        (l = Math.round(e.backgroundSize * (a / 2))));
      let n = t.x ?? 0,
        s = t.y ?? 0,
        f = 0,
        p = 0;
      (r && ((f = n), (p = s)),
        (u = (t.width - c) * Ig(e.positionX) + f),
        (d = (t.height - l) * Lg(e.positionY) + p),
        (o = `translate(${u + n}, ${d + s})`));
    } else
      ((s === `fill` || !s ? _ > g : _ < g)
        ? ((f = _), (d = (1 - _) * Lg(e.positionY)))
        : ((n = g), (u = (1 - g) * Ig(e.positionX))),
        (o = `translate(${u}, ${d}) scale(${n}, ${f})`));
  }
  return {
    id: `id${n}g-fillImage`,
    path: e.src ?? ``,
    transform: o,
    width: c,
    height: l,
    offsetX: u,
    offsetY: d,
  };
}
function zg(e) {
  return e.startsWith(`data:${YE}`);
}
function Bg(e, t) {
  if (/^\w+:/u.test(e) && !zg(e)) return e;
  t = typeof t == `number` ? (t <= 512 ? 512 : t <= 1024 ? 1024 : t <= 2048 ? 2048 : 4096) : void 0;
  let n = U.current() === U.export;
  return Qy.assetResolver(e, { pixelSize: t, isExport: n }) ?? ``;
}
function Vg(e, t) {
  return (j(() => tD.subscribeToTemplate(e), [e]), tD.template(e, t));
}
function Hg(e) {
  try {
    let t = og(e).getElementsByTagName(`svg`)[0];
    if (!t) throw Error(`no svg element found`);
    return t;
  } catch {
    return;
  }
}
function Ug(e, t) {
  Gg(e, Wg(t));
}
function Wg(e) {
  return e.replace(/[^\w\-:.]|^[^a-z]+/gi, ``);
}
function Gg(e, t) {
  (Kg(e, t),
    Array.from(e.children).forEach((e) => {
      Gg(e, t);
    }));
}
function Kg(e, t) {
  e.getAttributeNames().forEach((n) => {
    let r = e.getAttribute(n);
    if (!r) return;
    if ((n === `id` && e.setAttribute(n, `${t}_${r}`), n === `href` || n === `xlink:href`)) {
      let [i, a] = r.split(`#`);
      if (i) return;
      e.setAttribute(n, `#${t}_${a}`);
      return;
    }
    let i = `url(#`;
    if (r.includes(i)) {
      let a = r.replace(i, `${i}${t}_`);
      e.setAttribute(n, a);
    }
  });
}
function qg(e) {
  if (!e) return;
  let t = /(-?[\d.]+)([a-z%]*)/u.exec(e);
  if (t?.[1] !== void 0 && t?.[2] !== void 0 && !t[2]?.startsWith(`%`))
    return Math.round(parseFloat(t[1]) * (nD[t[2]] || 1));
}
function Jg(e) {
  let t = qg(e.getAttribute(`width`)),
    n = qg(e.getAttribute(`height`));
  if (typeof t == `number` && typeof n == `number` && !(t <= 0 || n <= 0))
    return { width: t, height: n };
}
function Yg(e) {
  return e.indexOf(`image`) >= 0;
}
function Xg(e) {
  return e.indexOf(`var(--`) >= 0;
}
function Zg(e) {
  return !!(
    e.borderRadius ||
    e.borderBottomLeftRadius ||
    e.borderBottomRightRadius ||
    e.borderTopLeftRadius ||
    e.borderTopRightRadius
  );
}
function Qg(e, t) {
  let n = e.current;
  if (!n) return;
  let r = t.providedWindow ?? H,
    i = n.firstElementChild;
  if (!i || !(i instanceof r.SVGSVGElement)) return;
  if (!i.getAttribute(`viewBox`)) {
    let e = tD.getViewBox(t.svg);
    e && i.setAttribute(`viewBox`, e);
  }
  let { withExternalLayout: a, parentSize: o } = t;
  if (!a && rs(t) && o !== 1 && o !== 2) return;
  let { intrinsicWidth: s, intrinsicHeight: c, _constraints: l } = t;
  (i.viewBox?.baseVal?.width === 0 &&
    i.viewBox?.baseVal?.height === 0 &&
    K(s) &&
    K(c) &&
    i.setAttribute(`viewBox`, `0 0 ${s} ${c}`),
    l?.aspectRatio
      ? i.setAttribute(`preserveAspectRatio`, ``)
      : i.setAttribute(`preserveAspectRatio`, `none`),
    i.setAttribute(`width`, `100%`),
    i.setAttribute(`height`, `100%`));
}
function $g(e) {
  return e > sD ? `lazy` : void 0;
}
function e_(e, t, n) {
  let r = r_(t);
  (!n?.supportsExplicitInterCodegen &&
    !r.some((e) => e.explicitInter === !1) &&
    r.push({ explicitInter: !1, fonts: [] }),
    Object.assign(e, { fonts: r }));
}
function t_(e) {
  return e ? (e.fonts ?? oa()) : oa();
}
function n_(e) {
  return e.length === 0 ? [{ explicitInter: !1, fonts: [] }] : r_(e);
}
function r_(e) {
  let t = { explicitInter: !1, fonts: [] },
    n = [];
  for (let r of e)
    i_(r)
      ? n.push({ explicitInter: r.explicitInter, fonts: r.fonts.map(a_) })
      : t.fonts.push(a_(r));
  return (t.fonts.length > 0 && n.push(t), n);
}
function i_(e) {
  return lD in e;
}
function a_(e) {
  let t = o_(e) || s_(e) ? e : c_(e);
  return s_(t) ? t : l_(t);
}
function o_(e) {
  return `source` in e;
}
function s_(e) {
  return `cssFamilyName` in e;
}
function c_(e) {
  let t;
  return (
    (t = e.url.startsWith(`https://fonts.gstatic.com/s/`)
      ? `google`
      : e.url.startsWith(`https://framerusercontent.com/third-party-assets/fontshare/`)
        ? `fontshare`
        : `custom`),
    { ...e, source: t }
  );
}
function l_(e) {
  let { family: t, ...n } = e,
    r = e.variationAxes && e.source !== `custom` ? `${t} ${cD}` : t;
  return { ...n, uiFamilyName: t, cssFamilyName: r };
}
function u_(e, t) {
  let n = `${e}-start`;
  (performance.mark(n), t());
  let r = `${e}-end`;
  (performance.mark(r), performance.measure(e, n, r));
}
function d_(e, t) {
  let n = fv({ batch: !0, priority: t.priority, signal: t.signal });
  return n ? n.then(e) : e();
}
async function f_(e, t) {
  let n = [],
    r = !0;
  for (let i of e) {
    if (!r) {
      let e = fv({ batch: !0, priority: t.priority, signal: t.signal });
      e && (await e);
    }
    r = !1;
    try {
      let e = i();
      n.push(
        Promise.resolve(e).then(
          (e) => ({ status: `fulfilled`, value: e }),
          (e) => ({ status: `rejected`, reason: e })
        )
      );
    } catch (e) {
      n.push(Promise.resolve({ status: `rejected`, reason: e }));
    }
  }
  return Promise.all(n);
}
function p_(e) {
  return e.loader;
}
function m_(e, t, n) {
  let r = p_(e);
  return r ? r.load(t, n) : Promise.resolve(void 0);
}
var h_,
  g_,
  __,
  v_,
  y_,
  b_,
  x_,
  S_,
  C_,
  w_,
  T_,
  E_,
  D_,
  O_,
  k_,
  A_,
  j_,
  M_,
  N_,
  P_,
  F_,
  I_,
  L_,
  R_,
  z_,
  B_,
  V_,
  H_,
  U_,
  W_,
  G_,
  K_,
  q_,
  J_,
  Y_,
  X_,
  Z_,
  Q_,
  $_,
  ev,
  tv,
  nv,
  rv,
  iv,
  av,
  ov,
  sv,
  cv,
  lv,
  uv,
  dv,
  fv,
  pv,
  mv,
  hv,
  gv,
  _v,
  vv,
  yv,
  bv,
  xv,
  Sv,
  Cv,
  wv,
  Tv,
  Ev,
  Dv,
  Ov,
  kv,
  Av,
  jv,
  Mv,
  Nv,
  Pv,
  Fv,
  Iv,
  Lv,
  Rv,
  zv,
  Bv,
  Vv,
  Hv,
  Uv,
  Wv,
  Gv,
  Kv,
  qv,
  Jv,
  Yv,
  Xv,
  Zv,
  Qv,
  $v,
  ey,
  ty,
  ny,
  ry,
  iy,
  ay,
  oy,
  sy,
  cy,
  ly,
  uy,
  dy,
  fy,
  py,
  my,
  hy,
  gy,
  _y,
  vy,
  yy,
  by,
  xy,
  Sy,
  Cy,
  wy,
  Ty,
  Ey,
  Dy,
  Y,
  Oy,
  ky,
  Ay,
  jy,
  My,
  Ny,
  Py,
  Fy,
  Iy,
  Ly,
  Ry,
  zy,
  By,
  Vy,
  Hy,
  Uy,
  Wy,
  Gy,
  Ky,
  qy,
  Jy,
  Yy,
  Xy,
  Zy,
  Qy,
  $y,
  eb,
  tb,
  nb,
  rb,
  ib,
  ab,
  ob,
  X,
  sb,
  cb,
  lb,
  ub,
  db,
  fb,
  pb,
  mb,
  hb,
  gb,
  _b,
  vb,
  yb,
  bb,
  xb,
  Sb,
  Cb,
  wb,
  Tb,
  Eb,
  Db,
  Ob,
  kb,
  Ab,
  jb,
  Mb,
  Nb,
  Pb,
  Fb,
  Ib,
  Lb,
  Rb,
  zb,
  Bb,
  Vb,
  Hb,
  Ub,
  Wb,
  Gb,
  Kb,
  qb,
  Jb,
  Yb,
  Xb,
  Zb,
  Qb,
  $b,
  ex,
  tx,
  nx,
  rx,
  ix,
  ax,
  ox,
  sx,
  cx,
  lx,
  ux,
  dx,
  fx,
  px,
  mx,
  hx,
  gx,
  _x,
  vx,
  yx,
  bx,
  xx,
  Sx,
  Cx,
  wx,
  Tx,
  Ex,
  Dx,
  Ox,
  kx,
  Ax,
  jx,
  Mx,
  Nx,
  Px,
  Fx,
  Ix,
  Lx,
  Rx,
  zx,
  Bx,
  Vx,
  Hx,
  Ux,
  Wx,
  Gx,
  Kx,
  qx,
  Jx,
  Yx,
  Xx,
  Zx,
  Qx,
  $x,
  eS,
  tS,
  nS,
  rS,
  iS,
  aS,
  oS,
  sS,
  cS,
  lS,
  uS,
  dS,
  fS,
  pS,
  mS,
  hS,
  gS,
  _S,
  vS,
  yS,
  bS,
  xS,
  SS,
  CS,
  wS,
  TS,
  ES,
  DS,
  OS,
  kS,
  AS,
  jS,
  MS,
  NS,
  PS,
  FS,
  IS,
  LS,
  RS,
  zS,
  BS,
  VS,
  HS,
  US,
  WS,
  GS,
  KS,
  qS,
  JS,
  YS,
  XS,
  ZS,
  QS,
  $S,
  eC,
  tC,
  nC,
  rC,
  iC,
  aC,
  oC,
  sC,
  cC,
  lC,
  uC,
  dC,
  fC,
  pC,
  mC,
  hC,
  gC,
  _C,
  vC,
  yC,
  bC,
  xC,
  SC,
  CC,
  wC,
  TC,
  EC,
  DC,
  OC,
  kC,
  AC,
  jC,
  MC,
  NC,
  PC,
  FC,
  IC,
  LC,
  RC,
  zC,
  BC,
  VC,
  HC,
  UC,
  WC,
  GC,
  KC,
  qC,
  JC,
  YC,
  XC,
  ZC,
  QC,
  $C,
  ew,
  tw,
  nw,
  rw,
  iw,
  aw,
  ow,
  sw,
  cw,
  lw,
  uw,
  dw,
  fw,
  pw,
  mw,
  hw,
  gw,
  _w,
  vw,
  yw,
  bw,
  xw,
  Sw,
  Cw,
  ww,
  Tw,
  Ew,
  Dw,
  Ow,
  kw,
  Aw,
  jw,
  Mw,
  Nw,
  Pw,
  Z,
  Fw,
  Iw,
  Lw,
  Rw,
  zw,
  Q,
  Bw,
  Vw,
  Hw,
  Uw,
  Ww,
  Gw,
  Kw,
  qw,
  Jw,
  Yw,
  Xw,
  Zw,
  Qw,
  $w,
  eT,
  tT,
  nT,
  rT,
  iT,
  aT,
  oT,
  sT,
  cT,
  lT,
  uT,
  dT,
  fT,
  pT,
  mT,
  hT,
  gT,
  _T,
  vT,
  yT,
  bT,
  xT,
  ST,
  CT,
  wT,
  TT,
  ET,
  DT,
  OT,
  kT,
  AT,
  jT,
  MT,
  NT,
  PT,
  FT,
  IT,
  LT,
  RT,
  zT,
  BT,
  VT,
  HT,
  UT,
  WT,
  GT,
  KT,
  qT,
  JT,
  YT,
  XT,
  ZT,
  QT,
  $T,
  eE,
  tE,
  nE,
  rE,
  iE,
  aE,
  oE,
  sE,
  cE,
  lE,
  $,
  uE,
  dE,
  fE,
  pE,
  mE,
  hE,
  gE,
  _E,
  vE,
  yE,
  bE,
  xE,
  SE,
  CE,
  wE,
  TE,
  EE,
  DE,
  OE,
  kE,
  AE,
  jE,
  ME,
  NE,
  PE,
  FE,
  IE,
  LE,
  RE,
  zE,
  BE,
  VE,
  HE,
  UE,
  WE,
  GE,
  KE,
  qE,
  JE,
  YE,
  XE,
  ZE,
  QE,
  $E,
  eD,
  tD,
  nD,
  rD,
  iD,
  aD,
  oD,
  sD,
  cD,
  lD;
function uD() {
  return (uD = e(() => {
    (a(),
      Fe(),
      Zt(),
      f(),
      D(),
      m(),
      (h_ = /* @__PURE__ */ new Map()),
      (g_ = /* @__PURE__ */ new Map()),
      (__ = /* @__PURE__ */ new Set()),
      (v_ = `:`),
      (y_ = mt ? void 0 : /* @__PURE__ */ new Set()),
      (b_ = `preload`),
      (x_ = Object.keys),
      (S_ = `equals`),
      (C_ = /* @__PURE__ */ A.createContext({})),
      (w_ = /* @__PURE__ */ A.createContext({})),
      (T_ = []),
      (E_ = `default`),
      (D_ = { Pending: `pending`, Fulfilled: `fulfilled`, Rejected: `rejected` }),
      (O_ = class e {
        resolver;
        cacheHash;
        static is(t) {
          return t instanceof e;
        }
        promiseState = D_.Pending;
        preloadPromise;
        value;
        reason;
        get status() {
          return (this.preload(), this.state);
        }
        get state() {
          return this.promiseState;
        }
        constructor(e, t) {
          ((this.resolver = e), (this.cacheHash = t), t !== void 0 && $t(t, e));
        }
        then(e, t) {
          return this.promiseState === D_.Fulfilled
            ? Promise.resolve(this.value).then(e, t)
            : this.promiseState === D_.Rejected
              ? Promise.reject(this.reason).then(e, t)
              : this.readAsync().then(e, t);
        }
        preload() {
          if (this.promiseState !== D_.Pending) return;
          if (this.preloadPromise) return this.preloadPromise;
          this.cacheHash !== void 0 && y_ !== void 0 && y_.add(this.cacheHash);
          let e = (e) => {
              ((this.promiseState = D_.Fulfilled), (this.value = e));
            },
            t = (e) => {
              ((this.promiseState = D_.Rejected), (this.reason = e));
            },
            n;
          try {
            n = this.cacheHash && h_.has(this.cacheHash) ? h_.get(this.cacheHash) : this.resolver();
          } catch (e) {
            t(e);
            return;
          }
          if (!Ze(n)) {
            e(n);
            return;
          }
          let r = n.then(e, t);
          return ((this.preloadPromise = r), r);
        }
        read = () => {
          if (this.promiseState === D_.Fulfilled) return this.value;
          throw this.promiseState === D_.Rejected
            ? this.reason
            : Error(`Need to call preload() before read()`);
        };
        async readAsync() {
          return this.readMaybeAsync();
        }
        readMaybeAsync() {
          let e = this.preload();
          return e ? e.then(this.read) : this.read();
        }
        use() {
          let e = this.preload();
          if (e) throw e;
          return this.read();
        }
      }),
      (k_ = 2 ** 32 - 1),
      (A_ = k_ - 1),
      (j_ = typeof Uint8Array.fromBase64 == `function`),
      (M_ = typeof process == `object` && process.versions?.node !== void 0),
      (N_ = j_ ? jn : M_ ? Mn : Nn),
      (P_ = Object.getOwnPropertyDescriptor(ArrayBuffer.prototype, `byteLength`).get),
      (F_ =
        typeof SharedArrayBuffer > `u`
          ? void 0
          : Object.getOwnPropertyDescriptor(SharedArrayBuffer.prototype, `byteLength`).get),
      (I_ = /* @__PURE__ */ Object.freeze({
        fromPrimitive: (e) => e,
        fromISOString: (e) => new Date(e),
        fromStringValue: (e, t) =>
          e === `URL`
            ? new URL(t)
            : e === `URLSearchParams`
              ? new URLSearchParams(t)
              : Temporal[e.slice(9)].from(t),
        fromArrayBuffer: (e) => e,
        fromRegExpInfo: (e, t) => new RegExp(e, t),
        fromViewInfo: (e, t, n, r) => {
          try {
            P_.call(t);
          } catch (e) {
            if (!F_) throw e;
            F_.call(t);
          }
          let i = globalThis[e];
          return n === void 0 ? new i(t) : new i(t, n, r);
        },
        box: (e) => Object(e),
        createArray: (e) => Array(e),
        createSparseArray: (e) => {
          let t = [];
          return ((t[A_] = void 0), delete t[A_], (t.length = e), t);
        },
        createObject: () => ({}),
        createNullPrototypeObject: () => Object.create(null),
        createSet: () => /* @__PURE__ */ new Set(),
        createMap: () => /* @__PURE__ */ new Map(),
        set: (e, t, n) => {
          e[t] = n;
        },
        addValue: (e, t) => {
          e.add(t);
        },
        addEntry: (e, t, n) => {
          e.set(t, n);
        },
      })),
      (L_ = /^[a-z0-9]+(?:-[a-z0-9]+)*$/u),
      (R_ = { QueryCache: 0, CollectionUtilsCache: 1 }),
      (B_ = class {
        payload = zn();
        isEmpty = !0;
        set(e, t, n) {
          (this.payload[e].set(t, n), (this.isEmpty = !1));
        }
        has(e, t) {
          return this.payload[e].has(t);
        }
        get(e, t) {
          return this.payload[e].get(t);
        }
        getPayload() {
          return this.isEmpty ? void 0 : this.payload;
        }
        clear() {
          for (let e of Object.values(this.payload)) e.clear();
          this.isEmpty = !0;
        }
      }),
      (V_ = mt ? void 0 : new B_()),
      (H_ = R_.CollectionUtilsCache),
      (U_ = /* @__PURE__ */ new WeakMap()),
      (W_ = /* @__PURE__ */ O(void 0)),
      (G_ = class {
        collectionId;
        module;
        cacheMap = /* @__PURE__ */ new Map();
        constructor(e, t) {
          ((this.collectionId = t),
            (this.module = new O_(async () => {
              try {
                let t = await e();
                return (B(t, `Couldn't find CollectionUtils`), t);
              } catch (e) {
                console.error($e(`Failed to import collection module.`, e));
                return;
              }
            })));
        }
        callUtilsMethod(e, t, n) {
          let r = Wn(n),
            i = Gn(e, this.collectionId, r, t);
          if (this.cacheMap.has(i)) {
            let e = this.cacheMap.get(i)?.readMaybeAsync();
            if (V_ !== void 0) {
              if (Ze(e)) return e.then((e) => (V_.set(H_, i, e), e));
              V_.set(H_, i, e);
            }
            return e;
          }
          if (Hn(H_, i)) {
            let e = Un(H_, i);
            return (this.cacheMap.set(i, new O_(() => e)), e);
          }
          let a = this.module.readMaybeAsync(),
            o = Ze(a),
            s;
          try {
            s = o ? a.then((r) => r?.[e]?.(t, n)) : a?.[e]?.(t, n);
          } catch (e) {
            (console.error($e(`Failed to call CollectionUtils method.`, e)), (s = void 0));
          }
          if (s === void 0) {
            (V_ !== void 0 && V_.set(H_, i, s), this.cacheMap.set(i, s));
            return;
          }
          let c = new O_(async () => {
            try {
              let e = Ze(s) ? await s : s;
              return (V_ !== void 0 && V_.set(H_, i, e), e);
            } catch (e) {
              console.error($e(`Failed to call CollectionUtils method.`, e));
              return;
            }
          });
          return (this.cacheMap.set(i, c), c.readMaybeAsync());
        }
        getSlugByRecordId(e, t) {
          return this.callUtilsMethod(`getSlugByRecordId`, e, t);
        }
        getRecordIdBySlug(e, t) {
          return this.callUtilsMethod(`getRecordIdBySlug`, e, t);
        }
        getContentLocaleIdByRecordId(e, t) {
          return this.callUtilsMethod(`getContentLocaleIdByRecordId`, e, t);
        }
      }),
      (K_ = /Mac/u),
      (q_ = /iPhone|iPod|iPad/iu),
      (J_ = /MacIntel/iu),
      (Y_ = /Edg\//u),
      (X_ = /Chrome/u),
      (Z_ = /Google Inc/u),
      (Q_ = /Safari/u),
      ($_ = /Apple Computer/u),
      (ev = /Firefox\/\d+\.\d+$/u),
      (tv = /Version\/([\d.]+)/u),
      (nv = /FramerX/u),
      (rv = /tablet|iPad|Nexus 9/iu),
      (iv = /mobi/iu),
      (av = 1e3 / 60),
      (ov = 40),
      (sv = 500),
      (cv = { background: 0, "user-visible": 1, "user-blocking": 2 }),
      (lv = /* @__PURE__ */ Promise.resolve()),
      (uv = 100),
      (dv = (e) => {
        I.read(e, !1, !0);
      }),
      (fv = /* @__PURE__ */ _r(dv)),
      (pv = `framer_variant`),
      (mv = /* @__PURE__ */ RegExp(`:([a-z]\\w*)`, `gi`)),
      (hv = async () => {}),
      (gv = { contentLocale: null, activeLocale: null, locales: [], setLocale: hv }),
      (_v = /* @__PURE__ */ (() => {
        let e = A.createContext(gv);
        return ((e.displayName = `LocaleInfoContext`), e);
      })()),
      (vv = /* @__PURE__ */ (() => {
        let e = A.createContext(`ltr`);
        return ((e.displayName = `LayoutDirectionContext`), e);
      })()),
      (yv = !ht),
      (bv = !1),
      (xv = /* @__PURE__ */ A.createContext({ global: void 0, routes: {} })),
      (Sv = 10),
      (Cv = 1e4),
      (wv = (e) => `--view-transition-${e}`),
      (Tv = {
        makeKeyframe: (e, t, n) => {
          let r = 0;
          return (
            ((n === `exit` && e.angularDirection === `clockwise` && t === `start`) ||
              (n === `exit` && e.angularDirection === `counter-clockwise` && t === `end`) ||
              (n === `enter` && e.angularDirection === `counter-clockwise` && t === `start`) ||
              (n === `enter` && e.angularDirection === `clockwise` && t === `end`)) &&
              (r = (e.sweepAngle / 360) * 100),
            `${wv(`conic-offset`)}: ${r}%;`
          );
        },
        makeStyles: (e, t) => {
          let n = `var(${wv(`conic-offset`)})`,
            r =
              (t === `exit` && e.angularDirection === `clockwise`) ||
              (t === `enter` && e.angularDirection === `counter-clockwise`),
            i = r ? `transparent` : `black`,
            a = r ? `black` : `transparent`,
            o = `conic-gradient(from `;
          return (
            (o += `${e.angle}deg at ${e.x} ${e.y}, `),
            (o += `${i} 0%, ${i} ${n}, `),
            (o += `${a} ${n}, ${a} 100%)`),
            `mask-image: ${o}; -webkit-mask-image: ${o};`
          );
        },
        makePropertyRules: () => `
        @property ${wv(`conic-offset`)} {
            syntax: '<percentage>';
            initial-value: 0%;
            inherits: false;
        }
    `,
      }),
      (Ev = {
        circle: {
          makeKeyframe: (e, t) => `${wv(`circle-progress`)}: ${t === `start` ? 0 : 1};`,
          makeStyles: (e) => {
            let t = `calc(100% * ${`var(${wv(`circle-progress`)})`})`,
              n = `radial-gradient(circle ${Vr(e)}px at ${e.x} ${e.y}, black ${t}, transparent ${t})`;
            return `mask-image: ${n}; -webkit-mask-image: ${n};`;
          },
          makePropertyRules: () => `
        @property ${wv(`circle-progress`)} {
            syntax: '<number>';
            initial-value: 0;
            inherits: false;
        }
    `,
        },
        conic: Tv,
        inset: {
          makeKeyframe: (e, t) =>
            t === `start`
              ? `clip-path: inset(${e.y} ${Br(e.x)} ${Br(e.y)} ${e.x} round ${e.round}px);`
              : `clip-path: inset(0 round 0);`,
        },
        blinds: {
          makeKeyframe: (e, t, n) => {
            let [, r] = Rr(e.width),
              i = `0${r}`;
            return (
              ((t === `start` && n === `exit`) || (t === `end` && n === `enter`)) && (i = e.width),
              `${wv(`blinds-width`)}: ${i};`
            );
          },
          makeStyles: (e, t) => {
            let n = `var(${wv(`blinds-width`)})`,
              r = t === `exit` ? `transparent` : `black`,
              i = t === `exit` ? `black` : `transparent`,
              a = `repeating-linear-gradient(`;
            return (
              (a += e.angle + 90 + `deg, `),
              (a += `${r} 0px, ${r} ${n}, `),
              (a += `${i} ${n}, ${i} ${e.width})`),
              `mask-image: ${a}; -webkit-mask-image: ${a};`
            );
          },
          makePropertyRules: () => `
            @property ${wv(`blinds-width`)} {
                syntax: '<length-percentage>';
                initial-value: 0px;
                inherits: false;
            }
        `,
        },
        wipe: {
          makeKeyframe: (e, t, n) => {
            let r = +((t === `start` && n === `exit`) || (t === `end` && n === `enter`));
            return `${wv(`wipe-offset`)}: ${r};`;
          },
          makeStyles: (e, t) => {
            let n = `var(${wv(`wipe-offset`)})`,
              r = t === `exit` ? `transparent` : `black`,
              i = t === `exit` ? `black` : `transparent`,
              a = `linear-gradient(`;
            return (
              (a += e.angle + 90 + `deg, `),
              (a += `${r} calc(calc(0% - ${e.width}) + calc(calc(100% + ${e.width}) * ${n})), `),
              (a += `${i} calc(calc(100% + ${e.width}) * ${n}))`),
              `mask-image: ${a}; -webkit-mask-image: ${a};`
            );
          },
          makePropertyRules: () => `
            @property ${wv(`wipe-offset`)} {
                syntax: '<number>';
                initial-value: 0;
                inherits: false;
            }
        `,
        },
      }),
      (Dv = {
        opacity: 1,
        x: `0px`,
        y: `0px`,
        scale: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        mask: void 0,
      }),
      (Ov = `view-transition-styles`),
      (kv = {
        x: `0px`,
        y: `0px`,
        scale: 1,
        opacity: 1,
        rotate3d: !1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        mask: void 0,
        transition: {
          type: `tween`,
          delay: 0,
          duration: 0.2,
          ease: [0.27, 0, 0.51, 1],
          stiffness: 400,
          damping: 30,
          mass: 1,
        },
      }),
      (Av = () => {}),
      (Mv = () => {
        let e = document.title;
        e &&
          (document.ariaNotify
            ? document.ariaNotify(e, { priority: `high` })
            : (jv ||
                ((jv = document.createElement(`div`)),
                jv.setAttribute(`aria-live`, `assertive`),
                jv.setAttribute(`aria-atomic`, `true`),
                (jv.style.position = `absolute`),
                (jv.style.transform = `scale(0)`),
                document.body.append(jv)),
              setTimeout(() => {
                jv.textContent = e;
              }, 60)));
      }),
      (Pv =
        mt &&
        typeof M.navigation?.back == `function` &&
        !(
          /* @__PURE__ */ (() => {
            if (u === void 0) return !1;
            let e = u.userAgent,
              t = e.indexOf(`Chrome/`),
              n = +e.slice(t + 7, e.indexOf(`.`, t));
            return n > 101 && n < 128;
          })()
        ) &&
        !nr()),
      (Fv = /[\s?#[\]@!$&'*+,;:="<>%{}|\\^`/]+/gu),
      (Iv = /* @__PURE__ */ A.createContext(null)),
      (Lv = /* @__PURE__ */ (() => {
        let e = O(`preview`);
        return ((e.displayName = `RenderTargetEnvironmentContext`), e);
      })()),
      (Rv = typeof document < `u` ? t : j),
      (zv = /* @__PURE__ */ new Set()),
      (Bv = /* @__PURE__ */ (() => {
        let e = O({ urlSearchParams: new URLSearchParams(), replaceSearchParams: async () => {} });
        return ((e.displayName = `URLSearchParamsContext`), e);
      })()),
      (Vv = 46),
      (Hv = 47),
      (Uv = (e, t) => e.charCodeAt(t)),
      (Wv = (e, t) => e.lastIndexOf(t)),
      (Gv = (e, t, n) => e.slice(t, n)),
      (Kv = `/`),
      (qv = (e) => e === Hv),
      (Jv = /* @__PURE__ */ new Set([`/404.html`, `/404`, `/404/`])),
      (Yv = `__f_replay`),
      (Xv = `__f_replay_ignore`),
      (Zv = `data-framer-form-hydrated`),
      (Qv = `data-framer-form-pending-submit`),
      ($v = () => mt),
      (ey =
        /* @__PURE__ */ `mousedown.mouseup.touchcancel.touchend.touchstart.auxclick.dblclick.pointercancel.pointerdown.pointerup.dragend.dragstart.drop.compositionend.compositionstart.keydown.keypress.keyup.input.textInput.copy.cut.paste.click.change.contextmenu.reset`.split(
          `.`
        )),
      (ty = (e) => {
        e.target?.closest?.(`#main`) &&
          (Ki(e) ||
            (e.stopPropagation(), performance.mark(`framer-react-event-handling-prevented`)));
      }),
      (ny = !1),
      (ry = class {
        markRenderStart = Zi(() => {
          performance.mark(`framer-hydration-start`);
        });
        markRenderEnd = Zi(() => {
          (performance.mark(`framer-hydration-render-end`),
            Qi(`framer-hydration-render`, `framer-hydration-start`, `framer-hydration-render-end`));
        });
        markUseInsertionEffectsStart = Zi(() => {
          performance.mark(`framer-hydration-insertion-effects-start`);
        });
        markUseInsertionEffectRouterStart = Zi(() => {
          performance.mark(`framer-hydration-router-insertion-effect`);
        });
        markUseInsertionEffectsEnd = Zi(() => {
          (performance.mark(`framer-hydration-insertion-effects-end`),
            Qi(
              `framer-hydration-insertion-effects`,
              `framer-hydration-insertion-effects-start`,
              `framer-hydration-insertion-effects-end`
            ));
        });
        markUseLayoutEffectsStart = Zi(() => {
          performance.mark(`framer-hydration-layout-effects-start`);
        });
        markRouterUseLayoutEffectStart = Zi(() => {
          performance.mark(`framer-hydration-router-layout-effect`);
        });
        markUseLayoutEffectsEnd = Zi(() => {
          (performance.mark(`framer-hydration-layout-effects-end`),
            Qi(
              `framer-hydration-layout-effects`,
              `framer-hydration-layout-effects-start`,
              `framer-hydration-layout-effects-end`
            ));
        });
        markUseEffectsStart = Zi(() => {
          performance.mark(`framer-hydration-effects-start`);
        });
        markUseEffectsRouterStart = Zi(() => {
          performance.mark(`framer-hydration-router-effect`);
        });
        markUseEffectsAreSynchronous = Zi(() => {
          performance.mark(`framer-hydration-effects-sync`);
        });
        markUseEffectsEnd = Zi(() => {
          (performance.mark(`framer-hydration-effects-end`),
            Qi(
              `framer-hydration-effects`,
              performance.getEntriesByName(`framer-hydration-first-paint`)[0]?.name ??
                performance.getEntriesByName(`framer-hydration-effects-start`)[0]?.name,
              `framer-hydration-effects-end`
            ));
        });
        markRafStart = Zi(() => {
          ((this.browserRendering.hasStarted = !0),
            performance.mark(`framer-hydration-browser-render-start`));
        });
        markRafEnd = Zi(() => {
          (performance.mark(`framer-hydration-browser-raf-end`),
            Qi(
              `framer-hydration-raf`,
              `framer-hydration-browser-render-start`,
              `framer-hydration-browser-raf-end`
            ));
        });
        markLayoutStylePaintEnd = Zi(() => {
          (performance.mark(`framer-hydration-first-paint`),
            Qi(
              `framer-hydration-time-to-first-paint`,
              `framer-hydration-start`,
              `framer-hydration-first-paint`
            ),
            Qi(
              `framer-hydration-browser-render`,
              `framer-hydration-browser-raf-end`,
              `framer-hydration-first-paint`
            ));
        });
        measureMutationEffects = Zi(() => {
          Qi(
            `framer-hydration-commit`,
            `framer-hydration-layout-effects-end`,
            `framer-hydration-effects-start`
          );
        });
        measureUnattributedHydrationOverhead = Zi(() => {
          Qi(
            `framer-hydration-uho`,
            performance.getEntriesByName(`framer-hydration-effects-end`)[0]?.name ??
              performance.getEntriesByName(`framer-hydration-layout-effects-end`)[0]?.name,
            `framer-hydration-browser-render-start`
          );
        });
        render = { markStart: () => this.markRenderStart(), markEnd: () => this.markRenderEnd() };
        mutationEffects = { measure: () => this.measureMutationEffects() };
        useInsertionEffects = {
          markStart: () => this.markUseInsertionEffectsStart(),
          markRouterStart: () => this.markUseInsertionEffectRouterStart(),
          markEnd: () => this.markUseInsertionEffectsEnd(),
        };
        useLayoutEffects = {
          markStart: () => this.markUseLayoutEffectsStart(),
          markRouterStart: () => this.markRouterUseLayoutEffectStart(),
          markEnd: () => this.markUseLayoutEffectsEnd(),
        };
        useEffects = {
          markStart: () => this.markUseEffectsStart(),
          markRouterStart: () => this.markUseEffectsRouterStart(),
          markEnd: () => this.markUseEffectsEnd(),
          markAreSynchronous: () => this.markUseEffectsAreSynchronous(),
        };
        browserRendering = {
          hasStarted: !1,
          requestAnimationFrame: {
            markStart: () => this.markRafStart(),
            markEnd: () => this.markRafEnd(),
          },
          layoutStylePaint: { markEnd: () => this.markLayoutStylePaintEnd() },
        };
        unattributedHydrationOverhead = {
          measure: () => this.measureUnattributedHydrationOverhead(),
        };
      }),
      (ay = !1),
      (oy = { Start: ra, End: ia }),
      (sy = class extends Error {}),
      (cy = class extends v {
        constructor(e) {
          (super(e), (this.state = { error: void 0, routerRenderKey: e.routerRenderKey }));
        }
        static getDerivedStateFromError(e) {
          return { error: e };
        }
        static getDerivedStateFromProps(e, t) {
          if (e.routerRenderKey !== t.routerRenderKey) {
            let n = { routerRenderKey: e.routerRenderKey };
            return (t.error && (n.error = void 0), n);
          }
          return null;
        }
        render() {
          if (this.state.error === void 0) return this.props.children;
          if (!(this.state.error instanceof sy)) throw this.state.error;
          let { notFoundPage: e, defaultPageStyle: t } = this.props;
          if (!e) throw this.state.error;
          return aa(e, t);
        }
      }),
      (ly = /* @__PURE__ */ Object.freeze([])),
      (dy = /* @__PURE__ */ new Set()),
      (fy = class {
        observers = /* @__PURE__ */ new Set();
        transactions = {};
        add(e) {
          this.observers.add(e);
          let t = !1;
          return () => {
            t || ((t = !0), this.remove(e));
          };
        }
        remove(e) {
          this.observers.delete(e);
        }
        notify(e, t) {
          if (t) {
            let n = this.transactions[t] || e;
            ((n.value = e.value), (this.transactions[t] = n));
          } else this.callObservers(e);
        }
        finishTransaction(e) {
          let t = this.transactions[e];
          return (delete this.transactions[e], this.callObservers(t, e));
        }
        callObservers(e, t) {
          let n = [];
          return (
            new Set(this.observers).forEach((r) => {
              typeof r == `function` ? r(e, t) : (r.update(e, t), n.push(r.finish));
            }),
            n
          );
        }
      }),
      (py = /* @__PURE__ */ (() => {
        function e(e) {
          return (
            Ea(
              `Animatable()`,
              `2.0.0`,
              `the new animation API (https://www.framer.com/api/animation/)`
            ),
            Da(e) ? e : new gy(e)
          );
        }
        return (
          (e.transaction = (e) => {
            let t = Math.random(),
              n = /* @__PURE__ */ new Set();
            e((e, r) => {
              (e.set(r, t), n.add(e));
            }, t);
            let r = [];
            (n.forEach((e) => {
              r.push(...e.finishTransaction(t));
            }),
              r.forEach((e) => {
                e(t);
              }));
          }),
          (e.getNumber = (t, n = 0) => e.get(t, n)),
          (e.get = (e, t) => (e == null ? t : Da(e) ? e.get() : e)),
          (e.objectToValues = (e) => {
            if (!e) return e;
            let t = {};
            for (let n in e) {
              let r = e[n];
              t[n] = Da(r) ? r.get() : r;
            }
            return t;
          }),
          e
        );
      })()),
      (my = `onUpdate`),
      (hy = `finishTransaction`),
      (gy = class {
        value;
        observers = new fy();
        constructor(e) {
          this.value = e;
        }
        static interpolationFor(e, t) {
          if (Da(e)) return Oa(e, t);
        }
        get() {
          return this.value;
        }
        set(e, t) {
          let n = this.value;
          (Da(e) && (e = e.get()), (this.value = e));
          let r = { value: e, oldValue: n };
          this.observers.notify(r, t);
        }
        finishTransaction(e) {
          return this.observers.finishTransaction(e);
        }
        onUpdate(e) {
          return this.observers.add(e);
        }
      }),
      (function (e) {
        ((e.isQuadrilateralPoints = (e) => e?.length === 4),
          (e.add = (...e) => e.reduce((e, t) => ({ x: e.x + t.x, y: e.y + t.y }), { x: 0, y: 0 })),
          (e.subtract = (e, t) => ({ x: e.x - t.x, y: e.y - t.y })),
          (e.multiply = (e, t) => ({ x: e.x * t, y: e.y * t })),
          (e.divide = (e, t) => ({ x: e.x / t, y: e.y / t })),
          (e.absolute = (e) => ({ x: Math.abs(e.x), y: Math.abs(e.y) })),
          (e.reverse = (e) => ({ x: e.x * -1, y: e.y * -1 })),
          (e.pixelAligned = (e, t = { x: 0, y: 0 }) => ({ x: Aa(e.x, t.x), y: Aa(e.y, t.y) })),
          (e.distance = (e, t) => {
            let n = Math.abs(e.x - t.x),
              r = Math.abs(e.y - t.y);
            return Math.sqrt(n * n + r * r);
          }),
          (e.angle = (e, t) => (Math.atan2(t.y - e.y, t.x - e.x) * 180) / Math.PI - 90),
          (e.angleFromX = (e, t) => (Math.atan2(t.y - e.y, t.x - e.x) * 180) / Math.PI),
          (e.isEqual = (e, t) => e.x === t.x && e.y === t.y),
          (e.rotationNormalizer = () => {
            let e;
            return (t) => {
              typeof e != `number` && (e = t);
              let n = e - t,
                r = Math.abs(n) + 180,
                i = Math.floor(r / 360);
              return (n < 180 && (t -= i * 360), n > 180 && (t += i * 360), (e = t), t);
            };
          }));
        function t(e, t) {
          return { x: (e.x + t.x) / 2, y: (e.y + t.y) / 2 };
        }
        e.center = t;
        function n(e) {
          let t = 0,
            n = 0;
          return (
            e.forEach((e) => {
              ((t += e.x), (n += e.y));
            }),
            { x: t / e.length, y: n / e.length }
          );
        }
        e.centroid = n;
        function r(e) {
          let t = Ma.centroid(e),
            n = /* @__PURE__ */ new Map();
          for (let r = 0; r < e.length; r++) {
            let i = e[r];
            i && n.set(i, Math.atan2(i.y - t.y, i.x - t.x));
          }
          return e.sort((e, t) => (n.get(e) ?? 0) - (n.get(t) ?? 0));
        }
        e.sortClockwise = r;
      })((Ma ||= {})),
      (_y = {
        aliceblue: `f0f8ff`,
        antiquewhite: `faebd7`,
        aqua: `0ff`,
        aquamarine: `7fffd4`,
        azure: `f0ffff`,
        beige: `f5f5dc`,
        bisque: `ffe4c4`,
        black: `000`,
        blanchedalmond: `ffebcd`,
        blue: `00f`,
        blueviolet: `8a2be2`,
        brown: `a52a2a`,
        burlywood: `deb887`,
        burntsienna: `ea7e5d`,
        cadetblue: `5f9ea0`,
        chartreuse: `7fff00`,
        chocolate: `d2691e`,
        coral: `ff7f50`,
        cornflowerblue: `6495ed`,
        cornsilk: `fff8dc`,
        crimson: `dc143c`,
        cyan: `0ff`,
        darkblue: `00008b`,
        darkcyan: `008b8b`,
        darkgoldenrod: `b8860b`,
        darkgray: `a9a9a9`,
        darkgreen: `006400`,
        darkgrey: `a9a9a9`,
        darkkhaki: `bdb76b`,
        darkmagenta: `8b008b`,
        darkolivegreen: `556b2f`,
        darkorange: `ff8c00`,
        darkorchid: `9932cc`,
        darkred: `8b0000`,
        darksalmon: `e9967a`,
        darkseagreen: `8fbc8f`,
        darkslateblue: `483d8b`,
        darkslategray: `2f4f4f`,
        darkslategrey: `2f4f4f`,
        darkturquoise: `00ced1`,
        darkviolet: `9400d3`,
        deeppink: `ff1493`,
        deepskyblue: `00bfff`,
        dimgray: `696969`,
        dimgrey: `696969`,
        dodgerblue: `1e90ff`,
        firebrick: `b22222`,
        floralwhite: `fffaf0`,
        forestgreen: `228b22`,
        fuchsia: `f0f`,
        gainsboro: `dcdcdc`,
        ghostwhite: `f8f8ff`,
        gold: `ffd700`,
        goldenrod: `daa520`,
        gray: `808080`,
        green: `008000`,
        greenyellow: `adff2f`,
        grey: `808080`,
        honeydew: `f0fff0`,
        hotpink: `ff69b4`,
        indianred: `cd5c5c`,
        indigo: `4b0082`,
        ivory: `fffff0`,
        khaki: `f0e68c`,
        lavender: `e6e6fa`,
        lavenderblush: `fff0f5`,
        lawngreen: `7cfc00`,
        lemonchiffon: `fffacd`,
        lightblue: `add8e6`,
        lightcoral: `f08080`,
        lightcyan: `e0ffff`,
        lightgoldenrodyellow: `fafad2`,
        lightgray: `d3d3d3`,
        lightgreen: `90ee90`,
        lightgrey: `d3d3d3`,
        lightpink: `ffb6c1`,
        lightsalmon: `ffa07a`,
        lightseagreen: `20b2aa`,
        lightskyblue: `87cefa`,
        lightslategray: `789`,
        lightslategrey: `789`,
        lightsteelblue: `b0c4de`,
        lightyellow: `ffffe0`,
        lime: `0f0`,
        limegreen: `32cd32`,
        linen: `faf0e6`,
        magenta: `f0f`,
        maroon: `800000`,
        mediumaquamarine: `66cdaa`,
        mediumblue: `0000cd`,
        mediumorchid: `ba55d3`,
        mediumpurple: `9370db`,
        mediumseagreen: `3cb371`,
        mediumslateblue: `7b68ee`,
        mediumspringgreen: `00fa9a`,
        mediumturquoise: `48d1cc`,
        mediumvioletred: `c71585`,
        midnightblue: `191970`,
        mintcream: `f5fffa`,
        mistyrose: `ffe4e1`,
        moccasin: `ffe4b5`,
        navajowhite: `ffdead`,
        navy: `000080`,
        oldlace: `fdf5e6`,
        olive: `808000`,
        olivedrab: `6b8e23`,
        orange: `ffa500`,
        orangered: `ff4500`,
        orchid: `da70d6`,
        palegoldenrod: `eee8aa`,
        palegreen: `98fb98`,
        paleturquoise: `afeeee`,
        palevioletred: `db7093`,
        papayawhip: `ffefd5`,
        peachpuff: `ffdab9`,
        peru: `cd853f`,
        pink: `ffc0cb`,
        plum: `dda0dd`,
        powderblue: `b0e0e6`,
        purple: `800080`,
        rebeccapurple: `663399`,
        red: `f00`,
        rosybrown: `bc8f8f`,
        royalblue: `4169e1`,
        saddlebrown: `8b4513`,
        salmon: `fa8072`,
        sandybrown: `f4a460`,
        seagreen: `2e8b57`,
        seashell: `fff5ee`,
        sienna: `a0522d`,
        silver: `c0c0c0`,
        skyblue: `87ceeb`,
        slateblue: `6a5acd`,
        slategray: `708090`,
        slategrey: `708090`,
        snow: `fffafa`,
        springgreen: `00ff7f`,
        steelblue: `4682b4`,
        tan: `d2b48c`,
        teal: `008080`,
        thistle: `d8bfd8`,
        tomato: `ff6347`,
        turquoise: `40e0d0`,
        violet: `ee82ee`,
        wheat: `f5deb3`,
        white: `fff`,
        whitesmoke: `f5f5f5`,
        yellow: `ff0`,
        yellowgreen: `9acd32`,
      }),
      (vy = class e {
        constructor() {
          ((this.hex = `#000000`),
            (this.rgb_r = 0),
            (this.rgb_g = 0),
            (this.rgb_b = 0),
            (this.xyz_x = 0),
            (this.xyz_y = 0),
            (this.xyz_z = 0),
            (this.luv_l = 0),
            (this.luv_u = 0),
            (this.luv_v = 0),
            (this.lch_l = 0),
            (this.lch_c = 0),
            (this.lch_h = 0),
            (this.hsluv_h = 0),
            (this.hsluv_s = 0),
            (this.hsluv_l = 0),
            (this.hpluv_h = 0),
            (this.hpluv_p = 0),
            (this.hpluv_l = 0),
            (this.r0s = 0),
            (this.r0i = 0),
            (this.r1s = 0),
            (this.r1i = 0),
            (this.g0s = 0),
            (this.g0i = 0),
            (this.g1s = 0),
            (this.g1i = 0),
            (this.b0s = 0),
            (this.b0i = 0),
            (this.b1s = 0),
            (this.b1i = 0));
        }
        static fromLinear(e) {
          return e <= 0.0031308 ? 12.92 * e : 1.055 * e ** (1 / 2.4) - 0.055;
        }
        static toLinear(e) {
          return e > 0.04045 ? ((e + 0.055) / 1.055) ** 2.4 : e / 12.92;
        }
        static yToL(t) {
          return t <= e.epsilon ? (t / e.refY) * e.kappa : 116 * (t / e.refY) ** (1 / 3) - 16;
        }
        static lToY(t) {
          return t <= 8 ? (e.refY * t) / e.kappa : e.refY * ((t + 16) / 116) ** 3;
        }
        static rgbChannelToHex(t) {
          let n = Math.round(t * 255),
            r = n % 16,
            i = ((n - r) / 16) | 0;
          return e.hexChars.charAt(i) + e.hexChars.charAt(r);
        }
        static hexToRgbChannel(t, n) {
          let r = e.hexChars.indexOf(t.charAt(n)),
            i = e.hexChars.indexOf(t.charAt(n + 1));
          return (r * 16 + i) / 255;
        }
        static distanceFromOriginAngle(e, t, n) {
          let r = t / (Math.sin(n) - e * Math.cos(n));
          return r < 0 ? 1 / 0 : r;
        }
        static distanceFromOrigin(e, t) {
          return Math.abs(t) / Math.sqrt(e ** 2 + 1);
        }
        static min6(e, t, n, r, i, a) {
          return Math.min(e, Math.min(t, Math.min(n, Math.min(r, Math.min(i, a)))));
        }
        rgbToHex() {
          ((this.hex = `#`),
            (this.hex += e.rgbChannelToHex(this.rgb_r)),
            (this.hex += e.rgbChannelToHex(this.rgb_g)),
            (this.hex += e.rgbChannelToHex(this.rgb_b)));
        }
        hexToRgb() {
          ((this.hex = this.hex.toLowerCase()),
            (this.rgb_r = e.hexToRgbChannel(this.hex, 1)),
            (this.rgb_g = e.hexToRgbChannel(this.hex, 3)),
            (this.rgb_b = e.hexToRgbChannel(this.hex, 5)));
        }
        xyzToRgb() {
          ((this.rgb_r = e.fromLinear(
            e.m_r0 * this.xyz_x + e.m_r1 * this.xyz_y + e.m_r2 * this.xyz_z
          )),
            (this.rgb_g = e.fromLinear(
              e.m_g0 * this.xyz_x + e.m_g1 * this.xyz_y + e.m_g2 * this.xyz_z
            )),
            (this.rgb_b = e.fromLinear(
              e.m_b0 * this.xyz_x + e.m_b1 * this.xyz_y + e.m_b2 * this.xyz_z
            )));
        }
        rgbToXyz() {
          let t = e.toLinear(this.rgb_r),
            n = e.toLinear(this.rgb_g),
            r = e.toLinear(this.rgb_b);
          ((this.xyz_x = 0.41239079926595 * t + 0.35758433938387 * n + 0.18048078840183 * r),
            (this.xyz_y = 0.21263900587151 * t + 0.71516867876775 * n + 0.072192315360733 * r),
            (this.xyz_z = 0.019330818715591 * t + 0.11919477979462 * n + 0.95053215224966 * r));
        }
        xyzToLuv() {
          let t = this.xyz_x + 15 * this.xyz_y + 3 * this.xyz_z,
            n = 4 * this.xyz_x,
            r = 9 * this.xyz_y;
          (t === 0 ? ((n = NaN), (r = NaN)) : ((n /= t), (r /= t)),
            (this.luv_l = e.yToL(this.xyz_y)),
            this.luv_l === 0
              ? ((this.luv_u = 0), (this.luv_v = 0))
              : ((this.luv_u = 13 * this.luv_l * (n - e.refU)),
                (this.luv_v = 13 * this.luv_l * (r - e.refV))));
        }
        luvToXyz() {
          if (this.luv_l === 0) {
            ((this.xyz_x = 0), (this.xyz_y = 0), (this.xyz_z = 0));
            return;
          }
          let t = this.luv_u / (13 * this.luv_l) + e.refU,
            n = this.luv_v / (13 * this.luv_l) + e.refV;
          ((this.xyz_y = e.lToY(this.luv_l)),
            (this.xyz_x = 0 - (9 * this.xyz_y * t) / ((t - 4) * n - t * n)),
            (this.xyz_z = (9 * this.xyz_y - 15 * n * this.xyz_y - n * this.xyz_x) / (3 * n)));
        }
        luvToLch() {
          if (
            ((this.lch_l = this.luv_l),
            (this.lch_c = Math.sqrt(this.luv_u * this.luv_u + this.luv_v * this.luv_v)),
            this.lch_c < 1e-8)
          )
            this.lch_h = 0;
          else {
            let e = Math.atan2(this.luv_v, this.luv_u);
            ((this.lch_h = (e * 180) / Math.PI), this.lch_h < 0 && (this.lch_h = 360 + this.lch_h));
          }
        }
        lchToLuv() {
          let e = (this.lch_h / 180) * Math.PI;
          ((this.luv_l = this.lch_l),
            (this.luv_u = Math.cos(e) * this.lch_c),
            (this.luv_v = Math.sin(e) * this.lch_c));
        }
        calculateBoundingLines(t) {
          let n = (t + 16) ** 3 / 1560896,
            r = n > e.epsilon ? n : t / e.kappa,
            i = r * (284517 * e.m_r0 - 94839 * e.m_r2),
            a = r * (838422 * e.m_r2 + 769860 * e.m_r1 + 731718 * e.m_r0),
            o = r * (632260 * e.m_r2 - 126452 * e.m_r1),
            s = r * (284517 * e.m_g0 - 94839 * e.m_g2),
            c = r * (838422 * e.m_g2 + 769860 * e.m_g1 + 731718 * e.m_g0),
            l = r * (632260 * e.m_g2 - 126452 * e.m_g1),
            u = r * (284517 * e.m_b0 - 94839 * e.m_b2),
            d = r * (838422 * e.m_b2 + 769860 * e.m_b1 + 731718 * e.m_b0),
            f = r * (632260 * e.m_b2 - 126452 * e.m_b1);
          ((this.r0s = i / o),
            (this.r0i = (a * t) / o),
            (this.r1s = i / (o + 126452)),
            (this.r1i = ((a - 769860) * t) / (o + 126452)),
            (this.g0s = s / l),
            (this.g0i = (c * t) / l),
            (this.g1s = s / (l + 126452)),
            (this.g1i = ((c - 769860) * t) / (l + 126452)),
            (this.b0s = u / f),
            (this.b0i = (d * t) / f),
            (this.b1s = u / (f + 126452)),
            (this.b1i = ((d - 769860) * t) / (f + 126452)));
        }
        calcMaxChromaHpluv() {
          let t = e.distanceFromOrigin(this.r0s, this.r0i),
            n = e.distanceFromOrigin(this.r1s, this.r1i),
            r = e.distanceFromOrigin(this.g0s, this.g0i),
            i = e.distanceFromOrigin(this.g1s, this.g1i),
            a = e.distanceFromOrigin(this.b0s, this.b0i),
            o = e.distanceFromOrigin(this.b1s, this.b1i);
          return e.min6(t, n, r, i, a, o);
        }
        calcMaxChromaHsluv(t) {
          let n = (t / 360) * Math.PI * 2,
            r = e.distanceFromOriginAngle(this.r0s, this.r0i, n),
            i = e.distanceFromOriginAngle(this.r1s, this.r1i, n),
            a = e.distanceFromOriginAngle(this.g0s, this.g0i, n),
            o = e.distanceFromOriginAngle(this.g1s, this.g1i, n),
            s = e.distanceFromOriginAngle(this.b0s, this.b0i, n),
            c = e.distanceFromOriginAngle(this.b1s, this.b1i, n);
          return e.min6(r, i, a, o, s, c);
        }
        hsluvToLch() {
          if (this.hsluv_l > 99.9999999) ((this.lch_l = 100), (this.lch_c = 0));
          else if (this.hsluv_l < 1e-8) ((this.lch_l = 0), (this.lch_c = 0));
          else {
            ((this.lch_l = this.hsluv_l), this.calculateBoundingLines(this.hsluv_l));
            let e = this.calcMaxChromaHsluv(this.hsluv_h);
            this.lch_c = (e / 100) * this.hsluv_s;
          }
          this.lch_h = this.hsluv_h;
        }
        lchToHsluv() {
          if (this.lch_l > 99.9999999) ((this.hsluv_s = 0), (this.hsluv_l = 100));
          else if (this.lch_l < 1e-8) ((this.hsluv_s = 0), (this.hsluv_l = 0));
          else {
            this.calculateBoundingLines(this.lch_l);
            let e = this.calcMaxChromaHsluv(this.lch_h);
            ((this.hsluv_s = (this.lch_c / e) * 100), (this.hsluv_l = this.lch_l));
          }
          this.hsluv_h = this.lch_h;
        }
        hpluvToLch() {
          if (this.hpluv_l > 99.9999999) ((this.lch_l = 100), (this.lch_c = 0));
          else if (this.hpluv_l < 1e-8) ((this.lch_l = 0), (this.lch_c = 0));
          else {
            ((this.lch_l = this.hpluv_l), this.calculateBoundingLines(this.hpluv_l));
            let e = this.calcMaxChromaHpluv();
            this.lch_c = (e / 100) * this.hpluv_p;
          }
          this.lch_h = this.hpluv_h;
        }
        lchToHpluv() {
          if (this.lch_l > 99.9999999) ((this.hpluv_p = 0), (this.hpluv_l = 100));
          else if (this.lch_l < 1e-8) ((this.hpluv_p = 0), (this.hpluv_l = 0));
          else {
            this.calculateBoundingLines(this.lch_l);
            let e = this.calcMaxChromaHpluv();
            ((this.hpluv_p = (this.lch_c / e) * 100), (this.hpluv_l = this.lch_l));
          }
          this.hpluv_h = this.lch_h;
        }
        hsluvToRgb() {
          (this.hsluvToLch(), this.lchToLuv(), this.luvToXyz(), this.xyzToRgb());
        }
        hpluvToRgb() {
          (this.hpluvToLch(), this.lchToLuv(), this.luvToXyz(), this.xyzToRgb());
        }
        hsluvToHex() {
          (this.hsluvToRgb(), this.rgbToHex());
        }
        hpluvToHex() {
          (this.hpluvToRgb(), this.rgbToHex());
        }
        rgbToHsluv() {
          (this.rgbToXyz(), this.xyzToLuv(), this.luvToLch(), this.lchToHpluv(), this.lchToHsluv());
        }
        rgbToHpluv() {
          (this.rgbToXyz(), this.xyzToLuv(), this.luvToLch(), this.lchToHpluv(), this.lchToHpluv());
        }
        hexToHsluv() {
          (this.hexToRgb(), this.rgbToHsluv());
        }
        hexToHpluv() {
          (this.hexToRgb(), this.rgbToHpluv());
        }
      }),
      (vy.hexChars = `0123456789abcdef`),
      (vy.refY = 1),
      (vy.refU = 0.19783000664283),
      (vy.refV = 0.46831999493879),
      (vy.kappa = 903.2962962),
      (vy.epsilon = 0.0088564516),
      (vy.m_r0 = 3.240969941904521),
      (vy.m_r1 = -1.537383177570093),
      (vy.m_r2 = -0.498610760293),
      (vy.m_g0 = -0.96924363628087),
      (vy.m_g1 = 1.87596750150772),
      (vy.m_g2 = 0.041555057407175),
      (vy.m_b0 = 0.055630079696993),
      (vy.m_b1 = -0.20397695888897),
      (vy.m_b2 = 1.056971514242878),
      (yy = /* @__PURE__ */ new vy()),
      (by = /* @__PURE__ */ (() => {
        let e = `(?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?)`,
          t = `[\\s|\\(]+(` + e + `)[,|\\s]+(` + e + `)[,|\\s]+(` + e + `)\\s*\\)?`,
          n =
            `[\\s|\\(]+(` +
            e +
            `)[,|\\s]+(` +
            e +
            `)[,|\\s]+(` +
            e +
            `)[,|\\s]+(` +
            e +
            `)\\s*\\)?`;
        return {
          rgb: RegExp(`rgb` + t),
          rgba: RegExp(`rgba` + n),
          hsl: RegExp(`hsl` + t),
          hsla: RegExp(`hsla` + n),
          hsv: RegExp(`hsv` + t),
          hsva: RegExp(`hsva` + n),
          hex3: /^([\da-f])([\da-f])([\da-f])$/iu,
          hex6: /^([\da-f]{2})([\da-f]{2})([\da-f]{2})$/iu,
          hex4: /^#?([\da-f])([\da-f])([\da-f])([\da-f])$/iu,
          hex8: /^#?([\da-f]{2})([\da-f]{2})([\da-f]{2})([\da-f]{2})$/iu,
        };
      })()),
      (xy =
        /^color\(display-p3\s+(?<r>\d+\.\d+|\d+|\.\d+)\s+(?<g>\d+\.\d+|\d+|\.\d+)\s+(?<b>\d+\.\d+|\d+|\.\d+)(?:\s*\/\s*(?<a>\d+\.\d+|\d+|\.\d+))?\)$/u),
      (Sy = (e) => {
        let { r: t, g: n, b: r, a: i } = no(e);
        return {
          x: 0.486570948648216 * t + 0.265667693169093 * n + 0.1982172852343625 * r,
          y: 0.2289745640697487 * t + 0.6917385218365062 * n + 0.079286914093745 * r,
          z: 0 * t + 0.0451133818589026 * n + 1.043944368900976 * r,
          a: i,
        };
      }),
      (Cy = ({ x: e = 0, y: t = 0, z: n = 0, a: r = 1 }) =>
        io({
          r: e * 3.2409699419045226 - t * 1.537383177570094 - 0.4986107602930034 * n,
          g: e * -0.9692436362808796 + t * 1.8759675015077204 + 0.0415550574071756 * n,
          b: e * 0.0556300796969936 - t * 0.2039769588889765 + 1.0569715142428784 * n,
          a: r,
        })),
      (wy = (e) => {
        let { r: t, g: n, b: r, a: i } = no(e);
        return {
          x: 0.4123907992659593 * t + 0.357584339383878 * n + 0.1804807884018343 * r,
          y: 0.2126390058715102 * t + 0.715168678767756 * n + 0.0721923153607337 * r,
          z: 0.0193308187155918 * t + 0.119194779794626 * n + 0.9505321522496607 * r,
          a: i,
        };
      }),
      (Ty = ({ x: e = 0, y: t = 0, z: n = 0, a: r = 1 }) =>
        io({
          r: e * 2.4934969119414263 - t * 0.9313836179191242 - 0.402710784450717 * n,
          g: e * -0.8294889695615749 + t * 1.7626640603183465 + 0.0236246858419436 * n,
          b: e * 0.0358458302437845 - t * 0.0761723892680418 + 0.9568845240076871 * n,
          a: r,
        })),
      (Ey = class e {
        format = `p3`;
        r;
        g;
        b;
        a;
        constructor(e) {
          ((this.r = e.r ?? 0), (this.g = e.g ?? 0), (this.b = e.b ?? 0), (this.a = e.a ?? 1));
        }
        hsv() {
          return ao(this);
        }
        rgb() {
          return lo(this);
        }
        hsl() {
          return Ha(this.r, this.g, this.b);
        }
        toString(e = `p3`, t) {
          switch (e) {
            case `p3`: {
              let e = t?.r ?? this.r,
                n = t?.g ?? this.g,
                r = t?.b ?? this.b,
                i = t?.a ?? this.a;
              return i === 1
                ? `color(display-p3 ${e} ${n} ${r})`
                : `color(display-p3 ${e} ${n} ${r} / ${i})`;
            }
            case `srgb`: {
              let e = this.rgb(),
                n = Math.round(Math.max(0, Math.min(e.r, 1)) * 100) / 100,
                r = Math.round(Math.max(0, Math.min(e.g, 1)) * 100) / 100,
                i = Math.round(Math.max(0, Math.min(e.b, 1)) * 100) / 100,
                a = t?.r ?? n * 255,
                o = t?.g ?? r * 255,
                s = t?.b ?? i * 255,
                c = t?.a ?? e.a ?? 1;
              return c === 1 ? `rgb(${a}, ${o}, ${s})` : `rgba(${a}, ${o}, ${s}, ${c})`;
            }
          }
        }
        static isP3String(e) {
          return e.startsWith(`color(display-p3`);
        }
        static fromHSV(t, n = `p3`) {
          switch (n) {
            case `p3`:
              return new e(so(t));
            case `srgb`:
              return new e(co(so(t)));
          }
        }
        static fromRGB(t) {
          return new e(
            co({
              r: Math.round((t.r / 255) * 1e4) / 1e4,
              g: Math.round((t.g / 255) * 1e4) / 1e4,
              b: Math.round((t.b / 255) * 1e4) / 1e4,
              a: t.a ?? 1,
            })
          );
        }
        static fromRGBString(t) {
          let n = Y(t);
          if (n) return e.fromRGB(n);
        }
        static fromString(t) {
          if (!e.isP3String(t)) return;
          let n = eo(t);
          if (n) return new e({ r: n.r, g: n.g, b: n.b, a: n.a });
        }
        static srgbFromValue(t) {
          if (!L(t) || !Y.isP3String(t)) return t;
          let n = e.fromString(t);
          return n ? n.toString(`srgb`) : t;
        }
        static multiplyAlpha(t, n) {
          return new e({ r: t.r, g: t.g, b: t.b, a: t.a * n });
        }
      }),
      (Dy = /* @__PURE__ */ new Map()),
      (Y = /* @__PURE__ */ (() => {
        function e(n, r, i, a) {
          if (typeof n == `string`) {
            let r = Dy.get(n);
            return (
              r || ((r = t(n)), r === void 0 ? { ...e(`black`), isValid: !1 } : (Dy.set(n, r), r))
            );
          }
          let o = t(n, r, i, a);
          return o === void 0 ? { ...e(`black`), isValid: !1 } : o;
        }
        function t(t, n, r, i) {
          if (t === ``) return;
          let a = uo(t, n, r, i);
          if (a) {
            let n = {
              r: a.r,
              g: a.g,
              b: a.b,
              a: a.a,
              h: a.h,
              s: a.s,
              l: a.l,
              initialValue: typeof t == `string` && a.format !== `hsv` ? t : void 0,
              roundA: Math.round(100 * a.a) / 100,
              format: a.format,
              mix: e.mix,
              toValue: () => e.toRgbString(n),
            };
            return n;
          }
        }
        let n = {
          isRGB(e) {
            return e === `rgb` || e === `rgba`;
          },
          isHSL(e) {
            return e === `hsl` || e === `hsla`;
          },
        };
        ((e.inspect = (e, t) =>
          e.format === `hsl`
            ? `<${e.constructor.name} h:${e.h} s:${e.s} l:${e.l} a:${e.a}>`
            : e.format === `hex` || e.format === `name`
              ? `<${e.constructor.name} "${t}">`
              : `<${e.constructor.name} r:${e.r} g:${e.g} b:${e.b} a:${e.a}>`),
          (e.isColor = (t) => (typeof t == `string` ? e.isColorString(t) : e.isColorObject(t))),
          (e.isColorString = (e) => typeof e == `string` && Za(e) !== !1),
          (e.isColorObject = (e) =>
            z(e) &&
            typeof e.r == `number` &&
            typeof e.g == `number` &&
            typeof e.b == `number` &&
            typeof e.h == `number` &&
            typeof e.s == `number` &&
            typeof e.l == `number` &&
            typeof e.a == `number` &&
            typeof e.roundA == `number` &&
            typeof e.format == `string`),
          (e.toString = (t) => e.toRgbString(t)),
          (e.toHex = (e, t = !1) => Va(e.r, e.g, e.b, t)),
          (e.toHexString = (t, n = !1) => `#${e.toHex(t, n)}`),
          (e.isP3String = (e) => typeof e == `string` && Ey.isP3String(e)),
          (e.toRgbString = (e) =>
            e.a === 1
              ? `rgb(` + Math.round(e.r) + `, ` + Math.round(e.g) + `, ` + Math.round(e.b) + `)`
              : `rgba(` +
                Math.round(e.r) +
                `, ` +
                Math.round(e.g) +
                `, ` +
                Math.round(e.b) +
                `, ` +
                e.roundA +
                `)`),
          (e.toHusl = (e) => ({ ...La(e.r, e.g, e.b), a: e.roundA })),
          (e.toHslString = (t) => {
            let n = e.toHsl(t),
              r = Math.round(n.h),
              i = Math.round(n.s * 100),
              a = Math.round(n.l * 100);
            return t.a === 1
              ? `hsl(` + r + `, ` + i + `%, ` + a + `%)`
              : `hsla(` + r + `, ` + i + `%, ` + a + `%, ` + t.roundA + `)`;
          }),
          (e.toHsv = (e) => {
            let t = Ga(e.r, e.g, e.b);
            return { h: t.h * 360, s: t.s, v: t.v, a: e.a };
          }),
          (e.toHsvString = (e) => {
            let t = Ga(e.r, e.g, e.b),
              n = Math.round(t.h * 360),
              r = Math.round(t.s * 100),
              i = Math.round(t.v * 100);
            return e.a === 1
              ? `hsv(` + n + `, ` + r + `%, ` + i + `%)`
              : `hsva(` + n + `, ` + r + `%, ` + i + `%, ` + e.roundA + `)`;
          }),
          (e.toName = (e) => {
            if (e.a === 0) return `transparent`;
            if (e.a < 1) return !1;
            let t = Va(e.r, e.g, e.b, !0);
            for (let e of Object.keys(_y)) if (_y[e] === t) return e;
            return !1;
          }),
          (e.toHsl = (e) => ({ h: Math.round(e.h), s: e.s, l: e.l, a: e.a })),
          (e.toRgb = (e) => ({
            r: Math.round(e.r),
            g: Math.round(e.g),
            b: Math.round(e.b),
            a: e.a,
          })),
          (e.brighten = (t, n = 10) => {
            let r = e.toRgb(t);
            return (
              (r.r = Math.max(0, Math.min(255, r.r - Math.round(255 * -(n / 100))))),
              (r.g = Math.max(0, Math.min(255, r.g - Math.round(255 * -(n / 100))))),
              (r.b = Math.max(0, Math.min(255, r.b - Math.round(255 * -(n / 100))))),
              e(r)
            );
          }),
          (e.lighten = (t, n = 10) => {
            let r = e.toHsl(t);
            return ((r.l += n / 100), (r.l = Math.min(1, Math.max(0, r.l))), e(r));
          }),
          (e.darken = (t, n = 10) => {
            let r = e.toHsl(t);
            return ((r.l -= n / 100), (r.l = Math.min(1, Math.max(0, r.l))), e(r));
          }),
          (e.saturate = (t, n = 10) => {
            let r = e.toHsl(t);
            return ((r.s += n / 100), (r.s = Math.min(1, Math.max(0, r.s))), e(r));
          }),
          (e.desaturate = (t, n = 10) => {
            let r = e.toHsl(t);
            return ((r.s -= n / 100), (r.s = Math.min(1, Math.max(0, r.s))), e(r));
          }),
          (e.grayscale = (t) => e.desaturate(t, 100)),
          (e.hueRotate = (t, n) => {
            let r = e.toHsl(t);
            return ((r.h += n), (r.h = r.h > 360 ? r.h - 360 : r.h), e(r));
          }),
          (e.alpha = (t, n = 1) => e({ r: t.r, g: t.g, b: t.b, a: n })),
          (e.transparent = (t) => e.alpha(t, 0)),
          (e.multiplyAlpha = (t, n = 1) => e({ r: t.r, g: t.g, b: t.b, a: t.a * n })),
          (e.alphaComposite = (t, n) => {
            if (t.a === 1) return t;
            if (n.a < 1)
              throw Error(
                "Bottom color must be fully opaque for alpha blending, you should check and determine your own strategy for resolving alpha bottom layers, ie. `Color.alphaComposite(bottom, Color('white'))`"
              );
            return t.a === 0
              ? n
              : e({
                  r: Math.round(t.r * t.a + n.r * (1 - t.a)),
                  g: Math.round(t.g * t.a + n.g * (1 - t.a)),
                  b: Math.round(t.b * t.a + n.b * (1 - t.a)),
                  a: 1,
                });
          }),
          (e.interpolate = (t, n, r = `rgb`) => {
            if (!e.isColorObject(t) || !e.isColorObject(n))
              throw TypeError(`Both arguments for Color.interpolate must be Color objects`);
            return (i) => e.mixAsColor(t, n, i, !1, r);
          }),
          (e.mix = (t, n, { model: r = `rgb` } = {}) => {
            let i = typeof t == `string` ? e(t) : t,
              a = e.interpolate(i, n, r);
            return (t) => e.toRgbString(a(t));
          }),
          (e.mixAsColor = (t, r, i = 0.5, a = !1, o = `rgb`) => {
            let s = null;
            if (n.isRGB(o))
              s = e({
                r: Na(i, [0, 1], [t.r, r.r], a),
                g: Na(i, [0, 1], [t.g, r.g], a),
                b: Na(i, [0, 1], [t.b, r.b], a),
                a: Na(i, [0, 1], [t.a, r.a], a),
              });
            else {
              let c, l;
              (n.isHSL(o)
                ? ((c = e.toHsl(t)), (l = e.toHsl(r)))
                : ((c = e.toHusl(t)), (l = e.toHusl(r))),
                c.s === 0 ? (c.h = l.h) : l.s === 0 && (l.h = c.h));
              let u = c.h,
                d = l.h,
                f = d - u;
              f > 180 ? (f = d - 360 - u) : f < -180 && (f = d + 360 - u);
              let p = {
                h: Na(i, [0, 1], [u, u + f], a),
                s: Na(i, [0, 1], [c.s, l.s], a),
                l: Na(i, [0, 1], [c.l, l.l], a),
                a: Na(i, [0, 1], [t.a, r.a], a),
              };
              s = n.isHSL(o) ? e(p) : e(Ra(p.h, p.s, p.l, p.a));
            }
            return s;
          }),
          (e.random = (t = 1) => {
            function n() {
              return Math.floor(Math.random() * 255);
            }
            return e(`rgba(` + n() + `, ` + n() + `, ` + n() + `, ` + t + `)`);
          }),
          (e.grey = (t = 0.5, n = 1) => (
            (t = Math.floor(t * 255)),
            e(`rgba(` + t + `, ` + t + `, ` + t + `, ` + n + `)`)
          )),
          (e.gray = e.grey),
          (e.rgbToHsl = (e, t, n) => Ha(e, t, n)),
          (e.isValidColorProperty = (t, n) =>
            !(
              (t.toLowerCase().slice(-5) !== `color` && t !== `fill` && t !== `stroke`) ||
              typeof n != `string` ||
              !e.isColorString(n)
            )),
          (e.difference = (e, t) => {
            let n = (e.r + t.r) / 2,
              r = e.r - t.r,
              i = e.g - t.g,
              a = e.b - t.b,
              o = r ** 2,
              s = i ** 2,
              c = a ** 2;
            return Math.sqrt(2 * o + 4 * s + 3 * c + (n * (o - c)) / 256);
          }),
          (e.equal = (e, t, n = 0.1) =>
            !(
              Math.abs(e.r - t.r) >= n ||
              Math.abs(e.g - t.g) >= n ||
              Math.abs(e.b - t.b) >= n ||
              Math.abs(e.a - t.a) * 256 >= n
            )));
        function r(e) {
          e /= 255;
          let t = Math.abs(e);
          return t < 0.04045 ? e / 12.92 : (Math.sign(e) || 1) * ((t + 0.055) / 1.055) ** 2.4;
        }
        return (
          (e.luminance = (t) => {
            let { r: n, g: i, b: a } = e.toRgb(t);
            return 0.2126 * r(n) + 0.7152 * r(i) + 0.0722 * r(a);
          }),
          (e.contrast = (t, n) => {
            let r = e.luminance(t),
              i = e.luminance(n);
            return (Math.max(r, i) + 0.05) / (Math.min(r, i) + 0.05);
          }),
          e
        );
      })()),
      (Oy = (e) => e instanceof Ne),
      (ky = /* @__PURE__ */ be((e, t) => {
        var n = Object.prototype.hasOwnProperty,
          r = `~`;
        function i() {}
        Object.create && ((i.prototype = Object.create(null)), new i().__proto__ || (r = !1));
        function a(e, t, n) {
          ((this.fn = e), (this.context = t), (this.once = n || !1));
        }
        function o(e, t, n, i, o) {
          if (typeof n != `function`) throw TypeError(`The listener must be a function`);
          var s = new a(n, i || e, o),
            c = r ? r + t : t;
          return (
            e._events[c]
              ? e._events[c].fn
                ? (e._events[c] = [e._events[c], s])
                : e._events[c].push(s)
              : ((e._events[c] = s), e._eventsCount++),
            e
          );
        }
        function s(e, t) {
          --e._eventsCount === 0 ? (e._events = new i()) : delete e._events[t];
        }
        function c() {
          ((this._events = new i()), (this._eventsCount = 0));
        }
        ((c.prototype.eventNames = function () {
          var e = [],
            t,
            i;
          if (this._eventsCount === 0) return e;
          for (i in (t = this._events)) n.call(t, i) && e.push(r ? i.slice(1) : i);
          return Object.getOwnPropertySymbols ? e.concat(Object.getOwnPropertySymbols(t)) : e;
        }),
          (c.prototype.listeners = function (e) {
            var t = r ? r + e : e,
              n = this._events[t];
            if (!n) return [];
            if (n.fn) return [n.fn];
            for (var i = 0, a = n.length, o = Array(a); i < a; i++) o[i] = n[i].fn;
            return o;
          }),
          (c.prototype.listenerCount = function (e) {
            var t = r ? r + e : e,
              n = this._events[t];
            return n ? (n.fn ? 1 : n.length) : 0;
          }),
          (c.prototype.emit = function (e, t, n, i, a, o) {
            var s = r ? r + e : e;
            if (!this._events[s]) return !1;
            var c = this._events[s],
              l = arguments.length,
              u,
              d;
            if (c.fn) {
              switch ((c.once && this.removeListener(e, c.fn, void 0, !0), l)) {
                case 1:
                  return (c.fn.call(c.context), !0);
                case 2:
                  return (c.fn.call(c.context, t), !0);
                case 3:
                  return (c.fn.call(c.context, t, n), !0);
                case 4:
                  return (c.fn.call(c.context, t, n, i), !0);
                case 5:
                  return (c.fn.call(c.context, t, n, i, a), !0);
                case 6:
                  return (c.fn.call(c.context, t, n, i, a, o), !0);
              }
              for (d = 1, u = Array(l - 1); d < l; d++) u[d - 1] = arguments[d];
              c.fn.apply(c.context, u);
            } else {
              var f = c.length,
                p;
              for (d = 0; d < f; d++)
                switch ((c[d].once && this.removeListener(e, c[d].fn, void 0, !0), l)) {
                  case 1:
                    c[d].fn.call(c[d].context);
                    break;
                  case 2:
                    c[d].fn.call(c[d].context, t);
                    break;
                  case 3:
                    c[d].fn.call(c[d].context, t, n);
                    break;
                  case 4:
                    c[d].fn.call(c[d].context, t, n, i);
                    break;
                  default:
                    if (!u) for (p = 1, u = Array(l - 1); p < l; p++) u[p - 1] = arguments[p];
                    c[d].fn.apply(c[d].context, u);
                }
            }
            return !0;
          }),
          (c.prototype.on = function (e, t, n) {
            return o(this, e, t, n, !1);
          }),
          (c.prototype.once = function (e, t, n) {
            return o(this, e, t, n, !0);
          }),
          (c.prototype.removeListener = function (e, t, n, i) {
            var a = r ? r + e : e;
            if (!this._events[a]) return this;
            if (!t) return (s(this, a), this);
            var o = this._events[a];
            if (o.fn) o.fn === t && (!i || o.once) && (!n || o.context === n) && s(this, a);
            else {
              for (var c = 0, l = [], u = o.length; c < u; c++)
                (o[c].fn !== t || (i && !o[c].once) || (n && o[c].context !== n)) && l.push(o[c]);
              l.length ? (this._events[a] = l.length === 1 ? l[0] : l) : s(this, a);
            }
            return this;
          }),
          (c.prototype.removeAllListeners = function (e) {
            var t;
            return (
              e
                ? ((t = r ? r + e : e), this._events[t] && s(this, t))
                : ((this._events = new i()), (this._eventsCount = 0)),
              this
            );
          }),
          (c.prototype.off = c.prototype.removeListener),
          (c.prototype.addListener = c.prototype.on),
          (c.prefixed = r),
          (c.EventEmitter = c),
          t !== void 0 && (t.exports = c));
      })),
      (Ay = ky().EventEmitter),
      (jy = class {
        _emitter = new Ay();
        eventNames() {
          return this._emitter.eventNames();
        }
        eventListeners() {
          let e = {};
          for (let t of this._emitter.eventNames()) e[t] = this._emitter.listeners(t);
          return e;
        }
        on(e, t) {
          this.addEventListener(e, t, !1, !1, this);
        }
        off(e, t) {
          this.removeEventListeners(e, t);
        }
        once(e, t) {
          this.addEventListener(e, t, !0, !1, this);
        }
        unique(e, t) {
          this.addEventListener(e, t, !1, !0, this);
        }
        addEventListener(e, t, n, r, i) {
          if (r) {
            for (let e of this._emitter.eventNames()) if (t === this._emitter.listeners(e)) return;
          }
          n === !0 ? this._emitter.once(e, t, i) : this._emitter.addListener(e, t, i);
        }
        removeEventListeners(e, t) {
          e ? this._emitter.removeListener(e, t) : this.removeAllEventListeners();
        }
        removeAllEventListeners() {
          this._emitter.removeAllListeners();
        }
        countEventListeners(e) {
          if (e) return this._emitter.listeners(e).length;
          {
            let e = 0;
            for (let t of this._emitter.eventNames()) e += this._emitter.listeners(t).length;
            return e;
          }
        }
        emit(e, ...t) {
          this._emitter.emit(e, ...t);
        }
      }),
      (My = (e) => {
        setTimeout(e, 1 / 60);
      }),
      (Ny = H.requestAnimationFrame || My),
      (Py = (e) => Ny(e)),
      (Fy = 1 / 60),
      (Iy = class extends jy {
        _started = !1;
        _frame = 0;
        _frameTasks = [];
        addFrameTask(e) {
          this._frameTasks.push(e);
        }
        _processFrameTasks() {
          let e = this._frameTasks,
            t = e.length;
          if (t !== 0) {
            for (let n = 0; n < t; n++) e[n]?.();
            e.length = 0;
          }
        }
        static set TimeStep(e) {
          Fy = e;
        }
        static get TimeStep() {
          return Fy;
        }
        constructor(e = !1) {
          (super(), e && this.start());
        }
        start() {
          return (this._started || ((this._frame = 0), (this._started = !0), Py(this.tick)), this);
        }
        stop() {
          return ((this._started = !1), this);
        }
        get frame() {
          return this._frame;
        }
        get time() {
          return this._frame * Fy;
        }
        tick = () => {
          this._started &&
            (Py(this.tick),
            this.emit(`update`, this._frame, Fy),
            this.emit(`render`, this._frame, Fy),
            this._processFrameTasks(),
            this._frame++);
        };
      }),
      (Ly = /* @__PURE__ */ new Iy()),
      (Ry = (e) => ({
        correct: (t, { projectionDelta: n, treeScale: r }) => {
          if ((typeof t == `string` && (t = parseFloat(t)), t === 0)) return `0px`;
          let i = t;
          return (
            n && r && ((i = Math.round(t / n[e].scale / r[e])), (i = Math.max(i, 1))),
            i + `px`
          );
        },
      })),
      xe({
        borderTopWidth: Ry(`y`),
        borderLeftWidth: Ry(`x`),
        borderRightWidth: Ry(`x`),
        borderBottomWidth: Ry(`y`),
      }),
      (zy = /* @__PURE__ */ A.createContext({
        getLayoutId: (e) => null,
        persistLayoutIdCache: () => {},
        top: !1,
        enabled: !0,
      })),
      (By = {
        background: void 0,
        display: `flex`,
        flexDirection: `column`,
        justifyContent: `center`,
        alignItems: `center`,
        lineHeight: `1.4em`,
        textOverflow: `ellipsis`,
        overflow: `hidden`,
        minHeight: 0,
        width: `100%`,
        height: `100%`,
      }),
      (Vy = {
        ...By,
        border: `1px solid rgba(149, 149, 149, 0.15)`,
        borderRadius: 6,
        fontSize: `12px`,
        backgroundColor: `rgba(149, 149, 149, 0.1)`,
        color: `#a5a5a5`,
      }),
      (Hy = {
        overflow: `hidden`,
        whiteSpace: `nowrap`,
        textOverflow: `ellipsis`,
        maxWidth: `100%`,
        flexShrink: 0,
        padding: `0 10px`,
      }),
      (Uy = { ...Hy, fontWeight: 500 }),
      (Wy = {
        ...Hy,
        whiteSpace: `pre`,
        maxHeight: `calc(50% - calc(20px * var(--framerInternalCanvas-canvasPlaceholderContentScaleFactor, 1)))`,
        WebkitMaskImage: `linear-gradient(to bottom, black 80%, transparent 100%)`,
      }),
      (Gy = (e) => e),
      (Ky =
        /^(?:children|dangerouslySetInnerHTML|key|ref|autoFocus|defaultValue|defaultChecked|innerHTML|suppressContentEditableWarning|suppressHydrationWarning|valueLink|abbr|accept|acceptCharset|accessKey|action|allow|allowUserMedia|allowPaymentRequest|allowFullScreen|allowTransparency|alt|async|autoComplete|autoPlay|capture|cellPadding|cellSpacing|challenge|charSet|checked|cite|classID|className|cols|colSpan|content|contentEditable|contextMenu|controls|controlsList|coords|crossOrigin|data|dateTime|decoding|default|defer|dir|disabled|disablePictureInPicture|download|draggable|encType|enterKeyHint|form|formAction|formEncType|formMethod|formNoValidate|formTarget|frameBorder|headers|height|hidden|high|href|hrefLang|htmlFor|httpEquiv|id|inputMode|integrity|is|keyParams|keyType|kind|label|lang|list|loading|loop|low|marginHeight|marginWidth|max|maxLength|media|mediaGroup|method|min|minLength|multiple|muted|name|nonce|noValidate|open|optimum|pattern|placeholder|playsInline|poster|preload|profile|radioGroup|readOnly|referrerPolicy|rel|required|reversed|role|rows|rowSpan|sandbox|scope|scoped|scrolling|seamless|selected|shape|size|sizes|slot|span|spellCheck|src|srcDoc|srcLang|srcSet|start|step|style|summary|tabIndex|target|title|translate|type|useMap|value|width|wmode|wrap|about|datatype|inlist|prefix|property|resource|typeof|vocab|autoCapitalize|autoCorrect|autoSave|color|incremental|fallback|inert|itemProp|itemScope|itemType|itemID|itemRef|on|option|results|security|unselectable|accentHeight|accumulate|additive|alignmentBaseline|allowReorder|alphabetic|amplitude|arabicForm|ascent|attributeName|attributeType|autoReverse|azimuth|baseFrequency|baselineShift|baseProfile|bbox|begin|bias|by|calcMode|capHeight|clip|clipPathUnits|clipPath|clipRule|colorInterpolation|colorInterpolationFilters|colorProfile|colorRendering|contentScriptType|contentStyleType|cursor|cx|cy|[dkrxyz]|decelerate|descent|diffuseConstant|direction|display|divisor|dominantBaseline|dur|dx|dy|edgeMode|elevation|enableBackground|end|exponent|externalResourcesRequired|fill|fillOpacity|fillRule|filter|filterRes|filterUnits|floodColor|floodOpacity|focusable|fontFamily|fontSize|fontSizeAdjust|fontStretch|fontStyle|fontVariant|fontWeight|format|from|fr|fx|fy|g1|g2|glyphName|glyphOrientationHorizontal|glyphOrientationVertical|glyphRef|gradientTransform|gradientUnits|hanging|horizAdvX|horizOriginX|ideographic|imageRendering|in|in2|intercept|k1|k2|k3|k4|kernelMatrix|kernelUnitLength|kerning|keyPoints|keySplines|keyTimes|lengthAdjust|letterSpacing|lightingColor|limitingConeAngle|local|markerEnd|markerMid|markerStart|markerHeight|markerUnits|markerWidth|mask|maskContentUnits|maskUnits|mathematical|mode|numOctaves|offset|opacity|operator|order|orient|orientation|origin|overflow|overlinePosition|overlineThickness|panose1|paintOrder|pathLength|patternContentUnits|patternTransform|patternUnits|pointerEvents|points|pointsAtX|pointsAtY|pointsAtZ|preserveAlpha|preserveAspectRatio|primitiveUnits|radius|refX|refY|renderingIntent|repeatCount|repeatDur|requiredExtensions|requiredFeatures|restart|result|rotate|rx|ry|scale|seed|shapeRendering|slope|spacing|specularConstant|specularExponent|speed|spreadMethod|startOffset|stdDeviation|stemh|stemv|stitchTiles|stopColor|stopOpacity|strikethroughPosition|strikethroughThickness|string|stroke|strokeDasharray|strokeDashoffset|strokeLinecap|strokeLinejoin|strokeMiterlimit|strokeOpacity|strokeWidth|surfaceScale|systemLanguage|tableValues|targetX|targetY|textAnchor|textDecoration|textRendering|textLength|to|transform|u1|u2|underlinePosition|underlineThickness|unicode|unicodeBidi|unicodeRange|unitsPerEm|vAlphabetic|vHanging|vIdeographic|vMathematical|values|vectorEffect|version|vertAdvY|vertOriginX|vertOriginY|viewBox|viewTarget|visibility|widths|wordSpacing|writingMode|xHeight|x1|x2|xChannelSelector|xlinkActuate|xlinkArcrole|xlinkHref|xlinkRole|xlinkShow|xlinkTitle|xlinkType|xmlBase|xmlns|xmlnsXlink|xmlLang|xmlSpace|y1|y2|yChannelSelector|zoomAndPan|for|class|autofocus|(?:[Dd][Aa][Tt][Aa]|[Aa][Rr][Ii][Aa]|x)-.*)$/u),
      (qy = /* #__PURE__ */ To(
        (e) =>
          Ky.test(e) || (e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) < 91)
      )),
      (Jy = (e) => () => {
        Ta(e);
      }),
      (Yy = () => () => {}),
      (Xy = {
        imagePlaceholderSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="126" height="126"><path id="a" d="M126 0v21.584L21.584 126H0v-17.585L108.415 0H126Zm0 108.414V126h-17.586L126 108.414Zm0-84v39.171L63.585 126H24.414L126 24.414Zm0 42v39.17L105.584 126h-39.17L126 66.414ZM105.586 0 0 105.586V66.415L66.415 0h39.171Zm-42 0L0 63.586V24.415L24.415 0h39.171Zm-42 0L0 21.586V0h21.586Z" fill="rgb(136, 136, 136, 0.2)" fill-rule="evenodd"/></svg>`,
        useImageSource(e) {
          return e.src ?? ``;
        },
        useImageElement(e, t, n) {
          let r = Qy.useImageSource(e, t, n);
          return o(() => {
            let t = new Image();
            return ((t.src = r), e.srcSet && (t.srcset = e.srcSet), t);
          }, [r, e.srcSet]);
        },
        canRenderOptimizedCanvasImage() {
          return !1;
        },
        fontStore: {
          isSelectorLoaded() {
            return !0;
          },
          async loadFonts() {
            return { newlyLoadedFontCount: 0 };
          },
          async loadWebFontsFromSelectors() {
            return [];
          },
          async loadMissingFonts() {},
        },
        isOnPageCanvas: !1,
      }),
      (Zy = !1),
      (Qy = /* @__PURE__ */ new Proxy(Xy, {
        get(e, t, n) {
          return Reflect.has(e, t)
            ? Reflect.get(e, t, n)
            : [`getLogger`].includes(String(t))
              ? Yy()
              : Jy(
                  Zy
                    ? `${String(t)} is not available in this version of Framer.`
                    : `${String(t)} is only available inside of Framer. https://www.framer.com/`
                );
        },
      })),
      ($y = {
        isSelectorLoaded(e) {
          return Qy.fontStore.isSelectorLoaded(e);
        },
        loadFonts(e) {
          return Qy.fontStore.loadFonts(e);
        },
        loadWebFontsFromSelectors(e) {
          return Qy.fontStore.loadWebFontsFromSelectors(e);
        },
        loadMissingFonts(e, t) {
          return Qy.fontStore.loadMissingFonts(e, t);
        },
      }),
      (eb = { borderRadius: `inherit`, cornerShape: `inherit` }),
      (tb = [1, 2, 2.2]),
      (nb = [512, 1024, 2048, 4096]),
      (rb = { position: `absolute`, ...eb, top: 0, right: 0, bottom: 0, left: 0 }),
      (ib = `src`),
      (ab = {
        isImageObject: function (e) {
          return !e || typeof e == `string` ? !1 : typeof e == `object` && ib in e;
        },
      }),
      (ob = /* @__PURE__ */ (() => {
        function e(e, t) {
          return { a: e, b: t };
        }
        return (
          (e.offset = (t, n) => {
            let r = qo(Ma.angleFromX(t.a, t.b)),
              i = n * Math.sin(r),
              a = n * Math.cos(r);
            return e({ x: t.a.x + i, y: t.a.y - a }, { x: t.b.x + i, y: t.b.y - a });
          }),
          (e.intersection = (e, t, n) => {
            let r = e.a.x,
              i = e.a.y,
              a = e.b.x,
              o = e.b.y,
              s = t.a.x,
              c = t.a.y,
              l = t.b.x,
              u = t.b.y,
              d = (l - s) * (c - i) - (u - c) * (s - r),
              f = (l - s) * (o - i) - (u - c) * (a - r),
              p = (a - r) * (c - i) - (o - i) * (s - r);
            if ((d === 0 && f === 0) || f === 0) return null;
            let m = d / f,
              h = p / f;
            return n && (m < 0 || m > 1 || h < 0 || h > 1)
              ? null
              : { x: r + m * (a - r), y: i + m * (o - i) };
          }),
          (e.intersectionAngle = (e, t) => {
            let n = e.b.x - e.a.x,
              r = e.b.y - e.a.y,
              i = t.b.x - t.a.x,
              a = t.b.y - t.a.y;
            return Math.atan2(n * a - r * i, n * i + r * a) * (180 / Math.PI);
          }),
          (e.isOrthogonal = (e) => e.a.x === e.b.x || e.a.y === e.b.y),
          (e.perpendicular = (t, n) => {
            let r = t.a.x - t.b.x,
              i = t.a.y - t.b.y;
            return e(Ma(n.x - i, n.y + r), n);
          }),
          (e.projectPoint = (t, n) => {
            let r = e.perpendicular(t, n);
            return e.intersection(t, r);
          }),
          (e.pointAtPercentDistance = (t, n) => {
            let r = e.distance(t),
              i = (n * r) / r;
            return { x: i * t.b.x + (1 - i) * t.a.x, y: i * t.b.y + (1 - i) * t.a.y };
          }),
          (e.distance = (e) => Ma.distance(e.a, e.b)),
          e
        );
      })()),
      (X = {
        equals: function (e, t) {
          return e === t
            ? !0
            : !e || !t
              ? !1
              : e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
        },
        from: (e) => ({ x: e.x, y: e.y, width: e.width, height: e.height }),
        atOrigin: (e) => ({ x: 0, y: 0, width: e.width, height: e.height }),
        fromTwoPoints: (e, t) => ({
          x: Math.min(e.x, t.x),
          y: Math.min(e.y, t.y),
          width: Math.abs(e.x - t.x),
          height: Math.abs(e.y - t.y),
        }),
        fromRect: (e) => ({
          x: e.left,
          y: e.top,
          width: e.right - e.left,
          height: e.bottom - e.top,
        }),
        multiply: (e, t) => ({ x: e.x * t, y: e.y * t, width: e.width * t, height: e.height * t }),
        divide: (e, t) => X.multiply(e, 1 / t),
        offset: (e, t) => {
          let n = typeof t.x == `number` ? t.x : 0,
            r = typeof t.y == `number` ? t.y : 0;
          return { ...e, x: e.x + n, y: e.y + r };
        },
        inflate: (e, t) => {
          if (t === 0) return e;
          let n = 2 * t;
          return { x: e.x - t, y: e.y - t, width: e.width + n, height: e.height + n };
        },
        pixelAligned: (e) => {
          let t = Math.round(e.x),
            n = Math.round(e.y),
            r = Math.round(e.x + e.width),
            i = Math.round(e.y + e.height);
          return { x: t, y: n, width: Math.max(r - t, 0), height: Math.max(i - n, 0) };
        },
        halfPixelAligned: (e) => {
          let t = Math.round(e.x * 2) / 2,
            n = Math.round(e.y * 2) / 2,
            r = Math.round((e.x + e.width) * 2) / 2,
            i = Math.round((e.y + e.height) * 2) / 2;
          return { x: t, y: n, width: Math.max(r - t, 1), height: Math.max(i - n, 1) };
        },
        round: (e, t = 0) => ({
          x: ka(e.x, t),
          y: ka(e.y, t),
          width: ka(e.width, t),
          height: ka(e.height, t),
        }),
        roundToOutside: (e) => {
          let t = Math.floor(e.x),
            n = Math.floor(e.y),
            r = Math.ceil(e.x + e.width),
            i = Math.ceil(e.y + e.height);
          return { x: t, y: n, width: Math.max(r - t, 0), height: Math.max(i - n, 0) };
        },
        minX: (e) => e.x,
        maxX: (e) => e.x + e.width,
        minY: (e) => e.y,
        maxY: (e) => e.y + e.height,
        positions: (e) => ({
          minX: e.x,
          midX: e.x + e.width / 2,
          maxX: X.maxX(e),
          minY: e.y,
          midY: e.y + e.height / 2,
          maxY: X.maxY(e),
        }),
        center: (e) => ({ x: e.x + e.width / 2, y: e.y + e.height / 2 }),
        boundingRectFromPoints: (e) => {
          let t = 1 / 0,
            n = -1 / 0,
            r = 1 / 0,
            i = -1 / 0;
          for (let a = 0; a < e.length; a++) {
            let o = e[a];
            ((t = Math.min(t, o.x)),
              (n = Math.max(n, o.x)),
              (r = Math.min(r, o.y)),
              (i = Math.max(i, o.y)));
          }
          return { x: t, y: r, width: n - t, height: i - r };
        },
        fromPoints: (e) => {
          let [t, n, r, i] = e,
            { x: a, y: o } = t;
          return { x: a, y: o, width: Ma.distance(t, n), height: Ma.distance(t, i) };
        },
        merge: (...e) => {
          let t = { x: Math.min(...e.map(X.minX)), y: Math.min(...e.map(X.minY)) },
            n = { x: Math.max(...e.map(X.maxX)), y: Math.max(...e.map(X.maxY)) };
          return X.fromTwoPoints(t, n);
        },
        intersection: (e, t) => {
          let n = Math.max(e.x, t.x),
            r = Math.min(e.x + e.width, t.x + t.width),
            i = Math.max(e.y, t.y),
            a = Math.min(e.y + e.height, t.y + t.height);
          return { x: n, y: i, width: r - n, height: a - i };
        },
        points: (e) => [
          { x: X.minX(e), y: X.minY(e) },
          { x: X.minX(e), y: X.maxY(e) },
          { x: X.maxX(e), y: X.minY(e) },
          { x: X.maxX(e), y: X.maxY(e) },
        ],
        pointsAtOrigin: (e) => [
          { x: 0, y: 0 },
          { x: e.width, y: 0 },
          { x: e.width, y: e.height },
          { x: 0, y: e.height },
        ],
        transform: (e, t) => {
          let { x: n, y: r } = t.transformPoint({ x: e.x, y: e.y }),
            { x: i, y: a } = t.transformPoint({ x: e.x + e.width, y: e.y }),
            { x: o, y: s } = t.transformPoint({ x: e.x + e.width, y: e.y + e.height }),
            { x: c, y: l } = t.transformPoint({ x: e.x, y: e.y + e.height }),
            u = Math.min(n, i, o, c),
            d = Math.max(n, i, o, c) - u,
            f = Math.min(r, a, s, l);
          return { x: u, y: f, width: d, height: Math.max(r, a, s, l) - f };
        },
        containsPoint: (e, t) =>
          !(
            t.x < X.minX(e) ||
            t.x > X.maxX(e) ||
            t.y < X.minY(e) ||
            t.y > X.maxY(e) ||
            Number.isNaN(e.x) ||
            Number.isNaN(e.y)
          ),
        containsRect: (e, t) => {
          for (let n of X.points(t)) if (!X.containsPoint(e, n)) return !1;
          return !0;
        },
        toCSS: (e) => ({
          display: `block`,
          transform: `translate(${e.x}px, ${e.y}px)`,
          width: `${e.width}px`,
          height: `${e.height}px`,
        }),
        inset: (e, t) => ({
          x: e.x + t,
          y: e.y + t,
          width: Math.max(0, e.width - 2 * t),
          height: Math.max(0, e.height - 2 * t),
        }),
        intersects: (e, t) =>
          !(t.x >= X.maxX(e) || X.maxX(t) <= e.x || t.y >= X.maxY(e) || X.maxY(t) <= e.y),
        overlapHorizontally: (e, t) => {
          let n = X.maxX(e),
            r = X.maxX(t);
          return n > t.x && r > e.x;
        },
        overlapVertically: (e, t) => {
          let n = X.maxY(e),
            r = X.maxY(t);
          return n > t.y && r > e.y;
        },
        doesNotIntersect: (e, t) => !t.some((t) => X.intersects(t, e)),
        isEqual: (e, t) => X.equals(e, t),
        cornerPoints: (e) => {
          let t = e.x,
            n = e.x + e.width,
            r = e.y,
            i = e.y + e.height;
          return [
            { x: t, y: r },
            { x: n, y: r },
            { x: n, y: i },
            { x: t, y: i },
          ];
        },
        midPoints: (e) => {
          let t = e.x,
            n = e.x + e.width / 2,
            r = e.x + e.width,
            i = e.y,
            a = e.y + e.height / 2,
            o = e.y + e.height;
          return [
            { x: n, y: i },
            { x: r, y: a },
            { x: n, y: o },
            { x: t, y: a },
          ];
        },
        pointDistance: (e, t) => {
          let n = 0,
            r = 0;
          return (
            t.x < e.x ? (n = e.x - t.x) : t.x > X.maxX(e) && (n = t.x - X.maxX(e)),
            t.y < e.y ? (r = e.y - t.y) : t.y > X.maxY(e) && (r = t.y - X.maxY(e)),
            Ma.distance({ x: n, y: r }, { x: 0, y: 0 })
          );
        },
        delta: (e, t) => {
          let n = { x: X.minX(e), y: X.minY(e) },
            r = { x: X.minX(t), y: X.minY(t) };
          return { x: n.x - r.x, y: n.y - r.y };
        },
        withMinSize: (e, t) => {
          let { width: n, height: r } = t,
            i = e.width - n,
            a = e.height - r;
          return {
            width: Math.max(e.width, n),
            height: Math.max(e.height, r),
            x: e.width < n ? e.x + i / 2 : e.x,
            y: e.height < r ? e.y + a / 2 : e.y,
          };
        },
        anyPointsOutsideRect: (e, t) => {
          let n = X.minX(e),
            r = X.minY(e),
            i = X.maxX(e),
            a = X.maxY(e);
          for (let e of t) if (e.x < n || e.x > i || e.y < r || e.y > a) return !0;
          return !1;
        },
        edges: (e) => {
          let [t, n, r, i] = X.cornerPoints(e);
          return [ob(t, n), ob(n, r), ob(r, i), ob(i, t)];
        },
        rebaseRectOnto: (e, t, n, r) => {
          let i = { ...e };
          switch (n) {
            case `bottom`:
            case `top`:
              switch (r) {
                case `start`:
                  i.x = t.x;
                  break;
                case `center`:
                  i.x = t.x + t.width / 2 - e.width / 2;
                  break;
                case `end`:
                  i.x = t.x + t.width - e.width;
                  break;
                default:
                  V(r);
              }
              break;
            case `left`:
              i.x = t.x - e.width;
              break;
            case `right`:
              i.x = t.x + t.width;
              break;
            default:
              V(n);
          }
          switch (n) {
            case `left`:
            case `right`:
              switch (r) {
                case `start`:
                  i.y = t.y;
                  break;
                case `center`:
                  i.y = t.y + t.height / 2 - e.height / 2;
                  break;
                case `end`:
                  i.y = t.y + t.height - e.height;
                  break;
                default:
                  V(r);
              }
              break;
            case `top`:
              i.y = t.y - e.height;
              break;
            case `bottom`:
              i.y = t.y + t.height;
              break;
            default:
              V(n);
          }
          return i;
        },
        constrain: (e, t) => {
          if (!t) return e;
          let n = Math.max(e.y, t.y);
          n = Math.min(n, t.y + t.height - e.height);
          let r = Math.max(e.x, t.x);
          return (
            (r = Math.min(r, t.x + t.width - e.width)),
            { x: r, y: n, width: e.width, height: e.height }
          );
        },
        closestEdge: (e, t) => {
          let n = X.center(e),
            r = ob(t, n),
            i = X.edges(e);
          for (let e = 0; e < i.length; e++) {
            let t = i[e];
            if (t && ob.intersection(r, t, !0)) {
              let n = sb[e];
              return (B(n, () => `Invalid edge name: ${JSON.stringify(sb)}`), { edge: t, name: n });
            }
          }
        },
        closestRect: (e, t) => {
          let n = 0,
            r = e[0];
          B(r, `Rect array is empty`);
          let i = X.pointDistance(r, t);
          for (let a = 1; a < e.length; a += 1) {
            let o = e[a];
            B(o);
            let s = X.pointDistance(o, t);
            if ((s < i && ((n = a), (r = o), (i = s)), i === 0)) break;
          }
          return { rect: r, index: n };
        },
      }),
      (sb = [`top`, `right`, `bottom`, `left`]),
      (cb = {
        quickfix: (e) => (
          (Jo(e.widthType) || Jo(e.heightType)) && (e.aspectRatio = null),
          K(e.aspectRatio) &&
            (e.left && e.right && (e.widthType = 0),
            e.top && e.bottom && (e.heightType = 0),
            e.left && e.right && e.top && e.bottom && (e.bottom = !1),
            e.widthType !== 0 && e.heightType !== 0 && (e.heightType = 0)),
          e.left &&
            e.right &&
            ((e.fixedSize || Jo(e.widthType) || K(e.maxWidth)) && (e.right = !1),
            (e.widthType = 0)),
          e.top &&
            e.bottom &&
            ((e.fixedSize || Jo(e.heightType) || K(e.maxHeight)) && (e.bottom = !1),
            (e.heightType = 0)),
          e
        ),
      }),
      (lb = {
        fromProperties: (e) => {
          let {
              left: t,
              right: n,
              top: r,
              bottom: i,
              width: a,
              height: o,
              centerX: s,
              centerY: c,
              aspectRatio: l,
              autoSize: u,
            } = e,
            d = cb.quickfix({
              left: K(t) || Da(t),
              right: K(n) || Da(n),
              top: K(r) || Da(r),
              bottom: K(i) || Da(i),
              widthType: Yo(a),
              heightType: Yo(o),
              aspectRatio: l || null,
              fixedSize: u === !0,
            }),
            f = null,
            p = null,
            m = 0,
            h = 0;
          if (d.widthType !== 0 && typeof a == `string`) {
            let e = parseFloat(a);
            a.endsWith(`fr`)
              ? ((m = 3), (f = e))
              : a === `auto`
                ? (m = 2)
                : ((m = 1), (f = e / 100));
          } else a !== void 0 && typeof a != `string` && (f = py.getNumber(a));
          if (d.heightType !== 0 && typeof o == `string`) {
            let e = parseFloat(o);
            o.endsWith(`fr`)
              ? ((h = 3), (p = e))
              : o === `auto`
                ? (h = 2)
                : ((h = 1), (p = parseFloat(o) / 100));
          } else o !== void 0 && typeof o != `string` && (p = py.getNumber(o));
          let g = 0.5,
            _ = 0.5;
          return (
            s && (g = parseFloat(s) / 100),
            c && (_ = parseFloat(c) / 100),
            {
              left: d.left ? py.getNumber(t) : null,
              right: d.right ? py.getNumber(n) : null,
              top: d.top ? py.getNumber(r) : null,
              bottom: d.bottom ? py.getNumber(i) : null,
              widthType: m,
              heightType: h,
              width: f,
              height: p,
              aspectRatio: d.aspectRatio || null,
              centerAnchorX: g,
              centerAnchorY: _,
            }
          );
        },
        toSize: (e, t, n, r) => {
          let i = null,
            a = null,
            o = t?.sizing ? py.getNumber(t?.sizing.width) : null,
            s = t?.sizing ? py.getNumber(t?.sizing.height) : null,
            c = ts(e.left, e.right);
          if (o && K(c)) i = o - c;
          else if (n && Jo(e.widthType)) i = n.width;
          else if (K(e.width))
            switch (e.widthType) {
              case 0:
                i = e.width;
                break;
              case 3:
                i = r ? (r.freeSpaceInParent.width / r.freeSpaceUnitDivisor.width) * e.width : null;
                break;
              case 1:
              case 4:
                o && (i = o * e.width);
                break;
              case 2:
              case 5:
                break;
              default:
                V(e.widthType);
            }
          let l = ts(e.top, e.bottom);
          if (s && K(l)) a = s - l;
          else if (n && Jo(e.heightType)) a = n.height;
          else if (K(e.height))
            switch (e.heightType) {
              case 0:
                a = e.height;
                break;
              case 3:
                a = r
                  ? (r.freeSpaceInParent.height / r.freeSpaceUnitDivisor.height) * e.height
                  : null;
                break;
              case 1:
              case 4:
                s && (a = s * e.height);
                break;
              case 2:
              case 5:
                break;
              default:
                V(e.heightType);
            }
          return es(i, a, e, { height: s ?? 0, width: o ?? 0 }, t?.viewport);
        },
        toRect: (e, t = null, n = null, r = !1, i = null) => {
          let a = e.left || 0,
            o = e.top || 0,
            { width: s, height: c } = lb.toSize(e, t, n, i),
            l = t?.positioning ?? null,
            u = l ? py.getNumber(l.width) : null,
            d = l ? py.getNumber(l.height) : null;
          (e.left === null
            ? u && e.right !== null
              ? (a = u - e.right - s)
              : u && (a = e.centerAnchorX * u - s / 2)
            : (a = e.left),
            e.top === null
              ? d && e.bottom !== null
                ? (o = d - e.bottom - c)
                : d && (o = e.centerAnchorY * d - c / 2)
              : (o = e.top));
          let f = { x: a, y: o, width: s, height: c };
          return r ? X.pixelAligned(f) : f;
        },
      }),
      (ub = 200),
      (db = 200),
      (fb = /* @__PURE__ */ A.createContext({ parentSize: 0 })),
      (pb = (e) => {
        let t = ls(),
          { parentSize: n, children: r } = e,
          i = A.useMemo(() => ({ parentSize: n }), [ds(n), fs(n)]);
        return t === 1
          ? r
            ? /* @__PURE__ */ T(g, { children: r })
            : null
          : /* @__PURE__ */ T(fb.Provider, { value: i, children: r });
      }),
      (mb = /* @__PURE__ */ A.createContext(void 0)),
      (hb = `style[data-framer-css-ssr-minified]`),
      (gb = /* #__PURE__ */ (() => {
        if (!ir()) return /* @__PURE__ */ new Set();
        let e = document.querySelector(hb)?.getAttribute(`data-framer-components`);
        return e ? new Set(e.split(` `)) : /* @__PURE__ */ new Set();
      })()),
      (_b = `data-framer-css-ssr`),
      (vb = (e, t, n) => (
        vs() &&
          n !== void 0 &&
          !Ve(t) &&
          (Array.isArray(t)
            ? t
            : t.split(`
`)
          ).filter(Boolean),
        A.forwardRef((r, i) => {
          let { sheet: a, cache: o } = A.useContext(mb) ?? {},
            c = n;
          if (!ir()) {
            Ve(t) && (t = t(ys(), r));
            let e = Array.isArray(t)
              ? t.join(`
`)
              : t;
            bb.add(e, c);
          }
          return (
            s(() => {
              (c && gb.has(c)) ||
                (Ve(t)
                  ? t(ys(), r)
                  : Array.isArray(t)
                    ? t
                    : t.split(`
`)
                ).forEach((e) => e && tt(e, a, o));
            }, []),
            /* @__PURE__ */ T(e, { ...r, ref: i })
          );
        })
      )),
      (yb = class {
        styles = /* @__PURE__ */ new Set();
        componentIds = /* @__PURE__ */ new Set();
        add(e, t) {
          (this.styles.add(e), t && this.componentIds.add(t));
        }
        getStyles() {
          return this.styles;
        }
        getComponentIds() {
          return this.componentIds;
        }
        clear() {
          (this.styles.clear(), this.componentIds.clear());
        }
      }),
      (bb = /* @__PURE__ */ new yb()),
      (Cb = /* @__PURE__ */ tr()),
      (wb = /* @__PURE__ */ A.createContext(!1)),
      (Tb = class {
        sharedResizeObserver;
        callbacks = /* @__PURE__ */ new WeakMap();
        constructor() {
          this.sharedResizeObserver = new ResizeObserver(this.updateResizedElements.bind(this));
        }
        updateResizedElements(e) {
          for (let t of e) {
            let e = this.callbacks.get(t.target);
            e && e(t.contentRect);
          }
        }
        observeElementWithCallback(e, t) {
          (this.sharedResizeObserver.observe(e), this.callbacks.set(e, t));
        }
        unobserve(e) {
          (this.sharedResizeObserver.unobserve(e), this.callbacks.delete(e));
        }
      }),
      (Eb = ir() ? new Tb() : void 0),
      (Db = `0.000001px`),
      (Ob = ` translateZ(${Db})`),
      (kb = or() || nr() || sr()),
      (Ab = /* @__PURE__ */ (() => {
        class e extends v {
          static defaultProps = {};
          static applyWillChange(e, t, n) {
            e.willChangeTransform && (n ? Is(t) : Ls(t));
          }
          layerElement = null;
          setLayerElement = (e) => {
            this.layerElement = e;
          };
          shouldComponentUpdate(e, t) {
            return e._needsMeasure || this.state !== t || !gn(this.props, e);
          }
          componentDidUpdate(e) {
            Gy(this.props).clip &&
              Gy(this.props).radius === 0 &&
              Gy(e).radius !== 0 &&
              zs(this.layerElement, `overflow`, `hidden`, !1);
          }
        }
        return e;
      })()),
      (jb = (e) => {
        let t = 0,
          n,
          r;
        if (e.length === 0) return t;
        for (n = 0; n < e.length; n++) ((r = e.charCodeAt(n)), (t = (t << 5) - t + r), (t |= 0));
        return t;
      }),
      (Mb = {
        hueRotate: (e, t) => Y.toHslString(Y.hueRotate(Y(e), t)),
        setAlpha: (e, t) => Y.toRgbString(Y.alpha(Y(e), t)),
        getAlpha: (e) => {
          let t = Za(e);
          return t ? t.a : 1;
        },
        multiplyAlpha: (e, t) => Y.toRgbString(Y.multiplyAlpha(Y(e), t)),
        toHexValue: (e) => Y.toHex(Y(e)).toUpperCase(),
        toHex: (e) => Y.toHexString(Y(e)).toUpperCase(),
        toRgb: (e) => Y.toRgb(Y(e)),
        toRgbString: (e) => Y.toRgbString(Y(e)),
        toHSV: (e) => Y.toHsv(Y(e)),
        toHSL: (e) => Y.toHsl(Y(e)),
        toHslString: (e) => Y.toHslString(Y(e)),
        toHsvString: (e) => Y.toHsvString(Y(e)),
        hsvToHSLString: (e) => Y.toHslString(Y(za(e.h, e.s, e.v, e.a))),
        hsvToHexValue: (e) => Y.toHex(Y(za(e.h, e.s, e.v, e.a))).toUpperCase(),
        hsvToHex: (e) => Y.toHexString(Y(za(e.h, e.s, e.v, e.a))).toUpperCase(),
        hsvToRgbString: (e) => Y.toRgbString(Y(za(e.h, e.s, e.v, e.a))),
        hsvToString: (e) => za(e.h, e.s, e.v),
        rgbaToString: (e) => Y.toRgbString(Y(e)),
        rgbToHexValue: (e) => Y.toHex(Y(e)),
        rgbToHexString: (e) => Y.toHexString(Y(e)),
        hslToString: (e) => Y.toHslString(Y(e)),
        hslToRgbString: (e) => Y.toRgbString(Y(e)),
        toColorPickerSquare: (e) => Y.toRgbString(Y({ h: e, s: 1, l: 0.5, a: 1 })),
        isValid: (e) => Y(e).isValid !== !1,
        equals: (e, t) =>
          Y.isP3String(e) || Y.isP3String(t)
            ? e === t
            : (typeof e == `string` && (e = Y(e)),
              typeof t == `string` && (t = Y(t)),
              Y.equal(e, t)),
        toHexOrRgbaString: (e) => {
          let t = Y(e);
          return t.a === 1 ? Y.toHexString(t) : Y.toRgbString(t);
        },
        toFormatString: (e) => (Y.isP3String(e) ? e : Y.toRgbString(Y(e))),
      }),
      (Nb = /var\(.+\)/u),
      (Pb = /* @__PURE__ */ new Map()),
      (Fb = [`stops`]),
      (Ib = [`start`, `end`]),
      (Lb = [`angle`, `alpha`]),
      (Rb = {
        isLinearGradient: (e) => z(e) && Lb.every((t) => t in e) && (qs(e) || Ks(e)),
        hash: (e) => e.angle ^ Gs(e, e.alpha),
        toCSS: (e, t, n) => {
          let r = Ws(e, e.alpha),
            i = t === void 0 ? e.angle : t;
          return `linear-gradient(${Math.round(i)}deg, ${r.map((e) => `${n?.(e.value) ?? e.value} ${e.position * 100}%`).join(`, `)})`;
        },
      }),
      (zb = [`widthFactor`, `heightFactor`, `centerAnchorX`, `centerAnchorY`, `alpha`]),
      (Bb = {
        isRadialGradient: (e) => z(e) && zb.every((t) => t in e) && (qs(e) || Ks(e)),
        hash: (e) =>
          e.centerAnchorX ^ e.centerAnchorY ^ e.widthFactor ^ e.heightFactor ^ Gs(e, e.alpha),
        toCSS: (e, t) => {
          let { alpha: n, widthFactor: r, heightFactor: i, centerAnchorX: a, centerAnchorY: o } = e,
            s = Ws(e, n),
            c = s.map((e, n) => {
              let r = s[n + 1],
                i = e.position === 1 && r?.position === 1 ? e.position - 1e-4 : e.position;
              return `${t?.(e.value) ?? e.value} ${i * 100}%`;
            });
          return `radial-gradient(${r * 100}% ${i * 100}% at ${a * 100}% ${o * 100}%, ${c.join(`, `)})`;
        },
      }),
      (Vb = [
        `onClick`,
        `onDoubleClick`,
        `onMouse`,
        `onMouseDown`,
        `onMouseUp`,
        `onTapDown`,
        `onTap`,
        `onTapUp`,
        `onPointer`,
        `onPointerDown`,
        `onPointerUp`,
        `onTouch`,
        `onTouchDown`,
        `onTouchUp`,
      ]),
      (Hb = /* @__PURE__ */ new Set([...Vb, ...Vb.map((e) => `${e}Capture`)])),
      (Ub = `overflow`),
      (Wb = { x: 0, y: 0, width: 200, height: 200 }),
      (Gb = /* @__PURE__ */ new Set([
        `width`,
        `height`,
        `opacity`,
        `overflow`,
        `radius`,
        `background`,
        `color`,
        `x`,
        `y`,
        `z`,
        `rotate`,
        `rotateX`,
        `rotateY`,
        `rotateZ`,
        `scale`,
        `scaleX`,
        `scaleY`,
        `skew`,
        `skewX`,
        `skewY`,
        `originX`,
        `originY`,
        `originZ`,
      ])),
      (Kb = /* @__PURE__ */ E(function (e, t) {
        let { name: n, center: r, border: i, _border: a, __portal: o } = e,
          { props: s, children: c } = Es(e),
          l = ic(s),
          u = Os(e),
          d = $s(e),
          f = h(null),
          p = t ?? f,
          m = {
            "data-framer-component-type": e.componentType ?? `Frame`,
            "data-framer-cursor": d,
            "data-framer-highlight": d === `pointer` || void 0,
            "data-layoutid": u,
            "data-framer-offset-parent-id": Gy(e)[`data-framer-offset-parent-id`],
          };
        !ac(e) && n && (Gy(m)[`data-framer-name`] = n);
        let [_, v] = rc(s),
          y = nc(s),
          b = hs(y),
          S = r && !(v && !b && rs(y)) ? r : void 0;
        (S ? (l.transformTemplate ||= Ds(r)) : (l.transformTemplate ||= void 0),
          Object.assign(m, ws(S, s.style)),
          Ps(e, p));
        let w = Uo(e),
          E = oc(s, y, v, x(wb)),
          D = ps(
            /* @__PURE__ */ C(g, {
              children: [
                w
                  ? /* @__PURE__ */ T(zo, {
                      alt: e.alt ?? ``,
                      image: w,
                      containerSize: v ?? void 0,
                      nodeId: e.id && Ts(e.id),
                      layoutId: u,
                    })
                  : null,
                c,
                /* @__PURE__ */ T(Vo, { ...a, border: i, layoutId: u }),
              ],
            }),
            E
          ),
          O = _s(e.as),
          k = gs(w);
        return (
          e.fitImageDimension &&
            k &&
            ((_[e.fitImageDimension] = `auto`), (_.aspectRatio = k.width / k.height)),
          /* @__PURE__ */ C(O, { ...m, ...l, layoutId: u, style: _, ref: p, children: [D, o] })
        );
      })),
      (qb = /* @__PURE__ */ Ss(
        /* @__PURE__ */ E(function (e, t) {
          let { visible: n = !0 } = e;
          return n ? /* @__PURE__ */ T(Kb, { ...e, ref: t }) : null;
        })
      )),
      (Jb = `__LAYOUT_TREE_ROOT`),
      (Yb = /* @__PURE__ */ A.createContext({
        schedulePromoteTree: () => {},
        scheduleProjectionDidUpdate: () => {},
        initLead: () => {},
      })),
      (Xb = class extends v {
        shouldAnimate = !1;
        transition;
        lead;
        follow;
        scheduledPromotion = !1;
        scheduledDidUpdate = !1;
        getSnapshotBeforeUpdate() {
          if (!this.scheduledPromotion || !this.lead || !this.follow) return null;
          let e = this.lead?.layoutMaybeMutated && !this.shouldAnimate;
          return (
            this.lead.projectionNodes.forEach((t) => {
              t?.promote({
                needsReset: e,
                transition: this.shouldAnimate ? this.transition : void 0,
                preserveFollowOpacity:
                  t.options.layoutId === `__LAYOUT_TREE_ROOT` && !this.follow?.isExiting,
              });
            }),
            this.shouldAnimate
              ? (this.follow.layoutMaybeMutated = !0)
              : this.scheduleProjectionDidUpdate(),
            (this.lead.layoutMaybeMutated = !1),
            (this.transition = void 0),
            (this.scheduledPromotion = !1),
            null
          );
        }
        componentDidUpdate() {
          if (!this.lead) return null;
          this.scheduledDidUpdate &&= (this.lead.rootProjectionNode?.root?.didUpdate(), !1);
        }
        scheduleProjectionDidUpdate = () => {
          this.scheduledDidUpdate = !0;
        };
        schedulePromoteTree = (e, t, n) => {
          ((this.follow = this.lead),
            (this.shouldAnimate = n),
            (this.lead = e),
            (this.transition = t),
            (this.scheduledPromotion = !0));
        };
        initLead = (e, t) => {
          ((this.follow = this.lead),
            (this.lead = e),
            this.follow && t && (this.follow.layoutMaybeMutated = !0));
        };
        sharedLayoutContext = {
          schedulePromoteTree: this.schedulePromoteTree,
          scheduleProjectionDidUpdate: this.scheduleProjectionDidUpdate,
          initLead: this.initLead,
        };
        render() {
          return /* @__PURE__ */ T(Yb.Provider, {
            value: this.sharedLayoutContext,
            children: this.props.children,
          });
        }
      }),
      (Zb = { width: `100%`, height: `100%`, backgroundColor: `none` }),
      (Qb = class {
        sharedIntersectionObserver;
        callbacks = /* @__PURE__ */ new WeakMap();
        constructor(e) {
          this.sharedIntersectionObserver = new IntersectionObserver(
            this.intersectionObserverCallback.bind(this),
            e
          );
        }
        intersectionObserverCallback(e, t) {
          for (let n of e) {
            let e = this.callbacks.get(n.target);
            e && e(n, t);
          }
        }
        observeElementWithCallback(e, t) {
          this.sharedIntersectionObserver &&
            (this.sharedIntersectionObserver.observe(e), this.callbacks.set(e, t));
        }
        unobserve(e) {
          this.sharedIntersectionObserver &&
            (this.sharedIntersectionObserver.unobserve(e), this.callbacks.delete(e));
        }
        get root() {
          return this.sharedIntersectionObserver?.root;
        }
      }),
      ($b = /* @__PURE__ */ O(/* @__PURE__ */ new Map())),
      (ex = typeof IntersectionObserver > `u` ? pt : mc),
      (tx = /* @__PURE__ */ Array(100)
        .fill(void 0)
        .map((e, t) => t * 0.01)),
      (nx = /* @__PURE__ */ A.createContext(null)),
      (rx = class extends v {
        layoutMaybeMutated = !1;
        projectionNodes = /* @__PURE__ */ new Map();
        rootProjectionNode;
        isExiting;
        componentDidMount() {
          this.props.isLead &&
            this.props.sharedLayoutContext.initLead(this, !!this.props.animatesLayout);
        }
        shouldComponentUpdate(e) {
          let {
            isLead: t,
            isExiting: n,
            isOverlayed: r,
            animatesLayout: i,
            transition: a,
            sharedLayoutContext: o,
          } = e;
          if (((this.isExiting = n), t === void 0)) return !0;
          let s = !this.props.isLead && t,
            c = this.props.isExiting && !n,
            l = s || c,
            u = !!this.props.isLead && !t,
            d = this.props.isOverlayed !== r;
          return (
            (l || u) && this.projectionNodes.forEach((e) => e?.willUpdate()),
            l ? o.schedulePromoteTree(this, a, !!i) : d && o.scheduleProjectionDidUpdate(),
            !!l && !!i
          );
        }
        shouldPreserveFollowOpacity = (e) =>
          e.options.layoutId === `__LAYOUT_TREE_ROOT` && !this.props.isExiting;
        switchLayoutGroupContext = {
          register: (e) => this.addChild(e),
          deregister: (e) => this.removeChild(e),
          transition:
            this.props.isLead !== void 0 && this.props.animatesLayout
              ? this.props.transition
              : void 0,
          shouldPreserveFollowOpacity: this.shouldPreserveFollowOpacity,
        };
        addChild(e) {
          let t = e.options.layoutId;
          t && (this.projectionNodes.set(t, e), this.setRootChild(e));
        }
        setRootChild(e) {
          if (!this.rootProjectionNode) return (this.rootProjectionNode = e);
          this.rootProjectionNode =
            this.rootProjectionNode.depth < e.depth ? this.rootProjectionNode : e;
        }
        removeChild(e) {
          let t = e.options.layoutId;
          t && this.projectionNodes.delete(t);
        }
        render() {
          return /* @__PURE__ */ T(Ee.Provider, {
            value: this.switchLayoutGroupContext,
            children: this.props.children,
          });
        }
      }),
      (ix = (e) => {
        let t = A.useContext(Yb);
        return /* @__PURE__ */ T(rx, { ...e, sharedLayoutContext: t });
      }),
      (ax = /* @__PURE__ */ A.createContext(!0)),
      (ox = /* @__PURE__ */ O({ register: () => {}, deregister: () => {} })),
      (sx = ({ isCurrent: e, isOverlayed: t, children: n }) => {
        let r = yc(),
          i = S(
            (e) => {
              r.has(e)
                ? console.warn(`NavigationTargetWrapper: already registered`)
                : r.set(e, void 0);
            },
            [r]
          ),
          a = S(
            (e) => {
              (r.get(e)?.(), r.delete(e));
            },
            [r]
          ),
          o = h({ register: i, deregister: a }).current;
        return (
          j(
            () => (
              r.forEach((n, i) => {
                let a = i(e, t);
                r.set(i, Ve(a) ? a : void 0);
              }),
              () => {
                r.forEach((e, t) => {
                  e && (e(), r.set(t, void 0));
                });
              }
            ),
            [e, t, r]
          ),
          /* @__PURE__ */ T(ox.Provider, { value: o, children: n })
        );
      }),
      (cx = /* @__PURE__ */ A.memo(function ({
        isLayeredContainer: e,
        isCurrent: t,
        isPrevious: n,
        isOverlayed: r = !1,
        visible: i,
        transitionProps: a,
        children: o,
        backdropColor: s,
        onTapBackdrop: c,
        backfaceVisible: l,
        exitBackfaceVisible: u,
        animation: d,
        exitAnimation: f,
        instant: p,
        initialProps: m,
        exitProps: g,
        position: _ = { top: 0, right: 0, bottom: 0, left: 0 },
        withMagicMotion: v,
        index: y,
        areMagicMotionLayersPresent: b,
        id: S,
        isInitial: w,
      }) {
        let E = ue(),
          D = x(ye),
          { persistLayoutIdCache: O } = x(zy),
          k = h({
            wasCurrent: void 0,
            wasPrevious: !1,
            wasBeingRemoved: !1,
            wasReset: !0,
            origins: Sc({}, m, a),
          }),
          ee = h(null),
          A = D !== null && !D.isPresent;
        (t && k.current.wasCurrent === void 0 && O(),
          j(() => {
            if (e || !E) return;
            if (A) {
              k.current = { ...k.current, wasBeingRemoved: A };
              return;
            }
            let { wasPrevious: r, wasCurrent: i } = k.current,
              o = (t && !i) || (!A && k.current.wasBeingRemoved && t),
              s = n && !r,
              c = Sc(k.current.origins, m, a),
              l = k.current.wasReset;
            (o || s
              ? (E.stop(), E.start({ zIndex: y, ...c, ...a }), (l = !1))
              : l === !1 && (E.stop(), E.set({ zIndex: y, ...lx, opacity: 0 }), (l = !0)),
              (k.current = {
                wasCurrent: !!t,
                wasPrevious: !!n,
                wasBeingRemoved: !1,
                wasReset: l,
                origins: c,
              }));
          }, [t, n, A]));
        let M = p ? { type: !1 } : `velocity` in d ? { ...d, velocity: 0 } : d,
          te = p ? { type: !1 } : f || d,
          N = { ..._ };
        ((N.left === void 0 || N.right === void 0) && (N.width = `auto`),
          (N.top === void 0 || N.bottom === void 0) && (N.height = `auto`));
        let P = (Cc(a) || Cc(m)) && (e || t || n) ? 1200 : void 0,
          ne = { ...lx, ...k.current.origins },
          re = e
            ? {
                initial: { ...ne, ...m },
                animate: { ...ne, ...a, transition: M },
                exit: { ...ne, ...g, transition: d },
              }
            : { animate: E, exit: { ...ne, ...g, transition: te } },
          ie = !(A || b === !1),
          ae = !!t && ie,
          oe = t && w;
        return /* @__PURE__ */ C(qb, {
          "data-framer-component-type": `NavigationContainerWrapper`,
          width: `100%`,
          height: `100%`,
          style: {
            position: `absolute`,
            transformStyle: `flat`,
            backgroundColor: `transparent`,
            overflow: `hidden`,
            zIndex: e || A || (t && v) ? y : void 0,
            pointerEvents: void 0,
            visibility: i ? `visible` : `hidden`,
            perspective: P,
          },
          children: [
            e &&
              /* @__PURE__ */ T(qb, {
                width: `100%`,
                height: `100%`,
                "data-framer-component-type": `NavigationContainerBackdrop`,
                transition: d,
                initial: { opacity: p && i ? 1 : 0 },
                animate: { opacity: 1 },
                exit: { opacity: 0 },
                backgroundColor: s || `transparent`,
                onTap: A ? void 0 : c,
              }),
            /* @__PURE__ */ T(qb, {
              ...N,
              ...re,
              transition: {
                default: M,
                originX: { type: !1 },
                originY: { type: !1 },
                originZ: { type: !1 },
              },
              backgroundColor: `transparent`,
              backfaceVisible: A ? u : l,
              "data-framer-component-type": `NavigationContainer`,
              "data-framer-is-current-navigation-target": !!t,
              style: { pointerEvents: void 0, opacity: oe || e || (t && v) ? 1 : 0 },
              "data-is-present": ie ? void 0 : !1,
              ref: ee,
              children: /* @__PURE__ */ T(nx.Provider, {
                value: ee,
                children: /* @__PURE__ */ T(ax.Provider, {
                  value: ae,
                  children: /* @__PURE__ */ T(sx, {
                    isCurrent: ae,
                    isOverlayed: r,
                    children: /* @__PURE__ */ T(ix, {
                      isLead: t,
                      animatesLayout: !!v,
                      transition: M,
                      isExiting: !ie,
                      isOverlayed: r,
                      id: S,
                      children: o,
                    }),
                  }),
                }),
              }),
            }),
          ],
        });
      }, xc)),
      (lx = {
        x: 0,
        y: 0,
        z: 0,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        rotateZ: 0,
        scale: 1,
        scaleX: 1,
        scaleY: 1,
        scaleZ: 1,
        skew: 0,
        skewX: 0,
        skewY: 0,
        originX: 0.5,
        originY: 0.5,
        originZ: 0,
        opacity: 1,
      }),
      (ux = class {
        warning = () => {
          Ta(`The Navigator API is only available inside of Framer: https://www.framer.com/`);
        };
        goBack = () => this.warning();
        instant = () => this.warning();
        fade = () => this.warning();
        push = () => this.warning();
        modal = () => this.warning();
        overlay = () => this.warning();
        flip = () => this.warning();
        customTransition = () => this.warning();
        magicMotion = () => this.warning();
      }),
      (dx = /* @__PURE__ */ O(/* @__PURE__ */ new ux())),
      (fx = {
        Fade: { exit: { opacity: 0 }, enter: { opacity: 0 } },
        PushLeft: { exit: { x: `-30%` }, enter: { x: `100%` } },
        PushRight: { exit: { x: `30%` }, enter: { x: `-100%` } },
        PushUp: { exit: { y: `-30%` }, enter: { y: `100%` } },
        PushDown: { exit: { y: `30%` }, enter: { y: `-100%` } },
        Instant: { animation: { type: !1 }, enter: { opacity: 0 } },
        Modal: {
          overCurrentContext: !0,
          goBackOnTapOutside: !0,
          position: { center: !0 },
          enter: { opacity: 0, scale: 1.2 },
        },
        OverlayLeft: {
          overCurrentContext: !0,
          goBackOnTapOutside: !0,
          position: { right: 0, top: 0, bottom: 0 },
          enter: { x: `100%` },
        },
        OverlayRight: {
          overCurrentContext: !0,
          goBackOnTapOutside: !0,
          position: { left: 0, top: 0, bottom: 0 },
          enter: { x: `-100%` },
        },
        OverlayUp: {
          overCurrentContext: !0,
          goBackOnTapOutside: !0,
          position: { bottom: 0, left: 0, right: 0 },
          enter: { y: `100%` },
        },
        OverlayDown: {
          overCurrentContext: !0,
          goBackOnTapOutside: !0,
          position: { top: 0, left: 0, right: 0 },
          enter: { y: `-100%` },
        },
        FlipLeft: { backfaceVisible: !1, exit: { rotateY: -180 }, enter: { rotateY: 180 } },
        FlipRight: { backfaceVisible: !1, exit: { rotateY: 180 }, enter: { rotateY: -180 } },
        FlipUp: { backfaceVisible: !1, exit: { rotateX: 180 }, enter: { rotateX: -180 } },
        FlipDown: { backfaceVisible: !1, exit: { rotateX: -180 }, enter: { rotateX: 180 } },
        MagicMotion: { withMagicMotion: !0 },
      }),
      (px = () => ({
        current: -1,
        previous: -1,
        currentOverlay: -1,
        previousOverlay: -1,
        visualIndex: 0,
        overlayItemId: 0,
        historyItemId: 0,
        history: [],
        overlayStack: [],
        containers: {},
        containerIndex: {},
        containerVisualIndex: {},
        containerIsRemoved: {},
        transitionForContainer: {},
        previousTransition: null,
      })),
      (mx = /* @__PURE__ */ x_(lx)),
      (hx = /* @__PURE__ */ A.createContext(void 0)),
      (gx = /* @__PURE__ */ A.createContext(void 0)),
      (_x = /* @__PURE__ */ (() => {
        class e extends v {
          #e = null;
          state = px();
          static defaultProps = { enabled: !0 };
          static contextType = hx;
          constructor(e) {
            super(e);
            let t = this.props.children;
            if (!t || !Ko(t) || !Go(t)) return;
            let n = { ...fx.Instant },
              r = {
                type: `add`,
                key: t.key?.toString() || `stack-${this.state.historyItemId + 1}`,
                transition: n,
                component: t,
              },
              i = Dc(this.state, r);
            i && (this.state = i);
          }
          componentDidMount() {
            let e = this.state.history[this.state.current];
            e && this.context?.(e.key);
          }
          UNSAFE_componentWillReceiveProps(e) {
            let t = e.children;
            if (!Ko(t) || !Go(t)) return;
            let n = t.key?.toString();
            n &&
              (this.state.history.length === 0
                ? this.#i(t, fx.Instant)
                : this.#r({ type: `update`, key: n, component: t }));
          }
          componentWillUnmount() {
            this.props.resetProjection?.();
          }
          #t(e) {
            let { current: t, previous: n, currentOverlay: r, previousOverlay: i } = this.state;
            return e.overCurrentContext
              ? { current: r, previous: i, history: this.state.overlayStack }
              : { current: t, previous: n, history: this.state.history };
          }
          #n() {
            return globalThis.event ? this.#e === globalThis.event.timeStamp : !1;
          }
          #r = (e) => {
            if (!this.props.enabled && this.state.history.length > 0) return;
            let t = Dc(this.state, e);
            if (!t) return;
            let { skipLayoutAnimation: n } = this.props,
              r = t.history[t.current],
              i =
                (e.type === `add` && e.transition.withMagicMotion) ||
                (e.type === `forward` && r?.transition.withMagicMotion) ||
                (e.type === `remove` && !!t.previousTransition),
              a = () => {
                (this.setState(t), r?.key && this.context?.(r.key));
              };
            n && !i ? n(a) : a();
          };
          #i(e, t, n) {
            if (
              this.#n() ||
              ((this.#e = globalThis.event?.timeStamp || null), !e || !Ko(e) || !Go(e))
            )
              return;
            let r = { ...t, ...n };
            if (r.overCurrentContext)
              return this.#r({ type: `addOverlay`, transition: r, component: e });
            let i = e.key?.toString() || `stack-${this.state.historyItemId + 1}`;
            this.#r({ type: `add`, key: i, transition: r, component: e });
          }
          goBack = () => {
            if (!this.#n())
              return (
                (this.#e = globalThis.event?.timeStamp || null),
                this.state.currentOverlay === -1
                  ? this.#r({ type: `remove` })
                  : this.#r({ type: `removeOverlay` })
              );
          };
          instant(e) {
            this.#i(e, fx.Instant, void 0);
          }
          fade(e, t) {
            this.#i(e, fx.Fade, t);
          }
          push(e, t) {
            this.#i(e, wc(t), t);
          }
          modal(e, t) {
            this.#i(e, fx.Modal, t);
          }
          overlay(e, t) {
            this.#i(e, Tc(t), t);
          }
          flip(e, t) {
            this.#i(e, Ec(t), t);
          }
          magicMotion(e, t) {
            this.#i(e, fx.MagicMotion, t);
          }
          customTransition(e, t) {
            this.#i(e, t);
          }
          render() {
            let e = this.#t({ overCurrentContext: !1 }),
              t = this.#t({ overCurrentContext: !0 }),
              n = Hc(t),
              r = t.current > -1,
              i = this.state.history.length === 1,
              a = [];
            for (let [t, n] of Object.entries(this.state.containers)) {
              let o = this.state.containerIndex[t];
              B(o !== void 0, `Container's index must be registered`);
              let s = this.state.containerVisualIndex[t];
              B(s !== void 0, `Container's visual index must be registered`);
              let c = this.state.containerIsRemoved[t],
                l = this.state.history[o],
                u = this.state.transitionForContainer[t],
                d = o === this.state.current,
                f = o === this.state.previous,
                p = !d && c,
                m = l?.transition?.withMagicMotion || (d && !!this.state.previousTransition);
              a.push(
                /* @__PURE__ */ T(
                  cx,
                  {
                    id: t,
                    index: s,
                    isInitial: i,
                    isCurrent: d,
                    isPrevious: f,
                    isOverlayed: r,
                    visible: d || f,
                    position: l?.transition?.position,
                    instant: Qc(o, e),
                    transitionProps: u,
                    animation: Zc(o, e),
                    backfaceVisible: Yc(o, e),
                    exitAnimation: l?.transition?.animation,
                    exitBackfaceVisible: l?.transition?.backfaceVisible,
                    exitProps: l?.transition?.enter,
                    withMagicMotion: m,
                    areMagicMotionLayersPresent: !p && void 0,
                    children: /* @__PURE__ */ T(sc, {
                      children: el({ component: n, transition: l?.transition }),
                    }),
                  },
                  t
                )
              );
            }
            let o = this.state.overlayStack.map((e, n) =>
              /* @__PURE__ */ T(
                cx,
                {
                  isLayeredContainer: !0,
                  isCurrent: n === this.state.currentOverlay,
                  position: e.transition.position,
                  initialProps: Jc(n, t),
                  transitionProps: Xc(n, t),
                  instant: Qc(n, t, !0),
                  animation: Zc(n, t),
                  exitProps: e.transition.enter,
                  visible: $c(n, t),
                  backdropColor: Kc(e.transition),
                  backfaceVisible: qc(n, t),
                  onTapBackdrop: tl(e.transition, this.goBack),
                  index: this.state.current + 1 + n,
                  children: el({ component: e.component, transition: e.transition }),
                },
                e.key
              )
            );
            return /* @__PURE__ */ T(qb, {
              "data-framer-component-type": `NavigationRoot`,
              top: 0,
              left: 0,
              width: `100%`,
              height: `100%`,
              position: `relative`,
              style: {
                overflow: `hidden`,
                backgroundColor: `unset`,
                pointerEvents: void 0,
                ...this.props.style,
              },
              children: /* @__PURE__ */ T(dx.Provider, {
                value: this,
                children: /* @__PURE__ */ C(gx.Provider, {
                  value: i,
                  children: [
                    /* @__PURE__ */ T(cx, {
                      isLayeredContainer: !0,
                      position: void 0,
                      initialProps: {},
                      instant: !1,
                      transitionProps: Uc(n),
                      animation: Wc(n),
                      backfaceVisible: Gc(n),
                      visible: !0,
                      backdropColor: void 0,
                      onTapBackdrop: void 0,
                      index: 0,
                      children: /* @__PURE__ */ T(_o, {
                        children: /* @__PURE__ */ T(Xb, {
                          children: /* @__PURE__ */ T(Oe, {
                            presenceAffectsLayout: !1,
                            children: a,
                          }),
                        }),
                      }),
                    }),
                    /* @__PURE__ */ T(Oe, { children: o }),
                  ],
                }),
              }),
            });
          }
        }
        return e;
      })()),
      (vx = { stiffness: 500, damping: 50, restDelta: 1, type: `spring` }),
      (yx = /* @__PURE__ */ Ss(/* @__PURE__ */ A.forwardRef(nl))),
      (bx = /* @__PURE__ */ (function (e) {
        return (
          (e.Boolean = `boolean`),
          (e.Number = `number`),
          (e.MotionValue = `motionvalue`),
          (e.Dimension = `dimension`),
          (e.String = `string`),
          (e.RichText = `richtext`),
          (e.FusedNumber = `fusednumber`),
          (e.Enum = `enum`),
          (e.SegmentedEnum = `segmentedenum`),
          (e.Color = `color`),
          (e.Image = `image`),
          (e.ResponsiveImage = `responsiveimage`),
          (e.File = `file`),
          (e.ComponentInstance = `componentinstance`),
          (e.Slot = `slot`),
          (e.Array = `array`),
          (e.EventHandler = `eventhandler`),
          (e.ChangeHandler = `changehandler`),
          (e.Transition = `transition`),
          (e.BoxShadow = `boxshadow`),
          (e.Link = `link`),
          (e.Date = `date`),
          (e.Object = `object`),
          (e.Font = `font`),
          (e.PageScope = `pagescope`),
          (e.ScrollSectionRef = `scrollsectionref`),
          (e.Ref = `ref`),
          (e.CustomCursor = `customcursor`),
          (e.Border = `border`),
          (e.Cursor = `cursor`),
          (e.Padding = `padding`),
          (e.BorderRadius = `borderradius`),
          (e.Gap = `gap`),
          (e.CollectionReference = `collectionreference`),
          (e.MultiCollectionReference = `multicollectionreference`),
          (e.TrackingId = `trackingid`),
          (e.VectorSetItem = `vectorsetitem`),
          (e.LinkRelValues = `linkrelvalues`),
          (e.Location = `location`),
          (e.SharedType = `sharedtype`),
          e
        );
      })({})),
      (xx = /* @__PURE__ */ Symbol.for(`framer.sharedEnum`)),
      (Sx = `optional`),
      (Cx = `outputControls`),
      (wx = (e, t) => Object.prototype.hasOwnProperty.call(e, t)),
      (Tx = /* @__PURE__ */ Symbol(`private`)),
      (Ex = /* @__PURE__ */ (() => {
        function e(e = {}, t = !1, n = !0) {
          let r = {
              [Tx]: {
                makeAnimatables: t,
                observeAnimatables: n,
                observers: new fy(),
                reset() {
                  for (let t in i)
                    if (wx(i, t)) {
                      let n = wx(e, t) ? Gy(e)[t] : void 0;
                      n === void 0 ? delete i[t] : (i[t] = n);
                    }
                },
                transactions: /* @__PURE__ */ new Set(),
              },
            },
            i = new Proxy(r, Ox);
          return (Object.assign(i, e), i);
        }
        return (
          (e.resetObject = (e) => e[Tx].reset()),
          (e.addObserver = (e, t) => e[Tx].observers.add(t)),
          e
        );
      })()),
      (Dx = class {
        set = (e, t, n, r) => {
          if (t === Tx) return !1;
          let i = e[Tx],
            a,
            o;
          if (
            (Da(n) ? ((a = n), (o = a.get())) : (o = n),
            i.makeAnimatables &&
              typeof n != `function` &&
              typeof n != `object` &&
              !a &&
              (a = py(n)),
            i.observeAnimatables && a)
          ) {
            let e = i.transactions;
            a.onUpdate({
              update: (t, n) => {
                (n && e.add(n), i.observers.notify({ value: r }, n));
              },
              finish: (t) => {
                e.delete(t) && i.observers.finishTransaction(t);
              },
            });
          }
          let s = !1,
            c = !0,
            l = Gy(e)[t];
          if (l !== void 0) {
            Da(l) ? ((c = l.get() !== o), l.set(o)) : ((c = l !== o), (Gy(e)[t] = o));
            let n = typeof o == `object` && !!o;
            ((Array.isArray(o) || n) && (c = !0), (s = !0));
          } else (a && (n = a), (s = Reflect.set(e, t, n)));
          return (c && i.observers.notify({ value: r }), s);
        };
        get = (e, t, n) => {
          if (t === Tx) return Gy(e)[t];
          let r = Reflect.get(e, t, n);
          return typeof r == `function` ? r.bind(n) : r;
        };
        deleteProperty(e, t) {
          let n = Reflect.deleteProperty(e, t);
          return (e[Tx].observers.notify({ value: e }), n);
        }
        ownKeys(e) {
          let t = Reflect.ownKeys(e),
            n = t.indexOf(Tx);
          return (n !== -1 && t.splice(n, 1), t);
        }
        getOwnPropertyDescriptor(e, t) {
          if (t !== Tx) return Reflect.getOwnPropertyDescriptor(e, t);
        }
      }),
      (Ox = /* @__PURE__ */ new Dx()),
      (kx = `opacity`),
      (Ax = /* @__PURE__ */ (() => {
        function e(t = {}) {
          let n = Ex(t, !1, !1);
          return (e.addData(n), n);
        }
        return (
          (e._stores = []),
          (e.addData = (t) => {
            e._stores.push(t);
          }),
          (e.reset = () => {
            e._stores.forEach((e) => Ex.resetObject(e));
          }),
          (e.addObserver = (e, t) => Ex.addObserver(e, t)),
          e
        );
      })()),
      (jx = { update: 0 }),
      (Mx = /* @__PURE__ */ A.createContext({ update: NaN })),
      (Nx = class extends v {
        observers = [];
        state = jx;
        taskAdded = !1;
        frameTask = () => {
          (this.setState({ update: this.state.update + 1 }), (this.taskAdded = !1));
        };
        observer = () => {
          this.taskAdded || ((this.taskAdded = !0), Ly.addFrameTask(this.frameTask));
        };
        componentWillUnmount() {
          (this.observers.map((e) => e()), Ax.reset());
        }
        render() {
          let { children: e } = this.props;
          return (
            this.observers.map((e) => e()),
            (this.observers = []),
            Ax._stores.forEach((e) => {
              let t = Ax.addObserver(e, this.observer);
              this.observers.push(t);
            }),
            /* @__PURE__ */ T(Mx.Provider, { value: { ...this.state }, children: e })
          );
        }
      }),
      (Px = `__framer__`),
      (Fx = 10),
      (Ix = /* @__PURE__ */ A.createContext(void 0)),
      (Lx = /* @__PURE__ */ A.createContext(void 0)),
      (Rx = `ssr-variant`),
      (zx = `ssr-variant-group-separator`),
      (Bx = /* @__PURE__ */ A.forwardRef(function (e, t) {
        let n = Tl(t),
          r = A.useContext(Lx),
          i = A.useSyncExternalStore(vt, bt, yt),
          a = bo(() => (i ? (ir() ? 1 : 2) : 0)),
          o = A.useContext(Ix);
        return Ti(() => {
          let { breakpoint: t, overrides: i, children: s, ...c } = e;
          if (!o)
            return (
              console.warn(`PropertyOverrides is missing GeneratedComponentContext`),
              n(s, c)
            );
          let { primaryVariantId: l, variantClassNames: u } = o,
            d = r?.primaryVariantId === l ? r?.variants : void 0;
          switch (a) {
            case 0:
              return n(s, Nl(t, c, i));
            case 1:
              return Ol(i, s, c, u, l, d, n, t);
            case 2:
              return Ol(i, s, c, u, l, d, wl, void 0);
            default:
              V(a);
          }
        }, [o, r, n, e]);
      })),
      (Vx = /* @__PURE__ */ vb(Bx, `.${Rx} { display: contents }`, `PropertyOverrides`)),
      (Hx = `default`),
      (Ux = /* @__PURE__ */ new Set([Hx])),
      (Wx = class {
        entries = /* @__PURE__ */ new Map();
        set(e, t, n, r) {
          switch (t) {
            case `transformTemplate`:
              (B(typeof n == `string`, `transformTemplate must be a string, received: ${n}`),
                this.setHash(e, r, { transformTemplate: n, legacy: !0 }));
              break;
            case `initial`:
            case `animate`:
              (B(typeof n == `object`, `${t} must be a valid object, received: ${n}`),
                this.setHash(e, r, { [t]: n, legacy: !0 }));
          }
        }
        setHash(e, t = Hx, n) {
          let r = this.entries.get(e) ?? {},
            i = r[t] ?? {};
          ((r[t] = n === null ? null : { ...i, ...n }), this.entries.set(e, r));
        }
        #e = {};
        variantHash(e, t) {
          if (e === t?.primaryVariantId) return Hx;
          let n = this.#e[e];
          if (n) return n;
          let r = t?.variantClassNames[e];
          return r ? (this.#e[e] = kl(r)) : Hx;
        }
        setAll(e, t = Ux, n, r) {
          if (n === null) {
            for (let n of t) this.setHash(e, this.variantHash(n, r), null);
            return;
          }
          let i = Ve(n.transformTemplate) ? n.transformTemplate?.({}, Kx) : void 0,
            a = n.__framer__presenceInitial ?? n.initial,
            o = n.__framer__presenceAnimate ?? n.animate,
            s = {
              initial: z(a) ? a : void 0,
              animate: z(o) ? o : void 0,
              transformTemplate: L(i) ? i : void 0,
            };
          for (let n of t) this.setHash(e, this.variantHash(n, r), s);
        }
        clear() {
          this.entries.clear();
        }
        toObject() {
          return Object.fromEntries(this.entries);
        }
      }),
      (Gx = /* @__PURE__ */ new Wx()),
      (Kx = `__Appear_Animation_Transform__`),
      (qx = `data-framer-appear-id`),
      (Jx = `data-framer-appear-animation`),
      (Yx = (e) => {
        if (Co())
          return {
            animate: Fl(e.animate) ? e.animate : void 0,
            initial: Fl(e.initial) ? e.initial : void 0,
            exit: void 0,
          };
      }),
      (Xx = [
        `opacity`,
        `x`,
        `y`,
        `scale`,
        `rotate`,
        `rotateX`,
        `rotateY`,
        `skewX`,
        `skewY`,
        `transformPerspective`,
      ]),
      (Zx = (e) => ({
        x: Ie(e?.x ?? 0),
        y: Ie(e?.y ?? 0),
        opacity: Ie(e?.opacity ?? 1),
        scale: Ie(e?.scale ?? 1),
        rotate: Ie(e?.rotate ?? 0),
        rotateX: Ie(e?.rotateX ?? 0),
        rotateY: Ie(e?.rotateY ?? 0),
        skewX: Ie(e?.skewX ?? 0),
        skewY: Ie(e?.skewY ?? 0),
        transformPerspective: Ie(e?.transformPerspective ?? 0),
      })),
      (Qx = {
        x: 0,
        y: 0,
        scale: 1,
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        skewX: 0,
        skewY: 0,
        transformPerspective: 0,
      }),
      ($x = /* @__PURE__ */ Object.freeze({ willChange: `transform` })),
      (eS = /* @__PURE__ */ Object.freeze({})),
      (tS = /* @__PURE__ */ new Set([
        `loopEffectEnabled`,
        `loopTransition`,
        `loop`,
        `loopRepeatType`,
        `loopRepeatDelay`,
        `loopPauseOffscreen`,
      ])),
      (nS = () => {
        let e = h();
        return (
          j(
            () => () => {
              clearTimeout(e.current);
            },
            []
          ),
          async (t) =>
            new Promise((n) => {
              e.current = setTimeout(() => {
                n(!0);
              }, t * 1e3);
            })
        );
      }),
      (rS = /* @__PURE__ */ new Set([
        `speed`,
        `adjustPosition`,
        `offset`,
        `parallaxTransformEnabled`,
      ])),
      (iS = /* @__PURE__ */ new Set([`presenceInitial`, `presenceAnimate`, `presenceExit`])),
      (aS = 1),
      (oS = 4),
      (sS = /* @__PURE__ */ new Set([
        `threshold`,
        `animateOnce`,
        `opacity`,
        `targetOpacity`,
        `x`,
        `y`,
        `scale`,
        `transition`,
        `rotate`,
        `rotateX`,
        `rotateY`,
        `perspective`,
        `enter`,
        `exit`,
        `animate`,
        `styleAppearEffectEnabled`,
        `targets`,
        `scrollDirection`,
      ])),
      (cS = [`animate`, `animate`]),
      (lS = { inputRange: [], outputRange: [] }),
      (uS = /* @__PURE__ */ new Set([
        `transformViewportThreshold`,
        `styleTransformEffectEnabled`,
        `transformTargets`,
        `spring`,
        `transformTrigger`,
      ])),
      (dS = (e, t) => {
        let n = e?.[0]?.target;
        return t ? { opacity: n?.opacity ?? 1 } : n;
      }),
      (fS = () => ({
        opacity: [],
        x: [],
        y: [],
        scale: [],
        rotate: [],
        rotateX: [],
        rotateY: [],
        skewX: [],
        skewY: [],
        transformPerspective: [],
      })),
      (pS = [0, 1]),
      (mS = { parallax: rS, styleAppear: sS, styleTransform: uS, loop: tS, presence: iS }),
      (hS = /* @__PURE__ */ x_(mS)),
      (gS = (e) => e.reduce((e, t) => (e += t), 0)),
      (_S = (e) => e.reduce((e, t) => (e *= t), 1)),
      (vS = `current`),
      (yS = (e) =>
        A.forwardRef((t, n) => {
          let r = !ve(e);
          if (t.__withFX) {
            let i = { ...t };
            return (
              r || Reflect.deleteProperty(i, `__withFX`),
              /* @__PURE__ */ T(e, { ...i, animate: void 0, initial: void 0, exit: void 0, ref: n })
            );
          }
          let i = Yx(t);
          if (i) return /* @__PURE__ */ T(e, { ...iu(t).forwardedProps, ...i, ref: n });
          let {
              parallax: a = {},
              styleAppear: o = {},
              styleTransform: s = {},
              presence: c = {},
              loop: l = {},
              forwardedProps: u,
              targetOpacityValue: d,
              withPerspective: f,
              inSmartComponent: p = !1,
            } = iu(t),
            m = dc(n),
            { values: h, style: g } = Wl(
              c,
              m,
              p,
              Ge(d) ? t.style : { ...t.style, opacity: void 0 },
              t[me]
            ),
            { values: _, style: v } = Bl(a, m, t.style?.visibility),
            { values: y, style: b } = nu(s, m),
            { values: x, style: S } = Ql(o, m),
            { values: C, style: w } = Rl(l, m),
            E = A.useMemo(() => {
              let e = new Ne(d ?? 1);
              return {
                scale: [x.scale, C.scale, h.scale, y.scale],
                opacity: [x.opacity, C.opacity, h.opacity, e, y.opacity],
                x: [x.x, C.x, h.x, y.x],
                y: [x.y, C.y, _.y, h.y, y.y],
                rotate: [x.rotate, C.rotate, h.rotate, y.rotate],
                rotateX: [x.rotateX, C.rotateX, h.rotateX, y.rotateX],
                rotateY: [x.rotateY, C.rotateY, h.rotateY, y.rotateY],
                skewX: [x.skewX, C.skewX, h.skewX, y.skewX],
                skewY: [x.skewY, C.skewY, h.skewY, y.skewY],
                transformPerspective: [y.transformPerspective, x.transformPerspective],
              };
            }, [d, y, _, x, C, h]);
          ou(t.style, E);
          let D = se(E.scale, _S),
            O = se(E.opacity, _S),
            k = se(E.x, gS),
            ee = se(E.y, gS),
            j = se(E.rotate, gS),
            M = se(E.rotateX, gS),
            te = se(E.rotateY, gS),
            N = se(E.skewX, gS),
            P = se(E.skewY, gS),
            ne = se(E.transformPerspective, gS),
            { drag: re, dragConstraints: ie } = u;
          As(re && au(ie) ? ie : void 0);
          let ae = {
            opacity: O,
            scale: D,
            x: k,
            y: ee,
            rotate: j,
            rotateX: M,
            rotateY: te,
            skewX: N,
            skewY: P,
          };
          Ge(f) && (ae.transformPerspective = ne);
          let oe = su(t.animate) ? t.animate : void 0,
            ce = su(t.initial) ? t.initial : void 0,
            le = su(t.exit) ? t.exit : void 0,
            ue = p && !c.presenceInitial ? { initial: ce, animate: oe, exit: le } : {},
            de = r ? { __withFX: !0 } : {};
          return /* @__PURE__ */ T(e, {
            ...u,
            ...ue,
            ...de,
            style: { ...t.style, ...v, ...b, ...w, ...ae, ...S, ...g },
            values: h,
            ref: m,
          });
        })),
      (bS = /* @__PURE__ */ O({})),
      (xS = /* @__PURE__ */ A.createContext({})),
      (SS = /* @__PURE__ */ A.forwardRef(function (
        { width: e, height: t, y: n, children: r, ...i },
        a
      ) {
        let o = A.useMemo(() => ({ width: e, height: t, y: n }), [e, t, n]),
          s = Tl(a);
        return /* @__PURE__ */ T(xS.Provider, { value: o, children: s(r, i) });
      })),
      (CS = (e) =>
        A.forwardRef((t, n) => {
          let r = uu(t);
          return /* @__PURE__ */ T(e, { ...r, ref: n });
        })),
      (wS = {}),
      (TS = () => wS),
      (ES = (e) => {
        wS = e;
      }),
      (DS = !1),
      (OS = class extends v {
        state = { error: void 0 };
        static getDerivedStateFromError(e) {
          return { error: e };
        }
        componentDidCatch(e, t) {
          if (!du(e)) return;
          let n = t?.componentStack;
          console.error(
            `Caught an error in SynchronousSuspenseErrorBoundary:

`,
            e,
            `

Component stack:
`,
            n,
            `

This error indicates a state update wasn’t wrapped with \`startTransition\`. Some of the UI might flash as a result. ` +
              $e(
                `If you are the author of this website, update external components and check recently added custom code or code overrides.`
              )
          );
          let r = e instanceof Error && typeof e.stack == `string` ? e.stack : void 0;
          Ln(`published_site_load_recoverable_error`, {
            message: String(e),
            stack: r,
            componentStack: r ? void 0 : n,
          });
        }
        render() {
          let e = this.state.error;
          if (e === void 0) return this.props.children;
          if (!du(e)) throw e;
          return ((DS = !0), this.props.children);
        }
      }),
      (kS = M === void 0 ? null : new Promise(() => {})),
      (AS = /* @__PURE__ */ T(fu, {})),
      (jS = /* @__PURE__ */ (() => {
        let e = O(!1);
        return ((e.displayName = `DisableSuspenseSuspenseThatPreservesDomContext`), e);
      })()),
      (MS = /* @__PURE__ */ T(mu, {})),
      (NS = class extends v {
        state = { hasError: !1 };
        static getDerivedStateFromError() {
          return { hasError: !0 };
        }
        componentDidCatch(e, t) {
          (gu(this.props.getErrorMessage(), t?.componentStack), hu(e, t));
        }
        render() {
          let { children: e, fallback: t = MS } = this.props,
            { hasError: n } = this.state;
          return n ? t : e;
        }
      }),
      (PS = class extends v {
        state = { hasError: !1 };
        componentDidCatch(e, t) {
          let n = t?.componentStack;
          (console.error(
            `Error in component (see previous log). This component has been hidden. Please check any custom code or code overrides to fix.`,
            n
          ),
            this.setState({ hasError: !0 }),
            hu(e, t));
        }
        render() {
          let { children: e } = this.props,
            { hasError: t } = this.state;
          return t ? null : e;
        }
      }),
      (FS = /* @__PURE__ */ A.createContext(void 0)),
      (IS = `code-crash:`),
      (LS = /* @__PURE__ */ CS(
        /* @__PURE__ */ A.forwardRef(function (
          {
            children: e,
            layoutId: t,
            as: n,
            scopeId: r,
            nodeId: i,
            isAuthoredByUser: a,
            isModuleExternal: o,
            inComponentSlot: s,
            rendersWithMotion: c,
            __withFX: l,
            ...u
          },
          d
        ) {
          let f = bo(() => (t ? `${t}-container` : void 0)),
            p = _s(n),
            m = ju(
              A.Children.map(e, (e) =>
                A.isValidElement(e) ? A.cloneElement(e, { layoutId: t ?? e.props.layoutId }) : e
              ),
              r,
              i,
              a,
              o,
              s
            );
          return /* @__PURE__ */ T(p, {
            layoutId: f,
            ...u,
            ref: d,
            children: /* @__PURE__ */ T(wb.Provider, {
              value: !0,
              children: /* @__PURE__ */ T(Iv.Provider, {
                value: i ?? null,
                children: /* @__PURE__ */ T(yo, {
                  enabled: !1,
                  children: /* @__PURE__ */ T(Me, {
                    id: t ?? ``,
                    inherit: u.layout ? !0 : `id`,
                    children: m,
                  }),
                }),
              }),
            }),
          });
        })
      )),
      (RS = /* @__PURE__ */ A.forwardRef(function (e, t) {
        let {
            as: n,
            children: r,
            scopeId: i,
            nodeId: a,
            isAuthoredByUser: o,
            rendersWithMotion: s,
            isModuleExternal: c,
            inComponentSlot: l,
            ...u
          } = e,
          d = ju(r, i, a, o, c, l),
          f = e.as ?? `div`;
        if (e.rendersWithMotion) {
          let n = _s(f);
          return /* @__PURE__ */ T(Iv.Provider, {
            value: a ?? null,
            children: /* @__PURE__ */ T(n, { ...u, ref: t, style: e.style, children: d }),
          });
        }
        {
          let n = f,
            { layoutId: r, layoutDependency: i, ...o } = u;
          return /* @__PURE__ */ T(Iv.Provider, {
            value: a ?? null,
            children: /* @__PURE__ */ T(n, { ...o, ref: t, style: e.style, children: d }),
          });
        }
      })),
      (BS = /* @__PURE__ */ new Set()),
      (VS = /* @__PURE__ */ O({ onRegisterCursors: () => () => {}, registerCursors: () => {} })),
      (HS = `framer-cursor-none`),
      (US = `framer-pointer-events-none`),
      (WS = /* @__PURE__ */ d(function ({ children: e }) {
        let t = bo(() => {
            let e = /* @__PURE__ */ new Set(),
              t = {},
              n = /* @__PURE__ */ new Map();
            return {
              onRegisterCursors: (n) => (n(t), e.add(n), () => e.delete(n)),
              registerCursors: (r, i) => {
                (n.set(i, Object.keys(r)), (t = Lu(n, t, r)));
                for (let n of e) n(t);
                return () => {
                  n.delete(i);
                };
              },
            };
          }),
          n = oe();
        return /* @__PURE__ */ C(VS.Provider, {
          value: t,
          children: [e, !n && /* @__PURE__ */ T(JS, {})],
        });
      })),
      (GS = /* @__PURE__ */ vb(
        WS,
        [
          `.${HS}, .${HS} * { cursor: none !important; }`,
          `.${US}, .${US} * { pointer-events: none !important; }`,
        ],
        `framer-lib-cursors-host`
      )),
      (KS = { position: `fixed`, top: 0, left: 0, zIndex: 13, pointerEvents: `none` }),
      (qS = `data-framer-portal-id`),
      (JS = /* @__PURE__ */ d(function () {
        let { onRegisterCursors: e } = x(VS),
          n = Iu(!1),
          r = ze(0),
          i = ze(0),
          a = ze(0),
          o = h(null),
          s = h({ cursors: {}, cursorHash: void 0 }),
          c = ks();
        (j(() => {
          if (!n) return;
          let e = 0,
            t = 0;
          function l() {
            (r.set(e), i.set(t), Ae(a, 1, { type: `tween`, duration: 0.2 }));
          }
          let u = () => {
            if (We(s.current.cursors)) return;
            let n = Vu(e, t);
            n !== s.current.cursorHash && ((s.current.cursorHash = n), I.update(() => c()));
          };
          function d(n) {
            n.pointerType === `touch`
              ? Se(u)
              : (I.read(u, !0), (e = n.clientX), (t = n.clientY), I.update(l));
          }
          function f(e) {
            if (e.target === o.current || !o.current) return;
            let t = new PointerEvent(e.type, {
              bubbles: !0,
              cancelable: e.cancelable,
              pointerType: e.pointerType,
              pointerId: e.pointerId,
              composed: e.composed,
              isPrimary: e.isPrimary,
              buttons: e.buttons,
              button: e.button,
            });
            I.update(() => {
              o.current?.dispatchEvent(t);
            });
          }
          return (
            H.addEventListener(`pointermove`, d),
            document.addEventListener(`pointerdown`, f),
            document.addEventListener(`pointerup`, f),
            I.read(u, !0),
            () => {
              (H.removeEventListener(`pointermove`, d),
                document.removeEventListener(`pointerdown`, f),
                document.removeEventListener(`pointerup`, f),
                Se(u));
            }
          );
        }, [a, r, i, c, n]),
          j(() => {
            if (!n) return;
            function e() {
              Ae(a, 0, { type: `tween`, duration: 0.2 });
            }
            return (
              document.addEventListener(`mouseleave`, e),
              H.addEventListener(`blur`, e),
              () => {
                (document.removeEventListener(`mouseleave`, e), H.removeEventListener(`blur`, e));
              }
            );
          }, [a, n]),
          t(() => {
            function t(e) {
              ((s.current.cursors = e),
                (s.current.cursorHash = We(e) ? null : Vu(r.get(), i.get())),
                c());
            }
            let n = e(t);
            return () => {
              (n(), document.body.classList.toggle(HS, !1));
            };
          }, [r, i, e, c]));
        let { cursors: l, cursorHash: u } = s.current,
          d = u ? l[u] : null,
          f = Ru(d);
        t(() => {
          n && document.body.classList.toggle(HS, f);
        }, [f, n]);
        let p = d?.component,
          m = d?.transition ?? { duration: 0 },
          g = m.duration === void 0 ? m : { ...m, duration: m.duration * 1e3 },
          _ = ae(r, g),
          v = ae(i, g),
          b = se(() => _.get() + (d?.offset?.x ?? 0)),
          C = se(() => v.get() + (d?.offset?.y ?? 0)),
          w = d?.alignment,
          E = d?.placement,
          D = S((e, t) => `translate(${Bu(E, w)}) ${t}`, [w, E]);
        return !n || !d || !p
          ? null
          : /* @__PURE__ */ T(y, {
              children: /* @__PURE__ */ T(p, {
                transformTemplate: D,
                style: { ...KS, x: b, y: C, opacity: a },
                globalTapTarget: !0,
                variant: d?.variant,
                ref: o,
                className: US,
              }),
            });
      })),
      (YS = `webPageId`),
      (XS = class {
        collectedLinks = /* @__PURE__ */ new Map();
        nestingInfo = /* @__PURE__ */ new Map();
        clear() {
          (this.collectedLinks.clear(), this.nestingInfo.clear());
        }
        getLinks() {
          let e = /* @__PURE__ */ new Map();
          for (let [t, n] of this.nestingInfo) {
            let r = this.collectedLinks.get(t);
            B(r, `Outer link not found: ${t}`);
            let i = Array.from(n).map((e) => {
              let t = this.collectedLinks.get(e);
              return (B(t, `Inner link not found: ${e}`), t);
            });
            e.set(r, i);
          }
          return e;
        }
        collectNestedLink(e, t) {
          if ((mt && !sr()) || !e.nodeId || !t.nodeId) return;
          (this.collectedLinks.set(Wu(e), e), this.collectedLinks.set(Wu(t), t));
          let n = this.nestingInfo.get(Wu(e)) ?? /* @__PURE__ */ new Set();
          (n.add(Wu(t)), this.nestingInfo.set(Wu(e), n));
        }
      }),
      (ZS = /* @__PURE__ */ new XS()),
      (QS = `element`),
      ($S = `collection`),
      (eC = `collectionItemId`),
      (tC = `pathVariables`),
      (nC = `framer/page-link,`),
      (rC = /* @__PURE__ */ O(void 0)),
      (iC = /* @__PURE__ */ A.forwardRef(function ({ Component: e, ...t }, n) {
        return e ? /* @__PURE__ */ T(e, { ...t, ref: n }) : null;
      })),
      (aC = class extends v {
        state = { error: void 0 };
        message = `Made UI non-interactive due to an error.`;
        messageFatal = `Fatal error.`;
        static getDerivedStateFromError(e) {
          return { error: e };
        }
        componentDidCatch(e) {
          if (
            ((M.__framer_hadFatalError = !0),
            `cause` in e && (e = e.cause),
            console.error($e(ht ? this.message : this.messageFatal, e)),
            Math.random() > 0.5)
          )
            return;
          let t = e instanceof Error && typeof e.stack == `string` ? e.stack : null;
          Ln(`published_site_load_error`, { message: String(e), stack: t });
        }
        render() {
          let e = this.state.error;
          if (!e) return this.props.children;
          let t = `cause` in e ? e.cause : e,
            n = /-->/gu,
            r = (ht && document.getElementById(`main`)?.innerHTML) || ``;
          return /* @__PURE__ */ T(`div`, {
            style: { display: `contents` },
            suppressHydrationWarning: !0,
            dangerouslySetInnerHTML: {
              __html:
                `<!-- DOM replaced by GracefullyDegradingErrorBoundary due to "${t.message.replace(n, `--!>`)}". ${$e()}: --><!-- Stack: ${e.stack?.replace(n, `--!>`)} -->` +
                r,
            },
          });
        }
      }),
      (sC = /:([a-z]\w*)/gi),
      (cC = /* @__PURE__ */ O(void 0)),
      (lC = /* @__PURE__ */ new Map()),
      (uC = 500),
      (dC = 500),
      (pC = !1),
      (mC = 500),
      (hC = 0.9),
      (gC = 1.7),
      (_C = 4),
      (vC = 1 / 0),
      (yC = /* @__PURE__ */ new WeakMap()),
      (bC = /* @__PURE__ */ new Set()),
      (xC = /* @__PURE__ */ new Map()),
      (SC = !yv || typeof IntersectionObserver > `u` ? null : /* @__PURE__ */ Od()),
      (CC = /* @__PURE__ */ ud(
        /* @__PURE__ */ E(function (
          {
            children: e,
            href: t,
            openInNewTab: n,
            smoothScroll: r,
            clickTrackingId: i,
            relValues: a,
            preserveParams: s,
            nodeId: c,
            scopeId: l,
            motionChild: u,
            ...d
          },
          f
        ) {
          let p = yn(),
            m = xn(),
            h = md(),
            { activeLocale: g, locales: _ } = Er(),
            v = Fd(),
            y = kr(),
            b = Gu(),
            x = Id({ nodeId: c, clickTrackingId: i, router: p, href: t, activeLocale: g }),
            S = o(() => {
              if (!t) return {};
              let e = Uu(t) ? t : Qu(t);
              if (!e) return {};
              if (L(e))
                return Kd(
                  e,
                  p,
                  m,
                  {
                    openInNewTab: n,
                    trackLinkClick: x,
                    rel: a?.join(` `),
                    preserveParams: s,
                    smoothScroll: r,
                  },
                  y,
                  g?.id,
                  _,
                  h
                );
              let { unresolvedPathSlugs: i, unresolvedHashSlugs: o } = e,
                c = v(i, o, g);
              if (Ze(c)) throw c;
              let {
                  routeId: l,
                  href: u,
                  elementId: d,
                  pathVariables: f,
                  locale: b,
                } = dd(p, m, e, g, c, h),
                S = Ad(n, !0),
                C = S === `_blank`,
                w = Gd(u, C, p.siteCanonicalURL),
                T = { pathVariables: f, locale: b },
                E = Bd(u, w, (e) =>
                  Rd(
                    p,
                    l,
                    () =>
                      y(l, T, {
                        priority: `user-blocking`,
                        yieldBeforePreload: !1,
                        shouldLoadRouteData: !C,
                      }),
                    d,
                    f,
                    r,
                    e
                  )
                );
              return {
                href: u,
                target: S,
                onClick: zd(u, x, E),
                "data-framer-page-link-current": (m && hd(m, e, h)) || void 0,
                navigate: E,
                preload: () =>
                  y(l, T, {
                    priority: `background`,
                    yieldBeforePreload: !0,
                    shouldLoadRouteData: !C,
                  }),
                _routeId: l,
                _pathVariables: f,
                _locale: b,
                _navigationUrl: w,
              };
            }, [t, p, g, h, n, m, r, x, a, _, s, v, y]),
            C = dc(w(e) && `ref` in e ? e.ref : void 0),
            {
              navigate: T,
              preload: E,
              _routeId: D,
              _pathVariables: O,
              _locale: k,
              _navigationUrl: ee,
              ...A
            } = S;
          fc(
            C,
            (e) => {
              if (e !== null && D && E && ee && !b)
                return SC?.(e, E, `${D}:${k?.id}:${JSON.stringify(O)}`, ee);
            },
            [E, D, O, k, ee, b]
          );
          let j = !!T;
          return ed(
            Tl(f).cloneAsArray(e, (e) => qd(e, { ...d, ...Yd(A, u, j) }, C)),
            l,
            c,
            t,
            S,
            C
          );
        })
      )),
      (wC = `framer`),
      (TC = 3),
      (EC = 30),
      (DC = 1e4),
      (OC = `__framer`),
      (kC = `3`),
      (AC = [
        `website`,
        `company`,
        `message`,
        `subject`,
        `title`,
        `description`,
        `feedback`,
        `notes`,
        `details`,
        `remarks`,
        `comments`,
      ]),
      (jC = /* @__PURE__ */ Date.now()),
      (MC = {
        name: 0,
        value: 1,
        setAttribute: 2,
        valueProperty: 3,
        isInputEventTrusted: 4,
        inputChangeTimeSinceModuleLoad: 5,
        wasFilledBeforeHydration: 6,
      }),
      (NC = {
        fieldData: 0,
        fieldCount: 1,
        fieldFilledCount: 2,
        hpVersion: 3,
        siteId: 4,
        timeToSubmissionSinceModuleLoad: 5,
      }),
      (PC = () => ((Date.now() - jC) / 1e3).toFixed(2)),
      (FC = ({ inputStateRef: e }) => {
        let { inputRef: t, originalName: n } = e;
        return (
          A.useLayoutEffect(() => {
            let n = t.current;
            if (!n) return;
            let r = e.methodsUsed;
            n.value && (r.wasFilledBeforeHydration = !0);
          }, [t, e]),
          A.useEffect(() => {
            let n = t.current;
            if (!n) return;
            let r = e.methodsUsed,
              i = Element.prototype.setAttribute,
              a = i.bind(n);
            n.setAttribute = function (e, t) {
              (e === `value` && ((r.setAttribute = !0), (r.inputChangeTimeSinceModuleLoad = PC())),
                a(e, t));
            };
            let o = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, `value`);
            o &&
              Object.defineProperty(n, "value", {
                configurable: !0,
                enumerable: !0,
                get: function () {
                  return o.get?.call(this) ?? ``;
                },
                set: function (e) {
                  ((r.valueProperty = !0),
                    (r.inputChangeTimeSinceModuleLoad = PC()),
                    o.set?.call(this, e));
                },
              });
            let s = (e) => {
              ((r.isInputEventTrusted = e.isTrusted), (r.inputChangeTimeSinceModuleLoad = PC()));
            };
            return (
              n.addEventListener(`input`, s),
              () => {
                ((n.setAttribute = i.bind(n)),
                  o && Object.defineProperty(n, "value", o),
                  n.removeEventListener(`input`, s));
              }
            );
          }, [t, e]),
          /* @__PURE__ */ T(`input`, {
            ref: t,
            type: `text`,
            name: n,
            suppressHydrationWarning: !0,
            tabIndex: -1,
            autoComplete: `one-time-code`,
            "aria-hidden": `true`,
            style: { position: `absolute`, transform: `scale(0)` },
            defaultValue: ``,
            "data-1p-ignore": !0,
            "data-lpignore": `true`,
            "data-form-type": `other`,
            "data-bwignore": !0,
          })
        );
      }),
      (IC = { state: `pending` }),
      (LC = { state: `success` }),
      (RC = { state: `incomplete` }),
      (zC = { state: `complete` }),
      (BC = { state: `error` }),
      (VC = /* @__PURE__ */ A.createContext(void 0)),
      (HC = /* @__PURE__ */ A.forwardRef(function (
        {
          action: e,
          children: t,
          redirectUrl: n,
          onSuccess: r,
          onError: i,
          onLoading: a,
          submitTrackingId: o,
          nodeId: s,
          ...c
        },
        u
      ) {
        let d = A.useRef(null),
          f = ie(u, d),
          {
            states: p,
            convertHoneypotFieldsForSubmission: m,
            replaceHoneypotWithMetadata: h,
          } = af(),
          g = yn(),
          _ = xn(),
          v = md(),
          y = Jn(),
          [b, S] = A.useReducer(lf, RC),
          { activeLocale: w, locales: E } = Er(),
          D = x(VC),
          O = A.useRef({ onSuccess: r, onError: i, onLoading: a });
        O.current = { onSuccess: r, onError: i, onLoading: a };
        let k = A.useRef(!1);
        async function ee(e) {
          if (L(e)) {
            let t = fd(g, e, v, E);
            if (!t) {
              ff(e, d);
              return;
            }
            let { routeId: n, elementId: r, pathVariables: i } = t;
            g.navigate?.(n, r, i);
            return;
          }
          B(
            Uu(e),
            () => `Expected link to be either a LinkToWebPage or a string: ${JSON.stringify(e)}`
          );
          let t = await Nd(e.unresolvedPathSlugs, e.unresolvedHashSlugs, w, y),
            { routeId: n, elementId: r, pathVariables: i } = dd(g, _, e, w, t, v);
          g.navigate?.(n, r, i);
        }
        let j = (e) => {
          (e.preventDefault(), M(e.currentTarget));
        };
        async function M(t) {
          if (!e || !D || k.current) return;
          ((k.current = !0), m());
          let r = new FormData(t),
            i = ef(t);
          (await fv({ priority: `user-visible`, continueAfter: `paint` }),
            h(r),
            l(() => S({ type: `submit` })),
            rf(r, H.document));
          for (let [e, t] of r) t instanceof File && r.delete(e);
          try {
            (O.current.onLoading?.(),
              sf({ router: g, nodeId: s, submitTrackingId: o, activeLocale: w }),
              await mf(e, r, i, D),
              l(() => S({ type: `success` })),
              O.current.onSuccess?.(),
              n && (await ee(n)));
          } catch (e) {
            (l(() => S({ type: `error` })), O.current.onError?.(), console.error(e));
          }
          k.current = !1;
        }
        let te = (e) => {
            let { target: t, currentTarget: n, key: r } = e;
            t instanceof HTMLTextAreaElement ||
              (r === `Enter` && n.checkValidity() && (e.preventDefault(), j(e)));
          },
          N = async (e) => {
            let t = e.currentTarget;
            (await fv({ priority: `background`, continueAfter: `paint` }),
              l(() => S({ type: pf(t) ? `incomplete` : `complete` })));
          };
        Hi(d, (e) => void M(e));
        let ne = A.useMemo(() => t(b), [t, b]);
        return /* @__PURE__ */ C(P.form, {
          ...c,
          method: `post`,
          "data-framer-form": ``,
          onSubmit: uf(b) ? j : df,
          onKeyDown: te,
          onChange: N,
          ref: f,
          children: [
            ne,
            /* @__PURE__ */ T(of, { states: p }),
            /* @__PURE__ */ T(`script`, { dangerouslySetInnerHTML: { __html: Vi() } }),
            /* @__PURE__ */ C(`noscript`, {
              children: [
                /* @__PURE__ */ T(`style`, {
                  children: `[data-framer-form] input[name=framer-noscript] { position: absolute; transform: scale(0); }`,
                }),
                /* @__PURE__ */ T(`input`, {
                  required: !0,
                  pattern: `(?!)`,
                  name: `framer-noscript`,
                  tabIndex: -1,
                  "aria-label": `Enable JavaScript to submit this form`,
                  title: `Enable JavaScript to submit this form`,
                }),
                /* @__PURE__ */ T(`p`, { children: `Enable JavaScript to submit this form.` }),
              ],
            }),
          ],
        });
      })),
      (UC = `__framer_force_showing_editorbar_since`),
      (WC = class extends v {
        state = { error: void 0 };
        static getDerivedStateFromError(e) {
          return { error: e };
        }
        render() {
          return this.state.error ? null : this.props.children;
        }
      }),
      (GC = () => {
        try {
          return !!localStorage[UC];
        } catch {
          return !1;
        }
      }),
      (KC = () => !GC()),
      (qC = /* @__PURE__ */ (() => {
        let e = O(void 0);
        return ((e.displayName = `TriggerStateContext`), e);
      })()),
      (JC = null),
      (YC = null),
      _t(Sf),
      (XC = (e, t, n, r, i, a) => {
        let o = x(VC),
          s = h(),
          c = Jn(),
          l = h(!0);
        return (
          j(() => {
            function u() {
              (!JC || !YC) && Sf();
              let s = n ? new URL(n, H.location.href) : H.location,
                u = {
                  version: 2,
                  abTestId: e?.abTestId,
                  framerSiteId: o ?? null,
                  webPageId: e?.abTestingVariantId ?? t,
                  routePath: e?.path || `/`,
                  collectionItemId: null,
                  framerLocale: i?.code || null,
                  referrer: null,
                  url: s.href,
                  hostname: s.hostname,
                  pathname: s.pathname,
                  search: s.search || null,
                  hash: s.hash || null,
                  timezone: JC,
                  locale: YC,
                },
                d = l.current && a !== void 0 ? a : void 0;
              return e?.collectionId && r
                ? (async () => {
                    let t = d ?? null;
                    if (d === void 0) {
                      let n = e.collectionId && c?.get(e.collectionId),
                        [a] = Object.values(r);
                      if (n && L(a)) {
                        let e = n.getRecordIdBySlug(a, i || void 0);
                        t = (Ze(e) ? await e : e) ?? null;
                      }
                    }
                    return { ...u, collectionItemId: t };
                  })()
                : u;
            }
            (async () => {
              let e = (s.current = u()),
                t = e instanceof Promise ? await e : e;
              ((s.current = t),
                l.current ? (l.current = !1) : Ln(`published_site_pageview`, t, `eager`));
            })();
            let d = async (e) => {
              if (e.persisted) {
                let e = (s.current = u()),
                  t = e instanceof Promise ? await e : e;
                ((s.current = t), Ln(`published_site_pageview`, t, `eager`));
              }
            };
            return (
              M.addEventListener(`pageshow`, d),
              () => {
                M.removeEventListener(`pageshow`, d);
              }
            );
          }, [e, t, n, r, i, o, c, a]),
          s
        );
      }),
      (ZC = 0),
      (QC = 500),
      ($C = 200),
      (ew = `main`),
      (tw = `framerGeneratedPage`),
      (nw = `<!-- Start of headStart -->`),
      (rw = `<!-- End of headStart -->`),
      (iw = `<!-- Start of headEnd -->`),
      (aw = `<!-- End of headEnd -->`),
      (ow = `<!-- Start of bodyStart -->`),
      (sw = `<!-- End of bodyStart -->`),
      (cw = `<!-- Start of bodyEnd -->`),
      (lw = `<!-- End of bodyEnd -->`),
      (uw = /* @__PURE__ */ A.createContext(void 0)),
      (dw = { status: `loading`, data: void 0 }),
      (fw = 5e3),
      (pw = () => {}),
      (mw = class e {
        static cacheKey = `framer-fetch-client-cache`;
        responseValues = /* @__PURE__ */ new Map();
        #e = /* @__PURE__ */ new Map();
        #t = /* @__PURE__ */ new Set();
        #n = /* @__PURE__ */ new Map();
        #r = /* @__PURE__ */ new Map();
        #i = /* @__PURE__ */ new Map();
        #a = /* @__PURE__ */ new Map();
        unmount() {
          for (let [e, t] of this.#a) (clearInterval(t), this.#a.delete(e));
        }
        stopQueryRefetching(e) {
          let t = hp(e),
            n = this.#a.get(t);
          n && (clearInterval(n), this.#a.delete(t));
        }
        startQueryRefetching(e) {
          let t = hp(e),
            n = this.#a.get(t),
            r = this.#n.get(t);
          if (n || !r) return;
          let i = Math.min(yp(r), 2 ** 31 - 1),
            a = H.setInterval(() => {
              if (document.visibilityState === `hidden`) return;
              let n = this.#r.get(t);
              r && n && this.fetchWithCache({ ...e, cacheDuration: r });
            }, i);
          this.#a.set(t, a);
        }
        hydrateCache() {
          try {
            let t = localStorage.getItem(e.cacheKey);
            if (!t) return;
            let n = JSON.parse(t);
            if (typeof n != `object`) throw Error(`Invalid cache data`);
            for (let e in n) {
              let t = n[e];
              if (!Array.isArray(t) || t.length !== 3) throw Error(`Invalid cache data`);
              let [r, i, a] = t;
              bp(r, i) ||
                (this.#r.set(e, r),
                this.#n.set(e, i),
                this.responseValues.set(e, { status: `success`, data: a }));
            }
          } catch {
            try {
              localStorage.removeItem(e.cacheKey);
            } catch {}
          }
        }
        setResponseValue(e, t) {
          (this.responseValues.set(e, t), this.persistCache());
          let n = this.#e.get(e);
          if (n) for (let e of n) e();
        }
        persistCache = xl(() => {
          let t = {};
          for (let [e, n] of this.responseValues) {
            if (!n || n.status !== `success`) continue;
            let r = this.#n.get(e);
            if (!r || r === 0) continue;
            let i = this.#r.get(e);
            i && ((i && bp(i, r)) || (t[e] = [i, r, n.data]));
          }
          try {
            localStorage.setItem(e.cacheKey, JSON.stringify(t));
          } catch {}
        }, 500);
        async prefetch(e) {
          if (!ir() || !qu(e.url, !1)) return;
          let t = hp(e);
          (this.#t.add(t), await this.fetchWithCache(e));
          let n = this.getValue(t);
          if (!n || n.status === `loading`) throw Error(`Unexpected result status for prefetch`);
          let r = this.#e.get(t);
          for (let e of r ?? []) e();
          let i = vp(n, e);
          return (e.resultOutputType === `image` && L(i) && (await fp(i).catch(pw)), i);
        }
        async fetchWithCache(e) {
          if (!ir()) return;
          let t = hp(e),
            n = this.#i.get(t);
          if (n) return n;
          let r = this.#r.get(t),
            i = r && bp(r, e.cacheDuration);
          if (this.responseValues.has(t) && !i) return;
          this.responseValues.get(t) || this.setResponseValue(t, dw);
          let a = (async () => {
            try {
              let n = await fetch(e.url, { method: `GET`, credentials: e.credentials });
              if (!n.ok) {
                this.setResponseValue(t, {
                  status: `error`,
                  error: /* @__PURE__ */ Error(`Invalid Response Status`),
                  data: void 0,
                });
                return;
              }
              let r = await n.json();
              (this.setResponseValue(t, { status: `success`, data: r }),
                this.#r.set(t, Date.now()));
            } catch (e) {
              this.setResponseValue(t, { status: `error`, error: e, data: void 0 });
            }
          })();
          return (
            this.#i.set(t, a),
            a.finally(() => {
              this.#i.delete(t);
            }),
            a
          );
        }
        getValue(e, t = !1) {
          if (!t || this.#t.has(e)) return this.responseValues.get(e);
        }
        subscribe(e, t, n = !1) {
          let { url: r, cacheDuration: i } = e;
          if (!qu(r, !1)) return pw;
          let a = hp(e),
            o = this.#n.get(a);
          ((!o || i < o) && this.#n.set(a, i),
            n || (this.startQueryRefetching(e), this.fetchWithCache(e)));
          let s = this.#e.get(a) ?? /* @__PURE__ */ new Set();
          return (
            s.add(t),
            this.#e.set(a, s),
            () => {
              let n = this.#e.get(a);
              n && (n.delete(t), n.size === 0 && (this.#e.delete(a), this.stopQueryRefetching(e)));
            }
          );
        }
      }),
      (hw = /* @__PURE__ */ O(void 0)),
      (gw = /* @__PURE__ */ O(!0)),
      (_w = ({ children: e, client: t }) => {
        let [n] = p(() => t ?? new mw()),
          [r, i] = p(!0);
        return (
          j(
            () => (
              n.hydrateCache(),
              l(() => {
                i(!1);
              }),
              () => n.unmount()
            ),
            [n]
          ),
          /* @__PURE__ */ T(gw.Provider, {
            value: r,
            children: /* @__PURE__ */ T(hw.Provider, { value: n, children: e }),
          })
        );
      }),
      (vw = /* @__PURE__ */ (() => {
        let e = O(void 0);
        return ((e.displayName = `ServerDatabaseClientContext`), e);
      })()),
      (ke.WillChange = class extends Pe {
        add(e) {
          e !== `backgroundColor` && super.add(e);
        }
      }),
      (yw = /* @__PURE__ */ ud(
        /* @__PURE__ */ E(function ({ links: e, children: t, ...n }, r) {
          return Tl(r)(t(Cp((t) => e.map(t), [e])), n);
        })
      )),
      (bw = { priority: void 0, canYield: !0 }),
      (xw = {
        cast(e, t) {
          switch (t.type) {
            case `array`:
              return Up(e, t);
            case `boolean`:
              return Gp(e);
            case `color`:
              return Jp(e);
            case `date`:
              return Xp(e);
            case `enum`:
              return Qp(e);
            case `file`:
              return em(e);
            case `link`:
              return nm(e);
            case `number`:
              return im(e);
            case `object`:
              return sm(e, t);
            case `responsiveimage`:
              return lm(e);
            case `richtext`:
              return dm(e);
            case `string`:
              return hm(e);
            case `vectorsetitem`:
              return pm(e);
            case `unknown`:
              return e;
            default:
              V(t, `Unsupported cast`);
          }
        },
        parse(e) {
          return He(e)
            ? { type: `boolean`, value: e }
            : Je(e)
              ? { type: `date`, value: e.toISOString() }
              : R(e)
                ? { type: `number`, value: e }
                : L(e)
                  ? { type: `string`, value: e }
                  : Ue(e)
                    ? { type: `array`, value: e.map(xw.parse) }
                    : null;
        },
        equal(e, t, n) {
          return e?.type === t?.type && _m(e, t, n) === 0;
        },
        lessThan(e, t, n) {
          return e?.type === t?.type && _m(e, t, n) < 0;
        },
        lessThanOrEqual(e, t, n) {
          return e?.type === t?.type && _m(e, t, n) <= 0;
        },
        greaterThan(e, t, n) {
          return e?.type === t?.type && _m(e, t, n) > 0;
        },
        greaterThanOrEqual(e, t, n) {
          return e?.type === t?.type && _m(e, t, n) >= 0;
        },
        in(e, t, n) {
          return t?.type === `array` && t.value.some((t) => xw.equal(t, e, n));
        },
        indexOf(e, t, n) {
          return e?.type === `array` ? e.value.findIndex((e) => xw.equal(e, t, n)) : -1;
        },
        contains(e, t, n) {
          let r = gm(e),
            i = gm(t);
          return Ke(r) || Ke(i)
            ? !1
            : (n.type === 0 && ((r = r.toLowerCase()), (i = i.toLowerCase())), r.includes(i));
        },
        startsWith(e, t, n) {
          let r = gm(e),
            i = gm(t);
          return Ke(r) || Ke(i)
            ? !1
            : (n.type === 0 && ((r = r.toLowerCase()), (i = i.toLowerCase())), r.startsWith(i));
        },
        endsWith(e, t, n) {
          let r = gm(e),
            i = gm(t);
          return Ke(r) || Ke(i)
            ? !1
            : (n.type === 0 && ((r = r.toLowerCase()), (i = i.toLowerCase())), r.endsWith(i));
        },
        length(e) {
          return e?.type === `array` ? e.value.length : 0;
        },
        stringify(e) {
          if (e === null) return `null`;
          switch (e.type) {
            case `array`:
              return `[${e.value.map(xw.stringify).join(`, `)}]`;
            case `boolean`:
            case `number`:
              return String(e.value);
            case `string`:
              return `'${e.value}'`;
            case `enum`:
              return `'${e.value}' /* Enum */`;
            case `color`:
              return `'${e.value}' /* Color */`;
            case `date`:
              return `'${e.value}' /* Date */`;
            case `richtext`:
              return `RichText`;
            case `vectorsetitem`:
              return `VectorSetItem`;
            case `responsiveimage`:
              return `ResponsiveImage`;
            case `file`:
              return `File`;
            case `link`:
              return L(e.value) ? `'${e.value}' /* Link */` : `Link`;
            case `object`:
              return `Object`;
            default:
              V(e);
          }
        },
      }),
      (Sw = { type: `unknown`, isNullable: !0 }),
      (Cw = class {
        collection;
        locale;
        schema;
        indexes = [];
        constructor(e, t) {
          ((this.collection = e), (this.locale = t));
          let n = pl(e);
          B(n, `Collection does not have properties`);
          let r = { id: { type: `string`, isNullable: !1 } },
            i = Object.entries(n);
          for (let [e, t] of i) {
            if (!t) continue;
            let n = t.type;
            (B(n !== `array`, `Array properties are not supported`),
              B(n !== `object`, `Object properties are not supported`),
              (r[e] = { type: n, isNullable: !0 }));
          }
          this.schema = r;
        }
        getDatabaseItem(e, t) {
          let n = {},
            r = Number(t);
          for (let t in this.schema) {
            let i = e[t];
            if (qe(i)) continue;
            let a = this.schema[t];
            Ge(a) ||
              (B(a.type !== `unknown`, `Invalid definition type`),
              (n[t] =
                a.type === `richtext`
                  ? { type: a.type, value: { itemIndex: r, key: t } }
                  : { type: a.type, value: i }));
          }
          return { pointer: t, data: n };
        }
        async resolveRichText(e) {
          let { itemIndex: t, key: n } = e,
            r = (await vm(this.collection, this.locale))[t]?.[n];
          return O_.is(r) ? r.readMaybeAsync() : r;
        }
        async scanItems(e) {
          let t = await vm(this.collection, this.locale),
            n = [];
          for (let r = 0; r < t.length; r++) {
            let i = kp(e);
            i && (await i);
            let a = t[r];
            B(a, `Can't find collection item`);
            let o = String(r);
            n.push(this.getDatabaseItem(a, o));
          }
          return n;
        }
        async resolveItems(e, t) {
          let n = await vm(this.collection, this.locale),
            r = [];
          for (let i of e) {
            let e = kp(t);
            e && (await e);
            let a = n[Number(i)];
            (B(a, `Can't find collection item`), r.push(this.getDatabaseItem(a, i)));
          }
          return r;
        }
        compareItems(e, t) {
          return Number(e.pointer) - Number(t.pointer);
        }
      }),
      (ww = /* @__PURE__ */ new Map()),
      (Tw = /* @__PURE__ */ new WeakMap()),
      (Ew = `$r_`),
      (Dw = /* @__PURE__ */ new Map()),
      (Ow = class {
        collections;
        priority;
        constructor(e, t, n) {
          ((this.collections = jm(e, t)), (this.priority = Tm(n)));
        }
        *resolveArrayValue(e) {
          return yield* Pp(e.value.map((e) => this.resolveValue(e)));
        }
        *resolveObjectValue(e) {
          let t = {};
          for (let n in e.value) {
            let r = e.value[n];
            t[n] = this.resolveValue(r);
          }
          return yield* Np(t);
        }
        richTextCache = /* @__PURE__ */ new WeakMap();
        loadRichTextValue(e) {
          let t = e.value;
          B(Om(t), `Rich text pointer must be wrapped`);
          let n = this.collections.get(t.collectionId);
          B(n, `Can't find collection for rich text pointer`);
          let r = this.richTextCache.get(n) ?? /* @__PURE__ */ new Map();
          this.richTextCache.set(n, r);
          let i = r.get(t.pointer);
          if (i) return i;
          let a = n.resolveRichText(t.pointer);
          return (r.set(t.pointer, a), a);
        }
        preloadRichTextValue(e) {
          this.loadRichTextValue(e);
        }
        *resolveRichTextValue(e) {
          let t = this.loadRichTextValue(e);
          return Xe(t) ? yield t : t;
        }
        vectorSetItemCache = /* @__PURE__ */ new WeakMap();
        loadVectorSetItemValue(e) {
          let t = e.value;
          B(Am(t), `Vector set item pointer must be wrapped`);
          let n = this.collections.get(t.collectionId);
          (B(n, `Can't find collection for vector set item pointer`),
            B(n.resolveVectorSetItem, `Can't resolve vector set item pointer`));
          let r = this.vectorSetItemCache.get(n) ?? /* @__PURE__ */ new Map();
          this.vectorSetItemCache.set(n, r);
          let i = r.get(t.pointer);
          if (i) return i;
          let a = n.resolveVectorSetItem(t.pointer);
          return (r.set(t.pointer, a), a);
        }
        preloadVectorSetItemValue(e) {
          this.loadVectorSetItemValue(e);
        }
        *resolveVectorSetItemValue(e) {
          let t = this.loadVectorSetItemValue(e);
          return Xe(t) ? yield t : t;
        }
        *resolveValue(e) {
          switch (e?.type) {
            case `array`:
              return yield* this.resolveArrayValue(e);
            case `object`:
              return yield* this.resolveObjectValue(e);
            case `richtext`:
              return yield* this.resolveRichTextValue(e);
            case `vectorsetitem`:
              return yield* this.resolveVectorSetItemValue(e);
          }
          return e?.value ?? null;
        }
      }),
      (kw = `index`),
      (Aw = class extends Set {
        merge(e) {
          for (let t of e) this.add(t);
        }
        equals(e) {
          if (this === e) return !0;
          if (this.size !== e.size) return !1;
          for (let t of this) if (!e.has(t)) return !1;
          return !0;
        }
        subsetOf(e) {
          if (this === e) return !0;
          if (this.size > e.size) return !1;
          for (let t of this) if (!e.has(t)) return !1;
          return !0;
        }
        getHash() {
          let e = [];
          for (let t of this) e.push(t.id);
          return (e.sort((e, t) => e - t), J(this.name, ...e));
        }
      }),
      (jw = class {
        id;
        name;
        data;
        indexes = new Nw();
        fields = new Z();
        fieldByName = /* @__PURE__ */ new Map();
        constructor(e, t, n) {
          ((this.id = e), (this.name = t), (this.data = n));
        }
        addNamedField(e, t) {
          (this.fields.add(t), this.fieldByName.set(e, t));
        }
        getFieldByName(e) {
          return this.fieldByName.get(e);
        }
      }),
      (Mw = class {
        id;
        data;
        collection;
        lookupNodes;
        constraint;
        ordering;
        resolvedFields = new Z();
        constructor(e, t, n, r, i, a) {
          ((this.id = e),
            (this.data = t),
            (this.collection = n),
            (this.lookupNodes = r),
            (this.constraint = i),
            (this.ordering = a));
          for (let e in t.schema) {
            let t = n.getFieldByName(e);
            t && this.resolvedFields.add(t);
          }
        }
      }),
      (Nw = class extends Aw {
        name = `Indexes`;
      }),
      (Pw = class {
        id;
        name;
        definition;
        collection;
        constructor(e, t, n, r) {
          ((this.id = e), (this.name = t), (this.definition = n), (this.collection = r));
        }
        isProvidedByScan() {
          let e = this.collection?.data.scannedFields;
          return !e || (this.name !== void 0 && this.name in e);
        }
        getValue(e) {
          B(this.name, `Can only get value of field with a name`);
          let t = e.data[this.name];
          return t ? this.wrapPointers(t) : null;
        }
        wrapPointers(e) {
          switch (e?.type) {
            case `array`:
              return { type: `array`, value: e.value.map((e) => this.wrapPointers(e)) };
            case `object`: {
              let t = {};
              for (let n in e.value) t[n] = this.wrapPointers(e.value[n]);
              return { type: `object`, value: t };
            }
            case `richtext`:
              return (
                B(this.collection, `Rich text field must have a collection`),
                { type: `richtext`, value: Dm(this.collection.data, e.value) }
              );
            case `vectorsetitem`:
              return (
                B(this.collection, `Vector set item field must have a collection`),
                { type: `vectorsetitem`, value: km(this.collection.data, e.value) }
              );
          }
          return e;
        }
      }),
      (Z = class extends Aw {
        name = `Fields`;
      }),
      (Fw = class {
        field;
        direction;
        constructor(e, t = `asc`) {
          ((this.field = e), (this.direction = t));
        }
        getHash() {
          return J(`OrderingField`, this.field.id, this.direction);
        }
      }),
      (Iw = class {
        fields = [];
        constructor(e) {
          e && this.merge(e);
        }
        get length() {
          return this.fields.length;
        }
        getHash() {
          return J(`Ordering`, ...this.fields);
        }
        push(e) {
          this.fields.push(e);
        }
        merge(e) {
          this.fields.push(...e.fields);
        }
        equals(e) {
          return this === e || (this.length === e.length && this.getHash() === e.getHash());
        }
        providedByFields(e) {
          for (let { field: t } of this.fields) if (!e.has(t) && t.name !== `index`) return !1;
          return !0;
        }
      }),
      (Lw = class {
        ordering;
        resolvedFields;
        constructor(e, t) {
          ((this.ordering = e), (this.resolvedFields = t));
        }
        getHash() {
          return J(`RequiredProps`, this.ordering, this.resolvedFields);
        }
        get isMinimal() {
          return this.ordering.length === 0 && this.resolvedFields.size === 0;
        }
        canProvide(e) {
          return this.canProvideOrdering(e) && this.canProvideResolvedFields(e);
        }
        canProvideOrdering(e) {
          return this.ordering.length === 0 || e.canProvideOrdering(this.ordering);
        }
        canProvideResolvedFields(e) {
          return this.resolvedFields.size === 0 || e.canProvideResolvedFields(this.resolvedFields);
        }
      }),
      (Rw = class e {
        parent;
        node;
        takeNode() {
          let e = this.node;
          return (B(e, `Node is missing`), (this.node = void 0), e);
        }
        setNode(e) {
          (B(!this.node, `Node already set`), (this.node = e));
        }
        ordering;
        setOrdering(e) {
          this.ordering = e;
        }
        fields = [];
        fieldsByName = /* @__PURE__ */ new Map();
        constructor(e) {
          this.parent = e;
        }
        push() {
          return new e(this);
        }
        replace() {
          return new e(this.parent);
        }
        addField(e) {
          this.fields.push(e);
          let t = this.fieldsByName.get(e.name);
          t ? t.push(e) : this.fieldsByName.set(e.name, [e]);
        }
        addFieldsFromScope(e) {
          for (let t of e.fields) this.fields.push(t);
          for (let [t, n] of e.fieldsByName) {
            let e = this.fieldsByName.get(t);
            e ? e.push(...n) : this.fieldsByName.set(t, n.slice());
          }
        }
        resolveField(e, t) {
          let n = this.fieldsByName.get(e);
          if (n) {
            let e;
            for (let r of n)
              if (!(t && r.collectionName !== t)) {
                if (e) throw Error(`Ambiguous fields`);
                e = r;
              }
            if (e) return e;
          }
          return this.parent?.resolveField(e, t);
        }
        has(e) {
          return this.fieldsByName.get(e.name)?.includes(e) ? !0 : (this.parent?.has(e) ?? !1);
        }
        getRequiredOrdering() {
          return this.ordering ?? new Iw();
        }
        getRequiredResolvedFields() {
          let e = new Z();
          for (let { field: t } of this.fields) t.collection && e.add(t);
          return e;
        }
        getRequiredProps() {
          return new Lw(this.getRequiredOrdering(), this.getRequiredResolvedFields());
        }
        getNamedFields() {
          let e = {};
          for (let { name: t, field: n } of this.fields) e[t] = n;
          return e;
        }
        getSingleField() {
          B(this.fields.length === 1, `Scope must contain exactly one field`);
          let e = this.fields[0];
          return (B(e, `Field must exist`), e.field);
        }
      }),
      (zw = 1e3),
      (Q = class e {
        network;
        constructor(e) {
          this.network = e;
        }
        static estimate(t, n) {
          let r = Fm(),
            i = Im(),
            a = t * r + n / i;
          return new e(a);
        }
        static max(t, n) {
          let r = Math.max(t.network, n.network);
          return new e(r);
        }
        static compare(e, t) {
          return e.network < t.network ? -1 : +(e.network > t.network);
        }
        add(e) {
          return ((this.network += e.network), this);
        }
        toString() {
          return `${this.network}ms`;
        }
      }),
      (Bw = class {
        pointers = /* @__PURE__ */ new Map();
        values = /* @__PURE__ */ new Map();
        getKey() {
          let e = [];
          for (let [t, n] of this.pointers) e.push(`${t.id}-${n}`);
          return e.sort().join(`-`);
        }
        addValue(e, t) {
          this.values.set(e, t);
        }
        getValue(e) {
          return this.values.get(e) ?? null;
        }
        mergeValues(e) {
          for (let [t, n] of e.values) this.addValue(t, n);
        }
        addPointer(e, t) {
          this.pointers.set(e, t);
        }
        getPointer(e) {
          return this.pointers.get(e);
        }
        mergePointers(e) {
          for (let [t, n] of e.pointers) this.addPointer(t, n);
        }
        merge(e) {
          (this.mergeValues(e), this.mergePointers(e));
        }
      }),
      (Vw = class e {
        fields;
        tuples;
        constructor(e, t = []) {
          ((this.fields = e), (this.tuples = t));
        }
        push(e) {
          this.tuples.push(e);
        }
        filter(t) {
          let n = this.tuples.filter(t);
          return new e(this.fields, n);
        }
        map(t, n) {
          let r = this.tuples.map(n);
          return new e(t, r);
        }
        sort(t) {
          let n = Array.from(this.tuples).sort(t);
          return new e(this.fields, n);
        }
        slice(t, n) {
          let r = this.tuples.slice(t, n);
          return new e(this.fields, r);
        }
        union(t) {
          let n = new Z();
          for (let e of this.fields) t.fields.has(e) && n.add(e);
          let r = /* @__PURE__ */ new Set(),
            i = new e(n);
          for (let e of this.tuples) {
            let t = e.getKey();
            (r.add(t), i.push(e));
          }
          for (let e of t.tuples) {
            let t = e.getKey();
            r.has(t) || i.push(e);
          }
          return i;
        }
        intersection(t) {
          let n = new Z();
          for (let e of this.fields) t.fields.has(e) && n.add(e);
          let r = /* @__PURE__ */ new Set(),
            i = new e(n);
          for (let e of this.tuples) {
            let t = e.getKey();
            r.add(t);
          }
          for (let e of t.tuples) {
            let t = e.getKey();
            r.has(t) && i.push(e);
          }
          return i;
        }
      }),
      (Hw = class {
        isSynchronous;
        constructor(e) {
          this.isSynchronous = e;
        }
      }),
      (Uw = class extends Hw {
        group;
        getGroup() {
          return (B(this.group, `Node must be in a group`), this.group);
        }
        setGroup(e) {
          (B(!this.group, `Node is already in a group`), (this.group = e));
        }
        evaluateSync() {
          return Ap(this.evaluate(void 0));
        }
        evaluateAsync(e) {
          return jp(this.evaluate(void 0), void 0, e);
        }
      }),
      (Ww = class {
        input;
        field;
        constructor(e, t) {
          ((this.input = e), (this.field = t));
        }
        getHash() {
          return J(`ProjectionField`, this.input, this.field.id);
        }
      }),
      (Gw = class e extends Uw {
        input;
        projections;
        passthrough;
        inputGroup;
        constructor(e, t, n) {
          let r = e.isSynchronous;
          for (let e of t) r &&= e.input.isSynchronous;
          (super(r),
            (this.input = e),
            (this.projections = t),
            (this.passthrough = n),
            (this.inputGroup = e.getGroup()));
        }
        getHash() {
          return J(`RelationalProject`, this.inputGroup.id, ...this.projections, this.passthrough);
        }
        getOutputFields() {
          let e = new Z();
          e.merge(this.passthrough);
          for (let t of this.projections) e.add(t.field);
          return e;
        }
        canProvideOrdering(e) {
          let t = new Z();
          for (let e of this.projections) t.add(e.field);
          for (let { field: n } of e.fields) if (t.has(n)) return !1;
          return !0;
        }
        canProvideResolvedFields() {
          return !0;
        }
        getInputRequiredProps(e) {
          let t = new Z(e.resolvedFields);
          for (let e of this.projections) (t.merge(e.input.referencedFields), t.delete(e.field));
          return new Lw(e.ordering, t);
        }
        optimize(e, t) {
          let n = this.getInputRequiredProps(t),
            r = e.optimizeGroup(this.inputGroup, n),
            i = new Q(0);
          for (let t of this.projections) {
            let n = t.input.optimize(e);
            i = Q.max(i, n);
          }
          return new Q(0).add(Q.max(r, i));
        }
        getOptimized(t) {
          let n = this.getInputRequiredProps(t),
            r = this.inputGroup.getOptimized(n),
            i = this.projections.map((e) => new Ww(e.input.getOptimized(), e.field));
          return new e(r, i, this.passthrough);
        }
        *evaluate(e) {
          let t = this.getOutputFields(),
            n = yield* this.input.evaluate(e),
            r = yield* Pp(
              n.tuples.map((t) =>
                Pp(
                  this.projections.map((n) => Np({ field: n.field, value: n.input.evaluate(e, t) }))
                )
              )
            );
          return n.map(t, (e, t) => {
            let n = new Bw();
            n.mergePointers(e);
            for (let t of this.passthrough) {
              let r = e.getValue(t);
              n.addValue(t, r);
            }
            let i = r[t];
            B(i, `Projections must exist`);
            for (let { field: e, value: t } of i) n.addValue(e, t);
            return n;
          });
        }
      }),
      (Kw = { type: 0 }),
      (qw = class extends Hw {
        referencedFields;
        referencedOuterFields;
        isSynchronous;
        constructor(e, t, n) {
          (super(n),
            (this.referencedFields = e),
            (this.referencedOuterFields = t),
            (this.isSynchronous = n));
        }
        evaluateSync() {
          return Ap(this.evaluate(void 0, void 0));
        }
        evaluateAsync() {
          return jp(this.evaluate(void 0, void 0));
        }
      }),
      (Jw = { type: 0 }),
      (Yw = class {
        when;
        then;
        constructor(e, t) {
          ((this.when = e), (this.then = t));
        }
        getHash() {
          return J(`CaseCondition`, this.when, this.then);
        }
      }),
      (Xw = class e extends qw {
        input;
        conditions;
        otherwise;
        definition = { type: `unknown`, isNullable: !0 };
        constructor(e, t, n) {
          let r = new Z(),
            i = new Z(),
            a = !0;
          e &&
            (r.merge(e.referencedFields),
            i.merge(e.referencedOuterFields),
            (a &&= e.isSynchronous));
          for (let { when: e, then: n } of t)
            (r.merge(e.referencedFields),
              i.merge(e.referencedOuterFields),
              (a &&= e.isSynchronous),
              r.merge(n.referencedFields),
              i.merge(n.referencedOuterFields),
              (a &&= n.isSynchronous));
          (n &&
            (r.merge(n.referencedFields),
            i.merge(n.referencedOuterFields),
            (a &&= n.isSynchronous)),
            super(r, i, a),
            (this.input = e),
            (this.conditions = t),
            (this.otherwise = n));
        }
        getHash() {
          return J(`ScalarCase`, this.input, ...this.conditions, this.otherwise);
        }
        optimize(e) {
          this.input?.optimize(e);
          for (let t of this.conditions) (t.when.optimize(e), t.then.optimize(e));
          return (this.otherwise?.optimize(e), new Q(0));
        }
        getOptimized() {
          let t = this.input?.getOptimized(),
            n = this.conditions.map((e) => new Yw(e.when.getOptimized(), e.then.getOptimized())),
            r = this.otherwise?.getOptimized();
          return new e(t, n, r);
        }
        *evaluate(e, t) {
          let {
            input: n,
            conditions: r,
            otherwise: i,
          } = yield* Np({
            input: this.input?.evaluate(e, t) ?? null,
            conditions: Pp(
              this.conditions.map((n) =>
                Np({ when: n.when.evaluate(e, t), then: n.then.evaluate(e, t) })
              )
            ),
            otherwise: this.otherwise?.evaluate(e, t) ?? null,
          });
          if (this.input) {
            for (let { when: e, then: t } of r) if (xw.equal(n, e, Jw)) return t;
          } else for (let { when: e, then: t } of r) if (Kp(e)) return t;
          return i;
        }
      }),
      (Zw = class {
        normalizer;
        query;
        locale;
        collectionId = 0;
        indexId = 0;
        fieldId = 0;
        subqueries = [];
        constructor(e, t, n) {
          ((this.normalizer = e), (this.query = t), (this.locale = n));
        }
        build() {
          let e = new Rw();
          return this.buildQuery(e, this.query);
        }
        buildQuery(e, t) {
          let n = { type: `Select`, ...t };
          return this.buildSelect(e, n);
        }
        buildSelect(e, t) {
          let n = this.buildFrom(e, t.from),
            r = n.getRequiredOrdering();
          if (t.where) {
            let e = n.takeNode(),
              r = this.buildExpression(n, t.where),
              i = this.normalizer.newRelationalFilter(e, r);
            n.setNode(i);
          }
          let i = [],
            a = new Z(),
            o;
          if (t.orderBy) {
            o = new Iw();
            for (let e of t.orderBy)
              if (e.type === `Identifier`) {
                let t = n.resolveField(e.name, e.collection);
                if (Ge(t)) continue;
                a.add(t.field);
                let r = new Fw(t.field, e.direction);
                o.push(r);
              } else {
                let t = this.buildExpression(n, e),
                  r = new Pw(Pm(this.fieldId++), void 0, t.definition, void 0),
                  a = new Ww(t, r);
                i.push(a);
                let s = new Fw(r, e.direction);
                o.push(s);
              }
            o.merge(r);
          } else o = r;
          let s = this.buildSelectList(n, t.select, a, i);
          if ((s.setOrdering(o), t.offset)) {
            let n = s.takeNode(),
              r = this.buildExpression(e, t.offset),
              i = this.normalizer.newRelationalOffset(n, r, o);
            s.setNode(i);
          }
          if (t.limit) {
            let n = s.takeNode(),
              r = this.buildExpression(e, t.limit),
              i = this.normalizer.newRelationalLimit(n, r, o);
            s.setNode(i);
          }
          return s;
        }
        buildSelectList(e, t, n, r) {
          let i = e.push(),
            a = new Z(n),
            o = [...r];
          for (let n of t)
            if (n.type === `Identifier`) {
              let t = e.resolveField(n.name, n.collection);
              if (Ge(t)) continue;
              (a.add(t.field), i.addField({ ...t, name: n.alias ?? t.name }));
            } else {
              let t = this.buildExpression(e, n);
              B(n.alias, `Subqueries should have an alias`);
              let r = Pm(this.fieldId++),
                a = n.alias,
                s = new Pw(r, a, t.definition, void 0),
                c = new Ww(t, s);
              (o.push(c), i.addField({ field: s, name: a }));
            }
          let s = e.takeNode(),
            c = this.normalizer.newRelationalProject(s, o, a);
          return (i.setNode(c), i);
        }
        buildFrom(e, t) {
          switch (t.type) {
            case `Collection`:
              return this.buildCollection(e, t);
            case `LeftJoin`:
              return this.buildJoin(e, t);
            default:
              V(t, `Unsupported from type`);
          }
        }
        buildCollection(e, t) {
          let n = e.push(),
            r = Sm(t.data, this.locale),
            i = t.alias,
            a = new jw(Mm(this.collectionId++), i, r);
          for (let [e, t] of Object.entries(r.schema)) {
            let r = new Pw(Pm(this.fieldId++), e, t, a);
            (n.addField({ field: r, name: e, collectionName: i }), a.addNamedField(e, r));
          }
          {
            let e = new Pw(Pm(this.fieldId++), kw, { type: `number`, isNullable: !1 }, a);
            n.addField({ field: e, name: kw, collectionName: i });
            let t = new Iw(),
              r = new Fw(e);
            (t.push(r), n.setOrdering(t));
          }
          for (let e of r.indexes) {
            let t = [];
            for (let r of e.fields) {
              let e = this.buildExpression(n, r);
              t.push(e);
            }
            let r;
            e.where && (r = this.buildExpression(n, e.where));
            let i = new Iw(),
              o = new Mw(Nm(this.indexId++), e, a, t, r, i);
            a.indexes.add(o);
          }
          let o = this.normalizer.newRelationalScan(a);
          return (n.setNode(o), n);
        }
        buildJoin(e, t) {
          let n = this.buildFrom(e, t.left),
            r = this.buildFrom(e, t.right),
            i = new Iw(),
            a = n.getRequiredOrdering();
          i.merge(a);
          let o = r.getRequiredOrdering();
          i.merge(o);
          let s = e.push();
          (s.addFieldsFromScope(n), s.addFieldsFromScope(r), s.setOrdering(i));
          let c = this.buildExpression(s, t.constraint),
            l = n.takeNode(),
            u = r.takeNode(),
            d;
          switch (t.type) {
            case `LeftJoin`:
              d = this.normalizer.newRelationalLeftJoin(l, u, c);
              break;
            default:
              V(t.type, `Unsupported join type`);
          }
          return (s.setNode(d), s);
        }
        buildExpression(e, t) {
          switch (t.type) {
            case `Identifier`:
              return this.buildIdentifier(e, t);
            case `LiteralValue`:
              return this.buildLiteralValue(t);
            case `FunctionCall`:
              return this.buildFunctionCall(e, t);
            case `Case`:
              return this.buildCase(e, t);
            case `UnaryOperation`:
              return this.buildUnaryOperation(e, t);
            case `BinaryOperation`:
              return this.buildBinaryOperation(e, t);
            case `TypeCast`:
              return this.buildTypeCast(e, t);
            case `Select`:
              throw Error(`Subqueries are only supported inside subquery function calls`);
            default:
              V(t, `Unsupported expression`);
          }
        }
        buildIdentifier(e, t) {
          let n = e.resolveField(t.name, t.collection);
          if (n) {
            let e = !1;
            for (let t of this.subqueries)
              e
                ? t.referencedOuterFields.add(n.field)
                : ((e = t.inScope.has(n)), e && t.referencedFields.add(n.field));
            return this.normalizer.newScalarVariable(n.field, e);
          }
          return this.normalizer.newScalarConstant(Sw, null);
        }
        buildLiteralValue(e) {
          let t = xw.parse(e.value);
          return this.normalizer.newScalarConstant(Sw, t);
        }
        buildFunctionCall(e, t) {
          let n = (n) => {
              let r = t.arguments[n];
              return (B(r, `Missing argument`), this.buildExpression(e, r));
            },
            r = t.functionName;
          switch (r) {
            case `CONTAINS`: {
              let e = n(0),
                t = n(1);
              return this.normalizer.newScalarContains(e, t);
            }
            case `STARTS_WITH`: {
              let e = n(0),
                t = n(1);
              return this.normalizer.newScalarStartsWith(e, t);
            }
            case `ENDS_WITH`: {
              let e = n(0),
                t = n(1);
              return this.normalizer.newScalarEndsWith(e, t);
            }
            case `LENGTH`: {
              let e = n(0);
              return this.normalizer.newScalarLength(e);
            }
            case `INDEX_OF`: {
              let e = n(0),
                t = n(1);
              return this.normalizer.newScalarIndexOf(e, t);
            }
            case `ARRAY`: {
              let n = t.arguments[0];
              return (
                B(n, `Missing argument`),
                B(n.type === `Select`, `Subqueries require a select expression`),
                this.buildSubqueryArray(e, n)
              );
            }
            case `FLAT_ARRAY`: {
              let n = t.arguments[0];
              return (
                B(n, `Missing argument`),
                B(n.type === `Select`, `Subqueries require a select expression`),
                this.buildSubqueryFlatArray(e, n)
              );
            }
            case `INTERSECT`: {
              let e = n(0),
                t = n(1);
              return this.normalizer.newScalarIntersection(e, t);
            }
            default:
              V(r, `Unsupported function name`);
          }
        }
        buildSubqueryArray(e, t) {
          try {
            let n = new Qw(e);
            this.subqueries.push(n);
            let r = this.buildSelect(e, t),
              i = r.takeNode(),
              a = r.getNamedFields(),
              o = r.getRequiredOrdering(),
              s = n.referencedFields,
              c = n.referencedOuterFields;
            return this.normalizer.newScalarArray(i, a, o, s, c);
          } finally {
            this.subqueries.pop();
          }
        }
        buildSubqueryFlatArray(e, t) {
          try {
            let n = new Qw(e);
            this.subqueries.push(n);
            let r = this.buildSelect(e, t),
              i = r.takeNode(),
              a = r.getSingleField(),
              o = r.getRequiredOrdering(),
              s = n.referencedFields,
              c = n.referencedOuterFields;
            return this.normalizer.newScalarFlatArray(i, a, o, s, c);
          } finally {
            this.subqueries.pop();
          }
        }
        buildCase(e, t) {
          let n;
          t.value && (n = this.buildExpression(e, t.value));
          let r = t.conditions.map(
              (t) => new Yw(this.buildExpression(e, t.when), this.buildExpression(e, t.then))
            ),
            i;
          return (
            t.else && (i = this.buildExpression(e, t.else)),
            this.normalizer.newScalarCase(n, r, i)
          );
        }
        buildUnaryOperation(e, t) {
          let n = this.buildExpression(e, t.value);
          switch (t.operator) {
            case `not`:
              return this.normalizer.newScalarNot(n);
            default:
              V(t.operator, `Unsupported unary operator`);
          }
        }
        buildBinaryOperation(e, t) {
          let n = this.buildExpression(e, t.left),
            r = this.buildExpression(e, t.right);
          switch (t.operator) {
            case `and`:
              return this.normalizer.newScalarAnd(n, r);
            case `or`:
              return this.normalizer.newScalarOr(n, r);
            case `==`:
              return this.normalizer.newScalarEquals(n, r);
            case `!=`:
              return this.normalizer.newScalarNotEquals(n, r);
            case `<`:
              return this.normalizer.newScalarLessThan(n, r);
            case `<=`:
              return this.normalizer.newScalarLessThanOrEqual(n, r);
            case `>`:
              return this.normalizer.newScalarGreaterThan(n, r);
            case `>=`:
              return this.normalizer.newScalarGreaterThanOrEqual(n, r);
            case `in`:
              return this.normalizer.newScalarIn(n, r);
            default:
              V(t.operator, `Unsupported binary operator`);
          }
        }
        buildTypeCast(e, t) {
          let n = this.buildExpression(e, t.value);
          switch (t.dataType) {
            case `BOOLEAN`:
              return this.normalizer.newScalarCast(n, { type: `boolean`, isNullable: !0 });
            case `DATE`:
              return this.normalizer.newScalarCast(n, { type: `date`, isNullable: !0 });
            case `NUMBER`:
              return this.normalizer.newScalarCast(n, { type: `number`, isNullable: !0 });
            case `STRING`:
              return this.normalizer.newScalarCast(n, { type: `string`, isNullable: !0 });
            default:
              throw Error(`Unsupported data type`);
          }
        }
      }),
      (Qw = class {
        inScope;
        referencedFields = new Z();
        referencedOuterFields = new Z();
        constructor(e) {
          this.inScope = e;
        }
      }),
      ($w = class e extends Uw {
        input;
        predicate;
        inputGroup;
        constructor(e, t) {
          (super(e.isSynchronous && t.isSynchronous),
            (this.input = e),
            (this.predicate = t),
            (this.inputGroup = e.getGroup()));
        }
        getHash() {
          return J(`RelationalFilter`, this.inputGroup.id, this.predicate);
        }
        getOutputFields() {
          return this.inputGroup.relational.outputFields;
        }
        canProvideOrdering() {
          return !0;
        }
        canProvideResolvedFields() {
          return !0;
        }
        getInputRequiredProps(e) {
          let t = new Z(e.resolvedFields);
          return (t.merge(this.predicate.referencedFields), new Lw(e.ordering, t));
        }
        optimize(e, t) {
          let n = this.getInputRequiredProps(t),
            r = e.optimizeGroup(this.inputGroup, n),
            i = this.predicate.optimize(e);
          return new Q(0).add(Q.max(r, i));
        }
        getOptimized(t) {
          let n = this.getInputRequiredProps(t),
            r = this.inputGroup.getOptimized(n),
            i = this.predicate.getOptimized();
          return new e(r, i);
        }
        *evaluate(e) {
          let t = yield* this.input.evaluate(e),
            n = yield* Pp(t.tuples.map((t) => this.predicate.evaluate(e, t)));
          return t.filter((e, t) => Kp(n[t] ?? null));
        }
      }),
      (eT = class e extends Uw {
        index;
        query;
        constructor(e, t) {
          (super(!1), (this.index = e), (this.query = t));
        }
        getHash() {
          return J(`RelationalIndexLookup`, this.index.id, ...this.query);
        }
        getOutputFields() {
          return this.index.collection.fields;
        }
        canProvideOrdering(e) {
          return e.equals(this.index.ordering);
        }
        canProvideResolvedFields(e) {
          return e.subsetOf(this.index.resolvedFields);
        }
        optimize() {
          let e = this.query.every((e) => e.type === `All`);
          return Q.estimate(1, e ? 100 * zw : 50 * zw);
        }
        getOptimized() {
          return new e(this.index, this.query);
        }
        *evaluate() {
          let e = this.index,
            t = e.collection,
            n = this.getOutputFields(),
            r = yield e.data.lookupItems(this.query, Dp()),
            i = Dp(),
            a = [];
          for (let n of r) {
            let r = kp(i);
            r && (yield r);
            let o = new Bw();
            for (let r of e.resolvedFields) {
              let e = r.getValue(n);
              (o.addPointer(t, n.pointer), o.addValue(r, e));
            }
            a.push(o);
          }
          return new Vw(n, a);
        }
      }),
      (tT = class e extends Uw {
        left;
        right;
        leftGroup;
        rightGroup;
        constructor(e, t) {
          (super(e.isSynchronous && t.isSynchronous),
            (this.left = e),
            (this.right = t),
            (this.leftGroup = e.getGroup()),
            (this.rightGroup = t.getGroup()));
        }
        getHash() {
          return J(`RelationalIntersection`, this.leftGroup.id, this.rightGroup.id);
        }
        getOutputFields() {
          let e = new Z(),
            t = this.leftGroup.relational.outputFields,
            n = this.rightGroup.relational.outputFields;
          for (let r of t) n.has(r) && e.add(r);
          return e;
        }
        canProvideOrdering() {
          return !1;
        }
        canProvideResolvedFields() {
          return !0;
        }
        getChildRequiredProps(e) {
          return new Lw(new Iw(), e.resolvedFields);
        }
        optimize(e, t) {
          let n = this.getChildRequiredProps(t),
            r = e.optimizeGroup(this.leftGroup, n),
            i = this.getChildRequiredProps(t),
            a = e.optimizeGroup(this.rightGroup, i);
          return Q.max(r, a);
        }
        getOptimized(t) {
          let n = this.getChildRequiredProps(t),
            r = this.leftGroup.getOptimized(n),
            i = this.getChildRequiredProps(t),
            a = this.rightGroup.getOptimized(i);
          return new e(r, a);
        }
        *evaluate(e) {
          let { left: t, right: n } = yield* Np({
            left: this.left.evaluate(e),
            right: this.right.evaluate(e),
          });
          return t.intersection(n);
        }
      }),
      (nT = class e extends Uw {
        collection;
        constructor(e) {
          (super(!1), (this.collection = e));
        }
        getHash() {
          return J(`RelationalScan`, this.collection.id);
        }
        getOutputFields() {
          return this.collection.fields;
        }
        canProvideOrdering() {
          return !1;
        }
        getScanFields() {
          return this.collection.data.scannedFields
            ? new Z(Array.from(this.collection.fields).filter((e) => e.isProvidedByScan()))
            : this.collection.fields;
        }
        canProvideResolvedFields(e) {
          return e.subsetOf(this.getScanFields());
        }
        optimize() {
          return Q.estimate(1, 200 * zw);
        }
        getOptimized() {
          return new e(this.collection);
        }
        *evaluate() {
          let e = this.collection,
            t = this.getOutputFields(),
            n = this.getScanFields(),
            r = yield e.data.scanItems(Dp()),
            i = Dp(),
            a = [];
          for (let t of r) {
            let r = kp(i);
            r && (yield r);
            let o = new Bw();
            for (let r of n) {
              let n = r.getValue(t);
              (o.addPointer(e, t.pointer), o.addValue(r, n));
            }
            a.push(o);
          }
          return new Vw(t, a);
        }
      }),
      (rT = class e extends Uw {
        left;
        right;
        leftGroup;
        rightGroup;
        constructor(e, t) {
          (super(e.isSynchronous && t.isSynchronous),
            (this.left = e),
            (this.right = t),
            (this.leftGroup = e.getGroup()),
            (this.rightGroup = t.getGroup()));
        }
        getHash() {
          return J(`RelationalUnion`, this.leftGroup.id, this.rightGroup.id);
        }
        getOutputFields() {
          let e = new Z(),
            t = this.leftGroup.relational.outputFields,
            n = this.rightGroup.relational.outputFields;
          for (let r of t) n.has(r) && e.add(r);
          return e;
        }
        canProvideOrdering() {
          return !1;
        }
        canProvideResolvedFields() {
          return !0;
        }
        getChildRequiredProps(e) {
          return new Lw(new Iw(), e.resolvedFields);
        }
        optimize(e, t) {
          let n = this.getChildRequiredProps(t),
            r = e.optimizeGroup(this.leftGroup, n),
            i = this.getChildRequiredProps(t),
            a = e.optimizeGroup(this.rightGroup, i);
          return Q.max(r, a);
        }
        getOptimized(t) {
          let n = this.getChildRequiredProps(t),
            r = this.leftGroup.getOptimized(n),
            i = this.getChildRequiredProps(t),
            a = this.rightGroup.getOptimized(i);
          return new e(r, a);
        }
        *evaluate(e) {
          let { left: t, right: n } = yield* Np({
            left: this.left.evaluate(e),
            right: this.right.evaluate(e),
          });
          return t.union(n);
        }
      }),
      (iT = class e extends qw {
        left;
        right;
        definition = { type: `boolean`, isNullable: !1 };
        constructor(e, t) {
          let n = new Z();
          (n.merge(e.referencedFields), n.merge(t.referencedFields));
          let r = new Z();
          (r.merge(e.referencedOuterFields), r.merge(t.referencedOuterFields));
          let i = e.isSynchronous && t.isSynchronous;
          (super(n, r, i), (this.left = e), (this.right = t));
        }
        getHash() {
          return J(`ScalarAnd`, this.left, this.right);
        }
        optimize(e) {
          let t = this.left.optimize(e),
            n = this.right.optimize(e);
          return Q.max(t, n);
        }
        getOptimized() {
          let t = this.left.getOptimized(),
            n = this.right.getOptimized();
          return new e(t, n);
        }
        *evaluate(e, t) {
          let { left: n, right: r } = yield* Np({
            left: this.left.evaluate(e, t),
            right: this.right.evaluate(e, t),
          });
          return { type: `boolean`, value: Kp(n) && Kp(r) };
        }
      }),
      (aT = class extends qw {
        definition;
        value;
        constructor(e, t) {
          let n = new Z(),
            r = new Z();
          (super(n, r, !0), (this.definition = e), (this.value = t));
        }
        getHash() {
          return J(`ScalarConstant`, this.definition, this.value);
        }
        optimize() {
          return new Q(0);
        }
        getOptimized() {
          return this;
        }
        *evaluate() {
          return this.value;
        }
      }),
      (oT = { type: 0 }),
      (sT = class e extends qw {
        source;
        target;
        definition = { type: `boolean`, isNullable: !1 };
        constructor(e, t) {
          let n = new Z();
          (n.merge(e.referencedFields), n.merge(t.referencedFields));
          let r = new Z();
          (r.merge(e.referencedOuterFields), r.merge(t.referencedOuterFields));
          let i = e.isSynchronous && t.isSynchronous;
          (super(n, r, i), (this.source = e), (this.target = t));
        }
        getHash() {
          return J(`ScalarContains`, this.source, this.target);
        }
        optimize(e) {
          let t = this.source.optimize(e),
            n = this.target.optimize(e);
          return Q.max(t, n);
        }
        getOptimized() {
          let t = this.source.getOptimized(),
            n = this.target.getOptimized();
          return new e(t, n);
        }
        *evaluate(e, t) {
          let { source: n, target: r } = yield* Np({
            source: this.source.evaluate(e, t),
            target: this.target.evaluate(e, t),
          });
          return { type: `boolean`, value: xw.contains(n, r, oT) };
        }
      }),
      (cT = { type: 0 }),
      (lT = class e extends qw {
        source;
        target;
        definition = { type: `boolean`, isNullable: !1 };
        constructor(e, t) {
          let n = new Z();
          (n.merge(e.referencedFields), n.merge(t.referencedFields));
          let r = new Z();
          (r.merge(e.referencedOuterFields), r.merge(t.referencedOuterFields));
          let i = e.isSynchronous && t.isSynchronous;
          (super(n, r, i), (this.source = e), (this.target = t));
        }
        getHash() {
          return J(`ScalarEndsWith`, this.source, this.target);
        }
        optimize(e) {
          let t = this.source.optimize(e),
            n = this.target.optimize(e);
          return Q.max(t, n);
        }
        getOptimized() {
          let t = this.source.getOptimized(),
            n = this.target.getOptimized();
          return new e(t, n);
        }
        *evaluate(e, t) {
          let { source: n, target: r } = yield* Np({
            source: this.source.evaluate(e, t),
            target: this.target.evaluate(e, t),
          });
          return { type: `boolean`, value: xw.endsWith(n, r, cT) };
        }
      }),
      (uT = class e extends qw {
        left;
        right;
        definition = { type: `boolean`, isNullable: !1 };
        constructor(e, t) {
          let n = new Z();
          (n.merge(e.referencedFields), n.merge(t.referencedFields));
          let r = new Z();
          (r.merge(e.referencedOuterFields), r.merge(t.referencedOuterFields));
          let i = e.isSynchronous && t.isSynchronous;
          (super(n, r, i), (this.left = e), (this.right = t));
        }
        getHash() {
          return J(`ScalarEquals`, this.left, this.right);
        }
        optimize(e) {
          let t = this.left.optimize(e),
            n = this.right.optimize(e);
          return Q.max(t, n);
        }
        getOptimized() {
          let t = this.left.getOptimized(),
            n = this.right.getOptimized();
          return new e(t, n);
        }
        *evaluate(e, t) {
          let { left: n, right: r } = yield* Np({
            left: this.left.evaluate(e, t),
            right: this.right.evaluate(e, t),
          });
          return { type: `boolean`, value: xw.equal(n, r, Kw) };
        }
      }),
      (dT = class e extends qw {
        left;
        right;
        definition = { type: `boolean`, isNullable: !1 };
        constructor(e, t) {
          let n = new Z();
          (n.merge(e.referencedFields), n.merge(t.referencedFields));
          let r = new Z();
          (r.merge(e.referencedOuterFields), r.merge(t.referencedOuterFields));
          let i = e.isSynchronous && t.isSynchronous;
          (super(n, r, i), (this.left = e), (this.right = t));
        }
        getHash() {
          return J(`ScalarGreaterThan`, this.left, this.right);
        }
        optimize(e) {
          let t = this.left.optimize(e),
            n = this.right.optimize(e);
          return Q.max(t, n);
        }
        getOptimized() {
          let t = this.left.getOptimized(),
            n = this.right.getOptimized();
          return new e(t, n);
        }
        *evaluate(e, t) {
          let { left: n, right: r } = yield* Np({
            left: this.left.evaluate(e, t),
            right: this.right.evaluate(e, t),
          });
          return { type: `boolean`, value: xw.greaterThan(n, r, Kw) };
        }
      }),
      (fT = class e extends qw {
        left;
        right;
        definition = { type: `boolean`, isNullable: !1 };
        constructor(e, t) {
          let n = new Z();
          (n.merge(e.referencedFields), n.merge(t.referencedFields));
          let r = new Z();
          (r.merge(e.referencedOuterFields), r.merge(t.referencedOuterFields));
          let i = e.isSynchronous && t.isSynchronous;
          (super(n, r, i), (this.left = e), (this.right = t));
        }
        getHash() {
          return J(`ScalarGreaterThanOrEqual`, this.left, this.right);
        }
        optimize(e) {
          let t = this.left.optimize(e),
            n = this.right.optimize(e);
          return Q.max(t, n);
        }
        getOptimized() {
          let t = this.left.getOptimized(),
            n = this.right.getOptimized();
          return new e(t, n);
        }
        *evaluate(e, t) {
          let { left: n, right: r } = yield* Np({
            left: this.left.evaluate(e, t),
            right: this.right.evaluate(e, t),
          });
          return { type: `boolean`, value: xw.greaterThanOrEqual(n, r, Kw) };
        }
      }),
      (pT = class e extends qw {
        left;
        right;
        definition = { type: `boolean`, isNullable: !1 };
        constructor(e, t) {
          let n = new Z();
          (n.merge(e.referencedFields), n.merge(t.referencedFields));
          let r = new Z();
          (r.merge(e.referencedOuterFields), r.merge(t.referencedOuterFields));
          let i = e.isSynchronous && t.isSynchronous;
          (super(n, r, i), (this.left = e), (this.right = t));
        }
        getHash() {
          return J(`ScalarLessThan`, this.left, this.right);
        }
        optimize(e) {
          let t = this.left.optimize(e),
            n = this.right.optimize(e);
          return Q.max(t, n);
        }
        getOptimized() {
          let t = this.left.getOptimized(),
            n = this.right.getOptimized();
          return new e(t, n);
        }
        *evaluate(e, t) {
          let { left: n, right: r } = yield* Np({
            left: this.left.evaluate(e, t),
            right: this.right.evaluate(e, t),
          });
          return { type: `boolean`, value: xw.lessThan(n, r, Kw) };
        }
      }),
      (mT = class e extends qw {
        left;
        right;
        definition = { type: `boolean`, isNullable: !1 };
        constructor(e, t) {
          let n = new Z();
          (n.merge(e.referencedFields), n.merge(t.referencedFields));
          let r = new Z();
          (r.merge(e.referencedOuterFields), r.merge(t.referencedOuterFields));
          let i = e.isSynchronous && t.isSynchronous;
          (super(n, r, i), (this.left = e), (this.right = t));
        }
        getHash() {
          return J(`ScalarLessThanOrEqual`, this.left, this.right);
        }
        optimize(e) {
          let t = this.left.optimize(e),
            n = this.right.optimize(e);
          return Q.max(t, n);
        }
        getOptimized() {
          let t = this.left.getOptimized(),
            n = this.right.getOptimized();
          return new e(t, n);
        }
        *evaluate(e, t) {
          let { left: n, right: r } = yield* Np({
            left: this.left.evaluate(e, t),
            right: this.right.evaluate(e, t),
          });
          return { type: `boolean`, value: xw.lessThanOrEqual(n, r, Kw) };
        }
      }),
      (hT = class e extends qw {
        left;
        right;
        definition = { type: `boolean`, isNullable: !1 };
        constructor(e, t) {
          let n = new Z();
          (n.merge(e.referencedFields), n.merge(t.referencedFields));
          let r = new Z();
          (r.merge(e.referencedOuterFields), r.merge(t.referencedOuterFields));
          let i = e.isSynchronous && t.isSynchronous;
          (super(n, r, i), (this.left = e), (this.right = t));
        }
        getHash() {
          return J(`ScalarNotEquals`, this.left, this.right);
        }
        optimize(e) {
          let t = this.left.optimize(e),
            n = this.right.optimize(e);
          return Q.max(t, n);
        }
        getOptimized() {
          let t = this.left.getOptimized(),
            n = this.right.getOptimized();
          return new e(t, n);
        }
        *evaluate(e, t) {
          let { left: n, right: r } = yield* Np({
            left: this.left.evaluate(e, t),
            right: this.right.evaluate(e, t),
          });
          return { type: `boolean`, value: !xw.equal(n, r, Kw) };
        }
      }),
      (gT = class e extends qw {
        left;
        right;
        definition = { type: `boolean`, isNullable: !1 };
        constructor(e, t) {
          let n = new Z();
          (n.merge(e.referencedFields), n.merge(t.referencedFields));
          let r = new Z();
          (r.merge(e.referencedOuterFields), r.merge(t.referencedOuterFields));
          let i = e.isSynchronous && t.isSynchronous;
          (super(n, r, i), (this.left = e), (this.right = t));
        }
        getHash() {
          return J(`ScalarOr`, this.left, this.right);
        }
        optimize(e) {
          let t = this.left.optimize(e),
            n = this.right.optimize(e);
          return Q.max(t, n);
        }
        getOptimized() {
          let t = this.left.getOptimized(),
            n = this.right.getOptimized();
          return new e(t, n);
        }
        *evaluate(e, t) {
          let { left: n, right: r } = yield* Np({
            left: this.left.evaluate(e, t),
            right: this.right.evaluate(e, t),
          });
          return { type: `boolean`, value: Kp(n) || Kp(r) };
        }
      }),
      (_T = { type: 0 }),
      (vT = class e extends qw {
        source;
        target;
        definition = { type: `boolean`, isNullable: !1 };
        constructor(e, t) {
          let n = new Z();
          (n.merge(e.referencedFields), n.merge(t.referencedFields));
          let r = new Z();
          (r.merge(e.referencedOuterFields), r.merge(t.referencedOuterFields));
          let i = e.isSynchronous && t.isSynchronous;
          (super(n, r, i), (this.source = e), (this.target = t));
        }
        getHash() {
          return J(`ScalarStartsWith`, this.source, this.target);
        }
        optimize(e) {
          let t = this.source.optimize(e),
            n = this.target.optimize(e);
          return Q.max(t, n);
        }
        getOptimized() {
          let t = this.source.getOptimized(),
            n = this.target.getOptimized();
          return new e(t, n);
        }
        *evaluate(e, t) {
          let { source: n, target: r } = yield* Np({
            source: this.source.evaluate(e, t),
            target: this.target.evaluate(e, t),
          });
          return { type: `boolean`, value: xw.startsWith(n, r, _T) };
        }
      }),
      (yT = class {
        normalizer;
        memo;
        constructor(e) {
          ((this.normalizer = e), (this.memo = e.memo));
        }
        explore(e) {
          let t = e.getGroup();
          if (e instanceof $w) {
            if (e.predicate instanceof iT) {
              let n = new tT(
                this.normalizer.newRelationalFilter(e.input, e.predicate.left),
                this.normalizer.newRelationalFilter(e.input, e.predicate.right)
              );
              this.memo.addRelational(n, t);
            }
            if (e.predicate instanceof gT) {
              let n = new rT(
                this.normalizer.newRelationalFilter(e.input, e.predicate.left),
                this.normalizer.newRelationalFilter(e.input, e.predicate.right)
              );
              this.memo.addRelational(n, t);
            }
          }
          if (e instanceof nT)
            for (let n of e.collection.indexes) {
              if (n.constraint) continue;
              let e = new eT(n, Lm(n.lookupNodes.length));
              this.memo.addRelational(e, t);
            }
          if (e instanceof $w) {
            for (let n of e.inputGroup.nodes)
              if (n instanceof nT)
                for (let r of n.collection.indexes) {
                  if (
                    e.predicate instanceof uT &&
                    e.predicate.left === r.lookupNodes[0] &&
                    e.predicate.right instanceof aT &&
                    r.data.supportedLookupTypes.includes(`Equals`)
                  ) {
                    let n = Lm(r.lookupNodes.length);
                    n[0] = { type: `Equals`, value: e.predicate.right.value };
                    let i = new eT(r, n);
                    this.memo.addRelational(i, t);
                  }
                  if (
                    e.predicate instanceof hT &&
                    e.predicate.left === r.lookupNodes[0] &&
                    e.predicate.right instanceof aT &&
                    r.data.supportedLookupTypes.includes(`NotEquals`)
                  ) {
                    let n = Lm(r.lookupNodes.length);
                    n[0] = { type: `NotEquals`, value: e.predicate.right.value };
                    let i = new eT(r, n);
                    this.memo.addRelational(i, t);
                  }
                  if (
                    e.predicate instanceof pT &&
                    e.predicate.left === r.lookupNodes[0] &&
                    e.predicate.right instanceof aT &&
                    r.data.supportedLookupTypes.includes(`LessThan`)
                  ) {
                    let n = Lm(r.lookupNodes.length);
                    n[0] = { type: `LessThan`, value: e.predicate.right.value, inclusive: !1 };
                    let i = new eT(r, n);
                    this.memo.addRelational(i, t);
                  }
                  if (
                    e.predicate instanceof mT &&
                    e.predicate.left === r.lookupNodes[0] &&
                    e.predicate.right instanceof aT &&
                    r.data.supportedLookupTypes.includes(`LessThan`)
                  ) {
                    let n = Lm(r.lookupNodes.length);
                    n[0] = { type: `LessThan`, value: e.predicate.right.value, inclusive: !0 };
                    let i = new eT(r, n);
                    this.memo.addRelational(i, t);
                  }
                  if (
                    e.predicate instanceof dT &&
                    e.predicate.left === r.lookupNodes[0] &&
                    e.predicate.right instanceof aT &&
                    r.data.supportedLookupTypes.includes(`GreaterThan`)
                  ) {
                    let n = Lm(r.lookupNodes.length);
                    n[0] = { type: `GreaterThan`, value: e.predicate.right.value, inclusive: !1 };
                    let i = new eT(r, n);
                    this.memo.addRelational(i, t);
                  }
                  if (
                    e.predicate instanceof fT &&
                    e.predicate.left === r.lookupNodes[0] &&
                    e.predicate.right instanceof aT &&
                    r.data.supportedLookupTypes.includes(`GreaterThan`)
                  ) {
                    let n = Lm(r.lookupNodes.length);
                    n[0] = { type: `GreaterThan`, value: e.predicate.right.value, inclusive: !0 };
                    let i = new eT(r, n);
                    this.memo.addRelational(i, t);
                  }
                  if (
                    e.predicate instanceof sT &&
                    e.predicate.source === r.lookupNodes[0] &&
                    e.predicate.target instanceof aT &&
                    r.data.supportedLookupTypes.includes(`Contains`)
                  ) {
                    let n = Lm(r.lookupNodes.length);
                    n[0] = { type: `Contains`, value: e.predicate.target.value };
                    let i = new eT(r, n);
                    this.memo.addRelational(i, t);
                  }
                  if (
                    e.predicate instanceof vT &&
                    e.predicate.source === r.lookupNodes[0] &&
                    e.predicate.target instanceof aT &&
                    r.data.supportedLookupTypes.includes(`StartsWith`)
                  ) {
                    let n = Lm(r.lookupNodes.length);
                    n[0] = { type: `StartsWith`, value: e.predicate.target.value };
                    let i = new eT(r, n);
                    this.memo.addRelational(i, t);
                  }
                  if (
                    e.predicate instanceof lT &&
                    e.predicate.source === r.lookupNodes[0] &&
                    e.predicate.target instanceof aT &&
                    r.data.supportedLookupTypes.includes(`EndsWith`)
                  ) {
                    let n = Lm(r.lookupNodes.length);
                    n[0] = { type: `EndsWith`, value: e.predicate.target.value };
                    let i = new eT(r, n);
                    this.memo.addRelational(i, t);
                  }
                }
          }
        }
      }),
      (bT = class {
        id;
        relational;
        nodes = [];
        winners = /* @__PURE__ */ new Map();
        constructor(e, t) {
          ((this.id = e), (this.relational = t));
        }
        addNode(e) {
          (this.nodes.push(e), e.setGroup(this));
        }
        getWinner(e) {
          let t = e.getHash(),
            n = this.winners.get(t);
          if (n) return n;
          let r = new xT();
          return (this.winners.set(t, r), r);
        }
        getOptimized(e) {
          let t = this.getWinner(e);
          B(t.node, `Group not optimized`);
          let n = t.node.getOptimized(e);
          return (n.setGroup(this), n);
        }
      }),
      (xT = class {
        node;
        cost = new Q(1 / 0);
        nodes = [];
        update(e, t) {
          (this.nodes.push(e), Q.compare(t, this.cost) < 0 && ((this.node = e), (this.cost = t)));
        }
      }),
      (ST = class {
        outputFields;
        constructor(e) {
          this.outputFields = e;
        }
        isCompatible(e) {
          return this.outputFields.equals(e.outputFields);
        }
      }),
      (CT = class {
        nodes = /* @__PURE__ */ new Map();
        groups = [];
        addGroup(e) {
          let t = new bT(Rm(this.groups.length), e);
          return (this.groups.push(t), t);
        }
        addRelational(e, t) {
          let n = e.getHash(),
            r = this.nodes.get(n);
          if (r) return r;
          this.nodes.set(n, e);
          let i = new ST(e.getOutputFields());
          return (
            (t ??= this.addGroup(i)),
            t.addNode(e),
            B(i.isCompatible(t.relational), `Group has inconsistent relational props`),
            e
          );
        }
        addScalar(e) {
          let t = e.getHash();
          return this.nodes.get(t) || (this.nodes.set(t, e), e);
        }
      }),
      (wT = class e extends Uw {
        left;
        right;
        constraint;
        leftGroup;
        rightGroup;
        constructor(e, t, n) {
          (super(e.isSynchronous && t.isSynchronous && n.isSynchronous),
            (this.left = e),
            (this.right = t),
            (this.constraint = n),
            (this.leftGroup = e.getGroup()),
            (this.rightGroup = t.getGroup()));
        }
        getHash() {
          return J(`RelationalLeftJoin`, this.leftGroup.id, this.rightGroup.id, this.constraint);
        }
        getOutputFields() {
          let e = new Z();
          return (
            e.merge(this.leftGroup.relational.outputFields),
            e.merge(this.rightGroup.relational.outputFields),
            e
          );
        }
        canProvideOrdering() {
          return !1;
        }
        canProvideResolvedFields() {
          return !0;
        }
        getChildRequiredProps(e, t) {
          let n = new Z(),
            r = e.relational.outputFields;
          for (let e of t.resolvedFields) r.has(e) && n.add(e);
          for (let e of this.constraint.referencedFields) r.has(e) && n.add(e);
          return new Lw(new Iw(), n);
        }
        optimize(e, t) {
          let n = this.getChildRequiredProps(this.leftGroup, t),
            r = e.optimizeGroup(this.leftGroup, n),
            i = this.getChildRequiredProps(this.rightGroup, t),
            a = e.optimizeGroup(this.rightGroup, i),
            o = this.constraint.optimize(e);
          return Q.max(Q.max(r, a), o);
        }
        getOptimized(t) {
          let n = this.getChildRequiredProps(this.leftGroup, t),
            r = this.leftGroup.getOptimized(n),
            i = this.getChildRequiredProps(this.rightGroup, t),
            a = this.rightGroup.getOptimized(i),
            o = this.constraint.getOptimized();
          return new e(r, a, o);
        }
        *evaluateScalarEquals(e, t, n, r, i) {
          let a = /* @__PURE__ */ new Map();
          for (let e of t.tuples) {
            let t = yield* r.evaluate(i, e),
              n = JSON.stringify(t?.value ?? null),
              o = a.get(n) ?? [];
            (o.push(e), a.set(n, o));
          }
          let o = new Vw(this.getOutputFields());
          for (let t of e.tuples) {
            let e = yield* n.evaluate(i, t),
              r = JSON.stringify(e?.value ?? null),
              s = a.get(r) ?? [];
            if (s.length === 0) o.push(t);
            else
              for (let e of s) {
                let n = new Bw();
                (n.merge(t), n.merge(e), o.push(n));
              }
          }
          return o;
        }
        *evaluate(e) {
          let { left: t, right: n } = yield* Np({
            left: this.left.evaluate(e),
            right: this.right.evaluate(e),
          });
          if (this.constraint instanceof uT) {
            if (
              this.constraint.left.referencedFields.subsetOf(
                this.leftGroup.relational.outputFields
              ) &&
              this.constraint.right.referencedFields.subsetOf(
                this.rightGroup.relational.outputFields
              )
            )
              return yield* this.evaluateScalarEquals(
                t,
                n,
                this.constraint.left,
                this.constraint.right,
                e
              );
            if (
              this.constraint.right.referencedFields.subsetOf(
                this.leftGroup.relational.outputFields
              ) &&
              this.constraint.left.referencedFields.subsetOf(
                this.rightGroup.relational.outputFields
              )
            )
              return yield* this.evaluateScalarEquals(
                t,
                n,
                this.constraint.right,
                this.constraint.left,
                e
              );
          }
          let r = new Vw(this.getOutputFields());
          for (let i of t.tuples) {
            let t = !1;
            for (let a of n.tuples) {
              let n = new Bw();
              (n.merge(i),
                n.merge(a),
                Kp(yield* this.constraint.evaluate(e, n)) && (r.push(n), (t = !0)));
            }
            t || r.push(i);
          }
          return r;
        }
      }),
      (TT = class e extends Uw {
        input;
        limit;
        ordering;
        inputGroup;
        constructor(e, t, n) {
          (super(e.isSynchronous && t.isSynchronous),
            (this.input = e),
            (this.limit = t),
            (this.ordering = n),
            (this.inputGroup = e.getGroup()));
        }
        getHash() {
          return J(`RelationalLimit`, this.inputGroup.id, this.limit);
        }
        getOutputFields() {
          return this.inputGroup.relational.outputFields;
        }
        canProvideOrdering(e) {
          return e.equals(this.ordering);
        }
        canProvideResolvedFields(e) {
          return Array.from(e).every((e) => e.isProvidedByScan());
        }
        getInputRequiredProps(e) {
          let t = new Z(e.resolvedFields);
          return (t.merge(this.limit.referencedFields), new Lw(this.ordering, t));
        }
        optimize(e, t) {
          let n = this.getInputRequiredProps(t),
            r = e.optimizeGroup(this.inputGroup, n),
            i = this.limit.optimize(e);
          return new Q(0).add(Q.max(r, i));
        }
        getOptimized(t) {
          let n = this.getInputRequiredProps(t),
            r = this.inputGroup.getOptimized(n),
            i = this.limit.getOptimized();
          return new e(r, i, this.ordering);
        }
        *evaluate(e) {
          let { input: t, limit: n } = yield* Np({
              input: this.input.evaluate(e),
              limit: this.limit.evaluate(e, void 0),
            }),
            r = am(n) ?? 1 / 0;
          return r === 1 / 0 ? t : t.slice(0, r);
        }
      }),
      (ET = class e extends Uw {
        input;
        offset;
        ordering;
        inputGroup;
        constructor(e, t, n) {
          (super(e.isSynchronous && t.isSynchronous),
            (this.input = e),
            (this.offset = t),
            (this.ordering = n),
            (this.inputGroup = e.getGroup()));
        }
        getHash() {
          return J(`RelationalOffset`, this.inputGroup.id, this.offset);
        }
        getOutputFields() {
          return this.inputGroup.relational.outputFields;
        }
        canProvideOrdering(e) {
          return e.equals(this.ordering);
        }
        canProvideResolvedFields() {
          return !0;
        }
        getInputRequiredProps(e) {
          let t = new Z(e.resolvedFields);
          return (t.merge(this.offset.referencedFields), new Lw(this.ordering, t));
        }
        optimize(e, t) {
          let n = this.getInputRequiredProps(t),
            r = e.optimizeGroup(this.inputGroup, n),
            i = this.offset.optimize(e);
          return new Q(0).add(Q.max(r, i));
        }
        getOptimized(t) {
          let n = this.getInputRequiredProps(t),
            r = this.inputGroup.getOptimized(n),
            i = this.offset.getOptimized();
          return new e(r, i, this.ordering);
        }
        *evaluate(e) {
          let { input: t, offset: n } = yield* Np({
              input: this.input.evaluate(e),
              offset: this.offset.evaluate(e, void 0),
            }),
            r = am(n) ?? 0;
          return r === 0 ? t : t.slice(r);
        }
      }),
      (DT = class e extends qw {
        input;
        namedFields;
        ordering;
        referencedFields;
        referencedOuterFields;
        inputGroup;
        definition;
        constructor(e, t, n, r, i) {
          (super(r, i, e.isSynchronous),
            (this.input = e),
            (this.namedFields = t),
            (this.ordering = n),
            (this.referencedFields = r),
            (this.referencedOuterFields = i),
            (this.inputGroup = e.getGroup()));
          let a = {},
            o = Object.entries(t);
          for (let [e, t] of o) a[e] = t.definition;
          this.definition = {
            type: `array`,
            isNullable: !1,
            definition: { type: `object`, isNullable: !1, definitions: a },
          };
        }
        getHash() {
          let e = {},
            t = Object.entries(this.namedFields);
          for (let [n, r] of t) e[n] = r.id;
          return J(
            `ScalarArray`,
            this.inputGroup.id,
            e,
            this.ordering,
            this.referencedFields,
            this.referencedOuterFields
          );
        }
        getInputRequiredProps() {
          let e = new Z(),
            t = Object.values(this.namedFields);
          for (let n of t) Ge(n.collection) || e.add(n);
          return new Lw(this.ordering, e);
        }
        optimize(e) {
          let t = this.getInputRequiredProps(),
            n = e.optimizeGroup(this.inputGroup, t);
          return new Q(0).add(n);
        }
        getOptimized() {
          let t = this.getInputRequiredProps(),
            n = this.inputGroup.getOptimized(t);
          return new e(
            n,
            this.namedFields,
            this.ordering,
            this.referencedFields,
            this.referencedOuterFields
          );
        }
        *evaluate(e, t) {
          let n = new Bw();
          (e && n.merge(e), t && n.merge(t));
          let r = yield* this.input.evaluate(n),
            i = Object.entries(this.namedFields);
          return {
            type: `array`,
            value: r.tuples.map((e) => {
              let t = {};
              for (let [n, r] of i) t[n] = e.getValue(r);
              return { type: `object`, value: t };
            }),
          };
        }
      }),
      (OT = class e extends qw {
        input;
        definition;
        constructor(e, t) {
          (super(e.referencedFields, e.referencedOuterFields, e.isSynchronous),
            (this.input = e),
            (this.definition = t),
            B(t.isNullable, `Unsupported non-nullable cast`));
        }
        getHash() {
          return J(`ScalarCast`, this.input, this.definition);
        }
        optimize(e) {
          return this.input.optimize(e);
        }
        getOptimized() {
          let t = this.input.getOptimized();
          return new e(t, this.definition);
        }
        *evaluate(e, t) {
          let n = yield* this.input.evaluate(e, t);
          return xw.cast(n, this.definition);
        }
      }),
      (kT = class e extends qw {
        input;
        field;
        ordering;
        referencedFields;
        referencedOuterFields;
        inputGroup;
        definition;
        constructor(e, t, n, r, i) {
          (super(r, i, e.isSynchronous),
            (this.input = e),
            (this.field = t),
            (this.ordering = n),
            (this.referencedFields = r),
            (this.referencedOuterFields = i),
            (this.inputGroup = e.getGroup()),
            (this.definition = { type: `array`, isNullable: !1, definition: t.definition }));
        }
        getHash() {
          return J(
            `ScalarFlatArray`,
            this.inputGroup.id,
            this.field.id,
            this.ordering,
            this.referencedFields,
            this.referencedOuterFields
          );
        }
        getInputRequiredProps() {
          let e = new Z();
          return (Ge(this.field.collection) || e.add(this.field), new Lw(this.ordering, e));
        }
        optimize(e) {
          let t = this.getInputRequiredProps(),
            n = e.optimizeGroup(this.inputGroup, t);
          return new Q(0).add(n);
        }
        getOptimized() {
          let t = this.getInputRequiredProps(),
            n = this.inputGroup.getOptimized(t);
          return new e(
            n,
            this.field,
            this.ordering,
            this.referencedFields,
            this.referencedOuterFields
          );
        }
        *evaluate(e, t) {
          let n = new Bw();
          return (
            e && n.merge(e),
            t && n.merge(t),
            {
              type: `array`,
              value: (yield* this.input.evaluate(n)).tuples.map((e) => e.getValue(this.field)),
            }
          );
        }
      }),
      (AT = { type: 0 }),
      (jT = class e extends qw {
        left;
        right;
        definition = { type: `boolean`, isNullable: !1 };
        constructor(e, t) {
          let n = new Z();
          (n.merge(e.referencedFields), n.merge(t.referencedFields));
          let r = new Z();
          (r.merge(e.referencedOuterFields), r.merge(t.referencedOuterFields));
          let i = e.isSynchronous && t.isSynchronous;
          (super(n, r, i), (this.left = e), (this.right = t));
        }
        getHash() {
          return J(`ScalarIn`, this.left, this.right);
        }
        optimize(e) {
          let t = this.left.optimize(e),
            n = this.right.optimize(e);
          return Q.max(t, n);
        }
        getOptimized() {
          let t = this.left.getOptimized(),
            n = this.right.getOptimized();
          return new e(t, n);
        }
        *evaluate(e, t) {
          let { left: n, right: r } = yield* Np({
            left: this.left.evaluate(e, t),
            right: this.right.evaluate(e, t),
          });
          return { type: `boolean`, value: xw.in(n, r, AT) };
        }
      }),
      (MT = { type: 1 }),
      (NT = class e extends qw {
        source;
        target;
        definition = { type: `number`, isNullable: !1 };
        constructor(e, t) {
          let n = new Z();
          (n.merge(e.referencedFields), n.merge(t.referencedFields));
          let r = new Z();
          (r.merge(e.referencedOuterFields), r.merge(t.referencedOuterFields));
          let i = e.isSynchronous && t.isSynchronous;
          (super(n, r, i), (this.source = e), (this.target = t));
        }
        getHash() {
          return J(`ScalarIndexOf`, this.source, this.target);
        }
        optimize(e) {
          let t = this.source.optimize(e),
            n = this.target.optimize(e);
          return Q.max(t, n);
        }
        getOptimized() {
          let t = this.source.getOptimized(),
            n = this.target.getOptimized();
          return new e(t, n);
        }
        *evaluate(e, t) {
          let { source: n, target: r } = yield* Np({
            source: this.source.evaluate(e, t),
            target: this.target.evaluate(e, t),
          });
          return { type: `number`, value: xw.indexOf(n, r, MT) };
        }
      }),
      (PT = class extends Error {}),
      (FT = class e extends qw {
        left;
        right;
        definition = {
          type: `array`,
          definition: { type: `string`, isNullable: !1 },
          isNullable: !1,
        };
        constructor(e, t) {
          let n = new Z();
          (n.merge(e.referencedFields), n.merge(t.referencedFields));
          let r = new Z();
          (r.merge(e.referencedOuterFields), r.merge(t.referencedOuterFields));
          let i = e.isSynchronous && t.isSynchronous;
          (super(n, r, i), (this.left = e), (this.right = t));
        }
        getHash() {
          return J(`ScalarIntersection`, this.left, this.right);
        }
        optimize(e) {
          let t = this.left.optimize(e),
            n = this.right.optimize(e);
          return Q.max(t, n);
        }
        getOptimized() {
          let t = this.left.getOptimized(),
            n = this.right.getOptimized();
          return new e(t, n);
        }
        *evaluate(e, t) {
          let { left: n, right: r } = yield* Np({
              left: this.left.evaluate(e, t),
              right: this.right.evaluate(e, t),
            }),
            i = Bm(n),
            a = Bm(r),
            o = [],
            s = i.size < a.size ? i : a,
            c = s === i ? a : i;
          for (let e of s) c.has(e) && o.push({ type: `string`, value: e });
          return { type: `array`, value: o };
        }
      }),
      (IT = class e extends qw {
        input;
        definition = { type: `number`, isNullable: !1 };
        constructor(e) {
          (super(e.referencedFields, e.referencedOuterFields, e.isSynchronous), (this.input = e));
        }
        getHash() {
          return J(`ScalarLength`, this.input);
        }
        optimize(e) {
          return this.input.optimize(e);
        }
        getOptimized() {
          let t = this.input.getOptimized();
          return new e(t);
        }
        *evaluate(e, t) {
          let n = yield* this.input.evaluate(e, t);
          return { type: `number`, value: xw.length(n) };
        }
      }),
      (LT = class e extends qw {
        input;
        definition = { type: `boolean`, isNullable: !1 };
        constructor(e) {
          (super(e.referencedFields, e.referencedOuterFields, e.isSynchronous), (this.input = e));
        }
        getHash() {
          return J(`ScalarNot`, this.input);
        }
        optimize(e) {
          return this.input.optimize(e);
        }
        getOptimized() {
          let t = this.input.getOptimized();
          return new e(t);
        }
        *evaluate(e, t) {
          return { type: `boolean`, value: !Kp(yield* this.input.evaluate(e, t)) };
        }
      }),
      (RT = { type: 0 }),
      (zT = class e extends qw {
        left;
        right;
        definition = { type: `boolean`, isNullable: !1 };
        constructor(e, t) {
          let n = new Z();
          (n.merge(e.referencedFields), n.merge(t.referencedFields));
          let r = new Z();
          (r.merge(e.referencedOuterFields), r.merge(t.referencedOuterFields));
          let i = e.isSynchronous && t.isSynchronous;
          (super(n, r, i), (this.left = e), (this.right = t));
        }
        getHash() {
          return J(`ScalarNotIn`, this.left, this.right);
        }
        optimize(e) {
          let t = this.left.optimize(e),
            n = this.right.optimize(e);
          return Q.max(t, n);
        }
        getOptimized() {
          let t = this.left.getOptimized(),
            n = this.right.getOptimized();
          return new e(t, n);
        }
        *evaluate(e, t) {
          let { left: n, right: r } = yield* Np({
            left: this.left.evaluate(e, t),
            right: this.right.evaluate(e, t),
          });
          return { type: `boolean`, value: !xw.in(n, r, RT) };
        }
      }),
      (BT = class extends qw {
        field;
        isOuterField;
        definition;
        constructor(e, t) {
          B(e.name !== kw, `Invalid field name`);
          let n = new Z(),
            r = new Z();
          (t ? r.add(e) : n.add(e),
            super(n, r, !0),
            (this.field = e),
            (this.isOuterField = t),
            (this.definition = e.definition));
        }
        getHash() {
          return J(`ScalarVariable`, this.field.id, this.isOuterField);
        }
        optimize() {
          return new Q(0);
        }
        getOptimized() {
          return this;
        }
        *evaluate(e, t) {
          return this.isOuterField
            ? (B(e, `Context must exist`), e.getValue(this.field))
            : (B(t, `Tuple must exist`), t.getValue(this.field));
        }
      }),
      (VT = class {
        memo;
        constructor(e) {
          this.memo = e;
        }
        finishRelational(e) {
          return this.memo.addRelational(e);
        }
        newRelationalScan(e) {
          let t = new nT(e);
          return this.finishRelational(t);
        }
        newRelationalIndexLookup(e, t) {
          let n = new eT(e, t);
          return this.finishRelational(n);
        }
        newRelationalLeftJoin(e, t, n) {
          let r = new wT(e, t, n);
          return this.finishRelational(r);
        }
        newRelationalRightJoin(e, t, n) {
          return this.newRelationalLeftJoin(t, e, n);
        }
        newRelationalFilter(e, t) {
          if (t instanceof aT && t.value?.type === `boolean` && t.value.value === !0) return e;
          if (e instanceof wT && t.referencedFields.subsetOf(e.leftGroup.relational.outputFields)) {
            let n = this.newRelationalFilter(e.left, t);
            return this.newRelationalLeftJoin(n, e.right, e.constraint);
          }
          let n = new $w(e, t);
          return this.finishRelational(n);
        }
        newRelationalProject(e, t, n) {
          let r = new Gw(e, t, n);
          return this.finishRelational(r);
        }
        newRelationalLimit(e, t, n) {
          if (
            e instanceof Gw &&
            t.referencedFields.subsetOf(e.inputGroup.relational.outputFields) &&
            n.providedByFields(e.inputGroup.relational.outputFields)
          ) {
            let r = this.newRelationalLimit(e.input, t, n);
            return this.newRelationalProject(r, e.projections, e.passthrough);
          }
          let r = new TT(e, t, n);
          return this.finishRelational(r);
        }
        newRelationalOffset(e, t, n) {
          let r = new ET(e, t, n);
          return this.finishRelational(r);
        }
        finishScalar(e) {
          if (
            !(e instanceof aT) &&
            e.isSynchronous &&
            e.referencedFields.size === 0 &&
            e.referencedOuterFields.size === 0
          ) {
            let t = e.evaluateSync();
            return this.newScalarConstant(e.definition, t);
          }
          return this.memo.addScalar(e);
        }
        removeUnknown(e, t) {
          if (e.definition.type !== `unknown` || t.type === `unknown`) return e;
          let n = { ...t, isNullable: !0 };
          return this.newScalarCast(e, n);
        }
        newScalarVariable(e, t) {
          let n = new BT(e, t);
          return this.finishScalar(n);
        }
        newScalarConstant(e, t) {
          let n = new aT(e, t);
          return this.finishScalar(n);
        }
        newScalarNot(e) {
          if (e instanceof LT)
            return e.input.definition.type === `boolean`
              ? e.input
              : this.newScalarCast(e.input, { type: `boolean`, isNullable: !0 });
          if (e instanceof uT) return this.newScalarNotEquals(e.left, e.right);
          if (e instanceof hT) return this.newScalarEquals(e.left, e.right);
          if (e instanceof pT) return this.newScalarGreaterThanOrEqual(e.left, e.right);
          if (e instanceof mT) return this.newScalarGreaterThan(e.left, e.right);
          if (e instanceof dT) return this.newScalarLessThanOrEqual(e.left, e.right);
          if (e instanceof fT) return this.newScalarLessThan(e.left, e.right);
          if (e instanceof iT) {
            let t = this.newScalarNot(e.left),
              n = this.newScalarNot(e.right);
            return this.newScalarOr(t, n);
          }
          if (e instanceof gT) {
            let t = this.newScalarNot(e.left),
              n = this.newScalarNot(e.right);
            return this.newScalarAnd(t, n);
          }
          let t = new LT(e);
          return this.finishScalar(t);
        }
        newScalarAnd(e, t) {
          if (t instanceof aT && t.value?.type === `boolean` && t.value.value === !0) return e;
          if (
            (e instanceof aT && e.value?.type === `boolean` && e.value.value === !0) ||
            (t instanceof aT && t.value?.type === `boolean` && t.value.value === !1)
          )
            return t;
          if (e instanceof aT && e.value?.type === `boolean` && e.value.value === !1) return e;
          let n = new iT(e, t);
          return this.finishScalar(n);
        }
        newScalarOr(e, t) {
          if (t instanceof aT && t.value?.type === `boolean` && t.value.value === !0) return t;
          if (
            (e instanceof aT && e.value?.type === `boolean` && e.value.value === !0) ||
            (t instanceof aT && t.value?.type === `boolean` && t.value.value === !1)
          )
            return e;
          if (e instanceof aT && e.value?.type === `boolean` && e.value.value === !1) return t;
          let n = new gT(e, t);
          return this.finishScalar(n);
        }
        newScalarEquals(e, t) {
          let n = e instanceof BT;
          if (t instanceof BT && !n) return this.newScalarEquals(t, e);
          ((e = this.removeUnknown(e, t.definition)), (t = this.removeUnknown(t, e.definition)));
          let r = new uT(e, t);
          return this.finishScalar(r);
        }
        newScalarNotEquals(e, t) {
          let n = e instanceof BT;
          if (t instanceof BT && !n) return this.newScalarNotEquals(t, e);
          ((e = this.removeUnknown(e, t.definition)), (t = this.removeUnknown(t, e.definition)));
          let r = new hT(e, t);
          return this.finishScalar(r);
        }
        newScalarLessThan(e, t) {
          let n = e instanceof BT;
          if (t instanceof BT && !n) return this.newScalarGreaterThan(t, e);
          ((e = this.removeUnknown(e, t.definition)), (t = this.removeUnknown(t, e.definition)));
          let r = new pT(e, t);
          return this.finishScalar(r);
        }
        newScalarLessThanOrEqual(e, t) {
          let n = e instanceof BT;
          if (t instanceof BT && !n) return this.newScalarGreaterThanOrEqual(t, e);
          ((e = this.removeUnknown(e, t.definition)), (t = this.removeUnknown(t, e.definition)));
          let r = new mT(e, t);
          return this.finishScalar(r);
        }
        newScalarGreaterThan(e, t) {
          let n = e instanceof BT;
          if (t instanceof BT && !n) return this.newScalarLessThan(t, e);
          ((e = this.removeUnknown(e, t.definition)), (t = this.removeUnknown(t, e.definition)));
          let r = new dT(e, t);
          return this.finishScalar(r);
        }
        newScalarGreaterThanOrEqual(e, t) {
          let n = e instanceof BT;
          if (t instanceof BT && !n) return this.newScalarLessThanOrEqual(t, e);
          ((e = this.removeUnknown(e, t.definition)), (t = this.removeUnknown(t, e.definition)));
          let r = new fT(e, t);
          return this.finishScalar(r);
        }
        newScalarIn(e, t) {
          t.definition.type === `array` && (e = this.removeUnknown(e, t.definition.definition));
          let n = { type: `array`, isNullable: !0, definition: e.definition };
          t = this.removeUnknown(t, n);
          let r = new jT(e, t);
          return this.finishScalar(r);
        }
        newScalarNotIn(e, t) {
          t.definition.type === `array` && (e = this.removeUnknown(e, t.definition.definition));
          let n = { type: `array`, isNullable: !0, definition: e.definition };
          t = this.removeUnknown(t, n);
          let r = new zT(e, t);
          return this.finishScalar(r);
        }
        newScalarCase(e, t, n) {
          if (e) {
            let n = [];
            for (let { when: r, then: i } of t) {
              let t = new Yw(this.removeUnknown(r, e.definition), i);
              n.push(t);
            }
            t = n;
          }
          let r = new Xw(e, t, n);
          return this.finishScalar(r);
        }
        newScalarContains(e, t) {
          let n = new sT(e, t);
          return this.finishScalar(n);
        }
        newScalarStartsWith(e, t) {
          let n = new vT(e, t);
          return this.finishScalar(n);
        }
        newScalarEndsWith(e, t) {
          let n = new lT(e, t);
          return this.finishScalar(n);
        }
        newScalarLength(e) {
          let t = new IT(e);
          return this.finishScalar(t);
        }
        newScalarIndexOf(e, t) {
          let n = new NT(e, t);
          return this.finishScalar(n);
        }
        newScalarArray(e, t, n, r, i) {
          let a = new DT(e, t, n, r, i);
          return this.finishScalar(a);
        }
        newScalarFlatArray(e, t, n, r, i) {
          let a = new kT(e, t, n, r, i);
          return this.finishScalar(a);
        }
        newScalarIntersection(e, t) {
          let n = new FT(e, t);
          return this.finishScalar(n);
        }
        newScalarCast(e, t) {
          if (e.definition.type === t.type) return e;
          let n = new OT(e, t);
          return this.finishScalar(n);
        }
      }),
      (HT = class extends Uw {}),
      (UT = class e extends HT {
        input;
        fields;
        resolver;
        inputGroup;
        constructor(e, t, n) {
          (super(!1),
            (this.input = e),
            (this.fields = t),
            (this.resolver = n),
            (this.inputGroup = e.getGroup()));
        }
        getHash() {
          return J(`EnforcerResolve`, this.inputGroup.id, this.fields);
        }
        getOutputFields() {
          return this.inputGroup.relational.outputFields;
        }
        canProvideOrdering() {
          return !0;
        }
        canProvideResolvedFields(e) {
          return e.subsetOf(this.fields);
        }
        getInputRequiredProps(e) {
          let t = new Z();
          return new Lw(e.ordering, t);
        }
        optimize(e, t) {
          let n = this.getInputRequiredProps(t),
            r = e.optimizeGroup(this.inputGroup, n);
          return Q.estimate(0, 100 * zw).add(r);
        }
        getOptimized(t) {
          let n = this.getInputRequiredProps(t),
            r = this.inputGroup.getOptimized(n);
          return new e(r, this.fields, this.resolver);
        }
        *evaluate(e) {
          let t = yield* this.input.evaluate(e);
          B(this.fields.subsetOf(t.fields), `Fields can't be resolved`);
          let n = /* @__PURE__ */ new Map();
          for (let e of this.fields) {
            B(e.collection, `Collection required to resolve field`);
            let t = n.get(e.collection);
            (t || ((t = new Z()), n.set(e.collection, t)), t.add(e));
          }
          for (let e of t.tuples) for (let t of this.fields) Vm(e.getValue(t), this.resolver);
          let r = yield Promise.all(
            Array.from(n).map(async ([e, n]) => {
              let r = [];
              for (let n of t.tuples) {
                let t = n.getPointer(e);
                t && r.push(t);
              }
              let i = await e.data.resolveItems(r, this.resolver.priority);
              return (
                B(i.length === r.length, `Invalid number of items`),
                { collection: e, fields: n, items: i, nextItemIndex: 0 }
              );
            })
          );
          return t.map(t.fields, (e) => {
            let t = new Bw();
            t.merge(e);
            for (let n of r) {
              let { collection: r, fields: i, items: a } = n,
                o = e.getPointer(r);
              if (!o) continue;
              let s = a[n.nextItemIndex++];
              (B(s, `Item not found`), B(s.pointer === o, `Pointer mismatch`));
              for (let e of i) {
                let n = e.getValue(s);
                t.addValue(e, n);
              }
            }
            return t;
          });
        }
      }),
      (WT = { type: 0 }),
      (GT = class e extends HT {
        input;
        ordering;
        inputGroup;
        constructor(e, t) {
          (super(e.isSynchronous),
            (this.input = e),
            (this.ordering = t),
            (this.inputGroup = e.getGroup()));
        }
        getHash() {
          return J(`EnforcerSort`, this.inputGroup.id, this.ordering);
        }
        getOutputFields() {
          return this.inputGroup.relational.outputFields;
        }
        canProvideOrdering(e) {
          return e.equals(this.ordering);
        }
        canProvideResolvedFields() {
          return !0;
        }
        getInputRequiredProps(e) {
          let t = new Z(e.resolvedFields);
          for (let { field: e } of this.ordering.fields)
            e.name !== `index` && (Ge(e.collection) || t.add(e));
          return new Lw(new Iw(), t);
        }
        optimize(e, t) {
          let n = this.getInputRequiredProps(t),
            r = e.optimizeGroup(this.inputGroup, n);
          return new Q(0).add(r);
        }
        getOptimized(t) {
          let n = this.getInputRequiredProps(t),
            r = this.inputGroup.getOptimized(n);
          return new e(r, this.ordering);
        }
        *evaluate(e) {
          return (yield* this.input.evaluate(e)).sort((e, t) => {
            for (let { field: n, direction: r } of this.ordering.fields) {
              let i = r === `asc`;
              if (n.name === `index`) {
                let r = n.collection;
                B(r, `Collection required for sorting`);
                let a = e.getPointer(r);
                B(a, `Pointer required for sorting`);
                let o = { pointer: a, data: {} },
                  s = t.getPointer(r);
                B(s, `Pointer required for sorting`);
                let c = { pointer: s, data: {} },
                  l = r.data.compareItems(o, c);
                return i ? l : -l;
              }
              let a = e.getValue(n),
                o = t.getValue(n);
              if (!xw.equal(a, o, WT)) {
                if (Ke(a) || xw.lessThan(a, o, WT)) return i ? -1 : 1;
                if (Ke(o) || xw.greaterThan(a, o, WT)) return i ? 1 : -1;
                throw Error(`Invalid comparison`);
              }
            }
            return 0;
          });
        }
      }),
      (KT = class {
        query;
        locale;
        resolver;
        memo = new CT();
        normalizer = new VT(this.memo);
        explorer = new yT(this.normalizer);
        constructor(e, t, n) {
          ((this.query = e), (this.locale = t), (this.resolver = n));
        }
        optimize(e) {
          let t = new Zw(this.normalizer, this.query, this.locale).build(),
            n = kp(e);
          return n ? n.then(() => this.optimizeBuiltQuery(t)) : this.optimizeBuiltQuery(t);
        }
        optimizeBuiltQuery(e) {
          let t = e.takeNode().getGroup(),
            n = e.getRequiredProps();
          return (this.optimizeGroup(t, n), [t.getOptimized(n), e.getNamedFields()]);
        }
        optimizeGroup(e, t) {
          let n = e.getWinner(t);
          if (n.node) return n.cost;
          let r = e.nodes[0];
          (B(r, `Normalized node not found`), this.createEnforcer(n, r, t));
          for (let r of e.nodes) {
            if (t.canProvide(r)) {
              let e = r.optimize(this, t);
              n.update(r, e);
            }
            t.isMinimal && this.explorer.explore(r);
          }
          return n.cost;
        }
        createEnforcer(e, t, n) {
          if (n.resolvedFields.size > 0) {
            let r = new UT(t, n.resolvedFields, this.resolver),
              i = r.optimize(this, n);
            e.update(r, i);
          }
          if (n.ordering.length > 0) {
            let r = new GT(t, n.ordering),
              i = r.optimize(this, n);
            e.update(r, i);
          }
        }
      }),
      (qT = /* @__PURE__ */ wp(`query-engine`)),
      (JT = class {
        async evalQuery(e, t, n, r) {
          qT.enabled && qT.debug(`Query:\n${eh(e)}`);
          let i = new Ow(e, t, r),
            a = new KT(e, t, i),
            o = kp(i.priority);
          o && (await o);
          let s = a.optimize(r),
            [c, l] = Ze(s) ? await s : s,
            u = kp(r);
          u && (await u);
          let d = await c.evaluateAsync(r),
            f = Object.entries(l),
            p = [],
            m = [];
          for (let e of d.tuples) {
            let t = kp(r);
            t && (await t);
            let a = {},
              o = {};
            for (let [t, r] of f) {
              let s = e.getValue(r);
              ((a[t] = i.resolveValue(s)), n && (o[t] = s));
            }
            (n && p.push(o), m.push(Np(a, r)));
          }
          let h = Mp(Pp(m, r), r);
          return n ? [Ze(h) ? await h : h, p] : h;
        }
        async serializeableQuery(e, t, n) {
          return this.evalQuery(e, t, !0, n);
        }
        async query(e, t, n) {
          return this.evalQuery(e, t, !1, n);
        }
        resolveSerializableQueryResult(e, t, n, r) {
          let i = new Ow(t, n, r);
          return Mp(
            Pp(
              e.map((e) => {
                let t = {},
                  n;
                for (n in e) {
                  let r = e[n];
                  t[n] = i.resolveValue(r);
                }
                return Np(t);
              })
            ),
            void 0,
            !1
          );
        }
      }),
      (YT = R_.QueryCache),
      (XT = class {
        queryEngine;
        maxSize;
        cache = /* @__PURE__ */ new Map();
        serializedCache = V_ === void 0 ? void 0 : /* @__PURE__ */ new Map();
        constructor(e, t = 1 / 0) {
          ((this.queryEngine = e), (this.maxSize = t));
        }
        clear() {
          (this.cache.clear(), this.serializedCache?.clear());
        }
        prune() {
          if (!(this.cache.size <= this.maxSize))
            for (let [e, t] of this.cache) {
              if (this.cache.size <= this.maxSize) break;
              t.value.state !== `pending` &&
                (this.cache.delete(e), this.serializedCache?.delete(e));
            }
        }
        get(e, t, n) {
          let r = rh(e, t),
            i = this.cache.get(r);
          if (i) {
            let a = Em(n) ?? `user-visible`,
              o = Em(i.priority);
            if (o === void 0 && n !== void 0 && i.value.state === `pending`)
              return (this.cache.delete(r), this.get(e, t, n));
            if (o !== void 0 && mr(a, o) && i.value.state === `pending`)
              return (this.cache.delete(r), this.get(e, t, a));
            if (
              (this.cache.delete(r),
              this.cache.set(r, i),
              V_ !== void 0 &&
                this.serializedCache !== void 0 &&
                !ym(r) &&
                i.value.state === `fulfilled`)
            ) {
              let e = this.serializedCache.get(r);
              e !== void 0 && V_.set(YT, r, e);
            }
            return i.value;
          }
          let a = new O_(() => {
            let i = ym(r),
              a = i ? void 0 : Un(YT, r);
            if (a)
              try {
                return this.queryEngine.resolveSerializableQueryResult(a, e, t);
              } catch (e) {
                Vn(e, r);
              }
            return V_ !== void 0 && !i
              ? this.queryEngine
                  .serializeableQuery(e, t, n)
                  .then(([e, t]) => (this.serializedCache?.set(r, t), V_.set(YT, r, t), e))
              : this.queryEngine.query(e, t, n);
          });
          return (this.cache.set(r, { value: a, priority: n }), this.prune(), a);
        }
      }),
      (ZT = /* @__PURE__ */ new XT(/* @__PURE__ */ new JT())),
      (QT = `style[data-framer-breakpoint-css]`),
      ($T = `page`),
      (eE = /* @__PURE__ */ Symbol(`cycle`)),
      (rE = /* @__PURE__ */ new WeakMap()),
      (iE = /* @__PURE__ */ (() => {
        let e = O(void 0);
        return ((e.displayName = `TickerContext`), e);
      })()),
      (aE = /* @__PURE__ */ A.createContext(void 0)),
      (oE = () => A.useContext(aE)),
      (sE = (e) => e.target.value),
      (cE = {
        "data-1p-ignore": !0,
        "data-lpignore": !0,
        "data-form-type": `other`,
        autocomplete: `off`,
      }),
      (lE = /* @__PURE__ */ E(function (e, t) {
        let {
            "aria-label": n,
            "aria-labelledby": r,
            "aria-describedby": i,
            autoFocus: a,
            className: o,
            inputName: s,
            max: c,
            min: u,
            placeholder: d,
            required: f,
            step: p,
            style: m,
            type: h,
            maxLength: g,
            value: _,
            defaultValue: v,
            autofillEnabled: y,
            onChange: b,
            onBlur: x,
            onInvalid: w,
            onFocus: E,
            onValid: D,
            onClear: O,
            ...k
          } = e,
          ee = Uh(_ ?? v, h),
          [A, j, M] = Hh(ee ?? ``, !0, b),
          te = Ji(ee),
          N = S(() => {
            (j(``), O && l(() => O()));
          }, [O, j]),
          ne = at(D, w, M, x, E),
          re = S(
            (e) => {
              e.target === e.currentTarget && te.current?.focus();
            },
            [te]
          );
        if (h === `hidden`)
          return /* @__PURE__ */ T(P.input, { type: `hidden`, name: s, defaultValue: v });
        let ie = y === !1 ? cE : void 0,
          ae = !!A,
          oe = !!O && ae,
          se = Sl($, Et, o, h === `text` && uE, h === `textarea` && dE);
        return /* @__PURE__ */ C(P.div, {
          ref: t,
          onClick: re,
          style: m,
          className: se,
          ...k,
          children: [
            h === `textarea`
              ? /* @__PURE__ */ T(P.textarea, {
                  ref: te,
                  ...ie,
                  ...ne,
                  "aria-label": n,
                  "aria-labelledby": r,
                  "aria-describedby": i,
                  required: f,
                  autoFocus: a,
                  name: s,
                  placeholder: d,
                  className: Tt,
                  value: A,
                  maxLength: g,
                })
              : /* @__PURE__ */ T(P.input, {
                  ref: te,
                  ...ie,
                  ...ne,
                  "aria-label": n,
                  "aria-labelledby": r,
                  "aria-describedby": i,
                  type: h,
                  required: f,
                  autoFocus: a,
                  name: s,
                  placeholder: d,
                  className: Sl(Tt, !ae && `framer-form-input-empty`),
                  value: A,
                  min: u,
                  max: c,
                  step: p,
                  maxLength: g,
                }),
            oe &&
              /* @__PURE__ */ T(`button`, {
                type: `button`,
                className: fE,
                onClick: N,
                "aria-label": `Clear`,
                children: /* @__PURE__ */ T(Wh, {}),
              }),
          ],
        });
      })),
      ($ = `framer-form-text-input`),
      (uE = `framer-form-text-input-type`),
      (dE = `framer-form-textarea-input-type`),
      (fE = `framer-form-text-input-clear`),
      (pE = `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14"><path d="m1.5 8 7-7M9 5.5l-3 3" stroke="%23999" stroke-width="1.5" stroke-linecap="round"></path></svg>`),
      (mE = `<svg xmlns="http://www.w3.org/2000/svg" transform="scale(-1, 1)" width="14" height="14"><path d="m1.5 8 7-7M9 5.5l-3 3" stroke="%23999" stroke-width="1.5" stroke-linecap="round"></path></svg>`),
      (hE = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"><path fill="rgb(153, 153, 153)" d="M3 5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2H3Z" opacity=".3"/><path fill="transparent" stroke="rgb(153, 153, 153)" stroke-width="1.5" d="M3.25 5.25a2 2 0 0 1 2-2h5.5a2 2 0 0 1 2 2v5.5a2 2 0 0 1-2 2h-5.5a2 2 0 0 1-2-2ZM3 6.75h9.5"/></svg>`),
      (gE = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"><path fill="transparent" stroke="rgb(153, 153, 153)" stroke-width="1.5" d="M2.5 8a5.5 5.5 0 1 1 11 0 5.5 5.5 0 1 1-11 0Z"/><path fill="transparent" stroke="rgb(153, 153, 153)" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M7.75 8.25v-3m0 3h2"/></svg>`),
      (_E = /* @__PURE__ */ vb(
        lE,
        [
          ...At,
          ...Nt,
          ...jt,
          G(`.${Et}`, {
            boxShadow: G.variable(`--framer-input-box-shadow`),
            borderTopLeftRadius: G.variable(`--framer-input-border-radius-top-left`),
            borderTopRightRadius: G.variable(`--framer-input-border-radius-top-right`),
            borderBottomRightRadius: G.variable(`--framer-input-border-radius-bottom-right`),
            borderBottomLeftRadius: G.variable(`--framer-input-border-radius-bottom-left`),
            cornerShape: G.variable(`--framer-input-corner-shape`),
            background: G.variable(`--framer-input-background`),
            transition: G.variable(`--framer-input-focused-transition`),
            transitionProperty: `background, box-shadow`,
          }),
          G(`.${$} .${Tt}::placeholder`, { color: G.variable(`--framer-input-placeholder-color`) }),
          G(`.${$}`, {
            display: `flex`,
            alignItems: `center`,
            padding: G.variable(`--framer-input-padding`),
          }),
          G(`.${$} .${Tt}`, { flex: 1, minWidth: 0, width: `auto`, padding: 0 }),
          G(`.${$}.${dE}`, { padding: 0 }),
          G(`.${$}.${dE} textarea.${Tt}`, {
            width: `100%`,
            padding: G.variable(`--framer-input-padding`),
          }),
          G(`.${$} .${Tt}[type="date"], .${$} .${Tt}[type="time"]`, {
            "-webkit-appearance": `none`,
            appearance: `none`,
          }),
          G(`.${$} .${Tt}::-webkit-date-and-time-value`, { textAlign: `start` }),
          G(`.${$} textarea`, {
            display: `flex`,
            resize: G.variable(`--framer-textarea-resize`),
            overflowY: `auto`,
            minHeight: `inherit`,
            maxHeight: `inherit`,
            whiteSpace: `break-spaces`,
          }),
          G(`.${$} textarea::-webkit-resizer`, { background: `no-repeat ${Qe(pE)}` }),
          G(`.${$}:dir(rtl) textarea::-webkit-resizer`, { background: `no-repeat ${Qe(mE)}` }),
          G(`.${$} textarea::-webkit-scrollbar`, { cursor: `pointer`, background: `transparent` }),
          G(`.${$} textarea::-webkit-scrollbar-thumb:window-inactive`, { opacity: 0 }),
          G(`.${$} textarea::-webkit-scrollbar-corner`, {
            background: `none`,
            backgroundColor: `transparent`,
            outline: `none`,
          }),
          G(`.${$} .${Tt}::-webkit-datetime-edit`, {
            height: G.variable(`--framer-input-font-line-height`),
          }),
          G(`.${$} .${Tt}.${Dt}::-webkit-datetime-edit`, {
            color: G.variable(`--framer-input-placeholder-color`),
            "-webkit-text-fill-color": G.variable(`--framer-input-placeholder-color`),
            overflow: `visible`,
          }),
          G(`.${$}.${uE}::before`, {
            content: G.variable(`--framer-input-icon-content`, `none`),
            display: `block`,
            flexShrink: 0,
            width: `16px`,
            height: `16px`,
            marginRight: `8px`,
            ...It,
            backgroundPosition: `center`,
            maskPosition: `center`,
            maskImage: G.variable(`--framer-input-icon-mask-image`),
            backgroundImage: G.variable(`--framer-input-icon-image`),
          }),
          G(`.${$} .${Tt}[type="date"]::before, .${$} .${Tt}[type="time"]::before`, {
            ...Lt,
            paddingLeft: `10px`,
            maskPosition: `10px center`,
            backgroundPosition: `10px center`,
          }),
          G(`.${$} .${Tt}[type="date"]::before`, {
            maskImage: G.variable(`--framer-input-icon-mask-image`, Qe(hE)),
            backgroundImage: G.variable(`--framer-input-icon-image`),
          }),
          G(`.${$} .${Tt}[type="time"]::before`, {
            maskImage: G.variable(`--framer-input-icon-mask-image`, Qe(gE)),
            backgroundImage: G.variable(`--framer-input-icon-image`),
          }),
          G(`.${$} .${Tt}::-webkit-calendar-picker-indicator`, {
            opacity: 0,
            position: `absolute`,
            right: 0,
            top: 0,
            bottom: 0,
            padding: G.variable(`--framer-input-padding`),
            paddingTop: 0,
            paddingBottom: 0,
            width: `16px`,
            height: `100%`,
          }),
          G(`.${$}:focus-within, .${$}.${Ot}`, {
            boxShadow: G.variable(`--framer-input-focused-box-shadow`, `--framer-input-box-shadow`),
            background: G.variable(
              `--framer-input-focused-background`,
              `--framer-input-background`
            ),
          }),
          G(`.${$}:focus-within::after, .${$}.${Ot}::after`, {
            borderColor: G.variable(
              `--framer-input-focused-border-color`,
              `--framer-input-border-color`
            ),
            borderStyle: G.variable(
              `--framer-input-focused-border-style`,
              `--framer-input-border-style`
            ),
            borderWidth: G.variable(`--framer-input-focused-border-width`, Mt),
          }),
          G(`.${fE}`, {
            display: `flex`,
            order: 2,
            alignItems: `center`,
            justifyContent: `center`,
            flexShrink: 0,
            width: `16px`,
            height: `16px`,
            marginLeft: `8px`,
            padding: 0,
            border: `none`,
            background: `transparent`,
            cursor: `pointer`,
            color: G.variable(`--framer-input-placeholder-color`),
            transition: `color 0.15s ease`,
            outline: `none`,
          }),
          G(`.${fE}:hover, .${fE}:focus-visible`, {
            color: G.variable(`--framer-input-font-color`),
          }),
        ],
        `framer-lib-form-plain-text-input`
      )),
      (vE = `framer-form-boolean-input`),
      (yE = (e) => e.target.checked),
      (bE = /* @__PURE__ */ A.forwardRef(function (e, t) {
        let {
            inputName: n,
            type: r = `checkbox`,
            defaultChecked: i,
            checked: a,
            onValid: o,
            onChange: s,
            onBlur: c,
            onFocus: l,
            onInvalid: u,
            ...d
          } = e,
          f = Gu(),
          p = Gh(!f && a !== void 0),
          m = a ?? !1,
          [h, , g] = Hh(m, p, s, yE),
          _ = Ji(p ? m : i),
          v = at(o, u, g, c, l),
          y = f ? { checked: i } : p ? { checked: h } : { defaultChecked: i },
          b = A.useCallback(
            (e) => {
              (cc(t, e), cc(_, e));
            },
            [t, _]
          );
        return /* @__PURE__ */ T(P.input, {
          ...d,
          ...y,
          ...v,
          readOnly: f,
          ref: b,
          type: r,
          name: n,
          className: Sl(vE, e.className),
        });
      })),
      (xE = `data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"><path d="M 4 8 L 6.5 10.5 L 11.5 5.5" fill="transparent" stroke-width="2" stroke="rgb(255, 255, 255)" stroke-linecap="round" stroke-linejoin="round"></path></svg>`),
      (SE = `var(--framer-input-border-radius-top-left) var(--framer-input-border-radius-top-right) var(--framer-input-border-radius-bottom-right) var(--framer-input-border-radius-bottom-left)`),
      (CE = /* @__PURE__ */ vb(
        bE,
        [
          G(`.${vE}`, {
            "-webkit-appearance": `none`,
            alignItems: `center`,
            appearance: `none`,
            backgroundColor: `#fff`,
            background: `--framer-input-background`,
            borderRadius: SE,
            cornerShape: G.variable(`--framer-input-corner-shape`),
            boxShadow: `--framer-input-box-shadow`,
            display: `flex`,
            justifyContent: `center`,
            margin: 0,
            overflow: `hidden`,
            position: `relative`,
            transition: `--framer-input-boolean-checked-transition`,
            transitionProperty: `box-shadow, background`,
          }),
          G(`.${vE}::after`, {
            background: `transparent`,
            borderColor: G.variable(`--framer-input-border-color`, `transparent`),
            borderRadius: SE,
            cornerShape: G.variable(`--framer-input-corner-shape`),
            borderStyle: `--framer-input-border-style`,
            borderWidth: Mt,
            boxSizing: `border-box`,
            content: ``,
            display: `block`,
            inset: 0,
            position: `absolute`,
            transition: `--framer-input-boolean-checked-transition`,
            transitionProperty: `border-color, border-width, border-style`,
          }),
          G(`.${vE}::before`, {
            ...Lt,
            backgroundPosition: `center`,
            backgroundSize: `contain`,
            maskPosition: `center`,
            maskSize: `contain`,
            height: `100%`,
            opacity: 0,
            transition: `--framer-input-boolean-checked-transition`,
            transitionProperty: `opacity`,
            width: `100%`,
          }),
          G(`.${vE}[type="checkbox"]::before`, {
            backgroundImage: G.variable(`--framer-input-icon-image`),
            maskImage: G.variable(`--framer-input-icon-mask-image`, `url('${xE}')`),
          }),
          G(`.${vE}[type="radio"]::before`, {
            backgroundImage: G.variable(`--framer-input-icon-image`),
            maskImage: G.variable(`--framer-input-icon-mask-image`),
          }),
          G(`.${vE}:checked, .${vE}.${kt}`, {
            backgroundColor: G.variable(
              `--framer-input-boolean-checked-background`,
              `--framer-input-background`
            ),
            boxShadow: G.variable(
              `--framer-input-boolean-checked-box-shadow`,
              `--framer-input-box-shadow`
            ),
          }),
          G(`.${vE}:checked::before, .${vE}.${kt}::before`, { opacity: 1 }),
          G(`.${vE}:checked::after, .${vE}.${kt}::after`, {
            borderColor: G.variable(
              `--framer-input-boolean-checked-border-color`,
              `--framer-input-border-color`,
              `transparent`
            ),
            borderStyle: G.variable(
              `--framer-input-boolean-checked-border-style`,
              `--framer-input-border-style`,
              `solid`
            ),
            borderWidth: G.variable(`--framer-input-boolean-checked-border-width`, Mt),
          }),
          G(`.${vE}:focus, .${vE}.${Ot}`, {
            backgroundColor: G.variable(
              `--framer-input-focused-background`,
              `--framer-input-background`
            ),
            boxShadow: G.variable(`--framer-input-focused-box-shadow`, `--framer-input-box-shadow`),
          }),
          G(`.${vE}:focus-visible`, { outline: `none` }),
          G(`.${vE}:focus::after, .${vE}.${Ot}::after`, {
            borderColor: G.variable(
              `--framer-input-focused-border-color`,
              `--framer-input-border-color`,
              `transparent`
            ),
            borderStyle: G.variable(
              `--framer-input-focused-border-style`,
              `--framer-input-border-style`,
              `solid`
            ),
            borderWidth: G.variable(`--framer-input-focused-border-width`, Mt),
          }),
          G(`.${vE}:focus:checked`, {
            backgroundColor: G.variable(
              `--framer-input-focused-background`,
              `--framer-input-boolean-checked-background`,
              `--framer-input-background`
            ),
            boxShadow: G.variable(
              `--framer-input-focused-box-shadow`,
              `--framer-input-boolean-checked-box-shadow`,
              `--framer-input-box-shadow`
            ),
          }),
          G(`.${vE}:focus:checked::after`, {
            borderStyle: G.variable(
              `--framer-input-focused-border-style`,
              `--framer-input-boolean-checked-border-style`,
              `--framer-input-border-style`,
              `solid`
            ),
            borderWidth: G.variable(
              `--framer-input-focused-border-width`,
              `--framer-input-boolean-checked-border-width`,
              Mt
            ),
          }),
        ],
        `framer-lib-form-boolean-input`
      )),
      (wE = /* @__PURE__ */ A.forwardRef(function (e, t) {
        let {
            "aria-label": n,
            "aria-labelledby": r,
            "aria-describedby": i,
            autoFocus: a,
            className: o,
            inputName: s,
            required: c,
            hidden: l,
            defaultValue: u,
            value: d,
            selectOptions: f,
            textAlignment: p,
            style: m,
            onValid: h,
            onChange: g,
            onBlur: _,
            onInvalid: v,
            onFocus: y,
            ...b
          } = e,
          x = Gu(),
          S = Or(),
          C = !x && d !== void 0,
          w = d ?? ``,
          [E, , D] = Hh(w, C, g),
          O = Ji(C ? w : u),
          k = at(h, v, D, _, y);
        return l
          ? /* @__PURE__ */ T(P.input, { type: `hidden`, name: s, defaultValue: u })
          : /* @__PURE__ */ T(P.div, {
              ref: t,
              style: m,
              className: Sl(Et, TE, qh(p, S) && EE, o),
              ...b,
              children: /* @__PURE__ */ T(
                P.select,
                {
                  "aria-label": n,
                  "aria-labelledby": r,
                  "aria-describedby": i,
                  ref: O,
                  name: s,
                  autoFocus: a,
                  required: c,
                  className: Tt,
                  defaultValue: u,
                  value: C ? E : void 0,
                  ...k,
                  children: f?.map((e, t) => {
                    switch (e.type) {
                      case `divider`:
                        return /* @__PURE__ */ T(`hr`, {}, t);
                      case `option`:
                        return /* @__PURE__ */ T(
                          `option`,
                          {
                            value: e.value ?? e.title,
                            disabled: e.disabled,
                            children: e.title ?? e.value,
                          },
                          t
                        );
                      default:
                        return V(e);
                    }
                  }),
                },
                x ? Kh(u) : void 0
              ),
            });
      })),
      (TE = `framer-form-select-wrapper`),
      (EE = `framer-form-select-caret-left`),
      (DE = 16),
      (OE = `data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="${DE}" height="${DE}"><path d="M 3.5 6 L 8 10.5 L 12.5 6" fill="transparent" stroke-width="1.5" stroke="rgb(153, 153, 153)" stroke-linecap="round" stroke-linejoin="round"></path></svg>`),
      (kE = /* @__PURE__ */ vb(
        wE,
        [
          ...At,
          ...Nt,
          ...jt,
          G(`.${TE}`, {
            padding: G.variable(`--framer-input-padding`),
            paddingTop: 0,
            paddingBottom: 0,
            paddingLeft: 0,
            background: G.variable(`--framer-input-background`),
            borderTopLeftRadius: G.variable(`--framer-input-border-radius-top-left`),
            borderTopRightRadius: G.variable(`--framer-input-border-radius-top-right`),
            borderBottomRightRadius: G.variable(`--framer-input-border-radius-bottom-right`),
            borderBottomLeftRadius: G.variable(`--framer-input-border-radius-bottom-left`),
            cornerShape: G.variable(`--framer-input-corner-shape`),
            boxShadow: G.variable(`--framer-input-box-shadow`),
            transition: G.variable(`--framer-input-focused-transition`),
            transitionProperty: `background, box-shadow`,
          }),
          G(`.${TE} select`, {
            appearance: `none`,
            "-webkit-appearance": `none`,
            padding: G.variable(`--framer-input-padding`),
            background: `transparent`,
          }),
          G(`.${TE}::before`, {
            ...Lt,
            paddingLeft: `10px`,
            backgroundPosition: `10px center`,
            maskPosition: `10px center`,
            backgroundImage: G.variable(`--framer-input-icon-image`),
            maskImage: G.variable(`--framer-input-icon-mask-image`, `url('${OE}')`),
          }),
          G(`.${EE}`, {
            padding: G.variable(`--framer-input-padding`),
            paddingTop: 0,
            paddingRight: 0,
            paddingBottom: 0,
          }),
          G(`.${EE}::before`, {
            left: 0,
            right: `auto`,
            padding: G.variable(`--framer-input-padding`),
            paddingRight: `10px`,
            backgroundPosition: `right 10px center`,
            maskPosition: `right 10px center`,
          }),
          G(`.${TE} select:required:invalid`, {
            color: G.variable(`--framer-input-invalid-text-color`),
          }),
          G(`.${TE}:focus-within, .${TE}.${Ot}`, {
            background: G.variable(
              `--framer-input-focused-background`,
              `--framer-input-background`
            ),
            boxShadow: G.variable(`--framer-input-focused-box-shadow`, `--framer-input-box-shadow`),
          }),
          G(`.${TE}:focus-within::after, .${TE}.${Ot}::after`, {
            borderColor: G.variable(
              `--framer-input-focused-border-color`,
              `--framer-input-border-color`
            ),
            borderStyle: G.variable(
              `--framer-input-focused-border-style`,
              `--framer-input-border-style`
            ),
            borderWidth: G.variable(`--framer-input-focused-border-width`, Mt),
          }),
          G(`.${TE} select option`, { color: `#000` }),
          G(`.${TE} select option:disabled`, { color: `rgba(0, 0, 0, 0.4)` }),
        ],
        `framer-lib-form-select`
      )),
      (AE = {
        x: void 0,
        y: void 0,
        z: 0,
        translateX: void 0,
        translateY: void 0,
        translateZ: 0,
        rotate: void 0,
        rotateX: 0,
        rotateY: 0,
        rotateZ: void 0,
        scale: 1,
        scaleX: 1,
        scaleY: 1,
        scaleZ: 1,
        skew: 0,
        skewX: 0,
        skewY: 0,
        originX: void 0,
        originY: void 0,
        originZ: void 0,
        perspective: 0,
        transformPerspective: 0,
      }),
      (jE = { opacity: 0 }),
      (ME = { opacity: 1 }),
      (NE = /* @__PURE__ */ ig(
        /* @__PURE__ */ A.forwardRef(function (e, t) {
          let {
              background: n,
              children: r,
              alt: i,
              draggable: a,
              fitImageDimension: s,
              style: c,
              ...u
            } = e,
            d = { ...c },
            f = o(() => gs(n), [n]),
            [m, h] = p();
          A.useEffect(() => {
            if (!n?.src || !s || f) return;
            let e = document.createElement(`img`);
            ((e.onload = () => {
              e.naturalWidth &&
                e.naturalHeight &&
                l(() => h({ width: e.naturalWidth, height: e.naturalHeight }));
            }),
              (e.src = n.src));
          }, [n?.src, s, f]);
          let g = f ?? m;
          (s && g && ((d[s] = `auto`), (d.aspectRatio = g.width / g.height)),
            n && delete d.background);
          let _ = _s(e.as);
          return /* @__PURE__ */ C(_, {
            ...u,
            style: d,
            ref: t,
            draggable: a,
            children: [n && /* @__PURE__ */ T(zo, { image: n, alt: i, draggable: a }), r],
          });
        })
      )),
      (FE = !rr() && typeof Document < `u` && typeof Document.parseHTMLUnsafe == `function`),
      (IE =
        /(<([a-z]+)(?:\s+(?!href[\s=])[^=\s]+=(?:'[^']*'|"[^"]*"))*)(?:(\s+href\s*=)(?:'([^']*)'|"([^"]*)"))?((?:\s+[^=\s]+=(?:'[^']*'|"[^"]*"))*>)/gi),
      (LE = `{{ text-placeholder }}`),
      (RE = `rich-text-wrapper`),
      (zE = /* @__PURE__ */ Ss(
        /* @__PURE__ */ E(function (e, t) {
          let {
              id: n,
              name: r,
              html: i,
              htmlFromDesign: a,
              text: s,
              textFromDesign: c,
              fonts: l = [],
              width: u,
              height: d,
              left: f,
              right: p,
              top: m,
              bottom: g,
              center: _,
              className: v,
              stylesPresetsClassName: y,
              visible: b = !0,
              opacity: S,
              rotation: C = 0,
              verticalAlignment: w = `top`,
              isEditable: E = !1,
              environment: D = U.current,
              withExternalLayout: O = !1,
              positionSticky: k,
              positionStickyTop: ee,
              positionStickyRight: A,
              positionStickyBottom: M,
              positionStickyLeft: te,
              __htmlStructure: N,
              __fromCanvasComponent: ne = !1,
              _forwardedOverrideId: re,
              _forwardedOverrides: ie,
              _usesDOMRect: ae,
              children: oe,
              ...se
            } = e,
            ce = ls(),
            le = Os(e),
            ue = h(null),
            de = t ?? ue,
            { navigate: fe, getRoute: pe } = yn(),
            me = xn();
          (Ar(e.preload ?? []), Ps(e, de));
          let he = x(wb),
            ge = Gu(),
            F = s,
            _e = re ?? n;
          if (_e && ie) {
            let e = ie[_e];
            typeof e == `string` && (F = e);
          }
          let ve = ``;
          if (F) {
            let e = sg(F);
            ve = N ? N.replace(LE, e) : `<p>${e}</p>`;
          } else if (i) ve = i;
          else if (c) {
            let e = sg(c);
            ve = N ? N.replace(LE, e) : `<p>${e}</p>`;
          } else a && (ve = a);
          let ye = md(),
            be = o(() => (ge || !pe || !me ? ve : cg(ve, pe, me, ye)), [ve, pe, me, ye]);
          if (
            (j(() => {
              let e = de.current;
              if (e === null) return;
              function t(e) {
                let t = cd(e.target, de.current);
                !ur(e) &&
                  fe &&
                  t &&
                  t.getAttribute(`target`) !== `_blank` &&
                  Zu(fe, t, ye) &&
                  e.preventDefault();
              }
              return (
                e.addEventListener(`click`, t),
                () => {
                  e.removeEventListener(`click`, t);
                }
              );
            }, [fe, ye]),
            dg(l, ne, de),
            !b)
          )
            return null;
          let xe = E && D() === U.canvas,
            I = {
              outline: `none`,
              display: `flex`,
              flexDirection: `column`,
              justifyContent: ug(w),
              opacity: xe ? 0 : S,
              flexShrink: 0,
            },
            Se = U.hasRestrictions(),
            Ce = os(e, ce || 0, !1),
            we = ae && (u === `auto` || d === `auto`),
            Te = !!e.transformTemplate || !Ce || !Se || ne || we,
            Ee = Te ? (e.transformTemplate ?? Ds(_)) : void 0;
          if (!O) {
            if (Ce && Se && !we) {
              let e = py.getNumber(C).toFixed(4);
              ((I.transform = `translate(${Ce.x}px, ${Ce.y}px) rotate(${e}deg)`),
                (I.width = Ce.width),
                (I.minWidth = Ce.width),
                (I.height = Ce.height));
            } else
              ((I.left = f),
                (I.right = p),
                (I.top = m),
                (I.bottom = g),
                (I.width = u),
                (I.height = d),
                (I.rotate = C));
            k
              ? (!ge || he) &&
                ((I.position = `sticky`),
                (I.willChange = `transform`),
                (I.top = ee),
                (I.right = A),
                (I.bottom = M),
                (I.left = te))
              : ge && (e.positionFixed || e.positionAbsolute) && (I.position = `absolute`);
          }
          return (
            bl(e, I),
            _l(e, I),
            Object.assign(I, e.style),
            /* @__PURE__ */ T(P.div, {
              id: n,
              ref: de,
              ...ag(Gy(se)),
              ...ws(Te ? _ : void 0, e.style),
              style: I,
              layoutId: le,
              "data-framer-name": r,
              "data-framer-component-type": `DeprecatedRichText`,
              "data-center": _,
              className: Sl(v, y, RE),
              transformTemplate: Ee,
              dangerouslySetInnerHTML: { __html: be },
            })
          );
        })
      )),
      (BE = {
        opacity: 1,
        y: 0,
        x: 0,
        scale: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        skewX: 0,
        skewY: 0,
        filter: `none`,
      }),
      (VE =
        /\p{Regional_Indicator}{2}|\p{Emoji}\p{Emoji_Modifier}?\p{Variation_Selector}?(?:\u{200d}\p{Emoji}\p{Emoji_Modifier}?\p{Variation_Selector}?)*|./gu),
      (HE = /* @__PURE__ */ E(function (e, t) {
        return /* @__PURE__ */ T(`svg`, { ...e, ref: t, children: e.children });
      })),
      (UE = /* @__PURE__ */ P.create(HE)),
      (WE = /* @__PURE__ */ E(function ({ viewBoxScale: e, viewBox: t, children: n, ...r }, i) {
        return /* @__PURE__ */ T(UE, {
          ...r,
          ref: i,
          viewBox: t,
          children: /* @__PURE__ */ T(P.foreignObject, {
            width: `100%`,
            height: `100%`,
            className: `framer-fit-text`,
            transform: `scale(${e})`,
            style: { overflow: `visible`, transformOrigin: `center center` },
            children: n,
          }),
        });
      })),
      (GE = []),
      (KE = `RichTextContainer`),
      (qE = /* @__PURE__ */ E(function (e, t) {
        let {
            __fromCanvasComponent: n = !1,
            _forwardedOverrideId: r,
            _forwardedOverrides: i,
            _usesDOMRect: a,
            anchorLinkOffsetY: s,
            as: c,
            bottom: l,
            center: u,
            children: d,
            environment: f = U.current,
            fonts: p = GE,
            height: m,
            isEditable: g = !1,
            left: _,
            name: v,
            opacity: y,
            positionSticky: b,
            positionStickyBottom: S,
            positionStickyLeft: C,
            positionStickyRight: w,
            positionStickyTop: E,
            right: D,
            rotation: O = 0,
            style: k,
            _initialStyle: ee,
            stylesPresetsClassNames: A,
            text: j,
            top: M,
            verticalAlignment: te = `top`,
            visible: N = !0,
            width: P,
            withExternalLayout: ne = !1,
            viewBox: re,
            viewBoxScale: ie = 1,
            effect: ae,
            ...oe
          } = e,
          se = ls(),
          ce = f(),
          le = ce === U.canvas,
          ue = le || ce === U.export,
          de = x(wb),
          fe = Os(e),
          pe = h(null),
          me = t ?? pe;
        (Ps(e, me), dg(p, n, me));
        let he = bg(ae, me),
          ge = o(() => {
            if (d) return Dg(d, A, j, s, void 0, he.getTokenizer());
          }, [d, A, j, s, he]);
        if (!N) return null;
        let F = { opacity: g && le ? 0 : y },
          _e = ug(te);
        _e !== Bt.justifyContent && (F.justifyContent = _e);
        let ve = {},
          ye = U.hasRestrictions(),
          be = os(e, se || 0, !1),
          xe = a && (P === `auto` || m === `auto`),
          I = !!e.transformTemplate || !be || !ye || n || xe,
          Se = I ? (e.transformTemplate ?? Ds(u)) : void 0;
        (ne ||
          (be && ye && !xe
            ? ((ve.x = be.x + (R(k?.x) ? k.x : 0)),
              (ve.y = be.y + (R(k?.y) ? k.y : 0)),
              (ve.left = 0),
              (ve.top = 0),
              (F.rotate = py.getNumber(O)),
              (F.width = be.width),
              (F.minWidth = be.width),
              (F.height = be.height))
            : ((F.left = _),
              (F.right = D),
              (F.top = M),
              (F.bottom = l),
              (F.width = P),
              (F.height = m),
              (F.rotate = O)),
          b
            ? (!ue || de) &&
              ((F.position = `sticky`),
              (F.willChange = `transform`),
              (F.top = E),
              (F.right = w),
              (F.bottom = S),
              (F.left = C))
            : le && (e.positionFixed || e.positionAbsolute) && (F.position = `absolute`)),
          bl(e, F),
          _l(e, F),
          Object.assign(F, ee, k, ve),
          fe && (oe.layout = `preserve-aspect`));
        let Ce = _s(e.as),
          we = oe[`data-framer-name`] ?? v,
          Te = ag(Gy(oe)),
          Ee = ws(I ? u : void 0, k);
        return L(e.viewBox)
          ? e.as === void 0
            ? /* @__PURE__ */ T(WE, {
                ...Te,
                ...Ee,
                ref: me,
                style: F,
                layoutId: fe,
                viewBox: re,
                viewBoxScale: ie,
                transformTemplate: Se,
                "data-framer-name": we,
                "data-framer-component-type": KE,
                children: ge,
              })
            : /* @__PURE__ */ T(Ce, {
                ...Te,
                ...Ee,
                ref: me,
                style: F,
                layoutId: fe,
                transformTemplate: Se,
                "data-framer-name": we,
                "data-framer-component-type": KE,
                children: /* @__PURE__ */ T(WE, {
                  viewBox: re,
                  viewBoxScale: ie,
                  style: { width: `100%`, height: `100%` },
                  children: ge,
                }),
              })
          : /* @__PURE__ */ T(Ce, {
              ...Te,
              ...Ee,
              ref: me,
              style: F,
              layoutId: fe,
              transformTemplate: Se,
              "data-framer-name": we,
              "data-framer-component-type": KE,
              children: ge,
            });
      })),
      (JE = /* @__PURE__ */ Ss(
        /* @__PURE__ */ E(function ({ children: e, html: t, htmlFromDesign: n, ...r }, i) {
          let a = t || e || n;
          if (L(a)) {
            !r.stylesPresetsClassName &&
              z(r.stylesPresetsClassNames) &&
              (r.stylesPresetsClassName = Object.values(r.stylesPresetsClassNames).join(` `));
            let e = { [L(t) ? `html` : `htmlFromDesign`]: a };
            return /* @__PURE__ */ T(zE, { ...r, ...e, ref: i });
          }
          if (!r.stylesPresetsClassNames && L(r.stylesPresetsClassName)) {
            let [e, t, n, i, a] = r.stylesPresetsClassName.split(` `);
            e === void 0 || t === void 0 || n === void 0 || i === void 0 || a === void 0
              ? console.warn(
                  `Encountered invalid stylesPresetsClassNames: ${r.stylesPresetsClassNames}`
                )
              : (r.stylesPresetsClassNames = { h1: e, h2: t, h3: n, p: i, a });
          }
          return /* @__PURE__ */ T(qE, { ...r, ref: i, children: w(a) ? a : void 0 });
        })
      )),
      (YE = `framer/asset-reference,`),
      (XE = ({
        id: e,
        path: t,
        transform: n,
        repeat: r,
        width: i,
        height: a,
        offsetX: o,
        offsetY: s,
      }) => {
        let c = Bg(t);
        return /* @__PURE__ */ T(`pattern`, {
          id: e,
          width: r ? i : `100%`,
          height: r ? a : `100%`,
          patternContentUnits: r ? void 0 : `objectBoundingBox`,
          patternUnits: r ? `userSpaceOnUse` : void 0,
          x: r ? o : void 0,
          y: r ? s : void 0,
          children: /* @__PURE__ */ T(
            `image`,
            {
              width: r ? i : 1,
              height: r ? a : 1,
              href: c,
              preserveAspectRatio: `none`,
              transform: r ? void 0 : n,
              x: r ? 0 : void 0,
              y: r ? 0 : void 0,
            },
            c
          ),
        });
      }),
      (ZE = /* @__PURE__ */ ir()),
      (QE = class {
        id;
        svg;
        innerHTML;
        viewBox;
        count;
        constructor(e, t, n, r, i = 0) {
          ((this.id = e),
            (this.svg = t),
            (this.innerHTML = n),
            (this.viewBox = r),
            (this.count = i));
        }
      }),
      ($E = `position: absolute; overflow: hidden; bottom: 0; left: 0; width: 0; height: 0; z-index: 0; contain: strict`),
      (eD = class {
        entries = /* @__PURE__ */ new Map();
        vectorSetItems = /* @__PURE__ */ new Map();
        debugGetEntries() {
          return this.entries;
        }
        subscribe(e, t, n, r) {
          if (!e || e === ``) return ``;
          let i = this.entries.get(e);
          if (!i) {
            n ||= `svg${String(jb(e))}_${String(e.length)}`;
            let a = e,
              o,
              s = Hg(e);
            (s &&
              (t && Ug(s, n),
              (s.id = n),
              (o = Jg(s)),
              s.removeAttribute(`xmlns`),
              s.removeAttribute(`xlink`),
              s.removeAttribute(`xmlns:xlink`),
              (a = s.outerHTML)),
              (i = this.createDOMElementFor(a, n, o, r)),
              this.entries.set(e, i));
          }
          return ((i.count += 1), i.innerHTML);
        }
        getViewBox(e) {
          if (e && e !== ``) return this.entries.get(e)?.viewBox;
        }
        unsubscribe(e) {
          if (!e || e === ``) return;
          let t = this.entries.get(e);
          t && (--t.count, !(t.count > 0) && setTimeout(() => this.maybeRemoveEntry(e), 5e3));
        }
        maybeRemoveEntry(e) {
          let t = this.entries.get(e);
          t && (t.count > 0 || (this.entries.delete(e), this.removeDOMElement(t)));
        }
        removeDOMElement(e) {
          ZE && document?.getElementById(e.id)?.remove();
        }
        getOrCreateTemplateContainer() {
          let e = document.getElementById(`svg-templates`);
          if (e) return e;
          let t = document.createElement(`div`);
          return (
            (t.id = `svg-templates`),
            (t.ariaHidden = `true`),
            (t.style.cssText = $E),
            document.body.appendChild(t),
            t
          );
        }
        maybeAppendTemplate(e, t) {
          if (document.getElementById(e)) return;
          let n = document.createElement(`div`);
          n.innerHTML = t;
          let r = n.firstElementChild;
          r && ((r.id = e), this.getOrCreateTemplateContainer().appendChild(r));
        }
        createDOMElementFor(e, t, n, r) {
          ZE && this.maybeAppendTemplate(t, e);
          let i = n ? `0 0 ${n.width} ${n.height}` : void 0,
            a = i ? ` viewBox="${i}"` : ``;
          return new QE(
            t,
            e,
            `<svg style="width:100%;height:100%;${r ? `overflow: visible;` : ``}"${a}><use href="#${t}"/></svg>`,
            i
          );
        }
        template(e, t) {
          return (
            this.vectorSetItems.get(e) ||
              (this.vectorSetItems.set(e, { svg: t, count: 0 }), !ZE) ||
              this.maybeAppendTemplate(e, t),
            `#${e}`
          );
        }
        subscribeToTemplate(e) {
          let t = this.vectorSetItems.get(e);
          if (t)
            return (
              t.count++,
              () => {
                let t = this.vectorSetItems.get(e);
                t &&
                  (t.count--,
                  !(t.count > 0) &&
                    setTimeout(() => {
                      this.vectorSetItems.get(e)?.count ||
                        (this.vectorSetItems.delete(e),
                        ZE && document?.getElementById(e)?.remove());
                    }, 5e3));
              }
            );
        }
        clear() {
          this.entries.clear();
        }
        generateTemplates() {
          let e = [];
          return (
            e.push(`<div id="svg-templates" style="${$E}" aria-hidden="true">`),
            this.entries.forEach((t) => e.push(t.svg)),
            this.vectorSetItems.forEach((t, n) => {
              let r = t.svg;
              e.push(r.includes(`id="${n}"`) ? r : r.replace(/^<svg/u, `<svg id="${n}"`));
            }),
            e.push(`</div>`),
            e.join(`
`)
          );
        }
      }),
      (tD = /* @__PURE__ */ new eD()),
      (nD = {
        cm: 96 / 2.54,
        mm: 96 / 2.54 / 10,
        Q: 96 / 2.54 / 40,
        in: 96,
        pc: 16,
        pt: 96 / 72,
        px: 1,
        em: 16,
        ex: 8,
        ch: 8,
        rem: 16,
      }),
      (rD = /* @__PURE__ */ E(function (e, t) {
        let n = ls(),
          r = Os(e),
          i = A.useRef(null),
          a = t ?? i,
          o = oE();
        return (
          Ps(e, i),
          /* @__PURE__ */ T(aD, {
            ...e,
            innerRef: a,
            parentSize: n,
            layoutId: r,
            providedWindow: o,
          })
        );
      })),
      (iD = 5e4),
      (aD = class e extends Ab {
        static supportsConstraints = !0;
        static defaultSVGProps = {
          left: void 0,
          right: void 0,
          top: void 0,
          bottom: void 0,
          style: void 0,
          _constraints: { enabled: !0, aspectRatio: null },
          parentSize: 0,
          rotation: 0,
          visible: !0,
          svg: ``,
          shadows: [],
        };
        static defaultProps = { ...Ab.defaultProps, ...e.defaultSVGProps };
        static frame(e) {
          return os(e, e.parentSize || 0);
        }
        container = A.createRef();
        svgElement = null;
        setSVGElement = (e) => {
          ((this.svgElement = e), this.setLayerElement(e));
        };
        previouslyRenderedSVG = ``;
        get frame() {
          return os(this.props, this.props.parentSize || 0);
        }
        unmountedSVG = ``;
        componentDidMount() {
          if (this.unmountedSVG) {
            let { svgContentId: e } = this.props,
              t = e ? `svg${e}` : null;
            (tD.subscribe(this.unmountedSVG, !e, t),
              (this.previouslyRenderedSVG = this.unmountedSVG));
          }
          this.props.svgContentId || Qg(this.container, this.props);
        }
        componentWillUnmount() {
          (tD.unsubscribe(this.previouslyRenderedSVG),
            (this.unmountedSVG = this.previouslyRenderedSVG),
            (this.previouslyRenderedSVG = ``));
        }
        componentDidUpdate(e) {
          if ((super.componentDidUpdate(e), this.props.svgContentId)) return;
          let { fill: t } = this.props;
          (ab.isImageObject(t) &&
            ab.isImageObject(e.fill) &&
            t.src !== e.fill.src &&
            zs(this.svgElement, `fill`, null, !1),
            Qg(this.container, this.props));
        }
        collectLayout(e, t) {
          if (this.props.withExternalLayout) {
            ((t.width = `100%`), (t.height = `100%`), (t.aspectRatio = `inherit`));
            return;
          }
          let n = this.frame,
            {
              rotation: r,
              intrinsicWidth: i,
              intrinsicHeight: a,
              width: o,
              height: s,
            } = this.props,
            c = py.getNumber(r);
          if (
            ((e.opacity = K(this.props.opacity) ? this.props.opacity : 1), U.hasRestrictions() && n)
          ) {
            (Object.assign(e, {
              transform: `translate(${n.x}px, ${n.y}px) rotate(${c.toFixed(4)}deg)`,
              width: `${n.width}px`,
              height: `${n.height}px`,
            }),
              rs(this.props) && (e.position = `absolute`));
            let r = n.width / (i || 1),
              o = n.height / (a || 1);
            t.transformOrigin = `top left`;
            let { zoom: s, target: l } = xt;
            if (l === U.export) {
              let e = s > 1 ? s : 1;
              ((t.transform = `scale(${r * e}, ${o * e})`), (t.zoom = 1 / e));
            } else t.transform = `scale(${r}, ${o})`;
            i && a && ((t.width = i), (t.height = a));
            return;
          }
          let { left: l, right: u, top: d, bottom: f } = this.props;
          (Object.assign(e, {
            left: l,
            right: u,
            top: d,
            bottom: f,
            width: o,
            height: s,
            rotate: c,
          }),
            Object.assign(t, { left: 0, top: 0, bottom: 0, right: 0, position: `absolute` }));
        }
        render() {
          let {
            id: e,
            visible: t,
            style: n,
            fill: r,
            svg: i,
            intrinsicHeight: a,
            intrinsicWidth: o,
            title: s,
            description: c,
            layoutId: l,
            className: u,
            variants: d,
            withExternalLayout: f,
            innerRef: p,
            svgContentId: m,
            height: h,
            opacity: _,
            width: v,
            requiresOverflowVisible: y,
            ...b
          } = this.props;
          if (!f && (!t || !e)) return null;
          let x = e ?? l ?? `svg`,
            S = this.frame,
            w = S || { width: o || 100, height: a || 100 },
            E = { ...n, imageRendering: `pixelated`, flexShrink: 0 },
            D = {};
          (this.collectLayout(E, D),
            hl(this.props, E),
            bl(this.props, E),
            Ab.applyWillChange(this.props, E, !1));
          let O = null;
          if (typeof r == `string` || Y.isColorObject(r)) {
            let e = Y.isColorObject(r) ? r.initialValue || Y.toRgbString(r) : r;
            ((E.fill = e), (E.color = e));
          } else if (Rb.isLinearGradient(r)) {
            let t = r,
              n = `${encodeURI(e || ``)}g${Rb.hash(t)}`;
            E.fill = `url(#${n})`;
            let { stops: i, x1: a, x2: o, y1: s, y2: c } = Mg(t, x);
            O = /* @__PURE__ */ T(`svg`, {
              ref: this.setSVGElement,
              width: `100%`,
              height: `100%`,
              style: { position: `absolute` },
              role: `presentation`,
              children: /* @__PURE__ */ T(`linearGradient`, {
                id: n,
                x1: a,
                x2: o,
                y1: s,
                y2: c,
                children: i.map((e, t) =>
                  /* @__PURE__ */ T(
                    `stop`,
                    { offset: e.position, stopColor: e.color, stopOpacity: e.alpha },
                    t
                  )
                ),
              }),
            });
          } else if (Bb.isRadialGradient(r)) {
            let t = r,
              n = `${encodeURI(e || ``)}g${Bb.hash(t)}`;
            E.fill = `url(#${n})`;
            let i = Ng(t, x);
            O = /* @__PURE__ */ T(`svg`, {
              ref: this.setSVGElement,
              width: `100%`,
              height: `100%`,
              style: { position: `absolute` },
              role: `presentation`,
              children: /* @__PURE__ */ T(`radialGradient`, {
                id: n,
                cy: t.centerAnchorY,
                cx: t.centerAnchorX,
                r: t.widthFactor,
                children: i.stops.map((e, t) =>
                  /* @__PURE__ */ T(
                    `stop`,
                    { offset: e.position, stopColor: e.color, stopOpacity: e.alpha },
                    t
                  )
                ),
              }),
            });
          } else if (ab.isImageObject(r)) {
            let e = Rg(r, w, x);
            e &&
              ((E.fill = `url(#${e.id})`),
              (O = /* @__PURE__ */ T(`svg`, {
                ref: this.setSVGElement,
                width: `100%`,
                height: `100%`,
                style: { position: `absolute` },
                role: `presentation`,
                children: /* @__PURE__ */ T(`defs`, { children: /* @__PURE__ */ T(XE, { ...e }) }),
              })));
          }
          let k = { "data-framer-component-type": `SVG` },
            ee = !S;
          Object.assign(k, ws(ee ? this.props.center : void 0, this.props.style));
          let A =
              !y &&
              !O &&
              !E.fill &&
              !E.background &&
              !E.backgroundImage &&
              i.length < iD &&
              !Yg(i) &&
              !Xg(i),
            j = null;
          if (A)
            ((E.backgroundSize = `100% 100%`),
              (E.backgroundImage = Qe(i)),
              tD.unsubscribe(this.previouslyRenderedSVG),
              (this.previouslyRenderedSVG = ``));
          else {
            let e = m ? `svg${m}` : null,
              t = tD.subscribe(i, !m, e, y);
            (tD.unsubscribe(this.previouslyRenderedSVG),
              (this.previouslyRenderedSVG = i),
              Zg(E) && (E.overflow = `hidden`),
              (j = /* @__PURE__ */ C(g, {
                children: [
                  O,
                  /* @__PURE__ */ T(
                    `div`,
                    {
                      className: `svgContainer`,
                      style: D,
                      ref: this.container,
                      dangerouslySetInnerHTML: { __html: t },
                    },
                    ab.isImageObject(r) ? r.src : ``
                  ),
                ],
              })));
          }
          let M = _s(this.props.as),
            { href: te, target: N, rel: P, onClick: ne, onTap: re } = this.props,
            ie = s || c;
          return /* @__PURE__ */ T(M, {
            ...k,
            ...ag(Gy(b)),
            layoutId: l,
            transformTemplate: ee ? Ds(this.props.center) : void 0,
            id: e,
            ref: p,
            style: E,
            className: u,
            variants: d,
            tabIndex: this.props.tabIndex,
            role: ie ? `img` : void 0,
            "aria-label": s,
            "aria-description": c,
            "aria-hidden": ie ? void 0 : `true`,
            onTap: re,
            onClick: ne,
            href: te,
            target: N,
            rel: P,
            children: j,
          });
        }
      }),
      (oD = /* @__PURE__ */ Ss(rD)),
      (sD = 1e3),
      (cD = `Variable`),
      (lD = `explicitInter`),
      (Ne.prototype.addChild = function ({ transformer: e = (e) => e }) {
        let t = Ie(e(this.get()));
        return (this.onChange((n) => t.set(e(n))), t);
      }));
  }))();
}
export {
  ZS as $,
  dl as A,
  Vh as At,
  t_ as B,
  Vx as C,
  Dn as Ct,
  oD as D,
  vb as Dt,
  JE as E,
  Ih as Et,
  Jx as F,
  Zt as Ft,
  V_ as G,
  $g as H,
  Gx as I,
  tt as It,
  uD as J,
  ca as K,
  qx as L,
  Ut as Lt,
  Sl as M,
  u_ as Mt,
  $y as N,
  fv as Nt,
  RS as O,
  Lh as Ot,
  m_ as P,
  U as Pt,
  $i as Q,
  Kx as R,
  Xt as Rt,
  cC as S,
  ih as St,
  yw as T,
  Vg as Tt,
  pl as U,
  n_ as V,
  ah as W,
  y_ as X,
  rn as Y,
  bs as Z,
  O_ as _,
  wo as _t,
  LS as a,
  d_ as at,
  Pr as b,
  wa as bt,
  xo as c,
  tD as ct,
  _E as d,
  lu as dt,
  Ca as et,
  kE as f,
  On as ft,
  iC as g,
  Gu as gt,
  NE as h,
  ph as ht,
  SS as i,
  f_ as it,
  bb as j,
  Pl as jt,
  e_ as k,
  yS as kt,
  CE as l,
  Yi as lt,
  aC as m,
  Hu as mt,
  ld as n,
  _h as nt,
  bx as o,
  od as ot,
  Ix as p,
  xn as pt,
  en as q,
  cu as r,
  pa as rt,
  eE as s,
  ES as st,
  ad as t,
  ZT as tt,
  HC as u,
  lh as ut,
  CC as v,
  Dr as vt,
  JT as w,
  yn as wt,
  Sp as x,
  xh as xt,
  sy as y,
  Er as yt,
  _b as z,
};
//# sourceMappingURL=framer.Dcw9ntq7.mjs.map
