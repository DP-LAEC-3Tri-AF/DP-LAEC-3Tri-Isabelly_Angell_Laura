
const html = document.documentElement;
const btnTema = document.getElementById('btn-tema');

function aplicarTema(tema) {
  if (tema === 'dark') {
    document.body.classList.add('modo-escuro');
  } else {
    document.body.classList.remove('modo-escuro');
  }
  localStorage.setItem('tema', tema);
  atualizarTextoBotaoTema();
}

function atualizarTextoBotaoTema() {
  const escuroAtivo = document.body.classList.contains('modo-escuro');
  const idioma = localStorage.getItem('idioma') || 'pt';
  if (escuroAtivo) {
    btnTema.innerHTML = idioma === 'en' ? '☀️ Light' : '☀️ Claro';
  } else {
    btnTema.innerHTML = idioma === 'en' ? '🌙 Dark' : '🌙 Escuro';
  }
}

btnTema.addEventListener('click', () => {
  const escuroAtivo = document.body.classList.contains('modo-escuro');
  aplicarTema(escuroAtivo ? 'light' : 'dark');
});

const temaSalvo = localStorage.getItem('tema') || 'light';
aplicarTema(temaSalvo);
const slides = document.querySelectorAll('.slide');
const btnAnterior = document.getElementById('btn-anterior');
const btnProximo = document.getElementById('btn-proximo');
const indicador = document.getElementById('indicador-slide');
let indiceAtual = 0;

function mostrarSlide(indice) {
  slides.forEach((slide) => slide.classList.remove('ativo'));
  indiceAtual = (indice + slides.length) % slides.length;
  slides[indiceAtual].classList.add('ativo');
  indicador.textContent = `${indiceAtual + 1} / ${slides.length}`;
}

btnAnterior.addEventListener('click', () => mostrarSlide(indiceAtual - 1));
btnProximo.addEventListener('click', () => mostrarSlide(indiceAtual + 1));

const traducoes = {
  pt: {
    nav_home: 'Home',
    nav_generos: 'Gêneros',
    nav_galeria: 'Galeria',
    nav_videos: 'Vídeos',
    nav_sobre: 'Sobre',
    hero_titulo: 'A Sétima Arte',
    hero_subtitulo: 'Explore a história, os gêneros existentes, cenas marcantes e trailers que trouxaram destaque ao cinema mundial.',
    hero_cta: 'Explorar',
    generos_titulo: 'Principais Gêneros do Cinema',
    gen_scifi_titulo: 'Ficção Científica',
    gen_scifi_desc: 'Explora futuros possíveis, viagens extraplanares e o mundo tecnologia na sociedade, como em Interestelar e Blade Runner.',
    gen_drama_titulo: 'Drama',
    gen_drama_desc: 'Focado em conflitos de humanidade e desenvolvimento de personagens, tendo como exemplo obras como O Poderoso Chefão e O Parasita.',
    gen_animacao_titulo: 'Animação',
    gen_animacao_desc: 'Arte visual e narrativa sem limitações físicas, indo dos clássicos do Studio Ghibli às produções modernas como Nimoma.',
    galeria_titulo: 'Galeria Cineasta',
    slide_1: 'Experiência coletiva da famosa sala escura.',
    slide_2: 'A projeção de frames que mudou a forma de se ver histórias.',
    slide_3: 'Nos bastidores: direção, fotografia e montagem.',
    videos_titulo: 'Trailers e Bastidores',
    vid_1_titulo: 'Interestelar (2014) — Trailer',
    vid_1_desc: 'Dirigido por Christopher Nolan, um revolucionário na ficção científica moderna.',
    vid_2_titulo: 'Parasita (2019) — Trailer',
    vid_2_desc: 'Dirigido por Bong Joon-ho, primeiro filme de língua estrangeira a vencer o Oscar de Melhor Filme.',
    vid_link: 'Assistir no YouTube ↗',
    sobre_titulo: 'Sobre o Projeto',
    sobre_texto: ' Projeto desenvolvido para a disciplina de LAEC por Isabelly Vitoria Estacio Trulia de Oliveira, Angell e Laura Maria Gonçalves, reunindo práticas de acessibilidade, design, modo noturno via variáveis e modo de acessibilidade linguística..',
    rodape_texto: '© 2026 CineArt — Desenvolvido por Isabelly Vitoria E. T de Oliveira, Angell e Laura Maria Gonçalves.'
  },
  en: {
    nav_inicio: 'Home',
    nav_generos: 'Genres',
    nav_galeria: 'Gallery',
    nav_videos: 'Videos',
    nav_sobre: 'About',
    hero_titulo: 'The Seventh Art',
    hero_subtitulo: 'Explore the history, landmark genres, iconic scenes, and trailers that shaped world cinema.',
    hero_cta: 'Explore Content',
    generos_titulo: 'Main Film Genres',
    gen_scifi_titulo: 'Science Fiction',
    gen_scifi_desc: 'Explores possible futures, space travel, and the impact of technology on society, as seen in Interstellar and Blade Runner.',
    gen_drama_titulo: 'Drama',
    gen_drama_desc: 'Focused on deep human conflicts and character development, exemplified by works like The Godfather and Parasite.',
    gen_animacao_titulo: 'Animation',
    gen_animacao_desc: 'Combines visual art and storytelling without physical limits, from Studio Ghibli classics to Spider-Man: Into the Spider-Verse.',
    galeria_titulo: 'Cinema Gallery',
    slide_1: 'The collective experience of the dark theater and the big screen.',
    slide_2: 'The magic of projection that transformed how stories are told.',
    slide_3: 'Behind the scenes: directing, cinematography, and editing working together.',
    videos_titulo: 'Trailers & Behind the Scenes',
    vid_1_titulo: 'Interstellar (2014) — Trailer',
    vid_1_desc: 'Directed by Christopher Nolan, a milestone of modern science fiction.',
    vid_2_titulo: 'Parasite (2019) — Trailer',
    vid_2_desc: 'Directed by Bong Joon-ho, the first non-English language film to win the Oscar for Best Picture.',
    vid_link: 'Watch on YouTube ↗',
    sobre_titulo: 'About the Project',
    sobre_texto: 'Project developed for the LAEC course (3rd Term) by Isabelly, Angell, and Laura, combining accessibility best practices, responsive design, CSS-variable dark mode, and internationalization.',
    rodape_texto: '© 2026 CineFoco — Developed by Isabelly, Angell, and Laura.'
  }
};

const btnIdioma = document.getElementById('btn-idioma');

function aplicarIdioma(idioma) {
  const dicionario = traducoes[idioma];
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const chave = el.getAttribute('data-i18n');
    if (dicionario[chave]) {
      el.textContent = dicionario[chave];
    }
  });
  html.setAttribute('lang', idioma === 'en' ? 'en' : 'pt-BR');
  btnIdioma.textContent = idioma === 'en' ? 'PT' : 'EN';
  localStorage.setItem('idioma', idioma);
  atualizarTextoBotaoTema();
}

btnIdioma.addEventListener('click', () => {
  const idiomaAtual = localStorage.getItem('idioma') || 'pt';
  aplicarIdioma(idiomaAtual === 'pt' ? 'en' : 'pt');
});

const idiomaSalvo = localStorage.getItem('idioma') || 'pt';
aplicarIdioma(idiomaSalvo);

