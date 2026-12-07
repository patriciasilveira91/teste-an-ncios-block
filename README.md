# VideoGrab — extensão para baixar vídeos MP4

Extensão para Chrome e navegadores Chromium, usando Manifest V3. Detecta links diretos para arquivos MP4 na página atual e envia os downloads ao gerenciador nativo do navegador.

## Instalação
1. Baixe este repositório como ZIP e extraia os arquivos.
2. Abra chrome://extensions no Chrome.
3. Ative Modo do desenvolvedor.
4. Clique em Carregar sem compactação.
5. Selecione a pasta que contém manifest.json.
6. Abra uma página com um vídeo MP4 direto, clique no ícone VideoGrab e selecione Atualizar.

## Recursos
- Detecta arquivos MP4 em elementos video, source e links diretos.
- Usa a API chrome.downloads com diálogo para escolher o destino.
- Faz a análise localmente na aba; não usa backend, conta ou serviço externo.

## Limitações
Esta versão baixa arquivos MP4 diretos; não converte WebM, MOV ou outros formatos para MP4. URLs blob, HLS (.m3u8), DASH (.mpd), mídia segmentada e vídeos protegidos por DRM podem não ser baixáveis diretamente. Não contorna paywalls, autenticação, controles de acesso ou restrições de direitos autorais. Use os recursos oficiais de download/exportação do site quando disponíveis.

## Permissões
- activeTab: interagir com a aba atual.
- downloads: iniciar downloads solicitados pelo usuário.
- storage e scripting: reservadas para evolução de funcionalidades.

## Arquivos
manifest.json, popup.html, popup.css, popup.js, content.js e background.js.

## Licença
Defina uma licença antes de redistribuir publicamente o projeto.
