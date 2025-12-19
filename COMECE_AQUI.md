# 🚀 GUIA PASSO A PASSO - DEPLOY NO RENDER

## ✅ TUDO JÁ ESTÁ PRONTO!

Seu projeto está 100% preparado para deploy. Agora só falta fazer 3 coisas simples:

---

## 📋 PASSO 1: Subir para GitHub

### Opção A - GitHub Desktop (MAIS FÁCIL) ⭐ Recomendado

1. **Baixe e instale**: [GitHub Desktop](https://desktop.github.com/)

2. **Abra o GitHub Desktop** e faça login com sua conta GitHub
   - Se não tem conta, crie em [github.com](https://github.com/signup)

3. **No GitHub Desktop:**
   - File → Add Local Repository
   - Escolha a pasta: `C:\Users\MGM TECHNOLOGY\Desktop\site-educativo-clean`
   - Clique "Add repository"

4. **Publicar:**
   - Clique em "Publish repository"
   - Nome: `mgm-tec-gb`
   - ✅ Desmarque "Keep this code private" se quiser público
   - Clique "Publish repository"

**PRONTO!** ✅ Código está no GitHub!

---

### Opção B - Linha de Comando (Avançado)

Se preferir usar comandos:

```powershell
# 1. Abra o PowerShell nesta pasta
cd "C:\Users\MGM TECHNOLOGY\Desktop\site-educativo-clean"

# 2. Criar repositório no GitHub.com primeiro
# Vá em: github.com → "+" → New repository
# Nome: mgm-tec-gb
# NÃO inicialize com README
# Copie a URL que aparecer

# 3. Conectar e enviar
git remote add origin https://github.com/SEU_USUARIO/mgm-tec-gb.git
git branch -M main
git push -u origin main
```

---

## 📋 PASSO 2: Deploy no Render

1. **Acesse**: [render.com](https://render.com)

2. **Clique em**: "Get Started" ou "Sign Up"

3. **Conecte com GitHub**: 
   - Clique em "GitHub"
   - Autorize o Render

4. **No Dashboard do Render**:
   - Clique em "New +" (canto superior direito)
   - Selecione "Web Service"

5. **Conecte seu repositório**:
   - Procure por `mgm-tec-gb`
   - Clique em "Connect"

6. **Configure (COPIE EXATAMENTE):**

```
Name: mgm-tec-gb
Region: Frankfurt (ou sua região)
Branch: main
Root Directory: (deixe vazio)

Build Command: npm install
Start Command: npm start

Instance Type: Free
```

7. **Variáveis de Ambiente** (role a página):
   - Clique em "Add Environment Variable"
   - Key: `NODE_ENV`
   - Value: `production`
   
   *(Opcional - se tiver chave Hugging Face)*
   - Key: `HUGGING_FACE_API_KEY`
   - Value: `sua_chave_aqui`

8. **CLIQUE EM**: "Create Web Service"

9. **AGUARDE** 3-5 minutos
   - Você verá logs aparecendo
   - Quando aparecer "✔ Servidor rodando", está pronto!

10. **ACESSE SEU SITE**:
    - URL será algo como: `https://mgm-tec-gb.onrender.com`
    - Clique na URL no topo da página

---

## 📋 PASSO 3: Testar

✅ Abra o site e teste:
- [ ] Homepage carrega
- [ ] Cursos aparecem
- [ ] Notícias aparecem
- [ ] Documentários aparecem
- [ ] Busca funciona
- [ ] Modo escuro/claro funciona
- [ ] Filtros funcionam

---

## 🎉 PRONTO!

Seu site está ONLINE! 🌐

**Próximos passos:**
1. Compartilhe o link com amigos
2. Teste em celular
3. Configure domínio personalizado (opcional)

---

## 🆘 Problemas?

### "Não encontro meu repositório no Render"
→ Certifique-se de que fez o push para o GitHub primeiro

### "Build falhou"
→ Veja os logs no Render
→ Verifique se `Build Command` está: `npm install`
→ Verifique se `Start Command` está: `npm start`

### "Site não carrega"
→ Primeiro acesso pode demorar 15-30s (cold start)
→ Aguarde e tente novamente

### "API não funciona"
→ Sem problemas! O site funciona sem API usando conteúdo local

---

## 📞 Precisa de Ajuda?

- 📖 Guia detalhado: [DEPLOY_RENDER.md](DEPLOY_RENDER.md)
- 📖 Guia rápido: [DEPLOY_RENDER_5MIN.md](DEPLOY_RENDER_5MIN.md)
- 🌐 Docs Render: [render.com/docs](https://render.com/docs)

---

## 🔄 Atualizar o Site Depois

Sempre que mudar algo:

**Com GitHub Desktop:**
1. Abra GitHub Desktop
2. Veja mudanças em "Changes"
3. Escreva uma mensagem
4. Clique "Commit to main"
5. Clique "Push origin"
6. Render faz deploy automático!

**Com linha de comando:**
```powershell
git add .
git commit -m "Atualizações"
git push origin main
```

---

**MGM-TEC GB** - Seu site vai estar online em minutos! 🚀

Siga estes 3 passos e pronto! ✨
