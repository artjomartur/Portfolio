import { t as e } from "./rolldown-runtime.Bi-D_2cA.mjs";
import {
  C as t,
  D as n,
  E as r,
  F as i,
  I as a,
  L as o,
  M as s,
  P as c,
  T as l,
  _ as ee,
  b as u,
  c as te,
  d as ne,
  j as re,
  k as ie,
  l as d,
  m as ae,
  o as f,
  p,
  s as m,
  w as oe,
  y as h,
  z as g,
} from "./react.BF5K0J5z.mjs";
import {
  C as _,
  I as se,
  K as ce,
  V as le,
  a as ue,
  g as de,
  r as fe,
  t as pe,
  z as me,
} from "./motion.Cn2ykAj0.mjs";
import {
  A as v,
  B as y,
  C as b,
  Ct as x,
  D as S,
  Dt as C,
  E as w,
  H as T,
  J as E,
  M as D,
  P as O,
  Pt as he,
  S as k,
  St as ge,
  T as _e,
  Tt as A,
  V as j,
  a as M,
  at as N,
  bt as ve,
  dt as ye,
  gt as P,
  h as F,
  ht as be,
  i as I,
  it as xe,
  jt as Se,
  k as Ce,
  kt as we,
  mt as Te,
  n as Ee,
  o as L,
  p as De,
  r as Oe,
  t as ke,
  tt as R,
  v as Ae,
  w as je,
  wt as Me,
  yt as Ne,
} from "./framer.Dcw9ntq7.mjs";
import {
  D as Pe,
  E as Fe,
  F as Ie,
  I as Le,
  L as Re,
  M as ze,
  N as Be,
  P as Ve,
  R as He,
  a as Ue,
  d as We,
  f as Ge,
  p as Ke,
  r as qe,
  u as Je,
  z as Ye,
} from "./toplevel-deps.D1h51CO2.mjs";
import {
  A as Xe,
  D as Ze,
  O as Qe,
  S as $e,
  a as et,
  b as tt,
  c as nt,
  d as rt,
  f as it,
  g as at,
  h as ot,
  i as st,
  k as ct,
  l as lt,
  m as ut,
  n as dt,
  o as ft,
  p as pt,
  r as mt,
  s as ht,
  t as gt,
  u as _t,
  x as vt,
  y as yt,
} from "./V4a6qjpM2.BoRc-qDg.mjs";
import { i as bt, n as xt, r as St, t as Ct } from "./cHgOnkB6N.oljun3PI.mjs";
import { a as wt, i as Tt, o as Et, r as Dt } from "./shared-lib.DDY_8GA2.mjs";
import { n as Ot, r as kt } from "./augiA20Il.Dz8aEB_u.mjs";
var At, jt, Mt, Nt, Pt, Ft, It;
function Lt() {
  return (Lt = e(() => {
    (m(),
      E(),
      l(),
      (At = `var(--framer-icon-mask)`),
      (jt = /*#__PURE__*/ p(function (e, t) {
        return /*#__PURE__*/ f(`svg`, { ...e, ref: t, children: e.children });
      })),
      (Mt = _.create(jt)),
      (Nt = /*#__PURE__*/ p((e, t) => {
        let { animated: n, layoutId: r, children: i, ...a } = e;
        return n
          ? /*#__PURE__*/ f(Mt, { ...a, layoutId: r, ref: t, children: i })
          : /*#__PURE__*/ f(`svg`, { ...a, ref: t, children: i });
      })),
      (Pt = `<svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M 20 9 L 10 14 L 0 9 M 20 13 L 10 18 L 0 13 M 0 5 L 10 0 L 20 5 L 10 10 Z" fill="transparent" height="18px" id="TkfZkaC1V" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--1ww558a, 2)" stroke="var(--4rxgx6, black)" transform="translate(2 3)" width="20px"/></svg>`),
      (Ft = ({ color: e, height: t, id: n, width: r, width1: i, ...a }) => ({
        ...a,
        CRY1Fpez4: e ?? a.CRY1Fpez4 ?? `rgb(0, 0, 0)`,
        vet7gqNu_: i ?? a.vet7gqNu_ ?? 2,
      })),
      (It = C(
        /* @__PURE__ */ p(function (e, t) {
          let {
              style: n,
              className: r,
              layoutId: i,
              variant: a,
              CRY1Fpez4: o,
              vet7gqNu_: s,
              ...c
            } = Ft(e),
            l = A(`969614908`, Pt);
          return /*#__PURE__*/ f(Nt, {
            ...c,
            className: D(`framer-ROvqC`, r),
            layoutId: i,
            ref: t,
            role: `presentation`,
            style: { "--1ww558a": s, "--4rxgx6": o, ...n },
            viewBox: `0 0 24 24`,
            children: /*#__PURE__*/ f(`use`, { href: l }),
          });
        }),
        [
          `.framer-ROvqC { -webkit-mask: ${At}; aspect-ratio: 1; display: block; mask: ${At}; width: 24px; }`,
        ],
        `framer-ROvqC`
      )),
      (It.displayName = `Layers Stack`),
      v(It, {
        CRY1Fpez4: { defaultValue: `rgb(0, 0, 0)`, hidden: !1, title: `Color`, type: L.Color },
        vet7gqNu_: {
          defaultValue: 2,
          displayStepper: !0,
          hidden: !1,
          max: 4,
          min: 1,
          title: `Width`,
          type: L.Number,
        },
      }));
  }))();
}
var Rt, zt;
function Bt() {
  return (Bt = e(() => {
    ((Rt = (e) => e), (zt = (e) => typeof e == `function`));
  }))();
}
function Vt() {
  return (Vt = e(() => {
    Bt();
  }))();
}
function Ht() {
  return (Ht = e(() => {
    (Bt(), Vt());
  }))();
}
var Ut;
function Wt() {
  return (Wt = e(() => {
    ((Ut = {}),
      Object.defineProperty(Ut, "__esModule", { value: !0 }),
      (Ut.warning = function () {}),
      (Ut.invariant = function () {}),
      Ut.__esModule,
      Ut.warning,
      Ut.invariant);
  }))();
}
function Gt() {
  return (Gt = e(() => {}))();
}
function Kt(e, t) {
  var n = {};
  for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
  if (e != null && typeof Object.getOwnPropertySymbols == `function`) {
    var i = 0;
    for (r = Object.getOwnPropertySymbols(e); i < r.length; i++)
      t.indexOf(r[i]) < 0 &&
        Object.prototype.propertyIsEnumerable.call(e, r[i]) &&
        (n[r[i]] = e[r[i]]);
  }
  return n;
}
function qt() {
  return (qt = e(() => {}))();
}
function Jt() {
  return (Jt = e(() => {
    Bt();
  }))();
}
function Yt(e, t) {
  return (
    typeof e == `string`
      ? t
        ? (t[e] ?? (t[e] = document.querySelectorAll(e)), (e = t[e]))
        : (e = document.querySelectorAll(e))
      : e instanceof Element && (e = [e]),
    Array.from(e || [])
  );
}
function Xt(e, t, { root: n, margin: r, amount: i = `any` } = {}) {
  if (typeof IntersectionObserver > `u`) return () => {};
  let a = Yt(e),
    o = /* @__PURE__ */ new WeakMap(),
    s = new IntersectionObserver(
      (e) => {
        e.forEach((e) => {
          let n = o.get(e.target);
          if (e.isIntersecting !== !!n) {
            if (e.isIntersecting) {
              let n = t(e);
              zt(n) ? o.set(e.target, n) : s.unobserve(e.target);
            } else n && (n(e), o.delete(e.target));
          }
        });
      },
      { root: n, rootMargin: r, threshold: typeof i == `number` ? i : yn[i] }
    );
  return (a.forEach((e) => s.observe(e)), () => s.disconnect());
}
function Zt(e, t) {
  if (t) {
    let { inlineSize: e, blockSize: n } = t[0];
    return { width: e, height: n };
  }
  return e instanceof SVGElement && `getBBox` in e
    ? e.getBBox()
    : { width: e.offsetWidth, height: e.offsetHeight };
}
function Qt({ target: e, contentRect: t, borderBoxSize: n }) {
  var r;
  (r = bn.get(e)) == null ||
    r.forEach((r) => {
      r({
        target: e,
        contentSize: t,
        get size() {
          return Zt(e, n);
        },
      });
    });
}
function $t(e) {
  e.forEach(Qt);
}
function en() {
  typeof ResizeObserver < `u` && (xn = new ResizeObserver($t));
}
function tn(e, t) {
  xn || en();
  let n = Yt(e);
  return (
    n.forEach((e) => {
      let n = bn.get(e);
      (n || ((n = /* @__PURE__ */ new Set()), bn.set(e, n)), n.add(t), xn?.observe(e));
    }),
    () => {
      n.forEach((e) => {
        let n = bn.get(e);
        (n?.delete(t), (n != null && n.size) || xn == null || xn.unobserve(e));
      });
    }
  );
}
function nn() {
  ((Cn = () => {
    let e = { width: g.innerWidth, height: g.innerHeight },
      t = { target: g, size: e, contentSize: e };
    Sn.forEach((e) => e(t));
  }),
    g.addEventListener(`resize`, Cn));
}
function rn(e) {
  return (
    Sn.add(e),
    Cn || nn(),
    () => {
      (Sn.delete(e), !Sn.size && Cn && (Cn = void 0));
    }
  );
}
function an(e, t) {
  return zt(e) ? rn(e) : tn(e, t);
}
function on(e, t, n) {
  e.dispatchEvent(new CustomEvent(t, { detail: { originalEvent: n } }));
}
function sn(e, t, n) {
  e.dispatchEvent(new CustomEvent(t, { detail: { originalEntry: n } }));
}
var cn, ln, un, dn, fn, pn, mn, hn, gn, _n, vn, yn, bn, xn, Sn, Cn, wn, Tn, En;
function Dn() {
  return (Dn = e(() => {
    (o(),
      Ht(),
      Wt(),
      Gt(),
      Bt(),
      qt(),
      Jt(),
      (cn = [``, `X`, `Y`, `Z`]),
      (ln = [`translate`, `scale`, `rotate`, `skew`]),
      (un = { syntax: `<angle>`, initialValue: `0deg`, toDefaultUnit: (e) => e + `deg` }),
      (dn = {
        translate: {
          syntax: `<length-percentage>`,
          initialValue: `0px`,
          toDefaultUnit: (e) => e + `px`,
        },
        rotate: un,
        scale: { syntax: `<number>`, initialValue: 1, toDefaultUnit: Rt },
        skew: un,
      }),
      (fn = /* @__PURE__ */ new Map()),
      (pn = (e) => `--motion-${e}`),
      (mn = [`x`, `y`, `z`]),
      ln.forEach((e) => {
        cn.forEach((t) => {
          (mn.push(e + t), fn.set(pn(e + t), dn[e]));
        });
      }),
      new Set(mn),
      (hn = (e, t) => document.createElement(`div`).animate(e, t)),
      (gn = {
        cssRegisterProperty: () =>
          typeof CSS < `u` && Object.hasOwnProperty.call(CSS, `registerProperty`),
        waapi: () => Object.hasOwnProperty.call(Element.prototype, `animate`),
        partialKeyframes: () => {
          try {
            hn({ opacity: [1] });
          } catch {
            return !1;
          }
          return !0;
        },
        finished: () => !!hn({ opacity: [0, 1] }, { duration: 0.001 }).finished,
        linearEasing: () => {
          try {
            hn({ opacity: 0 }, { easing: `linear(0, 1)` });
          } catch {
            return !1;
          }
          return !0;
        },
      }),
      (_n = {}),
      (vn = {}));
    for (let e in gn) vn[e] = () => (_n[e] === void 0 && (_n[e] = gn[e]()), _n[e]);
    ((yn = { any: 0, all: 1 }),
      (bn = /* @__PURE__ */ new WeakMap()),
      (Sn = /* @__PURE__ */ new Set()),
      (wn = {
        isActive: (e) => !!e.inView,
        subscribe: (e, { enable: t, disable: n }, { inViewOptions: r = {} }) => {
          let { once: i } = r;
          return Xt(
            e,
            (r) => {
              if ((t(), sn(e, `viewenter`, r), !i))
                return (t) => {
                  (n(), sn(e, `viewleave`, t));
                };
            },
            Kt(r, [`once`])
          );
        },
      }),
      (Tn = (e, t, n) => (r) => {
        (!r.pointerType || r.pointerType === `mouse`) && (n(), on(e, t, r));
      }),
      (En = {
        inView: wn,
        hover: {
          isActive: (e) => !!e.hover,
          subscribe: (e, { enable: t, disable: n }) => {
            let r = Tn(e, `hoverstart`, t),
              i = Tn(e, `hoverend`, n);
            return (
              e.addEventListener(`pointerenter`, r),
              e.addEventListener(`pointerleave`, i),
              () => {
                (e.removeEventListener(`pointerenter`, r),
                  e.removeEventListener(`pointerleave`, i));
              }
            );
          },
        },
        press: {
          isActive: (e) => !!e.press,
          subscribe: (e, { enable: t, disable: n }) => {
            let r = (t) => {
                (n(), on(e, `pressend`, t), g.removeEventListener(`pointerup`, r));
              },
              i = (n) => {
                (t(), on(e, `pressstart`, n), g.addEventListener(`pointerup`, r));
              };
            return (
              e.addEventListener(`pointerdown`, i),
              () => {
                (e.removeEventListener(`pointerdown`, i), g.removeEventListener(`pointerup`, r));
              }
            );
          },
        },
      }),
      [...Object.keys(En)]);
  }))();
}
function On(e) {
  let {
      slots: t = [],
      gap: i,
      padding: o,
      paddingPerSide: l,
      paddingTop: te,
      paddingRight: ne,
      paddingBottom: re,
      paddingLeft: ae,
      speed: p,
      hoverFactor: m,
      direction: oe,
      alignment: g,
      sizingOptions: ue,
      fadeOptions: pe,
      style: v,
    } = e,
    { fadeContent: y, overflow: b, fadeWidth: x, fadeInset: S, fadeAlpha: C } = pe,
    { widthType: w, heightType: T } = ue,
    E = l ? `${te}px ${ne}px ${re}px ${ae}px` : `${o}px`,
    D = he.current(),
    O = D === he.canvas || D === he.export,
    k = kn(),
    ge = t.filter(Boolean),
    _e = r.count(ge),
    A = _e > 0,
    j = me(0),
    M = An(oe === !0 ? `left` : oe, k),
    N = M === `left` || M === `right`,
    ve = Mn[M];
  ce(j, ve);
  let ye = u(null),
    P = s(() => [{ current: null }, { current: null }], []),
    [F, be] = ee({ parent: null, children: null }),
    I = null,
    xe = [],
    Se = 0,
    Ce = 0;
  (O && ((Se = _e ? Math.floor(10 / _e) : 0), (Ce = 1)),
    !O &&
      A &&
      F.parent &&
      ((Se = Math.round((F.parent / F.children) * 2) + 1), (Se = Math.min(Se, jn)), (Ce = 1)));
  let we = ie(() => {
      if (A && ye.current) {
        let e = N ? ye.current.offsetWidth : ye.current.offsetHeight,
          t = P[0].current ? (N ? P[0].current.offsetLeft : P[0].current.offsetTop) : 0,
          n =
            (P[1].current
              ? N
                ? P[1].current.offsetLeft + P[1].current.offsetWidth
                : P[1].current.offsetTop + P[1].current.offsetHeight
              : 0) -
            t +
            i;
        c(() => {
          be({ parent: e, children: n });
        });
      }
    }, []),
    Te = O ? { contentVisibility: `auto` } : {};
  if (A) {
    if (!O) {
      let e = u(!0);
      n(
        () => (
          de.read(we, !1, !0),
          an(ye.current, ({ contentSize: t }) => {
            (!e.current && (t.width || t.height) && de.read(we, !1, !0), (e.current = !1));
          })
        ),
        []
      );
    }
    I = r.map(ge, (e, t) => {
      let n;
      (t === 0 && (n = P[k === `rtl` && N ? 1 : 0]),
        t === ge.length - 1 && (n = P[k === `rtl` && N ? 0 : 1]));
      let r = { width: w ? e.props?.width : `100%`, height: T ? e.props?.height : `100%` };
      return /*#__PURE__*/ f(fe, {
        inherit: `id`,
        children: /*#__PURE__*/ f(Nn, {
          ref: n,
          style: r,
          children: /*#__PURE__*/ a(
            e,
            {
              style: { ...e.props?.style, ...r, flexShrink: 0, ...Te },
              layoutId: e.props.layoutId ? e.props.layoutId + `-original-` + t : void 0,
            },
            e.props?.children
          ),
        }),
      });
    });
  }
  let Ee = O ? !0 : se(ye);
  if (!O)
    for (let e = 0; e < Se; e++)
      xe = xe.concat(
        r.map(ge, (t, n) => {
          let r = {
            width: w ? t.props?.width : `100%`,
            height: T ? t.props?.height : `100%`,
            willChange: Ee ? `transform` : void 0,
          };
          return /*#__PURE__*/ f(
            fe,
            {
              inherit: `id`,
              children: /*#__PURE__*/ f(
                Nn,
                {
                  style: r,
                  children: /*#__PURE__*/ a(
                    t,
                    {
                      key: e + ` ` + n,
                      style: {
                        ...t.props?.style,
                        width: w ? t.props?.width : `100%`,
                        height: T ? t.props?.height : `100%`,
                        flexShrink: 0,
                        ...Te,
                      },
                      layoutId: t.props.layoutId ? t.props.layoutId + `-dupe-` + e : void 0,
                    },
                    t.props?.children
                  ),
                },
                e + `li` + n
              ),
            },
            e + `lg` + n
          );
        })
      );
  let L = F.children + F.children * Math.round(F.parent / F.children);
  (u(null), u(null), u(0));
  let De = u(!1),
    Oe = le(),
    ke = u(null),
    R = u(null);
  if (!O) {
    h(() => {
      if (!Oe && L && p)
        return (
          (R.current = ke.current.animate(
            { transform: [ve(0), ve(L)] },
            {
              duration: (Math.abs(L) / p) * 1e3,
              iterations: 1 / 0,
              iterationStart: +(k === `rtl`),
              easing: `linear`,
            }
          )),
          () => R.current.cancel()
        );
    }, [m, L, p, k]);
    let e = ie(() => {
      if (!R.current) return;
      let e = document.hidden;
      Ee && !e && R.current.playState === `paused`
        ? R.current.play()
        : (!Ee || e) && R.current.playState === `running` && R.current.pause();
    }, [Ee]);
    (h(() => {
      e();
    }, [Ee, m, L, p]),
      h(
        () => (
          document.addEventListener(`visibilitychange`, e),
          () => {
            document.removeEventListener(`visibilitychange`, e);
          }
        ),
        [e]
      ));
  }
  let Ae = N ? `to right` : `to bottom`,
    je = x / 2,
    Me = 100 - x / 2,
    Ne = `linear-gradient(${Ae}, rgba(0, 0, 0, ${C}) ${zn(S, 0, je)}%, rgba(0, 0, 0, 1) ${je}%, rgba(0, 0, 0, 1) ${Me}%, rgba(0, 0, 0, ${C}) ${100 - S}%)`;
  return A
    ? /*#__PURE__*/ f(`section`, {
        style: {
          ...Pn,
          opacity: Ce,
          WebkitMaskImage: y ? Ne : void 0,
          maskImage: y ? Ne : void 0,
          overflow: b ? `visible` : `hidden`,
          padding: E,
        },
        ref: ye,
        children: /*#__PURE__*/ d(_.ul, {
          ref: ke,
          style: {
            ...Pn,
            gap: i,
            top: oe === `bottom` && Bn(L) ? -L : void 0,
            left: oe === `right` && Bn(L) ? L * (k === `rtl` ? 1 : -1) : void 0,
            placeItems: g,
            position: `relative`,
            flexDirection: N ? `row` : `column`,
            ...v,
            willChange: O || !Ee ? `auto` : `transform`,
            transform: ve(0),
          },
          onMouseEnter: () => {
            ((De.current = !0), R.current && (R.current.playbackRate = m));
          },
          onMouseLeave: () => {
            ((De.current = !1), R.current && (R.current.playbackRate = 1));
          },
          children: [I, xe],
        }),
      })
    : /*#__PURE__*/ d(`section`, {
        style: Fn,
        children: [
          /*#__PURE__*/ f(`div`, { style: In, children: `✨` }),
          /*#__PURE__*/ f(`p`, { style: Ln, children: `Connect to Content` }),
          /*#__PURE__*/ f(`p`, {
            style: Rn,
            children: `Add layers or components to infinitely loop on your page.`,
          }),
        ],
      });
}
function kn() {
  return !g || !g.document || !g.document.documentElement
    ? `ltr`
    : g.document.documentElement.dir === `rtl`
      ? `rtl`
      : `ltr`;
}
function An(e, t) {
  return t === `rtl` ? (e === `left` ? `right` : e === `right` ? `left` : e) : e;
}
var jn, Mn, Nn, Pn, Fn, In, Ln, Rn, zn, Bn;
function Vn() {
  return (Vn = e(() => {
    (o(),
      m(),
      l(),
      E(),
      pe(),
      Dn(),
      (jn = 100),
      (Mn = {
        left: (e) => `translateX(-${e}px)`,
        right: (e) => `translateX(${e}px)`,
        top: (e) => `translateY(-${e}px)`,
        bottom: (e) => `translateY(${e}px)`,
      }),
      (Nn = /*#__PURE__*/ p(({ children: e, ...n }, r) => {
        let i = u(),
          a = se(i);
        return (
          t(r, () => i.current),
          h(() => {
            let e = i.current;
            e &&
              (a
                ? e.querySelectorAll(`button,a`).forEach((e) => {
                    let t = e.dataset.origTabIndex;
                    t ? (e.tabIndex = t) : e.removeAttribute(`tabIndex`);
                  })
                : e.querySelectorAll(`button,a`).forEach((e) => {
                    let t = e.getAttribute(`tabIndex`);
                    (t && (e.dataset.origTabIndex = t), (e.tabIndex = -1));
                  }));
          }, [a]),
          /*#__PURE__*/ f(`li`, { ...n, "aria-hidden": !a, ref: i, children: e })
        );
      })),
      (On.defaultProps = {
        gap: 10,
        padding: 10,
        sizingOptions: { widthType: !0, heightType: !0 },
        fadeOptions: { fadeContent: !0, overflow: !1, fadeWidth: 25, fadeAlpha: 0, fadeInset: 0 },
        direction: !0,
      }),
      v(On, {
        slots: { type: L.Array, title: `Children`, control: { type: L.ComponentInstance } },
        speed: {
          type: L.Number,
          title: `Speed`,
          min: 0,
          max: 1e3,
          defaultValue: 100,
          unit: `%`,
          displayStepper: !0,
          step: 5,
        },
        direction: {
          type: L.Enum,
          title: `Direction`,
          options: [`left`, `right`, `top`, `bottom`],
          optionIcons: [`direction-left`, `direction-right`, `direction-up`, `direction-down`],
          optionTitles: [`Left`, `Right`, `Top`, `Bottom`],
          defaultValue: `left`,
          displaySegmentedControl: !0,
        },
        alignment: {
          type: L.Enum,
          title: `Align`,
          options: [`flex-start`, `center`, `flex-end`],
          optionIcons: {
            direction: {
              right: [`align-top`, `align-middle`, `align-bottom`],
              left: [`align-top`, `align-middle`, `align-bottom`],
              top: [`align-left`, `align-center`, `align-right`],
              bottom: [`align-left`, `align-center`, `align-right`],
            },
          },
          defaultValue: `center`,
          displaySegmentedControl: !0,
        },
        gap: { type: L.Number, title: `Gap` },
        padding: {
          title: `Padding`,
          type: L.FusedNumber,
          toggleKey: `paddingPerSide`,
          toggleTitles: [`Padding`, `Padding per side`],
          valueKeys: [`paddingTop`, `paddingRight`, `paddingBottom`, `paddingLeft`],
          valueLabels: [`T`, `R`, `B`, `L`],
          min: 0,
        },
        sizingOptions: {
          type: L.Object,
          title: `Sizing`,
          controls: {
            widthType: {
              type: L.Boolean,
              title: `Width`,
              enabledTitle: `Auto`,
              disabledTitle: `Stretch`,
              defaultValue: !0,
            },
            heightType: {
              type: L.Boolean,
              title: `Height`,
              enabledTitle: `Auto`,
              disabledTitle: `Stretch`,
              defaultValue: !0,
            },
          },
        },
        fadeOptions: {
          type: L.Object,
          title: `Clipping`,
          controls: {
            fadeContent: { type: L.Boolean, title: `Fade`, defaultValue: !0 },
            overflow: {
              type: L.Boolean,
              title: `Overflow`,
              enabledTitle: `Show`,
              disabledTitle: `Hide`,
              defaultValue: !1,
              hidden(e) {
                return e.fadeContent === !0;
              },
            },
            fadeWidth: {
              type: L.Number,
              title: `Width`,
              defaultValue: 25,
              min: 0,
              max: 100,
              unit: `%`,
              hidden(e) {
                return e.fadeContent === !1;
              },
            },
            fadeInset: {
              type: L.Number,
              title: `Inset`,
              defaultValue: 0,
              min: 0,
              max: 100,
              unit: `%`,
              hidden(e) {
                return e.fadeContent === !1;
              },
            },
            fadeAlpha: {
              type: L.Number,
              title: `Opacity`,
              defaultValue: 0,
              min: 0,
              max: 1,
              step: 0.05,
              hidden(e) {
                return e.fadeContent === !1;
              },
            },
          },
        },
        hoverFactor: {
          type: L.Number,
          title: `Hover`,
          min: 0,
          max: 1,
          unit: `x`,
          defaultValue: 1,
          step: 0.1,
          displayStepper: !0,
          description: `Slows down the speed while you are hovering.`,
        },
      }),
      (Pn = {
        display: `flex`,
        width: `100%`,
        height: `100%`,
        maxWidth: `100%`,
        maxHeight: `100%`,
        placeItems: `center`,
        margin: 0,
        padding: 0,
        listStyleType: `none`,
        textIndent: `none`,
      }),
      (Fn = {
        display: `flex`,
        width: `100%`,
        height: `100%`,
        placeContent: `center`,
        placeItems: `center`,
        flexDirection: `column`,
        color: `#96F`,
        background: `rgba(136, 85, 255, 0.1)`,
        fontSize: 11,
        overflow: `hidden`,
        padding: `20px 20px 30px 20px`,
      }),
      (In = { fontSize: 32, marginBottom: 10 }),
      (Ln = { margin: 0, marginBottom: 10, fontWeight: 600, textAlign: `center` }),
      (Rn = { margin: 0, opacity: 0.7, maxWidth: 150, lineHeight: 1.5, textAlign: `center` }),
      (zn = (e, t, n) => Math.min(Math.max(e, t), n)),
      (Bn = (e) => typeof e == `number` && !isNaN(e)));
  }))();
}
var Hn, Un, Wn, Gn, Kn, qn, Jn;
function Yn() {
  return (Yn = e(() => {
    (m(),
      E(),
      l(),
      (Hn = `var(--framer-icon-mask)`),
      (Un = /*#__PURE__*/ p(function (e, t) {
        return /*#__PURE__*/ f(`svg`, { ...e, ref: t, children: e.children });
      })),
      (Wn = _.create(Un)),
      (Gn = /*#__PURE__*/ p((e, t) => {
        let { animated: n, layoutId: r, children: i, ...a } = e;
        return n
          ? /*#__PURE__*/ f(Wn, { ...a, layoutId: r, ref: t, children: i })
          : /*#__PURE__*/ f(`svg`, { ...a, ref: t, children: i });
      })),
      (Kn = `<svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M 0 0 L 0 18 L 18 18 M 4 13 L 9.25 7.75 L 12.75 11.25 L 18 6" fill="transparent" height="18px" id="padVgycWX" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--1ww558a, 2)" stroke="var(--4rxgx6, black)" transform="translate(3 3)" width="18px"/></svg>`),
      (qn = ({ color: e, height: t, id: n, width: r, width1: i, ...a }) => ({
        ...a,
        CRY1Fpez4: e ?? a.CRY1Fpez4 ?? `rgb(0, 0, 0)`,
        vet7gqNu_: i ?? a.vet7gqNu_ ?? 2,
      })),
      (Jn = C(
        /* @__PURE__ */ p(function (e, t) {
          let {
              style: n,
              className: r,
              layoutId: i,
              variant: a,
              CRY1Fpez4: o,
              vet7gqNu_: s,
              ...c
            } = qn(e),
            l = A(`3163803808`, Kn);
          return /*#__PURE__*/ f(Gn, {
            ...c,
            className: D(`framer-Elqj5`, r),
            layoutId: i,
            ref: t,
            role: `presentation`,
            style: { "--1ww558a": s, "--4rxgx6": o, ...n },
            viewBox: `0 0 24 24`,
            children: /*#__PURE__*/ f(`use`, { href: l }),
          });
        }),
        [
          `.framer-Elqj5 { -webkit-mask: ${Hn}; aspect-ratio: 1; display: block; mask: ${Hn}; width: 24px; }`,
        ],
        `framer-Elqj5`
      )),
      (Jn.displayName = `Chart Analytics Graph`),
      v(Jn, {
        CRY1Fpez4: { defaultValue: `rgb(0, 0, 0)`, hidden: !1, title: `Color`, type: L.Color },
        vet7gqNu_: {
          defaultValue: 2,
          displayStepper: !0,
          hidden: !1,
          max: 4,
          min: 1,
          title: `Width`,
          type: L.Number,
        },
      }));
  }))();
}
var Xn, Zn, Qn, $n, er, tr, nr;
function rr() {
  return (rr = e(() => {
    (m(),
      E(),
      l(),
      (Xn = `var(--framer-icon-mask)`),
      (Zn = /*#__PURE__*/ p(function (e, t) {
        return /*#__PURE__*/ f(`svg`, { ...e, ref: t, children: e.children });
      })),
      (Qn = _.create(Zn)),
      ($n = /*#__PURE__*/ p((e, t) => {
        let { animated: n, layoutId: r, children: i, ...a } = e;
        return n
          ? /*#__PURE__*/ f(Qn, { ...a, layoutId: r, ref: t, children: i })
          : /*#__PURE__*/ f(`svg`, { ...a, ref: t, children: i });
      })),
      (er = `<svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M 0 18 L 0 14 C 0 12.895 0.895 12 2 12 L 12 12 C 13.105 12 14 12.895 14 14 L 14 18 M 14 0 C 14.86 0.22 15.623 0.721 16.168 1.422 C 16.712 2.124 17.008 2.987 17.008 3.875 C 17.008 4.763 16.712 5.626 16.168 6.328 C 15.623 7.029 14.86 7.53 14 7.75 M 17 12 L 18 12 C 19.105 12 20 12.895 20 14 L 20 18 M 11 4 C 11 6.209 9.209 8 7 8 C 4.791 8 3 6.209 3 4 C 3 1.791 4.791 0 7 0 C 9.209 0 11 1.791 11 4 Z" fill="transparent" height="18px" id="CV5KkLxKN" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--1ww558a, 2)" stroke="var(--4rxgx6, black)" transform="translate(2 3)" width="20px"/></svg>`),
      (tr = ({ color: e, height: t, id: n, width: r, width1: i, ...a }) => ({
        ...a,
        CRY1Fpez4: e ?? a.CRY1Fpez4 ?? `rgb(0, 0, 0)`,
        vet7gqNu_: i ?? a.vet7gqNu_ ?? 2,
      })),
      (nr = C(
        /* @__PURE__ */ p(function (e, t) {
          let {
              style: n,
              className: r,
              layoutId: i,
              variant: a,
              CRY1Fpez4: o,
              vet7gqNu_: s,
              ...c
            } = tr(e),
            l = A(`38925202`, er);
          return /*#__PURE__*/ f($n, {
            ...c,
            className: D(`framer-sqFc0`, r),
            layoutId: i,
            ref: t,
            role: `presentation`,
            style: { "--1ww558a": s, "--4rxgx6": o, ...n },
            viewBox: `0 0 24 24`,
            children: /*#__PURE__*/ f(`use`, { href: l }),
          });
        }),
        [
          `.framer-sqFc0 { -webkit-mask: ${Xn}; aspect-ratio: 1; display: block; mask: ${Xn}; width: 24px; }`,
        ],
        `framer-sqFc0`
      )),
      (nr.displayName = `Group People Accounts User Person Profile`),
      v(nr, {
        CRY1Fpez4: { defaultValue: `rgb(0, 0, 0)`, hidden: !1, title: `Color`, type: L.Color },
        vet7gqNu_: {
          defaultValue: 2,
          displayStepper: !0,
          hidden: !1,
          max: 4,
          min: 1,
          title: `Width`,
          type: L.Number,
        },
      }));
  }))();
}
var ir, ar, or, sr, cr, lr, z;
function ur() {
  return (ur = e(() => {
    (m(),
      E(),
      l(),
      (ir = `var(--framer-icon-mask)`),
      (ar = /*#__PURE__*/ p(function (e, t) {
        return /*#__PURE__*/ f(`svg`, { ...e, ref: t, children: e.children });
      })),
      (or = _.create(ar)),
      (sr = /*#__PURE__*/ p((e, t) => {
        let { animated: n, layoutId: r, children: i, ...a } = e;
        return n
          ? /*#__PURE__*/ f(or, { ...a, layoutId: r, ref: t, children: i })
          : /*#__PURE__*/ f(`svg`, { ...a, ref: t, children: i });
      })),
      (cr = `<svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M 0 0 L 14 14 M 0 14 L 14 0" fill="transparent" height="14px" id="Bllog1548" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--1ww558a, 2)" stroke="var(--4rxgx6, black)" transform="translate(5 5)" width="14px"/></svg>`),
      (lr = ({ color: e, height: t, id: n, width: r, width1: i, ...a }) => ({
        ...a,
        CRY1Fpez4: e ?? a.CRY1Fpez4 ?? `rgb(0, 0, 0)`,
        vet7gqNu_: i ?? a.vet7gqNu_ ?? 2,
      })),
      (z = C(
        /* @__PURE__ */ p(function (e, t) {
          let {
              style: n,
              className: r,
              layoutId: i,
              variant: a,
              CRY1Fpez4: o,
              vet7gqNu_: s,
              ...c
            } = lr(e),
            l = A(`1358249524`, cr);
          return /*#__PURE__*/ f(sr, {
            ...c,
            className: D(`framer-WaVd3`, r),
            layoutId: i,
            ref: t,
            role: `presentation`,
            style: { "--1ww558a": s, "--4rxgx6": o, ...n },
            viewBox: `0 0 24 24`,
            children: /*#__PURE__*/ f(`use`, { href: l }),
          });
        }),
        [
          `.framer-WaVd3 { -webkit-mask: ${ir}; aspect-ratio: 1; display: block; mask: ${ir}; width: 24px; }`,
        ],
        `framer-WaVd3`
      )),
      (z.displayName = `X Close Delete`),
      v(z, {
        CRY1Fpez4: { defaultValue: `rgb(0, 0, 0)`, hidden: !1, title: `Color`, type: L.Color },
        vet7gqNu_: {
          defaultValue: 2,
          displayStepper: !0,
          hidden: !1,
          max: 4,
          min: 1,
          title: `Width`,
          type: L.Number,
        },
      }));
  }))();
}
var dr, fr, pr, mr, hr, gr, _r;
function vr() {
  return (vr = e(() => {
    (m(),
      E(),
      l(),
      (dr = `var(--framer-icon-mask)`),
      (fr = /*#__PURE__*/ p(function (e, t) {
        return /*#__PURE__*/ f(`svg`, { ...e, ref: t, children: e.children });
      })),
      (pr = _.create(fr)),
      (mr = /*#__PURE__*/ p((e, t) => {
        let { animated: n, layoutId: r, children: i, ...a } = e;
        return n
          ? /*#__PURE__*/ f(pr, { ...a, layoutId: r, ref: t, children: i })
          : /*#__PURE__*/ f(`svg`, { ...a, ref: t, children: i });
      })),
      (hr = `<svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M 15 15 L 20 20 M 17.5 8.75 C 17.5 13.582 13.582 17.5 8.75 17.5 C 3.918 17.5 0 13.582 0 8.75 C 0 3.918 3.918 0 8.75 0 C 13.582 0 17.5 3.918 17.5 8.75 Z" fill="transparent" height="20px" id="CbPG375la" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--1ww558a, 2)" stroke="var(--4rxgx6, black)" transform="translate(2 2)" width="20px"/></svg>`),
      (gr = ({ color: e, height: t, id: n, width: r, width1: i, ...a }) => ({
        ...a,
        CRY1Fpez4: e ?? a.CRY1Fpez4 ?? `rgb(0, 0, 0)`,
        vet7gqNu_: i ?? a.vet7gqNu_ ?? 2,
      })),
      (_r = C(
        /* @__PURE__ */ p(function (e, t) {
          let {
              style: n,
              className: r,
              layoutId: i,
              variant: a,
              CRY1Fpez4: o,
              vet7gqNu_: s,
              ...c
            } = gr(e),
            l = A(`1945372381`, hr);
          return /*#__PURE__*/ f(mr, {
            ...c,
            className: D(`framer-EEtY7`, r),
            layoutId: i,
            ref: t,
            role: `presentation`,
            style: { "--1ww558a": s, "--4rxgx6": o, ...n },
            viewBox: `0 0 24 24`,
            children: /*#__PURE__*/ f(`use`, { href: l }),
          });
        }),
        [
          `.framer-EEtY7 { -webkit-mask: ${dr}; aspect-ratio: 1; display: block; mask: ${dr}; width: 24px; }`,
        ],
        `framer-EEtY7`
      )),
      (_r.displayName = `Search`),
      v(_r, {
        CRY1Fpez4: { defaultValue: `rgb(0, 0, 0)`, hidden: !1, title: `Color`, type: L.Color },
        vet7gqNu_: {
          defaultValue: 2,
          displayStepper: !0,
          hidden: !1,
          max: 4,
          min: 1,
          title: `Width`,
          type: L.Number,
        },
      }));
  }))();
}
var yr, br, xr, Sr, Cr, wr, Tr;
function Er() {
  return (Er = e(() => {
    (m(),
      E(),
      l(),
      (yr = `var(--framer-icon-mask)`),
      (br = /*#__PURE__*/ p(function (e, t) {
        return /*#__PURE__*/ f(`svg`, { ...e, ref: t, children: e.children });
      })),
      (xr = _.create(br)),
      (Sr = /*#__PURE__*/ p((e, t) => {
        let { animated: n, layoutId: r, children: i, ...a } = e;
        return n
          ? /*#__PURE__*/ f(xr, { ...a, layoutId: r, ref: t, children: i })
          : /*#__PURE__*/ f(`svg`, { ...a, ref: t, children: i });
      })),
      (Cr = `<svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M 0.111 11.12 L 8.451 0 L 7.451 8 L 15.277 8 C 15.743 8 15.998 8.544 15.699 8.902 L 6.451 20 L 7.451 12 L 0.551 12 C 0.098 12 -0.161 11.483 0.111 11.12 Z" fill="transparent" height="20px" id="S13CLXAXB" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--1ww558a, 2)" stroke="var(--4rxgx6, black)" transform="translate(4.549 2)" width="15.827760711742318px"/></svg>`),
      (wr = ({ color: e, height: t, id: n, width: r, width1: i, ...a }) => ({
        ...a,
        CRY1Fpez4: e ?? a.CRY1Fpez4 ?? `rgb(0, 0, 0)`,
        vet7gqNu_: i ?? a.vet7gqNu_ ?? 2,
      })),
      (Tr = C(
        /* @__PURE__ */ p(function (e, t) {
          let {
              style: n,
              className: r,
              layoutId: i,
              variant: a,
              CRY1Fpez4: o,
              vet7gqNu_: s,
              ...c
            } = wr(e),
            l = A(`3556838003`, Cr);
          return /*#__PURE__*/ f(Sr, {
            ...c,
            className: D(`framer-YkatT`, r),
            layoutId: i,
            ref: t,
            role: `presentation`,
            style: { "--1ww558a": s, "--4rxgx6": o, ...n },
            viewBox: `0 0 24 24`,
            children: /*#__PURE__*/ f(`use`, { href: l }),
          });
        }),
        [
          `.framer-YkatT { -webkit-mask: ${yr}; aspect-ratio: 1; display: block; mask: ${yr}; width: 24px; }`,
        ],
        `framer-YkatT`
      )),
      (Tr.displayName = `Zap Light Energy`),
      v(Tr, {
        CRY1Fpez4: { defaultValue: `rgb(0, 0, 0)`, hidden: !1, title: `Color`, type: L.Color },
        vet7gqNu_: {
          defaultValue: 2,
          displayStepper: !0,
          hidden: !1,
          max: 4,
          min: 1,
          title: `Width`,
          type: L.Number,
        },
      }));
  }))();
}
var Dr, Or, kr, Ar, jr, Mr, Nr;
function Pr() {
  return (Pr = e(() => {
    (m(),
      E(),
      l(),
      (Dr = `var(--framer-icon-mask)`),
      (Or = /*#__PURE__*/ p(function (e, t) {
        return /*#__PURE__*/ f(`svg`, { ...e, ref: t, children: e.children });
      })),
      (kr = _.create(Or)),
      (Ar = /*#__PURE__*/ p((e, t) => {
        let { animated: n, layoutId: r, children: i, ...a } = e;
        return n
          ? /*#__PURE__*/ f(kr, { ...a, layoutId: r, ref: t, children: i })
          : /*#__PURE__*/ f(`svg`, { ...a, ref: t, children: i });
      })),
      (jr = `<svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M 5.166 19.221 C 3.801 17.238 2.997 14.824 2.997 12.219 C 2.997 8.844 5.684 6.109 8.997 6.109 C 12.311 6.109 14.997 8.844 14.997 12.219 M 15.322 18.312 C 15.214 18.318 15.108 18.328 14.999 18.328 C 11.685 18.328 8.999 15.593 8.999 12.219 M 10.246 20 C 7.696 18.382 5.999 15.502 5.999 12.219 C 5.999 10.532 7.342 9.164 8.999 9.164 C 10.656 9.164 11.999 10.532 11.999 12.219 C 11.999 13.906 13.343 15.273 15 15.273 C 16.656 15.273 18 13.906 18 12.219 C 18 7.157 13.97 3.055 9 3.055 C 4.03 3.055 0 7.157 0 12.219 C 0 13.347 0.124 14.446 0.352 15.505 M 17.375 3.863 C 15.329 1.498 12.338 0 8.999 0 C 5.659 0 2.668 1.498 0.622 3.863" fill="transparent" height="19.999900095443728px" id="LTPHOQjlx" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--1ww558a, 2)" stroke="var(--4rxgx6, black)" transform="translate(2.842 2)" width="18px"/></svg>`),
      (Mr = ({ color: e, height: t, id: n, width: r, width1: i, ...a }) => ({
        ...a,
        CRY1Fpez4: e ?? a.CRY1Fpez4 ?? `rgb(0, 0, 0)`,
        vet7gqNu_: i ?? a.vet7gqNu_ ?? 2,
      })),
      (Nr = C(
        /* @__PURE__ */ p(function (e, t) {
          let {
              style: n,
              className: r,
              layoutId: i,
              variant: a,
              CRY1Fpez4: o,
              vet7gqNu_: s,
              ...c
            } = Mr(e),
            l = A(`3959450498`, jr);
          return /*#__PURE__*/ f(Ar, {
            ...c,
            className: D(`framer-x0LIS`, r),
            layoutId: i,
            ref: t,
            role: `presentation`,
            style: { "--1ww558a": s, "--4rxgx6": o, ...n },
            viewBox: `0 0 24 24`,
            children: /*#__PURE__*/ f(`use`, { href: l }),
          });
        }),
        [
          `.framer-x0LIS { -webkit-mask: ${Dr}; aspect-ratio: 1; display: block; mask: ${Dr}; width: 24px; }`,
        ],
        `framer-x0LIS`
      )),
      (Nr.displayName = `Fingerprint Identity Pass`),
      v(Nr, {
        CRY1Fpez4: { defaultValue: `rgb(0, 0, 0)`, hidden: !1, title: `Color`, type: L.Color },
        vet7gqNu_: {
          defaultValue: 2,
          displayStepper: !0,
          hidden: !1,
          max: 4,
          min: 1,
          title: `Width`,
          type: L.Number,
        },
      }));
  }))();
}
function Fr(e) {
  return new DataView(e.buffer, e.byteOffset, e.byteLength);
}
function B(e, ...t) {
  if (!e) throw Error(`Assertion Error` + (t.length > 0 ? `: ` + t.join(` `) : ``));
}
function Ir(e) {
  throw Error(`Unexpected value: ${e}`);
}
function V(e, t, n, r) {
  (B(e >= t, e, `outside lower bound for`, r), B(e <= n, e, `outside upper bound for`, r));
}
function Lr(e) {
  return typeof e == `string`;
}
function Rr(e) {
  return Number.isFinite(e);
}
function zr(e) {
  return e === null;
}
function Br(e) {
  if (zr(e)) return 0;
  switch (e.type) {
    case L.Array:
      return 1;
    case L.Boolean:
      return 2;
    case L.Color:
      return 3;
    case L.Date:
      return 4;
    case L.Enum:
      return 5;
    case L.File:
      return 6;
    case L.ResponsiveImage:
      return 10;
    case L.Link:
      return 7;
    case L.Number:
      return 8;
    case L.Object:
      return 9;
    case L.RichText:
      return 11;
    case L.String:
      return 12;
    case L.VectorSetItem:
      return 13;
    default:
      Ir(e);
  }
}
function Vr(e) {
  let t = e.readUint16(),
    n = [];
  for (let r = 0; r < t; r++) {
    let t = H.read(e);
    n.push(t);
  }
  return { type: L.Array, value: n };
}
function Hr(e, t) {
  for (let n of (e.writeUint16(t.value.length), t.value)) H.write(e, n);
}
function Ur(e, t, n) {
  let r = e.value.length,
    i = t.value.length;
  if (r < i) return -1;
  if (r > i) return 1;
  for (let i = 0; i < r; i++) {
    let r = e.value[i],
      a = t.value[i],
      o = H.compare(r, a, n);
    if (o !== 0) return o;
  }
  return 0;
}
function Wr(e) {
  return { type: L.Boolean, value: e.readUint8() !== 0 };
}
function Gr(e, t) {
  e.writeUint8(+!!t.value);
}
function Kr(e, t) {
  return e.value < t.value ? -1 : +(e.value > t.value);
}
function qr(e) {
  return { type: L.Color, value: e.readString() };
}
function Jr(e, t) {
  e.writeString(t.value);
}
function Yr(e, t) {
  return e.value < t.value ? -1 : +(e.value > t.value);
}
function Xr(e) {
  let t = e.readInt64(),
    n = new Date(t);
  return { type: L.Date, value: n.toISOString() };
}
function Zr(e, t) {
  let n = new Date(t.value).getTime();
  e.writeInt64(n);
}
function Qr(e, t) {
  let n = new Date(e.value),
    r = new Date(t.value);
  return n < r ? -1 : +(n > r);
}
function $r(e) {
  return { type: L.Enum, value: e.readString() };
}
function ei(e, t) {
  e.writeString(t.value);
}
function ti(e, t) {
  return e.value < t.value ? -1 : +(e.value > t.value);
}
function ni(e) {
  return { type: L.File, value: e.readString() };
}
function ri(e, t) {
  e.writeString(t.value);
}
function ii(e, t) {
  return e.value < t.value ? -1 : +(e.value > t.value);
}
function ai(e) {
  return { type: L.Link, value: e.readJson() };
}
function oi(e, t) {
  e.writeJson(t.value);
}
function si(e, t) {
  let n = JSON.stringify(e.value),
    r = JSON.stringify(t.value);
  return n < r ? -1 : +(n > r);
}
function ci(e) {
  return { type: L.Number, value: e.readFloat64() };
}
function li(e, t) {
  e.writeFloat64(t.value);
}
function ui(e, t) {
  return e.value < t.value ? -1 : +(e.value > t.value);
}
function di(e) {
  let t = e.readUint16(),
    n = {};
  for (let r = 0; r < t; r++) {
    let t = e.readString();
    n[t] = H.read(e);
  }
  return { type: L.Object, value: n };
}
function fi(e, t) {
  let n = Object.entries(t.value);
  for (let [t, r] of (e.writeUint16(n.length), n)) (e.writeString(t), H.write(e, r));
}
function pi(e, t, n) {
  let r = Object.keys(e.value).sort(),
    i = Object.keys(t.value).sort();
  if (r.length < i.length) return -1;
  if (r.length > i.length) return 1;
  for (let a = 0; a < r.length; a++) {
    let o = r[a],
      s = i[a];
    if (o < s) return -1;
    if (o > s) return 1;
    let c = e.value[o] ?? null,
      l = t.value[s] ?? null,
      ee = H.compare(c, l, n);
    if (ee !== 0) return ee;
  }
  return 0;
}
function mi(e) {
  return { type: L.ResponsiveImage, value: e.readJson() };
}
function hi(e, t) {
  e.writeJson(t.value);
}
function gi(e, t) {
  let n = JSON.stringify(e.value),
    r = JSON.stringify(t.value);
  return n < r ? -1 : +(n > r);
}
function _i(e) {
  let t = e.readInt8();
  if (t === 0) return { type: L.RichText, value: e.readUint32() };
  if (t === 1) return { type: L.RichText, value: e.readString() };
  throw Error(`Invalid rich text pointer`);
}
function vi(e, t) {
  if (Rr(t.value)) (e.writeInt8(0), e.writeUint32(t.value));
  else if (Lr(t.value)) (e.writeInt8(1), e.writeString(t.value));
  else throw Error(`Invalid rich text pointer`);
}
function yi(e, t) {
  let n = e.value,
    r = t.value;
  if ((Rr(n) && Rr(r)) || (Lr(n) && Lr(r))) return n < r ? -1 : +(n > r);
  throw Error(`Invalid rich text pointer`);
}
function bi(e) {
  return { type: L.String, value: e.readString() };
}
function xi(e, t) {
  e.writeString(t.value);
}
function Si(e, t, n) {
  let r = e.value,
    i = t.value;
  return (
    n.type === 0 && ((r = e.value.toLowerCase()), (i = t.value.toLowerCase())),
    r < i ? -1 : +(r > i)
  );
}
function Ci(e) {
  return { type: L.VectorSetItem, value: e.readUint32() };
}
function wi(e, t) {
  e.writeUint32(t.value);
}
function Ti(e, t) {
  let n = e.value,
    r = t.value;
  return n < r ? -1 : +(n > r);
}
async function Ei(e) {
  let t = Math.floor(Zi * (Math.random() + 1) * 2 ** (e - 1));
  await new Promise((e) => {
    setTimeout(e, t);
  });
}
async function Di(e, t) {
  let n = ki(t),
    r = [],
    i = 0;
  for (let e of n) (r.push(`${e.from}-${e.to - 1}`), (i += e.to - e.from));
  let a = new URL(e),
    o = r.join(`,`);
  a.searchParams.set(`range`, o);
  let s = await $i(a);
  if (s.status !== 200) throw Error(`Request failed: ${s.status} ${s.statusText}`);
  let c = await s.arrayBuffer(),
    l = new Uint8Array(c);
  if (l.length !== i) throw Error(`Request failed: Unexpected response length`);
  let ee = new ea(),
    u = 0;
  for (let e of n) {
    let t = e.to - e.from,
      n = u + t,
      r = l.subarray(u, n);
    (ee.write(e.from, r), (u = n));
  }
  return t.map((e) => ee.read(e.from, e.to - e.from));
}
function Oi(e, t) {
  let n = e.length + t.length,
    r = new Uint8Array(n);
  return (r.set(e, 0), r.set(t, e.length), r);
}
function ki(e) {
  B(e.length > 0, `Must have at least one range`);
  let t = [...e].sort((e, t) => e.from - t.from),
    n = [];
  for (let e of t) {
    let t = n.length - 1,
      r = n[t];
    r && e.from <= r.to ? (n[t] = { from: r.from, to: Math.max(r.to, e.to) }) : n.push(e);
  }
  return n;
}
var H,
  Ai,
  ji,
  Mi,
  Ni,
  Pi,
  Fi,
  Ii,
  Li,
  Ri,
  zi,
  U,
  Bi,
  W,
  Vi,
  Hi,
  Ui,
  Wi,
  Gi,
  Ki,
  G,
  K,
  qi,
  Ji,
  Yi,
  Xi,
  Zi,
  Qi,
  $i,
  ea,
  q,
  ta,
  na,
  ra;
function ia() {
  return (ia = e(() => {
    (o(),
      E(),
      (Ai = Object.create),
      (ji = Object.defineProperty),
      (Mi = Object.getOwnPropertyDescriptor),
      (Ni = Object.getOwnPropertyNames),
      (Pi = Object.getPrototypeOf),
      (Fi = Object.prototype.hasOwnProperty),
      (Ii = (e, t, n) =>
        t in e
          ? ji(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n })
          : (e[t] = n)),
      (Li = (e, t) =>
        function () {
          return (t || (0, e[Ni(e)[0]])((t = { exports: {} }).exports, t), t.exports);
        }),
      (Ri = (e, t, n, r) => {
        if ((t && typeof t == `object`) || typeof t == `function`)
          for (let i of Ni(t))
            Fi.call(e, i) ||
              i === n ||
              ji(e, i, { get: () => t[i], enumerable: !(r = Mi(t, i)) || r.enumerable });
        return e;
      }),
      (zi = (e, t, n) => (
        (n = e == null ? {} : Ai(Pi(e))),
        Ri(!t && e && e.__esModule ? n : ji(n, `default`, { value: e, enumerable: !0 }), e)
      )),
      (U = (e, t, n) => Ii(e, typeof t == `symbol` ? t : t + ``, n)),
      (Bi = zi(
        Li({
          "../../../node_modules/dataloader/index.js"(e, t) {
            var n,
              r = /* @__PURE__ */ (function () {
                function e(e, t) {
                  if (typeof e != `function`)
                    throw TypeError(
                      `DataLoader must be constructed with a function which accepts Array<key> and returns Promise<Array<value>>, but got: ` +
                        e +
                        `.`
                    );
                  ((this._batchLoadFn = e),
                    (this._maxBatchSize = (function (e) {
                      if (e && !1 === e.batch) return 1;
                      var t = e && e.maxBatchSize;
                      if (t === void 0) return 1 / 0;
                      if (typeof t != `number` || t < 1)
                        throw TypeError(`maxBatchSize must be a positive number: ` + t);
                      return t;
                    })(t)),
                    (this._batchScheduleFn = (function (e) {
                      var t = e && e.batchScheduleFn;
                      if (t === void 0) return i;
                      if (typeof t != `function`)
                        throw TypeError(`batchScheduleFn must be a function: ` + t);
                      return t;
                    })(t)),
                    (this._cacheKeyFn = (function (e) {
                      var t = e && e.cacheKeyFn;
                      if (t === void 0)
                        return function (e) {
                          return e;
                        };
                      if (typeof t != `function`)
                        throw TypeError(`cacheKeyFn must be a function: ` + t);
                      return t;
                    })(t)),
                    (this._cacheMap = (function (e) {
                      if (e && !1 === e.cache) return null;
                      var t = e && e.cacheMap;
                      if (t === void 0) return /* @__PURE__ */ new Map();
                      if (t !== null) {
                        var n = [`get`, `set`, `delete`, `clear`].filter(function (e) {
                          return t && typeof t[e] != `function`;
                        });
                        if (n.length !== 0)
                          throw TypeError(`Custom cacheMap missing methods: ` + n.join(`, `));
                      }
                      return t;
                    })(t)),
                    (this._batch = null),
                    (this.name = t && t.name ? t.name : null));
                }
                var t = e.prototype;
                return (
                  (t.load = function (e) {
                    if (e == null)
                      throw TypeError(
                        `The loader.load() function must be called with a value, but got: ` +
                          String(e) +
                          `.`
                      );
                    var t = (function (e) {
                        var t = e._batch;
                        if (t !== null && !t.hasDispatched && t.keys.length < e._maxBatchSize)
                          return t;
                        var n = { hasDispatched: !1, keys: [], callbacks: [] };
                        return (
                          (e._batch = n),
                          e._batchScheduleFn(function () {
                            (function (e, t) {
                              var n;
                              if (((t.hasDispatched = !0), t.keys.length === 0)) o(t);
                              else {
                                try {
                                  n = e._batchLoadFn(t.keys);
                                } catch (n) {
                                  return a(
                                    e,
                                    t,
                                    TypeError(
                                      `DataLoader must be constructed with a function which accepts Array<key> and returns Promise<Array<value>>, but the function errored synchronously: ` +
                                        String(n) +
                                        `.`
                                    )
                                  );
                                }
                                if (!n || typeof n.then != `function`)
                                  return a(
                                    e,
                                    t,
                                    TypeError(
                                      `DataLoader must be constructed with a function which accepts Array<key> and returns Promise<Array<value>>, but the function did not return a Promise: ` +
                                        String(n) +
                                        `.`
                                    )
                                  );
                                n.then(function (e) {
                                  if (!s(e))
                                    throw TypeError(
                                      `DataLoader must be constructed with a function which accepts Array<key> and returns Promise<Array<value>>, but the function did not return a Promise of an Array: ` +
                                        String(e) +
                                        `.`
                                    );
                                  if (e.length !== t.keys.length)
                                    throw TypeError(
                                      `DataLoader must be constructed with a function which accepts Array<key> and returns Promise<Array<value>>, but the function did not return a Promise of an Array of the same length as the Array of keys.

Keys:
` +
                                        String(t.keys) +
                                        `

Values:
` +
                                        String(e)
                                    );
                                  o(t);
                                  for (var n = 0; n < t.callbacks.length; n++) {
                                    var r = e[n];
                                    r instanceof Error
                                      ? t.callbacks[n].reject(r)
                                      : t.callbacks[n].resolve(r);
                                  }
                                }).catch(function (n) {
                                  a(e, t, n);
                                });
                              }
                            })(e, n);
                          }),
                          n
                        );
                      })(this),
                      n = this._cacheMap,
                      r = this._cacheKeyFn(e);
                    if (n) {
                      var i = n.get(r);
                      if (i) {
                        var c = (t.cacheHits ||= []);
                        return new Promise(function (e) {
                          c.push(function () {
                            e(i);
                          });
                        });
                      }
                    }
                    t.keys.push(e);
                    var l = new Promise(function (e, n) {
                      t.callbacks.push({ resolve: e, reject: n });
                    });
                    return (n && n.set(r, l), l);
                  }),
                  (t.loadMany = function (e) {
                    if (!s(e))
                      throw TypeError(
                        `The loader.loadMany() function must be called with Array<key> but got: ` +
                          e +
                          `.`
                      );
                    for (var t = [], n = 0; n < e.length; n++)
                      t.push(
                        this.load(e[n]).catch(function (e) {
                          return e;
                        })
                      );
                    return Promise.all(t);
                  }),
                  (t.clear = function (e) {
                    var t = this._cacheMap;
                    if (t) {
                      var n = this._cacheKeyFn(e);
                      t.delete(n);
                    }
                    return this;
                  }),
                  (t.clearAll = function () {
                    var e = this._cacheMap;
                    return (e && e.clear(), this);
                  }),
                  (t.prime = function (e, t) {
                    var n = this._cacheMap;
                    if (n) {
                      var r,
                        i = this._cacheKeyFn(e);
                      n.get(i) === void 0 &&
                        (t instanceof Error
                          ? (r = Promise.reject(t)).catch(function () {})
                          : (r = Promise.resolve(t)),
                        n.set(i, r));
                    }
                    return this;
                  }),
                  e
                );
              })(),
              i =
                typeof process == `object` && typeof process.nextTick == `function`
                  ? function (e) {
                      ((n ||= Promise.resolve()),
                        n.then(function () {
                          process.nextTick(e);
                        }));
                    }
                  : typeof setImmediate == `function`
                    ? function (e) {
                        setImmediate(e);
                      }
                    : function (e) {
                        setTimeout(e);
                      };
            function a(e, t, n) {
              o(t);
              for (var r = 0; r < t.keys.length; r++)
                (e.clear(t.keys[r]), t.callbacks[r].reject(n));
            }
            function o(e) {
              if (e.cacheHits) for (var t = 0; t < e.cacheHits.length; t++) e.cacheHits[t]();
            }
            function s(e) {
              return (
                typeof e == `object` &&
                !!e &&
                typeof e.length == `number` &&
                (e.length === 0 ||
                  (e.length > 0 && Object.prototype.hasOwnProperty.call(e, e.length - 1)))
              );
            }
            t.exports = r;
          },
        })(),
        1
      )),
      (W = {
        Uint8: 1,
        Uint16: 2,
        Uint32: 4,
        BigUint64: 8,
        Int8: 1,
        Int16: 2,
        Int32: 4,
        BigInt64: 8,
        Float32: 4,
        Float64: 8,
      }),
      (Vi = class {
        getOffset() {
          return this.offset;
        }
        ensureLength(e) {
          let t = this.bytes.length;
          if (!(this.offset + e <= t)) throw Error(`Reading out of bounds`);
        }
        readUint8() {
          let e = W.Uint8;
          this.ensureLength(e);
          let t = this.view.getUint8(this.offset);
          return ((this.offset += e), t);
        }
        readUint16() {
          let e = W.Uint16;
          this.ensureLength(e);
          let t = this.view.getUint16(this.offset);
          return ((this.offset += e), t);
        }
        readUint32() {
          let e = W.Uint32;
          this.ensureLength(e);
          let t = this.view.getUint32(this.offset);
          return ((this.offset += e), t);
        }
        readUint64() {
          let e = this.readBigUint64();
          return Number(e);
        }
        readBigUint64() {
          let e = W.BigUint64;
          this.ensureLength(e);
          let t = this.view.getBigUint64(this.offset);
          return ((this.offset += e), t);
        }
        readInt8() {
          let e = W.Int8;
          this.ensureLength(e);
          let t = this.view.getInt8(this.offset);
          return ((this.offset += e), t);
        }
        readInt16() {
          let e = W.Int16;
          this.ensureLength(e);
          let t = this.view.getInt16(this.offset);
          return ((this.offset += e), t);
        }
        readInt32() {
          let e = W.Int32;
          this.ensureLength(e);
          let t = this.view.getInt32(this.offset);
          return ((this.offset += e), t);
        }
        readInt64() {
          let e = this.readBigInt64();
          return Number(e);
        }
        readBigInt64() {
          let e = W.BigInt64;
          this.ensureLength(e);
          let t = this.view.getBigInt64(this.offset);
          return ((this.offset += e), t);
        }
        readFloat32() {
          let e = W.Float32;
          this.ensureLength(e);
          let t = this.view.getFloat32(this.offset);
          return ((this.offset += e), t);
        }
        readFloat64() {
          let e = W.Float64;
          this.ensureLength(e);
          let t = this.view.getFloat64(this.offset);
          return ((this.offset += e), t);
        }
        readBytes(e) {
          let t = this.offset,
            n = t + e,
            r = this.bytes.subarray(t, n);
          return ((this.offset = n), r);
        }
        readString() {
          let e = this.readUint32(),
            t = this.readBytes(e);
          return this.decoder.decode(t);
        }
        readJson() {
          let e = this.readString();
          return JSON.parse(e);
        }
        constructor(e) {
          ((this.bytes = e),
            U(this, `offset`, 0),
            U(this, `view`),
            U(this, `decoder`, new TextDecoder()),
            (this.view = Fr(this.bytes)));
        }
      }),
      g !== void 0 && g.requestIdleCallback,
      (Hi = 1024),
      (Ui = 1.5),
      (Wi = (e) => 2 ** e - 1),
      (Gi = (e) => -(2 ** (e - 1))),
      (Ki = (e) => 2 ** (e - 1) - 1),
      (G = {
        Uint8: 0,
        Uint16: 0,
        Uint32: 0,
        Uint64: 0,
        BigUint64: 0,
        Int8: Gi(8),
        Int16: Gi(16),
        Int32: Gi(32),
        Int64: -(2 ** 53 - 1),
        BigInt64: -(BigInt(2) ** BigInt(63)),
      }),
      (K = {
        Uint8: Wi(8),
        Uint16: Wi(16),
        Uint32: Wi(32),
        Uint64: 2 ** 53 - 1,
        BigUint64: BigInt(2) ** BigInt(64) - BigInt(1),
        Int8: Ki(8),
        Int16: Ki(16),
        Int32: Ki(32),
        Int64: 2 ** 53 - 1,
        BigInt64: BigInt(2) ** BigInt(63) - BigInt(1),
      }),
      (qi = class {
        getOffset() {
          return this.offset;
        }
        slice(e = 0, t = this.offset) {
          return this.bytes.slice(e, t);
        }
        subarray(e = 0, t = this.offset) {
          return this.bytes.subarray(e, t);
        }
        ensureLength(e) {
          let t = this.bytes.length;
          if (this.offset + e <= t) return;
          let n = new Uint8Array(Math.ceil(t * Ui) + e);
          (n.set(this.bytes), (this.bytes = n), (this.view = Fr(n)));
        }
        writeUint8(e) {
          V(e, G.Uint8, K.Uint8, `Uint8`);
          let t = W.Uint8;
          (this.ensureLength(t), this.view.setUint8(this.offset, e), (this.offset += t));
        }
        writeUint16(e) {
          V(e, G.Uint16, K.Uint16, `Uint16`);
          let t = W.Uint16;
          (this.ensureLength(t), this.view.setUint16(this.offset, e), (this.offset += t));
        }
        writeUint32(e) {
          V(e, G.Uint32, K.Uint32, `Uint32`);
          let t = W.Uint32;
          (this.ensureLength(t), this.view.setUint32(this.offset, e), (this.offset += t));
        }
        writeUint64(e) {
          V(e, G.Uint64, K.Uint64, `Uint64`);
          let t = BigInt(e);
          this.writeBigUint64(t);
        }
        writeBigUint64(e) {
          V(e, G.BigUint64, K.BigUint64, `BigUint64`);
          let t = W.BigUint64;
          (this.ensureLength(t), this.view.setBigUint64(this.offset, e), (this.offset += t));
        }
        writeInt8(e) {
          V(e, G.Int8, K.Int8, `Int8`);
          let t = W.Int8;
          (this.ensureLength(t), this.view.setInt8(this.offset, e), (this.offset += t));
        }
        writeInt16(e) {
          V(e, G.Int16, K.Int16, `Int16`);
          let t = W.Int16;
          (this.ensureLength(t), this.view.setInt16(this.offset, e), (this.offset += t));
        }
        writeInt32(e) {
          V(e, G.Int32, K.Int32, `Int32`);
          let t = W.Int32;
          (this.ensureLength(t), this.view.setInt32(this.offset, e), (this.offset += t));
        }
        writeInt64(e) {
          V(e, G.Int64, K.Int64, `Int64`);
          let t = BigInt(e);
          this.writeBigInt64(t);
        }
        writeBigInt64(e) {
          V(e, G.BigInt64, K.BigInt64, `BigInt64`);
          let t = W.BigInt64;
          (this.ensureLength(t), this.view.setBigInt64(this.offset, e), (this.offset += t));
        }
        writeFloat32(e) {
          let t = W.Float32;
          (this.ensureLength(t), this.view.setFloat32(this.offset, e), (this.offset += t));
        }
        writeFloat64(e) {
          let t = W.Float64;
          (this.ensureLength(t), this.view.setFloat64(this.offset, e), (this.offset += t));
        }
        writeBytes(e) {
          let t = e.length;
          (this.ensureLength(t), this.bytes.set(e, this.offset), (this.offset += t));
        }
        encodeString(e) {
          let t = this.encodedStrings.get(e);
          if (t) return t;
          let n = this.encoder.encode(e);
          return (this.encodedStrings.set(e, n), n);
        }
        writeString(e) {
          let t = this.encodeString(e),
            n = t.length;
          (this.writeUint32(n), this.writeBytes(t));
        }
        writeJson(e) {
          let t = JSON.stringify(e);
          this.writeString(t);
        }
        constructor() {
          (U(this, `offset`, 0),
            U(this, `bytes`, new Uint8Array(Hi)),
            U(this, `view`, Fr(this.bytes)),
            U(this, `encoder`, new TextEncoder()),
            U(this, `encodedStrings`, /* @__PURE__ */ new Map()));
        }
      }),
      (Ji = class e {
        static fromString(t) {
          let [n, r, i] = t.split(`/`).map(Number);
          return (
            B(Rr(n), `Invalid chunkId`),
            B(Rr(r), `Invalid offset`),
            B(Rr(i), `Invalid length`),
            new e(n, r, i)
          );
        }
        toString() {
          return `${this.chunkId}/${this.offset}/${this.length}`;
        }
        static read(t) {
          let n = t.readUint16(),
            r = t.readUint32(),
            i = t.readUint32();
          return new e(n, r, i);
        }
        write(e) {
          (e.writeUint16(this.chunkId), e.writeUint32(this.offset), e.writeUint32(this.length));
        }
        compare(e) {
          return this.chunkId < e.chunkId
            ? -1
            : this.chunkId > e.chunkId
              ? 1
              : this.offset < e.offset
                ? -1
                : this.offset > e.offset
                  ? 1
                  : (B(this.length === e.length), 0);
        }
        constructor(e, t, n) {
          ((this.chunkId = e), (this.offset = t), (this.length = n));
        }
      }),
      ((e) => {
        ((e.read = function (e) {
          let t = e.readUint8();
          switch (t) {
            case 0:
              return null;
            case 1:
              return Vr(e);
            case 2:
              return Wr(e);
            case 3:
              return qr(e);
            case 4:
              return Xr(e);
            case 5:
              return $r(e);
            case 6:
              return ni(e);
            case 7:
              return ai(e);
            case 8:
              return ci(e);
            case 9:
              return di(e);
            case 10:
              return mi(e);
            case 11:
              return _i(e);
            case 12:
              return bi(e);
            case 13:
              return Ci(e);
            default:
              Ir(t);
          }
        }),
          (e.write = function (e, t) {
            let n = Br(t);
            if ((e.writeUint8(n), !zr(t)))
              switch (t.type) {
                case L.Array:
                  return Hr(e, t);
                case L.Boolean:
                  return Gr(e, t);
                case L.Color:
                  return Jr(e, t);
                case L.Date:
                  return Zr(e, t);
                case L.Enum:
                  return ei(e, t);
                case L.File:
                  return ri(e, t);
                case L.Link:
                  return oi(e, t);
                case L.Number:
                  return li(e, t);
                case L.Object:
                  return fi(e, t);
                case L.ResponsiveImage:
                  return hi(e, t);
                case L.RichText:
                  return vi(e, t);
                case L.VectorSetItem:
                  return wi(e, t);
                case L.String:
                  return xi(e, t);
                default:
                  Ir(t);
              }
          }),
          (e.compare = function (e, t, n) {
            let r = Br(e),
              i = Br(t);
            if (r < i) return -1;
            if (r > i) return 1;
            if (zr(e) || zr(t)) return 0;
            switch (e.type) {
              case L.Array:
                return (B(t.type === L.Array), Ur(e, t, n));
              case L.Boolean:
                return (B(t.type === L.Boolean), Kr(e, t));
              case L.Color:
                return (B(t.type === L.Color), Yr(e, t));
              case L.Date:
                return (B(t.type === L.Date), Qr(e, t));
              case L.Enum:
                return (B(t.type === L.Enum), ti(e, t));
              case L.File:
                return (B(t.type === L.File), ii(e, t));
              case L.Link:
                return (B(t.type === L.Link), si(e, t));
              case L.Number:
                return (B(t.type === L.Number), ui(e, t));
              case L.Object:
                return (B(t.type === L.Object), pi(e, t, n));
              case L.ResponsiveImage:
                return (B(t.type === L.ResponsiveImage), gi(e, t));
              case L.RichText:
                return (B(t.type === L.RichText), yi(e, t));
              case L.VectorSetItem:
                return (B(t.type === L.VectorSetItem), Ti(e, t));
              case L.String:
                return (B(t.type === L.String), Si(e, t, n));
              default:
                Ir(e);
            }
          }));
      })((H ||= {})),
      (Yi = class e {
        sortEntries() {
          this.entries.sort((e, t) => {
            for (let n = 0; n < this.fieldNames.length; n++) {
              let r = e.values[n],
                i = t.values[n],
                a = H.compare(r, i, this.options.collation);
              if (a !== 0) return a;
            }
            return e.pointer.compare(t.pointer);
          });
        }
        static deserialize(t) {
          let n = new Vi(t),
            r = n.readJson(),
            i = n.readUint8(),
            a = [];
          for (let e = 0; e < i; e++) {
            let e = n.readString();
            a.push(e);
          }
          let o = new e(a, { collation: r }),
            s = n.readUint32();
          for (let e = 0; e < s; e++) {
            let e = [];
            for (let t = 0; t < i; t++) {
              let t = H.read(n);
              e.push(t);
            }
            let t = Ji.read(n);
            o.entries.push({ values: e, pointer: t });
          }
          return o;
        }
        serialize() {
          let e = new qi();
          for (let t of (e.writeJson(this.options.collation),
          e.writeUint8(this.fieldNames.length),
          this.fieldNames))
            e.writeString(t);
          for (let t of (this.sortEntries(), e.writeUint32(this.entries.length), this.entries)) {
            let { values: n, pointer: r } = t;
            for (let t of n) H.write(e, t);
            r.write(e);
          }
          return e.subarray();
        }
        addItem(e, t) {
          let n = this.fieldNames.map((t) => e.getField(t) ?? null);
          this.entries.push({ values: n, pointer: t });
        }
        constructor(e, t) {
          ((this.fieldNames = e), (this.options = t), U(this, `entries`, []));
        }
      }),
      (Xi = 3),
      (Zi = 250),
      (Qi = [408, 429, 500, 502, 503, 504]),
      ($i = async (e, t) => {
        let n = 0;
        for (;;) {
          try {
            let r = await fetch(e, t);
            if (!Qi.includes(r.status) || ++n > Xi) return r;
          } catch (e) {
            if (t?.signal?.aborted || ++n > Xi) throw e;
          }
          await Ei(n);
        }
      }),
      (ea = class {
        read(e, t) {
          for (let n of this.chunks) {
            if (e < n.start) break;
            if (e > n.end) continue;
            if (e + t > n.end) break;
            let r = e - n.start,
              i = r + t;
            return n.data.slice(r, i);
          }
          throw Error(`Missing data`);
        }
        write(e, t) {
          let n = e,
            r = n + t.length,
            i = 0,
            a = this.chunks.length;
          for (; i < a; i++) {
            let e = this.chunks[i];
            if ((B(e, `Missing chunk`), !(n > e.end))) {
              if (n > e.start) {
                let r = n - e.start;
                ((t = Oi(e.data.subarray(0, r), t)), (n = e.start));
              }
              break;
            }
          }
          for (; a > i; a--) {
            let e = this.chunks[a - 1];
            if ((B(e, `Missing chunk`), !(r < e.start))) {
              if (r < e.end) {
                let n = r - e.start,
                  i = e.data.subarray(n);
                ((t = Oi(t, i)), (r = e.end));
              }
              break;
            }
          }
          let o = { start: n, end: r, data: t },
            s = a - i;
          this.chunks.splice(i, s, o);
        }
        constructor() {
          U(this, `chunks`, []);
        }
      }),
      (q = class {
        async loadModel() {
          let [e] = await Di(this.options.url, [this.options.range]);
          return (B(e, `Failed to load model`), Yi.deserialize(e));
        }
        async getModel() {
          return (
            (this.modelPromise ??= this.loadModel()),
            (this.model ??= await this.modelPromise),
            this.model
          );
        }
        async lookupItems(e) {
          B(e.length === this.fields.length, `Invalid query length`);
          let t = await this.getModel(),
            n = e.reduce(
              (e, t, n) =>
                e.flatMap((e) => {
                  switch (t.type) {
                    case `All`:
                      return [e];
                    case `Equals`:
                      return this.queryEquals(e, t, n);
                    case `NotEquals`:
                      return this.queryNotEquals(e, t, n);
                    case `LessThan`:
                      return this.queryLessThan(e, t, n);
                    case `GreaterThan`:
                      return this.queryGreaterThan(e, t, n);
                    case `Contains`:
                      return this.queryContains(e, t, n);
                    case `StartsWith`:
                      return this.queryStartsWith(e, t, n);
                    case `EndsWith`:
                      return this.queryEndsWith(e, t, n);
                    default:
                      Ir(t);
                  }
                }),
              [t.entries]
            ),
            r = [];
          for (let e of n)
            for (let t of e) {
              let e = {};
              for (let n = 0; n < this.options.fieldNames.length; n++) {
                let r = this.options.fieldNames[n];
                e[r] = t.values[n];
              }
              r.push({ pointer: t.pointer.toString(), data: e });
            }
          return r;
        }
        queryEquals(e, t, n) {
          let r = this.getLeftMost(e, n, t.value),
            i = this.getRightMost(e, n, t.value),
            a = e.slice(r, i + 1);
          return a.length > 0 ? [a] : [];
        }
        queryNotEquals(e, t, n) {
          let r = this.getLeftMost(e, n, t.value),
            i = this.getRightMost(e, n, t.value),
            a = [],
            o = e.slice(0, r);
          o.length > 0 && a.push(o);
          let s = e.slice(i + 1);
          return (s.length > 0 && a.push(s), a);
        }
        queryLessThan(e, t, n) {
          let r = this.getRightMost(e, n, null);
          if (((e = e.slice(r + 1)), t.inclusive)) {
            let r = this.getRightMost(e, n, t.value),
              i = e.slice(0, r + 1);
            return i.length > 0 ? [i] : [];
          }
          let i = this.getLeftMost(e, n, t.value),
            a = e.slice(0, i);
          return a.length > 0 ? [a] : [];
        }
        queryGreaterThan(e, t, n) {
          let r = this.getRightMost(e, n, null);
          if (((e = e.slice(r + 1)), t.inclusive)) {
            let r = this.getLeftMost(e, n, t.value),
              i = e.slice(r);
            return i.length > 0 ? [i] : [];
          }
          let i = this.getRightMost(e, n, t.value),
            a = e.slice(i + 1);
          return a.length > 0 ? [a] : [];
        }
        queryContains(e, t, n) {
          return this.findItems(e, n, (e) => {
            if (e?.type !== L.String || t.value?.type !== L.String) return !1;
            let n = e.value,
              r = t.value.value;
            return (
              this.collation.type === 0 && ((n = n.toLowerCase()), (r = r.toLowerCase())),
              n.includes(r)
            );
          });
        }
        queryStartsWith(e, t, n) {
          return this.findItems(e, n, (e) => {
            if (e?.type !== L.String || t.value?.type !== L.String) return !1;
            let n = e.value,
              r = t.value.value;
            return (
              this.collation.type === 0 && ((n = n.toLowerCase()), (r = r.toLowerCase())),
              n.startsWith(r)
            );
          });
        }
        queryEndsWith(e, t, n) {
          return this.findItems(e, n, (e) => {
            if (e?.type !== L.String || t.value?.type !== L.String) return !1;
            let n = e.value,
              r = t.value.value;
            return (
              this.collation.type === 0 && ((n = n.toLowerCase()), (r = r.toLowerCase())),
              n.endsWith(r)
            );
          });
        }
        getLeftMost(e, t, n) {
          let r = 0,
            i = e.length;
          for (; r < i;) {
            let a = (r + i) >> 1,
              o = e[a].values[t];
            0 > H.compare(o, n, this.collation) ? (r = a + 1) : (i = a);
          }
          return r;
        }
        getRightMost(e, t, n) {
          let r = 0,
            i = e.length;
          for (; r < i;) {
            let a = (r + i) >> 1,
              o = e[a].values[t];
            H.compare(o, n, this.collation) > 0 ? (i = a) : (r = a + 1);
          }
          return i - 1;
        }
        findItems(e, t, n) {
          let r = [],
            i = 0;
          for (let a = 0; a < e.length; a++) {
            let o = e[a].values[t];
            if (!n(o)) {
              if (i < a) {
                let t = e.slice(i, a);
                r.push(t);
              }
              i = a + 1;
            }
          }
          if (i < e.length) {
            let t = e.slice(i);
            r.push(t);
          }
          return r;
        }
        constructor(e) {
          ((this.options = e),
            U(this, `schema`),
            U(this, `fields`),
            U(this, `supportedLookupTypes`, [
              `All`,
              `Equals`,
              `NotEquals`,
              `LessThan`,
              `GreaterThan`,
              `Contains`,
              `StartsWith`,
              `EndsWith`,
            ]),
            U(this, `modelPromise`),
            U(this, `model`),
            U(this, `collation`));
          let t = {},
            n = [];
          for (let e of this.options.fieldNames) {
            let r = this.options.collectionSchema[e];
            (B(r, `Missing definition for field`, e),
              (t[e] = r),
              n.push({ type: `Identifier`, name: e }));
          }
          ((this.schema = t), (this.fields = n), (this.collation = this.options.collation));
        }
      }),
      (ta = class e {
        static read(t) {
          let n = new e(),
            r = t.readUint16();
          for (let e = 0; e < r; e++) {
            let e = t.readString(),
              r = H.read(t);
            n.setField(e, r);
          }
          return n;
        }
        write(e) {
          for (let [t, n] of (e.writeUint16(this.fields.size), this.fields))
            (e.writeString(t), H.write(e, n));
        }
        getData() {
          let e = {};
          for (let [t, n] of this.fields) e[t] = n;
          return e;
        }
        setField(e, t) {
          this.fields.set(e, t);
        }
        getField(e) {
          return this.fields.get(e);
        }
        constructor() {
          U(this, `fields`, /* @__PURE__ */ new Map());
        }
      }),
      (na = class {
        scanItems() {
          return (
            (this.itemsPromise ??= $i(this.url).then(async (e) => {
              if (!e.ok) throw Error(`Request failed: ${e.status} ${e.statusText}`);
              let t = await e.arrayBuffer(),
                n = new Vi(new Uint8Array(t)),
                r = [],
                i = n.readUint32();
              for (let e = 0; e < i; e++) {
                let e = n.getOffset(),
                  t = ta.read(n),
                  i = n.getOffset() - e,
                  a = new Ji(this.id, e, i).toString(),
                  o = { pointer: a, data: t.getData() };
                (this.itemLoader.prime(a, o), r.push(o));
              }
              return r;
            })),
            this.itemsPromise
          );
        }
        resolveItem(e) {
          return this.itemLoader.load(e);
        }
        constructor(e, t) {
          ((this.id = e),
            (this.url = t),
            U(this, `itemsPromise`),
            U(
              this,
              `itemLoader`,
              new Bi.default(
                async (e) => {
                  let t = e.map((e) => {
                    let t = Ji.fromString(e);
                    return { from: t.offset, to: t.offset + t.length };
                  });
                  return (await Di(this.url, t)).map((t, n) => {
                    let r = new Vi(t),
                      i = ta.read(r),
                      a = e[n];
                    return (B(a, `Missing pointer`), { pointer: a, data: i.getData() });
                  });
                },
                { maxBatchSize: 250 }
              )
            ));
        }
      }),
      (ra = class {
        async scanItems() {
          return (await Promise.all(this.chunks.map(async (e) => e.scanItems()))).flat();
        }
        resolveItems(e) {
          return Promise.all(
            e.map((e) => {
              let t = Ji.fromString(e),
                n = this.chunks[t.chunkId];
              return (B(n, `Missing chunk`), n.resolveItem(e));
            })
          );
        }
        compareItems(e, t) {
          let n = Ji.fromString(e.pointer),
            r = Ji.fromString(t.pointer);
          return n.compare(r);
        }
        compareValues(e, t, n) {
          return H.compare(e, t, n);
        }
        constructor(e) {
          ((this.options = e),
            U(this, `id`),
            U(this, `schema`),
            U(this, `indexes`),
            U(this, `resolveRichText`),
            U(this, `resolveVectorSetItem`),
            U(this, `chunks`),
            (this.chunks = this.options.chunks.map((e, t) => new na(t, e))),
            (this.schema = e.schema),
            (this.indexes = e.indexes),
            (this.resolveRichText = e.resolveRichText),
            (this.resolveVectorSetItem = e.resolveVectorSetItem),
            (this.id = e.id));
        }
      }));
  }))();
}
function aa(e) {
  return typeof e == `object` && !!e && !(/*#__PURE__*/ ae(e)) && ca in e;
}
function oa(e, ...t) {
  if (!e) throw Error(`Assertion Error` + (t.length > 0 ? `: ` + t.join(` `) : ``));
}
function sa(e) {
  let t = /* @__PURE__ */ new Map();
  return (n) => {
    let r = t.get(n);
    if (r) return r;
    let a = (function t(n) {
      switch (n[0]) {
        case 1: {
          let [, ...e] = n,
            r = e.map(t);
          return /*#__PURE__*/ ne(i, void 0, ...r);
        }
        case 2: {
          let [, e, ...r] = n,
            i = r.map(t);
          return /*#__PURE__*/ ne(Ae, e, ...i);
        }
        case 3: {
          let [, r, i, a, o] = n;
          for (let e of a) {
            let n = i[e];
            n && (i[e] = t(n));
          }
          for (let t of o) {
            let n = i[t];
            if (typeof n != `string`) continue;
            let r = e[n];
            r && (aa(r) && r.preload(), (i[t] = r));
          }
          let s = e[r];
          return (
            oa(s, `Module not found`),
            aa(s) && s.preload(),
            /*#__PURE__*/ f(Oe, {
              componentIdentifier: r,
              children: (e) => /*#__PURE__*/ f(ke, { component: s, props: { ...e, ...i } }),
            })
          );
        }
        case 4: {
          let [, e, r, ...i] = n,
            a = i.map(t);
          return ne(e === `a` ? _.a : e, r, ...a);
        }
        case 5: {
          let [, e] = n;
          return e;
        }
      }
    })(JSON.parse(n));
    return (t.set(n, a), a);
  };
}
var J, ca, la;
function ua() {
  return (ua = e(() => {
    (o(),
      m(),
      E(),
      l(),
      g !== void 0 && g.requestIdleCallback,
      (ca = `preload`),
      (la =
        (((J = la || {})[(J.Fragment = 1)] = `Fragment`),
        (J[(J.Link = 2)] = `Link`),
        (J[(J.Module = 3)] = `Module`),
        (J[(J.Tag = 4)] = `Tag`),
        (J[(J.Text = 5)] = `Text`),
        J)));
  }))();
}
var Y, da, fa, pa, ma, ha, ga, _a, va, ya, ba, xa, Sa, Ca, wa, Ta, Ea, Da;
function Oa() {
  return (Oa = e(() => {
    (E(),
      ia(),
      ua(),
      (Y = {
        createdAt: { isNullable: !0, type: L.Date },
        e3VwIB7_5: { isNullable: !0, type: L.String },
        id: { isNullable: !1, type: L.String },
        J2Q4Ng6I9: { isNullable: !0, type: L.ResponsiveImage },
        nextItemId: { isNullable: !0, type: L.String },
        nNuKvSOTa: { isNullable: !0, type: L.String },
        pbjCx2pxk: { isNullable: !0, type: L.String },
        previousItemId: { isNullable: !0, type: L.String },
        qt6AOE6m2: { isNullable: !0, type: L.String },
        tE9QHzDgY: { isNullable: !0, type: L.Boolean },
        updatedAt: { isNullable: !0, type: L.Date },
      }),
      (da = [`id`]),
      (fa = { type: 1 }),
      (pa = [`previousItemId`]),
      (ma = [`nextItemId`]),
      (ha = [`id`, `nNuKvSOTa`]),
      (ga = [`nNuKvSOTa`, `id`]),
      (_a = [`tE9QHzDgY`]),
      (va = { type: 0 }),
      (ya = [`e3VwIB7_5`]),
      (ba = [`pbjCx2pxk`]),
      (xa = [`qt6AOE6m2`]),
      (Sa = [`J2Q4Ng6I9`]),
      (Ca = [`nNuKvSOTa`]),
      (wa = []),
      (Ta = (e) => {
        let t = wa[e];
        if (t) return t().then((e) => e.default);
      }),
      (Ea = sa({})),
      new je(),
      (Da = {
        collectionByLocaleId: {
          default: new ra({
            chunks: [
              new URL(
                `./M1cbqPdVs-chunk-default-0.framercms`,
                `https://framerusercontent.com/modules/c7GGGTl6OZ3SAoHGfIN5/LOYisre6DybrMXVodXo4/M1cbqPdVs.js`
              ).href.replace(`/modules/`, `/cms/`),
            ],
            id: `21ec67a7-ef78-43f3-aa15-809725d33ba7default`,
            indexes: [
              new q({
                collation: fa,
                collectionSchema: Y,
                fieldNames: da,
                range: { from: 0, to: 313 },
                url: new URL(
                  `./M1cbqPdVs-indexes-default-0.framercms`,
                  `https://framerusercontent.com/modules/c7GGGTl6OZ3SAoHGfIN5/LOYisre6DybrMXVodXo4/M1cbqPdVs.js`
                ).href.replace(`/modules/`, `/cms/`),
              }),
              new q({
                collation: fa,
                collectionSchema: Y,
                fieldNames: pa,
                range: { from: 313, to: 625 },
                url: new URL(
                  `./M1cbqPdVs-indexes-default-0.framercms`,
                  `https://framerusercontent.com/modules/c7GGGTl6OZ3SAoHGfIN5/LOYisre6DybrMXVodXo4/M1cbqPdVs.js`
                ).href.replace(`/modules/`, `/cms/`),
              }),
              new q({
                collation: fa,
                collectionSchema: Y,
                fieldNames: ma,
                range: { from: 625, to: 933 },
                url: new URL(
                  `./M1cbqPdVs-indexes-default-0.framercms`,
                  `https://framerusercontent.com/modules/c7GGGTl6OZ3SAoHGfIN5/LOYisre6DybrMXVodXo4/M1cbqPdVs.js`
                ).href.replace(`/modules/`, `/cms/`),
              }),
              new q({
                collation: fa,
                collectionSchema: Y,
                fieldNames: ha,
                range: { from: 933, to: 1470 },
                url: new URL(
                  `./M1cbqPdVs-indexes-default-0.framercms`,
                  `https://framerusercontent.com/modules/c7GGGTl6OZ3SAoHGfIN5/LOYisre6DybrMXVodXo4/M1cbqPdVs.js`
                ).href.replace(`/modules/`, `/cms/`),
              }),
              new q({
                collation: fa,
                collectionSchema: Y,
                fieldNames: ga,
                range: { from: 1470, to: 2007 },
                url: new URL(
                  `./M1cbqPdVs-indexes-default-0.framercms`,
                  `https://framerusercontent.com/modules/c7GGGTl6OZ3SAoHGfIN5/LOYisre6DybrMXVodXo4/M1cbqPdVs.js`
                ).href.replace(`/modules/`, `/cms/`),
              }),
              new q({
                collation: va,
                collectionSchema: Y,
                fieldNames: _a,
                range: { from: 2007, to: 2183 },
                url: new URL(
                  `./M1cbqPdVs-indexes-default-0.framercms`,
                  `https://framerusercontent.com/modules/c7GGGTl6OZ3SAoHGfIN5/LOYisre6DybrMXVodXo4/M1cbqPdVs.js`
                ).href.replace(`/modules/`, `/cms/`),
              }),
              new q({
                collation: va,
                collectionSchema: Y,
                fieldNames: ya,
                range: { from: 2183, to: 2536 },
                url: new URL(
                  `./M1cbqPdVs-indexes-default-0.framercms`,
                  `https://framerusercontent.com/modules/c7GGGTl6OZ3SAoHGfIN5/LOYisre6DybrMXVodXo4/M1cbqPdVs.js`
                ).href.replace(`/modules/`, `/cms/`),
              }),
              new q({
                collation: va,
                collectionSchema: Y,
                fieldNames: ba,
                range: { from: 2536, to: 3017 },
                url: new URL(
                  `./M1cbqPdVs-indexes-default-0.framercms`,
                  `https://framerusercontent.com/modules/c7GGGTl6OZ3SAoHGfIN5/LOYisre6DybrMXVodXo4/M1cbqPdVs.js`
                ).href.replace(`/modules/`, `/cms/`),
              }),
              new q({
                collation: va,
                collectionSchema: Y,
                fieldNames: xa,
                range: { from: 3017, to: 4295 },
                url: new URL(
                  `./M1cbqPdVs-indexes-default-0.framercms`,
                  `https://framerusercontent.com/modules/c7GGGTl6OZ3SAoHGfIN5/LOYisre6DybrMXVodXo4/M1cbqPdVs.js`
                ).href.replace(`/modules/`, `/cms/`),
              }),
              new q({
                collation: va,
                collectionSchema: Y,
                fieldNames: Sa,
                range: { from: 4295, to: 9558 },
                url: new URL(
                  `./M1cbqPdVs-indexes-default-0.framercms`,
                  `https://framerusercontent.com/modules/c7GGGTl6OZ3SAoHGfIN5/LOYisre6DybrMXVodXo4/M1cbqPdVs.js`
                ).href.replace(`/modules/`, `/cms/`),
              }),
              new q({
                collation: va,
                collectionSchema: Y,
                fieldNames: Ca,
                range: { from: 9558, to: 9921 },
                url: new URL(
                  `./M1cbqPdVs-indexes-default-0.framercms`,
                  `https://framerusercontent.com/modules/c7GGGTl6OZ3SAoHGfIN5/LOYisre6DybrMXVodXo4/M1cbqPdVs.js`
                ).href.replace(`/modules/`, `/cms/`),
              }),
            ],
            resolveRichText: Ea,
            resolveVectorSetItem: Ta,
            schema: Y,
          }),
        },
        displayName: `Testimonials`,
        id: `21ec67a7-ef78-43f3-aa15-809725d33ba7`,
      }),
      v(Da, {
        tE9QHzDgY: { defaultValue: !0, title: `Active`, type: L.Boolean },
        e3VwIB7_5: { defaultValue: ``, title: `Name`, type: L.String },
        pbjCx2pxk: { defaultValue: ``, title: `Title`, type: L.String },
        qt6AOE6m2: { defaultValue: ``, displayTextArea: !0, title: `Testimonial`, type: L.String },
        J2Q4Ng6I9: { title: `Profile Picture`, type: L.ResponsiveImage },
        nNuKvSOTa: { preventLocalization: !1, title: `Slug`, type: L.String },
        createdAt: { title: `Created`, type: L.Date },
        updatedAt: { title: `Updated`, type: L.Date },
        previousItemId: {
          dataIdentifier: `local-module:collection/M1cbqPdVs:default`,
          title: `Previous`,
          type: L.CollectionReference,
        },
        nextItemId: {
          dataIdentifier: `local-module:collection/M1cbqPdVs:default`,
          title: `Next`,
          type: L.CollectionReference,
        },
      }));
  }))();
}
var ka,
  Aa,
  ja,
  Ma,
  Na,
  Pa,
  Fa,
  Ia,
  La,
  X,
  Ra,
  za,
  Ba,
  Va,
  Ha,
  Ua,
  Wa,
  Ga,
  Ka,
  qa,
  Ja,
  Ya,
  Xa,
  Za,
  Qa,
  $a,
  eo,
  to,
  no,
  ro,
  Z,
  io,
  ao,
  oo,
  so,
  Q,
  $,
  co,
  lo,
  uo,
  fo,
  po,
  mo,
  ho,
  go,
  _o,
  vo,
  yo,
  bo,
  xo,
  So,
  Co,
  wo,
  To,
  Eo,
  Do,
  Oo,
  ko,
  Ao,
  jo,
  Mo;
function No() {
  return (No = e(() => {
    (m(),
      E(),
      pe(),
      l(),
      Lt(),
      Vn(),
      Yn(),
      Xe(),
      rr(),
      ur(),
      vr(),
      Er(),
      Qe(),
      Pr(),
      Pe(),
      $e(),
      tt(),
      at(),
      ut(),
      it(),
      _t(),
      Ue(),
      nt(),
      ft(),
      Oa(),
      bt(),
      Et(),
      Ye(),
      Ie(),
      Ke(),
      st(),
      Ot(),
      (ka = Se(w)),
      (Aa = y(qe)),
      (ja = Se(M)),
      (Ma = y(yt)),
      (Na = Se(F)),
      (Pa = we(_.div)),
      (Fa = we(w)),
      (Ia = y(Ze)),
      (La = y(et)),
      (X = we(M)),
      (Ra = y(rt)),
      (za = y(ht)),
      (Ba = y(ot)),
      (Va = y(z)),
      (Ha = y(Fe)),
      (Ua = y(ct)),
      (Wa = y(lt)),
      (Ga = y(vt)),
      (Ka = y(On)),
      (qa = y(pt)),
      (Ja = {
        Ue6QXWSr_: `(max-width: 809.98px)`,
        uX81zskxr: `(min-width: 810px) and (max-width: 1199.98px)`,
        WQLkyLRf1: `(min-width: 1200px)`,
      }),
      (Ya = () => typeof document < `u`),
      (Xa = []),
      (Za = `framer-jiuon`),
      (Qa = {
        Ue6QXWSr_: `framer-v-1jgxl8m`,
        uX81zskxr: `framer-v-419f7c`,
        WQLkyLRf1: `framer-v-72rtr7`,
      }),
      ($a = (e, t, n) => (e && t ? `position` : n)),
      (eo = {
        effect: {
          filter: `blur(3px)`,
          opacity: 0.001,
          rotate: 0,
          scale: 1,
          skewX: 0,
          skewY: 0,
          x: 0,
          y: 5,
        },
        repeat: !1,
        startDelay: 0.1,
        tokenization: `word`,
        transition: { delay: 0.02, duration: 0.8, ease: [0.6, 0, 0.4, 1], type: `tween` },
        trigger: `onMount`,
        type: `appear`,
      }),
      (to = {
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
      (no = {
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
      (ro = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: { bounce: 0.1, delay: 0.5, duration: 1.2, type: `spring` },
        x: 0,
        y: 0,
      }),
      (Z = (...e) => {
        for (let t of e) if (t && typeof t == `string`) return t;
      }),
      (io = (e, t) => `translateX(-50%) ${t}`),
      (ao = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: { bounce: 0.1, delay: 1, duration: 1.2, type: `spring` },
        x: 0,
        y: 0,
      }),
      (oo = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: { bounce: 0.1, delay: 0, duration: 2.4, type: `spring` },
        x: 0,
        y: 0,
      }),
      (so = {
        opacity: 0.001,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1.2,
        skewX: 0,
        skewY: 0,
        x: 0,
        y: 0,
      }),
      (Q = {
        opacity: 0,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        x: 0,
        y: 32,
      }),
      ($ = { bounce: 0.2, delay: 0.2, duration: 1.2, type: `spring` }),
      (co = { bounce: 0.2, delay: 0.4, duration: 1.2, type: `spring` }),
      (lo = { bounce: 0.2, delay: 0.6, duration: 1.2, type: `spring` }),
      (uo = (e, t) => {
        if (e && typeof e == `object`) return { ...e, alt: t };
      }),
      (fo = {
        opacity: 0,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        x: 128,
        y: 0,
      }),
      (po = (e) => typeof e == `number` && e % 2 == 1),
      (mo = (e, t) => `IK5cgW028`),
      (ho = (e) =>
        typeof e == `object` && e && typeof e.src == `string`
          ? e
          : typeof e == `string`
            ? { src: e }
            : void 0),
      (go = () => ({
        from: { alias: `XmXEQEcKa`, data: Da, type: `Collection` },
        limit: { type: `LiteralValue`, value: 4 },
        select: [
          { collection: `XmXEQEcKa`, name: `qt6AOE6m2`, type: `Identifier` },
          { collection: `XmXEQEcKa`, name: `J2Q4Ng6I9`, type: `Identifier` },
          { collection: `XmXEQEcKa`, name: `e3VwIB7_5`, type: `Identifier` },
          { collection: `XmXEQEcKa`, name: `pbjCx2pxk`, type: `Identifier` },
          { collection: `XmXEQEcKa`, name: `nNuKvSOTa`, type: `Identifier` },
          { collection: `XmXEQEcKa`, name: `id`, type: `Identifier` },
        ],
        where: { collection: `XmXEQEcKa`, name: `tE9QHzDgY`, type: `Identifier` },
      })),
      (_o = () => ({
        from: { alias: `XmXEQEcKa`, data: Da, type: `Collection` },
        limit: { type: `LiteralValue`, value: 6 },
        select: [
          { collection: `XmXEQEcKa`, name: `qt6AOE6m2`, type: `Identifier` },
          { collection: `XmXEQEcKa`, name: `J2Q4Ng6I9`, type: `Identifier` },
          { collection: `XmXEQEcKa`, name: `e3VwIB7_5`, type: `Identifier` },
          { collection: `XmXEQEcKa`, name: `pbjCx2pxk`, type: `Identifier` },
          { collection: `XmXEQEcKa`, name: `nNuKvSOTa`, type: `Identifier` },
          { collection: `XmXEQEcKa`, name: `id`, type: `Identifier` },
        ],
        where: { collection: `XmXEQEcKa`, name: `tE9QHzDgY`, type: `Identifier` },
      })),
      (vo = ({ query: e, pageSize: t, children: n }) => n(ge(e))),
      (yo = { bounce: 0.2, delay: 0.3, duration: 1.2, type: `spring` }),
      (bo = () => ({
        from: { alias: `uDU3b7ttp`, data: Da, type: `Collection` },
        limit: { type: `LiteralValue`, value: 4 },
        offset: { type: `LiteralValue`, value: 4 },
        select: [
          { collection: `uDU3b7ttp`, name: `qt6AOE6m2`, type: `Identifier` },
          { collection: `uDU3b7ttp`, name: `J2Q4Ng6I9`, type: `Identifier` },
          { collection: `uDU3b7ttp`, name: `e3VwIB7_5`, type: `Identifier` },
          { collection: `uDU3b7ttp`, name: `pbjCx2pxk`, type: `Identifier` },
          { collection: `uDU3b7ttp`, name: `nNuKvSOTa`, type: `Identifier` },
          { collection: `uDU3b7ttp`, name: `id`, type: `Identifier` },
        ],
        where: { collection: `uDU3b7ttp`, name: `tE9QHzDgY`, type: `Identifier` },
      })),
      (xo = () => ({
        from: { alias: `uDU3b7ttp`, data: Da, type: `Collection` },
        limit: { type: `LiteralValue`, value: 6 },
        offset: { type: `LiteralValue`, value: 6 },
        select: [
          { collection: `uDU3b7ttp`, name: `qt6AOE6m2`, type: `Identifier` },
          { collection: `uDU3b7ttp`, name: `J2Q4Ng6I9`, type: `Identifier` },
          { collection: `uDU3b7ttp`, name: `e3VwIB7_5`, type: `Identifier` },
          { collection: `uDU3b7ttp`, name: `pbjCx2pxk`, type: `Identifier` },
          { collection: `uDU3b7ttp`, name: `nNuKvSOTa`, type: `Identifier` },
          { collection: `uDU3b7ttp`, name: `id`, type: `Identifier` },
        ],
        where: { collection: `uDU3b7ttp`, name: `tE9QHzDgY`, type: `Identifier` },
      })),
      (So = () => ({
        from: { alias: `sCszpJOYn`, data: Da, type: `Collection` },
        limit: { type: `LiteralValue`, value: 4 },
        offset: { type: `LiteralValue`, value: 8 },
        select: [
          { collection: `sCszpJOYn`, name: `qt6AOE6m2`, type: `Identifier` },
          { collection: `sCszpJOYn`, name: `J2Q4Ng6I9`, type: `Identifier` },
          { collection: `sCszpJOYn`, name: `e3VwIB7_5`, type: `Identifier` },
          { collection: `sCszpJOYn`, name: `pbjCx2pxk`, type: `Identifier` },
          { collection: `sCszpJOYn`, name: `nNuKvSOTa`, type: `Identifier` },
          { collection: `sCszpJOYn`, name: `id`, type: `Identifier` },
        ],
        where: { collection: `sCszpJOYn`, name: `tE9QHzDgY`, type: `Identifier` },
      })),
      (Co = {
        opacity: 0,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        x: 0,
        y: 40,
      }),
      (wo = { delay: 0.4, duration: 1, ease: [0.12, 0.23, 0.17, 0.99], type: `tween` }),
      (To = { damping: 80, delay: 0.2, mass: 1, stiffness: 250, type: `spring` }),
      (Eo = { Desktop: `WQLkyLRf1`, Phone: `Ue6QXWSr_`, Tablet: `uX81zskxr` }),
      (Do = ({ value: e }) =>
        P()
          ? null
          : /*#__PURE__*/ f(`style`, {
              dangerouslySetInnerHTML: { __html: e },
              "data-framer-html-style": ``,
            })),
      (Oo = ({ height: e, id: t, width: n, ...r }) => ({
        ...r,
        variant: Eo[r.variant] ?? r.variant ?? `WQLkyLRf1`,
      })),
      (ko = /*#__PURE__*/ p(function (e, t) {
        let n = u(null),
          r = t ?? n;
        oe();
        let { activeLocale: a, contentLocale: o, setLocale: c } = Ne(),
          l = ye(),
          { style: ee, className: ne, layoutId: ie, variant: ae, ...p } = Oo(e),
          m = s(() => kt({}, o), [o]);
        ve(m);
        let [h, g] = be(ae, Ja, !1),
          se = D(Za, Dt, Le, gt, ze, Ct, Je),
          ce = re(De)?.isLayoutTemplate,
          le = !!re(ue)?.transition?.layout,
          de = $a(ce, le),
          pe = x(`hfnUkahzr`),
          me = u(null);
        Me();
        let v = u(null),
          y = x(`NaRQBQQTm`),
          C = x(`cxd8oMBHa`),
          E = u(null),
          O = x(`bzTXWt2Uk`),
          he = u(null),
          ge = u(null),
          A = x(`SW2EJl4ld`),
          j = u(null),
          N = x(`IoC4zWlMZ`),
          P = x(`BjWTBQtim`),
          xe = u(null),
          Se = () => !Ya() || h !== `Ue6QXWSr_`,
          Ce = () => !Ya() || ![`uX81zskxr`, `Ue6QXWSr_`].includes(h),
          we = x(`P4Z2SoAIK`),
          L = u(null),
          Oe = x(`RWILkE9kk`),
          ke = u(null);
        return (
          Te({}),
          /*#__PURE__*/ f(De.Provider, {
            value: {
              activeVariantId: h,
              humanReadableVariantMap: Eo,
              primaryVariantId: `WQLkyLRf1`,
              variantClassNames: Qa,
            },
            children: /*#__PURE__*/ d(fe, {
              id: ie ?? `augiA20Il`,
              children: [
                /*#__PURE__*/ f(Do, {
                  value: `html body { background: var(--token-16f611a0-10c0-49b1-98b2-1a599986ff2e, rgb(250, 250, 250)); }`,
                }),
                /*#__PURE__*/ f(_.div, {
                  ...p,
                  className: D(se, `framer-72rtr7`, ne),
                  ref: r,
                  style: { ...ee },
                  children: /*#__PURE__*/ d(_.main, {
                    className: `framer-mvy7dn`,
                    "data-framer-name": `Main`,
                    layout: de,
                    children: [
                      /*#__PURE__*/ d(`section`, {
                        className: `framer-lduc42`,
                        "data-framer-name": `Hero`,
                        id: pe,
                        ref: me,
                        children: [
                          /*#__PURE__*/ d(`div`, {
                            className: `framer-1w549hc`,
                            "data-framer-name": `Container`,
                            children: [
                              /*#__PURE__*/ d(`div`, {
                                className: `framer-eyc5c6`,
                                "data-framer-name": `Content Wrapper`,
                                children: [
                                  /*#__PURE__*/ d(`div`, {
                                    className: `framer-1n93bzo`,
                                    "data-framer-name": `Title + Subtitle`,
                                    children: [
                                      /*#__PURE__*/ f(w, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ f(i, {
                                          children: /*#__PURE__*/ d(`h1`, {
                                            className: `framer-styles-preset-s5fotf`,
                                            "data-styles-preset": `IXvLG8J6p`,
                                            dir: `auto`,
                                            children: [
                                              /*#__PURE__*/ f(`code`, {
                                                children: `Words that work.`,
                                              }),
                                              ` `,
                                              /*#__PURE__*/ f(`code`, {
                                                children: `Every single time.`,
                                              }),
                                            ],
                                          }),
                                        }),
                                        className: `framer-qm9f4a`,
                                        "data-framer-name": `Title`,
                                        effect: eo,
                                        fonts: [`Inter`],
                                        verticalAlignment: `center`,
                                        withExternalLayout: !0,
                                      }),
                                      /*#__PURE__*/ f(ka, {
                                        __fromCanvasComponent: !0,
                                        animate: to,
                                        children: /*#__PURE__*/ f(i, {
                                          children: /*#__PURE__*/ f(`p`, {
                                            className: `framer-styles-preset-1jyfdru`,
                                            "data-styles-preset": `nBG6kvhVn`,
                                            dir: `auto`,
                                            style: {
                                              "--framer-text-alignment": `center`,
                                              "--framer-text-color": `var(--token-1ef9e3a0-a7df-44ca-bec3-2c6070b20405, rgb(255, 255, 255))`,
                                            },
                                            children: `An AI content tool that writes, tracks, and scales your team's output.`,
                                          }),
                                        }),
                                        className: `framer-1hirrda`,
                                        "data-framer-appear-id": `1hirrda`,
                                        "data-framer-name": `Subtitle`,
                                        fonts: [`Inter`],
                                        initial: no,
                                        optimized: !0,
                                        verticalAlignment: `center`,
                                        withExternalLayout: !0,
                                      }),
                                    ],
                                  }),
                                  /*#__PURE__*/ f(_e, {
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
                                      /*#__PURE__*/ f(I, {
                                        height: 44,
                                        y: (l?.y || 0) + 376,
                                        children: /*#__PURE__*/ f(ja, {
                                          animate: ro,
                                          className: `framer-ejenuz-container`,
                                          "data-framer-appear-id": `ejenuz`,
                                          initial: no,
                                          nodeId: `JmcQeTLSL`,
                                          optimized: !0,
                                          rendersWithMotion: !0,
                                          scopeId: `augiA20Il`,
                                          children: /*#__PURE__*/ f(b, {
                                            breakpoint: h,
                                            overrides: {
                                              Ue6QXWSr_: {
                                                gQthYzA39: e[2],
                                                variant: Z(`eZWJxuKbN`),
                                              },
                                              uX81zskxr: { gQthYzA39: e[1] },
                                            },
                                            children: /*#__PURE__*/ f(qe, {
                                              El9F8HrxX: !1,
                                              gQthYzA39: e[0],
                                              height: `100%`,
                                              id: `JmcQeTLSL`,
                                              jMQ3m6yRn: `Try for free`,
                                              layoutId: `JmcQeTLSL`,
                                              style: { height: `100%` },
                                              variant: Z(`sdqZYQAlU`),
                                              width: `100%`,
                                            }),
                                          }),
                                        }),
                                      }),
                                  }),
                                ],
                              }),
                              /*#__PURE__*/ f(I, {
                                height: 42,
                                y: (l?.y || 0) + 894,
                                children: /*#__PURE__*/ f(ja, {
                                  animate: ao,
                                  className: `framer-fuffld-container`,
                                  "data-framer-appear-id": `fuffld`,
                                  initial: no,
                                  nodeId: `cPORzkp2f`,
                                  optimized: !0,
                                  rendersWithMotion: !0,
                                  scopeId: `augiA20Il`,
                                  transformTemplate: io,
                                  children: /*#__PURE__*/ f(yt, {
                                    height: `100%`,
                                    id: `cPORzkp2f`,
                                    layoutId: `cPORzkp2f`,
                                    variant: Z(`BvGbG_3T5`),
                                    width: `100%`,
                                  }),
                                }),
                              }),
                            ],
                          }),
                          /*#__PURE__*/ f(Pa, {
                            __framer__adjustPosition: !1,
                            __framer__offset: 0,
                            __framer__parallaxTransformEnabled: !0,
                            __framer__speed: 60,
                            __framer__spring: {
                              bounce: 0.2,
                              damping: 60,
                              delay: 0,
                              duration: 0.3,
                              durationBasedSpring: !1,
                              ease: [0.44, 0, 0.56, 1],
                              mass: 1,
                              stagger: 0,
                              stiffness: 360,
                              type: `spring`,
                            },
                            __framer__styleTransformEffectEnabled: !0,
                            __framer__transformTargets: [
                              {
                                target: {
                                  opacity: 1,
                                  rotate: 0,
                                  rotateX: 0,
                                  rotateY: 0,
                                  scale: 1,
                                  skewX: 0,
                                  skewY: 0,
                                  x: 0,
                                  y: 0,
                                },
                              },
                              {
                                offset: 40,
                                ref: v,
                                target: {
                                  opacity: 0.5,
                                  rotate: 0,
                                  rotateX: 0,
                                  rotateY: 0,
                                  scale: 1,
                                  skewX: 0,
                                  skewY: 0,
                                  x: 0,
                                  y: 0,
                                },
                              },
                            ],
                            __framer__transformTrigger: `onScrollTarget`,
                            __framer__transformViewportThreshold: 1,
                            __perspectiveFX: !1,
                            __targetOpacity: 1,
                            className: `framer-1e3wfw0`,
                            "data-framer-name": `Background`,
                            children: /*#__PURE__*/ f(Na, {
                              animate: oo,
                              background: {
                                alt: `Cinematic desert landscape at dusk with a lone silhouette standing before a warm amber glow, surrounded by dark rolling hills and a deep blue sky.`,
                                fit: `fill`,
                                intrinsicHeight: 1511,
                                intrinsicWidth: 2696,
                                loading: T(l?.y || 0),
                                pixelHeight: 1511,
                                pixelWidth: 2696,
                                sizes: l?.width || `100vw`,
                                src: `../../assets/images/ro6i79EOvzrYuRqMtGWmH5OnP0k-46c967.png`,
                                srcSet: `../../assets/images/ro6i79EOvzrYuRqMtGWmH5OnP0k-362f47.png 512w,../../assets/images/ro6i79EOvzrYuRqMtGWmH5OnP0k-2989ba.png 1024w,../../assets/images/ro6i79EOvzrYuRqMtGWmH5OnP0k.png 2048w,../../assets/images/ro6i79EOvzrYuRqMtGWmH5OnP0k-46c967.png 2696w`,
                              },
                              className: `framer-1t3eg77`,
                              "data-framer-appear-id": `1t3eg77`,
                              initial: so,
                              optimized: !0,
                            }),
                          }),
                        ],
                      }),
                      /*#__PURE__*/ f(`section`, {
                        className: `framer-bvmj99`,
                        "data-framer-name": `Benefits`,
                        id: y,
                        ref: v,
                        children: /*#__PURE__*/ d(`div`, {
                          className: `framer-u0n3by`,
                          "data-framer-name": `Container`,
                          children: [
                            /*#__PURE__*/ f(Fa, {
                              __framer__animate: { transition: $ },
                              __framer__animateOnce: !0,
                              __framer__enter: Q,
                              __framer__styleAppearEffectEnabled: !0,
                              __framer__threshold: 0.5,
                              __fromCanvasComponent: !0,
                              __perspectiveFX: !1,
                              __targetOpacity: 1,
                              children: /*#__PURE__*/ f(i, {
                                children: /*#__PURE__*/ d(`h2`, {
                                  className: `framer-styles-preset-1apj62e`,
                                  "data-styles-preset": `V4a6qjpM2`,
                                  dir: `auto`,
                                  style: { "--framer-text-alignment": `center` },
                                  children: [
                                    `The way teams work is changing. `,
                                    /*#__PURE__*/ f(`span`, {
                                      style: {
                                        "--framer-text-color": `var(--token-7a4abf4f-f022-4317-96d1-4d64f8c7d124, rgb(139, 147, 165))`,
                                      },
                                      children: `Most are still catching up.`,
                                    }),
                                  ],
                                }),
                              }),
                              className: `framer-1rdn8q8`,
                              "data-framer-name": `Title`,
                              fonts: [`Inter`],
                              verticalAlignment: `center`,
                              withExternalLayout: !0,
                            }),
                            /*#__PURE__*/ d(`div`, {
                              className: `framer-17uazxl`,
                              "data-framer-name": `Cards`,
                              children: [
                                /*#__PURE__*/ f(Pa, {
                                  __framer__animate: { transition: $ },
                                  __framer__animateOnce: !0,
                                  __framer__enter: Q,
                                  __framer__styleAppearEffectEnabled: !0,
                                  __framer__threshold: 0.5,
                                  __perspectiveFX: !1,
                                  __targetOpacity: 1,
                                  className: `framer-6m165r`,
                                  "data-framer-name": `Card 1`,
                                  children: /*#__PURE__*/ d(`div`, {
                                    className: `framer-1vrhrni`,
                                    "data-border": !0,
                                    "data-framer-name": `Content`,
                                    children: [
                                      /*#__PURE__*/ f(I, {
                                        children: /*#__PURE__*/ f(M, {
                                          className: `framer-g0i7bx-container`,
                                          isAuthoredByUser: !0,
                                          isModuleExternal: !0,
                                          nodeId: `gK7g49ZTI`,
                                          scopeId: `augiA20Il`,
                                          children: /*#__PURE__*/ f(Ze, {
                                            animation: {
                                              delay: 0,
                                              playing: !0,
                                              replay: !1,
                                              start: `top`,
                                              transition: {
                                                damping: 60,
                                                delay: 0.6,
                                                mass: 1,
                                                stiffness: 300,
                                                type: `spring`,
                                              },
                                              trigger: `appear`,
                                            },
                                            color: `rgb(255, 255, 255)`,
                                            end: `47`,
                                            font: {
                                              fontFamily: `"Onest", "Onest Placeholder", sans-serif`,
                                              fontSize: `48px`,
                                              fontStyle: `normal`,
                                              fontWeight: 400,
                                              letterSpacing: `-0.04em`,
                                              lineHeight: `1.05em`,
                                            },
                                            height: `100%`,
                                            id: `gK7g49ZTI`,
                                            layoutId: `gK7g49ZTI`,
                                            lines: 1,
                                            mode: `default`,
                                            prefix: ``,
                                            start: `0`,
                                            suffix: `%`,
                                            tabular: !0,
                                            tag: `h3`,
                                            transform: `none`,
                                            transition: {
                                              delay: 0,
                                              duration: 2,
                                              ease: [0.44, 0, 0.56, 1],
                                              type: `tween`,
                                            },
                                            truncate: !1,
                                            userSelect: !1,
                                            value: `0`,
                                            width: `100%`,
                                            wrap: `auto`,
                                          }),
                                        }),
                                      }),
                                      /*#__PURE__*/ f(w, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ f(i, {
                                          children: /*#__PURE__*/ d(`p`, {
                                            className: `framer-styles-preset-o2x06q`,
                                            "data-styles-preset": `pWARBbc57`,
                                            dir: `auto`,
                                            children: [
                                              `Nearly half of all working hours are spent on tasks that should never reach a human. `,
                                              /*#__PURE__*/ f(`span`, {
                                                style: {
                                                  "--framer-text-color": `var(--token-1ef9e3a0-a7df-44ca-bec3-2c6070b20405, rgb(255, 255, 255))`,
                                                },
                                                children: `Nouva handles them instantly.`,
                                              }),
                                            ],
                                          }),
                                        }),
                                        className: `framer-1r0hhzf`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                    ],
                                  }),
                                }),
                                /*#__PURE__*/ f(Pa, {
                                  __framer__animate: { transition: co },
                                  __framer__animateOnce: !0,
                                  __framer__enter: Q,
                                  __framer__styleAppearEffectEnabled: !0,
                                  __framer__threshold: 0.5,
                                  __perspectiveFX: !1,
                                  __targetOpacity: 1,
                                  className: `framer-16kaz9u`,
                                  "data-framer-name": `Card 2`,
                                  children: /*#__PURE__*/ d(`div`, {
                                    className: `framer-11ao4on`,
                                    "data-border": !0,
                                    "data-framer-name": `Content`,
                                    children: [
                                      /*#__PURE__*/ f(I, {
                                        children: /*#__PURE__*/ f(M, {
                                          className: `framer-18g1yox-container`,
                                          isAuthoredByUser: !0,
                                          isModuleExternal: !0,
                                          nodeId: `eIMmFaI9_`,
                                          scopeId: `augiA20Il`,
                                          children: /*#__PURE__*/ f(Ze, {
                                            animation: {
                                              delay: 0,
                                              playing: !0,
                                              replay: !1,
                                              start: `top`,
                                              transition: {
                                                damping: 60,
                                                delay: 0.6,
                                                mass: 1,
                                                stiffness: 300,
                                                type: `spring`,
                                              },
                                              trigger: `appear`,
                                            },
                                            color: `rgb(255, 255, 255)`,
                                            end: `3.2`,
                                            font: {
                                              fontFamily: `"Onest", "Onest Placeholder", sans-serif`,
                                              fontSize: `48px`,
                                              fontStyle: `normal`,
                                              fontWeight: 400,
                                              letterSpacing: `-0.04em`,
                                              lineHeight: `1.05em`,
                                            },
                                            height: `100%`,
                                            id: `eIMmFaI9_`,
                                            layoutId: `eIMmFaI9_`,
                                            lines: 1,
                                            mode: `default`,
                                            prefix: ``,
                                            start: `0`,
                                            suffix: `x`,
                                            tabular: !0,
                                            tag: `h3`,
                                            transform: `none`,
                                            transition: {
                                              delay: 0,
                                              duration: 2,
                                              ease: [0.44, 0, 0.56, 1],
                                              type: `tween`,
                                            },
                                            truncate: !1,
                                            userSelect: !1,
                                            value: `0`,
                                            width: `100%`,
                                            wrap: `auto`,
                                          }),
                                        }),
                                      }),
                                      /*#__PURE__*/ f(w, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ f(i, {
                                          children: /*#__PURE__*/ d(`p`, {
                                            className: `framer-styles-preset-o2x06q`,
                                            "data-styles-preset": `pWARBbc57`,
                                            dir: `auto`,
                                            children: [
                                              `Teams that embrace AI don't just work faster — they produce `,
                                              /*#__PURE__*/ f(`span`, {
                                                style: {
                                                  "--framer-text-color": `var(--token-1ef9e3a0-a7df-44ca-bec3-2c6070b20405, rgb(255, 255, 255))`,
                                                },
                                                children: `three times more output`,
                                              }),
                                              ` with the exact same number of people.`,
                                            ],
                                          }),
                                        }),
                                        className: `framer-15flvaz`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                    ],
                                  }),
                                }),
                                /*#__PURE__*/ f(Pa, {
                                  __framer__animate: { transition: lo },
                                  __framer__animateOnce: !0,
                                  __framer__enter: Q,
                                  __framer__styleAppearEffectEnabled: !0,
                                  __framer__threshold: 0.5,
                                  __perspectiveFX: !1,
                                  __targetOpacity: 1,
                                  className: `framer-twcpdz`,
                                  "data-framer-name": `Card 3`,
                                  children: /*#__PURE__*/ d(`div`, {
                                    className: `framer-1kf4w0r`,
                                    "data-border": !0,
                                    "data-framer-name": `Content`,
                                    children: [
                                      /*#__PURE__*/ f(I, {
                                        children: /*#__PURE__*/ f(M, {
                                          className: `framer-4mll8a-container`,
                                          isAuthoredByUser: !0,
                                          isModuleExternal: !0,
                                          nodeId: `f4lxmlIyc`,
                                          scopeId: `augiA20Il`,
                                          children: /*#__PURE__*/ f(Ze, {
                                            animation: {
                                              delay: 0,
                                              playing: !0,
                                              replay: !1,
                                              start: `top`,
                                              transition: {
                                                damping: 60,
                                                delay: 0.6,
                                                mass: 1,
                                                stiffness: 300,
                                                type: `spring`,
                                              },
                                              trigger: `appear`,
                                            },
                                            color: `rgb(255, 255, 255)`,
                                            end: `68`,
                                            font: {
                                              fontFamily: `"Onest", "Onest Placeholder", sans-serif`,
                                              fontSize: `48px`,
                                              fontStyle: `normal`,
                                              fontWeight: 400,
                                              letterSpacing: `-0.04em`,
                                              lineHeight: `1.05em`,
                                            },
                                            height: `100%`,
                                            id: `f4lxmlIyc`,
                                            layoutId: `f4lxmlIyc`,
                                            lines: 1,
                                            mode: `default`,
                                            prefix: ``,
                                            start: `0`,
                                            suffix: `%`,
                                            tabular: !0,
                                            tag: `h3`,
                                            transform: `none`,
                                            transition: {
                                              delay: 0,
                                              duration: 2,
                                              ease: [0.44, 0, 0.56, 1],
                                              type: `tween`,
                                            },
                                            truncate: !1,
                                            userSelect: !1,
                                            value: `0`,
                                            width: `100%`,
                                            wrap: `auto`,
                                          }),
                                        }),
                                      }),
                                      /*#__PURE__*/ f(w, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ f(i, {
                                          children: /*#__PURE__*/ d(`p`, {
                                            className: `framer-styles-preset-o2x06q`,
                                            "data-styles-preset": `pWARBbc57`,
                                            dir: `auto`,
                                            children: [
                                              `Most professionals know repetitive work is killing their productivity. `,
                                              /*#__PURE__*/ f(`span`, {
                                                style: {
                                                  "--framer-text-color": `var(--token-cecf886f-35d1-4207-a045-acf7164ed7a9, rgb(255, 255, 255))`,
                                                },
                                                children: `The majority are still waiting for a solution.`,
                                              }),
                                            ],
                                          }),
                                        }),
                                        className: `framer-1ab9sup`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                    ],
                                  }),
                                }),
                              ],
                            }),
                          ],
                        }),
                      }),
                      /*#__PURE__*/ f(`section`, {
                        className: `framer-xdp9dy`,
                        "data-framer-name": `Intro`,
                        children: /*#__PURE__*/ d(`div`, {
                          className: `framer-1f6e9af`,
                          "data-framer-name": `Container`,
                          children: [
                            /*#__PURE__*/ d(`div`, {
                              className: `framer-pakwwk`,
                              "data-framer-name": `Headline`,
                              children: [
                                /*#__PURE__*/ f(b, {
                                  breakpoint: h,
                                  overrides: { Ue6QXWSr_: { y: (l?.y || 0) + 2318.4 } },
                                  children: /*#__PURE__*/ f(I, {
                                    height: 12,
                                    y: (l?.y || 0) + 1770.4,
                                    children: /*#__PURE__*/ f(X, {
                                      __framer__animate: { transition: $ },
                                      __framer__animateOnce: !0,
                                      __framer__enter: Q,
                                      __framer__styleAppearEffectEnabled: !0,
                                      __framer__threshold: 0.5,
                                      __perspectiveFX: !1,
                                      __targetOpacity: 1,
                                      className: `framer-mmgmpa-container`,
                                      nodeId: `SjejIEMsH`,
                                      rendersWithMotion: !0,
                                      scopeId: `augiA20Il`,
                                      children: /*#__PURE__*/ f(et, {
                                        cxhyrQPNm: `What Nouva does`,
                                        height: `100%`,
                                        IbitmluP7: !1,
                                        id: `SjejIEMsH`,
                                        layoutId: `SjejIEMsH`,
                                        NWYcTJTmG: !0,
                                        variant: Z(`aT0fj3Xyc`),
                                        width: `100%`,
                                      }),
                                    }),
                                  }),
                                }),
                                /*#__PURE__*/ f(Fa, {
                                  __framer__animate: { transition: co },
                                  __framer__animateOnce: !0,
                                  __framer__enter: Q,
                                  __framer__styleAppearEffectEnabled: !0,
                                  __framer__threshold: 0.5,
                                  __fromCanvasComponent: !0,
                                  __perspectiveFX: !1,
                                  __targetOpacity: 1,
                                  children: /*#__PURE__*/ f(i, {
                                    children: /*#__PURE__*/ d(`h2`, {
                                      className: `framer-styles-preset-1apj62e`,
                                      "data-styles-preset": `V4a6qjpM2`,
                                      dir: `auto`,
                                      children: [
                                        `Three shifts that change `,
                                        /*#__PURE__*/ f(`span`, {
                                          style: {
                                            "--framer-text-color": `var(--token-7a4abf4f-f022-4317-96d1-4d64f8c7d124, rgb(139, 147, 165))`,
                                          },
                                          children: `how your team works.`,
                                        }),
                                      ],
                                    }),
                                  }),
                                  className: `framer-1jfl2pv`,
                                  "data-framer-name": `Title`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `center`,
                                  withExternalLayout: !0,
                                }),
                              ],
                            }),
                            /*#__PURE__*/ d(`div`, {
                              className: `framer-1vcg3db`,
                              "data-framer-name": `Cards`,
                              children: [
                                /*#__PURE__*/ f(b, {
                                  breakpoint: h,
                                  overrides: {
                                    Ue6QXWSr_: {
                                      width: `min(${l?.width || `100vw`} - 48px, 1120px)`,
                                      y: (l?.y || 0) + 2440.8,
                                    },
                                    uX81zskxr: {
                                      width: `max((min(${l?.width || `100vw`} - 48px, 1120px) - 16px) / 2, 50px)`,
                                    },
                                  },
                                  children: /*#__PURE__*/ f(I, {
                                    height: 459,
                                    width: `max((min(${l?.width || `100vw`} - 80px, 1120px) - 32px) / 3, 50px)`,
                                    y: (l?.y || 0) + 1908.8,
                                    children: /*#__PURE__*/ f(X, {
                                      __framer__animate: { transition: $ },
                                      __framer__animateOnce: !0,
                                      __framer__enter: Q,
                                      __framer__styleAppearEffectEnabled: !0,
                                      __framer__threshold: 0.5,
                                      __perspectiveFX: !1,
                                      __targetOpacity: 1,
                                      className: `framer-198hnnk-container`,
                                      nodeId: `mDUfztHZ9`,
                                      rendersWithMotion: !0,
                                      scopeId: `augiA20Il`,
                                      children: /*#__PURE__*/ f(rt, {
                                        dZm0hyh3g: uo(
                                          {
                                            pixelHeight: 660,
                                            pixelWidth: 660,
                                            src: `../../assets/images/olzMK96vIDGJXNxO1xN2hJfnI6E-e4a07b.png`,
                                            srcSet: `../../assets/images/olzMK96vIDGJXNxO1xN2hJfnI6E.png 512w,../../assets/images/olzMK96vIDGJXNxO1xN2hJfnI6E-e4a07b.png 660w`,
                                          },
                                          `Dashboard card showing content output metrics: 24 drafts and 8,400 words, displayed with a bar chart on a dark UI.`
                                        ),
                                        FhiYNC0n4: `Track your output`,
                                        H1Nm3K1Qg: `Nouva monitors your daily output —  tasks, words, and momentum —  so nothing slips through the cracks.`,
                                        height: `100%`,
                                        id: `mDUfztHZ9`,
                                        layoutId: `mDUfztHZ9`,
                                        style: { width: `100%` },
                                        variant: Z(`wOwe7v110`),
                                        width: `100%`,
                                      }),
                                    }),
                                  }),
                                }),
                                /*#__PURE__*/ f(b, {
                                  breakpoint: h,
                                  overrides: {
                                    Ue6QXWSr_: {
                                      width: `min(${l?.width || `100vw`} - 48px, 1120px)`,
                                      y: (l?.y || 0) + 2915.8,
                                    },
                                    uX81zskxr: {
                                      width: `max((min(${l?.width || `100vw`} - 48px, 1120px) - 16px) / 2, 50px)`,
                                    },
                                  },
                                  children: /*#__PURE__*/ f(I, {
                                    height: 459,
                                    width: `max((min(${l?.width || `100vw`} - 80px, 1120px) - 32px) / 3, 50px)`,
                                    y: (l?.y || 0) + 1908.8,
                                    children: /*#__PURE__*/ f(X, {
                                      __framer__animate: { transition: co },
                                      __framer__animateOnce: !0,
                                      __framer__enter: Q,
                                      __framer__styleAppearEffectEnabled: !0,
                                      __framer__threshold: 0.5,
                                      __perspectiveFX: !1,
                                      __targetOpacity: 1,
                                      className: `framer-1mgqm28-container`,
                                      nodeId: `BxWIlYO34`,
                                      rendersWithMotion: !0,
                                      scopeId: `augiA20Il`,
                                      children: /*#__PURE__*/ f(rt, {
                                        dZm0hyh3g: uo(
                                          {
                                            pixelHeight: 660,
                                            pixelWidth: 660,
                                            src: `../../assets/images/F7hv7r6RqW38qVtDt6WNuz3P9CQ-a4f820.png`,
                                            srcSet: `../../assets/images/F7hv7r6RqW38qVtDt6WNuz3P9CQ.png 512w,../../assets/images/F7hv7r6RqW38qVtDt6WNuz3P9CQ-a4f820.png 660w`,
                                          },
                                          `Dashboard card showing a writing goal progress bar at 73%, with a message indicating the user is ahead of pace and 30% closer to their weekly goal than last week.`
                                        ),
                                        FhiYNC0n4: `Stay ahead of goals`,
                                        H1Nm3K1Qg: `Set targets, track progress, and  let Nouva keep your team on pace —  automatically, every week.`,
                                        height: `100%`,
                                        id: `BxWIlYO34`,
                                        layoutId: `BxWIlYO34`,
                                        style: { width: `100%` },
                                        variant: Z(`wOwe7v110`),
                                        width: `100%`,
                                      }),
                                    }),
                                  }),
                                }),
                                /*#__PURE__*/ f(b, {
                                  breakpoint: h,
                                  overrides: {
                                    Ue6QXWSr_: {
                                      width: `min(${l?.width || `100vw`} - 48px, 1120px)`,
                                      y: (l?.y || 0) + 3390.8,
                                    },
                                    uX81zskxr: {
                                      width: `max((min(${l?.width || `100vw`} - 48px, 1120px) - 16px) / 2, 50px)`,
                                      y: (l?.y || 0) + 2383.8,
                                    },
                                  },
                                  children: /*#__PURE__*/ f(I, {
                                    height: 459,
                                    width: `max((min(${l?.width || `100vw`} - 80px, 1120px) - 32px) / 3, 50px)`,
                                    y: (l?.y || 0) + 1908.8,
                                    children: /*#__PURE__*/ f(X, {
                                      __framer__animate: { transition: lo },
                                      __framer__animateOnce: !0,
                                      __framer__enter: Q,
                                      __framer__styleAppearEffectEnabled: !0,
                                      __framer__threshold: 0.5,
                                      __perspectiveFX: !1,
                                      __targetOpacity: 1,
                                      className: `framer-xb60yn-container`,
                                      nodeId: `Ivb_0CH47`,
                                      rendersWithMotion: !0,
                                      scopeId: `augiA20Il`,
                                      children: /*#__PURE__*/ f(rt, {
                                        dZm0hyh3g: uo(
                                          {
                                            pixelHeight: 660,
                                            pixelWidth: 660,
                                            src: `../../assets/images/KhD21NAtOVUkyt8jr0NasjstDeg-c56f39.png`,
                                            srcSet: `../../assets/images/KhD21NAtOVUkyt8jr0NasjstDeg.png 512w,../../assets/images/KhD21NAtOVUkyt8jr0NasjstDeg-c56f39.png 660w`,
                                          },
                                          `Dashboard card showing weekly format breakdown: Blog post 40%, Email copy 35%, Social caption 25%, displayed as horizontal progress bars.`
                                        ),
                                        FhiYNC0n4: `See where time goes`,
                                        H1Nm3K1Qg: `Nouva breaks down every task  by type — so you always know what's  getting done and what needs attention.`,
                                        height: `100%`,
                                        id: `Ivb_0CH47`,
                                        layoutId: `Ivb_0CH47`,
                                        style: { width: `100%` },
                                        variant: Z(`wOwe7v110`),
                                        width: `100%`,
                                      }),
                                    }),
                                  }),
                                }),
                              ],
                            }),
                          ],
                        }),
                      }),
                      /*#__PURE__*/ f(`section`, {
                        className: `framer-mf59o3`,
                        "data-framer-name": `Features`,
                        id: C,
                        ref: E,
                        children: /*#__PURE__*/ d(`div`, {
                          className: `framer-1d3zvzf`,
                          "data-framer-name": `Container`,
                          children: [
                            /*#__PURE__*/ d(`div`, {
                              className: `framer-18y26mf`,
                              "data-framer-name": `Headline`,
                              children: [
                                /*#__PURE__*/ f(b, {
                                  breakpoint: h,
                                  overrides: {
                                    Ue6QXWSr_: { y: (l?.y || 0) + 4041.8 },
                                    uX81zskxr: { y: (l?.y || 0) + 3034.8 },
                                  },
                                  children: /*#__PURE__*/ f(I, {
                                    height: 12,
                                    y: (l?.y || 0) + 2591.8,
                                    children: /*#__PURE__*/ f(X, {
                                      __framer__animate: { transition: $ },
                                      __framer__animateOnce: !0,
                                      __framer__enter: Q,
                                      __framer__styleAppearEffectEnabled: !0,
                                      __framer__threshold: 0.5,
                                      __perspectiveFX: !1,
                                      __targetOpacity: 1,
                                      className: `framer-1wuhaeq-container`,
                                      nodeId: `K5n7UE1zg`,
                                      rendersWithMotion: !0,
                                      scopeId: `augiA20Il`,
                                      children: /*#__PURE__*/ f(et, {
                                        cxhyrQPNm: `Built for every workflow`,
                                        height: `100%`,
                                        IbitmluP7: !1,
                                        id: `K5n7UE1zg`,
                                        layoutId: `K5n7UE1zg`,
                                        NWYcTJTmG: !0,
                                        variant: Z(`aT0fj3Xyc`),
                                        width: `100%`,
                                      }),
                                    }),
                                  }),
                                }),
                                /*#__PURE__*/ f(Fa, {
                                  __framer__animate: { transition: co },
                                  __framer__animateOnce: !0,
                                  __framer__enter: Q,
                                  __framer__styleAppearEffectEnabled: !0,
                                  __framer__threshold: 0.5,
                                  __fromCanvasComponent: !0,
                                  __perspectiveFX: !1,
                                  __targetOpacity: 1,
                                  children: /*#__PURE__*/ f(i, {
                                    children: /*#__PURE__*/ d(`h2`, {
                                      className: `framer-styles-preset-1apj62e`,
                                      "data-styles-preset": `V4a6qjpM2`,
                                      dir: `auto`,
                                      style: { "--framer-text-alignment": `left` },
                                      children: [
                                        `One platform that handles `,
                                        /*#__PURE__*/ f(`span`, {
                                          style: {
                                            "--framer-text-color": `var(--token-7a4abf4f-f022-4317-96d1-4d64f8c7d124, rgb(139, 147, 165))`,
                                          },
                                          children: `everything your team produces.`,
                                        }),
                                      ],
                                    }),
                                  }),
                                  className: `framer-fs42gf`,
                                  "data-framer-name": `Title`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `center`,
                                  withExternalLayout: !0,
                                }),
                              ],
                            }),
                            /*#__PURE__*/ d(`div`, {
                              className: `framer-1wl4cqr`,
                              "data-framer-name": `Feature Blocks`,
                              children: [
                                /*#__PURE__*/ f(`div`, {
                                  className: `framer-1tqla3z`,
                                  "data-framer-name": `Sticky Container 1`,
                                  id: O,
                                  ref: he,
                                  children: /*#__PURE__*/ f(_e, {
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
                                      /*#__PURE__*/ f(b, {
                                        breakpoint: h,
                                        overrides: {
                                          Ue6QXWSr_: {
                                            width: `max(min(${l?.width || `100vw`} - 48px, 1120px), 1px)`,
                                            y: (l?.y || 0) + 4164.2,
                                          },
                                          uX81zskxr: {
                                            width: `min(max(min(${l?.width || `100vw`} - 48px, 1120px), 1px), 1000px)`,
                                            y: (l?.y || 0) + 3173.2,
                                          },
                                        },
                                        children: /*#__PURE__*/ f(I, {
                                          height: 474,
                                          width: `max(min(${l?.width || `100vw`} - 80px, 1120px), 1px)`,
                                          y: (l?.y || 0) + 2929.2,
                                          children: /*#__PURE__*/ f(b, {
                                            breakpoint: h,
                                            overrides: {
                                              Ue6QXWSr_: {
                                                __framer__styleTransformEffectEnabled: void 0,
                                              },
                                              uX81zskxr: {
                                                __framer__styleTransformEffectEnabled: void 0,
                                              },
                                            },
                                            children: /*#__PURE__*/ f(X, {
                                              __framer__styleTransformEffectEnabled: !0,
                                              __framer__transformTargets: [
                                                {
                                                  target: {
                                                    opacity: 1,
                                                    rotate: 0,
                                                    rotateX: 0,
                                                    rotateY: 0,
                                                    scale: 1,
                                                    skewX: 0,
                                                    skewY: 0,
                                                    x: 0,
                                                    y: 0,
                                                  },
                                                },
                                                {
                                                  ref: ge,
                                                  target: {
                                                    opacity: 1,
                                                    rotate: 0,
                                                    rotateX: 0,
                                                    rotateY: 0,
                                                    scale: 0.9,
                                                    skewX: 0,
                                                    skewY: 0,
                                                    x: 0,
                                                    y: 0,
                                                  },
                                                },
                                              ],
                                              __framer__transformTrigger: `onScrollTarget`,
                                              __framer__transformViewportThreshold: 1,
                                              __perspectiveFX: !1,
                                              __targetOpacity: 1,
                                              className: `framer-pjovfv-container`,
                                              nodeId: `dQgQS91qa`,
                                              rendersWithMotion: !0,
                                              scopeId: `augiA20Il`,
                                              children: /*#__PURE__*/ f(b, {
                                                breakpoint: h,
                                                overrides: {
                                                  Ue6QXWSr_: {
                                                    oNb9FSHbr: e[2],
                                                    variant: Z(`CZ1GmtXR2`),
                                                  },
                                                  uX81zskxr: {
                                                    oNb9FSHbr: e[1],
                                                    style: { maxWidth: `100%`, width: `100%` },
                                                  },
                                                },
                                                children: /*#__PURE__*/ f(ht, {
                                                  c6ROAMHtA: `Your output, growing every day`,
                                                  GrN3y4cXI: uo(
                                                    {
                                                      pixelHeight: 1080,
                                                      pixelWidth: 1080,
                                                      src: `../../assets/images/sPxjbIXvdQBm54sT9oTiOV9imaE-460e1e.png`,
                                                      srcSet: `../../assets/images/sPxjbIXvdQBm54sT9oTiOV9imaE-0eb6e4.png 512w,../../assets/images/sPxjbIXvdQBm54sT9oTiOV9imaE.png 1024w,../../assets/images/sPxjbIXvdQBm54sT9oTiOV9imaE-460e1e.png 1080w`,
                                                    },
                                                    `Dashboard card showing daily draft output of 1,240 for the current week, with a bar chart and a 14% growth indicator.`
                                                  ),
                                                  height: `100%`,
                                                  id: `dQgQS91qa`,
                                                  IHcUDPoP0: `Nouva tracks everything your team  produces — daily, weekly, monthly —  and shows you exactly where you stand.`,
                                                  jzxfIGfEl: !1,
                                                  layoutId: `dQgQS91qa`,
                                                  lXEod2_cI: `Get started`,
                                                  oNb9FSHbr: e[0],
                                                  style: { width: `100%` },
                                                  variant: Z(`NpzxSz9bv`),
                                                  width: `100%`,
                                                }),
                                              }),
                                            }),
                                          }),
                                        }),
                                      }),
                                  }),
                                }),
                                /*#__PURE__*/ f(`div`, {
                                  className: `framer-1g0bg6h`,
                                  "data-framer-name": `Sticky Container 2`,
                                  id: A,
                                  ref: ge,
                                  children: /*#__PURE__*/ f(_e, {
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
                                      /*#__PURE__*/ f(b, {
                                        breakpoint: h,
                                        overrides: {
                                          Ue6QXWSr_: {
                                            width: `max(min(${l?.width || `100vw`} - 48px, 1120px), 1px)`,
                                            y: (l?.y || 0) + 4654.2,
                                          },
                                          uX81zskxr: {
                                            width: `min(max(min(${l?.width || `100vw`} - 48px, 1120px), 1px), 1000px)`,
                                            y: (l?.y || 0) + 3679.2,
                                          },
                                        },
                                        children: /*#__PURE__*/ f(I, {
                                          height: 474,
                                          width: `max(min(${l?.width || `100vw`} - 80px, 1120px), 1px)`,
                                          y: (l?.y || 0) + 3929.2,
                                          children: /*#__PURE__*/ f(b, {
                                            breakpoint: h,
                                            overrides: {
                                              Ue6QXWSr_: {
                                                __framer__styleTransformEffectEnabled: void 0,
                                              },
                                              uX81zskxr: {
                                                __framer__styleTransformEffectEnabled: void 0,
                                              },
                                            },
                                            children: /*#__PURE__*/ f(X, {
                                              __framer__styleTransformEffectEnabled: !0,
                                              __framer__transformTargets: [
                                                {
                                                  target: {
                                                    opacity: 1,
                                                    rotate: 0,
                                                    rotateX: 0,
                                                    rotateY: 0,
                                                    scale: 1,
                                                    skewX: 0,
                                                    skewY: 0,
                                                    x: 0,
                                                    y: 0,
                                                  },
                                                },
                                                {
                                                  ref: j,
                                                  target: {
                                                    opacity: 1,
                                                    rotate: 0,
                                                    rotateX: 0,
                                                    rotateY: 0,
                                                    scale: 0.9,
                                                    skewX: 0,
                                                    skewY: 0,
                                                    x: 0,
                                                    y: 0,
                                                  },
                                                },
                                              ],
                                              __framer__transformTrigger: `onScrollTarget`,
                                              __framer__transformViewportThreshold: 1,
                                              __perspectiveFX: !1,
                                              __targetOpacity: 1,
                                              className: `framer-9t5sau-container`,
                                              nodeId: `rcObJEqOF`,
                                              rendersWithMotion: !0,
                                              scopeId: `augiA20Il`,
                                              children: /*#__PURE__*/ f(b, {
                                                breakpoint: h,
                                                overrides: {
                                                  Ue6QXWSr_: {
                                                    oNb9FSHbr: e[2],
                                                    variant: Z(`CZ1GmtXR2`),
                                                  },
                                                  uX81zskxr: {
                                                    oNb9FSHbr: e[1],
                                                    style: { maxWidth: `100%`, width: `100%` },
                                                  },
                                                },
                                                children: /*#__PURE__*/ f(ht, {
                                                  c6ROAMHtA: `From one brief,  every format you need`,
                                                  GrN3y4cXI: uo(
                                                    {
                                                      pixelHeight: 1080,
                                                      pixelWidth: 1080,
                                                      src: `../../assets/images/UNKECvYuOt8BX4mHoDydbr8TrGs-3241dc.png`,
                                                      srcSet: `../../assets/images/UNKECvYuOt8BX4mHoDydbr8TrGs-8cb4c8.png 512w,../../assets/images/UNKECvYuOt8BX4mHoDydbr8TrGs.png 1024w,../../assets/images/UNKECvYuOt8BX4mHoDydbr8TrGs-3241dc.png 1080w`,
                                                    },
                                                    `Dashboard card showing 1,240 formats generated this month, broken down by Blog post (48 drafts), Email copy (36 drafts), and Social caption (29 drafts).`
                                                  ),
                                                  height: `100%`,
                                                  id: `rcObJEqOF`,
                                                  IHcUDPoP0: `Brief Nouva once and get every  format your workflow demands —  adapted, structured, and ready to go.`,
                                                  jzxfIGfEl: !1,
                                                  layoutId: `rcObJEqOF`,
                                                  lXEod2_cI: `Get started`,
                                                  oNb9FSHbr: e[0],
                                                  style: { width: `100%` },
                                                  variant: Z(`NpzxSz9bv`),
                                                  width: `100%`,
                                                }),
                                              }),
                                            }),
                                          }),
                                        }),
                                      }),
                                  }),
                                }),
                                /*#__PURE__*/ f(`div`, {
                                  className: `framer-52luyq`,
                                  "data-framer-name": `Sticky Container 3`,
                                  id: N,
                                  ref: j,
                                  children: /*#__PURE__*/ f(_e, {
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
                                      /*#__PURE__*/ f(b, {
                                        breakpoint: h,
                                        overrides: {
                                          Ue6QXWSr_: {
                                            width: `max(min(${l?.width || `100vw`} - 48px, 1120px), 1px)`,
                                            y: (l?.y || 0) + 5144.2,
                                          },
                                          uX81zskxr: {
                                            width: `min(max(min(${l?.width || `100vw`} - 48px, 1120px), 1px), 1000px)`,
                                            y: (l?.y || 0) + 4185.2,
                                          },
                                        },
                                        children: /*#__PURE__*/ f(I, {
                                          height: 474,
                                          width: `max(min(${l?.width || `100vw`} - 80px, 1120px), 1px)`,
                                          y: (l?.y || 0) + 4929.2,
                                          children: /*#__PURE__*/ f(M, {
                                            className: `framer-1udr1c4-container`,
                                            nodeId: `mkaWhFP77`,
                                            scopeId: `augiA20Il`,
                                            children: /*#__PURE__*/ f(b, {
                                              breakpoint: h,
                                              overrides: {
                                                Ue6QXWSr_: {
                                                  oNb9FSHbr: e[2],
                                                  variant: Z(`CZ1GmtXR2`),
                                                },
                                                uX81zskxr: {
                                                  oNb9FSHbr: e[1],
                                                  style: { maxWidth: `100%`, width: `100%` },
                                                },
                                              },
                                              children: /*#__PURE__*/ f(ht, {
                                                c6ROAMHtA: `Do in minutes what used to take hours`,
                                                GrN3y4cXI: uo(
                                                  {
                                                    pixelHeight: 1080,
                                                    pixelWidth: 1080,
                                                    src: `../../assets/images/oJOYwNTtIhhBSzkaQd8o02tR3D4-cfb707.png`,
                                                    srcSet: `../../assets/images/oJOYwNTtIhhBSzkaQd8o02tR3D4-f71cb3.png 512w,../../assets/images/oJOYwNTtIhhBSzkaQd8o02tR3D4.png 1024w,../../assets/images/oJOYwNTtIhhBSzkaQd8o02tR3D4-cfb707.png 1080w`,
                                                  },
                                                  `Dashboard card showing 10x time saved, with a before and after comparison illustrating how much faster the team writes with the tool.`
                                                ),
                                                height: `100%`,
                                                id: `mkaWhFP77`,
                                                IHcUDPoP0: `Teams using Nouva complete the same  work in a fraction of the time — without  cutting corners or sacrificing quality.`,
                                                jzxfIGfEl: !1,
                                                layoutId: `mkaWhFP77`,
                                                lXEod2_cI: `Get started`,
                                                oNb9FSHbr: e[0],
                                                style: { width: `100%` },
                                                variant: Z(`NpzxSz9bv`),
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
                          ],
                        }),
                      }),
                      /*#__PURE__*/ f(`section`, {
                        className: `framer-d0qh2z`,
                        "data-framer-name": `Benefits`,
                        id: P,
                        ref: xe,
                        children: /*#__PURE__*/ d(`div`, {
                          className: `framer-tdxvbz`,
                          "data-framer-name": `Container`,
                          children: [
                            /*#__PURE__*/ d(`div`, {
                              className: `framer-xvogyv`,
                              "data-framer-name": `Headline`,
                              children: [
                                /*#__PURE__*/ f(b, {
                                  breakpoint: h,
                                  overrides: {
                                    Ue6QXWSr_: { y: (l?.y || 0) + 5810.2 },
                                    uX81zskxr: { y: (l?.y || 0) + 4851.2 },
                                  },
                                  children: /*#__PURE__*/ f(I, {
                                    height: 12,
                                    y: (l?.y || 0) + 5858.2,
                                    children: /*#__PURE__*/ f(M, {
                                      className: `framer-16euzny-container`,
                                      nodeId: `vfc6rWc59`,
                                      scopeId: `augiA20Il`,
                                      children: /*#__PURE__*/ f(et, {
                                        cxhyrQPNm: `Built for teams`,
                                        height: `100%`,
                                        IbitmluP7: !1,
                                        id: `vfc6rWc59`,
                                        layoutId: `vfc6rWc59`,
                                        NWYcTJTmG: !0,
                                        variant: Z(`aT0fj3Xyc`),
                                        width: `100%`,
                                      }),
                                    }),
                                  }),
                                }),
                                /*#__PURE__*/ f(w, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ f(i, {
                                    children: /*#__PURE__*/ d(`h2`, {
                                      className: `framer-styles-preset-1apj62e`,
                                      "data-styles-preset": `V4a6qjpM2`,
                                      dir: `auto`,
                                      style: { "--framer-text-alignment": `left` },
                                      children: [
                                        `One platform, `,
                                        /*#__PURE__*/ f(`br`, {}),
                                        /*#__PURE__*/ f(`span`, {
                                          style: {
                                            "--framer-text-color": `var(--token-7a4abf4f-f022-4317-96d1-4d64f8c7d124, rgb(139, 147, 165))`,
                                          },
                                          children: `endless possibilities.`,
                                        }),
                                      ],
                                    }),
                                  }),
                                  className: `framer-12d6gc1`,
                                  "data-framer-name": `Title`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `center`,
                                  withExternalLayout: !0,
                                }),
                              ],
                            }),
                            /*#__PURE__*/ d(`div`, {
                              className: `framer-bt5mhr`,
                              "data-framer-name": `Container`,
                              children: [
                                /*#__PURE__*/ d(`div`, {
                                  className: `framer-1eh1t1l`,
                                  "data-border": !0,
                                  "data-framer-name": `CTA`,
                                  children: [
                                    /*#__PURE__*/ d(`div`, {
                                      className: `framer-oki2ke`,
                                      "data-framer-name": `Content`,
                                      children: [
                                        /*#__PURE__*/ f(`div`, {
                                          className: `framer-85ckck`,
                                          "data-framer-name": `Title + Subtitle`,
                                          children: /*#__PURE__*/ f(w, {
                                            __fromCanvasComponent: !0,
                                            children: /*#__PURE__*/ f(i, {
                                              children: /*#__PURE__*/ f(`h3`, {
                                                className: `framer-styles-preset-qq5w07`,
                                                "data-styles-preset": `cHgOnkB6N`,
                                                dir: `auto`,
                                                children: `Your whole team. One platform.`,
                                              }),
                                            }),
                                            className: `framer-pkfnpa`,
                                            fonts: [`Inter`],
                                            verticalAlignment: `top`,
                                            withExternalLayout: !0,
                                          }),
                                        }),
                                        /*#__PURE__*/ f(_e, {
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
                                            /*#__PURE__*/ f(b, {
                                              breakpoint: h,
                                              overrides: {
                                                Ue6QXWSr_: {
                                                  width: `calc(min(${l?.width || `100vw`} - 48px, 1120px) - 40px)`,
                                                  y: (l?.y || 0) + 7354.6,
                                                },
                                                uX81zskxr: {
                                                  width: `calc(min(${l?.width || `100vw`} - 48px, 1120px) - 48px)`,
                                                  y: (l?.y || 0) + 5862.6,
                                                },
                                              },
                                              children: /*#__PURE__*/ f(I, {
                                                height: 44,
                                                width: `calc(max((min(${l?.width || `100vw`} - 80px, 1120px) - 16px) * 0.3, 1px) - 48px)`,
                                                y: (l?.y || 0) + 6453.6,
                                                children: /*#__PURE__*/ f(M, {
                                                  className: `framer-yaskpw-container`,
                                                  nodeId: `QLfuqEaVC`,
                                                  scopeId: `augiA20Il`,
                                                  children: /*#__PURE__*/ f(b, {
                                                    breakpoint: h,
                                                    overrides: {
                                                      Ue6QXWSr_: {
                                                        gQthYzA39: e[2],
                                                        variant: Z(`eZWJxuKbN`),
                                                      },
                                                      uX81zskxr: { gQthYzA39: e[1] },
                                                    },
                                                    children: /*#__PURE__*/ f(qe, {
                                                      El9F8HrxX: !1,
                                                      gQthYzA39: e[0],
                                                      height: `100%`,
                                                      id: `QLfuqEaVC`,
                                                      jMQ3m6yRn: `Get started free`,
                                                      layoutId: `QLfuqEaVC`,
                                                      style: { height: `100%`, width: `100%` },
                                                      variant: Z(`sdqZYQAlU`),
                                                      width: `100%`,
                                                    }),
                                                  }),
                                                }),
                                              }),
                                            }),
                                        }),
                                      ],
                                    }),
                                    /*#__PURE__*/ f(`div`, {
                                      className: `framer-1yu5wfk`,
                                      "data-framer-name": `Background`,
                                      children: /*#__PURE__*/ f(b, {
                                        breakpoint: h,
                                        overrides: {
                                          Ue6QXWSr_: {
                                            background: {
                                              alt: `Dramatic canyon landscape at dusk with glowing pink mist rising between towering dark cliffs and a deep blue sky.`,
                                              fit: `fill`,
                                              intrinsicHeight: 1232,
                                              intrinsicWidth: 928,
                                              loading: T((l?.y || 0) + 7030.6),
                                              pixelHeight: 1232,
                                              pixelWidth: 928,
                                              sizes: `min(${l?.width || `100vw`} - 48px, 1120px)`,
                                              src: `../../assets/images/KTqCI1D1pVNnBRvzNyLSV7RDOpw-4676db.png`,
                                              srcSet: `../../assets/images/KTqCI1D1pVNnBRvzNyLSV7RDOpw.png 771w,../../assets/images/KTqCI1D1pVNnBRvzNyLSV7RDOpw-4676db.png 928w`,
                                            },
                                          },
                                          uX81zskxr: {
                                            background: {
                                              alt: `Dramatic canyon landscape at dusk with glowing pink mist rising between towering dark cliffs and a deep blue sky.`,
                                              fit: `fill`,
                                              intrinsicHeight: 1232,
                                              intrinsicWidth: 928,
                                              loading: T((l?.y || 0) + 5539.6),
                                              pixelHeight: 1232,
                                              pixelWidth: 928,
                                              positionX: `center`,
                                              positionY: `center`,
                                              sizes: `calc(min(${l?.width || `100vw`} - 48px, 1120px) - 2px)`,
                                              src: `../../assets/images/KTqCI1D1pVNnBRvzNyLSV7RDOpw-4676db.png`,
                                              srcSet: `../../assets/images/KTqCI1D1pVNnBRvzNyLSV7RDOpw.png 771w,../../assets/images/KTqCI1D1pVNnBRvzNyLSV7RDOpw-4676db.png 928w`,
                                            },
                                          },
                                        },
                                        children: /*#__PURE__*/ f(F, {
                                          background: {
                                            alt: `Dramatic canyon landscape at dusk with glowing pink mist rising between towering dark cliffs and a deep blue sky.`,
                                            fit: `fill`,
                                            intrinsicHeight: 1232,
                                            intrinsicWidth: 928,
                                            loading: T((l?.y || 0) + 5997.6),
                                            pixelHeight: 1232,
                                            pixelWidth: 928,
                                            sizes: `calc(max((min(${l?.width || `100vw`} - 80px, 1120px) - 16px) * 0.3, 1px) - 2px)`,
                                            src: `../../assets/images/KTqCI1D1pVNnBRvzNyLSV7RDOpw-4676db.png`,
                                            srcSet: `../../assets/images/KTqCI1D1pVNnBRvzNyLSV7RDOpw.png 771w,../../assets/images/KTqCI1D1pVNnBRvzNyLSV7RDOpw-4676db.png 928w`,
                                          },
                                          className: `framer-aryiu`,
                                        }),
                                      }),
                                    }),
                                  ],
                                }),
                                /*#__PURE__*/ d(`div`, {
                                  className: `framer-4ut3md`,
                                  "data-framer-name": `Grid`,
                                  children: [
                                    /*#__PURE__*/ f(b, {
                                      breakpoint: h,
                                      overrides: {
                                        Ue6QXWSr_: {
                                          width: `max(min(${l?.width || `100vw`} - 48px, 1120px), 50px)`,
                                          y: (l?.y || 0) + 5932.6,
                                        },
                                        uX81zskxr: {
                                          width: `max((min(${l?.width || `100vw`} - 48px, 1120px) - 16px) / 2, 50px)`,
                                          y: (l?.y || 0) + 4989.6,
                                        },
                                      },
                                      children: /*#__PURE__*/ f(I, {
                                        height: 167,
                                        width: `max((max((min(${l?.width || `100vw`} - 80px, 1120px) - 16px) * 0.7, 1px) - 16px) / 2, 50px)`,
                                        y: (l?.y || 0) + 5996.6,
                                        children: /*#__PURE__*/ f(M, {
                                          className: `framer-3ur3dx-container`,
                                          nodeId: `FLji7JSdr`,
                                          scopeId: `augiA20Il`,
                                          children: /*#__PURE__*/ f(ot, {
                                            height: `100%`,
                                            id: `FLji7JSdr`,
                                            layoutId: `FLji7JSdr`,
                                            LTGpBi3pv: `Brand consistency`,
                                            SrOoKC4kz: `Every output sounds like you — no matter who on your team created it.`,
                                            style: { width: `100%` },
                                            variant: Z(`Oz4whlG6e`),
                                            width: `100%`,
                                            XUKuYsS_x: Nr,
                                          }),
                                        }),
                                      }),
                                    }),
                                    /*#__PURE__*/ f(b, {
                                      breakpoint: h,
                                      overrides: {
                                        Ue6QXWSr_: {
                                          width: `max(min(${l?.width || `100vw`} - 48px, 1120px), 50px)`,
                                          y: (l?.y || 0) + 6115.6,
                                        },
                                        uX81zskxr: {
                                          width: `max((min(${l?.width || `100vw`} - 48px, 1120px) - 16px) / 2, 50px)`,
                                          y: (l?.y || 0) + 4989.6,
                                        },
                                      },
                                      children: /*#__PURE__*/ f(I, {
                                        height: 167,
                                        width: `max((max((min(${l?.width || `100vw`} - 80px, 1120px) - 16px) * 0.7, 1px) - 16px) / 2, 50px)`,
                                        y: (l?.y || 0) + 5996.6,
                                        children: /*#__PURE__*/ f(M, {
                                          className: `framer-14osq8l-container`,
                                          nodeId: `OM8ThTVVH`,
                                          scopeId: `augiA20Il`,
                                          children: /*#__PURE__*/ f(ot, {
                                            height: `100%`,
                                            id: `OM8ThTVVH`,
                                            layoutId: `OM8ThTVVH`,
                                            LTGpBi3pv: `Multi-format output`,
                                            SrOoKC4kz: `One input. Every format your workflow needs, ready instantly.`,
                                            style: { width: `100%` },
                                            variant: Z(`Oz4whlG6e`),
                                            width: `100%`,
                                            XUKuYsS_x: It,
                                          }),
                                        }),
                                      }),
                                    }),
                                    /*#__PURE__*/ f(b, {
                                      breakpoint: h,
                                      overrides: {
                                        Ue6QXWSr_: {
                                          width: `max(min(${l?.width || `100vw`} - 48px, 1120px), 50px)`,
                                          y: (l?.y || 0) + 6298.6,
                                        },
                                        uX81zskxr: {
                                          width: `max((min(${l?.width || `100vw`} - 48px, 1120px) - 16px) / 2, 50px)`,
                                          y: (l?.y || 0) + 5172.6,
                                        },
                                      },
                                      children: /*#__PURE__*/ f(I, {
                                        height: 167,
                                        width: `max((max((min(${l?.width || `100vw`} - 80px, 1120px) - 16px) * 0.7, 1px) - 16px) / 2, 50px)`,
                                        y: (l?.y || 0) + 6179.6,
                                        children: /*#__PURE__*/ f(M, {
                                          className: `framer-aavf2w-container`,
                                          nodeId: `dYv0lEQR5`,
                                          scopeId: `augiA20Il`,
                                          children: /*#__PURE__*/ f(ot, {
                                            height: `100%`,
                                            id: `dYv0lEQR5`,
                                            layoutId: `dYv0lEQR5`,
                                            LTGpBi3pv: `Built-in optimization`,
                                            SrOoKC4kz: `Every output is structured and optimized from the very first draft.`,
                                            style: { width: `100%` },
                                            variant: Z(`Oz4whlG6e`),
                                            width: `100%`,
                                            XUKuYsS_x: _r,
                                          }),
                                        }),
                                      }),
                                    }),
                                    /*#__PURE__*/ f(b, {
                                      breakpoint: h,
                                      overrides: {
                                        Ue6QXWSr_: {
                                          width: `max(min(${l?.width || `100vw`} - 48px, 1120px), 50px)`,
                                          y: (l?.y || 0) + 6481.6,
                                        },
                                        uX81zskxr: {
                                          width: `max((min(${l?.width || `100vw`} - 48px, 1120px) - 16px) / 2, 50px)`,
                                          y: (l?.y || 0) + 5172.6,
                                        },
                                      },
                                      children: /*#__PURE__*/ f(I, {
                                        height: 167,
                                        width: `max((max((min(${l?.width || `100vw`} - 80px, 1120px) - 16px) * 0.7, 1px) - 16px) / 2, 50px)`,
                                        y: (l?.y || 0) + 6179.6,
                                        children: /*#__PURE__*/ f(M, {
                                          className: `framer-wf5304-container`,
                                          nodeId: `k42XoFFiU`,
                                          scopeId: `augiA20Il`,
                                          children: /*#__PURE__*/ f(ot, {
                                            height: `100%`,
                                            id: `k42XoFFiU`,
                                            layoutId: `k42XoFFiU`,
                                            LTGpBi3pv: `Team collaboration`,
                                            SrOoKC4kz: `Create, review, and publish together — in one shared workspace.`,
                                            style: { width: `100%` },
                                            variant: Z(`Oz4whlG6e`),
                                            width: `100%`,
                                            XUKuYsS_x: nr,
                                          }),
                                        }),
                                      }),
                                    }),
                                    /*#__PURE__*/ f(b, {
                                      breakpoint: h,
                                      overrides: {
                                        Ue6QXWSr_: {
                                          width: `max(min(${l?.width || `100vw`} - 48px, 1120px), 50px)`,
                                          y: (l?.y || 0) + 6664.6,
                                        },
                                        uX81zskxr: {
                                          width: `max((min(${l?.width || `100vw`} - 48px, 1120px) - 16px) / 2, 50px)`,
                                          y: (l?.y || 0) + 5355.6,
                                        },
                                      },
                                      children: /*#__PURE__*/ f(I, {
                                        height: 167,
                                        width: `max((max((min(${l?.width || `100vw`} - 80px, 1120px) - 16px) * 0.7, 1px) - 16px) / 2, 50px)`,
                                        y: (l?.y || 0) + 6362.6,
                                        children: /*#__PURE__*/ f(M, {
                                          className: `framer-1vgt4y8-container`,
                                          nodeId: `ARe7NyNha`,
                                          scopeId: `augiA20Il`,
                                          children: /*#__PURE__*/ f(ot, {
                                            height: `100%`,
                                            id: `ARe7NyNha`,
                                            layoutId: `ARe7NyNha`,
                                            LTGpBi3pv: `Analytics & insights`,
                                            SrOoKC4kz: `Track what performs and focus your energy where it matters most.`,
                                            style: { width: `100%` },
                                            variant: Z(`Oz4whlG6e`),
                                            width: `100%`,
                                            XUKuYsS_x: Jn,
                                          }),
                                        }),
                                      }),
                                    }),
                                    /*#__PURE__*/ f(b, {
                                      breakpoint: h,
                                      overrides: {
                                        Ue6QXWSr_: {
                                          width: `max(min(${l?.width || `100vw`} - 48px, 1120px), 50px)`,
                                          y: (l?.y || 0) + 6847.6,
                                        },
                                        uX81zskxr: {
                                          width: `max((min(${l?.width || `100vw`} - 48px, 1120px) - 16px) / 2, 50px)`,
                                          y: (l?.y || 0) + 5355.6,
                                        },
                                      },
                                      children: /*#__PURE__*/ f(I, {
                                        height: 167,
                                        width: `max((max((min(${l?.width || `100vw`} - 80px, 1120px) - 16px) * 0.7, 1px) - 16px) / 2, 50px)`,
                                        y: (l?.y || 0) + 6362.6,
                                        children: /*#__PURE__*/ f(M, {
                                          className: `framer-5zsq4g-container`,
                                          nodeId: `NlXgpq6eF`,
                                          scopeId: `augiA20Il`,
                                          children: /*#__PURE__*/ f(ot, {
                                            height: `100%`,
                                            id: `NlXgpq6eF`,
                                            layoutId: `NlXgpq6eF`,
                                            LTGpBi3pv: `Unlimited output`,
                                            SrOoKC4kz: `No caps, no limits. Produce as much as your team needs.`,
                                            style: { width: `100%` },
                                            variant: Z(`Oz4whlG6e`),
                                            width: `100%`,
                                            XUKuYsS_x: Tr,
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
                      }),
                      /*#__PURE__*/ f(`section`, {
                        className: `framer-6giyz9`,
                        "data-framer-name": `Comparison`,
                        children: /*#__PURE__*/ d(`div`, {
                          className: `framer-18n4rt`,
                          "data-framer-name": `Container`,
                          children: [
                            /*#__PURE__*/ d(`div`, {
                              className: `framer-g5goul`,
                              "data-framer-name": `Headline`,
                              children: [
                                /*#__PURE__*/ f(b, {
                                  breakpoint: h,
                                  overrides: {
                                    Ue6QXWSr_: { y: (l?.y || 0) + 7622.6 },
                                    uX81zskxr: { y: (l?.y || 0) + 6130.6 },
                                  },
                                  children: /*#__PURE__*/ f(I, {
                                    height: 12,
                                    y: (l?.y || 0) + 6721.6,
                                    children: /*#__PURE__*/ f(M, {
                                      className: `framer-1izk7fl-container`,
                                      nodeId: `g89G3Cpec`,
                                      scopeId: `augiA20Il`,
                                      children: /*#__PURE__*/ f(et, {
                                        cxhyrQPNm: `Why Nouva`,
                                        height: `100%`,
                                        IbitmluP7: !1,
                                        id: `g89G3Cpec`,
                                        layoutId: `g89G3Cpec`,
                                        NWYcTJTmG: !0,
                                        variant: Z(`aT0fj3Xyc`),
                                        width: `100%`,
                                      }),
                                    }),
                                  }),
                                }),
                                /*#__PURE__*/ f(b, {
                                  breakpoint: h,
                                  overrides: {
                                    Ue6QXWSr_: {
                                      children: /*#__PURE__*/ f(i, {
                                        children: /*#__PURE__*/ d(`h2`, {
                                          className: `framer-styles-preset-1apj62e`,
                                          "data-styles-preset": `V4a6qjpM2`,
                                          dir: `auto`,
                                          style: { "--framer-text-alignment": `left` },
                                          children: [
                                            `Everything else falls short. `,
                                            /*#__PURE__*/ f(`span`, {
                                              style: {
                                                "--framer-text-color": `var(--token-7a4abf4f-f022-4317-96d1-4d64f8c7d124, rgb(139, 147, 165))`,
                                              },
                                              children: `Here's why teams choose us.`,
                                            }),
                                          ],
                                        }),
                                      }),
                                    },
                                  },
                                  children: /*#__PURE__*/ f(w, {
                                    __fromCanvasComponent: !0,
                                    children: /*#__PURE__*/ f(i, {
                                      children: /*#__PURE__*/ d(`h2`, {
                                        className: `framer-styles-preset-1apj62e`,
                                        "data-styles-preset": `V4a6qjpM2`,
                                        dir: `auto`,
                                        style: { "--framer-text-alignment": `center` },
                                        children: [
                                          `Everything else falls short. `,
                                          /*#__PURE__*/ f(`span`, {
                                            style: {
                                              "--framer-text-color": `var(--token-7a4abf4f-f022-4317-96d1-4d64f8c7d124, rgb(139, 147, 165))`,
                                            },
                                            children: `Here's why teams choose us.`,
                                          }),
                                        ],
                                      }),
                                    }),
                                    className: `framer-1l0gyhn`,
                                    "data-framer-name": `Title`,
                                    fonts: [`Inter`],
                                    verticalAlignment: `center`,
                                    withExternalLayout: !0,
                                  }),
                                }),
                              ],
                            }),
                            /*#__PURE__*/ d(`div`, {
                              className: `framer-e825d9`,
                              "data-border": !0,
                              "data-framer-name": `Comparison`,
                              children: [
                                /*#__PURE__*/ d(`div`, {
                                  className: `framer-7v7539`,
                                  "data-framer-name": `Other Tools`,
                                  children: [
                                    /*#__PURE__*/ f(w, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ f(i, {
                                        children: /*#__PURE__*/ f(`p`, {
                                          className: `framer-styles-preset-19n25u9`,
                                          "data-styles-preset": `qtCKPWAzU`,
                                          dir: `auto`,
                                          children: `Other Tools`,
                                        }),
                                      }),
                                      className: `framer-ou3wzp`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                    /*#__PURE__*/ d(`div`, {
                                      className: `framer-1l0aaq3`,
                                      "data-framer-name": `List`,
                                      children: [
                                        /*#__PURE__*/ d(`div`, {
                                          className: `framer-1727ida`,
                                          "data-framer-name": `Row 1`,
                                          children: [
                                            /*#__PURE__*/ f(z, {
                                              animated: !1,
                                              className: `framer-b2jp02`,
                                              CRY1Fpez4: !0,
                                              layoutId: `ndUJe7PG7`,
                                              vet7gqNu_: !0,
                                            }),
                                            /*#__PURE__*/ f(w, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ f(i, {
                                                children: /*#__PURE__*/ f(`p`, {
                                                  className: `framer-styles-preset-o2x06q`,
                                                  "data-styles-preset": `pWARBbc57`,
                                                  dir: `auto`,
                                                  style: {
                                                    "--framer-text-color": `var(--token-7a4abf4f-f022-4317-96d1-4d64f8c7d124, rgb(161, 161, 170))`,
                                                  },
                                                  children: `Disconnected tools, broken workflows`,
                                                }),
                                              }),
                                              className: `framer-18wp9yh`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          ],
                                        }),
                                        /*#__PURE__*/ d(`div`, {
                                          className: `framer-1aiph29`,
                                          "data-framer-name": `Row 2`,
                                          children: [
                                            /*#__PURE__*/ f(z, {
                                              animated: !1,
                                              className: `framer-1541ni0`,
                                              CRY1Fpez4: !0,
                                              layoutId: `kRsFw2Njf`,
                                              vet7gqNu_: !0,
                                            }),
                                            /*#__PURE__*/ f(w, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ f(i, {
                                                children: /*#__PURE__*/ f(`p`, {
                                                  className: `framer-styles-preset-o2x06q`,
                                                  "data-styles-preset": `pWARBbc57`,
                                                  dir: `auto`,
                                                  style: {
                                                    "--framer-text-color": `var(--token-7a4abf4f-f022-4317-96d1-4d64f8c7d124, rgb(161, 161, 170))`,
                                                  },
                                                  children: `Manual tasks that eat your day`,
                                                }),
                                              }),
                                              className: `framer-18331ya`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          ],
                                        }),
                                        /*#__PURE__*/ d(`div`, {
                                          className: `framer-1sati9c`,
                                          "data-framer-name": `Row 3`,
                                          children: [
                                            /*#__PURE__*/ f(z, {
                                              animated: !1,
                                              className: `framer-cj22jq`,
                                              CRY1Fpez4: !0,
                                              layoutId: `mNJ6hd57q`,
                                              vet7gqNu_: !0,
                                            }),
                                            /*#__PURE__*/ f(w, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ f(i, {
                                                children: /*#__PURE__*/ f(`p`, {
                                                  className: `framer-styles-preset-o2x06q`,
                                                  "data-styles-preset": `pWARBbc57`,
                                                  dir: `auto`,
                                                  style: {
                                                    "--framer-text-color": `var(--token-7a4abf4f-f022-4317-96d1-4d64f8c7d124, rgb(161, 161, 170))`,
                                                  },
                                                  children: `No visibility into team output`,
                                                }),
                                              }),
                                              className: `framer-1krgpv8`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          ],
                                        }),
                                        /*#__PURE__*/ d(`div`, {
                                          className: `framer-luexwd`,
                                          "data-framer-name": `Row 4`,
                                          children: [
                                            /*#__PURE__*/ f(z, {
                                              animated: !1,
                                              className: `framer-4eg928`,
                                              CRY1Fpez4: !0,
                                              layoutId: `CYVZVyplO`,
                                              vet7gqNu_: !0,
                                            }),
                                            /*#__PURE__*/ f(w, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ f(i, {
                                                children: /*#__PURE__*/ f(`p`, {
                                                  className: `framer-styles-preset-o2x06q`,
                                                  "data-styles-preset": `pWARBbc57`,
                                                  dir: `auto`,
                                                  style: {
                                                    "--framer-text-color": `var(--token-7a4abf4f-f022-4317-96d1-4d64f8c7d124, rgb(161, 161, 170))`,
                                                  },
                                                  children: `Generic results, no customization`,
                                                }),
                                              }),
                                              className: `framer-1m3wgky`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          ],
                                        }),
                                        /*#__PURE__*/ d(`div`, {
                                          className: `framer-1y5g3bn`,
                                          "data-framer-name": `Row 5`,
                                          children: [
                                            /*#__PURE__*/ f(z, {
                                              animated: !1,
                                              className: `framer-i8bttl`,
                                              CRY1Fpez4: !0,
                                              layoutId: `z1hlaBMnE`,
                                              vet7gqNu_: !0,
                                            }),
                                            /*#__PURE__*/ f(w, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ f(i, {
                                                children: /*#__PURE__*/ f(`p`, {
                                                  className: `framer-styles-preset-o2x06q`,
                                                  "data-styles-preset": `pWARBbc57`,
                                                  dir: `auto`,
                                                  style: {
                                                    "--framer-text-color": `var(--token-7a4abf4f-f022-4317-96d1-4d64f8c7d124, rgb(161, 161, 170))`,
                                                  },
                                                  children: `Built for one user, not teams`,
                                                }),
                                              }),
                                              className: `framer-7aiw5d`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          ],
                                        }),
                                        /*#__PURE__*/ d(`div`, {
                                          className: `framer-1cbjbmh`,
                                          "data-framer-name": `Row 6`,
                                          children: [
                                            /*#__PURE__*/ f(z, {
                                              animated: !1,
                                              className: `framer-nhkxfi`,
                                              CRY1Fpez4: !0,
                                              layoutId: `INfXDiCF9`,
                                              vet7gqNu_: !0,
                                            }),
                                            /*#__PURE__*/ f(w, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ f(i, {
                                                children: /*#__PURE__*/ f(`p`, {
                                                  className: `framer-styles-preset-o2x06q`,
                                                  "data-styles-preset": `pWARBbc57`,
                                                  dir: `auto`,
                                                  style: {
                                                    "--framer-text-color": `var(--token-7a4abf4f-f022-4317-96d1-4d64f8c7d124, rgb(161, 161, 170))`,
                                                  },
                                                  children: `Hours wasted on repetitive work`,
                                                }),
                                              }),
                                              className: `framer-1b5yhhp`,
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
                                /*#__PURE__*/ d(Pa, {
                                  __framer__animate: { transition: $ },
                                  __framer__animateOnce: !0,
                                  __framer__enter: fo,
                                  __framer__styleAppearEffectEnabled: !0,
                                  __framer__threshold: 0.5,
                                  __perspectiveFX: !1,
                                  __targetOpacity: 1,
                                  className: `framer-127rswe`,
                                  "data-border": !0,
                                  "data-framer-name": `Nouva`,
                                  children: [
                                    /*#__PURE__*/ f(b, {
                                      breakpoint: h,
                                      overrides: {
                                        Ue6QXWSr_: { y: (l?.y || 0) + 8799 },
                                        uX81zskxr: { y: (l?.y || 0) + 6305 },
                                      },
                                      children: /*#__PURE__*/ f(I, {
                                        height: 31,
                                        y: (l?.y || 0) + 6896,
                                        children: /*#__PURE__*/ f(M, {
                                          className: `framer-ire1o1-container`,
                                          nodeId: `K9RiK6ZWH`,
                                          scopeId: `augiA20Il`,
                                          children: /*#__PURE__*/ f(Fe, {
                                            height: `100%`,
                                            id: `K9RiK6ZWH`,
                                            layoutId: `K9RiK6ZWH`,
                                            variant: Z(`KSp7KvK14`),
                                            width: `100%`,
                                          }),
                                        }),
                                      }),
                                    }),
                                    /*#__PURE__*/ d(`div`, {
                                      className: `framer-1sh9stm`,
                                      "data-framer-name": `List`,
                                      children: [
                                        /*#__PURE__*/ d(`div`, {
                                          className: `framer-w5r8gm`,
                                          "data-framer-name": `Row 1`,
                                          children: [
                                            /*#__PURE__*/ f(ct, {
                                              animated: !1,
                                              className: `framer-1q2lba3`,
                                              CRY1Fpez4: !0,
                                              layoutId: `r7KjD0WcQ`,
                                              vet7gqNu_: !0,
                                            }),
                                            /*#__PURE__*/ f(w, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ f(i, {
                                                children: /*#__PURE__*/ f(`p`, {
                                                  className: `framer-styles-preset-o2x06q`,
                                                  "data-styles-preset": `pWARBbc57`,
                                                  dir: `auto`,
                                                  style: {
                                                    "--framer-text-color": `var(--token-1ef9e3a0-a7df-44ca-bec3-2c6070b20405, rgb(250, 250, 250))`,
                                                  },
                                                  children: `Everything your team needs in one place`,
                                                }),
                                              }),
                                              className: `framer-1ocnq0q`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          ],
                                        }),
                                        /*#__PURE__*/ d(`div`, {
                                          className: `framer-180sc4t`,
                                          "data-framer-name": `Row 2`,
                                          children: [
                                            /*#__PURE__*/ f(ct, {
                                              animated: !1,
                                              className: `framer-i9jach`,
                                              CRY1Fpez4: !0,
                                              layoutId: `n3NxKlIat`,
                                              vet7gqNu_: !0,
                                            }),
                                            /*#__PURE__*/ f(w, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ f(i, {
                                                children: /*#__PURE__*/ f(`p`, {
                                                  className: `framer-styles-preset-o2x06q`,
                                                  "data-styles-preset": `pWARBbc57`,
                                                  dir: `auto`,
                                                  style: {
                                                    "--framer-text-color": `var(--token-1ef9e3a0-a7df-44ca-bec3-2c6070b20405, rgb(250, 250, 250))`,
                                                  },
                                                  children: `AI handles the repetitive work for you`,
                                                }),
                                              }),
                                              className: `framer-5rwltf`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          ],
                                        }),
                                        /*#__PURE__*/ d(`div`, {
                                          className: `framer-gaatp`,
                                          "data-framer-name": `Row 3`,
                                          children: [
                                            /*#__PURE__*/ f(ct, {
                                              animated: !1,
                                              className: `framer-1xxcsax`,
                                              CRY1Fpez4: !0,
                                              layoutId: `n1h4iGCd6`,
                                              vet7gqNu_: !0,
                                            }),
                                            /*#__PURE__*/ f(w, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ f(i, {
                                                children: /*#__PURE__*/ f(`p`, {
                                                  className: `framer-styles-preset-o2x06q`,
                                                  "data-styles-preset": `pWARBbc57`,
                                                  dir: `auto`,
                                                  style: {
                                                    "--framer-text-color": `var(--token-1ef9e3a0-a7df-44ca-bec3-2c6070b20405, rgb(250, 250, 250))`,
                                                  },
                                                  children: `Full visibility into what gets done`,
                                                }),
                                              }),
                                              className: `framer-bnm0bq`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          ],
                                        }),
                                        /*#__PURE__*/ d(`div`, {
                                          className: `framer-qmyhx9`,
                                          "data-framer-name": `Row 4`,
                                          children: [
                                            /*#__PURE__*/ f(ct, {
                                              animated: !1,
                                              className: `framer-jnzaxh`,
                                              CRY1Fpez4: !0,
                                              layoutId: `IgtzaEdqv`,
                                              vet7gqNu_: !0,
                                            }),
                                            /*#__PURE__*/ f(w, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ f(i, {
                                                children: /*#__PURE__*/ f(`p`, {
                                                  className: `framer-styles-preset-o2x06q`,
                                                  "data-styles-preset": `pWARBbc57`,
                                                  dir: `auto`,
                                                  style: {
                                                    "--framer-text-color": `var(--token-1ef9e3a0-a7df-44ca-bec3-2c6070b20405, rgb(250, 250, 250))`,
                                                  },
                                                  children: `Tailored to your workflow and voice`,
                                                }),
                                              }),
                                              className: `framer-1k5b7if`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          ],
                                        }),
                                        /*#__PURE__*/ d(`div`, {
                                          className: `framer-i1witw`,
                                          "data-framer-name": `Row 5`,
                                          children: [
                                            /*#__PURE__*/ f(ct, {
                                              animated: !1,
                                              className: `framer-1qgpqr9`,
                                              CRY1Fpez4: !0,
                                              layoutId: `xDHOxl5R8`,
                                              vet7gqNu_: !0,
                                            }),
                                            /*#__PURE__*/ f(w, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ f(i, {
                                                children: /*#__PURE__*/ f(`p`, {
                                                  className: `framer-styles-preset-o2x06q`,
                                                  "data-styles-preset": `pWARBbc57`,
                                                  dir: `auto`,
                                                  style: {
                                                    "--framer-text-color": `var(--token-1ef9e3a0-a7df-44ca-bec3-2c6070b20405, rgb(250, 250, 250))`,
                                                  },
                                                  children: `Built for teams of any size`,
                                                }),
                                              }),
                                              className: `framer-13ob88a`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          ],
                                        }),
                                        /*#__PURE__*/ d(`div`, {
                                          className: `framer-16vrre4`,
                                          "data-framer-name": `Row 6`,
                                          children: [
                                            /*#__PURE__*/ f(ct, {
                                              animated: !1,
                                              className: `framer-1nq7prf`,
                                              CRY1Fpez4: !0,
                                              layoutId: `iLlrOz_rj`,
                                              vet7gqNu_: !0,
                                            }),
                                            /*#__PURE__*/ f(w, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ f(i, {
                                                children: /*#__PURE__*/ f(`p`, {
                                                  className: `framer-styles-preset-o2x06q`,
                                                  "data-styles-preset": `pWARBbc57`,
                                                  dir: `auto`,
                                                  style: {
                                                    "--framer-text-color": `var(--token-1ef9e3a0-a7df-44ca-bec3-2c6070b20405, rgb(250, 250, 250))`,
                                                  },
                                                  children: `From idea to output in minutes`,
                                                }),
                                              }),
                                              className: `framer-hzl1zm`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                    /*#__PURE__*/ f(b, {
                                      breakpoint: h,
                                      overrides: {
                                        Ue6QXWSr_: {
                                          background: {
                                            alt: `Dark atmospheric landscape at night with layered rolling hills, a deep blue sky, and a subtle warm amber glow along the foreground ridge.`,
                                            fit: `fill`,
                                            intrinsicHeight: 793,
                                            intrinsicWidth: 896,
                                            loading: T((l?.y || 0) + 8776),
                                            pixelHeight: 793,
                                            pixelWidth: 896,
                                            sizes: `calc(min(${l?.width || `100vw`} - 48px, 900px) - 26px)`,
                                            src: `../../assets/images/RSMKY4k1RydBun8aTXVJIanJqU-64cfca.png`,
                                            srcSet: `../../assets/images/RSMKY4k1RydBun8aTXVJIanJqU.png 512w,../../assets/images/RSMKY4k1RydBun8aTXVJIanJqU-64cfca.png 896w`,
                                          },
                                        },
                                        uX81zskxr: {
                                          background: {
                                            alt: `Dark atmospheric landscape at night with layered rolling hills, a deep blue sky, and a subtle warm amber glow along the foreground ridge.`,
                                            fit: `fill`,
                                            intrinsicHeight: 793,
                                            intrinsicWidth: 896,
                                            loading: T((l?.y || 0) + 6282),
                                            pixelHeight: 793,
                                            pixelWidth: 896,
                                            sizes: `calc(max((min(${l?.width || `100vw`} - 48px, 900px) - 24px) / 2, 1px) - 2px)`,
                                            src: `../../assets/images/RSMKY4k1RydBun8aTXVJIanJqU-64cfca.png`,
                                            srcSet: `../../assets/images/RSMKY4k1RydBun8aTXVJIanJqU.png 512w,../../assets/images/RSMKY4k1RydBun8aTXVJIanJqU-64cfca.png 896w`,
                                          },
                                        },
                                      },
                                      children: /*#__PURE__*/ f(F, {
                                        background: {
                                          alt: `Dark atmospheric landscape at night with layered rolling hills, a deep blue sky, and a subtle warm amber glow along the foreground ridge.`,
                                          fit: `fill`,
                                          intrinsicHeight: 793,
                                          intrinsicWidth: 896,
                                          loading: T((l?.y || 0) + 6873),
                                          pixelHeight: 793,
                                          pixelWidth: 896,
                                          sizes: `calc(max((min(${l?.width || `100vw`} - 80px, 900px) - 24px) / 2, 1px) - 2px)`,
                                          src: `../../assets/images/RSMKY4k1RydBun8aTXVJIanJqU-64cfca.png`,
                                          srcSet: `../../assets/images/RSMKY4k1RydBun8aTXVJIanJqU.png 512w,../../assets/images/RSMKY4k1RydBun8aTXVJIanJqU-64cfca.png 896w`,
                                        },
                                        className: `framer-nukwf`,
                                        "data-framer-name": `Background`,
                                      }),
                                    }),
                                  ],
                                }),
                              ],
                            }),
                          ],
                        }),
                      }),
                      /*#__PURE__*/ f(`section`, {
                        className: `framer-fnvbs4`,
                        "data-framer-name": `Testimonials`,
                        children: /*#__PURE__*/ d(`div`, {
                          className: `framer-h321a`,
                          "data-framer-name": `Container`,
                          children: [
                            /*#__PURE__*/ d(`div`, {
                              className: `framer-6n4fyf`,
                              "data-framer-name": `Headline`,
                              children: [
                                /*#__PURE__*/ f(b, {
                                  breakpoint: h,
                                  overrides: {
                                    Ue6QXWSr_: { y: (l?.y || 0) + 9846 },
                                    uX81zskxr: { y: (l?.y || 0) + 7503 },
                                  },
                                  children: /*#__PURE__*/ f(I, {
                                    height: 12,
                                    y: (l?.y || 0) + 8094,
                                    children: /*#__PURE__*/ f(M, {
                                      className: `framer-1my9cxj-container`,
                                      nodeId: `IFGHnaMNz`,
                                      scopeId: `augiA20Il`,
                                      children: /*#__PURE__*/ f(et, {
                                        cxhyrQPNm: `Real results`,
                                        height: `100%`,
                                        IbitmluP7: !1,
                                        id: `IFGHnaMNz`,
                                        layoutId: `IFGHnaMNz`,
                                        NWYcTJTmG: !0,
                                        variant: Z(`aT0fj3Xyc`),
                                        width: `100%`,
                                      }),
                                    }),
                                  }),
                                }),
                                /*#__PURE__*/ f(w, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ f(i, {
                                    children: /*#__PURE__*/ d(`h2`, {
                                      className: `framer-styles-preset-1apj62e`,
                                      "data-styles-preset": `V4a6qjpM2`,
                                      dir: `auto`,
                                      style: { "--framer-text-alignment": `left` },
                                      children: [
                                        `Teams who `,
                                        /*#__PURE__*/ f(`span`, {
                                          style: {
                                            "--framer-text-color": `var(--token-7a4abf4f-f022-4317-96d1-4d64f8c7d124, rgb(139, 147, 165))`,
                                          },
                                          children: `never looked back.`,
                                        }),
                                      ],
                                    }),
                                  }),
                                  className: `framer-14097u7`,
                                  "data-framer-name": `Title`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `center`,
                                  withExternalLayout: !0,
                                }),
                              ],
                            }),
                            /*#__PURE__*/ d(`div`, {
                              className: `framer-1r4322f`,
                              "data-framer-name": `Testimonials`,
                              children: [
                                /*#__PURE__*/ f(`div`, {
                                  className: `framer-1sbraay`,
                                  "data-framer-name": `Column 1`,
                                  children: /*#__PURE__*/ f(Ee, {
                                    children: /*#__PURE__*/ f(b, {
                                      breakpoint: h,
                                      overrides: {
                                        Ue6QXWSr_: { query: _o() },
                                        uX81zskxr: { query: _o() },
                                      },
                                      children: /*#__PURE__*/ f(vo, {
                                        query: go(),
                                        children: (e, t, n) =>
                                          /*#__PURE__*/ f(te, {
                                            children: e?.map(
                                              (
                                                {
                                                  e3VwIB7_5: e,
                                                  id: t,
                                                  J2Q4Ng6I9: n,
                                                  nNuKvSOTa: r,
                                                  pbjCx2pxk: i,
                                                  qt6AOE6m2: a,
                                                },
                                                s
                                              ) => {
                                                ((a ??= ``), (e ??= ``), (i ??= ``), (r ??= ``));
                                                let c = s + 1;
                                                return /*#__PURE__*/ f(
                                                  fe,
                                                  {
                                                    id: `XmXEQEcKa-${t}`,
                                                    children: /*#__PURE__*/ f(k.Provider, {
                                                      value: { nNuKvSOTa: r },
                                                      children: /*#__PURE__*/ f(b, {
                                                        breakpoint: h,
                                                        overrides: {
                                                          Ue6QXWSr_: {
                                                            width: `max(min(${l?.width || `100vw`} - 48px, 1120px), 1px)`,
                                                            y: (l?.y || 0) + 9968.4,
                                                          },
                                                          uX81zskxr: {
                                                            width: `max((min(${l?.width || `100vw`} - 48px, 1120px) - 16px) / 2, 1px)`,
                                                            y: (l?.y || 0) + 7641.4,
                                                          },
                                                        },
                                                        children: /*#__PURE__*/ f(I, {
                                                          height: 200,
                                                          width: `max((min(${l?.width || `100vw`} - 80px, 1120px) - 32px) / 3, 1px)`,
                                                          y: (l?.y || 0) + 8232.4,
                                                          children: /*#__PURE__*/ f(X, {
                                                            __framer__animate: { transition: $ },
                                                            __framer__animateOnce: !0,
                                                            __framer__enter: Q,
                                                            __framer__styleAppearEffectEnabled: !0,
                                                            __framer__threshold: 0.5,
                                                            __perspectiveFX: !1,
                                                            __targetOpacity: 1,
                                                            className: `framer-run0b8-container`,
                                                            nodeId: `y8N4li8yY`,
                                                            rendersWithMotion: !0,
                                                            scopeId: `augiA20Il`,
                                                            children: /*#__PURE__*/ f(b, {
                                                              breakpoint: h,
                                                              overrides: {
                                                                Ue6QXWSr_: {
                                                                  variant: Z(`IK5cgW028`),
                                                                },
                                                              },
                                                              children: /*#__PURE__*/ f(lt, {
                                                                height: `100%`,
                                                                id: `y8N4li8yY`,
                                                                KifsrrMzO: a,
                                                                layoutId: `y8N4li8yY`,
                                                                rknUSULzQ: i,
                                                                style: { width: `100%` },
                                                                T4t9oIdRG: ho(n),
                                                                variant: Z(mo(po(c), o)),
                                                                width: `100%`,
                                                                wXQnJerem: e,
                                                              }),
                                                            }),
                                                          }),
                                                        }),
                                                      }),
                                                    }),
                                                  },
                                                  t
                                                );
                                              }
                                            ),
                                          }),
                                      }),
                                    }),
                                  }),
                                }),
                                Se() &&
                                  /*#__PURE__*/ f(`div`, {
                                    className: `framer-10tahoq hidden-1jgxl8m`,
                                    "data-framer-name": `Column 2`,
                                    children: /*#__PURE__*/ f(Ee, {
                                      children: /*#__PURE__*/ f(b, {
                                        breakpoint: h,
                                        overrides: { uX81zskxr: { query: xo() } },
                                        children: /*#__PURE__*/ f(vo, {
                                          query: bo(),
                                          children: (e, t, n) =>
                                            /*#__PURE__*/ f(te, {
                                              children: e?.map(
                                                (
                                                  {
                                                    e3VwIB7_5: e,
                                                    id: t,
                                                    J2Q4Ng6I9: n,
                                                    nNuKvSOTa: r,
                                                    pbjCx2pxk: i,
                                                    qt6AOE6m2: a,
                                                  },
                                                  s
                                                ) => {
                                                  ((a ??= ``), (e ??= ``), (i ??= ``), (r ??= ``));
                                                  let c = s + 1;
                                                  return /*#__PURE__*/ f(
                                                    fe,
                                                    {
                                                      id: `uDU3b7ttp-${t}`,
                                                      children: /*#__PURE__*/ f(k.Provider, {
                                                        value: { nNuKvSOTa: r },
                                                        children: /*#__PURE__*/ f(b, {
                                                          breakpoint: h,
                                                          overrides: {
                                                            uX81zskxr: {
                                                              width: `max((min(${l?.width || `100vw`} - 48px, 1120px) - 16px) / 2, 1px)`,
                                                              y: (l?.y || 0) + 7641.4,
                                                            },
                                                          },
                                                          children: /*#__PURE__*/ f(I, {
                                                            height: 200,
                                                            width: `max((min(${l?.width || `100vw`} - 80px, 1120px) - 32px) / 3, 1px)`,
                                                            y: (l?.y || 0) + 8232.4,
                                                            children: /*#__PURE__*/ f(X, {
                                                              __framer__animate: { transition: yo },
                                                              __framer__animateOnce: !0,
                                                              __framer__enter: Q,
                                                              __framer__styleAppearEffectEnabled:
                                                                !0,
                                                              __framer__threshold: 0.5,
                                                              __perspectiveFX: !1,
                                                              __targetOpacity: 1,
                                                              className: `framer-1m83wkd-container`,
                                                              nodeId: `muNwPNCnu`,
                                                              rendersWithMotion: !0,
                                                              scopeId: `augiA20Il`,
                                                              children: /*#__PURE__*/ f(lt, {
                                                                height: `100%`,
                                                                id: `muNwPNCnu`,
                                                                KifsrrMzO: a,
                                                                layoutId: `muNwPNCnu`,
                                                                rknUSULzQ: i,
                                                                style: { width: `100%` },
                                                                T4t9oIdRG: ho(n),
                                                                variant: Z(mo(po(c), o)),
                                                                width: `100%`,
                                                                wXQnJerem: e,
                                                              }),
                                                            }),
                                                          }),
                                                        }),
                                                      }),
                                                    },
                                                    t
                                                  );
                                                }
                                              ),
                                            }),
                                        }),
                                      }),
                                    }),
                                  }),
                                Ce() &&
                                  /*#__PURE__*/ f(`div`, {
                                    className: `framer-1mx4n3p hidden-419f7c hidden-1jgxl8m`,
                                    "data-framer-name": `Column 3`,
                                    children: /*#__PURE__*/ f(Ee, {
                                      children: /*#__PURE__*/ f(vo, {
                                        query: So(),
                                        children: (e, t, n) =>
                                          /*#__PURE__*/ f(te, {
                                            children: e?.map(
                                              (
                                                {
                                                  e3VwIB7_5: e,
                                                  id: t,
                                                  J2Q4Ng6I9: n,
                                                  nNuKvSOTa: r,
                                                  pbjCx2pxk: i,
                                                  qt6AOE6m2: a,
                                                },
                                                s
                                              ) => {
                                                ((a ??= ``), (e ??= ``), (i ??= ``), (r ??= ``));
                                                let c = s + 1;
                                                return /*#__PURE__*/ f(
                                                  fe,
                                                  {
                                                    id: `sCszpJOYn-${t}`,
                                                    children: /*#__PURE__*/ f(k.Provider, {
                                                      value: { nNuKvSOTa: r },
                                                      children: /*#__PURE__*/ f(I, {
                                                        height: 200,
                                                        width: `max((min(${l?.width || `100vw`} - 80px, 1120px) - 32px) / 3, 1px)`,
                                                        y: (l?.y || 0) + 8232.4,
                                                        children: /*#__PURE__*/ f(X, {
                                                          __framer__animate: { transition: co },
                                                          __framer__animateOnce: !0,
                                                          __framer__enter: Q,
                                                          __framer__styleAppearEffectEnabled: !0,
                                                          __framer__threshold: 0.5,
                                                          __perspectiveFX: !1,
                                                          __targetOpacity: 1,
                                                          className: `framer-14369yh-container`,
                                                          nodeId: `pofaWyukI`,
                                                          rendersWithMotion: !0,
                                                          scopeId: `augiA20Il`,
                                                          children: /*#__PURE__*/ f(lt, {
                                                            height: `100%`,
                                                            id: `pofaWyukI`,
                                                            KifsrrMzO: a,
                                                            layoutId: `pofaWyukI`,
                                                            rknUSULzQ: i,
                                                            style: { width: `100%` },
                                                            T4t9oIdRG: ho(n),
                                                            variant: Z(mo(po(c), o)),
                                                            width: `100%`,
                                                            wXQnJerem: e,
                                                          }),
                                                        }),
                                                      }),
                                                    }),
                                                  },
                                                  t
                                                );
                                              }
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
                      /*#__PURE__*/ f(`section`, {
                        className: `framer-141oof1`,
                        "data-framer-name": `Pricing`,
                        id: we,
                        ref: L,
                        children: /*#__PURE__*/ d(`div`, {
                          className: `framer-ut4e8p`,
                          "data-framer-name": `Container`,
                          children: [
                            /*#__PURE__*/ d(`div`, {
                              className: `framer-1josz7z`,
                              "data-framer-name": `Headline`,
                              children: [
                                /*#__PURE__*/ f(b, {
                                  breakpoint: h,
                                  overrides: {
                                    Ue6QXWSr_: { y: (l?.y || 0) + 10360.4 },
                                    uX81zskxr: { y: (l?.y || 0) + 8033.4 },
                                  },
                                  children: /*#__PURE__*/ f(I, {
                                    height: 12,
                                    y: (l?.y || 0) + 8624.4,
                                    children: /*#__PURE__*/ f(X, {
                                      __framer__animate: { transition: $ },
                                      __framer__animateOnce: !0,
                                      __framer__enter: Q,
                                      __framer__styleAppearEffectEnabled: !0,
                                      __framer__threshold: 0.5,
                                      __perspectiveFX: !1,
                                      __targetOpacity: 1,
                                      className: `framer-9jkw3t-container`,
                                      nodeId: `QWO5ZbGtq`,
                                      rendersWithMotion: !0,
                                      scopeId: `augiA20Il`,
                                      children: /*#__PURE__*/ f(et, {
                                        cxhyrQPNm: `Pricing`,
                                        height: `100%`,
                                        IbitmluP7: !1,
                                        id: `QWO5ZbGtq`,
                                        layoutId: `QWO5ZbGtq`,
                                        NWYcTJTmG: !0,
                                        variant: Z(`aT0fj3Xyc`),
                                        width: `100%`,
                                      }),
                                    }),
                                  }),
                                }),
                                /*#__PURE__*/ f(Fa, {
                                  __framer__animate: { transition: co },
                                  __framer__animateOnce: !0,
                                  __framer__enter: Q,
                                  __framer__styleAppearEffectEnabled: !0,
                                  __framer__threshold: 0.5,
                                  __fromCanvasComponent: !0,
                                  __perspectiveFX: !1,
                                  __targetOpacity: 1,
                                  children: /*#__PURE__*/ f(i, {
                                    children: /*#__PURE__*/ d(`h2`, {
                                      className: `framer-styles-preset-1apj62e`,
                                      "data-styles-preset": `V4a6qjpM2`,
                                      dir: `auto`,
                                      style: { "--framer-text-alignment": `center` },
                                      children: [
                                        `Start free, `,
                                        /*#__PURE__*/ f(`br`, {}),
                                        /*#__PURE__*/ f(`span`, {
                                          style: {
                                            "--framer-text-color": `var(--token-7a4abf4f-f022-4317-96d1-4d64f8c7d124, rgb(139, 147, 165))`,
                                          },
                                          children: `scale when ready.`,
                                        }),
                                      ],
                                    }),
                                  }),
                                  className: `framer-1xtxbs0`,
                                  "data-framer-name": `Title`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `center`,
                                  withExternalLayout: !0,
                                }),
                              ],
                            }),
                            /*#__PURE__*/ f(b, {
                              breakpoint: h,
                              overrides: {
                                Ue6QXWSr_: {
                                  width: `min(${l?.width || `100vw`} - 48px, 1120px)`,
                                  y: (l?.y || 0) + 10482.8,
                                },
                                uX81zskxr: {
                                  width: `min(${l?.width || `100vw`} - 48px, 1120px)`,
                                  y: (l?.y || 0) + 8171.8,
                                },
                              },
                              children: /*#__PURE__*/ f(I, {
                                height: 517,
                                width: `min(${l?.width || `100vw`} - 80px, 1120px)`,
                                y: (l?.y || 0) + 8762.8,
                                children: /*#__PURE__*/ f(X, {
                                  __framer__animate: { transition: $ },
                                  __framer__animateOnce: !0,
                                  __framer__enter: Q,
                                  __framer__styleAppearEffectEnabled: !0,
                                  __framer__threshold: 0.5,
                                  __perspectiveFX: !1,
                                  __targetOpacity: 1,
                                  className: `framer-14pjuor-container`,
                                  "data-framer-name": `Pricing`,
                                  name: `Pricing`,
                                  nodeId: `lh7d1tmu_`,
                                  rendersWithMotion: !0,
                                  scopeId: `augiA20Il`,
                                  children: /*#__PURE__*/ f(b, {
                                    breakpoint: h,
                                    overrides: {
                                      Ue6QXWSr_: { variant: Z(`LPrLtEf8I`) },
                                      uX81zskxr: { variant: Z(`BTLLn86Uj`) },
                                    },
                                    children: /*#__PURE__*/ f(vt, {
                                      height: `100%`,
                                      id: `lh7d1tmu_`,
                                      layoutId: `lh7d1tmu_`,
                                      name: `Pricing`,
                                      style: { width: `100%` },
                                      variant: Z(`yNhYspuFC`),
                                      width: `100%`,
                                    }),
                                  }),
                                }),
                              }),
                            }),
                            /*#__PURE__*/ d(Pa, {
                              __framer__animate: { transition: $ },
                              __framer__animateOnce: !0,
                              __framer__enter: Q,
                              __framer__styleAppearEffectEnabled: !0,
                              __framer__threshold: 0.5,
                              __perspectiveFX: !1,
                              __targetOpacity: 1,
                              className: `framer-mh9q43`,
                              "data-framer-name": `Logos`,
                              children: [
                                /*#__PURE__*/ f(w, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ f(i, {
                                    children: /*#__PURE__*/ f(`p`, {
                                      className: `framer-styles-preset-o2x06q`,
                                      "data-styles-preset": `pWARBbc57`,
                                      dir: `auto`,
                                      style: { "--framer-text-alignment": `center` },
                                      children: `Used by 1,200+ teams worldwide`,
                                    }),
                                  }),
                                  className: `framer-150nvmh`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                                /*#__PURE__*/ f(I, {
                                  children: /*#__PURE__*/ f(M, {
                                    className: `framer-d2xpx9-container`,
                                    isAuthoredByUser: !0,
                                    isModuleExternal: !0,
                                    nodeId: `IU9XnVGG7`,
                                    scopeId: `augiA20Il`,
                                    children: /*#__PURE__*/ f(On, {
                                      alignment: `center`,
                                      direction: `left`,
                                      fadeOptions: {
                                        fadeAlpha: 0,
                                        fadeContent: !0,
                                        fadeInset: 0,
                                        fadeWidth: 50,
                                        overflow: !1,
                                      },
                                      gap: 64,
                                      height: `100%`,
                                      hoverFactor: 0.7,
                                      id: `IU9XnVGG7`,
                                      layoutId: `IU9XnVGG7`,
                                      padding: 0,
                                      paddingBottom: 0,
                                      paddingLeft: 0,
                                      paddingPerSide: !1,
                                      paddingRight: 0,
                                      paddingTop: 0,
                                      sizingOptions: { heightType: !0, widthType: !0 },
                                      slots: [
                                        /*#__PURE__*/ d(_.div, {
                                          className: `framer-93ujrm`,
                                          "data-framer-name": `Logos`,
                                          children: [
                                            /*#__PURE__*/ f(S, {
                                              className: `framer-zkoe3n`,
                                              "data-framer-name": `Placeholder Logo 1`,
                                              opacity: 1,
                                              svg: `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 124 16"><path d="M 123.845 15.769 L 119.483 15.769 L 119.483 0.232 L 123.845 0.232 L 123.845 15.769 Z M 113.658 15.769 L 109.296 15.769 L 109.296 0.232 L 113.658 0.232 L 113.658 15.769 Z M 121.734 9.925 L 110.433 9.925 L 110.433 6.006 L 121.734 6.006 Z M 96.228 15.769 L 91.726 15.769 L 97.133 0.233 L 103.468 0.233 L 108.851 15.769 L 104.071 15.769 L 101.612 8.07 L 100.382 4.012 L 100.057 4.012 L 98.781 8.07 L 96.228 15.769 Z M 105.765 12.777 L 94.975 12.777 L 94.975 8.975 L 105.765 8.975 Z M 81.197 15.769 L 76.834 15.769 L 76.834 0.232 L 81.498 0.232 L 85.838 7.212 L 86.859 9.113 L 87.16 9.113 L 86.928 7.212 L 86.928 0.233 L 91.268 0.233 L 91.268 15.769 L 86.627 15.769 L 82.519 9.299 L 81.266 7.096 L 80.965 7.096 L 81.197 9.299 Z M 64.807 15.769 L 60.445 15.769 L 60.445 0.232 L 65.109 0.232 L 69.448 7.212 L 70.469 9.113 L 70.771 9.113 L 70.539 7.212 L 70.539 0.233 L 74.878 0.233 L 74.878 15.769 L 70.237 15.769 L 66.13 9.299 L 64.877 7.096 L 64.575 7.096 L 64.807 9.299 Z M 47.377 15.769 L 42.875 15.769 L 48.282 0.232 L 54.617 0.232 L 60 15.769 L 55.22 15.769 L 52.76 8.07 L 51.53 4.012 L 51.206 4.012 L 49.929 8.07 L 47.377 15.769 Z M 56.914 12.777 L 46.124 12.777 L 46.124 8.975 L 56.914 8.975 Z M 39.623 15.769 L 33.612 15.769 L 28.298 0.233 L 33.218 0.233 L 36.513 10.899 L 36.815 10.899 L 40.04 0.233 L 44.96 0.233 L 39.623 15.769 Z M 17.77 15.769 L 13.269 15.769 L 18.675 0.233 L 25.01 0.233 L 30.394 15.769 L 25.614 15.769 L 23.154 8.07 L 21.924 4.012 L 21.599 4.012 L 20.323 8.07 L 17.77 15.769 Z M 27.308 12.777 L 16.517 12.777 L 16.517 8.975 L 27.308 8.975 Z M 6.985 16 C 5.5 16 4.262 15.784 3.272 15.351 C 2.282 14.902 1.539 14.284 1.044 13.496 C 0.549 12.692 0.302 11.749 0.302 10.667 L 0.302 10.365 L 4.595 10.365 L 4.595 10.551 C 4.595 10.968 4.664 11.293 4.803 11.525 C 4.943 11.741 5.19 11.888 5.546 11.965 C 5.917 12.042 6.451 12.081 7.147 12.081 C 7.967 12.081 8.501 12.012 8.748 11.873 C 9.011 11.733 9.143 11.494 9.143 11.154 C 9.143 10.906 9.104 10.713 9.027 10.574 C 8.965 10.435 8.841 10.327 8.655 10.249 C 8.47 10.156 8.199 10.087 7.843 10.041 L 4.455 9.507 C 3.403 9.337 2.545 9.051 1.88 8.649 C 1.23 8.232 0.75 7.714 0.441 7.096 C 0.147 6.462 0 5.743 0 4.939 C 0 4.012 0.24 3.177 0.719 2.435 C 1.199 1.693 1.934 1.105 2.924 0.673 C 3.914 0.224 5.167 0 6.683 0 C 8.137 0 9.336 0.224 10.28 0.673 C 11.224 1.105 11.927 1.708 12.392 2.481 C 12.856 3.239 13.088 4.104 13.088 5.078 L 13.088 5.473 L 8.795 5.473 L 8.795 5.194 C 8.795 4.885 8.725 4.638 8.586 4.452 C 8.462 4.267 8.23 4.135 7.89 4.058 C 7.549 3.965 7.054 3.919 6.405 3.919 C 5.585 3.919 5.035 3.988 4.757 4.127 C 4.479 4.267 4.339 4.483 4.339 4.777 C 4.339 4.932 4.378 5.063 4.455 5.171 C 4.533 5.279 4.656 5.372 4.827 5.449 C 5.012 5.511 5.252 5.573 5.546 5.635 L 8.934 6.238 C 10.032 6.423 10.914 6.74 11.579 7.188 C 12.26 7.621 12.747 8.155 13.041 8.788 C 13.351 9.422 13.506 10.141 13.506 10.945 C 13.506 11.842 13.281 12.676 12.832 13.449 C 12.399 14.222 11.703 14.841 10.744 15.304 C 9.8 15.768 8.547 16 6.985 16 Z" fill="var(--token-7a4abf4f-f022-4317-96d1-4d64f8c7d124, rgb(153, 160, 176))"></path></svg>`,
                                              svgContentId: 11064331494,
                                              withExternalLayout: !0,
                                            }),
                                            /*#__PURE__*/ f(S, {
                                              className: `framer-1klpsb1`,
                                              "data-framer-name": `Placeholder Logo 2`,
                                              opacity: 1,
                                              svg: `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 146 17"><path d="M 21.631 8.149 C 21.631 11.42 18.976 14.073 15.7 14.073 L 7.327 14.073 C 4.051 14.073 1.396 11.42 1.396 8.149 C 1.396 4.877 4.051 2.225 7.327 2.225 L 15.7 2.225 C 18.976 2.225 21.631 4.877 21.631 8.149 Z M 7.327 0.831 C 3.28 0.831 0 4.107 0 8.149 C 0 12.19 3.28 15.467 7.327 15.467 L 15.7 15.467 C 19.747 15.467 23.027 12.19 23.027 8.149 C 23.027 4.107 19.747 0.831 15.7 0.831 Z" fill="var(--token-7a4abf4f-f022-4317-96d1-4d64f8c7d124, rgb(153, 160, 176))"></path><path d="M 23.027 8.149 C 23.027 12.19 19.747 15.467 15.7 15.467 C 11.654 15.467 8.373 12.19 8.373 8.149 C 8.373 4.107 11.654 0.831 15.7 0.831 C 19.747 0.831 23.027 4.107 23.027 8.149 Z M 27.081 16.653 L 32.338 0 L 36.425 0 L 41.682 16.653 L 38.81 16.653 L 34.04 1.712 L 34.665 1.712 L 29.953 16.653 Z M 30.01 13.045 L 30.01 10.443 L 38.764 10.443 L 38.764 13.045 L 30.01 13.045 Z M 57.403 16.653 L 57.403 9.067 C 57.403 8.211 57.191 7.544 56.766 7.066 C 56.342 6.58 55.767 6.337 55.041 6.337 C 54.594 6.337 54.192 6.441 53.837 6.65 C 53.482 6.85 53.2 7.151 52.992 7.552 C 52.783 7.945 52.679 8.415 52.679 8.963 L 51.44 8.234 C 51.432 7.37 51.626 6.611 52.019 5.956 C 52.421 5.293 52.961 4.776 53.64 4.406 C 54.32 4.036 55.076 3.851 55.91 3.851 C 57.291 3.851 58.349 4.267 59.082 5.1 C 59.823 5.925 60.194 7.012 60.194 8.361 L 60.194 16.653 Z M 42.363 16.653 L 42.363 4.163 L 44.829 4.163 L 44.829 8.037 L 45.176 8.037 L 45.176 16.653 Z M 49.9 16.653 L 49.9 9.101 C 49.9 8.23 49.688 7.552 49.263 7.066 C 48.839 6.58 48.26 6.337 47.527 6.337 C 46.816 6.337 46.245 6.58 45.813 7.066 C 45.388 7.552 45.176 8.184 45.176 8.963 L 43.926 8.13 C 43.926 7.32 44.126 6.592 44.528 5.944 C 44.929 5.297 45.47 4.788 46.149 4.418 C 46.836 4.04 47.604 3.851 48.453 3.851 C 49.387 3.851 50.167 4.051 50.792 4.452 C 51.425 4.846 51.896 5.385 52.204 6.071 C 52.521 6.75 52.679 7.517 52.679 8.373 L 52.679 16.653 Z M 66.653 17 C 65.109 17 63.855 16.653 62.89 15.959 C 61.925 15.265 61.338 14.29 61.13 13.033 L 63.978 12.594 C 64.125 13.211 64.449 13.696 64.951 14.051 C 65.452 14.406 66.085 14.583 66.849 14.583 C 67.521 14.583 68.038 14.452 68.401 14.19 C 68.772 13.92 68.957 13.554 68.957 13.091 C 68.957 12.806 68.887 12.578 68.748 12.409 C 68.617 12.231 68.324 12.062 67.868 11.9 C 67.413 11.738 66.714 11.534 65.773 11.287 C 64.723 11.009 63.889 10.713 63.272 10.397 C 62.654 10.073 62.21 9.691 61.94 9.252 C 61.67 8.812 61.535 8.28 61.535 7.656 C 61.535 6.877 61.739 6.199 62.149 5.62 C 62.558 5.042 63.129 4.599 63.862 4.291 C 64.596 3.974 65.46 3.816 66.456 3.816 C 67.429 3.816 68.289 3.967 69.038 4.267 C 69.794 4.568 70.404 4.996 70.867 5.551 C 71.33 6.106 71.616 6.757 71.724 7.505 L 68.876 8.014 C 68.806 7.482 68.563 7.062 68.146 6.754 C 67.737 6.445 67.189 6.272 66.502 6.233 C 65.846 6.195 65.317 6.295 64.916 6.534 C 64.515 6.765 64.314 7.093 64.314 7.517 C 64.314 7.756 64.395 7.96 64.557 8.13 C 64.719 8.3 65.043 8.469 65.53 8.639 C 66.024 8.808 66.757 9.017 67.73 9.263 C 68.725 9.518 69.52 9.811 70.115 10.142 C 70.717 10.466 71.149 10.855 71.412 11.31 C 71.682 11.765 71.817 12.316 71.817 12.964 C 71.817 14.221 71.357 15.207 70.439 15.924 C 69.528 16.641 68.266 17 66.653 17 Z M 80.293 16.653 C 79.467 16.807 78.656 16.873 77.861 16.85 C 77.074 16.834 76.368 16.692 75.742 16.422 C 75.117 16.144 74.642 15.709 74.318 15.115 C 74.033 14.575 73.882 14.024 73.867 13.461 C 73.85 12.825 73.843 12.189 73.843 11.553 L 73.843 0.694 L 76.622 0.694 L 76.622 11.391 C 76.622 11.892 76.626 12.332 76.634 12.71 C 76.649 13.087 76.73 13.396 76.877 13.635 C 77.155 14.097 77.599 14.356 78.209 14.41 C 78.818 14.463 79.513 14.433 80.293 14.317 Z M 71.574 6.349 L 71.574 4.163 L 80.293 4.163 L 80.293 6.349 L 71.574 6.349 Z M 86.644 17 C 85.378 17 84.267 16.726 83.31 16.179 C 82.353 15.632 81.604 14.872 81.063 13.901 C 80.531 12.929 80.264 11.811 80.264 10.547 C 80.264 9.182 80.527 7.999 81.052 6.997 C 81.577 5.987 82.306 5.204 83.24 4.649 C 84.174 4.094 85.255 3.816 86.482 3.816 C 87.779 3.816 88.879 4.121 89.782 4.73 C 90.693 5.331 91.368 6.183 91.808 7.286 C 92.248 8.388 92.414 9.687 92.306 11.183 L 89.539 11.183 L 89.539 10.165 C 89.531 8.808 89.292 7.818 88.821 7.193 C 88.35 6.569 87.609 6.256 86.598 6.256 C 85.456 6.256 84.606 6.611 84.051 7.32 C 83.495 8.022 83.217 9.051 83.217 10.408 C 83.217 11.673 83.495 12.652 84.051 13.346 C 84.606 14.039 85.417 14.386 86.482 14.386 C 87.169 14.386 87.76 14.236 88.254 13.935 C 88.756 13.627 89.142 13.184 89.412 12.606 L 92.167 13.438 C 91.689 14.564 90.948 15.439 89.944 16.063 C 88.948 16.688 87.849 17 86.644 17 Z M 82.337 11.183 L 82.337 9.078 L 90.94 9.078 L 90.94 11.183 Z M 93.5 16.653 L 93.5 4.163 L 95.967 4.163 L 95.967 7.205 L 95.666 6.812 C 95.814 6.406 96.021 6.024 96.279 5.678 C 96.536 5.337 96.854 5.047 97.217 4.823 C 97.531 4.612 97.874 4.448 98.236 4.337 C 98.614 4.213 99 4.14 99.394 4.117 C 99.776 4.086 100.161 4.101 100.54 4.163 L 100.54 6.765 C 100.17 6.657 99.741 6.623 99.255 6.661 C 98.776 6.7 98.344 6.835 97.958 7.066 C 97.572 7.274 97.256 7.54 97.009 7.864 C 96.769 8.188 96.592 8.558 96.476 8.974 C 96.36 9.383 96.302 9.826 96.302 10.304 L 96.302 16.653 Z M 106.148 17 C 104.998 17 103.994 16.711 103.137 16.133 C 102.28 15.554 101.617 14.768 101.146 13.773 C 100.675 12.779 100.439 11.657 100.439 10.408 C 100.439 9.144 100.675 8.018 101.146 7.031 C 101.624 6.037 102.3 5.254 103.172 4.683 C 104.044 4.105 105.071 3.816 106.252 3.816 C 107.441 3.816 108.436 4.105 109.239 4.683 C 110.05 5.254 110.663 6.037 111.08 7.031 C 111.497 8.026 111.706 9.151 111.706 10.408 C 111.706 11.65 111.497 12.771 111.08 13.773 C 110.663 14.768 110.042 15.554 109.216 16.133 C 108.39 16.711 107.367 17 106.148 17 Z M 106.576 14.502 C 107.325 14.502 107.927 14.332 108.382 13.993 C 108.846 13.646 109.181 13.164 109.39 12.548 C 109.606 11.931 109.714 11.218 109.714 10.408 C 109.714 9.591 109.606 8.878 109.39 8.269 C 109.181 7.652 108.853 7.174 108.406 6.835 C 107.958 6.488 107.379 6.314 106.669 6.314 C 105.92 6.314 105.302 6.499 104.816 6.869 C 104.33 7.232 103.971 7.725 103.739 8.35 C 103.508 8.966 103.392 9.653 103.392 10.408 C 103.392 11.171 103.504 11.865 103.728 12.49 C 103.959 13.107 104.311 13.596 104.781 13.959 C 105.252 14.321 105.851 14.502 106.576 14.502 Z M 109.714 16.653 L 109.714 7.887 L 109.367 7.887 L 109.367 0 L 112.18 0 L 112.18 16.653 Z M 143.196 16.653 L 143.196 9.067 C 143.196 8.211 142.983 7.544 142.559 7.066 C 142.134 6.58 141.559 6.337 140.833 6.337 C 140.386 6.337 139.984 6.441 139.629 6.65 C 139.274 6.85 138.992 7.151 138.784 7.552 C 138.576 7.945 138.471 8.415 138.471 8.963 L 137.232 8.234 C 137.225 7.37 137.418 6.611 137.811 5.956 C 138.213 5.293 138.753 4.776 139.432 4.406 C 140.112 4.036 140.868 3.851 141.702 3.851 C 143.084 3.851 144.141 4.267 144.874 5.1 C 145.615 5.925 145.986 7.012 145.986 8.361 L 145.986 16.653 Z M 128.155 16.653 L 128.155 4.163 L 130.621 4.163 L 130.621 8.037 L 130.968 8.037 L 130.968 16.653 Z M 135.692 16.653 L 135.692 9.101 C 135.692 8.23 135.48 7.552 135.056 7.066 C 134.631 6.58 134.052 6.337 133.319 6.337 C 132.609 6.337 132.038 6.58 131.605 7.066 C 131.181 7.552 130.968 8.184 130.968 8.963 L 129.718 8.13 C 129.718 7.32 129.919 6.592 130.32 5.944 C 130.721 5.297 131.262 4.788 131.941 4.418 C 132.628 4.04 133.396 3.851 134.245 3.851 C 135.179 3.851 135.959 4.051 136.584 4.452 C 137.217 4.846 137.688 5.385 137.997 6.071 C 138.313 6.75 138.471 7.517 138.471 8.373 L 138.471 16.653 Z M 118.673 17 C 117.77 17 117.006 16.83 116.38 16.491 C 115.755 16.144 115.28 15.686 114.956 15.115 C 114.64 14.544 114.481 13.916 114.481 13.23 C 114.481 12.629 114.582 12.089 114.782 11.611 C 114.983 11.125 115.292 10.709 115.709 10.362 C 116.126 10.007 116.666 9.718 117.33 9.494 C 117.832 9.333 118.418 9.186 119.09 9.055 C 119.82 8.916 120.553 8.796 121.29 8.697 C 122.085 8.581 122.915 8.458 123.779 8.326 L 122.783 8.893 C 122.791 8.03 122.598 7.394 122.204 6.985 C 121.811 6.576 121.147 6.372 120.213 6.372 C 119.649 6.372 119.105 6.503 118.58 6.765 C 118.055 7.027 117.689 7.478 117.48 8.118 L 114.933 7.32 C 115.242 6.264 115.828 5.416 116.693 4.776 C 117.565 4.136 118.738 3.816 120.213 3.816 C 121.324 3.816 122.301 3.997 123.142 4.36 C 123.991 4.722 124.62 5.316 125.03 6.141 C 125.253 6.58 125.389 7.031 125.435 7.494 C 125.481 7.949 125.504 8.446 125.504 8.986 L 125.504 16.653 L 123.061 16.653 L 123.061 13.947 L 123.466 14.386 C 122.903 15.288 122.243 15.951 121.487 16.375 C 120.738 16.792 119.8 17 118.673 17 Z M 119.229 14.78 C 119.862 14.78 120.402 14.668 120.85 14.444 C 121.297 14.221 121.653 13.947 121.915 13.623 C 122.185 13.299 122.367 12.995 122.459 12.71 C 122.606 12.355 122.687 11.95 122.702 11.495 C 122.725 11.033 122.737 10.659 122.737 10.373 L 123.594 10.628 C 122.753 10.759 122.031 10.875 121.429 10.975 C 120.827 11.075 120.309 11.171 119.877 11.264 C 119.445 11.349 119.063 11.445 118.731 11.553 C 118.407 11.669 118.133 11.804 117.909 11.958 C 117.685 12.112 117.511 12.289 117.388 12.49 C 117.272 12.69 117.214 12.925 117.214 13.195 C 117.214 13.504 117.291 13.777 117.446 14.016 C 117.6 14.248 117.824 14.433 118.117 14.571 C 118.418 14.71 118.789 14.78 119.229 14.78 Z" fill="var(--token-7a4abf4f-f022-4317-96d1-4d64f8c7d124, rgb(153, 160, 176))"></path></svg>`,
                                              svgContentId: 12220099738,
                                              withExternalLayout: !0,
                                            }),
                                            /*#__PURE__*/ f(S, {
                                              className: `framer-1ffy9bu`,
                                              "data-framer-name": `Placeholder Logo 3`,
                                              opacity: 1,
                                              svg: `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 83 20"><path d="M 42.193 3.111 C 40.706 3.98 39.309 5.012 38.001 6.21 C 36.693 7.377 35.415 8.575 34.165 9.803 C 33.452 10.491 32.753 11.195 32.069 11.913 L 30.018 14.069 C 29.647 14.503 29.261 14.922 28.858 15.326 C 28.457 15.731 28.07 16.151 27.699 16.584 C 28.317 16.436 28.927 16.256 29.527 16.045 C 30.089 15.855 30.654 15.675 31.222 15.506 C 31.703 15.407 32.179 15.287 32.649 15.146 C 33.147 14.998 33.653 14.879 34.165 14.787 C 34.662 14.669 35.171 14.608 35.682 14.608 C 36.217 14.578 36.707 14.653 37.153 14.832 C 37.718 15.042 38.06 15.401 38.179 15.91 C 38.268 16.239 38.238 16.554 38.09 16.853 C 38.586 16.706 39.077 16.542 39.561 16.359 C 40.067 16.179 40.542 16.015 40.989 15.865 L 43.575 15.057 C 44.435 14.758 45.314 14.518 46.207 14.338 C 46.444 14.278 46.727 14.248 47.054 14.248 C 47.411 14.218 47.723 14.248 47.99 14.338 C 48.258 14.428 48.451 14.593 48.57 14.832 C 48.719 15.042 48.734 15.356 48.615 15.775 C 48.525 16.045 48.347 16.269 48.079 16.449 C 47.812 16.598 47.5 16.718 47.143 16.808 C 46.789 16.897 46.432 16.972 46.073 17.033 C 45.716 17.063 45.433 17.108 45.225 17.167 C 44.224 17.464 43.227 17.778 42.237 18.11 L 39.294 19.009 C 38.747 19.17 38.197 19.319 37.644 19.458 C 37.049 19.637 36.484 19.667 35.949 19.548 C 35.741 19.518 35.518 19.428 35.28 19.278 C 34.775 18.889 34.537 18.53 34.566 18.2 C 34.596 17.871 34.73 17.542 34.968 17.212 L 34.433 17.212 C 33.362 17.392 32.292 17.617 31.222 17.886 C 30.338 18.132 29.46 18.402 28.59 18.694 C 27.725 18.994 26.827 19.19 25.915 19.278 C 25.588 19.308 25.261 19.248 24.934 19.098 C 24.606 18.978 24.369 18.724 24.22 18.335 C 24.101 18.006 24.101 17.691 24.22 17.392 C 24.342 17.058 24.507 16.74 24.711 16.449 C 23.848 16.958 23.031 17.392 22.258 17.751 C 21.515 18.08 20.949 18.32 20.563 18.47 C 19.734 18.822 18.901 19.166 18.066 19.502 C 17.174 19.862 16.282 20.026 15.39 19.996 C 14.409 19.937 13.814 19.667 13.606 19.188 C 13.398 18.709 13.442 18.11 13.74 17.392 C 14.007 16.644 14.438 15.85 15.033 15.012 C 15.616 14.158 16.241 13.334 16.906 12.542 C 17.59 11.764 18.214 11.09 18.779 10.521 C 19.344 9.922 19.716 9.533 19.894 9.354 L 20.518 8.725 L 17.976 8.725 C 17.144 8.725 16.296 8.74 15.434 8.77 C 13.71 8.83 12 8.919 10.306 9.039 C 8.581 9.129 6.857 9.264 5.132 9.444 C 4.508 9.533 3.899 9.623 3.304 9.713 C 2.68 9.773 2.055 9.877 1.431 10.027 C 1.282 10.057 1.119 10.102 0.94 10.162 C 0.762 10.222 0.598 10.222 0.45 10.162 C 0.122 10.042 -0.026 9.832 0.004 9.533 C 0.004 9.204 0.152 8.994 0.45 8.905 C 4.017 7.977 7.689 7.393 11.465 7.153 C 15.191 6.886 18.924 6.721 22.659 6.659 C 23.432 5.941 24.205 5.237 24.978 4.549 C 25.76 3.853 26.547 3.164 27.342 2.483 C 27.728 2.124 28.174 1.675 28.68 1.136 C 29.215 0.567 29.75 0.208 30.285 0.058 C 30.582 -0.032 30.835 -0.017 31.043 0.103 C 31.281 0.193 31.46 0.357 31.578 0.597 C 31.698 0.806 31.742 1.046 31.712 1.315 C 31.683 1.585 31.564 1.824 31.356 2.034 C 30.442 2.805 29.536 3.583 28.635 4.369 C 27.737 5.123 26.859 5.902 26.004 6.704 C 26.45 6.704 26.866 6.764 27.253 6.884 C 27.609 6.974 27.922 7.123 28.189 7.333 C 28.487 7.542 28.695 7.857 28.813 8.276 C 28.903 8.635 28.858 8.95 28.68 9.219 C 28.507 9.454 28.277 9.639 28.011 9.758 C 27.743 9.848 27.461 9.863 27.163 9.803 C 26.896 9.713 26.688 9.518 26.539 9.219 C 26.153 9.069 25.707 8.965 25.201 8.905 C 24.696 8.815 24.22 8.77 23.774 8.77 L 23.328 9.174 C 22.026 10.423 20.733 11.68 19.448 12.946 C 18.11 14.293 17.055 15.746 16.282 17.302 C 17.323 17.093 18.393 16.793 19.493 16.404 C 20.595 16.014 21.681 15.58 22.748 15.102 C 23.818 14.623 24.874 14.114 25.915 13.575 C 26.956 13.006 27.922 12.422 28.814 11.824 C 29.936 10.664 31.081 9.526 32.248 8.411 C 33.423 7.286 34.627 6.193 35.86 5.132 C 36.605 4.473 37.363 3.829 38.135 3.201 C 38.895 2.582 39.684 1.998 40.498 1.45 C 40.825 1.211 41.182 1.061 41.569 1.001 C 41.985 0.911 42.327 1.076 42.594 1.495 C 42.743 1.764 42.773 2.064 42.684 2.393 C 42.624 2.692 42.46 2.932 42.193 3.112 Z" fill="var(--token-7a4abf4f-f022-4317-96d1-4d64f8c7d124, rgb(153, 160, 176))"></path><path d="M 68.278 16.628 C 67.586 16.69 66.899 16.81 66.227 16.988 C 65.573 17.138 64.904 17.287 64.22 17.437 C 62.453 17.852 60.684 18.256 58.913 18.649 C 57.144 19.011 55.358 19.281 53.561 19.458 C 53.057 19.52 52.552 19.565 52.045 19.592 C 51.524 19.622 51.002 19.607 50.484 19.548 C 49.981 19.488 49.486 19.367 49.012 19.188 C 48.537 19.039 48.097 18.794 47.719 18.47 C 47.392 18.2 47.139 17.886 46.961 17.527 C 46.753 17.167 46.634 16.793 46.604 16.404 C 46.545 16.015 46.574 15.64 46.693 15.281 C 46.812 14.892 47.035 14.548 47.362 14.248 C 47.57 14.039 47.897 13.874 48.343 13.754 C 48.819 13.605 49.339 13.5 49.904 13.44 C 50.467 13.38 51.034 13.365 51.599 13.395 C 52.164 13.425 52.654 13.53 53.071 13.71 C 53.487 13.889 53.769 14.144 53.918 14.473 C 54.096 14.772 54.082 15.162 53.873 15.64 C 53.695 16 53.427 16.254 53.071 16.404 C 52.714 16.554 52.312 16.658 51.867 16.718 C 51.406 16.748 50.944 16.748 50.484 16.718 C 50.067 16.667 49.65 16.607 49.235 16.539 C 49.354 16.658 49.592 16.763 49.949 16.853 C 50.306 16.913 50.677 16.958 51.064 16.988 C 51.435 17.016 51.807 17.031 52.179 17.033 L 52.848 17.033 C 54.301 16.913 55.746 16.703 57.174 16.404 C 58.619 16.107 60.061 15.793 61.499 15.461 C 62.54 15.221 63.566 14.982 64.577 14.742 C 65.602 14.476 66.646 14.281 67.698 14.159 C 68.145 14.129 68.516 14.234 68.813 14.473 C 69.111 14.712 69.304 14.997 69.393 15.326 C 69.482 15.626 69.438 15.91 69.259 16.18 C 69.111 16.449 68.784 16.598 68.278 16.628 Z" fill="var(--token-7a4abf4f-f022-4317-96d1-4d64f8c7d124, rgb(153, 160, 176))"></path><path d="M 81.739 16.628 C 80.222 16.658 78.676 16.703 77.101 16.763 C 75.537 16.795 73.977 16.613 72.462 16.224 C 72.338 16.223 72.216 16.192 72.106 16.134 C 71.927 16.643 71.66 17.137 71.303 17.617 C 70.986 18.055 70.611 18.447 70.188 18.784 C 69.778 19.11 69.308 19.354 68.805 19.502 C 68.33 19.652 67.854 19.667 67.378 19.548 C 66.932 19.428 66.605 19.203 66.397 18.874 C 66.159 18.545 66.025 18.17 65.996 17.751 C 65.966 17.332 66.025 16.913 66.174 16.494 C 66.293 16.075 66.471 15.7 66.709 15.371 C 67.096 14.892 67.586 14.533 68.181 14.293 C 68.776 14.054 69.37 14.024 69.965 14.204 C 70.024 13.784 70.262 13.455 70.678 13.216 C 71.095 12.976 71.541 13.006 72.016 13.305 C 72.463 13.575 72.943 13.787 73.443 13.934 C 73.986 14.055 74.538 14.13 75.094 14.159 C 75.659 14.188 76.208 14.204 76.744 14.204 C 77.309 14.174 77.844 14.159 78.349 14.159 C 78.944 14.159 79.583 14.129 80.267 14.069 C 80.951 13.979 81.575 14.024 82.14 14.204 C 82.467 14.323 82.69 14.518 82.809 14.787 C 82.957 15.057 83.002 15.326 82.943 15.596 C 82.913 15.865 82.794 16.104 82.586 16.314 C 82.378 16.524 82.095 16.628 81.739 16.628 Z M 68.404 17.212 C 68.493 17.122 68.672 17.078 68.939 17.078 L 68.939 16.673 C 68.88 16.733 68.791 16.808 68.672 16.898 C 68.553 16.958 68.463 17.063 68.404 17.212 Z" fill="var(--token-7a4abf4f-f022-4317-96d1-4d64f8c7d124, rgb(153, 160, 176))"></path></svg>`,
                                              svgContentId: 10176063768,
                                              withExternalLayout: !0,
                                            }),
                                            /*#__PURE__*/ f(S, {
                                              className: `framer-1r12r85`,
                                              "data-framer-name": `Placeholder Logo 4`,
                                              opacity: 1,
                                              svg: `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 95 25"><path d="M 29.417 16.91 L 29.417 7.719 L 32.058 7.719 L 34.512 12.99 C 34.574 13.124 34.655 13.311 34.753 13.552 C 34.85 13.784 34.948 14.025 35.046 14.274 C 35.152 14.524 35.251 14.756 35.339 14.97 L 35.419 14.97 C 35.5 14.783 35.588 14.569 35.686 14.328 C 35.784 14.087 35.882 13.851 35.98 13.619 L 36.246 13.017 L 38.701 7.719 L 41.302 7.719 L 41.302 16.91 L 39.568 16.91 L 39.568 10.609 L 39.595 10.02 C 39.603 9.824 39.612 9.654 39.621 9.512 L 39.514 9.512 C 39.461 9.669 39.403 9.826 39.341 9.98 C 39.27 10.158 39.194 10.337 39.114 10.515 C 39.052 10.673 38.985 10.829 38.914 10.983 L 36.18 16.91 L 34.486 16.91 L 31.738 10.983 C 31.658 10.814 31.578 10.64 31.498 10.462 C 31.418 10.274 31.347 10.101 31.284 9.94 C 31.24 9.796 31.191 9.653 31.138 9.512 L 31.031 9.512 C 31.04 9.637 31.044 9.793 31.044 9.98 C 31.053 10.167 31.058 10.363 31.058 10.569 C 31.066 10.765 31.071 10.957 31.071 11.144 L 31.071 16.91 Z M 44.032 16.91 L 44.032 7.719 L 45.753 7.719 L 45.753 16.91 Z M 48.487 16.91 L 48.487 7.719 L 50.208 7.719 L 50.208 15.385 L 55.984 15.385 L 55.984 16.91 Z M 56.801 16.91 L 61.429 7.719 L 63.39 7.719 L 68.018 16.91 L 66.124 16.91 L 65.137 14.93 L 59.562 14.93 L 58.575 16.91 Z M 60.255 13.512 L 64.444 13.512 L 63.23 11.01 C 63.165 10.871 63.099 10.732 63.03 10.595 C 62.95 10.408 62.865 10.216 62.776 10.02 C 62.705 9.844 62.63 9.67 62.55 9.498 C 62.478 9.347 62.429 9.253 62.403 9.218 L 62.296 9.218 C 62.202 9.427 62.109 9.637 62.016 9.846 C 61.909 10.078 61.807 10.301 61.709 10.515 C 61.632 10.686 61.552 10.855 61.469 11.023 Z M 69.772 16.91 L 69.772 7.719 L 71.413 7.719 L 76.815 13.084 C 76.921 13.182 77.046 13.311 77.188 13.472 C 77.342 13.626 77.493 13.782 77.642 13.94 C 77.802 14.1 77.935 14.243 78.042 14.368 L 78.149 14.368 C 78.138 14.145 78.129 13.922 78.122 13.699 C 78.114 13.472 78.11 13.244 78.109 13.017 L 78.109 7.719 L 79.763 7.719 L 79.763 16.91 L 78.176 16.91 L 72.76 11.492 C 72.538 11.269 72.306 11.028 72.066 10.769 C 71.876 10.564 71.684 10.359 71.493 10.154 L 71.399 10.154 C 71.408 10.288 71.413 10.497 71.413 10.783 C 71.421 11.068 71.426 11.376 71.426 11.706 L 71.426 16.91 Z M 87.94 17.07 C 86.74 17.07 85.704 16.888 84.833 16.522 C 83.961 16.156 83.29 15.621 82.818 14.916 C 82.347 14.203 82.112 13.338 82.112 12.321 C 82.112 11.287 82.347 10.421 82.818 9.726 C 83.29 9.021 83.961 8.486 84.833 8.12 C 85.704 7.746 86.74 7.559 87.94 7.559 C 89.15 7.559 90.19 7.746 91.062 8.121 C 91.942 8.486 92.614 9.021 93.076 9.726 C 93.547 10.421 93.783 11.287 93.783 12.321 C 93.783 13.338 93.547 14.203 93.076 14.916 C 92.614 15.621 91.942 16.156 91.062 16.522 C 90.19 16.888 89.15 17.07 87.94 17.07 Z M 87.954 15.612 C 88.532 15.612 89.065 15.55 89.555 15.425 C 90.053 15.3 90.484 15.108 90.848 14.85 C 91.216 14.598 91.514 14.257 91.715 13.859 C 91.92 13.458 92.022 12.99 92.022 12.455 L 92.022 12.147 C 92.022 11.621 91.92 11.162 91.715 10.769 C 91.514 10.372 91.216 10.031 90.848 9.779 C 90.484 9.521 90.053 9.329 89.555 9.204 C 89.065 9.079 88.532 9.017 87.954 9.017 C 87.367 9.017 86.824 9.079 86.326 9.204 C 85.837 9.329 85.406 9.521 85.033 9.779 C 84.671 10.034 84.378 10.374 84.179 10.769 C 83.983 11.162 83.886 11.621 83.886 12.147 L 83.886 12.455 C 83.886 12.99 83.983 13.458 84.179 13.859 C 84.378 14.255 84.671 14.595 85.033 14.849 C 85.406 15.108 85.837 15.3 86.326 15.425 C 86.824 15.55 87.367 15.612 87.954 15.612 Z" fill="var(--token-7a4abf4f-f022-4317-96d1-4d64f8c7d124, rgb(153, 160, 176))"></path><path d="M 1.558 25 C 0.698 25 0 25 0 25 L 0 0 C 0 0 0.698 0 1.558 0 L 23.369 0 C 24.23 0 24.927 0 24.927 0 L 24.927 25 C 24.927 25 24.23 25 23.369 25 Z" fill="var(--token-7a4abf4f-f022-4317-96d1-4d64f8c7d124, rgb(153, 160, 176))"></path><path d="M 6.232 7.813 L 7.669 7.395 L 12.464 15.004 L 17.258 7.395 L 18.695 7.813 L 18.695 17.188 L 17.137 17.188 L 17.137 10.511 L 13.122 16.884 L 11.805 16.884 L 7.79 10.511 L 7.79 17.188 L 6.232 17.188 Z" fill="rgb(9, 9, 11)"></path></svg>`,
                                              svgContentId: 8751404971,
                                              withExternalLayout: !0,
                                            }),
                                            /*#__PURE__*/ f(S, {
                                              className: `framer-1t60tan`,
                                              "data-framer-name": `Placeholder Logo 5`,
                                              opacity: 1,
                                              svg: `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 113 23"><path d="M 3.138 2.749 C 4.67 1.247 6.75 0.369 8.858 0.26 C 9.579 0.26 10.303 0.264 11.024 0.258 C 10.987 1.053 11.024 1.85 11.002 2.645 C 10.9 4.421 10.261 6.158 9.185 7.552 C 7.785 9.427 5.644 10.685 3.372 11.01 C 2.38 11.175 1.373 11.07 0.373 11.099 C 0.391 10.224 0.337 9.347 0.404 8.474 C 0.599 6.31 1.593 4.237 3.138 2.749 Z M 11.693 0.258 C 12.466 0.267 13.239 0.253 14.015 0.262 C 15.945 0.402 17.85 1.164 19.303 2.484 C 20.906 3.898 22.005 5.92 22.287 8.08 C 22.41 9.082 22.332 10.095 22.38 11.101 C 21.704 11.099 21.03 11.097 20.354 11.101 C 18.692 11.054 17.059 10.502 15.668 9.571 C 15.026 9.099 14.368 8.621 13.887 7.966 C 12.827 6.745 12.119 5.243 11.844 3.631 C 11.64 2.518 11.723 1.382 11.692 0.258 Z M 0.375 11.738 C 1.062 11.778 1.751 11.704 2.435 11.782 C 5.367 11.847 8.211 13.539 9.73 16.115 C 10.601 17.558 11.069 19.268 11.008 20.967 C 11.006 21.523 11.015 22.078 11 22.632 C 9.912 22.599 8.814 22.69 7.737 22.474 C 5.345 22.06 3.146 20.597 1.822 18.509 C 0.819 16.99 0.318 15.136 0.371 13.303 C 0.371 12.78 0.371 12.259 0.375 11.738 Z M 18.719 11.974 C 19.898 11.704 21.113 11.749 22.311 11.749 L 22.363 11.802 C 22.337 12.967 22.426 14.145 22.199 15.296 C 21.72 17.879 20.056 20.185 17.818 21.452 C 16.425 22.249 14.826 22.641 13.233 22.623 C 12.724 22.626 12.213 22.615 11.704 22.63 C 11.704 21.666 11.665 20.697 11.771 19.738 C 12.018 17.416 13.24 15.254 14.997 13.793 C 16.085 12.911 17.363 12.272 18.719 11.974 Z M 31.257 18.32 C 31.257 18.712 31.125 19.044 30.861 19.315 C 30.612 19.571 30.296 19.699 29.915 19.699 C 29.548 19.699 29.24 19.571 28.991 19.315 C 28.742 19.044 28.617 18.712 28.617 18.32 L 28.617 4.344 C 28.617 3.952 28.742 3.628 28.991 3.372 C 29.255 3.1 29.578 2.965 29.959 2.965 C 30.34 2.965 30.649 3.1 30.883 3.372 C 31.133 3.628 31.257 3.953 31.257 4.345 L 31.257 18.32 Z M 41.856 7.601 C 42.237 7.601 42.553 7.736 42.802 8.008 C 43.052 8.264 43.176 8.588 43.176 8.98 L 43.176 14.724 C 43.176 16.322 42.744 17.588 41.878 18.523 C 41.012 19.458 39.766 19.925 38.137 19.925 C 36.509 19.925 35.262 19.458 34.396 18.523 C 33.546 17.588 33.12 16.322 33.12 14.724 L 33.12 8.98 C 33.12 8.588 33.245 8.264 33.494 8.007 C 33.744 7.736 34.059 7.601 34.44 7.601 C 34.822 7.601 35.137 7.736 35.387 8.008 C 35.636 8.264 35.761 8.588 35.761 8.98 L 35.761 14.724 C 35.761 15.644 35.959 16.33 36.355 16.782 C 36.751 17.219 37.345 17.438 38.137 17.438 C 38.944 17.438 39.546 17.219 39.942 16.782 C 40.338 16.329 40.536 15.643 40.536 14.724 L 40.536 8.98 C 40.536 8.588 40.661 8.264 40.91 8.007 C 41.159 7.736 41.475 7.601 41.856 7.601 Z M 51.118 7.374 C 52.292 7.374 53.157 7.668 53.715 8.257 C 54.272 8.83 54.639 9.576 54.815 10.495 L 54.441 10.292 L 54.617 9.93 C 54.793 9.583 55.064 9.214 55.431 8.822 C 55.798 8.415 56.238 8.075 56.751 7.804 C 57.28 7.518 57.866 7.374 58.512 7.374 C 59.568 7.374 60.368 7.608 60.91 8.076 C 61.468 8.543 61.849 9.169 62.055 9.953 C 62.26 10.722 62.363 11.581 62.363 12.53 L 62.363 18.32 C 62.363 18.712 62.238 19.044 61.989 19.315 C 61.739 19.571 61.424 19.699 61.042 19.699 C 60.661 19.699 60.346 19.571 60.096 19.315 C 59.847 19.044 59.722 18.712 59.722 18.32 L 59.722 12.531 C 59.722 12.033 59.664 11.589 59.546 11.197 C 59.429 10.79 59.216 10.465 58.908 10.224 C 58.6 9.983 58.16 9.862 57.588 9.862 C 57.03 9.862 56.554 9.983 56.157 10.224 C 55.773 10.454 55.46 10.791 55.255 11.197 C 55.064 11.589 54.969 12.034 54.969 12.531 L 54.969 18.32 C 54.969 18.713 54.844 19.044 54.595 19.315 C 54.346 19.572 54.03 19.7 53.649 19.7 C 53.267 19.7 52.952 19.572 52.703 19.315 C 52.453 19.044 52.329 18.712 52.329 18.32 L 52.329 12.531 C 52.329 12.033 52.27 11.589 52.152 11.197 C 52.035 10.79 51.822 10.465 51.514 10.224 C 51.206 9.983 50.766 9.862 50.194 9.862 C 49.637 9.862 49.16 9.983 48.764 10.224 C 48.368 10.466 48.067 10.79 47.861 11.197 C 47.671 11.589 47.576 12.034 47.576 12.531 L 47.576 18.32 C 47.576 18.713 47.451 19.044 47.201 19.315 C 46.952 19.572 46.637 19.7 46.255 19.7 C 45.874 19.7 45.558 19.572 45.309 19.315 C 45.059 19.044 44.935 18.712 44.935 18.32 L 44.935 8.981 C 44.935 8.588 45.059 8.264 45.309 8.008 C 45.558 7.737 45.874 7.601 46.255 7.601 C 46.637 7.601 46.952 7.737 47.201 8.008 C 47.451 8.265 47.576 8.589 47.576 8.981 L 47.576 9.953 L 47.245 9.885 C 47.377 9.629 47.561 9.357 47.795 9.071 C 48.045 8.755 48.334 8.474 48.654 8.234 C 48.991 7.978 49.365 7.774 49.776 7.624 C 50.187 7.458 50.634 7.375 51.118 7.375 Z M 66.607 18.32 C 66.607 18.712 66.482 19.044 66.233 19.315 C 65.984 19.571 65.668 19.699 65.286 19.699 C 64.905 19.699 64.59 19.571 64.34 19.315 C 64.091 19.044 63.966 18.712 63.966 18.32 L 63.966 8.98 C 63.966 8.588 64.091 8.264 64.34 8.007 C 64.59 7.736 64.905 7.601 65.286 7.601 C 65.668 7.601 65.984 7.736 66.233 8.008 C 66.482 8.264 66.607 8.588 66.607 8.98 L 66.607 18.32 Z M 65.264 6.131 C 64.766 6.131 64.414 6.048 64.208 5.882 C 64.003 5.716 63.9 5.422 63.9 5 L 63.9 4.57 C 63.9 4.133 64.01 3.839 64.23 3.688 C 64.465 3.522 64.817 3.439 65.286 3.439 C 65.8 3.439 66.16 3.522 66.365 3.688 C 66.57 3.854 66.673 4.148 66.673 4.571 L 66.673 5 C 66.673 5.437 66.563 5.739 66.343 5.905 C 66.123 6.055 65.763 6.131 65.264 6.131 Z M 74.514 7.374 C 75.6 7.374 76.421 7.608 76.978 8.076 C 77.551 8.543 77.939 9.169 78.145 9.953 C 78.365 10.722 78.475 11.581 78.475 12.53 L 78.475 18.32 C 78.475 18.712 78.35 19.044 78.101 19.315 C 77.851 19.571 77.536 19.699 77.154 19.699 C 76.773 19.699 76.458 19.571 76.208 19.315 C 75.959 19.044 75.834 18.712 75.834 18.32 L 75.834 12.531 C 75.834 12.033 75.768 11.589 75.636 11.197 C 75.519 10.79 75.299 10.465 74.976 10.224 C 74.653 9.983 74.191 9.862 73.59 9.862 C 73.003 9.862 72.504 9.983 72.093 10.224 C 71.706 10.457 71.386 10.793 71.169 11.197 C 70.964 11.589 70.861 12.034 70.861 12.531 L 70.861 18.32 C 70.861 18.713 70.737 19.044 70.487 19.315 C 70.238 19.572 69.922 19.7 69.541 19.7 C 69.159 19.7 68.844 19.572 68.595 19.315 C 68.345 19.044 68.22 18.712 68.22 18.32 L 68.22 8.981 C 68.22 8.588 68.345 8.264 68.595 8.008 C 68.844 7.737 69.159 7.601 69.541 7.601 C 69.922 7.601 70.238 7.737 70.487 8.008 C 70.737 8.265 70.861 8.589 70.861 8.981 L 70.861 9.953 L 70.531 9.885 C 70.663 9.629 70.854 9.357 71.103 9.071 C 71.353 8.769 71.646 8.49 71.983 8.234 C 72.321 7.978 72.702 7.774 73.128 7.624 C 73.553 7.458 74.015 7.375 74.514 7.375 Z M 91.539 13.661 C 91.539 14.898 91.268 15.991 90.725 16.94 C 90.197 17.876 89.478 18.606 88.569 19.134 C 87.674 19.662 86.669 19.926 85.554 19.926 C 84.439 19.926 83.427 19.662 82.517 19.134 C 81.622 18.606 80.904 17.875 80.361 16.94 C 79.833 15.991 79.569 14.898 79.569 13.661 C 79.569 12.425 79.833 11.34 80.361 10.405 C 80.904 9.455 81.622 8.716 82.517 8.189 C 83.427 7.646 84.439 7.374 85.554 7.374 C 86.669 7.374 87.674 7.646 88.569 8.189 C 89.478 8.717 90.197 9.455 90.725 10.405 C 91.268 11.34 91.539 12.425 91.539 13.661 Z M 88.899 13.661 C 88.899 12.892 88.745 12.229 88.436 11.671 C 88.143 11.098 87.74 10.654 87.226 10.337 C 86.727 10.02 86.17 9.862 85.554 9.862 C 84.938 9.862 84.373 10.02 83.86 10.337 C 83.361 10.654 82.957 11.098 82.649 11.671 C 82.356 12.229 82.209 12.893 82.209 13.661 C 82.209 14.415 82.356 15.079 82.649 15.651 C 82.957 16.209 83.361 16.647 83.86 16.963 C 84.373 17.28 84.938 17.438 85.554 17.438 C 86.17 17.438 86.727 17.28 87.226 16.963 C 87.74 16.646 88.143 16.209 88.436 15.651 C 88.745 15.078 88.899 14.415 88.899 13.661 Z M 101.381 7.601 C 101.762 7.601 102.078 7.736 102.327 8.008 C 102.576 8.264 102.701 8.588 102.701 8.98 L 102.701 14.724 C 102.701 16.322 102.269 17.588 101.403 18.523 C 100.537 19.458 99.291 19.925 97.662 19.925 C 96.034 19.925 94.787 19.458 93.921 18.523 C 93.071 17.588 92.645 16.322 92.645 14.724 L 92.645 8.98 C 92.645 8.588 92.77 8.264 93.019 8.007 C 93.269 7.736 93.584 7.601 93.965 7.601 C 94.347 7.601 94.662 7.736 94.912 8.008 C 95.161 8.264 95.286 8.588 95.286 8.98 L 95.286 14.724 C 95.286 15.644 95.484 16.33 95.88 16.782 C 96.276 17.219 96.87 17.438 97.662 17.438 C 98.469 17.438 99.071 17.219 99.466 16.782 C 99.863 16.329 100.061 15.643 100.061 14.724 L 100.061 8.98 C 100.061 8.588 100.186 8.264 100.435 8.007 C 100.684 7.736 101 7.601 101.381 7.601 Z M 103.778 17.822 C 103.631 17.611 103.565 17.34 103.58 17.008 C 103.594 16.677 103.785 16.39 104.152 16.149 C 104.373 16.001 104.638 15.937 104.9 15.968 C 105.164 15.983 105.421 16.119 105.67 16.375 C 106.096 16.813 106.543 17.152 107.012 17.393 C 107.482 17.634 108.069 17.755 108.773 17.755 C 108.993 17.74 109.235 17.71 109.499 17.664 C 109.763 17.604 109.99 17.483 110.181 17.302 C 110.386 17.106 110.489 16.812 110.489 16.42 C 110.489 16.089 110.379 15.825 110.159 15.629 C 109.939 15.433 109.646 15.267 109.279 15.131 C 108.889 14.983 108.493 14.855 108.091 14.747 C 107.636 14.611 107.166 14.46 106.682 14.294 C 106.227 14.136 105.791 13.923 105.384 13.661 C 104.986 13.388 104.655 13.024 104.416 12.598 C 104.167 12.161 104.042 11.611 104.042 10.948 C 104.042 10.194 104.247 9.553 104.658 9.025 C 105.069 8.498 105.597 8.09 106.242 7.804 C 106.896 7.519 107.6 7.373 108.31 7.374 C 108.765 7.374 109.242 7.435 109.741 7.555 C 110.24 7.661 110.717 7.842 111.171 8.098 C 111.626 8.34 112.008 8.664 112.315 9.071 C 112.477 9.297 112.572 9.568 112.602 9.885 C 112.631 10.201 112.491 10.488 112.183 10.744 C 111.964 10.925 111.707 11.008 111.413 10.993 C 111.12 10.963 110.878 10.857 110.687 10.676 C 110.438 10.344 110.101 10.08 109.675 9.885 C 109.264 9.689 108.787 9.591 108.244 9.591 C 108 9.594 107.757 9.624 107.518 9.681 C 107.269 9.726 107.049 9.839 106.858 10.02 C 106.668 10.186 106.572 10.458 106.572 10.835 C 106.572 11.181 106.682 11.46 106.902 11.671 C 107.123 11.867 107.416 12.033 107.783 12.169 C 108.164 12.29 108.567 12.41 108.993 12.531 C 109.433 12.652 109.88 12.795 110.335 12.96 C 110.79 13.126 111.208 13.345 111.589 13.616 C 111.971 13.888 112.279 14.242 112.514 14.679 C 112.748 15.101 112.866 15.644 112.866 16.307 C 112.866 17.076 112.646 17.732 112.205 18.275 C 111.765 18.818 111.215 19.232 110.555 19.519 C 109.912 19.786 109.225 19.925 108.531 19.926 C 107.665 19.926 106.8 19.775 105.934 19.473 C 105.069 19.157 104.35 18.606 103.778 17.822 Z" fill="var(--token-7a4abf4f-f022-4317-96d1-4d64f8c7d124, rgb(153, 160, 176))"></path></svg>`,
                                              svgContentId: 10414999600,
                                              withExternalLayout: !0,
                                            }),
                                          ],
                                        }),
                                        /*#__PURE__*/ d(_.div, {
                                          className: `framer-93ujrm`,
                                          "data-framer-name": `Logos`,
                                          children: [
                                            /*#__PURE__*/ f(S, {
                                              className: `framer-zkoe3n`,
                                              "data-framer-name": `Placeholder Logo 1`,
                                              opacity: 1,
                                              svg: `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 124 16"><path d="M 123.845 15.769 L 119.483 15.769 L 119.483 0.232 L 123.845 0.232 L 123.845 15.769 Z M 113.658 15.769 L 109.296 15.769 L 109.296 0.232 L 113.658 0.232 L 113.658 15.769 Z M 121.734 9.925 L 110.433 9.925 L 110.433 6.006 L 121.734 6.006 Z M 96.228 15.769 L 91.726 15.769 L 97.133 0.233 L 103.468 0.233 L 108.851 15.769 L 104.071 15.769 L 101.612 8.07 L 100.382 4.012 L 100.057 4.012 L 98.781 8.07 L 96.228 15.769 Z M 105.765 12.777 L 94.975 12.777 L 94.975 8.975 L 105.765 8.975 Z M 81.197 15.769 L 76.834 15.769 L 76.834 0.232 L 81.498 0.232 L 85.838 7.212 L 86.859 9.113 L 87.16 9.113 L 86.928 7.212 L 86.928 0.233 L 91.268 0.233 L 91.268 15.769 L 86.627 15.769 L 82.519 9.299 L 81.266 7.096 L 80.965 7.096 L 81.197 9.299 Z M 64.807 15.769 L 60.445 15.769 L 60.445 0.232 L 65.109 0.232 L 69.448 7.212 L 70.469 9.113 L 70.771 9.113 L 70.539 7.212 L 70.539 0.233 L 74.878 0.233 L 74.878 15.769 L 70.237 15.769 L 66.13 9.299 L 64.877 7.096 L 64.575 7.096 L 64.807 9.299 Z M 47.377 15.769 L 42.875 15.769 L 48.282 0.232 L 54.617 0.232 L 60 15.769 L 55.22 15.769 L 52.76 8.07 L 51.53 4.012 L 51.206 4.012 L 49.929 8.07 L 47.377 15.769 Z M 56.914 12.777 L 46.124 12.777 L 46.124 8.975 L 56.914 8.975 Z M 39.623 15.769 L 33.612 15.769 L 28.298 0.233 L 33.218 0.233 L 36.513 10.899 L 36.815 10.899 L 40.04 0.233 L 44.96 0.233 L 39.623 15.769 Z M 17.77 15.769 L 13.269 15.769 L 18.675 0.233 L 25.01 0.233 L 30.394 15.769 L 25.614 15.769 L 23.154 8.07 L 21.924 4.012 L 21.599 4.012 L 20.323 8.07 L 17.77 15.769 Z M 27.308 12.777 L 16.517 12.777 L 16.517 8.975 L 27.308 8.975 Z M 6.985 16 C 5.5 16 4.262 15.784 3.272 15.351 C 2.282 14.902 1.539 14.284 1.044 13.496 C 0.549 12.692 0.302 11.749 0.302 10.667 L 0.302 10.365 L 4.595 10.365 L 4.595 10.551 C 4.595 10.968 4.664 11.293 4.803 11.525 C 4.943 11.741 5.19 11.888 5.546 11.965 C 5.917 12.042 6.451 12.081 7.147 12.081 C 7.967 12.081 8.501 12.012 8.748 11.873 C 9.011 11.733 9.143 11.494 9.143 11.154 C 9.143 10.906 9.104 10.713 9.027 10.574 C 8.965 10.435 8.841 10.327 8.655 10.249 C 8.47 10.156 8.199 10.087 7.843 10.041 L 4.455 9.507 C 3.403 9.337 2.545 9.051 1.88 8.649 C 1.23 8.232 0.75 7.714 0.441 7.096 C 0.147 6.462 0 5.743 0 4.939 C 0 4.012 0.24 3.177 0.719 2.435 C 1.199 1.693 1.934 1.105 2.924 0.673 C 3.914 0.224 5.167 0 6.683 0 C 8.137 0 9.336 0.224 10.28 0.673 C 11.224 1.105 11.927 1.708 12.392 2.481 C 12.856 3.239 13.088 4.104 13.088 5.078 L 13.088 5.473 L 8.795 5.473 L 8.795 5.194 C 8.795 4.885 8.725 4.638 8.586 4.452 C 8.462 4.267 8.23 4.135 7.89 4.058 C 7.549 3.965 7.054 3.919 6.405 3.919 C 5.585 3.919 5.035 3.988 4.757 4.127 C 4.479 4.267 4.339 4.483 4.339 4.777 C 4.339 4.932 4.378 5.063 4.455 5.171 C 4.533 5.279 4.656 5.372 4.827 5.449 C 5.012 5.511 5.252 5.573 5.546 5.635 L 8.934 6.238 C 10.032 6.423 10.914 6.74 11.579 7.188 C 12.26 7.621 12.747 8.155 13.041 8.788 C 13.351 9.422 13.506 10.141 13.506 10.945 C 13.506 11.842 13.281 12.676 12.832 13.449 C 12.399 14.222 11.703 14.841 10.744 15.304 C 9.8 15.768 8.547 16 6.985 16 Z" fill="var(--token-7a4abf4f-f022-4317-96d1-4d64f8c7d124, rgb(153, 160, 176))"></path></svg>`,
                                              svgContentId: 11064331494,
                                              withExternalLayout: !0,
                                            }),
                                            /*#__PURE__*/ f(S, {
                                              className: `framer-1klpsb1`,
                                              "data-framer-name": `Placeholder Logo 2`,
                                              opacity: 1,
                                              svg: `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 146 17"><path d="M 21.631 8.149 C 21.631 11.42 18.976 14.073 15.7 14.073 L 7.327 14.073 C 4.051 14.073 1.396 11.42 1.396 8.149 C 1.396 4.877 4.051 2.225 7.327 2.225 L 15.7 2.225 C 18.976 2.225 21.631 4.877 21.631 8.149 Z M 7.327 0.831 C 3.28 0.831 0 4.107 0 8.149 C 0 12.19 3.28 15.467 7.327 15.467 L 15.7 15.467 C 19.747 15.467 23.027 12.19 23.027 8.149 C 23.027 4.107 19.747 0.831 15.7 0.831 Z" fill="var(--token-7a4abf4f-f022-4317-96d1-4d64f8c7d124, rgb(153, 160, 176))"></path><path d="M 23.027 8.149 C 23.027 12.19 19.747 15.467 15.7 15.467 C 11.654 15.467 8.373 12.19 8.373 8.149 C 8.373 4.107 11.654 0.831 15.7 0.831 C 19.747 0.831 23.027 4.107 23.027 8.149 Z M 27.081 16.653 L 32.338 0 L 36.425 0 L 41.682 16.653 L 38.81 16.653 L 34.04 1.712 L 34.665 1.712 L 29.953 16.653 Z M 30.01 13.045 L 30.01 10.443 L 38.764 10.443 L 38.764 13.045 L 30.01 13.045 Z M 57.403 16.653 L 57.403 9.067 C 57.403 8.211 57.191 7.544 56.766 7.066 C 56.342 6.58 55.767 6.337 55.041 6.337 C 54.594 6.337 54.192 6.441 53.837 6.65 C 53.482 6.85 53.2 7.151 52.992 7.552 C 52.783 7.945 52.679 8.415 52.679 8.963 L 51.44 8.234 C 51.432 7.37 51.626 6.611 52.019 5.956 C 52.421 5.293 52.961 4.776 53.64 4.406 C 54.32 4.036 55.076 3.851 55.91 3.851 C 57.291 3.851 58.349 4.267 59.082 5.1 C 59.823 5.925 60.194 7.012 60.194 8.361 L 60.194 16.653 Z M 42.363 16.653 L 42.363 4.163 L 44.829 4.163 L 44.829 8.037 L 45.176 8.037 L 45.176 16.653 Z M 49.9 16.653 L 49.9 9.101 C 49.9 8.23 49.688 7.552 49.263 7.066 C 48.839 6.58 48.26 6.337 47.527 6.337 C 46.816 6.337 46.245 6.58 45.813 7.066 C 45.388 7.552 45.176 8.184 45.176 8.963 L 43.926 8.13 C 43.926 7.32 44.126 6.592 44.528 5.944 C 44.929 5.297 45.47 4.788 46.149 4.418 C 46.836 4.04 47.604 3.851 48.453 3.851 C 49.387 3.851 50.167 4.051 50.792 4.452 C 51.425 4.846 51.896 5.385 52.204 6.071 C 52.521 6.75 52.679 7.517 52.679 8.373 L 52.679 16.653 Z M 66.653 17 C 65.109 17 63.855 16.653 62.89 15.959 C 61.925 15.265 61.338 14.29 61.13 13.033 L 63.978 12.594 C 64.125 13.211 64.449 13.696 64.951 14.051 C 65.452 14.406 66.085 14.583 66.849 14.583 C 67.521 14.583 68.038 14.452 68.401 14.19 C 68.772 13.92 68.957 13.554 68.957 13.091 C 68.957 12.806 68.887 12.578 68.748 12.409 C 68.617 12.231 68.324 12.062 67.868 11.9 C 67.413 11.738 66.714 11.534 65.773 11.287 C 64.723 11.009 63.889 10.713 63.272 10.397 C 62.654 10.073 62.21 9.691 61.94 9.252 C 61.67 8.812 61.535 8.28 61.535 7.656 C 61.535 6.877 61.739 6.199 62.149 5.62 C 62.558 5.042 63.129 4.599 63.862 4.291 C 64.596 3.974 65.46 3.816 66.456 3.816 C 67.429 3.816 68.289 3.967 69.038 4.267 C 69.794 4.568 70.404 4.996 70.867 5.551 C 71.33 6.106 71.616 6.757 71.724 7.505 L 68.876 8.014 C 68.806 7.482 68.563 7.062 68.146 6.754 C 67.737 6.445 67.189 6.272 66.502 6.233 C 65.846 6.195 65.317 6.295 64.916 6.534 C 64.515 6.765 64.314 7.093 64.314 7.517 C 64.314 7.756 64.395 7.96 64.557 8.13 C 64.719 8.3 65.043 8.469 65.53 8.639 C 66.024 8.808 66.757 9.017 67.73 9.263 C 68.725 9.518 69.52 9.811 70.115 10.142 C 70.717 10.466 71.149 10.855 71.412 11.31 C 71.682 11.765 71.817 12.316 71.817 12.964 C 71.817 14.221 71.357 15.207 70.439 15.924 C 69.528 16.641 68.266 17 66.653 17 Z M 80.293 16.653 C 79.467 16.807 78.656 16.873 77.861 16.85 C 77.074 16.834 76.368 16.692 75.742 16.422 C 75.117 16.144 74.642 15.709 74.318 15.115 C 74.033 14.575 73.882 14.024 73.867 13.461 C 73.85 12.825 73.843 12.189 73.843 11.553 L 73.843 0.694 L 76.622 0.694 L 76.622 11.391 C 76.622 11.892 76.626 12.332 76.634 12.71 C 76.649 13.087 76.73 13.396 76.877 13.635 C 77.155 14.097 77.599 14.356 78.209 14.41 C 78.818 14.463 79.513 14.433 80.293 14.317 Z M 71.574 6.349 L 71.574 4.163 L 80.293 4.163 L 80.293 6.349 L 71.574 6.349 Z M 86.644 17 C 85.378 17 84.267 16.726 83.31 16.179 C 82.353 15.632 81.604 14.872 81.063 13.901 C 80.531 12.929 80.264 11.811 80.264 10.547 C 80.264 9.182 80.527 7.999 81.052 6.997 C 81.577 5.987 82.306 5.204 83.24 4.649 C 84.174 4.094 85.255 3.816 86.482 3.816 C 87.779 3.816 88.879 4.121 89.782 4.73 C 90.693 5.331 91.368 6.183 91.808 7.286 C 92.248 8.388 92.414 9.687 92.306 11.183 L 89.539 11.183 L 89.539 10.165 C 89.531 8.808 89.292 7.818 88.821 7.193 C 88.35 6.569 87.609 6.256 86.598 6.256 C 85.456 6.256 84.606 6.611 84.051 7.32 C 83.495 8.022 83.217 9.051 83.217 10.408 C 83.217 11.673 83.495 12.652 84.051 13.346 C 84.606 14.039 85.417 14.386 86.482 14.386 C 87.169 14.386 87.76 14.236 88.254 13.935 C 88.756 13.627 89.142 13.184 89.412 12.606 L 92.167 13.438 C 91.689 14.564 90.948 15.439 89.944 16.063 C 88.948 16.688 87.849 17 86.644 17 Z M 82.337 11.183 L 82.337 9.078 L 90.94 9.078 L 90.94 11.183 Z M 93.5 16.653 L 93.5 4.163 L 95.967 4.163 L 95.967 7.205 L 95.666 6.812 C 95.814 6.406 96.021 6.024 96.279 5.678 C 96.536 5.337 96.854 5.047 97.217 4.823 C 97.531 4.612 97.874 4.448 98.236 4.337 C 98.614 4.213 99 4.14 99.394 4.117 C 99.776 4.086 100.161 4.101 100.54 4.163 L 100.54 6.765 C 100.17 6.657 99.741 6.623 99.255 6.661 C 98.776 6.7 98.344 6.835 97.958 7.066 C 97.572 7.274 97.256 7.54 97.009 7.864 C 96.769 8.188 96.592 8.558 96.476 8.974 C 96.36 9.383 96.302 9.826 96.302 10.304 L 96.302 16.653 Z M 106.148 17 C 104.998 17 103.994 16.711 103.137 16.133 C 102.28 15.554 101.617 14.768 101.146 13.773 C 100.675 12.779 100.439 11.657 100.439 10.408 C 100.439 9.144 100.675 8.018 101.146 7.031 C 101.624 6.037 102.3 5.254 103.172 4.683 C 104.044 4.105 105.071 3.816 106.252 3.816 C 107.441 3.816 108.436 4.105 109.239 4.683 C 110.05 5.254 110.663 6.037 111.08 7.031 C 111.497 8.026 111.706 9.151 111.706 10.408 C 111.706 11.65 111.497 12.771 111.08 13.773 C 110.663 14.768 110.042 15.554 109.216 16.133 C 108.39 16.711 107.367 17 106.148 17 Z M 106.576 14.502 C 107.325 14.502 107.927 14.332 108.382 13.993 C 108.846 13.646 109.181 13.164 109.39 12.548 C 109.606 11.931 109.714 11.218 109.714 10.408 C 109.714 9.591 109.606 8.878 109.39 8.269 C 109.181 7.652 108.853 7.174 108.406 6.835 C 107.958 6.488 107.379 6.314 106.669 6.314 C 105.92 6.314 105.302 6.499 104.816 6.869 C 104.33 7.232 103.971 7.725 103.739 8.35 C 103.508 8.966 103.392 9.653 103.392 10.408 C 103.392 11.171 103.504 11.865 103.728 12.49 C 103.959 13.107 104.311 13.596 104.781 13.959 C 105.252 14.321 105.851 14.502 106.576 14.502 Z M 109.714 16.653 L 109.714 7.887 L 109.367 7.887 L 109.367 0 L 112.18 0 L 112.18 16.653 Z M 143.196 16.653 L 143.196 9.067 C 143.196 8.211 142.983 7.544 142.559 7.066 C 142.134 6.58 141.559 6.337 140.833 6.337 C 140.386 6.337 139.984 6.441 139.629 6.65 C 139.274 6.85 138.992 7.151 138.784 7.552 C 138.576 7.945 138.471 8.415 138.471 8.963 L 137.232 8.234 C 137.225 7.37 137.418 6.611 137.811 5.956 C 138.213 5.293 138.753 4.776 139.432 4.406 C 140.112 4.036 140.868 3.851 141.702 3.851 C 143.084 3.851 144.141 4.267 144.874 5.1 C 145.615 5.925 145.986 7.012 145.986 8.361 L 145.986 16.653 Z M 128.155 16.653 L 128.155 4.163 L 130.621 4.163 L 130.621 8.037 L 130.968 8.037 L 130.968 16.653 Z M 135.692 16.653 L 135.692 9.101 C 135.692 8.23 135.48 7.552 135.056 7.066 C 134.631 6.58 134.052 6.337 133.319 6.337 C 132.609 6.337 132.038 6.58 131.605 7.066 C 131.181 7.552 130.968 8.184 130.968 8.963 L 129.718 8.13 C 129.718 7.32 129.919 6.592 130.32 5.944 C 130.721 5.297 131.262 4.788 131.941 4.418 C 132.628 4.04 133.396 3.851 134.245 3.851 C 135.179 3.851 135.959 4.051 136.584 4.452 C 137.217 4.846 137.688 5.385 137.997 6.071 C 138.313 6.75 138.471 7.517 138.471 8.373 L 138.471 16.653 Z M 118.673 17 C 117.77 17 117.006 16.83 116.38 16.491 C 115.755 16.144 115.28 15.686 114.956 15.115 C 114.64 14.544 114.481 13.916 114.481 13.23 C 114.481 12.629 114.582 12.089 114.782 11.611 C 114.983 11.125 115.292 10.709 115.709 10.362 C 116.126 10.007 116.666 9.718 117.33 9.494 C 117.832 9.333 118.418 9.186 119.09 9.055 C 119.82 8.916 120.553 8.796 121.29 8.697 C 122.085 8.581 122.915 8.458 123.779 8.326 L 122.783 8.893 C 122.791 8.03 122.598 7.394 122.204 6.985 C 121.811 6.576 121.147 6.372 120.213 6.372 C 119.649 6.372 119.105 6.503 118.58 6.765 C 118.055 7.027 117.689 7.478 117.48 8.118 L 114.933 7.32 C 115.242 6.264 115.828 5.416 116.693 4.776 C 117.565 4.136 118.738 3.816 120.213 3.816 C 121.324 3.816 122.301 3.997 123.142 4.36 C 123.991 4.722 124.62 5.316 125.03 6.141 C 125.253 6.58 125.389 7.031 125.435 7.494 C 125.481 7.949 125.504 8.446 125.504 8.986 L 125.504 16.653 L 123.061 16.653 L 123.061 13.947 L 123.466 14.386 C 122.903 15.288 122.243 15.951 121.487 16.375 C 120.738 16.792 119.8 17 118.673 17 Z M 119.229 14.78 C 119.862 14.78 120.402 14.668 120.85 14.444 C 121.297 14.221 121.653 13.947 121.915 13.623 C 122.185 13.299 122.367 12.995 122.459 12.71 C 122.606 12.355 122.687 11.95 122.702 11.495 C 122.725 11.033 122.737 10.659 122.737 10.373 L 123.594 10.628 C 122.753 10.759 122.031 10.875 121.429 10.975 C 120.827 11.075 120.309 11.171 119.877 11.264 C 119.445 11.349 119.063 11.445 118.731 11.553 C 118.407 11.669 118.133 11.804 117.909 11.958 C 117.685 12.112 117.511 12.289 117.388 12.49 C 117.272 12.69 117.214 12.925 117.214 13.195 C 117.214 13.504 117.291 13.777 117.446 14.016 C 117.6 14.248 117.824 14.433 118.117 14.571 C 118.418 14.71 118.789 14.78 119.229 14.78 Z" fill="var(--token-7a4abf4f-f022-4317-96d1-4d64f8c7d124, rgb(153, 160, 176))"></path></svg>`,
                                              svgContentId: 12220099738,
                                              withExternalLayout: !0,
                                            }),
                                            /*#__PURE__*/ f(S, {
                                              className: `framer-1ffy9bu`,
                                              "data-framer-name": `Placeholder Logo 3`,
                                              opacity: 1,
                                              svg: `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 83 20"><path d="M 42.193 3.111 C 40.706 3.98 39.309 5.012 38.001 6.21 C 36.693 7.377 35.415 8.575 34.165 9.803 C 33.452 10.491 32.753 11.195 32.069 11.913 L 30.018 14.069 C 29.647 14.503 29.261 14.922 28.858 15.326 C 28.457 15.731 28.07 16.151 27.699 16.584 C 28.317 16.436 28.927 16.256 29.527 16.045 C 30.089 15.855 30.654 15.675 31.222 15.506 C 31.703 15.407 32.179 15.287 32.649 15.146 C 33.147 14.998 33.653 14.879 34.165 14.787 C 34.662 14.669 35.171 14.608 35.682 14.608 C 36.217 14.578 36.707 14.653 37.153 14.832 C 37.718 15.042 38.06 15.401 38.179 15.91 C 38.268 16.239 38.238 16.554 38.09 16.853 C 38.586 16.706 39.077 16.542 39.561 16.359 C 40.067 16.179 40.542 16.015 40.989 15.865 L 43.575 15.057 C 44.435 14.758 45.314 14.518 46.207 14.338 C 46.444 14.278 46.727 14.248 47.054 14.248 C 47.411 14.218 47.723 14.248 47.99 14.338 C 48.258 14.428 48.451 14.593 48.57 14.832 C 48.719 15.042 48.734 15.356 48.615 15.775 C 48.525 16.045 48.347 16.269 48.079 16.449 C 47.812 16.598 47.5 16.718 47.143 16.808 C 46.789 16.897 46.432 16.972 46.073 17.033 C 45.716 17.063 45.433 17.108 45.225 17.167 C 44.224 17.464 43.227 17.778 42.237 18.11 L 39.294 19.009 C 38.747 19.17 38.197 19.319 37.644 19.458 C 37.049 19.637 36.484 19.667 35.949 19.548 C 35.741 19.518 35.518 19.428 35.28 19.278 C 34.775 18.889 34.537 18.53 34.566 18.2 C 34.596 17.871 34.73 17.542 34.968 17.212 L 34.433 17.212 C 33.362 17.392 32.292 17.617 31.222 17.886 C 30.338 18.132 29.46 18.402 28.59 18.694 C 27.725 18.994 26.827 19.19 25.915 19.278 C 25.588 19.308 25.261 19.248 24.934 19.098 C 24.606 18.978 24.369 18.724 24.22 18.335 C 24.101 18.006 24.101 17.691 24.22 17.392 C 24.342 17.058 24.507 16.74 24.711 16.449 C 23.848 16.958 23.031 17.392 22.258 17.751 C 21.515 18.08 20.949 18.32 20.563 18.47 C 19.734 18.822 18.901 19.166 18.066 19.502 C 17.174 19.862 16.282 20.026 15.39 19.996 C 14.409 19.937 13.814 19.667 13.606 19.188 C 13.398 18.709 13.442 18.11 13.74 17.392 C 14.007 16.644 14.438 15.85 15.033 15.012 C 15.616 14.158 16.241 13.334 16.906 12.542 C 17.59 11.764 18.214 11.09 18.779 10.521 C 19.344 9.922 19.716 9.533 19.894 9.354 L 20.518 8.725 L 17.976 8.725 C 17.144 8.725 16.296 8.74 15.434 8.77 C 13.71 8.83 12 8.919 10.306 9.039 C 8.581 9.129 6.857 9.264 5.132 9.444 C 4.508 9.533 3.899 9.623 3.304 9.713 C 2.68 9.773 2.055 9.877 1.431 10.027 C 1.282 10.057 1.119 10.102 0.94 10.162 C 0.762 10.222 0.598 10.222 0.45 10.162 C 0.122 10.042 -0.026 9.832 0.004 9.533 C 0.004 9.204 0.152 8.994 0.45 8.905 C 4.017 7.977 7.689 7.393 11.465 7.153 C 15.191 6.886 18.924 6.721 22.659 6.659 C 23.432 5.941 24.205 5.237 24.978 4.549 C 25.76 3.853 26.547 3.164 27.342 2.483 C 27.728 2.124 28.174 1.675 28.68 1.136 C 29.215 0.567 29.75 0.208 30.285 0.058 C 30.582 -0.032 30.835 -0.017 31.043 0.103 C 31.281 0.193 31.46 0.357 31.578 0.597 C 31.698 0.806 31.742 1.046 31.712 1.315 C 31.683 1.585 31.564 1.824 31.356 2.034 C 30.442 2.805 29.536 3.583 28.635 4.369 C 27.737 5.123 26.859 5.902 26.004 6.704 C 26.45 6.704 26.866 6.764 27.253 6.884 C 27.609 6.974 27.922 7.123 28.189 7.333 C 28.487 7.542 28.695 7.857 28.813 8.276 C 28.903 8.635 28.858 8.95 28.68 9.219 C 28.507 9.454 28.277 9.639 28.011 9.758 C 27.743 9.848 27.461 9.863 27.163 9.803 C 26.896 9.713 26.688 9.518 26.539 9.219 C 26.153 9.069 25.707 8.965 25.201 8.905 C 24.696 8.815 24.22 8.77 23.774 8.77 L 23.328 9.174 C 22.026 10.423 20.733 11.68 19.448 12.946 C 18.11 14.293 17.055 15.746 16.282 17.302 C 17.323 17.093 18.393 16.793 19.493 16.404 C 20.595 16.014 21.681 15.58 22.748 15.102 C 23.818 14.623 24.874 14.114 25.915 13.575 C 26.956 13.006 27.922 12.422 28.814 11.824 C 29.936 10.664 31.081 9.526 32.248 8.411 C 33.423 7.286 34.627 6.193 35.86 5.132 C 36.605 4.473 37.363 3.829 38.135 3.201 C 38.895 2.582 39.684 1.998 40.498 1.45 C 40.825 1.211 41.182 1.061 41.569 1.001 C 41.985 0.911 42.327 1.076 42.594 1.495 C 42.743 1.764 42.773 2.064 42.684 2.393 C 42.624 2.692 42.46 2.932 42.193 3.112 Z" fill="var(--token-7a4abf4f-f022-4317-96d1-4d64f8c7d124, rgb(153, 160, 176))"></path><path d="M 68.278 16.628 C 67.586 16.69 66.899 16.81 66.227 16.988 C 65.573 17.138 64.904 17.287 64.22 17.437 C 62.453 17.852 60.684 18.256 58.913 18.649 C 57.144 19.011 55.358 19.281 53.561 19.458 C 53.057 19.52 52.552 19.565 52.045 19.592 C 51.524 19.622 51.002 19.607 50.484 19.548 C 49.981 19.488 49.486 19.367 49.012 19.188 C 48.537 19.039 48.097 18.794 47.719 18.47 C 47.392 18.2 47.139 17.886 46.961 17.527 C 46.753 17.167 46.634 16.793 46.604 16.404 C 46.545 16.015 46.574 15.64 46.693 15.281 C 46.812 14.892 47.035 14.548 47.362 14.248 C 47.57 14.039 47.897 13.874 48.343 13.754 C 48.819 13.605 49.339 13.5 49.904 13.44 C 50.467 13.38 51.034 13.365 51.599 13.395 C 52.164 13.425 52.654 13.53 53.071 13.71 C 53.487 13.889 53.769 14.144 53.918 14.473 C 54.096 14.772 54.082 15.162 53.873 15.64 C 53.695 16 53.427 16.254 53.071 16.404 C 52.714 16.554 52.312 16.658 51.867 16.718 C 51.406 16.748 50.944 16.748 50.484 16.718 C 50.067 16.667 49.65 16.607 49.235 16.539 C 49.354 16.658 49.592 16.763 49.949 16.853 C 50.306 16.913 50.677 16.958 51.064 16.988 C 51.435 17.016 51.807 17.031 52.179 17.033 L 52.848 17.033 C 54.301 16.913 55.746 16.703 57.174 16.404 C 58.619 16.107 60.061 15.793 61.499 15.461 C 62.54 15.221 63.566 14.982 64.577 14.742 C 65.602 14.476 66.646 14.281 67.698 14.159 C 68.145 14.129 68.516 14.234 68.813 14.473 C 69.111 14.712 69.304 14.997 69.393 15.326 C 69.482 15.626 69.438 15.91 69.259 16.18 C 69.111 16.449 68.784 16.598 68.278 16.628 Z" fill="var(--token-7a4abf4f-f022-4317-96d1-4d64f8c7d124, rgb(153, 160, 176))"></path><path d="M 81.739 16.628 C 80.222 16.658 78.676 16.703 77.101 16.763 C 75.537 16.795 73.977 16.613 72.462 16.224 C 72.338 16.223 72.216 16.192 72.106 16.134 C 71.927 16.643 71.66 17.137 71.303 17.617 C 70.986 18.055 70.611 18.447 70.188 18.784 C 69.778 19.11 69.308 19.354 68.805 19.502 C 68.33 19.652 67.854 19.667 67.378 19.548 C 66.932 19.428 66.605 19.203 66.397 18.874 C 66.159 18.545 66.025 18.17 65.996 17.751 C 65.966 17.332 66.025 16.913 66.174 16.494 C 66.293 16.075 66.471 15.7 66.709 15.371 C 67.096 14.892 67.586 14.533 68.181 14.293 C 68.776 14.054 69.37 14.024 69.965 14.204 C 70.024 13.784 70.262 13.455 70.678 13.216 C 71.095 12.976 71.541 13.006 72.016 13.305 C 72.463 13.575 72.943 13.787 73.443 13.934 C 73.986 14.055 74.538 14.13 75.094 14.159 C 75.659 14.188 76.208 14.204 76.744 14.204 C 77.309 14.174 77.844 14.159 78.349 14.159 C 78.944 14.159 79.583 14.129 80.267 14.069 C 80.951 13.979 81.575 14.024 82.14 14.204 C 82.467 14.323 82.69 14.518 82.809 14.787 C 82.957 15.057 83.002 15.326 82.943 15.596 C 82.913 15.865 82.794 16.104 82.586 16.314 C 82.378 16.524 82.095 16.628 81.739 16.628 Z M 68.404 17.212 C 68.493 17.122 68.672 17.078 68.939 17.078 L 68.939 16.673 C 68.88 16.733 68.791 16.808 68.672 16.898 C 68.553 16.958 68.463 17.063 68.404 17.212 Z" fill="var(--token-7a4abf4f-f022-4317-96d1-4d64f8c7d124, rgb(153, 160, 176))"></path></svg>`,
                                              svgContentId: 10176063768,
                                              withExternalLayout: !0,
                                            }),
                                            /*#__PURE__*/ f(S, {
                                              className: `framer-1r12r85`,
                                              "data-framer-name": `Placeholder Logo 4`,
                                              opacity: 1,
                                              svg: `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 95 25"><path d="M 29.417 16.91 L 29.417 7.719 L 32.058 7.719 L 34.512 12.99 C 34.574 13.124 34.655 13.311 34.753 13.552 C 34.85 13.784 34.948 14.025 35.046 14.274 C 35.152 14.524 35.251 14.756 35.339 14.97 L 35.419 14.97 C 35.5 14.783 35.588 14.569 35.686 14.328 C 35.784 14.087 35.882 13.851 35.98 13.619 L 36.246 13.017 L 38.701 7.719 L 41.302 7.719 L 41.302 16.91 L 39.568 16.91 L 39.568 10.609 L 39.595 10.02 C 39.603 9.824 39.612 9.654 39.621 9.512 L 39.514 9.512 C 39.461 9.669 39.403 9.826 39.341 9.98 C 39.27 10.158 39.194 10.337 39.114 10.515 C 39.052 10.673 38.985 10.829 38.914 10.983 L 36.18 16.91 L 34.486 16.91 L 31.738 10.983 C 31.658 10.814 31.578 10.64 31.498 10.462 C 31.418 10.274 31.347 10.101 31.284 9.94 C 31.24 9.796 31.191 9.653 31.138 9.512 L 31.031 9.512 C 31.04 9.637 31.044 9.793 31.044 9.98 C 31.053 10.167 31.058 10.363 31.058 10.569 C 31.066 10.765 31.071 10.957 31.071 11.144 L 31.071 16.91 Z M 44.032 16.91 L 44.032 7.719 L 45.753 7.719 L 45.753 16.91 Z M 48.487 16.91 L 48.487 7.719 L 50.208 7.719 L 50.208 15.385 L 55.984 15.385 L 55.984 16.91 Z M 56.801 16.91 L 61.429 7.719 L 63.39 7.719 L 68.018 16.91 L 66.124 16.91 L 65.137 14.93 L 59.562 14.93 L 58.575 16.91 Z M 60.255 13.512 L 64.444 13.512 L 63.23 11.01 C 63.165 10.871 63.099 10.732 63.03 10.595 C 62.95 10.408 62.865 10.216 62.776 10.02 C 62.705 9.844 62.63 9.67 62.55 9.498 C 62.478 9.347 62.429 9.253 62.403 9.218 L 62.296 9.218 C 62.202 9.427 62.109 9.637 62.016 9.846 C 61.909 10.078 61.807 10.301 61.709 10.515 C 61.632 10.686 61.552 10.855 61.469 11.023 Z M 69.772 16.91 L 69.772 7.719 L 71.413 7.719 L 76.815 13.084 C 76.921 13.182 77.046 13.311 77.188 13.472 C 77.342 13.626 77.493 13.782 77.642 13.94 C 77.802 14.1 77.935 14.243 78.042 14.368 L 78.149 14.368 C 78.138 14.145 78.129 13.922 78.122 13.699 C 78.114 13.472 78.11 13.244 78.109 13.017 L 78.109 7.719 L 79.763 7.719 L 79.763 16.91 L 78.176 16.91 L 72.76 11.492 C 72.538 11.269 72.306 11.028 72.066 10.769 C 71.876 10.564 71.684 10.359 71.493 10.154 L 71.399 10.154 C 71.408 10.288 71.413 10.497 71.413 10.783 C 71.421 11.068 71.426 11.376 71.426 11.706 L 71.426 16.91 Z M 87.94 17.07 C 86.74 17.07 85.704 16.888 84.833 16.522 C 83.961 16.156 83.29 15.621 82.818 14.916 C 82.347 14.203 82.112 13.338 82.112 12.321 C 82.112 11.287 82.347 10.421 82.818 9.726 C 83.29 9.021 83.961 8.486 84.833 8.12 C 85.704 7.746 86.74 7.559 87.94 7.559 C 89.15 7.559 90.19 7.746 91.062 8.121 C 91.942 8.486 92.614 9.021 93.076 9.726 C 93.547 10.421 93.783 11.287 93.783 12.321 C 93.783 13.338 93.547 14.203 93.076 14.916 C 92.614 15.621 91.942 16.156 91.062 16.522 C 90.19 16.888 89.15 17.07 87.94 17.07 Z M 87.954 15.612 C 88.532 15.612 89.065 15.55 89.555 15.425 C 90.053 15.3 90.484 15.108 90.848 14.85 C 91.216 14.598 91.514 14.257 91.715 13.859 C 91.92 13.458 92.022 12.99 92.022 12.455 L 92.022 12.147 C 92.022 11.621 91.92 11.162 91.715 10.769 C 91.514 10.372 91.216 10.031 90.848 9.779 C 90.484 9.521 90.053 9.329 89.555 9.204 C 89.065 9.079 88.532 9.017 87.954 9.017 C 87.367 9.017 86.824 9.079 86.326 9.204 C 85.837 9.329 85.406 9.521 85.033 9.779 C 84.671 10.034 84.378 10.374 84.179 10.769 C 83.983 11.162 83.886 11.621 83.886 12.147 L 83.886 12.455 C 83.886 12.99 83.983 13.458 84.179 13.859 C 84.378 14.255 84.671 14.595 85.033 14.849 C 85.406 15.108 85.837 15.3 86.326 15.425 C 86.824 15.55 87.367 15.612 87.954 15.612 Z" fill="var(--token-7a4abf4f-f022-4317-96d1-4d64f8c7d124, rgb(153, 160, 176))"></path><path d="M 1.558 25 C 0.698 25 0 25 0 25 L 0 0 C 0 0 0.698 0 1.558 0 L 23.369 0 C 24.23 0 24.927 0 24.927 0 L 24.927 25 C 24.927 25 24.23 25 23.369 25 Z" fill="var(--token-7a4abf4f-f022-4317-96d1-4d64f8c7d124, rgb(153, 160, 176))"></path><path d="M 6.232 7.813 L 7.669 7.395 L 12.464 15.004 L 17.258 7.395 L 18.695 7.813 L 18.695 17.188 L 17.137 17.188 L 17.137 10.511 L 13.122 16.884 L 11.805 16.884 L 7.79 10.511 L 7.79 17.188 L 6.232 17.188 Z" fill="rgb(9, 9, 11)"></path></svg>`,
                                              svgContentId: 8751404971,
                                              withExternalLayout: !0,
                                            }),
                                            /*#__PURE__*/ f(S, {
                                              className: `framer-1t60tan`,
                                              "data-framer-name": `Placeholder Logo 5`,
                                              opacity: 1,
                                              svg: `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 113 23"><path d="M 3.138 2.749 C 4.67 1.247 6.75 0.369 8.858 0.26 C 9.579 0.26 10.303 0.264 11.024 0.258 C 10.987 1.053 11.024 1.85 11.002 2.645 C 10.9 4.421 10.261 6.158 9.185 7.552 C 7.785 9.427 5.644 10.685 3.372 11.01 C 2.38 11.175 1.373 11.07 0.373 11.099 C 0.391 10.224 0.337 9.347 0.404 8.474 C 0.599 6.31 1.593 4.237 3.138 2.749 Z M 11.693 0.258 C 12.466 0.267 13.239 0.253 14.015 0.262 C 15.945 0.402 17.85 1.164 19.303 2.484 C 20.906 3.898 22.005 5.92 22.287 8.08 C 22.41 9.082 22.332 10.095 22.38 11.101 C 21.704 11.099 21.03 11.097 20.354 11.101 C 18.692 11.054 17.059 10.502 15.668 9.571 C 15.026 9.099 14.368 8.621 13.887 7.966 C 12.827 6.745 12.119 5.243 11.844 3.631 C 11.64 2.518 11.723 1.382 11.692 0.258 Z M 0.375 11.738 C 1.062 11.778 1.751 11.704 2.435 11.782 C 5.367 11.847 8.211 13.539 9.73 16.115 C 10.601 17.558 11.069 19.268 11.008 20.967 C 11.006 21.523 11.015 22.078 11 22.632 C 9.912 22.599 8.814 22.69 7.737 22.474 C 5.345 22.06 3.146 20.597 1.822 18.509 C 0.819 16.99 0.318 15.136 0.371 13.303 C 0.371 12.78 0.371 12.259 0.375 11.738 Z M 18.719 11.974 C 19.898 11.704 21.113 11.749 22.311 11.749 L 22.363 11.802 C 22.337 12.967 22.426 14.145 22.199 15.296 C 21.72 17.879 20.056 20.185 17.818 21.452 C 16.425 22.249 14.826 22.641 13.233 22.623 C 12.724 22.626 12.213 22.615 11.704 22.63 C 11.704 21.666 11.665 20.697 11.771 19.738 C 12.018 17.416 13.24 15.254 14.997 13.793 C 16.085 12.911 17.363 12.272 18.719 11.974 Z M 31.257 18.32 C 31.257 18.712 31.125 19.044 30.861 19.315 C 30.612 19.571 30.296 19.699 29.915 19.699 C 29.548 19.699 29.24 19.571 28.991 19.315 C 28.742 19.044 28.617 18.712 28.617 18.32 L 28.617 4.344 C 28.617 3.952 28.742 3.628 28.991 3.372 C 29.255 3.1 29.578 2.965 29.959 2.965 C 30.34 2.965 30.649 3.1 30.883 3.372 C 31.133 3.628 31.257 3.953 31.257 4.345 L 31.257 18.32 Z M 41.856 7.601 C 42.237 7.601 42.553 7.736 42.802 8.008 C 43.052 8.264 43.176 8.588 43.176 8.98 L 43.176 14.724 C 43.176 16.322 42.744 17.588 41.878 18.523 C 41.012 19.458 39.766 19.925 38.137 19.925 C 36.509 19.925 35.262 19.458 34.396 18.523 C 33.546 17.588 33.12 16.322 33.12 14.724 L 33.12 8.98 C 33.12 8.588 33.245 8.264 33.494 8.007 C 33.744 7.736 34.059 7.601 34.44 7.601 C 34.822 7.601 35.137 7.736 35.387 8.008 C 35.636 8.264 35.761 8.588 35.761 8.98 L 35.761 14.724 C 35.761 15.644 35.959 16.33 36.355 16.782 C 36.751 17.219 37.345 17.438 38.137 17.438 C 38.944 17.438 39.546 17.219 39.942 16.782 C 40.338 16.329 40.536 15.643 40.536 14.724 L 40.536 8.98 C 40.536 8.588 40.661 8.264 40.91 8.007 C 41.159 7.736 41.475 7.601 41.856 7.601 Z M 51.118 7.374 C 52.292 7.374 53.157 7.668 53.715 8.257 C 54.272 8.83 54.639 9.576 54.815 10.495 L 54.441 10.292 L 54.617 9.93 C 54.793 9.583 55.064 9.214 55.431 8.822 C 55.798 8.415 56.238 8.075 56.751 7.804 C 57.28 7.518 57.866 7.374 58.512 7.374 C 59.568 7.374 60.368 7.608 60.91 8.076 C 61.468 8.543 61.849 9.169 62.055 9.953 C 62.26 10.722 62.363 11.581 62.363 12.53 L 62.363 18.32 C 62.363 18.712 62.238 19.044 61.989 19.315 C 61.739 19.571 61.424 19.699 61.042 19.699 C 60.661 19.699 60.346 19.571 60.096 19.315 C 59.847 19.044 59.722 18.712 59.722 18.32 L 59.722 12.531 C 59.722 12.033 59.664 11.589 59.546 11.197 C 59.429 10.79 59.216 10.465 58.908 10.224 C 58.6 9.983 58.16 9.862 57.588 9.862 C 57.03 9.862 56.554 9.983 56.157 10.224 C 55.773 10.454 55.46 10.791 55.255 11.197 C 55.064 11.589 54.969 12.034 54.969 12.531 L 54.969 18.32 C 54.969 18.713 54.844 19.044 54.595 19.315 C 54.346 19.572 54.03 19.7 53.649 19.7 C 53.267 19.7 52.952 19.572 52.703 19.315 C 52.453 19.044 52.329 18.712 52.329 18.32 L 52.329 12.531 C 52.329 12.033 52.27 11.589 52.152 11.197 C 52.035 10.79 51.822 10.465 51.514 10.224 C 51.206 9.983 50.766 9.862 50.194 9.862 C 49.637 9.862 49.16 9.983 48.764 10.224 C 48.368 10.466 48.067 10.79 47.861 11.197 C 47.671 11.589 47.576 12.034 47.576 12.531 L 47.576 18.32 C 47.576 18.713 47.451 19.044 47.201 19.315 C 46.952 19.572 46.637 19.7 46.255 19.7 C 45.874 19.7 45.558 19.572 45.309 19.315 C 45.059 19.044 44.935 18.712 44.935 18.32 L 44.935 8.981 C 44.935 8.588 45.059 8.264 45.309 8.008 C 45.558 7.737 45.874 7.601 46.255 7.601 C 46.637 7.601 46.952 7.737 47.201 8.008 C 47.451 8.265 47.576 8.589 47.576 8.981 L 47.576 9.953 L 47.245 9.885 C 47.377 9.629 47.561 9.357 47.795 9.071 C 48.045 8.755 48.334 8.474 48.654 8.234 C 48.991 7.978 49.365 7.774 49.776 7.624 C 50.187 7.458 50.634 7.375 51.118 7.375 Z M 66.607 18.32 C 66.607 18.712 66.482 19.044 66.233 19.315 C 65.984 19.571 65.668 19.699 65.286 19.699 C 64.905 19.699 64.59 19.571 64.34 19.315 C 64.091 19.044 63.966 18.712 63.966 18.32 L 63.966 8.98 C 63.966 8.588 64.091 8.264 64.34 8.007 C 64.59 7.736 64.905 7.601 65.286 7.601 C 65.668 7.601 65.984 7.736 66.233 8.008 C 66.482 8.264 66.607 8.588 66.607 8.98 L 66.607 18.32 Z M 65.264 6.131 C 64.766 6.131 64.414 6.048 64.208 5.882 C 64.003 5.716 63.9 5.422 63.9 5 L 63.9 4.57 C 63.9 4.133 64.01 3.839 64.23 3.688 C 64.465 3.522 64.817 3.439 65.286 3.439 C 65.8 3.439 66.16 3.522 66.365 3.688 C 66.57 3.854 66.673 4.148 66.673 4.571 L 66.673 5 C 66.673 5.437 66.563 5.739 66.343 5.905 C 66.123 6.055 65.763 6.131 65.264 6.131 Z M 74.514 7.374 C 75.6 7.374 76.421 7.608 76.978 8.076 C 77.551 8.543 77.939 9.169 78.145 9.953 C 78.365 10.722 78.475 11.581 78.475 12.53 L 78.475 18.32 C 78.475 18.712 78.35 19.044 78.101 19.315 C 77.851 19.571 77.536 19.699 77.154 19.699 C 76.773 19.699 76.458 19.571 76.208 19.315 C 75.959 19.044 75.834 18.712 75.834 18.32 L 75.834 12.531 C 75.834 12.033 75.768 11.589 75.636 11.197 C 75.519 10.79 75.299 10.465 74.976 10.224 C 74.653 9.983 74.191 9.862 73.59 9.862 C 73.003 9.862 72.504 9.983 72.093 10.224 C 71.706 10.457 71.386 10.793 71.169 11.197 C 70.964 11.589 70.861 12.034 70.861 12.531 L 70.861 18.32 C 70.861 18.713 70.737 19.044 70.487 19.315 C 70.238 19.572 69.922 19.7 69.541 19.7 C 69.159 19.7 68.844 19.572 68.595 19.315 C 68.345 19.044 68.22 18.712 68.22 18.32 L 68.22 8.981 C 68.22 8.588 68.345 8.264 68.595 8.008 C 68.844 7.737 69.159 7.601 69.541 7.601 C 69.922 7.601 70.238 7.737 70.487 8.008 C 70.737 8.265 70.861 8.589 70.861 8.981 L 70.861 9.953 L 70.531 9.885 C 70.663 9.629 70.854 9.357 71.103 9.071 C 71.353 8.769 71.646 8.49 71.983 8.234 C 72.321 7.978 72.702 7.774 73.128 7.624 C 73.553 7.458 74.015 7.375 74.514 7.375 Z M 91.539 13.661 C 91.539 14.898 91.268 15.991 90.725 16.94 C 90.197 17.876 89.478 18.606 88.569 19.134 C 87.674 19.662 86.669 19.926 85.554 19.926 C 84.439 19.926 83.427 19.662 82.517 19.134 C 81.622 18.606 80.904 17.875 80.361 16.94 C 79.833 15.991 79.569 14.898 79.569 13.661 C 79.569 12.425 79.833 11.34 80.361 10.405 C 80.904 9.455 81.622 8.716 82.517 8.189 C 83.427 7.646 84.439 7.374 85.554 7.374 C 86.669 7.374 87.674 7.646 88.569 8.189 C 89.478 8.717 90.197 9.455 90.725 10.405 C 91.268 11.34 91.539 12.425 91.539 13.661 Z M 88.899 13.661 C 88.899 12.892 88.745 12.229 88.436 11.671 C 88.143 11.098 87.74 10.654 87.226 10.337 C 86.727 10.02 86.17 9.862 85.554 9.862 C 84.938 9.862 84.373 10.02 83.86 10.337 C 83.361 10.654 82.957 11.098 82.649 11.671 C 82.356 12.229 82.209 12.893 82.209 13.661 C 82.209 14.415 82.356 15.079 82.649 15.651 C 82.957 16.209 83.361 16.647 83.86 16.963 C 84.373 17.28 84.938 17.438 85.554 17.438 C 86.17 17.438 86.727 17.28 87.226 16.963 C 87.74 16.646 88.143 16.209 88.436 15.651 C 88.745 15.078 88.899 14.415 88.899 13.661 Z M 101.381 7.601 C 101.762 7.601 102.078 7.736 102.327 8.008 C 102.576 8.264 102.701 8.588 102.701 8.98 L 102.701 14.724 C 102.701 16.322 102.269 17.588 101.403 18.523 C 100.537 19.458 99.291 19.925 97.662 19.925 C 96.034 19.925 94.787 19.458 93.921 18.523 C 93.071 17.588 92.645 16.322 92.645 14.724 L 92.645 8.98 C 92.645 8.588 92.77 8.264 93.019 8.007 C 93.269 7.736 93.584 7.601 93.965 7.601 C 94.347 7.601 94.662 7.736 94.912 8.008 C 95.161 8.264 95.286 8.588 95.286 8.98 L 95.286 14.724 C 95.286 15.644 95.484 16.33 95.88 16.782 C 96.276 17.219 96.87 17.438 97.662 17.438 C 98.469 17.438 99.071 17.219 99.466 16.782 C 99.863 16.329 100.061 15.643 100.061 14.724 L 100.061 8.98 C 100.061 8.588 100.186 8.264 100.435 8.007 C 100.684 7.736 101 7.601 101.381 7.601 Z M 103.778 17.822 C 103.631 17.611 103.565 17.34 103.58 17.008 C 103.594 16.677 103.785 16.39 104.152 16.149 C 104.373 16.001 104.638 15.937 104.9 15.968 C 105.164 15.983 105.421 16.119 105.67 16.375 C 106.096 16.813 106.543 17.152 107.012 17.393 C 107.482 17.634 108.069 17.755 108.773 17.755 C 108.993 17.74 109.235 17.71 109.499 17.664 C 109.763 17.604 109.99 17.483 110.181 17.302 C 110.386 17.106 110.489 16.812 110.489 16.42 C 110.489 16.089 110.379 15.825 110.159 15.629 C 109.939 15.433 109.646 15.267 109.279 15.131 C 108.889 14.983 108.493 14.855 108.091 14.747 C 107.636 14.611 107.166 14.46 106.682 14.294 C 106.227 14.136 105.791 13.923 105.384 13.661 C 104.986 13.388 104.655 13.024 104.416 12.598 C 104.167 12.161 104.042 11.611 104.042 10.948 C 104.042 10.194 104.247 9.553 104.658 9.025 C 105.069 8.498 105.597 8.09 106.242 7.804 C 106.896 7.519 107.6 7.373 108.31 7.374 C 108.765 7.374 109.242 7.435 109.741 7.555 C 110.24 7.661 110.717 7.842 111.171 8.098 C 111.626 8.34 112.008 8.664 112.315 9.071 C 112.477 9.297 112.572 9.568 112.602 9.885 C 112.631 10.201 112.491 10.488 112.183 10.744 C 111.964 10.925 111.707 11.008 111.413 10.993 C 111.12 10.963 110.878 10.857 110.687 10.676 C 110.438 10.344 110.101 10.08 109.675 9.885 C 109.264 9.689 108.787 9.591 108.244 9.591 C 108 9.594 107.757 9.624 107.518 9.681 C 107.269 9.726 107.049 9.839 106.858 10.02 C 106.668 10.186 106.572 10.458 106.572 10.835 C 106.572 11.181 106.682 11.46 106.902 11.671 C 107.123 11.867 107.416 12.033 107.783 12.169 C 108.164 12.29 108.567 12.41 108.993 12.531 C 109.433 12.652 109.88 12.795 110.335 12.96 C 110.79 13.126 111.208 13.345 111.589 13.616 C 111.971 13.888 112.279 14.242 112.514 14.679 C 112.748 15.101 112.866 15.644 112.866 16.307 C 112.866 17.076 112.646 17.732 112.205 18.275 C 111.765 18.818 111.215 19.232 110.555 19.519 C 109.912 19.786 109.225 19.925 108.531 19.926 C 107.665 19.926 106.8 19.775 105.934 19.473 C 105.069 19.157 104.35 18.606 103.778 17.822 Z" fill="var(--token-7a4abf4f-f022-4317-96d1-4d64f8c7d124, rgb(153, 160, 176))"></path></svg>`,
                                              svgContentId: 10414999600,
                                              withExternalLayout: !0,
                                            }),
                                          ],
                                        }),
                                      ],
                                      speed: 25,
                                      style: { height: `100%`, maxWidth: `100%`, width: `100%` },
                                      width: `100%`,
                                    }),
                                  }),
                                }),
                              ],
                            }),
                          ],
                        }),
                      }),
                      /*#__PURE__*/ f(`section`, {
                        className: `framer-vnnery`,
                        "data-framer-name": `FAQ`,
                        id: Oe,
                        ref: ke,
                        children: /*#__PURE__*/ d(`div`, {
                          className: `framer-1is0rml`,
                          "data-framer-name": `Container`,
                          children: [
                            /*#__PURE__*/ d(`div`, {
                              className: `framer-1rytufy`,
                              "data-framer-name": `Headline`,
                              children: [
                                /*#__PURE__*/ f(b, {
                                  breakpoint: h,
                                  overrides: {
                                    Ue6QXWSr_: { y: (l?.y || 0) + 11323 },
                                    uX81zskxr: { y: (l?.y || 0) + 9028 },
                                  },
                                  children: /*#__PURE__*/ f(I, {
                                    height: 12,
                                    y: (l?.y || 0) + 9619,
                                    children: /*#__PURE__*/ f(X, {
                                      __framer__animate: { transition: $ },
                                      __framer__animateOnce: !0,
                                      __framer__enter: Q,
                                      __framer__styleAppearEffectEnabled: !0,
                                      __framer__threshold: 0.5,
                                      __perspectiveFX: !1,
                                      __targetOpacity: 1,
                                      className: `framer-rqx71j-container`,
                                      nodeId: `D9UlvXZtL`,
                                      rendersWithMotion: !0,
                                      scopeId: `augiA20Il`,
                                      children: /*#__PURE__*/ f(et, {
                                        cxhyrQPNm: `FAQ`,
                                        height: `100%`,
                                        IbitmluP7: !1,
                                        id: `D9UlvXZtL`,
                                        layoutId: `D9UlvXZtL`,
                                        NWYcTJTmG: !0,
                                        variant: Z(`aT0fj3Xyc`),
                                        width: `100%`,
                                      }),
                                    }),
                                  }),
                                }),
                                /*#__PURE__*/ f(Fa, {
                                  __framer__animate: { transition: wo },
                                  __framer__animateOnce: !0,
                                  __framer__enter: Co,
                                  __framer__styleAppearEffectEnabled: !0,
                                  __framer__threshold: 0.5,
                                  __fromCanvasComponent: !0,
                                  __perspectiveFX: !1,
                                  __targetOpacity: 1,
                                  children: /*#__PURE__*/ f(i, {
                                    children: /*#__PURE__*/ d(`h2`, {
                                      className: `framer-styles-preset-1apj62e`,
                                      "data-styles-preset": `V4a6qjpM2`,
                                      dir: `auto`,
                                      style: { "--framer-text-alignment": `left` },
                                      children: [
                                        /*#__PURE__*/ f(`code`, {
                                          children: `You have questions.`,
                                        }),
                                        ` `,
                                        /*#__PURE__*/ f(`br`, {}),
                                        /*#__PURE__*/ f(`code`, {
                                          children: /*#__PURE__*/ f(`span`, {
                                            style: {
                                              "--framer-text-color": `var(--token-7a4abf4f-f022-4317-96d1-4d64f8c7d124, rgb(139, 147, 165))`,
                                            },
                                            children: `We have answers.`,
                                          }),
                                        }),
                                      ],
                                    }),
                                  }),
                                  className: `framer-ruopx0`,
                                  "data-framer-name": `Title`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `center`,
                                  withExternalLayout: !0,
                                }),
                              ],
                            }),
                            /*#__PURE__*/ f(b, {
                              breakpoint: h,
                              overrides: {
                                Ue6QXWSr_: {
                                  width: `min(${l?.width || `100vw`} - 48px, 1120px)`,
                                  y: (l?.y || 0) + 11445.4,
                                },
                                uX81zskxr: {
                                  width: `min(${l?.width || `100vw`} - 48px, 1120px)`,
                                  y: (l?.y || 0) + 9166.4,
                                },
                              },
                              children: /*#__PURE__*/ f(I, {
                                height: 251,
                                width: `min(${l?.width || `100vw`} - 80px, 1120px)`,
                                y: (l?.y || 0) + 9757.4,
                                children: /*#__PURE__*/ f(X, {
                                  __framer__animate: { transition: To },
                                  __framer__animateOnce: !0,
                                  __framer__enter: Co,
                                  __framer__styleAppearEffectEnabled: !0,
                                  __framer__threshold: 0,
                                  __perspectiveFX: !1,
                                  __targetOpacity: 1,
                                  className: `framer-1trxqx0-container`,
                                  nodeId: `UbyV4Cail`,
                                  rendersWithMotion: !0,
                                  scopeId: `augiA20Il`,
                                  children: /*#__PURE__*/ f(b, {
                                    breakpoint: h,
                                    overrides: { Ue6QXWSr_: { variant: Z(`KHjXwn_0K`) } },
                                    children: /*#__PURE__*/ f(pt, {
                                      height: `100%`,
                                      id: `UbyV4Cail`,
                                      layoutId: `UbyV4Cail`,
                                      style: { width: `100%` },
                                      variant: Z(`Vht87YZ2x`),
                                      width: `100%`,
                                    }),
                                  }),
                                }),
                              }),
                            }),
                          ],
                        }),
                      }),
                      /*#__PURE__*/ f(`section`, {
                        className: `framer-ornj57`,
                        "data-framer-name": `CTA`,
                        children: /*#__PURE__*/ d(`div`, {
                          className: `framer-1n49q9h`,
                          "data-border": !0,
                          "data-framer-name": `Container`,
                          children: [
                            /*#__PURE__*/ d(`div`, {
                              className: `framer-kx996u`,
                              "data-framer-name": `Content`,
                              children: [
                                /*#__PURE__*/ d(`div`, {
                                  className: `framer-1fv0p98`,
                                  "data-framer-name": `Title + Subtitle`,
                                  children: [
                                    /*#__PURE__*/ f(w, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ f(i, {
                                        children: /*#__PURE__*/ d(`h2`, {
                                          className: `framer-styles-preset-1apj62e`,
                                          "data-styles-preset": `V4a6qjpM2`,
                                          dir: `auto`,
                                          style: { "--framer-text-alignment": `left` },
                                          children: [
                                            `The work doesn't stop. `,
                                            /*#__PURE__*/ f(`span`, {
                                              style: {
                                                "--framer-text-color": `var(--token-7a4abf4f-f022-4317-96d1-4d64f8c7d124, rgb(153, 160, 176))`,
                                              },
                                              children: `Neither does Nouva.`,
                                            }),
                                          ],
                                        }),
                                      }),
                                      className: `framer-zy8o1h`,
                                      "data-framer-name": `Title`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `center`,
                                      withExternalLayout: !0,
                                    }),
                                    /*#__PURE__*/ f(w, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ f(i, {
                                        children: /*#__PURE__*/ f(`p`, {
                                          className: `framer-styles-preset-o2x06q`,
                                          "data-styles-preset": `pWARBbc57`,
                                          dir: `auto`,
                                          style: {
                                            "--framer-text-alignment": `left`,
                                            "--framer-text-color": `var(--token-1ef9e3a0-a7df-44ca-bec3-2c6070b20405, rgb(255, 255, 255))`,
                                          },
                                          children: `From your first task to your entire team's workflow — Nouva grows with you.`,
                                        }),
                                      }),
                                      className: `framer-1tp1q2n`,
                                      "data-framer-name": `Subtitle`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `center`,
                                      withExternalLayout: !0,
                                    }),
                                  ],
                                }),
                                /*#__PURE__*/ f(_e, {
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
                                    /*#__PURE__*/ f(b, {
                                      breakpoint: h,
                                      overrides: {
                                        Ue6QXWSr_: { y: (l?.y || 0) + 12167.6 },
                                        uX81zskxr: { y: (l?.y || 0) + 9907.8 },
                                      },
                                      children: /*#__PURE__*/ f(I, {
                                        height: 44,
                                        y: (l?.y || 0) + 10498.8,
                                        children: /*#__PURE__*/ f(M, {
                                          className: `framer-1rjfly-container`,
                                          nodeId: `hkyc0JLh0`,
                                          scopeId: `augiA20Il`,
                                          children: /*#__PURE__*/ f(b, {
                                            breakpoint: h,
                                            overrides: {
                                              Ue6QXWSr_: { gQthYzA39: e[2] },
                                              uX81zskxr: { gQthYzA39: e[1] },
                                            },
                                            children: /*#__PURE__*/ f(qe, {
                                              El9F8HrxX: !1,
                                              gQthYzA39: e[0],
                                              height: `100%`,
                                              id: `hkyc0JLh0`,
                                              jMQ3m6yRn: `Get started free`,
                                              layoutId: `hkyc0JLh0`,
                                              style: { height: `100%` },
                                              variant: Z(`sdqZYQAlU`),
                                              width: `100%`,
                                            }),
                                          }),
                                        }),
                                      }),
                                    }),
                                }),
                              ],
                            }),
                            /*#__PURE__*/ f(`div`, {
                              className: `framer-rcbwji`,
                              "data-framer-name": `Background`,
                              children: /*#__PURE__*/ f(b, {
                                breakpoint: h,
                                overrides: {
                                  Ue6QXWSr_: {
                                    background: {
                                      alt: `Cinematic desert landscape at dusk with a lone silhouette standing before a warm amber glow, surrounded by dark rolling hills and a deep blue sky.`,
                                      fit: `fill`,
                                      intrinsicHeight: 1632,
                                      intrinsicWidth: 2912,
                                      loading: T((l?.y || 0) + 11888.4),
                                      pixelHeight: 1632,
                                      pixelWidth: 2912,
                                      sizes: `min(${l?.width || `100vw`} - 48px, 1120px)`,
                                      src: `../../assets/images/SEp6FrEl6Vgib3aBzRCdawZTbw-8aa886.png`,
                                      srcSet: `../../assets/images/SEp6FrEl6Vgib3aBzRCdawZTbw-b713e5.png 512w,../../assets/images/SEp6FrEl6Vgib3aBzRCdawZTbw-bd418d.png 1024w,../../assets/images/SEp6FrEl6Vgib3aBzRCdawZTbw.png 2048w,../../assets/images/SEp6FrEl6Vgib3aBzRCdawZTbw-8aa886.png 2912w`,
                                    },
                                  },
                                  uX81zskxr: {
                                    background: {
                                      alt: `Cinematic desert landscape at dusk with a lone silhouette standing before a warm amber glow, surrounded by dark rolling hills and a deep blue sky.`,
                                      fit: `fill`,
                                      intrinsicHeight: 1632,
                                      intrinsicWidth: 2912,
                                      loading: T((l?.y || 0) + 9610.4),
                                      pixelHeight: 1632,
                                      pixelWidth: 2912,
                                      sizes: `calc(min(${l?.width || `100vw`} - 48px, 1120px) - 2px)`,
                                      src: `../../assets/images/SEp6FrEl6Vgib3aBzRCdawZTbw-8aa886.png`,
                                      srcSet: `../../assets/images/SEp6FrEl6Vgib3aBzRCdawZTbw-b713e5.png 512w,../../assets/images/SEp6FrEl6Vgib3aBzRCdawZTbw-bd418d.png 1024w,../../assets/images/SEp6FrEl6Vgib3aBzRCdawZTbw.png 2048w,../../assets/images/SEp6FrEl6Vgib3aBzRCdawZTbw-8aa886.png 2912w`,
                                    },
                                  },
                                },
                                children: /*#__PURE__*/ f(F, {
                                  background: {
                                    alt: `Cinematic desert landscape at dusk with a lone silhouette standing before a warm amber glow, surrounded by dark rolling hills and a deep blue sky.`,
                                    fit: `fill`,
                                    intrinsicHeight: 1632,
                                    intrinsicWidth: 2912,
                                    loading: T((l?.y || 0) + 10200.4),
                                    pixelHeight: 1632,
                                    pixelWidth: 2912,
                                    sizes: `min(${l?.width || `100vw`} - 80px, 1120px)`,
                                    src: `../../assets/images/SEp6FrEl6Vgib3aBzRCdawZTbw-8aa886.png`,
                                    srcSet: `../../assets/images/SEp6FrEl6Vgib3aBzRCdawZTbw-b713e5.png 512w,../../assets/images/SEp6FrEl6Vgib3aBzRCdawZTbw-bd418d.png 1024w,../../assets/images/SEp6FrEl6Vgib3aBzRCdawZTbw.png 2048w,../../assets/images/SEp6FrEl6Vgib3aBzRCdawZTbw-8aa886.png 2912w`,
                                  },
                                  className: `framer-15795bc`,
                                }),
                              }),
                            }),
                          ],
                        }),
                      }),
                    ],
                  }),
                }),
                /*#__PURE__*/ f(`div`, { id: `overlay` }),
              ],
            }),
          })
        );
      })),
      (Ao = [
        `.framer-jiuon.framer-lux5qc, .framer-jiuon .framer-lux5qc { display: block; }`,
        `.framer-jiuon.framer-72rtr7 { align-content: center; align-items: center; background-color: var(--token-16f611a0-10c0-49b1-98b2-1a599986ff2e, #fafafa); display: flex; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 1200px; }`,
        `.framer-jiuon .framer-mvy7dn { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-jiuon .framer-lduc42 { align-content: center; align-items: center; background-color: var(--token-16f611a0-10c0-49b1-98b2-1a599986ff2e, #080c12); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: 800px; justify-content: flex-start; min-height: 100vh; overflow: visible; padding: 150px 40px 0px 40px; position: relative; width: 100%; }`,
        `.framer-jiuon .framer-1w549hc { align-content: center; align-items: center; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: 1px; justify-content: flex-start; max-width: 1120px; overflow: visible; padding: 0px; position: sticky; top: 0px; width: 100%; z-index: 1; }`,
        `.framer-jiuon .framer-eyc5c6 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: flex-start; max-width: 1200px; overflow: visible; padding: 0px; position: relative; width: 100%; z-index: 1; }`,
        `.framer-jiuon .framer-1n93bzo { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 16px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
        `.framer-jiuon .framer-qm9f4a, .framer-jiuon .framer-1jfl2pv { --framer-paragraph-spacing: 0px; flex: none; height: auto; max-width: 600px; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-jiuon .framer-1hirrda { --framer-paragraph-spacing: 0px; flex: none; height: auto; max-width: 400px; position: relative; white-space: pre-wrap; width: 100%; will-change: var(--framer-will-change-effect-override, transform); word-break: break-word; word-wrap: break-word; }`,
        `.framer-jiuon .framer-ejenuz-container { flex: none; height: 44px; position: relative; width: auto; will-change: var(--framer-will-change-effect-override, transform); }`,
        `.framer-jiuon .framer-fuffld-container { bottom: 64px; flex: none; height: auto; left: 50%; position: absolute; transform: translateX(-50%); width: auto; will-change: var(--framer-will-change-effect-override, transform); z-index: 5; }`,
        `.framer-jiuon .framer-1e3wfw0 { align-content: center; align-items: center; bottom: 0px; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; justify-content: center; left: 0px; overflow: visible; padding: 0px; position: absolute; right: 0px; top: 0px; z-index: 0; }`,
        `.framer-jiuon .framer-1t3eg77 { -webkit-filter: grayscale(0); -webkit-mask: radial-gradient(98% 100% at 48.1% 0%, #000000 65.47719594594594%, rgba(0, 0, 0, 0) 100%) add; -webkit-user-select: none; bottom: 0px; filter: grayscale(0); flex: none; left: 0px; mask: radial-gradient(98% 100% at 48.1% 0%, rgb(0, 0, 0) 65.47719594594594%, rgba(0, 0, 0, 0) 100%) add; overflow: var(--overflow-clip-fallback, clip); pointer-events: none; position: absolute; right: 0px; top: 0px; user-select: none; will-change: var(--framer-will-change-effect-override, transform); z-index: 0; }`,
        `.framer-jiuon .framer-bvmj99 { align-content: center; align-items: center; background-color: var(--token-16f611a0-10c0-49b1-98b2-1a599986ff2e, #111113); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 48px; height: min-content; justify-content: flex-start; overflow: visible; padding: 96px 40px 96px 40px; position: relative; scroll-margin-top: 40px; width: 100%; }`,
        `.framer-jiuon .framer-u0n3by, .framer-jiuon .framer-1f6e9af, .framer-jiuon .framer-tdxvbz, .framer-jiuon .framer-ut4e8p { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 64px; height: min-content; justify-content: center; max-width: 1120px; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
        `.framer-jiuon .framer-1rdn8q8, .framer-jiuon .framer-12d6gc1, .framer-jiuon .framer-1l0gyhn, .framer-jiuon .framer-14097u7, .framer-jiuon .framer-1xtxbs0, .framer-jiuon .framer-ruopx0 { --framer-paragraph-spacing: 0px; flex: none; height: auto; max-width: 650px; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-jiuon .framer-17uazxl { display: grid; flex: none; gap: 16px 16px; grid-auto-rows: min-content; grid-template-columns: repeat(3, minmax(50px, 1fr)); grid-template-rows: repeat(1, min-content); height: min-content; justify-content: center; max-width: 900px; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
        `.framer-jiuon .framer-6m165r, .framer-jiuon .framer-twcpdz { align-content: center; align-items: center; align-self: start; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: center; justify-self: start; overflow: visible; padding: 0px 0px 48px 0px; position: relative; width: 100%; }`,
        `.framer-jiuon .framer-1vrhrni, .framer-jiuon .framer-11ao4on, .framer-jiuon .framer-1kf4w0r { --border-bottom-width: 1px; --border-color: var(--token-891636ab-fba1-4e2b-b7de-942af9e88b66, rgba(255, 255, 255, 0.05)); --border-left-width: 1px; --border-right-width: 1px; --border-style: solid; --border-top-width: 1px; align-content: flex-start; align-items: flex-start; background-color: var(--token-8c339a8e-efec-400b-a87f-40a292101076, #18181b); border-bottom-left-radius: 16px; border-bottom-right-radius: 16px; border-top-left-radius: 16px; border-top-right-radius: 16px; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; height: 320px; justify-content: space-between; overflow: var(--overflow-clip-fallback, clip); padding: 32px 24px 32px 24px; position: relative; width: 1px; will-change: var(--framer-will-change-override, transform); }`,
        `.framer-jiuon .framer-g0i7bx-container, .framer-jiuon .framer-18g1yox-container, .framer-jiuon .framer-4mll8a-container, .framer-jiuon .framer-mmgmpa-container, .framer-jiuon .framer-1wuhaeq-container, .framer-jiuon .framer-16euzny-container, .framer-jiuon .framer-1izk7fl-container, .framer-jiuon .framer-ire1o1-container, .framer-jiuon .framer-1my9cxj-container, .framer-jiuon .framer-9jkw3t-container, .framer-jiuon .framer-rqx71j-container { flex: none; height: auto; position: relative; width: auto; }`,
        `.framer-jiuon .framer-1r0hhzf, .framer-jiuon .framer-15flvaz, .framer-jiuon .framer-1ab9sup { --framer-link-text-color: #0099ff; --framer-link-text-decoration: underline; flex: none; height: auto; max-width: 95%; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-jiuon .framer-16kaz9u { align-content: center; align-items: center; align-self: start; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: center; justify-self: start; overflow: visible; padding: 48px 0px 0px 0px; position: relative; width: 100%; }`,
        `.framer-jiuon .framer-xdp9dy { align-content: center; align-items: center; background-color: var(--token-16f611a0-10c0-49b1-98b2-1a599986ff2e, #111113); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 64px; height: min-content; justify-content: flex-start; overflow: visible; padding: 96px 40px 128px 40px; position: relative; width: 100%; }`,
        `.framer-jiuon .framer-pakwwk, .framer-jiuon .framer-18y26mf, .framer-jiuon .framer-xvogyv, .framer-jiuon .framer-6n4fyf, .framer-jiuon .framer-1rytufy { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 12px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
        `.framer-jiuon .framer-1vcg3db { display: grid; flex: none; gap: 16px 16px; grid-auto-rows: minmax(0, 1fr); grid-template-columns: repeat(3, minmax(50px, 1fr)); grid-template-rows: repeat(1, minmax(0, 1fr)); height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
        `.framer-jiuon .framer-198hnnk-container, .framer-jiuon .framer-1mgqm28-container, .framer-jiuon .framer-xb60yn-container { align-self: start; flex: none; height: 100%; justify-self: start; position: relative; width: 100%; }`,
        `.framer-jiuon .framer-mf59o3 { align-content: center; align-items: center; background-color: var(--token-16f611a0-10c0-49b1-98b2-1a599986ff2e, #111113); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 60px; height: min-content; justify-content: center; overflow: visible; padding: 96px 40px 96px 40px; position: relative; scroll-margin-top: 75px; width: 100%; }`,
        `.framer-jiuon .framer-1d3zvzf { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; max-width: 1120px; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
        `.framer-jiuon .framer-fs42gf { --framer-paragraph-spacing: 0px; flex: none; height: auto; max-width: 660px; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-jiuon .framer-1wl4cqr { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 100%; z-index: 1; }`,
        `.framer-jiuon .framer-1tqla3z, .framer-jiuon .framer-1g0bg6h, .framer-jiuon .framer-52luyq { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: 100vh; justify-content: center; overflow: visible; padding: 0px; position: sticky; top: 0px; width: 100%; z-index: 1; }`,
        `.framer-jiuon .framer-pjovfv-container, .framer-jiuon .framer-9t5sau-container, .framer-jiuon .framer-1udr1c4-container { flex: 1 0 0px; height: auto; position: relative; width: 1px; z-index: 1; }`,
        `.framer-jiuon .framer-d0qh2z, .framer-jiuon .framer-141oof1 { align-content: center; align-items: center; background-color: var(--token-16f611a0-10c0-49b1-98b2-1a599986ff2e, #111113); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 64px; height: min-content; justify-content: flex-start; overflow: visible; padding: 96px 40px 96px 40px; position: relative; scroll-margin-top: 40px; width: 100%; }`,
        `.framer-jiuon .framer-bt5mhr { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 16px; height: min-content; justify-content: flex-start; max-width: 1600px; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
        `.framer-jiuon .framer-1eh1t1l { --border-bottom-width: 1px; --border-color: var(--token-891636ab-fba1-4e2b-b7de-942af9e88b66, rgba(255, 255, 255, 0.05)); --border-left-width: 1px; --border-right-width: 1px; --border-style: solid; --border-top-width: 1px; align-content: flex-start; align-items: flex-start; align-self: stretch; background-color: var(--token-16f611a0-10c0-49b1-98b2-1a599986ff2e, #080c12); border-bottom-left-radius: 16px; border-bottom-right-radius: 16px; border-top-left-radius: 16px; border-top-right-radius: 16px; display: flex; flex: 0.3 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: auto; justify-content: flex-start; overflow: hidden; padding: 32px 24px 32px 24px; position: relative; width: 1px; will-change: var(--framer-will-change-override, transform); }`,
        `.framer-jiuon .framer-oki2ke { align-content: flex-start; align-items: flex-start; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 32px; height: 1px; justify-content: flex-end; overflow: hidden; padding: 0px; position: relative; width: 100%; z-index: 4; }`,
        `.framer-jiuon .framer-85ckck { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 12px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-jiuon .framer-pkfnpa { --framer-link-text-color: #0099ff; --framer-link-text-decoration: underline; --framer-text-wrap-override: balance; flex: none; height: auto; position: relative; width: 100%; }`,
        `.framer-jiuon .framer-yaskpw-container { flex: none; height: 44px; position: relative; width: 100%; }`,
        `.framer-jiuon .framer-1yu5wfk { -webkit-user-select: none; align-content: center; align-items: center; background-color: var(--token-8c339a8e-efec-400b-a87f-40a292101076, #0e131d); border-bottom-left-radius: 16px; border-bottom-right-radius: 16px; border-top-left-radius: 16px; border-top-right-radius: 16px; bottom: 1px; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; justify-content: center; left: 1px; overflow: hidden; padding: 0px; pointer-events: none; position: absolute; right: 1px; top: 1px; user-select: none; will-change: var(--framer-will-change-override, transform); z-index: 1; }`,
        `.framer-jiuon .framer-aryiu { -webkit-filter: grayscale(0); -webkit-mask: radial-gradient(98% 100% at 48.1% 0%, #000000 65.47719594594594%, rgba(0, 0, 0, 0) 100%) add; bottom: 0px; filter: grayscale(0); flex: none; left: 0px; mask: radial-gradient(98% 100% at 48.1% 0%, rgb(0, 0, 0) 65.47719594594594%, rgba(0, 0, 0, 0) 100%) add; overflow: var(--overflow-clip-fallback, clip); position: absolute; right: 0px; top: 0px; will-change: var(--framer-will-change-filter-override, filter); z-index: 0; }`,
        `.framer-jiuon .framer-4ut3md { display: grid; flex: 0.7 0 0px; gap: 16px 16px; grid-auto-rows: min-content; grid-template-columns: repeat(2, minmax(50px, 1fr)); grid-template-rows: repeat(2, min-content); height: min-content; justify-content: center; overflow: hidden; padding: 0px; position: relative; width: 1px; }`,
        `.framer-jiuon .framer-3ur3dx-container, .framer-jiuon .framer-14osq8l-container, .framer-jiuon .framer-aavf2w-container, .framer-jiuon .framer-wf5304-container, .framer-jiuon .framer-1vgt4y8-container, .framer-jiuon .framer-5zsq4g-container { align-self: start; flex: none; height: auto; justify-self: start; position: relative; width: 100%; }`,
        `.framer-jiuon .framer-6giyz9, .framer-jiuon .framer-fnvbs4 { align-content: center; align-items: center; background-color: var(--token-16f611a0-10c0-49b1-98b2-1a599986ff2e, #111113); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 64px; height: min-content; justify-content: flex-start; overflow: visible; padding: 96px 40px 96px 40px; position: relative; width: 100%; }`,
        `.framer-jiuon .framer-18n4rt, .framer-jiuon .framer-h321a { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 64px; height: min-content; justify-content: center; max-width: 1120px; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-jiuon .framer-g5goul, .framer-jiuon .framer-1josz7z { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 12px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
        `.framer-jiuon .framer-e825d9 { --border-bottom-width: 1px; --border-color: var(--token-891636ab-fba1-4e2b-b7de-942af9e88b66, rgba(255, 255, 255, 0.05)); --border-left-width: 1px; --border-right-width: 1px; --border-style: solid; --border-top-width: 1px; align-content: flex-start; align-items: flex-start; background-color: var(--token-8c339a8e-efec-400b-a87f-40a292101076, #18181b); border-bottom-left-radius: 16px; border-bottom-right-radius: 16px; border-top-left-radius: 16px; border-top-right-radius: 16px; cursor: default; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; max-width: 900px; overflow: hidden; padding: 12px; position: relative; width: 100%; will-change: var(--framer-will-change-override, transform); }`,
        `.framer-jiuon .framer-7v7539 { align-content: flex-start; align-items: flex-start; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 32px; height: min-content; justify-content: flex-start; overflow: hidden; padding: 24px; position: relative; width: 1px; }`,
        `.framer-jiuon .framer-ou3wzp, .framer-jiuon .framer-zy8o1h { --framer-paragraph-spacing: 0px; flex: none; height: auto; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-jiuon .framer-1l0aaq3, .framer-jiuon .framer-mh9q43 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 12px; height: min-content; justify-content: center; overflow: hidden; padding: 0px; position: relative; width: 100%; }`,
        `.framer-jiuon .framer-1727ida, .framer-jiuon .framer-1aiph29, .framer-jiuon .framer-1sati9c, .framer-jiuon .framer-luexwd, .framer-jiuon .framer-1y5g3bn, .framer-jiuon .framer-1cbjbmh, .framer-jiuon .framer-w5r8gm, .framer-jiuon .framer-180sc4t, .framer-jiuon .framer-gaatp, .framer-jiuon .framer-qmyhx9, .framer-jiuon .framer-i1witw, .framer-jiuon .framer-16vrre4 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 8px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
        `.framer-jiuon .framer-b2jp02, .framer-jiuon .framer-1541ni0, .framer-jiuon .framer-cj22jq, .framer-jiuon .framer-4eg928, .framer-jiuon .framer-i8bttl, .framer-jiuon .framer-nhkxfi { --1ww558a: 1.5; --4rxgx6: var(--token-7a4abf4f-f022-4317-96d1-4d64f8c7d124, #99a0b0); aspect-ratio: 1 / 1; flex: none; height: auto; position: relative; width: 16px; }`,
        `.framer-jiuon .framer-18wp9yh, .framer-jiuon .framer-18331ya, .framer-jiuon .framer-1krgpv8, .framer-jiuon .framer-1m3wgky, .framer-jiuon .framer-7aiw5d, .framer-jiuon .framer-1b5yhhp, .framer-jiuon .framer-1ocnq0q, .framer-jiuon .framer-5rwltf, .framer-jiuon .framer-bnm0bq, .framer-jiuon .framer-1k5b7if, .framer-jiuon .framer-13ob88a, .framer-jiuon .framer-hzl1zm { --framer-paragraph-spacing: 0px; flex: 1 0 0px; height: auto; position: relative; white-space: pre-wrap; width: 1px; word-break: break-word; word-wrap: break-word; }`,
        `.framer-jiuon .framer-127rswe { --border-bottom-width: 1px; --border-color: var(--token-891636ab-fba1-4e2b-b7de-942af9e88b66, rgba(255, 255, 255, 0.05)); --border-left-width: 1px; --border-right-width: 1px; --border-style: solid; --border-top-width: 1px; align-content: flex-start; align-items: flex-start; background-color: var(--token-dc4f0308-0071-46a7-8845-1ba146977b2b, #121926); border-bottom-left-radius: 10px; border-bottom-right-radius: 10px; border-top-left-radius: 10px; border-top-right-radius: 10px; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 32px; height: min-content; justify-content: flex-start; overflow: hidden; padding: 24px; position: relative; width: 1px; will-change: var(--framer-will-change-override, transform); }`,
        `.framer-jiuon .framer-1sh9stm { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 12px; height: min-content; justify-content: center; overflow: hidden; padding: 0px; position: relative; width: 100%; z-index: 1; }`,
        `.framer-jiuon .framer-1q2lba3, .framer-jiuon .framer-i9jach, .framer-jiuon .framer-1xxcsax, .framer-jiuon .framer-jnzaxh, .framer-jiuon .framer-1qgpqr9, .framer-jiuon .framer-1nq7prf { --1ww558a: 1.5; --4rxgx6: var(--token-1ef9e3a0-a7df-44ca-bec3-2c6070b20405, #ffffff); aspect-ratio: 1 / 1; flex: none; height: auto; position: relative; width: 16px; }`,
        `.framer-jiuon .framer-nukwf { -webkit-mask: linear-gradient(90deg, rgba(0, 0, 0, 0) 25%, rgba(0,0,0,1) 109.00000000000001%) add; -webkit-user-select: none; border-bottom-left-radius: 9px; border-bottom-right-radius: 9px; border-top-left-radius: 9px; border-top-right-radius: 9px; bottom: 1px; flex: none; left: 1px; mask: linear-gradient(90deg, rgba(0, 0, 0, 0) 25%, rgba(0,0,0,1) 109.00000000000001%) add; overflow: var(--overflow-clip-fallback, clip); pointer-events: none; position: absolute; right: 1px; top: 1px; user-select: none; will-change: var(--framer-will-change-override, transform); z-index: 0; }`,
        `.framer-jiuon .framer-1r4322f { -webkit-mask: linear-gradient(0deg, rgba(0, 0, 0, 0) 0%, rgba(0,0,0,1) 28.000000000000004%) add; align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 16px; height: min-content; justify-content: center; mask: linear-gradient(0deg, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 28.000000000000004%) add; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
        `.framer-jiuon .framer-1sbraay, .framer-jiuon .framer-10tahoq, .framer-jiuon .framer-1mx4n3p { align-content: flex-start; align-items: flex-start; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 16px; height: min-content; justify-content: center; padding: 0px; position: relative; width: 1px; }`,
        `.framer-jiuon .framer-run0b8-container, .framer-jiuon .framer-1m83wkd-container, .framer-jiuon .framer-14369yh-container, .framer-jiuon .framer-14pjuor-container, .framer-jiuon .framer-1trxqx0-container { flex: none; height: auto; position: relative; width: 100%; }`,
        `.framer-jiuon .framer-150nvmh { --framer-link-text-color: #0099ff; --framer-link-text-decoration: underline; --framer-text-wrap-override: balance; flex: none; height: auto; position: relative; width: auto; }`,
        `.framer-jiuon .framer-d2xpx9-container { flex: none; height: 48px; max-width: 600px; position: relative; width: 100%; z-index: 1; }`,
        `.framer-jiuon .framer-93ujrm { align-content: center; align-items: center; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 64px; height: 35px; justify-content: center; overflow: hidden; padding: 0px; position: relative; width: min-content; }`,
        `.framer-jiuon .framer-zkoe3n { flex: none; height: 16px; position: relative; width: 124px; }`,
        `.framer-jiuon .framer-1klpsb1 { flex: none; height: 17px; position: relative; width: 146px; }`,
        `.framer-jiuon .framer-1ffy9bu { flex: none; height: 20px; position: relative; width: 83px; }`,
        `.framer-jiuon .framer-1r12r85 { flex: none; height: 25px; position: relative; width: 95px; }`,
        `.framer-jiuon .framer-1t60tan { flex: none; height: 23px; position: relative; width: 113px; }`,
        `.framer-jiuon .framer-vnnery { align-content: center; align-items: center; background-color: var(--token-16f611a0-10c0-49b1-98b2-1a599986ff2e, #09090b); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 64px; height: min-content; justify-content: flex-start; overflow: visible; padding: 96px 40px 96px 40px; position: relative; scroll-margin-top: 40px; width: 100%; }`,
        `.framer-jiuon .framer-1is0rml { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 64px; height: min-content; justify-content: flex-start; max-width: 1120px; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
        `.framer-jiuon .framer-ornj57 { align-content: center; align-items: center; background-color: var(--token-16f611a0-10c0-49b1-98b2-1a599986ff2e, #09090b); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 64px; height: min-content; justify-content: flex-start; overflow: visible; padding: 96px 40px 96px 40px; position: relative; width: 100%; }`,
        `.framer-jiuon .framer-1n49q9h { --border-bottom-width: 1px; --border-color: var(--token-891636ab-fba1-4e2b-b7de-942af9e88b66, rgba(255, 255, 255, 0.03)); --border-left-width: 1px; --border-right-width: 1px; --border-style: solid; --border-top-width: 1px; align-content: center; align-items: center; border-bottom-left-radius: 16px; border-bottom-right-radius: 16px; border-top-left-radius: 16px; border-top-right-radius: 16px; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 40px; height: min-content; justify-content: center; max-width: 1120px; min-height: 400px; overflow: hidden; padding: 96px 40px 96px 40px; position: relative; width: 100%; will-change: var(--framer-will-change-override, transform); }`,
        `.framer-jiuon .framer-kx996u { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; z-index: 1; }`,
        `.framer-jiuon .framer-1fv0p98 { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 12px; height: min-content; justify-content: flex-start; max-width: 600px; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
        `.framer-jiuon .framer-1tp1q2n { --framer-paragraph-spacing: 0px; flex: none; height: auto; max-width: 360px; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-jiuon .framer-1rjfly-container { flex: none; height: 44px; position: relative; width: auto; }`,
        `.framer-jiuon .framer-rcbwji { align-content: center; align-items: center; background-color: var(--token-8c339a8e-efec-400b-a87f-40a292101076, #0e131d); border-bottom-left-radius: 15px; border-bottom-right-radius: 15px; border-top-left-radius: 15px; border-top-right-radius: 15px; bottom: 0px; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; justify-content: center; left: 0px; overflow: visible; padding: 0px; position: absolute; right: 0px; top: 0px; z-index: 0; }`,
        `.framer-jiuon .framer-15795bc { -webkit-filter: grayscale(0); -webkit-mask: radial-gradient(98% 100% at 48.1% 0%, #000000 65.47719594594594%, rgba(0, 0, 0, 0) 100%) add; -webkit-user-select: none; bottom: 0px; filter: grayscale(0); flex: none; left: 0px; mask: radial-gradient(98% 100% at 48.1% 0%, rgb(0, 0, 0) 65.47719594594594%, rgba(0, 0, 0, 0) 100%) add; overflow: var(--overflow-clip-fallback, clip); pointer-events: none; position: absolute; right: 0px; top: 0px; user-select: none; will-change: var(--framer-will-change-filter-override, filter); z-index: 0; }`,
        ...Tt,
        ...Re,
        ...dt,
        ...Be,
        ...xt,
        ...We,
        `.framer-jiuon[data-border="true"]::after, .framer-jiuon [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; corner-shape: inherit; pointer-events: none; }`,
        `@media (min-width: 810px) and (max-width: 1199.98px) { .framer-jiuon.framer-72rtr7 { width: 810px; } .framer-jiuon .framer-lduc42 { padding: 150px 24px 0px 24px; } .framer-jiuon .framer-bvmj99, .framer-jiuon .framer-xdp9dy, .framer-jiuon .framer-mf59o3, .framer-jiuon .framer-d0qh2z, .framer-jiuon .framer-141oof1 { padding: 96px 24px 96px 24px; } .framer-jiuon .framer-1vrhrni, .framer-jiuon .framer-11ao4on, .framer-jiuon .framer-1kf4w0r { padding: 24px 18px 24px 18px; } .framer-jiuon .framer-1vcg3db { grid-template-columns: repeat(2, minmax(50px, 1fr)); } .framer-jiuon .framer-198hnnk-container, .framer-jiuon .framer-1mgqm28-container, .framer-jiuon .framer-xb60yn-container { height: auto; } .framer-jiuon .framer-1d3zvzf { gap: 64px; } .framer-jiuon .framer-1wl4cqr { gap: 32px; justify-content: center; } .framer-jiuon .framer-1tqla3z, .framer-jiuon .framer-1g0bg6h, .framer-jiuon .framer-52luyq { height: min-content; position: relative; top: unset; } .framer-jiuon .framer-pjovfv-container, .framer-jiuon .framer-9t5sau-container, .framer-jiuon .framer-1udr1c4-container { max-width: 1000px; } .framer-jiuon .framer-bt5mhr { flex-direction: column; } .framer-jiuon .framer-1eh1t1l { align-self: unset; flex: none; height: 400px; order: 1; width: 100%; } .framer-jiuon .framer-1yu5wfk { border-bottom-left-radius: 15px; border-bottom-right-radius: 15px; border-top-left-radius: 15px; border-top-right-radius: 15px; } .framer-jiuon .framer-4ut3md { flex: none; order: 0; width: 100%; } .framer-jiuon .framer-6giyz9, .framer-jiuon .framer-fnvbs4, .framer-jiuon .framer-vnnery, .framer-jiuon .framer-ornj57 { gap: 48px; padding: 96px 24px 96px 24px; } .framer-jiuon .framer-1l0gyhn { max-width: 550px; } .framer-jiuon .framer-zy8o1h { max-width: 420px; } .framer-jiuon .framer-rcbwji { bottom: 1px; left: 1px; overflow: hidden; right: 1px; top: 1px; will-change: var(--framer-will-change-override, transform); }}`,
        `@media (max-width: 809.98px) { .framer-jiuon.framer-72rtr7 { width: 390px; } .framer-jiuon .framer-lduc42 { padding: 150px 24px 0px 24px; } .framer-jiuon .framer-1w549hc { position: relative; top: unset; } .framer-jiuon .framer-eyc5c6 { justify-content: center; } .framer-jiuon .framer-bvmj99, .framer-jiuon .framer-xdp9dy, .framer-jiuon .framer-mf59o3, .framer-jiuon .framer-141oof1, .framer-jiuon .framer-ornj57 { padding: 96px 24px 96px 24px; } .framer-jiuon .framer-u0n3by, .framer-jiuon .framer-1f6e9af, .framer-jiuon .framer-1d3zvzf, .framer-jiuon .framer-tdxvbz, .framer-jiuon .framer-18n4rt, .framer-jiuon .framer-h321a, .framer-jiuon .framer-ut4e8p, .framer-jiuon .framer-1is0rml { gap: 48px; } .framer-jiuon .framer-17uazxl { grid-template-columns: repeat(1, minmax(50px, 1fr)); } .framer-jiuon .framer-6m165r, .framer-jiuon .framer-16kaz9u, .framer-jiuon .framer-twcpdz { padding: 0px; } .framer-jiuon .framer-1vrhrni, .framer-jiuon .framer-11ao4on, .framer-jiuon .framer-1kf4w0r { height: 300px; padding: 24px 18px 24px 18px; } .framer-jiuon .framer-1vcg3db { align-content: center; align-items: center; display: flex; flex-direction: column; flex-wrap: nowrap; justify-content: flex-start; } .framer-jiuon .framer-198hnnk-container, .framer-jiuon .framer-1mgqm28-container, .framer-jiuon .framer-xb60yn-container { align-self: unset; height: auto; } .framer-jiuon .framer-1wl4cqr { gap: 16px; } .framer-jiuon .framer-1tqla3z, .framer-jiuon .framer-1g0bg6h, .framer-jiuon .framer-52luyq { height: min-content; position: relative; top: unset; } .framer-jiuon .framer-d0qh2z, .framer-jiuon .framer-6giyz9, .framer-jiuon .framer-fnvbs4, .framer-jiuon .framer-vnnery { gap: 48px; padding: 96px 24px 96px 24px; } .framer-jiuon .framer-bt5mhr, .framer-jiuon .framer-e825d9 { flex-direction: column; } .framer-jiuon .framer-1eh1t1l { align-self: unset; flex: none; height: 400px; order: 1; padding: 32px 20px 32px 20px; width: 100%; } .framer-jiuon .framer-1yu5wfk { border-bottom-left-radius: unset; border-bottom-right-radius: unset; border-top-left-radius: unset; border-top-right-radius: unset; bottom: 0px; left: 0px; right: 0px; top: 0px; will-change: unset; } .framer-jiuon .framer-4ut3md { flex: none; grid-template-columns: repeat(1, minmax(50px, 1fr)); order: 0; width: 100%; } .framer-jiuon .framer-7v7539, .framer-jiuon .framer-127rswe { flex: none; width: 100%; } .framer-jiuon .framer-1n49q9h { padding: 64px 24px 64px 24px; } .framer-jiuon .framer-rcbwji { border-bottom-left-radius: unset; border-bottom-right-radius: unset; border-top-left-radius: unset; border-top-right-radius: unset; }}`,
      ]),
      (jo = C(ko, Ao, `framer-jiuon`)),
      (jo.displayName = `Home`),
      (jo.defaultProps = { height: 10743.5, width: 1200 }),
      Ce(
        jo,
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
          ...Aa,
          ...Ma,
          ...Ia,
          ...La,
          ...Ra,
          ...za,
          ...Ba,
          ...Va,
          ...Ha,
          ...Ua,
          ...Wa,
          ...Ga,
          ...Ka,
          ...qa,
          ...j(wt),
          ...j(He),
          ...j(mt),
          ...j(Ve),
          ...j(St),
          ...j(Ge),
        ],
        { supportsExplicitInterCodegen: !0 }
      ),
      (jo.loader = {
        load: (e, t) => {
          let n = t.locale,
            r = t.priority,
            i = R.get(go(), n, r),
            a = R.get(_o(), n, r),
            o = R.get(bo(), n, r),
            s = R.get(xo(), n, r),
            c = R.get(So(), n, r);
          return xe(
            [
              () => i.preload(),
              () => a.preload(),
              () => o.preload(),
              () => s.preload(),
              () => c.preload(),
              () => O(qe, {}, t),
              () => O(yt, {}, t),
              () => O(et, {}, t),
              () => O(rt, {}, t),
              () => O(ht, {}, t),
              () => O(ot, {}, t),
              () => O(Fe, {}, t),
              () => O(vt, {}, t),
              () => O(pt, {}, t),
              async () => {
                let e = (await N(() => i.readMaybeAsync(), t)) ?? [];
                return xe(
                  e.flatMap((e) => () => O(lt, {}, t)),
                  t
                );
              },
              async () => {
                let e = (await N(() => o.readMaybeAsync(), t)) ?? [];
                return xe(
                  e.flatMap((e) => () => O(lt, {}, t)),
                  t
                );
              },
              async () => {
                let e = (await N(() => c.readMaybeAsync(), t)) ?? [];
                return xe(
                  e.flatMap((e) => () => O(lt, {}, t)),
                  t
                );
              },
            ],
            t
          );
        },
      }),
      (Mo = {
        exports: {
          Props: { type: `tsType`, annotations: { framerContractVersion: `1` } },
          queryParamNames: { type: `variable`, annotations: { framerContractVersion: `1` } },
          default: {
            type: `reactComponent`,
            name: `FrameraugiA20Il`,
            slots: [],
            annotations: {
              framerResponsiveScreen: `true`,
              framerScrollSections: `{"hfnUkahzr":{"pattern":":hfnUkahzr","name":"hero"},"NaRQBQQTm":{"pattern":":NaRQBQQTm","name":"benefits"},"cxd8oMBHa":{"pattern":":cxd8oMBHa","name":"features"},"bzTXWt2Uk":{"pattern":":bzTXWt2Uk","name":"sticky-container-1"},"SW2EJl4ld":{"pattern":":SW2EJl4ld","name":"sticky-container-2"},"IoC4zWlMZ":{"pattern":":IoC4zWlMZ","name":"sticky-container-3"},"BjWTBQtim":{"pattern":":BjWTBQtim","name":"benefits"},"P4Z2SoAIK":{"pattern":":P4Z2SoAIK","name":"pricing"},"RWILkE9kk":{"pattern":":RWILkE9kk","name":"faq"}}`,
              framerCanvasComponentVariantDetails: `{"propertyName":"variant","data":{"default":{"layout":["fixed","auto"]},"uX81zskxr":{"layout":["fixed","auto"]},"Ue6QXWSr_":{"layout":["fixed","auto"]}}}`,
              framerContractVersion: `1`,
              framerLayoutTemplateFlowEffect: `true`,
              framerColorSyntax: `true`,
              framerImmutableVariables: `true`,
              framerIntrinsicHeight: `10743.5`,
              framerIntrinsicWidth: `1200`,
              framerAcceptsLayoutTemplate: `true`,
              framerDisplayContentsDiv: `false`,
              framerAutoSizeImages: `true`,
              framerComponentViewportWidth: `true`,
            },
          },
          __FramerMetadata__: { type: `variable` },
        },
      }));
  }))();
}
No();
export { Mo as __FramerMetadata__, jo as default, Xa as queryParamNames };
//# sourceMappingURL=iS1BMuOim4geTsokdlW5OoLz3yhXnEsrb66TnxcwG9c.BB0utOdz.mjs.map
