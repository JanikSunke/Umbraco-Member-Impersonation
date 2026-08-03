var W = Object.defineProperty;
var R = (r) => {
  throw TypeError(r);
};
var z = (r, e, t) => e in r ? W(r, e, { enumerable: !0, configurable: !0, writable: !0, value: t }) : r[e] = t;
var j = (r, e, t) => z(r, typeof e != "symbol" ? e + "" : e, t), S = (r, e, t) => e.has(r) || R("Cannot " + t);
var D = (r, e, t) => (S(r, e, "read from private field"), t ? t.call(r) : e.get(r)), C = (r, e, t) => e.has(r) ? R("Cannot add the same private member more than once") : e instanceof WeakSet ? e.add(r) : e.set(r, t), T = (r, e, t, c) => (S(r, e, "write to private field"), c ? c.call(r, t) : e.set(r, t), t);
import { UMB_MEMBER_ENTITY_TYPE as H } from "@umbraco-cms/backoffice/member";
import { UmbEntityActionBase as V } from "@umbraco-cms/backoffice/entity-action";
import { UmbModalToken as L, UMB_MODAL_MANAGER_CONTEXT as J } from "@umbraco-cms/backoffice/modal";
import { UmbContextBase as X } from "@umbraco-cms/backoffice/class-api";
import { UmbContextToken as G } from "@umbraco-cms/backoffice/context-api";
import { UmbBasicState as K } from "@umbraco-cms/backoffice/observable-api";
import { UmbConditionBase as Y } from "@umbraco-cms/backoffice/extension-registry";
import { UMB_CURRENT_USER_CONTEXT as Q } from "@umbraco-cms/backoffice/current-user";
const F = {
  name: "Impersonation Entrypoint",
  alias: "Impersonation.Entrypoint",
  type: "backofficeEntryPoint",
  js: () => import("./entrypoint-CYkShyX7.js")
}, Z = [F], ee = [
  {
    type: "modal",
    alias: "member.impersonation.modal",
    name: "Member custom modal",
    js: () => import("./modal-element-B0qOfFkj.js")
  }
], te = [...ee], re = new L(
  "member.impersonation.modal",
  {
    modal: {
      type: "sidebar",
      size: "medium"
    }
  }
);
var ae = async (r, e) => {
  let t = typeof e == "function" ? await e(r) : e;
  if (t) return r.scheme === "bearer" ? `Bearer ${t}` : r.scheme === "basic" ? `Basic ${btoa(t)}` : t;
}, ce = { bodySerializer: (r) => JSON.stringify(r, (e, t) => typeof t == "bigint" ? t.toString() : t) }, ne = (r) => {
  switch (r) {
    case "label":
      return ".";
    case "matrix":
      return ";";
    case "simple":
      return ",";
    default:
      return "&";
  }
}, ue = (r) => {
  switch (r) {
    case "form":
      return ",";
    case "pipeDelimited":
      return "|";
    case "spaceDelimited":
      return "%20";
    default:
      return ",";
  }
}, ie = (r) => {
  switch (r) {
    case "label":
      return ".";
    case "matrix":
      return ";";
    case "simple":
      return ",";
    default:
      return "&";
  }
}, E = ({ allowReserved: r, explode: e, name: t, style: c, value: u }) => {
  if (!e) {
    let a = (r ? u : u.map((m) => encodeURIComponent(m))).join(ue(c));
    switch (c) {
      case "label":
        return `.${a}`;
      case "matrix":
        return `;${t}=${a}`;
      case "simple":
        return a;
      default:
        return `${t}=${a}`;
    }
  }
  let s = ne(c), n = u.map((a) => c === "label" || c === "simple" ? r ? a : encodeURIComponent(a) : I({ allowReserved: r, name: t, value: a })).join(s);
  return c === "label" || c === "matrix" ? s + n : n;
}, I = ({ allowReserved: r, name: e, value: t }) => {
  if (t == null) return "";
  if (typeof t == "object") throw new Error("Deeply-nested arrays/objects aren’t supported. Provide your own `querySerializer()` to handle these.");
  return `${e}=${r ? t : encodeURIComponent(t)}`;
}, O = ({ allowReserved: r, explode: e, name: t, style: c, value: u }) => {
  if (u instanceof Date) return `${t}=${u.toISOString()}`;
  if (c !== "deepObject" && !e) {
    let a = [];
    Object.entries(u).forEach(([o, h]) => {
      a = [...a, o, r ? h : encodeURIComponent(h)];
    });
    let m = a.join(",");
    switch (c) {
      case "form":
        return `${t}=${m}`;
      case "label":
        return `.${m}`;
      case "matrix":
        return `;${t}=${m}`;
      default:
        return m;
    }
  }
  let s = ie(c), n = Object.entries(u).map(([a, m]) => I({ allowReserved: r, name: c === "deepObject" ? `${t}[${a}]` : a, value: m })).join(s);
  return c === "label" || c === "matrix" ? s + n : n;
}, se = /\{[^{}]+\}/g, me = ({ path: r, url: e }) => {
  let t = e, c = e.match(se);
  if (c) for (let u of c) {
    let s = !1, n = u.substring(1, u.length - 1), a = "simple";
    n.endsWith("*") && (s = !0, n = n.substring(0, n.length - 1)), n.startsWith(".") ? (n = n.substring(1), a = "label") : n.startsWith(";") && (n = n.substring(1), a = "matrix");
    let m = r[n];
    if (m == null) continue;
    if (Array.isArray(m)) {
      t = t.replace(u, E({ explode: s, name: n, style: a, value: m }));
      continue;
    }
    if (typeof m == "object") {
      t = t.replace(u, O({ explode: s, name: n, style: a, value: m }));
      continue;
    }
    if (a === "matrix") {
      t = t.replace(u, `;${I({ name: n, value: m })}`);
      continue;
    }
    let o = encodeURIComponent(a === "label" ? `.${m}` : m);
    t = t.replace(u, o);
  }
  return t;
}, _ = ({ allowReserved: r, array: e, object: t } = {}) => (c) => {
  let u = [];
  if (c && typeof c == "object") for (let s in c) {
    let n = c[s];
    if (n != null) if (Array.isArray(n)) {
      let a = E({ allowReserved: r, explode: !0, name: s, style: "form", value: n, ...e });
      a && u.push(a);
    } else if (typeof n == "object") {
      let a = O({ allowReserved: r, explode: !0, name: s, style: "deepObject", value: n, ...t });
      a && u.push(a);
    } else {
      let a = I({ allowReserved: r, name: s, value: n });
      a && u.push(a);
    }
  }
  return u.join("&");
}, le = (r) => {
  var t;
  if (!r) return "stream";
  let e = (t = r.split(";")[0]) == null ? void 0 : t.trim();
  if (e) {
    if (e.startsWith("application/json") || e.endsWith("+json")) return "json";
    if (e === "multipart/form-data") return "formData";
    if (["application/", "audio/", "image/", "video/"].some((c) => e.startsWith(c))) return "blob";
    if (e.startsWith("text/")) return "text";
  }
}, de = async ({ security: r, ...e }) => {
  for (let t of r) {
    let c = await ae(t, e.auth);
    if (!c) continue;
    let u = t.name ?? "Authorization";
    switch (t.in) {
      case "query":
        e.query || (e.query = {}), e.query[u] = c;
        break;
      case "cookie":
        e.headers.append("Cookie", `${u}=${c}`);
        break;
      case "header":
      default:
        e.headers.set(u, c);
        break;
    }
    return;
  }
}, x = (r) => he({ baseUrl: r.baseUrl, path: r.path, query: r.query, querySerializer: typeof r.querySerializer == "function" ? r.querySerializer : _(r.querySerializer), url: r.url }), he = ({ baseUrl: r, path: e, query: t, querySerializer: c, url: u }) => {
  let s = u.startsWith("/") ? u : `/${u}`, n = (r ?? "") + s;
  e && (n = me({ path: e, url: n }));
  let a = t ? c(t) : "";
  return a.startsWith("?") && (a = a.substring(1)), a && (n += `?${a}`), n;
}, A = (r, e) => {
  var c;
  let t = { ...r, ...e };
  return (c = t.baseUrl) != null && c.endsWith("/") && (t.baseUrl = t.baseUrl.substring(0, t.baseUrl.length - 1)), t.headers = q(r.headers, e.headers), t;
}, q = (...r) => {
  let e = new Headers();
  for (let t of r) {
    if (!t || typeof t != "object") continue;
    let c = t instanceof Headers ? t.entries() : Object.entries(t);
    for (let [u, s] of c) if (s === null) e.delete(u);
    else if (Array.isArray(s)) for (let n of s) e.append(u, n);
    else s !== void 0 && e.set(u, typeof s == "object" ? JSON.stringify(s) : s);
  }
  return e;
}, w = class {
  constructor() {
    j(this, "_fns");
    this._fns = [];
  }
  clear() {
    this._fns = [];
  }
  getInterceptorIndex(r) {
    return typeof r == "number" ? this._fns[r] ? r : -1 : this._fns.indexOf(r);
  }
  exists(r) {
    let e = this.getInterceptorIndex(r);
    return !!this._fns[e];
  }
  eject(r) {
    let e = this.getInterceptorIndex(r);
    this._fns[e] && (this._fns[e] = null);
  }
  update(r, e) {
    let t = this.getInterceptorIndex(r);
    return this._fns[t] ? (this._fns[t] = e, r) : !1;
  }
  use(r) {
    return this._fns = [...this._fns, r], this._fns.length - 1;
  }
}, ye = () => ({ error: new w(), request: new w(), response: new w() }), oe = _({ allowReserved: !1, array: { explode: !0, style: "form" }, object: { explode: !0, style: "deepObject" } }), be = { "Content-Type": "application/json" }, B = (r = {}) => ({ ...ce, headers: be, parseAs: "auto", querySerializer: oe, ...r }), M = (r = {}) => {
  let e = A(B(), r), t = () => ({ ...e }), c = (n) => (e = A(e, n), t()), u = ye(), s = async (n) => {
    let a = { ...e, ...n, fetch: n.fetch ?? e.fetch ?? globalThis.fetch, headers: q(e.headers, n.headers) };
    a.security && await de({ ...a, security: a.security }), a.body && a.bodySerializer && (a.body = a.bodySerializer(a.body)), (a.body === void 0 || a.body === "") && a.headers.delete("Content-Type");
    let m = x(a), o = { redirect: "follow", ...a }, h = new Request(m, o);
    for (let l of u.request._fns) l && (h = await l(h, a));
    let N = a.fetch, d = await N(h);
    for (let l of u.response._fns) l && (d = await l(d, h, a));
    let f = { request: h, response: d };
    if (d.ok) {
      if (d.status === 204 || d.headers.get("Content-Length") === "0") return { data: {}, ...f };
      let l = (a.parseAs === "auto" ? le(d.headers.get("Content-Type")) : a.parseAs) ?? "json";
      if (l === "stream") return { data: d.body, ...f };
      let v = await d[l]();
      return l === "json" && (a.responseValidator && await a.responseValidator(v), a.responseTransformer && (v = await a.responseTransformer(v))), { data: v, ...f };
    }
    let g = await d.text();
    try {
      g = JSON.parse(g);
    } catch {
    }
    let b = g;
    for (let l of u.error._fns) l && (b = await l(g, d, h, a));
    if (b = b || {}, a.throwOnError) throw b;
    return { error: b, ...f };
  };
  return { buildUrl: x, connect: (n) => s({ ...n, method: "CONNECT" }), delete: (n) => s({ ...n, method: "DELETE" }), get: (n) => s({ ...n, method: "GET" }), getConfig: t, head: (n) => s({ ...n, method: "HEAD" }), interceptors: u, options: (n) => s({ ...n, method: "OPTIONS" }), patch: (n) => s({ ...n, method: "PATCH" }), post: (n) => s({ ...n, method: "POST" }), put: (n) => s({ ...n, method: "PUT" }), request: s, setConfig: c, trace: (n) => s({ ...n, method: "TRACE" }) };
};
const U = M(B());
class pe {
  static impersonation(e) {
    return (e.client ?? U).post({
      security: [
        {
          scheme: "bearer",
          type: "http"
        }
      ],
      url: "/umbraco/backoffice/impersonation/v1/Impersonation/{memberKey}",
      ...e
    });
  }
  static stopImpersonation(e) {
    return ((e == null ? void 0 : e.client) ?? U).post({
      security: [
        {
          scheme: "bearer",
          type: "http"
        }
      ],
      url: "/umbraco/backoffice/impersonation/v1/StopImpersonation",
      ...e
    });
  }
}
var p;
class fe extends V {
  constructor(t, c) {
    super(t, c);
    C(this, p);
    this.consumeContext(J, (u) => {
      T(this, p, u);
    });
  }
  async execute() {
    var c;
    const t = (c = D(this, p)) == null ? void 0 : c.open(this, re, {
      data: {
        headline: "Impersonate",
        content: "Do you want to impersonate this user?"
      }
    });
    await (t == null ? void 0 : t.onSubmit().then(async (u) => {
      var s;
      return pe.impersonation({
        path: { memberKey: ((s = this.args.unique) == null ? void 0 : s.toString()) ?? "" }
      }).then(({ response: n }) => {
        n.ok && (window.location.href = u.page ? u.page : "/");
      }).catch(() => {
      });
    }));
  }
}
p = new WeakMap();
const P = {
  alias: "Umb.Condition.SectionAlias",
  match: "Umb.Section.Members"
}, k = {
  alias: "Umb.Condition.CurrentUser.HasAccessToSensitiveData"
}, ge = {
  type: "entityAction",
  kind: "default",
  alias: "member.entity.action",
  name: "member action",
  weight: 1,
  forEntityTypes: [
    H
  ],
  api: fe,
  meta: {
    icon: "icon-operator",
    label: "Impersonate..."
  },
  conditions: [
    P,
    k
  ]
}, ve = [ge], i = M(B());
class $ {
  /**
   * Gets a document collection.
   * Gets a document collection identified by the provided Id.
   */
  static getCollectionDocumentById(e) {
    return (e.client ?? i).get({
      security: [
        {
          scheme: "bearer",
          type: "http"
        }
      ],
      url: "/umbraco/management/api/v1/collection/document/{id}",
      ...e
    });
  }
  /**
   * Creates a new document.
   * Creates a new document with the configuration specified in the request model.
   */
  static postDocument(e) {
    return ((e == null ? void 0 : e.client) ?? i).post({
      security: [
        {
          scheme: "bearer",
          type: "http"
        }
      ],
      url: "/umbraco/management/api/v1/document",
      ...e,
      headers: {
        "Content-Type": "application/json",
        ...e == null ? void 0 : e.headers
      }
    });
  }
  /**
   * Deletes a document.
   * Deletes a document identified by the provided Id.
   */
  static deleteDocumentById(e) {
    return (e.client ?? i).delete({
      security: [
        {
          scheme: "bearer",
          type: "http"
        }
      ],
      url: "/umbraco/management/api/v1/document/{id}",
      ...e
    });
  }
  /**
   * Gets a document.
   * Gets a document identified by the provided Id.
   */
  static getDocumentById(e) {
    return (e.client ?? i).get({
      security: [
        {
          scheme: "bearer",
          type: "http"
        }
      ],
      url: "/umbraco/management/api/v1/document/{id}",
      ...e
    });
  }
  /**
   * Updates a document.
   * Updates a document identified by the provided Id with the details from the request model.
   */
  static putDocumentById(e) {
    return (e.client ?? i).put({
      security: [
        {
          scheme: "bearer",
          type: "http"
        }
      ],
      url: "/umbraco/management/api/v1/document/{id}",
      ...e,
      headers: {
        "Content-Type": "application/json",
        ...e == null ? void 0 : e.headers
      }
    });
  }
  /**
   * Gets the audit log for a document.
   * Gets a paginated collection of audit log entries for the document identified by the provided Id.
   */
  static getDocumentByIdAuditLog(e) {
    return (e.client ?? i).get({
      security: [
        {
          scheme: "bearer",
          type: "http"
        }
      ],
      url: "/umbraco/management/api/v1/document/{id}/audit-log",
      ...e
    });
  }
  /**
   * @deprecated
   * Gets available segments.
   * Gets a collection of available content segments for the system.
   */
  static getDocumentByIdAvailableSegmentOptions(e) {
    return (e.client ?? i).get({
      security: [
        {
          scheme: "bearer",
          type: "http"
        }
      ],
      url: "/umbraco/management/api/v1/document/{id}/available-segment-options",
      ...e
    });
  }
  /**
   * Copies a document.
   * Creates a duplicate of an existing document identified by the provided Id.
   */
  static postDocumentByIdCopy(e) {
    return (e.client ?? i).post({
      security: [
        {
          scheme: "bearer",
          type: "http"
        }
      ],
      url: "/umbraco/management/api/v1/document/{id}/copy",
      ...e,
      headers: {
        "Content-Type": "application/json",
        ...e == null ? void 0 : e.headers
      }
    });
  }
  /**
   * Gets domains for a document.
   * Gets the domains and culture settings assigned to the document identified by the provided Id.
   */
  static getDocumentByIdDomains(e) {
    return (e.client ?? i).get({
      security: [
        {
          scheme: "bearer",
          type: "http"
        }
      ],
      url: "/umbraco/management/api/v1/document/{id}/domains",
      ...e
    });
  }
  /**
   * Updates the domains for a document.
   * Updates the domains for the document identified by the provided Id with the details from the request model.
   */
  static putDocumentByIdDomains(e) {
    return (e.client ?? i).put({
      security: [
        {
          scheme: "bearer",
          type: "http"
        }
      ],
      url: "/umbraco/management/api/v1/document/{id}/domains",
      ...e,
      headers: {
        "Content-Type": "application/json",
        ...e == null ? void 0 : e.headers
      }
    });
  }
  /**
   * Moves a document.
   * Moves a document identified by the provided Id to a different location.
   */
  static putDocumentByIdMove(e) {
    return (e.client ?? i).put({
      security: [
        {
          scheme: "bearer",
          type: "http"
        }
      ],
      url: "/umbraco/management/api/v1/document/{id}/move",
      ...e,
      headers: {
        "Content-Type": "application/json",
        ...e == null ? void 0 : e.headers
      }
    });
  }
  /**
   * Moves a document to the recycle bin.
   * Moves a document identified by the provided Id to the recycle bin.
   */
  static putDocumentByIdMoveToRecycleBin(e) {
    return (e.client ?? i).put({
      security: [
        {
          scheme: "bearer",
          type: "http"
        }
      ],
      url: "/umbraco/management/api/v1/document/{id}/move-to-recycle-bin",
      ...e
    });
  }
  /**
   * Gets notifications for a document.
   * Gets the notifications for the document identified by the provided Id.
   */
  static getDocumentByIdNotifications(e) {
    return (e.client ?? i).get({
      security: [
        {
          scheme: "bearer",
          type: "http"
        }
      ],
      url: "/umbraco/management/api/v1/document/{id}/notifications",
      ...e
    });
  }
  /**
   * Updates notification subscriptions for a document.
   * Updates which actions the current user is subscribed to receive notifications for on the specified document.
   */
  static putDocumentByIdNotifications(e) {
    return (e.client ?? i).put({
      security: [
        {
          scheme: "bearer",
          type: "http"
        }
      ],
      url: "/umbraco/management/api/v1/document/{id}/notifications",
      ...e,
      headers: {
        "Content-Type": "application/json",
        ...e == null ? void 0 : e.headers
      }
    });
  }
  /**
   * Make partial updates to a document. For more information, see the documentation at https://docs.umbraco.com/umbraco-cms/reference/management-api/patching/document-endpoint-guide or https://docs.umbraco.com/umbraco-cms/reference/management-api/patching/document-endpoint-spec
   */
  static patchDocumentByIdPatch(e) {
    return (e.client ?? i).patch({
      security: [
        {
          scheme: "bearer",
          type: "http"
        }
      ],
      url: "/umbraco/management/api/v1/document/{id}/patch",
      ...e,
      headers: {
        "Content-Type": "application/json-patch+json",
        ...e == null ? void 0 : e.headers
      }
    });
  }
  /**
   * Gets the preview URL for a document.
   * Gets the preview URL for the document identified by the provided Id.
   */
  static getDocumentByIdPreviewUrl(e) {
    return (e.client ?? i).get({
      security: [
        {
          scheme: "bearer",
          type: "http"
        }
      ],
      url: "/umbraco/management/api/v1/document/{id}/preview-url",
      ...e
    });
  }
  /**
   * Removes public access settings for a document.
   * Removes public access protection/rules for the document identified by the provided Id.
   */
  static deleteDocumentByIdPublicAccess(e) {
    return (e.client ?? i).delete({
      security: [
        {
          scheme: "bearer",
          type: "http"
        }
      ],
      url: "/umbraco/management/api/v1/document/{id}/public-access",
      ...e
    });
  }
  /**
   * Gets public access rules for a document.
   * Gets the public access protection settings for the document identified by the provided Id.
   */
  static getDocumentByIdPublicAccess(e) {
    return (e.client ?? i).get({
      security: [
        {
          scheme: "bearer",
          type: "http"
        }
      ],
      url: "/umbraco/management/api/v1/document/{id}/public-access",
      ...e
    });
  }
  /**
   * Creates public access rules for a document.
   * Creates public access protection for the document identified by the provided Id.
   */
  static postDocumentByIdPublicAccess(e) {
    return (e.client ?? i).post({
      security: [
        {
          scheme: "bearer",
          type: "http"
        }
      ],
      url: "/umbraco/management/api/v1/document/{id}/public-access",
      ...e,
      headers: {
        "Content-Type": "application/json",
        ...e == null ? void 0 : e.headers
      }
    });
  }
  /**
   * Updates public access protection for a document.
   * Updates the member protection settings for a document, controlling which members or member groups can access it.
   */
  static putDocumentByIdPublicAccess(e) {
    return (e.client ?? i).put({
      security: [
        {
          scheme: "bearer",
          type: "http"
        }
      ],
      url: "/umbraco/management/api/v1/document/{id}/public-access",
      ...e,
      headers: {
        "Content-Type": "application/json",
        ...e == null ? void 0 : e.headers
      }
    });
  }
  /**
   * Publishes a document.
   * Publishes a document identified by the provided Id.
   */
  static putDocumentByIdPublish(e) {
    return (e.client ?? i).put({
      security: [
        {
          scheme: "bearer",
          type: "http"
        }
      ],
      url: "/umbraco/management/api/v1/document/{id}/publish",
      ...e,
      headers: {
        "Content-Type": "application/json",
        ...e == null ? void 0 : e.headers
      }
    });
  }
  /**
   * Publishes a document with its descendants.
   * Publishes a document and its descendants identified by the provided Id.
   */
  static putDocumentByIdPublishWithDescendants(e) {
    return (e.client ?? i).put({
      security: [
        {
          scheme: "bearer",
          type: "http"
        }
      ],
      url: "/umbraco/management/api/v1/document/{id}/publish-with-descendants",
      ...e,
      headers: {
        "Content-Type": "application/json",
        ...e == null ? void 0 : e.headers
      }
    });
  }
  /**
   * Gets the result of publishing a document with descendants.
   * Gets the status and result of a publish with descendants operation.
   */
  static getDocumentByIdPublishWithDescendantsResultByTaskId(e) {
    return (e.client ?? i).get({
      security: [
        {
          scheme: "bearer",
          type: "http"
        }
      ],
      url: "/umbraco/management/api/v1/document/{id}/publish-with-descendants/result/{taskId}",
      ...e
    });
  }
  /**
   * Gets a document.
   * Gets a document identified by the provided Id.
   */
  static getDocumentByIdPublished(e) {
    return (e.client ?? i).get({
      security: [
        {
          scheme: "bearer",
          type: "http"
        }
      ],
      url: "/umbraco/management/api/v1/document/{id}/published",
      ...e
    });
  }
  /**
   * Gets a collection of items that reference documents.
   * Gets a paginated collection of items that reference the documents identified by the provided Ids.
   */
  static getDocumentByIdReferencedBy(e) {
    return (e.client ?? i).get({
      security: [
        {
          scheme: "bearer",
          type: "http"
        }
      ],
      url: "/umbraco/management/api/v1/document/{id}/referenced-by",
      ...e
    });
  }
  /**
   * Gets document descendants that are referenced.
   * Gets a paginated collection of descendant documents that are referenced by other content.
   */
  static getDocumentByIdReferencedDescendants(e) {
    return (e.client ?? i).get({
      security: [
        {
          scheme: "bearer",
          type: "http"
        }
      ],
      url: "/umbraco/management/api/v1/document/{id}/referenced-descendants",
      ...e
    });
  }
  /**
   * Unpublishes a document.
   * Unpublishes a document identified by the provided Id.
   */
  static putDocumentByIdUnpublish(e) {
    return (e.client ?? i).put({
      security: [
        {
          scheme: "bearer",
          type: "http"
        }
      ],
      url: "/umbraco/management/api/v1/document/{id}/unpublish",
      ...e,
      headers: {
        "Content-Type": "application/json",
        ...e == null ? void 0 : e.headers
      }
    });
  }
  /**
   * Validates updating a document.
   * Validates the request model for updating a document without actually updating it.
   */
  static putUmbracoManagementApiV11DocumentByIdValidate11(e) {
    return (e.client ?? i).put({
      security: [
        {
          scheme: "bearer",
          type: "http"
        }
      ],
      url: "/umbraco/management/api/v1.1/document/{id}/validate",
      ...e,
      headers: {
        "Content-Type": "application/json",
        ...e == null ? void 0 : e.headers
      }
    });
  }
  /**
   * Gets a collection of items that reference documents.
   * Gets a paginated collection of items that reference the documents identified by the provided Ids.
   */
  static getDocumentAreReferenced(e) {
    return ((e == null ? void 0 : e.client) ?? i).get({
      security: [
        {
          scheme: "bearer",
          type: "http"
        }
      ],
      url: "/umbraco/management/api/v1/document/are-referenced",
      ...e
    });
  }
  /**
   * Gets the document configuration.
   * Gets the configuration settings for documents.
   */
  static getDocumentConfiguration(e) {
    return ((e == null ? void 0 : e.client) ?? i).get({
      security: [
        {
          scheme: "bearer",
          type: "http"
        }
      ],
      url: "/umbraco/management/api/v1/document/configuration",
      ...e
    });
  }
  /**
   * Sorts documents.
   * Sorts documents in the specified parent container according to the provided sort order.
   */
  static putDocumentSort(e) {
    return ((e == null ? void 0 : e.client) ?? i).put({
      security: [
        {
          scheme: "bearer",
          type: "http"
        }
      ],
      url: "/umbraco/management/api/v1/document/sort",
      ...e,
      headers: {
        "Content-Type": "application/json",
        ...e == null ? void 0 : e.headers
      }
    });
  }
  /**
   * Gets URLs for a document.
   * Gets the URLs for the document identified by the provided Id.
   */
  static getDocumentUrls(e) {
    return ((e == null ? void 0 : e.client) ?? i).get({
      security: [
        {
          scheme: "bearer",
          type: "http"
        }
      ],
      url: "/umbraco/management/api/v1/document/urls",
      ...e
    });
  }
  /**
   * Validates creating a document.
   * Validates the request model for creating a new document without actually creating it.
   */
  static postDocumentValidate(e) {
    return ((e == null ? void 0 : e.client) ?? i).post({
      security: [
        {
          scheme: "bearer",
          type: "http"
        }
      ],
      url: "/umbraco/management/api/v1/document/validate",
      ...e,
      headers: {
        "Content-Type": "application/json",
        ...e == null ? void 0 : e.headers
      }
    });
  }
  /**
   * Gets a collection of document items.
   * Gets a collection of document items identified by the provided Ids.
   */
  static getItemDocument(e) {
    return ((e == null ? void 0 : e.client) ?? i).get({
      security: [
        {
          scheme: "bearer",
          type: "http"
        }
      ],
      url: "/umbraco/management/api/v1/item/document",
      ...e
    });
  }
  /**
   * Gets ancestors for a collection of document items.
   * Gets the ancestor chains for document items identified by the provided Ids.
   */
  static getItemDocumentAncestors(e) {
    return ((e == null ? void 0 : e.client) ?? i).get({
      security: [
        {
          scheme: "bearer",
          type: "http"
        }
      ],
      url: "/umbraco/management/api/v1/item/document/ancestors",
      ...e
    });
  }
  /**
   * Searches document items.
   * Searches document items by the provided query with pagination support.
   */
  static getItemDocumentSearch(e) {
    return ((e == null ? void 0 : e.client) ?? i).get({
      security: [
        {
          scheme: "bearer",
          type: "http"
        }
      ],
      url: "/umbraco/management/api/v1/item/document/search",
      ...e
    });
  }
  /**
   * Empties the document recycle bin.
   * Permanently deletes all documents in the recycle bin. This operation cannot be undone.
   */
  static deleteRecycleBinDocument(e) {
    return ((e == null ? void 0 : e.client) ?? i).delete({
      security: [
        {
          scheme: "bearer",
          type: "http"
        }
      ],
      url: "/umbraco/management/api/v1/recycle-bin/document",
      ...e
    });
  }
  /**
   * Deletes a document.
   * Deletes a document identified by the provided Id.
   */
  static deleteRecycleBinDocumentById(e) {
    return (e.client ?? i).delete({
      security: [
        {
          scheme: "bearer",
          type: "http"
        }
      ],
      url: "/umbraco/management/api/v1/recycle-bin/document/{id}",
      ...e
    });
  }
  /**
   * Gets the original parent of a document in the recycle bin.
   * Gets the original parent location of a document before it was moved to the recycle bin.
   */
  static getRecycleBinDocumentByIdOriginalParent(e) {
    return (e.client ?? i).get({
      security: [
        {
          scheme: "bearer",
          type: "http"
        }
      ],
      url: "/umbraco/management/api/v1/recycle-bin/document/{id}/original-parent",
      ...e
    });
  }
  /**
   * Restores a document from the recycle bin.
   * Restores a document from the recycle bin to its original location or a specified parent.
   */
  static putRecycleBinDocumentByIdRestore(e) {
    return (e.client ?? i).put({
      security: [
        {
          scheme: "bearer",
          type: "http"
        }
      ],
      url: "/umbraco/management/api/v1/recycle-bin/document/{id}/restore",
      ...e,
      headers: {
        "Content-Type": "application/json",
        ...e == null ? void 0 : e.headers
      }
    });
  }
  /**
   * Gets a collection of documents in the recycle bin.
   * Gets a paginated collection of documents that are children of the provided parent in the recycle bin.
   */
  static getRecycleBinDocumentChildren(e) {
    return ((e == null ? void 0 : e.client) ?? i).get({
      security: [
        {
          scheme: "bearer",
          type: "http"
        }
      ],
      url: "/umbraco/management/api/v1/recycle-bin/document/children",
      ...e
    });
  }
  /**
   * Gets items referencing a document in the recycle bin.
   * Gets a paginated collection of items that reference the document in the recycle bin.
   */
  static getRecycleBinDocumentReferencedBy(e) {
    return ((e == null ? void 0 : e.client) ?? i).get({
      security: [
        {
          scheme: "bearer",
          type: "http"
        }
      ],
      url: "/umbraco/management/api/v1/recycle-bin/document/referenced-by",
      ...e
    });
  }
  /**
   * Gets documents at the root of the recycle bin.
   * Gets a paginated collection of documents at the root level of the recycle bin.
   */
  static getRecycleBinDocumentRoot(e) {
    return ((e == null ? void 0 : e.client) ?? i).get({
      security: [
        {
          scheme: "bearer",
          type: "http"
        }
      ],
      url: "/umbraco/management/api/v1/recycle-bin/document/root",
      ...e
    });
  }
  /**
   * Gets sibling documents in the recycle bin.
   * Gets a collection of sibling documents in the recycle bin at the same level as the provided Id.
   */
  static getRecycleBinDocumentSiblings(e) {
    return ((e == null ? void 0 : e.client) ?? i).get({
      security: [
        {
          scheme: "bearer",
          type: "http"
        }
      ],
      url: "/umbraco/management/api/v1/recycle-bin/document/siblings",
      ...e
    });
  }
  /**
   * Gets a collection of ancestor document items.
   * Gets a collection of document items that are ancestors to the provided Id.
   */
  static getTreeDocumentAncestors(e) {
    return ((e == null ? void 0 : e.client) ?? i).get({
      security: [
        {
          scheme: "bearer",
          type: "http"
        }
      ],
      url: "/umbraco/management/api/v1/tree/document/ancestors",
      ...e
    });
  }
  /**
   * Gets a collection of document tree child items.
   * Gets a paginated collection of document tree items that are children of the provided parent Id.
   */
  static getTreeDocumentChildren(e) {
    return ((e == null ? void 0 : e.client) ?? i).get({
      security: [
        {
          scheme: "bearer",
          type: "http"
        }
      ],
      url: "/umbraco/management/api/v1/tree/document/children",
      ...e
    });
  }
  /**
   * Gets a collection of document items from the root of the tree.
   * Gets a paginated collection of document items from the root of the tree with optional filtering.
   */
  static getTreeDocumentRoot(e) {
    return ((e == null ? void 0 : e.client) ?? i).get({
      security: [
        {
          scheme: "bearer",
          type: "http"
        }
      ],
      url: "/umbraco/management/api/v1/tree/document/root",
      ...e
    });
  }
  /**
   * Gets a collection of document tree sibling items.
   * Gets a collection of document tree items that are siblings of the provided Id.
   */
  static getTreeDocumentSiblings(e) {
    return ((e == null ? void 0 : e.client) ?? i).get({
      security: [
        {
          scheme: "bearer",
          type: "http"
        }
      ],
      url: "/umbraco/management/api/v1/tree/document/siblings",
      ...e
    });
  }
}
var y;
class De extends X {
  constructor(t) {
    super(t, Ie);
    C(this, y);
    T(this, y, new K({})), this.rootItems = D(this, y).asObservable();
  }
  hostConnected() {
    super.hostConnected(), this.fetch();
  }
  getHostElement() {
    return this._host.getHostElement();
  }
  destroy() {
    super.destroy();
  }
  async fetch() {
    const t = await this.fetchRoot();
    for (const c of t)
      c.domains = await this.fetchDomains(c.id);
    D(this, y).setValue(t);
  }
  async fetchDomains(t) {
    const { response: c, data: u, error: s } = await $.getDocumentByIdDomains({
      path: {
        id: t
      }
    });
    if (c.ok) {
      if (u != null && u.domains)
        return u;
    } else
      console.error("There was a problem with the fetch operation:", s);
  }
  async fetchRoot() {
    const { response: t, data: c, error: u } = await $.getTreeDocumentRoot({});
    if (t.ok) {
      if (c != null && c.total && c.total > 0)
        return c.items;
    } else
      console.error("There was a problem with the fetch operation:", u);
    return [];
  }
}
y = new WeakMap();
const Ie = new G(
  "UmbWorkspaceContext",
  "RootContext"
), Ce = {
  type: "workspaceContext",
  alias: "Root.Context",
  name: "Root Context",
  api: De,
  conditions: [
    P,
    k
  ]
}, Te = [Ce];
class we extends Y {
  constructor(e, t) {
    super(e, t), this.consumeContext(Q, (c) => {
      (c == null ? void 0 : c.getHasAccessToSensitiveData()) && (this.permitted = !0, t.onChange(this.permitted));
    });
  }
}
const Be = {
  type: "condition",
  name: "Sensitive Data Condition",
  alias: "Umb.Condition.CurrentUser.HasAccessToSensitiveData",
  api: we
}, Re = [Be], qe = [
  ...te,
  ...ve,
  ...Te,
  ...Z,
  ...Re
];
export {
  Ie as R,
  i as a,
  U as c,
  qe as m
};
//# sourceMappingURL=bundle.manifests-CNgoz5g3.js.map
