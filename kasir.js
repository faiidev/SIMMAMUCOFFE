let produk = [], keranjang = {}, total = 0;
const cari = id => produk.find(p => p.id === id);
const subtotal = () => jumlah(Object.entries(keranjang), ([id, n]) => cari(+id).harga * n);

async function muat() { produk = await store.ambilProduk(); tampil(); }
function tampil() {
  $('#daftar').innerHTML = produk.filter(p => cocok(p, $('#cari').value)).map(p => `<button class="card ${keranjang[p.id] ? 'on' : ''}" onclick="ubah(${p.id},1)" ${p.stok <= 0 ? 'disabled' : ''}><small>Stok ${p.stok}${keranjang[p.id] ? ' · dipilih ' + keranjang[p.id] : ''}</small><b>${esc(p.nama)}</b><p class="price" style="text-align:left">${rp(p.harga)}</p><small>per ${esc(p.satuan)}</small></button>`).join('') || kosong('Tidak ada menu');
  const n = Object.keys(keranjang).length;
  $('#lihat').hidden = !n;
  $('#lihat').innerHTML = `<span>${n} menu · ${rp(subtotal())}</span><span>Lihat Keranjang ▸</span>`;
  $('#subtotal').textContent = rp(subtotal());
  $('#isiKeranjang').innerHTML = Object.entries(keranjang).map(([id, q]) => `<div class="card row"><div><b>${esc(cari(+id).nama)}</b><small>${rp(cari(+id).harga)} × ${q}</small></div><div class="row"><button onclick="ubah(${id},-1)">−</button>${q}<button onclick="ubah(${id},1)">+</button></div></div>`).join('');
}
function ubah(id, n) {
  keranjang[id] = Math.min(cari(id).stok, (keranjang[id] || 0) + n);
  if (keranjang[id] <= 0) delete keranjang[id];
  tampil();
  if (!Object.keys(keranjang).length) $('#dKeranjang').close();
}
const kembalian = () => $('#kembali').textContent = rp(Math.max(0, $('#uang').value - total));

$('#cari').oninput = tampil;
$('#kosongkan').onclick = () => { keranjang = {}; tampil(); };
$('#lihat').onclick = () => $('#dKeranjang').showModal();
$('#keBayar').onclick = () => {
  total = subtotal() - Math.min(subtotal(), Math.max(0, +$('#diskon').value));
  $('#tagihan').textContent = rp(total);
  $('#uang').value = total;
  kembalian();
  $('#dKeranjang').close(); $('#dBayar').showModal();
};
$('#metode').onchange = () => $('#tunai').hidden = $('#metode').value !== 'Tunai';
$('#uang').oninput = kembalian;
$('#selesai').onclick = async () => {
  const metode = $('#metode').value;
  const items = Object.entries(keranjang).map(([id, qty]) => ({ id: +id, qty }));
  try {
    const id = await store.buatTransaksi(items, metode, subtotal() - total, metode === 'Tunai' ? +$('#uang').value : total);
    keranjang = {}; $('#diskon').value = 0; $('#dBayar').close();
    await muat(); struk(id);
  } catch (e) { alert(e.message); }
};
muat();
