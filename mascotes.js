// mascotes planos (SVG) de cada treino + frases de humor leve
const MASC_COR = { push: "#ffd23f", pull: "#ffb3c7", legs: "#8ec5ff", cardio: "#9be8c8" };
function mascote(t) {
  const m = MASC_COR[t], ink = "#15171f";
  const rosto = (cy, dx = 0, olho = 0) => `<g transform="translate(${dx} 0)"><circle cx="49" cy="${cy}" r="6.5" fill="#fff"/><circle cx="71" cy="${cy}" r="6.5" fill="#fff"/><circle cx="${50.5 + olho}" cy="${cy + 1}" r="3.2" fill="${ink}"/><circle cx="${72.5 + olho}" cy="${cy + 1}" r="3.2" fill="${ink}"/><path d="M52 ${cy + 13} Q60 ${cy + 21} 68 ${cy + 13}" stroke="${ink}" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="40" cy="${cy + 10}" r="4.5" fill="#ff7a8a" opacity=".55"/><circle cx="80" cy="${cy + 10}" r="4.5" fill="#ff7a8a" opacity=".55"/></g>`;
  let s = "";
  if (t === "push") {
    s = `<g transform="translate(-2 4)">
    <path d="M72 70 Q90 52 76 34 M20 80 Q6 92 22 100" stroke="${m}" stroke-width="9" fill="none" stroke-linecap="round"/>
    <circle cx="46" cy="76" r="31" fill="${m}"/>
    <path d="M17 66 Q46 36 75 66" stroke="#ff4d4d" stroke-width="7" fill="none" stroke-linecap="round"/>
    ${rosto(74, -13, 3)}
    <rect x="54" y="20" width="44" height="7" rx="3.5" fill="#d5d8e2"/>
    <circle cx="54" cy="24" r="12" fill="${ink}"/><circle cx="98" cy="24" r="12" fill="${ink}"/>
    <circle cx="54" cy="24" r="4.5" fill="#d5d8e2"/><circle cx="98" cy="24" r="4.5" fill="#d5d8e2"/>
    <circle cx="76" cy="28" r="6.5" fill="${m}"/>
    <path d="M12 52 Q8 60 12 64 Q16 60 12 52Z" fill="#8ec5ff"/>
    <ellipse cx="34" cy="109" rx="11" ry="5.5" fill="${ink}"/><ellipse cx="58" cy="109" rx="11" ry="5.5" fill="${ink}"/></g>`;
  } else if (t === "pull") {
    s = `<rect x="6" y="9" width="108" height="7" rx="3.5" fill="${ink}"/>
    <path d="M40 74 Q28 44 36 14 M80 74 Q92 44 84 14" stroke="${m}" stroke-width="10" fill="none" stroke-linecap="round"/>
    <circle cx="36" cy="13" r="7" fill="${m}"/><circle cx="84" cy="13" r="7" fill="${m}"/>
    <circle cx="60" cy="78" r="34" fill="${m}"/>${rosto(74)}
    <ellipse cx="50" cy="115" rx="9" ry="4.5" fill="${ink}"/><ellipse cx="70" cy="115" rx="9" ry="4.5" fill="${ink}"/>`;
  } else if (t === "cardio") {
    s = `<path d="M30 70 Q14 76 22 90 M90 64 Q106 56 100 44" stroke="${m}" stroke-width="10" fill="none" stroke-linecap="round"/>
    <path d="M48 88 L34 106 M72 88 L90 100" stroke="${m}" stroke-width="12" fill="none" stroke-linecap="round"/>
    <ellipse cx="30" cy="110" rx="12" ry="6" fill="#fff" stroke="${ink}" stroke-width="3"/><ellipse cx="96" cy="103" rx="12" ry="6" fill="#fff" stroke="${ink}" stroke-width="3"/>
    <circle cx="60" cy="58" r="32" fill="${m}"/>${rosto(54)}
    <path d="M24 58 A36 40 0 0 1 96 58" stroke="${ink}" stroke-width="6" fill="none" stroke-linecap="round"/>
    <rect x="17" y="47" width="14" height="24" rx="7" fill="${ink}"/><rect x="89" y="47" width="14" height="24" rx="7" fill="${ink}"/>
    <path d="M104 26 C90 16 96 4 104 12 C112 4 118 16 104 26Z" fill="#ff4d6d"/>`;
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
  cardio: ["só cardio hoje: o coração agradece e a preguiça também", "bike, esteira ou elíptico, o importante é se mexer", "ritmo de conversa, sem sofrer, e já conta", "treino curtinho também é treino"],
  legs: ["dia de perna. sim, ele chegou", "perna forte, escada fácil (só depois do dia seguinte)", "o dia que ninguém quer, e você vai mesmo assim", "amanhã a escada vai ser uma aventura, mas vale"]
};
function fraseDoDia(t) {
  const d = Math.floor(Date.now() / 864e5);
  return FRASES[t][d % FRASES[t].length];
}
