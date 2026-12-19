
function abrirCarta() {
    document.querySelector(".portada").innerHTML = `
        <div class="corazon">♡</div>

        <h1>Antes de continuar...</h1>

        <p>
            Quiero que sepas que esto lo hice
            con mucho cariño.
        </p>

        <div class="sobre">💌</div>

        <h2>
            Esto es para recordarte lo increíble que eres,
            incluso en esos días en los que tú mismo lo olvidas.
            Nunca dudes de lo mucho que vales y de todo lo que
            puedes conseguir 💗
        </h2>

        <button onclick="mostrarMensaje()">Y eso no es todo..... 💗</button>
    `;
}


function mostrarMensaje() {
    document.querySelector(".portada").innerHTML = `
        <div class="corazon">♡</div>

        <h1>Con mucho cariño</h1>

        <p>
            A veces las cosas no salen como esperamos, pero eso no significa
            que tengamos que quedarnos con los malos momentos. Por ello,
            agradezco cada momento bonito que me permitiste vivir junto a ti.
        </p>

        <p>
            Quiero que sepas que, a pesar de todo, puedes contar conmigo.
            Si algún día necesitas hablar, desahogarte o simplemente que
            alguien te escuche, aquí estaré para escucharte y apoyarte.
        </p>

        <p>
            Te deseo muchas cosas bonitas, que cumplas tus sueños y que
            nunca te falten motivos para sonreír, aunque siempre lo haces,
            pero no está de más recordártelo jsjjsjs.
        </p>

        <div class="sobre">💗</div>

        <h2>Hay algo más que quiero mostrarte...</h2>

        <p>
            Quiero que abras una pequeña cartita que preparé
            especialmente para ti. Sé que no es la gran cosa,
            pero es de cora.
        </p>

        <div class="sobre-carta" onclick="abrirRazones()">
            <div class="carta-icono">💌</div>
            <span>Una cartita para ti</span>
            <small>Haz clic para abrirla ✨</small>
        </div>

        <p><strong>Espero te guste</strong></p>

        <button onclick="mostrarFinal()">Una última cosita criatura... 💗</button>
    `;
}


function abrirRazones() {
    document.querySelector(".portada").innerHTML = `
        <div class="corazon">♡</div>

        <h1>Razones por las cuales te volviste una persona especial</h1>

        <p class="introduccion">
            Quizás nunca te dije todas estas cosas, pero quería que supieras
            que hay pequeños detalles tuyos que hicieron que te convirtieras
            en alguien importante. Sin darte cuenta arreglaste muchas cosas
            en mí y en serio GRACIAS.
        </p>

        <div class="razones">

            <div class="razon">
                <span>♡ 01</span>
                <p>Por tu forma de ser, porque tienes una manera muy tuya de hacer las cosas y de hacer sentir a la gente.</p>
            </div>

            <div class="razon">
                <span>♡ 02</span>
                <p>Por tu sonrisa y por esas veces en las que lograste sacarme una sin darte cuenta.</p>
            </div>

            <div class="razon">
                <span>♡ 03</span>
                <p>Por cada conversación, cada risa y cada momento que compartimos.</p>
            </div>

            <div class="razon">
                <span>♡ 04</span>
                <p>Por tus ocurrencias y esas pequeñas cosas que te hacen ser tú.</p>
            </div>

            <div class="razon">
                <span>♡ 05</span>
                <p>Porque incluso los momentos más sencillos llegaron a convertirse en recuerdos bonitos.</p>
            </div>

            <div class="razon">
                <span>♡ 06</span>
                <p>Por permitirme conocer una parte de ti y compartir momentos que guardaré con cariño.</p>
            </div>

            <div class="razon">
                <span>♡ 07</span>
                <p>Porque aprendí cosas bonitas de ti que nunca olvidaré.</p>
            </div>

            <div class="razon">
                <span>♡ 08</span>
                <p>Porque a pesar de las situaciones que pasaron, sé reconocer las cosas buenas que hubo.</p>
            </div>

            <div class="razon">
                <span>♡ 09</span>
                <p>Por esos pequeños momentos que quizás para ti fueron simples, pero que para mí significaron mucho.</p>
            </div>

            <div class="razon">
                <span>♡ 10</span>
                <p>Simplemente porque eres una persona que, a su manera, dejó algo bonito en mi vida.</p>
            </div>

        </div>

        <p class="final-razones">
            Y si algo quiero que te quede claro, es que me alegra haberte conocido. ♡
        </p>

        <button onclick="mostrarMensaje()">Volver a la cartita 💌</button>

        <button onclick="mostrarFinal()">Ir al último mensajito jsjsj 🌷</button>
    `;
}


function mostrarFinal() {
    document.querySelector(".portada").innerHTML = `
        <div class="corazon">♡</div>

        <h1>Un último mensajito</h1>

        <div class="sobre">🌷</div>

        <p>
            Criatura, gracias por haber formado parte de una etapa de mi vida
            que fue una de las más bonitas e inolvidables.
        </p>

        <p>
            No sé qué nos depare el futuro, pero de corazón espero que nos
            llevemos bien y que también te vaya increíble en todo lo que
            hagas y en cada una de las cosas que te propongas.
        </p>

        <p>
            Y recuerda que aquí tienes a alguien que te desea lo mejor y que
            siempre querrá cosas bonitas para ti. Si algún día necesitas hablar
            con alguien, puedes contar conmigo.
        </p>

        <h2>Te deseo lo más bonito de la vida. 💗</h2>

        <p>Con cariño, Mich ♡</p>
    `;
}


// ESTRELLITAS QUE CAEN
function crearEstrella() {
    const estrella = document.createElement("div");

    estrella.classList.add("estrella");

    const figuras = ["✦", "✧", "⋆", "★", "✩"];

    estrella.textContent = figuras[
        Math.floor(Math.random() * figuras.length)
    ];

    estrella.style.left = Math.random() * 100 + "vw";
    estrella.style.animationDuration = (5 + Math.random() * 6) + "s";
    estrella.style.fontSize = (12 + Math.random() * 18) + "px";

    document.body.appendChild(estrella);

    setTimeout(() => {
        estrella.remove();
    }, 11000);
}

setInterval(crearEstrella, 400);