# MyMusic — Demo educacional

Arquivos principais: `index.html`, `style.css`, `app.js`.

Como usar (local): abra `index.html` no navegador.

Git (fluxo recomendado):

1. Criar branch de desenvolvimento:

```powershell
git checkout -b desenvolvimento
```

2. Fazer commits e push:

```powershell
git add .
git commit -m "feat: adicionar site inicial"
git push origin desenvolvimento
```

Deploy (Vercel):

- Crie conta na Vercel usando GitHub.
- Em "Add New Project" importe o repositório.
- Em "Production Branch" selecione `desenvolvimento` (não use `main`).
- Deploy será automático a cada push nesta branch.
