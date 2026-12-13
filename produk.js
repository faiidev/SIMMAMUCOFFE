let produk = [], kategori = '', idUbah = 0;
const form = $('#form');

async function muat() {
  produk = await store.ambilProduk();
  const k = ['', ...new Set(produk.map(p => p.kategori))];
  if (!k.includes(kategori)) kategori = '';
  $('#kategori').innerHTML = k.map(x => `<button data-f="${esc(x)}" class="${x === kategori ? 'on' : ''}">${esc(x || 'Semua')}</button>`).join('');
  pilihan(f => { kategori = f; tampil(); });
  tampil();
}
function tampil() {
  const l = produk.filter(p => cocok(p, $('#cari').value) && (!kategori || p.kategori === kategori));
  $('#daftar').innerHTML = l.map(p => `<button class="card row" onclick="buka(${p.id})"><div><b>${esc(p.nama)}</b><small>${esc(p.sku)} · per ${esc(p.satuan)}</small><small>Stok ${p.stok}</small></div><div class="price">${rp(p.harga)}</div></button>`).join('') || kosong('Tidak ada menu');
}
function buka(id) {
  idUbah = id;
  form.reset();
  const p = produk.find(x => x.id === id);
  if (p) for (const i of form.querySelectorAll('input')) i.value = p[i.name];
  $('#judul').textContent = p ? 'Ubah Menu' : 'Tambah Menu';
  $('#hapus').hidden = !p;
  $('#dForm').showModal();
}
form.onsubmit = async e => {
  e.preventDefault();
  const o = {};
  for (const i of form.querySelectorAll('input')) o[i.name] = i.type === 'number' ? Number(i.value) : i.value.trim();
  try { await store.simpanProduk(idUbah, o); $('#dForm').close(); muat(); }
  catch (err) { alert(err.message); }
};
$('#hapus').onclick = async () => {
  if (!confirm('Hapus menu ini?')) return;
  await store.hapusProduk(idUbah); $('#dForm').close(); muat();
};
$('#tambah').onclick = () => buka(0);
$('#batal').onclick = () => $('#dForm').close();
$('#cari').oninput = tampil;
muat().then(() => { const id = +location.hash.slice(1); if (id) buka(id); });
