import { t as e } from "./rolldown-runtime.Bi-D_2cA.mjs";
import {
  F as t,
  L as n,
  M as r,
  R as i,
  T as a,
  _ as o,
  b as s,
  j as c,
  k as l,
  l as u,
  o as d,
  p as f,
  s as p,
  w as ee,
  y as te,
  z as m,
} from "./react.BF5K0J5z.mjs";
import { C as h, P as ne, a as re, r as ie, t as ae } from "./motion.Cn2ykAj0.mjs";
import {
  A as g,
  D as oe,
  Dt as _,
  E as se,
  Et as v,
  J as ce,
  K as le,
  M as ue,
  Pt as de,
  V as y,
  dt as fe,
  k as pe,
  o as b,
  v as me,
  wt as he,
  yt as ge,
} from "./framer.Dcw9ntq7.mjs";
import { c as _e, l as ve, o as x, s as ye } from "./toplevel-deps.D1h51CO2.mjs";
import { i as be, n as xe, r as Se, t as Ce } from "./udeOexs7K.BdznYgY1.mjs";
function we(e) {
  return e;
}
function Te(e) {
  return e;
}
function Ee(e) {}
function De(e) {
  throw Error();
}
function Oe(e) {}
function ke(e) {
  let t = Object.values(e).filter((e) => typeof e == `number`);
  return Object.entries(e)
    .filter(([e, n]) => t.indexOf(+e) === -1)
    .map(([e, t]) => t);
}
function S(e, t = `|`) {
  return e.map((e) => N(e)).join(t);
}
function C(e, t) {
  return typeof t == `bigint` ? t.toString() : t;
}
function w(e) {
  return {
    get value() {
      {
        let t = e();
        return (Object.defineProperty(this, "value", { value: t }), t);
      }
    },
  };
}
function Ae(e) {
  return e == null;
}
function je(e) {
  let t = +!!e.startsWith(`^`),
    n = e.endsWith(`$`) ? e.length - 1 : e.length;
  return e.slice(t, n);
}
function Me(e, t) {
  let n = (e.toString().split(`.`)[1] || ``).length,
    r = t.toString(),
    i = (r.split(`.`)[1] || ``).length;
  if (i === 0 && /\d?e-\d?/.test(r)) {
    let e = r.match(/\d?e-(\d?)/);
    e?.[1] && (i = Number.parseInt(e[1]));
  }
  let a = n > i ? n : i;
  return (
    (Number.parseInt(e.toFixed(a).replace(`.`, ``)) %
      Number.parseInt(t.toFixed(a).replace(`.`, ``))) /
    10 ** a
  );
}
function T(e, t, n) {
  let r;
  Object.defineProperty(e, t, {
    get() {
      if (r !== Ye) return (r === void 0 && ((r = Ye), (r = n())), r);
    },
    set(n) {
      Object.defineProperty(e, t, { value: n });
    },
    configurable: !0,
  });
}
function E(e, t, n) {
  Object.defineProperty(e, t, { value: n, writable: !0, enumerable: !0, configurable: !0 });
}
function D(...e) {
  let t = {};
  for (let n of e) {
    let e = Object.getOwnPropertyDescriptors(n);
    Object.assign(t, e);
  }
  return Object.defineProperties({}, t);
}
function Ne(e) {
  return D(e._zod.def);
}
function Pe(e, t) {
  return t ? t.reduce((e, t) => e?.[t], e) : e;
}
function Fe(e) {
  let t = Object.keys(e),
    n = t.map((t) => e[t]);
  return Promise.all(n).then((e) => {
    let n = {};
    for (let r = 0; r < t.length; r++) n[t[r]] = e[r];
    return n;
  });
}
function Ie(e = 10) {
  let t = ``;
  for (let n = 0; n < e; n++) t += `abcdefghijklmnopqrstuvwxyz`[Math.floor(Math.random() * 26)];
  return t;
}
function Le(e) {
  return JSON.stringify(e);
}
function O(e) {
  return typeof e == `object` && !!e && !Array.isArray(e);
}
function k(e) {
  if (O(e) === !1) return !1;
  let t = e.constructor;
  if (t === void 0) return !0;
  let n = t.prototype;
  return O(n) !== !1 && Object.prototype.hasOwnProperty.call(n, `isPrototypeOf`) !== !1;
}
function Re(e) {
  let t = 0;
  for (let n in e) Object.prototype.hasOwnProperty.call(e, n) && t++;
  return t;
}
function A(e) {
  return e.replace(/[.*+?^${}()|[\]\\]/g, `\\$&`);
}
function j(e, t, n) {
  let r = new e._zod.constr(t ?? e._zod.def);
  return ((t && !n?.parent) || (r._zod.parent = e), r);
}
function M(e) {
  let t = e;
  if (!t) return {};
  if (typeof t == `string`) return { error: () => t };
  if (t?.message !== void 0) {
    if (t?.error !== void 0) throw Error("Cannot specify both `message` and `error` params");
    t.error = t.message;
  }
  return (delete t.message, typeof t.error == `string` ? { ...t, error: () => t.error } : t);
}
function ze(e) {
  let t;
  return new Proxy(
    {},
    {
      get(n, r, i) {
        return ((t ??= e()), Reflect.get(t, r, i));
      },
      set(n, r, i, a) {
        return ((t ??= e()), Reflect.set(t, r, i, a));
      },
      has(n, r) {
        return ((t ??= e()), Reflect.has(t, r));
      },
      deleteProperty(n, r) {
        return ((t ??= e()), Reflect.deleteProperty(t, r));
      },
      ownKeys(n) {
        return ((t ??= e()), Reflect.ownKeys(t));
      },
      getOwnPropertyDescriptor(n, r) {
        return ((t ??= e()), Reflect.getOwnPropertyDescriptor(t, r));
      },
      defineProperty(n, r, i) {
        return ((t ??= e()), Reflect.defineProperty(t, r, i));
      },
    }
  );
}
function N(e) {
  return typeof e == `bigint` ? e.toString() + `n` : typeof e == `string` ? `"${e}"` : `${e}`;
}
function Be(e) {
  return Object.keys(e).filter(
    (t) => e[t]._zod.optin === `optional` && e[t]._zod.optout === `optional`
  );
}
function Ve(e, t) {
  let n = e._zod.def;
  return j(
    e,
    D(e._zod.def, {
      get shape() {
        let e = {};
        for (let r in t) {
          if (!(r in n.shape)) throw Error(`Unrecognized key: "${r}"`);
          t[r] && (e[r] = n.shape[r]);
        }
        return (E(this, `shape`, e), e);
      },
      checks: [],
    })
  );
}
function He(e, t) {
  let n = e._zod.def;
  return j(
    e,
    D(e._zod.def, {
      get shape() {
        let r = { ...e._zod.def.shape };
        for (let e in t) {
          if (!(e in n.shape)) throw Error(`Unrecognized key: "${e}"`);
          t[e] && delete r[e];
        }
        return (E(this, `shape`, r), r);
      },
      checks: [],
    })
  );
}
function Ue(e, t) {
  if (!k(t)) throw Error(`Invalid input to extend: expected a plain object`);
  return j(
    e,
    D(e._zod.def, {
      get shape() {
        let n = { ...e._zod.def.shape, ...t };
        return (E(this, `shape`, n), n);
      },
      checks: [],
    })
  );
}
function P(e, t) {
  return j(
    e,
    D(e._zod.def, {
      get shape() {
        let n = { ...e._zod.def.shape, ...t._zod.def.shape };
        return (E(this, `shape`, n), n);
      },
      get catchall() {
        return t._zod.def.catchall;
      },
      checks: [],
    })
  );
}
function F(e, t, n) {
  return j(
    t,
    D(t._zod.def, {
      get shape() {
        let r = t._zod.def.shape,
          i = { ...r };
        if (n)
          for (let t in n) {
            if (!(t in r)) throw Error(`Unrecognized key: "${t}"`);
            n[t] && (i[t] = e ? new e({ type: `optional`, innerType: r[t] }) : r[t]);
          }
        else for (let t in r) i[t] = e ? new e({ type: `optional`, innerType: r[t] }) : r[t];
        return (E(this, `shape`, i), i);
      },
      checks: [],
    })
  );
}
function We(e, t, n) {
  return j(
    t,
    D(t._zod.def, {
      get shape() {
        let r = t._zod.def.shape,
          i = { ...r };
        if (n)
          for (let t in n) {
            if (!(t in i)) throw Error(`Unrecognized key: "${t}"`);
            n[t] && (i[t] = new e({ type: `nonoptional`, innerType: r[t] }));
          }
        else for (let t in r) i[t] = new e({ type: `nonoptional`, innerType: r[t] });
        return (E(this, `shape`, i), i);
      },
      checks: [],
    })
  );
}
function I(e, t = 0) {
  for (let n = t; n < e.issues.length; n++) if (e.issues[n]?.continue !== !0) return !0;
  return !1;
}
function L(e, t) {
  return t.map((t) => {
    var n;
    return ((n = t).path ?? (n.path = []), t.path.unshift(e), t);
  });
}
function Ge(e) {
  return typeof e == `string` ? e : e?.message;
}
function R(e, t, n) {
  let r = { ...e, path: e.path ?? [] };
  return (
    e.message ||
      (r.message =
        Ge(e.inst?._zod.def?.error?.(e)) ??
        Ge(t?.error?.(e)) ??
        Ge(n.customError?.(e)) ??
        Ge(n.localeError?.(e)) ??
        `Invalid input`),
    delete r.inst,
    delete r.continue,
    t?.reportInput || delete r.input,
    r
  );
}
function Ke(e) {
  return e instanceof Set
    ? `set`
    : e instanceof Map
      ? `map`
      : e instanceof File
        ? `file`
        : `unknown`;
}
function qe(e) {
  return Array.isArray(e) ? `array` : typeof e == `string` ? `string` : `unknown`;
}
function z(...e) {
  let [t, n, r] = e;
  return typeof t == `string` ? { message: t, code: `custom`, input: n, inst: r } : { ...t };
}
function Je(e) {
  return Object.entries(e)
    .filter(([e, t]) => Number.isNaN(Number.parseInt(e, 10)))
    .map((e) => e[1]);
}
var Ye, Xe, Ze, Qe, $e, et, tt, nt, rt, it;
function B() {
  return (B = e(() => {
    (n(),
      (Ye = Symbol(`evaluating`)),
      (Xe = `captureStackTrace` in Error ? Error.captureStackTrace : (...e) => {}),
      (Ze = w(() => {
        if (i !== void 0 && i?.userAgent?.includes(`Cloudflare`)) return !1;
        try {
          return (Function(``), !0);
        } catch {
          return !1;
        }
      })),
      (Qe = (e) => {
        let t = typeof e;
        switch (t) {
          case `undefined`:
            return `undefined`;
          case `string`:
            return `string`;
          case `number`:
            return Number.isNaN(e) ? `nan` : `number`;
          case `boolean`:
            return `boolean`;
          case `function`:
            return `function`;
          case `bigint`:
            return `bigint`;
          case `symbol`:
            return `symbol`;
          case `object`:
            return Array.isArray(e)
              ? `array`
              : e === null
                ? `null`
                : e.then && typeof e.then == `function` && e.catch && typeof e.catch == `function`
                  ? `promise`
                  : typeof Map < `u` && e instanceof Map
                    ? `map`
                    : typeof Set < `u` && e instanceof Set
                      ? `set`
                      : typeof Date < `u` && e instanceof Date
                        ? `date`
                        : typeof File < `u` && e instanceof File
                          ? `file`
                          : `object`;
          default:
            throw Error(`Unknown data type: ${t}`);
        }
      }),
      ($e = /* @__PURE__ */ new Set([`string`, `number`, `symbol`])),
      (et = /* @__PURE__ */ new Set([
        `string`,
        `number`,
        `bigint`,
        `boolean`,
        `symbol`,
        `undefined`,
      ])),
      (tt = {
        safeint: [-(2 ** 53 - 1), 2 ** 53 - 1],
        int32: [-2147483648, 2147483647],
        uint32: [0, 4294967295],
        float32: [-34028234663852886e22, 34028234663852886e22],
        float64: [-Number.MAX_VALUE, Number.MAX_VALUE],
      }),
      (nt = {
        int64: [BigInt(`-9223372036854775808`), BigInt(`9223372036854775807`)],
        uint64: [BigInt(0), BigInt(`18446744073709551615`)],
      }),
      (rt = class {
        constructor(...e) {}
      }),
      (it = Object.freeze(
        Object.defineProperty(
          {
            __proto__: null,
            BIGINT_FORMAT_RANGES: nt,
            Class: rt,
            NUMBER_FORMAT_RANGES: tt,
            aborted: I,
            allowsEval: Ze,
            assert: Oe,
            assertEqual: we,
            assertIs: Ee,
            assertNever: De,
            assertNotEqual: Te,
            assignProp: E,
            cached: w,
            captureStackTrace: Xe,
            cleanEnum: Je,
            cleanRegex: je,
            clone: j,
            cloneDef: Ne,
            createTransparentProxy: ze,
            defineLazy: T,
            esc: Le,
            escapeRegex: A,
            extend: Ue,
            finalizeIssue: R,
            floatSafeRemainder: Me,
            getElementAtPath: Pe,
            getEnumValues: ke,
            getLengthableOrigin: qe,
            getParsedType: Qe,
            getSizableOrigin: Ke,
            isObject: O,
            isPlainObject: k,
            issue: z,
            joinValues: S,
            jsonStringifyReplacer: C,
            merge: P,
            mergeDefs: D,
            normalizeParams: M,
            nullish: Ae,
            numKeys: Re,
            omit: He,
            optionalKeys: Be,
            partial: F,
            pick: Ve,
            prefixIssues: L,
            primitiveTypes: et,
            promiseAllObject: Fe,
            propertyKeyTypes: $e,
            randomString: Ie,
            required: We,
            stringifyPrimitive: N,
            unwrapMessage: Ge,
          },
          Symbol.toStringTag,
          { value: `Module` }
        )
      )));
  }))();
}
function at() {
  return { localeError: ot() };
}
var ot;
function st() {
  return (st = e(() => {
    (B(),
      (ot = () => {
        let e = {
          string: { unit: `حرف`, verb: `أن يحوي` },
          file: { unit: `بايت`, verb: `أن يحوي` },
          array: { unit: `عنصر`, verb: `أن يحوي` },
          set: { unit: `عنصر`, verb: `أن يحوي` },
        };
        function t(t) {
          return e[t] ?? null;
        }
        let n = (e) => {
            let t = typeof e;
            switch (t) {
              case `number`:
                return Number.isNaN(e) ? `NaN` : `number`;
              case `object`:
                if (Array.isArray(e)) return `array`;
                if (e === null) return `null`;
                if (Object.getPrototypeOf(e) !== Object.prototype && e.constructor)
                  return e.constructor.name;
            }
            return t;
          },
          r = {
            regex: `مدخل`,
            email: `بريد إلكتروني`,
            url: `رابط`,
            emoji: `إيموجي`,
            uuid: `UUID`,
            uuidv4: `UUIDv4`,
            uuidv6: `UUIDv6`,
            nanoid: `nanoid`,
            guid: `GUID`,
            cuid: `cuid`,
            cuid2: `cuid2`,
            ulid: `ULID`,
            xid: `XID`,
            ksuid: `KSUID`,
            datetime: `تاريخ ووقت بمعيار ISO`,
            date: `تاريخ بمعيار ISO`,
            time: `وقت بمعيار ISO`,
            duration: `مدة بمعيار ISO`,
            ipv4: `عنوان IPv4`,
            ipv6: `عنوان IPv6`,
            cidrv4: `مدى عناوين بصيغة IPv4`,
            cidrv6: `مدى عناوين بصيغة IPv6`,
            base64: `نَص بترميز base64-encoded`,
            base64url: `نَص بترميز base64url-encoded`,
            json_string: `نَص على هيئة JSON`,
            e164: `رقم هاتف بمعيار E.164`,
            jwt: `JWT`,
            template_literal: `مدخل`,
          };
        return (e) => {
          switch (e.code) {
            case `invalid_type`:
              return `مدخلات غير مقبولة: يفترض إدخال ${e.expected}، ولكن تم إدخال ${n(e.input)}`;
            case `invalid_value`:
              return e.values.length === 1
                ? `مدخلات غير مقبولة: يفترض إدخال ${N(e.values[0])}`
                : `اختيار غير مقبول: يتوقع انتقاء أحد هذه الخيارات: ${S(e.values, `|`)}`;
            case `too_big`: {
              let n = e.inclusive ? `<=` : `<`,
                r = t(e.origin);
              return r
                ? ` أكبر من اللازم: يفترض أن تكون ${e.origin ?? `القيمة`} ${n} ${e.maximum.toString()} ${r.unit ?? `عنصر`}`
                : `أكبر من اللازم: يفترض أن تكون ${e.origin ?? `القيمة`} ${n} ${e.maximum.toString()}`;
            }
            case `too_small`: {
              let n = e.inclusive ? `>=` : `>`,
                r = t(e.origin);
              return r
                ? `أصغر من اللازم: يفترض لـ ${e.origin} أن يكون ${n} ${e.minimum.toString()} ${r.unit}`
                : `أصغر من اللازم: يفترض لـ ${e.origin} أن يكون ${n} ${e.minimum.toString()}`;
            }
            case `invalid_format`: {
              let t = e;
              return t.format === `starts_with`
                ? `نَص غير مقبول: يجب أن يبدأ بـ "${e.prefix}"`
                : t.format === `ends_with`
                  ? `نَص غير مقبول: يجب أن ينتهي بـ "${t.suffix}"`
                  : t.format === `includes`
                    ? `نَص غير مقبول: يجب أن يتضمَّن "${t.includes}"`
                    : t.format === `regex`
                      ? `نَص غير مقبول: يجب أن يطابق النمط ${t.pattern}`
                      : `${r[t.format] ?? e.format} غير مقبول`;
            }
            case `not_multiple_of`:
              return `رقم غير مقبول: يجب أن يكون من مضاعفات ${e.divisor}`;
            case `unrecognized_keys`:
              return `معرف${e.keys.length > 1 ? `ات` : ``} غريب${e.keys.length > 1 ? `ة` : ``}: ${S(e.keys, `، `)}`;
            case `invalid_key`:
              return `معرف غير مقبول في ${e.origin}`;
            case `invalid_union`:
              return `مدخل غير مقبول`;
            case `invalid_element`:
              return `مدخل غير مقبول في ${e.origin}`;
            default:
              return `مدخل غير مقبول`;
          }
        };
      }));
  }))();
}
function ct() {
  return { localeError: lt() };
}
var lt;
function ut() {
  return (ut = e(() => {
    (B(),
      (lt = () => {
        let e = {
          string: { unit: `simvol`, verb: `olmalıdır` },
          file: { unit: `bayt`, verb: `olmalıdır` },
          array: { unit: `element`, verb: `olmalıdır` },
          set: { unit: `element`, verb: `olmalıdır` },
        };
        function t(t) {
          return e[t] ?? null;
        }
        let n = (e) => {
            let t = typeof e;
            switch (t) {
              case `number`:
                return Number.isNaN(e) ? `NaN` : `number`;
              case `object`:
                if (Array.isArray(e)) return `array`;
                if (e === null) return `null`;
                if (Object.getPrototypeOf(e) !== Object.prototype && e.constructor)
                  return e.constructor.name;
            }
            return t;
          },
          r = {
            regex: `input`,
            email: `email address`,
            url: `URL`,
            emoji: `emoji`,
            uuid: `UUID`,
            uuidv4: `UUIDv4`,
            uuidv6: `UUIDv6`,
            nanoid: `nanoid`,
            guid: `GUID`,
            cuid: `cuid`,
            cuid2: `cuid2`,
            ulid: `ULID`,
            xid: `XID`,
            ksuid: `KSUID`,
            datetime: `ISO datetime`,
            date: `ISO date`,
            time: `ISO time`,
            duration: `ISO duration`,
            ipv4: `IPv4 address`,
            ipv6: `IPv6 address`,
            cidrv4: `IPv4 range`,
            cidrv6: `IPv6 range`,
            base64: `base64-encoded string`,
            base64url: `base64url-encoded string`,
            json_string: `JSON string`,
            e164: `E.164 number`,
            jwt: `JWT`,
            template_literal: `input`,
          };
        return (e) => {
          switch (e.code) {
            case `invalid_type`:
              return `Yanlış dəyər: gözlənilən ${e.expected}, daxil olan ${n(e.input)}`;
            case `invalid_value`:
              return e.values.length === 1
                ? `Yanlış dəyər: gözlənilən ${N(e.values[0])}`
                : `Yanlış seçim: aşağıdakılardan biri olmalıdır: ${S(e.values, `|`)}`;
            case `too_big`: {
              let n = e.inclusive ? `<=` : `<`,
                r = t(e.origin);
              return r
                ? `Çox böyük: gözlənilən ${e.origin ?? `dəyər`} ${n}${e.maximum.toString()} ${r.unit ?? `element`}`
                : `Çox böyük: gözlənilən ${e.origin ?? `dəyər`} ${n}${e.maximum.toString()}`;
            }
            case `too_small`: {
              let n = e.inclusive ? `>=` : `>`,
                r = t(e.origin);
              return r
                ? `Çox kiçik: gözlənilən ${e.origin} ${n}${e.minimum.toString()} ${r.unit}`
                : `Çox kiçik: gözlənilən ${e.origin} ${n}${e.minimum.toString()}`;
            }
            case `invalid_format`: {
              let t = e;
              return t.format === `starts_with`
                ? `Yanlış mətn: "${t.prefix}" ilə başlamalıdır`
                : t.format === `ends_with`
                  ? `Yanlış mətn: "${t.suffix}" ilə bitməlidir`
                  : t.format === `includes`
                    ? `Yanlış mətn: "${t.includes}" daxil olmalıdır`
                    : t.format === `regex`
                      ? `Yanlış mətn: ${t.pattern} şablonuna uyğun olmalıdır`
                      : `Yanlış ${r[t.format] ?? e.format}`;
            }
            case `not_multiple_of`:
              return `Yanlış ədəd: ${e.divisor} ilə bölünə bilən olmalıdır`;
            case `unrecognized_keys`:
              return `Tanınmayan açar${e.keys.length > 1 ? `lar` : ``}: ${S(e.keys, `, `)}`;
            case `invalid_key`:
              return `${e.origin} daxilində yanlış açar`;
            case `invalid_union`:
              return `Yanlış dəyər`;
            case `invalid_element`:
              return `${e.origin} daxilində yanlış dəyər`;
            default:
              return `Yanlış dəyər`;
          }
        };
      }));
  }))();
}
function dt(e, t, n, r) {
  let i = Math.abs(e),
    a = i % 10,
    o = i % 100;
  return o >= 11 && o <= 19 ? r : a === 1 ? t : a >= 2 && a <= 4 ? n : r;
}
function ft() {
  return { localeError: pt() };
}
var pt;
function mt() {
  return (mt = e(() => {
    (B(),
      (pt = () => {
        let e = {
          string: { unit: { one: `сімвал`, few: `сімвалы`, many: `сімвалаў` }, verb: `мець` },
          array: { unit: { one: `элемент`, few: `элементы`, many: `элементаў` }, verb: `мець` },
          set: { unit: { one: `элемент`, few: `элементы`, many: `элементаў` }, verb: `мець` },
          file: { unit: { one: `байт`, few: `байты`, many: `байтаў` }, verb: `мець` },
        };
        function t(t) {
          return e[t] ?? null;
        }
        let n = (e) => {
            let t = typeof e;
            switch (t) {
              case `number`:
                return Number.isNaN(e) ? `NaN` : `лік`;
              case `object`:
                if (Array.isArray(e)) return `масіў`;
                if (e === null) return `null`;
                if (Object.getPrototypeOf(e) !== Object.prototype && e.constructor)
                  return e.constructor.name;
            }
            return t;
          },
          r = {
            regex: `увод`,
            email: `email адрас`,
            url: `URL`,
            emoji: `эмодзі`,
            uuid: `UUID`,
            uuidv4: `UUIDv4`,
            uuidv6: `UUIDv6`,
            nanoid: `nanoid`,
            guid: `GUID`,
            cuid: `cuid`,
            cuid2: `cuid2`,
            ulid: `ULID`,
            xid: `XID`,
            ksuid: `KSUID`,
            datetime: `ISO дата і час`,
            date: `ISO дата`,
            time: `ISO час`,
            duration: `ISO працягласць`,
            ipv4: `IPv4 адрас`,
            ipv6: `IPv6 адрас`,
            cidrv4: `IPv4 дыяпазон`,
            cidrv6: `IPv6 дыяпазон`,
            base64: `радок у фармаце base64`,
            base64url: `радок у фармаце base64url`,
            json_string: `JSON радок`,
            e164: `нумар E.164`,
            jwt: `JWT`,
            template_literal: `увод`,
          };
        return (e) => {
          switch (e.code) {
            case `invalid_type`:
              return `Няправільны ўвод: чакаўся ${e.expected}, атрымана ${n(e.input)}`;
            case `invalid_value`:
              return e.values.length === 1
                ? `Няправільны ўвод: чакалася ${N(e.values[0])}`
                : `Няправільны варыянт: чакаўся адзін з ${S(e.values, `|`)}`;
            case `too_big`: {
              let n = e.inclusive ? `<=` : `<`,
                r = t(e.origin);
              if (r) {
                let t = dt(Number(e.maximum), r.unit.one, r.unit.few, r.unit.many);
                return `Занадта вялікі: чакалася, што ${e.origin ?? `значэнне`} павінна ${r.verb} ${n}${e.maximum.toString()} ${t}`;
              }
              return `Занадта вялікі: чакалася, што ${e.origin ?? `значэнне`} павінна быць ${n}${e.maximum.toString()}`;
            }
            case `too_small`: {
              let n = e.inclusive ? `>=` : `>`,
                r = t(e.origin);
              if (r) {
                let t = dt(Number(e.minimum), r.unit.one, r.unit.few, r.unit.many);
                return `Занадта малы: чакалася, што ${e.origin} павінна ${r.verb} ${n}${e.minimum.toString()} ${t}`;
              }
              return `Занадта малы: чакалася, што ${e.origin} павінна быць ${n}${e.minimum.toString()}`;
            }
            case `invalid_format`: {
              let t = e;
              return t.format === `starts_with`
                ? `Няправільны радок: павінен пачынацца з "${t.prefix}"`
                : t.format === `ends_with`
                  ? `Няправільны радок: павінен заканчвацца на "${t.suffix}"`
                  : t.format === `includes`
                    ? `Няправільны радок: павінен змяшчаць "${t.includes}"`
                    : t.format === `regex`
                      ? `Няправільны радок: павінен адпавядаць шаблону ${t.pattern}`
                      : `Няправільны ${r[t.format] ?? e.format}`;
            }
            case `not_multiple_of`:
              return `Няправільны лік: павінен быць кратным ${e.divisor}`;
            case `unrecognized_keys`:
              return `Нераспазнаны ${e.keys.length > 1 ? `ключы` : `ключ`}: ${S(e.keys, `, `)}`;
            case `invalid_key`:
              return `Няправільны ключ у ${e.origin}`;
            case `invalid_union`:
              return `Няправільны ўвод`;
            case `invalid_element`:
              return `Няправільнае значэнне ў ${e.origin}`;
            default:
              return `Няправільны ўвод`;
          }
        };
      }));
  }))();
}
function ht() {
  return { localeError: gt() };
}
var gt;
function _t() {
  return (_t = e(() => {
    (B(),
      (gt = () => {
        let e = {
          string: { unit: `caràcters`, verb: `contenir` },
          file: { unit: `bytes`, verb: `contenir` },
          array: { unit: `elements`, verb: `contenir` },
          set: { unit: `elements`, verb: `contenir` },
        };
        function t(t) {
          return e[t] ?? null;
        }
        let n = (e) => {
            let t = typeof e;
            switch (t) {
              case `number`:
                return Number.isNaN(e) ? `NaN` : `number`;
              case `object`:
                if (Array.isArray(e)) return `array`;
                if (e === null) return `null`;
                if (Object.getPrototypeOf(e) !== Object.prototype && e.constructor)
                  return e.constructor.name;
            }
            return t;
          },
          r = {
            regex: `entrada`,
            email: `adreça electrònica`,
            url: `URL`,
            emoji: `emoji`,
            uuid: `UUID`,
            uuidv4: `UUIDv4`,
            uuidv6: `UUIDv6`,
            nanoid: `nanoid`,
            guid: `GUID`,
            cuid: `cuid`,
            cuid2: `cuid2`,
            ulid: `ULID`,
            xid: `XID`,
            ksuid: `KSUID`,
            datetime: `data i hora ISO`,
            date: `data ISO`,
            time: `hora ISO`,
            duration: `durada ISO`,
            ipv4: `adreça IPv4`,
            ipv6: `adreça IPv6`,
            cidrv4: `rang IPv4`,
            cidrv6: `rang IPv6`,
            base64: `cadena codificada en base64`,
            base64url: `cadena codificada en base64url`,
            json_string: `cadena JSON`,
            e164: `número E.164`,
            jwt: `JWT`,
            template_literal: `entrada`,
          };
        return (e) => {
          switch (e.code) {
            case `invalid_type`:
              return `Tipus invàlid: s'esperava ${e.expected}, s'ha rebut ${n(e.input)}`;
            case `invalid_value`:
              return e.values.length === 1
                ? `Valor invàlid: s'esperava ${N(e.values[0])}`
                : `Opció invàlida: s'esperava una de ${S(e.values, ` o `)}`;
            case `too_big`: {
              let n = e.inclusive ? `com a màxim` : `menys de`,
                r = t(e.origin);
              return r
                ? `Massa gran: s'esperava que ${e.origin ?? `el valor`} contingués ${n} ${e.maximum.toString()} ${r.unit ?? `elements`}`
                : `Massa gran: s'esperava que ${e.origin ?? `el valor`} fos ${n} ${e.maximum.toString()}`;
            }
            case `too_small`: {
              let n = e.inclusive ? `com a mínim` : `més de`,
                r = t(e.origin);
              return r
                ? `Massa petit: s'esperava que ${e.origin} contingués ${n} ${e.minimum.toString()} ${r.unit}`
                : `Massa petit: s'esperava que ${e.origin} fos ${n} ${e.minimum.toString()}`;
            }
            case `invalid_format`: {
              let t = e;
              return t.format === `starts_with`
                ? `Format invàlid: ha de començar amb "${t.prefix}"`
                : t.format === `ends_with`
                  ? `Format invàlid: ha d'acabar amb "${t.suffix}"`
                  : t.format === `includes`
                    ? `Format invàlid: ha d'incloure "${t.includes}"`
                    : t.format === `regex`
                      ? `Format invàlid: ha de coincidir amb el patró ${t.pattern}`
                      : `Format invàlid per a ${r[t.format] ?? e.format}`;
            }
            case `not_multiple_of`:
              return `Número invàlid: ha de ser múltiple de ${e.divisor}`;
            case `unrecognized_keys`:
              return `Clau${e.keys.length > 1 ? `s` : ``} no reconeguda${e.keys.length > 1 ? `s` : ``}: ${S(e.keys, `, `)}`;
            case `invalid_key`:
              return `Clau invàlida a ${e.origin}`;
            case `invalid_union`:
              return `Entrada invàlida`;
            case `invalid_element`:
              return `Element invàlid a ${e.origin}`;
            default:
              return `Entrada invàlida`;
          }
        };
      }));
  }))();
}
function vt() {
  return { localeError: yt() };
}
var yt;
function bt() {
  return (bt = e(() => {
    (B(),
      (yt = () => {
        let e = {
          string: { unit: `znaků`, verb: `mít` },
          file: { unit: `bajtů`, verb: `mít` },
          array: { unit: `prvků`, verb: `mít` },
          set: { unit: `prvků`, verb: `mít` },
        };
        function t(t) {
          return e[t] ?? null;
        }
        let n = (e) => {
            let t = typeof e;
            switch (t) {
              case `number`:
                return Number.isNaN(e) ? `NaN` : `číslo`;
              case `string`:
                return `řetězec`;
              case `boolean`:
                return `boolean`;
              case `bigint`:
                return `bigint`;
              case `function`:
                return `funkce`;
              case `symbol`:
                return `symbol`;
              case `undefined`:
                return `undefined`;
              case `object`:
                if (Array.isArray(e)) return `pole`;
                if (e === null) return `null`;
                if (Object.getPrototypeOf(e) !== Object.prototype && e.constructor)
                  return e.constructor.name;
            }
            return t;
          },
          r = {
            regex: `regulární výraz`,
            email: `e-mailová adresa`,
            url: `URL`,
            emoji: `emoji`,
            uuid: `UUID`,
            uuidv4: `UUIDv4`,
            uuidv6: `UUIDv6`,
            nanoid: `nanoid`,
            guid: `GUID`,
            cuid: `cuid`,
            cuid2: `cuid2`,
            ulid: `ULID`,
            xid: `XID`,
            ksuid: `KSUID`,
            datetime: `datum a čas ve formátu ISO`,
            date: `datum ve formátu ISO`,
            time: `čas ve formátu ISO`,
            duration: `doba trvání ISO`,
            ipv4: `IPv4 adresa`,
            ipv6: `IPv6 adresa`,
            cidrv4: `rozsah IPv4`,
            cidrv6: `rozsah IPv6`,
            base64: `řetězec zakódovaný ve formátu base64`,
            base64url: `řetězec zakódovaný ve formátu base64url`,
            json_string: `řetězec ve formátu JSON`,
            e164: `číslo E.164`,
            jwt: `JWT`,
            template_literal: `vstup`,
          };
        return (e) => {
          switch (e.code) {
            case `invalid_type`:
              return `Neplatný vstup: očekáváno ${e.expected}, obdrženo ${n(e.input)}`;
            case `invalid_value`:
              return e.values.length === 1
                ? `Neplatný vstup: očekáváno ${N(e.values[0])}`
                : `Neplatná možnost: očekávána jedna z hodnot ${S(e.values, `|`)}`;
            case `too_big`: {
              let n = e.inclusive ? `<=` : `<`,
                r = t(e.origin);
              return r
                ? `Hodnota je příliš velká: ${e.origin ?? `hodnota`} musí mít ${n}${e.maximum.toString()} ${r.unit ?? `prvků`}`
                : `Hodnota je příliš velká: ${e.origin ?? `hodnota`} musí být ${n}${e.maximum.toString()}`;
            }
            case `too_small`: {
              let n = e.inclusive ? `>=` : `>`,
                r = t(e.origin);
              return r
                ? `Hodnota je příliš malá: ${e.origin ?? `hodnota`} musí mít ${n}${e.minimum.toString()} ${r.unit ?? `prvků`}`
                : `Hodnota je příliš malá: ${e.origin ?? `hodnota`} musí být ${n}${e.minimum.toString()}`;
            }
            case `invalid_format`: {
              let t = e;
              return t.format === `starts_with`
                ? `Neplatný řetězec: musí začínat na "${t.prefix}"`
                : t.format === `ends_with`
                  ? `Neplatný řetězec: musí končit na "${t.suffix}"`
                  : t.format === `includes`
                    ? `Neplatný řetězec: musí obsahovat "${t.includes}"`
                    : t.format === `regex`
                      ? `Neplatný řetězec: musí odpovídat vzoru ${t.pattern}`
                      : `Neplatný formát ${r[t.format] ?? e.format}`;
            }
            case `not_multiple_of`:
              return `Neplatné číslo: musí být násobkem ${e.divisor}`;
            case `unrecognized_keys`:
              return `Neznámé klíče: ${S(e.keys, `, `)}`;
            case `invalid_key`:
              return `Neplatný klíč v ${e.origin}`;
            case `invalid_union`:
              return `Neplatný vstup`;
            case `invalid_element`:
              return `Neplatná hodnota v ${e.origin}`;
            default:
              return `Neplatný vstup`;
          }
        };
      }));
  }))();
}
function xt() {
  return { localeError: St() };
}
var St;
function Ct() {
  return (Ct = e(() => {
    (B(),
      (St = () => {
        let e = {
            string: { unit: `tegn`, verb: `havde` },
            file: { unit: `bytes`, verb: `havde` },
            array: { unit: `elementer`, verb: `indeholdt` },
            set: { unit: `elementer`, verb: `indeholdt` },
          },
          t = {
            string: `streng`,
            number: `tal`,
            boolean: `boolean`,
            array: `liste`,
            object: `objekt`,
            set: `sæt`,
            file: `fil`,
          };
        function n(t) {
          return e[t] ?? null;
        }
        function r(e) {
          return t[e] ?? e;
        }
        let i = (e) => {
            let t = typeof e;
            switch (t) {
              case `number`:
                return Number.isNaN(e) ? `NaN` : `tal`;
              case `object`:
                return Array.isArray(e)
                  ? `liste`
                  : e === null
                    ? `null`
                    : Object.getPrototypeOf(e) !== Object.prototype && e.constructor
                      ? e.constructor.name
                      : `objekt`;
            }
            return t;
          },
          a = {
            regex: `input`,
            email: `e-mailadresse`,
            url: `URL`,
            emoji: `emoji`,
            uuid: `UUID`,
            uuidv4: `UUIDv4`,
            uuidv6: `UUIDv6`,
            nanoid: `nanoid`,
            guid: `GUID`,
            cuid: `cuid`,
            cuid2: `cuid2`,
            ulid: `ULID`,
            xid: `XID`,
            ksuid: `KSUID`,
            datetime: `ISO dato- og klokkeslæt`,
            date: `ISO-dato`,
            time: `ISO-klokkeslæt`,
            duration: `ISO-varighed`,
            ipv4: `IPv4-område`,
            ipv6: `IPv6-område`,
            cidrv4: `IPv4-spektrum`,
            cidrv6: `IPv6-spektrum`,
            base64: `base64-kodet streng`,
            base64url: `base64url-kodet streng`,
            json_string: `JSON-streng`,
            e164: `E.164-nummer`,
            jwt: `JWT`,
            template_literal: `input`,
          };
        return (e) => {
          switch (e.code) {
            case `invalid_type`:
              return `Ugyldigt input: forventede ${r(e.expected)}, fik ${r(i(e.input))}`;
            case `invalid_value`:
              return e.values.length === 1
                ? `Ugyldig værdi: forventede ${N(e.values[0])}`
                : `Ugyldigt valg: forventede en af følgende ${S(e.values, `|`)}`;
            case `too_big`: {
              let t = e.inclusive ? `<=` : `<`,
                i = n(e.origin),
                a = r(e.origin);
              return i
                ? `For stor: forventede ${a ?? `value`} ${i.verb} ${t} ${e.maximum.toString()} ${i.unit ?? `elementer`}`
                : `For stor: forventede ${a ?? `value`} havde ${t} ${e.maximum.toString()}`;
            }
            case `too_small`: {
              let t = e.inclusive ? `>=` : `>`,
                i = n(e.origin),
                a = r(e.origin);
              return i
                ? `For lille: forventede ${a} ${i.verb} ${t} ${e.minimum.toString()} ${i.unit}`
                : `For lille: forventede ${a} havde ${t} ${e.minimum.toString()}`;
            }
            case `invalid_format`: {
              let t = e;
              return t.format === `starts_with`
                ? `Ugyldig streng: skal starte med "${t.prefix}"`
                : t.format === `ends_with`
                  ? `Ugyldig streng: skal ende med "${t.suffix}"`
                  : t.format === `includes`
                    ? `Ugyldig streng: skal indeholde "${t.includes}"`
                    : t.format === `regex`
                      ? `Ugyldig streng: skal matche mønsteret ${t.pattern}`
                      : `Ugyldig ${a[t.format] ?? e.format}`;
            }
            case `not_multiple_of`:
              return `Ugyldigt tal: skal være deleligt med ${e.divisor}`;
            case `unrecognized_keys`:
              return `${e.keys.length > 1 ? `Ukendte nøgler` : `Ukendt nøgle`}: ${S(e.keys, `, `)}`;
            case `invalid_key`:
              return `Ugyldig nøgle i ${e.origin}`;
            case `invalid_union`:
              return `Ugyldigt input: matcher ingen af de tilladte typer`;
            case `invalid_element`:
              return `Ugyldig værdi i ${e.origin}`;
            default:
              return `Ugyldigt input`;
          }
        };
      }));
  }))();
}
function wt() {
  return { localeError: Tt() };
}
var Tt;
function Et() {
  return (Et = e(() => {
    (B(),
      (Tt = () => {
        let e = {
          string: { unit: `Zeichen`, verb: `zu haben` },
          file: { unit: `Bytes`, verb: `zu haben` },
          array: { unit: `Elemente`, verb: `zu haben` },
          set: { unit: `Elemente`, verb: `zu haben` },
        };
        function t(t) {
          return e[t] ?? null;
        }
        let n = (e) => {
            let t = typeof e;
            switch (t) {
              case `number`:
                return Number.isNaN(e) ? `NaN` : `Zahl`;
              case `object`:
                if (Array.isArray(e)) return `Array`;
                if (e === null) return `null`;
                if (Object.getPrototypeOf(e) !== Object.prototype && e.constructor)
                  return e.constructor.name;
            }
            return t;
          },
          r = {
            regex: `Eingabe`,
            email: `E-Mail-Adresse`,
            url: `URL`,
            emoji: `Emoji`,
            uuid: `UUID`,
            uuidv4: `UUIDv4`,
            uuidv6: `UUIDv6`,
            nanoid: `nanoid`,
            guid: `GUID`,
            cuid: `cuid`,
            cuid2: `cuid2`,
            ulid: `ULID`,
            xid: `XID`,
            ksuid: `KSUID`,
            datetime: `ISO-Datum und -Uhrzeit`,
            date: `ISO-Datum`,
            time: `ISO-Uhrzeit`,
            duration: `ISO-Dauer`,
            ipv4: `IPv4-Adresse`,
            ipv6: `IPv6-Adresse`,
            cidrv4: `IPv4-Bereich`,
            cidrv6: `IPv6-Bereich`,
            base64: `Base64-codierter String`,
            base64url: `Base64-URL-codierter String`,
            json_string: `JSON-String`,
            e164: `E.164-Nummer`,
            jwt: `JWT`,
            template_literal: `Eingabe`,
          };
        return (e) => {
          switch (e.code) {
            case `invalid_type`:
              return `Ungültige Eingabe: erwartet ${e.expected}, erhalten ${n(e.input)}`;
            case `invalid_value`:
              return e.values.length === 1
                ? `Ungültige Eingabe: erwartet ${N(e.values[0])}`
                : `Ungültige Option: erwartet eine von ${S(e.values, `|`)}`;
            case `too_big`: {
              let n = e.inclusive ? `<=` : `<`,
                r = t(e.origin);
              return r
                ? `Zu groß: erwartet, dass ${e.origin ?? `Wert`} ${n}${e.maximum.toString()} ${r.unit ?? `Elemente`} hat`
                : `Zu groß: erwartet, dass ${e.origin ?? `Wert`} ${n}${e.maximum.toString()} ist`;
            }
            case `too_small`: {
              let n = e.inclusive ? `>=` : `>`,
                r = t(e.origin);
              return r
                ? `Zu klein: erwartet, dass ${e.origin} ${n}${e.minimum.toString()} ${r.unit} hat`
                : `Zu klein: erwartet, dass ${e.origin} ${n}${e.minimum.toString()} ist`;
            }
            case `invalid_format`: {
              let t = e;
              return t.format === `starts_with`
                ? `Ungültiger String: muss mit "${t.prefix}" beginnen`
                : t.format === `ends_with`
                  ? `Ungültiger String: muss mit "${t.suffix}" enden`
                  : t.format === `includes`
                    ? `Ungültiger String: muss "${t.includes}" enthalten`
                    : t.format === `regex`
                      ? `Ungültiger String: muss dem Muster ${t.pattern} entsprechen`
                      : `Ungültig: ${r[t.format] ?? e.format}`;
            }
            case `not_multiple_of`:
              return `Ungültige Zahl: muss ein Vielfaches von ${e.divisor} sein`;
            case `unrecognized_keys`:
              return `${e.keys.length > 1 ? `Unbekannte Schlüssel` : `Unbekannter Schlüssel`}: ${S(e.keys, `, `)}`;
            case `invalid_key`:
              return `Ungültiger Schlüssel in ${e.origin}`;
            case `invalid_union`:
              return `Ungültige Eingabe`;
            case `invalid_element`:
              return `Ungültiger Wert in ${e.origin}`;
            default:
              return `Ungültige Eingabe`;
          }
        };
      }));
  }))();
}
function Dt() {
  return { localeError: kt() };
}
var Ot, kt;
function At() {
  return (At = e(() => {
    (B(),
      (Ot = (e) => {
        let t = typeof e;
        switch (t) {
          case `number`:
            return Number.isNaN(e) ? `NaN` : `number`;
          case `object`:
            if (Array.isArray(e)) return `array`;
            if (e === null) return `null`;
            if (Object.getPrototypeOf(e) !== Object.prototype && e.constructor)
              return e.constructor.name;
        }
        return t;
      }),
      (kt = () => {
        let e = {
          string: { unit: `characters`, verb: `to have` },
          file: { unit: `bytes`, verb: `to have` },
          array: { unit: `items`, verb: `to have` },
          set: { unit: `items`, verb: `to have` },
        };
        function t(t) {
          return e[t] ?? null;
        }
        let n = {
          regex: `input`,
          email: `email address`,
          url: `URL`,
          emoji: `emoji`,
          uuid: `UUID`,
          uuidv4: `UUIDv4`,
          uuidv6: `UUIDv6`,
          nanoid: `nanoid`,
          guid: `GUID`,
          cuid: `cuid`,
          cuid2: `cuid2`,
          ulid: `ULID`,
          xid: `XID`,
          ksuid: `KSUID`,
          datetime: `ISO datetime`,
          date: `ISO date`,
          time: `ISO time`,
          duration: `ISO duration`,
          ipv4: `IPv4 address`,
          ipv6: `IPv6 address`,
          cidrv4: `IPv4 range`,
          cidrv6: `IPv6 range`,
          base64: `base64-encoded string`,
          base64url: `base64url-encoded string`,
          json_string: `JSON string`,
          e164: `E.164 number`,
          jwt: `JWT`,
          template_literal: `input`,
        };
        return (e) => {
          switch (e.code) {
            case `invalid_type`:
              return `Invalid input: expected ${e.expected}, received ${Ot(e.input)}`;
            case `invalid_value`:
              return e.values.length === 1
                ? `Invalid input: expected ${N(e.values[0])}`
                : `Invalid option: expected one of ${S(e.values, `|`)}`;
            case `too_big`: {
              let n = e.inclusive ? `<=` : `<`,
                r = t(e.origin);
              return r
                ? `Too big: expected ${e.origin ?? `value`} to have ${n}${e.maximum.toString()} ${r.unit ?? `elements`}`
                : `Too big: expected ${e.origin ?? `value`} to be ${n}${e.maximum.toString()}`;
            }
            case `too_small`: {
              let n = e.inclusive ? `>=` : `>`,
                r = t(e.origin);
              return r
                ? `Too small: expected ${e.origin} to have ${n}${e.minimum.toString()} ${r.unit}`
                : `Too small: expected ${e.origin} to be ${n}${e.minimum.toString()}`;
            }
            case `invalid_format`: {
              let t = e;
              return t.format === `starts_with`
                ? `Invalid string: must start with "${t.prefix}"`
                : t.format === `ends_with`
                  ? `Invalid string: must end with "${t.suffix}"`
                  : t.format === `includes`
                    ? `Invalid string: must include "${t.includes}"`
                    : t.format === `regex`
                      ? `Invalid string: must match pattern ${t.pattern}`
                      : `Invalid ${n[t.format] ?? e.format}`;
            }
            case `not_multiple_of`:
              return `Invalid number: must be a multiple of ${e.divisor}`;
            case `unrecognized_keys`:
              return `Unrecognized key${e.keys.length > 1 ? `s` : ``}: ${S(e.keys, `, `)}`;
            case `invalid_key`:
              return `Invalid key in ${e.origin}`;
            case `invalid_union`:
              return `Invalid input`;
            case `invalid_element`:
              return `Invalid value in ${e.origin}`;
            default:
              return `Invalid input`;
          }
        };
      }));
  }))();
}
function jt() {
  return { localeError: Nt() };
}
var Mt, Nt;
function Pt() {
  return (Pt = e(() => {
    (B(),
      (Mt = (e) => {
        let t = typeof e;
        switch (t) {
          case `number`:
            return Number.isNaN(e) ? `NaN` : `nombro`;
          case `object`:
            if (Array.isArray(e)) return `tabelo`;
            if (e === null) return `senvalora`;
            if (Object.getPrototypeOf(e) !== Object.prototype && e.constructor)
              return e.constructor.name;
        }
        return t;
      }),
      (Nt = () => {
        let e = {
          string: { unit: `karaktrojn`, verb: `havi` },
          file: { unit: `bajtojn`, verb: `havi` },
          array: { unit: `elementojn`, verb: `havi` },
          set: { unit: `elementojn`, verb: `havi` },
        };
        function t(t) {
          return e[t] ?? null;
        }
        let n = {
          regex: `enigo`,
          email: `retadreso`,
          url: `URL`,
          emoji: `emoĝio`,
          uuid: `UUID`,
          uuidv4: `UUIDv4`,
          uuidv6: `UUIDv6`,
          nanoid: `nanoid`,
          guid: `GUID`,
          cuid: `cuid`,
          cuid2: `cuid2`,
          ulid: `ULID`,
          xid: `XID`,
          ksuid: `KSUID`,
          datetime: `ISO-datotempo`,
          date: `ISO-dato`,
          time: `ISO-tempo`,
          duration: `ISO-daŭro`,
          ipv4: `IPv4-adreso`,
          ipv6: `IPv6-adreso`,
          cidrv4: `IPv4-rango`,
          cidrv6: `IPv6-rango`,
          base64: `64-ume kodita karaktraro`,
          base64url: `URL-64-ume kodita karaktraro`,
          json_string: `JSON-karaktraro`,
          e164: `E.164-nombro`,
          jwt: `JWT`,
          template_literal: `enigo`,
        };
        return (e) => {
          switch (e.code) {
            case `invalid_type`:
              return `Nevalida enigo: atendiĝis ${e.expected}, riceviĝis ${Mt(e.input)}`;
            case `invalid_value`:
              return e.values.length === 1
                ? `Nevalida enigo: atendiĝis ${N(e.values[0])}`
                : `Nevalida opcio: atendiĝis unu el ${S(e.values, `|`)}`;
            case `too_big`: {
              let n = e.inclusive ? `<=` : `<`,
                r = t(e.origin);
              return r
                ? `Tro granda: atendiĝis ke ${e.origin ?? `valoro`} havu ${n}${e.maximum.toString()} ${r.unit ?? `elementojn`}`
                : `Tro granda: atendiĝis ke ${e.origin ?? `valoro`} havu ${n}${e.maximum.toString()}`;
            }
            case `too_small`: {
              let n = e.inclusive ? `>=` : `>`,
                r = t(e.origin);
              return r
                ? `Tro malgranda: atendiĝis ke ${e.origin} havu ${n}${e.minimum.toString()} ${r.unit}`
                : `Tro malgranda: atendiĝis ke ${e.origin} estu ${n}${e.minimum.toString()}`;
            }
            case `invalid_format`: {
              let t = e;
              return t.format === `starts_with`
                ? `Nevalida karaktraro: devas komenciĝi per "${t.prefix}"`
                : t.format === `ends_with`
                  ? `Nevalida karaktraro: devas finiĝi per "${t.suffix}"`
                  : t.format === `includes`
                    ? `Nevalida karaktraro: devas inkluzivi "${t.includes}"`
                    : t.format === `regex`
                      ? `Nevalida karaktraro: devas kongrui kun la modelo ${t.pattern}`
                      : `Nevalida ${n[t.format] ?? e.format}`;
            }
            case `not_multiple_of`:
              return `Nevalida nombro: devas esti oblo de ${e.divisor}`;
            case `unrecognized_keys`:
              return `Nekonata${e.keys.length > 1 ? `j` : ``} ŝlosilo${e.keys.length > 1 ? `j` : ``}: ${S(e.keys, `, `)}`;
            case `invalid_key`:
              return `Nevalida ŝlosilo en ${e.origin}`;
            case `invalid_union`:
              return `Nevalida enigo`;
            case `invalid_element`:
              return `Nevalida valoro en ${e.origin}`;
            default:
              return `Nevalida enigo`;
          }
        };
      }));
  }))();
}
function Ft() {
  return { localeError: It() };
}
var It;
function Lt() {
  return (Lt = e(() => {
    (B(),
      (It = () => {
        let e = {
          string: { unit: `caracteres`, verb: `tener` },
          file: { unit: `bytes`, verb: `tener` },
          array: { unit: `elementos`, verb: `tener` },
          set: { unit: `elementos`, verb: `tener` },
        };
        function t(t) {
          return e[t] ?? null;
        }
        let n = (e) => {
            let t = typeof e;
            switch (t) {
              case `number`:
                return Number.isNaN(e) ? `NaN` : `número`;
              case `object`:
                if (Array.isArray(e)) return `arreglo`;
                if (e === null) return `nulo`;
                if (Object.getPrototypeOf(e) !== Object.prototype) return e.constructor.name;
            }
            return t;
          },
          r = {
            regex: `entrada`,
            email: `dirección de correo electrónico`,
            url: `URL`,
            emoji: `emoji`,
            uuid: `UUID`,
            uuidv4: `UUIDv4`,
            uuidv6: `UUIDv6`,
            nanoid: `nanoid`,
            guid: `GUID`,
            cuid: `cuid`,
            cuid2: `cuid2`,
            ulid: `ULID`,
            xid: `XID`,
            ksuid: `KSUID`,
            datetime: `fecha y hora ISO`,
            date: `fecha ISO`,
            time: `hora ISO`,
            duration: `duración ISO`,
            ipv4: `dirección IPv4`,
            ipv6: `dirección IPv6`,
            cidrv4: `rango IPv4`,
            cidrv6: `rango IPv6`,
            base64: `cadena codificada en base64`,
            base64url: `URL codificada en base64`,
            json_string: `cadena JSON`,
            e164: `número E.164`,
            jwt: `JWT`,
            template_literal: `entrada`,
          };
        return (e) => {
          switch (e.code) {
            case `invalid_type`:
              return `Entrada inválida: se esperaba ${e.expected}, recibido ${n(e.input)}`;
            case `invalid_value`:
              return e.values.length === 1
                ? `Entrada inválida: se esperaba ${N(e.values[0])}`
                : `Opción inválida: se esperaba una de ${S(e.values, `|`)}`;
            case `too_big`: {
              let n = e.inclusive ? `<=` : `<`,
                r = t(e.origin);
              return r
                ? `Demasiado grande: se esperaba que ${e.origin ?? `valor`} tuviera ${n}${e.maximum.toString()} ${r.unit ?? `elementos`}`
                : `Demasiado grande: se esperaba que ${e.origin ?? `valor`} fuera ${n}${e.maximum.toString()}`;
            }
            case `too_small`: {
              let n = e.inclusive ? `>=` : `>`,
                r = t(e.origin);
              return r
                ? `Demasiado pequeño: se esperaba que ${e.origin} tuviera ${n}${e.minimum.toString()} ${r.unit}`
                : `Demasiado pequeño: se esperaba que ${e.origin} fuera ${n}${e.minimum.toString()}`;
            }
            case `invalid_format`: {
              let t = e;
              return t.format === `starts_with`
                ? `Cadena inválida: debe comenzar con "${t.prefix}"`
                : t.format === `ends_with`
                  ? `Cadena inválida: debe terminar en "${t.suffix}"`
                  : t.format === `includes`
                    ? `Cadena inválida: debe incluir "${t.includes}"`
                    : t.format === `regex`
                      ? `Cadena inválida: debe coincidir con el patrón ${t.pattern}`
                      : `Inválido ${r[t.format] ?? e.format}`;
            }
            case `not_multiple_of`:
              return `Número inválido: debe ser múltiplo de ${e.divisor}`;
            case `unrecognized_keys`:
              return `Llave${e.keys.length > 1 ? `s` : ``} desconocida${e.keys.length > 1 ? `s` : ``}: ${S(e.keys, `, `)}`;
            case `invalid_key`:
              return `Llave inválida en ${e.origin}`;
            case `invalid_union`:
              return `Entrada inválida`;
            case `invalid_element`:
              return `Valor inválido en ${e.origin}`;
            default:
              return `Entrada inválida`;
          }
        };
      }));
  }))();
}
function Rt() {
  return { localeError: zt() };
}
var zt;
function Bt() {
  return (Bt = e(() => {
    (B(),
      (zt = () => {
        let e = {
          string: { unit: `کاراکتر`, verb: `داشته باشد` },
          file: { unit: `بایت`, verb: `داشته باشد` },
          array: { unit: `آیتم`, verb: `داشته باشد` },
          set: { unit: `آیتم`, verb: `داشته باشد` },
        };
        function t(t) {
          return e[t] ?? null;
        }
        let n = (e) => {
            let t = typeof e;
            switch (t) {
              case `number`:
                return Number.isNaN(e) ? `NaN` : `عدد`;
              case `object`:
                if (Array.isArray(e)) return `آرایه`;
                if (e === null) return `null`;
                if (Object.getPrototypeOf(e) !== Object.prototype && e.constructor)
                  return e.constructor.name;
            }
            return t;
          },
          r = {
            regex: `ورودی`,
            email: `آدرس ایمیل`,
            url: `URL`,
            emoji: `ایموجی`,
            uuid: `UUID`,
            uuidv4: `UUIDv4`,
            uuidv6: `UUIDv6`,
            nanoid: `nanoid`,
            guid: `GUID`,
            cuid: `cuid`,
            cuid2: `cuid2`,
            ulid: `ULID`,
            xid: `XID`,
            ksuid: `KSUID`,
            datetime: `تاریخ و زمان ایزو`,
            date: `تاریخ ایزو`,
            time: `زمان ایزو`,
            duration: `مدت زمان ایزو`,
            ipv4: `IPv4 آدرس`,
            ipv6: `IPv6 آدرس`,
            cidrv4: `IPv4 دامنه`,
            cidrv6: `IPv6 دامنه`,
            base64: `base64-encoded رشته`,
            base64url: `base64url-encoded رشته`,
            json_string: `JSON رشته`,
            e164: `E.164 عدد`,
            jwt: `JWT`,
            template_literal: `ورودی`,
          };
        return (e) => {
          switch (e.code) {
            case `invalid_type`:
              return `ورودی نامعتبر: می‌بایست ${e.expected} می‌بود، ${n(e.input)} دریافت شد`;
            case `invalid_value`:
              return e.values.length === 1
                ? `ورودی نامعتبر: می‌بایست ${N(e.values[0])} می‌بود`
                : `گزینه نامعتبر: می‌بایست یکی از ${S(e.values, `|`)} می‌بود`;
            case `too_big`: {
              let n = e.inclusive ? `<=` : `<`,
                r = t(e.origin);
              return r
                ? `خیلی بزرگ: ${e.origin ?? `مقدار`} باید ${n}${e.maximum.toString()} ${r.unit ?? `عنصر`} باشد`
                : `خیلی بزرگ: ${e.origin ?? `مقدار`} باید ${n}${e.maximum.toString()} باشد`;
            }
            case `too_small`: {
              let n = e.inclusive ? `>=` : `>`,
                r = t(e.origin);
              return r
                ? `خیلی کوچک: ${e.origin} باید ${n}${e.minimum.toString()} ${r.unit} باشد`
                : `خیلی کوچک: ${e.origin} باید ${n}${e.minimum.toString()} باشد`;
            }
            case `invalid_format`: {
              let t = e;
              return t.format === `starts_with`
                ? `رشته نامعتبر: باید با "${t.prefix}" شروع شود`
                : t.format === `ends_with`
                  ? `رشته نامعتبر: باید با "${t.suffix}" تمام شود`
                  : t.format === `includes`
                    ? `رشته نامعتبر: باید شامل "${t.includes}" باشد`
                    : t.format === `regex`
                      ? `رشته نامعتبر: باید با الگوی ${t.pattern} مطابقت داشته باشد`
                      : `${r[t.format] ?? e.format} نامعتبر`;
            }
            case `not_multiple_of`:
              return `عدد نامعتبر: باید مضرب ${e.divisor} باشد`;
            case `unrecognized_keys`:
              return `کلید${e.keys.length > 1 ? `های` : ``} ناشناس: ${S(e.keys, `, `)}`;
            case `invalid_key`:
              return `کلید ناشناس در ${e.origin}`;
            case `invalid_union`:
              return `ورودی نامعتبر`;
            case `invalid_element`:
              return `مقدار نامعتبر در ${e.origin}`;
            default:
              return `ورودی نامعتبر`;
          }
        };
      }));
  }))();
}
function Vt() {
  return { localeError: Ht() };
}
var Ht;
function Ut() {
  return (Ut = e(() => {
    (B(),
      (Ht = () => {
        let e = {
          string: { unit: `merkkiä`, subject: `merkkijonon` },
          file: { unit: `tavua`, subject: `tiedoston` },
          array: { unit: `alkiota`, subject: `listan` },
          set: { unit: `alkiota`, subject: `joukon` },
          number: { unit: ``, subject: `luvun` },
          bigint: { unit: ``, subject: `suuren kokonaisluvun` },
          int: { unit: ``, subject: `kokonaisluvun` },
          date: { unit: ``, subject: `päivämäärän` },
        };
        function t(t) {
          return e[t] ?? null;
        }
        let n = (e) => {
            let t = typeof e;
            switch (t) {
              case `number`:
                return Number.isNaN(e) ? `NaN` : `number`;
              case `object`:
                if (Array.isArray(e)) return `array`;
                if (e === null) return `null`;
                if (Object.getPrototypeOf(e) !== Object.prototype && e.constructor)
                  return e.constructor.name;
            }
            return t;
          },
          r = {
            regex: `säännöllinen lauseke`,
            email: `sähköpostiosoite`,
            url: `URL-osoite`,
            emoji: `emoji`,
            uuid: `UUID`,
            uuidv4: `UUIDv4`,
            uuidv6: `UUIDv6`,
            nanoid: `nanoid`,
            guid: `GUID`,
            cuid: `cuid`,
            cuid2: `cuid2`,
            ulid: `ULID`,
            xid: `XID`,
            ksuid: `KSUID`,
            datetime: `ISO-aikaleima`,
            date: `ISO-päivämäärä`,
            time: `ISO-aika`,
            duration: `ISO-kesto`,
            ipv4: `IPv4-osoite`,
            ipv6: `IPv6-osoite`,
            cidrv4: `IPv4-alue`,
            cidrv6: `IPv6-alue`,
            base64: `base64-koodattu merkkijono`,
            base64url: `base64url-koodattu merkkijono`,
            json_string: `JSON-merkkijono`,
            e164: `E.164-luku`,
            jwt: `JWT`,
            template_literal: `templaattimerkkijono`,
          };
        return (e) => {
          switch (e.code) {
            case `invalid_type`:
              return `Virheellinen tyyppi: odotettiin ${e.expected}, oli ${n(e.input)}`;
            case `invalid_value`:
              return e.values.length === 1
                ? `Virheellinen syöte: täytyy olla ${N(e.values[0])}`
                : `Virheellinen valinta: täytyy olla yksi seuraavista: ${S(e.values, `|`)}`;
            case `too_big`: {
              let n = e.inclusive ? `<=` : `<`,
                r = t(e.origin);
              return r
                ? `Liian suuri: ${r.subject} täytyy olla ${n}${e.maximum.toString()} ${r.unit}`.trim()
                : `Liian suuri: arvon täytyy olla ${n}${e.maximum.toString()}`;
            }
            case `too_small`: {
              let n = e.inclusive ? `>=` : `>`,
                r = t(e.origin);
              return r
                ? `Liian pieni: ${r.subject} täytyy olla ${n}${e.minimum.toString()} ${r.unit}`.trim()
                : `Liian pieni: arvon täytyy olla ${n}${e.minimum.toString()}`;
            }
            case `invalid_format`: {
              let t = e;
              return t.format === `starts_with`
                ? `Virheellinen syöte: täytyy alkaa "${t.prefix}"`
                : t.format === `ends_with`
                  ? `Virheellinen syöte: täytyy loppua "${t.suffix}"`
                  : t.format === `includes`
                    ? `Virheellinen syöte: täytyy sisältää "${t.includes}"`
                    : t.format === `regex`
                      ? `Virheellinen syöte: täytyy vastata säännöllistä lauseketta ${t.pattern}`
                      : `Virheellinen ${r[t.format] ?? e.format}`;
            }
            case `not_multiple_of`:
              return `Virheellinen luku: täytyy olla luvun ${e.divisor} monikerta`;
            case `unrecognized_keys`:
              return `${e.keys.length > 1 ? `Tuntemattomat avaimet` : `Tuntematon avain`}: ${S(e.keys, `, `)}`;
            case `invalid_key`:
              return `Virheellinen avain tietueessa`;
            case `invalid_union`:
              return `Virheellinen unioni`;
            case `invalid_element`:
              return `Virheellinen arvo joukossa`;
            default:
              return `Virheellinen syöte`;
          }
        };
      }));
  }))();
}
function Wt() {
  return { localeError: Gt() };
}
var Gt;
function Kt() {
  return (Kt = e(() => {
    (B(),
      (Gt = () => {
        let e = {
          string: { unit: `caractères`, verb: `avoir` },
          file: { unit: `octets`, verb: `avoir` },
          array: { unit: `éléments`, verb: `avoir` },
          set: { unit: `éléments`, verb: `avoir` },
        };
        function t(t) {
          return e[t] ?? null;
        }
        let n = (e) => {
            let t = typeof e;
            switch (t) {
              case `number`:
                return Number.isNaN(e) ? `NaN` : `nombre`;
              case `object`:
                if (Array.isArray(e)) return `tableau`;
                if (e === null) return `null`;
                if (Object.getPrototypeOf(e) !== Object.prototype && e.constructor)
                  return e.constructor.name;
            }
            return t;
          },
          r = {
            regex: `entrée`,
            email: `adresse e-mail`,
            url: `URL`,
            emoji: `emoji`,
            uuid: `UUID`,
            uuidv4: `UUIDv4`,
            uuidv6: `UUIDv6`,
            nanoid: `nanoid`,
            guid: `GUID`,
            cuid: `cuid`,
            cuid2: `cuid2`,
            ulid: `ULID`,
            xid: `XID`,
            ksuid: `KSUID`,
            datetime: `date et heure ISO`,
            date: `date ISO`,
            time: `heure ISO`,
            duration: `durée ISO`,
            ipv4: `adresse IPv4`,
            ipv6: `adresse IPv6`,
            cidrv4: `plage IPv4`,
            cidrv6: `plage IPv6`,
            base64: `chaîne encodée en base64`,
            base64url: `chaîne encodée en base64url`,
            json_string: `chaîne JSON`,
            e164: `numéro E.164`,
            jwt: `JWT`,
            template_literal: `entrée`,
          };
        return (e) => {
          switch (e.code) {
            case `invalid_type`:
              return `Entrée invalide : ${e.expected} attendu, ${n(e.input)} reçu`;
            case `invalid_value`:
              return e.values.length === 1
                ? `Entrée invalide : ${N(e.values[0])} attendu`
                : `Option invalide : une valeur parmi ${S(e.values, `|`)} attendue`;
            case `too_big`: {
              let n = e.inclusive ? `<=` : `<`,
                r = t(e.origin);
              return r
                ? `Trop grand : ${e.origin ?? `valeur`} doit ${r.verb} ${n}${e.maximum.toString()} ${r.unit ?? `élément(s)`}`
                : `Trop grand : ${e.origin ?? `valeur`} doit être ${n}${e.maximum.toString()}`;
            }
            case `too_small`: {
              let n = e.inclusive ? `>=` : `>`,
                r = t(e.origin);
              return r
                ? `Trop petit : ${e.origin} doit ${r.verb} ${n}${e.minimum.toString()} ${r.unit}`
                : `Trop petit : ${e.origin} doit être ${n}${e.minimum.toString()}`;
            }
            case `invalid_format`: {
              let t = e;
              return t.format === `starts_with`
                ? `Chaîne invalide : doit commencer par "${t.prefix}"`
                : t.format === `ends_with`
                  ? `Chaîne invalide : doit se terminer par "${t.suffix}"`
                  : t.format === `includes`
                    ? `Chaîne invalide : doit inclure "${t.includes}"`
                    : t.format === `regex`
                      ? `Chaîne invalide : doit correspondre au modèle ${t.pattern}`
                      : `${r[t.format] ?? e.format} invalide`;
            }
            case `not_multiple_of`:
              return `Nombre invalide : doit être un multiple de ${e.divisor}`;
            case `unrecognized_keys`:
              return `Clé${e.keys.length > 1 ? `s` : ``} non reconnue${e.keys.length > 1 ? `s` : ``} : ${S(e.keys, `, `)}`;
            case `invalid_key`:
              return `Clé invalide dans ${e.origin}`;
            case `invalid_union`:
              return `Entrée invalide`;
            case `invalid_element`:
              return `Valeur invalide dans ${e.origin}`;
            default:
              return `Entrée invalide`;
          }
        };
      }));
  }))();
}
function qt() {
  return { localeError: Jt() };
}
var Jt;
function Yt() {
  return (Yt = e(() => {
    (B(),
      (Jt = () => {
        let e = {
          string: { unit: `caractères`, verb: `avoir` },
          file: { unit: `octets`, verb: `avoir` },
          array: { unit: `éléments`, verb: `avoir` },
          set: { unit: `éléments`, verb: `avoir` },
        };
        function t(t) {
          return e[t] ?? null;
        }
        let n = (e) => {
            let t = typeof e;
            switch (t) {
              case `number`:
                return Number.isNaN(e) ? `NaN` : `number`;
              case `object`:
                if (Array.isArray(e)) return `array`;
                if (e === null) return `null`;
                if (Object.getPrototypeOf(e) !== Object.prototype && e.constructor)
                  return e.constructor.name;
            }
            return t;
          },
          r = {
            regex: `entrée`,
            email: `adresse courriel`,
            url: `URL`,
            emoji: `emoji`,
            uuid: `UUID`,
            uuidv4: `UUIDv4`,
            uuidv6: `UUIDv6`,
            nanoid: `nanoid`,
            guid: `GUID`,
            cuid: `cuid`,
            cuid2: `cuid2`,
            ulid: `ULID`,
            xid: `XID`,
            ksuid: `KSUID`,
            datetime: `date-heure ISO`,
            date: `date ISO`,
            time: `heure ISO`,
            duration: `durée ISO`,
            ipv4: `adresse IPv4`,
            ipv6: `adresse IPv6`,
            cidrv4: `plage IPv4`,
            cidrv6: `plage IPv6`,
            base64: `chaîne encodée en base64`,
            base64url: `chaîne encodée en base64url`,
            json_string: `chaîne JSON`,
            e164: `numéro E.164`,
            jwt: `JWT`,
            template_literal: `entrée`,
          };
        return (e) => {
          switch (e.code) {
            case `invalid_type`:
              return `Entrée invalide : attendu ${e.expected}, reçu ${n(e.input)}`;
            case `invalid_value`:
              return e.values.length === 1
                ? `Entrée invalide : attendu ${N(e.values[0])}`
                : `Option invalide : attendu l'une des valeurs suivantes ${S(e.values, `|`)}`;
            case `too_big`: {
              let n = e.inclusive ? `≤` : `<`,
                r = t(e.origin);
              return r
                ? `Trop grand : attendu que ${e.origin ?? `la valeur`} ait ${n}${e.maximum.toString()} ${r.unit}`
                : `Trop grand : attendu que ${e.origin ?? `la valeur`} soit ${n}${e.maximum.toString()}`;
            }
            case `too_small`: {
              let n = e.inclusive ? `≥` : `>`,
                r = t(e.origin);
              return r
                ? `Trop petit : attendu que ${e.origin} ait ${n}${e.minimum.toString()} ${r.unit}`
                : `Trop petit : attendu que ${e.origin} soit ${n}${e.minimum.toString()}`;
            }
            case `invalid_format`: {
              let t = e;
              return t.format === `starts_with`
                ? `Chaîne invalide : doit commencer par "${t.prefix}"`
                : t.format === `ends_with`
                  ? `Chaîne invalide : doit se terminer par "${t.suffix}"`
                  : t.format === `includes`
                    ? `Chaîne invalide : doit inclure "${t.includes}"`
                    : t.format === `regex`
                      ? `Chaîne invalide : doit correspondre au motif ${t.pattern}`
                      : `${r[t.format] ?? e.format} invalide`;
            }
            case `not_multiple_of`:
              return `Nombre invalide : doit être un multiple de ${e.divisor}`;
            case `unrecognized_keys`:
              return `Clé${e.keys.length > 1 ? `s` : ``} non reconnue${e.keys.length > 1 ? `s` : ``} : ${S(e.keys, `, `)}`;
            case `invalid_key`:
              return `Clé invalide dans ${e.origin}`;
            case `invalid_union`:
              return `Entrée invalide`;
            case `invalid_element`:
              return `Valeur invalide dans ${e.origin}`;
            default:
              return `Entrée invalide`;
          }
        };
      }));
  }))();
}
function Xt() {
  return { localeError: Zt() };
}
var Zt;
function Qt() {
  return (Qt = e(() => {
    (B(),
      (Zt = () => {
        let e = {
          string: { unit: `אותיות`, verb: `לכלול` },
          file: { unit: `בייטים`, verb: `לכלול` },
          array: { unit: `פריטים`, verb: `לכלול` },
          set: { unit: `פריטים`, verb: `לכלול` },
        };
        function t(t) {
          return e[t] ?? null;
        }
        let n = (e) => {
            let t = typeof e;
            switch (t) {
              case `number`:
                return Number.isNaN(e) ? `NaN` : `number`;
              case `object`:
                if (Array.isArray(e)) return `array`;
                if (e === null) return `null`;
                if (Object.getPrototypeOf(e) !== Object.prototype && e.constructor)
                  return e.constructor.name;
            }
            return t;
          },
          r = {
            regex: `קלט`,
            email: `כתובת אימייל`,
            url: `כתובת רשת`,
            emoji: `אימוג'י`,
            uuid: `UUID`,
            uuidv4: `UUIDv4`,
            uuidv6: `UUIDv6`,
            nanoid: `nanoid`,
            guid: `GUID`,
            cuid: `cuid`,
            cuid2: `cuid2`,
            ulid: `ULID`,
            xid: `XID`,
            ksuid: `KSUID`,
            datetime: `תאריך וזמן ISO`,
            date: `תאריך ISO`,
            time: `זמן ISO`,
            duration: `משך זמן ISO`,
            ipv4: `כתובת IPv4`,
            ipv6: `כתובת IPv6`,
            cidrv4: `טווח IPv4`,
            cidrv6: `טווח IPv6`,
            base64: `מחרוזת בבסיס 64`,
            base64url: `מחרוזת בבסיס 64 לכתובות רשת`,
            json_string: `מחרוזת JSON`,
            e164: `מספר E.164`,
            jwt: `JWT`,
            template_literal: `קלט`,
          };
        return (e) => {
          switch (e.code) {
            case `invalid_type`:
              return `קלט לא תקין: צריך ${e.expected}, התקבל ${n(e.input)}`;
            case `invalid_value`:
              return e.values.length === 1
                ? `קלט לא תקין: צריך ${N(e.values[0])}`
                : `קלט לא תקין: צריך אחת מהאפשרויות  ${S(e.values, `|`)}`;
            case `too_big`: {
              let n = e.inclusive ? `<=` : `<`,
                r = t(e.origin);
              return r
                ? `גדול מדי: ${e.origin ?? `value`} צריך להיות ${n}${e.maximum.toString()} ${r.unit ?? `elements`}`
                : `גדול מדי: ${e.origin ?? `value`} צריך להיות ${n}${e.maximum.toString()}`;
            }
            case `too_small`: {
              let n = e.inclusive ? `>=` : `>`,
                r = t(e.origin);
              return r
                ? `קטן מדי: ${e.origin} צריך להיות ${n}${e.minimum.toString()} ${r.unit}`
                : `קטן מדי: ${e.origin} צריך להיות ${n}${e.minimum.toString()}`;
            }
            case `invalid_format`: {
              let t = e;
              return t.format === `starts_with`
                ? `מחרוזת לא תקינה: חייבת להתחיל ב"${t.prefix}"`
                : t.format === `ends_with`
                  ? `מחרוזת לא תקינה: חייבת להסתיים ב "${t.suffix}"`
                  : t.format === `includes`
                    ? `מחרוזת לא תקינה: חייבת לכלול "${t.includes}"`
                    : t.format === `regex`
                      ? `מחרוזת לא תקינה: חייבת להתאים לתבנית ${t.pattern}`
                      : `${r[t.format] ?? e.format} לא תקין`;
            }
            case `not_multiple_of`:
              return `מספר לא תקין: חייב להיות מכפלה של ${e.divisor}`;
            case `unrecognized_keys`:
              return `מפתח${e.keys.length > 1 ? `ות` : ``} לא מזוה${e.keys.length > 1 ? `ים` : `ה`}: ${S(e.keys, `, `)}`;
            case `invalid_key`:
              return `מפתח לא תקין ב${e.origin}`;
            case `invalid_union`:
              return `קלט לא תקין`;
            case `invalid_element`:
              return `ערך לא תקין ב${e.origin}`;
            default:
              return `קלט לא תקין`;
          }
        };
      }));
  }))();
}
function $t() {
  return { localeError: en() };
}
var en;
function tn() {
  return (tn = e(() => {
    (B(),
      (en = () => {
        let e = {
          string: { unit: `karakter`, verb: `legyen` },
          file: { unit: `byte`, verb: `legyen` },
          array: { unit: `elem`, verb: `legyen` },
          set: { unit: `elem`, verb: `legyen` },
        };
        function t(t) {
          return e[t] ?? null;
        }
        let n = (e) => {
            let t = typeof e;
            switch (t) {
              case `number`:
                return Number.isNaN(e) ? `NaN` : `szám`;
              case `object`:
                if (Array.isArray(e)) return `tömb`;
                if (e === null) return `null`;
                if (Object.getPrototypeOf(e) !== Object.prototype && e.constructor)
                  return e.constructor.name;
            }
            return t;
          },
          r = {
            regex: `bemenet`,
            email: `email cím`,
            url: `URL`,
            emoji: `emoji`,
            uuid: `UUID`,
            uuidv4: `UUIDv4`,
            uuidv6: `UUIDv6`,
            nanoid: `nanoid`,
            guid: `GUID`,
            cuid: `cuid`,
            cuid2: `cuid2`,
            ulid: `ULID`,
            xid: `XID`,
            ksuid: `KSUID`,
            datetime: `ISO időbélyeg`,
            date: `ISO dátum`,
            time: `ISO idő`,
            duration: `ISO időintervallum`,
            ipv4: `IPv4 cím`,
            ipv6: `IPv6 cím`,
            cidrv4: `IPv4 tartomány`,
            cidrv6: `IPv6 tartomány`,
            base64: `base64-kódolt string`,
            base64url: `base64url-kódolt string`,
            json_string: `JSON string`,
            e164: `E.164 szám`,
            jwt: `JWT`,
            template_literal: `bemenet`,
          };
        return (e) => {
          switch (e.code) {
            case `invalid_type`:
              return `Érvénytelen bemenet: a várt érték ${e.expected}, a kapott érték ${n(e.input)}`;
            case `invalid_value`:
              return e.values.length === 1
                ? `Érvénytelen bemenet: a várt érték ${N(e.values[0])}`
                : `Érvénytelen opció: valamelyik érték várt ${S(e.values, `|`)}`;
            case `too_big`: {
              let n = e.inclusive ? `<=` : `<`,
                r = t(e.origin);
              return r
                ? `Túl nagy: ${e.origin ?? `érték`} mérete túl nagy ${n}${e.maximum.toString()} ${r.unit ?? `elem`}`
                : `Túl nagy: a bemeneti érték ${e.origin ?? `érték`} túl nagy: ${n}${e.maximum.toString()}`;
            }
            case `too_small`: {
              let n = e.inclusive ? `>=` : `>`,
                r = t(e.origin);
              return r
                ? `Túl kicsi: a bemeneti érték ${e.origin} mérete túl kicsi ${n}${e.minimum.toString()} ${r.unit}`
                : `Túl kicsi: a bemeneti érték ${e.origin} túl kicsi ${n}${e.minimum.toString()}`;
            }
            case `invalid_format`: {
              let t = e;
              return t.format === `starts_with`
                ? `Érvénytelen string: "${t.prefix}" értékkel kell kezdődnie`
                : t.format === `ends_with`
                  ? `Érvénytelen string: "${t.suffix}" értékkel kell végződnie`
                  : t.format === `includes`
                    ? `Érvénytelen string: "${t.includes}" értéket kell tartalmaznia`
                    : t.format === `regex`
                      ? `Érvénytelen string: ${t.pattern} mintának kell megfelelnie`
                      : `Érvénytelen ${r[t.format] ?? e.format}`;
            }
            case `not_multiple_of`:
              return `Érvénytelen szám: ${e.divisor} többszörösének kell lennie`;
            case `unrecognized_keys`:
              return `Ismeretlen kulcs${e.keys.length > 1 ? `s` : ``}: ${S(e.keys, `, `)}`;
            case `invalid_key`:
              return `Érvénytelen kulcs ${e.origin}`;
            case `invalid_union`:
              return `Érvénytelen bemenet`;
            case `invalid_element`:
              return `Érvénytelen érték: ${e.origin}`;
            default:
              return `Érvénytelen bemenet`;
          }
        };
      }));
  }))();
}
function nn() {
  return { localeError: rn() };
}
var rn;
function an() {
  return (an = e(() => {
    (B(),
      (rn = () => {
        let e = {
          string: { unit: `karakter`, verb: `memiliki` },
          file: { unit: `byte`, verb: `memiliki` },
          array: { unit: `item`, verb: `memiliki` },
          set: { unit: `item`, verb: `memiliki` },
        };
        function t(t) {
          return e[t] ?? null;
        }
        let n = (e) => {
            let t = typeof e;
            switch (t) {
              case `number`:
                return Number.isNaN(e) ? `NaN` : `number`;
              case `object`:
                if (Array.isArray(e)) return `array`;
                if (e === null) return `null`;
                if (Object.getPrototypeOf(e) !== Object.prototype && e.constructor)
                  return e.constructor.name;
            }
            return t;
          },
          r = {
            regex: `input`,
            email: `alamat email`,
            url: `URL`,
            emoji: `emoji`,
            uuid: `UUID`,
            uuidv4: `UUIDv4`,
            uuidv6: `UUIDv6`,
            nanoid: `nanoid`,
            guid: `GUID`,
            cuid: `cuid`,
            cuid2: `cuid2`,
            ulid: `ULID`,
            xid: `XID`,
            ksuid: `KSUID`,
            datetime: `tanggal dan waktu format ISO`,
            date: `tanggal format ISO`,
            time: `jam format ISO`,
            duration: `durasi format ISO`,
            ipv4: `alamat IPv4`,
            ipv6: `alamat IPv6`,
            cidrv4: `rentang alamat IPv4`,
            cidrv6: `rentang alamat IPv6`,
            base64: `string dengan enkode base64`,
            base64url: `string dengan enkode base64url`,
            json_string: `string JSON`,
            e164: `angka E.164`,
            jwt: `JWT`,
            template_literal: `input`,
          };
        return (e) => {
          switch (e.code) {
            case `invalid_type`:
              return `Input tidak valid: diharapkan ${e.expected}, diterima ${n(e.input)}`;
            case `invalid_value`:
              return e.values.length === 1
                ? `Input tidak valid: diharapkan ${N(e.values[0])}`
                : `Pilihan tidak valid: diharapkan salah satu dari ${S(e.values, `|`)}`;
            case `too_big`: {
              let n = e.inclusive ? `<=` : `<`,
                r = t(e.origin);
              return r
                ? `Terlalu besar: diharapkan ${e.origin ?? `value`} memiliki ${n}${e.maximum.toString()} ${r.unit ?? `elemen`}`
                : `Terlalu besar: diharapkan ${e.origin ?? `value`} menjadi ${n}${e.maximum.toString()}`;
            }
            case `too_small`: {
              let n = e.inclusive ? `>=` : `>`,
                r = t(e.origin);
              return r
                ? `Terlalu kecil: diharapkan ${e.origin} memiliki ${n}${e.minimum.toString()} ${r.unit}`
                : `Terlalu kecil: diharapkan ${e.origin} menjadi ${n}${e.minimum.toString()}`;
            }
            case `invalid_format`: {
              let t = e;
              return t.format === `starts_with`
                ? `String tidak valid: harus dimulai dengan "${t.prefix}"`
                : t.format === `ends_with`
                  ? `String tidak valid: harus berakhir dengan "${t.suffix}"`
                  : t.format === `includes`
                    ? `String tidak valid: harus menyertakan "${t.includes}"`
                    : t.format === `regex`
                      ? `String tidak valid: harus sesuai pola ${t.pattern}`
                      : `${r[t.format] ?? e.format} tidak valid`;
            }
            case `not_multiple_of`:
              return `Angka tidak valid: harus kelipatan dari ${e.divisor}`;
            case `unrecognized_keys`:
              return `Kunci tidak dikenali ${e.keys.length > 1 ? `s` : ``}: ${S(e.keys, `, `)}`;
            case `invalid_key`:
              return `Kunci tidak valid di ${e.origin}`;
            case `invalid_union`:
              return `Input tidak valid`;
            case `invalid_element`:
              return `Nilai tidak valid di ${e.origin}`;
            default:
              return `Input tidak valid`;
          }
        };
      }));
  }))();
}
function on() {
  return { localeError: cn() };
}
var sn, cn;
function ln() {
  return (ln = e(() => {
    (B(),
      (sn = (e) => {
        let t = typeof e;
        switch (t) {
          case `number`:
            return Number.isNaN(e) ? `NaN` : `númer`;
          case `object`:
            if (Array.isArray(e)) return `fylki`;
            if (e === null) return `null`;
            if (Object.getPrototypeOf(e) !== Object.prototype && e.constructor)
              return e.constructor.name;
        }
        return t;
      }),
      (cn = () => {
        let e = {
          string: { unit: `stafi`, verb: `að hafa` },
          file: { unit: `bæti`, verb: `að hafa` },
          array: { unit: `hluti`, verb: `að hafa` },
          set: { unit: `hluti`, verb: `að hafa` },
        };
        function t(t) {
          return e[t] ?? null;
        }
        let n = {
          regex: `gildi`,
          email: `netfang`,
          url: `vefslóð`,
          emoji: `emoji`,
          uuid: `UUID`,
          uuidv4: `UUIDv4`,
          uuidv6: `UUIDv6`,
          nanoid: `nanoid`,
          guid: `GUID`,
          cuid: `cuid`,
          cuid2: `cuid2`,
          ulid: `ULID`,
          xid: `XID`,
          ksuid: `KSUID`,
          datetime: `ISO dagsetning og tími`,
          date: `ISO dagsetning`,
          time: `ISO tími`,
          duration: `ISO tímalengd`,
          ipv4: `IPv4 address`,
          ipv6: `IPv6 address`,
          cidrv4: `IPv4 range`,
          cidrv6: `IPv6 range`,
          base64: `base64-encoded strengur`,
          base64url: `base64url-encoded strengur`,
          json_string: `JSON strengur`,
          e164: `E.164 tölugildi`,
          jwt: `JWT`,
          template_literal: `gildi`,
        };
        return (e) => {
          switch (e.code) {
            case `invalid_type`:
              return `Rangt gildi: Þú slóst inn ${sn(e.input)} þar sem á að vera ${e.expected}`;
            case `invalid_value`:
              return e.values.length === 1
                ? `Rangt gildi: gert ráð fyrir ${N(e.values[0])}`
                : `Ógilt val: má vera eitt af eftirfarandi ${S(e.values, `|`)}`;
            case `too_big`: {
              let n = e.inclusive ? `<=` : `<`,
                r = t(e.origin);
              return r
                ? `Of stórt: gert er ráð fyrir að ${e.origin ?? `gildi`} hafi ${n}${e.maximum.toString()} ${r.unit ?? `hluti`}`
                : `Of stórt: gert er ráð fyrir að ${e.origin ?? `gildi`} sé ${n}${e.maximum.toString()}`;
            }
            case `too_small`: {
              let n = e.inclusive ? `>=` : `>`,
                r = t(e.origin);
              return r
                ? `Of lítið: gert er ráð fyrir að ${e.origin} hafi ${n}${e.minimum.toString()} ${r.unit}`
                : `Of lítið: gert er ráð fyrir að ${e.origin} sé ${n}${e.minimum.toString()}`;
            }
            case `invalid_format`: {
              let t = e;
              return t.format === `starts_with`
                ? `Ógildur strengur: verður að byrja á "${t.prefix}"`
                : t.format === `ends_with`
                  ? `Ógildur strengur: verður að enda á "${t.suffix}"`
                  : t.format === `includes`
                    ? `Ógildur strengur: verður að innihalda "${t.includes}"`
                    : t.format === `regex`
                      ? `Ógildur strengur: verður að fylgja mynstri ${t.pattern}`
                      : `Rangt ${n[t.format] ?? e.format}`;
            }
            case `not_multiple_of`:
              return `Röng tala: verður að vera margfeldi af ${e.divisor}`;
            case `unrecognized_keys`:
              return `Óþekkt ${e.keys.length > 1 ? `ir lyklar` : `ur lykill`}: ${S(e.keys, `, `)}`;
            case `invalid_key`:
              return `Rangur lykill í ${e.origin}`;
            case `invalid_union`:
              return `Rangt gildi`;
            case `invalid_element`:
              return `Rangt gildi í ${e.origin}`;
            default:
              return `Rangt gildi`;
          }
        };
      }));
  }))();
}
function un() {
  return { localeError: dn() };
}
var dn;
function fn() {
  return (fn = e(() => {
    (B(),
      (dn = () => {
        let e = {
          string: { unit: `caratteri`, verb: `avere` },
          file: { unit: `byte`, verb: `avere` },
          array: { unit: `elementi`, verb: `avere` },
          set: { unit: `elementi`, verb: `avere` },
        };
        function t(t) {
          return e[t] ?? null;
        }
        let n = (e) => {
            let t = typeof e;
            switch (t) {
              case `number`:
                return Number.isNaN(e) ? `NaN` : `numero`;
              case `object`:
                if (Array.isArray(e)) return `vettore`;
                if (e === null) return `null`;
                if (Object.getPrototypeOf(e) !== Object.prototype && e.constructor)
                  return e.constructor.name;
            }
            return t;
          },
          r = {
            regex: `input`,
            email: `indirizzo email`,
            url: `URL`,
            emoji: `emoji`,
            uuid: `UUID`,
            uuidv4: `UUIDv4`,
            uuidv6: `UUIDv6`,
            nanoid: `nanoid`,
            guid: `GUID`,
            cuid: `cuid`,
            cuid2: `cuid2`,
            ulid: `ULID`,
            xid: `XID`,
            ksuid: `KSUID`,
            datetime: `data e ora ISO`,
            date: `data ISO`,
            time: `ora ISO`,
            duration: `durata ISO`,
            ipv4: `indirizzo IPv4`,
            ipv6: `indirizzo IPv6`,
            cidrv4: `intervallo IPv4`,
            cidrv6: `intervallo IPv6`,
            base64: `stringa codificata in base64`,
            base64url: `URL codificata in base64`,
            json_string: `stringa JSON`,
            e164: `numero E.164`,
            jwt: `JWT`,
            template_literal: `input`,
          };
        return (e) => {
          switch (e.code) {
            case `invalid_type`:
              return `Input non valido: atteso ${e.expected}, ricevuto ${n(e.input)}`;
            case `invalid_value`:
              return e.values.length === 1
                ? `Input non valido: atteso ${N(e.values[0])}`
                : `Opzione non valida: atteso uno tra ${S(e.values, `|`)}`;
            case `too_big`: {
              let n = e.inclusive ? `<=` : `<`,
                r = t(e.origin);
              return r
                ? `Troppo grande: ${e.origin ?? `valore`} deve avere ${n}${e.maximum.toString()} ${r.unit ?? `elementi`}`
                : `Troppo grande: ${e.origin ?? `valore`} deve essere ${n}${e.maximum.toString()}`;
            }
            case `too_small`: {
              let n = e.inclusive ? `>=` : `>`,
                r = t(e.origin);
              return r
                ? `Troppo piccolo: ${e.origin} deve avere ${n}${e.minimum.toString()} ${r.unit}`
                : `Troppo piccolo: ${e.origin} deve essere ${n}${e.minimum.toString()}`;
            }
            case `invalid_format`: {
              let t = e;
              return t.format === `starts_with`
                ? `Stringa non valida: deve iniziare con "${t.prefix}"`
                : t.format === `ends_with`
                  ? `Stringa non valida: deve terminare con "${t.suffix}"`
                  : t.format === `includes`
                    ? `Stringa non valida: deve includere "${t.includes}"`
                    : t.format === `regex`
                      ? `Stringa non valida: deve corrispondere al pattern ${t.pattern}`
                      : `Invalid ${r[t.format] ?? e.format}`;
            }
            case `not_multiple_of`:
              return `Numero non valido: deve essere un multiplo di ${e.divisor}`;
            case `unrecognized_keys`:
              return `Chiav${e.keys.length > 1 ? `i` : `e`} non riconosciut${e.keys.length > 1 ? `e` : `a`}: ${S(e.keys, `, `)}`;
            case `invalid_key`:
              return `Chiave non valida in ${e.origin}`;
            case `invalid_union`:
              return `Input non valido`;
            case `invalid_element`:
              return `Valore non valido in ${e.origin}`;
            default:
              return `Input non valido`;
          }
        };
      }));
  }))();
}
function pn() {
  return { localeError: mn() };
}
var mn;
function hn() {
  return (hn = e(() => {
    (B(),
      (mn = () => {
        let e = {
          string: { unit: `文字`, verb: `である` },
          file: { unit: `バイト`, verb: `である` },
          array: { unit: `要素`, verb: `である` },
          set: { unit: `要素`, verb: `である` },
        };
        function t(t) {
          return e[t] ?? null;
        }
        let n = (e) => {
            let t = typeof e;
            switch (t) {
              case `number`:
                return Number.isNaN(e) ? `NaN` : `数値`;
              case `object`:
                if (Array.isArray(e)) return `配列`;
                if (e === null) return `null`;
                if (Object.getPrototypeOf(e) !== Object.prototype && e.constructor)
                  return e.constructor.name;
            }
            return t;
          },
          r = {
            regex: `入力値`,
            email: `メールアドレス`,
            url: `URL`,
            emoji: `絵文字`,
            uuid: `UUID`,
            uuidv4: `UUIDv4`,
            uuidv6: `UUIDv6`,
            nanoid: `nanoid`,
            guid: `GUID`,
            cuid: `cuid`,
            cuid2: `cuid2`,
            ulid: `ULID`,
            xid: `XID`,
            ksuid: `KSUID`,
            datetime: `ISO日時`,
            date: `ISO日付`,
            time: `ISO時刻`,
            duration: `ISO期間`,
            ipv4: `IPv4アドレス`,
            ipv6: `IPv6アドレス`,
            cidrv4: `IPv4範囲`,
            cidrv6: `IPv6範囲`,
            base64: `base64エンコード文字列`,
            base64url: `base64urlエンコード文字列`,
            json_string: `JSON文字列`,
            e164: `E.164番号`,
            jwt: `JWT`,
            template_literal: `入力値`,
          };
        return (e) => {
          switch (e.code) {
            case `invalid_type`:
              return `無効な入力: ${e.expected}が期待されましたが、${n(e.input)}が入力されました`;
            case `invalid_value`:
              return e.values.length === 1
                ? `無効な入力: ${N(e.values[0])}が期待されました`
                : `無効な選択: ${S(e.values, `、`)}のいずれかである必要があります`;
            case `too_big`: {
              let n = e.inclusive ? `以下である` : `より小さい`,
                r = t(e.origin);
              return r
                ? `大きすぎる値: ${e.origin ?? `値`}は${e.maximum.toString()}${r.unit ?? `要素`}${n}必要があります`
                : `大きすぎる値: ${e.origin ?? `値`}は${e.maximum.toString()}${n}必要があります`;
            }
            case `too_small`: {
              let n = e.inclusive ? `以上である` : `より大きい`,
                r = t(e.origin);
              return r
                ? `小さすぎる値: ${e.origin}は${e.minimum.toString()}${r.unit}${n}必要があります`
                : `小さすぎる値: ${e.origin}は${e.minimum.toString()}${n}必要があります`;
            }
            case `invalid_format`: {
              let t = e;
              return t.format === `starts_with`
                ? `無効な文字列: "${t.prefix}"で始まる必要があります`
                : t.format === `ends_with`
                  ? `無効な文字列: "${t.suffix}"で終わる必要があります`
                  : t.format === `includes`
                    ? `無効な文字列: "${t.includes}"を含む必要があります`
                    : t.format === `regex`
                      ? `無効な文字列: パターン${t.pattern}に一致する必要があります`
                      : `無効な${r[t.format] ?? e.format}`;
            }
            case `not_multiple_of`:
              return `無効な数値: ${e.divisor}の倍数である必要があります`;
            case `unrecognized_keys`:
              return `認識されていないキー${e.keys.length > 1 ? `群` : ``}: ${S(e.keys, `、`)}`;
            case `invalid_key`:
              return `${e.origin}内の無効なキー`;
            case `invalid_union`:
              return `無効な入力`;
            case `invalid_element`:
              return `${e.origin}内の無効な値`;
            default:
              return `無効な入力`;
          }
        };
      }));
  }))();
}
function gn() {
  return { localeError: _n() };
}
var _n;
function vn() {
  return (vn = e(() => {
    (B(),
      (_n = () => {
        let e = {
          string: { unit: `តួអក្សរ`, verb: `គួរមាន` },
          file: { unit: `បៃ`, verb: `គួរមាន` },
          array: { unit: `ធាតុ`, verb: `គួរមាន` },
          set: { unit: `ធាតុ`, verb: `គួរមាន` },
        };
        function t(t) {
          return e[t] ?? null;
        }
        let n = (e) => {
            let t = typeof e;
            switch (t) {
              case `number`:
                return Number.isNaN(e) ? `មិនមែនជាលេខ (NaN)` : `លេខ`;
              case `object`:
                if (Array.isArray(e)) return `អារេ (Array)`;
                if (e === null) return `គ្មានតម្លៃ (null)`;
                if (Object.getPrototypeOf(e) !== Object.prototype && e.constructor)
                  return e.constructor.name;
            }
            return t;
          },
          r = {
            regex: `ទិន្នន័យបញ្ចូល`,
            email: `អាសយដ្ឋានអ៊ីមែល`,
            url: `URL`,
            emoji: `សញ្ញាអារម្មណ៍`,
            uuid: `UUID`,
            uuidv4: `UUIDv4`,
            uuidv6: `UUIDv6`,
            nanoid: `nanoid`,
            guid: `GUID`,
            cuid: `cuid`,
            cuid2: `cuid2`,
            ulid: `ULID`,
            xid: `XID`,
            ksuid: `KSUID`,
            datetime: `កាលបរិច្ឆេទ និងម៉ោង ISO`,
            date: `កាលបរិច្ឆេទ ISO`,
            time: `ម៉ោង ISO`,
            duration: `រយៈពេល ISO`,
            ipv4: `អាសយដ្ឋាន IPv4`,
            ipv6: `អាសយដ្ឋាន IPv6`,
            cidrv4: `ដែនអាសយដ្ឋាន IPv4`,
            cidrv6: `ដែនអាសយដ្ឋាន IPv6`,
            base64: `ខ្សែអក្សរអ៊ិកូដ base64`,
            base64url: `ខ្សែអក្សរអ៊ិកូដ base64url`,
            json_string: `ខ្សែអក្សរ JSON`,
            e164: `លេខ E.164`,
            jwt: `JWT`,
            template_literal: `ទិន្នន័យបញ្ចូល`,
          };
        return (e) => {
          switch (e.code) {
            case `invalid_type`:
              return `ទិន្នន័យបញ្ចូលមិនត្រឹមត្រូវ៖ ត្រូវការ ${e.expected} ប៉ុន្តែទទួលបាន ${n(e.input)}`;
            case `invalid_value`:
              return e.values.length === 1
                ? `ទិន្នន័យបញ្ចូលមិនត្រឹមត្រូវ៖ ត្រូវការ ${N(e.values[0])}`
                : `ជម្រើសមិនត្រឹមត្រូវ៖ ត្រូវជាមួយក្នុងចំណោម ${S(e.values, `|`)}`;
            case `too_big`: {
              let n = e.inclusive ? `<=` : `<`,
                r = t(e.origin);
              return r
                ? `ធំពេក៖ ត្រូវការ ${e.origin ?? `តម្លៃ`} ${n} ${e.maximum.toString()} ${r.unit ?? `ធាតុ`}`
                : `ធំពេក៖ ត្រូវការ ${e.origin ?? `តម្លៃ`} ${n} ${e.maximum.toString()}`;
            }
            case `too_small`: {
              let n = e.inclusive ? `>=` : `>`,
                r = t(e.origin);
              return r
                ? `តូចពេក៖ ត្រូវការ ${e.origin} ${n} ${e.minimum.toString()} ${r.unit}`
                : `តូចពេក៖ ត្រូវការ ${e.origin} ${n} ${e.minimum.toString()}`;
            }
            case `invalid_format`: {
              let t = e;
              return t.format === `starts_with`
                ? `ខ្សែអក្សរមិនត្រឹមត្រូវ៖ ត្រូវចាប់ផ្តើមដោយ "${t.prefix}"`
                : t.format === `ends_with`
                  ? `ខ្សែអក្សរមិនត្រឹមត្រូវ៖ ត្រូវបញ្ចប់ដោយ "${t.suffix}"`
                  : t.format === `includes`
                    ? `ខ្សែអក្សរមិនត្រឹមត្រូវ៖ ត្រូវមាន "${t.includes}"`
                    : t.format === `regex`
                      ? `ខ្សែអក្សរមិនត្រឹមត្រូវ៖ ត្រូវតែផ្គូផ្គងនឹងទម្រង់ដែលបានកំណត់ ${t.pattern}`
                      : `មិនត្រឹមត្រូវ៖ ${r[t.format] ?? e.format}`;
            }
            case `not_multiple_of`:
              return `លេខមិនត្រឹមត្រូវ៖ ត្រូវតែជាពហុគុណនៃ ${e.divisor}`;
            case `unrecognized_keys`:
              return `រកឃើញសោមិនស្គាល់៖ ${S(e.keys, `, `)}`;
            case `invalid_key`:
              return `សោមិនត្រឹមត្រូវនៅក្នុង ${e.origin}`;
            case `invalid_union`:
              return `ទិន្នន័យមិនត្រឹមត្រូវ`;
            case `invalid_element`:
              return `ទិន្នន័យមិនត្រឹមត្រូវនៅក្នុង ${e.origin}`;
            default:
              return `ទិន្នន័យមិនត្រឹមត្រូវ`;
          }
        };
      }));
  }))();
}
function yn() {
  return { localeError: bn() };
}
var bn;
function xn() {
  return (xn = e(() => {
    (B(),
      (bn = () => {
        let e = {
          string: { unit: `문자`, verb: `to have` },
          file: { unit: `바이트`, verb: `to have` },
          array: { unit: `개`, verb: `to have` },
          set: { unit: `개`, verb: `to have` },
        };
        function t(t) {
          return e[t] ?? null;
        }
        let n = (e) => {
            let t = typeof e;
            switch (t) {
              case `number`:
                return Number.isNaN(e) ? `NaN` : `number`;
              case `object`:
                if (Array.isArray(e)) return `array`;
                if (e === null) return `null`;
                if (Object.getPrototypeOf(e) !== Object.prototype && e.constructor)
                  return e.constructor.name;
            }
            return t;
          },
          r = {
            regex: `입력`,
            email: `이메일 주소`,
            url: `URL`,
            emoji: `이모지`,
            uuid: `UUID`,
            uuidv4: `UUIDv4`,
            uuidv6: `UUIDv6`,
            nanoid: `nanoid`,
            guid: `GUID`,
            cuid: `cuid`,
            cuid2: `cuid2`,
            ulid: `ULID`,
            xid: `XID`,
            ksuid: `KSUID`,
            datetime: `ISO 날짜시간`,
            date: `ISO 날짜`,
            time: `ISO 시간`,
            duration: `ISO 기간`,
            ipv4: `IPv4 주소`,
            ipv6: `IPv6 주소`,
            cidrv4: `IPv4 범위`,
            cidrv6: `IPv6 범위`,
            base64: `base64 인코딩 문자열`,
            base64url: `base64url 인코딩 문자열`,
            json_string: `JSON 문자열`,
            e164: `E.164 번호`,
            jwt: `JWT`,
            template_literal: `입력`,
          };
        return (e) => {
          switch (e.code) {
            case `invalid_type`:
              return `잘못된 입력: 예상 타입은 ${e.expected}, 받은 타입은 ${n(e.input)}입니다`;
            case `invalid_value`:
              return e.values.length === 1
                ? `잘못된 입력: 값은 ${N(e.values[0])} 이어야 합니다`
                : `잘못된 옵션: ${S(e.values, `또는 `)} 중 하나여야 합니다`;
            case `too_big`: {
              let n = e.inclusive ? `이하` : `미만`,
                r = n === `미만` ? `이어야 합니다` : `여야 합니다`,
                i = t(e.origin),
                a = i?.unit ?? `요소`;
              return i
                ? `${e.origin ?? `값`}이 너무 큽니다: ${e.maximum.toString()}${a} ${n}${r}`
                : `${e.origin ?? `값`}이 너무 큽니다: ${e.maximum.toString()} ${n}${r}`;
            }
            case `too_small`: {
              let n = e.inclusive ? `이상` : `초과`,
                r = n === `이상` ? `이어야 합니다` : `여야 합니다`,
                i = t(e.origin),
                a = i?.unit ?? `요소`;
              return i
                ? `${e.origin ?? `값`}이 너무 작습니다: ${e.minimum.toString()}${a} ${n}${r}`
                : `${e.origin ?? `값`}이 너무 작습니다: ${e.minimum.toString()} ${n}${r}`;
            }
            case `invalid_format`: {
              let t = e;
              return t.format === `starts_with`
                ? `잘못된 문자열: "${t.prefix}"(으)로 시작해야 합니다`
                : t.format === `ends_with`
                  ? `잘못된 문자열: "${t.suffix}"(으)로 끝나야 합니다`
                  : t.format === `includes`
                    ? `잘못된 문자열: "${t.includes}"을(를) 포함해야 합니다`
                    : t.format === `regex`
                      ? `잘못된 문자열: 정규식 ${t.pattern} 패턴과 일치해야 합니다`
                      : `잘못된 ${r[t.format] ?? e.format}`;
            }
            case `not_multiple_of`:
              return `잘못된 숫자: ${e.divisor}의 배수여야 합니다`;
            case `unrecognized_keys`:
              return `인식할 수 없는 키: ${S(e.keys, `, `)}`;
            case `invalid_key`:
              return `잘못된 키: ${e.origin}`;
            case `invalid_union`:
              return `잘못된 입력`;
            case `invalid_element`:
              return `잘못된 값: ${e.origin}`;
            default:
              return `잘못된 입력`;
          }
        };
      }));
  }))();
}
function Sn() {
  return { localeError: Cn() };
}
var Cn;
function wn() {
  return (wn = e(() => {
    (B(),
      (Cn = () => {
        let e = {
          string: { unit: `знаци`, verb: `да имаат` },
          file: { unit: `бајти`, verb: `да имаат` },
          array: { unit: `ставки`, verb: `да имаат` },
          set: { unit: `ставки`, verb: `да имаат` },
        };
        function t(t) {
          return e[t] ?? null;
        }
        let n = (e) => {
            let t = typeof e;
            switch (t) {
              case `number`:
                return Number.isNaN(e) ? `NaN` : `број`;
              case `object`:
                if (Array.isArray(e)) return `низа`;
                if (e === null) return `null`;
                if (Object.getPrototypeOf(e) !== Object.prototype && e.constructor)
                  return e.constructor.name;
            }
            return t;
          },
          r = {
            regex: `внес`,
            email: `адреса на е-пошта`,
            url: `URL`,
            emoji: `емоџи`,
            uuid: `UUID`,
            uuidv4: `UUIDv4`,
            uuidv6: `UUIDv6`,
            nanoid: `nanoid`,
            guid: `GUID`,
            cuid: `cuid`,
            cuid2: `cuid2`,
            ulid: `ULID`,
            xid: `XID`,
            ksuid: `KSUID`,
            datetime: `ISO датум и време`,
            date: `ISO датум`,
            time: `ISO време`,
            duration: `ISO времетраење`,
            ipv4: `IPv4 адреса`,
            ipv6: `IPv6 адреса`,
            cidrv4: `IPv4 опсег`,
            cidrv6: `IPv6 опсег`,
            base64: `base64-енкодирана низа`,
            base64url: `base64url-енкодирана низа`,
            json_string: `JSON низа`,
            e164: `E.164 број`,
            jwt: `JWT`,
            template_literal: `внес`,
          };
        return (e) => {
          switch (e.code) {
            case `invalid_type`:
              return `Грешен внес: се очекува ${e.expected}, примено ${n(e.input)}`;
            case `invalid_value`:
              return e.values.length === 1
                ? `Invalid input: expected ${N(e.values[0])}`
                : `Грешана опција: се очекува една ${S(e.values, `|`)}`;
            case `too_big`: {
              let n = e.inclusive ? `<=` : `<`,
                r = t(e.origin);
              return r
                ? `Премногу голем: се очекува ${e.origin ?? `вредноста`} да има ${n}${e.maximum.toString()} ${r.unit ?? `елементи`}`
                : `Премногу голем: се очекува ${e.origin ?? `вредноста`} да биде ${n}${e.maximum.toString()}`;
            }
            case `too_small`: {
              let n = e.inclusive ? `>=` : `>`,
                r = t(e.origin);
              return r
                ? `Премногу мал: се очекува ${e.origin} да има ${n}${e.minimum.toString()} ${r.unit}`
                : `Премногу мал: се очекува ${e.origin} да биде ${n}${e.minimum.toString()}`;
            }
            case `invalid_format`: {
              let t = e;
              return t.format === `starts_with`
                ? `Неважечка низа: мора да започнува со "${t.prefix}"`
                : t.format === `ends_with`
                  ? `Неважечка низа: мора да завршува со "${t.suffix}"`
                  : t.format === `includes`
                    ? `Неважечка низа: мора да вклучува "${t.includes}"`
                    : t.format === `regex`
                      ? `Неважечка низа: мора да одгоара на патернот ${t.pattern}`
                      : `Invalid ${r[t.format] ?? e.format}`;
            }
            case `not_multiple_of`:
              return `Грешен број: мора да биде делив со ${e.divisor}`;
            case `unrecognized_keys`:
              return `${e.keys.length > 1 ? `Непрепознаени клучеви` : `Непрепознаен клуч`}: ${S(e.keys, `, `)}`;
            case `invalid_key`:
              return `Грешен клуч во ${e.origin}`;
            case `invalid_union`:
              return `Грешен внес`;
            case `invalid_element`:
              return `Грешна вредност во ${e.origin}`;
            default:
              return `Грешен внес`;
          }
        };
      }));
  }))();
}
function Tn() {
  return { localeError: En() };
}
var En;
function Dn() {
  return (Dn = e(() => {
    (B(),
      (En = () => {
        let e = {
          string: { unit: `aksara`, verb: `mempunyai` },
          file: { unit: `bait`, verb: `mempunyai` },
          array: { unit: `elemen`, verb: `mempunyai` },
          set: { unit: `elemen`, verb: `mempunyai` },
        };
        function t(t) {
          return e[t] ?? null;
        }
        let n = (e) => {
            let t = typeof e;
            switch (t) {
              case `number`:
                return Number.isNaN(e) ? `NaN` : `nombor`;
              case `object`:
                if (Array.isArray(e)) return `array`;
                if (e === null) return `null`;
                if (Object.getPrototypeOf(e) !== Object.prototype && e.constructor)
                  return e.constructor.name;
            }
            return t;
          },
          r = {
            regex: `input`,
            email: `alamat e-mel`,
            url: `URL`,
            emoji: `emoji`,
            uuid: `UUID`,
            uuidv4: `UUIDv4`,
            uuidv6: `UUIDv6`,
            nanoid: `nanoid`,
            guid: `GUID`,
            cuid: `cuid`,
            cuid2: `cuid2`,
            ulid: `ULID`,
            xid: `XID`,
            ksuid: `KSUID`,
            datetime: `tarikh masa ISO`,
            date: `tarikh ISO`,
            time: `masa ISO`,
            duration: `tempoh ISO`,
            ipv4: `alamat IPv4`,
            ipv6: `alamat IPv6`,
            cidrv4: `julat IPv4`,
            cidrv6: `julat IPv6`,
            base64: `string dikodkan base64`,
            base64url: `string dikodkan base64url`,
            json_string: `string JSON`,
            e164: `nombor E.164`,
            jwt: `JWT`,
            template_literal: `input`,
          };
        return (e) => {
          switch (e.code) {
            case `invalid_type`:
              return `Input tidak sah: dijangka ${e.expected}, diterima ${n(e.input)}`;
            case `invalid_value`:
              return e.values.length === 1
                ? `Input tidak sah: dijangka ${N(e.values[0])}`
                : `Pilihan tidak sah: dijangka salah satu daripada ${S(e.values, `|`)}`;
            case `too_big`: {
              let n = e.inclusive ? `<=` : `<`,
                r = t(e.origin);
              return r
                ? `Terlalu besar: dijangka ${e.origin ?? `nilai`} ${r.verb} ${n}${e.maximum.toString()} ${r.unit ?? `elemen`}`
                : `Terlalu besar: dijangka ${e.origin ?? `nilai`} adalah ${n}${e.maximum.toString()}`;
            }
            case `too_small`: {
              let n = e.inclusive ? `>=` : `>`,
                r = t(e.origin);
              return r
                ? `Terlalu kecil: dijangka ${e.origin} ${r.verb} ${n}${e.minimum.toString()} ${r.unit}`
                : `Terlalu kecil: dijangka ${e.origin} adalah ${n}${e.minimum.toString()}`;
            }
            case `invalid_format`: {
              let t = e;
              return t.format === `starts_with`
                ? `String tidak sah: mesti bermula dengan "${t.prefix}"`
                : t.format === `ends_with`
                  ? `String tidak sah: mesti berakhir dengan "${t.suffix}"`
                  : t.format === `includes`
                    ? `String tidak sah: mesti mengandungi "${t.includes}"`
                    : t.format === `regex`
                      ? `String tidak sah: mesti sepadan dengan corak ${t.pattern}`
                      : `${r[t.format] ?? e.format} tidak sah`;
            }
            case `not_multiple_of`:
              return `Nombor tidak sah: perlu gandaan ${e.divisor}`;
            case `unrecognized_keys`:
              return `Kunci tidak dikenali: ${S(e.keys, `, `)}`;
            case `invalid_key`:
              return `Kunci tidak sah dalam ${e.origin}`;
            case `invalid_union`:
              return `Input tidak sah`;
            case `invalid_element`:
              return `Nilai tidak sah dalam ${e.origin}`;
            default:
              return `Input tidak sah`;
          }
        };
      }));
  }))();
}
function On() {
  return { localeError: kn() };
}
var kn;
function An() {
  return (An = e(() => {
    (B(),
      (kn = () => {
        let e = {
          string: { unit: `tekens` },
          file: { unit: `bytes` },
          array: { unit: `elementen` },
          set: { unit: `elementen` },
        };
        function t(t) {
          return e[t] ?? null;
        }
        let n = (e) => {
            let t = typeof e;
            switch (t) {
              case `number`:
                return Number.isNaN(e) ? `NaN` : `getal`;
              case `object`:
                if (Array.isArray(e)) return `array`;
                if (e === null) return `null`;
                if (Object.getPrototypeOf(e) !== Object.prototype && e.constructor)
                  return e.constructor.name;
            }
            return t;
          },
          r = {
            regex: `invoer`,
            email: `emailadres`,
            url: `URL`,
            emoji: `emoji`,
            uuid: `UUID`,
            uuidv4: `UUIDv4`,
            uuidv6: `UUIDv6`,
            nanoid: `nanoid`,
            guid: `GUID`,
            cuid: `cuid`,
            cuid2: `cuid2`,
            ulid: `ULID`,
            xid: `XID`,
            ksuid: `KSUID`,
            datetime: `ISO datum en tijd`,
            date: `ISO datum`,
            time: `ISO tijd`,
            duration: `ISO duur`,
            ipv4: `IPv4-adres`,
            ipv6: `IPv6-adres`,
            cidrv4: `IPv4-bereik`,
            cidrv6: `IPv6-bereik`,
            base64: `base64-gecodeerde tekst`,
            base64url: `base64 URL-gecodeerde tekst`,
            json_string: `JSON string`,
            e164: `E.164-nummer`,
            jwt: `JWT`,
            template_literal: `invoer`,
          };
        return (e) => {
          switch (e.code) {
            case `invalid_type`:
              return `Ongeldige invoer: verwacht ${e.expected}, ontving ${n(e.input)}`;
            case `invalid_value`:
              return e.values.length === 1
                ? `Ongeldige invoer: verwacht ${N(e.values[0])}`
                : `Ongeldige optie: verwacht één van ${S(e.values, `|`)}`;
            case `too_big`: {
              let n = e.inclusive ? `<=` : `<`,
                r = t(e.origin);
              return r
                ? `Te lang: verwacht dat ${e.origin ?? `waarde`} ${n}${e.maximum.toString()} ${r.unit ?? `elementen`} bevat`
                : `Te lang: verwacht dat ${e.origin ?? `waarde`} ${n}${e.maximum.toString()} is`;
            }
            case `too_small`: {
              let n = e.inclusive ? `>=` : `>`,
                r = t(e.origin);
              return r
                ? `Te kort: verwacht dat ${e.origin} ${n}${e.minimum.toString()} ${r.unit} bevat`
                : `Te kort: verwacht dat ${e.origin} ${n}${e.minimum.toString()} is`;
            }
            case `invalid_format`: {
              let t = e;
              return t.format === `starts_with`
                ? `Ongeldige tekst: moet met "${t.prefix}" beginnen`
                : t.format === `ends_with`
                  ? `Ongeldige tekst: moet op "${t.suffix}" eindigen`
                  : t.format === `includes`
                    ? `Ongeldige tekst: moet "${t.includes}" bevatten`
                    : t.format === `regex`
                      ? `Ongeldige tekst: moet overeenkomen met patroon ${t.pattern}`
                      : `Ongeldig: ${r[t.format] ?? e.format}`;
            }
            case `not_multiple_of`:
              return `Ongeldig getal: moet een veelvoud van ${e.divisor} zijn`;
            case `unrecognized_keys`:
              return `Onbekende key${e.keys.length > 1 ? `s` : ``}: ${S(e.keys, `, `)}`;
            case `invalid_key`:
              return `Ongeldige key in ${e.origin}`;
            case `invalid_union`:
              return `Ongeldige invoer`;
            case `invalid_element`:
              return `Ongeldige waarde in ${e.origin}`;
            default:
              return `Ongeldige invoer`;
          }
        };
      }));
  }))();
}
function jn() {
  return { localeError: Mn() };
}
var Mn;
function Nn() {
  return (Nn = e(() => {
    (B(),
      (Mn = () => {
        let e = {
          string: { unit: `tegn`, verb: `å ha` },
          file: { unit: `bytes`, verb: `å ha` },
          array: { unit: `elementer`, verb: `å inneholde` },
          set: { unit: `elementer`, verb: `å inneholde` },
        };
        function t(t) {
          return e[t] ?? null;
        }
        let n = (e) => {
            let t = typeof e;
            switch (t) {
              case `number`:
                return Number.isNaN(e) ? `NaN` : `tall`;
              case `object`:
                if (Array.isArray(e)) return `liste`;
                if (e === null) return `null`;
                if (Object.getPrototypeOf(e) !== Object.prototype && e.constructor)
                  return e.constructor.name;
            }
            return t;
          },
          r = {
            regex: `input`,
            email: `e-postadresse`,
            url: `URL`,
            emoji: `emoji`,
            uuid: `UUID`,
            uuidv4: `UUIDv4`,
            uuidv6: `UUIDv6`,
            nanoid: `nanoid`,
            guid: `GUID`,
            cuid: `cuid`,
            cuid2: `cuid2`,
            ulid: `ULID`,
            xid: `XID`,
            ksuid: `KSUID`,
            datetime: `ISO dato- og klokkeslett`,
            date: `ISO-dato`,
            time: `ISO-klokkeslett`,
            duration: `ISO-varighet`,
            ipv4: `IPv4-område`,
            ipv6: `IPv6-område`,
            cidrv4: `IPv4-spekter`,
            cidrv6: `IPv6-spekter`,
            base64: `base64-enkodet streng`,
            base64url: `base64url-enkodet streng`,
            json_string: `JSON-streng`,
            e164: `E.164-nummer`,
            jwt: `JWT`,
            template_literal: `input`,
          };
        return (e) => {
          switch (e.code) {
            case `invalid_type`:
              return `Ugyldig input: forventet ${e.expected}, fikk ${n(e.input)}`;
            case `invalid_value`:
              return e.values.length === 1
                ? `Ugyldig verdi: forventet ${N(e.values[0])}`
                : `Ugyldig valg: forventet en av ${S(e.values, `|`)}`;
            case `too_big`: {
              let n = e.inclusive ? `<=` : `<`,
                r = t(e.origin);
              return r
                ? `For stor(t): forventet ${e.origin ?? `value`} til å ha ${n}${e.maximum.toString()} ${r.unit ?? `elementer`}`
                : `For stor(t): forventet ${e.origin ?? `value`} til å ha ${n}${e.maximum.toString()}`;
            }
            case `too_small`: {
              let n = e.inclusive ? `>=` : `>`,
                r = t(e.origin);
              return r
                ? `For lite(n): forventet ${e.origin} til å ha ${n}${e.minimum.toString()} ${r.unit}`
                : `For lite(n): forventet ${e.origin} til å ha ${n}${e.minimum.toString()}`;
            }
            case `invalid_format`: {
              let t = e;
              return t.format === `starts_with`
                ? `Ugyldig streng: må starte med "${t.prefix}"`
                : t.format === `ends_with`
                  ? `Ugyldig streng: må ende med "${t.suffix}"`
                  : t.format === `includes`
                    ? `Ugyldig streng: må inneholde "${t.includes}"`
                    : t.format === `regex`
                      ? `Ugyldig streng: må matche mønsteret ${t.pattern}`
                      : `Ugyldig ${r[t.format] ?? e.format}`;
            }
            case `not_multiple_of`:
              return `Ugyldig tall: må være et multiplum av ${e.divisor}`;
            case `unrecognized_keys`:
              return `${e.keys.length > 1 ? `Ukjente nøkler` : `Ukjent nøkkel`}: ${S(e.keys, `, `)}`;
            case `invalid_key`:
              return `Ugyldig nøkkel i ${e.origin}`;
            case `invalid_union`:
              return `Ugyldig input`;
            case `invalid_element`:
              return `Ugyldig verdi i ${e.origin}`;
            default:
              return `Ugyldig input`;
          }
        };
      }));
  }))();
}
function Pn() {
  return { localeError: Fn() };
}
var Fn;
function In() {
  return (In = e(() => {
    (B(),
      (Fn = () => {
        let e = {
          string: { unit: `harf`, verb: `olmalıdır` },
          file: { unit: `bayt`, verb: `olmalıdır` },
          array: { unit: `unsur`, verb: `olmalıdır` },
          set: { unit: `unsur`, verb: `olmalıdır` },
        };
        function t(t) {
          return e[t] ?? null;
        }
        let n = (e) => {
            let t = typeof e;
            switch (t) {
              case `number`:
                return Number.isNaN(e) ? `NaN` : `numara`;
              case `object`:
                if (Array.isArray(e)) return `saf`;
                if (e === null) return `gayb`;
                if (Object.getPrototypeOf(e) !== Object.prototype && e.constructor)
                  return e.constructor.name;
            }
            return t;
          },
          r = {
            regex: `giren`,
            email: `epostagâh`,
            url: `URL`,
            emoji: `emoji`,
            uuid: `UUID`,
            uuidv4: `UUIDv4`,
            uuidv6: `UUIDv6`,
            nanoid: `nanoid`,
            guid: `GUID`,
            cuid: `cuid`,
            cuid2: `cuid2`,
            ulid: `ULID`,
            xid: `XID`,
            ksuid: `KSUID`,
            datetime: `ISO hengâmı`,
            date: `ISO tarihi`,
            time: `ISO zamanı`,
            duration: `ISO müddeti`,
            ipv4: `IPv4 nişânı`,
            ipv6: `IPv6 nişânı`,
            cidrv4: `IPv4 menzili`,
            cidrv6: `IPv6 menzili`,
            base64: `base64-şifreli metin`,
            base64url: `base64url-şifreli metin`,
            json_string: `JSON metin`,
            e164: `E.164 sayısı`,
            jwt: `JWT`,
            template_literal: `giren`,
          };
        return (e) => {
          switch (e.code) {
            case `invalid_type`:
              return `Fâsit giren: umulan ${e.expected}, alınan ${n(e.input)}`;
            case `invalid_value`:
              return e.values.length === 1
                ? `Fâsit giren: umulan ${N(e.values[0])}`
                : `Fâsit tercih: mûteberler ${S(e.values, `|`)}`;
            case `too_big`: {
              let n = e.inclusive ? `<=` : `<`,
                r = t(e.origin);
              return r
                ? `Fazla büyük: ${e.origin ?? `value`}, ${n}${e.maximum.toString()} ${r.unit ?? `elements`} sahip olmalıydı.`
                : `Fazla büyük: ${e.origin ?? `value`}, ${n}${e.maximum.toString()} olmalıydı.`;
            }
            case `too_small`: {
              let n = e.inclusive ? `>=` : `>`,
                r = t(e.origin);
              return r
                ? `Fazla küçük: ${e.origin}, ${n}${e.minimum.toString()} ${r.unit} sahip olmalıydı.`
                : `Fazla küçük: ${e.origin}, ${n}${e.minimum.toString()} olmalıydı.`;
            }
            case `invalid_format`: {
              let t = e;
              return t.format === `starts_with`
                ? `Fâsit metin: "${t.prefix}" ile başlamalı.`
                : t.format === `ends_with`
                  ? `Fâsit metin: "${t.suffix}" ile bitmeli.`
                  : t.format === `includes`
                    ? `Fâsit metin: "${t.includes}" ihtivâ etmeli.`
                    : t.format === `regex`
                      ? `Fâsit metin: ${t.pattern} nakşına uymalı.`
                      : `Fâsit ${r[t.format] ?? e.format}`;
            }
            case `not_multiple_of`:
              return `Fâsit sayı: ${e.divisor} katı olmalıydı.`;
            case `unrecognized_keys`:
              return `Tanınmayan anahtar ${e.keys.length > 1 ? `s` : ``}: ${S(e.keys, `, `)}`;
            case `invalid_key`:
              return `${e.origin} için tanınmayan anahtar var.`;
            case `invalid_union`:
              return `Giren tanınamadı.`;
            case `invalid_element`:
              return `${e.origin} için tanınmayan kıymet var.`;
            default:
              return `Kıymet tanınamadı.`;
          }
        };
      }));
  }))();
}
function Ln() {
  return { localeError: Rn() };
}
var Rn;
function zn() {
  return (zn = e(() => {
    (B(),
      (Rn = () => {
        let e = {
          string: { unit: `توکي`, verb: `ولري` },
          file: { unit: `بایټس`, verb: `ولري` },
          array: { unit: `توکي`, verb: `ولري` },
          set: { unit: `توکي`, verb: `ولري` },
        };
        function t(t) {
          return e[t] ?? null;
        }
        let n = (e) => {
            let t = typeof e;
            switch (t) {
              case `number`:
                return Number.isNaN(e) ? `NaN` : `عدد`;
              case `object`:
                if (Array.isArray(e)) return `ارې`;
                if (e === null) return `null`;
                if (Object.getPrototypeOf(e) !== Object.prototype && e.constructor)
                  return e.constructor.name;
            }
            return t;
          },
          r = {
            regex: `ورودي`,
            email: `بریښنالیک`,
            url: `یو آر ال`,
            emoji: `ایموجي`,
            uuid: `UUID`,
            uuidv4: `UUIDv4`,
            uuidv6: `UUIDv6`,
            nanoid: `nanoid`,
            guid: `GUID`,
            cuid: `cuid`,
            cuid2: `cuid2`,
            ulid: `ULID`,
            xid: `XID`,
            ksuid: `KSUID`,
            datetime: `نیټه او وخت`,
            date: `نېټه`,
            time: `وخت`,
            duration: `موده`,
            ipv4: `د IPv4 پته`,
            ipv6: `د IPv6 پته`,
            cidrv4: `د IPv4 ساحه`,
            cidrv6: `د IPv6 ساحه`,
            base64: `base64-encoded متن`,
            base64url: `base64url-encoded متن`,
            json_string: `JSON متن`,
            e164: `د E.164 شمېره`,
            jwt: `JWT`,
            template_literal: `ورودي`,
          };
        return (e) => {
          switch (e.code) {
            case `invalid_type`:
              return `ناسم ورودي: باید ${e.expected} وای, مګر ${n(e.input)} ترلاسه شو`;
            case `invalid_value`:
              return e.values.length === 1
                ? `ناسم ورودي: باید ${N(e.values[0])} وای`
                : `ناسم انتخاب: باید یو له ${S(e.values, `|`)} څخه وای`;
            case `too_big`: {
              let n = e.inclusive ? `<=` : `<`,
                r = t(e.origin);
              return r
                ? `ډیر لوی: ${e.origin ?? `ارزښت`} باید ${n}${e.maximum.toString()} ${r.unit ?? `عنصرونه`} ولري`
                : `ډیر لوی: ${e.origin ?? `ارزښت`} باید ${n}${e.maximum.toString()} وي`;
            }
            case `too_small`: {
              let n = e.inclusive ? `>=` : `>`,
                r = t(e.origin);
              return r
                ? `ډیر کوچنی: ${e.origin} باید ${n}${e.minimum.toString()} ${r.unit} ولري`
                : `ډیر کوچنی: ${e.origin} باید ${n}${e.minimum.toString()} وي`;
            }
            case `invalid_format`: {
              let t = e;
              return t.format === `starts_with`
                ? `ناسم متن: باید د "${t.prefix}" سره پیل شي`
                : t.format === `ends_with`
                  ? `ناسم متن: باید د "${t.suffix}" سره پای ته ورسيږي`
                  : t.format === `includes`
                    ? `ناسم متن: باید "${t.includes}" ولري`
                    : t.format === `regex`
                      ? `ناسم متن: باید د ${t.pattern} سره مطابقت ولري`
                      : `${r[t.format] ?? e.format} ناسم دی`;
            }
            case `not_multiple_of`:
              return `ناسم عدد: باید د ${e.divisor} مضرب وي`;
            case `unrecognized_keys`:
              return `ناسم ${e.keys.length > 1 ? `کلیډونه` : `کلیډ`}: ${S(e.keys, `, `)}`;
            case `invalid_key`:
              return `ناسم کلیډ په ${e.origin} کې`;
            case `invalid_union`:
              return `ناسمه ورودي`;
            case `invalid_element`:
              return `ناسم عنصر په ${e.origin} کې`;
            default:
              return `ناسمه ورودي`;
          }
        };
      }));
  }))();
}
function Bn() {
  return { localeError: Vn() };
}
var Vn;
function Hn() {
  return (Hn = e(() => {
    (B(),
      (Vn = () => {
        let e = {
          string: { unit: `znaków`, verb: `mieć` },
          file: { unit: `bajtów`, verb: `mieć` },
          array: { unit: `elementów`, verb: `mieć` },
          set: { unit: `elementów`, verb: `mieć` },
        };
        function t(t) {
          return e[t] ?? null;
        }
        let n = (e) => {
            let t = typeof e;
            switch (t) {
              case `number`:
                return Number.isNaN(e) ? `NaN` : `liczba`;
              case `object`:
                if (Array.isArray(e)) return `tablica`;
                if (e === null) return `null`;
                if (Object.getPrototypeOf(e) !== Object.prototype && e.constructor)
                  return e.constructor.name;
            }
            return t;
          },
          r = {
            regex: `wyrażenie`,
            email: `adres email`,
            url: `URL`,
            emoji: `emoji`,
            uuid: `UUID`,
            uuidv4: `UUIDv4`,
            uuidv6: `UUIDv6`,
            nanoid: `nanoid`,
            guid: `GUID`,
            cuid: `cuid`,
            cuid2: `cuid2`,
            ulid: `ULID`,
            xid: `XID`,
            ksuid: `KSUID`,
            datetime: `data i godzina w formacie ISO`,
            date: `data w formacie ISO`,
            time: `godzina w formacie ISO`,
            duration: `czas trwania ISO`,
            ipv4: `adres IPv4`,
            ipv6: `adres IPv6`,
            cidrv4: `zakres IPv4`,
            cidrv6: `zakres IPv6`,
            base64: `ciąg znaków zakodowany w formacie base64`,
            base64url: `ciąg znaków zakodowany w formacie base64url`,
            json_string: `ciąg znaków w formacie JSON`,
            e164: `liczba E.164`,
            jwt: `JWT`,
            template_literal: `wejście`,
          };
        return (e) => {
          switch (e.code) {
            case `invalid_type`:
              return `Nieprawidłowe dane wejściowe: oczekiwano ${e.expected}, otrzymano ${n(e.input)}`;
            case `invalid_value`:
              return e.values.length === 1
                ? `Nieprawidłowe dane wejściowe: oczekiwano ${N(e.values[0])}`
                : `Nieprawidłowa opcja: oczekiwano jednej z wartości ${S(e.values, `|`)}`;
            case `too_big`: {
              let n = e.inclusive ? `<=` : `<`,
                r = t(e.origin);
              return r
                ? `Za duża wartość: oczekiwano, że ${e.origin ?? `wartość`} będzie mieć ${n}${e.maximum.toString()} ${r.unit ?? `elementów`}`
                : `Zbyt duż(y/a/e): oczekiwano, że ${e.origin ?? `wartość`} będzie wynosić ${n}${e.maximum.toString()}`;
            }
            case `too_small`: {
              let n = e.inclusive ? `>=` : `>`,
                r = t(e.origin);
              return r
                ? `Za mała wartość: oczekiwano, że ${e.origin ?? `wartość`} będzie mieć ${n}${e.minimum.toString()} ${r.unit ?? `elementów`}`
                : `Zbyt mał(y/a/e): oczekiwano, że ${e.origin ?? `wartość`} będzie wynosić ${n}${e.minimum.toString()}`;
            }
            case `invalid_format`: {
              let t = e;
              return t.format === `starts_with`
                ? `Nieprawidłowy ciąg znaków: musi zaczynać się od "${t.prefix}"`
                : t.format === `ends_with`
                  ? `Nieprawidłowy ciąg znaków: musi kończyć się na "${t.suffix}"`
                  : t.format === `includes`
                    ? `Nieprawidłowy ciąg znaków: musi zawierać "${t.includes}"`
                    : t.format === `regex`
                      ? `Nieprawidłowy ciąg znaków: musi odpowiadać wzorcowi ${t.pattern}`
                      : `Nieprawidłow(y/a/e) ${r[t.format] ?? e.format}`;
            }
            case `not_multiple_of`:
              return `Nieprawidłowa liczba: musi być wielokrotnością ${e.divisor}`;
            case `unrecognized_keys`:
              return `Nierozpoznane klucze${e.keys.length > 1 ? `s` : ``}: ${S(e.keys, `, `)}`;
            case `invalid_key`:
              return `Nieprawidłowy klucz w ${e.origin}`;
            case `invalid_union`:
              return `Nieprawidłowe dane wejściowe`;
            case `invalid_element`:
              return `Nieprawidłowa wartość w ${e.origin}`;
            default:
              return `Nieprawidłowe dane wejściowe`;
          }
        };
      }));
  }))();
}
function Un() {
  return { localeError: Wn() };
}
var Wn;
function Gn() {
  return (Gn = e(() => {
    (B(),
      (Wn = () => {
        let e = {
          string: { unit: `caracteres`, verb: `ter` },
          file: { unit: `bytes`, verb: `ter` },
          array: { unit: `itens`, verb: `ter` },
          set: { unit: `itens`, verb: `ter` },
        };
        function t(t) {
          return e[t] ?? null;
        }
        let n = (e) => {
            let t = typeof e;
            switch (t) {
              case `number`:
                return Number.isNaN(e) ? `NaN` : `número`;
              case `object`:
                if (Array.isArray(e)) return `array`;
                if (e === null) return `nulo`;
                if (Object.getPrototypeOf(e) !== Object.prototype && e.constructor)
                  return e.constructor.name;
            }
            return t;
          },
          r = {
            regex: `padrão`,
            email: `endereço de e-mail`,
            url: `URL`,
            emoji: `emoji`,
            uuid: `UUID`,
            uuidv4: `UUIDv4`,
            uuidv6: `UUIDv6`,
            nanoid: `nanoid`,
            guid: `GUID`,
            cuid: `cuid`,
            cuid2: `cuid2`,
            ulid: `ULID`,
            xid: `XID`,
            ksuid: `KSUID`,
            datetime: `data e hora ISO`,
            date: `data ISO`,
            time: `hora ISO`,
            duration: `duração ISO`,
            ipv4: `endereço IPv4`,
            ipv6: `endereço IPv6`,
            cidrv4: `faixa de IPv4`,
            cidrv6: `faixa de IPv6`,
            base64: `texto codificado em base64`,
            base64url: `URL codificada em base64`,
            json_string: `texto JSON`,
            e164: `número E.164`,
            jwt: `JWT`,
            template_literal: `entrada`,
          };
        return (e) => {
          switch (e.code) {
            case `invalid_type`:
              return `Tipo inválido: esperado ${e.expected}, recebido ${n(e.input)}`;
            case `invalid_value`:
              return e.values.length === 1
                ? `Entrada inválida: esperado ${N(e.values[0])}`
                : `Opção inválida: esperada uma das ${S(e.values, `|`)}`;
            case `too_big`: {
              let n = e.inclusive ? `<=` : `<`,
                r = t(e.origin);
              return r
                ? `Muito grande: esperado que ${e.origin ?? `valor`} tivesse ${n}${e.maximum.toString()} ${r.unit ?? `elementos`}`
                : `Muito grande: esperado que ${e.origin ?? `valor`} fosse ${n}${e.maximum.toString()}`;
            }
            case `too_small`: {
              let n = e.inclusive ? `>=` : `>`,
                r = t(e.origin);
              return r
                ? `Muito pequeno: esperado que ${e.origin} tivesse ${n}${e.minimum.toString()} ${r.unit}`
                : `Muito pequeno: esperado que ${e.origin} fosse ${n}${e.minimum.toString()}`;
            }
            case `invalid_format`: {
              let t = e;
              return t.format === `starts_with`
                ? `Texto inválido: deve começar com "${t.prefix}"`
                : t.format === `ends_with`
                  ? `Texto inválido: deve terminar com "${t.suffix}"`
                  : t.format === `includes`
                    ? `Texto inválido: deve incluir "${t.includes}"`
                    : t.format === `regex`
                      ? `Texto inválido: deve corresponder ao padrão ${t.pattern}`
                      : `${r[t.format] ?? e.format} inválido`;
            }
            case `not_multiple_of`:
              return `Número inválido: deve ser múltiplo de ${e.divisor}`;
            case `unrecognized_keys`:
              return `Chave${e.keys.length > 1 ? `s` : ``} desconhecida${e.keys.length > 1 ? `s` : ``}: ${S(e.keys, `, `)}`;
            case `invalid_key`:
              return `Chave inválida em ${e.origin}`;
            case `invalid_union`:
              return `Entrada inválida`;
            case `invalid_element`:
              return `Valor inválido em ${e.origin}`;
            default:
              return `Campo inválido`;
          }
        };
      }));
  }))();
}
function Kn(e, t, n, r) {
  let i = Math.abs(e),
    a = i % 10,
    o = i % 100;
  return o >= 11 && o <= 19 ? r : a === 1 ? t : a >= 2 && a <= 4 ? n : r;
}
function qn() {
  return { localeError: Jn() };
}
var Jn;
function Yn() {
  return (Yn = e(() => {
    (B(),
      (Jn = () => {
        let e = {
          string: { unit: { one: `символ`, few: `символа`, many: `символов` }, verb: `иметь` },
          file: { unit: { one: `байт`, few: `байта`, many: `байт` }, verb: `иметь` },
          array: { unit: { one: `элемент`, few: `элемента`, many: `элементов` }, verb: `иметь` },
          set: { unit: { one: `элемент`, few: `элемента`, many: `элементов` }, verb: `иметь` },
        };
        function t(t) {
          return e[t] ?? null;
        }
        let n = (e) => {
            let t = typeof e;
            switch (t) {
              case `number`:
                return Number.isNaN(e) ? `NaN` : `число`;
              case `object`:
                if (Array.isArray(e)) return `массив`;
                if (e === null) return `null`;
                if (Object.getPrototypeOf(e) !== Object.prototype && e.constructor)
                  return e.constructor.name;
            }
            return t;
          },
          r = {
            regex: `ввод`,
            email: `email адрес`,
            url: `URL`,
            emoji: `эмодзи`,
            uuid: `UUID`,
            uuidv4: `UUIDv4`,
            uuidv6: `UUIDv6`,
            nanoid: `nanoid`,
            guid: `GUID`,
            cuid: `cuid`,
            cuid2: `cuid2`,
            ulid: `ULID`,
            xid: `XID`,
            ksuid: `KSUID`,
            datetime: `ISO дата и время`,
            date: `ISO дата`,
            time: `ISO время`,
            duration: `ISO длительность`,
            ipv4: `IPv4 адрес`,
            ipv6: `IPv6 адрес`,
            cidrv4: `IPv4 диапазон`,
            cidrv6: `IPv6 диапазон`,
            base64: `строка в формате base64`,
            base64url: `строка в формате base64url`,
            json_string: `JSON строка`,
            e164: `номер E.164`,
            jwt: `JWT`,
            template_literal: `ввод`,
          };
        return (e) => {
          switch (e.code) {
            case `invalid_type`:
              return `Неверный ввод: ожидалось ${e.expected}, получено ${n(e.input)}`;
            case `invalid_value`:
              return e.values.length === 1
                ? `Неверный ввод: ожидалось ${N(e.values[0])}`
                : `Неверный вариант: ожидалось одно из ${S(e.values, `|`)}`;
            case `too_big`: {
              let n = e.inclusive ? `<=` : `<`,
                r = t(e.origin);
              if (r) {
                let t = Kn(Number(e.maximum), r.unit.one, r.unit.few, r.unit.many);
                return `Слишком большое значение: ожидалось, что ${e.origin ?? `значение`} будет иметь ${n}${e.maximum.toString()} ${t}`;
              }
              return `Слишком большое значение: ожидалось, что ${e.origin ?? `значение`} будет ${n}${e.maximum.toString()}`;
            }
            case `too_small`: {
              let n = e.inclusive ? `>=` : `>`,
                r = t(e.origin);
              if (r) {
                let t = Kn(Number(e.minimum), r.unit.one, r.unit.few, r.unit.many);
                return `Слишком маленькое значение: ожидалось, что ${e.origin} будет иметь ${n}${e.minimum.toString()} ${t}`;
              }
              return `Слишком маленькое значение: ожидалось, что ${e.origin} будет ${n}${e.minimum.toString()}`;
            }
            case `invalid_format`: {
              let t = e;
              return t.format === `starts_with`
                ? `Неверная строка: должна начинаться с "${t.prefix}"`
                : t.format === `ends_with`
                  ? `Неверная строка: должна заканчиваться на "${t.suffix}"`
                  : t.format === `includes`
                    ? `Неверная строка: должна содержать "${t.includes}"`
                    : t.format === `regex`
                      ? `Неверная строка: должна соответствовать шаблону ${t.pattern}`
                      : `Неверный ${r[t.format] ?? e.format}`;
            }
            case `not_multiple_of`:
              return `Неверное число: должно быть кратным ${e.divisor}`;
            case `unrecognized_keys`:
              return `Нераспознанн${e.keys.length > 1 ? `ые` : `ый`} ключ${e.keys.length > 1 ? `и` : ``}: ${S(e.keys, `, `)}`;
            case `invalid_key`:
              return `Неверный ключ в ${e.origin}`;
            case `invalid_union`:
              return `Неверные входные данные`;
            case `invalid_element`:
              return `Неверное значение в ${e.origin}`;
            default:
              return `Неверные входные данные`;
          }
        };
      }));
  }))();
}
function Xn() {
  return { localeError: Zn() };
}
var Zn;
function Qn() {
  return (Qn = e(() => {
    (B(),
      (Zn = () => {
        let e = {
          string: { unit: `znakov`, verb: `imeti` },
          file: { unit: `bajtov`, verb: `imeti` },
          array: { unit: `elementov`, verb: `imeti` },
          set: { unit: `elementov`, verb: `imeti` },
        };
        function t(t) {
          return e[t] ?? null;
        }
        let n = (e) => {
            let t = typeof e;
            switch (t) {
              case `number`:
                return Number.isNaN(e) ? `NaN` : `število`;
              case `object`:
                if (Array.isArray(e)) return `tabela`;
                if (e === null) return `null`;
                if (Object.getPrototypeOf(e) !== Object.prototype && e.constructor)
                  return e.constructor.name;
            }
            return t;
          },
          r = {
            regex: `vnos`,
            email: `e-poštni naslov`,
            url: `URL`,
            emoji: `emoji`,
            uuid: `UUID`,
            uuidv4: `UUIDv4`,
            uuidv6: `UUIDv6`,
            nanoid: `nanoid`,
            guid: `GUID`,
            cuid: `cuid`,
            cuid2: `cuid2`,
            ulid: `ULID`,
            xid: `XID`,
            ksuid: `KSUID`,
            datetime: `ISO datum in čas`,
            date: `ISO datum`,
            time: `ISO čas`,
            duration: `ISO trajanje`,
            ipv4: `IPv4 naslov`,
            ipv6: `IPv6 naslov`,
            cidrv4: `obseg IPv4`,
            cidrv6: `obseg IPv6`,
            base64: `base64 kodiran niz`,
            base64url: `base64url kodiran niz`,
            json_string: `JSON niz`,
            e164: `E.164 številka`,
            jwt: `JWT`,
            template_literal: `vnos`,
          };
        return (e) => {
          switch (e.code) {
            case `invalid_type`:
              return `Neveljaven vnos: pričakovano ${e.expected}, prejeto ${n(e.input)}`;
            case `invalid_value`:
              return e.values.length === 1
                ? `Neveljaven vnos: pričakovano ${N(e.values[0])}`
                : `Neveljavna možnost: pričakovano eno izmed ${S(e.values, `|`)}`;
            case `too_big`: {
              let n = e.inclusive ? `<=` : `<`,
                r = t(e.origin);
              return r
                ? `Preveliko: pričakovano, da bo ${e.origin ?? `vrednost`} imelo ${n}${e.maximum.toString()} ${r.unit ?? `elementov`}`
                : `Preveliko: pričakovano, da bo ${e.origin ?? `vrednost`} ${n}${e.maximum.toString()}`;
            }
            case `too_small`: {
              let n = e.inclusive ? `>=` : `>`,
                r = t(e.origin);
              return r
                ? `Premajhno: pričakovano, da bo ${e.origin} imelo ${n}${e.minimum.toString()} ${r.unit}`
                : `Premajhno: pričakovano, da bo ${e.origin} ${n}${e.minimum.toString()}`;
            }
            case `invalid_format`: {
              let t = e;
              return t.format === `starts_with`
                ? `Neveljaven niz: mora se začeti z "${t.prefix}"`
                : t.format === `ends_with`
                  ? `Neveljaven niz: mora se končati z "${t.suffix}"`
                  : t.format === `includes`
                    ? `Neveljaven niz: mora vsebovati "${t.includes}"`
                    : t.format === `regex`
                      ? `Neveljaven niz: mora ustrezati vzorcu ${t.pattern}`
                      : `Neveljaven ${r[t.format] ?? e.format}`;
            }
            case `not_multiple_of`:
              return `Neveljavno število: mora biti večkratnik ${e.divisor}`;
            case `unrecognized_keys`:
              return `Neprepoznan${e.keys.length > 1 ? `i ključi` : ` ključ`}: ${S(e.keys, `, `)}`;
            case `invalid_key`:
              return `Neveljaven ključ v ${e.origin}`;
            case `invalid_union`:
              return `Neveljaven vnos`;
            case `invalid_element`:
              return `Neveljavna vrednost v ${e.origin}`;
            default:
              return `Neveljaven vnos`;
          }
        };
      }));
  }))();
}
function $n() {
  return { localeError: er() };
}
var er;
function tr() {
  return (tr = e(() => {
    (B(),
      (er = () => {
        let e = {
          string: { unit: `tecken`, verb: `att ha` },
          file: { unit: `bytes`, verb: `att ha` },
          array: { unit: `objekt`, verb: `att innehålla` },
          set: { unit: `objekt`, verb: `att innehålla` },
        };
        function t(t) {
          return e[t] ?? null;
        }
        let n = (e) => {
            let t = typeof e;
            switch (t) {
              case `number`:
                return Number.isNaN(e) ? `NaN` : `antal`;
              case `object`:
                if (Array.isArray(e)) return `lista`;
                if (e === null) return `null`;
                if (Object.getPrototypeOf(e) !== Object.prototype && e.constructor)
                  return e.constructor.name;
            }
            return t;
          },
          r = {
            regex: `reguljärt uttryck`,
            email: `e-postadress`,
            url: `URL`,
            emoji: `emoji`,
            uuid: `UUID`,
            uuidv4: `UUIDv4`,
            uuidv6: `UUIDv6`,
            nanoid: `nanoid`,
            guid: `GUID`,
            cuid: `cuid`,
            cuid2: `cuid2`,
            ulid: `ULID`,
            xid: `XID`,
            ksuid: `KSUID`,
            datetime: `ISO-datum och tid`,
            date: `ISO-datum`,
            time: `ISO-tid`,
            duration: `ISO-varaktighet`,
            ipv4: `IPv4-intervall`,
            ipv6: `IPv6-intervall`,
            cidrv4: `IPv4-spektrum`,
            cidrv6: `IPv6-spektrum`,
            base64: `base64-kodad sträng`,
            base64url: `base64url-kodad sträng`,
            json_string: `JSON-sträng`,
            e164: `E.164-nummer`,
            jwt: `JWT`,
            template_literal: `mall-literal`,
          };
        return (e) => {
          switch (e.code) {
            case `invalid_type`:
              return `Ogiltig inmatning: förväntat ${e.expected}, fick ${n(e.input)}`;
            case `invalid_value`:
              return e.values.length === 1
                ? `Ogiltig inmatning: förväntat ${N(e.values[0])}`
                : `Ogiltigt val: förväntade en av ${S(e.values, `|`)}`;
            case `too_big`: {
              let n = e.inclusive ? `<=` : `<`,
                r = t(e.origin);
              return r
                ? `För stor(t): förväntade ${e.origin ?? `värdet`} att ha ${n}${e.maximum.toString()} ${r.unit ?? `element`}`
                : `För stor(t): förväntat ${e.origin ?? `värdet`} att ha ${n}${e.maximum.toString()}`;
            }
            case `too_small`: {
              let n = e.inclusive ? `>=` : `>`,
                r = t(e.origin);
              return r
                ? `För lite(t): förväntade ${e.origin ?? `värdet`} att ha ${n}${e.minimum.toString()} ${r.unit}`
                : `För lite(t): förväntade ${e.origin ?? `värdet`} att ha ${n}${e.minimum.toString()}`;
            }
            case `invalid_format`: {
              let t = e;
              return t.format === `starts_with`
                ? `Ogiltig sträng: måste börja med "${t.prefix}"`
                : t.format === `ends_with`
                  ? `Ogiltig sträng: måste sluta med "${t.suffix}"`
                  : t.format === `includes`
                    ? `Ogiltig sträng: måste innehålla "${t.includes}"`
                    : t.format === `regex`
                      ? `Ogiltig sträng: måste matcha mönstret "${t.pattern}"`
                      : `Ogiltig(t) ${r[t.format] ?? e.format}`;
            }
            case `not_multiple_of`:
              return `Ogiltigt tal: måste vara en multipel av ${e.divisor}`;
            case `unrecognized_keys`:
              return `${e.keys.length > 1 ? `Okända nycklar` : `Okänd nyckel`}: ${S(e.keys, `, `)}`;
            case `invalid_key`:
              return `Ogiltig nyckel i ${e.origin ?? `värdet`}`;
            case `invalid_union`:
              return `Ogiltig input`;
            case `invalid_element`:
              return `Ogiltigt värde i ${e.origin ?? `värdet`}`;
            default:
              return `Ogiltig input`;
          }
        };
      }));
  }))();
}
function nr() {
  return { localeError: rr() };
}
var rr;
function ir() {
  return (ir = e(() => {
    (B(),
      (rr = () => {
        let e = {
          string: { unit: `எழுத்துக்கள்`, verb: `கொண்டிருக்க வேண்டும்` },
          file: { unit: `பைட்டுகள்`, verb: `கொண்டிருக்க வேண்டும்` },
          array: { unit: `உறுப்புகள்`, verb: `கொண்டிருக்க வேண்டும்` },
          set: { unit: `உறுப்புகள்`, verb: `கொண்டிருக்க வேண்டும்` },
        };
        function t(t) {
          return e[t] ?? null;
        }
        let n = (e) => {
            let t = typeof e;
            switch (t) {
              case `number`:
                return Number.isNaN(e) ? `எண் அல்லாதது` : `எண்`;
              case `object`:
                if (Array.isArray(e)) return `அணி`;
                if (e === null) return `வெறுமை`;
                if (Object.getPrototypeOf(e) !== Object.prototype && e.constructor)
                  return e.constructor.name;
            }
            return t;
          },
          r = {
            regex: `உள்ளீடு`,
            email: `மின்னஞ்சல் முகவரி`,
            url: `URL`,
            emoji: `emoji`,
            uuid: `UUID`,
            uuidv4: `UUIDv4`,
            uuidv6: `UUIDv6`,
            nanoid: `nanoid`,
            guid: `GUID`,
            cuid: `cuid`,
            cuid2: `cuid2`,
            ulid: `ULID`,
            xid: `XID`,
            ksuid: `KSUID`,
            datetime: `ISO தேதி நேரம்`,
            date: `ISO தேதி`,
            time: `ISO நேரம்`,
            duration: `ISO கால அளவு`,
            ipv4: `IPv4 முகவரி`,
            ipv6: `IPv6 முகவரி`,
            cidrv4: `IPv4 வரம்பு`,
            cidrv6: `IPv6 வரம்பு`,
            base64: `base64-encoded சரம்`,
            base64url: `base64url-encoded சரம்`,
            json_string: `JSON சரம்`,
            e164: `E.164 எண்`,
            jwt: `JWT`,
            template_literal: `input`,
          };
        return (e) => {
          switch (e.code) {
            case `invalid_type`:
              return `தவறான உள்ளீடு: எதிர்பார்க்கப்பட்டது ${e.expected}, பெறப்பட்டது ${n(e.input)}`;
            case `invalid_value`:
              return e.values.length === 1
                ? `தவறான உள்ளீடு: எதிர்பார்க்கப்பட்டது ${N(e.values[0])}`
                : `தவறான விருப்பம்: எதிர்பார்க்கப்பட்டது ${S(e.values, `|`)} இல் ஒன்று`;
            case `too_big`: {
              let n = e.inclusive ? `<=` : `<`,
                r = t(e.origin);
              return r
                ? `மிக பெரியது: எதிர்பார்க்கப்பட்டது ${e.origin ?? `மதிப்பு`} ${n}${e.maximum.toString()} ${r.unit ?? `உறுப்புகள்`} ஆக இருக்க வேண்டும்`
                : `மிக பெரியது: எதிர்பார்க்கப்பட்டது ${e.origin ?? `மதிப்பு`} ${n}${e.maximum.toString()} ஆக இருக்க வேண்டும்`;
            }
            case `too_small`: {
              let n = e.inclusive ? `>=` : `>`,
                r = t(e.origin);
              return r
                ? `மிகச் சிறியது: எதிர்பார்க்கப்பட்டது ${e.origin} ${n}${e.minimum.toString()} ${r.unit} ஆக இருக்க வேண்டும்`
                : `மிகச் சிறியது: எதிர்பார்க்கப்பட்டது ${e.origin} ${n}${e.minimum.toString()} ஆக இருக்க வேண்டும்`;
            }
            case `invalid_format`: {
              let t = e;
              return t.format === `starts_with`
                ? `தவறான சரம்: "${t.prefix}" இல் தொடங்க வேண்டும்`
                : t.format === `ends_with`
                  ? `தவறான சரம்: "${t.suffix}" இல் முடிவடைய வேண்டும்`
                  : t.format === `includes`
                    ? `தவறான சரம்: "${t.includes}" ஐ உள்ளடக்க வேண்டும்`
                    : t.format === `regex`
                      ? `தவறான சரம்: ${t.pattern} முறைபாட்டுடன் பொருந்த வேண்டும்`
                      : `தவறான ${r[t.format] ?? e.format}`;
            }
            case `not_multiple_of`:
              return `தவறான எண்: ${e.divisor} இன் பலமாக இருக்க வேண்டும்`;
            case `unrecognized_keys`:
              return `அடையாளம் தெரியாத விசை${e.keys.length > 1 ? `கள்` : ``}: ${S(e.keys, `, `)}`;
            case `invalid_key`:
              return `${e.origin} இல் தவறான விசை`;
            case `invalid_union`:
              return `தவறான உள்ளீடு`;
            case `invalid_element`:
              return `${e.origin} இல் தவறான மதிப்பு`;
            default:
              return `தவறான உள்ளீடு`;
          }
        };
      }));
  }))();
}
function ar() {
  return { localeError: or() };
}
var or;
function sr() {
  return (sr = e(() => {
    (B(),
      (or = () => {
        let e = {
          string: { unit: `ตัวอักษร`, verb: `ควรมี` },
          file: { unit: `ไบต์`, verb: `ควรมี` },
          array: { unit: `รายการ`, verb: `ควรมี` },
          set: { unit: `รายการ`, verb: `ควรมี` },
        };
        function t(t) {
          return e[t] ?? null;
        }
        let n = (e) => {
            let t = typeof e;
            switch (t) {
              case `number`:
                return Number.isNaN(e) ? `ไม่ใช่ตัวเลข (NaN)` : `ตัวเลข`;
              case `object`:
                if (Array.isArray(e)) return `อาร์เรย์ (Array)`;
                if (e === null) return `ไม่มีค่า (null)`;
                if (Object.getPrototypeOf(e) !== Object.prototype && e.constructor)
                  return e.constructor.name;
            }
            return t;
          },
          r = {
            regex: `ข้อมูลที่ป้อน`,
            email: `ที่อยู่อีเมล`,
            url: `URL`,
            emoji: `อิโมจิ`,
            uuid: `UUID`,
            uuidv4: `UUIDv4`,
            uuidv6: `UUIDv6`,
            nanoid: `nanoid`,
            guid: `GUID`,
            cuid: `cuid`,
            cuid2: `cuid2`,
            ulid: `ULID`,
            xid: `XID`,
            ksuid: `KSUID`,
            datetime: `วันที่เวลาแบบ ISO`,
            date: `วันที่แบบ ISO`,
            time: `เวลาแบบ ISO`,
            duration: `ช่วงเวลาแบบ ISO`,
            ipv4: `ที่อยู่ IPv4`,
            ipv6: `ที่อยู่ IPv6`,
            cidrv4: `ช่วง IP แบบ IPv4`,
            cidrv6: `ช่วง IP แบบ IPv6`,
            base64: `ข้อความแบบ Base64`,
            base64url: `ข้อความแบบ Base64 สำหรับ URL`,
            json_string: `ข้อความแบบ JSON`,
            e164: `เบอร์โทรศัพท์ระหว่างประเทศ (E.164)`,
            jwt: `โทเคน JWT`,
            template_literal: `ข้อมูลที่ป้อน`,
          };
        return (e) => {
          switch (e.code) {
            case `invalid_type`:
              return `ประเภทข้อมูลไม่ถูกต้อง: ควรเป็น ${e.expected} แต่ได้รับ ${n(e.input)}`;
            case `invalid_value`:
              return e.values.length === 1
                ? `ค่าไม่ถูกต้อง: ควรเป็น ${N(e.values[0])}`
                : `ตัวเลือกไม่ถูกต้อง: ควรเป็นหนึ่งใน ${S(e.values, `|`)}`;
            case `too_big`: {
              let n = e.inclusive ? `ไม่เกิน` : `น้อยกว่า`,
                r = t(e.origin);
              return r
                ? `เกินกำหนด: ${e.origin ?? `ค่า`} ควรมี${n} ${e.maximum.toString()} ${r.unit ?? `รายการ`}`
                : `เกินกำหนด: ${e.origin ?? `ค่า`} ควรมี${n} ${e.maximum.toString()}`;
            }
            case `too_small`: {
              let n = e.inclusive ? `อย่างน้อย` : `มากกว่า`,
                r = t(e.origin);
              return r
                ? `น้อยกว่ากำหนด: ${e.origin} ควรมี${n} ${e.minimum.toString()} ${r.unit}`
                : `น้อยกว่ากำหนด: ${e.origin} ควรมี${n} ${e.minimum.toString()}`;
            }
            case `invalid_format`: {
              let t = e;
              return t.format === `starts_with`
                ? `รูปแบบไม่ถูกต้อง: ข้อความต้องขึ้นต้นด้วย "${t.prefix}"`
                : t.format === `ends_with`
                  ? `รูปแบบไม่ถูกต้อง: ข้อความต้องลงท้ายด้วย "${t.suffix}"`
                  : t.format === `includes`
                    ? `รูปแบบไม่ถูกต้อง: ข้อความต้องมี "${t.includes}" อยู่ในข้อความ`
                    : t.format === `regex`
                      ? `รูปแบบไม่ถูกต้อง: ต้องตรงกับรูปแบบที่กำหนด ${t.pattern}`
                      : `รูปแบบไม่ถูกต้อง: ${r[t.format] ?? e.format}`;
            }
            case `not_multiple_of`:
              return `ตัวเลขไม่ถูกต้อง: ต้องเป็นจำนวนที่หารด้วย ${e.divisor} ได้ลงตัว`;
            case `unrecognized_keys`:
              return `พบคีย์ที่ไม่รู้จัก: ${S(e.keys, `, `)}`;
            case `invalid_key`:
              return `คีย์ไม่ถูกต้องใน ${e.origin}`;
            case `invalid_union`:
              return `ข้อมูลไม่ถูกต้อง: ไม่ตรงกับรูปแบบยูเนียนที่กำหนดไว้`;
            case `invalid_element`:
              return `ข้อมูลไม่ถูกต้องใน ${e.origin}`;
            default:
              return `ข้อมูลไม่ถูกต้อง`;
          }
        };
      }));
  }))();
}
function cr() {
  return { localeError: ur() };
}
var lr, ur;
function dr() {
  return (dr = e(() => {
    (B(),
      (lr = (e) => {
        let t = typeof e;
        switch (t) {
          case `number`:
            return Number.isNaN(e) ? `NaN` : `number`;
          case `object`:
            if (Array.isArray(e)) return `array`;
            if (e === null) return `null`;
            if (Object.getPrototypeOf(e) !== Object.prototype && e.constructor)
              return e.constructor.name;
        }
        return t;
      }),
      (ur = () => {
        let e = {
          string: { unit: `karakter`, verb: `olmalı` },
          file: { unit: `bayt`, verb: `olmalı` },
          array: { unit: `öğe`, verb: `olmalı` },
          set: { unit: `öğe`, verb: `olmalı` },
        };
        function t(t) {
          return e[t] ?? null;
        }
        let n = {
          regex: `girdi`,
          email: `e-posta adresi`,
          url: `URL`,
          emoji: `emoji`,
          uuid: `UUID`,
          uuidv4: `UUIDv4`,
          uuidv6: `UUIDv6`,
          nanoid: `nanoid`,
          guid: `GUID`,
          cuid: `cuid`,
          cuid2: `cuid2`,
          ulid: `ULID`,
          xid: `XID`,
          ksuid: `KSUID`,
          datetime: `ISO tarih ve saat`,
          date: `ISO tarih`,
          time: `ISO saat`,
          duration: `ISO süre`,
          ipv4: `IPv4 adresi`,
          ipv6: `IPv6 adresi`,
          cidrv4: `IPv4 aralığı`,
          cidrv6: `IPv6 aralığı`,
          base64: `base64 ile şifrelenmiş metin`,
          base64url: `base64url ile şifrelenmiş metin`,
          json_string: `JSON dizesi`,
          e164: `E.164 sayısı`,
          jwt: `JWT`,
          template_literal: `Şablon dizesi`,
        };
        return (e) => {
          switch (e.code) {
            case `invalid_type`:
              return `Geçersiz değer: beklenen ${e.expected}, alınan ${lr(e.input)}`;
            case `invalid_value`:
              return e.values.length === 1
                ? `Geçersiz değer: beklenen ${N(e.values[0])}`
                : `Geçersiz seçenek: aşağıdakilerden biri olmalı: ${S(e.values, `|`)}`;
            case `too_big`: {
              let n = e.inclusive ? `<=` : `<`,
                r = t(e.origin);
              return r
                ? `Çok büyük: beklenen ${e.origin ?? `değer`} ${n}${e.maximum.toString()} ${r.unit ?? `öğe`}`
                : `Çok büyük: beklenen ${e.origin ?? `değer`} ${n}${e.maximum.toString()}`;
            }
            case `too_small`: {
              let n = e.inclusive ? `>=` : `>`,
                r = t(e.origin);
              return r
                ? `Çok küçük: beklenen ${e.origin} ${n}${e.minimum.toString()} ${r.unit}`
                : `Çok küçük: beklenen ${e.origin} ${n}${e.minimum.toString()}`;
            }
            case `invalid_format`: {
              let t = e;
              return t.format === `starts_with`
                ? `Geçersiz metin: "${t.prefix}" ile başlamalı`
                : t.format === `ends_with`
                  ? `Geçersiz metin: "${t.suffix}" ile bitmeli`
                  : t.format === `includes`
                    ? `Geçersiz metin: "${t.includes}" içermeli`
                    : t.format === `regex`
                      ? `Geçersiz metin: ${t.pattern} desenine uymalı`
                      : `Geçersiz ${n[t.format] ?? e.format}`;
            }
            case `not_multiple_of`:
              return `Geçersiz sayı: ${e.divisor} ile tam bölünebilmeli`;
            case `unrecognized_keys`:
              return `Tanınmayan anahtar${e.keys.length > 1 ? `lar` : ``}: ${S(e.keys, `, `)}`;
            case `invalid_key`:
              return `${e.origin} içinde geçersiz anahtar`;
            case `invalid_union`:
              return `Geçersiz değer`;
            case `invalid_element`:
              return `${e.origin} içinde geçersiz değer`;
            default:
              return `Geçersiz değer`;
          }
        };
      }));
  }))();
}
function fr() {
  return { localeError: pr() };
}
var pr;
function mr() {
  return (mr = e(() => {
    (B(),
      (pr = () => {
        let e = {
          string: { unit: `символів`, verb: `матиме` },
          file: { unit: `байтів`, verb: `матиме` },
          array: { unit: `елементів`, verb: `матиме` },
          set: { unit: `елементів`, verb: `матиме` },
        };
        function t(t) {
          return e[t] ?? null;
        }
        let n = (e) => {
            let t = typeof e;
            switch (t) {
              case `number`:
                return Number.isNaN(e) ? `NaN` : `число`;
              case `object`:
                if (Array.isArray(e)) return `масив`;
                if (e === null) return `null`;
                if (Object.getPrototypeOf(e) !== Object.prototype && e.constructor)
                  return e.constructor.name;
            }
            return t;
          },
          r = {
            regex: `вхідні дані`,
            email: `адреса електронної пошти`,
            url: `URL`,
            emoji: `емодзі`,
            uuid: `UUID`,
            uuidv4: `UUIDv4`,
            uuidv6: `UUIDv6`,
            nanoid: `nanoid`,
            guid: `GUID`,
            cuid: `cuid`,
            cuid2: `cuid2`,
            ulid: `ULID`,
            xid: `XID`,
            ksuid: `KSUID`,
            datetime: `дата та час ISO`,
            date: `дата ISO`,
            time: `час ISO`,
            duration: `тривалість ISO`,
            ipv4: `адреса IPv4`,
            ipv6: `адреса IPv6`,
            cidrv4: `діапазон IPv4`,
            cidrv6: `діапазон IPv6`,
            base64: `рядок у кодуванні base64`,
            base64url: `рядок у кодуванні base64url`,
            json_string: `рядок JSON`,
            e164: `номер E.164`,
            jwt: `JWT`,
            template_literal: `вхідні дані`,
          };
        return (e) => {
          switch (e.code) {
            case `invalid_type`:
              return `Неправильні вхідні дані: очікується ${e.expected}, отримано ${n(e.input)}`;
            case `invalid_value`:
              return e.values.length === 1
                ? `Неправильні вхідні дані: очікується ${N(e.values[0])}`
                : `Неправильна опція: очікується одне з ${S(e.values, `|`)}`;
            case `too_big`: {
              let n = e.inclusive ? `<=` : `<`,
                r = t(e.origin);
              return r
                ? `Занадто велике: очікується, що ${e.origin ?? `значення`} ${r.verb} ${n}${e.maximum.toString()} ${r.unit ?? `елементів`}`
                : `Занадто велике: очікується, що ${e.origin ?? `значення`} буде ${n}${e.maximum.toString()}`;
            }
            case `too_small`: {
              let n = e.inclusive ? `>=` : `>`,
                r = t(e.origin);
              return r
                ? `Занадто мале: очікується, що ${e.origin} ${r.verb} ${n}${e.minimum.toString()} ${r.unit}`
                : `Занадто мале: очікується, що ${e.origin} буде ${n}${e.minimum.toString()}`;
            }
            case `invalid_format`: {
              let t = e;
              return t.format === `starts_with`
                ? `Неправильний рядок: повинен починатися з "${t.prefix}"`
                : t.format === `ends_with`
                  ? `Неправильний рядок: повинен закінчуватися на "${t.suffix}"`
                  : t.format === `includes`
                    ? `Неправильний рядок: повинен містити "${t.includes}"`
                    : t.format === `regex`
                      ? `Неправильний рядок: повинен відповідати шаблону ${t.pattern}`
                      : `Неправильний ${r[t.format] ?? e.format}`;
            }
            case `not_multiple_of`:
              return `Неправильне число: повинно бути кратним ${e.divisor}`;
            case `unrecognized_keys`:
              return `Нерозпізнаний ключ${e.keys.length > 1 ? `і` : ``}: ${S(e.keys, `, `)}`;
            case `invalid_key`:
              return `Неправильний ключ у ${e.origin}`;
            case `invalid_union`:
              return `Неправильні вхідні дані`;
            case `invalid_element`:
              return `Неправильне значення у ${e.origin}`;
            default:
              return `Неправильні вхідні дані`;
          }
        };
      }));
  }))();
}
function hr() {
  return { localeError: gr() };
}
var gr;
function _r() {
  return (_r = e(() => {
    (B(),
      (gr = () => {
        let e = {
          string: { unit: `حروف`, verb: `ہونا` },
          file: { unit: `بائٹس`, verb: `ہونا` },
          array: { unit: `آئٹمز`, verb: `ہونا` },
          set: { unit: `آئٹمز`, verb: `ہونا` },
        };
        function t(t) {
          return e[t] ?? null;
        }
        let n = (e) => {
            let t = typeof e;
            switch (t) {
              case `number`:
                return Number.isNaN(e) ? `NaN` : `نمبر`;
              case `object`:
                if (Array.isArray(e)) return `آرے`;
                if (e === null) return `نل`;
                if (Object.getPrototypeOf(e) !== Object.prototype && e.constructor)
                  return e.constructor.name;
            }
            return t;
          },
          r = {
            regex: `ان پٹ`,
            email: `ای میل ایڈریس`,
            url: `یو آر ایل`,
            emoji: `ایموجی`,
            uuid: `یو یو آئی ڈی`,
            uuidv4: `یو یو آئی ڈی وی 4`,
            uuidv6: `یو یو آئی ڈی وی 6`,
            nanoid: `نینو آئی ڈی`,
            guid: `جی یو آئی ڈی`,
            cuid: `سی یو آئی ڈی`,
            cuid2: `سی یو آئی ڈی 2`,
            ulid: `یو ایل آئی ڈی`,
            xid: `ایکس آئی ڈی`,
            ksuid: `کے ایس یو آئی ڈی`,
            datetime: `آئی ایس او ڈیٹ ٹائم`,
            date: `آئی ایس او تاریخ`,
            time: `آئی ایس او وقت`,
            duration: `آئی ایس او مدت`,
            ipv4: `آئی پی وی 4 ایڈریس`,
            ipv6: `آئی پی وی 6 ایڈریس`,
            cidrv4: `آئی پی وی 4 رینج`,
            cidrv6: `آئی پی وی 6 رینج`,
            base64: `بیس 64 ان کوڈڈ سٹرنگ`,
            base64url: `بیس 64 یو آر ایل ان کوڈڈ سٹرنگ`,
            json_string: `جے ایس او این سٹرنگ`,
            e164: `ای 164 نمبر`,
            jwt: `جے ڈبلیو ٹی`,
            template_literal: `ان پٹ`,
          };
        return (e) => {
          switch (e.code) {
            case `invalid_type`:
              return `غلط ان پٹ: ${e.expected} متوقع تھا، ${n(e.input)} موصول ہوا`;
            case `invalid_value`:
              return e.values.length === 1
                ? `غلط ان پٹ: ${N(e.values[0])} متوقع تھا`
                : `غلط آپشن: ${S(e.values, `|`)} میں سے ایک متوقع تھا`;
            case `too_big`: {
              let n = e.inclusive ? `<=` : `<`,
                r = t(e.origin);
              return r
                ? `بہت بڑا: ${e.origin ?? `ویلیو`} کے ${n}${e.maximum.toString()} ${r.unit ?? `عناصر`} ہونے متوقع تھے`
                : `بہت بڑا: ${e.origin ?? `ویلیو`} کا ${n}${e.maximum.toString()} ہونا متوقع تھا`;
            }
            case `too_small`: {
              let n = e.inclusive ? `>=` : `>`,
                r = t(e.origin);
              return r
                ? `بہت چھوٹا: ${e.origin} کے ${n}${e.minimum.toString()} ${r.unit} ہونے متوقع تھے`
                : `بہت چھوٹا: ${e.origin} کا ${n}${e.minimum.toString()} ہونا متوقع تھا`;
            }
            case `invalid_format`: {
              let t = e;
              return t.format === `starts_with`
                ? `غلط سٹرنگ: "${t.prefix}" سے شروع ہونا چاہیے`
                : t.format === `ends_with`
                  ? `غلط سٹرنگ: "${t.suffix}" پر ختم ہونا چاہیے`
                  : t.format === `includes`
                    ? `غلط سٹرنگ: "${t.includes}" شامل ہونا چاہیے`
                    : t.format === `regex`
                      ? `غلط سٹرنگ: پیٹرن ${t.pattern} سے میچ ہونا چاہیے`
                      : `غلط ${r[t.format] ?? e.format}`;
            }
            case `not_multiple_of`:
              return `غلط نمبر: ${e.divisor} کا مضاعف ہونا چاہیے`;
            case `unrecognized_keys`:
              return `غیر تسلیم شدہ کی${e.keys.length > 1 ? `ز` : ``}: ${S(e.keys, `، `)}`;
            case `invalid_key`:
              return `${e.origin} میں غلط کی`;
            case `invalid_union`:
              return `غلط ان پٹ`;
            case `invalid_element`:
              return `${e.origin} میں غلط ویلیو`;
            default:
              return `غلط ان پٹ`;
          }
        };
      }));
  }))();
}
function vr() {
  return { localeError: yr() };
}
var yr;
function br() {
  return (br = e(() => {
    (B(),
      (yr = () => {
        let e = {
          string: { unit: `ký tự`, verb: `có` },
          file: { unit: `byte`, verb: `có` },
          array: { unit: `phần tử`, verb: `có` },
          set: { unit: `phần tử`, verb: `có` },
        };
        function t(t) {
          return e[t] ?? null;
        }
        let n = (e) => {
            let t = typeof e;
            switch (t) {
              case `number`:
                return Number.isNaN(e) ? `NaN` : `số`;
              case `object`:
                if (Array.isArray(e)) return `mảng`;
                if (e === null) return `null`;
                if (Object.getPrototypeOf(e) !== Object.prototype && e.constructor)
                  return e.constructor.name;
            }
            return t;
          },
          r = {
            regex: `đầu vào`,
            email: `địa chỉ email`,
            url: `URL`,
            emoji: `emoji`,
            uuid: `UUID`,
            uuidv4: `UUIDv4`,
            uuidv6: `UUIDv6`,
            nanoid: `nanoid`,
            guid: `GUID`,
            cuid: `cuid`,
            cuid2: `cuid2`,
            ulid: `ULID`,
            xid: `XID`,
            ksuid: `KSUID`,
            datetime: `ngày giờ ISO`,
            date: `ngày ISO`,
            time: `giờ ISO`,
            duration: `khoảng thời gian ISO`,
            ipv4: `địa chỉ IPv4`,
            ipv6: `địa chỉ IPv6`,
            cidrv4: `dải IPv4`,
            cidrv6: `dải IPv6`,
            base64: `chuỗi mã hóa base64`,
            base64url: `chuỗi mã hóa base64url`,
            json_string: `chuỗi JSON`,
            e164: `số E.164`,
            jwt: `JWT`,
            template_literal: `đầu vào`,
          };
        return (e) => {
          switch (e.code) {
            case `invalid_type`:
              return `Đầu vào không hợp lệ: mong đợi ${e.expected}, nhận được ${n(e.input)}`;
            case `invalid_value`:
              return e.values.length === 1
                ? `Đầu vào không hợp lệ: mong đợi ${N(e.values[0])}`
                : `Tùy chọn không hợp lệ: mong đợi một trong các giá trị ${S(e.values, `|`)}`;
            case `too_big`: {
              let n = e.inclusive ? `<=` : `<`,
                r = t(e.origin);
              return r
                ? `Quá lớn: mong đợi ${e.origin ?? `giá trị`} ${r.verb} ${n}${e.maximum.toString()} ${r.unit ?? `phần tử`}`
                : `Quá lớn: mong đợi ${e.origin ?? `giá trị`} ${n}${e.maximum.toString()}`;
            }
            case `too_small`: {
              let n = e.inclusive ? `>=` : `>`,
                r = t(e.origin);
              return r
                ? `Quá nhỏ: mong đợi ${e.origin} ${r.verb} ${n}${e.minimum.toString()} ${r.unit}`
                : `Quá nhỏ: mong đợi ${e.origin} ${n}${e.minimum.toString()}`;
            }
            case `invalid_format`: {
              let t = e;
              return t.format === `starts_with`
                ? `Chuỗi không hợp lệ: phải bắt đầu bằng "${t.prefix}"`
                : t.format === `ends_with`
                  ? `Chuỗi không hợp lệ: phải kết thúc bằng "${t.suffix}"`
                  : t.format === `includes`
                    ? `Chuỗi không hợp lệ: phải bao gồm "${t.includes}"`
                    : t.format === `regex`
                      ? `Chuỗi không hợp lệ: phải khớp với mẫu ${t.pattern}`
                      : `${r[t.format] ?? e.format} không hợp lệ`;
            }
            case `not_multiple_of`:
              return `Số không hợp lệ: phải là bội số của ${e.divisor}`;
            case `unrecognized_keys`:
              return `Khóa không được nhận dạng: ${S(e.keys, `, `)}`;
            case `invalid_key`:
              return `Khóa không hợp lệ trong ${e.origin}`;
            case `invalid_union`:
              return `Đầu vào không hợp lệ`;
            case `invalid_element`:
              return `Giá trị không hợp lệ trong ${e.origin}`;
            default:
              return `Đầu vào không hợp lệ`;
          }
        };
      }));
  }))();
}
function xr() {
  return { localeError: Sr() };
}
var Sr;
function Cr() {
  return (Cr = e(() => {
    (B(),
      (Sr = () => {
        let e = {
          string: { unit: `字符`, verb: `包含` },
          file: { unit: `字节`, verb: `包含` },
          array: { unit: `项`, verb: `包含` },
          set: { unit: `项`, verb: `包含` },
        };
        function t(t) {
          return e[t] ?? null;
        }
        let n = (e) => {
            let t = typeof e;
            switch (t) {
              case `number`:
                return Number.isNaN(e) ? `非数字(NaN)` : `数字`;
              case `object`:
                if (Array.isArray(e)) return `数组`;
                if (e === null) return `空值(null)`;
                if (Object.getPrototypeOf(e) !== Object.prototype && e.constructor)
                  return e.constructor.name;
            }
            return t;
          },
          r = {
            regex: `输入`,
            email: `电子邮件`,
            url: `URL`,
            emoji: `表情符号`,
            uuid: `UUID`,
            uuidv4: `UUIDv4`,
            uuidv6: `UUIDv6`,
            nanoid: `nanoid`,
            guid: `GUID`,
            cuid: `cuid`,
            cuid2: `cuid2`,
            ulid: `ULID`,
            xid: `XID`,
            ksuid: `KSUID`,
            datetime: `ISO日期时间`,
            date: `ISO日期`,
            time: `ISO时间`,
            duration: `ISO时长`,
            ipv4: `IPv4地址`,
            ipv6: `IPv6地址`,
            cidrv4: `IPv4网段`,
            cidrv6: `IPv6网段`,
            base64: `base64编码字符串`,
            base64url: `base64url编码字符串`,
            json_string: `JSON字符串`,
            e164: `E.164号码`,
            jwt: `JWT`,
            template_literal: `输入`,
          };
        return (e) => {
          switch (e.code) {
            case `invalid_type`:
              return `无效输入：期望 ${e.expected}，实际接收 ${n(e.input)}`;
            case `invalid_value`:
              return e.values.length === 1
                ? `无效输入：期望 ${N(e.values[0])}`
                : `无效选项：期望以下之一 ${S(e.values, `|`)}`;
            case `too_big`: {
              let n = e.inclusive ? `<=` : `<`,
                r = t(e.origin);
              return r
                ? `数值过大：期望 ${e.origin ?? `值`} ${n}${e.maximum.toString()} ${r.unit ?? `个元素`}`
                : `数值过大：期望 ${e.origin ?? `值`} ${n}${e.maximum.toString()}`;
            }
            case `too_small`: {
              let n = e.inclusive ? `>=` : `>`,
                r = t(e.origin);
              return r
                ? `数值过小：期望 ${e.origin} ${n}${e.minimum.toString()} ${r.unit}`
                : `数值过小：期望 ${e.origin} ${n}${e.minimum.toString()}`;
            }
            case `invalid_format`: {
              let t = e;
              return t.format === `starts_with`
                ? `无效字符串：必须以 "${t.prefix}" 开头`
                : t.format === `ends_with`
                  ? `无效字符串：必须以 "${t.suffix}" 结尾`
                  : t.format === `includes`
                    ? `无效字符串：必须包含 "${t.includes}"`
                    : t.format === `regex`
                      ? `无效字符串：必须满足正则表达式 ${t.pattern}`
                      : `无效${r[t.format] ?? e.format}`;
            }
            case `not_multiple_of`:
              return `无效数字：必须是 ${e.divisor} 的倍数`;
            case `unrecognized_keys`:
              return `出现未知的键(key): ${S(e.keys, `, `)}`;
            case `invalid_key`:
              return `${e.origin} 中的键(key)无效`;
            case `invalid_union`:
              return `无效输入`;
            case `invalid_element`:
              return `${e.origin} 中包含无效值(value)`;
            default:
              return `无效输入`;
          }
        };
      }));
  }))();
}
function wr() {
  return { localeError: Tr() };
}
var Tr;
function Er() {
  return (Er = e(() => {
    (B(),
      (Tr = () => {
        let e = {
          string: { unit: `字元`, verb: `擁有` },
          file: { unit: `位元組`, verb: `擁有` },
          array: { unit: `項目`, verb: `擁有` },
          set: { unit: `項目`, verb: `擁有` },
        };
        function t(t) {
          return e[t] ?? null;
        }
        let n = (e) => {
            let t = typeof e;
            switch (t) {
              case `number`:
                return Number.isNaN(e) ? `NaN` : `number`;
              case `object`:
                if (Array.isArray(e)) return `array`;
                if (e === null) return `null`;
                if (Object.getPrototypeOf(e) !== Object.prototype && e.constructor)
                  return e.constructor.name;
            }
            return t;
          },
          r = {
            regex: `輸入`,
            email: `郵件地址`,
            url: `URL`,
            emoji: `emoji`,
            uuid: `UUID`,
            uuidv4: `UUIDv4`,
            uuidv6: `UUIDv6`,
            nanoid: `nanoid`,
            guid: `GUID`,
            cuid: `cuid`,
            cuid2: `cuid2`,
            ulid: `ULID`,
            xid: `XID`,
            ksuid: `KSUID`,
            datetime: `ISO 日期時間`,
            date: `ISO 日期`,
            time: `ISO 時間`,
            duration: `ISO 期間`,
            ipv4: `IPv4 位址`,
            ipv6: `IPv6 位址`,
            cidrv4: `IPv4 範圍`,
            cidrv6: `IPv6 範圍`,
            base64: `base64 編碼字串`,
            base64url: `base64url 編碼字串`,
            json_string: `JSON 字串`,
            e164: `E.164 數值`,
            jwt: `JWT`,
            template_literal: `輸入`,
          };
        return (e) => {
          switch (e.code) {
            case `invalid_type`:
              return `無效的輸入值：預期為 ${e.expected}，但收到 ${n(e.input)}`;
            case `invalid_value`:
              return e.values.length === 1
                ? `無效的輸入值：預期為 ${N(e.values[0])}`
                : `無效的選項：預期為以下其中之一 ${S(e.values, `|`)}`;
            case `too_big`: {
              let n = e.inclusive ? `<=` : `<`,
                r = t(e.origin);
              return r
                ? `數值過大：預期 ${e.origin ?? `值`} 應為 ${n}${e.maximum.toString()} ${r.unit ?? `個元素`}`
                : `數值過大：預期 ${e.origin ?? `值`} 應為 ${n}${e.maximum.toString()}`;
            }
            case `too_small`: {
              let n = e.inclusive ? `>=` : `>`,
                r = t(e.origin);
              return r
                ? `數值過小：預期 ${e.origin} 應為 ${n}${e.minimum.toString()} ${r.unit}`
                : `數值過小：預期 ${e.origin} 應為 ${n}${e.minimum.toString()}`;
            }
            case `invalid_format`: {
              let t = e;
              return t.format === `starts_with`
                ? `無效的字串：必須以 "${t.prefix}" 開頭`
                : t.format === `ends_with`
                  ? `無效的字串：必須以 "${t.suffix}" 結尾`
                  : t.format === `includes`
                    ? `無效的字串：必須包含 "${t.includes}"`
                    : t.format === `regex`
                      ? `無效的字串：必須符合格式 ${t.pattern}`
                      : `無效的 ${r[t.format] ?? e.format}`;
            }
            case `not_multiple_of`:
              return `無效的數字：必須為 ${e.divisor} 的倍數`;
            case `unrecognized_keys`:
              return `無法識別的鍵值${e.keys.length > 1 ? `們` : ``}：${S(e.keys, `、`)}`;
            case `invalid_key`:
              return `${e.origin} 中有無效的鍵值`;
            case `invalid_union`:
              return `無效的輸入值`;
            case `invalid_element`:
              return `${e.origin} 中有無效的值`;
            default:
              return `無效的輸入值`;
          }
        };
      }));
  }))();
}
function Dr() {
  return { localeError: Or() };
}
var Or;
function kr() {
  return (kr = e(() => {
    (B(),
      (Or = () => {
        let e = {
          string: { unit: `àmi`, verb: `ní` },
          file: { unit: `bytes`, verb: `ní` },
          array: { unit: `nkan`, verb: `ní` },
          set: { unit: `nkan`, verb: `ní` },
        };
        function t(t) {
          return e[t] ?? null;
        }
        let n = (e) => {
            let t = typeof e;
            switch (t) {
              case `number`:
                return Number.isNaN(e) ? `NaN` : `nọ́mbà`;
              case `object`:
                if (Array.isArray(e)) return `akopọ`;
                if (e === null) return `null`;
                if (Object.getPrototypeOf(e) !== Object.prototype && e.constructor)
                  return e.constructor.name;
            }
            return t;
          },
          r = {
            regex: `ẹ̀rọ ìbáwọlé`,
            email: `àdírẹ́sì ìmẹ́lì`,
            url: `URL`,
            emoji: `emoji`,
            uuid: `UUID`,
            uuidv4: `UUIDv4`,
            uuidv6: `UUIDv6`,
            nanoid: `nanoid`,
            guid: `GUID`,
            cuid: `cuid`,
            cuid2: `cuid2`,
            ulid: `ULID`,
            xid: `XID`,
            ksuid: `KSUID`,
            datetime: `àkókò ISO`,
            date: `ọjọ́ ISO`,
            time: `àkókò ISO`,
            duration: `àkókò tó pé ISO`,
            ipv4: `àdírẹ́sì IPv4`,
            ipv6: `àdírẹ́sì IPv6`,
            cidrv4: `àgbègbè IPv4`,
            cidrv6: `àgbègbè IPv6`,
            base64: `ọ̀rọ̀ tí a kọ́ ní base64`,
            base64url: `ọ̀rọ̀ base64url`,
            json_string: `ọ̀rọ̀ JSON`,
            e164: `nọ́mbà E.164`,
            jwt: `JWT`,
            template_literal: `ẹ̀rọ ìbáwọlé`,
          };
        return (e) => {
          switch (e.code) {
            case `invalid_type`:
              return `Ìbáwọlé aṣìṣe: a ní láti fi ${e.expected}, àmọ̀ a rí ${n(e.input)}`;
            case `invalid_value`:
              return e.values.length === 1
                ? `Ìbáwọlé aṣìṣe: a ní láti fi ${N(e.values[0])}`
                : `Àṣàyàn aṣìṣe: yan ọ̀kan lára ${S(e.values, `|`)}`;
            case `too_big`: {
              let n = e.inclusive ? `<=` : `<`,
                r = t(e.origin);
              return r
                ? `Tó pọ̀ jù: a ní láti jẹ́ pé ${e.origin ?? `iye`} ${r.verb} ${n}${e.maximum} ${r.unit}`
                : `Tó pọ̀ jù: a ní láti jẹ́ ${n}${e.maximum}`;
            }
            case `too_small`: {
              let n = e.inclusive ? `>=` : `>`,
                r = t(e.origin);
              return r
                ? `Kéré ju: a ní láti jẹ́ pé ${e.origin} ${r.verb} ${n}${e.minimum} ${r.unit}`
                : `Kéré ju: a ní láti jẹ́ ${n}${e.minimum}`;
            }
            case `invalid_format`: {
              let t = e;
              return t.format === `starts_with`
                ? `Ọ̀rọ̀ aṣìṣe: gbọ́dọ̀ bẹ̀rẹ̀ pẹ̀lú "${t.prefix}"`
                : t.format === `ends_with`
                  ? `Ọ̀rọ̀ aṣìṣe: gbọ́dọ̀ parí pẹ̀lú "${t.suffix}"`
                  : t.format === `includes`
                    ? `Ọ̀rọ̀ aṣìṣe: gbọ́dọ̀ ní "${t.includes}"`
                    : t.format === `regex`
                      ? `Ọ̀rọ̀ aṣìṣe: gbọ́dọ̀ bá àpẹẹrẹ mu ${t.pattern}`
                      : `Aṣìṣe: ${r[t.format] ?? e.format}`;
            }
            case `not_multiple_of`:
              return `Nọ́mbà aṣìṣe: gbọ́dọ̀ jẹ́ èyà pípín ti ${e.divisor}`;
            case `unrecognized_keys`:
              return `Bọtìnì àìmọ̀: ${S(e.keys, `, `)}`;
            case `invalid_key`:
              return `Bọtìnì aṣìṣe nínú ${e.origin}`;
            case `invalid_union`:
              return `Ìbáwọlé aṣìṣe`;
            case `invalid_element`:
              return `Iye aṣìṣe nínú ${e.origin}`;
            default:
              return `Ìbáwọlé aṣìṣe`;
          }
        };
      }));
  }))();
}
var Ar;
function jr() {
  return (jr = e(() => {
    (st(),
      ut(),
      mt(),
      _t(),
      bt(),
      Ct(),
      Et(),
      At(),
      Pt(),
      Lt(),
      Bt(),
      Ut(),
      Kt(),
      Yt(),
      Qt(),
      tn(),
      an(),
      ln(),
      fn(),
      hn(),
      vn(),
      xn(),
      wn(),
      Dn(),
      An(),
      Nn(),
      In(),
      zn(),
      Hn(),
      Gn(),
      Yn(),
      Qn(),
      tr(),
      ir(),
      sr(),
      dr(),
      mr(),
      _r(),
      br(),
      Cr(),
      Er(),
      kr(),
      (Ar = Object.freeze(
        Object.defineProperty(
          {
            __proto__: null,
            ar: at,
            az: ct,
            be: ft,
            ca: ht,
            cs: vt,
            da: xt,
            de: wt,
            en: Dt,
            eo: jt,
            es: Ft,
            fa: Rt,
            fi: Vt,
            fr: Wt,
            frCA: qt,
            he: Xt,
            hu: $t,
            id: nn,
            is: on,
            it: un,
            ja: pn,
            kh: gn,
            ko: yn,
            mk: Sn,
            ms: Tn,
            nl: On,
            no: jn,
            ota: Pn,
            pl: Bn,
            ps: Ln,
            pt: Un,
            ru: qn,
            sl: Xn,
            sv: $n,
            ta: nr,
            th: ar,
            tr: cr,
            ua: fr,
            ur: hr,
            vi: vr,
            yo: Dr,
            zhCN: xr,
            zhTW: wr,
          },
          Symbol.toStringTag,
          { value: `Module` }
        )
      )));
  }))();
}
function V(e, t, n) {
  function r(n, r) {
    var i;
    (Object.defineProperty(n, "_zod", { value: n._zod ?? {}, enumerable: !1 }),
      (i = n._zod).traits ?? (i.traits = /* @__PURE__ */ new Set()),
      n._zod.traits.add(e),
      t(n, r));
    for (let e in o.prototype)
      e in n || Object.defineProperty(n, e, { value: o.prototype[e].bind(n) });
    ((n._zod.constr = o), (n._zod.def = r));
  }
  let i = n?.Parent ?? Object;
  class a extends i {}
  Object.defineProperty(a, "name", { value: e });
  function o(e) {
    var t;
    let i = n?.Parent ? new a() : this;
    (r(i, e), (t = i._zod).deferred ?? (t.deferred = []));
    for (let e of i._zod.deferred) e();
    return i;
  }
  return (
    Object.defineProperty(o, "init", { value: r }),
    Object.defineProperty(o, Symbol.hasInstance, {
      value: (t) => !!(n?.Parent && t instanceof n.Parent) || t?._zod?.traits?.has(e),
    }),
    Object.defineProperty(o, "name", { value: e }),
    o
  );
}
function H(e) {
  return (e && Object.assign(uo, e), uo);
}
function Mr(e, t = (e) => e.message) {
  let n = {},
    r = [];
  for (let i of e.issues)
    i.path.length > 0
      ? ((n[i.path[0]] = n[i.path[0]] || []), n[i.path[0]].push(t(i)))
      : r.push(t(i));
  return { formErrors: r, fieldErrors: n };
}
function Nr(e, t) {
  let n =
      t ||
      function (e) {
        return e.message;
      },
    r = { _errors: [] },
    i = (e) => {
      for (let t of e.issues)
        if (t.code === `invalid_union` && t.errors.length) t.errors.map((e) => i({ issues: e }));
        else if (t.code === `invalid_key`) i({ issues: t.issues });
        else if (t.code === `invalid_element`) i({ issues: t.issues });
        else if (t.path.length === 0) r._errors.push(n(t));
        else {
          let e = r,
            i = 0;
          for (; i < t.path.length;) {
            let r = t.path[i];
            (i === t.path.length - 1
              ? ((e[r] = e[r] || { _errors: [] }), e[r]._errors.push(n(t)))
              : (e[r] = e[r] || { _errors: [] }),
              (e = e[r]),
              i++);
          }
        }
    };
  return (i(e), r);
}
function Pr(e, t) {
  let n =
      t ||
      function (e) {
        return e.message;
      },
    r = { errors: [] },
    i = (e, t = []) => {
      var a, o;
      for (let s of e.issues)
        if (s.code === `invalid_union` && s.errors.length)
          s.errors.map((e) => i({ issues: e }, s.path));
        else if (s.code === `invalid_key`) i({ issues: s.issues }, s.path);
        else if (s.code === `invalid_element`) i({ issues: s.issues }, s.path);
        else {
          let e = [...t, ...s.path];
          if (e.length === 0) {
            r.errors.push(n(s));
            continue;
          }
          let i = r,
            c = 0;
          for (; c < e.length;) {
            let t = e[c],
              r = c === e.length - 1;
            (typeof t == `string`
              ? (i.properties ?? (i.properties = {}),
                (a = i.properties)[t] ?? (a[t] = { errors: [] }),
                (i = i.properties[t]))
              : (i.items ?? (i.items = []),
                (o = i.items)[t] ?? (o[t] = { errors: [] }),
                (i = i.items[t])),
              r && i.errors.push(n(s)),
              c++);
          }
        }
    };
  return (i(e), r);
}
function Fr(e) {
  let t = [],
    n = e.map((e) => (typeof e == `object` ? e.key : e));
  for (let e of n)
    typeof e == `number`
      ? t.push(`[${e}]`)
      : typeof e == `symbol`
        ? t.push(`[${JSON.stringify(String(e))}]`)
        : /[^\w$]/.test(e)
          ? t.push(`[${JSON.stringify(e)}]`)
          : (t.length && t.push(`.`), t.push(e));
  return t.join(``);
}
function Ir(e) {
  let t = [],
    n = [...e.issues].sort((e, t) => (e.path ?? []).length - (t.path ?? []).length);
  for (let e of n) (t.push(`✖ ${e.message}`), e.path?.length && t.push(`  → at ${Fr(e.path)}`));
  return t.join(`
`);
}
function Lr() {
  return new RegExp(Ho, `u`);
}
function Rr(e) {
  let t = `(?:[01]\\d|2[0-3]):[0-5]\\d`;
  return typeof e.precision == `number`
    ? e.precision === -1
      ? `${t}`
      : e.precision === 0
        ? `${t}:[0-5]\\d`
        : `${t}:[0-5]\\d\\.\\d{${e.precision}}`
    : `${t}(?::[0-5]\\d(?:\\.\\d+)?)?`;
}
function zr(e) {
  return RegExp(`^${Rr(e)}$`);
}
function Br(e) {
  let t = Rr({ precision: e.precision }),
    n = [`Z`];
  (e.local && n.push(``), e.offset && n.push(`([+-](?:[01]\\d|2[0-3]):[0-5]\\d)`));
  let r = `${t}(?:${n.join(`|`)})`;
  return RegExp(`^${Qo}T(?:${r})$`);
}
function Vr(e, t, n) {
  e.issues.length && t.issues.push(...L(n, e.issues));
}
function Hr(e) {
  if (e === ``) return !0;
  if (e.length % 4 != 0) return !1;
  try {
    return (atob(e), !0);
  } catch {
    return !1;
  }
}
function Ur(e) {
  if (!Jo.test(e)) return !1;
  let t = e.replace(/[-_]/g, (e) => (e === `-` ? `+` : `/`));
  return Hr(t.padEnd(Math.ceil(t.length / 4) * 4, `=`));
}
function Wr(e, t = null) {
  try {
    let n = e.split(`.`);
    if (n.length !== 3) return !1;
    let [r] = n;
    if (!r) return !1;
    let i = JSON.parse(atob(r));
    return (!(`typ` in i) || i?.typ === `JWT`) && !!i.alg && (!t || (`alg` in i && i.alg === t));
  } catch {
    return !1;
  }
}
function Gr(e, t, n) {
  (e.issues.length && t.issues.push(...L(n, e.issues)), (t.value[n] = e.value));
}
function Kr(e, t, n, r) {
  (e.issues.length && t.issues.push(...L(n, e.issues)),
    e.value === void 0 ? n in r && (t.value[n] = void 0) : (t.value[n] = e.value));
}
function qr(e, t, n, r) {
  for (let n of e) if (n.issues.length === 0) return ((t.value = n.value), t);
  let i = e.filter((e) => !I(e));
  return i.length === 1
    ? ((t.value = i[0].value), i[0])
    : (t.issues.push({
        code: `invalid_union`,
        input: t.value,
        inst: n,
        errors: e.map((e) => e.issues.map((e) => R(e, r, H()))),
      }),
      t);
}
function Jr(e, t) {
  if (e === t || (e instanceof Date && t instanceof Date && +e == +t))
    return { valid: !0, data: e };
  if (k(e) && k(t)) {
    let n = Object.keys(t),
      r = Object.keys(e).filter((e) => n.indexOf(e) !== -1),
      i = { ...e, ...t };
    for (let n of r) {
      let r = Jr(e[n], t[n]);
      if (!r.valid) return { valid: !1, mergeErrorPath: [n, ...r.mergeErrorPath] };
      i[n] = r.data;
    }
    return { valid: !0, data: i };
  }
  if (Array.isArray(e) && Array.isArray(t)) {
    if (e.length !== t.length) return { valid: !1, mergeErrorPath: [] };
    let n = [];
    for (let r = 0; r < e.length; r++) {
      let i = e[r],
        a = t[r],
        o = Jr(i, a);
      if (!o.valid) return { valid: !1, mergeErrorPath: [r, ...o.mergeErrorPath] };
      n.push(o.data);
    }
    return { valid: !0, data: n };
  }
  return { valid: !1, mergeErrorPath: [] };
}
function Yr(e, t, n) {
  if (
    (t.issues.length && e.issues.push(...t.issues),
    n.issues.length && e.issues.push(...n.issues),
    I(e))
  )
    return e;
  let r = Jr(t.value, n.value);
  if (!r.valid)
    throw Error(`Unmergable intersection. Error path: ${JSON.stringify(r.mergeErrorPath)}`);
  return ((e.value = r.data), e);
}
function Xr(e, t, n) {
  (e.issues.length && t.issues.push(...L(n, e.issues)), (t.value[n] = e.value));
}
function Zr(e, t, n, r, i, a, o) {
  (e.issues.length &&
    ($e.has(typeof r)
      ? n.issues.push(...L(r, e.issues))
      : n.issues.push({
          code: `invalid_key`,
          origin: `map`,
          input: i,
          inst: a,
          issues: e.issues.map((e) => R(e, o, H())),
        })),
    t.issues.length &&
      ($e.has(typeof r)
        ? n.issues.push(...L(r, t.issues))
        : n.issues.push({
            origin: `map`,
            code: `invalid_element`,
            input: i,
            inst: a,
            key: r,
            issues: t.issues.map((e) => R(e, o, H())),
          })),
    n.value.set(e.value, t.value));
}
function Qr(e, t) {
  (e.issues.length && t.issues.push(...e.issues), t.value.add(e.value));
}
function $r(e, t) {
  return e.issues.length && t === void 0 ? { issues: [], value: void 0 } : e;
}
function ei(e, t) {
  return (e.value === void 0 && (e.value = t.defaultValue), e);
}
function ti(e, t) {
  return (
    e.issues.length ||
      e.value !== void 0 ||
      e.issues.push({ code: `invalid_type`, expected: `nonoptional`, input: e.value, inst: t }),
    e
  );
}
function ni(e, t, n) {
  return e.issues.length ? e : t.out._zod.run({ value: e.value, issues: e.issues }, n);
}
function ri(e) {
  return ((e.value = Object.freeze(e.value)), e);
}
function ii(e, t, n, r) {
  if (!e) {
    let e = {
      code: `custom`,
      input: n,
      inst: r,
      path: [...(r._zod.def.path ?? [])],
      continue: !r._zod.def.abort,
    };
    (r._zod.def.params && (e.params = r._zod.def.params), t.issues.push(z(e)));
  }
}
function ai() {
  return new qc();
}
function oi(e, t) {
  return new e({ type: `string`, ...M(t) });
}
function si(e, t) {
  return new e({ type: `string`, coerce: !0, ...M(t) });
}
function ci(e, t) {
  return new e({ type: `string`, format: `email`, check: `string_format`, abort: !1, ...M(t) });
}
function li(e, t) {
  return new e({ type: `string`, format: `guid`, check: `string_format`, abort: !1, ...M(t) });
}
function ui(e, t) {
  return new e({ type: `string`, format: `uuid`, check: `string_format`, abort: !1, ...M(t) });
}
function di(e, t) {
  return new e({
    type: `string`,
    format: `uuid`,
    check: `string_format`,
    abort: !1,
    version: `v4`,
    ...M(t),
  });
}
function fi(e, t) {
  return new e({
    type: `string`,
    format: `uuid`,
    check: `string_format`,
    abort: !1,
    version: `v6`,
    ...M(t),
  });
}
function pi(e, t) {
  return new e({
    type: `string`,
    format: `uuid`,
    check: `string_format`,
    abort: !1,
    version: `v7`,
    ...M(t),
  });
}
function mi(e, t) {
  return new e({ type: `string`, format: `url`, check: `string_format`, abort: !1, ...M(t) });
}
function hi(e, t) {
  return new e({ type: `string`, format: `emoji`, check: `string_format`, abort: !1, ...M(t) });
}
function gi(e, t) {
  return new e({ type: `string`, format: `nanoid`, check: `string_format`, abort: !1, ...M(t) });
}
function _i(e, t) {
  return new e({ type: `string`, format: `cuid`, check: `string_format`, abort: !1, ...M(t) });
}
function vi(e, t) {
  return new e({ type: `string`, format: `cuid2`, check: `string_format`, abort: !1, ...M(t) });
}
function yi(e, t) {
  return new e({ type: `string`, format: `ulid`, check: `string_format`, abort: !1, ...M(t) });
}
function bi(e, t) {
  return new e({ type: `string`, format: `xid`, check: `string_format`, abort: !1, ...M(t) });
}
function xi(e, t) {
  return new e({ type: `string`, format: `ksuid`, check: `string_format`, abort: !1, ...M(t) });
}
function Si(e, t) {
  return new e({ type: `string`, format: `ipv4`, check: `string_format`, abort: !1, ...M(t) });
}
function Ci(e, t) {
  return new e({ type: `string`, format: `ipv6`, check: `string_format`, abort: !1, ...M(t) });
}
function wi(e, t) {
  return new e({ type: `string`, format: `cidrv4`, check: `string_format`, abort: !1, ...M(t) });
}
function Ti(e, t) {
  return new e({ type: `string`, format: `cidrv6`, check: `string_format`, abort: !1, ...M(t) });
}
function Ei(e, t) {
  return new e({ type: `string`, format: `base64`, check: `string_format`, abort: !1, ...M(t) });
}
function Di(e, t) {
  return new e({ type: `string`, format: `base64url`, check: `string_format`, abort: !1, ...M(t) });
}
function Oi(e, t) {
  return new e({ type: `string`, format: `e164`, check: `string_format`, abort: !1, ...M(t) });
}
function ki(e, t) {
  return new e({ type: `string`, format: `jwt`, check: `string_format`, abort: !1, ...M(t) });
}
function Ai(e, t) {
  return new e({
    type: `string`,
    format: `datetime`,
    check: `string_format`,
    offset: !1,
    local: !1,
    precision: null,
    ...M(t),
  });
}
function ji(e, t) {
  return new e({ type: `string`, format: `date`, check: `string_format`, ...M(t) });
}
function Mi(e, t) {
  return new e({
    type: `string`,
    format: `time`,
    check: `string_format`,
    precision: null,
    ...M(t),
  });
}
function Ni(e, t) {
  return new e({ type: `string`, format: `duration`, check: `string_format`, ...M(t) });
}
function Pi(e, t) {
  return new e({ type: `number`, checks: [], ...M(t) });
}
function Fi(e, t) {
  return new e({ type: `number`, coerce: !0, checks: [], ...M(t) });
}
function Ii(e, t) {
  return new e({ type: `number`, check: `number_format`, abort: !1, format: `safeint`, ...M(t) });
}
function Li(e, t) {
  return new e({ type: `number`, check: `number_format`, abort: !1, format: `float32`, ...M(t) });
}
function Ri(e, t) {
  return new e({ type: `number`, check: `number_format`, abort: !1, format: `float64`, ...M(t) });
}
function zi(e, t) {
  return new e({ type: `number`, check: `number_format`, abort: !1, format: `int32`, ...M(t) });
}
function Bi(e, t) {
  return new e({ type: `number`, check: `number_format`, abort: !1, format: `uint32`, ...M(t) });
}
function Vi(e, t) {
  return new e({ type: `boolean`, ...M(t) });
}
function Hi(e, t) {
  return new e({ type: `boolean`, coerce: !0, ...M(t) });
}
function Ui(e, t) {
  return new e({ type: `bigint`, ...M(t) });
}
function Wi(e, t) {
  return new e({ type: `bigint`, coerce: !0, ...M(t) });
}
function Gi(e, t) {
  return new e({ type: `bigint`, check: `bigint_format`, abort: !1, format: `int64`, ...M(t) });
}
function Ki(e, t) {
  return new e({ type: `bigint`, check: `bigint_format`, abort: !1, format: `uint64`, ...M(t) });
}
function qi(e, t) {
  return new e({ type: `symbol`, ...M(t) });
}
function Ji(e, t) {
  return new e({ type: `undefined`, ...M(t) });
}
function Yi(e, t) {
  return new e({ type: `null`, ...M(t) });
}
function Xi(e) {
  return new e({ type: `any` });
}
function Zi(e) {
  return new e({ type: `unknown` });
}
function Qi(e, t) {
  return new e({ type: `never`, ...M(t) });
}
function $i(e, t) {
  return new e({ type: `void`, ...M(t) });
}
function ea(e, t) {
  return new e({ type: `date`, ...M(t) });
}
function ta(e, t) {
  return new e({ type: `date`, coerce: !0, ...M(t) });
}
function na(e, t) {
  return new e({ type: `nan`, ...M(t) });
}
function ra(e, t) {
  return new ds({ check: `less_than`, ...M(t), value: e, inclusive: !1 });
}
function U(e, t) {
  return new ds({ check: `less_than`, ...M(t), value: e, inclusive: !0 });
}
function ia(e, t) {
  return new fs({ check: `greater_than`, ...M(t), value: e, inclusive: !1 });
}
function W(e, t) {
  return new fs({ check: `greater_than`, ...M(t), value: e, inclusive: !0 });
}
function aa(e) {
  return ia(0, e);
}
function oa(e) {
  return ra(0, e);
}
function sa(e) {
  return U(0, e);
}
function ca(e) {
  return W(0, e);
}
function la(e, t) {
  return new ps({ check: `multiple_of`, ...M(t), value: e });
}
function ua(e, t) {
  return new gs({ check: `max_size`, ...M(t), maximum: e });
}
function da(e, t) {
  return new _s({ check: `min_size`, ...M(t), minimum: e });
}
function fa(e, t) {
  return new vs({ check: `size_equals`, ...M(t), size: e });
}
function pa(e, t) {
  return new ys({ check: `max_length`, ...M(t), maximum: e });
}
function ma(e, t) {
  return new bs({ check: `min_length`, ...M(t), minimum: e });
}
function ha(e, t) {
  return new xs({ check: `length_equals`, ...M(t), length: e });
}
function ga(e, t) {
  return new Cs({ check: `string_format`, format: `regex`, ...M(t), pattern: e });
}
function _a(e) {
  return new ws({ check: `string_format`, format: `lowercase`, ...M(e) });
}
function va(e) {
  return new Ts({ check: `string_format`, format: `uppercase`, ...M(e) });
}
function ya(e, t) {
  return new Es({ check: `string_format`, format: `includes`, ...M(t), includes: e });
}
function ba(e, t) {
  return new Ds({ check: `string_format`, format: `starts_with`, ...M(t), prefix: e });
}
function xa(e, t) {
  return new Os({ check: `string_format`, format: `ends_with`, ...M(t), suffix: e });
}
function Sa(e, t, n) {
  return new ks({ check: `property`, property: e, schema: t, ...M(n) });
}
function Ca(e, t) {
  return new As({ check: `mime_type`, mime: e, ...M(t) });
}
function wa(e) {
  return new js({ check: `overwrite`, tx: e });
}
function Ta(e) {
  return wa((t) => t.normalize(e));
}
function Ea() {
  return wa((e) => e.trim());
}
function Da() {
  return wa((e) => e.toLowerCase());
}
function Oa() {
  return wa((e) => e.toUpperCase());
}
function ka(e, t, n) {
  return new e({ type: `array`, element: t, ...M(n) });
}
function Aa(e, t, n) {
  return new e({ type: `union`, options: t, ...M(n) });
}
function ja(e, t, n, r) {
  return new e({ type: `union`, options: n, discriminator: t, ...M(r) });
}
function Ma(e, t, n) {
  return new e({ type: `intersection`, left: t, right: n });
}
function Na(e, t, n, r) {
  let i = n instanceof q;
  return new e({ type: `tuple`, items: t, rest: i ? n : null, ...M(i ? r : n) });
}
function Pa(e, t, n, r) {
  return new e({ type: `record`, keyType: t, valueType: n, ...M(r) });
}
function Fa(e, t, n, r) {
  return new e({ type: `map`, keyType: t, valueType: n, ...M(r) });
}
function Ia(e, t, n) {
  return new e({ type: `set`, valueType: t, ...M(n) });
}
function La(e, t, n) {
  return new e({
    type: `enum`,
    entries: Array.isArray(t) ? Object.fromEntries(t.map((e) => [e, e])) : t,
    ...M(n),
  });
}
function Ra(e, t, n) {
  return new e({ type: `enum`, entries: t, ...M(n) });
}
function za(e, t, n) {
  return new e({ type: `literal`, values: Array.isArray(t) ? t : [t], ...M(n) });
}
function Ba(e, t) {
  return new e({ type: `file`, ...M(t) });
}
function Va(e, t) {
  return new e({ type: `transform`, transform: t });
}
function Ha(e, t) {
  return new e({ type: `optional`, innerType: t });
}
function Ua(e, t) {
  return new e({ type: `nullable`, innerType: t });
}
function Wa(e, t, n) {
  return new e({
    type: `default`,
    innerType: t,
    get defaultValue() {
      return typeof n == `function` ? n() : n;
    },
  });
}
function Ga(e, t, n) {
  return new e({ type: `nonoptional`, innerType: t, ...M(n) });
}
function Ka(e, t) {
  return new e({ type: `success`, innerType: t });
}
function qa(e, t, n) {
  return new e({ type: `catch`, innerType: t, catchValue: typeof n == `function` ? n : () => n });
}
function Ja(e, t, n) {
  return new e({ type: `pipe`, in: t, out: n });
}
function Ya(e, t) {
  return new e({ type: `readonly`, innerType: t });
}
function Xa(e, t, n) {
  return new e({ type: `template_literal`, parts: t, ...M(n) });
}
function Za(e, t) {
  return new e({ type: `lazy`, getter: t });
}
function Qa(e, t) {
  return new e({ type: `promise`, innerType: t });
}
function $a(e, t, n) {
  let r = M(n);
  return ((r.abort ??= !0), new e({ type: `custom`, check: `custom`, fn: t, ...r }));
}
function eo(e, t, n) {
  return new e({ type: `custom`, check: `custom`, fn: t, ...M(n) });
}
function to(e) {
  let t = no(
    (n) => (
      (n.addIssue = (e) => {
        if (typeof e == `string`) n.issues.push(z(e, n.value, t._zod.def));
        else {
          let r = e;
          (r.fatal && (r.continue = !1),
            (r.code ??= `custom`),
            (r.input ??= n.value),
            (r.inst ??= t),
            (r.continue ??= !t._zod.def.abort),
            n.issues.push(z(r)));
        }
      }),
      e(n.value, n)
    )
  );
  return t;
}
function no(e, t) {
  let n = new K({ check: `custom`, ...M(t) });
  return ((n._zod.check = e), n);
}
function ro(e, t) {
  let n = M(t),
    r = n.truthy ?? [`true`, `1`, `yes`, `on`, `y`, `enabled`],
    i = n.falsy ?? [`false`, `0`, `no`, `off`, `n`, `disabled`];
  n.case !== `sensitive` &&
    ((r = r.map((e) => (typeof e == `string` ? e.toLowerCase() : e))),
    (i = i.map((e) => (typeof e == `string` ? e.toLowerCase() : e))));
  let a = new Set(r),
    o = new Set(i),
    s = e.Pipe ?? zc,
    c = e.Boolean ?? sc,
    l = e.String ?? Ps,
    u = new (e.Transform ?? Ac)({
      type: `transform`,
      transform: (e, t) => {
        let r = e;
        return (
          n.case !== `sensitive` && (r = r.toLowerCase()),
          a.has(r)
            ? !0
            : !o.has(r) &&
              (t.issues.push({
                code: `invalid_value`,
                expected: `stringbool`,
                values: [...a, ...o],
                input: t.value,
                inst: u,
                continue: !1,
              }),
              {})
        );
      },
      error: n.error,
    });
  return new s({
    type: `pipe`,
    in: new s({
      type: `pipe`,
      in: new l({ type: `string`, error: n.error }),
      out: u,
      error: n.error,
    }),
    out: new c({ type: `boolean`, error: n.error }),
    error: n.error,
  });
}
function io(e, t, n, r = {}) {
  let i = M(r),
    a = {
      ...M(r),
      check: `string_format`,
      type: `string`,
      format: t,
      fn: typeof n == `function` ? n : (e) => n.test(e),
      ...i,
    };
  return (n instanceof RegExp && (a.pattern = n), new e(a));
}
function ao(e) {
  return new Xc({
    type: `function`,
    input: Array.isArray(e?.input) ? Na(Cc, e?.input) : (e?.input ?? ka(vc, Zi(mc))),
    output: e?.output ?? Zi(mc),
  });
}
function oo(e, t) {
  if (e instanceof qc) {
    let n = new Zc(t),
      r = {};
    for (let t of e._idmap.entries()) {
      let [e, r] = t;
      n.process(r);
    }
    let i = {},
      a = { registry: e, uri: t?.uri, defs: r };
    for (let r of e._idmap.entries()) {
      let [e, o] = r;
      i[e] = n.emit(o, { ...t, external: a });
    }
    return (
      Object.keys(r).length > 0 &&
        (i.__shared = { [n.target === `draft-2020-12` ? `$defs` : `definitions`]: r }),
      { schemas: i }
    );
  }
  let n = new Zc(t);
  return (n.process(e), n.emit(e, t));
}
function G(e, t) {
  let n = t ?? { seen: /* @__PURE__ */ new Set() };
  if (n.seen.has(e)) return !1;
  n.seen.add(e);
  let r = e._zod.def;
  switch (r.type) {
    case `string`:
    case `number`:
    case `bigint`:
    case `boolean`:
    case `date`:
    case `symbol`:
    case `undefined`:
    case `null`:
    case `any`:
    case `unknown`:
    case `never`:
    case `void`:
    case `literal`:
    case `enum`:
    case `nan`:
    case `file`:
    case `template_literal`:
      return !1;
    case `array`:
      return G(r.element, n);
    case `object`:
      for (let e in r.shape) if (G(r.shape[e], n)) return !0;
      return !1;
    case `union`:
      for (let e of r.options) if (G(e, n)) return !0;
      return !1;
    case `intersection`:
      return G(r.left, n) || G(r.right, n);
    case `tuple`:
      for (let e of r.items) if (G(e, n)) return !0;
      return !(!r.rest || !G(r.rest, n));
    case `record`:
      return G(r.keyType, n) || G(r.valueType, n);
    case `map`:
      return G(r.keyType, n) || G(r.valueType, n);
    case `set`:
      return G(r.valueType, n);
    case `promise`:
    case `optional`:
    case `nonoptional`:
    case `nullable`:
    case `readonly`:
      return G(r.innerType, n);
    case `lazy`:
      return G(r.getter(), n);
    case `default`:
      return G(r.innerType, n);
    case `prefault`:
      return G(r.innerType, n);
    case `custom`:
      return !1;
    case `transform`:
      return !0;
    case `pipe`:
      return G(r.in, n) || G(r.out, n);
    case `success`:
      return !1;
    case `catch`:
      return !1;
  }
  throw Error(`Unknown schema type: ${r.type}`);
}
var so,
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
  Mo,
  No,
  Po,
  Fo,
  Io,
  Lo,
  Ro,
  zo,
  Bo,
  Vo,
  Ho,
  Uo,
  Wo,
  Go,
  Ko,
  qo,
  Jo,
  Yo,
  Xo,
  Zo,
  Qo,
  $o,
  es,
  ts,
  ns,
  rs,
  is,
  as,
  os,
  ss,
  cs,
  ls,
  K,
  us,
  ds,
  fs,
  ps,
  ms,
  hs,
  gs,
  _s,
  vs,
  ys,
  bs,
  xs,
  Ss,
  Cs,
  ws,
  Ts,
  Es,
  Ds,
  Os,
  ks,
  As,
  js,
  Ms,
  Ns,
  q,
  Ps,
  J,
  Fs,
  Is,
  Ls,
  Rs,
  zs,
  Bs,
  Vs,
  Hs,
  Us,
  Ws,
  Gs,
  Ks,
  qs,
  Js,
  Ys,
  Xs,
  Zs,
  Qs,
  $s,
  ec,
  tc,
  nc,
  rc,
  ic,
  ac,
  oc,
  sc,
  cc,
  lc,
  uc,
  dc,
  fc,
  pc,
  mc,
  hc,
  gc,
  _c,
  vc,
  yc,
  bc,
  xc,
  Sc,
  Cc,
  wc,
  Tc,
  Ec,
  Dc,
  Oc,
  kc,
  Ac,
  jc,
  Mc,
  Nc,
  Pc,
  Fc,
  Ic,
  Lc,
  Rc,
  zc,
  Bc,
  Vc,
  Hc,
  Uc,
  Wc,
  Gc,
  Kc,
  qc,
  Jc,
  Yc,
  Xc,
  Zc,
  Qc,
  $c;
function el() {
  return (el = e(() => {
    (B(),
      jr(),
      (so = Object.freeze({ status: `aborted` })),
      (co = Symbol(`zod_brand`)),
      (lo = class extends Error {
        constructor() {
          super(`Encountered Promise during synchronous parse. Use .parseAsync() instead.`);
        }
      }),
      (uo = {}),
      (fo = (e, t) => {
        ((e.name = `$ZodError`),
          Object.defineProperty(e, "_zod", { value: e._zod, enumerable: !1 }),
          Object.defineProperty(e, "issues", { value: t, enumerable: !1 }),
          (e.message = JSON.stringify(t, C, 2)),
          Object.defineProperty(e, "toString", { value: () => e.message, enumerable: !1 }));
      }),
      (po = V(`$ZodError`, fo)),
      (mo = V(`$ZodError`, fo, { Parent: Error })),
      (ho = (e) => (t, n, r, i) => {
        let a = r ? Object.assign(r, { async: !1 }) : { async: !1 },
          o = t._zod.run({ value: n, issues: [] }, a);
        if (o instanceof Promise) throw new lo();
        if (o.issues.length) {
          let t = new (i?.Err ?? e)(o.issues.map((e) => R(e, a, H())));
          throw (Xe(t, i?.callee), t);
        }
        return o.value;
      }),
      (go = ho(mo)),
      (_o = (e) => async (t, n, r, i) => {
        let a = r ? Object.assign(r, { async: !0 }) : { async: !0 },
          o = t._zod.run({ value: n, issues: [] }, a);
        if ((o instanceof Promise && (o = await o), o.issues.length)) {
          let t = new (i?.Err ?? e)(o.issues.map((e) => R(e, a, H())));
          throw (Xe(t, i?.callee), t);
        }
        return o.value;
      }),
      (vo = _o(mo)),
      (yo = (e) => (t, n, r) => {
        let i = r ? { ...r, async: !1 } : { async: !1 },
          a = t._zod.run({ value: n, issues: [] }, i);
        if (a instanceof Promise) throw new lo();
        return a.issues.length
          ? { success: !1, error: new (e ?? po)(a.issues.map((e) => R(e, i, H()))) }
          : { success: !0, data: a.value };
      }),
      (bo = yo(mo)),
      (xo = (e) => async (t, n, r) => {
        let i = r ? Object.assign(r, { async: !0 }) : { async: !0 },
          a = t._zod.run({ value: n, issues: [] }, i);
        return (
          a instanceof Promise && (a = await a),
          a.issues.length
            ? { success: !1, error: new e(a.issues.map((e) => R(e, i, H()))) }
            : { success: !0, data: a.value }
        );
      }),
      (So = xo(mo)),
      (Co = /^[cC][^\s-]{8,}$/),
      (wo = /^[0-9a-z]+$/),
      (To = /^[0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{26}$/),
      (Eo = /^[0-9a-vA-V]{20}$/),
      (Do = /^[A-Za-z0-9]{27}$/),
      (Oo = /^[a-zA-Z0-9_-]{21}$/),
      (ko =
        /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/),
      (Ao =
        /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/),
      (jo = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      (Mo = (e) =>
        e
          ? RegExp(
              `^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${e}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`
            )
          : /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/),
      (No = Mo(4)),
      (Po = Mo(6)),
      (Fo = Mo(7)),
      (Io =
        /^(?!\.)(?!.*\.\.)([A-Za-z0-9_'+\-\.]*)[A-Za-z0-9_+-]@([A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/),
      (Lo =
        /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/),
      (Ro =
        /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/),
      (zo = /^[^\s@"]{1,64}@[^\s@]{1,255}$/u),
      (Bo = /^[^\s@"]{1,64}@[^\s@]{1,255}$/u),
      (Vo =
        /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/),
      (Ho = `^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$`),
      (Uo =
        /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/),
      (Wo =
        /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|::|([0-9a-fA-F]{1,4})?::([0-9a-fA-F]{1,4}:?){0,6})$/),
      (Go =
        /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/),
      (Ko =
        /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|::|([0-9a-fA-F]{1,4})?::([0-9a-fA-F]{1,4}:?){0,6})\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/),
      (qo = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/),
      (Jo = /^[A-Za-z0-9_-]*$/),
      (Yo =
        /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/),
      (Xo = /^([a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)+[a-zA-Z]{2,}$/),
      (Zo = /^\+(?:[0-9]){6,14}[0-9]$/),
      (Qo = `(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))`),
      ($o = RegExp(`^${Qo}$`)),
      (es = (e) => {
        let t = e ? `[\\s\\S]{${e?.minimum ?? 0},${e?.maximum ?? ``}}` : `[\\s\\S]*`;
        return RegExp(`^${t}$`);
      }),
      (ts = /^\d+n?$/),
      (ns = /^\d+$/),
      (rs = /^-?\d+(?:\.\d+)?/i),
      (is = /true|false/i),
      (as = /null/i),
      (os = /undefined/i),
      (ss = /^[^A-Z]*$/),
      (cs = /^[^a-z]*$/),
      (ls = Object.freeze(
        Object.defineProperty(
          {
            __proto__: null,
            base64: qo,
            base64url: Jo,
            bigint: ts,
            boolean: is,
            browserEmail: Vo,
            cidrv4: Go,
            cidrv6: Ko,
            cuid: Co,
            cuid2: wo,
            date: $o,
            datetime: Br,
            domain: Xo,
            duration: ko,
            e164: Zo,
            email: Io,
            emoji: Lr,
            extendedDuration: Ao,
            guid: jo,
            hostname: Yo,
            html5Email: Lo,
            idnEmail: Bo,
            integer: ns,
            ipv4: Uo,
            ipv6: Wo,
            ksuid: Do,
            lowercase: ss,
            nanoid: Oo,
            null: as,
            number: rs,
            rfc5322Email: Ro,
            string: es,
            time: zr,
            ulid: To,
            undefined: os,
            unicodeEmail: zo,
            uppercase: cs,
            uuid: Mo,
            uuid4: No,
            uuid6: Po,
            uuid7: Fo,
            xid: Eo,
          },
          Symbol.toStringTag,
          { value: `Module` }
        )
      )),
      (K = V(`$ZodCheck`, (e, t) => {
        var n;
        ((e._zod ??= {}), (e._zod.def = t), (n = e._zod).onattach ?? (n.onattach = []));
      })),
      (us = { number: `number`, bigint: `bigint`, object: `date` }),
      (ds = V(`$ZodCheckLessThan`, (e, t) => {
        K.init(e, t);
        let n = us[typeof t.value];
        (e._zod.onattach.push((e) => {
          let n = e._zod.bag,
            r = (t.inclusive ? n.maximum : n.exclusiveMaximum) ?? 1 / 0;
          t.value < r && (t.inclusive ? (n.maximum = t.value) : (n.exclusiveMaximum = t.value));
        }),
          (e._zod.check = (r) => {
            (t.inclusive ? r.value <= t.value : r.value < t.value) ||
              r.issues.push({
                origin: n,
                code: `too_big`,
                maximum: t.value,
                input: r.value,
                inclusive: t.inclusive,
                inst: e,
                continue: !t.abort,
              });
          }));
      })),
      (fs = V(`$ZodCheckGreaterThan`, (e, t) => {
        K.init(e, t);
        let n = us[typeof t.value];
        (e._zod.onattach.push((e) => {
          let n = e._zod.bag,
            r = (t.inclusive ? n.minimum : n.exclusiveMinimum) ?? -1 / 0;
          t.value > r && (t.inclusive ? (n.minimum = t.value) : (n.exclusiveMinimum = t.value));
        }),
          (e._zod.check = (r) => {
            (t.inclusive ? r.value >= t.value : r.value > t.value) ||
              r.issues.push({
                origin: n,
                code: `too_small`,
                minimum: t.value,
                input: r.value,
                inclusive: t.inclusive,
                inst: e,
                continue: !t.abort,
              });
          }));
      })),
      (ps = V(`$ZodCheckMultipleOf`, (e, t) => {
        (K.init(e, t),
          e._zod.onattach.push((e) => {
            var n;
            (n = e._zod.bag).multipleOf ?? (n.multipleOf = t.value);
          }),
          (e._zod.check = (n) => {
            if (typeof n.value != typeof t.value)
              throw Error(`Cannot mix number and bigint in multiple_of check.`);
            (typeof n.value == `bigint`
              ? n.value % t.value === BigInt(0)
              : Me(n.value, t.value) === 0) ||
              n.issues.push({
                origin: typeof n.value,
                code: `not_multiple_of`,
                divisor: t.value,
                input: n.value,
                inst: e,
                continue: !t.abort,
              });
          }));
      })),
      (ms = V(`$ZodCheckNumberFormat`, (e, t) => {
        (K.init(e, t), (t.format = t.format || `float64`));
        let n = t.format?.includes(`int`),
          r = n ? `int` : `number`,
          [i, a] = tt[t.format];
        (e._zod.onattach.push((e) => {
          let r = e._zod.bag;
          ((r.format = t.format), (r.minimum = i), (r.maximum = a), n && (r.pattern = ns));
        }),
          (e._zod.check = (o) => {
            let s = o.value;
            if (n) {
              if (!Number.isInteger(s)) {
                o.issues.push({
                  expected: r,
                  format: t.format,
                  code: `invalid_type`,
                  continue: !1,
                  input: s,
                  inst: e,
                });
                return;
              }
              if (!Number.isSafeInteger(s)) {
                s > 0
                  ? o.issues.push({
                      input: s,
                      code: `too_big`,
                      maximum: 2 ** 53 - 1,
                      note: `Integers must be within the safe integer range.`,
                      inst: e,
                      origin: r,
                      continue: !t.abort,
                    })
                  : o.issues.push({
                      input: s,
                      code: `too_small`,
                      minimum: -(2 ** 53 - 1),
                      note: `Integers must be within the safe integer range.`,
                      inst: e,
                      origin: r,
                      continue: !t.abort,
                    });
                return;
              }
            }
            (s < i &&
              o.issues.push({
                origin: `number`,
                input: s,
                code: `too_small`,
                minimum: i,
                inclusive: !0,
                inst: e,
                continue: !t.abort,
              }),
              s > a &&
                o.issues.push({
                  origin: `number`,
                  input: s,
                  code: `too_big`,
                  maximum: a,
                  inst: e,
                }));
          }));
      })),
      (hs = V(`$ZodCheckBigIntFormat`, (e, t) => {
        K.init(e, t);
        let [n, r] = nt[t.format];
        (e._zod.onattach.push((e) => {
          let i = e._zod.bag;
          ((i.format = t.format), (i.minimum = n), (i.maximum = r));
        }),
          (e._zod.check = (i) => {
            let a = i.value;
            (a < n &&
              i.issues.push({
                origin: `bigint`,
                input: a,
                code: `too_small`,
                minimum: n,
                inclusive: !0,
                inst: e,
                continue: !t.abort,
              }),
              a > r &&
                i.issues.push({
                  origin: `bigint`,
                  input: a,
                  code: `too_big`,
                  maximum: r,
                  inst: e,
                }));
          }));
      })),
      (gs = V(`$ZodCheckMaxSize`, (e, t) => {
        var n;
        (K.init(e, t),
          (n = e._zod.def).when ??
            (n.when = (e) => {
              let t = e.value;
              return !Ae(t) && t.size !== void 0;
            }),
          e._zod.onattach.push((e) => {
            let n = e._zod.bag.maximum ?? 1 / 0;
            t.maximum < n && (e._zod.bag.maximum = t.maximum);
          }),
          (e._zod.check = (n) => {
            let r = n.value;
            r.size <= t.maximum ||
              n.issues.push({
                origin: Ke(r),
                code: `too_big`,
                maximum: t.maximum,
                input: r,
                inst: e,
                continue: !t.abort,
              });
          }));
      })),
      (_s = V(`$ZodCheckMinSize`, (e, t) => {
        var n;
        (K.init(e, t),
          (n = e._zod.def).when ??
            (n.when = (e) => {
              let t = e.value;
              return !Ae(t) && t.size !== void 0;
            }),
          e._zod.onattach.push((e) => {
            let n = e._zod.bag.minimum ?? -1 / 0;
            t.minimum > n && (e._zod.bag.minimum = t.minimum);
          }),
          (e._zod.check = (n) => {
            let r = n.value;
            r.size >= t.minimum ||
              n.issues.push({
                origin: Ke(r),
                code: `too_small`,
                minimum: t.minimum,
                input: r,
                inst: e,
                continue: !t.abort,
              });
          }));
      })),
      (vs = V(`$ZodCheckSizeEquals`, (e, t) => {
        var n;
        (K.init(e, t),
          (n = e._zod.def).when ??
            (n.when = (e) => {
              let t = e.value;
              return !Ae(t) && t.size !== void 0;
            }),
          e._zod.onattach.push((e) => {
            let n = e._zod.bag;
            ((n.minimum = t.size), (n.maximum = t.size), (n.size = t.size));
          }),
          (e._zod.check = (n) => {
            let r = n.value,
              i = r.size;
            if (i === t.size) return;
            let a = i > t.size;
            n.issues.push({
              origin: Ke(r),
              ...(a
                ? { code: `too_big`, maximum: t.size }
                : { code: `too_small`, minimum: t.size }),
              inclusive: !0,
              exact: !0,
              input: n.value,
              inst: e,
              continue: !t.abort,
            });
          }));
      })),
      (ys = V(`$ZodCheckMaxLength`, (e, t) => {
        var n;
        (K.init(e, t),
          (n = e._zod.def).when ??
            (n.when = (e) => {
              let t = e.value;
              return !Ae(t) && t.length !== void 0;
            }),
          e._zod.onattach.push((e) => {
            let n = e._zod.bag.maximum ?? 1 / 0;
            t.maximum < n && (e._zod.bag.maximum = t.maximum);
          }),
          (e._zod.check = (n) => {
            let r = n.value;
            if (r.length <= t.maximum) return;
            let i = qe(r);
            n.issues.push({
              origin: i,
              code: `too_big`,
              maximum: t.maximum,
              inclusive: !0,
              input: r,
              inst: e,
              continue: !t.abort,
            });
          }));
      })),
      (bs = V(`$ZodCheckMinLength`, (e, t) => {
        var n;
        (K.init(e, t),
          (n = e._zod.def).when ??
            (n.when = (e) => {
              let t = e.value;
              return !Ae(t) && t.length !== void 0;
            }),
          e._zod.onattach.push((e) => {
            let n = e._zod.bag.minimum ?? -1 / 0;
            t.minimum > n && (e._zod.bag.minimum = t.minimum);
          }),
          (e._zod.check = (n) => {
            let r = n.value;
            if (r.length >= t.minimum) return;
            let i = qe(r);
            n.issues.push({
              origin: i,
              code: `too_small`,
              minimum: t.minimum,
              inclusive: !0,
              input: r,
              inst: e,
              continue: !t.abort,
            });
          }));
      })),
      (xs = V(`$ZodCheckLengthEquals`, (e, t) => {
        var n;
        (K.init(e, t),
          (n = e._zod.def).when ??
            (n.when = (e) => {
              let t = e.value;
              return !Ae(t) && t.length !== void 0;
            }),
          e._zod.onattach.push((e) => {
            let n = e._zod.bag;
            ((n.minimum = t.length), (n.maximum = t.length), (n.length = t.length));
          }),
          (e._zod.check = (n) => {
            let r = n.value,
              i = r.length;
            if (i === t.length) return;
            let a = qe(r),
              o = i > t.length;
            n.issues.push({
              origin: a,
              ...(o
                ? { code: `too_big`, maximum: t.length }
                : { code: `too_small`, minimum: t.length }),
              inclusive: !0,
              exact: !0,
              input: n.value,
              inst: e,
              continue: !t.abort,
            });
          }));
      })),
      (Ss = V(`$ZodCheckStringFormat`, (e, t) => {
        var n, r;
        (K.init(e, t),
          e._zod.onattach.push((e) => {
            let n = e._zod.bag;
            ((n.format = t.format),
              t.pattern && ((n.patterns ??= /* @__PURE__ */ new Set()), n.patterns.add(t.pattern)));
          }),
          t.pattern
            ? ((n = e._zod).check ??
              (n.check = (n) => {
                ((t.pattern.lastIndex = 0),
                  t.pattern.test(n.value) ||
                    n.issues.push({
                      origin: `string`,
                      code: `invalid_format`,
                      format: t.format,
                      input: n.value,
                      ...(t.pattern ? { pattern: t.pattern.toString() } : {}),
                      inst: e,
                      continue: !t.abort,
                    }));
              }))
            : ((r = e._zod).check ?? (r.check = () => {})));
      })),
      (Cs = V(`$ZodCheckRegex`, (e, t) => {
        (Ss.init(e, t),
          (e._zod.check = (n) => {
            ((t.pattern.lastIndex = 0),
              t.pattern.test(n.value) ||
                n.issues.push({
                  origin: `string`,
                  code: `invalid_format`,
                  format: `regex`,
                  input: n.value,
                  pattern: t.pattern.toString(),
                  inst: e,
                  continue: !t.abort,
                }));
          }));
      })),
      (ws = V(`$ZodCheckLowerCase`, (e, t) => {
        ((t.pattern ??= ss), Ss.init(e, t));
      })),
      (Ts = V(`$ZodCheckUpperCase`, (e, t) => {
        ((t.pattern ??= cs), Ss.init(e, t));
      })),
      (Es = V(`$ZodCheckIncludes`, (e, t) => {
        K.init(e, t);
        let n = A(t.includes),
          r = new RegExp(typeof t.position == `number` ? `^.{${t.position}}${n}` : n);
        ((t.pattern = r),
          e._zod.onattach.push((e) => {
            let t = e._zod.bag;
            ((t.patterns ??= /* @__PURE__ */ new Set()), t.patterns.add(r));
          }),
          (e._zod.check = (n) => {
            n.value.includes(t.includes, t.position) ||
              n.issues.push({
                origin: `string`,
                code: `invalid_format`,
                format: `includes`,
                includes: t.includes,
                input: n.value,
                inst: e,
                continue: !t.abort,
              });
          }));
      })),
      (Ds = V(`$ZodCheckStartsWith`, (e, t) => {
        K.init(e, t);
        let n = RegExp(`^${A(t.prefix)}.*`);
        ((t.pattern ??= n),
          e._zod.onattach.push((e) => {
            let t = e._zod.bag;
            ((t.patterns ??= /* @__PURE__ */ new Set()), t.patterns.add(n));
          }),
          (e._zod.check = (n) => {
            n.value.startsWith(t.prefix) ||
              n.issues.push({
                origin: `string`,
                code: `invalid_format`,
                format: `starts_with`,
                prefix: t.prefix,
                input: n.value,
                inst: e,
                continue: !t.abort,
              });
          }));
      })),
      (Os = V(`$ZodCheckEndsWith`, (e, t) => {
        K.init(e, t);
        let n = RegExp(`.*${A(t.suffix)}$`);
        ((t.pattern ??= n),
          e._zod.onattach.push((e) => {
            let t = e._zod.bag;
            ((t.patterns ??= /* @__PURE__ */ new Set()), t.patterns.add(n));
          }),
          (e._zod.check = (n) => {
            n.value.endsWith(t.suffix) ||
              n.issues.push({
                origin: `string`,
                code: `invalid_format`,
                format: `ends_with`,
                suffix: t.suffix,
                input: n.value,
                inst: e,
                continue: !t.abort,
              });
          }));
      })),
      (ks = V(`$ZodCheckProperty`, (e, t) => {
        (K.init(e, t),
          (e._zod.check = (e) => {
            let n = t.schema._zod.run({ value: e.value[t.property], issues: [] }, {});
            if (n instanceof Promise) return n.then((n) => Vr(n, e, t.property));
            Vr(n, e, t.property);
          }));
      })),
      (As = V(`$ZodCheckMimeType`, (e, t) => {
        K.init(e, t);
        let n = new Set(t.mime);
        (e._zod.onattach.push((e) => {
          e._zod.bag.mime = t.mime;
        }),
          (e._zod.check = (r) => {
            n.has(r.value.type) ||
              r.issues.push({
                code: `invalid_value`,
                values: t.mime,
                input: r.value.type,
                inst: e,
                continue: !t.abort,
              });
          }));
      })),
      (js = V(`$ZodCheckOverwrite`, (e, t) => {
        (K.init(e, t),
          (e._zod.check = (e) => {
            e.value = t.tx(e.value);
          }));
      })),
      (Ms = class {
        constructor(e = []) {
          ((this.content = []), (this.indent = 0), this && (this.args = e));
        }
        indented(e) {
          ((this.indent += 1), e(this), --this.indent);
        }
        write(e) {
          if (typeof e == `function`) {
            (e(this, { execution: `sync` }), e(this, { execution: `async` }));
            return;
          }
          let t = e
              .split(
                `
`
              )
              .filter((e) => e),
            n = Math.min(...t.map((e) => e.length - e.trimStart().length)),
            r = t.map((e) => e.slice(n)).map((e) => ` `.repeat(this.indent * 2) + e);
          for (let e of r) this.content.push(e);
        }
        compile() {
          let e = Function,
            t = this?.args,
            n = [...(this?.content ?? [``]).map((e) => `  ${e}`)];
          return new e(
            ...t,
            n.join(`
`)
          );
        }
      }),
      (Ns = { major: 4, minor: 0, patch: 14 }),
      (q = V(`$ZodType`, (e, t) => {
        var n;
        ((e ??= {}), (e._zod.def = t), (e._zod.bag = e._zod.bag || {}), (e._zod.version = Ns));
        let r = [...(e._zod.def.checks ?? [])];
        e._zod.traits.has(`$ZodCheck`) && r.unshift(e);
        for (let t of r) for (let n of t._zod.onattach) n(e);
        if (r.length === 0)
          ((n = e._zod).deferred ?? (n.deferred = []),
            e._zod.deferred?.push(() => {
              e._zod.run = e._zod.parse;
            }));
        else {
          let t = (e, t, n) => {
            let r = I(e),
              i;
            for (let a of t) {
              if (a._zod.def.when) {
                if (!a._zod.def.when(e)) continue;
              } else if (r) continue;
              let t = e.issues.length,
                o = a._zod.check(e);
              if (o instanceof Promise && n?.async === !1) throw new lo();
              if (i || o instanceof Promise)
                i = (i ?? Promise.resolve()).then(async () => {
                  (await o, e.issues.length !== t && (r ||= I(e, t)));
                });
              else {
                if (e.issues.length === t) continue;
                r ||= I(e, t);
              }
            }
            return i ? i.then(() => e) : e;
          };
          e._zod.run = (n, i) => {
            let a = e._zod.parse(n, i);
            if (a instanceof Promise) {
              if (i.async === !1) throw new lo();
              return a.then((e) => t(e, r, i));
            }
            return t(a, r, i);
          };
        }
        e[`~standard`] = {
          validate: (t) => {
            try {
              let n = bo(e, t);
              return n.success ? { value: n.data } : { issues: n.error?.issues };
            } catch {
              return So(e, t).then((e) =>
                e.success ? { value: e.data } : { issues: e.error?.issues }
              );
            }
          },
          vendor: `zod`,
          version: 1,
        };
      })),
      (Ps = V(`$ZodString`, (e, t) => {
        (q.init(e, t),
          (e._zod.pattern = [...(e?._zod.bag?.patterns ?? [])].pop() ?? es(e._zod.bag)),
          (e._zod.parse = (n, r) => {
            if (t.coerce)
              try {
                n.value = String(n.value);
              } catch {}
            return (
              typeof n.value == `string` ||
                n.issues.push({
                  expected: `string`,
                  code: `invalid_type`,
                  input: n.value,
                  inst: e,
                }),
              n
            );
          }));
      })),
      (J = V(`$ZodStringFormat`, (e, t) => {
        (Ss.init(e, t), Ps.init(e, t));
      })),
      (Fs = V(`$ZodGUID`, (e, t) => {
        ((t.pattern ??= jo), J.init(e, t));
      })),
      (Is = V(`$ZodUUID`, (e, t) => {
        if (t.version) {
          let e = { v1: 1, v2: 2, v3: 3, v4: 4, v5: 5, v6: 6, v7: 7, v8: 8 }[t.version];
          if (e === void 0) throw Error(`Invalid UUID version: "${t.version}"`);
          t.pattern ??= Mo(e);
        } else t.pattern ??= Mo();
        J.init(e, t);
      })),
      (Ls = V(`$ZodEmail`, (e, t) => {
        ((t.pattern ??= Io), J.init(e, t));
      })),
      (Rs = V(`$ZodURL`, (e, t) => {
        (J.init(e, t),
          (e._zod.check = (n) => {
            try {
              let r = n.value.trim(),
                i = new URL(r);
              (t.hostname &&
                ((t.hostname.lastIndex = 0),
                t.hostname.test(i.hostname) ||
                  n.issues.push({
                    code: `invalid_format`,
                    format: `url`,
                    note: `Invalid hostname`,
                    pattern: Yo.source,
                    input: n.value,
                    inst: e,
                    continue: !t.abort,
                  })),
                t.protocol &&
                  ((t.protocol.lastIndex = 0),
                  t.protocol.test(
                    i.protocol.endsWith(`:`) ? i.protocol.slice(0, -1) : i.protocol
                  ) ||
                    n.issues.push({
                      code: `invalid_format`,
                      format: `url`,
                      note: `Invalid protocol`,
                      pattern: t.protocol.source,
                      input: n.value,
                      inst: e,
                      continue: !t.abort,
                    })),
                (n.value = t.normalize ? i.href : r));
              return;
            } catch {
              n.issues.push({
                code: `invalid_format`,
                format: `url`,
                input: n.value,
                inst: e,
                continue: !t.abort,
              });
            }
          }));
      })),
      (zs = V(`$ZodEmoji`, (e, t) => {
        ((t.pattern ??= Lr()), J.init(e, t));
      })),
      (Bs = V(`$ZodNanoID`, (e, t) => {
        ((t.pattern ??= Oo), J.init(e, t));
      })),
      (Vs = V(`$ZodCUID`, (e, t) => {
        ((t.pattern ??= Co), J.init(e, t));
      })),
      (Hs = V(`$ZodCUID2`, (e, t) => {
        ((t.pattern ??= wo), J.init(e, t));
      })),
      (Us = V(`$ZodULID`, (e, t) => {
        ((t.pattern ??= To), J.init(e, t));
      })),
      (Ws = V(`$ZodXID`, (e, t) => {
        ((t.pattern ??= Eo), J.init(e, t));
      })),
      (Gs = V(`$ZodKSUID`, (e, t) => {
        ((t.pattern ??= Do), J.init(e, t));
      })),
      (Ks = V(`$ZodISODateTime`, (e, t) => {
        ((t.pattern ??= Br(t)), J.init(e, t));
      })),
      (qs = V(`$ZodISODate`, (e, t) => {
        ((t.pattern ??= $o), J.init(e, t));
      })),
      (Js = V(`$ZodISOTime`, (e, t) => {
        ((t.pattern ??= zr(t)), J.init(e, t));
      })),
      (Ys = V(`$ZodISODuration`, (e, t) => {
        ((t.pattern ??= ko), J.init(e, t));
      })),
      (Xs = V(`$ZodIPv4`, (e, t) => {
        ((t.pattern ??= Uo),
          J.init(e, t),
          e._zod.onattach.push((e) => {
            let t = e._zod.bag;
            t.format = `ipv4`;
          }));
      })),
      (Zs = V(`$ZodIPv6`, (e, t) => {
        ((t.pattern ??= Wo),
          J.init(e, t),
          e._zod.onattach.push((e) => {
            let t = e._zod.bag;
            t.format = `ipv6`;
          }),
          (e._zod.check = (n) => {
            try {
              new URL(`http://[${n.value}]`);
            } catch {
              n.issues.push({
                code: `invalid_format`,
                format: `ipv6`,
                input: n.value,
                inst: e,
                continue: !t.abort,
              });
            }
          }));
      })),
      (Qs = V(`$ZodCIDRv4`, (e, t) => {
        ((t.pattern ??= Go), J.init(e, t));
      })),
      ($s = V(`$ZodCIDRv6`, (e, t) => {
        ((t.pattern ??= Ko),
          J.init(e, t),
          (e._zod.check = (n) => {
            let [r, i] = n.value.split(`/`);
            try {
              if (!i) throw Error();
              let e = Number(i);
              if (`${e}` !== i || e < 0 || e > 128) throw Error();
              new URL(`http://[${r}]`);
            } catch {
              n.issues.push({
                code: `invalid_format`,
                format: `cidrv6`,
                input: n.value,
                inst: e,
                continue: !t.abort,
              });
            }
          }));
      })),
      (ec = V(`$ZodBase64`, (e, t) => {
        ((t.pattern ??= qo),
          J.init(e, t),
          e._zod.onattach.push((e) => {
            e._zod.bag.contentEncoding = `base64`;
          }),
          (e._zod.check = (n) => {
            Hr(n.value) ||
              n.issues.push({
                code: `invalid_format`,
                format: `base64`,
                input: n.value,
                inst: e,
                continue: !t.abort,
              });
          }));
      })),
      (tc = V(`$ZodBase64URL`, (e, t) => {
        ((t.pattern ??= Jo),
          J.init(e, t),
          e._zod.onattach.push((e) => {
            e._zod.bag.contentEncoding = `base64url`;
          }),
          (e._zod.check = (n) => {
            Ur(n.value) ||
              n.issues.push({
                code: `invalid_format`,
                format: `base64url`,
                input: n.value,
                inst: e,
                continue: !t.abort,
              });
          }));
      })),
      (nc = V(`$ZodE164`, (e, t) => {
        ((t.pattern ??= Zo), J.init(e, t));
      })),
      (rc = V(`$ZodJWT`, (e, t) => {
        (J.init(e, t),
          (e._zod.check = (n) => {
            Wr(n.value, t.alg) ||
              n.issues.push({
                code: `invalid_format`,
                format: `jwt`,
                input: n.value,
                inst: e,
                continue: !t.abort,
              });
          }));
      })),
      (ic = V(`$ZodCustomStringFormat`, (e, t) => {
        (J.init(e, t),
          (e._zod.check = (n) => {
            t.fn(n.value) ||
              n.issues.push({
                code: `invalid_format`,
                format: t.format,
                input: n.value,
                inst: e,
                continue: !t.abort,
              });
          }));
      })),
      (ac = V(`$ZodNumber`, (e, t) => {
        (q.init(e, t),
          (e._zod.pattern = e._zod.bag.pattern ?? rs),
          (e._zod.parse = (n, r) => {
            if (t.coerce)
              try {
                n.value = Number(n.value);
              } catch {}
            let i = n.value;
            if (typeof i == `number` && !Number.isNaN(i) && Number.isFinite(i)) return n;
            let a =
              typeof i == `number`
                ? Number.isNaN(i)
                  ? `NaN`
                  : Number.isFinite(i)
                    ? void 0
                    : `Infinity`
                : void 0;
            return (
              n.issues.push({
                expected: `number`,
                code: `invalid_type`,
                input: i,
                inst: e,
                ...(a ? { received: a } : {}),
              }),
              n
            );
          }));
      })),
      (oc = V(`$ZodNumber`, (e, t) => {
        (ms.init(e, t), ac.init(e, t));
      })),
      (sc = V(`$ZodBoolean`, (e, t) => {
        (q.init(e, t),
          (e._zod.pattern = is),
          (e._zod.parse = (n, r) => {
            if (t.coerce)
              try {
                n.value = !!n.value;
              } catch {}
            let i = n.value;
            return (
              typeof i == `boolean` ||
                n.issues.push({ expected: `boolean`, code: `invalid_type`, input: i, inst: e }),
              n
            );
          }));
      })),
      (cc = V(`$ZodBigInt`, (e, t) => {
        (q.init(e, t),
          (e._zod.pattern = ts),
          (e._zod.parse = (n, r) => {
            if (t.coerce)
              try {
                n.value = BigInt(n.value);
              } catch {}
            return (
              typeof n.value == `bigint` ||
                n.issues.push({
                  expected: `bigint`,
                  code: `invalid_type`,
                  input: n.value,
                  inst: e,
                }),
              n
            );
          }));
      })),
      (lc = V(`$ZodBigInt`, (e, t) => {
        (hs.init(e, t), cc.init(e, t));
      })),
      (uc = V(`$ZodSymbol`, (e, t) => {
        (q.init(e, t),
          (e._zod.parse = (t, n) => {
            let r = t.value;
            return (
              typeof r == `symbol` ||
                t.issues.push({ expected: `symbol`, code: `invalid_type`, input: r, inst: e }),
              t
            );
          }));
      })),
      (dc = V(`$ZodUndefined`, (e, t) => {
        (q.init(e, t),
          (e._zod.pattern = os),
          (e._zod.values = /* @__PURE__ */ new Set([void 0])),
          (e._zod.optin = `optional`),
          (e._zod.optout = `optional`),
          (e._zod.parse = (t, n) => {
            let r = t.value;
            return (
              r === void 0 ||
                t.issues.push({ expected: `undefined`, code: `invalid_type`, input: r, inst: e }),
              t
            );
          }));
      })),
      (fc = V(`$ZodNull`, (e, t) => {
        (q.init(e, t),
          (e._zod.pattern = as),
          (e._zod.values = /* @__PURE__ */ new Set([null])),
          (e._zod.parse = (t, n) => {
            let r = t.value;
            return (
              r === null ||
                t.issues.push({ expected: `null`, code: `invalid_type`, input: r, inst: e }),
              t
            );
          }));
      })),
      (pc = V(`$ZodAny`, (e, t) => {
        (q.init(e, t), (e._zod.parse = (e) => e));
      })),
      (mc = V(`$ZodUnknown`, (e, t) => {
        (q.init(e, t), (e._zod.parse = (e) => e));
      })),
      (hc = V(`$ZodNever`, (e, t) => {
        (q.init(e, t),
          (e._zod.parse = (t, n) => (
            t.issues.push({ expected: `never`, code: `invalid_type`, input: t.value, inst: e }),
            t
          )));
      })),
      (gc = V(`$ZodVoid`, (e, t) => {
        (q.init(e, t),
          (e._zod.parse = (t, n) => {
            let r = t.value;
            return (
              r === void 0 ||
                t.issues.push({ expected: `void`, code: `invalid_type`, input: r, inst: e }),
              t
            );
          }));
      })),
      (_c = V(`$ZodDate`, (e, t) => {
        (q.init(e, t),
          (e._zod.parse = (n, r) => {
            if (t.coerce)
              try {
                n.value = new Date(n.value);
              } catch {}
            let i = n.value,
              a = i instanceof Date;
            return (
              (a && !Number.isNaN(i.getTime())) ||
                n.issues.push({
                  expected: `date`,
                  code: `invalid_type`,
                  input: i,
                  ...(a ? { received: `Invalid Date` } : {}),
                  inst: e,
                }),
              n
            );
          }));
      })),
      (vc = V(`$ZodArray`, (e, t) => {
        (q.init(e, t),
          (e._zod.parse = (n, r) => {
            let i = n.value;
            if (!Array.isArray(i))
              return (
                n.issues.push({ expected: `array`, code: `invalid_type`, input: i, inst: e }),
                n
              );
            n.value = Array(i.length);
            let a = [];
            for (let e = 0; e < i.length; e++) {
              let o = i[e],
                s = t.element._zod.run({ value: o, issues: [] }, r);
              s instanceof Promise ? a.push(s.then((t) => Gr(t, n, e))) : Gr(s, n, e);
            }
            return a.length ? Promise.all(a).then(() => n) : n;
          }));
      })),
      (yc = V(`$ZodObject`, (e, t) => {
        q.init(e, t);
        let n = w(() => {
          let e = Object.keys(t.shape);
          for (let n of e)
            if (!(t.shape[n] instanceof q))
              throw Error(`Invalid element at key "${n}": expected a Zod schema`);
          let n = Be(t.shape);
          return {
            shape: t.shape,
            keys: e,
            keySet: new Set(e),
            numKeys: e.length,
            optionalKeys: new Set(n),
          };
        });
        T(e._zod, `propValues`, () => {
          let e = t.shape,
            n = {};
          for (let t in e) {
            let r = e[t]._zod;
            if (r.values) {
              n[t] ?? (n[t] = /* @__PURE__ */ new Set());
              for (let e of r.values) n[t].add(e);
            }
          }
          return n;
        });
        let r = (e) => {
            let t = new Ms([`shape`, `payload`, `ctx`]),
              r = n.value,
              i = (e) => {
                let t = Le(e);
                return `shape[${t}]._zod.run({ value: input[${t}], issues: [] }, ctx)`;
              };
            t.write(`const input = payload.value;`);
            let a = Object.create(null),
              o = 0;
            for (let e of r.keys) a[e] = `key_` + o++;
            t.write(`const newResult = {}`);
            for (let e of r.keys) {
              let n = a[e],
                r = Le(e);
              (t.write(`const ${n} = ${i(e)};`),
                t.write(
                  `\n        if (${n}.issues.length) {\n          payload.issues = payload.issues.concat(${n}.issues.map(iss => ({\n            ...iss,\n            path: iss.path ? [${r}, ...iss.path] : [${r}]\n          })));\n        }\n        \n        if (${n}.value === undefined) {\n          if (${r} in input) {\n            newResult[${r}] = undefined;\n          }\n        } else {\n          newResult[${r}] = ${n}.value;\n        }\n      `
                ));
            }
            (t.write(`payload.value = newResult;`), t.write(`return payload;`));
            let s = t.compile();
            return (t, n) => s(e, t, n);
          },
          i,
          a = O,
          o = !uo.jitless,
          s = o && Ze.value,
          c = t.catchall,
          l;
        e._zod.parse = (u, d) => {
          l ??= n.value;
          let f = u.value;
          if (!a(f))
            return (
              u.issues.push({ expected: `object`, code: `invalid_type`, input: f, inst: e }),
              u
            );
          let p = [];
          if (o && s && d?.async === !1 && d.jitless !== !0) ((i ||= r(t.shape)), (u = i(u, d)));
          else {
            u.value = {};
            let e = l.shape;
            for (let t of l.keys) {
              let n = e[t]._zod.run({ value: f[t], issues: [] }, d);
              n instanceof Promise ? p.push(n.then((e) => Kr(e, u, t, f))) : Kr(n, u, t, f);
            }
          }
          if (!c) return p.length ? Promise.all(p).then(() => u) : u;
          let ee = [],
            te = l.keySet,
            m = c._zod,
            h = m.def.type;
          for (let e of Object.keys(f)) {
            if (te.has(e)) continue;
            if (h === `never`) {
              ee.push(e);
              continue;
            }
            let t = m.run({ value: f[e], issues: [] }, d);
            t instanceof Promise ? p.push(t.then((t) => Kr(t, u, e, f))) : Kr(t, u, e, f);
          }
          return (
            ee.length && u.issues.push({ code: `unrecognized_keys`, keys: ee, input: f, inst: e }),
            p.length ? Promise.all(p).then(() => u) : u
          );
        };
      })),
      (bc = V(`$ZodUnion`, (e, t) => {
        (q.init(e, t),
          T(e._zod, `optin`, () =>
            t.options.some((e) => e._zod.optin === `optional`) ? `optional` : void 0
          ),
          T(e._zod, `optout`, () =>
            t.options.some((e) => e._zod.optout === `optional`) ? `optional` : void 0
          ),
          T(e._zod, `values`, () => {
            if (t.options.every((e) => e._zod.values))
              return new Set(t.options.flatMap((e) => Array.from(e._zod.values)));
          }),
          T(e._zod, `pattern`, () => {
            if (t.options.every((e) => e._zod.pattern)) {
              let e = t.options.map((e) => e._zod.pattern);
              return RegExp(`^(${e.map((e) => je(e.source)).join(`|`)})$`);
            }
          }));
        let n = t.options.length === 1,
          r = t.options[0]._zod.run;
        e._zod.parse = (i, a) => {
          if (n) return r(i, a);
          let o = !1,
            s = [];
          for (let e of t.options) {
            let t = e._zod.run({ value: i.value, issues: [] }, a);
            if (t instanceof Promise) (s.push(t), (o = !0));
            else {
              if (t.issues.length === 0) return t;
              s.push(t);
            }
          }
          return o ? Promise.all(s).then((t) => qr(t, i, e, a)) : qr(s, i, e, a);
        };
      })),
      (xc = V(`$ZodDiscriminatedUnion`, (e, t) => {
        bc.init(e, t);
        let n = e._zod.parse;
        T(e._zod, `propValues`, () => {
          let e = {};
          for (let n of t.options) {
            let r = n._zod.propValues;
            if (!r || Object.keys(r).length === 0)
              throw Error(`Invalid discriminated union option at index "${t.options.indexOf(n)}"`);
            for (let [t, n] of Object.entries(r)) {
              e[t] || (e[t] = /* @__PURE__ */ new Set());
              for (let r of n) e[t].add(r);
            }
          }
          return e;
        });
        let r = w(() => {
          let e = t.options,
            n = /* @__PURE__ */ new Map();
          for (let r of e) {
            let e = r._zod.propValues?.[t.discriminator];
            if (!e || e.size === 0)
              throw Error(`Invalid discriminated union option at index "${t.options.indexOf(r)}"`);
            for (let t of e) {
              if (n.has(t)) throw Error(`Duplicate discriminator value "${String(t)}"`);
              n.set(t, r);
            }
          }
          return n;
        });
        e._zod.parse = (i, a) => {
          let o = i.value;
          if (!O(o))
            return (
              i.issues.push({ code: `invalid_type`, expected: `object`, input: o, inst: e }),
              i
            );
          let s = r.value.get(o?.[t.discriminator]);
          return s
            ? s._zod.run(i, a)
            : t.unionFallback
              ? n(i, a)
              : (i.issues.push({
                  code: `invalid_union`,
                  errors: [],
                  note: `No matching discriminator`,
                  discriminator: t.discriminator,
                  input: o,
                  path: [t.discriminator],
                  inst: e,
                }),
                i);
        };
      })),
      (Sc = V(`$ZodIntersection`, (e, t) => {
        (q.init(e, t),
          (e._zod.parse = (e, n) => {
            let r = e.value,
              i = t.left._zod.run({ value: r, issues: [] }, n),
              a = t.right._zod.run({ value: r, issues: [] }, n);
            return i instanceof Promise || a instanceof Promise
              ? Promise.all([i, a]).then(([t, n]) => Yr(e, t, n))
              : Yr(e, i, a);
          }));
      })),
      (Cc = V(`$ZodTuple`, (e, t) => {
        q.init(e, t);
        let n = t.items,
          r = n.length - [...n].reverse().findIndex((e) => e._zod.optin !== `optional`);
        e._zod.parse = (i, a) => {
          let o = i.value;
          if (!Array.isArray(o))
            return (
              i.issues.push({ input: o, inst: e, expected: `tuple`, code: `invalid_type` }),
              i
            );
          i.value = [];
          let s = [];
          if (!t.rest) {
            let t = o.length > n.length,
              a = o.length < r - 1;
            if (t || a)
              return (
                i.issues.push({
                  ...(t
                    ? { code: `too_big`, maximum: n.length }
                    : { code: `too_small`, minimum: n.length }),
                  input: o,
                  inst: e,
                  origin: `array`,
                }),
                i
              );
          }
          let c = -1;
          for (let e of n) {
            if ((c++, c >= o.length && c >= r)) continue;
            let t = e._zod.run({ value: o[c], issues: [] }, a);
            t instanceof Promise ? s.push(t.then((e) => Xr(e, i, c))) : Xr(t, i, c);
          }
          if (t.rest) {
            let e = o.slice(n.length);
            for (let n of e) {
              c++;
              let e = t.rest._zod.run({ value: n, issues: [] }, a);
              e instanceof Promise ? s.push(e.then((e) => Xr(e, i, c))) : Xr(e, i, c);
            }
          }
          return s.length ? Promise.all(s).then(() => i) : i;
        };
      })),
      (wc = V(`$ZodRecord`, (e, t) => {
        (q.init(e, t),
          (e._zod.parse = (n, r) => {
            let i = n.value;
            if (!k(i))
              return (
                n.issues.push({ expected: `record`, code: `invalid_type`, input: i, inst: e }),
                n
              );
            let a = [];
            if (t.keyType._zod.values) {
              let o = t.keyType._zod.values;
              n.value = {};
              for (let e of o)
                if (typeof e == `string` || typeof e == `number` || typeof e == `symbol`) {
                  let o = t.valueType._zod.run({ value: i[e], issues: [] }, r);
                  o instanceof Promise
                    ? a.push(
                        o.then((t) => {
                          (t.issues.length && n.issues.push(...L(e, t.issues)),
                            (n.value[e] = t.value));
                        })
                      )
                    : (o.issues.length && n.issues.push(...L(e, o.issues)), (n.value[e] = o.value));
                }
              let s;
              for (let e in i) o.has(e) || ((s ??= []), s.push(e));
              s &&
                s.length > 0 &&
                n.issues.push({ code: `unrecognized_keys`, input: i, inst: e, keys: s });
            } else {
              n.value = {};
              for (let o of Reflect.ownKeys(i)) {
                if (o === `__proto__`) continue;
                let s = t.keyType._zod.run({ value: o, issues: [] }, r);
                if (s instanceof Promise)
                  throw Error(`Async schemas not supported in object keys currently`);
                if (s.issues.length) {
                  (n.issues.push({
                    code: `invalid_key`,
                    origin: `record`,
                    issues: s.issues.map((e) => R(e, r, H())),
                    input: o,
                    path: [o],
                    inst: e,
                  }),
                    (n.value[s.value] = s.value));
                  continue;
                }
                let c = t.valueType._zod.run({ value: i[o], issues: [] }, r);
                c instanceof Promise
                  ? a.push(
                      c.then((e) => {
                        (e.issues.length && n.issues.push(...L(o, e.issues)),
                          (n.value[s.value] = e.value));
                      })
                    )
                  : (c.issues.length && n.issues.push(...L(o, c.issues)),
                    (n.value[s.value] = c.value));
              }
            }
            return a.length ? Promise.all(a).then(() => n) : n;
          }));
      })),
      (Tc = V(`$ZodMap`, (e, t) => {
        (q.init(e, t),
          (e._zod.parse = (n, r) => {
            let i = n.value;
            if (!(i instanceof Map))
              return (
                n.issues.push({ expected: `map`, code: `invalid_type`, input: i, inst: e }),
                n
              );
            let a = [];
            n.value = /* @__PURE__ */ new Map();
            for (let [o, s] of i) {
              let c = t.keyType._zod.run({ value: o, issues: [] }, r),
                l = t.valueType._zod.run({ value: s, issues: [] }, r);
              c instanceof Promise || l instanceof Promise
                ? a.push(
                    Promise.all([c, l]).then(([t, a]) => {
                      Zr(t, a, n, o, i, e, r);
                    })
                  )
                : Zr(c, l, n, o, i, e, r);
            }
            return a.length ? Promise.all(a).then(() => n) : n;
          }));
      })),
      (Ec = V(`$ZodSet`, (e, t) => {
        (q.init(e, t),
          (e._zod.parse = (n, r) => {
            let i = n.value;
            if (!(i instanceof Set))
              return (
                n.issues.push({ input: i, inst: e, expected: `set`, code: `invalid_type` }),
                n
              );
            let a = [];
            n.value = /* @__PURE__ */ new Set();
            for (let e of i) {
              let i = t.valueType._zod.run({ value: e, issues: [] }, r);
              i instanceof Promise ? a.push(i.then((e) => Qr(e, n))) : Qr(i, n);
            }
            return a.length ? Promise.all(a).then(() => n) : n;
          }));
      })),
      (Dc = V(`$ZodEnum`, (e, t) => {
        q.init(e, t);
        let n = ke(t.entries),
          r = new Set(n);
        ((e._zod.values = r),
          (e._zod.pattern = RegExp(
            `^(${n
              .filter((e) => $e.has(typeof e))
              .map((e) => (typeof e == `string` ? A(e) : e.toString()))
              .join(`|`)})$`
          )),
          (e._zod.parse = (t, i) => {
            let a = t.value;
            return (
              r.has(a) || t.issues.push({ code: `invalid_value`, values: n, input: a, inst: e }),
              t
            );
          }));
      })),
      (Oc = V(`$ZodLiteral`, (e, t) => {
        if ((q.init(e, t), t.values.length === 0))
          throw Error(`Cannot create literal schema with no valid values`);
        ((e._zod.values = new Set(t.values)),
          (e._zod.pattern = RegExp(
            `^(${t.values.map((e) => (typeof e == `string` ? A(e) : e ? A(e.toString()) : String(e))).join(`|`)})$`
          )),
          (e._zod.parse = (n, r) => {
            let i = n.value;
            return (
              e._zod.values.has(i) ||
                n.issues.push({ code: `invalid_value`, values: t.values, input: i, inst: e }),
              n
            );
          }));
      })),
      (kc = V(`$ZodFile`, (e, t) => {
        (q.init(e, t),
          (e._zod.parse = (t, n) => {
            let r = t.value;
            return (
              r instanceof File ||
                t.issues.push({ expected: `file`, code: `invalid_type`, input: r, inst: e }),
              t
            );
          }));
      })),
      (Ac = V(`$ZodTransform`, (e, t) => {
        (q.init(e, t),
          (e._zod.parse = (e, n) => {
            let r = t.transform(e.value, e);
            if (n.async)
              return (r instanceof Promise ? r : Promise.resolve(r)).then(
                (t) => ((e.value = t), e)
              );
            if (r instanceof Promise) throw new lo();
            return ((e.value = r), e);
          }));
      })),
      (jc = V(`$ZodOptional`, (e, t) => {
        (q.init(e, t),
          (e._zod.optin = `optional`),
          (e._zod.optout = `optional`),
          T(e._zod, `values`, () =>
            t.innerType._zod.values
              ? /* @__PURE__ */ new Set([...t.innerType._zod.values, void 0])
              : void 0
          ),
          T(e._zod, `pattern`, () => {
            let e = t.innerType._zod.pattern;
            return e ? RegExp(`^(${je(e.source)})?$`) : void 0;
          }),
          (e._zod.parse = (e, n) => {
            if (t.innerType._zod.optin === `optional`) {
              let r = t.innerType._zod.run(e, n);
              return r instanceof Promise ? r.then((t) => $r(t, e.value)) : $r(r, e.value);
            }
            return e.value === void 0 ? e : t.innerType._zod.run(e, n);
          }));
      })),
      (Mc = V(`$ZodNullable`, (e, t) => {
        (q.init(e, t),
          T(e._zod, `optin`, () => t.innerType._zod.optin),
          T(e._zod, `optout`, () => t.innerType._zod.optout),
          T(e._zod, `pattern`, () => {
            let e = t.innerType._zod.pattern;
            return e ? RegExp(`^(${je(e.source)}|null)$`) : void 0;
          }),
          T(e._zod, `values`, () =>
            t.innerType._zod.values
              ? /* @__PURE__ */ new Set([...t.innerType._zod.values, null])
              : void 0
          ),
          (e._zod.parse = (e, n) => (e.value === null ? e : t.innerType._zod.run(e, n))));
      })),
      (Nc = V(`$ZodDefault`, (e, t) => {
        (q.init(e, t),
          (e._zod.optin = `optional`),
          T(e._zod, `values`, () => t.innerType._zod.values),
          (e._zod.parse = (e, n) => {
            if (e.value === void 0) return ((e.value = t.defaultValue), e);
            let r = t.innerType._zod.run(e, n);
            return r instanceof Promise ? r.then((e) => ei(e, t)) : ei(r, t);
          }));
      })),
      (Pc = V(`$ZodPrefault`, (e, t) => {
        (q.init(e, t),
          (e._zod.optin = `optional`),
          T(e._zod, `values`, () => t.innerType._zod.values),
          (e._zod.parse = (e, n) => (
            e.value === void 0 && (e.value = t.defaultValue),
            t.innerType._zod.run(e, n)
          )));
      })),
      (Fc = V(`$ZodNonOptional`, (e, t) => {
        (q.init(e, t),
          T(e._zod, `values`, () => {
            let e = t.innerType._zod.values;
            return e ? new Set([...e].filter((e) => e !== void 0)) : void 0;
          }),
          (e._zod.parse = (n, r) => {
            let i = t.innerType._zod.run(n, r);
            return i instanceof Promise ? i.then((t) => ti(t, e)) : ti(i, e);
          }));
      })),
      (Ic = V(`$ZodSuccess`, (e, t) => {
        (q.init(e, t),
          (e._zod.parse = (e, n) => {
            let r = t.innerType._zod.run(e, n);
            return r instanceof Promise
              ? r.then((t) => ((e.value = t.issues.length === 0), e))
              : ((e.value = r.issues.length === 0), e);
          }));
      })),
      (Lc = V(`$ZodCatch`, (e, t) => {
        (q.init(e, t),
          T(e._zod, `optin`, () => t.innerType._zod.optin),
          T(e._zod, `optout`, () => t.innerType._zod.optout),
          T(e._zod, `values`, () => t.innerType._zod.values),
          (e._zod.parse = (e, n) => {
            let r = t.innerType._zod.run(e, n);
            return r instanceof Promise
              ? r.then(
                  (r) => (
                    (e.value = r.value),
                    r.issues.length &&
                      ((e.value = t.catchValue({
                        ...e,
                        error: { issues: r.issues.map((e) => R(e, n, H())) },
                        input: e.value,
                      })),
                      (e.issues = [])),
                    e
                  )
                )
              : ((e.value = r.value),
                r.issues.length &&
                  ((e.value = t.catchValue({
                    ...e,
                    error: { issues: r.issues.map((e) => R(e, n, H())) },
                    input: e.value,
                  })),
                  (e.issues = [])),
                e);
          }));
      })),
      (Rc = V(`$ZodNaN`, (e, t) => {
        (q.init(e, t),
          (e._zod.parse = (t, n) => (
            (typeof t.value != `number` || !Number.isNaN(t.value)) &&
              t.issues.push({ input: t.value, inst: e, expected: `nan`, code: `invalid_type` }),
            t
          )));
      })),
      (zc = V(`$ZodPipe`, (e, t) => {
        (q.init(e, t),
          T(e._zod, `values`, () => t.in._zod.values),
          T(e._zod, `optin`, () => t.in._zod.optin),
          T(e._zod, `optout`, () => t.out._zod.optout),
          T(e._zod, `propValues`, () => t.in._zod.propValues),
          (e._zod.parse = (e, n) => {
            let r = t.in._zod.run(e, n);
            return r instanceof Promise ? r.then((e) => ni(e, t, n)) : ni(r, t, n);
          }));
      })),
      (Bc = V(`$ZodReadonly`, (e, t) => {
        (q.init(e, t),
          T(e._zod, `propValues`, () => t.innerType._zod.propValues),
          T(e._zod, `values`, () => t.innerType._zod.values),
          T(e._zod, `optin`, () => t.innerType._zod.optin),
          T(e._zod, `optout`, () => t.innerType._zod.optout),
          (e._zod.parse = (e, n) => {
            let r = t.innerType._zod.run(e, n);
            return r instanceof Promise ? r.then(ri) : ri(r);
          }));
      })),
      (Vc = V(`$ZodTemplateLiteral`, (e, t) => {
        q.init(e, t);
        let n = [];
        for (let e of t.parts)
          if (e instanceof q) {
            if (!e._zod.pattern)
              throw Error(
                `Invalid template literal part, no pattern found: ${[...e._zod.traits].shift()}`
              );
            let t = e._zod.pattern instanceof RegExp ? e._zod.pattern.source : e._zod.pattern;
            if (!t) throw Error(`Invalid template literal part: ${e._zod.traits}`);
            let r = +!!t.startsWith(`^`),
              i = t.endsWith(`$`) ? t.length - 1 : t.length;
            n.push(t.slice(r, i));
          } else {
            if (e !== null && !et.has(typeof e)) throw Error(`Invalid template literal part: ${e}`);
            n.push(A(`${e}`));
          }
        ((e._zod.pattern = RegExp(`^${n.join(``)}$`)),
          (e._zod.parse = (n, r) =>
            typeof n.value == `string`
              ? ((e._zod.pattern.lastIndex = 0),
                e._zod.pattern.test(n.value) ||
                  n.issues.push({
                    input: n.value,
                    inst: e,
                    code: `invalid_format`,
                    format: t.format ?? `template_literal`,
                    pattern: e._zod.pattern.source,
                  }),
                n)
              : (n.issues.push({
                  input: n.value,
                  inst: e,
                  expected: `template_literal`,
                  code: `invalid_type`,
                }),
                n)));
      })),
      (Hc = V(`$ZodPromise`, (e, t) => {
        (q.init(e, t),
          (e._zod.parse = (e, n) =>
            Promise.resolve(e.value).then((e) =>
              t.innerType._zod.run({ value: e, issues: [] }, n)
            )));
      })),
      (Uc = V(`$ZodLazy`, (e, t) => {
        (q.init(e, t),
          T(e._zod, `innerType`, () => t.getter()),
          T(e._zod, `pattern`, () => e._zod.innerType._zod.pattern),
          T(e._zod, `propValues`, () => e._zod.innerType._zod.propValues),
          T(e._zod, `optin`, () => e._zod.innerType._zod.optin ?? void 0),
          T(e._zod, `optout`, () => e._zod.innerType._zod.optout ?? void 0),
          (e._zod.parse = (t, n) => e._zod.innerType._zod.run(t, n)));
      })),
      (Wc = V(`$ZodCustom`, (e, t) => {
        (K.init(e, t),
          q.init(e, t),
          (e._zod.parse = (e, t) => e),
          (e._zod.check = (n) => {
            let r = n.value,
              i = t.fn(r);
            if (i instanceof Promise) return i.then((t) => ii(t, n, r, e));
            ii(i, n, r, e);
          }));
      })),
      (Gc = Symbol(`ZodOutput`)),
      (Kc = Symbol(`ZodInput`)),
      (qc = class {
        constructor() {
          ((this._map = /* @__PURE__ */ new Map()), (this._idmap = /* @__PURE__ */ new Map()));
        }
        add(e, ...t) {
          let n = t[0];
          if ((this._map.set(e, n), n && typeof n == `object` && `id` in n)) {
            if (this._idmap.has(n.id)) throw Error(`ID ${n.id} already exists in the registry`);
            this._idmap.set(n.id, e);
          }
          return this;
        }
        clear() {
          return (
            (this._map = /* @__PURE__ */ new Map()),
            (this._idmap = /* @__PURE__ */ new Map()),
            this
          );
        }
        remove(e) {
          let t = this._map.get(e);
          return (
            t && typeof t == `object` && `id` in t && this._idmap.delete(t.id),
            this._map.delete(e),
            this
          );
        }
        get(e) {
          let t = e._zod.parent;
          if (t) {
            let n = { ...(this.get(t) ?? {}) };
            delete n.id;
            let r = { ...n, ...this._map.get(e) };
            return Object.keys(r).length ? r : void 0;
          }
          return this._map.get(e);
        }
        has(e) {
          return this._map.has(e);
        }
      }),
      (Jc = ai()),
      (Yc = { Any: null, Minute: -1, Second: 0, Millisecond: 3, Microsecond: 6 }),
      (Xc = class {
        constructor(e) {
          ((this._def = e), (this.def = e));
        }
        implement(e) {
          if (typeof e != `function`) throw Error(`implement() must be called with a function`);
          let t = (...n) => {
            let r = this._def.input ? go(this._def.input, n, void 0, { callee: t }) : n;
            if (!Array.isArray(r))
              throw Error(`Invalid arguments schema: not an array or tuple schema.`);
            let i = e(...r);
            return this._def.output ? go(this._def.output, i, void 0, { callee: t }) : i;
          };
          return t;
        }
        implementAsync(e) {
          if (typeof e != `function`) throw Error(`implement() must be called with a function`);
          let t = async (...n) => {
            let r = this._def.input ? await vo(this._def.input, n, void 0, { callee: t }) : n;
            if (!Array.isArray(r))
              throw Error(`Invalid arguments schema: not an array or tuple schema.`);
            let i = await e(...r);
            return this._def.output ? vo(this._def.output, i, void 0, { callee: t }) : i;
          };
          return t;
        }
        input(...e) {
          let t = this.constructor;
          return Array.isArray(e[0])
            ? new t({
                type: `function`,
                input: new Cc({ type: `tuple`, items: e[0], rest: e[1] }),
                output: this._def.output,
              })
            : new t({ type: `function`, input: e[0], output: this._def.output });
        }
        output(e) {
          let t = this.constructor;
          return new t({ type: `function`, input: this._def.input, output: e });
        }
      }),
      (Zc = class {
        constructor(e) {
          ((this.counter = 0),
            (this.metadataRegistry = e?.metadata ?? Jc),
            (this.target = e?.target ?? `draft-2020-12`),
            (this.unrepresentable = e?.unrepresentable ?? `throw`),
            (this.override = e?.override ?? (() => {})),
            (this.io = e?.io ?? `output`),
            (this.seen = /* @__PURE__ */ new Map()));
        }
        process(e, t = { path: [], schemaPath: [] }) {
          var n;
          let r = e._zod.def,
            i = {
              guid: `uuid`,
              url: `uri`,
              datetime: `date-time`,
              json_string: `json-string`,
              regex: ``,
            },
            a = this.seen.get(e);
          if (a) return (a.count++, t.schemaPath.includes(e) && (a.cycle = t.path), a.schema);
          let o = { schema: {}, count: 1, cycle: void 0, path: t.path };
          this.seen.set(e, o);
          let s = e._zod.toJSONSchema?.();
          if (s) o.schema = s;
          else {
            let n = { ...t, schemaPath: [...t.schemaPath, e], path: t.path },
              a = e._zod.parent;
            if (a) ((o.ref = a), this.process(a, n), (this.seen.get(a).isParent = !0));
            else {
              let t = o.schema;
              switch (r.type) {
                case `string`: {
                  let n = t;
                  n.type = `string`;
                  let {
                    minimum: r,
                    maximum: a,
                    format: s,
                    patterns: c,
                    contentEncoding: l,
                  } = e._zod.bag;
                  if (
                    (typeof r == `number` && (n.minLength = r),
                    typeof a == `number` && (n.maxLength = a),
                    s && ((n.format = i[s] ?? s), n.format === `` && delete n.format),
                    l && (n.contentEncoding = l),
                    c && c.size > 0)
                  ) {
                    let e = [...c];
                    e.length === 1
                      ? (n.pattern = e[0].source)
                      : e.length > 1 &&
                        (o.schema.allOf = [
                          ...e.map((e) => ({
                            ...(this.target === `draft-7` || this.target === `draft-4`
                              ? { type: `string` }
                              : {}),
                            pattern: e.source,
                          })),
                        ]);
                  }
                  break;
                }
                case `number`: {
                  let n = t,
                    {
                      minimum: r,
                      maximum: i,
                      format: a,
                      multipleOf: o,
                      exclusiveMaximum: s,
                      exclusiveMinimum: c,
                    } = e._zod.bag;
                  ((n.type = typeof a == `string` && a.includes(`int`) ? `integer` : `number`),
                    typeof c == `number` &&
                      (this.target === `draft-4`
                        ? ((n.minimum = c), (n.exclusiveMinimum = !0))
                        : (n.exclusiveMinimum = c)),
                    typeof r == `number` &&
                      ((n.minimum = r),
                      typeof c == `number` &&
                        this.target !== `draft-4` &&
                        (c >= r ? delete n.minimum : delete n.exclusiveMinimum)),
                    typeof s == `number` &&
                      (this.target === `draft-4`
                        ? ((n.maximum = s), (n.exclusiveMaximum = !0))
                        : (n.exclusiveMaximum = s)),
                    typeof i == `number` &&
                      ((n.maximum = i),
                      typeof s == `number` &&
                        this.target !== `draft-4` &&
                        (s <= i ? delete n.maximum : delete n.exclusiveMaximum)),
                    typeof o == `number` && (n.multipleOf = o));
                  break;
                }
                case `boolean`: {
                  let e = t;
                  e.type = `boolean`;
                  break;
                }
                case `bigint`:
                  if (this.unrepresentable === `throw`)
                    throw Error(`BigInt cannot be represented in JSON Schema`);
                  break;
                case `symbol`:
                  if (this.unrepresentable === `throw`)
                    throw Error(`Symbols cannot be represented in JSON Schema`);
                  break;
                case `null`:
                  t.type = `null`;
                  break;
                case `any`:
                  break;
                case `unknown`:
                  break;
                case `undefined`:
                  if (this.unrepresentable === `throw`)
                    throw Error(`Undefined cannot be represented in JSON Schema`);
                  break;
                case `void`:
                  if (this.unrepresentable === `throw`)
                    throw Error(`Void cannot be represented in JSON Schema`);
                  break;
                case `never`:
                  t.not = {};
                  break;
                case `date`:
                  if (this.unrepresentable === `throw`)
                    throw Error(`Date cannot be represented in JSON Schema`);
                  break;
                case `array`: {
                  let i = t,
                    { minimum: a, maximum: o } = e._zod.bag;
                  (typeof a == `number` && (i.minItems = a),
                    typeof o == `number` && (i.maxItems = o),
                    (i.type = `array`),
                    (i.items = this.process(r.element, { ...n, path: [...n.path, `items`] })));
                  break;
                }
                case `object`: {
                  let e = t;
                  ((e.type = `object`), (e.properties = {}));
                  let i = r.shape;
                  for (let t in i)
                    e.properties[t] = this.process(i[t], {
                      ...n,
                      path: [...n.path, `properties`, t],
                    });
                  let a = new Set(Object.keys(i)),
                    o = new Set(
                      [...a].filter((e) => {
                        let t = r.shape[e]._zod;
                        return this.io === `input` ? t.optin === void 0 : t.optout === void 0;
                      })
                    );
                  (o.size > 0 && (e.required = Array.from(o)),
                    r.catchall?._zod.def.type === `never`
                      ? (e.additionalProperties = !1)
                      : r.catchall
                        ? r.catchall &&
                          (e.additionalProperties = this.process(r.catchall, {
                            ...n,
                            path: [...n.path, `additionalProperties`],
                          }))
                        : this.io === `output` && (e.additionalProperties = !1));
                  break;
                }
                case `union`: {
                  let e = t;
                  e.anyOf = r.options.map((e, t) =>
                    this.process(e, { ...n, path: [...n.path, `anyOf`, t] })
                  );
                  break;
                }
                case `intersection`: {
                  let e = t,
                    i = this.process(r.left, { ...n, path: [...n.path, `allOf`, 0] }),
                    a = this.process(r.right, { ...n, path: [...n.path, `allOf`, 1] }),
                    o = (e) => `allOf` in e && Object.keys(e).length === 1;
                  e.allOf = [...(o(i) ? i.allOf : [i]), ...(o(a) ? a.allOf : [a])];
                  break;
                }
                case `tuple`: {
                  let i = t;
                  i.type = `array`;
                  let a = r.items.map((e, t) =>
                    this.process(e, { ...n, path: [...n.path, `prefixItems`, t] })
                  );
                  if (
                    (this.target === `draft-2020-12` ? (i.prefixItems = a) : (i.items = a), r.rest)
                  ) {
                    let e = this.process(r.rest, { ...n, path: [...n.path, `items`] });
                    this.target === `draft-2020-12` ? (i.items = e) : (i.additionalItems = e);
                  }
                  r.rest && (i.items = this.process(r.rest, { ...n, path: [...n.path, `items`] }));
                  let { minimum: o, maximum: s } = e._zod.bag;
                  (typeof o == `number` && (i.minItems = o),
                    typeof s == `number` && (i.maxItems = s));
                  break;
                }
                case `record`: {
                  let e = t;
                  ((e.type = `object`),
                    this.target !== `draft-4` &&
                      (e.propertyNames = this.process(r.keyType, {
                        ...n,
                        path: [...n.path, `propertyNames`],
                      })),
                    (e.additionalProperties = this.process(r.valueType, {
                      ...n,
                      path: [...n.path, `additionalProperties`],
                    })));
                  break;
                }
                case `map`:
                  if (this.unrepresentable === `throw`)
                    throw Error(`Map cannot be represented in JSON Schema`);
                  break;
                case `set`:
                  if (this.unrepresentable === `throw`)
                    throw Error(`Set cannot be represented in JSON Schema`);
                  break;
                case `enum`: {
                  let e = t,
                    n = ke(r.entries);
                  (n.every((e) => typeof e == `number`) && (e.type = `number`),
                    n.every((e) => typeof e == `string`) && (e.type = `string`),
                    (e.enum = n));
                  break;
                }
                case `literal`: {
                  let e = t,
                    n = [];
                  for (let e of r.values)
                    if (e === void 0) {
                      if (this.unrepresentable === `throw`)
                        throw Error("Literal `undefined` cannot be represented in JSON Schema");
                    } else if (typeof e == `bigint`) {
                      if (this.unrepresentable === `throw`)
                        throw Error(`BigInt literals cannot be represented in JSON Schema`);
                      n.push(Number(e));
                    } else n.push(e);
                  if (n.length !== 0) {
                    if (n.length === 1) {
                      let t = n[0];
                      ((e.type = t === null ? `null` : typeof t),
                        this.target === `draft-4` ? (e.enum = [t]) : (e.const = t));
                    } else
                      (n.every((e) => typeof e == `number`) && (e.type = `number`),
                        n.every((e) => typeof e == `string`) && (e.type = `string`),
                        n.every((e) => typeof e == `boolean`) && (e.type = `string`),
                        n.every((e) => e === null) && (e.type = `null`),
                        (e.enum = n));
                  }
                  break;
                }
                case `file`: {
                  let n = t,
                    r = { type: `string`, format: `binary`, contentEncoding: `binary` },
                    { minimum: i, maximum: a, mime: o } = e._zod.bag;
                  (i !== void 0 && (r.minLength = i),
                    a !== void 0 && (r.maxLength = a),
                    o
                      ? o.length === 1
                        ? ((r.contentMediaType = o[0]), Object.assign(n, r))
                        : (n.anyOf = o.map((e) => ({ ...r, contentMediaType: e })))
                      : Object.assign(n, r));
                  break;
                }
                case `transform`:
                  if (this.unrepresentable === `throw`)
                    throw Error(`Transforms cannot be represented in JSON Schema`);
                  break;
                case `nullable`:
                  t.anyOf = [this.process(r.innerType, n), { type: `null` }];
                  break;
                case `nonoptional`:
                  (this.process(r.innerType, n), (o.ref = r.innerType));
                  break;
                case `success`: {
                  let e = t;
                  e.type = `boolean`;
                  break;
                }
                case `default`:
                  (this.process(r.innerType, n),
                    (o.ref = r.innerType),
                    (t.default = JSON.parse(JSON.stringify(r.defaultValue))));
                  break;
                case `prefault`:
                  (this.process(r.innerType, n),
                    (o.ref = r.innerType),
                    this.io === `input` &&
                      (t._prefault = JSON.parse(JSON.stringify(r.defaultValue))));
                  break;
                case `catch`: {
                  (this.process(r.innerType, n), (o.ref = r.innerType));
                  let e;
                  try {
                    e = r.catchValue(void 0);
                  } catch {
                    throw Error(`Dynamic catch values are not supported in JSON Schema`);
                  }
                  t.default = e;
                  break;
                }
                case `nan`:
                  if (this.unrepresentable === `throw`)
                    throw Error(`NaN cannot be represented in JSON Schema`);
                  break;
                case `template_literal`: {
                  let n = t,
                    r = e._zod.pattern;
                  if (!r) throw Error(`Pattern not found in template literal`);
                  ((n.type = `string`), (n.pattern = r.source));
                  break;
                }
                case `pipe`: {
                  let e =
                    this.io === `input`
                      ? r.in._zod.def.type === `transform`
                        ? r.out
                        : r.in
                      : r.out;
                  (this.process(e, n), (o.ref = e));
                  break;
                }
                case `readonly`:
                  (this.process(r.innerType, n), (o.ref = r.innerType), (t.readOnly = !0));
                  break;
                case `promise`:
                  (this.process(r.innerType, n), (o.ref = r.innerType));
                  break;
                case `optional`:
                  (this.process(r.innerType, n), (o.ref = r.innerType));
                  break;
                case `lazy`: {
                  let t = e._zod.innerType;
                  (this.process(t, n), (o.ref = t));
                  break;
                }
                case `custom`:
                  if (this.unrepresentable === `throw`)
                    throw Error(`Custom types cannot be represented in JSON Schema`);
              }
            }
          }
          let c = this.metadataRegistry.get(e);
          return (
            c && Object.assign(o.schema, c),
            this.io === `input` && G(e) && (delete o.schema.examples, delete o.schema.default),
            this.io === `input` &&
              o.schema._prefault &&
              ((n = o.schema).default ?? (n.default = o.schema._prefault)),
            delete o.schema._prefault,
            this.seen.get(e).schema
          );
        }
        emit(e, t) {
          let n = {
              cycles: t?.cycles ?? `ref`,
              reused: t?.reused ?? `inline`,
              external: t?.external ?? void 0,
            },
            r = this.seen.get(e);
          if (!r) throw Error(`Unprocessed schema. This is a bug in Zod.`);
          let i = (e) => {
              let t = this.target === `draft-2020-12` ? `$defs` : `definitions`;
              if (n.external) {
                let r = n.external.registry.get(e[0])?.id,
                  i = n.external.uri ?? ((e) => e);
                if (r) return { ref: i(r) };
                let a = e[1].defId ?? e[1].schema.id ?? `schema` + this.counter++;
                return ((e[1].defId = a), { defId: a, ref: `${i(`__shared`)}#/${t}/${a}` });
              }
              if (e[1] === r) return { ref: `#` };
              let i = `#/${t}/`,
                a = e[1].schema.id ?? `__schema` + this.counter++;
              return { defId: a, ref: i + a };
            },
            a = (e) => {
              if (e[1].schema.$ref) return;
              let t = e[1],
                { ref: n, defId: r } = i(e);
              ((t.def = { ...t.schema }), r && (t.defId = r));
              let a = t.schema;
              for (let e in a) delete a[e];
              a.$ref = n;
            };
          if (n.cycles === `throw`)
            for (let e of this.seen.entries()) {
              let t = e[1];
              if (t.cycle)
                throw Error(
                  `Cycle detected: #/${t.cycle?.join(`/`)}/<root>\n\nSet the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`
                );
            }
          for (let t of this.seen.entries()) {
            let r = t[1];
            if (e === t[0]) a(t);
            else {
              if (n.external) {
                let r = n.external.registry.get(t[0])?.id;
                if (e !== t[0] && r) {
                  a(t);
                  continue;
                }
              }
              (this.metadataRegistry.get(t[0])?.id ||
                r.cycle ||
                (r.count > 1 && n.reused === `ref`)) &&
                a(t);
            }
          }
          let o = (e, t) => {
            let n = this.seen.get(e),
              r = n.def ?? n.schema,
              i = { ...r };
            if (n.ref === null) return;
            let a = n.ref;
            if (((n.ref = null), a)) {
              o(a, t);
              let e = this.seen.get(a).schema;
              !e.$ref || (t.target !== `draft-7` && t.target !== `draft-4`)
                ? (Object.assign(r, e), Object.assign(r, i))
                : ((r.allOf = r.allOf ?? []), r.allOf.push(e));
            }
            n.isParent || this.override({ zodSchema: e, jsonSchema: r, path: n.path ?? [] });
          };
          for (let e of [...this.seen.entries()].reverse()) o(e[0], { target: this.target });
          let s = {};
          if (
            (this.target === `draft-2020-12`
              ? (s.$schema = `https://json-schema.org/draft/2020-12/schema`)
              : this.target === `draft-7`
                ? (s.$schema = `http://json-schema.org/draft-07/schema#`)
                : this.target === `draft-4`
                  ? (s.$schema = `http://json-schema.org/draft-04/schema#`)
                  : console.warn(`Invalid target: ${this.target}`),
            n.external?.uri)
          ) {
            let t = n.external.registry.get(e)?.id;
            if (!t) throw Error("Schema is missing an `id` property");
            s.$id = n.external.uri(t);
          }
          Object.assign(s, r.def);
          let c = n.external?.defs ?? {};
          for (let e of this.seen.entries()) {
            let t = e[1];
            t.def && t.defId && (c[t.defId] = t.def);
          }
          n.external ||
            (Object.keys(c).length > 0 &&
              (this.target === `draft-2020-12` ? (s.$defs = c) : (s.definitions = c)));
          try {
            return JSON.parse(JSON.stringify(s));
          } catch {
            throw Error(`Error converting schema to JSON.`);
          }
        }
      }),
      (Qc = Object.freeze(
        Object.defineProperty({ __proto__: null }, Symbol.toStringTag, { value: `Module` })
      )),
      ($c = Object.freeze(
        Object.defineProperty(
          {
            __proto__: null,
            $ZodAny: pc,
            $ZodArray: vc,
            $ZodAsyncError: lo,
            $ZodBase64: ec,
            $ZodBase64URL: tc,
            $ZodBigInt: cc,
            $ZodBigIntFormat: lc,
            $ZodBoolean: sc,
            $ZodCIDRv4: Qs,
            $ZodCIDRv6: $s,
            $ZodCUID: Vs,
            $ZodCUID2: Hs,
            $ZodCatch: Lc,
            $ZodCheck: K,
            $ZodCheckBigIntFormat: hs,
            $ZodCheckEndsWith: Os,
            $ZodCheckGreaterThan: fs,
            $ZodCheckIncludes: Es,
            $ZodCheckLengthEquals: xs,
            $ZodCheckLessThan: ds,
            $ZodCheckLowerCase: ws,
            $ZodCheckMaxLength: ys,
            $ZodCheckMaxSize: gs,
            $ZodCheckMimeType: As,
            $ZodCheckMinLength: bs,
            $ZodCheckMinSize: _s,
            $ZodCheckMultipleOf: ps,
            $ZodCheckNumberFormat: ms,
            $ZodCheckOverwrite: js,
            $ZodCheckProperty: ks,
            $ZodCheckRegex: Cs,
            $ZodCheckSizeEquals: vs,
            $ZodCheckStartsWith: Ds,
            $ZodCheckStringFormat: Ss,
            $ZodCheckUpperCase: Ts,
            $ZodCustom: Wc,
            $ZodCustomStringFormat: ic,
            $ZodDate: _c,
            $ZodDefault: Nc,
            $ZodDiscriminatedUnion: xc,
            $ZodE164: nc,
            $ZodEmail: Ls,
            $ZodEmoji: zs,
            $ZodEnum: Dc,
            $ZodError: po,
            $ZodFile: kc,
            $ZodFunction: Xc,
            $ZodGUID: Fs,
            $ZodIPv4: Xs,
            $ZodIPv6: Zs,
            $ZodISODate: qs,
            $ZodISODateTime: Ks,
            $ZodISODuration: Ys,
            $ZodISOTime: Js,
            $ZodIntersection: Sc,
            $ZodJWT: rc,
            $ZodKSUID: Gs,
            $ZodLazy: Uc,
            $ZodLiteral: Oc,
            $ZodMap: Tc,
            $ZodNaN: Rc,
            $ZodNanoID: Bs,
            $ZodNever: hc,
            $ZodNonOptional: Fc,
            $ZodNull: fc,
            $ZodNullable: Mc,
            $ZodNumber: ac,
            $ZodNumberFormat: oc,
            $ZodObject: yc,
            $ZodOptional: jc,
            $ZodPipe: zc,
            $ZodPrefault: Pc,
            $ZodPromise: Hc,
            $ZodReadonly: Bc,
            $ZodRealError: mo,
            $ZodRecord: wc,
            $ZodRegistry: qc,
            $ZodSet: Ec,
            $ZodString: Ps,
            $ZodStringFormat: J,
            $ZodSuccess: Ic,
            $ZodSymbol: uc,
            $ZodTemplateLiteral: Vc,
            $ZodTransform: Ac,
            $ZodTuple: Cc,
            $ZodType: q,
            $ZodULID: Us,
            $ZodURL: Rs,
            $ZodUUID: Is,
            $ZodUndefined: dc,
            $ZodUnion: bc,
            $ZodUnknown: mc,
            $ZodVoid: gc,
            $ZodXID: Ws,
            $brand: co,
            $constructor: V,
            $input: Kc,
            $output: Gc,
            Doc: Ms,
            JSONSchema: Qc,
            JSONSchemaGenerator: Zc,
            NEVER: so,
            TimePrecision: Yc,
            _any: Xi,
            _array: ka,
            _base64: Ei,
            _base64url: Di,
            _bigint: Ui,
            _boolean: Vi,
            _catch: qa,
            _check: no,
            _cidrv4: wi,
            _cidrv6: Ti,
            _coercedBigint: Wi,
            _coercedBoolean: Hi,
            _coercedDate: ta,
            _coercedNumber: Fi,
            _coercedString: si,
            _cuid: _i,
            _cuid2: vi,
            _custom: $a,
            _date: ea,
            _default: Wa,
            _discriminatedUnion: ja,
            _e164: Oi,
            _email: ci,
            _emoji: hi,
            _endsWith: xa,
            _enum: La,
            _file: Ba,
            _float32: Li,
            _float64: Ri,
            _gt: ia,
            _gte: W,
            _guid: li,
            _includes: ya,
            _int: Ii,
            _int32: zi,
            _int64: Gi,
            _intersection: Ma,
            _ipv4: Si,
            _ipv6: Ci,
            _isoDate: ji,
            _isoDateTime: Ai,
            _isoDuration: Ni,
            _isoTime: Mi,
            _jwt: ki,
            _ksuid: xi,
            _lazy: Za,
            _length: ha,
            _literal: za,
            _lowercase: _a,
            _lt: ra,
            _lte: U,
            _map: Fa,
            _max: U,
            _maxLength: pa,
            _maxSize: ua,
            _mime: Ca,
            _min: W,
            _minLength: ma,
            _minSize: da,
            _multipleOf: la,
            _nan: na,
            _nanoid: gi,
            _nativeEnum: Ra,
            _negative: oa,
            _never: Qi,
            _nonnegative: ca,
            _nonoptional: Ga,
            _nonpositive: sa,
            _normalize: Ta,
            _null: Yi,
            _nullable: Ua,
            _number: Pi,
            _optional: Ha,
            _overwrite: wa,
            _parse: ho,
            _parseAsync: _o,
            _pipe: Ja,
            _positive: aa,
            _promise: Qa,
            _property: Sa,
            _readonly: Ya,
            _record: Pa,
            _refine: eo,
            _regex: ga,
            _safeParse: yo,
            _safeParseAsync: xo,
            _set: Ia,
            _size: fa,
            _startsWith: ba,
            _string: oi,
            _stringFormat: io,
            _stringbool: ro,
            _success: Ka,
            _superRefine: to,
            _symbol: qi,
            _templateLiteral: Xa,
            _toLowerCase: Da,
            _toUpperCase: Oa,
            _transform: Va,
            _trim: Ea,
            _tuple: Na,
            _uint32: Bi,
            _uint64: Ki,
            _ulid: yi,
            _undefined: Ji,
            _union: Aa,
            _unknown: Zi,
            _uppercase: va,
            _url: mi,
            _uuid: ui,
            _uuidv4: di,
            _uuidv6: fi,
            _uuidv7: pi,
            _void: $i,
            _xid: bi,
            clone: j,
            config: H,
            flattenError: Mr,
            formatError: Nr,
            function: ao,
            globalConfig: uo,
            globalRegistry: Jc,
            isValidBase64: Hr,
            isValidBase64URL: Ur,
            isValidJWT: Wr,
            locales: Ar,
            parse: go,
            parseAsync: vo,
            prettifyError: Ir,
            regexes: ls,
            registry: ai,
            safeParse: bo,
            safeParseAsync: So,
            toDotPath: Fr,
            toJSONSchema: oo,
            treeifyError: Pr,
            util: it,
            version: Ns,
          },
          Symbol.toStringTag,
          { value: `Module` }
        )
      )));
  }))();
}
function tl(e) {
  return Ai(Bu, e);
}
function nl(e) {
  return ji(Vu, e);
}
function rl(e) {
  return Mi(Hu, e);
}
function il(e) {
  return Ni(Uu, e);
}
function al(e) {
  return oi($u, e);
}
function ol(e) {
  return ci(ed, e);
}
function sl(e) {
  return li(td, e);
}
function cl(e) {
  return ui(Z, e);
}
function ll(e) {
  return di(Z, e);
}
function ul(e) {
  return fi(Z, e);
}
function dl(e) {
  return pi(Z, e);
}
function fl(e) {
  return mi(nd, e);
}
function pl(e) {
  return hi(rd, e);
}
function ml(e) {
  return gi(id, e);
}
function hl(e) {
  return _i(ad, e);
}
function gl(e) {
  return vi(od, e);
}
function _l(e) {
  return yi(sd, e);
}
function vl(e) {
  return bi(cd, e);
}
function yl(e) {
  return xi(ld, e);
}
function bl(e) {
  return Si(ud, e);
}
function xl(e) {
  return Ci(dd, e);
}
function Sl(e) {
  return wi(fd, e);
}
function Cl(e) {
  return Ti(pd, e);
}
function wl(e) {
  return Ei(md, e);
}
function Tl(e) {
  return Di(hd, e);
}
function El(e) {
  return Oi(gd, e);
}
function Dl(e) {
  return ki(_d, e);
}
function Ol(e, t, n = {}) {
  return io(vd, e, t, n);
}
function kl(e) {
  return io(vd, `hostname`, Yo, e);
}
function Al(e) {
  return Pi(yd, e);
}
function jl(e) {
  return Ii(bd, e);
}
function Ml(e) {
  return Li(bd, e);
}
function Nl(e) {
  return Ri(bd, e);
}
function Pl(e) {
  return zi(bd, e);
}
function Fl(e) {
  return Bi(bd, e);
}
function Il(e) {
  return Vi(xd, e);
}
function Ll(e) {
  return Ui(Sd, e);
}
function Rl(e) {
  return Gi(Cd, e);
}
function zl(e) {
  return Ki(Cd, e);
}
function Bl(e) {
  return qi(wd, e);
}
function Vl(e) {
  return Ji(Td, e);
}
function Hl(e) {
  return Yi(Ed, e);
}
function Ul() {
  return Xi(Dd);
}
function Wl() {
  return Zi(Od);
}
function Gl(e) {
  return Qi(kd, e);
}
function Kl(e) {
  return $i(Ad, e);
}
function ql(e) {
  return ea(jd, e);
}
function Jl(e, t) {
  return ka(Md, e, t);
}
function Yl(e) {
  let t = e._zod.def.shape;
  return lu(Object.keys(t));
}
function Xl(e, t) {
  let n = {
    type: `object`,
    get shape() {
      return (E(this, `shape`, { ...e }), this.shape);
    },
    ...M(t),
  };
  return new Nd(n);
}
function Zl(e, t) {
  return new Nd({
    type: `object`,
    get shape() {
      return (E(this, `shape`, { ...e }), this.shape);
    },
    catchall: Gl(),
    ...M(t),
  });
}
function Ql(e, t) {
  return new Nd({
    type: `object`,
    get shape() {
      return (E(this, `shape`, { ...e }), this.shape);
    },
    catchall: Wl(),
    ...M(t),
  });
}
function $l(e, t) {
  return new Pd({ type: `union`, options: e, ...M(t) });
}
function eu(e, t, n) {
  return new Fd({ type: `union`, options: t, discriminator: e, ...M(n) });
}
function tu(e, t) {
  return new Id({ type: `intersection`, left: e, right: t });
}
function nu(e, t, n) {
  let r = t instanceof q;
  return new Ld({ type: `tuple`, items: e, rest: r ? t : null, ...M(r ? n : t) });
}
function ru(e, t, n) {
  return new Rd({ type: `record`, keyType: e, valueType: t, ...M(n) });
}
function iu(e, t, n) {
  let r = j(e);
  return ((r._zod.values = void 0), new Rd({ type: `record`, keyType: r, valueType: t, ...M(n) }));
}
function au(e, t, n) {
  return new zd({ type: `map`, keyType: e, valueType: t, ...M(n) });
}
function ou(e, t) {
  return new Bd({ type: `set`, valueType: e, ...M(t) });
}
function su(e, t) {
  let n = Array.isArray(e) ? Object.fromEntries(e.map((e) => [e, e])) : e;
  return new Vd({ type: `enum`, entries: n, ...M(t) });
}
function cu(e, t) {
  return new Vd({ type: `enum`, entries: e, ...M(t) });
}
function lu(e, t) {
  return new Hd({ type: `literal`, values: Array.isArray(e) ? e : [e], ...M(t) });
}
function uu(e) {
  return Ba(Ud, e);
}
function du(e) {
  return new Wd({ type: `transform`, transform: e });
}
function fu(e) {
  return new Gd({ type: `optional`, innerType: e });
}
function pu(e) {
  return new Kd({ type: `nullable`, innerType: e });
}
function mu(e) {
  return fu(pu(e));
}
function hu(e, t) {
  return new qd({
    type: `default`,
    innerType: e,
    get defaultValue() {
      return typeof t == `function` ? t() : t;
    },
  });
}
function gu(e, t) {
  return new Jd({
    type: `prefault`,
    innerType: e,
    get defaultValue() {
      return typeof t == `function` ? t() : t;
    },
  });
}
function _u(e, t) {
  return new Yd({ type: `nonoptional`, innerType: e, ...M(t) });
}
function vu(e) {
  return new Xd({ type: `success`, innerType: e });
}
function yu(e, t) {
  return new Zd({ type: `catch`, innerType: e, catchValue: typeof t == `function` ? t : () => t });
}
function bu(e) {
  return na(Qd, e);
}
function xu(e, t) {
  return new $d({ type: `pipe`, in: e, out: t });
}
function Su(e) {
  return new ef({ type: `readonly`, innerType: e });
}
function Cu(e, t) {
  return new tf({ type: `template_literal`, parts: e, ...M(t) });
}
function wu(e) {
  return new nf({ type: `lazy`, getter: e });
}
function Tu(e) {
  return new rf({ type: `promise`, innerType: e });
}
function Eu(e) {
  let t = new K({ check: `custom` });
  return ((t._zod.check = e), t);
}
function Du(e, t) {
  return $a(af, e ?? (() => !0), t);
}
function Ou(e, t = {}) {
  return eo(af, e, t);
}
function ku(e) {
  return to(e);
}
function Au(e, t = { error: `Input not instance of ${e.name}` }) {
  let n = new af({
    type: `custom`,
    check: `custom`,
    fn: (t) => t instanceof e,
    abort: !0,
    ...M(t),
  });
  return ((n._zod.bag.Class = e), n);
}
function ju(e) {
  let t = wu(() => $l([al(e), Al(), Il(), Hl(), Jl(t), ru(al(), t)]));
  return t;
}
function Mu(e, t) {
  return xu(du(e), t);
}
function Nu(e) {
  H({ customError: e });
}
function Pu() {
  return H().customError;
}
function Fu(e) {
  return si($u, e);
}
function Iu(e) {
  return Fi(yd, e);
}
function Lu(e) {
  return Hi(xd, e);
}
function Ru(e) {
  return Wi(Sd, e);
}
function zu(e) {
  return ta(jd, e);
}
var Bu,
  Vu,
  Hu,
  Uu,
  Wu,
  Gu,
  Ku,
  qu,
  Ju,
  Yu,
  Xu,
  Zu,
  Y,
  Qu,
  $u,
  X,
  ed,
  td,
  Z,
  nd,
  rd,
  id,
  ad,
  od,
  sd,
  cd,
  ld,
  ud,
  dd,
  fd,
  pd,
  md,
  hd,
  gd,
  _d,
  vd,
  yd,
  bd,
  xd,
  Sd,
  Cd,
  wd,
  Td,
  Ed,
  Dd,
  Od,
  kd,
  Ad,
  jd,
  Md,
  Nd,
  Pd,
  Fd,
  Id,
  Ld,
  Rd,
  zd,
  Bd,
  Vd,
  Hd,
  Ud,
  Wd,
  Gd,
  Kd,
  qd,
  Jd,
  Yd,
  Xd,
  Zd,
  Qd,
  $d,
  ef,
  tf,
  nf,
  rf,
  af,
  of,
  sf,
  cf,
  lf,
  Q;
function uf() {
  return (uf = e(() => {
    (el(),
      B(),
      At(),
      jr(),
      (Bu = V(`ZodISODateTime`, (e, t) => {
        (Ks.init(e, t), X.init(e, t));
      })),
      (Vu = V(`ZodISODate`, (e, t) => {
        (qs.init(e, t), X.init(e, t));
      })),
      (Hu = V(`ZodISOTime`, (e, t) => {
        (Js.init(e, t), X.init(e, t));
      })),
      (Uu = V(`ZodISODuration`, (e, t) => {
        (Ys.init(e, t), X.init(e, t));
      })),
      (Wu = Object.freeze(
        Object.defineProperty(
          {
            __proto__: null,
            ZodISODate: Vu,
            ZodISODateTime: Bu,
            ZodISODuration: Uu,
            ZodISOTime: Hu,
            date: nl,
            datetime: tl,
            duration: il,
            time: rl,
          },
          Symbol.toStringTag,
          { value: `Module` }
        )
      )),
      (Gu = (e, t) => {
        (po.init(e, t),
          (e.name = `ZodError`),
          Object.defineProperties(e, {
            format: { value: (t) => Nr(e, t) },
            flatten: { value: (t) => Mr(e, t) },
            addIssue: {
              value: (t) => {
                (e.issues.push(t), (e.message = JSON.stringify(e.issues, C, 2)));
              },
            },
            addIssues: {
              value: (t) => {
                (e.issues.push(...t), (e.message = JSON.stringify(e.issues, C, 2)));
              },
            },
            isEmpty: {
              get() {
                return e.issues.length === 0;
              },
            },
          }));
      }),
      (Ku = V(`ZodError`, Gu)),
      (qu = V(`ZodError`, Gu, { Parent: Error })),
      (Ju = ho(qu)),
      (Yu = _o(qu)),
      (Xu = yo(qu)),
      (Zu = xo(qu)),
      (Y = V(
        `ZodType`,
        (e, t) => (
          q.init(e, t),
          (e.def = t),
          Object.defineProperty(e, "_def", { value: t }),
          (e.check = (...n) =>
            e.clone({
              ...t,
              checks: [
                ...(t.checks ?? []),
                ...n.map((e) =>
                  typeof e == `function`
                    ? { _zod: { check: e, def: { check: `custom` }, onattach: [] } }
                    : e
                ),
              ],
            })),
          (e.clone = (t, n) => j(e, t, n)),
          (e.brand = () => e),
          (e.register = (t, n) => (t.add(e, n), e)),
          (e.parse = (t, n) => Ju(e, t, n, { callee: e.parse })),
          (e.safeParse = (t, n) => Xu(e, t, n)),
          (e.parseAsync = async (t, n) => Yu(e, t, n, { callee: e.parseAsync })),
          (e.safeParseAsync = async (t, n) => Zu(e, t, n)),
          (e.spa = e.safeParseAsync),
          (e.refine = (t, n) => e.check(Ou(t, n))),
          (e.superRefine = (t) => e.check(ku(t))),
          (e.overwrite = (t) => e.check(wa(t))),
          (e.optional = () => fu(e)),
          (e.nullable = () => pu(e)),
          (e.nullish = () => fu(pu(e))),
          (e.nonoptional = (t) => _u(e, t)),
          (e.array = () => Jl(e)),
          (e.or = (t) => $l([e, t])),
          (e.and = (t) => tu(e, t)),
          (e.transform = (t) => xu(e, du(t))),
          (e.default = (t) => hu(e, t)),
          (e.prefault = (t) => gu(e, t)),
          (e.catch = (t) => yu(e, t)),
          (e.pipe = (t) => xu(e, t)),
          (e.readonly = () => Su(e)),
          (e.describe = (t) => {
            let n = e.clone();
            return (Jc.add(n, { description: t }), n);
          }),
          Object.defineProperty(e, "description", {
            get() {
              return Jc.get(e)?.description;
            },
            configurable: !0,
          }),
          (e.meta = (...t) => {
            if (t.length === 0) return Jc.get(e);
            let n = e.clone();
            return (Jc.add(n, t[0]), n);
          }),
          (e.isOptional = () => e.safeParse(void 0).success),
          (e.isNullable = () => e.safeParse(null).success),
          e
        )
      )),
      (Qu = V(`_ZodString`, (e, t) => {
        (Ps.init(e, t), Y.init(e, t));
        let n = e._zod.bag;
        ((e.format = n.format ?? null),
          (e.minLength = n.minimum ?? null),
          (e.maxLength = n.maximum ?? null),
          (e.regex = (...t) => e.check(ga(...t))),
          (e.includes = (...t) => e.check(ya(...t))),
          (e.startsWith = (...t) => e.check(ba(...t))),
          (e.endsWith = (...t) => e.check(xa(...t))),
          (e.min = (...t) => e.check(ma(...t))),
          (e.max = (...t) => e.check(pa(...t))),
          (e.length = (...t) => e.check(ha(...t))),
          (e.nonempty = (...t) => e.check(ma(1, ...t))),
          (e.lowercase = (t) => e.check(_a(t))),
          (e.uppercase = (t) => e.check(va(t))),
          (e.trim = () => e.check(Ea())),
          (e.normalize = (...t) => e.check(Ta(...t))),
          (e.toLowerCase = () => e.check(Da())),
          (e.toUpperCase = () => e.check(Oa())));
      })),
      ($u = V(`ZodString`, (e, t) => {
        (Ps.init(e, t),
          Qu.init(e, t),
          (e.email = (t) => e.check(ci(ed, t))),
          (e.url = (t) => e.check(mi(nd, t))),
          (e.jwt = (t) => e.check(ki(_d, t))),
          (e.emoji = (t) => e.check(hi(rd, t))),
          (e.guid = (t) => e.check(li(td, t))),
          (e.uuid = (t) => e.check(ui(Z, t))),
          (e.uuidv4 = (t) => e.check(di(Z, t))),
          (e.uuidv6 = (t) => e.check(fi(Z, t))),
          (e.uuidv7 = (t) => e.check(pi(Z, t))),
          (e.nanoid = (t) => e.check(gi(id, t))),
          (e.guid = (t) => e.check(li(td, t))),
          (e.cuid = (t) => e.check(_i(ad, t))),
          (e.cuid2 = (t) => e.check(vi(od, t))),
          (e.ulid = (t) => e.check(yi(sd, t))),
          (e.base64 = (t) => e.check(Ei(md, t))),
          (e.base64url = (t) => e.check(Di(hd, t))),
          (e.xid = (t) => e.check(bi(cd, t))),
          (e.ksuid = (t) => e.check(xi(ld, t))),
          (e.ipv4 = (t) => e.check(Si(ud, t))),
          (e.ipv6 = (t) => e.check(Ci(dd, t))),
          (e.cidrv4 = (t) => e.check(wi(fd, t))),
          (e.cidrv6 = (t) => e.check(Ti(pd, t))),
          (e.e164 = (t) => e.check(Oi(gd, t))),
          (e.datetime = (t) => e.check(tl(t))),
          (e.date = (t) => e.check(nl(t))),
          (e.time = (t) => e.check(rl(t))),
          (e.duration = (t) => e.check(il(t))));
      })),
      (X = V(`ZodStringFormat`, (e, t) => {
        (J.init(e, t), Qu.init(e, t));
      })),
      (ed = V(`ZodEmail`, (e, t) => {
        (Ls.init(e, t), X.init(e, t));
      })),
      (td = V(`ZodGUID`, (e, t) => {
        (Fs.init(e, t), X.init(e, t));
      })),
      (Z = V(`ZodUUID`, (e, t) => {
        (Is.init(e, t), X.init(e, t));
      })),
      (nd = V(`ZodURL`, (e, t) => {
        (Rs.init(e, t), X.init(e, t));
      })),
      (rd = V(`ZodEmoji`, (e, t) => {
        (zs.init(e, t), X.init(e, t));
      })),
      (id = V(`ZodNanoID`, (e, t) => {
        (Bs.init(e, t), X.init(e, t));
      })),
      (ad = V(`ZodCUID`, (e, t) => {
        (Vs.init(e, t), X.init(e, t));
      })),
      (od = V(`ZodCUID2`, (e, t) => {
        (Hs.init(e, t), X.init(e, t));
      })),
      (sd = V(`ZodULID`, (e, t) => {
        (Us.init(e, t), X.init(e, t));
      })),
      (cd = V(`ZodXID`, (e, t) => {
        (Ws.init(e, t), X.init(e, t));
      })),
      (ld = V(`ZodKSUID`, (e, t) => {
        (Gs.init(e, t), X.init(e, t));
      })),
      (ud = V(`ZodIPv4`, (e, t) => {
        (Xs.init(e, t), X.init(e, t));
      })),
      (dd = V(`ZodIPv6`, (e, t) => {
        (Zs.init(e, t), X.init(e, t));
      })),
      (fd = V(`ZodCIDRv4`, (e, t) => {
        (Qs.init(e, t), X.init(e, t));
      })),
      (pd = V(`ZodCIDRv6`, (e, t) => {
        ($s.init(e, t), X.init(e, t));
      })),
      (md = V(`ZodBase64`, (e, t) => {
        (ec.init(e, t), X.init(e, t));
      })),
      (hd = V(`ZodBase64URL`, (e, t) => {
        (tc.init(e, t), X.init(e, t));
      })),
      (gd = V(`ZodE164`, (e, t) => {
        (nc.init(e, t), X.init(e, t));
      })),
      (_d = V(`ZodJWT`, (e, t) => {
        (rc.init(e, t), X.init(e, t));
      })),
      (vd = V(`ZodCustomStringFormat`, (e, t) => {
        (ic.init(e, t), X.init(e, t));
      })),
      (yd = V(`ZodNumber`, (e, t) => {
        (ac.init(e, t),
          Y.init(e, t),
          (e.gt = (t, n) => e.check(ia(t, n))),
          (e.gte = (t, n) => e.check(W(t, n))),
          (e.min = (t, n) => e.check(W(t, n))),
          (e.lt = (t, n) => e.check(ra(t, n))),
          (e.lte = (t, n) => e.check(U(t, n))),
          (e.max = (t, n) => e.check(U(t, n))),
          (e.int = (t) => e.check(jl(t))),
          (e.safe = (t) => e.check(jl(t))),
          (e.positive = (t) => e.check(ia(0, t))),
          (e.nonnegative = (t) => e.check(W(0, t))),
          (e.negative = (t) => e.check(ra(0, t))),
          (e.nonpositive = (t) => e.check(U(0, t))),
          (e.multipleOf = (t, n) => e.check(la(t, n))),
          (e.step = (t, n) => e.check(la(t, n))),
          (e.finite = () => e));
        let n = e._zod.bag;
        ((e.minValue = Math.max(n.minimum ?? -1 / 0, n.exclusiveMinimum ?? -1 / 0) ?? null),
          (e.maxValue = Math.min(n.maximum ?? 1 / 0, n.exclusiveMaximum ?? 1 / 0) ?? null),
          (e.isInt = (n.format ?? ``).includes(`int`) || Number.isSafeInteger(n.multipleOf ?? 0.5)),
          (e.isFinite = !0),
          (e.format = n.format ?? null));
      })),
      (bd = V(`ZodNumberFormat`, (e, t) => {
        (oc.init(e, t), yd.init(e, t));
      })),
      (xd = V(`ZodBoolean`, (e, t) => {
        (sc.init(e, t), Y.init(e, t));
      })),
      (Sd = V(`ZodBigInt`, (e, t) => {
        (cc.init(e, t),
          Y.init(e, t),
          (e.gte = (t, n) => e.check(W(t, n))),
          (e.min = (t, n) => e.check(W(t, n))),
          (e.gt = (t, n) => e.check(ia(t, n))),
          (e.gte = (t, n) => e.check(W(t, n))),
          (e.min = (t, n) => e.check(W(t, n))),
          (e.lt = (t, n) => e.check(ra(t, n))),
          (e.lte = (t, n) => e.check(U(t, n))),
          (e.max = (t, n) => e.check(U(t, n))),
          (e.positive = (t) => e.check(ia(BigInt(0), t))),
          (e.negative = (t) => e.check(ra(BigInt(0), t))),
          (e.nonpositive = (t) => e.check(U(BigInt(0), t))),
          (e.nonnegative = (t) => e.check(W(BigInt(0), t))),
          (e.multipleOf = (t, n) => e.check(la(t, n))));
        let n = e._zod.bag;
        ((e.minValue = n.minimum ?? null),
          (e.maxValue = n.maximum ?? null),
          (e.format = n.format ?? null));
      })),
      (Cd = V(`ZodBigIntFormat`, (e, t) => {
        (lc.init(e, t), Sd.init(e, t));
      })),
      (wd = V(`ZodSymbol`, (e, t) => {
        (uc.init(e, t), Y.init(e, t));
      })),
      (Td = V(`ZodUndefined`, (e, t) => {
        (dc.init(e, t), Y.init(e, t));
      })),
      (Ed = V(`ZodNull`, (e, t) => {
        (fc.init(e, t), Y.init(e, t));
      })),
      (Dd = V(`ZodAny`, (e, t) => {
        (pc.init(e, t), Y.init(e, t));
      })),
      (Od = V(`ZodUnknown`, (e, t) => {
        (mc.init(e, t), Y.init(e, t));
      })),
      (kd = V(`ZodNever`, (e, t) => {
        (hc.init(e, t), Y.init(e, t));
      })),
      (Ad = V(`ZodVoid`, (e, t) => {
        (gc.init(e, t), Y.init(e, t));
      })),
      (jd = V(`ZodDate`, (e, t) => {
        (_c.init(e, t),
          Y.init(e, t),
          (e.min = (t, n) => e.check(W(t, n))),
          (e.max = (t, n) => e.check(U(t, n))));
        let n = e._zod.bag;
        ((e.minDate = n.minimum ? new Date(n.minimum) : null),
          (e.maxDate = n.maximum ? new Date(n.maximum) : null));
      })),
      (Md = V(`ZodArray`, (e, t) => {
        (vc.init(e, t),
          Y.init(e, t),
          (e.element = t.element),
          (e.min = (t, n) => e.check(ma(t, n))),
          (e.nonempty = (t) => e.check(ma(1, t))),
          (e.max = (t, n) => e.check(pa(t, n))),
          (e.length = (t, n) => e.check(ha(t, n))),
          (e.unwrap = () => e.element));
      })),
      (Nd = V(`ZodObject`, (e, t) => {
        (yc.init(e, t),
          Y.init(e, t),
          T(e, `shape`, () => t.shape),
          (e.keyof = () => su(Object.keys(e._zod.def.shape))),
          (e.catchall = (t) => e.clone({ ...e._zod.def, catchall: t })),
          (e.passthrough = () => e.clone({ ...e._zod.def, catchall: Wl() })),
          (e.loose = () => e.clone({ ...e._zod.def, catchall: Wl() })),
          (e.strict = () => e.clone({ ...e._zod.def, catchall: Gl() })),
          (e.strip = () => e.clone({ ...e._zod.def, catchall: void 0 })),
          (e.extend = (t) => Ue(e, t)),
          (e.merge = (t) => P(e, t)),
          (e.pick = (t) => Ve(e, t)),
          (e.omit = (t) => He(e, t)),
          (e.partial = (...t) => F(Gd, e, t[0])),
          (e.required = (...t) => We(Yd, e, t[0])));
      })),
      (Pd = V(`ZodUnion`, (e, t) => {
        (bc.init(e, t), Y.init(e, t), (e.options = t.options));
      })),
      (Fd = V(`ZodDiscriminatedUnion`, (e, t) => {
        (Pd.init(e, t), xc.init(e, t));
      })),
      (Id = V(`ZodIntersection`, (e, t) => {
        (Sc.init(e, t), Y.init(e, t));
      })),
      (Ld = V(`ZodTuple`, (e, t) => {
        (Cc.init(e, t), Y.init(e, t), (e.rest = (t) => e.clone({ ...e._zod.def, rest: t })));
      })),
      (Rd = V(`ZodRecord`, (e, t) => {
        (wc.init(e, t), Y.init(e, t), (e.keyType = t.keyType), (e.valueType = t.valueType));
      })),
      (zd = V(`ZodMap`, (e, t) => {
        (Tc.init(e, t), Y.init(e, t), (e.keyType = t.keyType), (e.valueType = t.valueType));
      })),
      (Bd = V(`ZodSet`, (e, t) => {
        (Ec.init(e, t),
          Y.init(e, t),
          (e.min = (...t) => e.check(da(...t))),
          (e.nonempty = (t) => e.check(da(1, t))),
          (e.max = (...t) => e.check(ua(...t))),
          (e.size = (...t) => e.check(fa(...t))));
      })),
      (Vd = V(`ZodEnum`, (e, t) => {
        (Dc.init(e, t), Y.init(e, t), (e.enum = t.entries), (e.options = Object.values(t.entries)));
        let n = new Set(Object.keys(t.entries));
        ((e.extract = (e, r) => {
          let i = {};
          for (let r of e) {
            if (!n.has(r)) throw Error(`Key ${r} not found in enum`);
            i[r] = t.entries[r];
          }
          return new Vd({ ...t, checks: [], ...M(r), entries: i });
        }),
          (e.exclude = (e, r) => {
            let i = { ...t.entries };
            for (let t of e) {
              if (!n.has(t)) throw Error(`Key ${t} not found in enum`);
              delete i[t];
            }
            return new Vd({ ...t, checks: [], ...M(r), entries: i });
          }));
      })),
      (Hd = V(`ZodLiteral`, (e, t) => {
        (Oc.init(e, t),
          Y.init(e, t),
          (e.values = new Set(t.values)),
          Object.defineProperty(e, "value", {
            get() {
              if (t.values.length > 1)
                throw Error(
                  "This schema contains multiple valid literal values. Use `.values` instead."
                );
              return t.values[0];
            },
          }));
      })),
      (Ud = V(`ZodFile`, (e, t) => {
        (kc.init(e, t),
          Y.init(e, t),
          (e.min = (t, n) => e.check(da(t, n))),
          (e.max = (t, n) => e.check(ua(t, n))),
          (e.mime = (t, n) => e.check(Ca(Array.isArray(t) ? t : [t], n))));
      })),
      (Wd = V(`ZodTransform`, (e, t) => {
        (Ac.init(e, t),
          Y.init(e, t),
          (e._zod.parse = (n, r) => {
            n.addIssue = (r) => {
              if (typeof r == `string`) n.issues.push(z(r, n.value, t));
              else {
                let t = r;
                (t.fatal && (t.continue = !1),
                  (t.code ??= `custom`),
                  (t.input ??= n.value),
                  (t.inst ??= e),
                  n.issues.push(z(t)));
              }
            };
            let i = t.transform(n.value, n);
            return i instanceof Promise ? i.then((e) => ((n.value = e), n)) : ((n.value = i), n);
          }));
      })),
      (Gd = V(`ZodOptional`, (e, t) => {
        (jc.init(e, t), Y.init(e, t), (e.unwrap = () => e._zod.def.innerType));
      })),
      (Kd = V(`ZodNullable`, (e, t) => {
        (Mc.init(e, t), Y.init(e, t), (e.unwrap = () => e._zod.def.innerType));
      })),
      (qd = V(`ZodDefault`, (e, t) => {
        (Nc.init(e, t),
          Y.init(e, t),
          (e.unwrap = () => e._zod.def.innerType),
          (e.removeDefault = e.unwrap));
      })),
      (Jd = V(`ZodPrefault`, (e, t) => {
        (Pc.init(e, t), Y.init(e, t), (e.unwrap = () => e._zod.def.innerType));
      })),
      (Yd = V(`ZodNonOptional`, (e, t) => {
        (Fc.init(e, t), Y.init(e, t), (e.unwrap = () => e._zod.def.innerType));
      })),
      (Xd = V(`ZodSuccess`, (e, t) => {
        (Ic.init(e, t), Y.init(e, t), (e.unwrap = () => e._zod.def.innerType));
      })),
      (Zd = V(`ZodCatch`, (e, t) => {
        (Lc.init(e, t),
          Y.init(e, t),
          (e.unwrap = () => e._zod.def.innerType),
          (e.removeCatch = e.unwrap));
      })),
      (Qd = V(`ZodNaN`, (e, t) => {
        (Rc.init(e, t), Y.init(e, t));
      })),
      ($d = V(`ZodPipe`, (e, t) => {
        (zc.init(e, t), Y.init(e, t), (e.in = t.in), (e.out = t.out));
      })),
      (ef = V(`ZodReadonly`, (e, t) => {
        (Bc.init(e, t), Y.init(e, t), (e.unwrap = () => e._zod.def.innerType));
      })),
      (tf = V(`ZodTemplateLiteral`, (e, t) => {
        (Vc.init(e, t), Y.init(e, t));
      })),
      (nf = V(`ZodLazy`, (e, t) => {
        (Uc.init(e, t), Y.init(e, t), (e.unwrap = () => e._zod.def.getter()));
      })),
      (rf = V(`ZodPromise`, (e, t) => {
        (Hc.init(e, t), Y.init(e, t), (e.unwrap = () => e._zod.def.innerType));
      })),
      (af = V(`ZodCustom`, (e, t) => {
        (Wc.init(e, t), Y.init(e, t));
      })),
      (of = (...e) => ro({ Pipe: $d, Boolean: xd, String: $u, Transform: Wd }, ...e)),
      (sf = {
        invalid_type: `invalid_type`,
        too_big: `too_big`,
        too_small: `too_small`,
        invalid_format: `invalid_format`,
        not_multiple_of: `not_multiple_of`,
        unrecognized_keys: `unrecognized_keys`,
        invalid_union: `invalid_union`,
        invalid_key: `invalid_key`,
        invalid_element: `invalid_element`,
        invalid_value: `invalid_value`,
        custom: `custom`,
      }),
      (cf ||= {}),
      (lf = Object.freeze(
        Object.defineProperty(
          { __proto__: null, bigint: Ru, boolean: Lu, date: zu, number: Iu, string: Fu },
          Symbol.toStringTag,
          { value: `Module` }
        )
      )),
      H(Dt()),
      (Q = Object.freeze(
        Object.defineProperty(
          {
            __proto__: null,
            $brand: co,
            $input: Kc,
            $output: Gc,
            NEVER: so,
            TimePrecision: Yc,
            ZodAny: Dd,
            ZodArray: Md,
            ZodBase64: md,
            ZodBase64URL: hd,
            ZodBigInt: Sd,
            ZodBigIntFormat: Cd,
            ZodBoolean: xd,
            ZodCIDRv4: fd,
            ZodCIDRv6: pd,
            ZodCUID: ad,
            ZodCUID2: od,
            ZodCatch: Zd,
            ZodCustom: af,
            ZodCustomStringFormat: vd,
            ZodDate: jd,
            ZodDefault: qd,
            ZodDiscriminatedUnion: Fd,
            ZodE164: gd,
            ZodEmail: ed,
            ZodEmoji: rd,
            ZodEnum: Vd,
            ZodError: Ku,
            ZodFile: Ud,
            get ZodFirstPartyTypeKind() {
              return cf;
            },
            ZodGUID: td,
            ZodIPv4: ud,
            ZodIPv6: dd,
            ZodISODate: Vu,
            ZodISODateTime: Bu,
            ZodISODuration: Uu,
            ZodISOTime: Hu,
            ZodIntersection: Id,
            ZodIssueCode: sf,
            ZodJWT: _d,
            ZodKSUID: ld,
            ZodLazy: nf,
            ZodLiteral: Hd,
            ZodMap: zd,
            ZodNaN: Qd,
            ZodNanoID: id,
            ZodNever: kd,
            ZodNonOptional: Yd,
            ZodNull: Ed,
            ZodNullable: Kd,
            ZodNumber: yd,
            ZodNumberFormat: bd,
            ZodObject: Nd,
            ZodOptional: Gd,
            ZodPipe: $d,
            ZodPrefault: Jd,
            ZodPromise: rf,
            ZodReadonly: ef,
            ZodRealError: qu,
            ZodRecord: Rd,
            ZodSet: Bd,
            ZodString: $u,
            ZodStringFormat: X,
            ZodSuccess: Xd,
            ZodSymbol: wd,
            ZodTemplateLiteral: tf,
            ZodTransform: Wd,
            ZodTuple: Ld,
            ZodType: Y,
            ZodULID: sd,
            ZodURL: nd,
            ZodUUID: Z,
            ZodUndefined: Td,
            ZodUnion: Pd,
            ZodUnknown: Od,
            ZodVoid: Ad,
            ZodXID: cd,
            _ZodString: Qu,
            _default: hu,
            any: Ul,
            array: Jl,
            base64: wl,
            base64url: Tl,
            bigint: Ll,
            boolean: Il,
            catch: yu,
            check: Eu,
            cidrv4: Sl,
            cidrv6: Cl,
            clone: j,
            coerce: lf,
            config: H,
            core: $c,
            cuid: hl,
            cuid2: gl,
            custom: Du,
            date: ql,
            discriminatedUnion: eu,
            e164: El,
            email: ol,
            emoji: pl,
            endsWith: xa,
            enum: su,
            file: uu,
            flattenError: Mr,
            float32: Ml,
            float64: Nl,
            formatError: Nr,
            function: ao,
            getErrorMap: Pu,
            globalRegistry: Jc,
            gt: ia,
            gte: W,
            guid: sl,
            hostname: kl,
            includes: ya,
            instanceof: Au,
            int: jl,
            int32: Pl,
            int64: Rl,
            intersection: tu,
            ipv4: bl,
            ipv6: xl,
            iso: Wu,
            json: ju,
            jwt: Dl,
            keyof: Yl,
            ksuid: yl,
            lazy: wu,
            length: ha,
            literal: lu,
            locales: Ar,
            looseObject: Ql,
            lowercase: _a,
            lt: ra,
            lte: U,
            map: au,
            maxLength: pa,
            maxSize: ua,
            mime: Ca,
            minLength: ma,
            minSize: da,
            multipleOf: la,
            nan: bu,
            nanoid: ml,
            nativeEnum: cu,
            negative: oa,
            never: Gl,
            nonnegative: ca,
            nonoptional: _u,
            nonpositive: sa,
            normalize: Ta,
            null: Hl,
            nullable: pu,
            nullish: mu,
            number: Al,
            object: Xl,
            optional: fu,
            overwrite: wa,
            parse: Ju,
            parseAsync: Yu,
            partialRecord: iu,
            pipe: xu,
            positive: aa,
            prefault: gu,
            preprocess: Mu,
            prettifyError: Ir,
            promise: Tu,
            property: Sa,
            readonly: Su,
            record: ru,
            refine: Ou,
            regex: ga,
            regexes: ls,
            registry: ai,
            safeParse: Xu,
            safeParseAsync: Zu,
            set: ou,
            setErrorMap: Nu,
            size: fa,
            startsWith: ba,
            strictObject: Zl,
            string: al,
            stringFormat: Ol,
            stringbool: of,
            success: vu,
            superRefine: ku,
            symbol: Bl,
            templateLiteral: Cu,
            toJSONSchema: oo,
            toLowerCase: Da,
            toUpperCase: Oa,
            transform: du,
            treeifyError: Pr,
            trim: Ea,
            tuple: nu,
            uint32: Fl,
            uint64: zl,
            ulid: _l,
            undefined: Vl,
            union: $l,
            unknown: Wl,
            uppercase: va,
            url: fl,
            uuid: cl,
            uuidv4: ll,
            uuidv6: ul,
            uuidv7: dl,
            void: Kl,
            xid: vl,
          },
          Symbol.toStringTag,
          { value: `Module` }
        )
      )));
  }))();
}
function df() {
  return (df = e(() => {
    (uf(),
      el(),
      B(),
      jr(),
      At(),
      st(),
      ut(),
      mt(),
      _t(),
      bt(),
      Ct(),
      Et(),
      Pt(),
      Lt(),
      Bt(),
      Ut(),
      Kt(),
      Yt(),
      Qt(),
      tn(),
      an(),
      ln(),
      fn(),
      hn(),
      vn(),
      xn(),
      wn(),
      Dn(),
      An(),
      Nn(),
      In(),
      zn(),
      Hn(),
      Gn(),
      Yn(),
      Qn(),
      tr(),
      ir(),
      sr(),
      dr(),
      mr(),
      _r(),
      br(),
      Cr(),
      Er(),
      kr());
  }))();
}
function ff(e) {
  if (!e || !e.name) return null;
  let t,
    n = e?.defaultValue;
  if (e.type === `string`) {
    if (((t = Q.string()), e?.format))
      switch (e.format) {
        case `email`:
          t = Q.email(`Invalid email format. Example: user@example.com`);
          break;
        case `url`:
          t = Q.url(`Invalid URL format. Example: https://example.com`);
          break;
        case `phone`:
          t = Q.e164(`Invalid phone number format. Example: +1234567890`);
          break;
        case `date`:
          t = Q.iso.date(`Invalid date format. Example: 2023-12-31`);
          break;
        case `time`:
          t = Q.iso.time(`Invalid time format. Example: 14:30 or 14:30:45`);
          break;
        case `datetime`:
          t = Q.iso.datetime(`Invalid datetime format. Example: 2023-12-31T14:30:00Z`);
      }
    ((t = e?.required === !1 ? t.nullish() : t.nullable()), (t = t.default(n ? String(n) : null)));
  } else if (e.type === `number`)
    ((t = Q.coerce.number()),
      (t = e?.required === !1 ? t.nullish() : t.nullable()),
      (t = t.default(n ? Number(n) : null)));
  else if (e.type === `boolean`)
    ((t = Q.coerce.boolean()),
      (t = e?.required === !1 ? t.nullish() : t.nullable()),
      (t = t.default(n ? !!n : null)));
  else return null;
  return (e?.description && (t = t.meta({ description: e.description })), t);
}
function pf(e) {
  let t = e?.hover;
  if (t && (t.fill || t.color))
    return { ...(t.fill ? { background: t.fill } : {}), ...(t.color ? { color: t.color } : {}) };
}
function $(...e) {
  let t = [];
  return (e.forEach((e) => e && t.push(e)), t.join(`, `));
}
var mf, hf, gf, _f, vf, yf, bf, xf, Sf, Cf, wf, Tf, Ef, Df, Of, kf, Af, jf, Mf, Nf;
function Pf() {
  return (Pf = e(() => {
    (n(),
      p(),
      ae(),
      a(),
      ce(),
      df(),
      (mf = Q.object({
        type: Q.enum([`string`, `number`, `boolean`]),
        name: Q.string(),
        displayName: Q.string().nullish(),
        description: Q.string().nullish(),
        defaultValue: Q.union([Q.string(), Q.number(), Q.boolean()]).nullish(),
        format: Q.enum([`password`, `email`, `url`, `phone`, `date`, `time`, `datetime`]).nullish(),
        required: Q.boolean(),
        overridable: Q.boolean().default(!0),
        render: Q.boolean().default(!0),
        hidden: Q.boolean().default(!1),
        placeholder: Q.string().optional(),
      })),
      (hf = mf.extend({ input: Q.boolean() })),
      (gf = (e) => Q.array(hf).safeParse(e)),
      (_f = () => m !== void 0),
      (vf = (e) => {
        if (!_f) return null;
        let t = new URLSearchParams(m.location.search);
        if (t.has(e)) return t.get(e);
        let n = new URLSearchParams(m.location.hash.substring(1));
        return n.has(e) ? n.get(e) : null;
      }),
      (yf = `v2`),
      (bf = _(
        function ({
          label: e,
          input: t,
          button: n,
          link: r,
          gap: i,
          autoFocus: a = !1,
          style: c,
          isInitializing: f = !1,
          isDisabled: p = !1,
          fields: ee,
          defaultValues: m,
          onSuccess: re,
          onError: ie,
          onSubmit: ae,
          onInputChange: g,
          submitAddon: oe,
          secondaryButton: _,
          secondaryButtonAction: se,
          messages: v,
          preview: ce,
        }) {
          let [ue, y] = o(null),
            [fe, pe] = o(null),
            [b, me] = o(!1),
            [ge, _e] = o(null),
            {
              padding: ve,
              borderRadius: x,
              borderObject: ye,
              focusObject: be,
              shadowObject: xe,
              height: Se,
              fixedHeight: Ce,
            } = t,
            { padding: we, borderRadius: Te, borderObject: Ee, shadowObject: De } = e,
            { borderObject: Oe, buttonShadow: ke, buttonPadding: S } = n,
            C = we,
            w = ve,
            Ae = S,
            je = he(),
            Me = async (e, t) => {
              if ((me(!1), y(null), _e(null), re)) re(e);
              else if (r) {
                let [e, t] = r.split(`#`),
                  { routeId: n, pathVariables: i } = le(je.routes, e);
                n && (je.navigate(n, t, i), await new Promise((e) => setTimeout(e, 500)));
              } else t && pe(t);
            },
            [T, E] = o({}),
            D = l((e) => {
              E((t) => ({ ...t, [e]: !t[e] }));
            }, []);
          te(() => {
            E({});
          }, [ee]);
          let Ne = s(null);
          te(() => {
            if (!a || f || p || de.current() !== de.preview) return;
            let e = Ne.current?.querySelectorAll(
              `input:not([type=hidden]):not([type=submit]):not([disabled]), textarea, select`
            );
            Array.from(e ?? [])
              .find((e) => e.offsetParent !== null)
              ?.focus({ preventScroll: !0 });
          }, [a, f, p]);
          let Pe = (e) => ge === e,
            Fe = l((e) => {
              _e(e.target.name);
            }, []),
            Ie = l((e) => {
              (_e(null), y(null), pe(null));
            }, []),
            Le = de.current(),
            O = Le === de.canvas || Le === de.export ? ce : void 0,
            k = b || O === `loading`,
            Re = O === `error` ? Tf : ue,
            A = O === `success` ? Ef : fe,
            j = !O && { scale: 0, opacity: 0, height: 0 };
          function M() {
            return !k && Re;
          }
          function ze() {
            return !k && A;
          }
          let N = (e, t, n) => ({
              ...e,
              ...v?.font,
              padding: v?.padding ?? e.padding,
              backgroundColor: t ?? e.backgroundColor,
              color: n ?? e.color,
              borderRadius: !v?.borderRadius || v.borderRadius === `0px` ? x : v.borderRadius,
            }),
            Be = l(
              async (e) => {
                if ((e.preventDefault(), b)) return;
                (me(!0), y(null), pe(null));
                let t = new FormData(e.target),
                  n = Object.fromEntries(t.entries());
                for (let e of ee) {
                  let t = n[e.name];
                  if (e.required === !0 && !t)
                    return (y(`${e.displayName} is required.`), Ve.start(`error`), me(!1), !1);
                  let r = ff(e);
                  if (r) {
                    let e = r.safeParse(t);
                    if (!e.success && e.error) {
                      let t = Q.prettifyError(e.error);
                      return (y(t), Ve.start(`error`), me(!1), !1);
                    }
                  }
                }
                if (typeof ae == `function`)
                  try {
                    let { ok: t, message: r } = await ae(n);
                    if (!t) return (me(!1), y(r), Ve.start(`error`), ie && ie(), !1);
                    (await Me(n, r), e.target.reset(), E({}));
                  } catch (e) {
                    (console.error(`Error during onSubmit:`, e), ie && ie());
                  } finally {
                    me(!1);
                  }
                else me(!1);
              },
              [ae, b, ee]
            ),
            Ve = ne(),
            He = t.focusObject ? `inset 0 0 0 ${be.focusWidthFrom}px ${be.focusColor}` : null,
            Ue = t.focusObject ? `inset 0 0 0 ${be.focusWidthTo}px ${be.focusColor}` : null,
            P = xe || null,
            F = t.borderObject ? `inset 0 0 0 ${ye.borderWidth}px ${ye.borderColor}` : null,
            We = De || null,
            I = e.borderObject ? `inset 0 0 0 ${Ee.borderWidth}px ${Ee.borderColor}` : null,
            L = ke || null,
            Ge = Oe ? `inset 0 0 0 ${Oe.borderWidth}px ${Oe.borderColor}` : null,
            R = _?.buttonShadow || null,
            Ke = _?.borderObject
              ? `inset 0 0 0 ${_.borderObject.borderWidth}px ${_.borderObject.borderColor}`
              : null,
            qe = { default: { x: 0 }, error: { x: [0, -4, 4, 0], transition: { duration: 0.2 } } },
            z = { default: { boxShadow: $(He, P, F) }, focused: { boxShadow: $(Ue, P, F) } },
            Je = (e) => (e ? /*#__PURE__*/ d(`span`, { children: `*` }) : null),
            Ye = (n, r) => (
              n.hidden === !0 &&
                n.required === !0 &&
                console.error(
                  `FramerAuth -- Incorrect setup for ${n.displayName}: A required field cannot be hidden.`
                ),
              /*#__PURE__*/ u(
                `div`,
                {
                  style: { display: n.hidden === !0 ? `none` : `flex`, flexDirection: `column` },
                  children: [
                    e.display &&
                      /*#__PURE__*/ u(`label`, {
                        htmlFor: n.name,
                        style: {
                          padding: C,
                          marginBottom: `0.25rem`,
                          borderRadius: Te,
                          fontSize: 16,
                          ...e.font,
                          background: e.fill,
                          color: e.color,
                          boxShadow: $(We, I),
                        },
                        children: [n.displayName, e.displayAsterix && Je(n.required)],
                      }),
                    n.description &&
                      /*#__PURE__*/ d(`div`, {
                        style: {
                          fontSize: 14,
                          color: e.color,
                          opacity: 0.7,
                          marginBottom: `0.25rem`,
                          ...e.font,
                        },
                        children: n.description,
                      }),
                    /*#__PURE__*/ d(h.input, {
                      type: n.type,
                      name: n.name,
                      placeholder: n.placeholder,
                      defaultValue: m?.[n.name],
                      className: `${yf} framer-custom-input`,
                      onFocus: Fe,
                      onBlur: Ie,
                      onChange: g
                        ? (e) => g({ name: n.name, type: n.type, value: e.target.value })
                        : void 0,
                      autoComplete: `off`,
                      autoCapitalize: `off`,
                      autoCorrect: `off`,
                      spellCheck: `false`,
                      style: {
                        ...Af,
                        padding: w,
                        borderRadius: x,
                        fontSize: 16,
                        ...t.font,
                        background: t.fill,
                        height: Se ? `auto` : Ce,
                        color: p ? t.placeholderColor : t.color,
                        opacity: p ? 0.8 : 1,
                        boxShadow: $(He, P, F),
                      },
                      variants: z,
                      initial: !1,
                      animate: Pe(n.name) ? `focused` : `default`,
                      transition: { duration: 0.3 },
                      disabled: p,
                    }),
                  ],
                },
                r
              )
            ),
            Xe = (n, r) => {
              n.hidden === !0 &&
                n.required === !0 &&
                console.error(
                  `FramerAuth -- Incorrect setup for ${n.displayName}: A required field cannot be hidden.`
                );
              let i = T[n.name] || !1;
              return /*#__PURE__*/ u(
                `div`,
                {
                  style: { display: n.hidden === !0 ? `none` : `flex`, flexDirection: `column` },
                  children: [
                    e.display &&
                      /*#__PURE__*/ u(`label`, {
                        htmlFor: n.name,
                        style: {
                          padding: C,
                          marginBottom: `0.25rem`,
                          borderRadius: Te,
                          fontSize: 16,
                          ...e.font,
                          background: e.fill,
                          color: e.color,
                          boxShadow: $(We, I),
                        },
                        children: [n.displayName, e.displayAsterix && Je(n.required)],
                      }),
                    n.description &&
                      /*#__PURE__*/ d(`div`, {
                        style: {
                          fontSize: 14,
                          color: e.color,
                          opacity: 0.7,
                          marginBottom: `0.25rem`,
                          ...e.font,
                        },
                        children: n.description,
                      }),
                    /*#__PURE__*/ u(`div`, {
                      style: {
                        position: `relative`,
                        display: `flex`,
                        flexDirection: `row`,
                        justifyContent: `space-between`,
                      },
                      children: [
                        /*#__PURE__*/ d(h.input, {
                          type: i ? `text` : `password`,
                          name: n.name,
                          placeholder: n.placeholder,
                          defaultValue: m?.[n.name],
                          className: `${yf} framer-custom-input`,
                          onFocus: Fe,
                          onBlur: Ie,
                          onChange: g
                            ? (e) => g({ name: n.name, type: n.type, value: e.target.value })
                            : void 0,
                          autoComplete: `off`,
                          autoCapitalize: `off`,
                          autoCorrect: `off`,
                          spellCheck: `false`,
                          style: {
                            ...Af,
                            padding: w,
                            borderRadius: x,
                            fontSize: 16,
                            ...t.font,
                            background: t.fill,
                            height: Se ? `auto` : Ce,
                            color: p ? t.placeholderColor : t.color,
                            opacity: p ? 0.8 : 1,
                            boxShadow: $(He, P, F),
                          },
                          variants: z,
                          initial: !1,
                          animate: Pe(n.name) ? `focused` : `default`,
                          transition: { duration: 0.3 },
                          disabled: p,
                        }),
                        t.icon?.showPasswordVisibilityIcon === !0 &&
                          /*#__PURE__*/ d(`button`, {
                            type: `button`,
                            tabIndex: 999,
                            onClick: () => D(n.name),
                            style: {
                              position: `absolute`,
                              right: 0,
                              top: 0,
                              bottom: 0,
                              display: `flex`,
                              alignItems: `center`,
                              padding: t.padding,
                              background: `transparent`,
                              border: `none`,
                              color: t.icon.color || t.color,
                              cursor: `pointer`,
                            },
                            children: i
                              ? /*#__PURE__*/ d(`svg`, {
                                  xmlns: `http://www.w3.org/2000/svg`,
                                  width: `24`,
                                  height: `24`,
                                  fill: `currentColor`,
                                  viewBox: `0 0 256 256`,
                                  children: /*#__PURE__*/ d(`path`, {
                                    d: `M96.68,57.87a4,4,0,0,1,2.08-6.6A130.13,130.13,0,0,1,128,48c34.88,0,66.57,13.26,91.66,38.35,18.83,18.83,27.3,37.62,27.65,38.41a8,8,0,0,1,0,6.5c-.35.79-8.82,19.57-27.65,38.4q-4.28,4.26-8.79,8.07a4,4,0,0,1-5.55-.36ZM213.92,210.62a8,8,0,1,1-11.84,10.76L180,197.13A127.21,127.21,0,0,1,128,208c-34.88,0-66.57-13.26-91.66-38.34C17.51,150.83,9,132.05,8.69,131.26a8,8,0,0,1,0-6.5C9,124,17.51,105.18,36.34,86.35a135,135,0,0,1,25-19.78L42.08,45.38A8,8,0,1,1,53.92,34.62Zm-65.49-48.25-52.69-58a40,40,0,0,0,52.69,58Z`,
                                  }),
                                })
                              : /*#__PURE__*/ d(`svg`, {
                                  xmlns: `http://www.w3.org/2000/svg`,
                                  width: `24`,
                                  height: `24`,
                                  fill: `currentColor`,
                                  viewBox: `0 0 256 256`,
                                  children: /*#__PURE__*/ d(`path`, {
                                    d: `M247.31,124.76c-.35-.79-8.82-19.58-27.65-38.41C194.57,61.26,162.88,48,128,48S61.43,61.26,36.34,86.35C17.51,105.18,9,124,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208s66.57-13.26,91.66-38.34c18.83-18.83,27.3-37.61,27.65-38.4A8,8,0,0,0,247.31,124.76ZM128,168a40,40,0,1,1,40-40A40,40,0,0,1,128,168Z`,
                                  }),
                                }),
                          }),
                      ],
                    }),
                  ],
                },
                r
              );
            },
            Ze = (t, n) => (
              t.hidden === !0 &&
                t.required === !0 &&
                console.error(
                  `FramerAuth -- Incorrect setup for ${t.displayName}: A required field cannot be hidden.`
                ),
              /*#__PURE__*/ d(
                `div`,
                {
                  style: { display: t.hidden === !0 ? `none` : `inherit` },
                  children: /*#__PURE__*/ u(`label`, {
                    style: {
                      display: `flex`,
                      alignItems: `center`,
                      fontSize: 16,
                      ...e.font,
                      background: e.fill,
                      color: e.color,
                    },
                    children: [
                      /*#__PURE__*/ d(h.input, {
                        name: t.name,
                        type: `checkbox`,
                        required: t.required,
                        defaultChecked: m?.[t.name],
                        disabled: p,
                        onChange: g
                          ? (e) => g({ name: t.name, type: t.type, value: e.target.checked })
                          : void 0,
                        style: { margin: `0px 8px 0px 4px`, opacity: p ? 0.8 : 1 },
                      }),
                      t.displayName,
                    ],
                  }),
                },
                n
              )
            ),
            Qe = (n, r) => (
              n.hidden === !0 &&
                n.required === !0 &&
                console.error(
                  `FramerAuth -- Incorrect setup for ${n.displayName}: A required field cannot be hidden.`
                ),
              /*#__PURE__*/ u(
                `div`,
                {
                  style: { display: n.hidden === !0 ? `none` : `flex`, flexDirection: `column` },
                  children: [
                    e.display &&
                      /*#__PURE__*/ u(`label`, {
                        htmlFor: n.name,
                        style: {
                          padding: C,
                          marginBottom: `0.25rem`,
                          borderRadius: Te,
                          fontSize: 16,
                          ...e.font,
                          background: e.fill,
                          color: e.color,
                          boxShadow: $(We, I),
                        },
                        children: [n.displayName, e.displayAsterix && Je(n.required)],
                      }),
                    n.description &&
                      /*#__PURE__*/ d(`div`, {
                        style: {
                          fontSize: 14,
                          color: e.color,
                          opacity: 0.7,
                          marginBottom: `0.25rem`,
                          ...e.font,
                        },
                        children: n.description,
                      }),
                    /*#__PURE__*/ d(h.input, {
                      type: `date`,
                      name: n.name,
                      placeholder: n.placeholder,
                      defaultValue: m?.[n.name],
                      className: `${yf} framer-custom-input`,
                      onFocus: Fe,
                      onBlur: Ie,
                      onChange: g
                        ? (e) => {
                            g({ name: n.name, type: `date`, value: e.target.value });
                          }
                        : void 0,
                      autoComplete: `off`,
                      style: {
                        ...Af,
                        padding: w,
                        borderRadius: x,
                        fontSize: 16,
                        ...t.font,
                        background: t.fill,
                        height: Se ? `auto` : Ce,
                        color: p ? t.placeholderColor : t.color,
                        opacity: p ? 0.8 : 1,
                        boxShadow: $(He, P, F),
                      },
                      variants: z,
                      initial: !1,
                      animate: Pe(n.name) ? `focused` : `default`,
                      transition: { duration: 0.3 },
                      disabled: p,
                    }),
                  ],
                },
                r
              )
            ),
            $e = (n, r) => (
              n.hidden === !0 &&
                n.required === !0 &&
                console.error(
                  `FramerAuth -- Incorrect setup for ${n.displayName}: A required field cannot be hidden.`
                ),
              /*#__PURE__*/ u(
                `div`,
                {
                  style: { display: n.hidden === !0 ? `none` : `flex`, flexDirection: `column` },
                  children: [
                    e.display &&
                      /*#__PURE__*/ u(`label`, {
                        htmlFor: n.name,
                        style: {
                          padding: C,
                          marginBottom: `0.25rem`,
                          borderRadius: Te,
                          fontSize: 16,
                          ...e.font,
                          background: e.fill,
                          color: e.color,
                          boxShadow: $(We, I),
                        },
                        children: [n.displayName, e.displayAsterix && Je(n.required)],
                      }),
                    n.description &&
                      /*#__PURE__*/ d(`div`, {
                        style: {
                          fontSize: 14,
                          color: e.color,
                          opacity: 0.7,
                          marginBottom: `0.25rem`,
                          ...e.font,
                        },
                        children: n.description,
                      }),
                    /*#__PURE__*/ d(h.input, {
                      type: `time`,
                      name: n.name,
                      placeholder: n.placeholder,
                      defaultValue: m?.[n.name],
                      className: `${yf} framer-custom-input`,
                      onFocus: Fe,
                      onBlur: Ie,
                      onChange: g
                        ? (e) => {
                            g({ name: n.name, type: `time`, value: e.target.value });
                          }
                        : void 0,
                      autoComplete: `off`,
                      style: {
                        ...Af,
                        padding: w,
                        borderRadius: x,
                        fontSize: 16,
                        ...t.font,
                        background: t.fill,
                        height: Se ? `auto` : Ce,
                        color: p ? t.placeholderColor : t.color,
                        opacity: p ? 0.8 : 1,
                        boxShadow: $(He, P, F),
                      },
                      variants: z,
                      initial: !1,
                      animate: Pe(n.name) ? `focused` : `default`,
                      transition: { duration: 0.3 },
                      disabled: p,
                    }),
                  ],
                },
                r
              )
            ),
            et = (n, r) => (
              n.hidden === !0 &&
                n.required === !0 &&
                console.error(
                  `FramerAuth -- Incorrect setup for ${n.displayName}: A required field cannot be hidden.`
                ),
              /*#__PURE__*/ u(
                `div`,
                {
                  style: { display: n.hidden === !0 ? `none` : `flex`, flexDirection: `column` },
                  children: [
                    e.display &&
                      /*#__PURE__*/ u(`label`, {
                        htmlFor: n.name,
                        style: {
                          padding: C,
                          marginBottom: `0.25rem`,
                          borderRadius: Te,
                          fontSize: 16,
                          ...e.font,
                          background: e.fill,
                          color: e.color,
                          boxShadow: $(We, I),
                        },
                        children: [n.displayName, e.displayAsterix && Je(n.required)],
                      }),
                    n.description &&
                      /*#__PURE__*/ d(`div`, {
                        style: {
                          fontSize: 14,
                          color: e.color,
                          opacity: 0.7,
                          marginBottom: `0.25rem`,
                          ...e.font,
                        },
                        children: n.description,
                      }),
                    /*#__PURE__*/ d(h.input, {
                      type: `datetime-local`,
                      name: n.name,
                      placeholder: n.placeholder,
                      defaultValue: m?.[n.name],
                      className: `${yf} framer-custom-input`,
                      onFocus: Fe,
                      onBlur: Ie,
                      onChange: g
                        ? (e) => {
                            g({ name: n.name, type: `datetime-local`, value: e.target.value });
                          }
                        : void 0,
                      autoComplete: `off`,
                      style: {
                        ...Af,
                        padding: w,
                        borderRadius: x,
                        fontSize: 16,
                        ...t.font,
                        background: t.fill,
                        height: Se ? `auto` : Ce,
                        color: p ? t.placeholderColor : t.color,
                        opacity: p ? 0.8 : 1,
                        boxShadow: $(He, P, F),
                      },
                      variants: z,
                      initial: !1,
                      animate: Pe(n.name) ? `focused` : `default`,
                      transition: { duration: 0.3 },
                      disabled: p,
                    }),
                  ],
                },
                r
              )
            ),
            tt = ee?.map((e) =>
              e.type === `boolean`
                ? Ze(e, e.name)
                : e.type === `string` && e.format === `password` && !p
                  ? Xe(e, e.name)
                  : e.type === `string` && e.format === `date` && !p
                    ? Qe(e, e.name)
                    : e.type === `string` && e.format === `time` && !p
                      ? $e(e, e.name)
                      : e.type === `string` && e.format === `datetime` && !p
                        ? et(e, e.name)
                        : Ye(e, e.name)
            );
          return /*#__PURE__*/ u(h.div, {
            style: { ...c, ...jf, "--framer-custom-placeholder-color": t.placeholderColor },
            variants: qe,
            animate: Ve,
            children: [
              f &&
                /*#__PURE__*/ d(`div`, {
                  style: {
                    width: `100%`,
                    display: `flex`,
                    justifyContent: `center`,
                    alignItems: `center`,
                    paddingTop: `2rem`,
                    paddingBottom: `2rem`,
                  },
                  children: /*#__PURE__*/ d(xf, { shouldAppear: !0, padding: ve, color: t.color }),
                }),
              !f &&
                /*#__PURE__*/ u(`form`, {
                  ref: Ne,
                  style: {
                    width: `100%`,
                    height: `auto`,
                    display: `flex`,
                    position: `relative`,
                    flexDirection: `column`,
                    color: n.color,
                    gap: i,
                  },
                  onSubmit: Be,
                  method: `POST`,
                  children: [
                    tt,
                    oe,
                    se &&
                      !p &&
                      /*#__PURE__*/ d(h.button, {
                        type: `button`,
                        onClick: se.onClick,
                        style: {
                          WebkitAppearance: `none`,
                          appearance: `none`,
                          width: `100%`,
                          height: `auto`,
                          outline: `none`,
                          border: `none`,
                          cursor: `pointer`,
                          padding: _?.buttonPadding,
                          borderRadius:
                            _?.borderRadius === void 0 || _?.borderRadius === null
                              ? x
                              : _.borderRadius,
                          fontSize: 16,
                          ..._?.buttonFont,
                          background: _?.fill,
                          color: _?.color,
                          boxShadow: $(R, Ke),
                        },
                        whileHover: pf(_),
                        transition: Cf,
                        children: se.active
                          ? _?.cancelLabel || `Cancel`
                          : _?.label || `Change Password`,
                      }),
                    !n.shouldAppear &&
                      k &&
                      /*#__PURE__*/ d(xf, {
                        shouldAppear: n.shouldAppear,
                        padding: ve,
                        color: t.color,
                        skipEntrance: !!O,
                      }),
                    /*#__PURE__*/ u(`div`, {
                      children: [
                        n.shouldAppear &&
                          !p &&
                          /*#__PURE__*/ d(`div`, {
                            style: {
                              display: n.align === `stretch` ? `block` : `flex`,
                              justifyContent:
                                n.align === `center`
                                  ? `center`
                                  : n.align === `start`
                                    ? `flex-start`
                                    : `flex-end`,
                              position: `relative`,
                            },
                            children: /*#__PURE__*/ u(`div`, {
                              style: {
                                position: `relative`,
                                display: n.align === `stretch` ? `block` : `inline-flex`,
                              },
                              children: [
                                /*#__PURE__*/ d(h.input, {
                                  type: `submit`,
                                  value: n.label,
                                  style: {
                                    ...Af,
                                    width: n.align === `stretch` ? `100%` : `auto`,
                                    height: Se ? `100%` : Ce,
                                    cursor: `pointer`,
                                    padding: Ae,
                                    borderRadius:
                                      n.borderRadius === void 0 || n.borderRadius === null
                                        ? x
                                        : n.borderRadius,
                                    fontSize: 16,
                                    ...n.buttonFont,
                                    background: n.fill,
                                    color: k ? `transparent` : n.color,
                                    zIndex: 1,
                                    boxShadow: $(L, Ge),
                                  },
                                  whileHover: b ? void 0 : pf(n),
                                  transition: Cf,
                                }),
                                k &&
                                  /*#__PURE__*/ d(`div`, {
                                    style: {
                                      borderRadius: x,
                                      position: `absolute`,
                                      display: `flex`,
                                      justifyContent: `center`,
                                      alignItems: `center`,
                                      width: n.align === `stretch` ? `100%` : `auto`,
                                      height: `100%`,
                                      inset: 0,
                                      zIndex: 2,
                                      color: n.color,
                                    },
                                    children: /*#__PURE__*/ d(xf, {
                                      color: n.color,
                                      skipEntrance: !!O,
                                    }),
                                  }),
                              ],
                            }),
                          }),
                        /*#__PURE__*/ d(h.div, {
                          animate: { scale: +!!ze(), opacity: +!!ze(), height: ze() ? `auto` : 0 },
                          initial: j,
                          transition: { duration: 0.5 },
                          children: /*#__PURE__*/ d(`div`, {
                            style: { paddingTop: i },
                            children: /*#__PURE__*/ d(`div`, {
                              style: N(Nf, v?.successFill, v?.successColor),
                              children: A,
                            }),
                          }),
                        }),
                        /*#__PURE__*/ d(h.div, {
                          animate: { scale: +!!M(), opacity: +!!M(), height: M() ? `auto` : 0 },
                          initial: j,
                          transition: { duration: 0.5 },
                          children: /*#__PURE__*/ d(`div`, {
                            style: { paddingTop: i },
                            children: /*#__PURE__*/ d(`div`, {
                              style: N(Mf, v?.errorFill, v?.errorColor),
                              children: Re,
                            }),
                          }),
                        }),
                      ],
                    }),
                  ],
                }),
            ],
          });
        },
        [
          `.${yf}.framer-custom-input::placeholder { color: var(--framer-custom-placeholder-color) !important; }`,
        ]
      )),
      (xf = (e) => {
        let t = e.shouldAppear
          ? {}
          : {
              position: `absolute`,
              top: `calc(50% - 8px)`,
              right: e.padding?.split(` `).length === 1 ? e.padding : e.padding?.split(` `)[1],
            };
        return /*#__PURE__*/ d(h.div, {
          style: { height: 16, width: 16, ...t },
          initial: { rotate: 0 },
          animate: { rotate: 360 },
          transition: { duration: 1, repeat: 1 / 0 },
          children: /*#__PURE__*/ d(h.div, {
            initial: !e.skipEntrance && { scale: 0 },
            animate: { scale: 1 },
            children: /*#__PURE__*/ u(`svg`, {
              xmlns: `http://www.w3.org/2000/svg`,
              width: `16`,
              height: `16`,
              style: { fill: `currentColor`, color: e.color },
              children: [
                /*#__PURE__*/ d(`path`, {
                  d: `M 8 0 C 3.582 0 0 3.582 0 8 C 0 12.419 3.582 16 8 16 C 12.418 16 16 12.419 16 8 C 15.999 3.582 12.418 0 8 0 Z M 8 14 C 4.687 14 2 11.314 2 8 C 2 4.687 4.687 2 8 2 C 11.314 2 14 4.687 14 8 C 14 11.314 11.314 14 8 14 Z`,
                  fill: `currentColor`,
                  opacity: `0.2`,
                }),
                /*#__PURE__*/ d(`path`, {
                  d: `M 8 0 C 12.418 0 15.999 3.582 16 8 C 16 8 16 9 15 9 C 14 9 14 8 14 8 C 14 4.687 11.314 2 8 2 C 4.687 2 2 4.687 2 8 C 2 8 2 9 1 9 C 0 9 0 8 0 8 C 0 3.582 3.582 0 8 0 Z`,
                  fill: `currentColor`,
                }),
              ],
            }),
          }),
        });
      }),
      (Sf = {
        type: b.Object,
        title: `Hover`,
        optional: !0,
        controls: {
          fill: { title: `Fill`, type: b.Color, optional: !0 },
          color: { title: `Text`, type: b.Color, optional: !0 },
        },
      }),
      (Cf = { duration: 0.2, ease: `easeOut` }),
      (wf = {
        label: {
          title: `Label`,
          type: b.Object,
          controls: {
            display: { type: b.Boolean, title: `Show`, defaultValue: !0 },
            font: { type: b.Font, title: `Font`, controls: `extended` },
            displayAsterix: { title: `Asterix`, type: b.Boolean, defaultValue: !1 },
            fill: { title: `Fill`, type: b.Color, defaultValue: `transparent` },
            color: { title: `Text`, type: b.Color, defaultValue: `#000` },
            padding: { title: `Padding`, type: b.Padding },
            borderRadius: { title: `Radius`, type: b.BorderRadius },
            shadowObject: { type: b.BoxShadow, title: `Shadow`, optional: !0 },
          },
        },
        input: {
          title: `Input`,
          type: b.Object,
          controls: {
            font: { type: b.Font, title: `Font`, controls: `extended` },
            placeholderColor: {
              title: `Placeholder`,
              type: b.Color,
              defaultValue: `rgba(0, 0, 0, 0.3)`,
            },
            fill: { title: `Fill`, type: b.Color, defaultValue: `#EBEBEB` },
            color: { title: `Text`, type: b.Color, defaultValue: `#000` },
            height: {
              title: `Height`,
              type: b.Boolean,
              enabledTitle: `Auto`,
              disabledTitle: `Fixed`,
            },
            fixedHeight: {
              title: ` `,
              type: b.Number,
              displayStepper: !0,
              min: 0,
              defaultValue: 50,
              hidden: (e) => e.height,
            },
            padding: { title: `Padding`, type: b.Padding, defaultValue: `15px` },
            borderRadius: { title: `Radius`, type: b.BorderRadius, defaultValue: `8px` },
            focusObject: {
              type: b.Object,
              title: `Focus`,
              optional: !0,
              controls: {
                focusWidthFrom: {
                  title: `From`,
                  type: b.Number,
                  displayStepper: !0,
                  defaultValue: 0,
                },
                focusWidthTo: { title: `To`, type: b.Number, displayStepper: !0, defaultValue: 2 },
                focusColor: { title: `Color`, type: b.Color, defaultValue: `#09F` },
              },
            },
            borderObject: {
              type: b.Object,
              title: `Border`,
              optional: !0,
              controls: {
                borderWidth: {
                  title: `Width`,
                  type: b.Number,
                  displayStepper: !0,
                  defaultValue: 1,
                },
                borderColor: {
                  title: `Color`,
                  type: b.Color,
                  defaultValue: `rgba(200,200,200,0.5)`,
                },
              },
            },
            shadowObject: { type: b.BoxShadow, title: `Shadow`, optional: !0 },
          },
        },
        button: {
          title: `Button`,
          type: b.Object,
          controls: {
            shouldAppear: { title: `Show`, type: b.Boolean, defaultValue: !0 },
            align: {
              title: `Align`,
              type: b.Enum,
              options: [`start`, `center`, `end`, `stretch`],
              optionTitles: [`Start`, `Center`, `End`, `Stretch`],
              defaultValue: `stretch`,
            },
            label: { title: `Label`, type: b.String, defaultValue: `Save Changes` },
            buttonFont: { type: b.Font, title: `Font`, controls: `extended` },
            fill: { title: `Fill`, type: b.Color, defaultValue: `#333` },
            color: { title: `Text`, type: b.Color, defaultValue: `#FFF` },
            buttonPadding: { title: `Padding`, type: b.Padding, defaultValue: `15px` },
            borderRadius: { title: `Radius`, type: b.BorderRadius, defaultValue: `8px` },
            borderObject: {
              type: b.Border,
              title: `Border`,
              optional: !0,
              defaultValue: {
                borderWidth: 1,
                borderStyle: `solid`,
                borderColor: `rgba(200,200,200,0.5)`,
              },
            },
            buttonShadow: { type: b.BoxShadow, title: `Shadow`, optional: !0 },
            hover: Sf,
          },
        },
        link: { title: `Link`, type: b.String, defaultValue: `` },
        autoFocus: { title: `Auto Focus`, type: b.Boolean, defaultValue: !1 },
        gap: { title: `Gap`, type: b.Number, displayStepper: !0, min: 0, defaultValue: 10 },
        onSuccess: { title: `Success`, type: b.EventHandler },
        onError: { title: `Error`, type: b.EventHandler },
      }),
      (Tf = `Something went wrong. Please try again.`),
      (Ef = `Success! You're all set.`),
      (Df = {
        messages: {
          title: `Messages`,
          type: b.Object,
          controls: {
            font: { type: b.Font, title: `Font`, controls: `extended` },
            errorFill: { title: `Error Fill`, type: b.Color, defaultValue: `#FFE0DD` },
            errorColor: { title: `Error Text`, type: b.Color, defaultValue: `#B42318` },
            successFill: { title: `Success Fill`, type: b.Color, defaultValue: `#E2F7E7` },
            successColor: { title: `Success Text`, type: b.Color, defaultValue: `#117033` },
            padding: { title: `Padding`, type: b.Padding, defaultValue: `16px` },
            borderRadius: { title: `Radius`, type: b.BorderRadius },
          },
        },
        preview: {
          title: `Preview`,
          type: b.Enum,
          options: [`default`, `loading`, `error`, `success`],
          optionTitles: [`Default`, `Loading`, `Error`, `Success`],
          defaultValue: `default`,
        },
      }),
      (Of = {
        title: `Secondary`,
        type: b.Object,
        controls: {
          label: { title: `Label`, type: b.String, defaultValue: `Change Password` },
          cancelLabel: { title: `Cancel`, type: b.String, defaultValue: `Cancel` },
          buttonFont: { type: b.Font, title: `Font`, controls: `extended` },
          fill: { title: `Fill`, type: b.Color, defaultValue: `#FFF` },
          color: { title: `Text`, type: b.Color, defaultValue: `#333` },
          buttonPadding: { title: `Padding`, type: b.Padding, defaultValue: `15px` },
          borderRadius: { title: `Radius`, type: b.BorderRadius, defaultValue: `8px` },
          borderObject: {
            type: b.Border,
            title: `Border`,
            optional: !0,
            defaultValue: {
              borderWidth: 1,
              borderStyle: `solid`,
              borderColor: `rgba(200,200,200,0.5)`,
            },
          },
          buttonShadow: { type: b.BoxShadow, title: `Shadow`, optional: !0 },
          hover: Sf,
        },
      }),
      (kf = {}),
      g(bf, { ...wf, ...kf, ...Df }),
      (Af = {
        WebkitAppearance: `none`,
        appearance: `none`,
        width: `100%`,
        height: `auto`,
        outline: `none`,
        border: `none`,
      }),
      (jf = {
        position: `relative`,
        width: `100%`,
        height: `100%`,
        display: `flex`,
        justifyContent: `center`,
        alignItems: `center`,
      }),
      (Mf = { padding: `1rem`, color: `#B42318`, fontSize: `16px`, backgroundColor: `#FFE0DD` }),
      (Nf = { padding: `1rem`, color: `#117033`, fontSize: `16px`, backgroundColor: `#E2F7E7` }));
  }))();
}
function Ff(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var If, Lf, Rf, zf, Bf, Vf, Hf, Uf, Wf, Gf, Kf;
function qf() {
  return (qf = e(() => {
    (p(),
      ce(),
      ae(),
      a(),
      ve(),
      be(),
      (If = { dZXuBqW1x: { hover: !0 } }),
      (Lf = `framer-RR8tD`),
      (Rf = { dZXuBqW1x: `framer-v-1wplrx1` }),
      (zf = { damping: 60, delay: 0, mass: 1, stiffness: 500, type: `spring` }),
      (Bf = ({ value: e, children: t }) => {
        let n = c(re),
          i = e ?? n.transition,
          a = r(() => ({ ...n, transition: i }), [JSON.stringify(i)]);
        return /*#__PURE__*/ d(re.Provider, { value: a, children: t });
      }),
      (Vf = h.create(t)),
      (Hf = ({ height: e, id: t, width: n, ...r }) => ({ ...r })),
      (Uf = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (Wf = /*#__PURE__*/ f(function (e, n) {
        let r = s(null),
          i = n ?? r,
          a = ee(),
          { activeLocale: o, setLocale: c } = ge();
        fe();
        let { style: l, className: f, layoutId: p, variant: te, ...m } = Hf(e),
          {
            baseVariant: ne,
            classNames: re,
            clearLoadingGesture: ae,
            gestureHandlers: g,
            gestureVariant: _,
            isLoading: ce,
            setGestureState: le,
            setVariant: de,
            variants: y,
          } = v({
            defaultVariant: `dZXuBqW1x`,
            enabledGestures: If,
            ref: i,
            variant: te,
            variantClassNames: Rf,
          }),
          pe = Uf(e, y),
          b = ue(Lf, Ce, x);
        return /*#__PURE__*/ d(ie, {
          id: p ?? a,
          children: /*#__PURE__*/ d(Vf, {
            animate: y,
            initial: !1,
            children: /*#__PURE__*/ d(Bf, {
              value: zf,
              children: /*#__PURE__*/ d(h.div, {
                ...m,
                ...g,
                className: ue(b, `framer-1wplrx1`, f, re),
                "data-framer-name": `Variant 1`,
                layoutDependency: pe,
                layoutId: `dZXuBqW1x`,
                ref: i,
                style: { ...l },
                ...Ff({ "dZXuBqW1x-hover": { "data-framer-name": void 0 } }, ne, _),
                children: /*#__PURE__*/ d(me, {
                  href: `https://dub.frameauth.com/hello`,
                  motionChild: !0,
                  nodeId: `RJfJTQFtq`,
                  openInNewTab: !0,
                  scopeId: `sF4YYZ5IK`,
                  children: /*#__PURE__*/ u(h.a, {
                    className: `framer-tjkri2 framer-1ppls3d`,
                    layoutDependency: pe,
                    layoutId: `RJfJTQFtq`,
                    children: [
                      /*#__PURE__*/ d(oe, {
                        className: `framer-93qz9b`,
                        "data-framer-name": `Logo`,
                        fill: `rgba(0,0,0,1)`,
                        intrinsicHeight: 54,
                        intrinsicWidth: 54,
                        layoutDependency: pe,
                        layoutId: `RoPOyzYeN`,
                        svg: `<svg width="54" height="54" viewBox="0 0 54 54" fill="none" xmlns="http://www.w3.org/2000/svg">
<g clip-path="url(#clip0_11823_130464)">
<path d="M-0.1875 3.5625C-0.1875 1.49141 1.49145 -0.1875 3.5625 -0.1875H50.4375C52.5086 -0.1875 54.1875 1.49145 54.1875 3.5625V27C54.1875 42.0154 42.0154 54.1875 27 54.1875C11.9848 54.1875 -0.1875 42.0154 -0.1875 27V3.5625Z" fill="#ADFF00"/>
<path fill-rule="evenodd" clip-rule="evenodd" d="M15.75 19.5H14.8125C13.2592 19.5 12 20.7592 12 22.3125V31.6875C12 36.1308 14.8101 39.9177 18.75 41.3681L18.75 33.75H26.625L34.2047 41.6906C38.6835 40.5672 42 36.5147 42 31.6875V22.3125C42 20.7592 40.7407 19.5 39.1875 19.5H38.25V18.5625C38.25 12.8671 33.633 8.25 27.9375 8.25H26.0625C20.367 8.25 15.75 12.8671 15.75 18.5625V19.5ZM21.375 19.5H32.625V18.5625C32.625 15.9736 30.5265 13.875 27.9375 13.875H26.0625C23.4735 13.875 21.375 15.9736 21.375 18.5625V19.5ZM26.625 33.75L34.5 33.75L34.5 25.5L18.75 25.5L26.625 33.75Z" fill="black"/>
</g>
<defs>
<clipPath id="clip0_11823_130464">
<rect width="54" height="54" fill="white"/>
</clipPath>
</defs>
</svg>
`,
                        withExternalLayout: !0,
                      }),
                      /*#__PURE__*/ d(se, {
                        __fromCanvasComponent: !0,
                        children: /*#__PURE__*/ d(t, {
                          children: /*#__PURE__*/ d(h.p, {
                            className: `framer-styles-preset-tikebb`,
                            "data-styles-preset": `udeOexs7K`,
                            dir: `auto`,
                            children: `Powered by FrameAuth`,
                          }),
                        }),
                        className: `framer-be6op9`,
                        fonts: [`Inter`],
                        layoutDependency: pe,
                        layoutId: `oZ5gJZavb`,
                        style: { "--framer-paragraph-spacing": `0px` },
                        variants: {
                          "dZXuBqW1x-hover": { "--extracted-r6o4lv": `rgb(173, 255, 2)` },
                        },
                        verticalAlignment: `top`,
                        withExternalLayout: !0,
                        ...Ff(
                          {
                            "dZXuBqW1x-hover": {
                              children: /*#__PURE__*/ d(t, {
                                children: /*#__PURE__*/ d(h.p, {
                                  className: `framer-styles-preset-1iun52a`,
                                  "data-styles-preset": `IxrtyZU42`,
                                  dir: `auto`,
                                  style: {
                                    "--framer-text-color": `var(--extracted-r6o4lv, rgb(173, 255, 2))`,
                                  },
                                  children: `Powered by FrameAuth`,
                                }),
                              }),
                            },
                          },
                          ne,
                          _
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
      (Gf = [
        `.framer-RR8tD.framer-1ppls3d, .framer-RR8tD .framer-1ppls3d { display: block; }`,
        `.framer-RR8tD.framer-1wplrx1 { align-content: center; align-items: center; cursor: pointer; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 16px; height: min-content; justify-content: center; overflow: hidden; padding: 0px; position: relative; width: 352px; }`,
        `.framer-RR8tD .framer-tjkri2 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 16px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; text-decoration: none; width: min-content; }`,
        `.framer-RR8tD .framer-93qz9b { aspect-ratio: 1 / 1; flex: none; height: auto; position: relative; width: 24px; }`,
        `.framer-RR8tD .framer-be6op9 { flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
        ...xe,
        ...ye,
      ]),
      (Kf = _(Wf, Gf, `framer-RR8tD`)),
      (Kf.displayName = `Utility / Powered by FA`),
      (Kf.defaultProps = { height: 24, width: 352 }),
      pe(
        Kf,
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
          ...y(Se),
          ...y(_e),
        ],
        { supportsExplicitInterCodegen: !0 }
      ));
  }))();
}
export { Df as a, gf as c, wf as i, Of as l, qf as n, vf as o, bf as r, Pf as s, Kf as t };
//# sourceMappingURL=sF4YYZ5IK.DDI4URvb.mjs.map
