import { t as e } from "./rolldown-runtime.Bi-D_2cA.mjs";
import {
  F as t,
  M as n,
  T as r,
  b as ee,
  j as i,
  l as a,
  o,
  p as s,
  s as c,
  w as l,
} from "./react.BF5K0J5z.mjs";
import { C as u, a as te, r as ne, t as d } from "./motion.Cn2ykAj0.mjs";
import {
  B as f,
  C as p,
  Dt as re,
  E as m,
  J as h,
  M as g,
  P as _,
  T as v,
  V as y,
  a as b,
  bt as ie,
  dt as ae,
  gt as x,
  ht as oe,
  i as se,
  jt as S,
  k as C,
  mt as w,
  p as T,
  wt as E,
  yt as D,
} from "./framer.Dcw9ntq7.mjs";
import { F as O, M as ce, N as le, P as k, a as A, r as j } from "./toplevel-deps.D1h51CO2.mjs";
import { a as M, i as N, o as ue, r as de } from "./shared-lib.DDY_8GA2.mjs";
import { n as fe, r as P } from "./Nvv2EHdv3.Bm1VqJ7F.mjs";
var F, I, L, R, z, B, V, H, U, W, G, K, q, J, Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    (c(),
      h(),
      d(),
      r(),
      A(),
      ue(),
      O(),
      fe(),
      (F = S(m)),
      (I = f(j)),
      (L = {
        B1YGR0tf7: `(min-width: 810px) and (max-width: 1199.98px)`,
        HA67beE5U: `(min-width: 1200px)`,
        MhxH5_TrV: `(max-width: 809.98px)`,
      }),
      (R = []),
      (z = `framer-6RtmW`),
      (B = {
        B1YGR0tf7: `framer-v-gw9qim`,
        HA67beE5U: `framer-v-1t317g8`,
        MhxH5_TrV: `framer-v-1r7ra3g`,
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
      (K = { Desktop: `HA67beE5U`, Phone: `MhxH5_TrV`, Tablet: `B1YGR0tf7` }),
      (q = ({ value: e }) =>
        x()
          ? null
          : /*#__PURE__*/ o(`style`, {
              dangerouslySetInnerHTML: { __html: e },
              "data-framer-html-style": ``,
            })),
      (J = ({ height: e, id: t, width: n, ...r }) => ({
        ...r,
        variant: K[r.variant] ?? r.variant ?? `HA67beE5U`,
      })),
      (Y = /*#__PURE__*/ s(function (e, r) {
        let s = ee(null),
          c = r ?? s,
          d = l(),
          { activeLocale: f, setLocale: re } = D(),
          m = ae(),
          { style: h, className: _, layoutId: y, variant: x, ...S } = J(e),
          C = n(() => P({}, f), [f]);
        ie(C);
        let [O, le] = oe(x, L, !1),
          k = g(z, de, ce),
          A = i(T)?.isLayoutTemplate,
          M = !!i(te)?.transition?.layout,
          N = V(A, M);
        return (
          E(),
          w({}),
          /*#__PURE__*/ o(T.Provider, {
            value: {
              activeVariantId: O,
              humanReadableVariantMap: K,
              primaryVariantId: `HA67beE5U`,
              variantClassNames: B,
            },
            children: /*#__PURE__*/ a(ne, {
              id: y ?? d,
              children: [
                /*#__PURE__*/ o(q, {
                  value: `html body { background: var(--token-16f611a0-10c0-49b1-98b2-1a599986ff2e, rgb(250, 250, 250)); }`,
                }),
                /*#__PURE__*/ o(u.div, {
                  ...S,
                  className: g(k, `framer-1t317g8`, _),
                  ref: c,
                  style: { ...h },
                  children: /*#__PURE__*/ o(u.main, {
                    className: `framer-121ewpq`,
                    "data-framer-name": `Main`,
                    layout: N,
                    children: /*#__PURE__*/ o(`section`, {
                      className: `framer-1i0ph6i`,
                      "data-framer-name": `Hero`,
                      children: /*#__PURE__*/ a(`div`, {
                        className: `framer-1vobzdc`,
                        "data-framer-name": `Title`,
                        children: [
                          /*#__PURE__*/ a(`div`, {
                            className: `framer-yyl9b8`,
                            "data-framer-name": `Title + Subtitle`,
                            children: [
                              /*#__PURE__*/ o(F, {
                                __fromCanvasComponent: !0,
                                animate: H,
                                children: /*#__PURE__*/ o(t, {
                                  children: /*#__PURE__*/ o(`h1`, {
                                    className: `framer-styles-preset-s5fotf`,
                                    "data-styles-preset": `IXvLG8J6p`,
                                    dir: `auto`,
                                    children: `This page doesn't exist`,
                                  }),
                                }),
                                className: `framer-jbvd3k`,
                                "data-framer-appear-id": `jbvd3k`,
                                "data-framer-name": `Title`,
                                fonts: [`Inter`],
                                initial: U,
                                optimized: !0,
                                verticalAlignment: `center`,
                                withExternalLayout: !0,
                              }),
                              /*#__PURE__*/ o(F, {
                                __fromCanvasComponent: !0,
                                animate: W,
                                children: /*#__PURE__*/ o(t, {
                                  children: /*#__PURE__*/ o(`p`, {
                                    className: `framer-styles-preset-o2x06q`,
                                    "data-styles-preset": `pWARBbc57`,
                                    dir: `auto`,
                                    style: { "--framer-text-alignment": `center` },
                                    children: `The page you're looking for may have moved or no longer exists.`,
                                  }),
                                }),
                                className: `framer-1p6n1xk`,
                                "data-framer-appear-id": `1p6n1xk`,
                                "data-framer-name": `Description`,
                                fonts: [`Inter`],
                                initial: U,
                                optimized: !0,
                                verticalAlignment: `center`,
                                withExternalLayout: !0,
                              }),
                            ],
                          }),
                          /*#__PURE__*/ o(v, {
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
                              /*#__PURE__*/ o(se, {
                                height: 44,
                                y: (m?.y || 0) + 0 + 0 + 0 + 0 + 150 + 249 + 0 + 212,
                                children: /*#__PURE__*/ o(b, {
                                  className: `framer-kn17eq-container`,
                                  nodeId: `ZC0x21Fv4`,
                                  scopeId: `Nvv2EHdv3`,
                                  children: /*#__PURE__*/ o(p, {
                                    breakpoint: O,
                                    overrides: {
                                      B1YGR0tf7: { gQthYzA39: e[1] },
                                      MhxH5_TrV: { gQthYzA39: e[2] },
                                    },
                                    children: /*#__PURE__*/ o(j, {
                                      El9F8HrxX: !1,
                                      gQthYzA39: e[0],
                                      height: `100%`,
                                      id: `ZC0x21Fv4`,
                                      jMQ3m6yRn: `Back to Homepage`,
                                      layoutId: `ZC0x21Fv4`,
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
                /*#__PURE__*/ o(`div`, { id: `overlay` }),
              ],
            }),
          })
        );
      })),
      (X = [
        `@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }`,
        `.framer-6RtmW.framer-bu515v, .framer-6RtmW .framer-bu515v { display: block; }`,
        `.framer-6RtmW.framer-1t317g8 { align-content: center; align-items: center; background-color: var(--token-16f611a0-10c0-49b1-98b2-1a599986ff2e, #fafafa); display: flex; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 1200px; }`,
        `.framer-6RtmW .framer-121ewpq { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-6RtmW .framer-1i0ph6i { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 48px; height: min-content; justify-content: center; min-height: 100vh; overflow: visible; padding: 150px 40px 96px 40px; position: relative; width: 100%; }`,
        `.framer-6RtmW .framer-1vobzdc { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
        `.framer-6RtmW .framer-yyl9b8 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 12px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-6RtmW .framer-jbvd3k { --framer-paragraph-spacing: 0px; flex: none; height: auto; max-width: 650px; position: relative; white-space: pre-wrap; width: 100%; will-change: var(--framer-will-change-effect-override, transform); word-break: break-word; word-wrap: break-word; }`,
        `.framer-6RtmW .framer-1p6n1xk { --framer-paragraph-spacing: 0px; flex: none; height: auto; max-width: 500px; position: relative; white-space: pre-wrap; width: 100%; will-change: var(--framer-will-change-effect-override, transform); word-break: break-word; word-wrap: break-word; }`,
        `.framer-6RtmW .framer-kn17eq-container { flex: none; height: 44px; position: relative; width: auto; }`,
        ...N,
        ...le,
        `@media (min-width: 810px) and (max-width: 1199.98px) { .framer-6RtmW.framer-1t317g8 { width: 810px; } .framer-6RtmW .framer-1i0ph6i { padding: 150px 24px 96px 24px; }}`,
        `@media (max-width: 809.98px) { .framer-6RtmW.framer-1t317g8 { width: 390px; } .framer-6RtmW .framer-1i0ph6i { padding: 150px 24px 96px 24px; }}`,
      ]),
      (Z = re(Y, X, `framer-6RtmW`)),
      (Z.displayName = `Home`),
      (Z.defaultProps = { height: 1137, width: 1200 }),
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
          ...y(M),
          ...y(k),
        ],
        { supportsExplicitInterCodegen: !0 }
      ),
      (Z.loader = { load: (e, t) => (t.locale, Promise.allSettled([_(j, {}, t)])) }),
      (Q = {
        exports: {
          queryParamNames: { type: `variable`, annotations: { framerContractVersion: `1` } },
          default: {
            type: `reactComponent`,
            name: `FramerNvv2EHdv3`,
            slots: [],
            annotations: {
              framerImmutableVariables: `true`,
              framerCanvasComponentVariantDetails: `{"propertyName":"variant","data":{"default":{"layout":["fixed","auto"]},"B1YGR0tf7":{"layout":["fixed","auto"]},"MhxH5_TrV":{"layout":["fixed","auto"]}}}`,
              framerResponsiveScreen: `true`,
              framerDisplayContentsDiv: `false`,
              framerScrollSections: `false`,
              framerComponentViewportWidth: `true`,
              framerLayoutTemplateFlowEffect: `true`,
              framerAcceptsLayoutTemplate: `true`,
              framerAutoSizeImages: `true`,
              framerIntrinsicHeight: `1137`,
              framerIntrinsicWidth: `1200`,
              framerColorSyntax: `true`,
              framerContractVersion: `1`,
            },
          },
          Props: { type: `tsType`, annotations: { framerContractVersion: `1` } },
          __FramerMetadata__: { type: `variable` },
        },
      }));
  }))();
}
$();
export { Q as __FramerMetadata__, Z as default, R as queryParamNames };
//# sourceMappingURL=XjGuqhmoVXhGm6u4QRUd6-02BWeKFoI2l4Jm-x8S504.73W5hIGE.mjs.map
