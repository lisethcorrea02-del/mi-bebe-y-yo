function comenzar(){

document.getElementById("pantalla").innerHTML=`

pantalla.className="fade";

<div class="barra">
<div class="progreso"></div>
</div>

<h1>❤️ Nivel 1 ❤️</h1>

<p>

Encuentra el corazón correcto.

</p>

<div id="corazones">

<button onclick="perder()">🩷</button>
<button onclick="perder()">🩷</button>
<button onclick="perder()">🩷</button>

<button onclick="perder()">🩷</button>
<button onclick="ganar()">❤️</button>
<button onclick="perder()">🩷</button>

<button onclick="perder()">🩷</button>
<button onclick="perder()">🩷</button>
<button onclick="perder()">🩷</button>

</div>

`;

}

function perder(){

const pantalla=document.getElementById("pantalla");

pantalla.className="fade";

pantalla.innerHTML=`

<h1>🥹 Casi...</h1>

<p>

Ese no era el corazón correcto.

Pero no te rindas.

❤️

</p>

<button onclick="comenzar()">

Intentar otra vez

</button>

`;

}

function ganar(){

const pantalla=document.getElementById("pantalla");

pantalla.className="fade";

pantalla.innerHTML=`

<div class="barra">
<div class="progreso" style="width:40%"></div>
</div>

<div class="efecto">
💖✨💖✨💖
</div>

<h1>🎉 ¡Lo encontraste! 🎉</h1>

<p>

Así como encontraste este corazón,

también encontraste un lugar muy especial en el mío.

❤️

</p>

<button onclick="nivel2()">

Continuar

</button>

`;

}

function nivel2(){

const pantalla=document.getElementById("pantalla");

pantalla.className="fade";

pantalla.innerHTML=`

<div class="barra">
<div class="progreso" style="width:40%"></div>
</div>

<h1>📸 Nuestro primer recuerdo</h1>

<img src="mibebe.jpeg" class="foto">

<p>

Cada momento contigo ha sido un regalo.

Gracias por formar parte de mi vida. ❤️

</p>

<button onclick="nivel3()">

Continuar

</button>

`;

}

function nivel3(){

const pantalla=document.getElementById("pantalla");

pantalla.className="fade";

pantalla.innerHTML=`

<div class="barra">
<div class="progreso" style="width:60%"></div>
</div>

<h1>💖 Nivel 3 💖</h1>

<p>

Veamos cuánto recuerdas... 😍

</p>

<h2>

¿Cuál es mi comida favorita?

</h2>

<br>

<button onclick="correcto()">

🍕 Pizza

</button>

<br><br>

<button onclick="incorrecto()">

🍔 Hamburguesa

</button>

<br><br>

<button onclick="incorrecto()">

🌮 Tacos

</button>

`;

}

function correcto(){

const pantalla=document.getElementById("pantalla");

pantalla.className="fade";

pantalla.innerHTML=`

<div class="barra">
<div class="progreso" style="width:80%"></div>
</div>

<h1>🥳 ¡Correcto!</h1>

<p>

Sabía que me conocías muy bien ❤️

</p>

<button onclick="nivel4()">

Continuar

</button>

`;

}

function incorrecto(){

alert("Jajaja 😝 No era esa. Intenta otra vez ❤️");

}

function nivel4(){

const pantalla=document.getElementById("pantalla");

pantalla.className="fade";

pantalla.innerHTML=`

<div class="barra">
<div class="progreso" style="width:80%"></div>
</div>

<h1>❤️ Atrapa el Amor ❤️</h1>

<p>

Haz clic sobre 10 corazones.

</p>

<div id="contador">

Puntos: 0 / 10 ❤️

</div>

<div id="juegoCorazones"></div>

`;

iniciarJuego();

}

function finalJuego(){

const pantalla=document.getElementById("pantalla");

pantalla.className="fade";

pantalla.innerHTML=`

<h1>❤️ Te Amo ❤️</h1>

<img src="mibebe.jpeg" class="foto">

<p>

Gracias por estar en mi vida.

Gracias por acompañarme.

Gracias por cada abrazo.

Gracias por cada risa.

Prometo seguir esforzándome para hacerte feliz.

Te amo muchísimo.

❤️

</p>

`;

}

for(let i=0;i<25;i++){

let corazon=document.createElement("div");

corazon.className="corazon";

corazon.innerHTML="💖";

corazon.style.left=Math.random()*100+"vw";

corazon.style.animationDuration=(5+Math.random()*5)+"s";

corazon.style.fontSize=(20+Math.random()*20)+"px";

document.getElementById("lluvia").appendChild(corazon);

}

function mensajeSecreto(){

alert("💖 Si encontraste esta estrella significa que exploraste cada rincón de este regalo... igual que tú llenaste de luz cada rincón de mi corazón. ❤️");

}

let puntos=0;

function iniciarJuego(){

puntos=0;

crearCorazon();

}

function crearCorazon(){

const zona=document.getElementById("juegoCorazones");

const corazon=document.createElement("div");

corazon.className="corazonJuego";

corazon.innerHTML="❤️";

corazon.style.left=Math.random()*90+"%";

corazon.style.top=Math.random()*80+"%";

corazon.onclick=function(){

puntos++;

document.getElementById("contador").innerHTML=
"Puntos: "+puntos+" / 10 ❤️";

corazon.remove();

if(puntos>=10){

finalJuego();

return;

}

crearCorazon();

}

zona.appendChild(corazon);

}