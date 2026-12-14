"use strict";
const percursos = {
  todos: {nos: null, texto: "A CPU executa um programa por vez. Contextos e dados privados permitem a alternância entre processos."},
  dados: {nos: ["pc", "instrucao", "controle", "registradores", "ula", "flags", "mapa", "ram", "retorno"], texto: "A busca e a decodificação selecionam a operação. Dados de usuário passam pela tradução; o resultado retorna aos registradores. As setas agregam interfaces, sem representar ciclos."},
  contexto: {nos: ["pc", "registradores", "flags", "ram", "extensoes"], texto: "Quantum, trap ou falha levam à captura das 35 palavras do contexto e ao retorno ao kernel. O software consulta a causa e escolhe o próximo processo."},
  carga: {nos: ["spi", "extensoes", "instrucao", "ram"], texto: "O kernel recebe cabeçalho, dados e código pelo SPI, valida os limites e instala o cache. Uma troca para outra imagem pode exigir nova carga."}
};
let selecao = "todos";
function selecionar(nome) {
  selecao = nome;
  const rota = percursos[nome];
  document.getElementById("explicacao").textContent = rota.texto;
  document.querySelectorAll("[data-route]").forEach(botao => botao.setAttribute("aria-pressed", String(botao.dataset.route === nome)));
  document.querySelectorAll("#mapa .bloco").forEach(bloco => bloco.classList.toggle("atenuado", Boolean(rota.nos && !rota.nos.includes(bloco.dataset.node))));
}
document.querySelectorAll("[data-route]").forEach(botao => botao.addEventListener("click", () => selecionar(botao.dataset.route)));
// O SVG externo continua disponível quando JS ou fetch não estão disponíveis.
fetch("datapath.svg").then(resposta => {
  if (!resposta.ok) throw new Error("SVG indisponível");
  return resposta.text();
}).then(texto => {
  const svg = new DOMParser().parseFromString(texto, "image/svg+xml").documentElement;
  if (svg.localName !== "svg") throw new Error("SVG inválido");
  svg.querySelector('[data-node="mapa"]').setAttribute("href", "#mapa-dados");
  document.getElementById("mapa").replaceChildren(document.importNode(svg, true));
  selecionar(selecao);
}).catch(() => {
  document.getElementById("explicacao").textContent = "O diagrama está disponível como imagem. Para ativar os destaques, abra a página por um servidor HTTP local ou pelo GitHub Pages. As descrições dos blocos estão abaixo.";
});
