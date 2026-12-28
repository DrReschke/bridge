// Die Anmeldeseite. Nach dem Anmelden lädt sie dieselbe Adresse neu, Links in einen Raum oder eine Lektion gehen also weiter.
export const SEITE = `<!DOCTYPE html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="robots" content="noindex">
<title>Bridge</title>
<link rel="stylesheet" href="/schrift/seite.css">
<style>
*{box-sizing:border-box}
body{margin:0;min-height:100vh;min-height:100dvh;background:#1b3291;color:#fff;font:400 17px/1.5 "Hanken Grotesk",system-ui,sans-serif;display:grid;align-items:center;padding:32px max(24px,8vw)}
h1{font:600 clamp(68px,13vw,140px)/.9 "Bodoni Moda",Didot,Georgia,serif;margin:0 0 30px}
main{min-width:0;width:100%}form{max-width:420px}
label{display:block;font-weight:600;margin-bottom:8px}
.z{display:flex;gap:10px}
input{flex:1;min-width:0;font:inherit;font-size:18px;min-height:54px;padding:0 16px;border:0;border-radius:12px;background:#fff;color:#15171c}
button{flex:none;font:inherit;font-weight:600;font-size:18px;min-height:54px;padding:0 24px;border:0;border-radius:12px;background:#a9c8ff;color:#15171c;cursor:pointer}
button:hover{background:#c6daff}button:disabled{opacity:.6}
.s{font:inherit;font-size:16px;font-weight:600;min-height:44px;padding:0;background:none;color:#f1f4ff;text-decoration:underline;text-underline-offset:3px}.s:hover{background:none;color:#fff}
:focus-visible{outline:3px solid #a9c8ff;outline-offset:3px}
#e{min-height:1.5em;margin:12px 0 0;font-weight:600}
</style>
</head>
<body>
<main>
<h1>Bridge</h1>
<form id="f">
<label for="p">Passwort</label>
<div class="z"><input id="p" type="password" autocomplete="current-password" autocapitalize="none" spellcheck="false" required autofocus><button id="b">Öffnen</button></div>
<button type="button" class="s" id="s" aria-pressed="false">Passwort zeigen</button>
<p id="e" role="alert"></p>
<noscript><p>Für diese Seite muss JavaScript eingeschaltet sein.</p></noscript>
</form>
</main>
<script>
(function(){var f=document.getElementById('f'),p=document.getElementById('p'),b=document.getElementById('b'),e=document.getElementById('e'),s=document.getElementById('s');
s.onclick=function(){var z=p.type==='password';p.type=z?'text':'password';s.textContent=z?'Passwort verbergen':'Passwort zeigen';s.setAttribute('aria-pressed',z);p.focus();};
f.onsubmit=function(ev){ev.preventDefault();b.disabled=true;e.textContent='';
fetch('/api/tuer',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({passwort:p.value.trim()})}).then(function(r){if(r.ok){location.reload();return;}b.disabled=false;
e.textContent=r.status===401?'Das Passwort stimmt nicht.':r.status===429?'Zu viele Versuche. Warte bitte eine Minute.':'Das ging gerade nicht. Versuch es bitte noch einmal.';p.select();},function(){b.disabled=false;e.textContent='Keine Verbindung. Versuch es bitte noch einmal.';});};
})();
</script>
</body>
</html>`;
