window.addEventListener("load", () => {
  const fraseEl = document.getElementById("frase");
  const contadorEl = document.getElementById("contador-apoiadores");

  // =========================================================
  // ✨ ANIMAÇÃO DE FRASES DO CABEÇALHO
  // =========================================================
  const frases = [
    "Inclusão que abraça. Educação que transforma.",
    "Educação que transforma. Inclusão que abraça."
  ];

  if (fraseEl) {
    fraseEl.textContent = ""; // garante que comece vazio
    fraseEl.style.opacity = "0";
    fraseEl.style.transition = "opacity 0.6s ease";

    let fraseIndex = 0;
    let i = 0;
    let apagando = false;

    function digitar() {
      const textoAtual = frases[fraseIndex];

      if (!apagando && i < textoAtual.length) {
        // Digitando
        fraseEl.textContent += textoAtual.charAt(i);
        i++;
        setTimeout(digitar, 65);
      } else if (i === textoAtual.length && !apagando) {
        // Pausa antes de apagar
        apagando = true;
        setTimeout(digitar, 1800);
      } else if (apagando && i > 0) {
        // Apagando
        fraseEl.textContent = textoAtual.substring(0, i - 1);
        i--;
        setTimeout(digitar, 35);
      } else {
        // Próxima frase
        apagando = false;
        fraseIndex = (fraseIndex + 1) % frases.length;
        setTimeout(digitar, 800);
      }
    }

    setTimeout(() => {
      fraseEl.style.opacity = "1";
      digitar();
    }, 500);
  }

  // =========================================================
  // 💚 CONTADOR DE APOIADORES (CASO EXISTENTE)
  // =========================================================
  if (contadorEl) {
    let total = 325; // Atualize conforme o número real
    let atual = 0;
    const animar = setInterval(() => {
      if (atual < total) {
        atual++;
        contadorEl.textContent = atual.toLocaleString("pt-BR");
      } else {
        clearInterval(animar);
      }
    }, 10);
  }
});
