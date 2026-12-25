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
import { C as u, a as te, r as ne, t as re } from "./motion.Cn2ykAj0.mjs";
import {
  B as d,
  C as f,
  Dt as ie,
  E as p,
  J as m,
  M as h,
  P as g,
  T as _,
  V as v,
  a as y,
  bt as ae,
  dt as oe,
  gt as b,
  ht as se,
  i as ce,
  it as x,
  jt as S,
  k as C,
  mt as w,
  p as T,
  wt as le,
  yt as ue,
} from "./framer.Dcw9ntq7.mjs";
import { F as de, M as E, N as D, P as O, a as k, r as A } from "./toplevel-deps.D1h51CO2.mjs";
import { a as j, i as fe, o as pe, r as M } from "./shared-lib.DDY_8GA2.mjs";
import { n as N, r as P } from "./zfuYBavYC.DzcgO59Q.mjs";
var F, I, L, R, z, B, V, H, U, W, G, K, q, J, Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    (l(),
      m(),
      re(),
      r(),
      k(),
      pe(),
      de(),
      N(),
      (F = S(p)),
      (I = d(A)),
      (L = {
        gvZjUBBOv: `(min-width: 810px) and (max-width: 1199.98px)`,
        hFwxn7Pn2: `(min-width: 1200px)`,
        PIao3OdEl: `(max-width: 809.98px)`,
      }),
      (R = []),
      (z = `framer-LRVmr`),
      (B = {
        gvZjUBBOv: `framer-v-172djv2`,
        hFwxn7Pn2: `framer-v-aeusw6`,
        PIao3OdEl: `framer-v-1mod9v4`,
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
      (W = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: { bounce: 0.1, delay: 0.4, duration: 1.2, type: `spring` },
        x: 0,
        y: 0,
      }),
      (G = (...e) => {
        for (let t of e) if (t && typeof t == `string`) return t;
      }),
      (K = { Desktop: `hFwxn7Pn2`, Phone: `PIao3OdEl`, Tablet: `gvZjUBBOv` }),
      (q = ({ value: e }) =>
        b()
          ? null
          : /*#__PURE__*/ s(`style`, {
              dangerouslySetInnerHTML: { __html: e },
              "data-framer-html-style": ``,
            })),
      (J = ({ height: e, id: t, width: n, ...r }) => ({
        ...r,
        variant: K[r.variant] ?? r.variant ?? `hFwxn7Pn2`,
      })),
      (Y = /*#__PURE__*/ c(function (e, r) {
        let c = i(null),
          l = r ?? c;
        ee();
        let { activeLocale: re, contentLocale: d, setLocale: ie } = ue(),
          p = oe(),
          { style: m, className: g, layoutId: v, variant: b, ...x } = J(e),
          S = n(() => P({}, d), [d]);
        ae(S);
        let [C, de] = se(b, L, !1),
          D = h(z, M, E),
          O = a(T)?.isLayoutTemplate,
          k = !!a(te)?.transition?.layout,
          j = V(O, k);
        return (
          le(),
          w({}),
          /*#__PURE__*/ s(T.Provider, {
            value: {
              activeVariantId: C,
              humanReadableVariantMap: K,
              primaryVariantId: `hFwxn7Pn2`,
              variantClassNames: B,
            },
            children: /*#__PURE__*/ o(ne, {
              id: v ?? `zfuYBavYC`,
              children: [
                /*#__PURE__*/ s(q, {
                  value: `html body { background: var(--token-16f611a0-10c0-49b1-98b2-1a599986ff2e, rgb(250, 250, 250)); }`,
                }),
                /*#__PURE__*/ s(u.div, {
                  ...x,
                  className: h(D, `framer-aeusw6`, g),
                  ref: l,
                  style: { ...m },
                  children: /*#__PURE__*/ s(u.main, {
                    className: `framer-xdesxq`,
                    "data-framer-name": `Main`,
                    layout: j,
                    children: /*#__PURE__*/ s(`section`, {
                      className: `framer-1pcbst1`,
                      "data-framer-name": `Hero`,
                      children: /*#__PURE__*/ o(`div`, {
                        className: `framer-1hzcpa7`,
                        "data-framer-name": `Title`,
                        children: [
                          /*#__PURE__*/ o(`div`, {
                            className: `framer-vd6k87`,
                            "data-framer-name": `Title + Subtitle`,
                            children: [
                              /*#__PURE__*/ s(F, {
                                __fromCanvasComponent: !0,
                                animate: H,
                                children: /*#__PURE__*/ s(t, {
                                  children: /*#__PURE__*/ s(`h1`, {
                                    className: `framer-styles-preset-s5fotf`,
                                    "data-styles-preset": `IXvLG8J6p`,
                                    dir: `auto`,
                                    children: `Thank you!`,
                                  }),
                                }),
                                className: `framer-5a863b`,
                                "data-framer-appear-id": `5a863b`,
                                "data-framer-name": `Title`,
                                fonts: [`Inter`],
                                initial: U,
                                optimized: !0,
                                verticalAlignment: `center`,
                                withExternalLayout: !0,
                              }),
                              /*#__PURE__*/ s(F, {
                                __fromCanvasComponent: !0,
                                animate: W,
                                children: /*#__PURE__*/ s(t, {
                                  children: /*#__PURE__*/ s(`p`, {
                                    className: `framer-styles-preset-o2x06q`,
                                    "data-styles-preset": `pWARBbc57`,
                                    dir: `auto`,
                                    style: { "--framer-text-alignment": `center` },
                                    children: `We’ve received your message and will be in touch soon. In the meantime, feel free to explore the rest of the site.`,
                                  }),
                                }),
                                className: `framer-1e4qgfo`,
                                "data-framer-appear-id": `1e4qgfo`,
                                "data-framer-name": `Description`,
                                fonts: [`Inter`],
                                initial: U,
                                optimized: !0,
                                verticalAlignment: `center`,
                                withExternalLayout: !0,
                              }),
                            ],
                          }),
                          /*#__PURE__*/ s(_, {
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
                              /*#__PURE__*/ s(ce, {
                                height: 44,
                                y: (p?.y || 0) + 611,
                                children: /*#__PURE__*/ s(y, {
                                  className: `framer-11gugxm-container`,
                                  nodeId: `tpAtAvM5e`,
                                  scopeId: `zfuYBavYC`,
                                  children: /*#__PURE__*/ s(f, {
                                    breakpoint: C,
                                    overrides: {
                                      gvZjUBBOv: { gQthYzA39: e[1] },
                                      PIao3OdEl: { gQthYzA39: e[2] },
                                    },
                                    children: /*#__PURE__*/ s(A, {
                                      El9F8HrxX: !1,
                                      gQthYzA39: e[0],
                                      height: `100%`,
                                      id: `tpAtAvM5e`,
                                      jMQ3m6yRn: `Back to Homepage`,
                                      layoutId: `tpAtAvM5e`,
                                      style: { height: `100%` },
                                      variant: G(`sdqZYQAlU`),
                                      width: `100%`,
                                    }),
                                  }),
                                }),
                              }),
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
      (X = [
        `.framer-LRVmr.framer-180aa9j, .framer-LRVmr .framer-180aa9j { display: block; }`,
        `.framer-LRVmr.framer-aeusw6 { align-content: center; align-items: center; background-color: var(--token-16f611a0-10c0-49b1-98b2-1a599986ff2e, #fafafa); display: flex; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 1200px; }`,
        `.framer-LRVmr .framer-xdesxq { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-LRVmr .framer-1pcbst1 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 48px; height: min-content; justify-content: center; min-height: 100vh; overflow: visible; padding: 150px 40px 96px 40px; position: relative; width: 100%; }`,
        `.framer-LRVmr .framer-1hzcpa7 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
        `.framer-LRVmr .framer-vd6k87 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 12px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-LRVmr .framer-5a863b { --framer-paragraph-spacing: 0px; flex: none; height: auto; max-width: 650px; position: relative; white-space: pre-wrap; width: 100%; will-change: var(--framer-will-change-effect-override, transform); word-break: break-word; word-wrap: break-word; }`,
        `.framer-LRVmr .framer-1e4qgfo { --framer-paragraph-spacing: 0px; flex: none; height: auto; max-width: 500px; position: relative; white-space: pre-wrap; width: 100%; will-change: var(--framer-will-change-effect-override, transform); word-break: break-word; word-wrap: break-word; }`,
        `.framer-LRVmr .framer-11gugxm-container { flex: none; height: 44px; position: relative; width: auto; }`,
        ...fe,
        ...D,
        `@media (min-width: 810px) and (max-width: 1199.98px) { .framer-LRVmr.framer-aeusw6 { width: 810px; } .framer-LRVmr .framer-1pcbst1 { padding: 150px 24px 96px 24px; }}`,
        `@media (max-width: 809.98px) { .framer-LRVmr.framer-aeusw6 { width: 390px; } .framer-LRVmr .framer-1pcbst1 { padding: 150px 24px 96px 24px; }}`,
      ]),
      (Z = ie(Y, X, `framer-LRVmr`)),
      (Z.displayName = `404`),
      (Z.defaultProps = { height: 1161, width: 1200 }),
      C(
        Z,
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
          ...I,
          ...v(j),
          ...v(O),
        ],
        { supportsExplicitInterCodegen: !0 }
      ),
      (Z.loader = { load: (e, t) => x([() => g(A, {}, t)], t) }),
      (Q = {
        exports: {
          Props: { type: `tsType`, annotations: { framerContractVersion: `1` } },
          queryParamNames: { type: `variable`, annotations: { framerContractVersion: `1` } },
          default: {
            type: `reactComponent`,
            name: `FramerzfuYBavYC`,
            slots: [],
            annotations: {
              framerIntrinsicWidth: `1200`,
              framerDisplayContentsDiv: `false`,
              framerLayoutTemplateFlowEffect: `true`,
              framerAutoSizeImages: `true`,
              framerCanvasComponentVariantDetails: `{"propertyName":"variant","data":{"default":{"layout":["fixed","auto"]},"gvZjUBBOv":{"layout":["fixed","auto"]},"PIao3OdEl":{"layout":["fixed","auto"]}}}`,
              framerImmutableVariables: `true`,
              framerIntrinsicHeight: `1161`,
              framerComponentViewportWidth: `true`,
              framerColorSyntax: `true`,
              framerAcceptsLayoutTemplate: `true`,
              framerScrollSections: `false`,
              framerContractVersion: `1`,
              framerResponsiveScreen: `true`,
            },
          },
          __FramerMetadata__: { type: `variable` },
        },
      }));
  }))();
}
$();
export { Q as __FramerMetadata__, Z as default, R as queryParamNames };
//# sourceMappingURL=Tk3_RdsRiC_vQ9qntnIV5K7LNw2arajLubDK32wzJF0.CA6wbzX6.mjs.map
