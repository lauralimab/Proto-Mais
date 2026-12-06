# Proto+

**Protocolos Clínicos Digitais**

Aplicação web progressiva (PWA) desenvolvida por Laura Lima para facilitar a consulta de protocolos clínicos na rotina hospitalar.

> **Status: versão 1.2.1 — aguardando validação institucional.** Material de referência; não substitui protocolo institucional aprovado, avaliação clínica ou prescrição.

## Objetivo

Centralizar informações clínicas em uma interface responsiva, com consulta rápida e fluxograma navegável. O primeiro módulo aborda o monitoramento da vancomicina sérica.

## Funcionalidades

- Pesquisa por termos e atalhos de consulta.
- Fluxograma interativo com acesso às informações de cada etapa.
- Referências bibliográficas vinculadas às etapas conforme o material-base.
- Interface responsiva para computador, tablet e celular.
- Instalação como aplicativo web no iOS e Android.
- QR Code para acesso ao endereço de produção.
- Identidade visual Proto+ e Hospital Universitário.

## Tecnologias

HTML5, CSS3, JavaScript, Web App Manifest, Service Worker e Cloudflare Pages. Arquitetura estática, sem backend, banco de dados, login ou armazenamento de dados de pacientes.

A partir da versão 1.1.2, o cache offline foi desativado para estabilizar o carregamento. A consulta atual requer internet.

## Executar localmente

Após importar os arquivos do aplicativo, execute na raiz do repositório:

```bash
python -m http.server 8080
```

Acesse `http://localhost:8080/`. Para instalação no celular, use a implantação HTTPS.

## Organização do projeto

A estrutura prevista inclui `index.html`, `manifest.webmanifest`, `sw.js`, `_headers`, `assets/`, `icons/`, `docs/` e `versions/`. O histórico de entregas está em [CHANGELOG.md](CHANGELOG.md).

## Implantação

Ambiente: Cloudflare Pages. Endereço: https://proto-mais.pages.dev. O repositório é independente da implantação existente: nenhum commit dispara publicação automática.

## Validação e responsabilidade

O projeto permanece privado enquanto aguarda validação clínica e autorização para divulgação. Os créditos da adaptação clínica e as referências presentes nos materiais devem ser preservados. O conteúdo clínico, marcas institucionais e materiais de terceiros não são automaticamente licenciados para redistribuição ou uso comercial. O software não calcula doses, não prescreve e não registra pacientes.

## Portfólio

Projeto de desenvolvimento front-end, experiência do usuário, PWA, versionamento e implantação de uma aplicação estática. A divulgação pública deverá utilizar somente materiais autorizados.
