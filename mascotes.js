// mascotes planos (SVG) de cada treino + frases de humor leve
const MASC_COR = { push: "#ffd23f", pull: "#ffb3c7", legs: "#8ec5ff" };
function mascote(t) {
  const m = MASC_COR[t], ink = "#15171f";
  const rosto = cy => `<circle cx="49" cy="${cy}" r="6.5" fill="#fff"/><circle cx="71" cy="${cy}" r="6.5" fill="#fff"/><circle cx="50.5" cy="${cy + 1}" r="3.2" fill="${ink}"/><circle cx="72.5" cy="${cy + 1}" r="3.2" fill="${ink}"/><path d="M52 ${cy + 13} Q60 ${cy + 21} 68 ${cy + 13}" stroke="${ink}" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="40" cy="${cy + 10}" r="4.5" fill="#ff7a8a" opacity=".55"/><circle cx="80" cy="${cy + 10}" r="4.5" fill="#ff7a8a" opacity=".55"/>`;
  let s = "";
  if (t === "push") {
    s = `<path d="M38 74 Q20 52 28 18 M82 74 Q100 52 92 18" stroke="${m}" stroke-width="10" fill="none" stroke-linecap="round"/>
    <circle cx="60" cy="76" r="35" fill="${m}"/>${rosto(72)}
    <ellipse cx="46" cy="113" rx="10" ry="5" fill="${ink}"/><ellipse cx="74" cy="113" rx="10" ry="5" fill="${ink}"/>
    <rect x="16" y="12" width="88" height="7" rx="3.5" fill="${ink}"/><rect x="10" y="4" width="11" height="23" rx="4" fill="${ink}"/><rect x="99" y="4" width="11" height="23" rx="4" fill="${ink}"/>`;
  } else if (t === "pull") {
    s = `<rect x="6" y="9" width="108" height="7" rx="3.5" fill="${ink}"/>
    <path d="M40 74 Q28 44 36 14 M80 74 Q92 44 84 14" stroke="${m}" stroke-width="10" fill="none" stroke-linecap="round"/>
    <circle cx="36" cy="13" r="7" fill="${m}"/><circle cx="84" cy="13" r="7" fill="${m}"/>
    <circle cx="60" cy="78" r="34" fill="${m}"/>${rosto(74)}
    <ellipse cx="50" cy="115" rx="9" ry="4.5" fill="${ink}"/><ellipse cx="70" cy="115" rx="9" ry="4.5" fill="${ink}"/>`;
  } else {
    s = `<path d="M30 60 Q14 68 28 82 M90 60 Q106 68 92 82" stroke="${m}" stroke-width="10" fill="none" stroke-linecap="round"/>
    <rect x="43" y="82" width="13" height="22" rx="6" fill="${m}"/><rect x="64" y="82" width="13" height="22" rx="6" fill="${m}"/>
    <circle cx="60" cy="54" r="33" fill="${m}"/>${rosto(50)}
    <ellipse cx="45" cy="108" rx="14" ry="7.5" fill="#fff" stroke="${ink}" stroke-width="3"/><ellipse cx="75" cy="108" rx="14" ry="7.5" fill="#fff" stroke="${ink}" stroke-width="3"/>
    <path d="M36 108 H54 M66 108 H84" stroke="${ink}" stroke-width="3" stroke-linecap="round"/>`;
  }
  return `<svg viewBox="0 0 120 120" aria-hidden="true">${s}</svg>`;
}
const FRASES = {
  push: ["hoje é dia de empurrar. de preferência o peso, e não a vida", "peito, ombro e tríceps. as regatas agradecem", "o mais difícil já foi: abrir o app. o resto é só empurrar", "tricepszinho, prepara que hoje tem"],
  pull: ["hoje a gente puxa. o peso, não o saco de ninguém", "costas retas, vida leve", "dia de postura: as costas agradecem depois de tanto tempo sentada", "puxou, voltou devagar, repetiu. é só isso"],
  legs: ["dia de perna. sim, ele chegou", "perna forte, escada fácil (só depois do dia seguinte)", "o dia que ninguém quer, e você vai mesmo assim", "amanhã a escada vai ser uma aventura, mas vale"]
};
function fraseDoDia(t) {
  const d = Math.floor(Date.now() / 864e5);
  return FRASES[t][d % FRASES[t].length];
}
