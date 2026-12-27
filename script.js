const $ = id => document.getElementById(id);
const SETS = {lower: 'abcdefghijklmnopqrstuvwxyz', upper: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', digits: '0123456789', symbols: '!@#$%^&*()-_=+[]{};:,.?'};

function rand(n) {
  const limit = Math.floor(2 ** 32 / n) * n;
  let x;
  do { x = crypto.getRandomValues(new Uint32Array(1))[0]; } while (x >= limit);
  return x % n;
}
function generate() {
  const strip = s => $('clear').checked ? s.replace(/[O0l1I]/g, '') : s;
  const chosen = Object.keys(SETS).filter(k => $(k).checked).map(k => strip(SETS[k]));
  if (!chosen.length) {
    $('pw').textContent = '';
    $('strength').textContent = 'Select at least one kind of character.';
    $('strength').className = 'status bad';
    $('copy').disabled = true;
    return;
  }
  $('copy').disabled = false;
  const len = Math.max(+$('len').value, chosen.length);
  const pool = chosen.join('');
  const chars = chosen.map(s => s[rand(s.length)]);          // one from each chosen kind
  while (chars.length < len) chars.push(pool[rand(pool.length)]);
  for (let i = chars.length - 1; i > 0; i--) { const j = rand(i + 1); [chars[i], chars[j]] = [chars[j], chars[i]]; }
  $('pw').textContent = chars.join('');
  const bits = Math.round(len * Math.log2(pool.length));
  const label = bits < 40 ? 'Weak' : bits < 60 ? 'Fair' : bits < 80 ? 'Strong' : 'Very strong';
  $('strength').textContent = label + ', about ' + bits + ' bits of randomness.';
  $('strength').className = 'status';
}
['lower', 'upper', 'digits', 'symbols', 'clear'].forEach(id => $(id).onchange = generate);
$('len').oninput = () => { $('lenOut').textContent = $('len').value; generate(); };
$('gen').onclick = generate;
$('copy').onclick = async () => {
  try { await navigator.clipboard.writeText($('pw').textContent); $('strength').textContent = 'Copied to the clipboard.'; }
  catch (e) {
    const r = document.createRange(); r.selectNodeContents($('pw'));
    const s = getSelection(); s.removeAllRanges(); s.addRange(r);
    $('strength').textContent = 'Copying is blocked here. The password is selected, so copy it by hand.';
  }
};
generate();
