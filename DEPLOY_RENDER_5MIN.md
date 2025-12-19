# 🎯 DEPLOY RENDER - 5 MINUTOS

## ⚡ Start Here!

### Passo 1: Criar Conta GitHub (se não tiver)
1. Acesse [github.com](https://github.com)
2. Clique em "Sign up"
3. Crie sua conta

### Passo 2: Subir Código para GitHub

#### Opção A - Usando GitHub Desktop (Mais Fácil)
1. Baixe [GitHub Desktop](https://desktop.github.com/)
2. Instale e faça login
3. Clique em "Add" → "Add Existing Repository"
4. Selecione a pasta `site-educativo-clean`
5. Clique em "Publish repository"
6. Marque "Keep this code private" se quiser privado
7. Clique em "Publish repository"

#### Opção B - Linha de Comando
```bash
# 1. Navegar até a pasta do projeto
cd "c:\Users\MGM TECHNOLOGY\Desktop\site-educativo-clean"

# 2. Inicializar Git
git init

# 3. Adicionar arquivos
git add .

# 4. Fazer commit
git commit -m "Deploy inicial MGM-TEC GB"

# 5. Criar repositório no GitHub.com
# Vá em github.com → New repository → Crie "mgm-tec-gb"

# 6. Conectar e enviar
git remote add origin https://github.com/SEU_USUARIO/mgm-tec-gb.git
git branch -M main
git push -u origin main
```

### Passo 3: Deploy no Render

1. **Acesse** [render.com](https://render.com)
2. **Clique** em "Get Started" ou "Sign Up"
3. **Conecte** com sua conta GitHub
4. **Autorize** Render a acessar repositórios
5. **No Dashboard**, clique em "New +" → "Web Service"
6. **Selecione** seu repositório `mgm-tec-gb`
7. **Clique** em "Connect"

### Passo 4: Configurar

Preencha exatamente assim:

```
Name: mgm-tec-gb
Region: Frankfurt (ou mais próximo de você)
Branch: main
Root Directory: (deixe vazio)

Runtime: Node
Build Command: npm install
Start Command: npm start

Instance Type: Free
```

### Passo 5: Variáveis de Ambiente (Opcional)

Role até "Environment Variables" e adicione:

```
NODE_ENV = production
```

Se tiver chave Hugging Face:
```
HUGGING_FACE_API_KEY = sua_chave_aqui
```

### Passo 6: Deploy!

1. Clique em **"Create Web Service"**
2. Aguarde 3-5 minutos
3. Veja o progresso nos logs
4. Quando ver "✔ Servidor rodando", está pronto!

### Passo 7: Acessar

Sua URL será algo como:
```
https://mgm-tec-gb.onrender.com
```

Clique e veja seu site online! 🎉

---

## 🔄 Atualizar o Site

Sempre que fizer mudanças:

### Com GitHub Desktop:
1. Abra GitHub Desktop
2. Veja mudanças em "Changes"
3. Escreva mensagem de commit
4. Clique "Commit to main"
5. Clique "Push origin"
6. Render faz deploy automático!

### Com linha de comando:
```bash
git add .
git commit -m "Atualizações no site"
git push origin main
```

---

## 🆘 Problemas Comuns

### "Site não carrega"
- Aguarde 15-30s (primeiro acesso pode ter cold start)
- Veja logs no dashboard Render
- Se erro persiste, veja logs completos

### "Não sei meu usuário GitHub"
- Acesse github.com
- Faça login
- Seu usuário aparece no canto superior direito

### "Git command not found"
- Instale Git: [git-scm.com/download/win](https://git-scm.com/download/win)
- Ou use GitHub Desktop (mais fácil)

### "Deploy falhou"
1. Veja logs no Render
2. Verifique se `package.json` está correto
3. Teste localmente: `npm install && npm start`

---

## 📱 Testar Depois do Deploy

- [ ] Site abre na URL do Render
- [ ] Cursos aparecem
- [ ] Notícias aparecem
- [ ] Documentários aparecem
- [ ] Busca funciona
- [ ] Filtros funcionam
- [ ] Modo escuro/claro funciona
- [ ] Site funciona em mobile

---

## 🎓 Vídeo Tutorial (YouTube)

Procure por: "Deploy Node.js no Render" no YouTube
- Muitos tutoriais excelentes em português!

---

## ✅ Checklist Pré-Deploy

Antes de fazer deploy:

- [ ] Código funcionando localmente (`npm start`)
- [ ] Código no GitHub
- [ ] Conta no Render criada
- [ ] Repositório conectado no Render

---

## 🚀 Pronto!

Seu site estará online em minutos! 

**Próximos passos:**
1. ✅ Teste todas as funcionalidades
2. 📱 Compartilhe o link com amigos
3. 🎨 Configure domínio personalizado (opcional)
4. 📊 Monitore acessos no dashboard

---

**MGM-TEC GB** - Online em 5 minutos! ⚡

Need help? Veja o guia completo: [DEPLOY_RENDER.md](DEPLOY_RENDER.md)
