# Sistema de Cadastro de Clientes

Um sistema web simples e elegante para cadastro e consulta de clientes, desenvolvido com Node.js, Express e interface moderna responsiva.

## ?? Funcionalidades

- ? **Cadastro de Clientes**: ID automático, nome e data de nascimento
- ?? **Consulta e Pesquisa**: Busca por nome ou ID
- ?? **Edição de Dados**: Atualização de informações dos clientes
- ??? **Exclusão de Clientes**: Remoção com confirmação
- ?? **Interface Responsiva**: Design moderno e adaptável
- ?? **Armazenamento Persistente**: Dados salvos em arquivo JSON
- ?? **Validações**: Client-side e server-side

## ??? Tecnologias Utilizadas

- **Backend**: Node.js + Express.js
- **Frontend**: HTML5, CSS3, JavaScript ES6+
- **Armazenamento**: Arquivo JSON local
- **API**: RESTful endpoints
- **Ícones**: Font Awesome
- **Layout**: CSS Grid + Flexbox

## ?? Instalação

1. **Clone o repositório** (ou use os arquivos do projeto)

2. **Instale as dependências**:
   ```bash
   npm install
   ```

3. **Execute o servidor**:
   ```bash
   npm start
   ```

4. **Acesse a aplicação**:
   ```
   http://localhost:3000
   ```

## ?? Como Usar

### Cadastrar Cliente
1. Preencha o nome completo
2. Selecione a data de nascimento
3. Clique em "Cadastrar Cliente"

### Consultar Clientes
- Todos os clientes são listados automaticamente
- Use a barra de pesquisa para filtrar por nome ou ID
- A idade é calculada automaticamente

### Editar Cliente
1. Clique no botão "Editar" do cliente desejado
2. Modifique os dados no modal
3. Clique em "Salvar Alterações"

### Excluir Cliente
1. Clique no botão "Excluir" do cliente
2. Confirme a ação no alerta

## ?? Estrutura do Projeto

```
clientes/
??? .github/
?   ??? copilot-instructions.md
??? public/
?   ??? index.html          # Página principal
?   ??? styles.css          # Estilos da aplicação
?   ??? script.js           # Lógica frontend
??? data/
?   ??? clientes.json       # Arquivo de dados (criado automaticamente)
??? server.js               # Servidor Express
??? package.json            # Configurações do projeto
??? README.md               # Este arquivo
```

## ?? API Endpoints

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| GET | `/api/clientes` | Lista todos os clientes |
| GET | `/api/clientes/:id` | Busca cliente por ID |
| POST | `/api/clientes` | Cadastra novo cliente |
| PUT | `/api/clientes/:id` | Atualiza cliente |
| DELETE | `/api/clientes/:id` | Exclui cliente |

## ?? Interface

A interface foi desenvolvida com foco na experiência do usuário:

- **Design Moderno**: Gradientes e sombras suaves
- **Responsiva**: Adaptável a diferentes tamanhos de tela
- **Intuitiva**: Ícones e cores para melhor usabilidade
- **Feedback Visual**: Notificações toast e validações em tempo real
- **Acessibilidade**: Estrutura semântica e navegação por teclado

## ?? Validações

### Frontend
- Campos obrigatórios
- Formato de data válido
- Data de nascimento não pode ser futura
- Feedback visual em tempo real

### Backend
- Validação de dados de entrada
- Tratamento de erros
- Respostas HTTP apropriadas
- Logs de erro para debugging

## ?? Executando o Projeto

Para iniciar o servidor de desenvolvimento:

```bash
# Instalar dependências
npm install

# Executar servidor
npm start
```

O servidor será iniciado na porta 3000. Acesse `http://localhost:3000` para usar a aplicação.

## ?? Contribuição

Este é um projeto de demonstração. Sugestões e melhorias são bem-vindas!

## ?? Licença

Este projeto está sob a licença ISC.
