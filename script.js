
async function login(){
const user = document.getElementById('user').value;
const pass = document.getElementById('pass').value;

const res = await fetch('http://localhost:3000/login',{
method:'POST',
headers:{'Content-Type':'application/json'},
body:JSON.stringify({user,pass})
});

const data = await res.json();

if(data.success){
document.getElementById('loginScreen').classList.add('hidden');
document.getElementById('dashboard').classList.remove('hidden');
}else{
alert('Login inválido');
}
}

function logout(){
location.reload();
}
