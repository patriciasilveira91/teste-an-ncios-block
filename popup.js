const scanButton = document.getElementById("scan");
const statusNode = document.getElementById("status");
const resultsNode = document.getElementById("results");

function safeFilename(value) {
  return (value || "video").replace(/[\\/:*?"<>|]+/g, "_").replace(/\s+/g, " ").trim().slice(0, 80) || "video";
}

function renderVideos(videos) {
  resultsNode.replaceChildren();
  if (!videos.length) {
    const empty = document.createElement("div");
    empty.className = "empty";
    empty.textContent = "Nenhum MP4 direto encontrado. Alguns players usam fluxos segmentados, não arquivos MP4 diretos.";
    resultsNode.append(empty);
    return;
  }
  videos.forEach((video, index) => {
    const card = document.createElement("article");
    card.className = "video";
    const title = document.createElement("div");
    title.className = "video-title";
    title.textContent = video.title || "Vídeo " + (index + 1);
    const meta = document.createElement("div");
    meta.className = "video-meta";
    meta.textContent = "MP4 • " + video.source;
    const button = document.createElement("button");
    button.className = "download";
    button.textContent = "↓  Baixar MP4";
    button.addEventListener("click", async () => {
      button.disabled = true;
      button.textContent = "Iniciando download…";
      try {
        await chrome.downloads.download({
          url: video.url,
          filename: safeFilename(video.title) + ".mp4",
          conflictAction: "uniquify",
          saveAs: true
        });
        button.textContent = "Download iniciado";
      } catch (error) {
        button.textContent = "Não foi possível baixar";
        statusNode.textContent = error.message || "Falha ao iniciar o download.";
        button.disabled = false;
      }
    });
    card.append(title, meta, button);
    resultsNode.append(card);
  });
}

scanButton.addEventListener("click", async () => {
  scanButton.disabled = true;
  statusNode.textContent = "Procurando vídeos na página aberta…";
  resultsNode.replaceChildren();
  try {
    const [tab] = await chrome.tabs.query({ active:true, currentWindow:true });
    if (!tab || !tab.id || !/^https?:/.test(tab.url || "")) throw new Error("Abra uma página comum da internet.");
    const response = await chrome.tabs.sendMessage(tab.id, { type:"BAIXAVIDEO_SCAN" });
    const videos = response && response.videos || [];
    statusNode.textContent = videos.length ? videos.length + " vídeo(s) MP4 encontrado(s)." : "Busca concluída. Nenhum MP4 direto encontrado.";
    renderVideos(videos);
  } catch (error) {
    statusNode.textContent = "Não foi possível ler esta página. Atualize a aba e tente novamente.";
    const empty = document.createElement("div");
    empty.className = "empty";
    empty.textContent = error.message || "A página não permite a leitura pela extensão.";
    resultsNode.append(empty);
  } finally { scanButton.disabled = false; }
});