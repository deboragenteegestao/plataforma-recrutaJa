function showCadastro() {
  document.querySelector('.login-box').style.display = 'none';
  document.querySelector('.cadastro-box').style.display = 'block';
}

// Login
function login(){
  const email = document.getElementById('email').value;
  const senha = document.getElementById('senha').value;
  auth.signInWithEmailAndPassword(email, senha)
    .then(user => {
      alert('Login realizado com sucesso!');
    })
    .catch(error => alert(error.message));
}

// Cadastro
function cadastrarCandidato(){
  const nome = document.getElementById('nome').value;
  const email = document.getElementById('cadastroEmail').value;
  const senha = document.getElementById('cadastroSenha').value;

  auth.createUserWithEmailAndPassword(email, senha)
    .then(user => {
      db.collection('candidatos').doc(user.user.uid).set({
        nome: nome,
        email: email,
        criadoEm: new Date()
      });
      alert('Cadastro realizado com sucesso!');
      showLogin();
    })
    .catch(error => alert(error.message));
}

function showLogin(){
  document.querySelector('.login-box').style.display = 'block';
  document.querySelector('.cadastro-box').style.display = 'none';
}
