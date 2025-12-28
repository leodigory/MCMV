# Guia de Deploy - Minha Casa Minha Vida

Este guia explica como colocar seu site online usando GitHub e Netlify.

## Passo 1: Colocar o código no GitHub

1.  Crie uma conta no [GitHub](https://github.com/) se não tiver.
2.  Crie um **novo repositório** (público ou privado).
3.  No seu terminal (na pasta do projeto `d:\Trabalhos e Projetos\PROGRAMAR\MCMV`), execute os seguintes comandos:

```bash
# Inicializa o git (se já não estiver inicializado)
git init

# Adiciona todos os arquivos
git add .

# Faz o primeiro commit
git commit -m "Configuração inicial do site MCMV"

# Conecta ao seu repositório remoto (substitua a URL pela do seu repositório)
# Exemplo: git remote add origin https://github.com/SEU_USUARIO/mcmv-site.git
git remote add origin SUA_URL_DO_GITHUB_AQUI

# Envia os arquivos
git branch -M main
git push -u origin main
```

## Passo 2: Configurar o Netlify

1.  Crie uma conta no [Netlify](https://www.netlify.com/).
2.  No painel do Netlify, clique em **"Add new site"** > **"Import an existing project"**.
3.  Escolha **GitHub**.
4.  Autorize o Netlify a acessar seu GitHub e selecione o repositório que você acabou de criar.
5.  O Netlify deve detectar automaticamente as configurações graças ao arquivo `netlify.toml` que eu criei.
    *   **Build command**: `npm run build`
    *   **Publish directory**: `dist/public`
6.  Clique em **"Deploy site"**.

## Pronto!
O Netlify vai construir seu site e te dar uma URL (ex: `mcmv-site-legal.netlify.app`). Você pode mudar esse nome nas configurações do site ("Site settings" > "Change site name") ou conectar um domínio personalizado depois.
