# 🚀 Guia de Deploy - MGM-TEC GB

Este guia explica como fazer o deploy da plataforma MGM-TEC GB em diferentes serviços.

## 📋 Pré-requisitos

1. Conta no serviço de hospedagem (Vercel, Netlify, ou Render)
2. Chave API do Hugging Face (opcional, mas recomendado)
3. Git instalado localmente

## 🔑 Configurar Variáveis de Ambiente

Antes do deploy, configure as variáveis de ambiente:

```env
HUGGING_FACE_API_KEY=sua_chave_aqui
PORT=3000
NODE_ENV=production
```

## 🌐 Deploy na Vercel

### Via CLI:
```bash
# Instalar Vercel CLI
npm install -g vercel

# Fazer login
vercel login

# Deploy
vercel

# Deploy em produção
vercel --prod
```

### Via Interface Web:
1. Acesse [vercel.com](https://vercel.com)
2. Clique em "New Project"
3. Importar repositório Git
4. Configure as variáveis de ambiente
5. Deploy automático!

## 🎯 Deploy no Netlify

### Via CLI:
```bash
# Instalar Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Deploy
netlify deploy

# Deploy em produção
netlify deploy --prod
```

### Via Interface Web:
1. Acesse [netlify.com](https://netlify.com)
2. "Add new site" → "Import an existing project"
3. Conecte seu repositório
4. Configure build settings:
   - Build command: `npm install`
   - Publish directory: `.`
5. Adicione variáveis de ambiente
6. Deploy!

## 🎨 Deploy no Render

1. Acesse [render.com](https://render.com)
2. "New" → "Web Service"
3. Conecte repositório
4. Configure:
   - Environment: `Node`
   - Build Command: `npm install`
   - Start Command: `npm start`
5. Adicione variáveis de ambiente
6. Create Web Service

## 📱 Hospedagem Estática (Apenas Frontend)

Para hospedar apenas o frontend (sem API):

### GitHub Pages:
```bash
# Criar branch gh-pages
git checkout -b gh-pages
git push origin gh-pages
```

Em Settings → Pages → Source → Selecione branch `gh-pages`

### Netlify Drop:
1. Acesse [app.netlify.com/drop](https://app.netlify.com/drop)
2. Arraste os arquivos HTML, CSS e JS
3. Pronto!

## 🔧 Testes Pós-Deploy

Após o deploy, teste:

1. ✅ Homepage carrega corretamente
2. ✅ Navegação entre seções funciona
3. ✅ Cursos, notícias e documentários aparecem
4. ✅ Filtros funcionam
5. ✅ Modais abrem corretamente
6. ✅ Modo escuro/claro funciona
7. ✅ Busca funciona
8. ✅ API responde (se configurada)

## 🌍 URLs de Exemplo

- **Vercel**: `https://mgm-tec-gb.vercel.app`
- **Netlify**: `https://mgm-tec-gb.netlify.app`
- **Render**: `https://mgm-tec-gb.onrender.com`

## 🆘 Troubleshooting

### API não responde:
- Verifique se `HUGGING_FACE_API_KEY` está configurada
- Confira os logs do servidor
- Teste endpoint: `/api/status`

### Site não carrega:
- Verifique build logs
- Confirme que `package.json` está correto
- Teste localmente primeiro: `npm start`

### CSS não aplica:
- Limpe cache do navegador
- Verifique paths dos arquivos
- Confirme que arquivos estáticos estão sendo servidos

## 📞 Suporte

Em caso de problemas:
- Consulte logs do serviço de hospedagem
- Verifique [documentation](https://github.com/seu-usuario/mgm-tec-gb)
- Contate suporte técnico

---

**MGM-TEC GB** - Transformando Desafios em Oportunidades 🚀
