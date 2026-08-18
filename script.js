// Menu mobile
const menuBtn = document.getElementById("menu-btn");
const menu = document.querySelector(".menu");

menuBtn.addEventListener("click", () => {
    menu.classList.toggle("active");
});

// Fecha o menu ao clicar em um link
document.querySelectorAll(".menu a").forEach(link => {
    link.addEventListener("click", () => {
        menu.classList.remove("active");
    });
});


// Botões "Saiba mais"
const buttons = document.querySelectorAll(".learn-btn");

const danceInfo = {
    "Ballet":
        "O ballet é uma dança clássica que desenvolve equilíbrio, flexibilidade, força e precisão. É conhecido por seus movimentos elegantes e sua técnica rigorosa.",

    "Hip Hop":
        "O hip hop nasceu nas culturas urbanas e reúne diferentes estilos de dança. É marcado pela criatividade, musicalidade, atitude e liberdade de expressão.",

    "Salsa":
        "A salsa é uma dança latina muito energética, geralmente dançada em pares. Seus movimentos acompanham ritmos rápidos e envolventes.",

    "Tango":
        "O tango é uma dança de grande expressão e conexão entre os parceiros. Seus movimentos são marcantes e cheios de personalidade.",

    "Jazz":
        "O jazz mistura técnica, ritmo e expressão corporal. É um estilo bastante versátil e aparece em palcos, musicais e diversas produções artísticas.",

    "Forró":
        "O forró é um dos grandes ritmos brasileiros. Tradicionalmente dançado em pares, possui diferentes variações e está fortemente ligado à cultura nordestina.",

    "Samba":
        "O samba é um dos símbolos da cultura brasileira. Possui diferentes estilos e é conhecido pelo gingado, ritmo e energia.",

    "Dança Contemporânea":
        "A dança contemporânea busca explorar novas possibilidades de movimento, valorizando a expressão individual, a experimentação e a criatividade."
};

buttons.forEach(button => {
    button.addEventListener("click", () => {
        const dance = button.dataset.dance;

        alert(
            `${dance} 💗\n\n${danceInfo[dance]}`
        );
    });
});


// Formulário
const form = document.getElementById("contact-form");
const formMessage = document.getElementById("form-message");

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("name").value;

    formMessage.textContent =
        `Obrigada pela mensagem, ${name}! 💗 Em breve entraremos em contato.`;

    form.reset();
});