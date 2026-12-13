let produk = [], filter = '';
const habis = p => p.stok <= 0;
const tipis = p => p.stok > 0 && p.stok <= p.min_stok;

function tampil() {
  const l = produk.filter(p => cocok(p, $('#cari').value) && (!filter || (filter === 'habis' ? habis(p) : tipis(p))));
  $('#daftar').innerHTML = l.map(p => {
    const [s, c] = habis(p) ? ['Habis', 'var(--r)'] : tipis(p) ? ['Menipis', 'var(--o)'] : ['Aman', 'var(--g)'];
    return `<a class="card" style="display:block" href="produk.html#${p.id}"><div class="row"><div><b>${esc(p.nama)}</b><small>${esc(p.sku)} · min. ${p.min_stok}</small></div><div style="color:${c};text-align:right"><b>${p.stok}</b> ${esc(p.satuan)}<br>${s}</div></div><div class="bar" style="background:${c}"></div></a>`;
  }).join('') || kosong('Tidak ada menu');
}
$('#cari').oninput = tampil;
pilihan(f => { filter = f; tampil(); });
(async () => {
  produk = await store.ambilProduk();
  $('#jml').textContent = produk.length;
  $('#tipis').textContent = produk.filter(tipis).length;
  $('#habis').textContent = produk.filter(habis).length;
  tampil();
})();
