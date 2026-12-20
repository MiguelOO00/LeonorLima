// =========================================================
// MANDALA DE PONTOS NO INÍCIO (opcional)
// É desenhada ponto a ponto, do centro para fora, como a máquina a picar no dotwork.
// Depois de acabada fica a rodar muito devagar (a rotação está no estilos.css).
// Para tirar: apaga a linha <script src="mandala.js"></script> no index.html.
// =========================================================


// ---------- 1. Definições (podes mudar à vontade) ----------

const MANDALA_DURACAO = 2600;  //milissegundos para a desenhar toda;
const MANDALA_SEMENTE = 21;    //muda o número e os pontos do sombreado ficam noutros sítios;


// ---------- 2. Os pontos da mandala ----------

//cada ponto é [distância ao centro, ângulo, raio do ponto], com a distância de 0 a 1;
function pontosDaMandala() {
  let s = MANDALA_SEMENTE;
  const ao = () => { //números ao calhas mas sempre os mesmos, assim a mandala é sempre igual;
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
  const pontos = [];
  const volta = Math.PI * 2;

  //uma fila de pontos à volta, a uma distância fixa;
  const circulo = (d, quantos, raio) => {
    for (let i = 0; i < quantos; i++) pontos.push([d, (i / quantos) * volta, raio]);
  };

  //pétalas: contorno em pontos e sombreado mais cheio junto à base, como nas mandalas dela;
  const petalas = (quantas, de, ate, largura, rodar, sombra) => {
    for (let p = 0; p < quantas; p++) {
      const meio = (p / quantas) * volta + rodar;
      for (let t = 0; t <= 1; t += 0.025) {
        const d = de + (ate - de) * t;
        const abre = Math.sin(Math.PI * Math.pow(t, 0.8)) * largura / (d * 6 + 0.2); //a pétala abre a meio e fecha na ponta;
        pontos.push([d, meio - abre, 1.1], [d, meio + abre, 1.1]);
      }
      for (let k = 0; k < sombra; k++) {
        const t = Math.pow(ao(), 1.8); //mais pontos perto da base, menos na ponta;
        const d = de + (ate - de) * t;
        const abre = Math.sin(Math.PI * Math.pow(t, 0.8)) * largura / (d * 6 + 0.2);
        pontos.push([d, meio + (ao() * 2 - 1) * abre * 0.85, 0.5 + ao() * 0.6]);
      }
    }
  };

  pontos.push([0, 0, 3]);
  circulo(0.03, 8, 1.4);
  petalas(8, 0.05, 0.22, 0.5, 0, 70);
  circulo(0.245, 72, 1);
  petalas(16, 0.27, 0.5, 0.75, Math.PI / 16, 55);
  circulo(0.525, 120, 1);
  circulo(0.55, 140, 0.7);

  //arcos pequenos (como escamas) entre as pétalas e os pontos de fora;
  for (let i = 0; i < 32; i++) {
    const meio = (i / 32) * volta;
    for (let t = 0; t <= 1; t += 0.08) {
      const a = meio + (t - 0.5) * (volta / 32) * 0.9;
      pontos.push([0.58 + Math.sin(Math.PI * t) * 0.06, a, 1]);
    }
  }

  //os três pontos do branding, à volta de tudo;
  for (let i = 0; i < 40; i++) {
    const a = (i / 40) * volta;
    pontos.push([0.72, a - 0.025, 2], [0.72, a + 0.025, 2], [0.755, a, 2]);
  }

  //raios com um ponto na ponta, como as linhas do símbolo;
  for (let i = 0; i < 64; i++) {
    const a = (i / 64) * volta + volta / 128;
    const fim = i % 2 ? 0.86 : 0.95;
    for (let d = 0.8; d < fim; d += 0.012) pontos.push([d, a, 0.8]);
    pontos.push([fim + 0.012, a, 1.8]);
  }

  //do centro para fora, com um bocadinho de desordem para parecer feito à mão;
  return pontos.sort((p, q) => (p[0] + ao() * 0.03) - (q[0] + ao() * 0.03));
}


// ---------- 3. Desenho ----------

function iniciarMandala() {
  const tela = document.getElementById("mandala");
  if (!tela) return;
  const ctx = tela.getContext("2d");
  const ouro = getComputedStyle(document.documentElement).getPropertyValue("--ouro").trim();
  const pontos = pontosDaMandala();
  let feitos = 0;
  let inicio = 0;

  function ajustar() { //acerta o canvas ao tamanho e à nitidez do ecrã;
    const escala = Math.min(window.devicePixelRatio || 1, 2);
    tela.width = Math.round(tela.clientWidth * escala);
    tela.height = Math.round(tela.clientHeight * escala);
    ctx.setTransform(escala, 0, 0, escala, 0, 0);
    ctx.fillStyle = ouro;
  }

  function desenharAte(fim) { //desenha os pontos que faltam até ao número fim;
    const lado = tela.clientWidth;
    const meio = lado / 2;
    const raio = lado * 0.49;
    const tamanho = Math.max(lado / 760, 0.7); //num ecrã pequeno os pontos encolhem com a mandala;
    for (; feitos < fim; feitos++) {
      const [d, a, r] = pontos[feitos];
      ctx.beginPath();
      ctx.arc(meio + Math.cos(a) * d * raio, meio + Math.sin(a) * d * raio, r * tamanho, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function passo(agora) {
    if (!inicio) inicio = agora;
    const t = Math.min((agora - inicio) / MANDALA_DURACAO, 1);
    const suave = 1 - Math.pow(1 - t, 2); //começa depressa e abranda no fim, como quem acaba os pormenores;
    desenharAte(Math.floor(suave * pontos.length));
    if (t < 1) requestAnimationFrame(passo);
    else tela.classList.add("pronta"); //só começa a rodar quando está acabada;
  }

  ajustar();
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
    desenharAte(pontos.length);
  } else {
    requestAnimationFrame(passo);
  }

  //se a janela mudar de tamanho desenha tudo de uma vez, já não precisa da animação;
  let espera;
  window.addEventListener("resize", () => {
    clearTimeout(espera);
    espera = setTimeout(() => {
      if (tela.clientWidth * Math.min(window.devicePixelRatio || 1, 2) === tela.width) return; //no telemóvel a barra do browser muda a altura mas não a largura;
      feitos = 0;
      ajustar();
      desenharAte(pontos.length);
    }, 200);
  });
}

iniciarMandala();
