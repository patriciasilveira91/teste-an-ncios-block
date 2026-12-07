(() => {
  "use strict";
  const form = document.getElementById("download-form");
  const input = document.getElementById("video-url");
  const feedback = document.getElementById("feedback");
  const actions = document.getElementById("actions");
  const openFile = document.getElementById("open-file");
  const copyButton = document.getElementById("copy-link");
  let currentUrl = "";
  function showFeedback(message, type) {
    feedback.textContent = message;
    feedback.className = "feedback " + type;
    feedback.hidden = false;
  }
  function resetActions() {
    actions.hidden = true;
    currentUrl = "";
  }
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    resetActions();
    const url = window.VideoGrabUtils.parseDirectMp4(input.value);
    if (!url) {
      showFeedback("Informe um endereço HTTP ou HTTPS válido que aponte diretamente para um arquivo .mp4. Páginas de vídeos e links de streaming não são aceitos.", "error");
      input.focus();
      return;
    }
    currentUrl = url.href;
    openFile.href = currentUrl;
    openFile.setAttribute("download", window.VideoGrabUtils.safeFilename(url));
    actions.hidden = false;
    showFeedback("Link validado. Abra o arquivo abaixo. Se o navegador reproduzir o vídeo, use o menu do player para escolher a opção de salvar/baixar, quando disponível.", "success");
  });
  copyButton.addEventListener("click", async () => {
    if (!currentUrl) return;
    try {
      await navigator.clipboard.writeText(currentUrl);
      copyButton.textContent = "Copiado ✓";
    } catch {
      showFeedback("Não foi possível copiar automaticamente. Selecione e copie o endereço no campo acima.", "info");
    }
  });
  input.addEventListener("input", () => {
    if (!feedback.hidden) feedback.hidden = true;
    resetActions();
    copyButton.textContent = "Copiar link";
  });
})();