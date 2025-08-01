# ?? Guia de Deploy - Sistema de Clientes

Este guia mostra como colocar sua aplicação online gratuitamente usando diferentes plataformas.

## ?? Preparação (Já Configurado)

? **Arquivo `.gitignore`** criado  
? **Variável `PORT` configurada** para produção  
? **Scripts npm** definidos  
? **Engines** especificadas no package.json  

## ?? Opção 1: Render (Recomendado)

### Vantagens:
- ? **750 horas gratuitas/mês**
- ? **SSL automático**
- ? **Deploy automático do GitHub**
- ? **Suporte completo Node.js**

### Passos:

1. **Crie uma conta no GitHub** (se não tiver)
   - Acesse: https://github.com

2. **Suba seu código para GitHub**:
   ```bash
   git init
   git add .
   git commit -m "Sistema de cadastro de clientes"
   git branch -M main
   git remote add origin https://github.com/SEU-USUARIO/sistema-clientes.git
   git push -u origin main
   ```

3. **Crie conta no Render**:
   - Acesse: https://render.com
   - Faça login com GitHub

4. **Criar novo Web Service**:
   - Clique em "New" ? "Web Service"
   - Conecte seu repositório GitHub
   - Configure:
     - **Name**: `sistema-clientes`
     - **Environment**: `Node`
     - **Build Command**: `npm install`
     - **Start Command**: `npm start`

5. **Deploy automático**:
   - Render fará deploy automaticamente
   - URL será: `https://sistema-clientes-XXXX.onrender.com`

---

## ?? Opção 2: Railway

### Vantagens:
- ? **$5 créditos mensais gratuitos**
- ? **Deploy simples**
- ? **Banco de dados incluído**

### Passos:

1. **Suba código no GitHub** (mesmo processo acima)

2. **Crie conta no Railway**:
   - Acesse: https://railway.app
   - Login com GitHub

3. **Novo Projeto**:
   - "New Project" ? "Deploy from GitHub repo"
   - Selecione seu repositório
   - Deploy automático iniciará

---

## ?? Opção 3: Vercel

### Vantagens:
- ? **Gratuito ilimitado**
- ? **Muito rápido**
- ? **Global CDN**

### Passos:

1. **Suba código no GitHub** (mesmo processo)

2. **Crie conta no Vercel**:
   - Acesse: https://vercel.com
   - Login com GitHub

3. **Novo Projeto**:
   - "New Project"
   - Import seu repositório
   - Vercel detectará Node.js automaticamente

---

## ?? Comandos Git (Primeira vez)

Se ainda não iniciou o Git:

```bash
# Inicializar repositório
git init

# Adicionar arquivos
git add .

# Primeiro commit
git commit -m "Sistema de cadastro de clientes completo"

# Conectar com GitHub (substitua SEU-USUARIO e NOME-REPO)
git remote add origin https://github.com/SEU-USUARIO/sistema-clientes.git

# Enviar código
git branch -M main
git push -u origin main
```

## ?? Atualizações Futuras

Para atualizar a aplicação online:

```bash
# Fazer alterações nos arquivos
# Salvar alterações
git add .
git commit -m "Descrição da alteração"
git push
```

O deploy será automático em todas as plataformas!

## ?? Recomendação

**Use o Render** porque:
- ? Mais simples para iniciantes
- ? 750 horas gratuitas (suficiente para testes)
- ? SSL automático
- ? Deploy automático
- ? Logs completos
- ? Não precisa cartão de crédito

## ?? Links Úteis

- **Render**: https://render.com
- **Railway**: https://railway.app  
- **Vercel**: https://vercel.com
- **GitHub**: https://github.com

## ?? Importante

- Todas são **100% gratuitas** para projetos pequenos
- **GitHub é obrigatório** para todas
- **Deploy automático** a cada push
- **HTTPS automático** em todas
