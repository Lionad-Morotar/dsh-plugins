// src/index.ts
var name = "dsh-chat-search";
var inject = [];
var Config = {
  "~standard": {
    version: 1,
    vendor: "dsh-chat-search",
    validate: (value) => ({
      value: typeof value === "object" && value !== null ? value : {}
    })
  }
};
function apply(_ctx, _config) {
}
apply.inject = inject;
var index_default = apply;
export {
  Config,
  apply,
  index_default as default,
  inject,
  name
};
