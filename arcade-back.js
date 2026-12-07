/* Bouton « ← Arcade » : à charger dans chaque jeu avec
   <script src="https://georges154.github.io/arcade-back.js"></script>
   Il s'affiche sur l'écran du menu et disparaît pendant une partie. */
(function(){
  if(document.getElementById("arcade-home"))return;
  var st=document.createElement("style");
  st.textContent=".arcade-home{position:fixed;top:calc(env(safe-area-inset-top,0px) + 14px);left:max(14px,calc(env(safe-area-inset-left,0px) + 14px));z-index:30;display:flex;align-items:center;padding:10px 16px;border-radius:99px;background:#1a1730;border:2px solid #322d55;color:#f7f3ff;text-decoration:none;font:800 15px system-ui,sans-serif}.arcade-home[hidden]{display:none!important}";
  document.head.appendChild(st);
  var a=document.createElement("a");
  a.id="arcade-home";a.className="arcade-home";a.href="https://georges154.github.io/";a.textContent="← Arcade";
  document.body.appendChild(a);
  function sync(){var m=document.getElementById("menu")||document.getElementById("setup");a.hidden=!!(m&&m.hidden)}
  new MutationObserver(sync).observe(document.body,{subtree:true,attributes:true,attributeFilter:["hidden"]});
  sync();
})();
