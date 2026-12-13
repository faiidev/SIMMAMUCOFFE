document.querySelector('#formLogin').onsubmit = async e => {
  e.preventDefault();
  const { error } = await db.auth.signInWithPassword({
    email: document.querySelector('#email').value,
    password: document.querySelector('#password').value
  });
  if (error) alert('Gagal masuk: ' + error.message);
  else location.replace('../index.html');
};
