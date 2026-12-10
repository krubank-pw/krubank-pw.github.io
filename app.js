/* เพิ่มบทใหม่: เติมรายการใน CHAPTERS ที่เดียว เมนูและการ์ดหน้าแรกจะอัปเดตเอง */
var SITE="เรียน IoT & ESP32";
var CHAPTERS=[
 {group:"พื้นฐาน ESP32",icon:"📌",title:"ESP32 มีขาอะไรบ้าง",desc:"GPIO, ADC, DAC, Touch, I2C, SPI, UART และขาที่ควรระวัง",href:"chapter1.html"},
 {group:"พื้นฐาน ESP32",icon:"💻",title:"ติดตั้งโปรแกรมและอัปโหลดโค้ดแรก",desc:"เร็ว ๆ นี้"},
 {group:"พื้นฐาน ESP32",icon:"💡",title:"ควบคุม LED และอ่านปุ่มกด",desc:"เร็ว ๆ นี้"}
];
function $(s){return document.querySelector(s)}
function getTheme(){try{return localStorage.getItem("theme")}catch(e){return null}}
function setTheme(t){document.documentElement.setAttribute("data-theme",t);try{localStorage.setItem("theme",t)}catch(e){}}
setTheme(getTheme()||"light");
function groups(){var g={};CHAPTERS.forEach(function(c){(g[c.group]=g[c.group]||[]).push(c)});return g}
function buildNav(){
 var g=groups(),html="";
 Object.keys(g).forEach(function(k){html+="<h3>"+k+"</h3>";g[k].forEach(function(c){
  html+=c.href?'<a href="'+c.href+'">'+c.icon+" "+c.title+"</a>":'<span class="soon">'+c.icon+" "+c.title+" (เร็ว ๆ นี้)</span>"})});
 var n=document.createElement("nav");n.className="nav";
 n.innerHTML='<div class="in"><a class="brand" href="index.html">⚡ '+SITE+'</a><div class="menu"><button id="mb" aria-expanded="false" aria-controls="dd">บทเรียน ▾</button><button id="tb" aria-label="สลับโหมดมืด"></button><div class="drop" id="dd">'+html+'</div></div></div>';
 document.body.insertBefore(n,document.body.firstChild);
 var mb=$("#mb"),dd=$("#dd"),tb=$("#tb");
 function close(){dd.classList.remove("open");mb.setAttribute("aria-expanded","false")}
 mb.onclick=function(e){e.stopPropagation();var o=dd.classList.toggle("open");mb.setAttribute("aria-expanded",o)};
 document.addEventListener("click",function(e){if(!dd.contains(e.target))close()});
 document.addEventListener("keydown",function(e){if(e.key==="Escape")close()});
 function lab(){tb.textContent=document.documentElement.getAttribute("data-theme")==="dark"?"☀️ สว่าง":"🌙 มืด"}
 tb.onclick=function(){setTheme(document.documentElement.getAttribute("data-theme")==="dark"?"light":"dark");lab()};lab();
}
function buildCards(){
 var el=$("#cards");if(!el)return;var g=groups(),html="";
 Object.keys(g).forEach(function(k){html+='<h3 class="grp">'+k+'</h3><div class="cards">';
  g[k].forEach(function(c){var inner='<div class="ic">'+c.icon+'</div><h4>'+c.title+'</h4><p>'+c.desc+'</p>';
   html+=c.href?'<a class="card" href="'+c.href+'">'+inner+'</a>':'<div class="card soon">'+inner+'</div>'});
  html+="</div>"});
 el.innerHTML=html;
}
buildNav();buildCards();
