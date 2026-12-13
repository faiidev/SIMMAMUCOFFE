(async () => {
  const t = (await store.ambilTransaksi()).filter(x => new Date(x.waktu) >= sejak(1));
  $('#total').textContent = rp(jumlah(t, x => x.total));
  $('#jml').textContent = t.length;
  $('#item').textContent = terjual(t);
  $('#daftar').innerHTML = t.slice(0, 5).map(kartuTrx).join('') || kosong('Belum ada transaksi hari ini');
})();
$('#keluar').onclick = async () => { await db.auth.signOut(); location.replace('html/login.html'); };
