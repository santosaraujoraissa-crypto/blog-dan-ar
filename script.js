@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800&family=Playfair+Display:wght@600;700&display=swap');

:root {
    --pink: #ff4f9a;
    --pink-dark: #d91f70;
    --pink-light: #ffe4f0;
    --pink-soft: #fff5f9;
    --white: #ffffff;
    --text: #3d2532;
    --gray: #765f6a;
}

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    scroll-behavior: smooth;
}

body {
    font-family: 'Montserrat', sans-serif;
    color: var(--text);
    background: var(--pink-soft);
    line-height: 1.6;
}

header {
    background: rgba(255, 255, 255, 0.95);
    position: sticky;
    top: 0;
    z-index: 1000;
    box-shadow: 0 2px 15px rgba(217, 31, 112, 0.1);
}

.navbar {
    max-width: 1200px;
    margin: auto;
    min-height: 75px;
    padding: 0 25px;

    display: flex;
    align-items: center;
    justify-content: space-between;
}

.logo {
    font-family: 'Playfair Display', serif;
    font-size: 27px;
    color: var(--text);
}

.logo span,
footer span {
    color: var(--pink);
}

.menu {
    list-style: none;
    display: flex;
    gap: 30px;
}

.menu a {
    color: var(--text);
    text-decoration: none;
    font-weight: 600;
    transition: 0.3s;
}

.menu a:hover {
    color: var(--pink);
}

#menu-btn {
    display: none;
    border: none;
    background: none;
    color: var(--pink);
    font-size: 28px;
    cursor: pointer;
}

/* HERO */

.hero {
    min-height: 600px;
    max-width: 1200px;
    margin: auto;
    padding: 70px 25px;

    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 40px;
}

.hero-text {
    max-width: 650px;
}

.subtitle {
    color: var(--pink);
    font-size: 13px;
    font-weight: 800;
    letter-spacing: 2px;
    margin-bottom: 15px;
}

.hero h2 {
    font-family: 'Playfair Display', serif;
    font-size: clamp(45px, 7vw, 78px);
    line-height: 1.05;
    margin-bottom: 25px;
}

.hero h2 span {
    color: var(--pink);
}

.hero-text > p:not(.subtitle) {
    color: var(--gray);
    max-width: 550px;
    margin-bottom: 35px;
}

.button {
    display: inline-block;
    border: none;
    border-radius: 30px;
    padding: 14px 27px;

    background: linear-gradient(135deg, var(--pink), #ff77b2);
    color: white;

    text-decoration: none;
    font-weight: 700;
    cursor: pointer;

    box-shadow: 0 8px 20px rgba(255, 79, 154, 0.25);
    transition: 0.3s;
}

.button:hover {
    transform: translateY(-3px);
    box-shadow: 0 12px 25px rgba(255, 79, 154, 0.35);
}

.hero-dance {
    width: 350px;
    height: 350px;
    border-radius: 50%;

    display: flex;
    justify-content: center;
    align-items: center;

    font-size: 180px;
    background: linear-gradient(135deg, #ffc0da, #ff72ae);

    box-shadow: 0 25px 60px rgba(217, 31, 112, 0.2);

    animation: float 3s ease-in-out infinite;
}

@keyframes float {
    0%, 100% {
        transform: translateY(0);
    }

    50% {
        transform: translateY(-15px);
    }
}

/* ESTILOS */

.styles-section {
    background: white;
    padding: 90px 25px;
    text-align: center;
}

.styles-section h2,
.about h2,
.contact h2 {
    font-family: 'Playfair Display', serif;
    font-size: 45px;
    margin-bottom: 10px;
}

.description {
    color: var(--gray);
    margin-bottom: 45px;
}

.dance-grid {
    max-width: 1100px;
    margin: auto;

    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 22px;
}

.dance-card {
    background: var(--pink-soft);
    padding: 30px 22px;
    border-radius: 20px;
    text-align: left;

    border: 1px solid transparent;
    transition: 0.3s;
}

.dance-card:hover {
    transform: translateY(-8px);
    border-color: #ffb4d3;
    box-shadow: 0 15px 30px rgba(217, 31, 112, 0.12);
}

.dance-icon {
    width: 65px;
    height: 65px;
    border-radius: 18px;

    display: flex;
    align-items: center;
    justify-content: center;

    font-size: 32px;
    background: var(--pink-light);
    margin-bottom: 18px;
}

.dance-card h3 {
    margin-bottom: 10px;
    color: var(--pink-dark);
}

.dance-card p {
    color: var(--gray);
    font-size: 14px;
    margin-bottom: 18px;
}

.learn-btn {
    border: none;
    background: transparent;
    color: var(--pink-dark);
    font-weight: 700;
    cursor: pointer;
}

.learn-btn:hover {
    text-decoration: underline;
}

/* SOBRE */

.about {
    max-width: 1100px;
    margin: auto;
    padding: 100px 25px;

    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 70px;
    align-items: center;
}

.about h2 {
    margin-bottom: 25px;
}

.about p:not(.subtitle) {
    color: var(--gray);
    margin-bottom: 15px;
}

.quote {
    padding: 50px;
    border-radius: 30px;
    background: linear-gradient(135deg, var(--pink), #ff9ac5);
    color: white;

    font-family: 'Playfair Display', serif;
    font-size: 30px;
    text-align: center;

    box-shadow: 0 20px 40px rgba(217, 31, 112, 0.2);
}

.quote span {
    font-size: 60px;
}

/* CONTATO */

.contact {
    background: white;
    padding: 90px 25px;
    text-align: center;
}

.contact form {
    max-width: 600px;
    margin: 35px auto 0;

    display: flex;
    flex-direction: column;
    gap: 15px;
}

.contact input,
.contact textarea {
    width: 100%;
    border: 2px solid #f5d5e2;
    border-radius: 12px;
    padding: 15px;

    font-family: inherit;
    outline: none;
    transition: 0.3s;
}

.contact textarea {
    height: 140px;
    resize: vertical;
}

.contact input:focus,
.contact textarea:focus {
    border-color: var(--pink);
}

.contact .button {
    align-self: center;
}

#form-message {
    margin-top: 20px;
    color: var(--pink-dark);
    font-weight: 700;
}

/* FOOTER */

footer {
    background: #351c29;
    color: white;
    text-align: center;
    padding: 40px 20px;
}

footer h3 {
    font-family: 'Playfair Display', serif;
    font-size: 25px;
    margin-bottom: 10px;
}

footer p {
    color: #d8bdc8;
    font-size: 13px;
    margin-top: 5px;
}

/* RESPONSIVO */

@media (max-width: 900px) {

    .dance-grid {
        grid-template-columns: repeat(2, 1fr);
    }

    .hero {
        text-align: center;
        flex-direction: column;
        padding-top: 60px;
    }

    .hero-text > p:not(.subtitle) {
        margin-left: auto;
        margin-right: auto;
    }

    .hero-dance {
        width: 280px;
        height: 280px;
        font-size: 140px;
    }

    .about {
        grid-template-columns: 1fr;
    }
}

@media (max-width: 600px) {

    .navbar {
        flex-wrap: wrap;
    }

    #menu-btn {
        display: block;
    }

    .menu {
        display: none;
        width: 100%;
        flex-direction: column;
        gap: 10px;
        padding: 15px 0;
        text-align: center;
    }

    .menu.active {
        display: flex;
    }

    .dance-grid {
        grid-template-columns: 1fr;
    }

    .styles-section h2,
    .about h2,
    .contact h2 {
        font-size: 36px;
    }

    .quote {
        padding: 35px 20px;
        font-size: 25px;
    }
}
