(function(){var n=0,c=document.getElementById("cnt"),l=document.getElementById("live"),a=document.getElementById("add");
if(a)a.addEventListener("click",function(){n++;c.textContent=n;l.textContent="Textor Desktop wurde in den Warenkorb gelegt. Warenkorb: "+n+" Artikel."});
var cb=document.getElementById("cb"),k="cookie-choice";try{if(!localStorage.getItem(k))cb.hidden=false}catch(e){cb.hidden=false}
cb.addEventListener("click",function(e){var d=e.target.getAttribute("data-c");if(!d)return;try{localStorage.setItem(k,d)}catch(x){}cb.hidden=true});
var f=document.getElementById("cf");if(f)f.addEventListener("submit",function(e){e.preventDefault();var s=document.getElementById("fs");
s.textContent=f.checkValidity()?"Danke, deine Nachricht wurde gesendet (Mock, es wird nichts übertragen).":"Bitte fülle alle Felder aus und bestätige die Datenschutzerklärung."})})();