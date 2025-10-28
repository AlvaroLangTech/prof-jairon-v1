window.addEventListener("load", () => {
  const fraseEl = document.getElementById("frase");

  // =========================================================
  // ✨ ANIMAÇÃO DE FRASES SUAVE E SINCRONIZADA
  // =========================================================
  const frases = [
    "Inclusão que abraça. Educação que transforma.",
    "Educação que transforma. Inclusão que abraça."
  ];

  if (fraseEl) {
    fraseEl.textContent = "";
    fraseEl.style.opacity = "0";
    fraseEl.style.transition = "opacity 0.8s ease";

    let fraseIndex = 0;
    let i = 0;
    let apagando = false;

    function digitar() {
      const textoAtual = frases[fraseIndex];

      if (!apagando && i < textoAtual.length) {
        // Digitando
        fraseEl.textContent = textoAtual.substring(0, i + 1);
        i++;
        setTimeout(digitar, 80);
      } 
      else if (i === textoAtual.length && !apagando) {
        // Pausa antes de apagar
        setTimeout(() => {
          apagando = true;
          digitar();
        }, 1800);
      } 
      else if (apagando && i > 0) {
        // Apagando SUAVEMENTE
        fraseEl.textContent = textoAtual.substring(0, i - 1);
        i--;
        setTimeout(digitar, 50);
      } 
      else {
        // Próxima frase
        apagando = false;
        fraseIndex = (fraseIndex + 1) % frases.length;
        setTimeout(digitar, 500);
      }
    }

    // Inicia com transição de opacidade
    setTimeout(() => {
      fraseEl.style.opacity = "1";
      digitar();
    }, 400);
  }
});
