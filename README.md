# VideoGrab — extensão para baixar vídeos

Extensão para Chrome e navegadores Chromium, usando Manifest V3. Detecta elementos de vídeo e links diretos para arquivos de vídeo na página atual e envia os downloads compatíveis ao gerenciador nativo do navegador.

## Instalação
1. Baixe este repositório como ZIP e extraia os arquivos.
2. Abra chrome://extensions no Chrome.
3. Ative Modo do desenvolvedor.
4. Clique em Carregar sem compactação.
5. Selecione a pasta que contém manifest.json.
6. Abra uma página com vídeo, clique no ícone VideoGrab e selecione Atualizar.

## O que funciona
- Elementos HTML video e source.
- Links diretos HTTP/HTTPS com extensões MP4, WebM, MOV, M4V e OGV.
- Downloads via API chrome.downloads, com diálogo para escolher o destino.
- Detecção local na aba atual; nenhum backend ou conta é necessário.

## Limitações
A extensão não converte formatos. Um arquivo WebM, MOV ou OGV é salvo no formato original, não convertido para MP4. Para obter MP4, a página precisa disponibilizar um arquivo MP4 direto.

Não contorna DRM, paywalls, autenticação, controles de acesso ou restrições técnicas/de direitos autorais. Fluxos HLS (.m3u8), DASH (.mpd), URLs blob, vídeos protegidos e mídia segmentada não são tratados como downloads MP4 diretos. Use os recursos oficiais de download/exportação do site quando disponíveis.

## Permissões
- activeTab: interagir com a aba quando o usuário abre a extensão.
- downloads: iniciar downloads solicitados pelo usuário.
- storage: reservada para preferências futuras.
- scripting: permissão técnica para futuras melhorias de inspeção.

O script de conteúdo lê apenas elementos e links de mídia da página aberta. Não transmite os dados para serviços externos.

## Desenvolvimento
Não requer Node.js, compilação, conta ou chave de API. Arquivos principais: manifest.json, popup.html, popup.css, popup.js, content.js e background.js.

## Licença
Defina uma licença antes de redistribuir publicamente o projeto.
