// contador
document.addEventListener("DOMContentLoaded", () => {
    contadores = document.querySelectorAll(".contador");

    contadores.forEach(contador => {
        contador.innerText = "0";

        const atualizarContador = () => {
            const alvo = +contador.getAttribute("data-alvo");
            const contagem = +contador.innerText.replace(/[^\d.-]/g, '');
            const incremento = alvo / 2000;
            const simbolo = contador.getAttribute("data-simbolo") || "";

            if (contagem < alvo) {
                contador.innerText = Math.ceil(contagem + incremento) + simbolo;
                setTimeout(atualizarContador, 20);
            } else {
                contador.innerText = alvo + simbolo;
            }
        };
        atualizarContador();
    });
});
 
// carrossel      
let currentGroup = 0;

function showGroup() {
  const relatos = document.getElementById("relatos");
  relatos.style.transform =`translateX(-${currentGroup * 100}%)`;
}

function next() {
  const totalRelatos = document.querySelectorAll(".relato").length;
  const relatosPorGrupo = 3; // quantos relatos aparecem de uma vez
  const totalGrupos = Math.ceil(totalRelatos / relatosPorGrupo);

  currentGroup++;
  if (currentGroup >= totalGrupos) currentGroup = 0; // volta pro início
  showGroup();
}

function prev() {
  const totalRelatos = document.querySelectorAll(".relato").length;
  const relatosPorGrupo = 3;
  const totalGrupos = Math.ceil(totalRelatos / relatosPorGrupo);

  currentGroup--;
  if (currentGroup < 0) currentGroup = totalGrupos - 1; // vai pro último grupo
  showGroup();
}

window.addEventListener('DOMContentLoaded', () => {

  // ====== Scroll automático da página ======
  setInterval(() => {
    if (window.scrollY + window.innerHeight < document.body.scrollHeight) {
      window.scrollBy(0, 1);
    } else {
      window.scrollTo(0, 0); // volta pro topo quando chega no fim
    }
  }, 20);

  // ====== Carrossel automático da pagina1 ======
  const galeria = document.querySelector('#pagina1 .galeria');
  if (galeria) {
    let index = 0;
    const slides = galeria.children;
    setInterval(() => {
      index = (index + 1) % slides.length;
      galeria.style.transform = `translateX(-${index * slides[0].offsetWidth}px)`;
    }, 2000);

    // ====== Simular hover nas imagens ======
    let hoverIndex = 0;
    setInterval(() => {
      for (let i = 0; i < slides.length; i++) {
        if (i === hoverIndex) {
          slides[i].style.flex = "3";   // simula hover
          slides[i].style.filter = "none";
        } else {
          slides[i].style.flex = "1";
          slides[i].style.filter = "opacity(20%)";
        }
      }
      hoverIndex = (hoverIndex + 1) % slides.length;
    }, 2000);
  }

  // ====== Carrossel horizontal da pagina5 ======
  const carousel5 = document.querySelector('#pagina5 .carousel');
  if (carousel5) {
    let scrollAmount = 0;
    setInterval(() => {
      scrollAmount += 2; // velocidade da rolagem
      if (scrollAmount >= carousel5.scrollWidth - carousel5.clientWidth) {
        scrollAmount = 0; // volta pro início
      }
      carousel5.scrollLeft = scrollAmount;
    }, 20);
  }

  // ====== Contadores automáticos da pagina3 ======
  const contadores = document.querySelectorAll('#pagina3 .contador');
  contadores.forEach(contador => {
    const alvo = +contador.getAttribute('data-alvo');
    let count = 0;

    const incrementar = () => {
      if (count < alvo) {
        count += Math.ceil(alvo / 100); // acelera a contagem
        if (count > alvo) count = alvo;
        contador.textContent = count;
        requestAnimationFrame(incrementar); // atualização suave
      } else {
        contador.textContent = alvo;
      }
    };

    incrementar();
  });

});
// Atualiza a página a cada para o contador reiniciar
setInterval(() => {
  location.reload();
}, 10000);
