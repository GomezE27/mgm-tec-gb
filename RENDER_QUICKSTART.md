# 🚀 Início Rápido - Deploy Render

## 3 Passos para Deploy

### 1️⃣ Preparar
```bash
git init
git add .
git commit -m "Deploy inicial"
git push origin main
```

### 2️⃣ Conectar
1. Acesse [render.com](https://render.com)
2. New + → Web Service
3. Conecte repositório GitHub

### 3️⃣ Configurar
- **Build Command**: `npm install`
- **Start Command**: `npm start`
- **Environment Variables**:
  - `NODE_ENV`: `production`
  - `HUGGING_FACE_API_KEY`: `sua_chave` (opcional)

### ✅ Pronto!
Seu site estará em: `https://mgm-tec-gb.onrender.com`

---

## 📌 Links Úteis

- **Dashboard**: [dashboard.render.com](https://dashboard.render.com)
- **Guia Completo**: [DEPLOY_RENDER.md](DEPLOY_RENDER.md)
- **Docs Render**: [render.com/docs](https://render.com/docs)

---

## 🆘 Problemas?

### Site não carrega
- Verifique logs no dashboard
- Teste localmente: `npm start`
- Confirme `package.json` correto

### API não responde
- Adicione `HUGGING_FACE_API_KEY` nas variáveis
- Teste: `/api/status`
- Site funciona sem API (usa conteúdo local)

### Deploy falhou
```bash
# Teste localmente primeiro
npm install
npm start

# Se funcionar, faça push novamente
git push origin main
```

---

**MGM-TEC GB** - Deploy Simplificado 🚀
