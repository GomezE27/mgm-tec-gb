# 🚀 MGM-TEC GB - Plataforma Educativa de Tecnologia

**Mentes Gerando Mudança Tecnologicamente na Guiné-Bissau**

> Plataforma educativa completa com cursos, notícias e documentários sobre tecnologia, totalmente integrada com IA.

## ✨ Funcionalidades Implementadas

### 🎨 Interface e Design
- ✅ **Modo Escuro/Claro** - Alterne entre temas com um clique
- ✅ **Design Responsivo** - Funciona perfeitamente em mobile, tablet e desktop
- ✅ **Animações Suaves** - Transições elegantes e micro-interações
- ✅ **Loading States** - Feedback visual durante carregamento
- ✅ **Gradientes Modernos** - Visual atraente e profissional

### 🔍 Funcionalidades Interativas
- ✅ **Sistema de Busca Global** - Busque em cursos, notícias e documentários
- ✅ **Filtros Dinâmicos** - Filtre conteúdo por categoria e nível
- ✅ **Scroll to Top** - Botão flutuante para voltar ao topo
- ✅ **Navegação Suave** - Scroll animado entre seções
- ✅ **Modais Detalhados** - Visualize informações completas

### 📚 Conteúdo Rico
- ✅ **12+ Cursos** - De iniciante a avançado
- ✅ **15+ Notícias** - Atualizações tecnológicas
- ✅ **12+ Documentários** - Vídeos educativos integrados

### 🤖 Integração com IA
- ✅ **API Hugging Face** - Geração de conteúdo com IA
- ✅ **Fallback Inteligente** - Conteúdo local se IA não disponível
- ✅ **Cache Eficiente** - Performance otimizada

## 🛠️ Tecnologias Utilizadas

- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Backend**: Node.js, Express.js
- **IA**: Hugging Face API (Mistral-7B)
- **SEO**: Meta tags otimizadas, Schema.org, Open Graph
- **Deploy**: Vercel, Netlify, Render (configurado)

## 📦 Instalação e Uso

### Pré-requisitos
- Node.js 14+ instalado
- Git (opcional)

### Instalação

```bash
# Clone ou baixe o projeto
cd site-educativo-clean

# Instale as dependências
npm install

# Configure variáveis de ambiente (opcional)
cp .env.example .env
# Edite .env e adicione sua HUGGING_FACE_API_KEY
```

### Executar Localmente

```bash
# Iniciar servidor
npm start

# O site estará disponível em:
# http://localhost:3000
```

## 🌐 Deploy

### Vercel (Recomendado)
```bash
npm install -g vercel
vercel login
vercel --prod
```

### Netlify
```bash
npm install -g netlify-cli
netlify login
netlify deploy --prod
```

Veja [README_DEPLOY.md](README_DEPLOY.md) para instruções detalhadas.

## 🎯 Estrutura do Projeto

```
site-educativo-clean/
├── index.html          # Página principal
├── style.css           # Estilos e temas
├── script.js           # Lógica e interatividade
├── server.js           # API backend
├── package.json        # Dependências
├── .env.example        # Exemplo de variáveis de ambiente
├── vercel.json         # Configuração Vercel
├── netlify.toml        # Configuração Netlify
└── README_*.md         # Documentação adicional
```

## 🔧 Configuração da API

### Hugging Face (Opcional mas Recomendado)

1. Crie uma conta em [huggingface.co](https://huggingface.co)
2. Gere uma API key em [Settings → Tokens](https://huggingface.co/settings/tokens)
3. Adicione ao arquivo `.env`:

```env
HUGGING_FACE_API_KEY=sua_chave_aqui
```

**Nota**: O site funciona perfeitamente sem a API, usando conteúdo local de alta qualidade.

## 📱 Funcionalidades Detalhadas

### 🔍 Sistema de Busca
- Digite no campo de busca no header
- Busca em tempo real em todo o conteúdo
- Resultados destacados e clicáveis
- Scroll automático para item selecionado

### 🌓 Modo Escuro/Claro
- Botão no canto superior direito (🌙/☀️)
- Preferência salva automaticamente
- Transição suave entre temas
- Cores otimizadas para ambos os modos

### 📊 Filtros
- **Cursos**: Iniciante, Intermediário, Avançado
- **Notícias**: IA, Segurança, Hardware, Software
- **Documentários**: História, Inovação, Impacto Social

### 🎥 Documentários
- Player do YouTube integrado
- Reprodução direta no site
- Lista curada de documentários educativos
- Informações completas de duração e criador

## 🎨 Personalização

### Alterar Cores
Edite as variáveis CSS em `style.css`:

```css
:root {
    --primary-color: #0066cc;
    --secondary-color: #00d4ff;
    --accent-color: #ff6b6b;
    /* ... */
}
```

### Adicionar Conteúdo
Edite as funções em `script.js`:
- `carregarCursosLocal()` - Adicionar cursos
- `carregarNoticiasLocal()` - Adicionar notícias
- `carregarDocumentariosLocal()` - Adicionar documentários

## 🚀 Performance

- ⚡ Carregamento rápido (< 2s)
- 📦 Tamanho otimizado
- 🎯 Código limpo e bem estruturado
- ♻️ Reutilização eficiente de componentes

## 🔒 Segurança

- ✅ Validação de entrada
- ✅ Sanitização de dados
- ✅ Headers de segurança configurados
- ✅ HTTPS recomendado em produção

## 📈 SEO Otimizado

- ✅ Meta tags completas
- ✅ Schema.org (Organization)
- ✅ Open Graph para redes sociais
- ✅ Sitemap configurável
- ✅ URLs amigáveis

## 🐛 Troubleshooting

### Site não carrega
- Verifique se Node.js está instalado: `node --version`
- Certifique-se de que a porta 3000 está livre
- Execute `npm install` novamente

### API não responde
- Verifique `.env` e `HUGGING_FACE_API_KEY`
- Teste endpoint: `http://localhost:3000/api/status`
- Site funciona sem API (usa conteúdo local)

### Estilos não aplicam
- Limpe cache do navegador (Ctrl+Shift+R)
- Verifique console para erros
- Confirme que `style.css` está carregando

## 📞 Suporte

- 📧 Email: [contato@mgm-tec-gb.com](mailto:contato@mgm-tec-gb.com)
- 🌐 Website: [mgm-tec-gb.com](https://mgm-tec-gb.com)
- 📱 WhatsApp: +244-000-000-000

## 📄 Licença

MIT License - Uso livre para fins educacionais e comerciais.

## 🤝 Contribuições

Contribuições são bem-vindas! 

1. Fork o projeto
2. Crie uma branch (`git checkout -b feature/nova-funcionalidade`)
3. Commit suas mudanças (`git commit -m 'Adiciona nova funcionalidade'`)
4. Push para a branch (`git push origin feature/nova-funcionalidade`)
5. Abra um Pull Request

## 🎓 Créditos

Desenvolvido pela equipe **MGM-TEC GB**

**Fontes de Cursos**:
- Coursera
- FreeCodeCamp
- The Odin Project
- Khan Academy
- AWS Training
- GitHub Learning Lab

**Conteúdo**:
- Notícias: Fontes tecnológicas confiáveis
- Documentários: YouTube Educational Content

## 🌟 Roadmap Futuro

- [ ] Sistema de login/cadastro
- [ ] Progresso de cursos
- [ ] Certificados digitais
- [ ] Fórum de discussão
- [ ] App mobile nativo
- [ ] Integração com mais APIs de IA
- [ ] Gamificação
- [ ] Sistema de recomendações personalizado

---

**MGM-TEC GB** - *Transformando Desafios em Oportunidades* 🚀

Desenvolvido com ❤️ para educação em tecnologia na Guiné-Bissau e além!
