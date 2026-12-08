const H=document.getElementById('h'),C=document.getElementById('c'),J=document.getElementById('j'),F=document.getElementById('out');
H.value='<h1 id="t">Hola</h1>\n<p class="caja">Edita el código y pulsa Ejecutar.</p>\n<button onclick="saludar()">Clic</button>';
C.value='.caja { color: #2457ff; }';J.value='function saludar() {\n  document.getElementById("t").textContent = "¡Funciona!";\n}';
try{const s=JSON.parse(sessionStorage.getItem('lab')||'null');if(s)({html:H,css:C,js:J})[s.k].value=s.c}catch(e){}
const run=()=>{F.srcdoc=`<style>${C.value}</style>${H.value}<script>${J.value}<\/script>`};
document.getElementById('run').onclick=run;
document.getElementById('clr').onclick=()=>{H.value=C.value=J.value='';run()};run();
