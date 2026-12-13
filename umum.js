// Fungsi yang dipakai semua halaman
const $ = s => document.querySelector(s);
const rp = n => 'Rp' + Math.round(n).toLocaleString('id-ID');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const jumlah = (a, fn) => a.reduce((s, x) => s + fn(x), 0);
const terjual = a => jumlah(a, t => jumlah(t.item, i => i.qty));
const nomor = id => 'TRX-' + String(id).padStart(4, '0');
const kosong = t => `<p class="empty">${t}</p>`;
const cocok = (p, q) => (p.nama + p.sku).toLowerCase().includes(q.toLowerCase());

function sejak(k) {
  const d = new Date(); d.setHours(0, 0, 0, 0);
  if (k === 'semua') return new Date(0);
  if (k === 'bulan') d.setDate(1); else d.setDate(d.getDate() - (Number(k) - 1));
  return d;
}
function pilihan(fn) {
  document.querySelectorAll('.chips button').forEach(b => b.onclick = () => {
    document.querySelectorAll('.chips button').forEach(x => x.classList.toggle('on', x === b));
    fn(b.dataset.f);
  });
}
const kartuTrx = t => `<button class="card row" onclick="struk(${t.id})"><div><b>${nomor(t.id)}</b><small>${new Date(t.waktu).toLocaleString('id-ID')} · ${esc(t.metode)}</small></div><div class="price">${rp(t.total)}</div></button>`;
async function struk(id) {
  const t = (await store.ambilTransaksi()).find(x => x.id === id);
  $('#isiStruk').innerHTML = `<h3>✓ ${nomor(t.id)} · ${esc(t.metode)}</h3>` +
    t.item.map(i => `<div class="row"><div>${esc(i.nama)}<small>${i.qty} ${esc(i.satuan)} × ${rp(i.harga)}</small></div><b>${rp(i.qty * i.harga)}</b></div>`).join('') + '<hr>' +
    [['Diskon', t.diskon], ['Total', t.total], ['Dibayar', t.dibayar], ['Kembalian', t.dibayar - t.total]].map(([l, v]) => `<div class="row">${l}<b>${rp(v)}</b></div>`).join('');
  $('#dStruk').showModal();
}
