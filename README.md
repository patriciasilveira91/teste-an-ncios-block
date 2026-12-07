# VideoGrab — aplicativo web de downloads MP4

O VideoGrab oferece uma interface web simples para iniciar downloads de arquivos MP4 por URL direta. O projeto também mantém a extensão Chromium original em seus arquivos separados.

## Aplicativo web

Abra `index.html` em um navegador ou publique a raiz do repositório em um serviço de hospedagem estática (por exemplo, GitHub Pages).

1. Cole o endereço direto de um arquivo com extensão `.mp4`.
2. Clique em **Baixar MP4**.
3. O navegador tentará abrir ou baixar o arquivo conforme as permissões e cabeçalhos enviados pelo servidor de origem.

Não é necessário backend, conta ou chave de API. A interface não envia URLs a um servidor próprio.

## Limitações importantes

A aplicação web não consegue extrair mídia de páginas de plataformas de vídeo. Ela aceita apenas URLs diretas de arquivos MP4. O atributo de download pode ser ignorado pelo navegador em links de outra origem; nesse caso, o servidor pode abrir o vídeo em vez de baixá-lo. A experiência também depende de CORS, autenticação, cabeçalhos e políticas do servidor. Não converte WebM/MOV, não baixa HLS/DASH e não contorna DRM, paywalls ou controles de acesso.

Baixe somente conteúdo que você tem autorização para salvar e prefira os recursos oficiais de download dos sites.

## Extensão Chromium

Os arquivos `manifest.json`, `popup.html`, `popup.css`, `popup.js`, `content.js` e `background.js` preservam a extensão VideoGrab existente. Para instalá-la, abra `chrome://extensions`, ative o modo do desenvolvedor e carregue a pasta do projeto.

## Desenvolvimento

O aplicativo web é estático e não requer dependências de build. Teste em Chrome, Firefox e Safari atuais, tanto em desktop quanto em dispositivos móveis.

## Licença

Defina uma licença antes de redistribuir publicamente o projeto.
