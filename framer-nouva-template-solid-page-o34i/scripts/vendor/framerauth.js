"use strict";
(() => {
  var I = [],
    k = 0,
    W = 4,
    At = 0,
    y = (t) => {
      let e = [],
        r = {
          get() {
            return (r.lc || r.listen(() => {})(), r.value);
          },
          lc: 0,
          listen(o) {
            return (
              (r.lc = e.push(o)),
              () => {
                for (let a = k + W; a < I.length;) I[a] === o ? I.splice(a, W) : (a += W);
                let n = e.indexOf(o);
                ~n && (e.splice(n, 1), --r.lc || r.off());
              }
            );
          },
          notify(o, n) {
            At++;
            let a = !I.length;
            for (let i of e) I.push(i, r.value, o, n);
            if (a) {
              for (k = 0; k < I.length; k += W) I[k](I[k + 1], I[k + 2], I[k + 3]);
              I.length = 0;
            }
          },
          off() {},
          set(o) {
            let n = r.value;
            n !== o && ((r.value = o), r.notify(n));
          },
          subscribe(o) {
            let n = r.listen(o);
            return (o(r.value), n);
          },
          value: t,
        };
      return r;
    };
  var Nt = 5,
    $ = 6,
    K = 10,
    Rt = (t, e, r, o) => (
      (t.events = t.events || {}),
      t.events[r + K] ||
        (t.events[r + K] = o((n) => {
          t.events[r].reduceRight((a, i) => (i(a), a), { shared: {}, ...n });
        })),
      (t.events[r] = t.events[r] || []),
      t.events[r].push(e),
      () => {
        let n = t.events[r],
          a = n.indexOf(e);
        (n.splice(a, 1),
          n.length || (delete t.events[r], t.events[r + K](), delete t.events[r + K]));
      }
    );
  var be = 1e3,
    ae = (t, e) =>
      Rt(
        t,
        (o) => {
          let n = e(o);
          n && t.events[$].push(n);
        },
        Nt,
        (o) => {
          let n = t.listen;
          t.listen = (...i) => (!t.lc && !t.active && ((t.active = !0), o()), n(...i));
          let a = t.off;
          return (
            (t.events[$] = []),
            (t.off = () => {
              (a(),
                setTimeout(() => {
                  if (t.active && !t.lc) {
                    t.active = !1;
                    for (let i of t.events[$]) i();
                    t.events[$] = [];
                  }
                }, be));
            }),
            () => {
              ((t.listen = n), (t.off = a));
            }
          );
        }
      );
  var V = (t = {}) => {
    let e = y(t);
    return (
      (e.setKey = function (r, o) {
        let n = e.value;
        typeof o > "u" && r in e.value
          ? ((e.value = { ...e.value }), delete e.value[r], e.notify(n, r))
          : e.value[r] !== o && ((e.value = { ...e.value, [r]: o }), e.notify(n, r));
      }),
      e
    );
  };
  var ve = (t) => t,
    C = {},
    ie = { addEventListener() {}, removeEventListener() {} };
  function Ot() {
    try {
      return typeof localStorage < "u";
    } catch {
      return !1;
    }
  }
  Ot() && (C = localStorage);
  var It = {
    addEventListener(t, e, r) {
      (window.addEventListener("storage", e), window.addEventListener("pageshow", r));
    },
    removeEventListener(t, e, r) {
      (window.removeEventListener("storage", e), window.removeEventListener("pageshow", r));
    },
  };
  typeof window < "u" && (ie = It);
  function N(t, e = void 0, r = {}) {
    let o = r.encode || ve,
      n = r.decode || ve,
      a = y(e),
      i = a.set;
    a.set = (s) => {
      let p = o(s);
      (typeof p > "u" ? delete C[t] : (C[t] = p), i(s));
    };
    function u(s) {
      s.key === t ? (s.newValue === null ? i(e) : i(n(s.newValue))) : C[t] || i(e);
    }
    function c() {
      a.set(C[t] ? n(C[t]) : e);
    }
    return (
      ae(a, () => {
        if ((c(), r.listen !== !1))
          return (
            ie.addEventListener(t, u, c),
            () => {
              ie.removeEventListener(t, u, c);
            }
          );
      }),
      a
    );
  }
  var Tt = "framerauth_v2_",
    Se = new TextEncoder(),
    Pt = new TextDecoder();
  function Ae() {
    let t = typeof window < "u" ? window.location.hostname : "1f8cXd6c7b4a3vL4z5746oUgQ28190adbef";
    return Se.encode(Tt + t);
  }
  function _t(t) {
    let e = Ae(),
      r = Se.encode(t),
      o = new Uint8Array(r.length);
    for (let n = 0; n < r.length; n++) o[n] = r[n] ^ e[n % e.length];
    return o;
  }
  function kt(t) {
    let e = _t(t),
      r = Array.from(e, (o) => String.fromCharCode(o)).join("");
    return btoa(r);
  }
  function Lt(t) {
    let e = Ae(),
      r = atob(t),
      o = Uint8Array.from(r, (a) => a.charCodeAt(0)),
      n = new Uint8Array(o.length);
    for (let a = 0; a < o.length; a++) n[a] = o[a] ^ e[a % e.length];
    return Pt.decode(n);
  }
  function R({ obfuscate: t }) {
    return (e) => {
      let r = JSON.stringify(e);
      return (t && (r = kt(r)), r);
    };
  }
  function O({ deobfuscate: t, fallback: e, validator: r }) {
    return (o) => {
      try {
        if (!o) return e;
        t && (o = Lt(o));
        let n = JSON.parse(o);
        if (r) {
          let a = r(n);
          return a === null ? e : a;
        }
        return n;
      } catch {
        return e;
      }
    };
  }
  var q = N("fa-project", null, {
      encode: R({ obfuscate: !0 }),
      decode: O({ deobfuscate: !0, fallback: null }),
    }),
    Ne = y(!1);
  var Z = {
    ACCESS_DENIED: "This page is restricted.",
    BACK: "Back",
    NOT_CONFIGURED_HEADING: "FrameAuth can’t verify this domain",
    NOT_CONFIGURED_MESSAGE:
      "This site has FrameAuth installed which handles sign-up, sign-in, user accounts, and member-only content. Access stays locked until this domain is verified.",
    NOT_CONFIGURED_ACTION: "Fix this",
    SUSPENDED_HEADING: "FrameAuth - Action required",
    SUSPENDED_MESSAGE:
      "If you are the site owner, please log in to the FrameAuth dashboard to reactivate your project.",
    SUSPENDED_ACTION: "Open FrameAuth dashboard",
    SNIPPET_MISSING: "FramerAuth snippet missing from start of <body>",
    UNKNOWN_ERROR: "Unknown error",
    CLIENT_NOT_INITIALIZED: "Auth client not initialized",
    IMAGE_REQUIRED: "No image was provided",
    BROWSER_UNAVAILABLE: "Browser not available",
  };
  var Re = {
    ACCESS_DENIED: "此页面的访问受限。",
    BACK: "返回",
    NOT_CONFIGURED_HEADING: "FrameAuth 无法验证此域名",
    NOT_CONFIGURED_MESSAGE:
      "此网站使用 FrameAuth 管理注册、登录、用户账户和会员专属内容。在此域名通过验证之前，访问将保持锁定。",
    NOT_CONFIGURED_ACTION: "修复",
    SUSPENDED_HEADING: "FrameAuth - 需要采取操作",
    SUSPENDED_MESSAGE: "如果您是网站所有者，请登录 FrameAuth 控制台以重新激活您的项目。",
    SUSPENDED_ACTION: "打开 FrameAuth 控制台",
    SNIPPET_MISSING: "<body> 开头缺少 FramerAuth 代码片段",
    UNKNOWN_ERROR: "未知错误",
    CLIENT_NOT_INITIALIZED: "身份验证客户端尚未初始化",
    IMAGE_REQUIRED: "未提供图片",
    BROWSER_UNAVAILABLE: "浏览器不可用",
  };
  var Oe = {
    ACCESS_DENIED: "El acceso a esta página está restringido.",
    BACK: "Volver",
    NOT_CONFIGURED_HEADING: "FrameAuth no puede verificar este dominio",
    NOT_CONFIGURED_MESSAGE:
      "Este sitio utiliza FrameAuth para gestionar el registro, el inicio de sesión, las cuentas de usuario y el contenido exclusivo para miembros. El acceso seguirá bloqueado hasta que se verifique este dominio.",
    NOT_CONFIGURED_ACTION: "Solucionar",
    SUSPENDED_HEADING: "FrameAuth - Se requiere una acción",
    SUSPENDED_MESSAGE:
      "Si eres el propietario del sitio, inicia sesión en el panel de FrameAuth para reactivar tu proyecto.",
    SUSPENDED_ACTION: "Abrir el panel de FrameAuth",
    SNIPPET_MISSING: "Falta el fragmento de FramerAuth al inicio de <body>",
    UNKNOWN_ERROR: "Error desconocido",
    CLIENT_NOT_INITIALIZED: "El cliente de autenticación no está inicializado",
    IMAGE_REQUIRED: "No se proporcionó ninguna imagen",
    BROWSER_UNAVAILABLE: "Navegador no disponible",
  };
  var Ie = {
    ACCESS_DENIED: "L’accès à cette page est restreint.",
    BACK: "Retour",
    NOT_CONFIGURED_HEADING: "FrameAuth ne peut pas vérifier ce domaine",
    NOT_CONFIGURED_MESSAGE:
      "Ce site utilise FrameAuth pour gérer les inscriptions, les connexions, les comptes utilisateurs et le contenu réservé aux membres. L’accès reste verrouillé tant que ce domaine n’est pas vérifié.",
    NOT_CONFIGURED_ACTION: "Corriger",
    SUSPENDED_HEADING: "FrameAuth - Action requise",
    SUSPENDED_MESSAGE:
      "Si vous êtes le propriétaire du site, connectez-vous au tableau de bord FrameAuth pour réactiver votre projet.",
    SUSPENDED_ACTION: "Ouvrir le tableau de bord FrameAuth",
    SNIPPET_MISSING: "L’extrait FramerAuth est absent du début de <body>",
    UNKNOWN_ERROR: "Erreur inconnue",
    CLIENT_NOT_INITIALIZED: "Le client d’authentification n’est pas initialisé",
    IMAGE_REQUIRED: "Aucune image fournie",
    BROWSER_UNAVAILABLE: "Navigateur indisponible",
  };
  var Te = {
    ACCESS_DENIED: "الوصول إلى هذه الصفحة مقيّد.",
    BACK: "رجوع",
    NOT_CONFIGURED_HEADING: "يتعذر على FrameAuth التحقق من هذا النطاق",
    NOT_CONFIGURED_MESSAGE:
      "يستخدم هذا الموقع FrameAuth لإدارة التسجيل وتسجيل الدخول وحسابات المستخدمين والمحتوى الخاص بالأعضاء. سيبقى الوصول مقفلاً حتى يتم التحقق من هذا النطاق.",
    NOT_CONFIGURED_ACTION: "إصلاح المشكلة",
    SUSPENDED_HEADING: "FrameAuth - يلزم اتخاذ إجراء",
    SUSPENDED_MESSAGE:
      "إذا كنت مالك الموقع، فيرجى تسجيل الدخول إلى لوحة تحكم FrameAuth لإعادة تفعيل مشروعك.",
    SUSPENDED_ACTION: "فتح لوحة تحكم FrameAuth",
    SNIPPET_MISSING: "مقطع FramerAuth غير موجود في بداية <body>",
    UNKNOWN_ERROR: "خطأ غير معروف",
    CLIENT_NOT_INITIALIZED: "لم تتم تهيئة عميل المصادقة",
    IMAGE_REQUIRED: "لم يتم تقديم صورة",
    BROWSER_UNAVAILABLE: "المتصفح غير متاح",
  };
  var Pe = {
    ACCESS_DENIED: "O acesso a esta página é restrito.",
    BACK: "Voltar",
    NOT_CONFIGURED_HEADING: "O FrameAuth não consegue verificar este domínio",
    NOT_CONFIGURED_MESSAGE:
      "Este site usa o FrameAuth para gerenciar cadastros, logins, contas de usuário e conteúdo exclusivo para membros. O acesso permanece bloqueado até que este domínio seja verificado.",
    NOT_CONFIGURED_ACTION: "Corrigir",
    SUSPENDED_HEADING: "FrameAuth - Ação necessária",
    SUSPENDED_MESSAGE:
      "Se você é o proprietário do site, entre no painel do FrameAuth para reativar seu projeto.",
    SUSPENDED_ACTION: "Abrir o painel do FrameAuth",
    SNIPPET_MISSING: "O trecho de código do FramerAuth não está no início de <body>",
    UNKNOWN_ERROR: "Erro desconhecido",
    CLIENT_NOT_INITIALIZED: "O cliente de autenticação não foi inicializado",
    IMAGE_REQUIRED: "Nenhuma imagem foi fornecida",
    BROWSER_UNAVAILABLE: "Navegador indisponível",
  };
  var _e = {
    ACCESS_DENIED: "Доступ к этой странице ограничен.",
    BACK: "Назад",
    NOT_CONFIGURED_HEADING: "FrameAuth не может подтвердить этот домен",
    NOT_CONFIGURED_MESSAGE:
      "Этот сайт использует FrameAuth для регистрации, входа, управления учетными записями и контентом только для участников. Доступ останется заблокированным, пока этот домен не будет подтвержден.",
    NOT_CONFIGURED_ACTION: "Исправить",
    SUSPENDED_HEADING: "FrameAuth - Требуется действие",
    SUSPENDED_MESSAGE:
      "Если вы владелец сайта, войдите в панель FrameAuth, чтобы снова активировать проект.",
    SUSPENDED_ACTION: "Открыть панель FrameAuth",
    SNIPPET_MISSING: "В начале <body> отсутствует фрагмент кода FramerAuth",
    UNKNOWN_ERROR: "Неизвестная ошибка",
    CLIENT_NOT_INITIALIZED: "Клиент аутентификации не инициализирован",
    IMAGE_REQUIRED: "Изображение не предоставлено",
    BROWSER_UNAVAILABLE: "Браузер недоступен",
  };
  var ke = {
    ACCESS_DENIED: "Der Zugriff auf diese Seite ist eingeschränkt.",
    BACK: "Zurück",
    NOT_CONFIGURED_HEADING: "FrameAuth kann diese Domain nicht verifizieren",
    NOT_CONFIGURED_MESSAGE:
      "Diese Website verwendet FrameAuth für Registrierung, Anmeldung, Benutzerkonten und Inhalte nur für Mitglieder. Der Zugriff bleibt gesperrt, bis diese Domain verifiziert wurde.",
    NOT_CONFIGURED_ACTION: "Beheben",
    SUSPENDED_HEADING: "FrameAuth - Aktion erforderlich",
    SUSPENDED_MESSAGE:
      "Wenn Sie der Websitebetreiber sind, melden Sie sich bitte im FrameAuth-Dashboard an, um Ihr Projekt wieder zu aktivieren.",
    SUSPENDED_ACTION: "FrameAuth-Dashboard öffnen",
    SNIPPET_MISSING: "Das FramerAuth-Snippet fehlt am Anfang von <body>",
    UNKNOWN_ERROR: "Unbekannter Fehler",
    CLIENT_NOT_INITIALIZED: "Der Authentifizierungsclient wurde nicht initialisiert",
    IMAGE_REQUIRED: "Es wurde kein Bild bereitgestellt",
    BROWSER_UNAVAILABLE: "Browser nicht verfügbar",
  };
  var Le = {
    ACCESS_DENIED: "このページへのアクセスは制限されています。",
    BACK: "戻る",
    NOT_CONFIGURED_HEADING: "FrameAuth はこのドメインを確認できません",
    NOT_CONFIGURED_MESSAGE:
      "このサイトでは FrameAuth を使用して、登録、サインイン、ユーザーアカウント、会員限定コンテンツを管理しています。このドメインの確認が完了するまで、アクセスはロックされます。",
    NOT_CONFIGURED_ACTION: "修正する",
    SUSPENDED_HEADING: "FrameAuth - 対応が必要です",
    SUSPENDED_MESSAGE:
      "サイトの所有者の方は、FrameAuth ダッシュボードにログインしてプロジェクトを再有効化してください。",
    SUSPENDED_ACTION: "FrameAuth ダッシュボードを開く",
    SNIPPET_MISSING: "<body> の先頭に FramerAuth のスニペットがありません",
    UNKNOWN_ERROR: "不明なエラー",
    CLIENT_NOT_INITIALIZED: "認証クライアントが初期化されていません",
    IMAGE_REQUIRED: "画像が指定されていません",
    BROWSER_UNAVAILABLE: "ブラウザーを利用できません",
  };
  var we = {
    ACCESS_DENIED: "इस पेज का ऐक्सेस प्रतिबंधित है।",
    BACK: "वापस",
    NOT_CONFIGURED_HEADING: "FrameAuth इस डोमेन को सत्यापित नहीं कर सकता",
    NOT_CONFIGURED_MESSAGE:
      "यह साइट साइन अप, साइन इन, उपयोगकर्ता खातों और केवल सदस्यों के लिए उपलब्ध सामग्री को प्रबंधित करने के लिए FrameAuth का उपयोग करती है। इस डोमेन के सत्यापित होने तक ऐक्सेस बंद रहेगा।",
    NOT_CONFIGURED_ACTION: "इसे ठीक करें",
    SUSPENDED_HEADING: "FrameAuth - कार्रवाई आवश्यक है",
    SUSPENDED_MESSAGE:
      "यदि आप साइट के मालिक हैं, तो कृपया अपना प्रोजेक्ट फिर से सक्रिय करने के लिए FrameAuth डैशबोर्ड में लॉग इन करें।",
    SUSPENDED_ACTION: "FrameAuth डैशबोर्ड खोलें",
    SNIPPET_MISSING: "<body> की शुरुआत में FramerAuth स्निपेट नहीं है",
    UNKNOWN_ERROR: "अज्ञात त्रुटि",
    CLIENT_NOT_INITIALIZED: "ऑथेंटिकेशन क्लाइंट प्रारंभ नहीं हुआ है",
    IMAGE_REQUIRED: "कोई चित्र प्रदान नहीं किया गया",
    BROWSER_UNAVAILABLE: "ब्राउज़र उपलब्ध नहीं है",
  };
  var De = {
    ACCESS_DENIED: "Ez az oldal korlátozott hozzáférésű.",
    BACK: "Vissza",
    NOT_CONFIGURED_HEADING: "A FrameAuth nem tudja ellenőrizni ezt a domaint",
    NOT_CONFIGURED_MESSAGE:
      "Ezen az oldalon a FrameAuth kezeli a regisztrációt, a bejelentkezést, a felhasználói fiókokat és a csak tagoknak szóló tartalmakat. A hozzáférés zárolva marad, amíg a domain ellenőrzése meg nem történik.",
    NOT_CONFIGURED_ACTION: "Javítás",
    SUSPENDED_HEADING: "FrameAuth – Teendő szükséges",
    SUSPENDED_MESSAGE:
      "Ha te vagy az oldal tulajdonosa, jelentkezz be a FrameAuth irányítópultra a projekt újraaktiválásához.",
    SUSPENDED_ACTION: "FrameAuth irányítópult megnyitása",
    SNIPPET_MISSING: "A FramerAuth-kódrészlet hiányzik a <body> elejéről",
    UNKNOWN_ERROR: "Ismeretlen hiba",
    CLIENT_NOT_INITIALIZED: "A hitelesítési kliens nincs inicializálva",
    IMAGE_REQUIRED: "Nem adtál meg képet",
    BROWSER_UNAVAILABLE: "A böngésző nem érhető el",
  };
  var Ue = {
    en: Z,
    zh: Re,
    es: Oe,
    fr: Ie,
    ar: Te,
    pt: Pe,
    ru: _e,
    de: ke,
    ja: Le,
    hi: we,
    hu: De,
  };
  var wt = ["en", "zh", "es", "fr", "ar", "pt", "ru", "de", "ja", "hi", "hu"];
  function Ce(t) {
    return typeof t == "string" && wt.some((e) => e === t);
  }
  function xe(t) {
    return t.trim().toLowerCase().split(/[-_]/)[0];
  }
  function Fe(t) {
    return typeof t == "string" && Ce(xe(t));
  }
  function x(t) {
    if (typeof t != "string") return "en";
    let e = xe(t);
    return Ce(e) ? e : "en";
  }
  function Me() {
    return typeof window < "u" && window.FramerAuth?.data?.project
      ? window.FramerAuth.data.project
      : q;
  }
  function F() {
    return x(Me().get()?.locale);
  }
  function Dt(t) {
    return t?.locale !== void 0 && !Fe(t.locale)
      ? "ltr"
      : t?.dir === "ltr" || t?.dir === "rtl"
        ? t.dir
        : x(t?.locale) === "ar"
          ? "rtl"
          : "ltr";
  }
  function B() {
    return Dt(Me().get());
  }
  function Ut(t, e, r, o, n) {
    let a = n === void 0 ? F() : x(n);
    return (t[a][r] ?? e[r]).replace(/\{(\w+)\}/g, (u, c) =>
      !o || !Object.prototype.hasOwnProperty.call(o, c) ? u : String(o[c])
    );
  }
  function v(t, e, r) {
    return Ut(Ue, Z, t, e, r);
  }
  var Ct = Object.defineProperty,
    xt = Object.defineProperties,
    Ft = Object.getOwnPropertyDescriptors,
    Ge = Object.getOwnPropertySymbols,
    Mt = Object.prototype.hasOwnProperty,
    Gt = Object.prototype.propertyIsEnumerable,
    Be = (t, e, r) =>
      e in t ? Ct(t, e, { enumerable: !0, configurable: !0, writable: !0, value: r }) : (t[e] = r),
    w = (t, e) => {
      for (var r in e || (e = {})) Mt.call(e, r) && Be(t, r, e[r]);
      if (Ge) for (var r of Ge(e)) Gt.call(e, r) && Be(t, r, e[r]);
      return t;
    },
    D = (t, e) => xt(t, Ft(e)),
    Bt = class extends Error {
      constructor(t, e, r) {
        (super(e || t.toString(), { cause: r }),
          (this.status = t),
          (this.statusText = e),
          (this.error = r));
      }
    },
    jt = async (t, e) => {
      var r, o, n, a, i, u;
      let c = e || {},
        s = {
          onRequest: [e?.onRequest],
          onResponse: [e?.onResponse],
          onSuccess: [e?.onSuccess],
          onError: [e?.onError],
          onRetry: [e?.onRetry],
        };
      if (!e || !e?.plugins) return { url: t, options: c, hooks: s };
      for (let p of e?.plugins || []) {
        if (p.init) {
          let S = await ((r = p.init) == null ? void 0 : r.call(p, t.toString(), e));
          ((c = S.options || c), (t = S.url));
        }
        (s.onRequest.push((o = p.hooks) == null ? void 0 : o.onRequest),
          s.onResponse.push((n = p.hooks) == null ? void 0 : n.onResponse),
          s.onSuccess.push((a = p.hooks) == null ? void 0 : a.onSuccess),
          s.onError.push((i = p.hooks) == null ? void 0 : i.onError),
          s.onRetry.push((u = p.hooks) == null ? void 0 : u.onRetry));
      }
      return { url: t, options: c, hooks: s };
    },
    je = class {
      constructor(t) {
        this.options = t;
      }
      shouldAttemptRetry(t, e) {
        return this.options.shouldRetry
          ? Promise.resolve(t < this.options.attempts && this.options.shouldRetry(e))
          : Promise.resolve(t < this.options.attempts);
      }
      getDelay() {
        return this.options.delay;
      }
    },
    Ht = class {
      constructor(t) {
        this.options = t;
      }
      shouldAttemptRetry(t, e) {
        return this.options.shouldRetry
          ? Promise.resolve(t < this.options.attempts && this.options.shouldRetry(e))
          : Promise.resolve(t < this.options.attempts);
      }
      getDelay(t) {
        return Math.min(this.options.maxDelay, this.options.baseDelay * 2 ** t);
      }
    };
  function zt(t) {
    if (typeof t == "number") return new je({ type: "linear", attempts: t, delay: 1e3 });
    switch (t.type) {
      case "linear":
        return new je(t);
      case "exponential":
        return new Ht(t);
      default:
        throw new Error("Invalid retry strategy");
    }
  }
  var Wt = async (t) => {
      let e = {},
        r = async (o) => (typeof o == "function" ? await o() : o);
      if (t?.auth) {
        if (t.auth.type === "Bearer") {
          let o = await r(t.auth.token);
          if (!o) return e;
          e.authorization = `Bearer ${o}`;
        } else if (t.auth.type === "Basic") {
          let o = r(t.auth.username),
            n = r(t.auth.password);
          if (!o || !n) return e;
          e.authorization = `Basic ${btoa(`${o}:${n}`)}`;
        } else if (t.auth.type === "Custom") {
          let o = r(t.auth.value);
          if (!o) return e;
          e.authorization = `${r(t.auth.prefix)} ${o}`;
        }
      }
      return e;
    },
    $t = /^application\/(?:[\w!#$%&*.^`~-]*\+)?json(;.+)?$/i;
  function Kt(t) {
    let e = t.headers.get("content-type"),
      r = new Set(["image/svg", "application/xml", "application/xhtml", "application/html"]);
    if (!e) return "json";
    let o = e.split(";").shift() || "";
    return $t.test(o) ? "json" : r.has(o) || o.startsWith("text/") ? "text" : "blob";
  }
  function Vt(t) {
    try {
      return (JSON.parse(t), !0);
    } catch {
      return !1;
    }
  }
  function We(t) {
    if (t === void 0) return !1;
    let e = typeof t;
    return e === "string" || e === "number" || e === "boolean" || e === null
      ? !0
      : e !== "object"
        ? !1
        : Array.isArray(t)
          ? !0
          : t.buffer
            ? !1
            : (t.constructor && t.constructor.name === "Object") || typeof t.toJSON == "function";
  }
  function He(t) {
    try {
      return JSON.parse(t);
    } catch {
      return t;
    }
  }
  function ze(t) {
    return typeof t == "function";
  }
  function qt(t) {
    if (t?.customFetchImpl) return t.customFetchImpl;
    if (typeof globalThis < "u" && ze(globalThis.fetch)) return globalThis.fetch;
    if (typeof window < "u" && ze(window.fetch)) return window.fetch;
    throw new Error("No fetch implementation found");
  }
  async function Zt(t) {
    let e = new Headers(t?.headers),
      r = await Wt(t);
    for (let [o, n] of Object.entries(r || {})) e.set(o, n);
    if (!e.has("content-type")) {
      let o = Jt(t?.body);
      o && e.set("content-type", o);
    }
    return e;
  }
  function Jt(t) {
    return We(t) ? "application/json" : null;
  }
  function Qt(t) {
    if (!t?.body) return null;
    let e = new Headers(t?.headers);
    if (We(t.body) && !e.has("content-type")) {
      for (let [r, o] of Object.entries(t?.body))
        o instanceof Date && (t.body[r] = o.toISOString());
      return JSON.stringify(t.body);
    }
    return t.body;
  }
  function Yt(t, e) {
    var r;
    if (e?.method) return e.method.toUpperCase();
    if (t.startsWith("@")) {
      let o = (r = t.split("@")[1]) == null ? void 0 : r.split("/")[0];
      return Ke.includes(o) ? o.toUpperCase() : e?.body ? "POST" : "GET";
    }
    return e?.body ? "POST" : "GET";
  }
  function Xt(t, e) {
    let r;
    return (
      !t?.signal && t?.timeout && (r = setTimeout(() => e?.abort(), t?.timeout)),
      {
        abortTimeout: r,
        clearTimeout: () => {
          r && clearTimeout(r);
        },
      }
    );
  }
  var er = class $e extends Error {
    constructor(e, r) {
      (super(r || JSON.stringify(e, null, 2)),
        (this.issues = e),
        Object.setPrototypeOf(this, $e.prototype));
    }
  };
  async function tr(t, e) {
    let r = await t["~standard"].validate(e);
    if (r.issues) throw new er(r.issues);
    return r.value;
  }
  var Ke = ["get", "post", "put", "patch", "delete"];
  function rr(t, e) {
    let { baseURL: r, params: o, query: n } = e || { query: {}, params: {}, baseURL: "" },
      a = t.startsWith("http") ? t.split("/").slice(0, 3).join("/") : r || "";
    if (t.startsWith("@")) {
      let S = t.toString().split("@")[1].split("/")[0];
      Ke.includes(S) && (t = t.replace(`@${S}/`, "/"));
    }
    a.endsWith("/") || (a += "/");
    let [i, u] = t.replace(a, "").split("?"),
      c = new URLSearchParams(u);
    for (let [S, E] of Object.entries(n || {})) E != null && c.set(S, String(E));
    if (o)
      if (Array.isArray(o)) {
        let S = i.split("/").filter((E) => E.startsWith(":"));
        for (let [E, oe] of S.entries()) {
          let H = o[E];
          i = i.replace(oe, H);
        }
      } else for (let [S, E] of Object.entries(o)) i = i.replace(`:${S}`, String(E));
    ((i = i.split("/").map(encodeURIComponent).join("/")), i.startsWith("/") && (i = i.slice(1)));
    let s = c.toString();
    return (
      (s = s.length > 0 ? `?${s}`.replace(/\+/g, "%20") : ""),
      a.startsWith("http") ? new URL(`${i}${s}`, a) : `${a}${i}${s}`
    );
  }
  var h = async (t, e) => {
    var r, o, n, a, i, u, c, s;
    let { hooks: p, url: S, options: E } = await jt(t, e),
      oe = qt(E),
      H = new AbortController(),
      ht = (r = E.signal) != null ? r : H.signal,
      pt = rr(S, E),
      mt = Qt(E),
      gt = await Zt(E),
      Et = Yt(S, E),
      m = D(w({}, E), { url: pt, headers: gt, body: mt, method: Et, signal: ht });
    for (let A of p.onRequest)
      if (A) {
        let b = await A(m);
        b instanceof Object && (m = b);
      }
    (("pipeTo" in m && typeof m.pipeTo == "function") ||
      typeof ((o = e?.body) == null ? void 0 : o.pipe) == "function") &&
      ("duplex" in m || (m.duplex = "half"));
    let { clearTimeout: yt } = Xt(E, H),
      d = await oe(m.url, m);
    yt();
    let Ee = { response: d, request: m };
    for (let A of p.onResponse)
      if (A) {
        let b = await A(
          D(w({}, Ee), {
            response: (n = e?.hookOptions) != null && n.cloneResponse ? d.clone() : d,
          })
        );
        b instanceof Response ? (d = b) : b instanceof Object && (d = b.response);
      }
    if (d.ok) {
      if (!(m.method !== "HEAD")) return { data: "", error: null };
      let b = Kt(d),
        T = { data: "", response: d, request: m };
      if (b === "json" || b === "text") {
        let P = await d.text(),
          St = await ((a = m.jsonParser) != null ? a : He)(P);
        T.data = St;
      } else T.data = await d[b]();
      m?.output && m.output && !m.disableValidation && (T.data = await tr(m.output, T.data));
      for (let P of p.onSuccess)
        P &&
          (await P(
            D(w({}, T), {
              response: (i = e?.hookOptions) != null && i.cloneResponse ? d.clone() : d,
            })
          ));
      return e?.throw ? T.data : { data: T.data, error: null };
    }
    let bt = (u = e?.jsonParser) != null ? u : He,
      z = await d.text(),
      ye = Vt(z),
      ne = ye ? await bt(z) : null,
      vt = {
        response: d,
        responseText: z,
        request: m,
        error: D(w({}, ne), { status: d.status, statusText: d.statusText }),
      };
    for (let A of p.onError)
      A &&
        (await A(
          D(w({}, vt), {
            response: (c = e?.hookOptions) != null && c.cloneResponse ? d.clone() : d,
          })
        ));
    if (e?.retry) {
      let A = zt(e.retry),
        b = (s = e.retryAttempt) != null ? s : 0;
      if (await A.shouldAttemptRetry(b, d)) {
        for (let P of p.onRetry) P && (await P(Ee));
        let T = A.getDelay(b);
        return (
          await new Promise((P) => setTimeout(P, T)),
          await h(t, D(w({}, e), { retryAttempt: b + 1 }))
        );
      }
    }
    if (e?.throw) throw new Bt(d.status, d.statusText, ye ? ne : z);
    return { data: null, error: D(w({}, ne), { status: d.status, statusText: d.statusText }) };
  };
  var f = class extends Error {
    constructor(r) {
      super(v(r));
      this.code = r;
    }
  };
  var or = "https://core.framerauth.com/v2",
    nr = "application/octet-stream",
    ar = (t) => {
      if (t instanceof Blob) return t;
      let e = typeof FormData < "u" && t instanceof FormData ? t.get("file") : t?.file;
      if (!(e instanceof Blob)) throw new f("IMAGE_REQUIRED");
      return e;
    },
    J = class {
      baseURL = null;
      useBearerAuth = !1;
      data;
      state;
      api;
      auth;
      constructor(e) {
        ((this.baseURL = null),
          (this.data = e.data),
          (this.state = e.state),
          (this.api = {
            fetchBookmarks: async () => {
              if (!this.baseURL) throw new f("CLIENT_NOT_INITIALIZED");
              let r = await h(`${this.baseURL}/profile/bookmarks`, { ...this.authOptions() });
              if (!r.data) return r;
              let o = new Set(r.data),
                n = {};
              for (let a of o) n[a] = !0;
              return { data: n, error: null };
            },
            fetchProject: async () => await h(`${or}/public/project/config`),
          }),
          (this.auth = {
            getSession: async () => {
              if (!this.baseURL) throw new f("CLIENT_NOT_INITIALIZED");
              let r = await h(`${this.baseURL}/get-session`, {
                method: "GET",
                ...this.authOptions(),
                query: { disableCookieCache: !0 },
              });
              return (
                r.data
                  ? (this.data.user.set(r.data.user),
                    this.data.session.set(r.data.session),
                    this.data.tags.set(r.data.user.tags ?? []))
                  : (this.data.user.set(null),
                    this.data.session.set(null),
                    this.data.tags.set([]),
                    this.data.bookmarks.set({}),
                    this.data.bearerToken.set(null)),
                r
              );
            },
            signUp: async (r) => {
              if (!this.baseURL) throw new f("CLIENT_NOT_INITIALIZED");
              let { fetchOptions: o, ...n } = r,
                a = this.authOptions(),
                i = { ...a, ...o, headers: { ...a.headers, ...o?.headers } },
                u = await h(`${this.baseURL}/sign-up/email`, {
                  ...i,
                  method: "POST",
                  body: n,
                  onSuccess: (c) => {
                    let s = c.response.headers.get("set-auth-token");
                    s && this.data.bearerToken.set(s);
                  },
                });
              return (
                u.error ||
                  (await this.auth.getSession(),
                  this.api.fetchBookmarks().then((c) => {
                    this.data.bookmarks.set(c.data ?? {});
                  })),
                u
              );
            },
            signIn: async (r) => {
              if (!this.baseURL) throw new f("CLIENT_NOT_INITIALIZED");
              let { fetchOptions: o, ...n } = r,
                a = this.authOptions(),
                i = { ...a, ...o, headers: { ...a.headers, ...o?.headers } },
                u = await h(`${this.baseURL}/sign-in/email`, {
                  ...i,
                  method: "POST",
                  body: n,
                  onSuccess: (c) => {
                    let s = c.response.headers.get("set-auth-token");
                    s && this.data.bearerToken.set(s);
                  },
                });
              return (
                u.error ||
                  (await this.auth.getSession(),
                  this.api.fetchBookmarks().then((c) => {
                    this.data.bookmarks.set(c.data ?? {});
                  })),
                u
              );
            },
            signInSocial: async (r) => {
              if (!this.baseURL) throw new f("CLIENT_NOT_INITIALIZED");
              let o = await h(`${this.baseURL}/sign-in/social`, {
                method: "POST",
                ...this.authOptions(),
                body: r,
              });
              return (o.data?.url && (window.location.href = o.data.url), o);
            },
            signOut: async (r) => {
              if (!this.baseURL) throw new f("CLIENT_NOT_INITIALIZED");
              let o = await h(`${this.baseURL}/sign-out`, {
                method: "POST",
                ...this.authOptions(),
                body: {},
              });
              return (
                this.data.user.set(null),
                this.data.session.set(null),
                this.data.tags.set([]),
                this.data.bookmarks.set({}),
                this.data.bearerToken.set(null),
                r?.redirectTo && (window.location.href = r.redirectTo),
                o
              );
            },
            sendOTP: async (r) => {
              if (!this.baseURL) throw new f("CLIENT_NOT_INITIALIZED");
              let o = `${this.baseURL}/email-otp/send-verification-otp`;
              return await h(o, { body: r, ...this.authOptions(), method: "POST" });
            },
            signInOTP: async (r) => {
              if (!this.baseURL) throw new f("CLIENT_NOT_INITIALIZED");
              let o = `${this.baseURL}/sign-in/email-otp`,
                n = await h(o, {
                  body: r,
                  ...this.authOptions(),
                  method: "POST",
                  onSuccess: (a) => {
                    let i = a.response.headers.get("set-auth-token");
                    i && this.data.bearerToken.set(i);
                  },
                });
              return (
                n.error ||
                  (await this.auth.getSession(),
                  this.api.fetchBookmarks().then((a) => {
                    this.data.bookmarks.set(a.data ?? {});
                  })),
                n
              );
            },
            updateProfile: async (r) => {
              if (!this.baseURL) throw new f("CLIENT_NOT_INITIALIZED");
              let o = `${this.baseURL}/profile`;
              return await h(o, { body: r, ...this.authOptions(), method: "PATCH" });
            },
            updateProfilePicture: async (r) => {
              if (!this.baseURL) throw new f("CLIENT_NOT_INITIALIZED");
              let o = `${this.baseURL}/profile/avatar`,
                n = this.authOptions();
              return await h(o, {
                ...n,
                method: "POST",
                headers: { ...n.headers, "Content-Type": nr },
                body: ar(r),
              });
            },
            createBookmark: async (r) => {
              if (!this.baseURL) throw new f("CLIENT_NOT_INITIALIZED");
              let o = `${this.baseURL}/profile/bookmarks`;
              return await h(o, { body: r, ...this.authOptions(), method: "POST" });
            },
            deleteBookmark: async (r) => {
              if (!this.baseURL) throw new f("CLIENT_NOT_INITIALIZED");
              let o = `${this.baseURL}/profile/bookmarks/${r.bookmark_type}/${r.id}`;
              return await h(o, { ...this.authOptions(), method: "DELETE" });
            },
            sendForgotPasswordEmail: async (r) => {
              if (!this.baseURL) throw new f("CLIENT_NOT_INITIALIZED");
              let o = `${this.baseURL}/request-password-reset`;
              return await h(o, { body: r, ...this.authOptions(), method: "POST" });
            },
            resetPassword: async (r) => {
              if (!this.baseURL) throw new f("CLIENT_NOT_INITIALIZED");
              let o = `${this.baseURL}/reset-password`;
              return await h(o, { body: r, ...this.authOptions(), method: "POST" });
            },
            storeCheckout: async (r) => {
              if (!this.baseURL) throw new f("CLIENT_NOT_INITIALIZED");
              let o = `${this.baseURL}/store/checkout/session`;
              return await h(o, { body: r, ...this.authOptions(), method: "POST" });
            },
            storePortal: async (r) => {
              if (!this.baseURL) throw new f("CLIENT_NOT_INITIALIZED");
              let o = `${this.baseURL}/plugins/${r.pluginId}/portal`,
                n = this.authOptions();
              return await h(o, {
                ...n,
                method: "GET",
                headers: { ...n.headers, Accept: "application/json" },
                query: r.returnURL ? { returnURL: r.returnURL } : void 0,
              });
            },
            sendVerificationEmail: async (r) => {
              if (!this.baseURL) throw new f("CLIENT_NOT_INITIALIZED");
              let o = `${this.baseURL}/send-verification-email`;
              return await h(o, { body: r, ...this.authOptions(), method: "POST" });
            },
            exchangeOneTimeToken: async (r) => {
              if (!this.baseURL) throw new f("CLIENT_NOT_INITIALIZED");
              let o = await h(`${this.baseURL}/one-time-token/verify`, {
                method: "POST",
                body: { token: r },
              });
              return (o.data?.session?.token && this.data.bearerToken.set(o.data.session.token), o);
            },
          }));
      }
      updateBaseURL(e) {
        this.baseURL = e;
      }
      updateAuthMode(e) {
        this.useBearerAuth = e;
      }
      async handleOTTFromURL() {
        if (!this.useBearerAuth) return;
        let e = new URLSearchParams(window.location.search),
          r = e.get("ott");
        if (!r) return;
        e.delete("ott");
        let o = e.size
          ? `${window.location.pathname}?${e.toString()}${window.location.hash}`
          : `${window.location.pathname}${window.location.hash}`;
        (history.replaceState(null, "", o), await this.auth.exchangeOneTimeToken(r));
      }
      authOptions() {
        if (this.useBearerAuth) {
          let e = this.data.bearerToken.get();
          return e ? { headers: { Authorization: `Bearer ${e}` } } : {};
        }
        return { credentials: "include" };
      }
    };
  var Ve = N("fa-tags", [], {
      encode: R({ obfuscate: !0 }),
      decode: O({ deobfuscate: !0, fallback: [] }),
    }),
    qe = y(!1);
  function Ze(t) {
    return Array.isArray(t)
      ? t.length === 0
        ? !0
        : t.every(
            (e) =>
              e !== null &&
              typeof e == "object" &&
              typeof e.id == "string" &&
              typeof e.name == "string"
          )
      : !1;
  }
  function ir(t) {
    if (!t || typeof t != "object") return !1;
    let e = t;
    return typeof e.id != "string" ||
      typeof e.email != "string" ||
      typeof e.name != "string" ||
      typeof e.email_verified != "boolean" ||
      !(e.created_at instanceof Date || typeof e.created_at == "string") ||
      !(e.updated_at instanceof Date || typeof e.updated_at == "string")
      ? !1
      : Ze(e.tags);
  }
  function sr(t) {
    if (!t || typeof t != "object") return !1;
    let e = t;
    return (
      typeof e.id == "string" &&
      typeof e.user_id == "string" &&
      typeof e.token == "string" &&
      (e.expires_at instanceof Date || typeof e.expires_at == "string") &&
      (e.created_at instanceof Date || typeof e.created_at == "string") &&
      (e.updated_at instanceof Date || typeof e.updated_at == "string")
    );
  }
  function Je(t) {
    if (!t || typeof t != "object") return null;
    let e = t;
    return (Ze(e.tags) || (e.tags = []), ir(e) ? e : null);
  }
  function Qe(t) {
    return sr(t) ? t : null;
  }
  function lr(t) {
    return !t || typeof t != "object" || Array.isArray(t)
      ? !1
      : Object.entries(t).every(([e, r]) => typeof e == "string" && typeof r == "boolean");
  }
  function Ye(t) {
    return !t || typeof t != "object" || Array.isArray(t) ? {} : lr(t) ? t : {};
  }
  var Xe = N("fa-user", null, {
      encode: R({ obfuscate: !0 }),
      decode: O({ deobfuscate: !0, fallback: null, validator: Je }),
    }),
    et = y(!1);
  var tt = N("fa-session", null, {
      encode: R({ obfuscate: !0 }),
      decode: O({ deobfuscate: !0, fallback: null, validator: Qe }),
    }),
    rt = y(!1);
  var ot = y(!0);
  var cr = {
      lock: `
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16">
      <path
        d="M 2 7.5 L 14 7.5 L 14 12.5 C 14 14.157 12.657 15.5 11 15.5 L 5 15.5 C 3.343 15.5 2 14.157 2 12.5 Z"
        fill="currentColor"
      ></path>
      <path
        d="M 3 6.5 C 3 3.739 5.239 1.5 8 1.5 L 8 1.5 C 10.761 1.5 13 3.739 13 6.5 L 13 9.5 C 13 12.261 10.761 14.5 8 14.5 L 8 14.5 C 5.239 14.5 3 12.261 3 9.5 Z"
        fill="transparent"
        stroke-width="2"
        stroke="currentColor"
      ></path>
    </svg>
  `,
      warning: `
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16">
      <path
        d="M 6.7 1.75 C 7.278 0.75 8.722 0.75 9.3 1.75 L 15.36 12.25 C 15.938 13.25 15.216 14.5 14.061 14.5 L 1.939 14.5 C 0.784 14.5 0.062 13.25 0.64 12.25 Z"
        fill="transparent"
        stroke-width="1.5"
        stroke="currentColor"
        stroke-linejoin="round"
      ></path>
      <path
        d="M 8 5 L 8 9"
        fill="transparent"
        stroke-width="1.5"
        stroke="currentColor"
        stroke-linecap="round"
      ></path>
      <path
        d="M 8 11.75 L 8 11.75"
        fill="transparent"
        stroke-width="1.75"
        stroke="currentColor"
        stroke-linecap="round"
      ></path>
    </svg>
  `,
    },
    se = class t extends HTMLElement {
      static styles = `
    :host {
      --color-primary: #f9f9f9;
      --color-secondary: #333333;
      --color-tertiary: #777777;
      --color-sheet: #ffffff;
      --color-border: #ffffff;
      --button-background-color: #f2f2f2;
      --button-background-hover-color: #ededed;
      --button-background-active-color: #e8e8e8;
      --button-title-color: #333333;
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100dvh;
      min-height: 100vh;
      background-color: var(--color-primary, white);
      font-family: inherit;
      z-index: 2147483647;
      overflow: hidden;
      visibility: visible;
    }

    :host([theme="warning"]) {
      --color-sheet: #fff7f0;
      --color-border: #c77126;
      --color-heading: #c77126;
      --color-secondary: #c77126;
      --button-background-color: #c77126;
      --button-background-hover-color: #b3671f;
      --button-background-active-color: #9e5b1b;
      --button-title-color: #ffffff;
    }

    .section {
      width: 100%;
      height: 100%;
      display: flex;
      justify-content: center;
      align-items: center;
      outline: none;
    }

    main {
      margin: 15px;
      box-sizing: border-box;
      max-width: 320px;
      width: 100%;
      display: flex;
      align-items: center;
      flex-direction: column;
      background: var(--color-sheet);
      padding: 30px;
      border-radius: 25px;
      box-shadow: rgba(0, 0, 0, 0.07) 0px 0.602187px 0.602187px -1.25px,
        rgba(0, 0, 0, 0.063) 0px 2.28853px 2.28853px -2.5px,
        rgba(0, 0, 0, 0.024) 0px 10px 10px -3.75px;
      border: 1px solid var(--color-border);
    }

    .icon {
      margin-bottom: 15px;
      color: var(--color-secondary);
    }

    .heading {
      color: var(--color-heading, var(--color-secondary));
      margin-bottom: 8px;
      line-height: 1.4em;
      text-align: center;
      font-size: 16px;
      font-weight: 600;
    }

    .description {
      color: var(--color-tertiary);
      margin-bottom: 30px;
      line-height: 1.4em;
      text-align: center;
      font-size: 14px;
      font-weight: 400;
      white-space: pre-line;
    }

    #container {
      display: flex;
      flex-direction: column;
      align-items: center;
      width: 100%;
    }

    .btn--action {
      position: relative;
      height: 40px;
      width: 100%;
      padding: 0 10px 1px;
      border: none;
      margin: 0;
      z-index: 0;
      overflow: hidden;
      box-sizing: border-box;
      background-color: var(--button-background-color);
      border-radius: 8px;
      color: var(--button-title-color);
      cursor: pointer;
      font-family: inherit;
      font-size: 14px;
      font-weight: 500;
      text-decoration: none;
      transition: none;
      display: flex;
      justify-content: center;
      align-items: center;
    }

    .btn--action::before {
      position: absolute;
      z-index: -100;
      top: 0;
      left: 0;
      display: block;
      width: 100%;
      height: 100%;
      border-radius: inherit;
      content: "";
      opacity: 0;
      transition: opacity 0.2s;
    }

    .btn--action:not(:disabled):hover::before {
      opacity: 1;
      background-color: var(--button-background-hover-color);
    }

    .btn--action:not(:disabled):active::before {
      opacity: 1;
      background-color: var(--button-background-active-color);
    }
  `;
      shadow;
      config = {
        heading: "",
        message: v("ACCESS_DENIED"),
        actionLabel: "",
        actionHref: "",
        icon: "lock",
      };
      onAction;
      handleAction = () => {
        this.onAction?.();
      };
      static get observedAttributes() {
        return ["heading", "message", "action-label", "action-href", "icon"];
      }
      constructor() {
        (super(), (this.shadow = this.attachShadow({ mode: "closed" })));
      }
      attributeChangedCallback(e, r, o) {
        switch (e) {
          case "heading":
            this.config.heading = o || "";
            break;
          case "message":
            this.config.message =
              o || v("ACCESS_DENIED", void 0, this.lang ? x(this.lang) : void 0);
            break;
          case "action-label":
            this.config.actionLabel = o || "";
            break;
          case "action-href":
            this.config.actionHref = o || "";
            break;
          case "icon":
            this.config.icon = o === "warning" ? "warning" : "lock";
            break;
        }
        this.isConnected && this.render();
      }
      connectedCallback() {
        ((this.style.fontFamily = getComputedStyle(document.body).fontFamily),
          this.render(),
          this.focusInitial());
      }
      focusInitial() {
        (
          this.shadow.querySelector(".btn--action") ?? this.shadow.querySelector(".section")
        )?.focus();
      }
      renderAction() {
        return this.config.actionLabel
          ? this.config.actionHref
            ? '<a class="btn--action" target="_blank" rel="noopener noreferrer"></a>'
            : this.onAction
              ? '<button class="btn--action" type="button"></button>'
              : ""
          : "";
      }
      render() {
        let e = this.config.heading.length > 0,
          r = e
            ? 'aria-labelledby="fa-overlay-heading" aria-describedby="fa-overlay-description"'
            : 'aria-labelledby="fa-overlay-description"',
          o = document.createElement("template");
        ((o.innerHTML = `
      <style>${t.styles}</style>
      <div class="section" role="dialog" aria-modal="true" tabindex="-1" ${r}>
        <main>
          <div class="icon" aria-hidden="true">${cr[this.config.icon]}</div>
          <div id="container">
            ${e ? '<div class="heading" id="fa-overlay-heading"></div>' : ""}
            <div class="description" id="fa-overlay-description"></div>
            ${this.renderAction()}
          </div>
        </main>
      </div>
    `),
          this.shadow.replaceChildren(o.content.cloneNode(!0)));
        let n = this.shadow.querySelector(".heading");
        n && (n.textContent = this.config.heading);
        let a = this.shadow.querySelector(".description");
        a && (a.textContent = this.config.message);
        let i = this.shadow.querySelector(".btn--action");
        i &&
          ((i.textContent = this.config.actionLabel),
          i instanceof HTMLAnchorElement
            ? (i.href = this.config.actionHref)
            : i.addEventListener("click", this.handleAction));
      }
    },
    le = "fa-overlay";
  function ur() {
    customElements.get(le) || customElements.define(le, se);
  }
  function j(t) {
    ur();
    let e = document.createElement(le);
    return (
      (e.lang = t.locale ?? F()),
      (e.dir = t.dir ?? B()),
      t.onAction && (e.onAction = t.onAction),
      t.heading && e.setAttribute("heading", t.heading),
      e.setAttribute("message", t.message),
      t.actionLabel && e.setAttribute("action-label", t.actionLabel),
      t.actionHref && e.setAttribute("action-href", t.actionHref),
      t.icon && e.setAttribute("icon", t.icon),
      t.theme && e.setAttribute("theme", t.theme),
      e
    );
  }
  function _() {
    document.body.style.visibility = "hidden";
  }
  function L() {
    document.body.style.visibility = "visible";
  }
  var dr = "/sign-in",
    Q = null;
  function Y(t, e) {
    let o = document.querySelector(`meta[name="${t}"]`)?.content.trim();
    return o || (e && document.querySelector(`meta[name="${e}"]`)?.content.trim()) || null;
  }
  function fr(t) {
    return t
      ? t
          .split(",")
          .map((e) => e.trim())
          .filter(Boolean)
      : [];
  }
  function ce() {
    if (Q) return Q;
    let t = Y("fa:access-denied-message");
    return (
      (Q = {
        errorPath: g(Y("fa:error-path", "framerauth:error-path") ?? dr),
        boostPatterns: fr(Y("fa:boost", "framerauth:boost")),
        router: Y("fa:router"),
        accessDeniedMessageOverride: t ?? void 0,
      }),
      Q
    );
  }
  function hr() {
    return ce().errorPath;
  }
  function g(t) {
    let r = (t ?? "").trim();
    if (r.includes("://"))
      try {
        r = new URL(r).pathname;
      } catch {}
    return (
      (r = r.split("#")[0] ?? ""),
      (r = r.split("?")[0] ?? ""),
      r.length === 0 && (r = "/"),
      r.startsWith("/") || (r = `/${r}`),
      r !== "/" && r.endsWith("/") && (r = r.slice(0, -1)),
      r
    );
  }
  function pr(t, e) {
    return g(t) === g(e);
  }
  function X(t = window.location.pathname) {
    return g(t) === "/";
  }
  function M(t = window.location.pathname, e = hr()) {
    return pr(t, e);
  }
  function nt(t) {
    return t.some((e) => {
      let r = e.trim();
      return r === "*" || r === "/*";
    });
  }
  function at(t) {
    let e = t
      .map((r) => r.trim())
      .filter(Boolean)
      .map((r) => {
        if (r === "*" || r === "/*") return { kind: "all" };
        let o = r.startsWith("/") ? r : `/${r}`;
        return o.endsWith("/**")
          ? { kind: "deep", base: g(o.slice(0, -3)) }
          : o.endsWith("/*")
            ? { kind: "oneSegment", base: g(o.slice(0, -2)) }
            : o.endsWith("*")
              ? { kind: "prefixPathSegment", base: g(o.slice(0, -1)) }
              : { kind: "exact", base: g(o) };
      });
    return (r) => {
      let o = g(r);
      return e.some((n) => {
        if (n.kind === "all") return !0;
        if (n.kind === "exact") return o === n.base;
        if (n.kind === "deep") return o.startsWith(`${n.base}/`);
        if (n.kind === "oneSegment") {
          if (!o.startsWith(`${n.base}/`)) return !1;
          let a = o.slice(n.base.length + 1);
          return a.length > 0 && !a.includes("/");
        }
        return o === n.base || o.startsWith(`${n.base}/`);
      });
    };
  }
  var ee = class {
    hasAccess;
    isPublicPath;
    errorPath;
    forceFallbackOverlay;
    accessDeniedMessage;
    onError;
    originalPushState;
    originalReplaceState;
    isMonkeyPatched = !1;
    navigationHandler = null;
    navigationSuccessHandler = null;
    fallbackPopStateHandler = null;
    lockedOverlay = null;
    shouldReloadAfterErrorRedirect = !1;
    isObservingNavigation = !1;
    constructor(e) {
      ((this.hasAccess = e.hasAccess),
        (this.isPublicPath = e.isPublicPath),
        (this.errorPath = e.errorPath),
        (this.forceFallbackOverlay = e.forceFallbackOverlay),
        (this.accessDeniedMessage = e.accessDeniedMessage),
        (this.onError = e.onError),
        (this.originalPushState = history.pushState.bind(history)),
        (this.originalReplaceState = history.replaceState.bind(history)));
    }
    normalizeToPath(e) {
      if (e instanceof URL) return g(e.pathname);
      if (e.startsWith("./")) return g(e.slice(1));
      if (e.startsWith("/")) return g(e);
      try {
        let r = new URL(e);
        return g(r.pathname);
      } catch {
        return g(e.startsWith("/") ? e : "/" + e);
      }
    }
    normalizePathInput(e) {
      let r = e.startsWith("/") ? e : `/${e}`;
      return g(r);
    }
    checkAccess(e) {
      let r = this.normalizePathInput(e);
      if (M(r, this.errorPath) || this.isPublicPath(r)) return !0;
      try {
        return this.hasAccess(r);
      } catch {
        return !1;
      }
    }
    isOnErrorPage() {
      let e = this.normalizePathInput(window.location.pathname);
      return M(e, this.errorPath);
    }
    redirectToError() {
      if (this.isOnErrorPage()) {
        L();
        return;
      }
      window.location.replace(this.errorPath);
    }
    handleAccessDenied(e) {
      (e && this.onError && this.onError(e), this.redirectToError());
    }
    monkeyPatchHistory() {
      if (this.isMonkeyPatched) return;
      let e = this;
      ((history.pushState = function (r, o, n) {
        if (n) {
          let a = e.normalizeToPath(n);
          e.checkAccess(a) || (_(), e.isObservingNavigation || e.renderLockedOverlay());
        }
        return e.originalPushState.call(this, r, o, n);
      }),
        (history.replaceState = function (r, o, n) {
          if (n) {
            let a = e.normalizeToPath(n);
            e.checkAccess(a) || (_(), e.isObservingNavigation || e.renderLockedOverlay());
          }
          return e.originalReplaceState.call(this, r, o, n);
        }),
        (this.isMonkeyPatched = !0));
    }
    startObservingNavigation() {
      if (this.forceFallbackOverlay) return !1;
      let e = window.navigation;
      return !e || this.navigationHandler
        ? !1
        : ((this.navigationHandler = (r) => {
            let o = r,
              n = o.destination?.url;
            if (!n) return;
            let a = new URL(n);
            if (!(a.origin !== window.location.origin || this.checkAccess(a.pathname))) {
              if ((_(), o.canIntercept && r.cancelable && typeof o.intercept == "function")) {
                o.intercept({
                  precommitHandler: (u) => {
                    (u.redirect(this.errorPath, {
                      history: o.navigationType === "push" ? "push" : "replace",
                    }),
                      (this.shouldReloadAfterErrorRedirect = !0));
                  },
                });
                return;
              }
              this.renderLockedOverlay();
            }
          }),
          (this.navigationSuccessHandler = () => {
            this.shouldReloadAfterErrorRedirect &&
              this.isOnErrorPage() &&
              ((this.shouldReloadAfterErrorRedirect = !1), window.location.reload());
          }),
          e.addEventListener("navigate", this.navigationHandler),
          e.addEventListener("navigatesuccess", this.navigationSuccessHandler),
          (this.isObservingNavigation = !0),
          !0);
    }
    stopObservingNavigation() {
      let e = window.navigation;
      !e ||
        !this.navigationHandler ||
        (e.removeEventListener("navigate", this.navigationHandler),
        this.navigationSuccessHandler &&
          e.removeEventListener("navigatesuccess", this.navigationSuccessHandler),
        (this.navigationHandler = null),
        (this.navigationSuccessHandler = null),
        (this.shouldReloadAfterErrorRedirect = !1),
        (this.isObservingNavigation = !1));
    }
    startObservingFallbackPopState() {
      this.fallbackPopStateHandler ||
        ((this.fallbackPopStateHandler = () => {
          if (!this.checkAccess(window.location.pathname)) {
            (_(), this.renderLockedOverlay());
            return;
          }
          (this.removeLockedOverlay(), L());
        }),
        window.addEventListener("popstate", this.fallbackPopStateHandler));
    }
    stopObservingFallbackPopState() {
      this.fallbackPopStateHandler &&
        (window.removeEventListener("popstate", this.fallbackPopStateHandler),
        (this.fallbackPopStateHandler = null));
    }
    renderLockedOverlay() {
      if (this.lockedOverlay) return;
      this.startObservingFallbackPopState();
      let e = j({
        message: this.accessDeniedMessage ?? v("ACCESS_DENIED"),
        actionLabel: v("BACK"),
        onAction: () => history.back(),
      });
      ((e.id = "fa-access-denied"),
        document.documentElement.appendChild(e),
        (this.lockedOverlay = e));
    }
    removeLockedOverlay() {
      (this.lockedOverlay?.remove(), (this.lockedOverlay = null));
    }
    restoreHistory() {
      this.isMonkeyPatched &&
        ((history.pushState = this.originalPushState),
        (history.replaceState = this.originalReplaceState),
        (this.isMonkeyPatched = !1));
    }
    start() {
      (this.stop(), this.startObservingNavigation(), this.monkeyPatchHistory());
    }
    stop() {
      (this.restoreHistory(),
        this.stopObservingNavigation(),
        this.stopObservingFallbackPopState(),
        this.removeLockedOverlay(),
        L());
    }
  };
  var it = N("fa-bookmarks", V(), {
      encode: R({ obfuscate: !0 }),
      decode: O({ deobfuscate: !0, fallback: {}, validator: Ye }),
    }),
    st = y(!1);
  var lt = N("fa-bearer-token", null, {
    encode: R({ obfuscate: !0 }),
    decode: O({ deobfuscate: !0, fallback: null }),
  });
  var ct = (t, e) => {
    let r = g(e),
      o = t.data.user.get(),
      n = t.data.session.get(),
      a = t.data.project.get();
    if (!a) return !1;
    if (!Object.prototype.hasOwnProperty.call(a.pages, r)) return !0;
    if (!o || !n) return !1;
    let u = a.pages[r];
    return u.length === 0 ? !0 : u.some((c) => o.tags.find((s) => s.id === c));
  };
  console.log("FramerAuth SDK (JavaScript): 2.4.0");
  var mr = "/v2",
    gr = 0,
    ut = "https://frameauth.com/guides-v2/configuration-error",
    Er = "https://app.frameauth.com",
    l = new J({
      data: { user: Xe, project: q, tags: Ve, bookmarks: it, session: tt, bearerToken: lt },
      state: {
        initializing: ot,
        userLoading: et,
        projectLoading: Ne,
        tagsLoading: qe,
        bookmarksLoading: st,
        sessionLoading: rt,
      },
    });
  window.FramerAuth = l;
  var U = ce(),
    dt = at(U.boostPatterns),
    yr = nt(U.boostPatterns),
    G = null,
    ue = !1,
    de = !1;
  function fe(t) {
    return t?.status === 404;
  }
  function he(t) {
    return t?.status === 403;
  }
  function br() {
    return ue || de;
  }
  function pe() {
    if (de) return;
    de = !0;
    let t = F(),
      e = B();
    (l.data.project.set(null), l.state.projectLoading.set(!1), G?.stop(), (G = null), _());
    let r = j({
      heading: v("SUSPENDED_HEADING", void 0, t),
      message: v("SUSPENDED_MESSAGE", void 0, t),
      actionLabel: v("SUSPENDED_ACTION", void 0, t),
      actionHref: Er,
      icon: "warning",
      theme: "warning",
      locale: t,
      dir: e,
    });
    ((r.id = "fa-project-suspended"), document.documentElement.appendChild(r));
  }
  function me() {
    if (ue) return;
    ue = !0;
    let t = F(),
      e = B();
    if ((l.data.project.set(null), l.state.projectLoading.set(!1), X())) {
      (console.warn(
        `FramerAuth: this domain is not linked to a FramerAuth project. The home page is shown signed-out; other pages show a warning. Fix: ${ut}`
      ),
        G || re(),
        L());
      return;
    }
    (G?.stop(), (G = null), _());
    let r = j({
      heading: v("NOT_CONFIGURED_HEADING", void 0, t),
      message: v("NOT_CONFIGURED_MESSAGE", void 0, t),
      actionLabel: v("NOT_CONFIGURED_ACTION", void 0, t),
      actionHref: ut,
      icon: "warning",
      theme: "warning",
      locale: t,
      dir: e,
    });
    ((r.id = "fa-project-not-configured"), document.documentElement.appendChild(r));
  }
  function vr() {
    return M() || yr ? !0 : l.data.project.get() !== null && dt(window.location.pathname);
  }
  function te(t) {
    let e = ft(t);
    if (!e) throw new Error("Unable to initialize FramerAuth: project tenantHost is missing");
    (l.updateBaseURL(`https://${e}${mr}`), l.updateAuthMode(Sr(t)));
  }
  function Sr(t) {
    return t.sessionTransport === "bearer";
  }
  function ft(t) {
    if (t.customDomain) return t.customDomain;
    let e = Ar(t);
    return e ? `${t.slug}.${e}` : null;
  }
  function Ar(t) {
    return gr || t.tenantHost || null;
  }
  function ge() {
    l.api.fetchBookmarks().then(({ data: t }) => {
      l.data.bookmarks.set(t ?? {});
    });
  }
  function Nr() {
    return new ee({
      hasAccess: (t) => ct(l, t),
      isPublicPath: (t) => X(t) || dt(t),
      errorPath: U.errorPath,
      forceFallbackOverlay: U.router === "overlay",
      accessDeniedMessage: U.accessDeniedMessageOverride,
      onError: (t) => {
        console.error("[Router] Error in router:", t);
      },
    });
  }
  function re() {
    let t = Nr();
    return t.checkAccess(window.location.pathname)
      ? (t.start(), (G = t), !0)
      : (t.handleAccessDenied(), !1);
  }
  function Rr() {
    let t = l.data.project.get();
    return (
      t && ft(t)
        ? (te(t),
          l.api
            .fetchProject()
            .then((e) => {
              e.data
                ? (l.data.project.set(e.data), te(e.data))
                : fe(e.error)
                  ? me()
                  : he(e.error) && pe();
            })
            .catch((e) => {
              console.error("Failed to refresh FramerAuth project:", e);
            }),
          l
            .handleOTTFromURL()
            .then(() => (br() ? null : l.auth.getSession()))
            .then((e) => {
              e && e.data !== null && ge();
            })
            .catch((e) => {
              console.error("Failed to refresh FramerAuth session:", e);
            }))
        : (l.state.projectLoading.set(!0),
          l.api
            .fetchProject()
            .then((e) => {
              if (e.data)
                return (
                  l.data.project.set(e.data),
                  te(e.data),
                  l.state.projectLoading.set(!1),
                  l.handleOTTFromURL().then(() => l.auth.getSession())
                );
              if (fe(e.error)) {
                me();
                return;
              }
              if (he(e.error)) {
                pe();
                return;
              }
              l.state.projectLoading.set(!1);
            })
            .then((e) => {
              e && e.data !== null && ge();
            })
            .catch((e) => {
              (console.error("Failed to initialize FramerAuth in the background:", e),
                l.state.projectLoading.set(!1));
            })),
      re()
    );
  }
  async function Or() {
    _();
    let t = l.data.project.get(),
      e = await l.api.fetchProject();
    if (e.data) ((t = e.data), l.data.project.set(t));
    else {
      if (fe(e.error)) return (me(), !1);
      if (he(e.error)) return (pe(), !1);
      if (!t) throw new Error(e.error.message || "Unable to load FramerAuth project!");
    }
    (te(t), await l.handleOTTFromURL(), (await l.auth.getSession()).data !== null && ge());
    let o = re();
    return (o && L(), o);
  }
  async function Ir() {
    l.state.initializing.set(!0);
    try {
      (vr() ? Rr() : await Or()) && window.dispatchEvent(new CustomEvent("framerauth:initialized"));
    } catch (t) {
      (console.error("Failed to initialize FramerAuth:", t),
        X() || M(window.location.pathname, U.errorPath)
          ? (re(), L())
          : window.location.replace(U.errorPath),
        window.dispatchEvent(
          new CustomEvent("framerauth:initialization-failed", { detail: { error: t } })
        ));
    } finally {
      l.state.initializing.set(!1);
    }
  }
  Ir();
})();
