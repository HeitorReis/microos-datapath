# Datapath do microOS

Site publicado em [heitorreis.github.io/microos-datapath](https://heitorreis.github.io/microos-datapath/),
no repositório [HeitorReis/microos-datapath](https://github.com/HeitorReis/microos-datapath).
Não depende de npm ou bibliotecas remotas. A origem do Pages é `main`, pasta raiz.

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
A configuração corresponde ao site publicado em 14/12/2026.

A URL pública foi conferida em navegador em 14/12/2026 e consta como referência
BibTeX no relatório, com autor, título e data de acesso.

O desenho é uma abstração funcional do RTL consultado em 14/12/2026, sem
simulação de instruções, medição de ciclos ou reprodução de todas as conexões.
`fontes.json` registra os arquivos e hashes utilizados. O relatório mantém uma
cópia vetorial do mesmo desenho para continuar autossuficiente.
