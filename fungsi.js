function home() {
  document.getElementById('home').style.display = 'block';
  document.getElementById('market').style.display = 'none';
  document.getElementById('account').style.display = 'none';
}

function market() {
  document.getElementById('home').style.display = 'none';
  document.getElementById('market').style.display = 'block';
  document.getElementById('account').style.display = 'none';
}

function account() {
  document.getElementById('home').style.display = 'none';
  document.getElementById('market').style.display = 'none';
  document.getElementById('account').style.display = 'block';
}

 function beli(idDetail) {
   document.getElementById('market').style.display = 'none';
   document.getElementById(idDetail).style.display = 'block';
 }
 
 function keluar(idDetail) {
   document.getElementById('market').style.display = 'block';
   document.getElementById(idDetail).style.display = 'none';
 }