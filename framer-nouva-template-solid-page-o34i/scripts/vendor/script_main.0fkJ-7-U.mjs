import { t as e } from "./rolldown-runtime.Bi-D_2cA.mjs";
import {
  D as t,
  F as n,
  L as r,
  P as i,
  R as a,
  S as o,
  T as s,
  _ as c,
  a as l,
  b as u,
  d,
  g as f,
  h as p,
  i as ee,
  k as m,
  n as h,
  r as g,
  t as _,
  y as v,
  z as y,
} from "./react.BF5K0J5z.mjs";
import {
  J as b,
  K as x,
  Mt as S,
  Nt as C,
  Q as w,
  Y as T,
  Z as E,
  _ as D,
  b as te,
  c as ne,
  et as O,
  lt as re,
  m as ie,
  nt as ae,
  ot as k,
  pt as A,
  q as j,
  rt as M,
  st as N,
  wt as P,
  x as F,
  yt as I,
} from "./framer.Dcw9ntq7.mjs";
import { n as L, t as R } from "./toplevel-deps.D1h51CO2.mjs";
function z({ webPageId: e, children: t, style: n, ...r }) {
  let i = {}[e] ?? {};
  switch (e) {
    case `augiA20Il`:
    case `Nvv2EHdv3`:
    case `zfuYBavYC`:
    case `G9l6HTB3t`:
    case `r9UbL4MLi`:
    case `JStnfmVcQ`:
    case `IPGwfkdF6`:
    case `wMu38orLk`:
    case `wW89XhahX`:
      return d(R, { ...i, key: `Main`, style: n }, t(!0));
    default:
      return t(!1);
  }
}
function B(e) {
  switch (e) {
    case `augiA20Il`:
    case `Nvv2EHdv3`:
    case `zfuYBavYC`:
    case `G9l6HTB3t`:
    case `r9UbL4MLi`:
    case `JStnfmVcQ`:
    case `IPGwfkdF6`:
    case `wMu38orLk`:
    case `wW89XhahX`:
      return [
        { hash: `1cfletj`, mediaQuery: `(min-width: 1200px)` },
        { hash: `1b9tf6r`, mediaQuery: `(min-width: 810px) and (max-width: 1199.98px)` },
        { hash: `1f1jfde`, mediaQuery: `(max-width: 809.98px)` },
      ];
    default:
      return;
  }
}
function V({ routeId: e, pathVariables: t, localeId: n }) {
  return (
    (Q ??= M({
      routes: G,
      routeId: e,
      pathVariables: t,
      localeId: n,
      locales: K,
      collectionUtils: q,
    })),
    Q
  );
}
async function H({
  routeId: e,
  pathVariables: r,
  canonicalPathVariables: i,
  localeId: a,
  collectionItemId: s,
  contentLocaleId: l,
  shouldResolveInitialRouteContentState: f = !1,
}) {
  (N({
    checkServerSideRouter: !0,
    disableCustomCode: !1,
    disableHoverOnMobile: !1,
    editorBarDisableFrameAncestorsSecurity: !1,
    motionDivToDiv: !1,
    scrollRestoration: !0,
    synchronousNavigationOnDesktop: !1,
    yieldOnTap: !1,
  }),
    k(Y));
  let p = !X && G[e].abTestingParentId ? { ...G } : G;
  p !== G && O(p, e);
  let h = G[e].page.preload(),
    g = G[e];
  if (f && s === void 0 && g.collectionId) {
    let t = await V({ routeId: e, pathVariables: r, localeId: a });
    ((l ??= t.contentLocaleId), (i ??= t.canonicalPathVariables));
  }
  let _ = d(F, {
      isWebsite: !0,
      environment: `site`,
      routeId: e,
      pathVariables: r,
      canonicalPathVariables: i,
      routes: p,
      collectionUtils: q,
      serverDatabaseClient: J,
      framerSiteId: Y,
      notFoundPage: T(() => import("./XjGuqhmoVXhGm6u4QRUd6-02BWeKFoI2l4Jm-x8S504.73W5hIGE.mjs")),
      isReducedMotion: void 0,
      localeId: a,
      locales: K,
      preserveQueryParams: void 0,
      siteCanonicalURL: `https://nouva-template.framer.website`,
      EditorBar:
        y === void 0
          ? void 0
          : (() => {
              if (Z) console.log(`[Framer On-Page Editing] Unavailable because navigator is bot`);
              else
                return T(async () => {
                  y.__framer_editorBarDependencies = {
                    __version: 3,
                    framer: { useCurrentRoute: A, useLocaleInfo: I, useRouter: P },
                    react: {
                      createElement: d,
                      Fragment: n,
                      memo: o,
                      useCallback: m,
                      useEffect: v,
                      useRef: u,
                      useState: c,
                      useLayoutEffect: t,
                    },
                    "react-dom": { createPortal: ee },
                  };
                  let { createEditorBar: e } = await import(
                    `data:text/javascript,export%20const%20createEditorBar=()=>()=>null`
                  );
                  return { default: e() };
                });
            })(),
      adaptLayoutToTextDirection: !1,
      LayoutTemplate: z,
      loadSnippetsModule: new D(
        () => import("./vwqkCKf8q4vmRxqd6bc9hd4sQhfPFWm4wNgapXobkSg.BlQP3iJF.mjs")
      ),
      initialCollectionItemId: s,
      initialContentLocaleIdOverride: l,
    }),
    b = d(ie, { children: _ }),
    x = d(te, { children: b, value: { routes: {} } });
  return (await h, x);
}
function U() {
  X && y.__framer_events.push(arguments);
}
async function W(e, t) {
  function n(e, t, n = !0) {
    if (e.caught || y.__framer_hadFatalError) return;
    let r = t?.componentStack;
    if (n) {
      if (
        (console.warn(
          `Caught a recoverable error. The site is still functional, but might have some UI flickering or degraded page load performance. If you are the author of this website, update external components and check recently added custom code or code overrides to fix the following server/client mismatches:
`,
          e,
          r
        ),
        Math.random() > 0.01)
      )
        return;
    } else
      console.error(
        `Caught a fatal error. Please report the following to the Framer team via https://www.framer.com/contact/:
`,
        e,
        r
      );
    U(n ? `published_site_load_recoverable_error` : `published_site_load_error`, {
      message: String(e),
      componentStack: r,
      stack: r ? void 0 : e instanceof Error && typeof e.stack == `string` ? e.stack : null,
    });
  }
  try {
    let r, a, o, s, c, l, u;
    if (e)
      ((u = JSON.parse(t.dataset.framerHydrateV2)),
        (r = u.routeId),
        (a = u.localeId),
        (o = u.contentLocaleId),
        (s = u.pathVariables),
        (c = u.canonicalPathVariables),
        (l = u.breakpoints),
        (r = O(G, r)));
    else {
      O(G, void 0);
      let e = performance
        .getEntriesByType(`navigation`)[0]
        ?.serverTiming?.find((e) => e.name === `route`)?.description;
      if (e) {
        let t = new URLSearchParams(e);
        ((r = t.get(`id`)), (a = t.get(`locale`)));
        for (let [e, n] of t.entries()) e.startsWith(`var.`) && ((s ??= {}), (s[e.slice(4)] = n));
      }
      if (!r || !a) {
        let e = x(G, decodeURIComponent(location.pathname), !0, K);
        ((r = e.routeId), (a = e.localeId), (s = e.pathVariables));
      }
    }
    let d = H({
      routeId: r,
      localeId: a,
      contentLocaleId: o,
      pathVariables: s,
      canonicalPathVariables: c,
      collectionItemId: e ? u?.collectionItemId : void 0,
      shouldResolveInitialRouteContentState: !e,
    });
    y !== void 0 &&
      (async () => {
        let e = G[r],
          t = K.find(({ id: e }) => (a ? e === a : e === "default")).code,
          n;
        n =
          u?.collectionItemId === void 0
            ? e?.collectionId
              ? await (
                  await V({ routeId: r, pathVariables: s, localeId: a })
                ).collectionItemId
              : null
            : u.collectionItemId;
        let i = Intl.DateTimeFormat().resolvedOptions(),
          o = i.timeZone,
          c = i.locale;
        (await new Promise((e) => {
          document.prerendering
            ? document.addEventListener(`prerenderingchange`, e, { once: !0 })
            : e();
        }),
          y.__framer_events.push([
            `published_site_pageview`,
            {
              framerSiteId: Y,
              version: 2,
              routePath: e?.path || `/`,
              collectionItemId: n,
              framerLocale: t || null,
              webPageId: e?.abTestingVariantId ?? r,
              abTestId: e?.abTestId,
              referrer: document.referrer || null,
              url: y.location.href,
              hostname: y.location.hostname || null,
              pathname: y.location.pathname || null,
              hash: y.location.hash || null,
              search: y.location.search || null,
              timezone: o,
              locale: c,
            },
            `eager`,
          ]),
          await C({
            priority: `background`,
            ensureContinueBeforeUnload: !0,
            continueAfter: `paint`,
          }),
          document.dispatchEvent(
            new CustomEvent(`framer:pageview`, { detail: { framerLocale: t || null } })
          ));
      })();
    let f = await d;
    e
      ? (S(`framer-rewrite-breakpoints`, () => {
          (ae(l), y.__framer_onRewriteBreakpoints?.(l));
        }),
        (Z ? (e) => e() : i)(() => {
          (w(), re(), _(t, f, { onRecoverableError: n }));
        }))
      : (await E(), g(t, { onRecoverableError: n }).render(f));
  } catch (e) {
    throw (n(e, void 0, !1), e);
  }
}
var G, K, q, J, Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    if (
      (r(),
      b(),
      s(),
      l(),
      h(),
      L(),
      (G = {
        augiA20Il: {
          elements: {
            BjWTBQtim: `benefits-1`,
            bzTXWt2Uk: `sticky-container-1`,
            cxd8oMBHa: `features`,
            hfnUkahzr: `hero`,
            IoC4zWlMZ: `sticky-container-3`,
            NaRQBQQTm: `benefits`,
            P4Z2SoAIK: `pricing`,
            RWILkE9kk: `faq`,
            SW2EJl4ld: `sticky-container-2`,
          },
          page: T(() => import("./iS1BMuOim4geTsokdlW5OoLz3yhXnEsrb66TnxcwG9c.BB0utOdz.mjs")),
          path: `/`,
        },
        Nvv2EHdv3: {
          elements: {},
          page: T(() => import("./XjGuqhmoVXhGm6u4QRUd6-02BWeKFoI2l4Jm-x8S504.73W5hIGE.mjs")),
          path: `/404`,
        },
        zfuYBavYC: {
          elements: {},
          page: T(() => import("./Tk3_RdsRiC_vQ9qntnIV5K7LNw2arajLubDK32wzJF0.CA6wbzX6.mjs")),
          path: `/thanks`,
        },
        G9l6HTB3t: {
          elements: {},
          page: T(() => import("./CLCTba_I_I08lwxkDTmxS33tzk78Jb3yYwWn4hLOusA.BUCW8785.mjs")),
          path: `/contact`,
        },
        r9UbL4MLi: {
          elements: {},
          page: T(() => import("./iB5kGfc5Sm2sQ4JEh2aMuZEIwhIrdbsRDfNwas6N9Nk.CVVki4pa.mjs")),
          path: `/sign-up`,
        },
        JStnfmVcQ: {
          elements: {},
          page: T(() => import("./hozkAH8HRAP1v1LOSsgkdjU6rddVeOPBf3mooekUxbY.CCtgd0U2.mjs")),
          path: `/sign-in`,
        },
        IPGwfkdF6: {
          elements: {},
          page: T(() => import("./etSVtS0sNlnuF7noeVWyUySlLQDEbAePJqofLdiKLss.D2wbRfR2.mjs")),
          path: `/otp`,
        },
        wMu38orLk: {
          elements: {},
          page: T(() => import("./Fj0Io6MqP090hSXVgNxgUzsm3i-kwFTAPHxq2dfU7P4.Cw5QMEZq.mjs")),
          path: `/account`,
        },
        gP_IVZsbm: {
          elements: {},
          page: T(() => import("./IM_TLJpHobOhuXxvlCOo8mh-FKZnfcdaFA39Mijq-Qk.Czn7jdJi.mjs")),
          path: `/design-system`,
        },
        wW89XhahX: {
          collectionId: `IypiBklYh`,
          elements: {},
          page: T(() => import("./TkdY3BsSK8AY9qcvvKvpHmwKNxLhZRE6LWf0HiISW-I.CiplcK2k.mjs")),
          path: `/legal/:GgRfnAjMq`,
        },
      }),
      (K = [{ code: `en`, id: `default`, name: `English`, slug: ``, textDirection: `ltr` }]),
      (q = {
        IypiBklYh: async () =>
          (await import("./KJzedGbmHYhAzxb6NX1RT_iWX4RM8KcmY5_YfMD3pdE.BbCEAzoi.mjs"))?.utils,
      }),
      (J = void 0),
      (Y = `c33c4a8bf630f2a3401d6b0f4047efe068b7e607c9f22728ba9514238d9bf14c`),
      (X = typeof document < `u`),
      (Z = X && /bot|-google|google-|yandex|ia_archiver|crawl|spider/iu.test(a.userAgent)),
      X)
    ) {
      ((y.__framer_importFromPackage = (e, t) => () =>
        d(ne, { error: `Package component not supported: "` + t + `" in "` + e + `"` })),
        (y.__framer_events = y.__framer_events || []),
        j());
      let e = document.getElementById(`main`);
      `framerHydrateV2` in e.dataset ? W(!0, e) : W(!1, e);
    }
  }))();
}
$();
export { B as getLayoutTemplateBreakpoints, H as getPageRoot };
//# sourceMappingURL=script_main.0fkJ-7-U.mjs.map
