async function tampil(f) {
  const t = (await store.ambilTransaksi()).filter(x => new Date(x.waktu) >= sejak(f));
  $('#total').textContent = rp(jumlah(t, x => x.total));
  $('#jml').textContent = t.length;
  $('#item').textContent = terjual(t);
  $('#daftar').innerHTML = t.map(kartuTrx).join('') || kosong('Belum ada transaksi');
}
pilihan(tampil);
tampil('1');
