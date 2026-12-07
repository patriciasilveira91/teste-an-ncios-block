# VideoGrab — extensão para baixar vídeos MP4

Extensão para Chrome e navegadores Chromium (Manifest V3). Encontra links diretos para arquivos MP4 na página atual e permite iniciar downloads pelo gerenciador nativo do navegador. Também aceita colar um link direto para um arquivo MP4.

## Instalação
1. Baixe este repositório como ZIP e extraia os arquivos.
2. Abra `chrome://extensions` no Chrome.
3. Ative **Modo do desenvolvedor**.
4. Clique em **Carregar sem compactação**.
5. Selecione a pasta que contém `manifest.json`.
6. Abra uma página com um vídeo MP4 direto, clique no ícone VideoGrab e atualize a lista. Você também pode colar um link MP4 direto no campo do popup.

## Recursos
- Detecta arquivos MP4 em elementos `video`, `source` e links diretos.
- Permite colar um endereço HTTP/HTTPS que termine em `.mp4`.
- Valida o protocolo e a extensão antes de iniciar o download.
- Usa a API `chrome.downloads` com diálogo para escolher o destino.
- Faz a análise da página localmente; não usa backend, conta ou serviço externo.

## Limitações e uso responsável
Esta extensão baixa arquivos MP4 diretos e acessíveis ao navegador; não converte WebM, MOV ou outros formatos para MP4. URLs `blob:`, HLS (`.m3u8`), DASH (`.mpd`), mídia segmentada e vídeos protegidos por DRM podem não ser baixáveis diretamente. Não contorna paywalls, autenticação, controles de acesso ou restrições de direitos autorais. Use os recursos oficiais de download/exportação do site quando disponíveis e baixe apenas conteúdo que você tem autorização para salvar.

## Permissões
- `activeTab`: interagir com a aba atual.
- `downloads`: iniciar downloads solicitados pelo usuário.
- `scripting`: analisar a página atual sob demanda.

## Arquivos
`manifest.json`, `popup.html`, `popup.css`, `popup.js`, `content.js` e `background.js`.

## Licença
Defina uma licença antes de redistribuir publicamente o projeto.
