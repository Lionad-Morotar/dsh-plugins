window.__ModuleLoader__.load({
  id: "dsh-repo-tasks",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
"use strict";var o=Object.defineProperty;var r=Object.getOwnPropertyDescriptor;var a=Object.getOwnPropertyNames;var d=Object.prototype.hasOwnProperty;var p=(n,s)=>{for(var e in s)o(n,e,{get:s[e],enumerable:!0})},c=(n,s,e,i)=>{if(s&&typeof s=="object"||typeof s=="function")for(let t of a(s))!d.call(n,t)&&t!==e&&o(n,t,{get:()=>s[t],enumerable:!(i=r(s,t))||i.enumerable});return n};var g=n=>c(o({},"__esModule",{value:!0}),n);var f={};p(f,{apply:()=>l,describe:()=>u});module.exports=g(f);function l(){}function u(){return{name:"dsh-repo-tasks",slot:"conversation.session.header.actions",id:"repo-tasks"}}

module.exports.boot?.(require);
    return module.exports.default ?? module.exports;
  }
});
