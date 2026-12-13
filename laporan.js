async function tampil(f) {
  const produk = await store.ambilProduk();
  const t = (await store.ambilTransaksi()).filter(x => new Date(x.waktu) >= sejak(f));
  const total = jumlah(t, x => x.total);
  $('#total').textContent = rp(total);
  $('#jml').textContent = t.length;
  $('#rata').textContent = rp(t.length ? total / t.length : 0);

  const n = f === 'bulan' ? new Date().getDate() : Number(f);
  const hari = Array.from({ length: n }, (_, i) => {
    const d = sejak(n - i);
    return [d, jumlah(t.filter(x => new Date(x.waktu).toDateString() === d.toDateString()), x => x.total)];
  });
  const maks = Math.max(1, ...hari.map(h => h[1]));
  $('#grafik').innerHTML = hari.map(([d, v]) => `<i style="height:${v / maks * 100}%" title="${d.getDate()}: ${rp(v)}"></i>`).join('');

  const kat = {};
  t.forEach(x => x.item.forEach(i => {
    const k = produk.find(p => p.id === i.produk_id)?.kategori || 'Lainnya';
    kat[k] = (kat[k] || 0) + i.qty * i.harga;
  }));
  $('#perKategori').innerHTML = Object.entries(kat).map(([k, v]) => `<div class="row"><span>${esc(k)}</span><b>${rp(v)}</b></div>`).join('') || kosong('Belum ada penjualan');
}
pilihan(tampil);
tampil('7');
