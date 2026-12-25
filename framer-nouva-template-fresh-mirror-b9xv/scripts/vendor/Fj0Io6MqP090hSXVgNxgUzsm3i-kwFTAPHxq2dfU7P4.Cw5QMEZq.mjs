import { t as e } from "./rolldown-runtime.Bi-D_2cA.mjs";
import {
  F as t,
  L as n,
  M as r,
  P as i,
  T as a,
  _ as o,
  b as s,
  j as c,
  l,
  o as u,
  p as d,
  s as f,
  w as p,
  y as m,
  z as h,
} from "./react.BF5K0J5z.mjs";
import { C as g, a as _, r as v, t as y } from "./motion.Cn2ykAj0.mjs";
import {
  A as b,
  At as x,
  B as S,
  C,
  Dt as w,
  E as T,
  J as E,
  M as D,
  Ot as O,
  P as k,
  Pt as A,
  V as j,
  a as M,
  bt as N,
  dt as ee,
  gt as P,
  ht as te,
  i as F,
  it as ne,
  k as re,
  mt as ie,
  o as I,
  p as ae,
  yt as oe,
} from "./framer.Dcw9ntq7.mjs";
import {
  C as se,
  F as ce,
  I as le,
  L as ue,
  M as de,
  N as fe,
  P as pe,
  R as me,
  S as he,
  T as ge,
  _ as _e,
  a as ve,
  d as ye,
  f as be,
  g as xe,
  h as Se,
  i as Ce,
  m as we,
  p as Te,
  r as L,
  u as Ee,
  v as De,
  w as Oe,
  y as ke,
  z as Ae,
} from "./toplevel-deps.D1h51CO2.mjs";
import { a as je, i as Me, o as Ne, r as Pe } from "./shared-lib.DDY_8GA2.mjs";
import {
  a as Fe,
  c as Ie,
  i as R,
  l as z,
  n as Le,
  r as Re,
  s as ze,
  t as B,
} from "./sF4YYZ5IK.DDI4URvb.mjs";
import { n as Be, r as Ve } from "./wMu38orLk.DLp9SaO1.mjs";
function He() {
  let e = A.current();
  return e === A.canvas || e === A.thumbnail;
}
function Ue() {
  return h !== void 0 && !!h.FramerAuth;
}
var V, We, Ge, H, Ke, U, W, G, K, q, J, qe;
function Je() {
  return (Je = e(() => {
    (n(),
      f(),
      a(),
      E(),
      he(),
      ze(),
      (V = [
        {
          displayName: `Name`,
          name: `name`,
          type: `string`,
          required: !0,
          overridable: !1,
          placeholder: `Name`,
          render: !0,
          hidden: !1,
        },
        {
          displayName: `Email`,
          name: `email`,
          type: `string`,
          format: `email`,
          required: !0,
          overridable: !1,
          placeholder: `Email`,
          render: !0,
          hidden: !1,
        },
      ]),
      (We = [
        {
          displayName: `Set password`,
          name: `new_password`,
          type: `string`,
          format: `password`,
          required: !1,
          overridable: !1,
          placeholder: `Set password`,
          render: !0,
          hidden: !1,
        },
        {
          displayName: `Confirm password`,
          name: `confirm_password`,
          type: `string`,
          format: `password`,
          required: !1,
          overridable: !1,
          placeholder: `Confirm password`,
          render: !0,
          hidden: !1,
        },
      ]),
      (Ge = [
        {
          displayName: `Current Password`,
          name: `current_password`,
          type: `string`,
          format: `password`,
          required: !1,
          overridable: !1,
          placeholder: `Current Password`,
          render: !0,
          hidden: !1,
        },
        {
          displayName: `New Password`,
          name: `new_password`,
          type: `string`,
          format: `password`,
          required: !1,
          overridable: !1,
          placeholder: `New Password`,
          render: !0,
          hidden: !1,
        },
      ]),
      (H = `member_profile`),
      (Ke = `Save Changes`),
      (U = `${H}_button_label`),
      (W = `${H}_secondary_button_label`),
      (G = `${H}_secondary_button_cancel_label`),
      (K = w(function ({ ...e }) {
        let t = De(),
          { user: n, setUser: i } = t,
          a = t.isLoading ?? t.loading,
          c = ge(),
          { project: l, fetchProject: d } = c,
          f = c.isLoading ?? c.loading,
          p = ke().initializing,
          h = s(!1),
          g = Ue(),
          [_, v] = o(void 0),
          y = g && !He();
        m(() => {
          y || h.current || l || ((h.current = !0), d().catch(() => {}));
        }, [y, l, d]);
        let b = r(() => {
            if (l && l?.customFields.length > 0) {
              let e = Ie(l?.customFields);
              if (e.success) return e.data;
            }
            return [];
          }, [l]),
          [x, S] = o(V),
          [C, w] = o(!1),
          T = !!n?.has_password,
          E = He(),
          D = E || T,
          O = e.displayPasswordFields !== !1 && (E || !!n);
        m(() => {
          n && v(n);
        }, [n]);
        let k = y && (!!p || !!f || !!a),
          A = r(() => ({ ...e.button, label: e.button[U] }), [e.button, e.button[U]]),
          j = r(
            () => ({
              ...e.secondaryButton,
              label: e.secondaryButton?.[W],
              cancelLabel: e.secondaryButton?.[G],
            }),
            [e.secondaryButton]
          );
        m(() => {
          if (e.inputFields) {
            let t = [];
            (V.forEach((n, r) => {
              let i = q(n.name);
              if (!(i in e.inputFields)) return;
              let a = e.inputFields[i],
                o = a.render || !0,
                s = a.hidden || !1,
                c = a.displayName,
                l = c;
              o === !0 && t.push({ ...n, hidden: s, displayName: c, placeholder: l });
            }),
              S(t));
          }
        }, [e.inputFields]);
        let M = async (e) => {
            let t = e,
              r = t.current_password ?? ``,
              a = t.new_password ?? ``,
              o = t.confirm_password ?? ``,
              s = {};
            if (r || a || o) {
              if (!T && a !== o) return { ok: !1, message: `Passwords do not match.` };
              (a && (s.newPassword = a), r && (s.currentPassword = r));
            }
            let c = {};
            b.forEach((e) => {
              let n = t[e.name];
              ((n =
                e.type === `boolean`
                  ? n === `on` || (typeof n == `boolean` && n === !0)
                  : e.type === `number`
                    ? Number(n)
                    : String(n)),
                (c[e.name] = n));
            });
            let l = await Oe({ email: e.email, name: e.name, ...c, ...s });
            if (l.error) return { ok: !1, message: l.error.message };
            w(!1);
            let u = !!s.newPassword;
            return (
              i({ ...n, ...l.data, has_password: T || u }),
              { ok: !0, message: `Profile updated successfully.` }
            );
          },
          N = r(() => (O ? (D ? (C ? Ge : []) : We) : []), [O, D, C]),
          ee = r(() => {
            let t = b.map((e) => ({ ...e, placeholder: e.placeholder || e.displayName }));
            return [...x, ...t, ...N]
              .map((t) => {
                let n = t;
                if (t.overridable) {
                  let r = e.inputFields[t.name];
                  r && (n = { ...n, ...r });
                }
                return n;
              })
              .filter((e) => e.render !== !1);
          }, [x, b, N]),
          P = O && D ? { active: C, onClick: () => w((e) => !e) } : null;
        return /*#__PURE__*/ u(Re, {
          ...e,
          isInitializing: k,
          button: A,
          fields: ee,
          defaultValues: _,
          onSubmit: M,
          secondaryButton: j,
          secondaryButtonAction: P,
        });
      }, [])),
      (q = (e) =>
        e
          .split(`_`)
          .map((e, t) => (t === 0 ? e : e.charAt(0).toUpperCase() + e.slice(1)))
          .join(``)),
      (J = {}),
      V.forEach((e, t) => {
        let n = q(e.name);
        J[n] = {
          title: `${e.displayName}`,
          type: I.Object,
          controls: {
            render:
              e.overridable === !0
                ? { title: `Render`, type: I.Boolean, defaultValue: !0 }
                : void 0,
            hidden:
              e.overridable === !0
                ? {
                    title: `Hidden`,
                    type: I.Boolean,
                    defaultValue: !1,
                    hidden: (e) => e.render === !0,
                  }
                : void 0,
            displayName: {
              title: `Display Name`,
              type: I.String,
              defaultValue: e.displayName,
              hidden: (e) => e.render === !0 && e.hidden === !1,
            },
          },
        };
      }),
      (qe = {
        label: R.label,
        input: {
          ...R.input,
          controls: {
            ...R.input.controls,
            icon: {
              type: I.Object,
              title: `Icon`,
              controls: {
                showPasswordVisibilityIcon: {
                  title: `Activated`,
                  type: I.Boolean,
                  defaultValue: !0,
                },
                color: {
                  title: `Color`,
                  type: I.Color,
                  defaultValue: `#000`,
                  hidden: (e) => !e.showPasswordVisibilityIcon,
                },
              },
            },
          },
        },
        button: {
          ...R.button,
          controls: {
            ...R.button.controls,
            label: void 0,
            [U]: { ...R.button.controls.label, defaultValue: Ke },
          },
        },
        displayPasswordFields: { title: `Passwords`, type: I.Boolean, defaultValue: !0 },
        secondaryButton: {
          ...z,
          hidden: (e) => e.displayPasswordFields === !1,
          controls: {
            ...z.controls,
            label: void 0,
            cancelLabel: void 0,
            [W]: z.controls.label,
            [G]: z.controls.cancelLabel,
          },
        },
        gap: R.gap,
        inputFields: { title: `Inputs`, type: I.Object, controls: J },
        link: void 0,
        onSuccess: R.onSuccess,
        onError: R.onError,
      }),
      b(K, { ...qe, ...Fe }),
      (K.defaultProps = { ...Re.defaultProps, ...K.defaultProps }));
  }))();
}
function Y(e) {
  let {
      image: t,
      borderRadius: n,
      iconColor: a,
      iconSize: s,
      border: c,
      backgroundColor: d,
      viewOnly: f,
      style: p,
    } = e,
    [h, g] = o(!1),
    [_, v] = o(!1),
    [y, b] = o(!1),
    [x, S] = o(null),
    { user: C, setUser: w } = De(),
    T = r(() => !C || f === !0, [C, f]),
    E = `https://framerauth.b-cdn.net/pictures/ProfilePic.png`,
    [D, O] = o(E);
  m(() => {
    let e = x || C?.image || t?.src || E;
    O(e);
  }, [C, t, E, x]);
  let k = () => {
      i(() => g(!0));
    },
    A = () => {
      i(() => g(!1));
    },
    j = () => {
      if (T || y) return;
      let e = document.createElement(`input`);
      ((e.type = `file`),
        (e.accept = Ye),
        (e.onchange = async (e) => {
          let t = e.target.files?.[0];
          if (t) {
            if (t.size > Xe) {
              alert(Ze);
              return;
            }
            (b(!0), v(!0));
            let e = URL.createObjectURL(t);
            S(e);
            try {
              let n = new FormData();
              n.append(`file`, t);
              let r = await se(n);
              r.data
                ? (URL.revokeObjectURL(e), S(null), w({ ...C, image: r.data.url }))
                : (console.error(`Upload failed:`, r.error),
                  URL.revokeObjectURL(e),
                  S(null),
                  alert(r.error?.message ?? r.error?.statusText));
            } catch (t) {
              (console.error(`Upload error:`, t), URL.revokeObjectURL(e), S(null));
            } finally {
              (b(!1), setTimeout(() => v(!1), 150));
            }
          }
        }),
        e.click());
    },
    M = {
      ...p,
      width: `100%`,
      height: `100%`,
      borderRadius: n,
      backgroundColor: d,
      position: `relative`,
      overflow: `hidden`,
      cursor: T || y ? `default` : `pointer`,
      ...c,
      backgroundImage: `url(${D})`,
      backgroundSize: `cover`,
      backgroundPosition: `center`,
      display: `flex`,
      alignItems: `center`,
      justifyContent: `center`,
      opacity: _ ? 0.8 : 1,
      filter: y ? `brightness(0.9)` : `brightness(1)`,
    };
  return /*#__PURE__*/ u(`div`, {
    style: M,
    onMouseEnter: T || y ? void 0 : k,
    onMouseLeave: T || y ? void 0 : A,
    onClick: T ? void 0 : j,
    role: T ? `img` : `button`,
    tabIndex: T ? -1 : 0,
    "aria-label": T ? `Profile image` : y ? `Uploading...` : `Upload profile image`,
    children: /*#__PURE__*/ u(`div`, {
      style: {
        position: `absolute`,
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: `rgba(0, 0, 0, 0.5)`,
        display: `flex`,
        alignItems: `center`,
        justifyContent: `center`,
        opacity: (h && !T) || y ? 1 : 0,
        transition: `opacity 0.2s ease`,
        borderRadius: n,
      },
      children: u(
        y
          ? () => {
              let [e, t] = o(0);
              return (
                m(() => {
                  let e = Date.now(),
                    n = () => {
                      let r = Date.now() - e;
                      (t((r / 8) % 360), requestAnimationFrame(n));
                    },
                    r = requestAnimationFrame(n);
                  return () => cancelAnimationFrame(r);
                }, []),
                /*#__PURE__*/ l(`svg`, {
                  width: s,
                  height: s,
                  viewBox: `0 0 24 24`,
                  style: { transform: `rotate(${e}deg)` },
                  children: [
                    /*#__PURE__*/ u(`circle`, {
                      cx: `12`,
                      cy: `12`,
                      r: `10`,
                      fill: `none`,
                      stroke: a,
                      strokeWidth: `2`,
                      opacity: `0.2`,
                    }),
                    /*#__PURE__*/ u(`circle`, {
                      cx: `12`,
                      cy: `12`,
                      r: `10`,
                      fill: `none`,
                      stroke: a,
                      strokeWidth: `2`,
                      strokeDasharray: `15 85`,
                      strokeLinecap: `round`,
                      opacity: `1`,
                    }),
                  ],
                })
              );
            }
          : () =>
              /*#__PURE__*/ l(`svg`, {
                width: s,
                height: s,
                viewBox: `0 0 24 24`,
                fill: `none`,
                stroke: a,
                strokeWidth: `2`,
                children: [
                  /*#__PURE__*/ u(`line`, { x1: `12`, y1: `5`, x2: `12`, y2: `19` }),
                  /*#__PURE__*/ u(`line`, { x1: `5`, y1: `12`, x2: `19`, y2: `12` }),
                ],
              }),
        {}
      ),
    }),
  });
}
var Ye, Xe, Ze;
function Qe() {
  return (Qe = e(() => {
    (f(),
      a(),
      E(),
      he(),
      (Ye = `image/jpeg,image/png,image/webp`),
      (Xe = 4194304),
      (Ze = `Avatar is larger than the 4MB maximum`),
      b(Y, {
        viewOnly: {
          type: I.Boolean,
          title: `View Only`,
          defaultValue: !1,
          enabledTitle: `Yes`,
          disabledTitle: `No`,
        },
        image: { type: I.ResponsiveImage, title: `Placeholder` },
        borderRadius: { type: I.BorderRadius, title: `Radius`, defaultValue: `100px` },
        border: {
          type: I.Border,
          title: `Border`,
          defaultValue: { borderWidth: 2, borderStyle: `solid`, borderColor: `#EEEEEE` },
          optional: !0,
        },
        iconColor: { type: I.Color, title: `Icon`, defaultValue: `#FFFFFF` },
        iconSize: {
          type: I.Number,
          title: `Icon Size`,
          defaultValue: 24,
          min: 12,
          max: 48,
          step: 2,
          unit: `px`,
        },
      }));
  }))();
}
var $e, et, tt, nt, rt, it, X, at, ot, st, ct, lt, ut, Z, Q, dt, ft, pt, mt, $, ht;
function gt() {
  return (gt = e(() => {
    (f(),
      E(),
      y(),
      a(),
      Je(),
      Qe(),
      Le(),
      ve(),
      _e(),
      Ne(),
      Ae(),
      ce(),
      Te(),
      Be(),
      ($e = S(Y)),
      (et = O(T, { nodeId: `I97LLsNoO`, override: Se, scopeId: `wMu38orLk` })),
      (tt = O(T, { nodeId: `e4CxDl4Gj`, override: we, scopeId: `wMu38orLk` })),
      (nt = S(K)),
      (rt = S(L)),
      (it = O(L, { nodeId: `gSno91_PP`, override: xe, scopeId: `wMu38orLk` })),
      (X = x(it, Ce)),
      (at = S(B)),
      (ot = {
        mWZREQrht: `(min-width: 810px) and (max-width: 1199.98px)`,
        syuOnAcd1: `(max-width: 809.98px)`,
        VYeqmm3Rh: `(min-width: 1200px)`,
      }),
      (st = []),
      (ct = `framer-DRXLn`),
      (lt = {
        mWZREQrht: `framer-v-zoxfqn`,
        syuOnAcd1: `framer-v-6klxh2`,
        VYeqmm3Rh: `framer-v-ea11b2`,
      }),
      (ut = (e, t, n) => (e && t ? `position` : n)),
      (Z = (...e) => {
        for (let t of e) if (t && typeof t == `string`) return t;
      }),
      (Q = { Desktop: `VYeqmm3Rh`, Phone: `syuOnAcd1`, Tablet: `mWZREQrht` }),
      (dt = ({ value: e }) =>
        P()
          ? null
          : /*#__PURE__*/ u(`style`, {
              dangerouslySetInnerHTML: { __html: e },
              "data-framer-html-style": ``,
            })),
      (ft = ({ height: e, id: t, width: n, ...r }) => ({
        ...r,
        variant: Q[r.variant] ?? r.variant ?? `VYeqmm3Rh`,
      })),
      (pt = /*#__PURE__*/ d(function (e, n) {
        let i = s(null),
          a = n ?? i;
        p();
        let { activeLocale: o, contentLocale: d, setLocale: f } = oe(),
          m = ee(),
          { style: h, className: y, layoutId: b, variant: x, ...S } = ft(e),
          w = r(() => Ve({}, d), [d]);
        N(w);
        let [E, O] = te(x, ot, !1),
          k = D(ct, Pe, le, Ee, de),
          A = c(ae)?.isLayoutTemplate,
          j = !!c(_)?.transition?.layout,
          P = ut(A, j);
        return (
          ie({}),
          /*#__PURE__*/ u(ae.Provider, {
            value: {
              activeVariantId: E,
              humanReadableVariantMap: Q,
              primaryVariantId: `VYeqmm3Rh`,
              variantClassNames: lt,
            },
            children: /*#__PURE__*/ l(v, {
              id: b ?? `wMu38orLk`,
              children: [
                /*#__PURE__*/ u(dt, { value: `html body { background: none; }` }),
                /*#__PURE__*/ u(g.div, {
                  ...S,
                  className: D(k, `framer-ea11b2`, y),
                  ref: a,
                  style: { ...h },
                  children: /*#__PURE__*/ u(g.main, {
                    className: `framer-14fwsp7`,
                    "data-framer-name": `Main`,
                    layout: P,
                    children: /*#__PURE__*/ l(`section`, {
                      className: `framer-el5hzd`,
                      "data-framer-name": `Hero`,
                      children: [
                        /*#__PURE__*/ l(`div`, {
                          className: `framer-s9guyk`,
                          "data-framer-name": `Container`,
                          children: [
                            /*#__PURE__*/ l(`div`, {
                              className: `framer-1ane7wg`,
                              "data-framer-name": `Headline`,
                              children: [
                                /*#__PURE__*/ u(T, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ u(t, {
                                    children: /*#__PURE__*/ u(`h1`, {
                                      className: `framer-styles-preset-s5fotf`,
                                      "data-styles-preset": `IXvLG8J6p`,
                                      dir: `auto`,
                                      style: {
                                        "--framer-text-alignment": `center`,
                                        "--framer-text-color": `var(--token-1ef9e3a0-a7df-44ca-bec3-2c6070b20405)`,
                                      },
                                      children: `Account`,
                                    }),
                                  }),
                                  className: `framer-uzg6bs`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                                /*#__PURE__*/ u(T, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ u(t, {
                                    children: /*#__PURE__*/ u(`p`, {
                                      className: `framer-styles-preset-1jyfdru`,
                                      "data-styles-preset": `nBG6kvhVn`,
                                      dir: `auto`,
                                      style: {
                                        "--framer-text-alignment": `center`,
                                        "--framer-text-color": `var(--token-7a4abf4f-f022-4317-96d1-4d64f8c7d124)`,
                                      },
                                      children: `Manage your profile and account settings.`,
                                    }),
                                  }),
                                  className: `framer-1b0onx1`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                              ],
                            }),
                            /*#__PURE__*/ l(`div`, {
                              className: `framer-15z1biq`,
                              "data-border": !0,
                              "data-framer-name": `Profile Card`,
                              children: [
                                /*#__PURE__*/ u(F, {
                                  children: /*#__PURE__*/ u(M, {
                                    className: `framer-xtgj7n-container`,
                                    isAuthoredByUser: !0,
                                    isModuleExternal: !0,
                                    nodeId: `R8ryCvuib`,
                                    scopeId: `wMu38orLk`,
                                    children: /*#__PURE__*/ u(Y, {
                                      border: {
                                        borderColor: `rgb(238, 238, 238)`,
                                        borderStyle: `solid`,
                                        borderWidth: 2,
                                      },
                                      borderRadius: `100px`,
                                      height: `100%`,
                                      iconColor: `rgb(255, 255, 255)`,
                                      iconSize: 24,
                                      id: `R8ryCvuib`,
                                      layoutId: `R8ryCvuib`,
                                      style: { height: `100%`, width: `100%` },
                                      viewOnly: !1,
                                      width: `100%`,
                                    }),
                                  }),
                                }),
                                /*#__PURE__*/ l(`div`, {
                                  className: `framer-m8dbn8`,
                                  "data-framer-name": `Identity`,
                                  children: [
                                    /*#__PURE__*/ u(et, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ u(t, {
                                        children: /*#__PURE__*/ u(`h4`, {
                                          className: `framer-styles-preset-19n25u9`,
                                          "data-styles-preset": `qtCKPWAzU`,
                                          dir: `auto`,
                                          style: {
                                            "--framer-text-alignment": `center`,
                                            "--framer-text-color": `var(--token-1ef9e3a0-a7df-44ca-bec3-2c6070b20405)`,
                                          },
                                          children: `Name`,
                                        }),
                                      }),
                                      className: `framer-i19gh8`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                    /*#__PURE__*/ u(tt, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ u(t, {
                                        children: /*#__PURE__*/ u(`p`, {
                                          className: `framer-styles-preset-o2x06q`,
                                          "data-styles-preset": `pWARBbc57`,
                                          dir: `auto`,
                                          style: {
                                            "--framer-text-alignment": `center`,
                                            "--framer-text-color": `var(--token-7a4abf4f-f022-4317-96d1-4d64f8c7d124)`,
                                          },
                                          children: `Email`,
                                        }),
                                      }),
                                      className: `framer-1xx8aj9`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                  ],
                                }),
                                /*#__PURE__*/ u(F, {
                                  children: /*#__PURE__*/ u(M, {
                                    className: `framer-1h8e45m-container`,
                                    isAuthoredByUser: !0,
                                    isModuleExternal: !0,
                                    nodeId: `IfG5sIjuD`,
                                    scopeId: `wMu38orLk`,
                                    children: /*#__PURE__*/ u(K, {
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
                                        member_profile_button_label: `Save Changes`,
                                        shouldAppear: !0,
                                      },
                                      displayPasswordFields: !0,
                                      gap: 16,
                                      height: `100%`,
                                      id: `IfG5sIjuD`,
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
                                        icon: {
                                          color: `rgb(0, 0, 0)`,
                                          showPasswordVisibilityIcon: !0,
                                        },
                                        padding: `16px`,
                                        placeholderColor: `rgb(198, 198, 198)`,
                                        shadowObject: ``,
                                      },
                                      inputFields: {
                                        email: { displayName: `Email` },
                                        name: { displayName: `Name` },
                                      },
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
                                      layoutId: `IfG5sIjuD`,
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
                                      secondaryButton: {
                                        borderObject: {
                                          borderColor: `rgba(200, 200, 200, 0.5)`,
                                          borderStyle: `solid`,
                                          borderWidth: 1,
                                        },
                                        borderRadius: `12px`,
                                        buttonFont: {
                                          fontFamily: `"Onest", "Onest Placeholder", sans-serif`,
                                          fontSize: `16px`,
                                          fontStyle: `normal`,
                                          fontWeight: 500,
                                          letterSpacing: `0em`,
                                          lineHeight: `1em`,
                                        },
                                        buttonPadding: `15px`,
                                        buttonShadow: ``,
                                        color: `var(--token-cecf886f-35d1-4207-a045-acf7164ed7a9, rgb(255, 255, 255))`,
                                        fill: `var(--token-c90aa6a2-c2b4-49b3-97eb-b953018ec8ab, rgba(255, 255, 255, 0.5))`,
                                        member_profile_secondary_button_cancel_label: `Cancel`,
                                        member_profile_secondary_button_label: `Change Password`,
                                      },
                                      style: { width: `100%` },
                                      width: `100%`,
                                    }),
                                  }),
                                }),
                                /*#__PURE__*/ u(F, {
                                  height: 44,
                                  y: (m?.y || 0) + 784.4,
                                  children: /*#__PURE__*/ u(M, {
                                    className: `framer-4ebyz3-container`,
                                    nodeId: `gSno91_PP`,
                                    rendersWithMotion: !0,
                                    scopeId: `wMu38orLk`,
                                    children: /*#__PURE__*/ u(C, {
                                      breakpoint: E,
                                      overrides: { syuOnAcd1: { variant: Z(`A0duPvBGZ`) } },
                                      children: /*#__PURE__*/ u(X, {
                                        El9F8HrxX: !1,
                                        height: `100%`,
                                        id: `gSno91_PP`,
                                        jMQ3m6yRn: `Sign Out`,
                                        layoutId: `gSno91_PP`,
                                        style: { height: `100%` },
                                        variant: Z(`PQ0WKckqL`),
                                        width: `100%`,
                                      }),
                                    }),
                                  }),
                                }),
                              ],
                            }),
                          ],
                        }),
                        /*#__PURE__*/ u(C, {
                          breakpoint: E,
                          overrides: {
                            mWZREQrht: { width: `calc(${m?.width || `100vw`} - 48px)` },
                            syuOnAcd1: { width: `calc(${m?.width || `100vw`} - 48px)` },
                          },
                          children: /*#__PURE__*/ u(F, {
                            height: 24,
                            width: `calc(${m?.width || `100vw`} - 80px)`,
                            y: (m?.y || 0) + 908.4,
                            children: /*#__PURE__*/ u(M, {
                              className: `framer-r122md-container`,
                              nodeId: `Rj_C7zEr9`,
                              scopeId: `wMu38orLk`,
                              children: /*#__PURE__*/ u(B, {
                                height: `100%`,
                                id: `Rj_C7zEr9`,
                                layoutId: `Rj_C7zEr9`,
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
                /*#__PURE__*/ u(`div`, { id: `overlay` }),
              ],
            }),
          })
        );
      })),
      (mt = [
        `.framer-DRXLn.framer-1xstx8y, .framer-DRXLn .framer-1xstx8y { display: block; }`,
        `.framer-DRXLn.framer-ea11b2 { align-content: center; align-items: center; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 1200px; }`,
        `.framer-DRXLn .framer-14fwsp7 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-DRXLn .framer-el5hzd { align-content: center; align-items: center; background-color: var(--token-16f611a0-10c0-49b1-98b2-1a599986ff2e); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 40px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 150px 40px 96px 40px; position: relative; width: 100%; }`,
        `.framer-DRXLn .framer-s9guyk { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 40px; height: min-content; justify-content: center; max-width: 480px; padding: 0px; position: relative; width: 100%; }`,
        `.framer-DRXLn .framer-1ane7wg { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 16px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-DRXLn .framer-uzg6bs, .framer-DRXLn .framer-i19gh8, .framer-DRXLn .framer-1xx8aj9 { flex: none; height: auto; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-DRXLn .framer-1b0onx1 { --framer-text-wrap-override: balance; flex: none; height: auto; max-width: 360px; position: relative; width: 100%; }`,
        `.framer-DRXLn .framer-15z1biq { --border-bottom-width: 1px; --border-color: var(--token-891636ab-fba1-4e2b-b7de-942af9e88b66); --border-left-width: 1px; --border-right-width: 1px; --border-style: solid; --border-top-width: 1px; align-content: center; align-items: center; background-color: var(--token-8c339a8e-efec-400b-a87f-40a292101076); border-bottom-left-radius: 16px; border-bottom-right-radius: 16px; border-top-left-radius: 16px; border-top-right-radius: 16px; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 20px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 40px 32px 40px 32px; position: relative; width: 100%; will-change: var(--framer-will-change-override, transform); }`,
        `.framer-DRXLn .framer-xtgj7n-container { aspect-ratio: 1 / 1; flex: none; height: auto; position: relative; width: 88px; }`,
        `.framer-DRXLn .framer-m8dbn8 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 12px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-DRXLn .framer-1h8e45m-container, .framer-DRXLn .framer-r122md-container { flex: none; height: auto; position: relative; width: 100%; }`,
        `.framer-DRXLn .framer-4ebyz3-container { flex: none; height: 44px; position: relative; width: auto; }`,
        ...Me,
        ...ue,
        ...ye,
        ...fe,
        `.framer-DRXLn[data-border="true"]::after, .framer-DRXLn [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; corner-shape: inherit; pointer-events: none; }`,
        `@media (min-width: 810px) and (max-width: 1199.98px) { .framer-DRXLn.framer-ea11b2 { width: 810px; } .framer-DRXLn .framer-el5hzd { padding: 150px 24px 96px 24px; }}`,
        `@media (max-width: 809.98px) { .framer-DRXLn.framer-ea11b2 { width: 390px; } .framer-DRXLn .framer-el5hzd { padding: 150px 24px 96px 24px; }}`,
      ]),
      ($ = w(pt, mt, `framer-DRXLn`)),
      ($.displayName = `Account`),
      ($.defaultProps = { height: 1373, width: 1200 }),
      re(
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
          ...$e,
          ...nt,
          ...rt,
          ...at,
          ...j(je),
          ...j(me),
          ...j(be),
          ...j(pe),
        ],
        { supportsExplicitInterCodegen: !0 }
      ),
      ($.loader = { load: (e, t) => ne([() => k(L, {}, t), () => k(B, {}, t)], t) }),
      (ht = {
        exports: {
          Props: { type: `tsType`, annotations: { framerContractVersion: `1` } },
          queryParamNames: { type: `variable`, annotations: { framerContractVersion: `1` } },
          default: {
            type: `reactComponent`,
            name: `FramerwMu38orLk`,
            slots: [],
            annotations: {
              framerResponsiveScreen: `true`,
              framerAutoSizeImages: `true`,
              framerContractVersion: `1`,
              framerDisplayContentsDiv: `false`,
              framerIntrinsicHeight: `1373`,
              framerImmutableVariables: `true`,
              framerLayoutTemplateFlowEffect: `true`,
              framerScrollSections: `false`,
              framerComponentViewportWidth: `true`,
              framerIntrinsicWidth: `1200`,
              framerCanvasComponentVariantDetails: `{"propertyName":"variant","data":{"default":{"layout":["fixed","auto"]},"mWZREQrht":{"layout":["fixed","auto"]},"syuOnAcd1":{"layout":["fixed","auto"]}}}`,
              framerAcceptsLayoutTemplate: `true`,
              framerColorSyntax: `true`,
            },
          },
          __FramerMetadata__: { type: `variable` },
        },
      }));
  }))();
}
gt();
export { ht as __FramerMetadata__, $ as default, st as queryParamNames };
//# sourceMappingURL=Fj0Io6MqP090hSXVgNxgUzsm3i-kwFTAPHxq2dfU7P4.Cw5QMEZq.mjs.map
