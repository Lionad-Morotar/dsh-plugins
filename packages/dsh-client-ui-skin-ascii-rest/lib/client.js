window.__ModuleLoader__.load({
  id: "@lionad/dsh-client-ui-skin-ascii-rest",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
"use strict";var Qe=Object.defineProperty;var Mn=Object.getOwnPropertyDescriptor;var kn=Object.getOwnPropertyNames;var En=Object.prototype.hasOwnProperty;var Mt=(e,t)=>{for(var n in t)Qe(e,n,{get:t[n],enumerable:!0})},Rn=(e,t,n,a)=>{if(t&&typeof t=="object"||typeof t=="function")for(let o of kn(t))!En.call(e,o)&&o!==n&&Qe(e,o,{get:()=>t[o],enumerable:!(a=Mn(t,o))||a.enumerable});return e};var An=e=>Rn(Qe({},"__esModule",{value:!0}),e);var ua={};Mt(ua,{apply:()=>xn,boot:()=>pa,inject:()=>Sn});module.exports=An(ua);var kt=e=>typeof e=="number"&&Number.isInteger(e)&&e>0,Et=e=>typeof e=="string"&&/^#[0-9a-f]{6}$/i.test(e),Nn=/^[a-z0-9][a-z0-9-]*$/;function Rt(e){if(typeof e!="object"||e===null)return null;let t=e,{id:n,name:a,note:o,cols:r,rows:s,cell:c,fps:l,ground:h,palette:f,still:g,loop:w}=t;if(typeof n!="string"||!Nn.test(n)||typeof a!="string"||a===""||typeof o!="string"||!kt(r)||!kt(s)||c!==1&&c!==2||typeof l!="number"||!Number.isFinite(l)||l<0||!Et(h)||!Array.isArray(f)||f.length===0||!f.every(Et)||typeof g!="number"||!Number.isFinite(g)||g<0||w!==void 0&&(typeof w!="number"||!Number.isFinite(w)||w<=0))return null;let v={id:n,name:a,note:o,cols:r,rows:s,cell:c,fps:l,ground:h,palette:f,still:g};return w===void 0?v:{...v,loop:w}}function et(e){let t=typeof e=="object"&&e!==null?e:{},n=typeof t.source=="object"&&t.source!==null?t.source:{},a=Array.isArray(t.scenes)?t.scenes:[],o=[],r=new Set;for(let s of a){let c=Rt(s);c===null||r.has(c.id)||(r.add(c.id),o.push(c))}return{source:{repository:typeof n.repository=="string"?n.repository:"unknown",commit:typeof n.commit=="string"?n.commit:"unknown",packageVersion:typeof n.packageVersion=="string"?n.packageVersion:"unknown"},scenes:o}}var At={repository:"bas3line/ascii",commit:"c556be4284a97599f78197c09ba744ad11c0145e",packageVersion:"0.4.0"},Nt=[{id:"alpine-dawn",name:"alpine dawn",note:"snow peaks catching first light above a still, misty mountain lake",cols:200,rows:100,cell:1,fps:15,ground:"#090c18",palette:["#0e1430","#151d40","#1d2752","#263365","#314179","#3e508c","#4f62a0","#6577b3","#8090c4","#9eaad3","#bec6e2","#4b3e6c","#6a5482","#8c6a92","#b0829c","#cf96a4","#e8a9a8","#f5bcaa","#ffd0b0","#ffe2c2","#fff1e0","#fdfaf6","#ffc887","#f7a965","#f2a08f","#e58a87","#f8b59d","#d97b7e","#7a4c4a","#a5654f","#523a4a","#1b2034","#262c45","#363c59","#0a1418","#0f1f24","#162a2f","#203a3c","#a3a7c6","#c6c3d8","#e0d4dc","#5a4f7e","#7b6c9c","#9a8cb6","#b8a8c8","#d8bccb"],still:0},{id:"amer-fort",name:"amer fort",note:"amer fort floodlit gold on its hill, mirrored in maota lake at night",cols:200,rows:100,cell:1,fps:15,ground:"#060915",palette:["#0a1230","#101a40","#16234f","#1e2e62","#283c78","#364d8e","#4a5f9f","#6a7fb8","#c9d4ee","#eef1f8","#fff6dc","#3a220f","#5a3415","#7d4a1c","#a06426","#c27f32","#dc9c44","#ecb85c","#f6d07e","#ffe4a6","#fff1cc","#0b0f1c","#121829","#1a2236","#2a2228","#4a3a2c","#4c6e34","#6f9448","#8fbf5a","#b4dc7c","#a08a62"],still:0},{id:"aurora-fjord",name:"aurora fjord",note:"aurora curtains rippling over a still fjord, a cabin lit on the shore",cols:200,rows:100,cell:1,fps:15,ground:"#05080f",palette:["#0b1322","#101b30","#16243f","#1e3050","#2a3f63","#0e3a33","#11573f","#167a4c","#22a05c","#3ccb73","#7cf0a0","#c8ffdc","#0f5f5c","#16877f","#2cb5a6","#7fe6d6","#2a1f52","#432b78","#6a3c9f","#9558c6","#c48ae4","#363a72","#4f5596","#1b4f63","#1a2236","#283350","#3b4a6e","#566a92","#7d91b8","#a9bad9","#d6e0f2","#9fc9cf","#0f1a1c","#173128","#24493a","#4a1517","#7c2420","#b23a2a","#d65aa8","#ffd27c","#ffb04a","#fff2c4","#eef3ff"],still:0},{id:"black-prism",name:"black prism",note:"the vercel triangle as a glass prism, splitting white light to a rainbow",cols:200,rows:100,cell:1,fps:15,ground:"#000000",palette:["#161616","#242424","#363636","#4a4a4a","#636363","#7e7e7e","#9c9c9c","#bcbcbc","#dcdcdc","#ffffff","#ff2a3c","#9a1c28","#ff7417","#a04a10","#ffdf2e","#a08c1c","#38f56a","#1f9a42","#24dcff","#16879e","#3a64ff","#233f9e","#9a4cff","#5f2f9e","#fff4c8","#d4f6ff","#ffd2d6"],still:0},{id:"cloud-sea",name:"cloud sea",note:"the sun sinks into a drifting sea of orange cloud at dusk",cols:200,rows:100,cell:1,fps:15,ground:"#0e0e0f",palette:["#0e0e0f","#161617","#1f1f20","#2a2a2b","#353536","#404041","#545456","#6c6c6e","#8a8a8c","#a39a94","#2c211c","#43302a","#5e3c2a","#7c4826","#9c521f","#c2601c","#dc6f1e","#f38020","#f6922e","#faae40","#fbbd5c","#fccb7c","#fdda9e","#feeac4","#fff6e6"],still:0},{id:"command-city",name:"command city",note:"a night city whose boulevards trace the command key in streetlight",cols:200,rows:100,cell:1,fps:15,ground:"#060607",palette:["#101012","#17171a","#1f1f23","#29292e","#34343a","#414148","#505058","#62626a","#76767e","#8c8c93","#a4a4aa","#bdbdc2","#d6d6da","#ececef","#ffffff","#3a2a1c","#5a3c20","#7e5224","#a86a2a","#cf8433","#ee9e45","#ffb860","#ffcf88","#ffe4b4","#fff3dc","#c9d3e6","#8d99b0","#ff7a3a","#c0522a"],still:0},{id:"deep-reef",name:"deep reef",note:"light shafts, swaying kelp and a turning school of fish over a reef",cols:200,rows:100,cell:1,fps:15,ground:"#03101a",palette:["#114a66","#165c78","#1d708a","#27869b","#3a9fae","#58b9c0","#80d2d2","#b0e8e2","#e2fbf5","#5e6b62","#87927f","#aab39a","#cfd2b4","#38461a","#5a6420","#857f2a","#b0a03c","#d6c25a","#efe08e","#8e3355","#c4506a","#e0786e","#f0a070","#6a3a78","#9a5aa8","#c88ad0","#6f8a98","#9fb8c6","#cfe3ea"],still:0},{id:"desert-night",name:"desert night",note:"the milky way over a lone acacia on moonless dunes, meteors falling",cols:200,rows:100,cell:1,fps:15,ground:"#04060c",palette:["#0a1024","#101830","#16213f","#1e2b50","#283864","#34477a","#45598f","#5a6fa6","#7488bd","#93a5d2","#b6c3e4","#d8e0f2","#f4f6fb","#fff3dc","#ffe2b4","#f5c98e","#e2a86e","#c4864f","#9c6440","#74492f","#2a2230","#3d2f3a","#56404a","#735358","#946a62","#b6836c","#4a3b48","#6b5562","#8a6f7a","#a88590","#c9a3a3","#e2bfb4","#2a2448","#3d3466","#57498a","#7a68a8","#ffd8a8","#cfe0ff","#a9c4ff","#ff9a52","#e07a3e","#0d0f1a","#151827"],still:0},{id:"earthrise",name:"earthrise",note:"the earth rising over a cratered lunar horizon in long low sunlight",cols:200,rows:100,cell:1,fps:15,ground:"#030408",palette:["#18181b","#232326","#303033","#414143","#555556","#6b6a69","#83817d","#9c9993","#b6b2aa","#cfcac1","#e6e1d8","#f7f4ee","#0c1120","#131a2e","#1b2540","#262f4a","#dfe9ff","#0a2259","#0f2f72","#15408c","#1d53a6","#2a69bf","#4386d3","#6eaeea","#a8d3f6","#e8f0fa","#c2d0e3","#8b9fbc","#2f4a26","#3b5a2c","#5b7238","#7a9150","#77783f","#8f8550","#a8955e","#6b5634","#b9774a","#8a4838"],still:0},{id:"edge-orbit",name:"edge orbit",note:"the night earth from orbit, cloudflare requests arcing city to city",cols:200,rows:100,cell:1,fps:15,ground:"#04060c",palette:["#080c18","#0d1529","#152142","#1e2f5c","#2b4479","#40609c","#7d9cd2","#b8cdee","#181d27","#252b37","#404041","#5c6578","#2e1608","#4f2410","#7a3812","#a94f16","#d0661a","#f38020","#faae40","#3d2a0e","#6b4a16","#a57524","#d49434","#ffd68a","#ffe8c0","#fff6e8","#ffffff"],still:0},{id:"gangaur-ghat",name:"gangaur ghat",note:"udaipur at night, a lit gateway on lake pichola and diyas on the water",cols:200,rows:100,cell:1,fps:15,ground:"#070a18",palette:["#0a1230","#0f1a40","#152352","#1c2e66","#253a7a","#30498e","#3e5aa2","#0c0f1e","#161a30","#232842","#4a5a86","#6474a0","#8291b8","#a3afcf","#c6cee3","#e6ebf5","#fff6dc","#ffe6a8","#ffd277","#ffb84a","#f29a34","#d8782a","#a85a26","#7a4224","#e8c48c","#c89a62","#9a7048","#6a4c38","#3e2c2a","#dfe6ff"],still:0},{id:"green-storm",name:"green storm",note:"a thunderstorm at sea, the lightning striking in the supabase bolt",cols:200,rows:100,cell:1,fps:15,ground:"#0e0e0e",palette:["#1c1c1c","#242424","#2e2e2e","#3a3a3a","#4a4a4a","#5e5e5e","#777777","#939393","#b4b4b4","#d6d6d6","#1d2a24","#243a30","#2d4d3e","#3a6450","#4d8066","#67a084","#0f3324","#14472f","#1a5e3e","#22784f","#2c9663","#36b578","#3ecf8e","#65dba5","#8fe6be","#bdf2d8","#e6fbf1","#ffffff"],still:0},{id:"jal-mahal",name:"jal mahal",note:"the jaipur water palace floating on a misty lake at sunrise",cols:200,rows:100,cell:1,fps:15,ground:"#16141f",palette:["#3e4a6b","#56628a","#7180a6","#8e9cc0","#aab6d4","#c6cfe3","#e2e7f1","#6b4a66","#8a5f7c","#a87891","#c895a6","#e2b4bd","#f2d0d0","#fff3d6","#ffe3a6","#f6c87a","#e8a865","#c98552","#5a3e3a","#7d5848","#a47a5e","#c99d78","#e4c29c","#2a2f45","#3a3550","#4d4660","#4a3226","#6e4a32","#fbfaf7"],still:0},{id:"jungle-falls",name:"jungle falls",note:"a tiered waterfall in a rainforest gorge, spray, a rainbow and macaws",cols:200,rows:100,cell:1,fps:15,ground:"#07130d",palette:["#0d2616","#173d1f","#225a26","#2f7a2c","#45983a","#6bb544","#9ccf55","#c9e27a","#2a3436","#465256","#6c7676","#9aa29c","#f7fcfc","#d6eef0","#a8dcdf","#6cc5c6","#35aeb0","#1d8b92","#11636c","#c9e6ef","#93c9e2","#fff1c2","#f2cf6b","#e5483b","#f08c34","#3d84d6","#8b6bd0","#a92d25","#5b8f7a","#8fb8a0","#5e4a36"],still:6},{id:"kite-festival",name:"kite festival",note:"sankranti kites crowding a golden sky over the pink roofs of jaipur",cols:200,rows:100,cell:1,fps:15,ground:"#1a0f17",palette:["#6a5af0","#8a78d0","#c08cc8","#f0a0c0","#ffab7a","#ffc25e","#ffdc8c","#fff6dc","#9c7ae0","#7a62c4","#b89ae8","#ff5f58","#ff8478","#ffaa9c","#ffd6c4","#ff2f7d","#ff8fc4","#ffd400","#22c55e","#a3e635","#e8102a","#1f6fff","#5ec8ff","#8b3dff","#ffffff","#ff7a00"],still:0},{id:"kyoto-dusk",name:"kyoto dusk",note:"a pagoda at dusk behind a cherry tree lit by a stone lantern",cols:200,rows:100,cell:1,fps:15,ground:"#0b0a16",palette:["#1c1d4a","#262759","#33316b","#433d7c","#574a8c","#6e5a9a","#8a5a92","#a8668f","#c4748f","#db8a95","#ec9f9c","#f6b8a8","#fbd0b8","#fff1d8","#fffaf0","#7e5f9e","#f9d3dc","#f2b2c4","#e28fab","#c66e92","#9c5279","#74405f","#ffd9a0","#ffbb6a","#f29a4a","#d0763a","#a35a35","#2a2240","#3a2c50","#4a3860","#5b4f86","#7a6aa0","#2c3a3a","#3d4c46","#56604f","#9a6aa0","#b47ea6","#4a3038","#6a4448","#2b3a6a","#3e4f86"],still:0},{id:"lake-pichola",name:"lake pichola",note:"sunset on lake pichola, udaipur's palaces glowing over the water",cols:200,rows:100,cell:1,fps:15,ground:"#120a1a",palette:["#1c1028","#2a1840","#3d2058","#55286a","#6e3178","#8a3c7c","#a8477a","#c85a6e","#e0704e","#f08a40","#f8a840","#ffc65a","#ffe08a","#fff2c8","#fffaf0","#2b1c40","#3c2852","#4f3666","#6a4a7e","#9a7aa0","#f6e6d0","#e8cdb0","#d4a888","#b88a78","#8e6a6a","#6a4a58","#c88a9a","#ffd070","#ff9a3c","#b8323a","#140c1c"],still:0},{id:"lantern-lake",name:"lantern lake",note:"sky lanterns rising over a still mountain lake, one let go from a boat",cols:200,rows:100,cell:1,fps:15,ground:"#04060d",palette:["#141b30","#1c2a52","#22346a","#2a4080","#324c96","#3c58a8","#33306e","#433c88","#54449a","#62407e","#7a4a88","#934e86","#a4546e","#bc5e66","#d06a62","#dc7650","#e88444","#f09238","#d4581a","#ea6c1e","#f78226","#ff9530","#ffa83c","#ffbb4e","#ffcc66","#ffdc86","#ffe8a8","#fff3cf","#fffbec","#b8341a","#d84420","#2f3748","#4f586c","#5e5a7e","#7a6a8c","#5a3220","#7c4628","#4a5578","#5d6a92","#7381ab","#c4cdec","#e4e9fb","#ffffff"],still:0},{id:"lava-wall",name:"lava wall",note:"a wall of lava lamps under the glowing orange cloud, watched by a camera",cols:200,rows:100,cell:1,fps:15,ground:"#08070a",palette:["#16121a","#221c22","#33282a","#4a3a32","#6e5442","#9a7658","#404041","#707074","#a9a9ae","#e8e4de","#5c1616","#9e211d","#dc362b","#ff6a52","#7c3510","#c4570f","#f38020","#faae40","#ffd27c","#fff1c8","#e6c02a","#0f3a3c","#18786f","#43d6c0","#2f1842","#6b2f92","#b45ddc","#e2508c","#1d3768","#3f80d2"],still:0,loop:30},{id:"marine-drive",name:"marine drive",note:"mumbai's queen's necklace at night, lamps curving round the bay",cols:200,rows:100,cell:1,fps:15,ground:"#07080f",palette:["#18213f","#202c55","#2a396d","#374a88","#4a60a2","#6880bc","#2c2140","#3f2d58","#56396b","#6e4a7a","#8a5f88","#5a2e3c","#7b404c","#9e5858","#55300f","#7d4515","#a95c1b","#d27a24","#ee9631","#ffb246","#ffcd6a","#ffe39c","#fff2cf","#ffffff","#dce6ff","#a9bde8","#6a181b","#b22a28","#ff4b3e","#132c38","#1c3f4f","#2a5868","#29283a","#3c3a4c","#565266","#79738a"],still:0},{id:"misty-forest",name:"misty forest",note:"pine ridges fading into morning fog, sunbeams slanting through",cols:200,rows:100,cell:1,fps:15,ground:"#090f0e",palette:["#fffbea","#fff0c8","#fbe2a6","#f2c97e","#e0a95e","#b9834a","#e4ebe6","#cbe0dc","#a8d2d0","#86c0c2","#68a7ac","#4f8c93","#3b7078","#557570","#456761","#365952","#2a4a44","#1f3c37","#172f2b","#11231f","#a4a35a","#8a8f4c","#6d7440","#4d5530","#7a5a3a","#5b4532","#a9c3cc","#8eadb8","#6f93a2","#53798a","#3d6172","#2b4a5a"],still:0},{id:"night-coast",name:"night coast",note:"a lighthouse turning its beam under moonlit clouds over a dark sea",cols:200,rows:100,cell:1,fps:15,ground:"#080b12",palette:["#15203d","#1b2a50","#223463","#2b4077","#364e8b","#445f9f","#5874b2","#7089c0","#8a9cc4","#a3b1cf","#bec9dc","#d8dfea","#eef1f6","#f7f8fc","#ffe9ae","#ffd27c","#f3a64a","#c46c2d","#121c1b","#182724","#203530","#2c473d","#3c5c4c","#232a36","#363e4c","#555d6c","#2a3550","#3a4868","#9c4136","#ff5d4d"],still:0},{id:"night-highway",name:"night highway",note:"a desert highway at dusk, rushing toward the mountains and last light",cols:200,rows:100,cell:1,fps:15,ground:"#07080f",palette:["#0d1226","#141b38","#1c264c","#263463","#34457a","#4a5d96","#6b7fb3","#9aa8d0","#cdd5ea","#f4f6fc","#2a1d45","#43285e","#643474","#8a4683","#b85a78","#e0766a","#f59a5c","#ffc477","#ffe6b0","#16161e","#24232d","#383744","#55535f","#7a1622","#d42a32","#ff6a5c","#d9b44a","#3fd6c8","#fff4d8","#3a2a2a"],still:0,loop:12},{id:"ocean-sunset",name:"ocean sunset",note:"the sun sets past a pine headland, lit cloud, glitter on rolling sea",cols:200,rows:100,cell:1,fps:15,ground:"#0b0817",palette:["#140f2c","#1e1640","#2b1c52","#3d2266","#552a74","#6e2c78","#90327c","#b23c7c","#d24f7a","#ea6a78","#c2306a","#ff5d8f","#ff8a9a","#7a2456","#f05d5e","#f2804f","#f99a43","#ffb44a","#ffcd62","#ffe39a","#fff5d8","#a8323c","#d2453c","#e8603e","#2f1a3e","#47234f","#63305c","#874266","#ac5b70","#ff9e86","#ffc4a2","#ffdcc0","#0e1230","#171a46","#232059","#33286a","#4a2f78","#1c2a5c","#2e4078","#7d3f8f","#a24f98","#c8649e","#de8bb5"],still:0},{id:"planet-scale",name:"planet scale",note:"a dark planet cut into the planetscale mark, backlit, a moon circling",cols:200,rows:100,cell:1,fps:15,ground:"#050505",palette:["#101010","#181818","#202020","#282828","#303030","#3a3a3a","#444444","#4e4e4e","#585858","#636363","#6e6e6e","#797979","#858585","#919191","#9d9d9d","#a9a9a9","#b5b5b5","#c1c1c1","#cccccc","#d7d7d7","#e1e1e1","#eaeaea","#f3f3f3","#ffffff"],still:0},{id:"prism-city",name:"prism city",note:"a black spire and an orange cloud over a blue hour city and its river",cols:200,rows:100,cell:1,fps:15,ground:"#06080f",palette:["#111a33","#16213f","#1c2a50","#233463","#2b4077","#364e8b","#445f9f","#5874b2","#7089c0","#8a9cc4","#a3b1cf","#c8d2e4","#eef1f6","#ffffff","#ffe9ae","#ffd27c","#4a2a2a","#6e3a24","#9a4a1c","#c85f17","#f38020","#f8a040","#fbc06e","#ffdca6","#3a3352","#544766","#0e1220","#1a2030","#283044","#9c2a26","#ff4b3e"],still:0},{id:"salt-flat",name:"salt flat",note:"the vercel triangle over a mirror of salt, the sun rising behind its tip",cols:200,rows:100,cell:1,fps:15,ground:"#000000",palette:["#0d0d0e","#161617","#1f1f21","#2a2a2c","#363638","#444446","#555557","#69696b","#808082","#9a9a9c","#b8b8ba","#d8d8da","#ffffff","#50e3c2","#0070f3","#7928ca","#ff0080","#ff4d4d","#f9cb28","#b0f2e3","#8cbcf9","#bb94e4","#ff8cc0","#ffa6a6","#fce59a","#24665a","#00326d","#36125b","#73003a","#732323","#705b12"],still:0},{id:"saturn-rise",name:"saturn rise",note:"saturn and its rings hanging over the cracked ice and geysers of a moon",cols:200,rows:100,cell:1,fps:15,ground:"#04050a",palette:["#0b0d14","#161922","#252935","#3a3f4c","#3b2a1a","#5c4027","#7f5a35","#a37645","#c4925a","#dcae74","#ecc893","#f6e0b8","#6b6a6c","#8a8070","#b3a892","#d8cfba","#7f8a96","#0e1a2e","#15284a","#1f3a66","#2c5085","#3f6aa3","#5e8bbf","#89afd6","#b6d0ea","#ddebf8","#2a7fb0","#56b3dc","#ffffff","#fff0c8"],still:0},{id:"snow-train",name:"snow train",note:"a lit train crossing a snowy stone viaduct at night as snow falls",cols:200,rows:100,cell:1,fps:15,ground:"#070b16",palette:["#0c1428","#121d38","#19284a","#22345e","#2d4374","#3b548a","#4d68a0","#6480b4","#7f99c6","#9db3d6","#bccde4","#d9e4f1","#f1f5fb","#ffe7b0","#ffc56e","#f29a3c","#b8642a","#6e3a22","#3e1420","#6a1e26","#9a2c2e","#ff4a3d","#0b1a1e","#11262a","#1a3436","#26474a","#1e2230","#2c3242","#3e4658","#586276","#7c8698"],still:0},{id:"storm-plains",name:"storm plains",note:"an anvil thunderhead at dusk flickering over a wheat field",cols:200,rows:100,cell:1,fps:15,ground:"#0b0912",palette:["#0f0c20","#141029","#1c1638","#261c4a","#32235a","#40306c","#53407e","#6a5590","#8670a6","#7a6288","#9a7890","#b98e94","#e6a890","#f2bca8","#f7d6a8","#fbe8c6","#f8b070","#e88a4c","#c8643a","#9a4630","#6a3226","#f0c868","#d8a447","#b7843a","#8c6230","#5e4226","#3a2a1c","#261c14","#181a2c","#2a3048","#3a4260","#4f5878","#6a7392","#8890ae","#a2aabd","#5d5878","#7c7598","#a6a2c8","#d6d2fa","#f4f2ff","#ffe08a","#ffb84a"],still:0},{id:"taj-dawn",name:"taj dawn",note:"the taj mahal at sunrise, mirrored in its pool through morning haze",cols:200,rows:100,cell:1,fps:15,ground:"#0d0a13",palette:["#2e2a55","#3d3870","#514a8a","#6a62a3","#8a83bd","#5a3a5e","#7a4d72","#9a6284","#b97a92","#d495a2","#b8705a","#d98d66","#efab78","#f8c98e","#ffe2ae","#fff3d8","#fffcf2","#8e7f9e","#ad9cb4","#cbb6c4","#e3cdd2","#f3e0dc","#2a4a3e","#36584a","#4a6c58","#66845f","#8a9a68","#8a4a3e","#b0624a","#3a2f4a","#4e3d5a","#f6d6c0","#e9bfae","#5e6a40","#7d8a52","#a3a064","#c2b274"],still:0},{id:"tokyo-rain",name:"tokyo rain",note:"a tokyo side street in the rain, neon signs shining on the wet road",cols:200,rows:100,cell:1,fps:15,ground:"#07060d",palette:["#100f22","#17162f","#201e3d","#2b284e","#383463","#4a447a","#4c4890","#6a64c4","#1d1520","#2c1f2e","#3e2b3e","#553a52","#6a3a74","#8e4c8a","#b4649c","#d885ae","#6e1248","#a3196c","#d8278c","#ff47a8","#ff85c6","#ffc4e3","#0c4656","#106f80","#16a0b2","#28d2e2","#7cecf4","#ccfbfd","#5e340a","#93540f","#cc7b16","#f7a32a","#ffc65e","#ffe2a0","#fff4d8","#55100e","#8a1a14","#c22a1a","#ee4626","#ff7a4c","#8ea2c4","#bccbe6","#e4ecfb","#ffffff","#2e62e0","#79a2ff","#20844c","#43d884","#e6c21e","#fff07a","#6a7896","#9ba7c2","#c9d0e2","#262a36","#3a3f4e","#565c6c"],still:0},{id:"varanasi-ghats",name:"varanasi ghats",note:"dusk aarti on the ganga, lamps on the steps and diyas on the water",cols:200,rows:100,cell:1,fps:15,ground:"#0b0812",palette:["#141230","#1d1a42","#272257","#332b6a","#45357a","#5a4388","#7259a8","#6d3a73","#8a4677","#a8527a","#c4607a","#d97a92","#b866a0","#9a68c8","#c868b0","#e8707a","#d9705f","#e88552","#f29f4a","#f8b85a","#fcd07a","#ffe3a6","#fff2d2","#1a1220","#24182a","#301f33","#3f2838","#523340","#3a2c4c","#4d3a64","#5e3524","#7d4527","#a0582a","#c06e2e","#d98a46","#ffffff","#fff6d8","#ffd860","#ff9f2a","#f06a1e","#c8401a","#8a2a16","#0f1a2c","#162540","#20325a","#d6d4ee"],still:0},{id:"volcano-night",name:"volcano night",note:"a volcano erupting at night, lava rivers, an ash plume full of lightning",cols:200,rows:100,cell:1,fps:15,ground:"#070405",palette:["#5a1a10","#7a2410","#982e0e","#b8380b","#d4480b","#ea5e10","#f77a18","#ff9628","#ffb244","#ffcc63","#ffe28c","#fff3c0","#fffcec","#4a3a37","#63504b","#7d6863","#98827b","#b39d94","#cdb9af","#8a4a3a","#a85a40","#c87048","#3c4258","#5d6280","#8a90b4","#b4b9dc","#dfe2f7","#b9a8ff","#f4f0ff","#1a1012","#2c1a18"],still:0}];var Ct;function tt(){return Ct??=et({source:At,scenes:Nt}),Ct}var Ne={min:.3,max:.92};function fe(e){let t=e.trim();if(!t.startsWith("#"))return null;let n=t.slice(1).toLowerCase();if(n.length===3){let a=n.split(""),o=a[0],r=a[1],s=a[2];if(o===void 0||r===void 0||s===void 0)return null;let c=h=>Number.parseInt(h+h,16),l={r:c(o),g:c(r),b:c(s)};return Number.isNaN(l.r)||Number.isNaN(l.g)||Number.isNaN(l.b)?null:l}if(n.length===6){if(!/^[0-9a-f]{6}$/.test(n))return null;let a=Number.parseInt(n,16);return{r:a>>16&255,g:a>>8&255,b:a&255}}return null}var nt=e=>Math.max(0,Math.min(255,Math.round(e))).toString(16).padStart(2,"0");function Ce({r:e,g:t,b:n}){return`#${nt(e)}${nt(t)}${nt(n)}`}function at({r:e,g:t,b:n}){let a=o=>{let r=o/255;return r<=.03928?r/12.92:((r+.055)/1.055)**2.4};return .2126*a(e)+.7152*a(t)+.0722*a(n)}function Be({r:e,g:t,b:n}){let a=e/255,o=t/255,r=n/255,s=Math.max(a,o,r),c=Math.min(a,o,r),l=(s+c)/2;if(s===c)return{h:0,s:0,l};let h=s-c,f=l>.5?h/(2-s-c):h/(s+c),g;return s===a?g=((o-r)/h+(o<r?6:0))*60:s===o?g=((r-a)/h+2)*60:g=((a-o)/h+4)*60,{h:g,s:f,l}}function De({h:e,s:t,l:n}){let a=(e%360+360)%360,o=Math.max(0,Math.min(1,t)),r=Math.max(0,Math.min(1,n));if(o===0){let h=r*255;return{r:h,g:h,b:h}}let s=r<.5?r*(1+o):r+o-r*o,c=2*r-s,l=h=>{let f=(h/360+1)%1;return f<1/6?c+(s-c)*6*f:f<1/2?s:f<2/3?c+(s-c)*(2/3-f)*6:c};return{r:l(a+120)*255,g:l(a)*255,b:l(a-120)*255}}var He=["ink","duotone"],ot="ink";function rt(e){return typeof e=="string"&&He.includes(e)}var st="#f5f2ea",Ot="#26231f";function Cn(e,t,n){let a=n<0?0:n>1?1:n;return{r:e.r+(t.r-e.r)*a,g:e.g+(t.g-e.g)*a,b:e.b+(t.b-e.b)*a}}function _t(e){let t=fe(e);if(t===null)return e;let{l:n}=Be(t),a=1-n,o=Ne.min+a*(Ne.max-Ne.min);return Ce(De({h:0,s:0,l:o}))}function Tt(e){let t=fe(e);if(t===null)return e;let{h:n,s:a,l:o}=Be(t);return Ce(De({h:n,s:a,l:1-o}))}function Pt(e,t=st,n=Ot){let a=fe(e),o=fe(t),r=fe(n);return a===null||o===null||r===null?e:Ce(Cn(o,r,at(a)))}function Lt(e,t){return e.map(n=>t==="ink"?Tt(n):Pt(n))}function It(e,t){return{ground:t==="ink"?_t(e.ground):st,palette:Lt(e.palette,t)}}function ne(e,t,n){return t==="dark"?{ground:e.ground,palette:e.palette}:It(e,n)}var $e=["top-left","top","top-right","left","center","right","bottom-left","bottom","bottom-right"],Ge=["cover","contain"];function it(e){return typeof e=="string"&&Ge.includes(e)}function ct(e){return typeof e=="string"&&$e.includes(e)}function Ft(e){let[t,n]=e.split("-"),a=e==="top"||e==="center"||e==="bottom"?"center":n??t,o=e==="left"||e==="center"||e==="right"?"center":t,r=s=>s==="left"||s==="top"?-1:s==="right"||s==="bottom"?1:0;return{x:r(a),y:r(o)}}var On=e=>e!==void 0&&Number.isFinite(e)&&e>0?e:1,zt=e=>e===0?0:e;function Oe(e,t,n,a={}){let{cols:o,rows:r,cell:s}=e;if(!(t>0)||!(n>0)||o<=0||r<=0)return{width:0,height:0,left:0,top:0,cellSize:0};let c=On(a.zoom),l=t/o,h=n/(r*s),g=(a.fit==="contain"?Math.min(l,h):Math.max(l,h))*c,w=g*o,v=g*r*s,{x:I,y}=Ft(a.anchor??"center"),C=(t-w)*(1+I)/2,M=(n-v)*(1+y)/2;return{width:w,height:v,left:zt(Math.round(C)),top:zt(Math.round(M)),cellSize:g}}var Y=["sidebar","main","rightbar","bottom"],ve={lightMode:ot,fit:"cover",anchor:"center",zoom:1},J={opacity:1,surface:1,blur:0,veil:.12,scrim:0,scrimAngle:180,still:!1,fps:15,resolution:1,pauseOnBlur:!0},Ue={sidebar:1,main:1,rightbar:1,bottom:1},_e={scene:"salt-flat",options:ve,appearance:J,regions:Ue,piece:{},splash:!0,splashOnNewChat:!1,newChatSplashMs:600},lt={min:0,max:30},Te={min:200,max:3e3,step:100},Bt={min:.5,max:2},_n=(e,t,n)=>e<t?t:e>n?n:e;function ae(e,t,n,a){return typeof e!="number"||!Number.isFinite(e)?t:_n(e,n,a)}function je(e,t){return typeof e=="boolean"?e:t}function Dt(e){let t=typeof e=="object"&&e!==null?e:{};return{lightMode:rt(t.lightMode)?t.lightMode:ve.lightMode,fit:it(t.fit)?t.fit:ve.fit,anchor:ct(t.anchor)?t.anchor:Tn(t)??ve.anchor,zoom:ae(t.zoom,ve.zoom,.25,4)}}function Tn(e){if(typeof e.offsetX!="number"&&typeof e.offsetY!="number")return null;let t=o=>typeof o!="number"||!Number.isFinite(o)?0:o<-.34?-1:o>.34?1:0,n=t(e.offsetX),a=t(e.offsetY);return n===0&&a===0?"center":a===0?n===-1?"left":"right":n===0?a===-1?"top":"bottom":`${a===-1?"top":"bottom"}-${n===-1?"left":"right"}`}function Ht(e){let t=typeof e=="object"&&e!==null?e:{};return{opacity:ae(t.opacity,J.opacity,0,1),surface:ae(t.surface,J.surface,0,1),blur:ae(t.blur,J.blur,0,24),veil:ae(t.veil,J.veil,0,1),scrim:ae(t.scrim,J.scrim,0,1),scrimAngle:ae(t.scrimAngle,J.scrimAngle,0,360),still:je(t.still,J.still),fps:ae(t.fps,J.fps,lt.min,lt.max),resolution:ae(t.resolution,J.resolution,Bt.min,Bt.max),pauseOnBlur:je(t.pauseOnBlur,J.pauseOnBlur)}}function $t(e){let t=typeof e=="object"&&e!==null?e:{},n={...Ue};for(let a of Y)n[a]=ae(t[a],Ue[a],0,1);return n}function Se(e,t){let n=typeof e=="object"&&e!==null?e:{},a=n.scene;return{scene:typeof a=="string"&&(a===""||t.some(r=>r.id===a))?a:_e.scene,options:Dt(n.options),appearance:Ht(n.appearance),regions:$t(n.regions),piece:Pn(n.piece),splash:je(n.splash,_e.splash),splashOnNewChat:je(n.splashOnNewChat,_e.splashOnNewChat),newChatSplashMs:ae(n.newChatSplashMs,_e.newChatSplashMs,Te.min,Te.max)}}function Pn(e){if(typeof e!="object"||e===null)return{};let t={};for(let[n,a]of Object.entries(e)){if(typeof a!="object"||a===null)continue;let o={};for(let[r,s]of Object.entries(a))(typeof s=="number"&&Number.isFinite(s)||typeof s=="boolean")&&(o[r]=s);Object.keys(o).length>0&&(t[n]=o)}return t}function Pe(e,t){return e.scene===t.scene&&e.options.lightMode===t.options.lightMode&&e.options.fit===t.options.fit&&e.options.anchor===t.options.anchor&&e.options.zoom===t.options.zoom&&e.appearance.opacity===t.appearance.opacity&&e.appearance.surface===t.appearance.surface&&e.appearance.blur===t.appearance.blur&&e.appearance.veil===t.appearance.veil&&e.appearance.scrim===t.appearance.scrim&&e.appearance.scrimAngle===t.appearance.scrimAngle&&e.appearance.still===t.appearance.still&&e.appearance.fps===t.appearance.fps&&e.appearance.resolution===t.appearance.resolution&&e.appearance.pauseOnBlur===t.appearance.pauseOnBlur&&Y.every(n=>e.regions[n]===t.regions[n])&&e.splash===t.splash&&e.splashOnNewChat===t.splashOnNewChat&&e.newChatSplashMs===t.newChatSplashMs&&JSON.stringify(e.piece)===JSON.stringify(t.piece)}var ft;function Gt(e){ft=e}function Le(){if(ft===void 0)throw new Error("ascii-rest: the module loader is not installed");return ft}var In="[data-conversation-content]",Ut="hero",qt="data-content-phase",Kt="data-conversation-session";function jt(e){let t=e.querySelector(In);return t===null?{phase:null,session:null}:{phase:t.getAttribute(qt),session:t.getAttribute(Kt)}}function zn(e,t){return t.phase!==Ut||e.phase===null?!1:e.phase!==Ut?!0:e.session===null||t.session===null?!1:e.session!==t.session}function Wt(e){let{doc:t,enabled:n,armed:a,busy:o,onOpen:r}=e,c=t.defaultView?.MutationObserver??(typeof MutationObserver>"u"?void 0:MutationObserver);if(c===void 0)return{dispose:()=>{}};let l=!1,h=jt(t),f=()=>{if(l)return;let w=jt(t),v=zn(h,w);h=w,v&&(!a()||!n()||o()||r())},g=new c(f);return g.observe(t.documentElement,{attributes:!0,attributeFilter:[qt,Kt],childList:!0,subtree:!0}),{dispose:()=>{l||(l=!0,g.disconnect())}}}function qe(e,t,n={}){let a=typeof t=="function"?t:t.default,o=typeof t=="function"?{}:t.meta,{fps:r=o.fps??30,motion:s=!1,resolution:c=1,...l}={...o.options,...n},h=a(l),{cols:f=80,rows:g=24,palette:w,ground:v,cell:I=2}=o,y=e instanceof HTMLCanvasElement?e:null,C=w&&y?new Uint8Array(f*g):void 0,M=B=>B[0]==="#"?[1,3,5].map(x=>Number.parseInt(B.slice(x,x+2),16)):(B.match(/[\d.]+/g)??[]).map(Number),N=B=>{let x=M(B);return .2126*(x[0]??0)+.7152*(x[1]??0)+.0722*(x[2]??0)<128},T=()=>({paper:y&&v?!N(v):!1,color:C}),P=!s&&typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches?o.still??0:0,k=()=>{},S;if(y){let B=re=>`${re}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`,x=y.getContext("2d"),A=document.createElement("canvas"),i=A.getContext("2d");if(x===null||i===null)return Fn();let b=new Map,m=0,p=0,E=0,G=0,F=0,$=0,W=-1,Z="",ee=new Int32Array(0),U=new Int32Array(0),L=new Int32Array(0),X=new Int32Array(0),de="",oe=!0,ce=C?new Uint8Array(f*g):void 0;y.style.display||="block",y.style.aspectRatio=`${String(f)} / ${String(g*I)}`;let ye=()=>{W=y.clientWidth;let re=(devicePixelRatio||1)*Math.min(2,Math.max(.5,c));m=W*re/f,p=m*I,E=Math.ceil(m),G=Math.ceil(p),F=E+2,$=G+2,y.width=Math.round(m*f),y.height=Math.round(p*g),A.width=F*32,A.height=$*32,ee=Int32Array.from({length:f+1},(te,j)=>Math.round(j*m)),U=Int32Array.from({length:g+1},(te,j)=>Math.round(j*p)),L=Int32Array.from({length:f},(te,j)=>Math.round(j*m+(m-E)/2)),X=Int32Array.from({length:g},(te,j)=>Math.round(j*p+(p-G)/2)),b.clear(),oe=!0},Re=(re,te)=>{let j=re*256+te,pe=b.get(j);if(pe!==void 0)return pe;b.size===1024&&(i.clearRect(0,0,A.width,A.height),b.clear());let le=b.size,we=le%32*F+1,ue=Math.floor(le/32)*$+1;return i.font=B(m/.6),i.textAlign="center",i.textBaseline="middle",i.fillStyle=w?.[te]??w?.[0]??Z,i.save(),i.beginPath(),i.rect(we-1,ue-1,F,$),i.clip(),i.fillText(String.fromCharCode(re),we+E/2,ue+G/2),i.restore(),b.set(j,le),le};k=()=>{!w&&getComputedStyle(y).color!==Z&&(Z=getComputedStyle(y).color,b.clear(),i.clearRect(0,0,A.width,A.height),oe=!0);let re=h(P,T());v&&(x.fillStyle=v),oe&&(v?x.fillRect(0,0,y.width,y.height):x.clearRect(0,0,y.width,y.height));for(let te=0,j=0,pe=0;te<re.length;te++){let le=re.charCodeAt(te);if(le===10){j=0,pe++;continue}let we=pe*f+j;if(oe||le!==de.charCodeAt(te)||C!==void 0&&ce!==void 0&&C[we]!==ce[we]){let ue=ee[j]??0,Ae=U[pe]??0,ze=(ee[j+1]??0)-ue,Fe=(U[pe+1]??0)-Ae;if(oe||(v?x.fillRect(ue,Ae,ze,Fe):x.clearRect(ue,Ae,ze,Fe)),le!==32){let xt=Re(le,C?.[we]??0);x.drawImage(A,xt%32*F+1+ue-(L[j]??0),Math.floor(xt/32)*$+1+Ae-(X[pe]??0),ze,Fe,ue,Ae,ze,Fe)}}j++}de=re,C!==void 0&&ce?.set(C),oe=!1},ye(),S=new ResizeObserver(()=>{y.clientWidth!==W&&(ye(),k())}),S.observe(y)}if(k(),!r)return dt(()=>{S?.disconnect()},()=>{},()=>{},()=>P);let u=matchMedia("(prefers-reduced-motion: reduce)"),R=0,d=0,O=!1,_=!1,D=B=>{R=requestAnimationFrame(D);let x=B-d;x<1e3/r-2||(d=B,P+=Math.min(x,100)/1e3,k())},H=()=>{let B=!_&&O&&!document.hidden&&(s||!u.matches);B&&!R?(d=performance.now(),R=requestAnimationFrame(D)):!B&&R&&(cancelAnimationFrame(R),R=0)},q=new IntersectionObserver(B=>{O=B[B.length-1]?.isIntersecting??!1,H()});return q.observe(e),document.addEventListener("visibilitychange",H),u.addEventListener("change",H),dt(()=>{q.disconnect(),S?.disconnect(),cancelAnimationFrame(R),R=0,document.removeEventListener("visibilitychange",H),u.removeEventListener("change",H)},()=>{_=!0,H()},()=>{_=!1,H()},()=>P)}function Fn(){return dt(()=>{},()=>{},()=>{},()=>0)}function dt(e,t,n,a){let o=e;return o.pause=t,o.resume=n,o.now=a,o}var xe="@lionad/dsh-client-ui-skin-ascii-rest",Ke="data-dsh-ascii-rest",he="data-ds-dark-theme",pt="ascii-rest",ut="dsh-skin-ascii-rest";function Bn({palette:e,React:t}){let n=e.length<=6?e:Array.from({length:6},(a,o)=>e[Math.round(o*(e.length-1)/5)]??"#000000");return t.createElement("div",{className:"ascii-rest-swatch","aria-hidden":"true"},...n.map((a,o)=>t.createElement("span",{key:o,style:{backgroundColor:a}})))}function Yt(e){let[t,n]=e.useState(document.body.hasAttribute(he));return e.useEffect(()=>{let a=new MutationObserver(()=>n(document.body.hasAttribute(he)));return a.observe(document.body,{attributes:!0,attributeFilter:[he]}),()=>a.disconnect()},[]),t}function Dn(e){let{React:t,scene:n,copy:a,loadPreview:o,options:r}=e,s=t.useRef(null),[c,l]=t.useState(!1),h=Yt(t);return t.useEffect(()=>{let f=s.current;if(f===null)return;let g=!1,w=null;f.replaceChildren(),l(!1);let v=document.createElement("canvas");return v.style.width="100%",v.style.height="100%",f.append(v),o(n.id).then(I=>{if(g)return;let C=ne(n,h?"dark":"light",r.lightMode);w=qe(v,{meta:{...I.meta,palette:C.palette,ground:C.ground},default:I.default},{fps:0,motion:!0})}).catch(()=>{g||l(!0)}),()=>{g=!0,w?.(),f.replaceChildren()}},[n.id,h,r.lightMode,o]),t.createElement("div",{className:"ascii-rest-preview"},t.createElement("div",{ref:s,style:{position:"absolute",inset:"0"}}),t.createElement("div",{className:"ascii-rest-preview__meta"},t.createElement("strong",null,n.name),t.createElement("span",null,`${String(n.cols)}\xD7${String(n.rows)}`)),c?t.createElement("p",{className:"ascii-rest-preview__error"},a.previewFailed):null)}function Vt(e){let{React:t,catalog:n,settings:a,copy:o}=e,r=Yt(t),s=n.find(d=>d.id===a.scene)??n[0],c=t.createElement("div",{className:"ascii-rest-actions"},t.createElement("button",{type:"button",className:"ascii-rest-button ascii-rest-button--primary",onClick:e.onOpenPanel},o.openPanel),t.createElement("button",{type:"button",className:"ascii-rest-button",onClick:()=>e.onAppearance({still:!a.appearance.still})},a.appearance.still?o.play:o.pause),t.createElement("button",{type:"button",className:"ascii-rest-button",onClick:e.onReset},o.reset)),l=t.createElement("header",{className:"ascii-rest-page__head"},t.createElement("h3",{className:"ascii-rest-page__title"},o.title),t.createElement("p",{className:"ascii-rest-page__note"},o.note)),h=t.createElement("div",{className:"ascii-rest-grid",role:"group","aria-label":o.scenes},...n.map(d=>t.createElement("button",{key:d.id,type:"button",className:"ascii-rest-card","aria-pressed":d.id===a.scene,onClick:()=>e.onScene(d.id)},t.createElement(Bn,{palette:d.palette,React:t}),t.createElement("span",{className:"ascii-rest-card__name"},d.name),t.createElement("span",{className:"ascii-rest-card__note"},d.note)))),f=(d,O,_)=>t.createElement("div",{className:"ascii-rest-field"},t.createElement("div",{className:"ascii-rest-field__text"},t.createElement("span",{className:"ascii-rest-field__label"},d),_===void 0?null:t.createElement("span",{className:"ascii-rest-field__hint"},_)),O),g=(d,O,_,D,H)=>t.createElement("div",{className:"ascii-rest-chips",role:"group","aria-label":d},...O.map(q=>t.createElement("button",{key:q,type:"button",className:"ascii-rest-chip","aria-pressed":q===D,onClick:()=>H(q)},_[q]??q))),w=(d,O,_,D)=>t.createElement("input",{type:"range",className:"ascii-rest-range","aria-label":d,min:_.min,max:_.max,step:_.step,value:O,onChange:H=>D(Number(H.target.value))}),v={"top-left":o.anchorTopLeft,top:o.anchorTop,"top-right":o.anchorTopRight,left:o.anchorLeft,center:o.anchorCenter,right:o.anchorRight,"bottom-left":o.anchorBottomLeft,bottom:o.anchorBottom,"bottom-right":o.anchorBottomRight},I={cover:o.fitCover,contain:o.fitContain},y={sidebar:o.regionSidebar,main:o.regionMain,rightbar:o.regionRightbar,bottom:o.regionBottom},C={width:172,height:96},M=s===void 0?null:Oe({cols:s.cols,rows:s.rows,cell:s.cell},C.width,C.height,{fit:a.options.fit,anchor:a.options.anchor,zoom:a.options.zoom}),N=t.createElement("div",{className:"ascii-rest-anchor",style:{width:`${String(C.width)}px`,height:`${String(C.height)}px`}},M===null||s===void 0?null:t.createElement("div",{className:"ascii-rest-anchor__picture",style:{left:`${String(M.left)}px`,top:`${String(M.top)}px`,width:`${String(M.width)}px`,height:`${String(M.height)}px`,backgroundImage:`linear-gradient(105deg, ${ne(s,r?"dark":"light",a.options.lightMode).palette.slice(0,12).map((d,O,_)=>`${d} ${String(O/_.length*100)}%`).join(", ")})`}}),t.createElement("div",{className:"ascii-rest-anchor__cells",role:"group","aria-label":o.anchor},...$e.map(d=>t.createElement("button",{key:d,type:"button",className:"ascii-rest-anchor__cell","aria-pressed":d===a.options.anchor,"aria-label":v[d]??d,title:v[d]??d,onClick:()=>e.onPlacement({anchor:d})},t.createElement("span",{className:"ascii-rest-anchor__dot"}))))),T={on:o.splashOn,off:o.splashOff},z=t.createElement("section",{className:"ascii-rest-section"},t.createElement("h4",{className:"ascii-rest-section__title"},o.splash),t.createElement("p",{className:"ascii-rest-section__note"},o.splashNote),f(o.splash,g(o.splash,["on","off"],T,a.splash?"on":"off",d=>e.onSplash(d==="on"))),f(o.splashOnNewChat,g(o.splashOnNewChat,["on","off"],T,a.splashOnNewChat?"on":"off",d=>e.onSplashOnNewChat(d==="on")),o.splashOnNewChatNote),f(o.splashOnNewChatDuration,w(o.splashOnNewChatDuration,a.newChatSplashMs,Te,d=>e.onNewChatSplashMs(d)),`${(a.newChatSplashMs/1e3).toFixed(2).replace(/\.?0+$/,"")} ${o.splashDurationUnit}`)),P={ink:o.lightInk,duotone:o.lightDuotone},k=t.createElement("section",{className:"ascii-rest-section"},t.createElement("h4",{className:"ascii-rest-section__title"},o.lightMode),t.createElement("p",{className:"ascii-rest-section__note"},o.lightModeNote),f(o.lightMode,g(o.lightMode,He,P,a.options.lightMode,d=>e.onPlacement({lightMode:d})))),S=t.createElement("section",{className:"ascii-rest-section"},t.createElement("h4",{className:"ascii-rest-section__title"},o.placement),t.createElement("p",{className:"ascii-rest-section__note"},o.placementNote),t.createElement("div",{className:"ascii-rest-placement"},t.createElement("div",{className:"ascii-rest-placement__controls"},f(o.fit,g(o.fit,Ge,I,a.options.fit,d=>e.onPlacement({fit:d}))),f(o.zoom,w(o.zoom,a.options.zoom,{min:.5,max:3,step:.01},d=>e.onPlacement({zoom:d})),`${a.options.zoom.toFixed(2)}\xD7`)),t.createElement("div",{className:"ascii-rest-placement__stage"},N,t.createElement("p",{className:"ascii-rest-placement__caption"},v[a.options.anchor]??"")))),u=t.createElement("section",{className:"ascii-rest-section"},t.createElement("h4",{className:"ascii-rest-section__title"},o.regions),t.createElement("p",{className:"ascii-rest-section__note"},o.regionsNote),...Y.map(d=>f(y[d]??d,w(y[d]??d,a.regions[d],{min:0,max:1,step:.01},O=>e.onRegions({[d]:O})),`${Math.round(a.regions[d]*100)}%`))),R=t.createElement("p",{className:"ascii-rest-credit"},`${o.credit} `,t.createElement("a",{href:"https://ascii.rest/",target:"_blank",rel:"noreferrer noopener"},"ascii.rest"));return t.createElement("div",{className:"ascii-rest-page"},l,s===void 0?null:t.createElement(Dn,{scene:s,options:a.options,loadPreview:e.loadPreview,copy:o,React:t}),c,z,k,S,u,h,R)}var gt={};Mt(gt,{default:()=>en,meta:()=>Jt});var Jt={name:"salt flat",category:"scenes",note:"the vercel triangle over a mirror of salt, the sun rising behind its tip",cols:200,rows:100,cell:1,fps:15,ground:"#000000",palette:["#0d0d0e","#161617","#1f1f21","#2a2a2c","#363638","#444446","#555557","#69696b","#808082","#9a9a9c","#b8b8ba","#d8d8da","#ffffff","#50e3c2","#0070f3","#7928ca","#ff0080","#ff4d4d","#f9cb28","#b0f2e3","#8cbcf9","#bb94e4","#ff8cc0","#ffa6a6","#fce59a","#24665a","#00326d","#36125b","#73003a","#732323","#705b12"]},se=200,Me=100,me=100,Ve=22,We=Ve*Math.sqrt(3),V=57,Hn=1.7,be=V-Hn,Qt=be-We,$n=Qt+3.2,Q=Math.sqrt(3)/2,Gn=24,ht=Math.PI*2,Un=" \xB7\u2022\u25CF",jn=[0,.3,.6,1],qn=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5].map(e=>e/16-.47),Zt=[[.31,.89,.76],[0,.44,.95],[.47,.16,.79],[1,0,.5],[1,.3,.3],[.98,.8,.16]];function ke(e,t){let n=Math.imul(e|0,374761393)+Math.imul(t|0,668265263);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}function Xt(e,t){let n=Math.floor(e),a=Math.floor(t),o=e-n,r=t-a,s=o*o*(3-2*o),c=r*r*(3-2*r),l=ke(n,a),h=ke(n+1,a),f=ke(n,a+1),g=ke(n+1,a+1);return l+(h-l)*s+(f-l)*c+(l-h-f+g)*s*c}var ge=e=>e<0?0:e>1?1:e,ie=(e,t,n)=>{let a=ge((n-e)/(t-e));return a*a*(3-2*a)},Kn=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)/255),Ye=[0,0,0];function Wn(e){let t=(e%1+1)%1*6,n=Math.floor(t),a=t-n,o=Zt[n],r=Zt[(n+1)%6];for(let s=0;s<3;s++)Ye[s]=o[s]+(r[s]-o[s])*a}function Yn(e,t){return-(e-(me-Ve))*Q-(t-be)*.5}function Vn(e,t){return(e-(me+Ve))*Q-(t-be)*.5}function en(){let e=Jt.palette.map(Kn),t=se*Me,n=new Array(t),a=new Uint8Array(32768).fill(255),o=(M,N,T)=>{let z=Math.min(31,M*31.99|0)<<10|Math.min(31,N*31.99|0)<<5|Math.min(31,T*31.99|0);if(a[z]!==255)return a[z];let P=0,k=1e9;for(let S=0;S<e.length;S++){let u=e[S][0]-M,R=e[S][1]-N,d=e[S][2]-T,O=.3*u*u+.5*R*R+.2*d*d;O<k&&(k=O,P=S)}return a[z]=P},r=250,s=64,c=2,l=new Float32Array(t),h=new Float32Array(t);for(let M=0;M<Me;M++)for(let N=0;N<se;N++){let T=M*se+N,z=M+.5;if(z<V){z<V-14&&ke(N,M*5+3)>.988&&(h[T]=.4+.6*ke(M,N));continue}let P=z-V,k=r/P,S=(N+.5-me)*k/s,u=S+.16*(Xt(S*.5,k*.5)-.5),R=k+.16*(Xt(S*.5+7.3,k*.5+1.9)-.5),d=2/3*u/c,O=(-1/3*u+Math.sqrt(3)/3*R)/c,_=Math.round(d),D=Math.round(O),H=Math.round(-d-O),q=Math.abs(_-d),B=Math.abs(D-O),x=Math.abs(H+d+O);q>B&&q>x?_=-D-H:B>x&&(D=-_-H);let A=u-c*1.5*_,i=R-c*Math.sqrt(3)*(D+_/2),b=Math.abs(i),m=Math.abs(Q*A+.5*i),p=Math.abs(Q*A-.5*i),E=0,G=Math.sign(i),F=b;m>F&&(F=m,E=Q*Math.sign(Q*A+.5*i),G=.5*Math.sign(Q*A+.5*i)),p>F&&(F=p,E=Q*Math.sign(Q*A-.5*i),G=-.5*Math.sign(Q*A-.5*i));let $=c*Q-F,W=-(k*k)/r,Z=k/s,ee=(N+.5-me)/s*W,U=E*Z,L=E*ee+G*W,X=$/Math.sqrt(U*U+L*L+1e-9),de=c*2*Q/Math.abs(W);l[T]=ie(.95,.25,X)*ie(5,15,de)}let f=1024,g=new Float32Array(f),w=new Float32Array(t),v=new Float32Array(t),I=new Float32Array(t),y=new Uint16Array(t),C=new Float32Array(t);for(let M=0;M<Me;M++)for(let N=0;N<se;N++){let T=M*se+N,z=N+.5,P=M+.5<V?M+.5:2*V-M-.5,k=z-me,S=P-$n,u=Math.sqrt(k*k+S*S),R=V-P;w[T]=.22*Math.exp(-R/3)+.025*Math.exp(-R/10)+.8*Math.exp(-(R*R)/.7)+.35*Math.exp(-(S*S)/.5)*Math.exp(-Math.abs(k)/32)+(u<4.5?1:0),v[T]=.9*Math.exp(-u/2.5)+.25*Math.exp(-u/8);let d=Math.atan2(k,-S);I[T]=ie(4,12,u)*Math.exp(-u/50)*ie(2.35,1.75,Math.abs(d)),y[T]=Math.min(f-1,Math.floor((d+Math.PI)/ht*f)),C[T]=(.3+.25*Math.exp(-(k*k)/2500))*ie(V+2,V+12,M+.5)}return(M,{color:N}={})=>{let T=ht/Gn,z=.92+.08*Math.sin(M*T*2),P=M*T,k=M%6/1.4,S=Math.min(1,k),u=k<1?.5+.5*k:k<1.5?1-(k-1)*2:0,R=be-We*S*S,d=k>.8&&k<1.5?Math.sin((k-.8)/.7*Math.PI):0;for(let x=0;x<f;x++){let A=x/f*ht-Math.PI,i=.5+.5*Math.cos(14*A+P+1.4*Math.sin(5*A-P*2)),b=.5+.5*Math.cos(23*A-P*3+.9*Math.sin(3*A+P));i*=i,i*=i,i*=i,b*=b,b*=b,b*=b,b*=b,g[x]=(i*.55+b*.18)*z}let O=0,_=0,D=0,H=0,q=(x,A,i,b)=>{let m=x-me,p=w[i]+v[i]*z+I[i]*g[y[i]];if(u>0){let L=Ve*(1-(be-R)/We),X=A-R,de=Math.min((x-me+L)**2,(x-me-L)**2)+X*X;p+=Math.exp(-de/5)*u*.7}if(d>0){let L=A-Qt;p+=d*(Math.exp(-(L*L)/.35)*Math.exp(-Math.abs(m)/16)+Math.exp(-(m*m)/.35)*Math.exp(-Math.abs(L)/12))*.9}if(b){let L=h[Math.floor(A)*se+Math.floor(x)];L&&(p=Math.max(p,L*(.65+.35*Math.sin(M*T*(2+(L*10|0))+L*40))*ie(.25,.04,p)))}O=p,_=p,D=p,H=0;let E=Yn(x,A),G=Vn(x,A),F=A-be,$=Math.max(E,G),W=Math.max($,F);if(W>4)return;let Z=ge(.5-W*1.4);H=ge(.5-W*.5),O*=1-Z,_*=1-Z,D*=1-Z;let ee=ge((be-A)/We);if(F<.4){let L=Math.exp(-(($+.55)*($+.55))/.3)*(.8+.4*ee);if(u>0&&(L+=Math.exp(-((A-R)*(A-R))/3)*u*Math.exp(-(($+.5)*($+.5))/.6)*1.2),L*=ie(.4,-.6,F),O+=L,_+=L,D+=L,$>-.5){let X=Math.exp(-(($-.7)*($-.7))/.5)*(.45+.3*ee)*ie(.4,-1.2,F);Wn($*.18+ee*.9-M/6+(E>G?0:.5)),O+=X*Ye[0],_+=X*Ye[1],D+=X*Ye[2]}}let U=Math.exp(-((F+.5)*(F+.5))/.2)*($<0?1:0)*.32;O+=U,_+=U,D+=U};for(let x=0;x<Me;x++)for(let A=0;A<se;A++){let i=x*se+A,b=x+.5,m=A+.5,p=0;if(b<V)q(m,b,i,!0),p=.05*ie(10,V,b);else{let U=.06+(b-V)*.011,L=M*T,X=m+U*(Math.sin(b*.8-L*6+Math.sin(m*.05)*2)*.7+Math.sin(m*.11+b*1.3-L*4)*.35),de=2*V-b+U*.4*Math.sin(m*.07-L*3+b*.6);q(X,de,i,!1);let oe=.8-.5*ie(V,Me,b);O*=oe,_*=oe,D*=oe;let ce=l[i]*(1-.85*H);if(ce>0){let ye=C[i],Re=1-.55*ce;O=O*Re+ce*ye,_=_*Re+ce*ye,D=D*Re+ce*ye}p=.02}let E=O,G=_,F=D,$=Math.max(E,G,F,1e-4),W=$<.008?0:ge(p+(1-p)*Math.pow($,.85)*.95),Z=Math.max(0,Math.min(3,Math.round(W*3+qn[(x&3)*4+(A&3)])));if(n[i]=Un[Z],N){let U=(.3+.7*(Z?Math.min(1,(W+.06)/jn[Z]):0))/$;N[i]=o(ge(E*U),ge(G*U),ge(F*U))}}let B=[];for(let x=0;x<Me;x++)B.push(n.slice(x*se,(x+1)*se).join(""));return B.join(`
`)}}var Zn=()=>{let e=tn(gt);if(e===null)throw new Error('ascii-rest: the built-in "salt-flat" piece did not have the expected shape');return e},Xn={"salt-flat":Zn};function Jn(e){return`client.${e}.js`}function Qn(e){if(!/^[a-z0-9][a-z0-9-]*$/.test(e))throw new Error(`ascii-rest: "${e}" is not a scene id`);return`./${Jn(e)}`}var mt=new Map;async function Ie(e){let t=mt.get(e);if(t!==void 0)return t;let n=Xn[e];if(n!==void 0){let s=n();return mt.set(e,s),s}let a=Le();if(a===void 0)throw new Error("ascii-rest: the module loader is not available");let o=await a.async(Qn(e)),r=tn(o);if(r===null)throw new Error(`ascii-rest: scene "${e}" did not load a piece module`);return mt.set(e,r),r}function tn(e){let t=e;if(t===null||typeof t!="object")return null;let n=t.meta,a=t.default;return typeof n!="object"||n===null||typeof a!="function"?null:t}function ea(e,t){return`${e}${Math.round(Math.max(0,Math.min(1,t))*255).toString(16).padStart(2,"0")}`}var ta="data-ascii-rest-layer";function Ee(e=document){return e.body.hasAttribute(he)?"dark":"light"}function Ze(e,t=document){let{scene:n}=e,a=e.geometry,o=Ee(t),r=null,s=!1,c=e.still?0:e.fps,l=!1,h=t.createElement("div");h.setAttribute(ta,""),h.setAttribute("aria-hidden","true"),h.style.position="fixed",h.style.inset="0",h.style.zIndex="-1",h.style.overflow="hidden",h.style.pointerEvents="none",h.style.contain="strict";let f=t.createElement("canvas");f.style.position="absolute",f.style.display="block",f.style.left="0",f.style.top="0";let g=t.createElement("div");g.setAttribute("aria-hidden","true"),g.style.position="absolute",g.style.inset="0",g.style.pointerEvents="none";let w=t.createElement("div");w.setAttribute("aria-hidden","true"),w.style.position="absolute",w.style.inset="0",w.style.pointerEvents="none",h.append(f,g,w);let v=()=>ne(n,o,e.lightMode),I=()=>v().ground,y=()=>{h.style.backgroundColor=I(),h.style.opacity=String(e.opacity),h.style.filter=e.blur>0?`blur(${String(e.blur)}px)`:"",g.style.backgroundColor=I(),g.style.opacity=String(e.veil);let u=e.scrim;w.style.opacity=String(u),w.style.background=u>0?`linear-gradient(${String(e.scrimAngle)}deg, ${I()} 0%, ${ea(I(),0)} 62%)`:""},C=()=>{r?.(),r=null,c=e.still?0:e.fps;let u=v(),R={meta:{...e.module.meta,palette:u.palette,ground:u.ground},default:e.module.default};try{r=qe(f,R,{...e.pieceOptions,fps:c,resolution:e.resolution,motion:!0}),l&&r.pause()}catch(d){N(),e.onError?.(d)}},M=u=>{if(s)return;u!==void 0&&(a=u);let R=Oe(n,window.innerWidth,window.innerHeight,a);f.style.width=`${String(R.width)}px`,f.style.height=`${String(R.height)}px`,f.style.left=`${String(R.left)}px`,f.style.top=`${String(R.top)}px`},N=()=>{r?.(),r=null,h.remove()},T=()=>M(),z=()=>r?.pause(),P=()=>{l||r?.resume()},k=!1,S=u=>{u!==k&&(k=u,u?(window.addEventListener("blur",z),window.addEventListener("focus",P)):(window.removeEventListener("blur",z),window.removeEventListener("focus",P)))};try{t.body.prepend(h),y(),C(),M()}catch(u){N(),e.onError?.(u)}return window.addEventListener("resize",T),S(e.pauseOnBlur),{element:h,relayout:M,rescheme:()=>{if(s)return;let u=Ee(t);u!==o&&(o=u,y(),C(),M())},pause:()=>{s||(l=!0,r?.pause())},resume:()=>{s||(l=!1,r?.resume())},restyle:u=>{if(s)return;e.opacity=u.opacity,e.blur=u.blur,e.veil=u.veil,e.scrim=u.scrim,e.scrimAngle=u.scrimAngle,e.pauseOnBlur=u.pauseOnBlur,S(u.pauseOnBlur),y();let R=u.still?0:u.fps,d=u.resolution!==e.resolution;(R!==c||d)&&(e.still=u.still,e.fps=u.fps,e.resolution=u.resolution,C())},dispose:()=>{s||(s=!0,window.removeEventListener("resize",T),S(!1),N())}}}var na="data-ascii-rest-splash",aa="[data-dsh-boot]",oa="[data-shell-bottom]",ra={minVisibleMs:1200,maxWaitMs:5e3,fadeMs:650,fadeInMs:0,pollMs:50};function nn(){return typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches}function an(e){let{doc:t,scene:n}=e,a={...ra,...e.timing},o=Date.now(),r=t.createElement("div");r.setAttribute(na,""),r.setAttribute("aria-hidden","true"),r.style.position="fixed",r.style.inset="0",r.style.zIndex="2147483500",r.style.overflow="hidden",r.style.contain="strict",r.style.pointerEvents="auto";let s=a.fadeInMs>0&&!nn();r.style.opacity=s?"0":"1",r.style.backgroundColor=ne(n,Ee(t),e.lightMode).ground,t.body.append(r),s&&(r.getBoundingClientRect(),r.style.transition=`opacity ${String(a.fadeInMs)}ms linear`,r.style.opacity="1");let c=null,l=null,h=null,f=null,g=null,w=!1,v=!1,I=()=>{for(let S of[l,h,f,g])S!==null&&clearTimeout(S);l=null,h=null,f=null,g=null},y=()=>{v||(v=!0,I(),c?.dispose(),c=null,r.remove())},C=S=>{v||(y(),e.onError?.(S))},M=()=>{v||(y(),e.onEnd?.())},N=()=>{if(w||v)return;w=!0,I();let S=nn()?0:a.fadeMs;r.style.transition=`opacity ${String(S)}ms ease-out`,r.style.opacity="0",g=setTimeout(M,S)},T=S=>{w||v||f!==null||(f=setTimeout(()=>{f=null,N()},S))},z=()=>t.querySelector(aa)===null&&t.querySelector(oa)!==null,P=()=>{if(l=null,!(w||v)){if(z()){T(Math.max(0,a.minVisibleMs-(Date.now()-o)));return}l=setTimeout(P,a.pollMs)}},k=S=>{if(v)return;let u;try{u=Ze({scene:n,module:S,pieceOptions:e.pieceOptions,opacity:1,blur:0,veil:0,scrim:0,scrimAngle:180,still:e.still,pauseOnBlur:!1,fps:e.fps,resolution:e.resolution,lightMode:e.lightMode,geometry:{fit:"cover",anchor:"center",zoom:1},onError:C},t)}catch(R){C(R);return}if(v){u.dispose();return}u.element.style.zIndex="0",c=u,r.append(u.element)};return typeof e.module.then=="function"?e.module.then(k,C):k(e.module),v?{element:r,dispose:y}:(l=setTimeout(P,a.pollMs),h=setTimeout(N,a.maxWaitMs),{element:r,dispose:y})}var bt="dsh-skin:ascii-rest:settings";function sa(e){if(e!==void 0)try{let t=e.getItem(bt);return t===null?void 0:JSON.parse(t)}catch{return}}function on(e,t){let n=t??(typeof localStorage>"u"?void 0:localStorage),a=Se(sa(n),e),o=new Set,r=c=>{if(n!==void 0)try{n.setItem(bt,JSON.stringify(c))}catch{}},s=c=>{if(!Pe(a,c)){a=c;for(let l of o)l(a)}};return{get:()=>a,set:c=>{let l=Se(c,e);Pe(a,l)||(r(l),s(l))},update:c=>{let l=Se(c(a),e);Pe(a,l)||(r(l),s(l))},subscribe:c=>(o.add(c),()=>{o.delete(c)}),reset:()=>{try{n?.removeItem(bt)}catch{}s(Se(void 0,e))}}}var rn=`
/* The page itself must not paint over the layer, which sits at a negative
   z-index so it can be behind the shell's opaque frame. */
body[data-dsh-ascii-rest] {
  background-color: transparent;
}

body[data-dsh-ascii-rest] [data-ascii-rest-layer] {
  transform: translateZ(0);
}

/* The tuning panel floats over the application, in the picture's own corner. */
[data-ascii-rest-gui] {
  position: fixed;
  right: 16px;
  bottom: 16px;
  z-index: 2147483000;
}

/* lil-gui ships a flat dark panel. These rules bind it to the host's tokens, so
   the panel belongs to the application instead of sitting on top of it as a
   foreign window. Nothing about its layout is touched.

   The palette is declared on every lil-gui element, not on the root alone.
   lil-gui's stylesheet puts its own dark defaults on the lil-gui class, which is
   the root "and" every folder; a root-only override is therefore replaced by
   those defaults for everything that sits inside a folder, which is nearly every
   control. The light theme used to paint near-white labels and #424242 widgets
   on its own paper surface for exactly that reason.

   The lil- prefix is lil-gui 0.21's; before it the prefix was empty, so these
   selectors only fit that version on purpose. */
[data-ascii-rest-gui] .lil-gui {
  --background-color: color-mix(in srgb, var(--dsw-alias-bg-layer-2) 94%, transparent);
  --text-color: var(--dsw-alias-label-primary);
  --title-background-color: color-mix(in srgb, var(--dsw-alias-label-primary) 7%, transparent);
  --title-text-color: var(--dsw-alias-label-primary);
  /* The light theme's panel is a grey sheet, so the same wash that reads as a
     field on an ink panel reads as a hole in paper: the light theme takes the
     lighter alphas, and the dark theme (below) takes heavier ones. */
  --widget-color: color-mix(in srgb, var(--dsw-alias-label-primary) 8%, transparent);
  --hover-color: color-mix(in srgb, var(--dsw-alias-label-primary) 12%, transparent);
  --focus-color: color-mix(in srgb, var(--dsw-alias-brand-primary) 26%, transparent);
  /* A numeral is text, so it takes the label colour rather than the accent. The
     accent is chosen for chroma, not for contrast, and on this panel's field a
     scene can hand it anything from 1:1 to 14:1: a value in the label hierarchy
     is legible on every scene in both schemes, and the accent stays where it is
     an affordance (the knob below, the focus wash) instead of being text. */
  --number-color: var(--dsw-alias-label-primary);
  --string-color: var(--dsw-alias-state-success-primary);
  --font-family: var(--dsw-font-family, ui-sans-serif, system-ui, sans-serif);
  --font-size: 12px;
  --input-font-size: 12px;
}

body[${he}] [data-ascii-rest-gui] .lil-gui {
  --widget-color: color-mix(in srgb, var(--dsw-alias-label-primary) 12%, transparent);
  --hover-color: color-mix(in srgb, var(--dsw-alias-label-primary) 16%, transparent);
  --focus-color: color-mix(in srgb, var(--dsw-alias-brand-primary) 22%, transparent);
}

/* The slider's knob is the one place the scene's accent draws a mark rather than
   washing a surface, so it keeps the hue; it is pulled toward the label colour
   far enough to stay a mark on the field in either theme (the raw accent is
   about 1.7:1 on the light theme's field). */
[data-ascii-rest-gui] .lil-gui .lil-number .lil-fill {
  border-right-color: color-mix(in srgb, var(--dsw-alias-brand-primary) 66%, var(--dsw-alias-label-primary));
}

/* The frame belongs to the panel itself, not to the folders nested in it. */
[data-ascii-rest-gui] .lil-gui.lil-root {
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: var(--dsw-radius-md, 12px);
  overflow: hidden;
  backdrop-filter: blur(12px);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.28);
  color: var(--dsw-alias-label-primary);
}

/* One header band for the root's title and for every folder row: folding a
   folder and folding the whole panel are the same gesture, so they are painted
   the same way. */
[data-ascii-rest-gui] .lil-gui .lil-title {
  background: var(--title-background-color);
  color: var(--title-text-color);
}

[data-ascii-rest-gui] .lil-gui button {
  color: var(--dsw-alias-label-primary);
}

/* lil-gui's title only collapses the panel, so the dismiss control sits beside
   it rather than replacing it: folding and closing are different intentions. */
[data-ascii-rest-gui] .ascii-rest-gui {
  position: relative;
}

[data-ascii-rest-gui] .ascii-rest-gui__close {
  position: absolute;
  top: 0;
  right: 0;
  width: 28px;
  height: var(--title-height, 26px);
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  font-size: 16px;
  line-height: 1;
  cursor: pointer;
  z-index: 1;
}

[data-ascii-rest-gui] .ascii-rest-gui__close:hover {
  color: var(--dsw-alias-label-primary);
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 12%, transparent);
}

/* Keep the title text clear of the dismiss control. */
[data-ascii-rest-gui] .lil-gui.lil-root > .lil-title {
  padding-right: 30px;
}

/* The settings page reads like a contact sheet, not a form. */
.ascii-rest-page {
  display: flex;
  flex-direction: column;
  gap: 18px;
  padding: 4px 2px 32px;
  color: var(--dsw-alias-label-primary);
}

.ascii-rest-page__head {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.ascii-rest-page__title {
  margin: 0;
  font-size: 15px;
  font-weight: 600;
  letter-spacing: 0.01em;
}

.ascii-rest-page__note {
  margin: 0;
  font-size: 12px;
  line-height: 1.6;
  color: var(--dsw-alias-label-secondary);
}

/* The live preview keeps the scene's own aspect ratio; the canvas inside is
   sized by the cover maths, so it crops rather than stretches. */
.ascii-rest-preview {
  position: relative;
  aspect-ratio: 2 / 1;
  width: 100%;
  overflow: hidden;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: var(--dsw-radius-lg, 16px);
  background: #0b0b0c;
}

.ascii-rest-preview canvas {
  position: absolute;
  display: block;
}

.ascii-rest-preview__meta {
  position: absolute;
  left: 12px;
  bottom: 10px;
  display: flex;
  align-items: baseline;
  gap: 8px;
  font-size: 11px;
  color: rgba(255, 255, 255, 0.82);
  text-shadow: 0 1px 3px rgba(0, 0, 0, 0.8);
  pointer-events: none;
}

.ascii-rest-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(196px, 1fr));
  gap: 8px;
}

.ascii-rest-card {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 10px 12px;
  text-align: left;
  cursor: pointer;
  background: color-mix(in srgb, var(--dsw-alias-bg-layer-1) 60%, transparent);
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: var(--dsw-radius-sm, 8px);
  color: inherit;
  font: inherit;
  transition:
    border-color 120ms var(--ds-ease-in-out, ease),
    background-color 120ms var(--ds-ease-in-out, ease);
}

.ascii-rest-card:hover {
  background: color-mix(in srgb, var(--dsw-alias-bg-layer-2) 78%, transparent);
}

.ascii-rest-card[aria-pressed="true"] {
  border-color: var(--dsw-alias-brand-primary);
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 14%, transparent);
}

.ascii-rest-card__name {
  font-size: 12px;
  font-weight: 600;
}

.ascii-rest-card__note {
  font-size: 11px;
  line-height: 1.5;
  color: var(--dsw-alias-label-secondary);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* A settings section: a titled block of control rows. */
.ascii-rest-section {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 14px 16px;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: var(--dsw-radius-md, 12px);
  background: color-mix(in srgb, var(--dsw-alias-bg-layer-1) 55%, transparent);
}

.ascii-rest-section__title {
  margin: 0;
  font-size: 12px;
  font-weight: 600;
}

.ascii-rest-section__note {
  margin: 0 0 4px;
  font-size: 11px;
  line-height: 1.55;
  color: var(--dsw-alias-label-secondary);
}

/* One control on one line: the label and its hint on the left, the control on
   the right, so the eye can scan a column of values instead of a stack. */
.ascii-rest-field {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  min-height: 28px;
  font-size: 12px;
}

.ascii-rest-field__text {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.ascii-rest-field__label {
  color: var(--dsw-alias-label-primary);
}

.ascii-rest-field__hint {
  font-size: 11px;
  color: var(--dsw-alias-label-secondary);
  font-variant-numeric: tabular-nums;
}

.ascii-rest-range {
  flex: 0 0 132px;
  accent-color: var(--dsw-alias-brand-primary);
}

/* A named choice is a chip, not a dropdown: two or nine options are all visible
   at once, and a select would hide the vocabulary the page exists to explain. */
.ascii-rest-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  justify-content: flex-end;
  max-width: 60%;
}

.ascii-rest-chip {
  font: inherit;
  font-size: 11px;
  padding: 3px 8px;
  border-radius: 6px;
  border: 1px solid var(--dsw-alias-border-l1);
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  cursor: pointer;
}

.ascii-rest-chip:hover {
  border-color: var(--dsw-alias-border-l2);
  color: var(--dsw-alias-label-primary);
}

.ascii-rest-chip[aria-pressed="true"] {
  border-color: var(--dsw-alias-brand-primary);
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 16%, transparent);
  color: var(--dsw-alias-label-primary);
}

/* Placement reads as one instrument: the controls on the left, the geometry they
   drive on the right. The stage is where the anchor is chosen, so it sits beside
   the switches rather than stranded at the end of a full-width row with half the
   width empty. */
.ascii-rest-placement {
  display: flex;
  gap: 20px;
  align-items: flex-start;
  justify-content: space-between;
  margin-top: 4px;
}

.ascii-rest-placement__controls {
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1 1 auto;
  min-width: 0;
}

.ascii-rest-placement__stage {
  display: flex;
  flex-direction: column;
  gap: 6px;
  align-items: center;
  flex: 0 0 auto;
}

.ascii-rest-placement__caption {
  margin: 0;
  font-size: 11px;
  color: var(--dsw-alias-label-secondary);
}

/* The anchor pad is the window, not nine tiles: the scene sits inside it at the
   size and offset the real background uses, so the crop is shown rather than
   described. The picture is a gradient of the scene's own palette, drawn behind
   the cells and clipped by the frame, which is precisely what cover does to the
   canvas. (No backticks in these comments: this file is a template literal.) */
.ascii-rest-anchor {
  position: relative;
  overflow: hidden;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 8px;
  background: var(--dsw-alias-bg-layer-2);
  flex: 0 0 auto;
}

.ascii-rest-anchor__picture {
  position: absolute;
  /* Behind the cells, never between them and the pointer. */
  pointer-events: none;
  opacity: 0.55;
  transition: left 160ms ease-out, top 160ms ease-out, width 160ms ease-out, height 160ms ease-out;
}

.ascii-rest-anchor__cells {
  position: absolute;
  inset: 0;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-template-rows: repeat(3, 1fr);
}

.ascii-rest-anchor__cell {
  display: grid;
  place-items: center;
  padding: 0;
  border: 0;
  border-radius: 4px;
  background: transparent;
  cursor: pointer;
}

.ascii-rest-anchor__dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--dsw-alias-label-primary);
  opacity: 0.4;
  transition: opacity 120ms ease-out, transform 120ms ease-out, background-color 120ms ease-out;
}

.ascii-rest-anchor__cell:hover .ascii-rest-anchor__dot {
  opacity: 0.9;
  transform: scale(1.4);
}

/* The chosen position is the dot alone. A tinted cell would draw a second
   rectangle inside the frame, competing with the picture that is already
   drawn there for the same reason. */
.ascii-rest-anchor__cell[aria-pressed="true"] .ascii-rest-anchor__dot {
  width: 11px;
  height: 11px;
  opacity: 1;
  background: var(--dsw-alias-brand-primary);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--dsw-alias-brand-primary) 22%, transparent);
}

/* Keyboard focus is themed rather than left to the browser's blue ring, which
   belongs to no design system and is the one default that shows up on every
   control in this page. */
.ascii-rest-chip:focus-visible,
.ascii-rest-anchor__cell:focus-visible,
.ascii-rest-button:focus-visible,
.ascii-rest-card:focus-visible {
  outline: 2px solid var(--dsw-alias-brand-primary);
  outline-offset: 2px;
}

.ascii-rest-range:focus-visible {
  outline: 2px solid var(--dsw-alias-brand-primary);
  outline-offset: 4px;
  border-radius: 4px;
}

/* The palette strip: the one honest thumbnail that costs nothing to draw. */
.ascii-rest-swatch {
  display: flex;
  height: 10px;
  border-radius: 3px;
  overflow: hidden;
  border: 1px solid var(--dsw-alias-border-l1);
}

.ascii-rest-swatch span {
  flex: 1 1 auto;
}

.ascii-rest-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
}

.ascii-rest-button {
  font: inherit;
  font-size: 12px;
  padding: 6px 12px;
  border-radius: var(--dsw-radius-sm, 8px);
  border: 1px solid var(--dsw-alias-border-l1);
  background: color-mix(in srgb, var(--dsw-alias-bg-layer-2) 72%, transparent);
  color: var(--dsw-alias-label-primary);
  cursor: pointer;
}

.ascii-rest-button:hover {
  border-color: var(--dsw-alias-border-l2);
}

.ascii-rest-button--primary {
  border-color: color-mix(in srgb, var(--dsw-alias-brand-primary) 60%, transparent);
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 18%, transparent);
}

.ascii-rest-credit {
  font-size: 11px;
  color: var(--dsw-alias-label-secondary);
}

.ascii-rest-credit a {
  color: inherit;
}
`;function Xe(e){return typeof e=="object"&&e!==null&&typeof e.style=="object"&&e.style!==null&&typeof e.getAttribute=="function"}var yt="data-ascii-rest-region",sn=["--dsw-alias-bg-base","--dsw-specific-sidebar-fill"];function cn(e){let t=e.querySelector("[data-rightbar-col]"),n=e.querySelector("[data-shell-bottom]");if(!Xe(t)||!Xe(n))return null;let a=t.parentElement;if(a===null)return null;let o=t.previousElementSibling,r=a.firstElementChild;return!Xe(o)||!Xe(r)||r===o||r===n||r===t?null:{sidebar:r,main:o,rightbar:t,bottom:n}}function ln(e){for(let t of Y)e[t].setAttribute(yt,t)}function wt(e){for(let t of Y){let n=e[t];n.style.removeProperty("background-color");for(let a of sn)n.style.removeProperty(a)}}function vt(e){wt(e);for(let t of Y)e[t].removeAttribute(yt)}function fn(e,t){for(let n of Y){let a=e[n],o=t[n];a.style.backgroundColor=o;for(let r of sn)a.style.setProperty(r,o)}}function St(e){return Y.every(t=>{let n=e[t];return n.isConnected&&n.getAttribute(yt)===t})}var un=.58,hn=.66;function K(e,t){let n=t<0?0:t>1?1:t;return`${e}${Math.round(n*255).toString(16).padStart(2,"0")}`}function dn(e,t,n){return Math.min(1,(e==="dark"?un:hn)*n*t)}function gn(e){let t=e.scene.ground,n=ne(e.scene,"light",e.lightMode),a=n.ground,o=(l=0)=>Math.min(1,un*e.surfaceOpacity+l),r=(l=0)=>Math.min(1,hn*e.surfaceOpacity+l),s=pn(e.scene.palette,"dark"),c=pn(n.palette,"light");return{"--dsw-alias-bg-base":{light:K(a,r()),dark:K(t,o())},"--dsw-alias-bg-layer-1":{light:K(a,r(.1)),dark:K(t,o(.12))},"--dsw-alias-bg-layer-2":{light:K(a,r(.16)),dark:K(t,o(.2))},"--dsw-alias-bg-overlay":{light:K(a,.97),dark:K(t,.95)},"--dsw-specific-sidebar-fill":{light:K(a,r(.04)),dark:K(t,o(.06))},"--dsw-alias-brand-primary":{light:c,dark:s},"--dsw-alias-border-l1":{light:K("#000000",.12),dark:K("#ffffff",.14)},"--dsw-alias-border-l2":{light:K("#000000",.2),dark:K("#ffffff",.22)},"--dsw-alias-label-primary":{light:"#0f1115",dark:"#f9fafb"},"--dsw-alias-label-secondary":{light:"#4b5563",dark:"#cfd3d6"},"--dsw-alias-state-error-primary":{light:"#c62a2a",dark:"#ff6b6b"},"--dsw-alias-state-idle-primary":{light:"#81858c",dark:"#979da6"},"--dsw-alias-state-success-primary":{light:"#0f7b4f",dark:"#4ade80"},"--dsw-alias-state-warn-primary":{light:"#96660a",dark:"#fbbf24"}}}function mn(e,t){let n=e.scene.ground,a=ne(e.scene,"light",e.lightMode).ground,o={};for(let r of["sidebar","main","rightbar","bottom"]){let s=t[r];o[r]={light:K(a,dn("light",s,e.surfaceOpacity)),dark:K(n,dn("dark",s,e.surfaceOpacity))}}return o}function pn(e,t){let n=t==="dark"?"#50a0e3":"#0070f3",a=n,o=0;for(let r of e){let s=fe(r);if(s===null)continue;let c=Math.max(s.r,s.g,s.b)/255,l=Math.min(s.r,s.g,s.b)/255,h=c-l,f=(c+l)/2,g=1-Math.abs(f-.55)*2,w=h*Math.max(0,g);w>o&&(o=w,a=r)}return o===0?n:a}var bn={navLabel:"ASCII background",title:"ASCII background",note:"An ascii.rest scene behind the workspace. The dark theme uses the scene's own palette; the light theme offers ink (hues kept, lightness mirrored) or duotone (a two-colour print).",previewFailed:"This scene did not load.",play:"Play",pause:"Pause",reset:"Reset",openPanel:"Open the tuning panel",credit:"Scenes by",scenes:"Available scenes",closePanel:"Close the tuning panel",placement:"Placement",placementNote:"Choose what happens to the overflow, then which edge to keep. The picture always scales at the scene's own ratio, never stretched.",fit:"Fit",fitCover:"Fill and crop",fitContain:"Fit and letterbox",anchor:"Anchor",anchorTopLeft:"Top left",anchorTop:"Top",anchorTopRight:"Top right",anchorLeft:"Left",anchorCenter:"Center",anchorRight:"Right",anchorBottomLeft:"Bottom left",anchorBottom:"Bottom",anchorBottomRight:"Bottom right",zoom:"Zoom",lightMode:"Light palette",lightModeNote:"Only the light theme uses this. Ink keeps the scene's hues and mirrors its lightness; duotone maps each cell's luminance between paper and ink, so it reads as a print.",lightInk:"Ink",lightDuotone:"Duotone",regions:"Panel reveal",regionsNote:"How much of the picture each region lets through. 0 is the host's own opaque surface, 1 is the skin's default.",regionSidebar:"Sidebar",regionMain:"Main panel",regionRightbar:"Auxiliary bar",regionBottom:"Bottom bar",scrim:"Gradient scrim",scrimNote:"Fades one edge of the picture towards the ground so the composer and the sidebar have a quiet base to sit on.",scrimStrength:"Strength",scrimAngle:"Direction",pauseOnBlur:"Pause when unfocused",pauseOnBlurNote:"Stop drawing while the window is in the background, and resume on return.",splash:"Opening scene",splashNote:"On a cold start the current scene fills the window, then fades once the interface is ready. Switching the skin on mid-session does not play it.",splashOn:"On",splashOff:"Off",splashOnNewChat:"Opening scene on new conversations",splashOnNewChatNote:"Play the opening scene again each time a new empty conversation opens. Off by default, because it interrupts when you open several in a row.",splashOnNewChatDuration:"New chat splash duration",splashDurationUnit:"s"};var yn={navLabel:"ASCII \u80CC\u666F",title:"ASCII \u80CC\u666F",note:"\u7528 ascii.rest \u7684\u573A\u666F\u4F5C\u5DE5\u4F5C\u533A\u80CC\u666F\u3002\u6697\u8272\u7528\u573A\u666F\u672C\u6765\u7684\u914D\u8272\uFF1B\u4EAE\u8272\u53EF\u9009\u58A8\u8272\uFF08\u4FDD\u4F4F\u8272\u76F8\u3001\u53EA\u7FFB\u660E\u6697\uFF09\u6216\u53CC\u8272\u8C03\uFF08\u7EB8\u4E0E\u58A8\u7684\u4E24\u8272\u5370\u5237\uFF09\u3002",previewFailed:"\u8FD9\u4E2A\u573A\u666F\u6CA1\u80FD\u52A0\u8F7D\u3002",play:"\u64AD\u653E\u52A8\u753B",pause:"\u6682\u505C\u52A8\u753B",reset:"\u6062\u590D\u9ED8\u8BA4",openPanel:"\u6253\u5F00\u8C03\u53C2\u9762\u677F",credit:"\u573A\u666F\u6765\u81EA",scenes:"\u53EF\u9009\u573A\u666F",closePanel:"\u5173\u95ED\u8C03\u53C2\u9762\u677F",placement:"\u6446\u653E",placementNote:"\u5148\u9009\u9002\u5E94\u65B9\u5F0F\uFF0C\u518D\u9009\u4FDD\u7559\u54EA\u4E00\u8FB9\u3002\u753B\u9762\u6309\u573A\u666F\u81EA\u8EAB\u7684\u6BD4\u4F8B\u7F29\u653E\uFF0C\u4E0D\u4F1A\u88AB\u62C9\u4F38\u3002",fit:"\u9002\u5E94\u65B9\u5F0F",fitCover:"\u586B\u6EE1\u88C1\u5207",fitContain:"\u5B8C\u6574\u7559\u767D",anchor:"\u5BF9\u9F50\u4F4D\u7F6E",anchorTopLeft:"\u5DE6\u4E0A",anchorTop:"\u4E0A\u4E2D",anchorTopRight:"\u53F3\u4E0A",anchorLeft:"\u5DE6\u4E2D",anchorCenter:"\u5C45\u4E2D",anchorRight:"\u53F3\u4E2D",anchorBottomLeft:"\u5DE6\u4E0B",anchorBottom:"\u4E0B\u4E2D",anchorBottomRight:"\u53F3\u4E0B",zoom:"\u7F29\u653E",lightMode:"\u4EAE\u8272\u914D\u8272",lightModeNote:"\u53EA\u5728\u4EAE\u8272\u4E3B\u9898\u4E0B\u751F\u6548\u3002\u58A8\u8272\u4FDD\u4F4F\u573A\u666F\u7684\u8272\u76F8\uFF0C\u53EA\u628A\u660E\u6697\u7FFB\u8FC7\u6765\uFF1B\u53CC\u8272\u8C03\u6309\u6BCF\u683C\u81EA\u8EAB\u7684\u660E\u6697\u5728\u7EB8\u4E0E\u58A8\u4E4B\u95F4\u53D6\u503C\uFF0C\u66F4\u50CF\u4E00\u5F20\u5370\u5237\u54C1\u3002",lightInk:"\u58A8\u8272",lightDuotone:"\u53CC\u8272\u8C03",regions:"\u5206\u533A\u900F\u51FA",regionsNote:"\u6BCF\u4E2A\u533A\u57DF\u5355\u72EC\u63A7\u5236\u753B\u9762\u900F\u51FA\u591A\u5C11\uFF1A0 \u662F\u5BBF\u4E3B\u81EA\u5DF1\u7684\u4E0D\u900F\u660E\u8868\u9762\uFF0C1 \u662F\u76AE\u80A4\u9ED8\u8BA4\u3002",regionSidebar:"\u4FA7\u8FB9\u680F",regionMain:"\u4E3B\u9762\u677F",regionRightbar:"\u526F\u4FA7\u8FB9\u680F",regionBottom:"\u5E95\u680F",scrim:"\u6E10\u53D8\u906E\u7F69",scrimNote:"\u671D\u4E00\u4E2A\u65B9\u5411\u628A\u753B\u9762\u6E10\u9690\u5230\u5E95\u8272\uFF0C\u8BA9\u5E95\u90E8\u7684\u8F93\u5165\u6846\u548C\u4FA7\u8FB9\u7559\u51FA\u5B89\u9759\u7684\u5E95\u5B50\u3002",scrimStrength:"\u5F3A\u5EA6",scrimAngle:"\u65B9\u5411",pauseOnBlur:"\u5931\u7126\u6682\u505C",pauseOnBlurNote:"\u7A97\u53E3\u4E0D\u5728\u524D\u53F0\u65F6\u505C\u6B62\u7ED8\u5236\uFF0C\u56DE\u5230\u524D\u53F0\u63A5\u7740\u64AD\u3002",splash:"\u5F00\u5C4F",splashNote:"\u51B7\u542F\u52A8\u65F6\u5148\u7528\u5F53\u524D\u573A\u666F\u94FA\u6EE1\u7A97\u53E3\uFF0C\u7B49\u754C\u9762\u5C31\u7EEA\u518D\u6E10\u9690\u3002\u76AE\u80A4\u5728\u8FD0\u884C\u4E2D\u88AB\u542F\u7528\u65F6\u4E0D\u64AD\u3002",splashOn:"\u5F00\u542F",splashOff:"\u5173\u95ED",splashOnNewChat:"\u65B0\u5BF9\u8BDD\u5F00\u5C4F",splashOnNewChatNote:"\u6BCF\u6B21\u6253\u5F00\u4E00\u4E2A\u65B0\u7684\u7A7A\u5BF9\u8BDD\u9875\u65F6\u518D\u64AD\u4E00\u6B21\u5F00\u5C4F\u3002\u9ED8\u8BA4\u5173\u95ED\uFF0C\u56E0\u4E3A\u8FDE\u7EED\u65B0\u5EFA\u5BF9\u8BDD\u65F6\u5B83\u4F1A\u53CD\u590D\u6253\u65AD\u3002",splashOnNewChatDuration:"\u65B0\u5BF9\u8BDD\u5F00\u5C4F\u65F6\u957F",splashDurationUnit:"\u79D2"};var Sn=["slots","theme"],la="data-ascii-rest-gui",fa="./client.gui.js",wn=`${xe}/skin.css`,Je={zh:yn,en:bn};function da(e,t){if(e.querySelector(`style[data-plugin-css=${JSON.stringify(wn)}]`)!==null)return()=>{};let a=e.createElement("style");return a.dataset.plugin=xe,a.dataset.pluginCss=wn,a.textContent=t,e.head.append(a),()=>a.remove()}function vn(e){let t=e.querySelectorAll(`style[data-plugin=${JSON.stringify(xe)}]:not([data-plugin-css])`);for(let n of t)n.removeAttribute("data-plugin")}function xn(e){let t=document.body,n=t.ownerDocument,a=tt(),o=Le()("react"),r=on(a.scenes),s=r.get(),c=null,l=null,h=null,f=!1,g=null,w=null,v=null,I=null,y=null,C=0,M=e.get("theme"),N=e.get("locale"),T=e.get("slots"),z=(i,b)=>{console.warn(i,b)},P=()=>(N?.getSnapshot().active??"zh").startsWith("en")?Je.en:Je.zh,k=()=>{let i=s.scene;return a.scenes.find(b=>b.id===i)},S=i=>{if(y===null||i===void 0)return;let b=s.regions;if(Y.every(F=>b[F]===1)){wt(y);return}let m={scene:i,surfaceOpacity:s.appearance.surface,lightMode:s.options.lightMode},p=mn(m,b),E=Ee(n),G={};for(let F of Y)G[F]=p[F]?.[E]??"";fn(y,G)},u=i=>{if(I?.(),I=null,M===void 0||i===void 0)return;let b={scene:i,surfaceOpacity:s.appearance.surface,lightMode:s.options.lightMode};I=M.overrideTokens(xe,gn(b)),S(i)},R=async i=>{let b=++C,m=a.scenes.find(E=>E.id===i.scene);if(c?.dispose(),c=null,u(m),m===void 0)return;let p;try{p=await Ie(m.id)}catch(E){z(`ascii-rest: scene "${m.id}" did not load`,E);return}b===C&&(c=Ze({scene:m,module:p,pieceOptions:i.piece[m.id]??{},opacity:i.appearance.opacity,blur:i.appearance.blur,veil:i.appearance.veil,still:i.appearance.still,fps:i.appearance.fps,resolution:i.appearance.resolution,scrim:i.appearance.scrim,scrimAngle:i.appearance.scrimAngle,pauseOnBlur:i.appearance.pauseOnBlur,lightMode:i.options.lightMode,geometry:{fit:i.options.fit,anchor:i.options.anchor,zoom:i.options.zoom},onError:E=>{z("ascii-rest: the scene stopped drawing",E)}}),l!==null&&c.pause(),w?.rebuild(m,p,i.piece[m.id]??{}))},d=()=>{w?.destroy(),w=null,v?.remove(),v=null},O=async()=>{if(w!==null)return;let i=a.scenes.find(p=>p.id===s.scene);if(i===void 0)return;let b;try{b=await Ie(i.id)}catch(p){z("ascii-rest: cannot open the panel without a scene",p);return}let m;try{m=await Le().async(fa)}catch(p){z("ascii-rest: the tuning panel did not load",p);return}v=n.createElement("div"),v.setAttribute(la,""),t.append(v),w=m.createGui(v,{catalog:a.scenes,scene:i,settings:s,module:b,callbacks:{onPiece:p=>{r.update(E=>({...E,piece:{...E.piece,[E.scene]:{...E.piece[E.scene]??{},...p}}}))},onAppearance:p=>{r.update(E=>({...E,appearance:{...E.appearance,...p}}))},onRegions:p=>{r.update(E=>({...E,regions:{...E.regions,...p}}))},onPlacement:p=>{r.update(E=>({...E,options:{...E.options,...p}}))},onScene:p=>{r.update(E=>({...E,scene:p}))},onSave:()=>r.set(s),onClose:()=>d()},closeLabel:P().closePanel})},_=()=>{let[i,b]=o.useState(s);return o.useEffect(()=>r.subscribe(b),[]),Vt({catalog:a.scenes,settings:i,React:o,copy:P(),loadPreview:m=>Ie(m),onScene:m=>r.update(p=>({...p,scene:m})),onAppearance:m=>r.update(p=>({...p,appearance:{...p.appearance,...m}})),onPlacement:m=>r.update(p=>({...p,options:{...p.options,...m}})),onRegions:m=>r.update(p=>({...p,regions:{...p.regions,...m}})),onSplash:m=>r.update(p=>({...p,splash:m})),onSplashOnNewChat:m=>r.update(p=>({...p,splashOnNewChat:m})),onNewChatSplashMs:m=>r.update(p=>({...p,newChatSplashMs:m})),onOpenPanel:()=>{O()},onReset:()=>r.reset()})},D=(i,b)=>{l===null&&(l=an({doc:n,scene:i,module:Ie(i.id),pieceOptions:s.piece[i.id]??{},lightMode:s.options.lightMode,still:s.appearance.still,fps:s.appearance.fps,resolution:s.appearance.resolution,timing:b,onEnd:()=>{l=null,c?.resume(),H()},onError:m=>{l=null,z("ascii-rest: the splash did not start",m),c?.resume(),H()}}),c?.pause())},H=()=>{f=!0,g!==null&&(clearInterval(g),g=null)},q=300,B=()=>{h===null&&(h=Wt({doc:n,enabled:()=>s.splashOnNewChat,armed:()=>f,busy:()=>l!==null,onOpen:()=>{let i=k();i!==void 0&&D(i,{minVisibleMs:s.newChatSplashMs,fadeInMs:q})}}))},x=da(n,rn);if(t.setAttribute(Ke,""),R(s),s.splash){let i=k();i!==void 0&&n.querySelector("[data-dsh-boot]")!==null&&D(i)}f||(n.querySelector("[data-dsh-boot]")===null?H():g=setInterval(()=>{n.querySelector("[data-dsh-boot]")===null&&H()},50)),B(),e.effect(()=>()=>{C+=1,d(),h?.dispose(),h=null,g!==null&&(clearInterval(g),g=null),l?.dispose(),l=null,c?.dispose(),c=null,I?.(),I=null,x(),t.removeAttribute(Ke)},"ascii-rest: release the skin"),e.effect(()=>(vn(n),()=>{vn(n)}),"ascii-rest: release styles claimed by the loader"),e.effect(()=>r.subscribe(i=>{let b=s;s=i;let m=a.scenes.find(p=>p.id===i.scene);if(i.scene!==b.scene){R(i);return}u(m),c?.restyle({opacity:i.appearance.opacity,blur:i.appearance.blur,veil:i.appearance.veil,still:i.appearance.still,fps:i.appearance.fps,resolution:i.appearance.resolution,scrim:i.appearance.scrim,scrimAngle:i.appearance.scrimAngle,pauseOnBlur:i.appearance.pauseOnBlur}),c?.relayout({fit:i.options.fit,anchor:i.options.anchor,zoom:i.options.zoom})}),"ascii-rest: follow the settings");let A=()=>{(y===null||!St(y))&&(y!==null&&vt(y),y=cn(n),y!==null&&ln(y)),S(k())};e.effect(()=>{let i=new MutationObserver(()=>{c?.rescheme(),S(k())});i.observe(n.body,{attributes:!0,attributeFilter:["data-ds-dark-theme"]});let b=!1,m=()=>{b||(b=!0,requestAnimationFrame(()=>{b=!1,!(y!==null&&St(y))&&A()}))},p=new MutationObserver(m);p.observe(n.body,{childList:!0,subtree:!0});let E=()=>c?.relayout();return window.addEventListener("resize",E),A(),()=>{i.disconnect(),p.disconnect(),window.removeEventListener("resize",E),y!==null&&vt(y),y=null}},"ascii-rest: follow the scheme, the shell and the window"),N!==void 0&&e.effect(()=>N.register(ut,{zh:Je.zh,en:Je.en}),"ascii-rest: locale dictionaries"),T!==void 0&&T.inject("settings.section",()=>T.register({name:"settings.section",id:pt,order:116,label:()=>P().navLabel},_))}function pa(e){Gt(e)}

module.exports.boot(require);
    return module.exports;
  }
});
