import { t as e } from "./rolldown-runtime.Bi-D_2cA.mjs";
import {
  F as t,
  M as n,
  T as r,
  b as i,
  j as a,
  l as o,
  o as s,
  p as c,
  s as l,
  w as ee,
} from "./react.BF5K0J5z.mjs";
import { C as u, a as te, r as ne, t as d } from "./motion.Cn2ykAj0.mjs";
import {
  C as f,
  Dt as p,
  E as m,
  J as re,
  M as h,
  St as ie,
  V as g,
  W as _,
  bt as ae,
  dt as oe,
  ft as se,
  gt as v,
  ht as ce,
  jt as y,
  k as b,
  mt as le,
  p as x,
  tt as S,
  vt as ue,
  y as de,
  yt as fe,
} from "./framer.Dcw9ntq7.mjs";
import {
  A as C,
  I as pe,
  L as w,
  O as me,
  R as T,
  d as E,
  f as D,
  j as O,
  k,
  p as A,
  u as he,
  z as ge,
} from "./toplevel-deps.D1h51CO2.mjs";
import { i as j, n as M, r as N, t as _e } from "./AGwqkS8yv.HqAUoVK_.mjs";
import {
  a as ve,
  c as ye,
  i as P,
  n as F,
  o as be,
  r as xe,
  s as Se,
  t as Ce,
} from "./cHgOnkB6N.oljun3PI.mjs";
import { a as we, i as Te, o as Ee, r as De } from "./shared-lib.DDY_8GA2.mjs";
import { i as Oe, n as ke, r as Ae, t as je } from "./IN_YoFu35._DwAeTZP.mjs";
import { i as Me, t as Ne } from "./IypiBklYh.DHiAaO7X.mjs";
import { a as Pe, i as Fe } from "./wW89XhahX.I61GMjN8.mjs";
var I, L, R, z, B, V, H, U, W, G, K, q, J, Y, X, Z, Ie, Le, Q, Re;
function $() {
  return ($ = e(() => {
    (l(),
      re(),
      d(),
      r(),
      Me(),
      j(),
      P(),
      Oe(),
      ye(),
      Ee(),
      ge(),
      A(),
      O(),
      Fe(),
      (I = y(m)),
      (L = {
        c0G_P03HO: `(min-width: 810px) and (max-width: 1199.98px)`,
        IcbUj543G: `(min-width: 1200px)`,
        pgAcgycM7: `(max-width: 809.98px)`,
      }),
      (R = []),
      (z = `framer-FpXWd`),
      (B = {
        c0G_P03HO: `framer-v-1pky5z6`,
        IcbUj543G: `framer-v-15bhwh1`,
        pgAcgycM7: `framer-v-4hb62f`,
      }),
      (V = (e, t, n) => (e && t ? `position` : n)),
      (H = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: { bounce: 0.1, delay: 0.2, duration: 1.2, type: `spring` },
        x: 0,
        y: 0,
      }),
      (U = {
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
      (W = (e, t, n) => {
        if (typeof e != `string`) return ``;
        let r = new Date(e);
        if (isNaN(r.getTime())) return ``;
        let i = `en-US`;
        try {
          return r.toLocaleString(n || i, t);
        } catch {
          return r.toLocaleString(i, t);
        }
      }),
      (G = { dateStyle: `medium`, timeZone: `UTC` }),
      (K = (e, t) => W(e, G, t)),
      (q = (e, t) =>
        typeof e == `string` && typeof t == `string`
          ? t + e
          : typeof e == `string`
            ? e
            : typeof t == `string`
              ? t
              : ``),
      (J = { Desktop: `IcbUj543G`, Phone: `pgAcgycM7`, Tablet: `c0G_P03HO` }),
      (Y = ({ value: e }) =>
        v()
          ? null
          : /*#__PURE__*/ s(`style`, {
              dangerouslySetInnerHTML: { __html: e },
              "data-framer-html-style": ``,
            })),
      (X = (e) => ({
        from: { alias: `wW89XhahX`, data: Ne, type: `Collection` },
        select: [
          { collection: `wW89XhahX`, name: `zkALHXAAN`, type: `Identifier` },
          { collection: `wW89XhahX`, name: `WuKnbyBm2`, type: `Identifier` },
          { collection: `wW89XhahX`, name: `Aho95WUaL`, type: `Identifier` },
        ],
        where: e,
      })),
      (Z = ({ height: e, id: t, width: n, ...r }) => ({
        ...r,
        variant: J[r.variant] ?? r.variant ?? `IcbUj543G`,
      })),
      (Ie = /*#__PURE__*/ c(function (e, r) {
        let c = i(null),
          l = r ?? c,
          d = ee(),
          { activeLocale: p, setLocale: re } = fe();
        oe();
        let g = se(),
          [v] = ie(X(_(g, `wW89XhahX`))),
          y = (e) => {
            if (!v) throw new de(`No data matches path variables: ${JSON.stringify(g)}`);
            return v[e];
          },
          {
            style: b,
            className: S,
            layoutId: C,
            variant: w,
            zkALHXAAN: T = y(`zkALHXAAN`) ?? ``,
            WuKnbyBm2: E = y(`WuKnbyBm2`),
            Aho95WUaL: D = y(`Aho95WUaL`) ?? ``,
            ...O
          } = Z(e),
          k = n(() => Pe({ zkALHXAAN: T }, p), [T, p]);
        ae(k);
        let [A, ge] = ce(w, L, !1),
          j = h(z, De, pe, je, Ce, he, _e, ve, me),
          M = a(x)?.isLayoutTemplate,
          N = !!a(te)?.transition?.layout,
          ye = V(M, N),
          P = ue(),
          F = q(K(E, P), `Last Updated: `);
        return (
          le({}),
          /*#__PURE__*/ s(x.Provider, {
            value: {
              activeVariantId: A,
              humanReadableVariantMap: J,
              primaryVariantId: `IcbUj543G`,
              variantClassNames: B,
            },
            children: /*#__PURE__*/ o(ne, {
              id: C ?? d,
              children: [
                /*#__PURE__*/ s(Y, {
                  value: `html body { background: var(--token-16f611a0-10c0-49b1-98b2-1a599986ff2e, rgb(250, 250, 250)); }`,
                }),
                /*#__PURE__*/ s(u.div, {
                  ...O,
                  className: h(j, `framer-15bhwh1`, S),
                  ref: l,
                  style: { ...b },
                  children: /*#__PURE__*/ s(u.main, {
                    className: `framer-zlzfzl`,
                    "data-framer-name": `Main`,
                    layout: ye,
                    children: /*#__PURE__*/ s(`section`, {
                      className: `framer-d72fuz`,
                      "data-framer-name": `Hero`,
                      children: /*#__PURE__*/ o(`div`, {
                        className: `framer-3r49xi`,
                        "data-framer-name": `Container`,
                        children: [
                          /*#__PURE__*/ o(`div`, {
                            className: `framer-2uec0e`,
                            "data-framer-name": `Headline`,
                            children: [
                              /*#__PURE__*/ s(f, {
                                breakpoint: A,
                                overrides: {
                                  pgAcgycM7: {
                                    children: /*#__PURE__*/ s(t, {
                                      children: /*#__PURE__*/ s(`h1`, {
                                        className: `framer-styles-preset-s5fotf`,
                                        "data-styles-preset": `IXvLG8J6p`,
                                        dir: `auto`,
                                        style: {
                                          "--framer-text-alignment": `left`,
                                          "--framer-text-color": `var(--token-1ef9e3a0-a7df-44ca-bec3-2c6070b20405, rgb(17, 17, 17))`,
                                        },
                                        children: `Privacy Policy`,
                                      }),
                                    }),
                                  },
                                },
                                children: /*#__PURE__*/ s(I, {
                                  __fromCanvasComponent: !0,
                                  animate: H,
                                  children: /*#__PURE__*/ s(t, {
                                    children: /*#__PURE__*/ s(`h1`, {
                                      className: `framer-styles-preset-s5fotf`,
                                      "data-styles-preset": `IXvLG8J6p`,
                                      dir: `auto`,
                                      style: {
                                        "--framer-text-color": `var(--token-1ef9e3a0-a7df-44ca-bec3-2c6070b20405, rgb(17, 17, 17))`,
                                      },
                                      children: `Terms of Service`,
                                    }),
                                  }),
                                  className: `framer-1wbfo1y`,
                                  "data-framer-appear-id": `1wbfo1y`,
                                  "data-framer-name": `Title`,
                                  fonts: [`Inter`],
                                  initial: U,
                                  optimized: !0,
                                  text: T,
                                  verticalAlignment: `center`,
                                  withExternalLayout: !0,
                                }),
                              }),
                              /*#__PURE__*/ s(f, {
                                breakpoint: A,
                                overrides: {
                                  pgAcgycM7: {
                                    children: /*#__PURE__*/ s(t, {
                                      children: /*#__PURE__*/ s(`p`, {
                                        className: `framer-styles-preset-1jyfdru`,
                                        "data-styles-preset": `nBG6kvhVn`,
                                        dir: `auto`,
                                        style: {
                                          "--framer-text-alignment": `left`,
                                          "--framer-text-color": `var(--token-7a4abf4f-f022-4317-96d1-4d64f8c7d124, rgba(17, 17, 17, 0.7))`,
                                        },
                                        children: `Last Updated: Apr 22, 2026`,
                                      }),
                                    }),
                                  },
                                },
                                children: /*#__PURE__*/ s(m, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ s(t, {
                                    children: /*#__PURE__*/ s(`p`, {
                                      className: `framer-styles-preset-1jyfdru`,
                                      "data-styles-preset": `nBG6kvhVn`,
                                      dir: `auto`,
                                      style: {
                                        "--framer-text-alignment": `center`,
                                        "--framer-text-color": `var(--token-7a4abf4f-f022-4317-96d1-4d64f8c7d124, rgba(17, 17, 17, 0.7))`,
                                      },
                                      children: `Last Updated: Apr 22, 2026`,
                                    }),
                                  }),
                                  className: `framer-kzyw1y`,
                                  "data-framer-name": `Description`,
                                  fonts: [`Inter`],
                                  text: /*#__PURE__*/ s(`time`, { dateTime: E, children: F }),
                                  verticalAlignment: `center`,
                                  withExternalLayout: !0,
                                }),
                              }),
                            ],
                          }),
                          /*#__PURE__*/ s(m, {
                            __fromCanvasComponent: !0,
                            children: D,
                            className: `framer-klue04`,
                            "data-framer-name": `Description`,
                            fonts: [`Inter`],
                            stylesPresetsClassNames: {
                              a: `framer-styles-preset-a8sao0`,
                              h1: `framer-styles-preset-s5fotf`,
                              h2: `framer-styles-preset-lq7n5f`,
                              h3: `framer-styles-preset-qq5w07`,
                              h4: `framer-styles-preset-19n25u9`,
                              h5: `framer-styles-preset-1efpdce`,
                              h6: `framer-styles-preset-1oliqa8`,
                              p: `framer-styles-preset-1jyfdru`,
                            },
                            verticalAlignment: `center`,
                            withExternalLayout: !0,
                          }),
                        ],
                      }),
                    }),
                  }),
                }),
                /*#__PURE__*/ s(`div`, { id: `overlay` }),
              ],
            }),
          })
        );
      })),
      (Le = [
        `@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }`,
        `.framer-FpXWd.framer-bodriy, .framer-FpXWd .framer-bodriy { display: block; }`,
        `.framer-FpXWd.framer-15bhwh1 { align-content: center; align-items: center; background-color: var(--token-16f611a0-10c0-49b1-98b2-1a599986ff2e, #fafafa); display: flex; flex-direction: column; flex-wrap: nowrap; gap: 160px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 140px 20px 140px 20px; position: relative; width: 1200px; }`,
        `.framer-FpXWd .framer-zlzfzl { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-FpXWd .framer-d72fuz { align-content: center; align-items: center; background-color: var(--token-16f611a0-10c0-49b1-98b2-1a599986ff2e, #111113); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 48px; height: min-content; justify-content: flex-start; overflow: visible; padding: 150px 40px 96px 40px; position: relative; width: 100%; }`,
        `.framer-FpXWd .framer-3r49xi { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 64px; height: min-content; justify-content: center; max-width: 1120px; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
        `.framer-FpXWd .framer-2uec0e { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 12px; height: min-content; justify-content: flex-start; overflow: hidden; padding: 0px; position: relative; width: 100%; }`,
        `.framer-FpXWd .framer-1wbfo1y { --framer-paragraph-spacing: 0px; flex: none; height: auto; max-width: 650px; position: relative; white-space: pre-wrap; width: 100%; will-change: var(--framer-will-change-effect-override, transform); word-break: break-word; word-wrap: break-word; }`,
        `.framer-FpXWd .framer-kzyw1y { --framer-paragraph-spacing: 0px; flex: none; height: auto; max-width: 400px; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-FpXWd .framer-klue04 { --framer-paragraph-spacing: 0px; flex: none; height: auto; max-width: 600px; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        ...Te,
        ...w,
        ...ke,
        ...F,
        ...E,
        ...M,
        ...be,
        ...k,
        `@media (min-width: 810px) and (max-width: 1199.98px) { .framer-FpXWd.framer-15bhwh1 { width: 810px; }}`,
        `@media (max-width: 809.98px) { .framer-FpXWd.framer-15bhwh1 { width: 390px; } .framer-FpXWd .framer-d72fuz { padding: 150px 24px 96px 24px; } .framer-FpXWd .framer-3r49xi { gap: 48px; } .framer-FpXWd .framer-2uec0e { align-content: flex-start; align-items: flex-start; }}`,
      ]),
      (Q = p(Ie, Le, `framer-FpXWd`)),
      (Q.displayName = `Legal`),
      (Q.defaultProps = { height: 2702, width: 1200 }),
      b(
        Q,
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
          ...g(we),
          ...g(T),
          ...g(Ae),
          ...g(xe),
          ...g(D),
          ...g(N),
          ...g(Se),
          ...g(C),
        ],
        { supportsExplicitInterCodegen: !0 }
      ),
      (Q.loader = {
        load: (e, t) => {
          let n = t.locale;
          return Promise.allSettled([S.get(X(_(t.pathVariables, `wW89XhahX`)), n).preload()]);
        },
      }),
      (Re = {
        exports: {
          Props: { type: `tsType`, annotations: { framerContractVersion: `1` } },
          default: {
            type: `reactComponent`,
            name: `FramerwW89XhahX`,
            slots: [],
            annotations: {
              framerAutoSizeImages: `true`,
              framerLayoutTemplateFlowEffect: `true`,
              framerCanvasComponentVariantDetails: `{"propertyName":"variant","data":{"default":{"layout":["fixed","auto"]},"c0G_P03HO":{"layout":["fixed","auto"]},"pgAcgycM7":{"layout":["fixed","auto"]}}}`,
              framerIntrinsicWidth: `1200`,
              framerResponsiveScreen: `true`,
              framerContractVersion: `1`,
              framerColorSyntax: `true`,
              framerIntrinsicHeight: `2702`,
              framerScrollSections: `false`,
              framerComponentViewportWidth: `true`,
              framerDisplayContentsDiv: `false`,
              framerImmutableVariables: `true`,
              framerAcceptsLayoutTemplate: `true`,
            },
          },
          queryParamNames: { type: `variable`, annotations: { framerContractVersion: `1` } },
          __FramerMetadata__: { type: `variable` },
        },
      }));
  }))();
}
$();
export { Re as __FramerMetadata__, Q as default, R as queryParamNames };
//# sourceMappingURL=TkdY3BsSK8AY9qcvvKvpHmwKNxLhZRE6LWf0HiISW-I.CiplcK2k.mjs.map
