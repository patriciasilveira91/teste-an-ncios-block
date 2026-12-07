# VideoGrab — downloads MP4

O VideoGrab reúne uma ferramenta web estática e uma extensão Chromium para trabalhar com **links diretos de arquivos MP4**.

## Aplicativo web

Abra `index.html` localmente ou publique a raiz do repositório em uma hospedagem estática, como GitHub Pages.

1. Cole uma URL HTTP ou HTTPS que aponte diretamente para um arquivo terminado em `.mp4`.
2. Clique em **Continuar** para validar o endereço no navegador.
3. Use **Abrir MP4**. Se o navegador reproduzir o vídeo, use o menu do player para salvar/baixar quando disponível.

A validação e a interface funcionam localmente. O aplicativo não tem backend, não armazena histórico e não envia o link a um servidor próprio. O navegador pode ignorar o atributo de download para arquivos de outra origem; CORS, autenticação, cookies, cabeçalhos e políticas do servidor também podem limitar o acesso.

## Extensão Chromium

Os arquivos `manifest.json`, `popup.html`, `popup.css`, `popup.js`, `content.js` e `background.js` mantêm a extensão. Para instalar, abra `chrome://extensions`, ative o modo do desenvolvedor e carregue a pasta do projeto.

## Testes

Requer Node.js 18 ou superior. Execute:

```bash
npm test
```

Os testes cobrem URLs MP4 válidas, protocolos não permitidos, páginas que não são arquivos diretos e nomes de arquivos.

## Limitações e uso responsável

A ferramenta não extrai mídia de páginas de plataformas, não converte outros formatos, não baixa HLS/DASH e não contorna DRM, paywalls, autenticação ou controles de acesso. Use os mecanismos oficiais de download dos sites sempre que disponíveis e salve apenas conteúdo que você tem autorização para baixar.

## Estrutura

- `index.html`, `styles.css`, `app.js`: aplicativo web responsivo.
- `src/url-utils.js`: validação de links e nomes de arquivos.
- `tests/url-utils.test.js`: testes automatizados com Node.js.
- Arquivos `popup.*`, `background.js`, `content.js` e `manifest.json`: extensão Chromium.
