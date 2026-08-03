import { UMB_AUTH_CONTEXT as a } from "@umbraco-cms/backoffice/auth";
import { c as n, a as i } from "./bundle.manifests-CNgoz5g3.js";
const d = (r, t) => {
  r.consumeContext(a, async (s) => {
    const e = s == null ? void 0 : s.getOpenApiConfiguration();
    n.setConfig({
      auth: (e == null ? void 0 : e.token) ?? void 0,
      baseUrl: (e == null ? void 0 : e.base) ?? "",
      credentials: (e == null ? void 0 : e.credentials) ?? "same-origin"
    }), i.setConfig({
      auth: (e == null ? void 0 : e.token) ?? void 0,
      baseUrl: (e == null ? void 0 : e.base) ?? "",
      credentials: (e == null ? void 0 : e.credentials) ?? "same-origin"
    });
  });
}, m = (r, t) => {
};
export {
  d as onInit,
  m as onUnload
};
//# sourceMappingURL=entrypoint-CYkShyX7.js.map
