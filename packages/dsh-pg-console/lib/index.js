import { createRequire } from 'node:module'; const require = createRequire(import.meta.url);

// src/shared.ts
var PACKAGE_NAME = "dsh-pg-console";
var ROUTE_PREFIX = "/pg-console/api";
var HEALTH_PATH = `${ROUTE_PREFIX}/health`;

// src/index.ts
var name = PACKAGE_NAME;
var inject = [];
function apply(_ctx) {
}
var index_default = { name, inject, apply };
export {
  PACKAGE_NAME,
  apply,
  index_default as default,
  inject,
  name
};
