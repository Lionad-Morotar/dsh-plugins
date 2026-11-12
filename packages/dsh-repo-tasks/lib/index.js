// src/host/index.ts
var name = "dsh-repo-tasks";
function apply() {
}
function describe() {
  return { name, slot: "conversation.session.header.actions", id: "repo-tasks" };
}
export {
  apply,
  describe,
  name
};
