// =========================================================
// FUNCIONAMENTO DO SITE
// O conteúdo vem da pasta conteudo/: site.json (textos e contactos),
// portefolio.json (fotos por estilo) e projetos.json (a loja).
// Os textos fixos estão no index.html, só em inglês.
// O mapa está no mapa.js e a mandala do início no mandala.js.
// =========================================================


// ---------- 1. Conteúdo (é preenchido quando os ficheiros carregam) ----------

let SITE = {};        //textos e contactos (conteudo/site.json);
let PORTEFOLIO = {};  //estilos e fotos (conteudo/portefolio.json);
let PROJETOS = {};    //projetos à venda (conteudo/projetos.json);

const PAGINAS = ["inicio", "sobre", "portefolio", "loja", "estudio", "blackwoods"];
let pagina = "inicio";
let estiloAtual = "todos";  //filtro do portefólio;
let fotosAtuais = [];       //as fotos que estão na galeria, pela ordem;
let fotosFaixa = [];
let fotosEstudio = [];      //as fotos do estúdio, na página Blackwoods;        //as fotos ao calhas da faixa do Sobre mim;
let listaAberta = [];       //a lista que as setas da foto em grande percorrem (a da galeria ou a da faixa);
let fotoAberta = 0;


// ---------- 2. Atalhos ----------

const $ = (id) => document.getElementById(id); //vai buscar um elemento pelo id;

function limpo(texto) { //evita que símbolos como < estraguem a página (ou que alguém meta código no JSON);
  return String(texto ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function linkSeguro(link) { //só aceita fotos da pasta imagens/, assim um "javascript:" no JSON não faz nada;
  link = String(link || "");
  return link.startsWith("imagens/") && !link.includes("..") ? link : "";
}

function texto(t) { //protege o texto do JSON e o que está entre *asteriscos* fica em destaque (ex.: o nome da marca da parceria);
  return limpo(t).replace(/\*([^*]+)\*/g, "<strong>$1</strong>");
}

function euro(valor) { //45 fica "€45" e 45.5 fica "€45.50", como se escreve em inglês;
  const casas = Number.isInteger(valor) ? 0 : 2;
  return valor.toLocaleString("en-GB", { style: "currency", currency: "EUR", minimumFractionDigits: casas, maximumFractionDigits: 2 });
}

function soLetras(texto) { //nomes do Instagram, do Facebook e das fotos só podem ter letras, números, ponto, _ e -;
  return String(texto || "").replace(/[^\w.-]/g, "");
}

const linkInstagram = () => `https://www.instagram.com/${soLetras(SITE.instagram)}/`;
const linkMensagem = () => `https://ig.me/m/${soLetras(SITE.instagram)}`; //abre logo a conversa com ela no Instagram;
const linkFacebook = () => `https://www.facebook.com/${soLetras(SITE.facebook)}`;

function linkMapa() { //procura o estúdio pelo nome e pela morada, assim abre a ficha do Google com as fotos e o horário;
  const e = SITE.estudio;
  return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(`${e.nome}, ${e.morada}`);
}


// ---------- 3. Textos ----------

function paragrafos(lista) { //cada frase da lista do JSON passa a ser um parágrafo;
  return (lista || []).map((p) => `<p>${texto(p)}</p>`).join("");
}

function escreverTextos() {
  const e = SITE.estudio;

  //a primeira linha é a frase dela, em itálico; as outras ficam por baixo, mais pequenas;
  $("inicioBio").innerHTML = (SITE.inicio.bio || []).map((linha, i) =>
    `<p class="${i === 0 ? "inicio-frase" : "subtitulo"}">${texto(linha)}</p>`).join("");
  $("inicioSobre").innerHTML = paragrafos(SITE.inicio.sobre);

  $("estudioNome").textContent = e.nome;
  $("estudioCidade").textContent = e.cidade;
  $("estudioMorada").textContent = e.morada;
  $("estudioMarcacao").innerHTML = texto(e.marcacao);
  $("estudioMapa").href = linkMapa();

  $("sobreTexto").innerHTML = paragrafos(SITE.sobre.texto);
  $("parceria").innerHTML = texto(SITE.parceria);
  $("rodapeParceria").innerHTML = texto(SITE.parceria);

  //rodapé;
  $("rodapeMorada").textContent = `${e.nome}, ${e.cidade}`;
  $("rodapeInstagram").textContent = "@" + soLetras(SITE.instagram);
  $("rodapeMarcacao").innerHTML = texto(e.marcacao);
  $("ano").textContent = new Date().getFullYear(); //o ano do © muda sozinho;

  //os links do Instagram estão em vários sítios, por isso vão todos pelo data-;
  document.querySelectorAll("[data-marcar]").forEach((a) => a.href = linkMensagem());
  document.querySelectorAll("[data-instagram]").forEach((a) => a.href = linkInstagram());
  document.querySelectorAll("[data-facebook]").forEach((a) => a.href = linkFacebook());
}


// ---------- 4. Início: alguns trabalhos ----------

function pastaDoEstilo(estilo) { //as fotos de cada estilo estão em imagens/portefolio/nome-do-estilo/;
  return `imagens/portefolio/${soLetras(estilo.id)}/`;
}

//as fotos que ela escolheu para o início; aparecem as primeiras 8, e a foto em grande deixa passar por todas;
let fotosInicio = [];

function desenharUltimos() {
  fotosInicio = (SITE.inicio.trabalhos || []).map((f) => ({
    mini: "imagens/trabalhos/mini/" + soLetras(f.foto).replace("..", ""),
    grande: "imagens/trabalhos/" + soLetras(f.foto).replace("..", ""),
    w: Number(f.w) || 4,
    h: Number(f.h) || 5,
    nome: "Tattoo by Leonor Lima"
  }));
  $("trabalhos").hidden = fotosInicio.length === 0;
  $("ultimos").innerHTML = fotosInicio.map((f, i) => `
    <button type="button" data-foto="${i}">
      <img src="${f.mini}" alt="${f.nome}" width="${f.w}" height="${f.h}" loading="lazy" decoding="async">
    </button>`).join("");
}


//o slider anda uma foto de cada vez; no fim volta ao princípio;
function andarSlider(sentido) {
  const trilho = $("ultimos");
  const fotos = trilho.children;
  if (fotos.length < 2) return;
  const passo = fotos[1].offsetLeft - fotos[0].offsetLeft; //a largura de uma foto mais o espaço entre elas;
  const noFim = trilho.scrollLeft + trilho.clientWidth >= trilho.scrollWidth - 5;
  const noInicio = trilho.scrollLeft <= 5;

  if (sentido > 0 && noFim) trilho.scrollTo({ left: 0, behavior: "smooth" });
  else if (sentido < 0 && noInicio) trilho.scrollTo({ left: trilho.scrollWidth, behavior: "smooth" });
  else trilho.scrollBy({ left: sentido * passo, behavior: "smooth" });
}

function ligarSlider() {
  $("sliderAntes").addEventListener("click", () => andarSlider(-1));
  $("sliderDepois").addEventListener("click", () => andarSlider(1));

  //passa sozinho de 4 em 4 segundos, mas pára quando a pessoa está a mexer nele ou não o está a ver;
  if (semAnimacoes) return;
  const slider = $("slider");
  let parado = false;
  let aVer = false;
  let toque;
  slider.addEventListener("pointerenter", () => parado = true);
  slider.addEventListener("pointerleave", () => parado = false);
  slider.addEventListener("touchstart", () => { //no telemóvel não há rato, por isso pára 8 segundos depois de cada toque;
    parado = true;
    clearTimeout(toque);
    toque = setTimeout(() => parado = false, 8000);
  }, { passive: true });
  if ("IntersectionObserver" in window) {
    new IntersectionObserver((e) => aVer = e[0].isIntersecting, { threshold: 0.3 }).observe(slider);
  }
  setInterval(() => {
    if (!parado && aVer && pagina === "inicio" && !$("fotoGrande").open) andarSlider(1);
  }, 4000);
}


// ---------- 5. Portefólio ----------

function desenharFiltros() {
  const todos = { id: "todos", nome: { pt: "Todos", en: "All" } };
  $("filtros").innerHTML = [todos, ...PORTEFOLIO.estilos].map((estilo) => `
    <button class="filtro" type="button" role="tab" data-filtro="${limpo(estilo.id)}" aria-selected="${estilo.id === estiloAtual}">
      ${texto(estilo.nome)}
    </button>`).join("");
}

//junta as fotos de vários estilos numa lista só, com o caminho da miniatura e da foto grande;
function fotosDosEstilos(estilos) {
  return estilos.flatMap((estilo) => estilo.fotos.map((f) => ({
    mini: pastaDoEstilo(estilo) + "mini/" + soLetras(f.foto).replace("..", ""),
    grande: pastaDoEstilo(estilo) + soLetras(f.foto).replace("..", ""),
    w: Number(f.w) || 4,
    h: Number(f.h) || 5,
    nome: estilo.nome
  })));
}

function desenharGaleria() {
  const estilos = PORTEFOLIO.estilos.filter((e) => estiloAtual === "todos" || e.id === estiloAtual);

  fotosAtuais = fotosDosEstilos(estilos);

  const estilo = estilos.length === 1 ? estilos[0] : null;
  $("estiloTexto").innerHTML = estilo
    ? texto(estilo.texto)
    : "Some of my work. Choose a style to see only that one.";

  $("galeria").innerHTML = fotosAtuais.map((f, i) => `
    <button type="button" data-foto="${i}">
      <img src="${f.mini}" alt="${limpo((f.nome))} ${i + 1}" width="${f.w}" height="${f.h}" loading="lazy" decoding="async">
    </button>`).join("");

  revelar();
}

function escolherEstilo(id) {
  estiloAtual = id;
  desenharFiltros();
  desenharGaleria();
}


// ---------- 6. Sobre mim: faixa de fotos ao calhas ----------

const FAIXA_FOTOS = 16;       //quantas fotos entram na faixa;
const FAIXA_VELOCIDADE = 40;  //píxeis por segundo;

function baralhar(lista) { //mistura a lista ao calhas (Fisher-Yates), assim cada visita mostra outras fotos;
  for (let i = lista.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [lista[i], lista[j]] = [lista[j], lista[i]];
  }
  return lista;
}

function desenharFaixa() {
  fotosFaixa = baralhar(fotosDosEstilos(PORTEFOLIO.estilos)).slice(0, FAIXA_FOTOS);
  const fotos = fotosFaixa.map((f, i) => `
    <button type="button" data-foto="${i}">
      <img src="${f.mini}" alt="${limpo((f.nome))}" width="${f.w}" height="${f.h}" decoding="async">
    </button>`).join("");
  //as fotos vão duas vezes seguidas: quando a primeira volta acaba, a segunda está no mesmo sítio e o salto não se vê;
  $("faixaTrilho").innerHTML = fotos + fotos.replace(/<button /g, '<button tabindex="-1" aria-hidden="true" ');
}

function ligarFaixa() {
  const faixa = $("faixaFotos");
  const trilho = $("faixaTrilho");
  let posicao = 0;
  let antes = 0;
  let parada = false;  //pára com o rato ou o dedo em cima, para dar para ver bem a foto;
  let visivel = false; //só anda quando está no ecrã, assim não gasta bateria escondida;

  if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
    faixa.classList.add("manual"); //quem pediu menos movimento passa as fotos com o scroll;
    return;
  }

  function andar(agora) {
    const passou = antes ? Math.min(agora - antes, 50) : 0; //no máximo 50ms, senão ao voltar ao separador dava um salto;
    antes = agora;
    if (!parada) {
      posicao -= FAIXA_VELOCIDADE * passou / 1000;
      const metade = trilho.scrollWidth / 2;
      if (-posicao >= metade) posicao += metade; //chegou ao fim da primeira volta e recomeça sem se notar;
      trilho.style.transform = `translateX(${posicao}px)`;
    }
    if (visivel) requestAnimationFrame(andar);
  }

  new IntersectionObserver((entradas) => {
    visivel = entradas[0].isIntersecting;
    antes = 0;
    if (visivel) requestAnimationFrame(andar);
  }).observe(faixa);

  faixa.addEventListener("pointerenter", () => parada = true);
  faixa.addEventListener("pointerleave", () => parada = false);
}


// ---------- 7. Página do estúdio ----------

function desenharEstudio() {
  const e = SITE.estudio;
  $("bwNome").textContent = e.nome;
  $("bwCidade").textContent = `${e.cidade}, Portugal`;
  //o texto do estúdio vem do site.json; enquanto estiver vazio fica uma frase geral;
  $("bwTexto").innerHTML = (e.texto && e.texto.length)
    ? paragrafos(e.texto)
    : `<p>I tattoo at ${limpo(e.nome)}, in ${limpo(e.cidade)}.</p>`;
  $("bwMorada").textContent = e.morada;
  $("bwMarcacao").textContent = e.marcacao;
  $("bwInstagram").textContent = "@" + SITE.instagram;
  $("bwMapa").href = linkMapa();

  //as fotos estão em imagens/estudio/ e aparecem todas na grelha de baixo;
  fotosEstudio = (e.fotos || []).map((f) => ({
    grande: "imagens/estudio/" + soLetras(f.foto).replace("..", ""),
    w: Number(f.w) || 4,
    h: Number(f.h) || 5,
    nome: e.nome
  }));
  $("bwGaleria").hidden = fotosEstudio.length === 0; //enquanto não há fotos esta parte fica escondida;
  $("bwFotos").innerHTML = fotosEstudio.map((f, i) => `
    <button type="button" data-foto="${i}">
      <img src="${f.grande}" alt="${limpo(f.nome)}" width="${f.w}" height="${f.h}" loading="lazy" decoding="async">
    </button>`).join("");
}


// ---------- 8. Mensagem já escrita para o Instagram ----------

//o Instagram não deixa abrir a conversa com o texto já escrito (o WhatsApp deixa), por isso o site copia a mensagem
//e a pessoa só tem de a colar na conversa, como no site do Lang Space;
const MENSAGEM_MARCAR = "Hi Leonor! I'd like to book a tattoo.\nIdea: \nPlacement: \nSize: ";

function copiar(texto) { //copia o texto; se o browser não deixar, usa o método antigo;
  const metodoAntigo = () => {
    const caixa = document.createElement("textarea");
    caixa.value = texto;
    document.body.appendChild(caixa);
    caixa.select();
    try { document.execCommand("copy"); } catch (e) { }
    caixa.remove();
  };
  try { navigator.clipboard.writeText(texto).catch(metodoAntigo); }
  catch (e) { metodoAntigo(); }
}

let tempoAviso;
function mostrarAviso() { //o aviso "Message copied" fica 4 segundos no ecrã;
  $("avisoCopia").hidden = false;
  clearTimeout(tempoAviso);
  tempoAviso = setTimeout(() => $("avisoCopia").hidden = true, 4000);
}


// ---------- 9. Foto em grande ----------

function mostrarFoto(i) {
  fotoAberta = (i + listaAberta.length) % listaAberta.length; //depois da última volta à primeira;
  const f = listaAberta[fotoAberta];
  $("fotoGrandeImg").src = f.grande;
  $("fotoGrandeImg").alt = `${f.nome} ${fotoAberta + 1}`;
  $("fotoContador").textContent = `${fotoAberta + 1} / ${listaAberta.length}`;

  //a seguinte já fica a carregar, assim aparece logo quando se carrega na seta;
  new Image().src = listaAberta[(fotoAberta + 1) % listaAberta.length].grande;
}

function abrirFoto(lista, i) {
  listaAberta = lista;
  mostrarFoto(i);
  $("fotoGrande").showModal();
}


// ---------- 10. Loja ----------

function desenharProjetos() {
  const html = PROJETOS.projetos.map((p) => {
    const foto = linkSeguro(p.foto);
    const imagem = foto
      ? `<img src="${limpo(foto)}" alt="${limpo((p.nome))}" loading="lazy">`
      : `<img class="sem-foto" src="imagens/simbolo.svg" alt="" width="116" height="95">`;
    const preco = Number(p.preco) > 0 ? euro(Number(p.preco)) : "Price on request";

    return `
      <article class="projeto">
        <div class="projeto-foto">${imagem}</div>
        <h3>${texto(p.nome)}</h3>
        <p>${texto(p.texto)}</p>
        <p class="preco">${preco}</p>
        <a class="botao linha" href="${linkMensagem()}" data-mensagem="Hi Leonor! I'm interested in the ${limpo(p.nome)} from your website." target="_blank" rel="noopener noreferrer">I want this one</a>
      </article>`;
  });
  $("projetos").innerHTML = html.join("");
  $("projetosInicio").innerHTML = html.slice(0, 3).join(""); //no início só aparecem os três primeiros;
}


// ---------- 11. Páginas ----------

function abrirMenu(aberto) {
  $("barra").classList.toggle("aberta", aberto);
  $("hamburguer").setAttribute("aria-expanded", aberto);
}

function ir(destino) {
  if (!PAGINAS.includes(destino)) destino = "inicio";
  pagina = destino;

  PAGINAS.forEach((p) => {
    $(p).hidden = p !== destino;
    $(p).classList.remove("entrar");
  });
  void $(destino).offsetWidth; //obriga o browser a reparar que a classe saiu, senão a animação não voltava a correr;
  $(destino).classList.add("entrar");

  //a página aberta fica marcada a dourado na barra; a do Blackwoods marca "The studio", porque se chega lá pelo mapa;
  const naBarra = destino === "blackwoods" ? "estudio" : destino;
  document.querySelectorAll(".links a").forEach((a) => {
    a.classList.toggle("atual", a.dataset.ir === naBarra);
  });
  abrirMenu(false);

  document.body.dataset.pagina = destino; //o CSS usa isto para a mandala do fundo ficar mais forte no início;
  if (destino === "estudio") desenharMapa(SITE.estudio); //com a página escondida o mapa não tinha tamanho;

  window.scrollTo({ top: 0, behavior: "instant" }); //a página nova começa sempre em cima;

  revelar();
}

function navegar(destino) { //muda de página e guarda no histórico, assim o botão de voltar atrás funciona;
  if (location.hash !== "#" + destino) history.pushState(null, "", "#" + destino);
  ir(destino);
}

function paginaDoLink() { //o nome da página vem a seguir ao # do link (ex.: site.pt/#loja);
  return location.hash.slice(1) || "inicio";
}


// ---------- 12. Animação ao fazer scroll ----------

const semAnimacoes = matchMedia("(prefers-reduced-motion: reduce)").matches;

const observador = ("IntersectionObserver" in window && !semAnimacoes)
  ? new IntersectionObserver((entradas) => {
      entradas.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add("visivel");
        observador.unobserve(e.target);
        setTimeout(() => e.target.classList.remove("revelar", "visivel"), 900); //no fim tira as classes, para o hover voltar a funcionar normal;
      });
    }, { threshold: 0.12 })
  : null;

function revelar() { //os cartões e as fotos novas aparecem a subir quando entram no ecrã;
  if (!observador) return;
  document.querySelectorAll(".slider, .ultimos button, .galeria button, .projeto, .quem-foto")
    .forEach((el) => {
      if (el.dataset.visto || el.closest("[hidden]")) return; //nas páginas escondidas espera-se pela vez delas;
      el.dataset.visto = "1";
      el.classList.add("revelar");
      observador.observe(el);
    });
}


// ---------- 13. Eventos ----------

function ligarEventos() {
  //todos os links de mudar de página têm data-ir, por isso basta um só ouvinte para todos;
  document.addEventListener("click", (e) => {
    const link = e.target.closest("[data-ir]");
    if (!link) return;
    e.preventDefault();
    link.blur(); //tira o contorno do link carregado, senão ficava uma caixa dourada à volta do link na barra;
    if (link.dataset.estilo) escolherEstilo(link.dataset.estilo); //as fotos do início abrem o portefólio já no estilo certo;
    navegar(link.dataset.ir);
  });
  window.addEventListener("popstate", () => ir(paginaDoLink()));

  //antes de abrir o Instagram copia a mensagem (a de marcar ou a do produto da loja);
  document.addEventListener("click", (e) => {
    const link = e.target.closest("[data-marcar], [data-mensagem]");
    if (!link) return;
    copiar(link.dataset.mensagem || MENSAGEM_MARCAR);
    mostrarAviso();
  });


  $("hamburguer").addEventListener("click", () => abrirMenu(!$("barra").classList.contains("aberta")));

  $("filtros").addEventListener("click", (e) => {
    const botao = e.target.closest("[data-filtro]");
    if (botao) escolherEstilo(botao.dataset.filtro);
  });
  $("galeria").addEventListener("click", (e) => {
    const botao = e.target.closest("[data-foto]");
    if (botao) abrirFoto(fotosAtuais, Number(botao.dataset.foto));
  });
  $("ultimos").addEventListener("click", (e) => {
    const botao = e.target.closest("[data-foto]");
    if (botao) abrirFoto(fotosInicio, Number(botao.dataset.foto));
  });
  $("bwFotos").addEventListener("click", (e) => {
    const botao = e.target.closest("[data-foto]");
    if (botao) abrirFoto(fotosEstudio, Number(botao.dataset.foto));
  });
  $("faixaFotos").addEventListener("click", (e) => {
    const botao = e.target.closest("[data-foto]");
    if (botao) abrirFoto(fotosFaixa, Number(botao.dataset.foto));
  });

  //foto em grande: setas, teclado e deslizar o dedo;
  $("fotoAntes").addEventListener("click", () => mostrarFoto(fotoAberta - 1));
  $("fotoDepois").addEventListener("click", () => mostrarFoto(fotoAberta + 1));
  $("fecharFoto").addEventListener("click", () => $("fotoGrande").close());
  $("fotoGrande").addEventListener("click", (e) => {
    if (e.target === $("fotoGrande")) $("fotoGrande").close(); //carregar fora da foto também fecha;
  });
  document.addEventListener("keydown", (e) => {
    if (!$("fotoGrande").open) return;
    if (e.key === "ArrowLeft") mostrarFoto(fotoAberta - 1);
    if (e.key === "ArrowRight") mostrarFoto(fotoAberta + 1);
  });
  let inicioToque = null;
  $("fotoGrande").addEventListener("pointerdown", (e) => inicioToque = e.clientX);
  $("fotoGrande").addEventListener("pointerup", (e) => {
    if (inicioToque === null) return;
    const andou = e.clientX - inicioToque;
    if (Math.abs(andou) > 50) mostrarFoto(fotoAberta + (andou < 0 ? 1 : -1)); //para a esquerda é a seguinte, como no Instagram;
    inicioToque = null;
  });

  //quando a janela muda de tamanho o mapa é desenhado outra vez, mas só quando a pessoa pára de mexer;
  let espera;
  window.addEventListener("resize", () => {
    clearTimeout(espera);
    espera = setTimeout(() => desenharMapa(SITE.estudio), 200);
  });
}


// ---------- 14. Arranque ----------

async function carregarConteudo() { //lê os 3 ficheiros ao mesmo tempo, assim demora o tempo do mais lento e não a soma;
  const ler = (nome) => fetch(`conteudo/${nome}.json`, { cache: "no-cache" }).then((r) => r.json());
  [SITE, PORTEFOLIO, PROJETOS] = await Promise.all(["site", "portefolio", "projetos"].map(ler));
}

async function iniciar() {
  try {
    await carregarConteudo();
  } catch (e) {
    document.body.insertAdjacentHTML("afterbegin",
      `<p style="padding:1rem;background:#AE9F1D;color:#1F2123">Não foi possível carregar o conteúdo. Abre o site com o Live Server (botão Go Live).</p>`);
    return;
  }

  escreverTextos();
  desenharUltimos();
  desenharFaixa();
  desenharFiltros();
  desenharProjetos();
  desenharEstudio();
  ligarEventos();
  ligarMapa();
  ligarSlider();
  ligarFaixa();
  ir(paginaDoLink());
  document.body.classList.remove("a-carregar");

  //quando as letras acabam de carregar o mapa é refeito, senão os nomes ficavam com a letra do sistema;
  if (document.fonts) document.fonts.ready.then(() => desenharMapa(SITE.estudio));
}

iniciar();
