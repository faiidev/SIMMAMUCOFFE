// Semua urusan data (Supabase) ada di file ini
const db = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
const diLogin = location.pathname.includes('login');

// Belum login? pindah ke halaman login
db.auth.getSession().then(({ data }) => {
  if (!data.session && !diLogin) location.replace(location.pathname.includes('/html/') ? 'login.html' : 'html/login.html');
  if (data.session && diLogin) location.replace('../index.html');
});
window.addEventListener('unhandledrejection', e => alert('Gagal: ' + e.reason.message));

async function hasil(query) {
  const { data, error } = await query;
  if (error) throw new Error(error.code === '23505' ? 'Kode sudah dipakai' : error.message);
  return data;
}
const store = {
  ambilProduk: () => hasil(db.from('produk').select('*').order('nama')),
  ambilTransaksi: () => hasil(db.from('transaksi').select('*, item(*)').order('waktu', { ascending: false })),
  simpanProduk: (id, o) => hasil(id ? db.from('produk').update(o).eq('id', id) : db.from('produk').insert(o)),
  hapusProduk: id => hasil(db.from('produk').delete().eq('id', id)),
  buatTransaksi: (items, metode, diskon, dibayar) =>
    hasil(db.rpc('buat_transaksi', { p_items: items, p_metode: metode, p_diskon: diskon, p_dibayar: dibayar }))
};
