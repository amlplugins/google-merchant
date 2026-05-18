/**
 * @amlplugins/google-merchant
 *
 * Thin namespaced re-export of the native @googleapis/content SDK.
 *
 * Symmetry rule (.claude/rules/definitions/ageni.md): every @amlplugins/google-*
 * package shares this shape — a single root index re-exporting the wrapped
 * vendor SDK with zero domain modeling on top.
 *
 * Merchant Center (content_v2.1).
 */

import * as _sdk from "@googleapis/content";
export * from "@googleapis/content";
export { _sdk as sdk };
export default _sdk;
