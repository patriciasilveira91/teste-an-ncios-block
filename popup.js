const scanButton = document.getElementById("scan");
const statusNode = document.getElementById("status");
const resultsNode = document.getElementById("results");
function safeFilename(value) {
  return (value || "video").replace(/[\\/:*?"<>|]+/g, "_").replace(/[\u0000-\u001f]/g, "").replace(/\s+/g, " ").trim().slice(0, 80) || "video";
}
function createButton(label, className, onClick) {
  const button = document.createElement("button");
  button.className = className;
  button.type = "button";
  button.textContent = label;
  button.addEventListener("click", onClick);
  return button;
}
function renderVideos(videos) {
  resultsNode.replaceChildren();
  if (!videos.length) {
    const empty = document.createElement("div");
    empty.className = "empty";
    empty.textContent = "Nenhum MP4 direto encontrado. Alguns sites usam transmissões HLS/DASH, vídeos protegidos ou endereços temporários que não aparecem como arquivos MP4.";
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
    try { meta.textContent = "MP4 • " + new URL(video.url).hostname + " • " + (video.source || "página"); }
    catch { meta.textContent = "Arquivo MP4"; }
    const actions = document.createElement("div");
    actions.className = "video-actions";
    const download = createButton("↓  Baixar MP4", "download", async () => {
      download.disabled = true;
      download.textContent = "Iniciando…";
      try {
        await chrome.downloads.download({ url: video.url, filename: safeFilename(video.title) + ".mp4", conflictAction: "uniquify", saveAs: true });
        download.textContent = "Download iniciado";
        statusNode.textContent = "O navegador recebeu a solicitação de download.";
      } catch (error) {
        download.textContent = "Tentar novamente";
        download.disabled = false;
        statusNode.textContent = error?.message || "Não foi possível iniciar o download.";
      }
    });
    const copy = createButton("Copiar link", "copy-link", async () => {
      try { await navigator.clipboard.writeText(video.url); copy.textContent = "Link copiado"; }
      catch { copy.textContent = "Cópia indisponível"; }
    });
    actions.append(download, copy);
    card.append(title, meta, actions);
    resultsNode.append(card);
  });
}
scanButton.addEventListener("click", async () => {
  scanButton.disabled = true;
  scanButton.textContent = "Procurando…";
  statusNode.textContent = "Analisando os vídeos e recursos desta página…";
  resultsNode.replaceChildren();
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    if (!tab?.id || !/^https?:/i.test(tab.url || "")) throw new Error("Abra uma página comum da internet. Páginas internas do navegador não podem ser analisadas.");
    const response = await chrome.tabs.sendMessage(tab.id, { type: "BAIXAVIDEO_SCAN" });
    if (!response || !Array.isArray(response.videos)) throw new Error("Não houve resposta da página. Atualize a aba e tente novamente.");
    const videos = response.videos;
    statusNode.textContent = videos.length ? videos.length + " arquivo(s) MP4 encontrado(s) nesta página." : "Busca concluída. Nenhum MP4 direto foi encontrado.";
    renderVideos(videos);
  } catch (error) {
    statusNode.textContent = "Não foi possível analisar esta página.";
    const empty = document.createElement("div");
    empty.className = "empty";
    empty.textContent = error?.message || "Atualize a aba depois de instalar ou atualizar a extensão e tente novamente.";
    resultsNode.append(empty);
  } finally {
    scanButton.disabled = false;
    scanButton.textContent = "⌕  Procurar vídeos nesta página";
  }
});