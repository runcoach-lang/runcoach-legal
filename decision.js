/* Décision sur un signalement, depuis le lien de l'e-mail : « #r=12&a=ban&s=signature ». Rien ne se fait sans un clic sur « Confirmer ». */
(() => {
  'use strict';
  const FN = 'https://npjnthvwgpcnymcamgoc.supabase.co/functions/v1/report-notify';
  const KEY = 'sb_publishable_pX6x6-4QdPiJmKNInLQykA_nCAIQAKN';      // clé publique du projet (celle de l'appli) : pas un secret
  const q = new URLSearchParams(location.hash.slice(1));
  const r = q.get('r'), a = q.get('a'), s = q.get('s');
  const ask = document.getElementById('ask'), go = document.getElementById('go'), out = document.getElementById('out');
  if (!r || !s || !['ban', 'ignore'].includes(a)) { ask.textContent = 'Lien incomplet : ouvre-le depuis l’e-mail.'; return; }
  ask.textContent = a === 'ban'
    ? `Bloquer le compte signalé (signalement n° ${r}) ? Il ne pourra plus se connecter.`
    : `Ignorer le signalement n° ${r} ? Le compte reste actif.`;
  go.hidden = false;
  go.addEventListener('click', async () => {
    go.disabled = true;
    out.textContent = 'Envoi…';
    try {
      const res = await fetch(FN, { method: 'POST', headers: { 'Content-Type': 'application/json', apikey: KEY },
        body: JSON.stringify({ decide: { r: Number(r), a, s } }) });
      const d = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(d.error || `Erreur ${res.status}`);
      out.textContent = d.already ? 'Ce signalement était déjà traité.' : a === 'ban' ? 'C’est fait : le compte est bloqué.' : 'C’est fait : signalement ignoré.';
      go.hidden = true;
    } catch (e) {
      out.textContent = `Impossible : ${e.message}`;
      go.disabled = false;
    }
  });
})();
