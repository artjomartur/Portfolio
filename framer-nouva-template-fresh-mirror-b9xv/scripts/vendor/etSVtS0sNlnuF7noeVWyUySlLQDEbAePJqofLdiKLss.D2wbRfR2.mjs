import { t as e } from "./rolldown-runtime.Bi-D_2cA.mjs";
import {
  F as t,
  M as n,
  T as r,
  _ as i,
  b as a,
  j as o,
  l as s,
  o as c,
  p as l,
  s as u,
  w as ee,
  y as d,
} from "./react.BF5K0J5z.mjs";
import { C as f, a as te, r as ne, t as re } from "./motion.Cn2ykAj0.mjs";
import {
  A as p,
  B as m,
  C as h,
  Dt as g,
  E as _,
  J as v,
  M as y,
  P as b,
  T as ie,
  V as x,
  a as S,
  bt as ae,
  dt as oe,
  gt as se,
  ht as ce,
  i as C,
  it as w,
  k as le,
  mt as ue,
  o as T,
  p as E,
  v as de,
  wt as fe,
  yt as pe,
} from "./framer.Dcw9ntq7.mjs";
import {
  A as D,
  F as O,
  I as me,
  L as k,
  M as he,
  N as ge,
  O as _e,
  P as ve,
  R as ye,
  S as be,
  b as xe,
  j as Se,
  k as Ce,
  z as we,
} from "./toplevel-deps.D1h51CO2.mjs";
import { a as Te, i as Ee, o as De, r as Oe } from "./shared-lib.DDY_8GA2.mjs";
import {
  a as ke,
  i as A,
  n as Ae,
  o as je,
  r as j,
  s as Me,
  t as M,
} from "./sF4YYZ5IK.DDI4URvb.mjs";
import { n as Ne, r as Pe } from "./IPGwfkdF6.CNkgxYYc.mjs";
var N, P, F, I, L, R, z, B;
function V() {
  return (V = e(() => {
    (u(),
      r(),
      v(),
      be(),
      Me(),
      (N = [
        {
          displayName: `Code`,
          name: `otp`,
          type: `string`,
          required: !0,
          overridable: !1,
          placeholder: `Code`,
          render: !0,
          hidden: !1,
        },
      ]),
      (P = `signin_otp`),
      (F = `Sign In`),
      (I = `${P}_button_label`),
      (L = g(function ({ ...e }) {
        let [t, r] = i(N),
          [a, o] = i(null);
        d(() => {
          let e = je(`email`);
          o(e);
        }, []);
        let s = n(() => ({ ...e.button, label: e.button[I] }), [e.button, e.button[I]]);
        d(() => {
          if (e.inputFields) {
            let t = [];
            (N.forEach((n, r) => {
              let i = R(n.name);
              if (!(i in e.inputFields)) return;
              let a = e.inputFields[i],
                o = a.render || !0,
                s = a.hidden || !1,
                c = a.displayName,
                l = c;
              o === !0 && t.push({ ...n, hidden: s, displayName: c, placeholder: l });
            }),
              r(t));
          }
        }, [void 0, e.inputFields]);
        let l = async (e) => {
          if (!a) return { ok: !1, message: `Email not found.` };
          let t = await xe({ email: a, otp: e.otp });
          return t.error
            ? { ok: !1, message: t.error.message }
            : { ok: !0, message: `Successfully Signed in.` };
        };
        return /*#__PURE__*/ c(j, { ...e, button: s, fields: t, onSubmit: l });
      }, [])),
      (R = (e) =>
        e
          .split(`_`)
          .map((e, t) => (t === 0 ? e : e.charAt(0).toUpperCase() + e.slice(1)))
          .join(``)),
      (z = {}),
      N.forEach((e, t) => {
        let n = R(e.name);
        z[n] = {
          title: `${e.displayName}`,
          type: T.Object,
          controls: {
            render:
              e.overridable === !0
                ? { title: `Render`, type: T.Boolean, defaultValue: !0 }
                : void 0,
            hidden:
              e.overridable === !0
                ? {
                    title: `Hidden`,
                    type: T.Boolean,
                    defaultValue: !1,
                    hidden: (e) => e.render === !0,
                  }
                : void 0,
            displayName: {
              title: `Display Name`,
              type: T.String,
              defaultValue: e.displayName,
              hidden: (e) => e.render === !0 && e.hidden === !1,
            },
          },
        };
      }),
      (B = {
        ...A,
        autoFocus: { ...A.autoFocus, defaultValue: !0 },
        inputFields: { title: `Inputs`, type: T.Object, controls: z },
        link: { title: `Redirect`, type: T.Link },
        button: {
          ...A.button,
          controls: {
            ...A.button.controls,
            label: void 0,
            [I]: { ...A.button.controls.label, defaultValue: F },
          },
        },
      }),
      p(L, { ...B, ...ke }),
      (L.defaultProps = { ...j.defaultProps, ...L.defaultProps }));
  }))();
}
var H, U, W, G, K, q, J, Y, X, Z, Fe, Ie, Q, Le;
function $() {
  return ($ = e(() => {
    (u(),
      v(),
      re(),
      r(),
      V(),
      Ae(),
      De(),
      we(),
      O(),
      Se(),
      Ne(),
      (H = m(L)),
      (U = m(M)),
      (W = {
        NPutL40TF: `(min-width: 1200px)`,
        wOvDbuoqs: `(max-width: 809.98px)`,
        ytiAD_ueT: `(min-width: 810px) and (max-width: 1199.98px)`,
      }),
      (G = []),
      (K = `framer-jvNkR`),
      (q = {
        NPutL40TF: `framer-v-2lum60`,
        wOvDbuoqs: `framer-v-4l65a5`,
        ytiAD_ueT: `framer-v-1cje4if`,
      }),
      (J = (e, t, n) => (e && t ? `position` : n)),
      (Y = { Desktop: `NPutL40TF`, Phone: `wOvDbuoqs`, Tablet: `ytiAD_ueT` }),
      (X = ({ value: e }) =>
        se()
          ? null
          : /*#__PURE__*/ c(`style`, {
              dangerouslySetInnerHTML: { __html: e },
              "data-framer-html-style": ``,
            })),
      (Z = ({ height: e, id: t, width: n, ...r }) => ({
        ...r,
        variant: Y[r.variant] ?? r.variant ?? `NPutL40TF`,
      })),
      (Fe = /*#__PURE__*/ l(function (e, r) {
        let i = a(null),
          l = r ?? i;
        ee();
        let { activeLocale: u, contentLocale: d, setLocale: re } = pe(),
          p = oe(),
          { style: m, className: g, layoutId: v, variant: b, ...x } = Z(e),
          se = n(() => Pe({}, d), [d]);
        ae(se);
        let [w, le] = ce(b, W, !1),
          T = y(K, Oe, me, he, _e),
          D = o(E)?.isLayoutTemplate,
          O = !!o(te)?.transition?.layout,
          k = J(D, O);
        return (
          fe(),
          ue({}),
          /*#__PURE__*/ c(E.Provider, {
            value: {
              activeVariantId: w,
              humanReadableVariantMap: Y,
              primaryVariantId: `NPutL40TF`,
              variantClassNames: q,
            },
            children: /*#__PURE__*/ s(ne, {
              id: v ?? `IPGwfkdF6`,
              children: [
                /*#__PURE__*/ c(X, { value: `html body { background: none; }` }),
                /*#__PURE__*/ c(f.div, {
                  ...x,
                  className: y(T, `framer-2lum60`, g),
                  ref: l,
                  style: { ...m },
                  children: /*#__PURE__*/ c(f.main, {
                    className: `framer-ydq6kq`,
                    "data-framer-name": `Main`,
                    layout: k,
                    children: /*#__PURE__*/ s(`section`, {
                      className: `framer-y3dzrm`,
                      "data-framer-name": `Hero`,
                      children: [
                        /*#__PURE__*/ s(`div`, {
                          className: `framer-frtkna`,
                          "data-framer-name": `Container`,
                          children: [
                            /*#__PURE__*/ s(`div`, {
                              className: `framer-12dmg8x`,
                              "data-framer-name": `Headline`,
                              children: [
                                /*#__PURE__*/ c(_, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ c(t, {
                                    children: /*#__PURE__*/ c(`h1`, {
                                      className: `framer-styles-preset-s5fotf`,
                                      "data-styles-preset": `IXvLG8J6p`,
                                      dir: `auto`,
                                      style: {
                                        "--framer-text-alignment": `center`,
                                        "--framer-text-color": `var(--token-1ef9e3a0-a7df-44ca-bec3-2c6070b20405)`,
                                      },
                                      children: `Enter code`,
                                    }),
                                  }),
                                  className: `framer-1xkoyiu`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                                /*#__PURE__*/ c(_, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ c(t, {
                                    children: /*#__PURE__*/ c(`p`, {
                                      className: `framer-styles-preset-1jyfdru`,
                                      "data-styles-preset": `nBG6kvhVn`,
                                      dir: `auto`,
                                      style: {
                                        "--framer-text-alignment": `center`,
                                        "--framer-text-color": `var(--token-7a4abf4f-f022-4317-96d1-4d64f8c7d124)`,
                                      },
                                      children: `Enter the code we just sent to your email.`,
                                    }),
                                  }),
                                  className: `framer-t1p70f`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                              ],
                            }),
                            /*#__PURE__*/ c(`div`, {
                              className: `framer-d2rahf`,
                              "data-border": !0,
                              "data-framer-name": `Form Card`,
                              children: /*#__PURE__*/ c(ie, {
                                links: [
                                  {
                                    href: { webPageId: `augiA20Il` },
                                    implicitPathVariables: void 0,
                                  },
                                  {
                                    href: { webPageId: `augiA20Il` },
                                    implicitPathVariables: void 0,
                                  },
                                  {
                                    href: { webPageId: `augiA20Il` },
                                    implicitPathVariables: void 0,
                                  },
                                ],
                                children: (e) =>
                                  /*#__PURE__*/ c(C, {
                                    children: /*#__PURE__*/ c(S, {
                                      className: `framer-1adill-container`,
                                      isAuthoredByUser: !0,
                                      isModuleExternal: !0,
                                      nodeId: `xQ2_ru_sG`,
                                      scopeId: `IPGwfkdF6`,
                                      children: /*#__PURE__*/ c(h, {
                                        breakpoint: w,
                                        overrides: {
                                          wOvDbuoqs: { link: e[2] },
                                          ytiAD_ueT: { link: e[1] },
                                        },
                                        children: /*#__PURE__*/ c(L, {
                                          autoFocus: !0,
                                          button: {
                                            align: `stretch`,
                                            borderRadius: `12px`,
                                            buttonFont: {
                                              fontFamily: `"Onest", "Onest Placeholder", sans-serif`,
                                              fontSize: `16px`,
                                              fontStyle: `normal`,
                                              fontWeight: 500,
                                              letterSpacing: `0em`,
                                              lineHeight: `1em`,
                                            },
                                            buttonPadding: `14px`,
                                            buttonShadow: ``,
                                            color: `var(--token-16f611a0-10c0-49b1-98b2-1a599986ff2e, rgb(8, 12, 18))`,
                                            fill: `var(--token-cecf886f-35d1-4207-a045-acf7164ed7a9, rgb(255, 255, 255))`,
                                            shouldAppear: !0,
                                            signin_otp_button_label: `Sign In`,
                                          },
                                          gap: 16,
                                          height: `100%`,
                                          id: `xQ2_ru_sG`,
                                          input: {
                                            borderObject: {
                                              borderColor: `rgb(56, 56, 56)`,
                                              borderWidth: 1,
                                            },
                                            borderRadius: `8px`,
                                            color: `rgb(255, 255, 255)`,
                                            fill: `var(--token-16f611a0-10c0-49b1-98b2-1a599986ff2e, rgb(8, 12, 18))`,
                                            fixedHeight: 50,
                                            focusObject: {
                                              focusColor: `var(--token-cecf886f-35d1-4207-a045-acf7164ed7a9, rgb(255, 255, 255))`,
                                              focusWidthFrom: 0,
                                              focusWidthTo: 1,
                                            },
                                            font: {
                                              fontFamily: `"Inter", "Inter Placeholder", sans-serif`,
                                              fontSize: `16px`,
                                              fontStyle: `normal`,
                                              fontWeight: 400,
                                              letterSpacing: `0em`,
                                              lineHeight: `1em`,
                                            },
                                            height: !0,
                                            padding: `16px`,
                                            placeholderColor: `rgb(198, 198, 198)`,
                                            shadowObject: ``,
                                          },
                                          inputFields: { otp: { displayName: `Code` } },
                                          label: {
                                            borderRadius: `0px`,
                                            color: `rgb(102, 102, 102)`,
                                            display: !1,
                                            displayAsterix: !1,
                                            fill: `rgba(0, 0, 0, 0)`,
                                            font: {
                                              fontFamily: `"Inter", "Inter Placeholder", sans-serif`,
                                              fontSize: `16px`,
                                              fontStyle: `normal`,
                                              fontWeight: 400,
                                              letterSpacing: `0em`,
                                              lineHeight: `1em`,
                                            },
                                            padding: `0px 0px 18px 0px`,
                                            shadowObject: ``,
                                          },
                                          layoutId: `xQ2_ru_sG`,
                                          link: e[0],
                                          messages: {
                                            borderRadius: `0px`,
                                            errorColor: `rgb(180, 35, 24)`,
                                            errorFill: `rgb(255, 224, 221)`,
                                            font: {},
                                            padding: `16px`,
                                            successColor: `rgb(17, 112, 51)`,
                                            successFill: `rgb(226, 247, 231)`,
                                          },
                                          preview: `default`,
                                          style: { width: `100%` },
                                          width: `100%`,
                                        }),
                                      }),
                                    }),
                                  }),
                              }),
                            }),
                            /*#__PURE__*/ c(`div`, {
                              className: `framer-1gmyjaq`,
                              "data-framer-name": `Link Row`,
                              children: /*#__PURE__*/ c(_, {
                                __fromCanvasComponent: !0,
                                children: /*#__PURE__*/ c(t, {
                                  children: /*#__PURE__*/ c(`p`, {
                                    className: `framer-styles-preset-o2x06q`,
                                    "data-styles-preset": `pWARBbc57`,
                                    dir: `auto`,
                                    style: { "--framer-text-alignment": `center` },
                                    children: /*#__PURE__*/ c(de, {
                                      href: { webPageId: `JStnfmVcQ` },
                                      motionChild: !0,
                                      nodeId: `oB3QPOMnm`,
                                      openInNewTab: !1,
                                      relValues: [],
                                      scopeId: `IPGwfkdF6`,
                                      smoothScroll: !1,
                                      children: /*#__PURE__*/ c(f.a, {
                                        className: `framer-styles-preset-a8sao0`,
                                        "data-styles-preset": `UNcxjJxku`,
                                        children: `Request new code`,
                                      }),
                                    }),
                                  }),
                                }),
                                className: `framer-mlhvdq`,
                                fonts: [`Inter`],
                                verticalAlignment: `top`,
                                withExternalLayout: !0,
                              }),
                            }),
                          ],
                        }),
                        /*#__PURE__*/ c(h, {
                          breakpoint: w,
                          overrides: {
                            wOvDbuoqs: { width: `calc(${p?.width || `100vw`} - 48px)` },
                            ytiAD_ueT: { width: `calc(${p?.width || `100vw`} - 48px)` },
                          },
                          children: /*#__PURE__*/ c(C, {
                            height: 24,
                            width: `calc(${p?.width || `100vw`} - 80px)`,
                            y: (p?.y || 0) + 615.2,
                            children: /*#__PURE__*/ c(S, {
                              className: `framer-1k3k8r8-container`,
                              nodeId: `AMrCbv7AZ`,
                              scopeId: `IPGwfkdF6`,
                              children: /*#__PURE__*/ c(M, {
                                height: `100%`,
                                id: `AMrCbv7AZ`,
                                layoutId: `AMrCbv7AZ`,
                                style: { width: `100%` },
                                width: `100%`,
                              }),
                            }),
                          }),
                        }),
                      ],
                    }),
                  }),
                }),
                /*#__PURE__*/ c(`div`, { id: `overlay` }),
              ],
            }),
          })
        );
      })),
      (Ie = [
        `.framer-jvNkR.framer-dl0gxb, .framer-jvNkR .framer-dl0gxb { display: block; }`,
        `.framer-jvNkR.framer-2lum60 { align-content: center; align-items: center; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 1200px; }`,
        `.framer-jvNkR .framer-ydq6kq { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-jvNkR .framer-y3dzrm { align-content: center; align-items: center; background-color: var(--token-16f611a0-10c0-49b1-98b2-1a599986ff2e); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 40px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 150px 40px 96px 40px; position: relative; width: 100%; }`,
        `.framer-jvNkR .framer-frtkna { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 40px; height: min-content; justify-content: center; max-width: 440px; padding: 0px; position: relative; width: 100%; }`,
        `.framer-jvNkR .framer-12dmg8x { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 16px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-jvNkR .framer-1xkoyiu { flex: none; height: auto; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-jvNkR .framer-t1p70f { --framer-text-wrap-override: balance; flex: none; height: auto; max-width: 360px; position: relative; width: 100%; }`,
        `.framer-jvNkR .framer-d2rahf { --border-bottom-width: 1px; --border-color: var(--token-891636ab-fba1-4e2b-b7de-942af9e88b66); --border-left-width: 1px; --border-right-width: 1px; --border-style: solid; --border-top-width: 1px; align-content: center; align-items: center; background-color: var(--token-8c339a8e-efec-400b-a87f-40a292101076); border-bottom-left-radius: 16px; border-bottom-right-radius: 16px; border-top-left-radius: 16px; border-top-right-radius: 16px; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 16px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 40px 32px 40px 32px; position: relative; width: 100%; will-change: var(--framer-will-change-override, transform); }`,
        `.framer-jvNkR .framer-1adill-container, .framer-jvNkR .framer-1k3k8r8-container { flex: none; height: auto; position: relative; width: 100%; }`,
        `.framer-jvNkR .framer-1gmyjaq { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 4px; height: min-content; justify-content: center; padding: 0px; position: relative; width: 100%; }`,
        `.framer-jvNkR .framer-mlhvdq { flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
        ...Ee,
        ...k,
        ...ge,
        ...Ce,
        `.framer-jvNkR[data-border="true"]::after, .framer-jvNkR [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; corner-shape: inherit; pointer-events: none; }`,
        `@media (min-width: 810px) and (max-width: 1199.98px) { .framer-jvNkR.framer-2lum60 { width: 810px; } .framer-jvNkR .framer-y3dzrm { padding: 150px 24px 96px 24px; }}`,
        `@media (max-width: 809.98px) { .framer-jvNkR.framer-2lum60 { width: 390px; } .framer-jvNkR .framer-y3dzrm { padding: 150px 24px 96px 24px; }}`,
      ]),
      (Q = g(Fe, Ie, `framer-jvNkR`)),
      (Q.displayName = `Enter Code`),
      (Q.defaultProps = { height: 1043, width: 1200 }),
      le(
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
              {
                cssFamilyName: `Onest`,
                source: `google`,
                style: `normal`,
                uiFamilyName: `Onest`,
                url: `https://fonts.gstatic.com/s/onest/v11/gNMZW3F-SZuj7zOT0IfSjTS16cPhxx-ZtxFMQWXgSQ.woff2`,
                weight: `500`,
              },
            ],
          },
          ...H,
          ...U,
          ...x(Te),
          ...x(ye),
          ...x(ve),
          ...x(D),
        ],
        { supportsExplicitInterCodegen: !0 }
      ),
      (Q.loader = { load: (e, t) => w([() => b(M, {}, t)], t) }),
      (Le = {
        exports: {
          default: {
            type: `reactComponent`,
            name: `FramerIPGwfkdF6`,
            slots: [],
            annotations: {
              framerResponsiveScreen: `true`,
              framerIntrinsicWidth: `1200`,
              framerCanvasComponentVariantDetails: `{"propertyName":"variant","data":{"default":{"layout":["fixed","auto"]},"ytiAD_ueT":{"layout":["fixed","auto"]},"wOvDbuoqs":{"layout":["fixed","auto"]}}}`,
              framerImmutableVariables: `true`,
              framerAutoSizeImages: `true`,
              framerScrollSections: `false`,
              framerContractVersion: `1`,
              framerAcceptsLayoutTemplate: `true`,
              framerColorSyntax: `true`,
              framerComponentViewportWidth: `true`,
              framerIntrinsicHeight: `1043`,
              framerLayoutTemplateFlowEffect: `true`,
              framerDisplayContentsDiv: `false`,
            },
          },
          Props: { type: `tsType`, annotations: { framerContractVersion: `1` } },
          queryParamNames: { type: `variable`, annotations: { framerContractVersion: `1` } },
          __FramerMetadata__: { type: `variable` },
        },
      }));
  }))();
}
$();
export { Le as __FramerMetadata__, Q as default, G as queryParamNames };
//# sourceMappingURL=etSVtS0sNlnuF7noeVWyUySlLQDEbAePJqofLdiKLss.D2wbRfR2.mjs.map
