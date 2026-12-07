# BaixaVídeo — Localizador de MP4

Extensão para Chrome, Edge e navegadores Chromium compatíveis. Examina a página aberta, identifica endereços diretos de arquivos MP4 e inicia o download pelo gerenciador nativo do navegador.

## Instalação

1. Baixe o repositório em **Code → Download ZIP** e extraia os arquivos.
2. Abra `chrome://extensions` (ou `edge://extensions`).
3. Ative **Modo do desenvolvedor**.
4. Clique em **Carregar sem compactação** e selecione a pasta extraída.
5. Abra uma página com vídeo, clique no ícone BaixaVídeo e em **Procurar vídeos nesta página**.
6. Clique em **Baixar MP4** no resultado desejado.

## O que é detectado

- Elementos HTML `<video>` e `<source>`.
- Links diretos terminados em `.mp4`.
- Recursos MP4 observados pelo navegador durante o carregamento.

## Limitações e uso responsável

A extensão localiza arquivos MP4 diretos. Não converte automaticamente HLS (`.m3u8`), DASH (`.mpd`) ou fluxos segmentados. Não remove DRM, não contorna paywalls, autenticação ou controles de acesso. Sites com tokens temporários, players especiais ou restrições podem impedir a detecção/download.

Baixe somente vídeos próprios, de domínio público ou cujo titular tenha autorizado o download. Respeite os termos do site e a legislação aplicável.

## Privacidade e permissões

A análise acontece localmente no navegador; nenhum vídeo é enviado a servidor externo. `activeTab` permite acessar a aba ativa após a ação do usuário; `downloads` inicia o download escolhido. O script de conteúdo lê elementos de mídia da página.
