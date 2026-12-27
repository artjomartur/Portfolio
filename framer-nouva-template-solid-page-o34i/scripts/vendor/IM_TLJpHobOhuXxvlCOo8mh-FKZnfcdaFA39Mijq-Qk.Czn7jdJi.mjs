import { t as e } from "./rolldown-runtime.Bi-D_2cA.mjs";
import {
  F as t,
  M as n,
  T as r,
  b as ee,
  j as te,
  l as i,
  o as a,
  p as o,
  s,
  w as ne,
} from "./react.BF5K0J5z.mjs";
import { C as c, a as re, r as ie, t as ae } from "./motion.Cn2ykAj0.mjs";
import {
  B as l,
  C as u,
  Dt as oe,
  E as d,
  J as f,
  M as p,
  P as m,
  T as h,
  V as g,
  a as _,
  bt as se,
  dt as ce,
  gt as v,
  h as y,
  ht as le,
  i as b,
  it as ue,
  k as de,
  mt as fe,
  p as x,
  wt as pe,
  yt as me,
} from "./framer.Dcw9ntq7.mjs";
import {
  D as S,
  E as C,
  F as w,
  I as he,
  L as ge,
  M as _e,
  N as T,
  P as E,
  R as D,
  a as O,
  c as ve,
  d as ye,
  f as be,
  l as xe,
  o as Se,
  p as Ce,
  r as k,
  s as we,
  u as Te,
  z as Ee,
} from "./toplevel-deps.D1h51CO2.mjs";
import {
  C as De,
  E as Oe,
  S as ke,
  T as Ae,
  _ as je,
  a as A,
  b as Me,
  c as Ne,
  d as j,
  f as Pe,
  g as Fe,
  h as M,
  i as Ie,
  l as N,
  m as Le,
  n as Re,
  o as ze,
  p as P,
  r as Be,
  s as F,
  t as Ve,
  u as He,
  v as Ue,
  w as We,
  x as I,
  y as L,
} from "./V4a6qjpM2.BoRc-qDg.mjs";
import { i as Ge, n as Ke, r as qe, t as Je } from "./udeOexs7K.BdznYgY1.mjs";
import { i as Ye, n as Xe, r as Ze, t as Qe } from "./AGwqkS8yv.HqAUoVK_.mjs";
import {
  a as $e,
  c as et,
  i as tt,
  n as nt,
  o as rt,
  r as it,
  s as at,
  t as ot,
} from "./cHgOnkB6N.oljun3PI.mjs";
import { a as st, i as ct, o as lt, r as ut } from "./shared-lib.DDY_8GA2.mjs";
import { i as dt, n as ft, r as pt, t as mt } from "./IN_YoFu35._DwAeTZP.mjs";
import { n as ht, r as gt } from "./gP_IVZsbm.bdnYxLa5.mjs";
var R, z, B, V, H, U, W, G, K, q, J, Y, _t, vt, yt, X, Z, bt, xt, St, Ct, Q, wt;
function $() {
  return ($ = e(() => {
    (s(),
      f(),
      ae(),
      r(),
      Ue(),
      S(),
      ke(),
      Me(),
      Fe(),
      Le(),
      Pe(),
      He(),
      O(),
      Ne(),
      ze(),
      Ye(),
      tt(),
      dt(),
      et(),
      xe(),
      lt(),
      Ee(),
      w(),
      Ce(),
      Ge(),
      Ie(),
      Oe(),
      ht(),
      (R = l(k)),
      (z = l(L)),
      (B = l(A)),
      (V = l(C)),
      (H = l(j)),
      (U = l(F)),
      (W = l(M)),
      (G = l(N)),
      (K = l(I)),
      (q = l(P)),
      (J = {
        B7WrvWTin: `(min-width: 1200px)`,
        d7UVLPwUh: `(max-width: 809.98px)`,
        reVNDNXAG: `(min-width: 810px) and (max-width: 1199.98px)`,
      }),
      (Y = []),
      (_t = `framer-ZemuH`),
      (vt = {
        B7WrvWTin: `framer-v-1dbzpcw`,
        d7UVLPwUh: `framer-v-1iswm6a`,
        reVNDNXAG: `framer-v-1ob119j`,
      }),
      (yt = (e, t, n) => (e && t ? `position` : n)),
      (X = (...e) => {
        for (let t of e) if (t && typeof t == `string`) return t;
      }),
      (Z = { Desktop: `B7WrvWTin`, Phone: `d7UVLPwUh`, Tablet: `reVNDNXAG` }),
      (bt = ({ value: e }) =>
        v()
          ? null
          : /*#__PURE__*/ a(`style`, {
              dangerouslySetInnerHTML: { __html: e },
              "data-framer-html-style": ``,
            })),
      (xt = ({ height: e, id: t, width: n, ...r }) => ({
        ...r,
        variant: Z[r.variant] ?? r.variant ?? `B7WrvWTin`,
      })),
      (St = /*#__PURE__*/ o(function (e, r) {
        let o = ee(null),
          s = r ?? o;
        ne();
        let { activeLocale: ae, contentLocale: l, setLocale: oe } = me(),
          f = ce(),
          { style: m, className: g, layoutId: v, variant: ue, ...de } = xt(e),
          S = n(() => gt({}, l), [l]);
        se(S);
        let [w, ge] = le(ue, J, !1),
          T = p(_t, Ve, _e, Qe, Je, ut, ot, Te, $e, he, Se, De, mt),
          E = te(x)?.isLayoutTemplate,
          D = !!te(re)?.transition?.layout,
          O = yt(E, D);
        return (
          pe(),
          fe({}),
          /*#__PURE__*/ a(x.Provider, {
            value: {
              activeVariantId: w,
              humanReadableVariantMap: Z,
              primaryVariantId: `B7WrvWTin`,
              variantClassNames: vt,
            },
            children: /*#__PURE__*/ i(ie, {
              id: v ?? `gP_IVZsbm`,
              children: [
                /*#__PURE__*/ a(bt, {
                  value: `html body { background: var(--token-16f611a0-10c0-49b1-98b2-1a599986ff2e, rgb(250, 250, 250)); }`,
                }),
                /*#__PURE__*/ i(c.div, {
                  ...de,
                  className: p(T, `framer-1dbzpcw`, g),
                  ref: s,
                  style: { ...m },
                  children: [
                    /*#__PURE__*/ i(c.div, {
                      className: `framer-xps6b0`,
                      "data-framer-name": `00 Intro`,
                      layout: O,
                      children: [
                        /*#__PURE__*/ i(`div`, {
                          className: `framer-gb3f5i`,
                          "data-framer-name": `Head`,
                          children: [
                            /*#__PURE__*/ a(d, {
                              __fromCanvasComponent: !0,
                              children: /*#__PURE__*/ a(t, {
                                children: /*#__PURE__*/ a(`h2`, {
                                  className: `framer-styles-preset-1apj62e`,
                                  "data-styles-preset": `V4a6qjpM2`,
                                  dir: `auto`,
                                  children: `Design system`,
                                }),
                              }),
                              className: `framer-16rh41t`,
                              fonts: [`Inter`],
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                            }),
                            /*#__PURE__*/ a(d, {
                              __fromCanvasComponent: !0,
                              children: /*#__PURE__*/ a(t, {
                                children: /*#__PURE__*/ a(`p`, {
                                  className: `framer-styles-preset-o2x06q`,
                                  "data-styles-preset": `pWARBbc57`,
                                  dir: `auto`,
                                  children: `Every color, text style, surface, image and component Nouva is built from. The styles on this page are live, so it always shows the current system.`,
                                }),
                              }),
                              className: `framer-1pudkei`,
                              fonts: [`Inter`],
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                            }),
                          ],
                        }),
                        /*#__PURE__*/ a(`div`, {
                          className: `framer-podcd1`,
                          "data-framer-name": `Content`,
                          children: /*#__PURE__*/ i(`div`, {
                            className: `framer-ifpuvy`,
                            "data-border": !0,
                            "data-framer-name": `How to use`,
                            children: [
                              /*#__PURE__*/ a(d, {
                                __fromCanvasComponent: !0,
                                children: /*#__PURE__*/ a(t, {
                                  children: /*#__PURE__*/ a(`h5`, {
                                    className: `framer-styles-preset-1efpdce`,
                                    "data-styles-preset": `AGwqkS8yv`,
                                    dir: `auto`,
                                    children: `How to use`,
                                  }),
                                }),
                                className: `framer-pfeqi4`,
                                fonts: [`Inter`],
                                verticalAlignment: `top`,
                                withExternalLayout: !0,
                              }),
                              /*#__PURE__*/ a(d, {
                                __fromCanvasComponent: !0,
                                children: /*#__PURE__*/ a(t, {
                                  children: /*#__PURE__*/ a(`p`, {
                                    className: `framer-styles-preset-o2x06q`,
                                    "data-styles-preset": `pWARBbc57`,
                                    dir: `auto`,
                                    children: `Type /design-system in the Agent panel and describe the page you want. The Agent reads this page, the color and text styles and the components below, then builds the page from instances of the existing components.`,
                                  }),
                                }),
                                className: `framer-1oe77zx`,
                                fonts: [`Inter`],
                                verticalAlignment: `top`,
                                withExternalLayout: !0,
                              }),
                              /*#__PURE__*/ a(`div`, {
                                className: `framer-1szczkw`,
                                "data-border": !0,
                                "data-framer-name": `Prompt`,
                                children: /*#__PURE__*/ a(d, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ a(t, {
                                    children: /*#__PURE__*/ i(`p`, {
                                      className: `framer-styles-preset-tikebb`,
                                      "data-styles-preset": `udeOexs7K`,
                                      dir: `auto`,
                                      children: [
                                        /*#__PURE__*/ a(`mark`, {
                                          style: {
                                            "--framer-text-background-color": `rgba(0, 153, 255, 0.15)`,
                                            "--framer-text-background-padding": `2px 4px 2px 4px`,
                                            "--framer-text-background-radius": `5px`,
                                          },
                                          children: /*#__PURE__*/ a(`span`, {
                                            style: { "--framer-text-color": `rgb(0, 153, 255)` },
                                            children: `/design-system`,
                                          }),
                                        }),
                                        ` Build a Customers page at /customers with a landscape hero, three Feature Cards, testimonials and the FAQ. End with the closing CTA from Home.`,
                                      ],
                                    }),
                                  }),
                                  className: `framer-1qca9ye`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                              }),
                              /*#__PURE__*/ a(d, {
                                __fromCanvasComponent: !0,
                                children: /*#__PURE__*/ a(t, {
                                  children: /*#__PURE__*/ a(`p`, {
                                    className: `framer-styles-preset-tikebb`,
                                    "data-styles-preset": `udeOexs7K`,
                                    dir: `auto`,
                                    children: `Recommended model: GPT 6.1 Sol or higher.`,
                                  }),
                                }),
                                className: `framer-1t213w0`,
                                fonts: [`Inter`],
                                verticalAlignment: `top`,
                                withExternalLayout: !0,
                              }),
                            ],
                          }),
                        }),
                      ],
                    }),
                    /*#__PURE__*/ i(c.div, {
                      className: `framer-15oqkl0`,
                      "data-border": !0,
                      "data-framer-name": `01 Colors`,
                      layout: O,
                      children: [
                        /*#__PURE__*/ i(`div`, {
                          className: `framer-eoiq7d`,
                          "data-framer-name": `Head`,
                          children: [
                            /*#__PURE__*/ a(d, {
                              __fromCanvasComponent: !0,
                              children: /*#__PURE__*/ a(t, {
                                children: /*#__PURE__*/ a(`h2`, {
                                  className: `framer-styles-preset-1apj62e`,
                                  "data-styles-preset": `V4a6qjpM2`,
                                  dir: `auto`,
                                  children: `01 · Colors`,
                                }),
                              }),
                              className: `framer-sryvkq`,
                              fonts: [`Inter`],
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                            }),
                            /*#__PURE__*/ a(d, {
                              __fromCanvasComponent: !0,
                              children: /*#__PURE__*/ a(t, {
                                children: /*#__PURE__*/ a(`p`, {
                                  className: `framer-styles-preset-o2x06q`,
                                  "data-styles-preset": `pWARBbc57`,
                                  dir: `auto`,
                                  children: `Nouva's interface is a deep night blue: a near-black page, three surface steps for cards and hairline white borders. It has no accent color. Warmth comes from the landscape photography, so the UI stays quiet around it.`,
                                }),
                              }),
                              className: `framer-1grq1x3`,
                              fonts: [`Inter`],
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                            }),
                          ],
                        }),
                        /*#__PURE__*/ i(`div`, {
                          className: `framer-w2vr0e`,
                          "data-framer-name": `Content`,
                          children: [
                            /*#__PURE__*/ i(`div`, {
                              className: `framer-ndrjjq`,
                              "data-framer-name": `Backgrounds`,
                              children: [
                                /*#__PURE__*/ a(d, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ a(t, {
                                    children: /*#__PURE__*/ a(`h5`, {
                                      className: `framer-styles-preset-1efpdce`,
                                      "data-styles-preset": `AGwqkS8yv`,
                                      dir: `auto`,
                                      children: `Backgrounds`,
                                    }),
                                  }),
                                  className: `framer-aw9w1v`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                                /*#__PURE__*/ i(`div`, {
                                  className: `framer-13xihzr`,
                                  children: [
                                    /*#__PURE__*/ i(`div`, {
                                      className: `framer-1shiseq`,
                                      "data-framer-name": `Dark/Background`,
                                      children: [
                                        /*#__PURE__*/ a(`div`, {
                                          className: `framer-qmzew0`,
                                          "data-border": !0,
                                          "data-framer-name": `Swatch`,
                                        }),
                                        /*#__PURE__*/ i(`div`, {
                                          className: `framer-ssj2gh`,
                                          "data-framer-name": `Info`,
                                          children: [
                                            /*#__PURE__*/ a(d, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ a(t, {
                                                children: /*#__PURE__*/ a(`p`, {
                                                  className: `framer-styles-preset-o2x06q`,
                                                  "data-styles-preset": `pWARBbc57`,
                                                  dir: `auto`,
                                                  children: `Dark/Background`,
                                                }),
                                              }),
                                              className: `framer-3xl6bs`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                            /*#__PURE__*/ a(d, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ a(t, {
                                                children: /*#__PURE__*/ a(`p`, {
                                                  className: `framer-styles-preset-tikebb`,
                                                  "data-styles-preset": `udeOexs7K`,
                                                  dir: `auto`,
                                                  children: `rgb(8, 12, 18)`,
                                                }),
                                              }),
                                              className: `framer-1q0rvqi`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                    /*#__PURE__*/ i(`div`, {
                                      className: `framer-1jjw4br`,
                                      "data-framer-name": `Dark/Surface 1`,
                                      children: [
                                        /*#__PURE__*/ a(`div`, {
                                          className: `framer-7ifk5d`,
                                          "data-border": !0,
                                          "data-framer-name": `Swatch`,
                                        }),
                                        /*#__PURE__*/ i(`div`, {
                                          className: `framer-6iuyci`,
                                          "data-framer-name": `Info`,
                                          children: [
                                            /*#__PURE__*/ a(d, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ a(t, {
                                                children: /*#__PURE__*/ a(`p`, {
                                                  className: `framer-styles-preset-o2x06q`,
                                                  "data-styles-preset": `pWARBbc57`,
                                                  dir: `auto`,
                                                  children: `Dark/Surface`,
                                                }),
                                              }),
                                              className: `framer-acl7sj`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                            /*#__PURE__*/ a(d, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ a(t, {
                                                children: /*#__PURE__*/ a(`p`, {
                                                  className: `framer-styles-preset-tikebb`,
                                                  "data-styles-preset": `udeOexs7K`,
                                                  dir: `auto`,
                                                  children: `rgb(14, 19, 29)`,
                                                }),
                                              }),
                                              className: `framer-15n4njs`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                    /*#__PURE__*/ i(`div`, {
                                      className: `framer-1eglwi3`,
                                      "data-framer-name": `Dark/Surface 2`,
                                      children: [
                                        /*#__PURE__*/ a(`div`, {
                                          className: `framer-1tfn03q`,
                                          "data-border": !0,
                                          "data-framer-name": `Swatch`,
                                        }),
                                        /*#__PURE__*/ i(`div`, {
                                          className: `framer-mc6i58`,
                                          "data-framer-name": `Info`,
                                          children: [
                                            /*#__PURE__*/ a(d, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ a(t, {
                                                children: /*#__PURE__*/ a(`p`, {
                                                  className: `framer-styles-preset-o2x06q`,
                                                  "data-styles-preset": `pWARBbc57`,
                                                  dir: `auto`,
                                                  children: `Dark/Surface 2`,
                                                }),
                                              }),
                                              className: `framer-3cs1tp`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                            /*#__PURE__*/ a(d, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ a(t, {
                                                children: /*#__PURE__*/ a(`p`, {
                                                  className: `framer-styles-preset-tikebb`,
                                                  "data-styles-preset": `udeOexs7K`,
                                                  dir: `auto`,
                                                  children: `rgb(15, 21, 32)`,
                                                }),
                                              }),
                                              className: `framer-72sy17`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                    /*#__PURE__*/ i(`div`, {
                                      className: `framer-7mqdhk`,
                                      "data-framer-name": `Dark Surface 3`,
                                      children: [
                                        /*#__PURE__*/ a(`div`, {
                                          className: `framer-1s1bhnw`,
                                          "data-border": !0,
                                          "data-framer-name": `Swatch`,
                                        }),
                                        /*#__PURE__*/ i(`div`, {
                                          className: `framer-g6dyh9`,
                                          "data-framer-name": `Info`,
                                          children: [
                                            /*#__PURE__*/ a(d, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ a(t, {
                                                children: /*#__PURE__*/ a(`p`, {
                                                  className: `framer-styles-preset-o2x06q`,
                                                  "data-styles-preset": `pWARBbc57`,
                                                  dir: `auto`,
                                                  children: `Dark/Surface 3`,
                                                }),
                                              }),
                                              className: `framer-1oz39fn`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                            /*#__PURE__*/ a(d, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ a(t, {
                                                children: /*#__PURE__*/ a(`p`, {
                                                  className: `framer-styles-preset-tikebb`,
                                                  "data-styles-preset": `udeOexs7K`,
                                                  dir: `auto`,
                                                  children: `rgb(18, 25, 38)`,
                                                }),
                                              }),
                                              className: `framer-v9n89d`,
                                              fonts: [`Inter`],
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
                            /*#__PURE__*/ i(`div`, {
                              className: `framer-652tfk`,
                              "data-framer-name": `Lines`,
                              children: [
                                /*#__PURE__*/ a(d, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ a(t, {
                                    children: /*#__PURE__*/ a(`h5`, {
                                      className: `framer-styles-preset-1efpdce`,
                                      "data-styles-preset": `AGwqkS8yv`,
                                      dir: `auto`,
                                      children: `Lines`,
                                    }),
                                  }),
                                  className: `framer-1seoe8j`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                                /*#__PURE__*/ i(`div`, {
                                  className: `framer-n9z3vv`,
                                  children: [
                                    /*#__PURE__*/ i(`div`, {
                                      className: `framer-ni75g`,
                                      "data-framer-name": `Dark/Border`,
                                      children: [
                                        /*#__PURE__*/ a(`div`, {
                                          className: `framer-1nb2uug`,
                                          "data-border": !0,
                                          "data-framer-name": `Swatch`,
                                        }),
                                        /*#__PURE__*/ i(`div`, {
                                          className: `framer-1x013ry`,
                                          "data-framer-name": `Info`,
                                          children: [
                                            /*#__PURE__*/ a(d, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ a(t, {
                                                children: /*#__PURE__*/ a(`p`, {
                                                  className: `framer-styles-preset-o2x06q`,
                                                  "data-styles-preset": `pWARBbc57`,
                                                  dir: `auto`,
                                                  children: `Dark/Border`,
                                                }),
                                              }),
                                              className: `framer-isjda7`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                            /*#__PURE__*/ a(d, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ a(t, {
                                                children: /*#__PURE__*/ a(`p`, {
                                                  className: `framer-styles-preset-tikebb`,
                                                  "data-styles-preset": `udeOexs7K`,
                                                  dir: `auto`,
                                                  children: `rgba(255, 255, 255, 0.05)`,
                                                }),
                                              }),
                                              className: `framer-1g1b7cl`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                    /*#__PURE__*/ i(`div`, {
                                      className: `framer-c2lhuf`,
                                      "data-framer-name": `Light/White 30%`,
                                      children: [
                                        /*#__PURE__*/ a(`div`, {
                                          className: `framer-y7t1s2`,
                                          "data-border": !0,
                                          "data-framer-name": `Swatch`,
                                        }),
                                        /*#__PURE__*/ i(`div`, {
                                          className: `framer-1yxr2re`,
                                          "data-framer-name": `Info`,
                                          children: [
                                            /*#__PURE__*/ a(d, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ a(t, {
                                                children: /*#__PURE__*/ a(`p`, {
                                                  className: `framer-styles-preset-o2x06q`,
                                                  "data-styles-preset": `pWARBbc57`,
                                                  dir: `auto`,
                                                  children: `Light/White 50%`,
                                                }),
                                              }),
                                              className: `framer-n0wtkf`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                            /*#__PURE__*/ a(d, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ a(t, {
                                                children: /*#__PURE__*/ a(`p`, {
                                                  className: `framer-styles-preset-tikebb`,
                                                  "data-styles-preset": `udeOexs7K`,
                                                  dir: `auto`,
                                                  children: `rgba(255, 255, 255, 0.5)`,
                                                }),
                                              }),
                                              className: `framer-1exltza`,
                                              fonts: [`Inter`],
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
                            /*#__PURE__*/ i(`div`, {
                              className: `framer-1gaih5b`,
                              "data-framer-name": `Text`,
                              children: [
                                /*#__PURE__*/ a(d, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ a(t, {
                                    children: /*#__PURE__*/ a(`h5`, {
                                      className: `framer-styles-preset-1efpdce`,
                                      "data-styles-preset": `AGwqkS8yv`,
                                      dir: `auto`,
                                      children: `Text`,
                                    }),
                                  }),
                                  className: `framer-12whe3i`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                                /*#__PURE__*/ i(`div`, {
                                  className: `framer-1gfzgzu`,
                                  children: [
                                    /*#__PURE__*/ i(`div`, {
                                      className: `framer-14t6fzq`,
                                      "data-framer-name": `Text/Primary`,
                                      children: [
                                        /*#__PURE__*/ a(`div`, {
                                          className: `framer-ke7sv8`,
                                          "data-border": !0,
                                          "data-framer-name": `Swatch`,
                                        }),
                                        /*#__PURE__*/ i(`div`, {
                                          className: `framer-42e9jx`,
                                          "data-framer-name": `Info`,
                                          children: [
                                            /*#__PURE__*/ a(d, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ a(t, {
                                                children: /*#__PURE__*/ a(`p`, {
                                                  className: `framer-styles-preset-o2x06q`,
                                                  "data-styles-preset": `pWARBbc57`,
                                                  dir: `auto`,
                                                  children: `Text/Primary`,
                                                }),
                                              }),
                                              className: `framer-kbvlu9`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                            /*#__PURE__*/ a(d, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ a(t, {
                                                children: /*#__PURE__*/ a(`p`, {
                                                  className: `framer-styles-preset-tikebb`,
                                                  "data-styles-preset": `udeOexs7K`,
                                                  dir: `auto`,
                                                  children: `rgb(255, 255, 255)`,
                                                }),
                                              }),
                                              className: `framer-g8azxz`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                    /*#__PURE__*/ i(`div`, {
                                      className: `framer-1jr3qux`,
                                      "data-framer-name": `Text/Secondary`,
                                      children: [
                                        /*#__PURE__*/ a(`div`, {
                                          className: `framer-1ru63ph`,
                                          "data-border": !0,
                                          "data-framer-name": `Swatch`,
                                        }),
                                        /*#__PURE__*/ i(`div`, {
                                          className: `framer-1xxqwrx`,
                                          "data-framer-name": `Info`,
                                          children: [
                                            /*#__PURE__*/ a(d, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ a(t, {
                                                children: /*#__PURE__*/ a(`p`, {
                                                  className: `framer-styles-preset-o2x06q`,
                                                  "data-styles-preset": `pWARBbc57`,
                                                  dir: `auto`,
                                                  children: `Text/Secondary`,
                                                }),
                                              }),
                                              className: `framer-1u3sbxm`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                            /*#__PURE__*/ a(d, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ a(t, {
                                                children: /*#__PURE__*/ a(`p`, {
                                                  className: `framer-styles-preset-tikebb`,
                                                  "data-styles-preset": `udeOexs7K`,
                                                  dir: `auto`,
                                                  children: `rgb(153, 160, 176)`,
                                                }),
                                              }),
                                              className: `framer-1fovmvw`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                    /*#__PURE__*/ i(`div`, {
                                      className: `framer-1felxqa`,
                                      "data-framer-name": `Light/White 70%`,
                                      children: [
                                        /*#__PURE__*/ a(`div`, {
                                          className: `framer-1p2fe66`,
                                          "data-border": !0,
                                          "data-framer-name": `Swatch`,
                                        }),
                                        /*#__PURE__*/ i(`div`, {
                                          className: `framer-1voy3zq`,
                                          "data-framer-name": `Info`,
                                          children: [
                                            /*#__PURE__*/ a(d, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ a(t, {
                                                children: /*#__PURE__*/ a(`p`, {
                                                  className: `framer-styles-preset-o2x06q`,
                                                  "data-styles-preset": `pWARBbc57`,
                                                  dir: `auto`,
                                                  children: `Light/White 70%`,
                                                }),
                                              }),
                                              className: `framer-lnfgfy`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                            /*#__PURE__*/ a(d, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ a(t, {
                                                children: /*#__PURE__*/ a(`p`, {
                                                  className: `framer-styles-preset-tikebb`,
                                                  "data-styles-preset": `udeOexs7K`,
                                                  dir: `auto`,
                                                  children: `rgba(255, 255, 255, 0.7)`,
                                                }),
                                              }),
                                              className: `framer-1rn4muy`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                    /*#__PURE__*/ i(`div`, {
                                      className: `framer-1cwwbvw`,
                                      "data-framer-name": `Light/White`,
                                      children: [
                                        /*#__PURE__*/ a(`div`, {
                                          className: `framer-74cb6n`,
                                          "data-border": !0,
                                          "data-framer-name": `Swatch`,
                                        }),
                                        /*#__PURE__*/ i(`div`, {
                                          className: `framer-1lsyxj4`,
                                          "data-framer-name": `Info`,
                                          children: [
                                            /*#__PURE__*/ a(d, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ a(t, {
                                                children: /*#__PURE__*/ a(`p`, {
                                                  className: `framer-styles-preset-o2x06q`,
                                                  "data-styles-preset": `pWARBbc57`,
                                                  dir: `auto`,
                                                  children: `Light/White`,
                                                }),
                                              }),
                                              className: `framer-phocf2`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                            /*#__PURE__*/ a(d, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ a(t, {
                                                children: /*#__PURE__*/ a(`p`, {
                                                  className: `framer-styles-preset-tikebb`,
                                                  "data-styles-preset": `udeOexs7K`,
                                                  dir: `auto`,
                                                  children: `rgb(255, 255, 255)`,
                                                }),
                                              }),
                                              className: `framer-wp2zyt`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                    /*#__PURE__*/ i(`div`, {
                                      className: `framer-1nakoy3`,
                                      "data-framer-name": `Text/Primary Dark`,
                                      children: [
                                        /*#__PURE__*/ a(`div`, {
                                          className: `framer-pnsspg`,
                                          "data-border": !0,
                                          "data-framer-name": `Swatch`,
                                        }),
                                        /*#__PURE__*/ i(`div`, {
                                          className: `framer-1hhmc1j`,
                                          "data-framer-name": `Info`,
                                          children: [
                                            /*#__PURE__*/ a(d, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ a(t, {
                                                children: /*#__PURE__*/ a(`p`, {
                                                  className: `framer-styles-preset-o2x06q`,
                                                  "data-styles-preset": `pWARBbc57`,
                                                  dir: `auto`,
                                                  children: `Text/Primary Dark`,
                                                }),
                                              }),
                                              className: `framer-wftnf1`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                            /*#__PURE__*/ a(d, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ a(t, {
                                                children: /*#__PURE__*/ a(`p`, {
                                                  className: `framer-styles-preset-tikebb`,
                                                  "data-styles-preset": `udeOexs7K`,
                                                  dir: `auto`,
                                                  children: `rgb(9, 9, 11)`,
                                                }),
                                              }),
                                              className: `framer-1guk81q`,
                                              fonts: [`Inter`],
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
                          ],
                        }),
                      ],
                    }),
                    /*#__PURE__*/ i(c.div, {
                      className: `framer-erlpym`,
                      "data-border": !0,
                      "data-framer-name": `02 Typography`,
                      layout: O,
                      children: [
                        /*#__PURE__*/ i(`div`, {
                          className: `framer-1gmxfo6`,
                          "data-framer-name": `Head`,
                          children: [
                            /*#__PURE__*/ a(d, {
                              __fromCanvasComponent: !0,
                              children: /*#__PURE__*/ a(t, {
                                children: /*#__PURE__*/ a(`h2`, {
                                  className: `framer-styles-preset-1apj62e`,
                                  "data-styles-preset": `V4a6qjpM2`,
                                  dir: `auto`,
                                  children: `02 · Typography`,
                                }),
                              }),
                              className: `framer-l766m`,
                              fonts: [`Inter`],
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                            }),
                            /*#__PURE__*/ a(d, {
                              __fromCanvasComponent: !0,
                              children: /*#__PURE__*/ a(t, {
                                children: /*#__PURE__*/ a(`p`, {
                                  className: `framer-styles-preset-o2x06q`,
                                  "data-styles-preset": `pWARBbc57`,
                                  dir: `auto`,
                                  children: `One family, Onest, in regular weight with tight tracking on headings. Size and spacing carry the hierarchy, so there is no bold display style and no second font.`,
                                }),
                              }),
                              className: `framer-55ditb`,
                              fonts: [`Inter`],
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                            }),
                          ],
                        }),
                        /*#__PURE__*/ i(`div`, {
                          className: `framer-1m76m1p`,
                          "data-framer-name": `Content`,
                          children: [
                            /*#__PURE__*/ i(`div`, {
                              className: `framer-16sgyjm`,
                              "data-framer-name": `Headings`,
                              children: [
                                /*#__PURE__*/ a(d, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ a(t, {
                                    children: /*#__PURE__*/ a(`h5`, {
                                      className: `framer-styles-preset-1efpdce`,
                                      "data-styles-preset": `AGwqkS8yv`,
                                      dir: `auto`,
                                      children: `Headings`,
                                    }),
                                  }),
                                  className: `framer-10eeild`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                                /*#__PURE__*/ i(`div`, {
                                  className: `framer-b86008`,
                                  "data-framer-name": `Heading 1`,
                                  children: [
                                    /*#__PURE__*/ a(d, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ a(t, {
                                        children: /*#__PURE__*/ a(`p`, {
                                          className: `framer-styles-preset-tikebb`,
                                          "data-styles-preset": `udeOexs7K`,
                                          dir: `auto`,
                                          children: `Heading 1 · 60px / 1.0 / -0.04em · Page title, once per page`,
                                        }),
                                      }),
                                      className: `framer-xidh9o`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                    /*#__PURE__*/ a(d, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ a(t, {
                                        children: /*#__PURE__*/ a(`h1`, {
                                          className: `framer-styles-preset-s5fotf`,
                                          "data-styles-preset": `IXvLG8J6p`,
                                          dir: `auto`,
                                          style: { "--framer-text-alignment": `start` },
                                          children: `Words that work. Every single time.`,
                                        }),
                                      }),
                                      className: `framer-5lvwqy`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                  ],
                                }),
                                /*#__PURE__*/ i(`div`, {
                                  className: `framer-1tngr6w`,
                                  "data-framer-name": `Heading 2`,
                                  children: [
                                    /*#__PURE__*/ a(d, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ a(t, {
                                        children: /*#__PURE__*/ a(`p`, {
                                          className: `framer-styles-preset-tikebb`,
                                          "data-styles-preset": `udeOexs7K`,
                                          dir: `auto`,
                                          children: `Heading 2 · 48px / 1.05 / -0.04em · Section titles, under an Eyebrow`,
                                        }),
                                      }),
                                      className: `framer-167ub5i`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                    /*#__PURE__*/ a(d, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ a(t, {
                                        children: /*#__PURE__*/ a(`h2`, {
                                          className: `framer-styles-preset-1apj62e`,
                                          "data-styles-preset": `V4a6qjpM2`,
                                          dir: `auto`,
                                          children: `Three shifts that change how your team works.`,
                                        }),
                                      }),
                                      className: `framer-1pzuo3`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                  ],
                                }),
                                /*#__PURE__*/ i(`div`, {
                                  className: `framer-wvno1`,
                                  "data-framer-name": `Heading 3`,
                                  children: [
                                    /*#__PURE__*/ a(d, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ a(t, {
                                        children: /*#__PURE__*/ a(`p`, {
                                          className: `framer-styles-preset-tikebb`,
                                          "data-styles-preset": `udeOexs7K`,
                                          dir: `auto`,
                                          children: `Heading 3 · 36px / 1.15 / -0.04em · Large statements inside a section`,
                                        }),
                                      }),
                                      className: `framer-v9es0w`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                    /*#__PURE__*/ a(d, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ a(t, {
                                        children: /*#__PURE__*/ a(`h3`, {
                                          className: `framer-styles-preset-qq5w07`,
                                          "data-styles-preset": `cHgOnkB6N`,
                                          dir: `auto`,
                                          children: `Your whole team. One platform.`,
                                        }),
                                      }),
                                      className: `framer-1hpq5pn`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                  ],
                                }),
                                /*#__PURE__*/ i(`div`, {
                                  className: `framer-arlw9h`,
                                  "data-framer-name": `Heading 4`,
                                  children: [
                                    /*#__PURE__*/ a(d, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ a(t, {
                                        children: /*#__PURE__*/ a(`p`, {
                                          className: `framer-styles-preset-tikebb`,
                                          "data-styles-preset": `udeOexs7K`,
                                          dir: `auto`,
                                          children: `Heading 4 · 28px / 1.3 / -0.02em · Plan names and column titles`,
                                        }),
                                      }),
                                      className: `framer-cqybps`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                    /*#__PURE__*/ a(d, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ a(t, {
                                        children: /*#__PURE__*/ a(`h4`, {
                                          className: `framer-styles-preset-19n25u9`,
                                          "data-styles-preset": `qtCKPWAzU`,
                                          dir: `auto`,
                                          children: `Other tools`,
                                        }),
                                      }),
                                      className: `framer-l0fa0c`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                  ],
                                }),
                                /*#__PURE__*/ i(`div`, {
                                  className: `framer-1wcuz85`,
                                  "data-framer-name": `Heading 5`,
                                  children: [
                                    /*#__PURE__*/ a(d, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ a(t, {
                                        children: /*#__PURE__*/ a(`p`, {
                                          className: `framer-styles-preset-tikebb`,
                                          "data-styles-preset": `udeOexs7K`,
                                          dir: `auto`,
                                          children: `Heading 5 · 20px / 1.3 / -0.02em · Card titles and group labels`,
                                        }),
                                      }),
                                      className: `framer-di0b2a`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                    /*#__PURE__*/ a(d, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ a(t, {
                                        children: /*#__PURE__*/ a(`h5`, {
                                          className: `framer-styles-preset-1efpdce`,
                                          "data-styles-preset": `AGwqkS8yv`,
                                          dir: `auto`,
                                          children: `Track your output`,
                                        }),
                                      }),
                                      className: `framer-4gjt1h`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                  ],
                                }),
                                /*#__PURE__*/ i(`div`, {
                                  className: `framer-1ae7hpt`,
                                  "data-framer-name": `Heading 6`,
                                  children: [
                                    /*#__PURE__*/ a(d, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ a(t, {
                                        children: /*#__PURE__*/ a(`p`, {
                                          className: `framer-styles-preset-tikebb`,
                                          "data-styles-preset": `udeOexs7K`,
                                          dir: `auto`,
                                          children: `Heading 6 · 18px / 1.4 · Questions, names and small titles`,
                                        }),
                                      }),
                                      className: `framer-pryy65`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                    /*#__PURE__*/ a(d, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ a(t, {
                                        children: /*#__PURE__*/ a(`h6`, {
                                          className: `framer-styles-preset-1oliqa8`,
                                          "data-styles-preset": `IUofMn8jh`,
                                          dir: `auto`,
                                          children: `Sarah Mitchell`,
                                        }),
                                      }),
                                      className: `framer-1rzcbzb`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                  ],
                                }),
                              ],
                            }),
                            /*#__PURE__*/ i(`div`, {
                              className: `framer-9kgfl4`,
                              "data-framer-name": `Body`,
                              children: [
                                /*#__PURE__*/ a(d, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ a(t, {
                                    children: /*#__PURE__*/ a(`h5`, {
                                      className: `framer-styles-preset-1efpdce`,
                                      "data-styles-preset": `AGwqkS8yv`,
                                      dir: `auto`,
                                      children: `Body`,
                                    }),
                                  }),
                                  className: `framer-1757w0d`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                                /*#__PURE__*/ i(`div`, {
                                  className: `framer-1ilr1kt`,
                                  "data-framer-name": `Body Large`,
                                  children: [
                                    /*#__PURE__*/ a(d, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ a(t, {
                                        children: /*#__PURE__*/ a(`p`, {
                                          className: `framer-styles-preset-tikebb`,
                                          "data-styles-preset": `udeOexs7K`,
                                          dir: `auto`,
                                          children: `Body Large · 18px / 1.4 · Hero subtitle and lead lines`,
                                        }),
                                      }),
                                      className: `framer-19gr7xn`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                    /*#__PURE__*/ a(d, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ a(t, {
                                        children: /*#__PURE__*/ a(`p`, {
                                          className: `framer-styles-preset-1jyfdru`,
                                          "data-styles-preset": `nBG6kvhVn`,
                                          dir: `auto`,
                                          children: `An AI content tool that writes, tracks, and scales your team's output.`,
                                        }),
                                      }),
                                      className: `framer-13aig4x`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                  ],
                                }),
                                /*#__PURE__*/ i(`div`, {
                                  className: `framer-17b2qpz`,
                                  "data-framer-name": `Body Medium`,
                                  children: [
                                    /*#__PURE__*/ a(d, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ a(t, {
                                        children: /*#__PURE__*/ a(`p`, {
                                          className: `framer-styles-preset-tikebb`,
                                          "data-styles-preset": `udeOexs7K`,
                                          dir: `auto`,
                                          children: `Body Medium · 16px / 1.45 · Regular copy and card descriptions`,
                                        }),
                                      }),
                                      className: `framer-1snryog`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                    /*#__PURE__*/ a(d, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ a(t, {
                                        children: /*#__PURE__*/ a(`p`, {
                                          className: `framer-styles-preset-o2x06q`,
                                          "data-styles-preset": `pWARBbc57`,
                                          dir: `auto`,
                                          children: `Set targets, track progress and let Nouva keep your team on pace.`,
                                        }),
                                      }),
                                      className: `framer-1ite63t`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                  ],
                                }),
                                /*#__PURE__*/ i(`div`, {
                                  className: `framer-1nb2q7t`,
                                  "data-framer-name": `Body Small`,
                                  children: [
                                    /*#__PURE__*/ a(d, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ a(t, {
                                        children: /*#__PURE__*/ a(`p`, {
                                          className: `framer-styles-preset-tikebb`,
                                          "data-styles-preset": `udeOexs7K`,
                                          dir: `auto`,
                                          children: `Body Small · 14px / 1.5 · Roles, captions and small print`,
                                        }),
                                      }),
                                      className: `framer-1rmrwmj`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                    /*#__PURE__*/ a(d, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ a(t, {
                                        children: /*#__PURE__*/ a(`p`, {
                                          className: `framer-styles-preset-tikebb`,
                                          "data-styles-preset": `udeOexs7K`,
                                          dir: `auto`,
                                          children: `Head of Marketing at Volta`,
                                        }),
                                      }),
                                      className: `framer-16lv2qr`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                  ],
                                }),
                              ],
                            }),
                            /*#__PURE__*/ i(`div`, {
                              className: `framer-jaz9qk`,
                              "data-framer-name": `Other`,
                              children: [
                                /*#__PURE__*/ a(d, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ a(t, {
                                    children: /*#__PURE__*/ a(`h5`, {
                                      className: `framer-styles-preset-1efpdce`,
                                      "data-styles-preset": `AGwqkS8yv`,
                                      dir: `auto`,
                                      children: `Other`,
                                    }),
                                  }),
                                  className: `framer-p4ka9m`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                                /*#__PURE__*/ i(`div`, {
                                  className: `framer-1rez67v`,
                                  "data-framer-name": `Other/Button Text`,
                                  children: [
                                    /*#__PURE__*/ a(d, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ a(t, {
                                        children: /*#__PURE__*/ a(`p`, {
                                          className: `framer-styles-preset-tikebb`,
                                          "data-styles-preset": `udeOexs7K`,
                                          dir: `auto`,
                                          children: `Other/Button Text · 15px / 500 · Inside buttons only`,
                                        }),
                                      }),
                                      className: `framer-1gow0st`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                    /*#__PURE__*/ a(d, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ a(t, {
                                        children: /*#__PURE__*/ a(`p`, {
                                          className: `framer-styles-preset-1iun52a`,
                                          "data-styles-preset": `IxrtyZU42`,
                                          dir: `auto`,
                                          style: { "--framer-text-alignment": `start` },
                                          children: `Try for free`,
                                        }),
                                      }),
                                      className: `framer-1lgo9f2`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                  ],
                                }),
                                /*#__PURE__*/ i(`div`, {
                                  className: `framer-13i2pio`,
                                  "data-framer-name": `Other/Tag`,
                                  children: [
                                    /*#__PURE__*/ a(d, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ a(t, {
                                        children: /*#__PURE__*/ a(`p`, {
                                          className: `framer-styles-preset-tikebb`,
                                          "data-styles-preset": `udeOexs7K`,
                                          dir: `auto`,
                                          children: `Other/Tag · 12px / 500 / uppercase · Inside the Eyebrow and badges only`,
                                        }),
                                      }),
                                      className: `framer-3532i4`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                    /*#__PURE__*/ a(d, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ a(t, {
                                        children: /*#__PURE__*/ a(`p`, {
                                          className: `framer-styles-preset-1acdznr`,
                                          "data-styles-preset": `v4n9EFKEE`,
                                          dir: `auto`,
                                          style: { "--framer-text-alignment": `start` },
                                          children: `What Nouva does`,
                                        }),
                                      }),
                                      className: `framer-1fa81fq`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                  ],
                                }),
                                /*#__PURE__*/ i(`div`, {
                                  className: `framer-1npjdvw`,
                                  "data-framer-name": `Other/Blog Heading`,
                                  children: [
                                    /*#__PURE__*/ a(d, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ a(t, {
                                        children: /*#__PURE__*/ a(`p`, {
                                          className: `framer-styles-preset-tikebb`,
                                          "data-styles-preset": `udeOexs7K`,
                                          dir: `auto`,
                                          children: `Other/Blog Heading · 28px · Reserved for article titles`,
                                        }),
                                      }),
                                      className: `framer-1enbe9o`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                    /*#__PURE__*/ a(d, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ a(t, {
                                        children: /*#__PURE__*/ a(`h2`, {
                                          className: `framer-styles-preset-lq7n5f`,
                                          "data-styles-preset": `IN_YoFu35`,
                                          dir: `auto`,
                                          children: `Article title`,
                                        }),
                                      }),
                                      className: `framer-4phdxb`,
                                      fonts: [`Inter`],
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
                    /*#__PURE__*/ i(c.div, {
                      className: `framer-19gsean`,
                      "data-border": !0,
                      "data-framer-name": `03 Radius`,
                      layout: O,
                      children: [
                        /*#__PURE__*/ i(`div`, {
                          className: `framer-ngxy0w`,
                          "data-framer-name": `Head`,
                          children: [
                            /*#__PURE__*/ a(d, {
                              __fromCanvasComponent: !0,
                              children: /*#__PURE__*/ a(t, {
                                children: /*#__PURE__*/ a(`h2`, {
                                  className: `framer-styles-preset-1apj62e`,
                                  "data-styles-preset": `V4a6qjpM2`,
                                  dir: `auto`,
                                  children: `03 · Radius`,
                                }),
                              }),
                              className: `framer-wfiyaz`,
                              fonts: [`Inter`],
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                            }),
                            /*#__PURE__*/ a(d, {
                              __fromCanvasComponent: !0,
                              children: /*#__PURE__*/ a(t, {
                                children: /*#__PURE__*/ a(`p`, {
                                  className: `framer-styles-preset-o2x06q`,
                                  "data-styles-preset": `pWARBbc57`,
                                  dir: `auto`,
                                  children: `Corners get smaller as elements get smaller. Cards, panels and landscape frames use 16px, buttons and insets 12px, media inside a card 10px.`,
                                }),
                              }),
                              className: `framer-1e463zt`,
                              fonts: [`Inter`],
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                            }),
                          ],
                        }),
                        /*#__PURE__*/ a(`div`, {
                          className: `framer-lros7a`,
                          "data-framer-name": `Content`,
                          children: /*#__PURE__*/ i(`div`, {
                            className: `framer-11kxqe8`,
                            children: [
                              /*#__PURE__*/ i(`div`, {
                                className: `framer-sygig2`,
                                "data-framer-name": `16px`,
                                children: [
                                  /*#__PURE__*/ a(`div`, {
                                    className: `framer-1xe6itk`,
                                    "data-border": !0,
                                    "data-framer-name": `Tile`,
                                  }),
                                  /*#__PURE__*/ i(`div`, {
                                    className: `framer-og7kc1`,
                                    "data-framer-name": `Info`,
                                    children: [
                                      /*#__PURE__*/ a(d, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ a(t, {
                                          children: /*#__PURE__*/ a(`p`, {
                                            className: `framer-styles-preset-o2x06q`,
                                            "data-styles-preset": `pWARBbc57`,
                                            dir: `auto`,
                                            children: `16px`,
                                          }),
                                        }),
                                        className: `framer-19f9l9c`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      /*#__PURE__*/ a(d, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ a(t, {
                                          children: /*#__PURE__*/ a(`p`, {
                                            className: `framer-styles-preset-tikebb`,
                                            "data-styles-preset": `udeOexs7K`,
                                            dir: `auto`,
                                            children: `Cards, panels, landscape frames`,
                                          }),
                                        }),
                                        className: `framer-esjjd`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                              /*#__PURE__*/ i(`div`, {
                                className: `framer-1ho3uig`,
                                "data-framer-name": `12px`,
                                children: [
                                  /*#__PURE__*/ a(`div`, {
                                    className: `framer-19k88ej`,
                                    "data-border": !0,
                                    "data-framer-name": `Tile`,
                                  }),
                                  /*#__PURE__*/ i(`div`, {
                                    className: `framer-ygxw9a`,
                                    "data-framer-name": `Info`,
                                    children: [
                                      /*#__PURE__*/ a(d, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ a(t, {
                                          children: /*#__PURE__*/ a(`p`, {
                                            className: `framer-styles-preset-o2x06q`,
                                            "data-styles-preset": `pWARBbc57`,
                                            dir: `auto`,
                                            children: `12px`,
                                          }),
                                        }),
                                        className: `framer-b2m55p`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      /*#__PURE__*/ a(d, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ a(t, {
                                          children: /*#__PURE__*/ a(`p`, {
                                            className: `framer-styles-preset-tikebb`,
                                            "data-styles-preset": `udeOexs7K`,
                                            dir: `auto`,
                                            children: `Buttons, inputs and insets`,
                                          }),
                                        }),
                                        className: `framer-aj3gzk`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                              /*#__PURE__*/ i(`div`, {
                                className: `framer-5i90zp`,
                                "data-framer-name": `10px`,
                                children: [
                                  /*#__PURE__*/ a(`div`, {
                                    className: `framer-7nizwg`,
                                    "data-border": !0,
                                    "data-framer-name": `Tile`,
                                  }),
                                  /*#__PURE__*/ i(`div`, {
                                    className: `framer-1mz4kim`,
                                    "data-framer-name": `Info`,
                                    children: [
                                      /*#__PURE__*/ a(d, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ a(t, {
                                          children: /*#__PURE__*/ a(`p`, {
                                            className: `framer-styles-preset-o2x06q`,
                                            "data-styles-preset": `pWARBbc57`,
                                            dir: `auto`,
                                            children: `10px`,
                                          }),
                                        }),
                                        className: `framer-aveu9t`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      /*#__PURE__*/ a(d, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ a(t, {
                                          children: /*#__PURE__*/ a(`p`, {
                                            className: `framer-styles-preset-tikebb`,
                                            "data-styles-preset": `udeOexs7K`,
                                            dir: `auto`,
                                            children: `Media inside a card`,
                                          }),
                                        }),
                                        className: `framer-unxiet`,
                                        fonts: [`Inter`],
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
                      ],
                    }),
                    /*#__PURE__*/ i(c.div, {
                      className: `framer-1ffoi1d`,
                      "data-border": !0,
                      "data-framer-name": `04 Spacing`,
                      layout: O,
                      children: [
                        /*#__PURE__*/ i(`div`, {
                          className: `framer-gx3ag3`,
                          "data-framer-name": `Head`,
                          children: [
                            /*#__PURE__*/ a(d, {
                              __fromCanvasComponent: !0,
                              children: /*#__PURE__*/ a(t, {
                                children: /*#__PURE__*/ a(`h2`, {
                                  className: `framer-styles-preset-1apj62e`,
                                  "data-styles-preset": `V4a6qjpM2`,
                                  dir: `auto`,
                                  children: `04 · Spacing`,
                                }),
                              }),
                              className: `framer-6sxd0q`,
                              fonts: [`Inter`],
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                            }),
                            /*#__PURE__*/ a(d, {
                              __fromCanvasComponent: !0,
                              children: /*#__PURE__*/ a(t, {
                                children: /*#__PURE__*/ a(`p`, {
                                  className: `framer-styles-preset-o2x06q`,
                                  "data-styles-preset": `pWARBbc57`,
                                  dir: `auto`,
                                  children: `An 8px rhythm with a few larger steps for sections. Measure against Home before adding a new value.`,
                                }),
                              }),
                              className: `framer-ms3xir`,
                              fonts: [`Inter`],
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                            }),
                          ],
                        }),
                        /*#__PURE__*/ a(`div`, {
                          className: `framer-uv7vgs`,
                          "data-framer-name": `Content`,
                          children: /*#__PURE__*/ i(`div`, {
                            className: `framer-1v02i0u`,
                            "data-framer-name": `Scale`,
                            children: [
                              /*#__PURE__*/ i(`div`, {
                                className: `framer-jdfhmb`,
                                "data-framer-name": `Step 8px`,
                                children: [
                                  /*#__PURE__*/ a(d, {
                                    __fromCanvasComponent: !0,
                                    children: /*#__PURE__*/ a(t, {
                                      children: /*#__PURE__*/ a(`p`, {
                                        className: `framer-styles-preset-o2x06q`,
                                        "data-styles-preset": `pWARBbc57`,
                                        dir: `auto`,
                                        children: `8px`,
                                      }),
                                    }),
                                    className: `framer-q481c4`,
                                    fonts: [`Inter`],
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                  /*#__PURE__*/ a(`div`, {
                                    className: `framer-lqmodk`,
                                    "data-framer-name": `Track`,
                                    children: /*#__PURE__*/ a(`div`, {
                                      className: `framer-nru5en`,
                                      "data-framer-name": `Bar`,
                                    }),
                                  }),
                                  /*#__PURE__*/ a(d, {
                                    __fromCanvasComponent: !0,
                                    children: /*#__PURE__*/ a(t, {
                                      children: /*#__PURE__*/ a(`p`, {
                                        className: `framer-styles-preset-tikebb`,
                                        "data-styles-preset": `udeOexs7K`,
                                        dir: `auto`,
                                        children: `Lines inside a group, list rows`,
                                      }),
                                    }),
                                    className: `framer-hh61dx`,
                                    fonts: [`Inter`],
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                ],
                              }),
                              /*#__PURE__*/ i(`div`, {
                                className: `framer-63kptk`,
                                "data-framer-name": `Step 12px`,
                                children: [
                                  /*#__PURE__*/ a(d, {
                                    __fromCanvasComponent: !0,
                                    children: /*#__PURE__*/ a(t, {
                                      children: /*#__PURE__*/ a(`p`, {
                                        className: `framer-styles-preset-o2x06q`,
                                        "data-styles-preset": `pWARBbc57`,
                                        dir: `auto`,
                                        children: `12px`,
                                      }),
                                    }),
                                    className: `framer-m42yfs`,
                                    fonts: [`Inter`],
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                  /*#__PURE__*/ a(`div`, {
                                    className: `framer-1kb3ivi`,
                                    "data-framer-name": `Track`,
                                    children: /*#__PURE__*/ a(`div`, {
                                      className: `framer-1wec8gb`,
                                      "data-framer-name": `Bar`,
                                    }),
                                  }),
                                  /*#__PURE__*/ a(d, {
                                    __fromCanvasComponent: !0,
                                    children: /*#__PURE__*/ a(t, {
                                      children: /*#__PURE__*/ a(`p`, {
                                        className: `framer-styles-preset-tikebb`,
                                        "data-styles-preset": `udeOexs7K`,
                                        dir: `auto`,
                                        children: `Eyebrow to title, button rows`,
                                      }),
                                    }),
                                    className: `framer-1h2sdt3`,
                                    fonts: [`Inter`],
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                ],
                              }),
                              /*#__PURE__*/ i(`div`, {
                                className: `framer-15w26m8`,
                                "data-framer-name": `Step 16px`,
                                children: [
                                  /*#__PURE__*/ a(d, {
                                    __fromCanvasComponent: !0,
                                    children: /*#__PURE__*/ a(t, {
                                      children: /*#__PURE__*/ a(`p`, {
                                        className: `framer-styles-preset-o2x06q`,
                                        "data-styles-preset": `pWARBbc57`,
                                        dir: `auto`,
                                        children: `16px`,
                                      }),
                                    }),
                                    className: `framer-1wufsim`,
                                    fonts: [`Inter`],
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                  /*#__PURE__*/ a(`div`, {
                                    className: `framer-msv8g4`,
                                    "data-framer-name": `Track`,
                                    children: /*#__PURE__*/ a(`div`, {
                                      className: `framer-ck4zh8`,
                                      "data-framer-name": `Bar`,
                                    }),
                                  }),
                                  /*#__PURE__*/ a(d, {
                                    __fromCanvasComponent: !0,
                                    children: /*#__PURE__*/ a(t, {
                                      children: /*#__PURE__*/ a(`p`, {
                                        className: `framer-styles-preset-tikebb`,
                                        "data-styles-preset": `udeOexs7K`,
                                        dir: `auto`,
                                        children: `Card grids, title to subtitle`,
                                      }),
                                    }),
                                    className: `framer-k74no2`,
                                    fonts: [`Inter`],
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                ],
                              }),
                              /*#__PURE__*/ i(`div`, {
                                className: `framer-b23e4t`,
                                "data-framer-name": `Step 24px`,
                                children: [
                                  /*#__PURE__*/ a(d, {
                                    __fromCanvasComponent: !0,
                                    children: /*#__PURE__*/ a(t, {
                                      children: /*#__PURE__*/ a(`p`, {
                                        className: `framer-styles-preset-o2x06q`,
                                        "data-styles-preset": `pWARBbc57`,
                                        dir: `auto`,
                                        children: `24px`,
                                      }),
                                    }),
                                    className: `framer-1y2tqy5`,
                                    fonts: [`Inter`],
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                  /*#__PURE__*/ a(`div`, {
                                    className: `framer-1g7vpjf`,
                                    "data-framer-name": `Track`,
                                    children: /*#__PURE__*/ a(`div`, {
                                      className: `framer-92g0jb`,
                                      "data-framer-name": `Bar`,
                                    }),
                                  }),
                                  /*#__PURE__*/ a(d, {
                                    __fromCanvasComponent: !0,
                                    children: /*#__PURE__*/ a(t, {
                                      children: /*#__PURE__*/ a(`p`, {
                                        className: `framer-styles-preset-tikebb`,
                                        "data-styles-preset": `udeOexs7K`,
                                        dir: `auto`,
                                        children: `Card padding`,
                                      }),
                                    }),
                                    className: `framer-1lh6944`,
                                    fonts: [`Inter`],
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                ],
                              }),
                              /*#__PURE__*/ i(`div`, {
                                className: `framer-uc522m`,
                                "data-framer-name": `Step 32px`,
                                children: [
                                  /*#__PURE__*/ a(d, {
                                    __fromCanvasComponent: !0,
                                    children: /*#__PURE__*/ a(t, {
                                      children: /*#__PURE__*/ a(`p`, {
                                        className: `framer-styles-preset-o2x06q`,
                                        "data-styles-preset": `pWARBbc57`,
                                        dir: `auto`,
                                        children: `32px`,
                                      }),
                                    }),
                                    className: `framer-2jzipn`,
                                    fonts: [`Inter`],
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                  /*#__PURE__*/ a(`div`, {
                                    className: `framer-b8veq0`,
                                    "data-framer-name": `Track`,
                                    children: /*#__PURE__*/ a(`div`, {
                                      className: `framer-1pseoh1`,
                                      "data-framer-name": `Bar`,
                                    }),
                                  }),
                                  /*#__PURE__*/ a(d, {
                                    __fromCanvasComponent: !0,
                                    children: /*#__PURE__*/ a(t, {
                                      children: /*#__PURE__*/ a(`p`, {
                                        className: `framer-styles-preset-tikebb`,
                                        "data-styles-preset": `udeOexs7K`,
                                        dir: `auto`,
                                        children: `Inside large cards`,
                                      }),
                                    }),
                                    className: `framer-o4i31p`,
                                    fonts: [`Inter`],
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                ],
                              }),
                              /*#__PURE__*/ i(`div`, {
                                className: `framer-6a3yq`,
                                "data-framer-name": `Step 48px`,
                                children: [
                                  /*#__PURE__*/ a(d, {
                                    __fromCanvasComponent: !0,
                                    children: /*#__PURE__*/ a(t, {
                                      children: /*#__PURE__*/ a(`p`, {
                                        className: `framer-styles-preset-o2x06q`,
                                        "data-styles-preset": `pWARBbc57`,
                                        dir: `auto`,
                                        children: `48px`,
                                      }),
                                    }),
                                    className: `framer-1ispwrb`,
                                    fonts: [`Inter`],
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                  /*#__PURE__*/ a(`div`, {
                                    className: `framer-1bhti0o`,
                                    "data-framer-name": `Track`,
                                    children: /*#__PURE__*/ a(`div`, {
                                      className: `framer-1onbknh`,
                                      "data-framer-name": `Bar`,
                                    }),
                                  }),
                                  /*#__PURE__*/ a(d, {
                                    __fromCanvasComponent: !0,
                                    children: /*#__PURE__*/ a(t, {
                                      children: /*#__PURE__*/ a(`p`, {
                                        className: `framer-styles-preset-tikebb`,
                                        "data-styles-preset": `udeOexs7K`,
                                        dir: `auto`,
                                        children: `Section head to a panel, hero stack`,
                                      }),
                                    }),
                                    className: `framer-11sj4cj`,
                                    fonts: [`Inter`],
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                ],
                              }),
                              /*#__PURE__*/ i(`div`, {
                                className: `framer-f1o80u`,
                                "data-framer-name": `Step 64px`,
                                children: [
                                  /*#__PURE__*/ a(d, {
                                    __fromCanvasComponent: !0,
                                    children: /*#__PURE__*/ a(t, {
                                      children: /*#__PURE__*/ a(`p`, {
                                        className: `framer-styles-preset-o2x06q`,
                                        "data-styles-preset": `pWARBbc57`,
                                        dir: `auto`,
                                        children: `64px`,
                                      }),
                                    }),
                                    className: `framer-hb2nxd`,
                                    fonts: [`Inter`],
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                  /*#__PURE__*/ a(`div`, {
                                    className: `framer-11u7aey`,
                                    "data-framer-name": `Track`,
                                    children: /*#__PURE__*/ a(`div`, {
                                      className: `framer-jzlej3`,
                                      "data-framer-name": `Bar`,
                                    }),
                                  }),
                                  /*#__PURE__*/ a(d, {
                                    __fromCanvasComponent: !0,
                                    children: /*#__PURE__*/ a(t, {
                                      children: /*#__PURE__*/ a(`p`, {
                                        className: `framer-styles-preset-tikebb`,
                                        "data-styles-preset": `udeOexs7K`,
                                        dir: `auto`,
                                        children: `Section head to content`,
                                      }),
                                    }),
                                    className: `framer-150gqso`,
                                    fonts: [`Inter`],
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                ],
                              }),
                              /*#__PURE__*/ i(`div`, {
                                className: `framer-pw8joo`,
                                "data-framer-name": `Step 96px`,
                                children: [
                                  /*#__PURE__*/ a(d, {
                                    __fromCanvasComponent: !0,
                                    children: /*#__PURE__*/ a(t, {
                                      children: /*#__PURE__*/ a(`p`, {
                                        className: `framer-styles-preset-o2x06q`,
                                        "data-styles-preset": `pWARBbc57`,
                                        dir: `auto`,
                                        children: `96px`,
                                      }),
                                    }),
                                    className: `framer-1pc22dv`,
                                    fonts: [`Inter`],
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                  /*#__PURE__*/ a(`div`, {
                                    className: `framer-15s3z37`,
                                    "data-framer-name": `Track`,
                                    children: /*#__PURE__*/ a(`div`, {
                                      className: `framer-18nt3yf`,
                                      "data-framer-name": `Bar`,
                                    }),
                                  }),
                                  /*#__PURE__*/ a(d, {
                                    __fromCanvasComponent: !0,
                                    children: /*#__PURE__*/ a(t, {
                                      children: /*#__PURE__*/ a(`p`, {
                                        className: `framer-styles-preset-tikebb`,
                                        "data-styles-preset": `udeOexs7K`,
                                        dir: `auto`,
                                        children: `Section padding top and bottom, 40px left and right. The hero uses 150px on top`,
                                      }),
                                    }),
                                    className: `framer-181e3eq`,
                                    fonts: [`Inter`],
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                ],
                              }),
                            ],
                          }),
                        }),
                      ],
                    }),
                    /*#__PURE__*/ i(c.div, {
                      className: `framer-1nbvk9m`,
                      "data-border": !0,
                      "data-framer-name": `05 Surfaces`,
                      layout: O,
                      children: [
                        /*#__PURE__*/ i(`div`, {
                          className: `framer-14ac4o0`,
                          "data-framer-name": `Head`,
                          children: [
                            /*#__PURE__*/ a(d, {
                              __fromCanvasComponent: !0,
                              children: /*#__PURE__*/ a(t, {
                                children: /*#__PURE__*/ a(`h2`, {
                                  className: `framer-styles-preset-1apj62e`,
                                  "data-styles-preset": `V4a6qjpM2`,
                                  dir: `auto`,
                                  children: `05 · Surfaces`,
                                }),
                              }),
                              className: `framer-1dwtsv5`,
                              fonts: [`Inter`],
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                            }),
                            /*#__PURE__*/ a(d, {
                              __fromCanvasComponent: !0,
                              children: /*#__PURE__*/ a(t, {
                                children: /*#__PURE__*/ a(`p`, {
                                  className: `framer-styles-preset-o2x06q`,
                                  "data-styles-preset": `pWARBbc57`,
                                  dir: `auto`,
                                  children: `Depth comes from dark blue steps and a hairline border, never from shadows. Each level sits one step lighter than the one behind it.`,
                                }),
                              }),
                              className: `framer-1wowo5c`,
                              fonts: [`Inter`],
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                            }),
                          ],
                        }),
                        /*#__PURE__*/ i(`div`, {
                          className: `framer-1t3uspn`,
                          "data-framer-name": `Content`,
                          children: [
                            /*#__PURE__*/ i(`div`, {
                              className: `framer-nl3lyb`,
                              "data-border": !0,
                              "data-framer-name": `Page`,
                              children: [
                                /*#__PURE__*/ a(d, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ a(t, {
                                    children: /*#__PURE__*/ a(`p`, {
                                      className: `framer-styles-preset-tikebb`,
                                      "data-styles-preset": `udeOexs7K`,
                                      dir: `auto`,
                                      children: `Dark/Background · page and sections`,
                                    }),
                                  }),
                                  className: `framer-1bgf51p`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                                /*#__PURE__*/ i(`div`, {
                                  className: `framer-xzw9r7`,
                                  "data-border": !0,
                                  "data-framer-name": `Card`,
                                  children: [
                                    /*#__PURE__*/ a(d, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ a(t, {
                                        children: /*#__PURE__*/ a(`p`, {
                                          className: `framer-styles-preset-tikebb`,
                                          "data-styles-preset": `udeOexs7K`,
                                          dir: `auto`,
                                          children: `Dark/Surface · cards and forms, 16px corners, 1px Dark/Border`,
                                        }),
                                      }),
                                      className: `framer-950auo`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                    /*#__PURE__*/ i(`div`, {
                                      className: `framer-13v2cqx`,
                                      "data-border": !0,
                                      "data-framer-name": `Inset`,
                                      children: [
                                        /*#__PURE__*/ a(d, {
                                          __fromCanvasComponent: !0,
                                          children: /*#__PURE__*/ a(t, {
                                            children: /*#__PURE__*/ a(`p`, {
                                              className: `framer-styles-preset-tikebb`,
                                              "data-styles-preset": `udeOexs7K`,
                                              dir: `auto`,
                                              children: `Dark/Surface 2 · insets inside a card, 12px corners`,
                                            }),
                                          }),
                                          className: `framer-9gb44y`,
                                          fonts: [`Inter`],
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                        /*#__PURE__*/ a(`div`, {
                                          className: `framer-ttge6k`,
                                          "data-border": !0,
                                          "data-framer-name": `Raised`,
                                          children: /*#__PURE__*/ a(d, {
                                            __fromCanvasComponent: !0,
                                            children: /*#__PURE__*/ a(t, {
                                              children: /*#__PURE__*/ a(`p`, {
                                                className: `framer-styles-preset-tikebb`,
                                                "data-styles-preset": `udeOexs7K`,
                                                dir: `auto`,
                                                children: `Dark/Surface 3 · the top step, for chips and small controls`,
                                              }),
                                            }),
                                            className: `framer-3f795h`,
                                            fonts: [`Inter`],
                                            verticalAlignment: `top`,
                                            withExternalLayout: !0,
                                          }),
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                              ],
                            }),
                            /*#__PURE__*/ i(`div`, {
                              className: `framer-a1wy90`,
                              "data-framer-name": `Rules`,
                              children: [
                                /*#__PURE__*/ a(d, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ a(t, {
                                    children: /*#__PURE__*/ a(`p`, {
                                      className: `framer-styles-preset-o2x06q`,
                                      "data-styles-preset": `pWARBbc57`,
                                      dir: `auto`,
                                      children: `Pages and sections sit on Dark/Background with no fill of their own.`,
                                    }),
                                  }),
                                  className: `framer-jjmnzz`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                                /*#__PURE__*/ a(d, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ a(t, {
                                    children: /*#__PURE__*/ a(`p`, {
                                      className: `framer-styles-preset-o2x06q`,
                                      "data-styles-preset": `pWARBbc57`,
                                      dir: `auto`,
                                      children: `Cards and forms are Dark/Surface with a 1px Dark/Border. Each nested level steps up one surface.`,
                                    }),
                                  }),
                                  className: `framer-16e09yp`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                                /*#__PURE__*/ a(d, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ a(t, {
                                    children: /*#__PURE__*/ a(`p`, {
                                      className: `framer-styles-preset-o2x06q`,
                                      "data-styles-preset": `pWARBbc57`,
                                      dir: `auto`,
                                      children: `Landscape photos are the only decoration. No shadows, glows, gradients or accent colors in the UI.`,
                                    }),
                                  }),
                                  className: `framer-188he5w`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                    /*#__PURE__*/ i(c.div, {
                      className: `framer-k7dxw4`,
                      "data-border": !0,
                      "data-framer-name": `06 Components`,
                      layout: O,
                      children: [
                        /*#__PURE__*/ i(`div`, {
                          className: `framer-oft8ee`,
                          "data-framer-name": `Head`,
                          children: [
                            /*#__PURE__*/ a(d, {
                              __fromCanvasComponent: !0,
                              children: /*#__PURE__*/ a(t, {
                                children: /*#__PURE__*/ a(`h2`, {
                                  className: `framer-styles-preset-1apj62e`,
                                  "data-styles-preset": `V4a6qjpM2`,
                                  dir: `auto`,
                                  children: `06 · Components`,
                                }),
                              }),
                              className: `framer-1t1q20i`,
                              fonts: [`Inter`],
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                            }),
                            /*#__PURE__*/ a(d, {
                              __fromCanvasComponent: !0,
                              children: /*#__PURE__*/ a(t, {
                                children: /*#__PURE__*/ a(`p`, {
                                  className: `framer-styles-preset-o2x06q`,
                                  "data-styles-preset": `pWARBbc57`,
                                  dir: `auto`,
                                  children: `Every page is built from these. Place them as linked instances, change their words through their controls and pick a variant before drawing anything new.`,
                                }),
                              }),
                              className: `framer-yh6tzy`,
                              fonts: [`Inter`],
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                            }),
                          ],
                        }),
                        /*#__PURE__*/ i(`div`, {
                          className: `framer-1cezaly`,
                          "data-framer-name": `Content`,
                          children: [
                            /*#__PURE__*/ i(`div`, {
                              className: `framer-yxq8es`,
                              "data-framer-name": `Actions`,
                              children: [
                                /*#__PURE__*/ a(d, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ a(t, {
                                    children: /*#__PURE__*/ a(`h5`, {
                                      className: `framer-styles-preset-1efpdce`,
                                      "data-styles-preset": `AGwqkS8yv`,
                                      dir: `auto`,
                                      children: `Actions`,
                                    }),
                                  }),
                                  className: `framer-pbi2u8`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                                /*#__PURE__*/ i(`div`, {
                                  className: `framer-1hkaxwx`,
                                  "data-framer-name": `Button`,
                                  children: [
                                    /*#__PURE__*/ a(d, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ a(t, {
                                        children: /*#__PURE__*/ a(`h6`, {
                                          className: `framer-styles-preset-1oliqa8`,
                                          "data-styles-preset": `IUofMn8jh`,
                                          dir: `auto`,
                                          children: `Button`,
                                        }),
                                      }),
                                      className: `framer-uswa3h`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                    /*#__PURE__*/ a(d, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ a(t, {
                                        children: /*#__PURE__*/ a(`p`, {
                                          className: `framer-styles-preset-tikebb`,
                                          "data-styles-preset": `udeOexs7K`,
                                          dir: `auto`,
                                          children: `Primary for the main action, OutlineWhite beside it for a second choice. Mobile variants on Phone.`,
                                        }),
                                      }),
                                      className: `framer-10f58gh`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                    /*#__PURE__*/ i(`div`, {
                                      className: `framer-13sz7zc`,
                                      "data-framer-name": `Row`,
                                      children: [
                                        /*#__PURE__*/ a(h, {
                                          links: [
                                            {
                                              href: { webPageId: `G9l6HTB3t` },
                                              implicitPathVariables: void 0,
                                            },
                                            {
                                              href: { webPageId: `G9l6HTB3t` },
                                              implicitPathVariables: void 0,
                                            },
                                            {
                                              href: { webPageId: `G9l6HTB3t` },
                                              implicitPathVariables: void 0,
                                            },
                                          ],
                                          children: (e) =>
                                            /*#__PURE__*/ a(b, {
                                              height: 44,
                                              children: /*#__PURE__*/ a(_, {
                                                className: `framer-1lmtub6-container`,
                                                "data-framer-name": `Primary`,
                                                name: `Primary`,
                                                nodeId: `Mj6uz28pQ`,
                                                scopeId: `gP_IVZsbm`,
                                                children: /*#__PURE__*/ a(u, {
                                                  breakpoint: w,
                                                  overrides: {
                                                    d7UVLPwUh: {
                                                      gQthYzA39: e[2],
                                                      variant: X(`eZWJxuKbN`),
                                                    },
                                                    reVNDNXAG: { gQthYzA39: e[1] },
                                                  },
                                                  children: /*#__PURE__*/ a(k, {
                                                    El9F8HrxX: !1,
                                                    gQthYzA39: e[0],
                                                    height: `100%`,
                                                    id: `Mj6uz28pQ`,
                                                    jMQ3m6yRn: `Try for free`,
                                                    layoutId: `Mj6uz28pQ`,
                                                    name: `Primary`,
                                                    style: { height: `100%` },
                                                    variant: X(`sdqZYQAlU`),
                                                    width: `100%`,
                                                  }),
                                                }),
                                              }),
                                            }),
                                        }),
                                        /*#__PURE__*/ a(h, {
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
                                            /*#__PURE__*/ a(b, {
                                              height: 44,
                                              children: /*#__PURE__*/ a(_, {
                                                className: `framer-fvi8oj-container`,
                                                "data-framer-name": `Outline`,
                                                name: `Outline`,
                                                nodeId: `yuMkHZF26`,
                                                scopeId: `gP_IVZsbm`,
                                                children: /*#__PURE__*/ a(u, {
                                                  breakpoint: w,
                                                  overrides: {
                                                    d7UVLPwUh: {
                                                      gQthYzA39: e[2],
                                                      variant: X(`A0duPvBGZ`),
                                                    },
                                                    reVNDNXAG: { gQthYzA39: e[1] },
                                                  },
                                                  children: /*#__PURE__*/ a(k, {
                                                    El9F8HrxX: !1,
                                                    gQthYzA39: e[0],
                                                    height: `100%`,
                                                    id: `yuMkHZF26`,
                                                    jMQ3m6yRn: `See pricing`,
                                                    layoutId: `yuMkHZF26`,
                                                    name: `Outline`,
                                                    style: { height: `100%` },
                                                    variant: X(`PQ0WKckqL`),
                                                    width: `100%`,
                                                  }),
                                                }),
                                              }),
                                            }),
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                                /*#__PURE__*/ i(`div`, {
                                  className: `framer-1b0o3ta`,
                                  "data-framer-name": `Scroll Item`,
                                  children: [
                                    /*#__PURE__*/ a(d, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ a(t, {
                                        children: /*#__PURE__*/ a(`h6`, {
                                          className: `framer-styles-preset-1oliqa8`,
                                          "data-styles-preset": `IUofMn8jh`,
                                          dir: `auto`,
                                          children: `Scroll Indicator`,
                                        }),
                                      }),
                                      className: `framer-144aj5i`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                    /*#__PURE__*/ a(d, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ a(t, {
                                        children: /*#__PURE__*/ a(`p`, {
                                          className: `framer-styles-preset-tikebb`,
                                          "data-styles-preset": `udeOexs7K`,
                                          dir: `auto`,
                                          children: `Hero only, pinned to the bottom of a full-height landscape hero.`,
                                        }),
                                      }),
                                      className: `framer-47w9hs`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                    /*#__PURE__*/ a(`div`, {
                                      className: `framer-1pq4kh6`,
                                      "data-framer-name": `Row`,
                                      children: /*#__PURE__*/ a(b, {
                                        height: 42,
                                        children: /*#__PURE__*/ a(_, {
                                          className: `framer-5ogwc7-container`,
                                          "data-framer-name": `Scroll Indicator`,
                                          name: `Scroll Indicator`,
                                          nodeId: `R9cZauTiZ`,
                                          scopeId: `gP_IVZsbm`,
                                          children: /*#__PURE__*/ a(L, {
                                            height: `100%`,
                                            id: `R9cZauTiZ`,
                                            layoutId: `R9cZauTiZ`,
                                            name: `Scroll Indicator`,
                                            variant: X(`BvGbG_3T5`),
                                            width: `100%`,
                                          }),
                                        }),
                                      }),
                                    }),
                                  ],
                                }),
                              ],
                            }),
                            /*#__PURE__*/ i(`div`, {
                              className: `framer-mb1cau`,
                              "data-framer-name": `Labels`,
                              children: [
                                /*#__PURE__*/ a(d, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ a(t, {
                                    children: /*#__PURE__*/ a(`h5`, {
                                      className: `framer-styles-preset-1efpdce`,
                                      "data-styles-preset": `AGwqkS8yv`,
                                      dir: `auto`,
                                      children: `Labels`,
                                    }),
                                  }),
                                  className: `framer-18ryqgf`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                                /*#__PURE__*/ i(`div`, {
                                  className: `framer-1m093su`,
                                  "data-framer-name": `Eyebrow Item`,
                                  children: [
                                    /*#__PURE__*/ a(d, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ a(t, {
                                        children: /*#__PURE__*/ a(`h6`, {
                                          className: `framer-styles-preset-1oliqa8`,
                                          "data-styles-preset": `IUofMn8jh`,
                                          dir: `auto`,
                                          children: `Eyebrow`,
                                        }),
                                      }),
                                      className: `framer-1bfhjld`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                    /*#__PURE__*/ a(d, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ a(t, {
                                        children: /*#__PURE__*/ a(`p`, {
                                          className: `framer-styles-preset-tikebb`,
                                          "data-styles-preset": `udeOexs7K`,
                                          dir: `auto`,
                                          children: `Above every section title.`,
                                        }),
                                      }),
                                      className: `framer-lonqpb`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                    /*#__PURE__*/ a(`div`, {
                                      className: `framer-m483ka`,
                                      "data-framer-name": `Row`,
                                      children: /*#__PURE__*/ a(b, {
                                        height: 12,
                                        children: /*#__PURE__*/ a(_, {
                                          className: `framer-1j4jy0c-container`,
                                          "data-framer-name": `Eyebrow`,
                                          name: `Eyebrow`,
                                          nodeId: `GiA9qNNr_`,
                                          scopeId: `gP_IVZsbm`,
                                          children: /*#__PURE__*/ a(A, {
                                            cxhyrQPNm: `What Nouva does`,
                                            height: `100%`,
                                            id: `GiA9qNNr_`,
                                            layoutId: `GiA9qNNr_`,
                                            name: `Eyebrow`,
                                            variant: X(`aT0fj3Xyc`),
                                            width: `100%`,
                                          }),
                                        }),
                                      }),
                                    }),
                                  ],
                                }),
                                /*#__PURE__*/ i(`div`, {
                                  className: `framer-ox3w1f`,
                                  "data-framer-name": `Logo Item`,
                                  children: [
                                    /*#__PURE__*/ a(d, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ a(t, {
                                        children: /*#__PURE__*/ a(`h6`, {
                                          className: `framer-styles-preset-1oliqa8`,
                                          "data-styles-preset": `IUofMn8jh`,
                                          dir: `auto`,
                                          children: `Logo`,
                                        }),
                                      }),
                                      className: `framer-mpsstb`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                    /*#__PURE__*/ a(d, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ a(t, {
                                        children: /*#__PURE__*/ a(`p`, {
                                          className: `framer-styles-preset-tikebb`,
                                          "data-styles-preset": `udeOexs7K`,
                                          dir: `auto`,
                                          children: `Navbar, Footer and the Comparison section. Edit it once inside the component.`,
                                        }),
                                      }),
                                      className: `framer-1mf0hau`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                    /*#__PURE__*/ a(`div`, {
                                      className: `framer-1t24nx6`,
                                      "data-framer-name": `Row`,
                                      children: /*#__PURE__*/ a(b, {
                                        height: 31,
                                        children: /*#__PURE__*/ a(_, {
                                          className: `framer-jwrzhq-container`,
                                          "data-framer-name": `Logo`,
                                          name: `Logo`,
                                          nodeId: `lLUjuXkpy`,
                                          scopeId: `gP_IVZsbm`,
                                          children: /*#__PURE__*/ a(C, {
                                            height: `100%`,
                                            id: `lLUjuXkpy`,
                                            layoutId: `lLUjuXkpy`,
                                            name: `Logo`,
                                            variant: X(`KSp7KvK14`),
                                            width: `100%`,
                                          }),
                                        }),
                                      }),
                                    }),
                                  ],
                                }),
                              ],
                            }),
                            /*#__PURE__*/ i(`div`, {
                              className: `framer-k0d1bk`,
                              "data-framer-name": `Cards`,
                              children: [
                                /*#__PURE__*/ a(d, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ a(t, {
                                    children: /*#__PURE__*/ a(`h5`, {
                                      className: `framer-styles-preset-1efpdce`,
                                      "data-styles-preset": `AGwqkS8yv`,
                                      dir: `auto`,
                                      children: `Cards`,
                                    }),
                                  }),
                                  className: `framer-1mciivt`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                                /*#__PURE__*/ i(`div`, {
                                  className: `framer-ks37br`,
                                  "data-framer-name": `Feature Item`,
                                  children: [
                                    /*#__PURE__*/ a(d, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ a(t, {
                                        children: /*#__PURE__*/ a(`h6`, {
                                          className: `framer-styles-preset-1oliqa8`,
                                          "data-styles-preset": `IUofMn8jh`,
                                          dir: `auto`,
                                          children: `Feature Card`,
                                        }),
                                      }),
                                      className: `framer-1wnlirl`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                    /*#__PURE__*/ a(d, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ a(t, {
                                        children: /*#__PURE__*/ a(`p`, {
                                          className: `framer-styles-preset-tikebb`,
                                          "data-styles-preset": `udeOexs7K`,
                                          dir: `auto`,
                                          children: `Rows of three, each with its own product shot.`,
                                        }),
                                      }),
                                      className: `framer-lnzff4`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                    /*#__PURE__*/ a(`div`, {
                                      className: `framer-1kp7bsp`,
                                      "data-framer-name": `Row`,
                                      children: /*#__PURE__*/ a(u, {
                                        breakpoint: w,
                                        overrides: {
                                          d7UVLPwUh: {
                                            width: `calc(${f?.width || `100vw`} - 48px)`,
                                          },
                                        },
                                        children: /*#__PURE__*/ a(b, {
                                          height: 459,
                                          width: `340px`,
                                          children: /*#__PURE__*/ a(_, {
                                            className: `framer-1nx6tpl-container`,
                                            "data-framer-name": `Feature Card`,
                                            name: `Feature Card`,
                                            nodeId: `w0ll0Cw_f`,
                                            scopeId: `gP_IVZsbm`,
                                            children: /*#__PURE__*/ a(j, {
                                              FhiYNC0n4: `Track your output`,
                                              H1Nm3K1Qg: `Nouva monitors your daily output, so nothing slips through.`,
                                              height: `100%`,
                                              id: `w0ll0Cw_f`,
                                              layoutId: `w0ll0Cw_f`,
                                              name: `Feature Card`,
                                              style: { width: `100%` },
                                              variant: X(`wOwe7v110`),
                                              width: `100%`,
                                            }),
                                          }),
                                        }),
                                      }),
                                    }),
                                  ],
                                }),
                                /*#__PURE__*/ i(`div`, {
                                  className: `framer-sq1x5v`,
                                  "data-framer-name": `Feature Block Item`,
                                  children: [
                                    /*#__PURE__*/ a(d, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ a(t, {
                                        children: /*#__PURE__*/ a(`h6`, {
                                          className: `framer-styles-preset-1oliqa8`,
                                          "data-styles-preset": `IUofMn8jh`,
                                          dir: `auto`,
                                          children: `Feature Block Card`,
                                        }),
                                      }),
                                      className: `framer-6sc1z3`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                    /*#__PURE__*/ a(d, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ a(t, {
                                        children: /*#__PURE__*/ a(`p`, {
                                          className: `framer-styles-preset-tikebb`,
                                          "data-styles-preset": `udeOexs7K`,
                                          dir: `auto`,
                                          children: `Wide cards with a product shot, a title and a button, stacked in Built for every workflow.`,
                                        }),
                                      }),
                                      className: `framer-1oai84u`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                    /*#__PURE__*/ a(`div`, {
                                      className: `framer-r066rc`,
                                      "data-framer-name": `Row`,
                                      children: /*#__PURE__*/ a(h, {
                                        links: [
                                          {
                                            href: { webPageId: `G9l6HTB3t` },
                                            implicitPathVariables: void 0,
                                          },
                                          {
                                            href: { webPageId: `G9l6HTB3t` },
                                            implicitPathVariables: void 0,
                                          },
                                          {
                                            href: { webPageId: `G9l6HTB3t` },
                                            implicitPathVariables: void 0,
                                          },
                                        ],
                                        children: (e) =>
                                          /*#__PURE__*/ a(u, {
                                            breakpoint: w,
                                            overrides: {
                                              d7UVLPwUh: {
                                                width: `calc(${f?.width || `100vw`} - 48px)`,
                                              },
                                              reVNDNXAG: {
                                                width: `calc(${f?.width || `100vw`} - 48px)`,
                                              },
                                            },
                                            children: /*#__PURE__*/ a(b, {
                                              height: 474,
                                              width: `614.4px`,
                                              children: /*#__PURE__*/ a(_, {
                                                className: `framer-1crzgo6-container`,
                                                "data-framer-name": `Feature Block Card`,
                                                name: `Feature Block Card`,
                                                nodeId: `ktUFPvgLv`,
                                                scopeId: `gP_IVZsbm`,
                                                children: /*#__PURE__*/ a(u, {
                                                  breakpoint: w,
                                                  overrides: {
                                                    d7UVLPwUh: { oNb9FSHbr: e[2] },
                                                    reVNDNXAG: { oNb9FSHbr: e[1] },
                                                  },
                                                  children: /*#__PURE__*/ a(F, {
                                                    c6ROAMHtA: `Your output, growing every day`,
                                                    height: `100%`,
                                                    id: `ktUFPvgLv`,
                                                    IHcUDPoP0: `Nouva tracks everything your team produces and shows you exactly where it grows.`,
                                                    jzxfIGfEl: !1,
                                                    layoutId: `ktUFPvgLv`,
                                                    lXEod2_cI: `Get started`,
                                                    name: `Feature Block Card`,
                                                    oNb9FSHbr: e[0],
                                                    style: { width: `100%` },
                                                    variant: X(`NpzxSz9bv`),
                                                    width: `100%`,
                                                  }),
                                                }),
                                              }),
                                            }),
                                          }),
                                      }),
                                    }),
                                  ],
                                }),
                                /*#__PURE__*/ i(`div`, {
                                  className: `framer-1gcq3p2`,
                                  "data-framer-name": `Benefits Item`,
                                  children: [
                                    /*#__PURE__*/ a(d, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ a(t, {
                                        children: /*#__PURE__*/ a(`h6`, {
                                          className: `framer-styles-preset-1oliqa8`,
                                          "data-styles-preset": `IUofMn8jh`,
                                          dir: `auto`,
                                          children: `Benefits Card`,
                                        }),
                                      }),
                                      className: `framer-1leiech`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                    /*#__PURE__*/ a(d, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ a(t, {
                                        children: /*#__PURE__*/ a(`p`, {
                                          className: `framer-styles-preset-tikebb`,
                                          "data-styles-preset": `udeOexs7K`,
                                          dir: `auto`,
                                          children: `Short proof points in a grid of two by three.`,
                                        }),
                                      }),
                                      className: `framer-dqizyj`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                    /*#__PURE__*/ a(`div`, {
                                      className: `framer-s9e3xa`,
                                      "data-framer-name": `Row`,
                                      children: /*#__PURE__*/ a(u, {
                                        breakpoint: w,
                                        overrides: {
                                          d7UVLPwUh: {
                                            width: `calc(${f?.width || `100vw`} - 48px)`,
                                          },
                                        },
                                        children: /*#__PURE__*/ a(b, {
                                          height: 167,
                                          width: `340px`,
                                          children: /*#__PURE__*/ a(_, {
                                            className: `framer-128a4m3-container`,
                                            "data-framer-name": `Benefits Card`,
                                            name: `Benefits Card`,
                                            nodeId: `ZglQ8T3Lo`,
                                            scopeId: `gP_IVZsbm`,
                                            children: /*#__PURE__*/ a(u, {
                                              breakpoint: w,
                                              overrides: {
                                                d7UVLPwUh: { variant: X(`vN2m5h4Eg`) },
                                                reVNDNXAG: { variant: X(`vN2m5h4Eg`) },
                                              },
                                              children: /*#__PURE__*/ a(M, {
                                                height: `100%`,
                                                id: `ZglQ8T3Lo`,
                                                layoutId: `ZglQ8T3Lo`,
                                                LTGpBi3pv: `Brand consistency`,
                                                name: `Benefits Card`,
                                                SrOoKC4kz: `Every output sounds like you, no matter who on your team created it.`,
                                                style: { width: `100%` },
                                                variant: X(`Oz4whlG6e`),
                                                width: `100%`,
                                                XUKuYsS_x: je,
                                              }),
                                            }),
                                          }),
                                        }),
                                      }),
                                    }),
                                  ],
                                }),
                                /*#__PURE__*/ i(`div`, {
                                  className: `framer-xrn6ge`,
                                  "data-framer-name": `Testimonial Item`,
                                  children: [
                                    /*#__PURE__*/ a(d, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ a(t, {
                                        children: /*#__PURE__*/ a(`h6`, {
                                          className: `framer-styles-preset-1oliqa8`,
                                          "data-styles-preset": `IUofMn8jh`,
                                          dir: `auto`,
                                          children: `Testimonial Card`,
                                        }),
                                      }),
                                      className: `framer-1a0j4uk`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                    /*#__PURE__*/ a(d, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ a(t, {
                                        children: /*#__PURE__*/ a(`p`, {
                                          className: `framer-styles-preset-tikebb`,
                                          "data-styles-preset": `udeOexs7K`,
                                          dir: `auto`,
                                          children: `A real quote with a photo, name and role. Content comes from the Testimonials collection.`,
                                        }),
                                      }),
                                      className: `framer-jsq23p`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                    /*#__PURE__*/ i(`div`, {
                                      className: `framer-19c0fwp`,
                                      "data-framer-name": `Row`,
                                      children: [
                                        /*#__PURE__*/ a(u, {
                                          breakpoint: w,
                                          overrides: {
                                            d7UVLPwUh: {
                                              width: `calc(${f?.width || `100vw`} - 48px)`,
                                            },
                                          },
                                          children: /*#__PURE__*/ a(b, {
                                            height: 200,
                                            width: `340px`,
                                            children: /*#__PURE__*/ a(_, {
                                              className: `framer-qg9t1t-container`,
                                              "data-framer-name": `Testimonial Card`,
                                              name: `Testimonial Card`,
                                              nodeId: `kEiBlvSLL`,
                                              scopeId: `gP_IVZsbm`,
                                              children: /*#__PURE__*/ a(N, {
                                                height: `100%`,
                                                id: `kEiBlvSLL`,
                                                KifsrrMzO: `Nouva cut our team's workload in half.`,
                                                layoutId: `kEiBlvSLL`,
                                                name: `Testimonial Card`,
                                                rknUSULzQ: `Platform Engineer`,
                                                style: { width: `100%` },
                                                variant: X(`IK5cgW028`),
                                                width: `100%`,
                                                wXQnJerem: `Sarah Mitchell`,
                                              }),
                                            }),
                                          }),
                                        }),
                                        /*#__PURE__*/ a(d, {
                                          __fromCanvasComponent: !0,
                                          children: /*#__PURE__*/ a(t, {
                                            children: /*#__PURE__*/ a(`p`, {
                                              children: `Landscapes`,
                                            }),
                                          }),
                                          className: `framer-1nrpvk8`,
                                          fonts: [`Inter`],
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
                      ],
                    }),
                    /*#__PURE__*/ i(c.div, {
                      className: `framer-1fhz9pd`,
                      "data-border": !0,
                      "data-framer-name": `07 Imagery`,
                      layout: O,
                      children: [
                        /*#__PURE__*/ i(`div`, {
                          className: `framer-15gpdda`,
                          "data-framer-name": `Head`,
                          children: [
                            /*#__PURE__*/ a(d, {
                              __fromCanvasComponent: !0,
                              children: /*#__PURE__*/ a(t, {
                                children: /*#__PURE__*/ a(`h2`, {
                                  className: `framer-styles-preset-1apj62e`,
                                  "data-styles-preset": `V4a6qjpM2`,
                                  dir: `auto`,
                                  children: `07 · Imagery`,
                                }),
                              }),
                              className: `framer-vbbirq`,
                              fonts: [`Inter`],
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                            }),
                            /*#__PURE__*/ a(d, {
                              __fromCanvasComponent: !0,
                              children: /*#__PURE__*/ a(t, {
                                children: /*#__PURE__*/ a(`p`, {
                                  className: `framer-styles-preset-o2x06q`,
                                  "data-styles-preset": `pWARBbc57`,
                                  dir: `auto`,
                                  children: `Nouva's mood comes from cinematic landscapes at dusk: amber light, deep blue skies and dark ridges. They fill the hero, the panels behind key sections and the closing CTA. Product shots sit on dark cards in front of them.`,
                                }),
                              }),
                              className: `framer-11jtba5`,
                              fonts: [`Inter`],
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                            }),
                          ],
                        }),
                        /*#__PURE__*/ i(`div`, {
                          className: `framer-18anwq2`,
                          "data-framer-name": `Content`,
                          children: [
                            /*#__PURE__*/ i(`div`, {
                              className: `framer-1lhj9wk`,
                              "data-framer-name": `Landscapes`,
                              children: [
                                /*#__PURE__*/ a(d, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ a(t, {
                                    children: /*#__PURE__*/ a(`h5`, {
                                      className: `framer-styles-preset-1efpdce`,
                                      "data-styles-preset": `AGwqkS8yv`,
                                      dir: `auto`,
                                      children: `Landscapes`,
                                    }),
                                  }),
                                  className: `framer-cq7p4`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                                /*#__PURE__*/ i(`div`, {
                                  className: `framer-1jx4dma`,
                                  "data-framer-name": `Grid`,
                                  children: [
                                    /*#__PURE__*/ i(`div`, {
                                      className: `framer-m02kfv`,
                                      "data-framer-name": `Desert`,
                                      children: [
                                        /*#__PURE__*/ a(y, {
                                          background: {
                                            alt: ``,
                                            fit: `fill`,
                                            intrinsicHeight: 1511,
                                            intrinsicWidth: 2696,
                                            pixelHeight: 1511,
                                            pixelWidth: 2696,
                                            src: `https://framerusercontent.com/images/OZPwGiiFqZ6YCc5jN6I7Qtq6ZhE.webp?width=2696&height=1511`,
                                            srcSet: `https://framerusercontent.com/images/OZPwGiiFqZ6YCc5jN6I7Qtq6ZhE.webp?scale-down-to=512&width=2696&height=1511 512w,https://framerusercontent.com/images/OZPwGiiFqZ6YCc5jN6I7Qtq6ZhE.webp?scale-down-to=1024&width=2696&height=1511 1024w,https://framerusercontent.com/images/OZPwGiiFqZ6YCc5jN6I7Qtq6ZhE.webp?scale-down-to=2048&width=2696&height=1511 2048w,https://framerusercontent.com/images/OZPwGiiFqZ6YCc5jN6I7Qtq6ZhE.webp?width=2696&height=1511 2696w`,
                                          },
                                          className: `framer-ovzff3`,
                                          "data-framer-name": `Photo`,
                                        }),
                                        /*#__PURE__*/ i(`div`, {
                                          className: `framer-bw0b0y`,
                                          "data-framer-name": `Info`,
                                          children: [
                                            /*#__PURE__*/ a(d, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ a(t, {
                                                children: /*#__PURE__*/ a(`p`, {
                                                  className: `framer-styles-preset-o2x06q`,
                                                  "data-styles-preset": `pWARBbc57`,
                                                  dir: `auto`,
                                                  children: `Desert at dusk`,
                                                }),
                                              }),
                                              className: `framer-1nn2xfu`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                            /*#__PURE__*/ a(d, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ a(t, {
                                                children: /*#__PURE__*/ a(`p`, {
                                                  className: `framer-styles-preset-tikebb`,
                                                  "data-styles-preset": `udeOexs7K`,
                                                  dir: `auto`,
                                                  children: `Hero, full bleed`,
                                                }),
                                              }),
                                              className: `framer-6wsgsg`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                    /*#__PURE__*/ i(`div`, {
                                      className: `framer-3g74ez`,
                                      "data-framer-name": `Canyon`,
                                      children: [
                                        /*#__PURE__*/ a(y, {
                                          background: {
                                            alt: ``,
                                            fit: `fill`,
                                            intrinsicHeight: 1232,
                                            intrinsicWidth: 928,
                                            pixelHeight: 1232,
                                            pixelWidth: 928,
                                            src: `https://framerusercontent.com/images/1fJCpghq00tyEaNOXUgpxpjDeo.webp?width=928&height=1232`,
                                            srcSet: `https://framerusercontent.com/images/1fJCpghq00tyEaNOXUgpxpjDeo.webp?scale-down-to=1024&width=928&height=1232 771w,https://framerusercontent.com/images/1fJCpghq00tyEaNOXUgpxpjDeo.webp?width=928&height=1232 928w`,
                                          },
                                          className: `framer-1w6ad18`,
                                          "data-framer-name": `Photo`,
                                        }),
                                        /*#__PURE__*/ i(`div`, {
                                          className: `framer-1xc6cf4`,
                                          "data-framer-name": `Info`,
                                          children: [
                                            /*#__PURE__*/ a(d, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ a(t, {
                                                children: /*#__PURE__*/ a(`p`, {
                                                  className: `framer-styles-preset-o2x06q`,
                                                  "data-styles-preset": `pWARBbc57`,
                                                  dir: `auto`,
                                                  children: `Canyon`,
                                                }),
                                              }),
                                              className: `framer-svvk0o`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                            /*#__PURE__*/ a(d, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ a(t, {
                                                children: /*#__PURE__*/ a(`p`, {
                                                  className: `framer-styles-preset-tikebb`,
                                                  "data-styles-preset": `udeOexs7K`,
                                                  dir: `auto`,
                                                  children: `Panel behind Built for teams`,
                                                }),
                                              }),
                                              className: `framer-3sx7c5`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                    /*#__PURE__*/ i(`div`, {
                                      className: `framer-1n09s46`,
                                      "data-framer-name": `Night Hills`,
                                      children: [
                                        /*#__PURE__*/ a(y, {
                                          background: {
                                            alt: ``,
                                            fit: `fill`,
                                            intrinsicHeight: 793,
                                            intrinsicWidth: 896,
                                            pixelHeight: 793,
                                            pixelWidth: 896,
                                            src: `https://framerusercontent.com/images/g7Z4wrHCZQb8KC5HLupbNdhSxc4.avif?width=896&height=793`,
                                            srcSet: `https://framerusercontent.com/images/g7Z4wrHCZQb8KC5HLupbNdhSxc4.avif?scale-down-to=512&width=896&height=793 512w,https://framerusercontent.com/images/g7Z4wrHCZQb8KC5HLupbNdhSxc4.avif?width=896&height=793 896w`,
                                          },
                                          className: `framer-1o2335r`,
                                          "data-framer-name": `Photo`,
                                        }),
                                        /*#__PURE__*/ i(`div`, {
                                          className: `framer-8wh8bo`,
                                          "data-framer-name": `Info`,
                                          children: [
                                            /*#__PURE__*/ a(d, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ a(t, {
                                                children: /*#__PURE__*/ a(`p`, {
                                                  className: `framer-styles-preset-o2x06q`,
                                                  "data-styles-preset": `pWARBbc57`,
                                                  dir: `auto`,
                                                  children: `Night hills`,
                                                }),
                                              }),
                                              className: `framer-9v68np`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                            /*#__PURE__*/ a(d, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ a(t, {
                                                children: /*#__PURE__*/ a(`p`, {
                                                  className: `framer-styles-preset-tikebb`,
                                                  "data-styles-preset": `udeOexs7K`,
                                                  dir: `auto`,
                                                  children: `Behind the Comparison`,
                                                }),
                                              }),
                                              className: `framer-grzue0`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                    /*#__PURE__*/ i(`div`, {
                                      className: `framer-verx31`,
                                      "data-framer-name": `Horizon`,
                                      children: [
                                        /*#__PURE__*/ a(y, {
                                          background: {
                                            alt: ``,
                                            fit: `fill`,
                                            intrinsicHeight: 816,
                                            intrinsicWidth: 1456,
                                            pixelHeight: 1632,
                                            pixelWidth: 2912,
                                            src: `../../assets/images/SEp6FrEl6Vgib3aBzRCdawZTbw-8aa886.png`,
                                            srcSet: `../../assets/images/SEp6FrEl6Vgib3aBzRCdawZTbw-b713e5.png 512w,../../assets/images/SEp6FrEl6Vgib3aBzRCdawZTbw-bd418d.png 1024w,../../assets/images/SEp6FrEl6Vgib3aBzRCdawZTbw.png 2048w,../../assets/images/SEp6FrEl6Vgib3aBzRCdawZTbw-8aa886.png 2912w`,
                                          },
                                          className: `framer-1p4txel`,
                                          "data-framer-name": `Horizon`,
                                        }),
                                        /*#__PURE__*/ i(`div`, {
                                          className: `framer-1md7oh5`,
                                          "data-framer-name": `Info`,
                                          children: [
                                            /*#__PURE__*/ a(d, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ a(t, {
                                                children: /*#__PURE__*/ a(`p`, {
                                                  className: `framer-styles-preset-o2x06q`,
                                                  "data-styles-preset": `pWARBbc57`,
                                                  dir: `auto`,
                                                  children: `Horizon`,
                                                }),
                                              }),
                                              className: `framer-1q8q8a5`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                            /*#__PURE__*/ a(d, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ a(t, {
                                                children: /*#__PURE__*/ a(`p`, {
                                                  className: `framer-styles-preset-tikebb`,
                                                  "data-styles-preset": `udeOexs7K`,
                                                  dir: `auto`,
                                                  children: `Closing CTA`,
                                                }),
                                              }),
                                              className: `framer-vs0nsf`,
                                              fonts: [`Inter`],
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
                            /*#__PURE__*/ i(`div`, {
                              className: `framer-bhvv7x`,
                              "data-framer-name": `Product Shots`,
                              children: [
                                /*#__PURE__*/ a(d, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ a(t, {
                                    children: /*#__PURE__*/ a(`h5`, {
                                      className: `framer-styles-preset-1efpdce`,
                                      "data-styles-preset": `AGwqkS8yv`,
                                      dir: `auto`,
                                      children: `Product shots`,
                                    }),
                                  }),
                                  className: `framer-r00nlm`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                                /*#__PURE__*/ i(`div`, {
                                  className: `framer-tjz187`,
                                  "data-framer-name": `Grid`,
                                  children: [
                                    /*#__PURE__*/ i(`div`, {
                                      className: `framer-ntdkay`,
                                      "data-framer-name": `Shot1`,
                                      children: [
                                        /*#__PURE__*/ a(y, {
                                          background: {
                                            alt: ``,
                                            fit: `fill`,
                                            intrinsicHeight: 660,
                                            intrinsicWidth: 660,
                                            pixelHeight: 660,
                                            pixelWidth: 660,
                                            src: `https://framerusercontent.com/images/LfCHeBYanp53DqULAUWqsh92Us.webp?width=660&height=660`,
                                            srcSet: `https://framerusercontent.com/images/LfCHeBYanp53DqULAUWqsh92Us.webp?scale-down-to=512&width=660&height=660 512w,https://framerusercontent.com/images/LfCHeBYanp53DqULAUWqsh92Us.webp?width=660&height=660 660w`,
                                          },
                                          className: `framer-3e60ad`,
                                          "data-framer-name": `Photo`,
                                        }),
                                        /*#__PURE__*/ i(`div`, {
                                          className: `framer-5372s5`,
                                          "data-framer-name": `Info`,
                                          children: [
                                            /*#__PURE__*/ a(d, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ a(t, {
                                                children: /*#__PURE__*/ a(`p`, {
                                                  className: `framer-styles-preset-o2x06q`,
                                                  "data-styles-preset": `pWARBbc57`,
                                                  dir: `auto`,
                                                  children: `Track your output`,
                                                }),
                                              }),
                                              className: `framer-cr5guc`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                            /*#__PURE__*/ a(d, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ a(t, {
                                                children: /*#__PURE__*/ a(`p`, {
                                                  className: `framer-styles-preset-tikebb`,
                                                  "data-styles-preset": `udeOexs7K`,
                                                  dir: `auto`,
                                                  children: `Feature Card`,
                                                }),
                                              }),
                                              className: `framer-1rurs0f`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                    /*#__PURE__*/ i(`div`, {
                                      className: `framer-1hyriw0`,
                                      "data-framer-name": `Shot2`,
                                      children: [
                                        /*#__PURE__*/ a(y, {
                                          background: {
                                            alt: ``,
                                            fit: `fill`,
                                            intrinsicHeight: 660,
                                            intrinsicWidth: 660,
                                            pixelHeight: 660,
                                            pixelWidth: 660,
                                            src: `https://framerusercontent.com/images/cbm75UMYzVftPzTTqWBJkYHdOY.webp?width=660&height=660`,
                                            srcSet: `https://framerusercontent.com/images/cbm75UMYzVftPzTTqWBJkYHdOY.webp?scale-down-to=512&width=660&height=660 512w,https://framerusercontent.com/images/cbm75UMYzVftPzTTqWBJkYHdOY.webp?width=660&height=660 660w`,
                                          },
                                          className: `framer-dtr47e`,
                                          "data-framer-name": `Photo`,
                                        }),
                                        /*#__PURE__*/ i(`div`, {
                                          className: `framer-aywod2`,
                                          "data-framer-name": `Info`,
                                          children: [
                                            /*#__PURE__*/ a(d, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ a(t, {
                                                children: /*#__PURE__*/ a(`p`, {
                                                  className: `framer-styles-preset-o2x06q`,
                                                  "data-styles-preset": `pWARBbc57`,
                                                  dir: `auto`,
                                                  children: `Stay ahead of goals`,
                                                }),
                                              }),
                                              className: `framer-pry1hl`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                            /*#__PURE__*/ a(d, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ a(t, {
                                                children: /*#__PURE__*/ a(`p`, {
                                                  className: `framer-styles-preset-tikebb`,
                                                  "data-styles-preset": `udeOexs7K`,
                                                  dir: `auto`,
                                                  children: `Feature Card`,
                                                }),
                                              }),
                                              className: `framer-1o7u5hk`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                    /*#__PURE__*/ i(`div`, {
                                      className: `framer-1gkxrft`,
                                      "data-framer-name": `Shot3`,
                                      children: [
                                        /*#__PURE__*/ a(y, {
                                          background: {
                                            alt: ``,
                                            fit: `fill`,
                                            intrinsicHeight: 660,
                                            intrinsicWidth: 660,
                                            pixelHeight: 660,
                                            pixelWidth: 660,
                                            src: `https://framerusercontent.com/images/gdsI3G9TK0ohJOmdYy5IYuy8MjI.webp?width=660&height=660`,
                                            srcSet: `https://framerusercontent.com/images/gdsI3G9TK0ohJOmdYy5IYuy8MjI.webp?scale-down-to=512&width=660&height=660 512w,https://framerusercontent.com/images/gdsI3G9TK0ohJOmdYy5IYuy8MjI.webp?width=660&height=660 660w`,
                                          },
                                          className: `framer-16okxn3`,
                                          "data-framer-name": `Photo`,
                                        }),
                                        /*#__PURE__*/ i(`div`, {
                                          className: `framer-uupi4h`,
                                          "data-framer-name": `Info`,
                                          children: [
                                            /*#__PURE__*/ a(d, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ a(t, {
                                                children: /*#__PURE__*/ a(`p`, {
                                                  className: `framer-styles-preset-o2x06q`,
                                                  "data-styles-preset": `pWARBbc57`,
                                                  dir: `auto`,
                                                  children: `See where time goes`,
                                                }),
                                              }),
                                              className: `framer-1jfvk53`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                            /*#__PURE__*/ a(d, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ a(t, {
                                                children: /*#__PURE__*/ a(`p`, {
                                                  className: `framer-styles-preset-tikebb`,
                                                  "data-styles-preset": `udeOexs7K`,
                                                  dir: `auto`,
                                                  children: `Feature Card`,
                                                }),
                                              }),
                                              className: `framer-sh8857`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                    /*#__PURE__*/ i(`div`, {
                                      className: `framer-1agclss`,
                                      "data-framer-name": `Shot4`,
                                      children: [
                                        /*#__PURE__*/ a(y, {
                                          background: {
                                            alt: ``,
                                            fit: `fill`,
                                            intrinsicHeight: 1080,
                                            intrinsicWidth: 1080,
                                            pixelHeight: 1080,
                                            pixelWidth: 1080,
                                            src: `https://framerusercontent.com/images/yeoG0rqW5dcdLn9K9q6xJ0F4AI.webp?width=1080&height=1080`,
                                            srcSet: `https://framerusercontent.com/images/yeoG0rqW5dcdLn9K9q6xJ0F4AI.webp?scale-down-to=512&width=1080&height=1080 512w,https://framerusercontent.com/images/yeoG0rqW5dcdLn9K9q6xJ0F4AI.webp?scale-down-to=1024&width=1080&height=1080 1024w,https://framerusercontent.com/images/yeoG0rqW5dcdLn9K9q6xJ0F4AI.webp?width=1080&height=1080 1080w`,
                                          },
                                          className: `framer-1ckedy5`,
                                          "data-framer-name": `Photo`,
                                        }),
                                        /*#__PURE__*/ i(`div`, {
                                          className: `framer-1dr5d4r`,
                                          "data-framer-name": `Info`,
                                          children: [
                                            /*#__PURE__*/ a(d, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ a(t, {
                                                children: /*#__PURE__*/ a(`p`, {
                                                  className: `framer-styles-preset-o2x06q`,
                                                  "data-styles-preset": `pWARBbc57`,
                                                  dir: `auto`,
                                                  children: `Output growth`,
                                                }),
                                              }),
                                              className: `framer-18fgadi`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                            /*#__PURE__*/ a(d, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ a(t, {
                                                children: /*#__PURE__*/ a(`p`, {
                                                  className: `framer-styles-preset-tikebb`,
                                                  "data-styles-preset": `udeOexs7K`,
                                                  dir: `auto`,
                                                  children: `Feature Block Card`,
                                                }),
                                              }),
                                              className: `framer-bzaclw`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                    /*#__PURE__*/ i(`div`, {
                                      className: `framer-16tbl27`,
                                      "data-framer-name": `Shot5`,
                                      children: [
                                        /*#__PURE__*/ a(y, {
                                          background: {
                                            alt: ``,
                                            fit: `fill`,
                                            intrinsicHeight: 1080,
                                            intrinsicWidth: 1080,
                                            pixelHeight: 1080,
                                            pixelWidth: 1080,
                                            src: `https://framerusercontent.com/images/JSptP18wrFFMgE8aFU29I2w2aM.webp?width=1080&height=1080`,
                                            srcSet: `https://framerusercontent.com/images/JSptP18wrFFMgE8aFU29I2w2aM.webp?scale-down-to=512&width=1080&height=1080 512w,https://framerusercontent.com/images/JSptP18wrFFMgE8aFU29I2w2aM.webp?scale-down-to=1024&width=1080&height=1080 1024w,https://framerusercontent.com/images/JSptP18wrFFMgE8aFU29I2w2aM.webp?width=1080&height=1080 1080w`,
                                          },
                                          className: `framer-aq7wt9`,
                                          "data-framer-name": `Photo`,
                                        }),
                                        /*#__PURE__*/ i(`div`, {
                                          className: `framer-xika9f`,
                                          "data-framer-name": `Info`,
                                          children: [
                                            /*#__PURE__*/ a(d, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ a(t, {
                                                children: /*#__PURE__*/ a(`p`, {
                                                  className: `framer-styles-preset-o2x06q`,
                                                  "data-styles-preset": `pWARBbc57`,
                                                  dir: `auto`,
                                                  children: `Every format`,
                                                }),
                                              }),
                                              className: `framer-vhtvj7`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                            /*#__PURE__*/ a(d, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ a(t, {
                                                children: /*#__PURE__*/ a(`p`, {
                                                  className: `framer-styles-preset-tikebb`,
                                                  "data-styles-preset": `udeOexs7K`,
                                                  dir: `auto`,
                                                  children: `Feature Block Card`,
                                                }),
                                              }),
                                              className: `framer-668gie`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                    /*#__PURE__*/ i(`div`, {
                                      className: `framer-uoqct8`,
                                      "data-framer-name": `Shot6`,
                                      children: [
                                        /*#__PURE__*/ a(y, {
                                          background: {
                                            alt: ``,
                                            fit: `fill`,
                                            intrinsicHeight: 1080,
                                            intrinsicWidth: 1080,
                                            pixelHeight: 1080,
                                            pixelWidth: 1080,
                                            src: `https://framerusercontent.com/images/Wtj9l7khjm9s3nogCtVcJ5Gess.webp?width=1080&height=1080`,
                                            srcSet: `https://framerusercontent.com/images/Wtj9l7khjm9s3nogCtVcJ5Gess.webp?scale-down-to=512&width=1080&height=1080 512w,https://framerusercontent.com/images/Wtj9l7khjm9s3nogCtVcJ5Gess.webp?scale-down-to=1024&width=1080&height=1080 1024w,https://framerusercontent.com/images/Wtj9l7khjm9s3nogCtVcJ5Gess.webp?width=1080&height=1080 1080w`,
                                          },
                                          className: `framer-1mc0cd5`,
                                          "data-framer-name": `Photo`,
                                        }),
                                        /*#__PURE__*/ i(`div`, {
                                          className: `framer-qv6vte`,
                                          "data-framer-name": `Info`,
                                          children: [
                                            /*#__PURE__*/ a(d, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ a(t, {
                                                children: /*#__PURE__*/ a(`p`, {
                                                  className: `framer-styles-preset-o2x06q`,
                                                  "data-styles-preset": `pWARBbc57`,
                                                  dir: `auto`,
                                                  children: `Minutes, not hours`,
                                                }),
                                              }),
                                              className: `framer-fn1opi`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                            /*#__PURE__*/ a(d, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ a(t, {
                                                children: /*#__PURE__*/ a(`p`, {
                                                  className: `framer-styles-preset-tikebb`,
                                                  "data-styles-preset": `udeOexs7K`,
                                                  dir: `auto`,
                                                  children: `Feature Block Card`,
                                                }),
                                              }),
                                              className: `framer-zngpz8`,
                                              fonts: [`Inter`],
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
                            /*#__PURE__*/ i(`div`, {
                              className: `framer-1a1pqyl`,
                              "data-framer-name": `Images Page`,
                              children: [
                                /*#__PURE__*/ a(d, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ a(t, {
                                    children: /*#__PURE__*/ a(`h5`, {
                                      className: `framer-styles-preset-1efpdce`,
                                      "data-styles-preset": `AGwqkS8yv`,
                                      dir: `auto`,
                                      children: `Images page`,
                                    }),
                                  }),
                                  className: `framer-1vb38jf`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                                /*#__PURE__*/ a(d, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ a(t, {
                                    children: /*#__PURE__*/ a(`p`, {
                                      className: `framer-styles-preset-tikebb`,
                                      "data-styles-preset": `udeOexs7K`,
                                      dir: `auto`,
                                      children: `The full set from the Images design page. Swap any of them through the product-shots and landscapes skills.`,
                                    }),
                                  }),
                                  className: `framer-e35xgf`,
                                  "data-framer-name": `Description`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                                /*#__PURE__*/ i(`div`, {
                                  className: `framer-3j0bdl`,
                                  "data-framer-name": `Grid`,
                                  children: [
                                    /*#__PURE__*/ i(`div`, {
                                      className: `framer-jguhwq`,
                                      "data-framer-name": `Image 1`,
                                      children: [
                                        /*#__PURE__*/ a(y, {
                                          background: {
                                            alt: ``,
                                            fit: `fill`,
                                            intrinsicHeight: 816,
                                            intrinsicWidth: 1456,
                                            pixelHeight: 1632,
                                            pixelWidth: 2912,
                                            src: `../../assets/images/SEp6FrEl6Vgib3aBzRCdawZTbw-8aa886.png`,
                                            srcSet: `../../assets/images/SEp6FrEl6Vgib3aBzRCdawZTbw-b713e5.png 512w,../../assets/images/SEp6FrEl6Vgib3aBzRCdawZTbw-bd418d.png 1024w,../../assets/images/SEp6FrEl6Vgib3aBzRCdawZTbw.png 2048w,../../assets/images/SEp6FrEl6Vgib3aBzRCdawZTbw-8aa886.png 2912w`,
                                          },
                                          className: `framer-1jq1yo8`,
                                          "data-framer-name": `Image1`,
                                        }),
                                        /*#__PURE__*/ i(`div`, {
                                          className: `framer-1xglqb5`,
                                          "data-framer-name": `Info`,
                                          children: [
                                            /*#__PURE__*/ a(d, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ a(t, {
                                                children: /*#__PURE__*/ a(`p`, {
                                                  className: `framer-styles-preset-o2x06q`,
                                                  "data-styles-preset": `pWARBbc57`,
                                                  dir: `auto`,
                                                  children: `Image 1`,
                                                }),
                                              }),
                                              className: `framer-diwcna`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                            /*#__PURE__*/ a(d, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ a(t, {
                                                children: /*#__PURE__*/ a(`p`, {
                                                  className: `framer-styles-preset-tikebb`,
                                                  "data-styles-preset": `udeOexs7K`,
                                                  dir: `auto`,
                                                  children: `Horizon landscape, 1920 × 1080`,
                                                }),
                                              }),
                                              className: `framer-o5nw0r`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                    /*#__PURE__*/ i(`div`, {
                                      className: `framer-6a6ek9`,
                                      "data-framer-name": `Image 2`,
                                      children: [
                                        /*#__PURE__*/ a(y, {
                                          background: {
                                            alt: ``,
                                            fit: `fill`,
                                            intrinsicHeight: 512,
                                            intrinsicWidth: 512,
                                            pixelHeight: 1024,
                                            pixelWidth: 1024,
                                            src: `https://framerusercontent.com/images/MxahVGvBffcvFcTvuUdqKFdb0.png?width=1024&height=1024`,
                                            srcSet: `https://framerusercontent.com/images/MxahVGvBffcvFcTvuUdqKFdb0.png?scale-down-to=512&width=1024&height=1024 512w,https://framerusercontent.com/images/MxahVGvBffcvFcTvuUdqKFdb0.png?width=1024&height=1024 1024w`,
                                          },
                                          className: `framer-1br6yu9`,
                                          "data-framer-name": `Image2`,
                                        }),
                                        /*#__PURE__*/ i(`div`, {
                                          className: `framer-68ddbp`,
                                          "data-framer-name": `Info`,
                                          children: [
                                            /*#__PURE__*/ a(d, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ a(t, {
                                                children: /*#__PURE__*/ a(`p`, {
                                                  className: `framer-styles-preset-o2x06q`,
                                                  "data-styles-preset": `pWARBbc57`,
                                                  dir: `auto`,
                                                  children: `Image 2`,
                                                }),
                                              }),
                                              className: `framer-wlwbz5`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                            /*#__PURE__*/ a(d, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ a(t, {
                                                children: /*#__PURE__*/ a(`p`, {
                                                  className: `framer-styles-preset-tikebb`,
                                                  "data-styles-preset": `udeOexs7K`,
                                                  dir: `auto`,
                                                  children: `Square, 1000 × 1000`,
                                                }),
                                              }),
                                              className: `framer-1aqsc88`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                    /*#__PURE__*/ i(`div`, {
                                      className: `framer-rsgq5l`,
                                      "data-framer-name": `Image 3`,
                                      children: [
                                        /*#__PURE__*/ a(y, {
                                          background: {
                                            alt: ``,
                                            fit: `fill`,
                                            intrinsicHeight: 512,
                                            intrinsicWidth: 512,
                                            pixelHeight: 1024,
                                            pixelWidth: 1024,
                                            src: `https://framerusercontent.com/images/fYSFP5w43SaNLU4sITZYUh3js4s.png?width=1024&height=1024`,
                                            srcSet: `https://framerusercontent.com/images/fYSFP5w43SaNLU4sITZYUh3js4s.png?scale-down-to=512&width=1024&height=1024 512w,https://framerusercontent.com/images/fYSFP5w43SaNLU4sITZYUh3js4s.png?width=1024&height=1024 1024w`,
                                          },
                                          className: `framer-dgvu7g`,
                                          "data-framer-name": `Image3`,
                                        }),
                                        /*#__PURE__*/ i(`div`, {
                                          className: `framer-13erz93`,
                                          "data-framer-name": `Info`,
                                          children: [
                                            /*#__PURE__*/ a(d, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ a(t, {
                                                children: /*#__PURE__*/ a(`p`, {
                                                  className: `framer-styles-preset-o2x06q`,
                                                  "data-styles-preset": `pWARBbc57`,
                                                  dir: `auto`,
                                                  children: `Image 3`,
                                                }),
                                              }),
                                              className: `framer-17ei09d`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                            /*#__PURE__*/ a(d, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ a(t, {
                                                children: /*#__PURE__*/ a(`p`, {
                                                  className: `framer-styles-preset-tikebb`,
                                                  "data-styles-preset": `udeOexs7K`,
                                                  dir: `auto`,
                                                  children: `Square, 1000 × 1000`,
                                                }),
                                              }),
                                              className: `framer-inp02`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                    /*#__PURE__*/ i(`div`, {
                                      className: `framer-1pzvzn7`,
                                      "data-framer-name": `Image 4`,
                                      children: [
                                        /*#__PURE__*/ a(y, {
                                          background: {
                                            alt: ``,
                                            fit: `fill`,
                                            intrinsicHeight: 512,
                                            intrinsicWidth: 512,
                                            pixelHeight: 1024,
                                            pixelWidth: 1024,
                                            src: `https://framerusercontent.com/images/Nd5Xlkg2J2HWvNNelPrA1dHr6k.png?width=1024&height=1024`,
                                            srcSet: `https://framerusercontent.com/images/Nd5Xlkg2J2HWvNNelPrA1dHr6k.png?scale-down-to=512&width=1024&height=1024 512w,https://framerusercontent.com/images/Nd5Xlkg2J2HWvNNelPrA1dHr6k.png?width=1024&height=1024 1024w`,
                                          },
                                          className: `framer-14y0w1f`,
                                          "data-framer-name": `Image4`,
                                        }),
                                        /*#__PURE__*/ i(`div`, {
                                          className: `framer-ifg1an`,
                                          "data-framer-name": `Info`,
                                          children: [
                                            /*#__PURE__*/ a(d, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ a(t, {
                                                children: /*#__PURE__*/ a(`p`, {
                                                  className: `framer-styles-preset-o2x06q`,
                                                  "data-styles-preset": `pWARBbc57`,
                                                  dir: `auto`,
                                                  children: `Image 4`,
                                                }),
                                              }),
                                              className: `framer-1hnau82`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                            /*#__PURE__*/ a(d, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ a(t, {
                                                children: /*#__PURE__*/ a(`p`, {
                                                  className: `framer-styles-preset-tikebb`,
                                                  "data-styles-preset": `udeOexs7K`,
                                                  dir: `auto`,
                                                  children: `Square, 1000 × 1000`,
                                                }),
                                              }),
                                              className: `framer-echysd`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                    /*#__PURE__*/ i(`div`, {
                                      className: `framer-1s6hzq9`,
                                      "data-framer-name": `Image 5`,
                                      children: [
                                        /*#__PURE__*/ a(y, {
                                          background: {
                                            alt: ``,
                                            fit: `fill`,
                                            intrinsicHeight: 672,
                                            intrinsicWidth: 448,
                                            pixelHeight: 1344,
                                            pixelWidth: 896,
                                            src: `https://framerusercontent.com/images/X5T0V2fYlHTcdSmWK7sVC3BLtQI.png?width=896&height=1344`,
                                            srcSet: `https://framerusercontent.com/images/X5T0V2fYlHTcdSmWK7sVC3BLtQI.png?scale-down-to=1024&width=896&height=1344 682w,https://framerusercontent.com/images/X5T0V2fYlHTcdSmWK7sVC3BLtQI.png?width=896&height=1344 896w`,
                                          },
                                          className: `framer-z3p00g`,
                                          "data-framer-name": `Image5`,
                                        }),
                                        /*#__PURE__*/ i(`div`, {
                                          className: `framer-opcdf8`,
                                          "data-framer-name": `Info`,
                                          children: [
                                            /*#__PURE__*/ a(d, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ a(t, {
                                                children: /*#__PURE__*/ a(`p`, {
                                                  className: `framer-styles-preset-o2x06q`,
                                                  "data-styles-preset": `pWARBbc57`,
                                                  dir: `auto`,
                                                  children: `Image 5`,
                                                }),
                                              }),
                                              className: `framer-q45acq`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                            /*#__PURE__*/ a(d, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ a(t, {
                                                children: /*#__PURE__*/ a(`p`, {
                                                  className: `framer-styles-preset-tikebb`,
                                                  "data-styles-preset": `udeOexs7K`,
                                                  dir: `auto`,
                                                  children: `Portrait, 800 × 1200`,
                                                }),
                                              }),
                                              className: `framer-12dkm7w`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                    /*#__PURE__*/ i(`div`, {
                                      className: `framer-1gy1ksh`,
                                      "data-framer-name": `Image 6`,
                                      children: [
                                        /*#__PURE__*/ a(y, {
                                          background: {
                                            alt: ``,
                                            fit: `fill`,
                                            intrinsicHeight: 616,
                                            intrinsicWidth: 464,
                                            pixelHeight: 1232,
                                            pixelWidth: 928,
                                            src: `https://framerusercontent.com/images/MAComNQ7SksjUJIf7hvOYXKV68.png?width=928&height=1232`,
                                            srcSet: `https://framerusercontent.com/images/MAComNQ7SksjUJIf7hvOYXKV68.png?scale-down-to=1024&width=928&height=1232 771w,https://framerusercontent.com/images/MAComNQ7SksjUJIf7hvOYXKV68.png?width=928&height=1232 928w`,
                                          },
                                          className: `framer-8qb0qw`,
                                          "data-framer-name": `Image6`,
                                        }),
                                        /*#__PURE__*/ i(`div`, {
                                          className: `framer-62owp3`,
                                          "data-framer-name": `Info`,
                                          children: [
                                            /*#__PURE__*/ a(d, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ a(t, {
                                                children: /*#__PURE__*/ a(`p`, {
                                                  className: `framer-styles-preset-o2x06q`,
                                                  "data-styles-preset": `pWARBbc57`,
                                                  dir: `auto`,
                                                  children: `Image 6`,
                                                }),
                                              }),
                                              className: `framer-1jhdb4b`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                            /*#__PURE__*/ a(d, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ a(t, {
                                                children: /*#__PURE__*/ a(`p`, {
                                                  className: `framer-styles-preset-tikebb`,
                                                  "data-styles-preset": `udeOexs7K`,
                                                  dir: `auto`,
                                                  children: `Portrait, 800 × 1062`,
                                                }),
                                              }),
                                              className: `framer-1rpxbly`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                    /*#__PURE__*/ i(`div`, {
                                      className: `framer-1hn0dnu`,
                                      "data-framer-name": `Image 7`,
                                      children: [
                                        /*#__PURE__*/ a(y, {
                                          background: {
                                            alt: ``,
                                            fit: `fill`,
                                            intrinsicHeight: 616,
                                            intrinsicWidth: 464,
                                            pixelHeight: 1232,
                                            pixelWidth: 928,
                                            src: `https://framerusercontent.com/images/f7j7J8CnaZyurw2qlneN2cyZfv0.png?width=928&height=1232`,
                                            srcSet: `https://framerusercontent.com/images/f7j7J8CnaZyurw2qlneN2cyZfv0.png?scale-down-to=1024&width=928&height=1232 771w,https://framerusercontent.com/images/f7j7J8CnaZyurw2qlneN2cyZfv0.png?width=928&height=1232 928w`,
                                          },
                                          className: `framer-12gaz0b`,
                                          "data-framer-name": `Image7`,
                                        }),
                                        /*#__PURE__*/ i(`div`, {
                                          className: `framer-14b85lx`,
                                          "data-framer-name": `Info`,
                                          children: [
                                            /*#__PURE__*/ a(d, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ a(t, {
                                                children: /*#__PURE__*/ a(`p`, {
                                                  className: `framer-styles-preset-o2x06q`,
                                                  "data-styles-preset": `pWARBbc57`,
                                                  dir: `auto`,
                                                  children: `Image 7`,
                                                }),
                                              }),
                                              className: `framer-j88cbt`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                            /*#__PURE__*/ a(d, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ a(t, {
                                                children: /*#__PURE__*/ a(`p`, {
                                                  className: `framer-styles-preset-tikebb`,
                                                  "data-styles-preset": `udeOexs7K`,
                                                  dir: `auto`,
                                                  children: `Landscape, 800 × 616`,
                                                }),
                                              }),
                                              className: `framer-6idfeu`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                    /*#__PURE__*/ i(`div`, {
                                      className: `framer-6bggq0`,
                                      "data-framer-name": `Image 8`,
                                      children: [
                                        /*#__PURE__*/ a(y, {
                                          background: {
                                            alt: ``,
                                            fit: `fill`,
                                            intrinsicHeight: 616,
                                            intrinsicWidth: 464,
                                            pixelHeight: 1232,
                                            pixelWidth: 928,
                                            src: `https://framerusercontent.com/images/Z9HkK2LsiSDIcsutbx6QhRI12Q.png?width=928&height=1232`,
                                            srcSet: `https://framerusercontent.com/images/Z9HkK2LsiSDIcsutbx6QhRI12Q.png?scale-down-to=1024&width=928&height=1232 771w,https://framerusercontent.com/images/Z9HkK2LsiSDIcsutbx6QhRI12Q.png?width=928&height=1232 928w`,
                                          },
                                          className: `framer-147lcbs`,
                                          "data-framer-name": `Image8`,
                                        }),
                                        /*#__PURE__*/ i(`div`, {
                                          className: `framer-ss8n54`,
                                          "data-framer-name": `Info`,
                                          children: [
                                            /*#__PURE__*/ a(d, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ a(t, {
                                                children: /*#__PURE__*/ a(`p`, {
                                                  className: `framer-styles-preset-o2x06q`,
                                                  "data-styles-preset": `pWARBbc57`,
                                                  dir: `auto`,
                                                  children: `Image 8`,
                                                }),
                                              }),
                                              className: `framer-26ssxb`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                            /*#__PURE__*/ a(d, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ a(t, {
                                                children: /*#__PURE__*/ a(`p`, {
                                                  className: `framer-styles-preset-tikebb`,
                                                  "data-styles-preset": `udeOexs7K`,
                                                  dir: `auto`,
                                                  children: `Landscape, 800 × 616`,
                                                }),
                                              }),
                                              className: `framer-n7yww8`,
                                              fonts: [`Inter`],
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
                            /*#__PURE__*/ i(`div`, {
                              className: `framer-q488w5`,
                              "data-framer-name": `Rules`,
                              children: [
                                /*#__PURE__*/ a(d, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ a(t, {
                                    children: /*#__PURE__*/ a(`p`, {
                                      className: `framer-styles-preset-o2x06q`,
                                      "data-styles-preset": `pWARBbc57`,
                                      dir: `auto`,
                                      children: `Landscapes go full bleed or inside a 16px panel, with text and cards on top. Keep text readable over the brightest part of the photo.`,
                                    }),
                                  }),
                                  className: `framer-1a84i13`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                                /*#__PURE__*/ a(d, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ a(t, {
                                    children: /*#__PURE__*/ a(`p`, {
                                      className: `framer-styles-preset-o2x06q`,
                                      "data-styles-preset": `pWARBbc57`,
                                      dir: `auto`,
                                      children: `One landscape per section, and never the same one twice in a row.`,
                                    }),
                                  }),
                                  className: `framer-1vosipq`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                                /*#__PURE__*/ a(d, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ a(t, {
                                    children: /*#__PURE__*/ a(`p`, {
                                      className: `framer-styles-preset-o2x06q`,
                                      "data-styles-preset": `pWARBbc57`,
                                      dir: `auto`,
                                      children: `Product shots sit inside cards, on Dark/Surface. No bare screenshots on a landscape.`,
                                    }),
                                  }),
                                  className: `framer-128fnh5`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                                /*#__PURE__*/ a(d, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ a(t, {
                                    children: /*#__PURE__*/ a(`p`, {
                                      className: `framer-styles-preset-o2x06q`,
                                      "data-styles-preset": `pWARBbc57`,
                                      dir: `auto`,
                                      children: `Use project imagery and what the user provides. No stock photos or invented product screens.`,
                                    }),
                                  }),
                                  className: `framer-j9a63o`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                    /*#__PURE__*/ i(c.div, {
                      className: `framer-15encnq`,
                      "data-border": !0,
                      "data-framer-name": `08 Sections`,
                      layout: O,
                      children: [
                        /*#__PURE__*/ i(`div`, {
                          className: `framer-t3p2xj`,
                          "data-framer-name": `Head`,
                          children: [
                            /*#__PURE__*/ a(d, {
                              __fromCanvasComponent: !0,
                              children: /*#__PURE__*/ a(t, {
                                children: /*#__PURE__*/ a(`h2`, {
                                  className: `framer-styles-preset-1apj62e`,
                                  "data-styles-preset": `V4a6qjpM2`,
                                  dir: `auto`,
                                  children: `08 · Sections`,
                                }),
                              }),
                              className: `framer-4zqe1y`,
                              fonts: [`Inter`],
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                            }),
                            /*#__PURE__*/ a(d, {
                              __fromCanvasComponent: !0,
                              children: /*#__PURE__*/ a(t, {
                                children: /*#__PURE__*/ a(`p`, {
                                  className: `framer-styles-preset-o2x06q`,
                                  "data-styles-preset": `pWARBbc57`,
                                  dir: `auto`,
                                  children: `Larger modules that carry a whole section. Their content lives inside the component, so editing one changes it everywhere it appears.`,
                                }),
                              }),
                              className: `framer-1wlknx6`,
                              fonts: [`Inter`],
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                            }),
                          ],
                        }),
                        /*#__PURE__*/ i(`div`, {
                          className: `framer-3ucbgs`,
                          "data-framer-name": `Content`,
                          children: [
                            /*#__PURE__*/ i(`div`, {
                              className: `framer-36ra9o`,
                              "data-framer-name": `Pricing Item`,
                              children: [
                                /*#__PURE__*/ a(d, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ a(t, {
                                    children: /*#__PURE__*/ a(`h5`, {
                                      className: `framer-styles-preset-1efpdce`,
                                      "data-styles-preset": `AGwqkS8yv`,
                                      dir: `auto`,
                                      children: `Pricing`,
                                    }),
                                  }),
                                  className: `framer-11g3j4y`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                                /*#__PURE__*/ a(d, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ a(t, {
                                    children: /*#__PURE__*/ a(`p`, {
                                      className: `framer-styles-preset-tikebb`,
                                      "data-styles-preset": `udeOexs7K`,
                                      dir: `auto`,
                                      children: `The only way to show plans. Monthly and yearly live inside it.`,
                                    }),
                                  }),
                                  className: `framer-qhl3e4`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                                /*#__PURE__*/ a(u, {
                                  breakpoint: w,
                                  overrides: {
                                    d7UVLPwUh: { width: `calc(${f?.width || `100vw`} - 48px)` },
                                    reVNDNXAG: { width: `calc(${f?.width || `100vw`} - 48px)` },
                                  },
                                  children: /*#__PURE__*/ a(b, {
                                    height: 517,
                                    width: `1120px`,
                                    children: /*#__PURE__*/ a(_, {
                                      className: `framer-1daf3qj-container`,
                                      "data-framer-name": `Pricing`,
                                      name: `Pricing`,
                                      nodeId: `XdRNSicNl`,
                                      scopeId: `gP_IVZsbm`,
                                      children: /*#__PURE__*/ a(u, {
                                        breakpoint: w,
                                        overrides: {
                                          d7UVLPwUh: { variant: X(`LPrLtEf8I`) },
                                          reVNDNXAG: { variant: X(`BTLLn86Uj`) },
                                        },
                                        children: /*#__PURE__*/ a(I, {
                                          height: `100%`,
                                          id: `XdRNSicNl`,
                                          layoutId: `XdRNSicNl`,
                                          name: `Pricing`,
                                          style: { width: `100%` },
                                          variant: X(`yNhYspuFC`),
                                          width: `100%`,
                                        }),
                                      }),
                                    }),
                                  }),
                                }),
                              ],
                            }),
                            /*#__PURE__*/ i(`div`, {
                              className: `framer-8xnolr`,
                              "data-framer-name": `Faq Item`,
                              children: [
                                /*#__PURE__*/ a(d, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ a(t, {
                                    children: /*#__PURE__*/ a(`h5`, {
                                      className: `framer-styles-preset-1efpdce`,
                                      "data-styles-preset": `AGwqkS8yv`,
                                      dir: `auto`,
                                      children: `Accordion`,
                                    }),
                                  }),
                                  className: `framer-1g14s6a`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                                /*#__PURE__*/ a(d, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ a(t, {
                                    children: /*#__PURE__*/ a(`p`, {
                                      className: `framer-styles-preset-tikebb`,
                                      "data-styles-preset": `udeOexs7K`,
                                      dir: `auto`,
                                      children: `Every FAQ. Questions are shared with Home.`,
                                    }),
                                  }),
                                  className: `framer-89fuit`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                                /*#__PURE__*/ a(u, {
                                  breakpoint: w,
                                  overrides: {
                                    d7UVLPwUh: { width: `calc(${f?.width || `100vw`} - 48px)` },
                                    reVNDNXAG: { width: `calc(${f?.width || `100vw`} - 48px)` },
                                  },
                                  children: /*#__PURE__*/ a(b, {
                                    height: 251,
                                    width: `1120px`,
                                    children: /*#__PURE__*/ a(_, {
                                      className: `framer-vvcd3a-container`,
                                      "data-framer-name": `Accordion`,
                                      name: `Accordion`,
                                      nodeId: `XzYkeYbHH`,
                                      scopeId: `gP_IVZsbm`,
                                      children: /*#__PURE__*/ a(u, {
                                        breakpoint: w,
                                        overrides: { d7UVLPwUh: { variant: X(`KHjXwn_0K`) } },
                                        children: /*#__PURE__*/ a(P, {
                                          height: `100%`,
                                          id: `XzYkeYbHH`,
                                          layoutId: `XzYkeYbHH`,
                                          name: `Accordion`,
                                          style: { width: `100%` },
                                          variant: X(`Vht87YZ2x`),
                                          width: `100%`,
                                        }),
                                      }),
                                    }),
                                  }),
                                }),
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
                /*#__PURE__*/ a(`div`, { id: `overlay` }),
              ],
            }),
          })
        );
      })),
      (Ct = [
        `.framer-ZemuH.framer-j33wwd, .framer-ZemuH .framer-j33wwd { display: block; }`,
        `.framer-ZemuH.framer-1dbzpcw { align-content: center; align-items: center; background-color: var(--token-16f611a0-10c0-49b1-98b2-1a599986ff2e, #fafafa); display: flex; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 1200px; }`,
        `.framer-ZemuH .framer-xps6b0 { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 96px; height: min-content; justify-content: flex-start; padding: 96px 40px 96px 40px; position: relative; width: 1200px; }`,
        `.framer-ZemuH .framer-gb3f5i, .framer-ZemuH .framer-eoiq7d, .framer-ZemuH .framer-1gmxfo6, .framer-ZemuH .framer-ngxy0w, .framer-ZemuH .framer-gx3ag3, .framer-ZemuH .framer-14ac4o0, .framer-ZemuH .framer-oft8ee, .framer-ZemuH .framer-15gpdda { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: 0.4 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 12px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 1px; }`,
        `.framer-ZemuH .framer-16rh41t, .framer-ZemuH .framer-sryvkq, .framer-ZemuH .framer-l766m, .framer-ZemuH .framer-wfiyaz, .framer-ZemuH .framer-6sxd0q, .framer-ZemuH .framer-1dwtsv5, .framer-ZemuH .framer-1t1q20i, .framer-ZemuH .framer-vbbirq, .framer-ZemuH .framer-4zqe1y { flex: none; height: auto; max-width: 660px; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-ZemuH .framer-1pudkei, .framer-ZemuH .framer-1grq1x3, .framer-ZemuH .framer-55ditb, .framer-ZemuH .framer-1e463zt, .framer-ZemuH .framer-ms3xir, .framer-ZemuH .framer-1wowo5c, .framer-ZemuH .framer-yh6tzy, .framer-ZemuH .framer-11jtba5 { flex: none; height: auto; max-width: 90%; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-ZemuH .framer-podcd1, .framer-ZemuH .framer-w2vr0e, .framer-ZemuH .framer-1m76m1p, .framer-ZemuH .framer-lros7a, .framer-ZemuH .framer-uv7vgs, .framer-ZemuH .framer-1t3uspn, .framer-ZemuH .framer-1cezaly, .framer-ZemuH .framer-18anwq2 { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: 0.6 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 64px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 1px; }`,
        `.framer-ZemuH .framer-ifpuvy { --border-bottom-width: 1px; --border-color: var(--token-891636ab-fba1-4e2b-b7de-942af9e88b66, rgba(255, 255, 255, 0.05)); --border-left-width: 1px; --border-right-width: 1px; --border-style: solid; --border-top-width: 1px; align-content: flex-start; align-items: flex-start; background-color: var(--token-8c339a8e-efec-400b-a87f-40a292101076, #0e131d); border-bottom-left-radius: 16px; border-bottom-right-radius: 16px; border-top-left-radius: 16px; border-top-right-radius: 16px; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 20px; height: min-content; justify-content: flex-start; padding: 32px; position: relative; width: 100%; }`,
        `.framer-ZemuH .framer-pfeqi4, .framer-ZemuH .framer-1oe77zx, .framer-ZemuH .framer-1qca9ye, .framer-ZemuH .framer-1t213w0, .framer-ZemuH .framer-aw9w1v, .framer-ZemuH .framer-3xl6bs, .framer-ZemuH .framer-1q0rvqi, .framer-ZemuH .framer-acl7sj, .framer-ZemuH .framer-15n4njs, .framer-ZemuH .framer-3cs1tp, .framer-ZemuH .framer-72sy17, .framer-ZemuH .framer-1oz39fn, .framer-ZemuH .framer-v9n89d, .framer-ZemuH .framer-1seoe8j, .framer-ZemuH .framer-isjda7, .framer-ZemuH .framer-1g1b7cl, .framer-ZemuH .framer-n0wtkf, .framer-ZemuH .framer-1exltza, .framer-ZemuH .framer-12whe3i, .framer-ZemuH .framer-kbvlu9, .framer-ZemuH .framer-g8azxz, .framer-ZemuH .framer-1u3sbxm, .framer-ZemuH .framer-1fovmvw, .framer-ZemuH .framer-lnfgfy, .framer-ZemuH .framer-1rn4muy, .framer-ZemuH .framer-phocf2, .framer-ZemuH .framer-wp2zyt, .framer-ZemuH .framer-wftnf1, .framer-ZemuH .framer-1guk81q, .framer-ZemuH .framer-10eeild, .framer-ZemuH .framer-xidh9o, .framer-ZemuH .framer-5lvwqy, .framer-ZemuH .framer-167ub5i, .framer-ZemuH .framer-1pzuo3, .framer-ZemuH .framer-v9es0w, .framer-ZemuH .framer-1hpq5pn, .framer-ZemuH .framer-cqybps, .framer-ZemuH .framer-l0fa0c, .framer-ZemuH .framer-di0b2a, .framer-ZemuH .framer-4gjt1h, .framer-ZemuH .framer-pryy65, .framer-ZemuH .framer-1rzcbzb, .framer-ZemuH .framer-1757w0d, .framer-ZemuH .framer-19gr7xn, .framer-ZemuH .framer-13aig4x, .framer-ZemuH .framer-1snryog, .framer-ZemuH .framer-1ite63t, .framer-ZemuH .framer-1rmrwmj, .framer-ZemuH .framer-16lv2qr, .framer-ZemuH .framer-p4ka9m, .framer-ZemuH .framer-1gow0st, .framer-ZemuH .framer-1lgo9f2, .framer-ZemuH .framer-3532i4, .framer-ZemuH .framer-1fa81fq, .framer-ZemuH .framer-1enbe9o, .framer-ZemuH .framer-4phdxb, .framer-ZemuH .framer-19f9l9c, .framer-ZemuH .framer-esjjd, .framer-ZemuH .framer-b2m55p, .framer-ZemuH .framer-aj3gzk, .framer-ZemuH .framer-aveu9t, .framer-ZemuH .framer-unxiet, .framer-ZemuH .framer-1bgf51p, .framer-ZemuH .framer-950auo, .framer-ZemuH .framer-9gb44y, .framer-ZemuH .framer-3f795h, .framer-ZemuH .framer-jjmnzz, .framer-ZemuH .framer-16e09yp, .framer-ZemuH .framer-188he5w, .framer-ZemuH .framer-pbi2u8, .framer-ZemuH .framer-uswa3h, .framer-ZemuH .framer-10f58gh, .framer-ZemuH .framer-144aj5i, .framer-ZemuH .framer-47w9hs, .framer-ZemuH .framer-18ryqgf, .framer-ZemuH .framer-1bfhjld, .framer-ZemuH .framer-lonqpb, .framer-ZemuH .framer-mpsstb, .framer-ZemuH .framer-1mf0hau, .framer-ZemuH .framer-1mciivt, .framer-ZemuH .framer-1wnlirl, .framer-ZemuH .framer-lnzff4, .framer-ZemuH .framer-6sc1z3, .framer-ZemuH .framer-1oai84u, .framer-ZemuH .framer-1leiech, .framer-ZemuH .framer-dqizyj, .framer-ZemuH .framer-1a0j4uk, .framer-ZemuH .framer-jsq23p, .framer-ZemuH .framer-cq7p4, .framer-ZemuH .framer-1nn2xfu, .framer-ZemuH .framer-6wsgsg, .framer-ZemuH .framer-svvk0o, .framer-ZemuH .framer-3sx7c5, .framer-ZemuH .framer-9v68np, .framer-ZemuH .framer-grzue0, .framer-ZemuH .framer-1q8q8a5, .framer-ZemuH .framer-vs0nsf, .framer-ZemuH .framer-r00nlm, .framer-ZemuH .framer-cr5guc, .framer-ZemuH .framer-1rurs0f, .framer-ZemuH .framer-pry1hl, .framer-ZemuH .framer-1o7u5hk, .framer-ZemuH .framer-1jfvk53, .framer-ZemuH .framer-sh8857, .framer-ZemuH .framer-18fgadi, .framer-ZemuH .framer-bzaclw, .framer-ZemuH .framer-vhtvj7, .framer-ZemuH .framer-668gie, .framer-ZemuH .framer-fn1opi, .framer-ZemuH .framer-zngpz8, .framer-ZemuH .framer-1vb38jf, .framer-ZemuH .framer-e35xgf, .framer-ZemuH .framer-diwcna, .framer-ZemuH .framer-o5nw0r, .framer-ZemuH .framer-wlwbz5, .framer-ZemuH .framer-1aqsc88, .framer-ZemuH .framer-17ei09d, .framer-ZemuH .framer-inp02, .framer-ZemuH .framer-1hnau82, .framer-ZemuH .framer-echysd, .framer-ZemuH .framer-q45acq, .framer-ZemuH .framer-12dkm7w, .framer-ZemuH .framer-1jhdb4b, .framer-ZemuH .framer-1rpxbly, .framer-ZemuH .framer-j88cbt, .framer-ZemuH .framer-6idfeu, .framer-ZemuH .framer-26ssxb, .framer-ZemuH .framer-n7yww8, .framer-ZemuH .framer-1a84i13, .framer-ZemuH .framer-1vosipq, .framer-ZemuH .framer-128fnh5, .framer-ZemuH .framer-j9a63o, .framer-ZemuH .framer-11g3j4y, .framer-ZemuH .framer-qhl3e4, .framer-ZemuH .framer-1g14s6a, .framer-ZemuH .framer-89fuit { flex: none; height: auto; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-ZemuH .framer-1szczkw { --border-bottom-width: 1px; --border-color: var(--token-891636ab-fba1-4e2b-b7de-942af9e88b66, rgba(255, 255, 255, 0.05)); --border-left-width: 1px; --border-right-width: 1px; --border-style: solid; --border-top-width: 1px; align-content: flex-start; align-items: flex-start; background-color: var(--token-08a3158d-f1d9-4d31-9b02-fb3c051733d3, #0f1520); border-bottom-left-radius: 12px; border-bottom-right-radius: 12px; border-top-left-radius: 12px; border-top-right-radius: 12px; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 8px; height: min-content; justify-content: flex-start; padding: 16px 20px 16px 20px; position: relative; width: 100%; }`,
        `.framer-ZemuH .framer-15oqkl0, .framer-ZemuH .framer-erlpym, .framer-ZemuH .framer-19gsean, .framer-ZemuH .framer-1ffoi1d, .framer-ZemuH .framer-1nbvk9m, .framer-ZemuH .framer-k7dxw4, .framer-ZemuH .framer-1fhz9pd { --border-bottom-width: 0px; --border-color: var(--token-891636ab-fba1-4e2b-b7de-942af9e88b66, rgba(255, 255, 255, 0.05)); --border-left-width: 0px; --border-right-width: 0px; --border-style: solid; --border-top-width: 1px; align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 96px; height: min-content; justify-content: flex-start; padding: 96px 40px 96px 40px; position: relative; width: 1200px; }`,
        `.framer-ZemuH .framer-ndrjjq, .framer-ZemuH .framer-652tfk, .framer-ZemuH .framer-1gaih5b, .framer-ZemuH .framer-1lhj9wk, .framer-ZemuH .framer-bhvv7x, .framer-ZemuH .framer-1a1pqyl { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 16px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-ZemuH .framer-13xihzr, .framer-ZemuH .framer-n9z3vv, .framer-ZemuH .framer-1gfzgzu, .framer-ZemuH .framer-11kxqe8, .framer-ZemuH .framer-tjz187, .framer-ZemuH .framer-3j0bdl { background-color: rgba(0, 0, 0, 0); display: grid; flex: none; gap: 32px 16px; grid-auto-rows: minmax(0, 1fr); grid-template-columns: repeat(auto-fill, minmax(170px, 1fr)); height: min-content; justify-content: start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-ZemuH .framer-1shiseq, .framer-ZemuH .framer-1jjw4br, .framer-ZemuH .framer-1eglwi3, .framer-ZemuH .framer-7mqdhk, .framer-ZemuH .framer-ni75g, .framer-ZemuH .framer-c2lhuf, .framer-ZemuH .framer-14t6fzq, .framer-ZemuH .framer-1jr3qux, .framer-ZemuH .framer-1felxqa, .framer-ZemuH .framer-1cwwbvw, .framer-ZemuH .framer-1nakoy3, .framer-ZemuH .framer-sygig2, .framer-ZemuH .framer-1ho3uig, .framer-ZemuH .framer-5i90zp, .framer-ZemuH .framer-m02kfv, .framer-ZemuH .framer-3g74ez, .framer-ZemuH .framer-1n09s46, .framer-ZemuH .framer-verx31, .framer-ZemuH .framer-ntdkay, .framer-ZemuH .framer-1hyriw0, .framer-ZemuH .framer-1gkxrft, .framer-ZemuH .framer-1agclss, .framer-ZemuH .framer-16tbl27, .framer-ZemuH .framer-uoqct8, .framer-ZemuH .framer-jguhwq, .framer-ZemuH .framer-6a6ek9, .framer-ZemuH .framer-rsgq5l, .framer-ZemuH .framer-1pzvzn7, .framer-ZemuH .framer-1s6hzq9, .framer-ZemuH .framer-1gy1ksh, .framer-ZemuH .framer-1hn0dnu, .framer-ZemuH .framer-6bggq0 { align-content: flex-start; align-items: flex-start; align-self: start; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 12px; height: min-content; justify-content: flex-start; justify-self: center; padding: 0px; position: relative; width: 100%; }`,
        `.framer-ZemuH .framer-qmzew0 { --border-bottom-width: 1px; --border-color: var(--token-891636ab-fba1-4e2b-b7de-942af9e88b66, rgba(255, 255, 255, 0.05)); --border-left-width: 1px; --border-right-width: 1px; --border-style: solid; --border-top-width: 1px; align-content: flex-start; align-items: flex-start; background-color: var(--token-16f611a0-10c0-49b1-98b2-1a599986ff2e, #080c12); border-bottom-left-radius: 12px; border-bottom-right-radius: 12px; border-top-left-radius: 12px; border-top-right-radius: 12px; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 32px; height: 120px; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-ZemuH .framer-ssj2gh, .framer-ZemuH .framer-6iuyci, .framer-ZemuH .framer-mc6i58, .framer-ZemuH .framer-g6dyh9, .framer-ZemuH .framer-1x013ry, .framer-ZemuH .framer-1yxr2re, .framer-ZemuH .framer-42e9jx, .framer-ZemuH .framer-1xxqwrx, .framer-ZemuH .framer-1voy3zq, .framer-ZemuH .framer-1lsyxj4, .framer-ZemuH .framer-1hhmc1j, .framer-ZemuH .framer-og7kc1, .framer-ZemuH .framer-ygxw9a, .framer-ZemuH .framer-1mz4kim, .framer-ZemuH .framer-bw0b0y, .framer-ZemuH .framer-1xc6cf4, .framer-ZemuH .framer-8wh8bo, .framer-ZemuH .framer-1md7oh5, .framer-ZemuH .framer-5372s5, .framer-ZemuH .framer-aywod2, .framer-ZemuH .framer-uupi4h, .framer-ZemuH .framer-1dr5d4r, .framer-ZemuH .framer-xika9f, .framer-ZemuH .framer-qv6vte, .framer-ZemuH .framer-1xglqb5, .framer-ZemuH .framer-68ddbp, .framer-ZemuH .framer-13erz93, .framer-ZemuH .framer-ifg1an, .framer-ZemuH .framer-opcdf8, .framer-ZemuH .framer-62owp3, .framer-ZemuH .framer-14b85lx, .framer-ZemuH .framer-ss8n54 { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 2px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-ZemuH .framer-7ifk5d { --border-bottom-width: 1px; --border-color: var(--token-891636ab-fba1-4e2b-b7de-942af9e88b66, rgba(255, 255, 255, 0.05)); --border-left-width: 1px; --border-right-width: 1px; --border-style: solid; --border-top-width: 1px; align-content: flex-start; align-items: flex-start; background-color: var(--token-8c339a8e-efec-400b-a87f-40a292101076, #0e131d); border-bottom-left-radius: 12px; border-bottom-right-radius: 12px; border-top-left-radius: 12px; border-top-right-radius: 12px; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 32px; height: 120px; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-ZemuH .framer-1tfn03q { --border-bottom-width: 1px; --border-color: var(--token-891636ab-fba1-4e2b-b7de-942af9e88b66, rgba(255, 255, 255, 0.05)); --border-left-width: 1px; --border-right-width: 1px; --border-style: solid; --border-top-width: 1px; align-content: flex-start; align-items: flex-start; background-color: var(--token-08a3158d-f1d9-4d31-9b02-fb3c051733d3, #0f1520); border-bottom-left-radius: 12px; border-bottom-right-radius: 12px; border-top-left-radius: 12px; border-top-right-radius: 12px; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 32px; height: 120px; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-ZemuH .framer-1s1bhnw { --border-bottom-width: 1px; --border-color: var(--token-891636ab-fba1-4e2b-b7de-942af9e88b66, rgba(255, 255, 255, 0.05)); --border-left-width: 1px; --border-right-width: 1px; --border-style: solid; --border-top-width: 1px; align-content: flex-start; align-items: flex-start; background-color: var(--token-dc4f0308-0071-46a7-8845-1ba146977b2b, #121926); border-bottom-left-radius: 12px; border-bottom-right-radius: 12px; border-top-left-radius: 12px; border-top-right-radius: 12px; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 32px; height: 120px; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-ZemuH .framer-1nb2uug { --border-bottom-width: 1px; --border-color: var(--token-891636ab-fba1-4e2b-b7de-942af9e88b66, rgba(255, 255, 255, 0.05)); --border-left-width: 1px; --border-right-width: 1px; --border-style: solid; --border-top-width: 1px; align-content: flex-start; align-items: flex-start; background-color: var(--token-891636ab-fba1-4e2b-b7de-942af9e88b66, rgba(255, 255, 255, 0.05)); border-bottom-left-radius: 12px; border-bottom-right-radius: 12px; border-top-left-radius: 12px; border-top-right-radius: 12px; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 32px; height: 120px; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-ZemuH .framer-y7t1s2 { --border-bottom-width: 1px; --border-color: var(--token-891636ab-fba1-4e2b-b7de-942af9e88b66, rgba(255, 255, 255, 0.05)); --border-left-width: 1px; --border-right-width: 1px; --border-style: solid; --border-top-width: 1px; align-content: flex-start; align-items: flex-start; background-color: var(--token-c90aa6a2-c2b4-49b3-97eb-b953018ec8ab, rgba(255, 255, 255, 0.5)); border-bottom-left-radius: 12px; border-bottom-right-radius: 12px; border-top-left-radius: 12px; border-top-right-radius: 12px; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 32px; height: 120px; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-ZemuH .framer-ke7sv8 { --border-bottom-width: 1px; --border-color: var(--token-891636ab-fba1-4e2b-b7de-942af9e88b66, rgba(255, 255, 255, 0.05)); --border-left-width: 1px; --border-right-width: 1px; --border-style: solid; --border-top-width: 1px; align-content: flex-start; align-items: flex-start; background-color: var(--token-1ef9e3a0-a7df-44ca-bec3-2c6070b20405, #ffffff); border-bottom-left-radius: 12px; border-bottom-right-radius: 12px; border-top-left-radius: 12px; border-top-right-radius: 12px; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 32px; height: 120px; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-ZemuH .framer-1ru63ph { --border-bottom-width: 1px; --border-color: var(--token-891636ab-fba1-4e2b-b7de-942af9e88b66, rgba(255, 255, 255, 0.05)); --border-left-width: 1px; --border-right-width: 1px; --border-style: solid; --border-top-width: 1px; align-content: flex-start; align-items: flex-start; background-color: var(--token-7a4abf4f-f022-4317-96d1-4d64f8c7d124, #99a0b0); border-bottom-left-radius: 12px; border-bottom-right-radius: 12px; border-top-left-radius: 12px; border-top-right-radius: 12px; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 32px; height: 120px; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-ZemuH .framer-1p2fe66 { --border-bottom-width: 1px; --border-color: var(--token-891636ab-fba1-4e2b-b7de-942af9e88b66, rgba(255, 255, 255, 0.05)); --border-left-width: 1px; --border-right-width: 1px; --border-style: solid; --border-top-width: 1px; align-content: flex-start; align-items: flex-start; background-color: var(--token-d6160fc8-f2dd-479f-9029-96abd6f25f70, rgba(255, 255, 255, 0.7)); border-bottom-left-radius: 12px; border-bottom-right-radius: 12px; border-top-left-radius: 12px; border-top-right-radius: 12px; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 32px; height: 120px; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-ZemuH .framer-74cb6n { --border-bottom-width: 1px; --border-color: var(--token-891636ab-fba1-4e2b-b7de-942af9e88b66, rgba(255, 255, 255, 0.05)); --border-left-width: 1px; --border-right-width: 1px; --border-style: solid; --border-top-width: 1px; align-content: flex-start; align-items: flex-start; background-color: var(--token-cecf886f-35d1-4207-a045-acf7164ed7a9, #ffffff); border-bottom-left-radius: 12px; border-bottom-right-radius: 12px; border-top-left-radius: 12px; border-top-right-radius: 12px; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 32px; height: 120px; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-ZemuH .framer-pnsspg { --border-bottom-width: 1px; --border-color: var(--token-891636ab-fba1-4e2b-b7de-942af9e88b66, rgba(255, 255, 255, 0.05)); --border-left-width: 1px; --border-right-width: 1px; --border-style: solid; --border-top-width: 1px; align-content: flex-start; align-items: flex-start; background-color: var(--token-75e23f88-2be4-4419-9a63-e203f01eaad8, #09090b); border-bottom-left-radius: 12px; border-bottom-right-radius: 12px; border-top-left-radius: 12px; border-top-right-radius: 12px; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 32px; height: 120px; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-ZemuH .framer-16sgyjm, .framer-ZemuH .framer-9kgfl4, .framer-ZemuH .framer-jaz9qk, .framer-ZemuH .framer-k0d1bk { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 32px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-ZemuH .framer-b86008, .framer-ZemuH .framer-1tngr6w, .framer-ZemuH .framer-wvno1, .framer-ZemuH .framer-arlw9h, .framer-ZemuH .framer-1wcuz85, .framer-ZemuH .framer-1ae7hpt, .framer-ZemuH .framer-1ilr1kt, .framer-ZemuH .framer-17b2qpz, .framer-ZemuH .framer-1nb2q7t, .framer-ZemuH .framer-1rez67v, .framer-ZemuH .framer-13i2pio, .framer-ZemuH .framer-1npjdvw, .framer-ZemuH .framer-1hkaxwx, .framer-ZemuH .framer-1b0o3ta, .framer-ZemuH .framer-1m093su, .framer-ZemuH .framer-ox3w1f, .framer-ZemuH .framer-ks37br, .framer-ZemuH .framer-sq1x5v, .framer-ZemuH .framer-1gcq3p2, .framer-ZemuH .framer-xrn6ge { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 8px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-ZemuH .framer-1xe6itk { --border-bottom-width: 1px; --border-color: var(--token-c90aa6a2-c2b4-49b3-97eb-b953018ec8ab, rgba(255, 255, 255, 0.5)); --border-left-width: 1px; --border-right-width: 1px; --border-style: solid; --border-top-width: 1px; align-content: flex-start; align-items: flex-start; background-color: var(--token-8c339a8e-efec-400b-a87f-40a292101076, #0e131d); border-bottom-left-radius: 16px; border-bottom-right-radius: 16px; border-top-left-radius: 16px; border-top-right-radius: 16px; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 32px; height: 120px; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-ZemuH .framer-19k88ej { --border-bottom-width: 1px; --border-color: var(--token-c90aa6a2-c2b4-49b3-97eb-b953018ec8ab, rgba(255, 255, 255, 0.5)); --border-left-width: 1px; --border-right-width: 1px; --border-style: solid; --border-top-width: 1px; align-content: flex-start; align-items: flex-start; background-color: var(--token-8c339a8e-efec-400b-a87f-40a292101076, #0e131d); border-bottom-left-radius: 12px; border-bottom-right-radius: 12px; border-top-left-radius: 12px; border-top-right-radius: 12px; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 32px; height: 120px; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-ZemuH .framer-7nizwg { --border-bottom-width: 1px; --border-color: var(--token-c90aa6a2-c2b4-49b3-97eb-b953018ec8ab, rgba(255, 255, 255, 0.5)); --border-left-width: 1px; --border-right-width: 1px; --border-style: solid; --border-top-width: 1px; align-content: flex-start; align-items: flex-start; background-color: var(--token-8c339a8e-efec-400b-a87f-40a292101076, #0e131d); border-bottom-left-radius: 10px; border-bottom-right-radius: 10px; border-top-left-radius: 10px; border-top-right-radius: 10px; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 32px; height: 120px; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-ZemuH .framer-1v02i0u { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 20px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-ZemuH .framer-jdfhmb, .framer-ZemuH .framer-63kptk, .framer-ZemuH .framer-15w26m8, .framer-ZemuH .framer-b23e4t, .framer-ZemuH .framer-uc522m, .framer-ZemuH .framer-6a3yq, .framer-ZemuH .framer-f1o80u, .framer-ZemuH .framer-pw8joo { align-content: center; align-items: center; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 16px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-ZemuH .framer-q481c4, .framer-ZemuH .framer-m42yfs, .framer-ZemuH .framer-1wufsim, .framer-ZemuH .framer-1y2tqy5, .framer-ZemuH .framer-2jzipn, .framer-ZemuH .framer-1ispwrb, .framer-ZemuH .framer-hb2nxd, .framer-ZemuH .framer-1pc22dv { flex: none; height: auto; position: relative; white-space: pre-wrap; width: 56px; word-break: break-word; word-wrap: break-word; }`,
        `.framer-ZemuH .framer-lqmodk, .framer-ZemuH .framer-1kb3ivi, .framer-ZemuH .framer-msv8g4, .framer-ZemuH .framer-1g7vpjf, .framer-ZemuH .framer-b8veq0, .framer-ZemuH .framer-1bhti0o, .framer-ZemuH .framer-11u7aey, .framer-ZemuH .framer-15s3z37 { align-content: center; align-items: center; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 32px; height: 12px; justify-content: flex-start; padding: 0px; position: relative; width: 96px; }`,
        `.framer-ZemuH .framer-nru5en { align-content: center; align-items: center; background-color: var(--token-7a4abf4f-f022-4317-96d1-4d64f8c7d124, #99a0b0); border-bottom-left-radius: 4px; border-bottom-right-radius: 4px; border-top-left-radius: 4px; border-top-right-radius: 4px; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 32px; height: 12px; justify-content: flex-start; padding: 0px; position: relative; width: 8px; }`,
        `.framer-ZemuH .framer-hh61dx, .framer-ZemuH .framer-1h2sdt3, .framer-ZemuH .framer-k74no2, .framer-ZemuH .framer-1lh6944, .framer-ZemuH .framer-o4i31p, .framer-ZemuH .framer-11sj4cj, .framer-ZemuH .framer-150gqso, .framer-ZemuH .framer-181e3eq { flex: 1 0 0px; height: auto; position: relative; white-space: pre-wrap; width: 1px; word-break: break-word; word-wrap: break-word; }`,
        `.framer-ZemuH .framer-1wec8gb { align-content: center; align-items: center; background-color: var(--token-7a4abf4f-f022-4317-96d1-4d64f8c7d124, #99a0b0); border-bottom-left-radius: 4px; border-bottom-right-radius: 4px; border-top-left-radius: 4px; border-top-right-radius: 4px; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 32px; height: 12px; justify-content: flex-start; padding: 0px; position: relative; width: 12px; }`,
        `.framer-ZemuH .framer-ck4zh8 { align-content: center; align-items: center; background-color: var(--token-7a4abf4f-f022-4317-96d1-4d64f8c7d124, #99a0b0); border-bottom-left-radius: 4px; border-bottom-right-radius: 4px; border-top-left-radius: 4px; border-top-right-radius: 4px; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 32px; height: 12px; justify-content: flex-start; padding: 0px; position: relative; width: 16px; }`,
        `.framer-ZemuH .framer-92g0jb { align-content: center; align-items: center; background-color: var(--token-7a4abf4f-f022-4317-96d1-4d64f8c7d124, #99a0b0); border-bottom-left-radius: 4px; border-bottom-right-radius: 4px; border-top-left-radius: 4px; border-top-right-radius: 4px; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 32px; height: 12px; justify-content: flex-start; padding: 0px; position: relative; width: 24px; }`,
        `.framer-ZemuH .framer-1pseoh1 { align-content: center; align-items: center; background-color: var(--token-7a4abf4f-f022-4317-96d1-4d64f8c7d124, #99a0b0); border-bottom-left-radius: 4px; border-bottom-right-radius: 4px; border-top-left-radius: 4px; border-top-right-radius: 4px; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 32px; height: 12px; justify-content: flex-start; padding: 0px; position: relative; width: 32px; }`,
        `.framer-ZemuH .framer-1onbknh { align-content: center; align-items: center; background-color: var(--token-7a4abf4f-f022-4317-96d1-4d64f8c7d124, #99a0b0); border-bottom-left-radius: 4px; border-bottom-right-radius: 4px; border-top-left-radius: 4px; border-top-right-radius: 4px; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 32px; height: 12px; justify-content: flex-start; padding: 0px; position: relative; width: 48px; }`,
        `.framer-ZemuH .framer-jzlej3 { align-content: center; align-items: center; background-color: var(--token-7a4abf4f-f022-4317-96d1-4d64f8c7d124, #99a0b0); border-bottom-left-radius: 4px; border-bottom-right-radius: 4px; border-top-left-radius: 4px; border-top-right-radius: 4px; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 32px; height: 12px; justify-content: flex-start; padding: 0px; position: relative; width: 64px; }`,
        `.framer-ZemuH .framer-18nt3yf { align-content: center; align-items: center; background-color: var(--token-7a4abf4f-f022-4317-96d1-4d64f8c7d124, #99a0b0); border-bottom-left-radius: 4px; border-bottom-right-radius: 4px; border-top-left-radius: 4px; border-top-right-radius: 4px; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 32px; height: 12px; justify-content: flex-start; padding: 0px; position: relative; width: 96px; }`,
        `.framer-ZemuH .framer-nl3lyb { --border-bottom-width: 1px; --border-color: var(--token-891636ab-fba1-4e2b-b7de-942af9e88b66, rgba(255, 255, 255, 0.05)); --border-left-width: 1px; --border-right-width: 1px; --border-style: solid; --border-top-width: 1px; align-content: flex-start; align-items: flex-start; background-color: var(--token-16f611a0-10c0-49b1-98b2-1a599986ff2e, #080c12); border-bottom-left-radius: 16px; border-bottom-right-radius: 16px; border-top-left-radius: 16px; border-top-right-radius: 16px; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 16px; height: min-content; justify-content: flex-start; padding: 24px; position: relative; width: 100%; }`,
        `.framer-ZemuH .framer-xzw9r7 { --border-bottom-width: 1px; --border-color: var(--token-891636ab-fba1-4e2b-b7de-942af9e88b66, rgba(255, 255, 255, 0.05)); --border-left-width: 1px; --border-right-width: 1px; --border-style: solid; --border-top-width: 1px; align-content: flex-start; align-items: flex-start; background-color: var(--token-8c339a8e-efec-400b-a87f-40a292101076, #0e131d); border-bottom-left-radius: 16px; border-bottom-right-radius: 16px; border-top-left-radius: 16px; border-top-right-radius: 16px; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 16px; height: min-content; justify-content: flex-start; padding: 24px; position: relative; width: 100%; }`,
        `.framer-ZemuH .framer-13v2cqx { --border-bottom-width: 1px; --border-color: var(--token-891636ab-fba1-4e2b-b7de-942af9e88b66, rgba(255, 255, 255, 0.05)); --border-left-width: 1px; --border-right-width: 1px; --border-style: solid; --border-top-width: 1px; align-content: flex-start; align-items: flex-start; background-color: var(--token-08a3158d-f1d9-4d31-9b02-fb3c051733d3, #0f1520); border-bottom-left-radius: 12px; border-bottom-right-radius: 12px; border-top-left-radius: 12px; border-top-right-radius: 12px; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 8px; height: min-content; justify-content: flex-start; padding: 16px; position: relative; width: 100%; }`,
        `.framer-ZemuH .framer-ttge6k { --border-bottom-width: 1px; --border-color: var(--token-891636ab-fba1-4e2b-b7de-942af9e88b66, rgba(255, 255, 255, 0.05)); --border-left-width: 1px; --border-right-width: 1px; --border-style: solid; --border-top-width: 1px; align-content: flex-start; align-items: flex-start; background-color: var(--token-dc4f0308-0071-46a7-8845-1ba146977b2b, #121926); border-bottom-left-radius: 10px; border-bottom-right-radius: 10px; border-top-left-radius: 10px; border-top-right-radius: 10px; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 8px; height: min-content; justify-content: flex-start; padding: 12px; position: relative; width: 100%; }`,
        `.framer-ZemuH .framer-a1wy90, .framer-ZemuH .framer-q488w5, .framer-ZemuH .framer-t3p2xj, .framer-ZemuH .framer-36ra9o, .framer-ZemuH .framer-8xnolr { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 12px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-ZemuH .framer-yxq8es, .framer-ZemuH .framer-mb1cau { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-ZemuH .framer-13sz7zc, .framer-ZemuH .framer-1pq4kh6, .framer-ZemuH .framer-m483ka, .framer-ZemuH .framer-1t24nx6, .framer-ZemuH .framer-1kp7bsp, .framer-ZemuH .framer-r066rc, .framer-ZemuH .framer-s9e3xa, .framer-ZemuH .framer-19c0fwp { align-content: center; align-items: center; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: row; flex-wrap: wrap; gap: 12px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-ZemuH .framer-1lmtub6-container, .framer-ZemuH .framer-fvi8oj-container { flex: none; height: 44px; position: relative; width: auto; }`,
        `.framer-ZemuH .framer-5ogwc7-container, .framer-ZemuH .framer-1j4jy0c-container, .framer-ZemuH .framer-jwrzhq-container { flex: none; height: auto; position: relative; width: auto; }`,
        `.framer-ZemuH .framer-1nx6tpl-container, .framer-ZemuH .framer-128a4m3-container, .framer-ZemuH .framer-qg9t1t-container { flex: none; height: auto; position: relative; width: 340px; }`,
        `.framer-ZemuH .framer-1crzgo6-container { flex: 1 0 0px; height: auto; position: relative; width: 1px; }`,
        `.framer-ZemuH .framer-1nrpvk8 { flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
        `.framer-ZemuH .framer-1jx4dma { background-color: rgba(0, 0, 0, 0); display: grid; flex: none; gap: 32px 16px; grid-auto-rows: minmax(0, 1fr); grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); height: min-content; justify-content: start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-ZemuH .framer-ovzff3, .framer-ZemuH .framer-1w6ad18, .framer-ZemuH .framer-1o2335r, .framer-ZemuH .framer-1p4txel, .framer-ZemuH .framer-3e60ad, .framer-ZemuH .framer-dtr47e, .framer-ZemuH .framer-16okxn3, .framer-ZemuH .framer-1ckedy5, .framer-ZemuH .framer-aq7wt9, .framer-ZemuH .framer-1mc0cd5, .framer-ZemuH .framer-1jq1yo8, .framer-ZemuH .framer-1br6yu9, .framer-ZemuH .framer-dgvu7g, .framer-ZemuH .framer-14y0w1f, .framer-ZemuH .framer-z3p00g, .framer-ZemuH .framer-8qb0qw, .framer-ZemuH .framer-12gaz0b, .framer-ZemuH .framer-147lcbs { border-bottom-left-radius: 16px; border-bottom-right-radius: 16px; border-top-left-radius: 16px; border-top-right-radius: 16px; flex: none; height: 180px; overflow: var(--overflow-clip-fallback, clip); position: relative; width: 100%; will-change: var(--framer-will-change-override, transform); }`,
        `.framer-ZemuH .framer-15encnq { --border-bottom-width: 0px; --border-color: var(--token-891636ab-fba1-4e2b-b7de-942af9e88b66, rgba(255, 255, 255, 0.05)); --border-left-width: 0px; --border-right-width: 0px; --border-style: solid; --border-top-width: 1px; align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 64px; height: min-content; justify-content: flex-start; padding: 96px 40px 96px 40px; position: relative; width: 1200px; }`,
        `.framer-ZemuH .framer-1wlknx6 { flex: none; height: auto; max-width: 560px; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-ZemuH .framer-3ucbgs { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 96px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-ZemuH .framer-1daf3qj-container, .framer-ZemuH .framer-vvcd3a-container { flex: none; height: auto; position: relative; width: 100%; }`,
        ...Re,
        ...T,
        ...Xe,
        ...Ke,
        ...ct,
        ...nt,
        ...ye,
        ...rt,
        ...ge,
        ...we,
        ...We,
        ...ft,
        `.framer-ZemuH[data-border="true"]::after, .framer-ZemuH [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; corner-shape: inherit; pointer-events: none; }`,
        `@media (min-width: 810px) and (max-width: 1199.98px) { .framer-ZemuH.framer-1dbzpcw { width: 810px; } .framer-ZemuH .framer-xps6b0, .framer-ZemuH .framer-15oqkl0, .framer-ZemuH .framer-erlpym, .framer-ZemuH .framer-19gsean, .framer-ZemuH .framer-1ffoi1d, .framer-ZemuH .framer-1nbvk9m, .framer-ZemuH .framer-k7dxw4, .framer-ZemuH .framer-1fhz9pd { flex-direction: column; gap: 40px; padding: 72px 24px 72px 24px; width: 100%; } .framer-ZemuH .framer-gb3f5i, .framer-ZemuH .framer-podcd1, .framer-ZemuH .framer-eoiq7d, .framer-ZemuH .framer-w2vr0e, .framer-ZemuH .framer-1gmxfo6, .framer-ZemuH .framer-1m76m1p, .framer-ZemuH .framer-ngxy0w, .framer-ZemuH .framer-lros7a, .framer-ZemuH .framer-gx3ag3, .framer-ZemuH .framer-uv7vgs, .framer-ZemuH .framer-14ac4o0, .framer-ZemuH .framer-1t3uspn, .framer-ZemuH .framer-oft8ee, .framer-ZemuH .framer-1cezaly, .framer-ZemuH .framer-15gpdda, .framer-ZemuH .framer-18anwq2 { flex: none; width: 100%; } .framer-ZemuH .framer-15encnq { gap: 40px; padding: 72px 24px 72px 24px; width: 100%; }}`,
        `@media (max-width: 809.98px) { .framer-ZemuH.framer-1dbzpcw { width: 390px; } .framer-ZemuH .framer-xps6b0, .framer-ZemuH .framer-15oqkl0, .framer-ZemuH .framer-erlpym, .framer-ZemuH .framer-19gsean, .framer-ZemuH .framer-1ffoi1d, .framer-ZemuH .framer-1nbvk9m, .framer-ZemuH .framer-k7dxw4, .framer-ZemuH .framer-1fhz9pd { flex-direction: column; gap: 40px; padding: 72px 24px 72px 24px; width: 100%; } .framer-ZemuH .framer-gb3f5i, .framer-ZemuH .framer-podcd1, .framer-ZemuH .framer-eoiq7d, .framer-ZemuH .framer-w2vr0e, .framer-ZemuH .framer-1gmxfo6, .framer-ZemuH .framer-1m76m1p, .framer-ZemuH .framer-ngxy0w, .framer-ZemuH .framer-lros7a, .framer-ZemuH .framer-gx3ag3, .framer-ZemuH .framer-uv7vgs, .framer-ZemuH .framer-14ac4o0, .framer-ZemuH .framer-1t3uspn, .framer-ZemuH .framer-oft8ee, .framer-ZemuH .framer-1cezaly, .framer-ZemuH .framer-15gpdda, .framer-ZemuH .framer-18anwq2 { flex: none; width: 100%; } .framer-ZemuH .framer-13xihzr, .framer-ZemuH .framer-n9z3vv, .framer-ZemuH .framer-1gfzgzu, .framer-ZemuH .framer-11kxqe8, .framer-ZemuH .framer-1jx4dma, .framer-ZemuH .framer-tjz187, .framer-ZemuH .framer-3j0bdl { grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); } .framer-ZemuH .framer-1nx6tpl-container, .framer-ZemuH .framer-128a4m3-container, .framer-ZemuH .framer-qg9t1t-container { flex: 1 0 0px; width: 1px; } .framer-ZemuH .framer-15encnq { gap: 40px; padding: 72px 24px 72px 24px; width: 100%; }}`,
      ]),
      (Q = oe(St, Ct, `framer-ZemuH`)),
      (Q.displayName = `Design System`),
      (Q.defaultProps = { height: 11783, width: 1200 }),
      de(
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
          ...R,
          ...z,
          ...B,
          ...V,
          ...H,
          ...U,
          ...W,
          ...G,
          ...K,
          ...q,
          ...g(Be),
          ...g(E),
          ...g(Ze),
          ...g(qe),
          ...g(st),
          ...g(it),
          ...g(be),
          ...g(at),
          ...g(D),
          ...g(ve),
          ...g(Ae),
          ...g(pt),
        ],
        { supportsExplicitInterCodegen: !0 }
      ),
      (Q.loader = {
        load: (e, t) =>
          ue(
            [
              () => m(k, {}, t),
              () => m(L, {}, t),
              () => m(A, {}, t),
              () => m(C, {}, t),
              () => m(j, {}, t),
              () => m(F, {}, t),
              () => m(M, {}, t),
              () => m(N, {}, t),
              () => m(I, {}, t),
              () => m(P, {}, t),
            ],
            t
          ),
      }),
      (wt = {
        exports: {
          default: {
            type: `reactComponent`,
            name: `FramergP_IVZsbm`,
            slots: [],
            annotations: {
              framerColorSyntax: `true`,
              framerIntrinsicWidth: `1200`,
              framerImmutableVariables: `true`,
              framerCanvasComponentVariantDetails: `{"propertyName":"variant","data":{"default":{"layout":["fixed","auto"]},"reVNDNXAG":{"layout":["fixed","auto"]},"d7UVLPwUh":{"layout":["fixed","auto"]}}}`,
              framerAutoSizeImages: `true`,
              framerContractVersion: `1`,
              framerScrollSections: `false`,
              framerAcceptsLayoutTemplate: `true`,
              framerLayoutTemplateFlowEffect: `true`,
              framerDisplayContentsDiv: `false`,
              framerComponentViewportWidth: `true`,
              framerIntrinsicHeight: `11783`,
              framerResponsiveScreen: `true`,
            },
          },
          queryParamNames: { type: `variable`, annotations: { framerContractVersion: `1` } },
          Props: { type: `tsType`, annotations: { framerContractVersion: `1` } },
          __FramerMetadata__: { type: `variable` },
        },
      }));
  }))();
}
$();
export { wt as __FramerMetadata__, Q as default, Y as queryParamNames };
//# sourceMappingURL=IM_TLJpHobOhuXxvlCOo8mh-FKZnfcdaFA39Mijq-Qk.Czn7jdJi.mjs.map
