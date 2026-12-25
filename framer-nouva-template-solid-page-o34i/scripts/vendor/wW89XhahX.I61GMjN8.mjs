import { t as e } from "./rolldown-runtime.Bi-D_2cA.mjs";
import { J as t, W as n, w as r } from "./framer.Dcw9ntq7.mjs";
import { n as i, t as a } from "./shared-lib.DDY_8GA2.mjs";
import { i as o, t as s } from "./IypiBklYh.DHiAaO7X.mjs";
function c(e, t) {
  let n = e?.zkALHXAAN;
  return {
    breakpoints: [
      { hash: `15bhwh1`, mediaQuery: `(min-width: 1200px)` },
      { hash: `1pky5z6`, mediaQuery: `(min-width: 810px) and (max-width: 1199.98px)` },
      { hash: `4hb62f`, mediaQuery: `(max-width: 809.98px)` },
    ],
    description: i(e, t).description,
    elements: {},
    framerSearch: { index: !0 },
    robots: `max-image-preview:large`,
    serializationId: `framer-FpXWd`,
    title: `${n === void 0 ? `{{zkALHXAAN}}` : d(n)} - Nouva`,
    viewport: `width=device-width`,
  };
}
async function l(e, t) {
  let i = new r(),
    a = {
      from: { alias: `wW89XhahX`, data: s, type: `Collection` },
      select: [{ collection: `wW89XhahX`, name: `zkALHXAAN`, type: `Identifier` }],
      where: n(e, `wW89XhahX`),
    },
    o = await i.query(a, t);
  if (o.length === 0) throw Error(`No data matches pathVariables`);
  let l = o[0];
  return c(l, t);
}
async function u(e, t) {
  let n = new r(),
    i = {
      from: { alias: `wW89XhahX`, data: s, type: `Collection` },
      select: [{ collection: `wW89XhahX`, name: `zkALHXAAN`, type: `Identifier` }],
    };
  for (let t of e) i.select.push({ collection: `wW89XhahX`, name: t, type: `Identifier` });
  return (await n.query(i, t)).map((n) => ({
    metadata: c(n, t),
    pathVariables: Object.fromEntries(e.map((e) => [e, n[e]])),
  }));
}
var d, f, p;
function m() {
  return (m = e(() => {
    (t(),
      o(),
      a(),
      (d = (e) => (typeof e == `string` ? e : String(e))),
      (f = 1),
      (p = {
        exports: {
          default: { type: `function`, annotations: { framerContractVersion: `1` } },
          metadataVersion: { type: `variable`, annotations: { framerContractVersion: `1` } },
          fetchMetadata: { type: `function`, annotations: { framerContractVersion: `1` } },
          fetchAllMetadata: { type: `function`, annotations: { framerContractVersion: `1` } },
          __FramerMetadata__: { type: `variable` },
        },
      }));
  }))();
}
export { c as a, m as i, u as n, f as o, l as r, p as t };
//# sourceMappingURL=wW89XhahX.I61GMjN8.mjs.map
