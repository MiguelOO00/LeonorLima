// =========================================================
// MAPA DO ESTÚDIO
// Portugal desenhado em pontinhos (como o dotwork), deitado em 3D,
// e o castelo de Guimarães a levantar-se no sítio do estúdio.
// O contorno é o verdadeiro (Natural Earth, domínio público), simplificado.
// =========================================================


// ---------- 1. Definições (podes mudar à vontade) ----------

const JANELA = { oeste: -10.1, este: -6.2, sul: 39.7, norte: 43.7 }; //parte do mapa que é desenhada (à volta de Guimarães);
const ESCALA = 0.7;         //píxeis por grau = altura da cena x ESCALA; mais alto é mais perto;
const ALVO_Y = 0.62;        //o estúdio fica a 62% da altura da cena, para o castelo caber por cima;
const PASSO_PONTOS = 6;     //distância entre os pontinhos de Portugal;

//cidades que aparecem no mapa, só para dar a ideia de onde é (Braga e Viana ficavam tapadas pelo castelo);
const CIDADES = [
  ["Porto", 41.158, -8.629],
  ["Vila Real", 41.301, -7.744],
  ["Bragança", 41.806, -6.757],
  ["Aveiro", 40.641, -8.654],
  ["Viseu", 40.661, -7.910],
  ["Coimbra", 40.203, -8.410],
  ["Ourense", 42.336, -7.864],
  ["Vigo", 42.240, -8.720]
];


// ---------- 2. Contornos (longitude, latitude) ----------

const PORTUGAL = [
  [-7.414, 37.193], [-7.4, 37.178], [-7.407, 37.164], [-7.447, 37.18], [-7.511, 37.171], [-7.821, 36.999], [-7.951, 37.014], [-7.958, 37.002],
  [-7.99, 37.014], [-7.976, 36.987], [-8.033, 37.038], [-8.105, 37.07], [-8.177, 37.088], [-8.293, 37.078], [-8.365, 37.099], [-8.44, 37.083],
  [-8.581, 37.124], [-8.642, 37.117], [-8.685, 37.083], [-8.746, 37.083], [-8.836, 37.056], [-8.858, 37.041], [-8.879, 37.048], [-8.944, 37.007],
  [-8.984, 37.026], [-8.998, 37.021], [-8.98, 37.07], [-8.912, 37.17], [-8.923, 37.2], [-8.883, 37.232], [-8.869, 37.276], [-8.883, 37.31],
  [-8.84, 37.36], [-8.815, 37.418], [-8.797, 37.49], [-8.797, 37.536], [-8.8, 37.56], [-8.825, 37.588], [-8.825, 37.6], [-8.8, 37.698],
  [-8.757, 37.706], [-8.753, 37.73], [-8.807, 37.723], [-8.818, 37.74], [-8.797, 37.845], [-8.804, 37.902], [-8.822, 37.928], [-8.894, 37.953],
  [-8.869, 37.973], [-8.815, 38.063], [-8.775, 38.188], [-8.797, 38.36], [-8.822, 38.399], [-8.879, 38.449], [-8.944, 38.482], [-8.926, 38.493],
  [-8.905, 38.487], [-8.869, 38.461], [-8.8, 38.439], [-8.8, 38.426], [-8.757, 38.428], [-8.656, 38.406], [-8.606, 38.419], [-8.663, 38.424],
  [-8.746, 38.46], [-8.753, 38.488], [-8.735, 38.522], [-8.761, 38.537], [-8.757, 38.563], [-8.775, 38.566], [-8.793, 38.534], [-8.811, 38.529],
  [-8.779, 38.505], [-8.779, 38.488], [-8.789, 38.482], [-8.833, 38.487], [-8.905, 38.512], [-8.955, 38.505], [-8.998, 38.465], [-8.991, 38.46],
  [-9.049, 38.441], [-9.146, 38.431], [-9.2, 38.412], [-9.232, 38.419], [-9.232, 38.438], [-9.189, 38.473], [-9.185, 38.551], [-9.254, 38.666],
  [-9.146, 38.681], [-9.106, 38.659], [-9.113, 38.679], [-9.052, 38.694], [-9.038, 38.715], [-8.944, 38.775], [-8.966, 38.814], [-8.962, 38.851],
  [-8.987, 38.85], [-9.013, 38.914], [-8.944, 39.015], [-8.908, 39.037], [-8.825, 39.049], [-8.764, 39.098], [-8.836, 39.057], [-8.937, 39.04],
  [-9.099, 38.829], [-9.106, 38.814], [-9.099, 38.738], [-9.113, 38.715], [-9.221, 38.694], [-9.286, 38.699], [-9.322, 38.671], [-9.405, 38.704],
  [-9.491, 38.708], [-9.484, 38.745], [-9.499, 38.809], [-9.455, 38.85], [-9.423, 38.931], [-9.437, 39.029], [-9.423, 39.079], [-9.351, 39.198],
  [-9.34, 39.267], [-9.365, 39.336], [-9.409, 39.375], [-9.355, 39.368], [-9.261, 39.419], [-9.239, 39.42], [-9.218, 39.407], [-9.207, 39.415],
  [-9.229, 39.441], [-9.214, 39.461], [-9.182, 39.493], [-9.135, 39.517], [-9.092, 39.579], [-9.092, 39.616], [-9.07, 39.68], [-8.869, 40.125],
  [-8.854, 40.14], [-8.825, 40.119], [-8.786, 40.119], [-8.815, 40.146], [-8.897, 40.165], [-8.908, 40.179], [-8.908, 40.201], [-8.865, 40.275],
  [-8.786, 40.537], [-8.764, 40.582], [-8.753, 40.641], [-8.746, 40.646], [-8.746, 40.619], [-8.71, 40.653], [-8.689, 40.646], [-8.696, 40.673],
  [-8.685, 40.678], [-8.671, 40.667], [-8.642, 40.694], [-8.667, 40.714], [-8.663, 40.724], [-8.602, 40.736], [-8.573, 40.756], [-8.645, 40.739],
  [-8.667, 40.748], [-8.685, 40.783], [-8.645, 40.824], [-8.656, 40.846], [-8.663, 40.815], [-8.671, 40.812], [-8.674, 40.825], [-8.689, 40.803],
  [-8.714, 40.709], [-8.75, 40.653], [-8.656, 40.994], [-8.667, 41.133], [-8.649, 41.153], [-8.685, 41.16], [-8.735, 41.249], [-8.732, 41.263],
  [-8.746, 41.298], [-8.743, 41.328], [-8.757, 41.34], [-8.782, 41.394], [-8.786, 41.435], [-8.775, 41.469], [-8.829, 41.648], [-8.829, 41.671],
  [-8.825, 41.683], [-8.743, 41.697], [-8.696, 41.722], [-8.807, 41.697], [-8.861, 41.705], [-8.879, 41.737], [-8.876, 41.85], [-8.764, 41.931],
  [-8.75, 41.968], [-8.671, 42.001], [-8.645, 42.041], [-8.627, 42.051], [-8.573, 42.055], [-8.501, 42.083], [-8.347, 42.102], [-8.296, 42.131],
  [-8.253, 42.137], [-8.221, 42.154], [-8.203, 42.129], [-8.203, 42.07], [-8.192, 42.061], [-8.138, 42.073], [-8.102, 42.056], [-8.095, 42.041],
  [-8.109, 42.011], [-8.152, 41.987], [-8.221, 41.923], [-8.231, 41.886], [-8.221, 41.869], [-8.177, 41.85], [-8.181, 41.811], [-8.095, 41.806],
  [-8.048, 41.816], [-7.994, 41.864], [-7.943, 41.867], [-7.925, 41.908], [-7.907, 41.914], [-7.897, 41.859], [-7.864, 41.859], [-7.839, 41.879],
  [-7.72, 41.899], [-7.663, 41.876], [-7.609, 41.874], [-7.623, 41.832], [-7.605, 41.825], [-7.547, 41.832], [-7.508, 41.865], [-7.468, 41.852],
  [-7.443, 41.806], [-7.393, 41.842], [-7.321, 41.845], [-7.22, 41.879], [-7.198, 41.901], [-7.198, 41.963], [-7.159, 41.985], [-7.144, 41.987],
  [-7.051, 41.941], [-6.993, 41.967], [-6.946, 41.943], [-6.856, 41.943], [-6.831, 41.953], [-6.824, 41.984], [-6.795, 41.98], [-6.759, 41.938],
  [-6.727, 41.931], [-6.622, 41.941], [-6.608, 41.962], [-6.572, 41.943], [-6.575, 41.882], [-6.525, 41.867], [-6.565, 41.757], [-6.579, 41.74],
  [-6.543, 41.659], [-6.503, 41.653], [-6.46, 41.676], [-6.367, 41.663], [-6.273, 41.629], [-6.205, 41.57], [-6.28, 41.497], [-6.287, 41.487],
  [-6.284, 41.465], [-6.32, 41.411], [-6.377, 41.398], [-6.377, 41.377], [-6.399, 41.377], [-6.431, 41.339], [-6.496, 41.295], [-6.565, 41.271],
  [-6.647, 41.268], [-6.701, 41.202], [-6.755, 41.16], [-6.755, 41.128], [-6.766, 41.109], [-6.817, 41.055], [-6.907, 41.057], [-6.928, 41.048],
  [-6.943, 41.016], [-6.932, 40.992], [-6.885, 40.949], [-6.856, 40.888], [-6.82, 40.871], [-6.817, 40.857], [-6.82, 40.844], [-6.838, 40.84],
  [-6.838, 40.743], [-6.813, 40.648], [-6.845, 40.597], [-6.849, 40.565], [-6.817, 40.531], [-6.813, 40.515], [-6.856, 40.442], [-6.853, 40.41],
  [-6.795, 40.356], [-6.82, 40.325], [-6.871, 40.295], [-6.878, 40.265], [-6.953, 40.253], [-7.015, 40.226], [-7.043, 40.182], [-7.029, 40.133],
  [-7.015, 40.119], [-6.957, 40.103], [-6.881, 40.01], [-6.903, 39.976], [-6.91, 39.932], [-6.925, 39.919], [-6.928, 39.861], [-6.953, 39.832],
  [-6.986, 39.821], [-7, 39.802], [-6.993, 39.775], [-7.015, 39.74], [-7.011, 39.716], [-7.022, 39.694], [-7.184, 39.675], [-7.213, 39.675],
  [-7.234, 39.687], [-7.342, 39.672], [-7.558, 39.68], [-7.515, 39.594], [-7.468, 39.55], [-7.418, 39.523], [-7.4, 39.493], [-7.321, 39.468],
  [-7.313, 39.458], [-7.317, 39.414], [-7.331, 39.385], [-7.328, 39.341], [-7.252, 39.27], [-7.267, 39.231], [-7.259, 39.211], [-7.245, 39.196],
  [-7.169, 39.17], [-7.155, 39.152], [-7.169, 39.122], [-7.159, 39.105], [-7.126, 39.098], [-7.065, 39.115], [-7.015, 39.096], [-6.986, 39.067],
  [-6.979, 39.047], [-6.986, 39.03], [-6.975, 39.024], [-6.979, 39.003], [-7.022, 38.943], [-7.065, 38.905], [-7.051, 38.885], [-7.058, 38.855],
  [-7.09, 38.833], [-7.151, 38.819], [-7.18, 38.791], [-7.274, 38.733], [-7.292, 38.679], [-7.292, 38.639], [-7.27, 38.618], [-7.317, 38.556],
  [-7.346, 38.493], [-7.335, 38.47], [-7.36, 38.446], [-7.317, 38.424], [-7.191, 38.287], [-7.166, 38.272], [-7.126, 38.191], [-7.105, 38.174],
  [-7.061, 38.178], [-7.025, 38.2], [-6.993, 38.205], [-6.964, 38.206], [-6.946, 38.196], [-7.025, 38.022], [-7.051, 38.021], [-7.123, 38.041],
  [-7.159, 37.997], [-7.184, 37.988], [-7.223, 37.994], [-7.274, 37.977], [-7.274, 37.931], [-7.306, 37.85], [-7.335, 37.811], [-7.443, 37.73],
  [-7.472, 37.637], [-7.515, 37.602], [-7.511, 37.59], [-7.529, 37.556], [-7.522, 37.556], [-7.508, 37.517], [-7.475, 37.494], [-7.468, 37.475],
  [-7.429, 37.274], [-7.436, 37.259]
];

//só a parte de Espanha que entra no desenho;
const ESPANHA = [
  [-7.17, 38.8], [-7.058, 38.855], [-7.051, 38.885], [-7.065, 38.905], [-6.975, 39.013], [-6.986, 39.067], [-7.04, 39.11], [-7.159, 39.105],
  [-7.169, 39.122], [-7.155, 39.152], [-7.169, 39.17], [-7.259, 39.211], [-7.252, 39.27], [-7.328, 39.341], [-7.313, 39.458], [-7.4, 39.493],
  [-7.418, 39.523], [-7.468, 39.55], [-7.515, 39.594], [-7.558, 39.68], [-7.342, 39.672], [-7.234, 39.687], [-7.184, 39.675], [-7.022, 39.694],
  [-6.993, 39.775], [-7, 39.802], [-6.928, 39.861], [-6.925, 39.919], [-6.881, 40.01], [-6.957, 40.103], [-7.029, 40.133], [-7.043, 40.182],
  [-7.015, 40.226], [-6.878, 40.265], [-6.871, 40.295], [-6.795, 40.356], [-6.853, 40.41], [-6.856, 40.442], [-6.813, 40.515], [-6.849, 40.565],
  [-6.813, 40.648], [-6.838, 40.743], [-6.838, 40.84], [-6.817, 40.857], [-6.856, 40.888], [-6.885, 40.949], [-6.943, 41.016], [-6.928, 41.048],
  [-6.907, 41.057], [-6.817, 41.055], [-6.766, 41.109], [-6.755, 41.16], [-6.647, 41.268], [-6.565, 41.271], [-6.496, 41.295], [-6.399, 41.377],
  [-6.377, 41.377], [-6.377, 41.398], [-6.32, 41.411], [-6.284, 41.465], [-6.28, 41.497], [-6.205, 41.57], [-6.273, 41.629], [-6.367, 41.663],
  [-6.46, 41.676], [-6.503, 41.653], [-6.543, 41.659], [-6.579, 41.74], [-6.525, 41.867], [-6.575, 41.882], [-6.572, 41.943], [-6.608, 41.962],
  [-6.622, 41.941], [-6.727, 41.931], [-6.759, 41.938], [-6.795, 41.98], [-6.824, 41.984], [-6.831, 41.953], [-6.856, 41.943], [-6.946, 41.943],
  [-6.993, 41.967], [-7.051, 41.941], [-7.159, 41.985], [-7.198, 41.963], [-7.198, 41.901], [-7.22, 41.879], [-7.321, 41.845], [-7.393, 41.842],
  [-7.443, 41.806], [-7.483, 41.857], [-7.515, 41.865], [-7.547, 41.832], [-7.605, 41.825], [-7.623, 41.832], [-7.609, 41.874], [-7.663, 41.876],
  [-7.72, 41.899], [-7.897, 41.859], [-7.907, 41.914], [-7.925, 41.908], [-7.943, 41.867], [-7.994, 41.864], [-8.048, 41.816], [-8.181, 41.811],
  [-8.177, 41.85], [-8.221, 41.869], [-8.231, 41.904], [-8.181, 41.965], [-8.109, 42.011], [-8.095, 42.041], [-8.138, 42.073], [-8.203, 42.07],
  [-8.203, 42.129], [-8.221, 42.154], [-8.347, 42.102], [-8.627, 42.051], [-8.671, 42.001], [-8.879, 41.892], [-8.894, 42.119], [-8.825, 42.131],
  [-8.818, 42.139], [-8.847, 42.161], [-8.815, 42.174], [-8.807, 42.198], [-8.62, 42.31], [-8.627, 42.348], [-8.674, 42.299], [-8.786, 42.261],
  [-8.869, 42.257], [-8.854, 42.304], [-8.825, 42.296], [-8.829, 42.342], [-8.771, 42.343], [-8.656, 42.441], [-8.811, 42.401], [-8.869, 42.414],
  [-8.887, 42.456], [-8.944, 42.47], [-8.879, 42.497], [-8.861, 42.485], [-8.876, 42.47], [-8.825, 42.462], [-8.825, 42.495], [-8.811, 42.502],
  [-8.822, 42.57], [-8.775, 42.605], [-8.732, 42.688], [-8.786, 42.641], [-8.84, 42.683], [-8.858, 42.649], [-8.847, 42.641], [-8.869, 42.617],
  [-8.894, 42.62], [-8.89, 42.63], [-8.937, 42.607], [-8.923, 42.593], [-8.969, 42.58], [-8.98, 42.551], [-9.013, 42.531], [-9.034, 42.578],
  [-9.07, 42.597], [-9.031, 42.708], [-8.897, 42.792], [-8.887, 42.831], [-8.908, 42.84], [-8.912, 42.816], [-8.951, 42.796], [-9.049, 42.794],
  [-9.045, 42.777], [-9.099, 42.757], [-9.135, 42.813], [-9.099, 42.833], [-9.142, 42.857], [-9.149, 42.884], [-9.135, 42.917], [-9.196, 42.95],
  [-9.196, 42.926], [-9.225, 42.939], [-9.268, 42.892], [-9.293, 42.923], [-9.25, 43.017], [-9.279, 43.054], [-9.257, 43.061], [-9.218, 43.115],
  [-9.189, 43.101], [-9.142, 43.135], [-9.106, 43.14], [-9.207, 43.139], [-9.218, 43.156], [-9.171, 43.189], [-9.052, 43.196], [-9.013, 43.238],
  [-8.987, 43.226], [-8.933, 43.235], [-8.915, 43.245], [-8.937, 43.243], [-8.987, 43.284], [-8.84, 43.34], [-8.692, 43.294], [-8.591, 43.324],
  [-8.559, 43.313], [-8.444, 43.375], [-8.39, 43.385], [-8.354, 43.348], [-8.332, 43.405], [-8.267, 43.385], [-8.21, 43.313], [-8.21, 43.39],
  [-8.174, 43.416], [-8.246, 43.422], [-8.303, 43.451], [-8.167, 43.485], [-8.257, 43.478], [-8.242, 43.485], [-8.257, 43.492], [-8.332, 43.471],
  [-8.318, 43.524], [-8.303, 43.519], [-8.293, 43.534], [-8.314, 43.568], [-8.26, 43.564], [-8.087, 43.657], [-8.073, 43.64], [-8.051, 43.644],
  [-8.066, 43.644], [-8.051, 43.657], [-8.073, 43.679], [-8.059, 43.709], [-7.979, 43.718], [-7.907, 43.767], [-7.882, 43.763], [-7.846, 43.718],
  [-7.868, 43.718], [-7.875, 43.684], [-7.907, 43.671], [-7.857, 43.669], [-7.868, 43.698], [-7.817, 43.698], [-7.825, 43.711], [-7.81, 43.723],
  [-7.713, 43.76], [-7.684, 43.794], [-7.67, 43.772], [-7.695, 43.747], [-7.691, 43.728], [-7.641, 43.753], [-7.616, 43.689], [-7.587, 43.718],
  [-7.54, 43.731], [-7.367, 43.681], [-7.303, 43.598], [-7.256, 43.581], [-7.27, 43.561], [-7.043, 43.559], [-7.033, 43.534], [-7.054, 43.497],
  [-7.043, 43.48], [-7, 43.557], [-6.845, 43.569], [-6.705, 43.557], [-6.647, 43.579], [-6.511, 43.547], [-6.464, 43.556], [-6.467, 43.576],
  [-6.417, 43.561], [-6.298, 43.571], [-6.223, 43.596], [-6.179, 43.576], [-6.068, 43.569], [-6.025, 43.588], [-5.906, 43.588], [-5.906, 43.637],
  [-5.863, 43.642], [-5.852, 43.664], [-5.805, 43.65], [-5.679, 43.561], [-5.423, 43.561], [-5.395, 43.556], [-5.391, 43.541], [-5.413, 43.507],
  [-5.341, 43.541], [-5.283, 43.534], [-5.2, 43.495], [-5.2, 38.8]
];


// ---------- 3. Desenho ----------

let mapaEscala = 0;  //píxeis por grau, depende do tamanho da cena;
const COS_LAT = Math.cos(40.3 * Math.PI / 180); //um grau de longitude é mais curto do que um de latitude cá em cima;

function mapaPonto(lng, lat) { //converte longitude e latitude num ponto do plano;
  return [
    (lng - JANELA.oeste) * COS_LAT * mapaEscala,
    (JANELA.norte - lat) * mapaEscala
  ];
}

function sorteio(semente) { //números ao calhas mas sempre os mesmos, assim o mapa fica igual em cada visita;
  return () => {
    semente = (semente + 0x6D2B79F5) | 0;
    let t = Math.imul(semente ^ (semente >>> 15), 1 | semente);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function contorno(ctx, pontos) { //faz o caminho do país, sem o pintar;
  ctx.beginPath();
  pontos.forEach(([lng, lat], i) => {
    const [x, y] = mapaPonto(lng, lat);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.closePath();
}

//enche o país de pontinhos: desenha uma grelha de pontos noutra tela e depois corta-a pela forma do país;
function pontilhar(ctx, pontos, largura, altura, escala, passo, raio, cor) {
  const tela = document.createElement("canvas");
  tela.width = ctx.canvas.width;
  tela.height = ctx.canvas.height;
  const c = tela.getContext("2d");
  c.setTransform(escala, 0, 0, escala, 0, 0);
  c.fillStyle = cor;

  const ao = sorteio(7);
  const linha = passo * 0.87; //as filas ficam desencontradas, como os favos de mel;
  for (let y = 0, n = 0; y < altura; y += linha, n++) {
    for (let x = (n % 2) * passo / 2; x < largura; x += passo) {
      const r = raio * (0.6 + ao() * 0.7); //tamanhos um pouco diferentes, como pontos feitos à mão;
      c.beginPath();
      c.arc(x + (ao() - 0.5) * 1.4, y + (ao() - 0.5) * 1.4, r, 0, Math.PI * 2);
      c.fill();
    }
  }
  c.globalCompositeOperation = "destination-in"; //só fica o que está dentro do país;
  contorno(c, pontos);
  c.fill();

  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.drawImage(tela, 0, 0);
  ctx.restore();
}

function linhasDoMapa(ctx, largura, altura, cor) { //meridianos e paralelos em pontinhos, como num mapa antigo;
  ctx.save();
  ctx.strokeStyle = cor;
  ctx.lineWidth = 1.2;
  ctx.lineCap = "round";
  ctx.setLineDash([0.1, 7]);
  for (let lng = Math.ceil(JANELA.oeste); lng <= JANELA.este; lng++) {
    const [x] = mapaPonto(lng, 0);
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, altura);
    ctx.stroke();
  }
  for (let lat = Math.ceil(JANELA.sul); lat <= JANELA.norte; lat++) {
    const [, y] = mapaPonto(0, lat);
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(largura, y);
    ctx.stroke();
  }
  ctx.restore();
}

function letreiro(ctx, texto, x, y, tamanho, cor, espaco, letra) { //texto espaçado, centrado no ponto;
  ctx.save();
  ctx.font = `600 ${tamanho}px ${letra}`;
  ctx.fillStyle = cor;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  if ("letterSpacing" in ctx) ctx.letterSpacing = espaco + "px"; //os browsers mais antigos ignoram e fica junto;
  ctx.lineWidth = tamanho * 0.35;
  ctx.lineJoin = "round";
  ctx.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue("--fundo").trim();
  ctx.strokeText(texto, x, y); //contorno da cor do fundo por trás das letras, para se lerem por cima dos pontos;
  ctx.fillText(texto, x, y);
  ctx.restore();
}

function desenharMapa(estudio, lingua) {
  const cena = document.getElementById("mapaCena");
  const plano = document.getElementById("mapaPlano");
  const tela = document.getElementById("mapaTerra");
  const alvo = document.getElementById("mapaAlvo");
  if (!cena || !cena.clientWidth) return; //a página do início está escondida, desenha-se quando voltar;

  const css = getComputedStyle(document.documentElement);
  const ouro = css.getPropertyValue("--ouro").trim();
  const creme = css.getPropertyValue("--creme").trim();
  const linha = css.getPropertyValue("--linha").trim();
  const titulo = css.getPropertyValue("--titulo").trim();
  const letra = css.getPropertyValue("--letra").trim();

  //tamanho do plano;
  const larguraCena = cena.clientWidth;
  const alturaCena = cena.clientHeight;
  mapaEscala = alturaCena * ESCALA;
  const [largura, altura] = mapaPonto(JANELA.este, JANELA.sul);
  const escala = Math.min(window.devicePixelRatio || 1, 1.5); //o mapa é grande, mais do que 1.5 pesava muito e deitado não se nota;

  //o estúdio fica no meio da cena e o mapa roda à volta dele;
  const [ex, ey] = mapaPonto(Number(estudio.lng), Number(estudio.lat));
  Object.assign(plano.style, {
    width: largura + "px",
    height: altura + "px",
    left: (larguraCena / 2 - ex) + "px",
    top: (alturaCena * ALVO_Y - ey) + "px",
    transformOrigin: `${ex}px ${ey}px`
  });
  alvo.style.left = ex + "px";
  alvo.style.top = ey + "px";

  tela.width = Math.round(largura * escala);
  tela.height = Math.round(altura * escala);
  const ctx = tela.getContext("2d");
  ctx.setTransform(escala, 0, 0, escala, 0, 0);

  linhasDoMapa(ctx, largura, altura, linha);

  //Espanha mais apagada, para Portugal se destacar;
  pontilhar(ctx, ESPANHA, largura, altura, escala, PASSO_PONTOS + 1, 0.9, "#4A4B4C");
  pontilhar(ctx, PORTUGAL, largura, altura, escala, PASSO_PONTOS, 1.25, ouro);

  //contorno fino por cima dos pontos, para a costa se ler bem;
  ctx.save();
  ctx.strokeStyle = ouro;
  ctx.globalAlpha = 0.7;
  ctx.lineWidth = 1;
  ctx.lineJoin = "round";
  contorno(ctx, PORTUGAL);
  ctx.stroke();
  ctx.restore();

  //nome de Espanha, apagado, só para se perceber a fronteira;
  const pt = lingua === "pt";
  let [x, y] = mapaPonto(-7.3, 42.75);
  letreiro(ctx, pt ? "ESPANHA" : "SPAIN", x, y, 26, creme + "45", 9, titulo);

  //cidades: um ponto e o nome por baixo;
  CIDADES.forEach(([nome, lat, lng]) => {
    [x, y] = mapaPonto(lng, lat);
    ctx.beginPath();
    ctx.arc(x, y, 3, 0, Math.PI * 2);
    ctx.fillStyle = creme;
    ctx.fill();
    letreiro(ctx, nome, x, y + 20, 17, creme + "C0", 1.5, letra);
  });

  //Guimarães, debaixo do castelo;
  letreiro(ctx, "GUIMARÃES", ex, ey + 44, 30, ouro, 8, titulo);
}


// ---------- 4. Animação: o mapa deita-se e o castelo levanta-se ----------

function ligarMapa() {
  const cena = document.getElementById("mapaCena");
  const plano = document.getElementById("mapaPlano");
  if (!cena) return;

  const semAnimacoes = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (semAnimacoes || !("IntersectionObserver" in window)) {
    cena.classList.add("visivel");
    return;
  }

  //só começa quando metade do mapa está à vista, senão a animação acabava antes de a pessoa lá chegar;
  const observador = new IntersectionObserver((entradas) => {
    if (!entradas[0].isIntersecting) return;
    cena.classList.add("visivel");
    observador.disconnect();
  }, { threshold: 0.5 });
  observador.observe(cena);

  //no computador o mapa segue um pouco o rato, parece que está mesmo em cima da mesa;
  if (!matchMedia("(hover: hover)").matches) return;
  let pedido = 0;
  cena.addEventListener("pointermove", (e) => {
    if (!cena.classList.contains("visivel")) return;
    const caixa = cena.getBoundingClientRect();
    const px = (e.clientX - caixa.left) / caixa.width - 0.5;
    const py = (e.clientY - caixa.top) / caixa.height - 0.5;
    cancelAnimationFrame(pedido);
    pedido = requestAnimationFrame(() => { //no máximo uma vez por imagem do ecrã, para não pesar;
      cena.classList.add("a-mexer");
      plano.style.setProperty("--rodar", (px * -10).toFixed(2) + "deg");
      plano.style.setProperty("--inclinar", (55 + py * 8).toFixed(2) + "deg");
    });
  });
  cena.addEventListener("pointerleave", () => {
    cancelAnimationFrame(pedido);
    cena.classList.remove("a-mexer");
    plano.style.removeProperty("--rodar"); //volta à posição de origem devagar;
    plano.style.removeProperty("--inclinar");
  });
}
