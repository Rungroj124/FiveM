function uniquePermutations(arr) {
  const n = arr.length;
  const counts = {};
  for (const x of arr) counts[x] = (counts[x] || 0) + 1;
  const result = [];
  const keys = Object.keys(counts);
  const perm = [];

  function backtrack() {
    if (perm.length === n) {
      result.push(perm.slice());
      return;
    }
    for (const k of keys) {
      if (counts[k] > 0) {
        counts[k]--;
        perm.push(k);
        backtrack();
        perm.pop();
        counts[k]++;
      }
    }
  }

  backtrack();
  result.sort((a, b) => a.join(' ').localeCompare(b.join(' ')));
  return result;
}

const $ = (id) => document.getElementById(id);

$('calcBtn').addEventListener('click', () => {
  const vals = [$('v1').value.trim(), $('v2').value.trim(), $('v3').value.trim(), $('v4').value.trim()];
  if (vals.some((v) => v === '')) {
    alert('ใส่ตัวเลขก่อนค่อยกดคำนวณ');
    return;
  }

  const perms = uniquePermutations(vals);
  const total = perms.length;

  const permBox = $('permResult');
  permBox.innerHTML = '';
  perms.forEach((p) => {
    const div = document.createElement('div');
    div.className = 'perm';
    div.textContent = p.join(' ');
    permBox.appendChild(div);
  });

  const scored = perms.map(p => ({
    combo: p,
    score: Math.random() * 100
  }));

  scored.sort((a, b) => b.score - a.score);

  const top10 = scored.slice(0, 10);
  const totalScore = top10.reduce((sum, x) => sum + x.score, 0);

  const probBox = $('probResult');
  probBox.innerHTML = '';
  top10.forEach((x) => {
    const percent = (x.score / totalScore) * 100;
    const div = document.createElement('div');
    div.className = 'prob';
    div.innerHTML = `${x.combo.join(' ')} <span>${percent.toFixed(2)}%</span>`;
    probBox.appendChild(div);
  });
});

$('clearBtn').addEventListener('click', () => {
  ['v1', 'v2', 'v3', 'v4'].forEach((id) => ($('' + id).value = ''));
  $('permResult').innerHTML = 'ยังไม่มีผลลัพธ์';
  $('probResult').innerHTML = 'ยังไม่มีข้อมูล';
});
