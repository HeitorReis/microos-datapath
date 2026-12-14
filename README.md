# Datapath do microOS

Site estático preparado para ser a raiz de um repositório próprio, sugerido como
`microos-datapath`. Não depende de npm, bibliotecas remotas ou serviço de build.

Para consulta local, nesta pasta:

```powershell
python -m http.server 8765 --bind 127.0.0.1
```

Abrir http://127.0.0.1:8765. A abertura direta de `index.html` conserva a imagem
e as descrições, mas o navegador pode impedir a incorporação interativa do SVG.

Para publicar, copiar **somente o conteúdo desta pasta** para um novo repositório
GitHub. Em Settings > Pages, escolher Deploy from a branch, a branch principal
e a pasta raiz `/`. Esse é o fluxo documentado pelo
[GitHub](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).
A publicação externa e a URL ainda não são presumidas pelo relatório.

Depois de confirmar a URL publicada, registrar uma referência BibTeX com autor,
título, ano, URL real e data de acesso e substituir o parágrafo correspondente
do apêndice. Não citar um endereço previsto como se já estivesse disponível.

O desenho é uma abstração funcional do RTL consultado em 14/12/2026, sem
simulação de instruções, medição de ciclos ou reprodução de todas as conexões.
`fontes.json` registra os arquivos e hashes utilizados. O relatório mantém uma
cópia vetorial do mesmo desenho para continuar autossuficiente.
