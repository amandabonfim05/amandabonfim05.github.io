# 🪐 Amanda Bonfim — Portfólio Interativo

> Meu portfólio em formato de jogo: o currículo vira fases inspiradas nas coisas de que eu gosto, que são **espaço, futebol, natação e videogame**.
>
> 🌐 **[amandabonfim05.github.io](https://amandabonfim05.github.io)**

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)
![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-222222?style=flat&logo=githubpages&logoColor=white)

![Prévia do portfólio](docs/preview.png)

## As fases

| Fase | Tema | O que mostra |
|---|---|---|
| **Start** | 🎮 Videogame + 🪐 espaço | Tela de "PRESS START" com um planeta-bola de futebol em órbita |
| **Level 01 · Ficha da jogadora** | ⚽ Carta de jogador | Carta que vira com um clique, mostrando perfil, objetivo, competências e idiomas |
| **Level 02 · Histórico de transferências** | ⚽ Campo de futebol | Experiência profissional como "clubes", com um minigame de pênalti no intervalo |
| **Level 03 · Mapa da galáxia** | 🪐 Sistema solar | Cada projeto é um planeta em órbita: clique para abrir o briefing, com filtros por área |
| **Level 04 · Final olímpica** | 🏊‍♀️ Piscina | Habilidades técnicas em raias de natação, com as nadadoras disputando a prova |
| **Level 05 · Sala de troféus** | 🏆 Conquistas | Certificações como medalhas que abrem o certificado em PDF |
| **Continue?** | 🎮 Game over | Contato com contagem regressiva |

### Detalhes interativos

- **Conquistas desbloqueáveis:** 8 conquistas, salvas no navegador de quem visita.
- **Barra de XP** que enche conforme a página é rolada.
- **Céu estrelado** em `<canvas>`, com efeito de paralaxe e estrelas cadentes.
- **PT / EN:** troca de idioma na hora; o idioma inicial segue o do navegador.
- **Código secreto:** experimente ↑ ↑ ↓ ↓ ← → ← → B A 😉
- **Acessível e leve:** sem frameworks nem dependências, fontes locais, respeita `prefers-reduced-motion` e funciona com teclado.

## Estrutura

```
index.html            # estrutura das fases
assets/
├── data.js           # TODO o conteúdo (projetos, carreira, certificados...): edite só aqui
├── app.js            # interações (galáxia, pênalti, raias, conquistas, idioma)
├── style.css         # visual
├── fonts/            # Press Start 2P + Space Grotesk
└── certificados/     # PDFs dos certificados
```

Para adicionar um projeto ou certificado novo, basta incluir um item em `assets/data.js`.

## Rodando localmente

```bash
python3 -m http.server 8000
# abra http://localhost:8000
```

---

🇺🇸 **English:** my interactive portfolio, built as a game themed around the things I love: space, football, swimming and video games. My résumé becomes levels: a flippable player card, a career "transfer history" on a football pitch with a penalty mini-game, projects as orbiting planets, skills as swimming lanes, and certifications as trophies. It also has unlockable achievements, an XP bar, a PT/EN switch and a secret code. Built with plain HTML, CSS and JavaScript, with no dependencies.
