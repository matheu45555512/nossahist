let current = 0;
const pages = document.querySelectorAll('.page');
const music = document.getElementById('music');

// 🔐 senha
function entrar(){
  const senha = document.getElementById('senha').value;
  if(senha === "1234"){
    document.getElementById('lock').style.display = 'none';
  } else {
    alert('Senha errada 😢');
  }
}

// 🎵 música suave
function playMusic(){
  music.volume = 0;
  music.play();
  let v=0;
  const fade = setInterval(()=>{
    v+=0.05;
    if(v>=1){clearInterval(fade)}
    music.volume=v;
  },200);
}

// 📖 virar página
function nextPage(){
  if(current===0) playMusic();
  pages[current].classList.add('flipped');
  current++;
}

// 💍 final explosivo
function final(){
  document.body.innerHTML = `<div style="height:100vh;display:flex;justify-content:center;align-items:center;background:black;color:white;font-size:30px">❤️ Eu sabia!!! ❤️</div>`;
  for(let i=0;i<50;i++) criarCoracao();
}

// 💓 corações
function criarCoracao(){
  const h=document.createElement('div');
  h.className='heart';
  h.innerText='❤️';
  h.style.left=Math.random()*100+'vw';
  h.style.animationDuration=(Math.random()*3+2)+'s';
  document.body.appendChild(h);
  setTimeout(()=>h.remove(),5000);
}
setInterval(criarCoracao,300);

// 📸 fundo automático
const imgs=[
'https://images.unsplash.com/photo-1518199266791-5375a83190b7',
'https://images.unsplash.com/photo-1492724441997-5dc865305da7'
];
let i=0;
const bg=document.getElementById('bg');
setInterval(()=>{
  bg.style.backgroundImage=`url(${imgs[i]})`;
  i=(i+1)%imgs.length;
},4000);
bg.style.backgroundImage=`url(${imgs[0]})`;

'https://images.unsplash.com/...'

'minha-foto.jpg'
