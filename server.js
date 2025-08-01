const express = require('express');
const fs = require('fs-extra');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;
const CLIENTES_FILE = path.join(__dirname, 'data', 'clientes.json');

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Garantir que o diretório data existe
fs.ensureDirSync(path.dirname(CLIENTES_FILE));

// Função para ler clientes do arquivo JSON
async function lerClientes() {
    try {
        const data = await fs.readJson(CLIENTES_FILE);
        return data || [];
    } catch (error) {
        // Se o arquivo não existir, retorna array vazio
        return [];
    }
}

// Função para salvar clientes no arquivo JSON
async function salvarClientes(clientes) {
    await fs.writeJson(CLIENTES_FILE, clientes, { spaces: 2 });
}

// Função para gerar próximo ID
async function obterProximoId() {
    const clientes = await lerClientes();
    if (clientes.length === 0) return 1;
    const ultimoId = Math.max(...clientes.map(c => c.id));
    return ultimoId + 1;
}

// ROTAS DA API

// GET - Listar todos os clientes
app.get('/api/clientes', async (req, res) => {
    try {
        const clientes = await lerClientes();
        res.json(clientes);
    } catch (error) {
        res.status(500).json({ erro: 'Erro ao buscar clientes' });
    }
});

// GET - Buscar cliente por ID
app.get('/api/clientes/:id', async (req, res) => {
    try {
        const clientes = await lerClientes();
        const cliente = clientes.find(c => c.id === parseInt(req.params.id));
        
        if (!cliente) {
            return res.status(404).json({ erro: 'Cliente não encontrado' });
        }
        
        res.json(cliente);
    } catch (error) {
        res.status(500).json({ erro: 'Erro ao buscar cliente' });
    }
});

// POST - Criar novo cliente
app.post('/api/clientes', async (req, res) => {
    try {
        const { nome, datanascimento } = req.body;
        
        // Validações
        if (!nome || !datanascimento) {
            return res.status(400).json({ erro: 'Nome e data de nascimento são obrigatórios' });
        }
        
        // Validar formato da data
        const data = new Date(datanascimento);
        if (isNaN(data.getTime())) {
            return res.status(400).json({ erro: 'Data de nascimento inválida' });
        }
        
        const clientes = await lerClientes();
        const novoId = await obterProximoId();
        
        const novoCliente = {
            id: novoId,
            nome: nome.trim(),
            datanascimento: datanascimento,
            dataCadastro: new Date().toISOString()
        };
        
        clientes.push(novoCliente);
        await salvarClientes(clientes);
        
        res.status(201).json(novoCliente);
    } catch (error) {
        console.error('Erro ao criar cliente:', error);
        res.status(500).json({ erro: 'Erro ao criar cliente' });
    }
});

// PUT - Atualizar cliente
app.put('/api/clientes/:id', async (req, res) => {
    try {
        const { nome, datanascimento } = req.body;
        const id = parseInt(req.params.id);
        
        if (!nome || !datanascimento) {
            return res.status(400).json({ erro: 'Nome e data de nascimento são obrigatórios' });
        }
        
        // Validar formato da data
        const data = new Date(datanascimento);
        if (isNaN(data.getTime())) {
            return res.status(400).json({ erro: 'Data de nascimento inválida' });
        }
        
        const clientes = await lerClientes();
        const indice = clientes.findIndex(c => c.id === id);
        
        if (indice === -1) {
            return res.status(404).json({ erro: 'Cliente não encontrado' });
        }
        
        clientes[indice] = {
            ...clientes[indice],
            nome: nome.trim(),
            datanascimento: datanascimento,
            dataAtualizacao: new Date().toISOString()
        };
        
        await salvarClientes(clientes);
        res.json(clientes[indice]);
    } catch (error) {
        console.error('Erro ao atualizar cliente:', error);
        res.status(500).json({ erro: 'Erro ao atualizar cliente' });
    }
});

// DELETE - Excluir cliente
app.delete('/api/clientes/:id', async (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const clientes = await lerClientes();
        const indice = clientes.findIndex(c => c.id === id);
        
        if (indice === -1) {
            return res.status(404).json({ erro: 'Cliente não encontrado' });
        }
        
        clientes.splice(indice, 1);
        await salvarClientes(clientes);
        
        res.json({ mensagem: 'Cliente excluído com sucesso' });
    } catch (error) {
        console.error('Erro ao excluir cliente:', error);
        res.status(500).json({ erro: 'Erro ao excluir cliente' });
    }
});

// Rota para servir a página principal
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`?? Servidor rodando na porta ${PORT}`);
    console.log(`?? Acesse: http://localhost:${PORT}`);
});
