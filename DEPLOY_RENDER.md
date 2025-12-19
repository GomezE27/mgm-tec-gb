# 🚀 Deploy no Render - MGM-TEC GB

Guia completo para fazer deploy da plataforma MGM-TEC GB no Render.

## 📋 Por que Render?

- ✅ **Gratuito** para começar (750 horas/mês grátis)
- ✅ **Fácil configuração** com Git
- ✅ **Auto-deploy** em cada push
- ✅ **SSL/HTTPS** automático e gratuito
- ✅ **Suporte a Node.js** nativo
- ✅ **Variáveis de ambiente** fáceis de configurar
- ✅ **Zero downtime deployments**

## 🎯 Passo a Passo

### 1️⃣ Preparar o Projeto

Certifique-se de que seu projeto está em um repositório Git (GitHub, GitLab ou Bitbucket).

```bash
# Se ainda não é um repositório Git
git init
git add .
git commit -m "Preparar para deploy no Render"

# Criar repositório no GitHub e fazer push
git remote add origin https://github.com/seu-usuario/mgm-tec-gb.git
git branch -M main
git push -u origin main
```

### 2️⃣ Criar Conta no Render

1. Acesse [render.com](https://render.com)
2. Clique em **"Get Started"** ou **"Sign Up"**
3. Conecte sua conta do GitHub/GitLab/Bitbucket
4. Autorize o Render a acessar seus repositórios

### 3️⃣ Criar Web Service

1. No dashboard do Render, clique em **"New +"**
2. Selecione **"Web Service"**
3. Conecte seu repositório Git
4. Clique em **"Connect"** ao lado do repositório `mgm-tec-gb`

### 4️⃣ Configurar o Web Service

Preencha as seguintes informações:

#### **Configurações Básicas**
- **Name**: `mgm-tec-gb` (ou nome de sua preferência)
- **Region**: Escolha a região mais próxima (ex: Frankfurt, Oregon)
- **Branch**: `main` (ou sua branch principal)
- **Root Directory**: deixe vazio (raiz do projeto)

#### **Configurações de Build**
- **Runtime**: `Node`
- **Build Command**: 
  ```bash
  npm install
  ```
- **Start Command**:
  ```bash
  npm start
  ```

#### **Plano**
- Selecione **"Free"** para começar (750 horas/mês grátis)
- Upgrade para pago quando necessário

### 5️⃣ Configurar Variáveis de Ambiente

Role até a seção **"Environment Variables"** e adicione:

| Key | Value |
|-----|-------|
| `NODE_ENV` | `production` |
| `PORT` | `10000` (Render usa esta porta por padrão) |
| `HUGGING_FACE_API_KEY` | `sua_chave_aqui` (opcional) |

**Nota**: A variável `PORT` é automaticamente configurada pelo Render, mas você pode especificá-la.

### 6️⃣ Fazer Deploy

1. Revise todas as configurações
2. Clique em **"Create Web Service"**
3. O Render começará a fazer o build e deploy automaticamente
4. Aguarde alguns minutos (primeiro deploy pode levar 3-5 minutos)

### 7️⃣ Acessar o Site

Após o deploy ser concluído:

1. Você verá uma URL como: `https://mgm-tec-gb.onrender.com`
2. Clique na URL para abrir seu site
3. ✅ Seu site está online! 🎉

## 🔧 Configurações Avançadas

### Auto-Deploy

O Render faz deploy automático sempre que você faz push para a branch configurada:

```bash
git add .
git commit -m "Atualização do site"
git push origin main
# Deploy automático será iniciado!
```

### Custom Domain

Para usar seu próprio domínio:

1. Na página do Web Service, vá em **"Settings"**
2. Role até **"Custom Domain"**
3. Clique em **"Add Custom Domain"**
4. Digite seu domínio (ex: `www.mgm-tec-gb.com`)
5. Configure os DNS records no seu provedor de domínio
6. SSL será configurado automaticamente

### Logs em Tempo Real

Para visualizar logs:

1. Na página do Web Service, clique em **"Logs"**
2. Veja logs em tempo real
3. Filtre por erro, warning, info

### Health Checks

O Render faz health checks automáticos. Para customizar:

1. Vá em **"Settings"** → **"Health Check Path"**
2. Configure para `/api/status` (já implementado no projeto)

## 📊 Monitoramento

### Métricas Disponíveis

No dashboard do Render você pode ver:
- ✅ CPU Usage
- ✅ Memory Usage
- ✅ Request Count
- ✅ Response Time
- ✅ Deploy History

### Alertas

Configure alertas para:
- Falhas de deploy
- Alto uso de CPU/Memória
- Downtime

## 💰 Planos e Preços

### Free Tier
- ✅ 750 horas/mês grátis
- ✅ Sleep após 15 minutos de inatividade
- ✅ SSL gratuito
- ⚠️ Pode ter cold start (demora inicial ao acordar)

### Starter ($7/mês)
- ✅ Sempre ativo (sem sleep)
- ✅ Mais recursos (512MB RAM)
- ✅ Suporte prioritário

### Standard ($25+/mês)
- ✅ Mais recursos (2GB+ RAM)
- ✅ Auto-scaling
- ✅ Zero downtime deploys

## 🐛 Troubleshooting

### Site não carrega

**Problema**: Site retorna erro 502 ou não carrega

**Solução**:
1. Verifique logs no dashboard
2. Confirme que `Start Command` está correto: `npm start`
3. Verifique se porta está correta (Render usa `process.env.PORT`)
4. Teste localmente primeiro

### Deploy falha

**Problema**: Build falha no Render

**Solução**:
```bash
# Teste localmente
npm install
npm start

# Se funcionar local, verifique:
# 1. package.json está correto?
# 2. Node version compatível?
# 3. Todas dependências listadas?
```

### API não responde

**Problema**: Endpoints `/api/*` retornam erro

**Solução**:
1. Verifique variável `HUGGING_FACE_API_KEY` configurada
2. Teste endpoint de status: `https://seu-site.onrender.com/api/status`
3. O site funciona sem API (usa conteúdo local)

### Site muito lento

**Problema**: Site demora para carregar

**Solução**:
- **Free tier**: Normal ter cold start (15-30s na primeira requisição)
- **Solução**: Upgrade para plano pago (sempre ativo)
- **Alternativa**: Use cron job para manter acordado:
  ```bash
  # Configure no cron-job.org para pingar seu site a cada 10 minutos
  https://seu-site.onrender.com/api/status
  ```

## 🔄 Atualizar o Site

```bash
# 1. Fazer alterações no código
# 2. Commit e push
git add .
git commit -m "Atualização: nova funcionalidade"
git push origin main

# 3. Deploy automático será iniciado
# 4. Acompanhe no dashboard do Render
# 5. Site atualizado em 2-3 minutos
```

## 🎯 Checklist Final

Antes de considerar o deploy completo:

- [ ] ✅ Site carregando corretamente
- [ ] ✅ Todas as seções funcionando
- [ ] ✅ Busca operacional
- [ ] ✅ Modo escuro/claro funcionando
- [ ] ✅ Cursos, notícias e documentários aparecendo
- [ ] ✅ Filtros funcionando
- [ ] ✅ Modais abrindo corretamente
- [ ] ✅ API respondendo (ou usando fallback)
- [ ] ✅ Responsivo em mobile
- [ ] ✅ SSL ativo (https://)

## 📱 Testar em Dispositivos

Após deploy, teste em:
- 📱 Mobile (Chrome mobile, Safari iOS)
- 💻 Desktop (Chrome, Firefox, Edge, Safari)
- 📲 Tablet
- 🔗 Compartilhe link para feedback

## 🚀 Próximos Passos

Após deploy bem-sucedido:

1. ✅ Configure domínio personalizado
2. ✅ Configure Google Analytics
3. ✅ Adicione ao Google Search Console
4. ✅ Compartilhe nas redes sociais
5. ✅ Configure backups
6. ✅ Monitore métricas

## 🆘 Suporte

### Render Support
- 📧 [Render Support](https://render.com/support)
- 📖 [Render Docs](https://render.com/docs)
- 💬 [Render Community](https://community.render.com)

### MGM-TEC GB
- 📧 Email: contato@mgm-tec-gb.com
- 🌐 Website: [mgm-tec-gb.com](https://mgm-tec-gb.com)

## 🎓 Recursos Úteis

- [Render Documentation](https://render.com/docs)
- [Node.js on Render](https://render.com/docs/node-version)
- [Environment Variables](https://render.com/docs/environment-variables)
- [Custom Domains](https://render.com/docs/custom-domains)

---

## 📝 Exemplo de Configuração Completa

```yaml
# render.yaml (opcional - configuração as code)
services:
  - type: web
    name: mgm-tec-gb
    env: node
    buildCommand: npm install
    startCommand: npm start
    envVars:
      - key: NODE_ENV
        value: production
      - key: HUGGING_FACE_API_KEY
        sync: false
```

---

**MGM-TEC GB** - Deploy no Render concluído! 🚀

✨ **Seu site está online e acessível para o mundo!** ✨

---

## 🎉 Parabéns!

Você completou o deploy no Render com sucesso! Agora sua plataforma educativa está online e acessível globalmente. 🌍

Próximo passo: Compartilhe com sua comunidade e comece a transformar vidas através da educação em tecnologia! 💻📚🚀
