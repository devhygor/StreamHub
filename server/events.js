// Evento normalizado (resgate, follow, sub, bits, raid...) que aparece no chat unificado.
// `label` é a frase pronta em português; `act` + `n` deixam outro app (ex.: overlay do Pitwall) escrever no idioma dele:
// act = follow | sub | resub | subgift (ganhou de presente) | gift | redeem | cheer | raid | member | milestone | kicks
// n = meses (sub/resub/milestone), quantidade (gift), bits (cheer), pessoas (raid), Kicks (kicks)
let n = 0;

function makeEvent(platform, { id, ev, act, n: count, user, label, title = '', amount = '', detail = '' }) {
  return {
    id: id || `ev-${platform}-${Date.now()}-${n++}`,
    kind: 'event',
    platform,
    ev, // redeem | follow | sub | gift | cheer | raid | member | kicks
    act: act || ev,
    n: Number.isFinite(+count) && count !== '' && count != null ? +count : null,
    user: user || 'Anônimo',
    label,
    title,
    amount,
    detail,
    text: [user, label, title, amount, detail].filter(Boolean).join(' '),
    badges: [],
    parts: [],
    ts: Date.now(),
  };
}

const tier = (t) => ({ 1000: 'Tier 1', 2000: 'Tier 2', 3000: 'Tier 3' }[t] || '');

module.exports = { makeEvent, tier };
