// Variáveis globais
let clientes = [];
let clienteEditando = null;

// Elementos DOM
const clienteForm = document.getElementById('clienteForm');
const editForm = document.getElementById('editForm');
const clientesLista = document.getElementById('clientesLista');
const searchInput = document.getElementById('searchInput');
const editModal = document.getElementById('editModal');
const toast = document.getElementById('toast');
const toastMessage = document.getElementById('toastMessage');
const btnLimpar = document.getElementById('btnLimpar');

// Event Listeners
document.addEventListener('DOMContentLoaded', function() {
    carregarClientes();
    
    // Form de cadastro
    clienteForm.addEventListener('submit', cadastrarCliente);
    
    // Form de edição
    editForm.addEventListener('submit', salvarEdicao);
    
    // Botão limpar
    btnLimpar.addEventListener('click', limparFormulario);
    
    // Pesquisa
    searchInput.addEventListener('input', filtrarClientes);
    
    // Modal
    const closeModal = document.querySelector('.close');
    closeModal.addEventListener('click', fecharModal);
    
    window.addEventListener('click', function(event) {
        if (event.target === editModal) {
            fecharModal();
        }
    });
});

// Função para mostrar notificação
function mostrarToast(mensagem, tipo = 'success') {
    toastMessage.textContent = mensagem;
    toast.className = `toast ${tipo}`;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Função para formatar data
function formatarData(data) {
    const date = new Date(data);
    return date.toLocaleDateString('pt-BR');
}

// Função para calcular idade
function calcularIdade(dataNascimento) {
    const hoje = new Date();
    const nascimento = new Date(dataNascimento);
    let idade = hoje.getFullYear() - nascimento.getFullYear();
    const mes = hoje.getMonth() - nascimento.getMonth();
    
    if (mes < 0 || (mes === 0 && hoje.getDate() < nascimento.getDate())) {
        idade--;
    }
    
    return idade;
}

// Função para carregar clientes da API
async function carregarClientes() {
    try {
        mostrarLoading();
        const response = await fetch('/api/clientes');
        
        if (!response.ok) {
            throw new Error('Erro ao carregar clientes');
        }
        
        clientes = await response.json();
        renderizarClientes(clientes);
    } catch (error) {
        console.error('Erro:', error);
        mostrarToast('Erro ao carregar clientes', 'error');
        mostrarEstadoVazio('Erro ao carregar clientes');
    }
}

// Função para mostrar loading
function mostrarLoading() {
    clientesLista.innerHTML = `
        <div class="loading">
            <div class="spinner"></div>
        </div>
    `;
}

// Função para mostrar estado vazio
function mostrarEstadoVazio(mensagem = 'Nenhum cliente cadastrado') {
    clientesLista.innerHTML = `
        <div class="empty-state">
            <i class="fas fa-users"></i>
            <p>${mensagem}</p>
        </div>
    `;
}

// Função para renderizar lista de clientes
function renderizarClientes(clientesParaRenderizar) {
    if (!clientesParaRenderizar || clientesParaRenderizar.length === 0) {
        mostrarEstadoVazio();
        return;
    }
    
    const html = clientesParaRenderizar.map(cliente => `
        <div class="cliente-item" data-id="${cliente.id}">
            <div class="cliente-info">
                <div class="cliente-dados">
                    <h3><i class="fas fa-user"></i> ${cliente.nome}</h3>
                    <p><i class="fas fa-calendar-alt"></i> ${formatarData(cliente.datanascimento)} (${calcularIdade(cliente.datanascimento)} anos)</p>
                    <p><i class="fas fa-id-card"></i> ID: ${cliente.id}</p>
                </div>
                <div class="cliente-acoes">
                    <button class="btn btn-edit" onclick="editarCliente(${cliente.id})">
                        <i class="fas fa-edit"></i> Editar
                    </button>
                    <button class="btn btn-danger" onclick="excluirCliente(${cliente.id})">
                        <i class="fas fa-trash"></i> Excluir
                    </button>
                </div>
            </div>
        </div>
    `).join('');
    
    clientesLista.innerHTML = html;
}

// Função para cadastrar cliente
async function cadastrarCliente(event) {
    event.preventDefault();
    
    const formData = new FormData(clienteForm);
    const dados = {
        nome: formData.get('nome').trim(),
        datanascimento: formData.get('datanascimento')
    };
    
    // Validações
    if (!dados.nome) {
        mostrarToast('Nome é obrigatório', 'error');
        return;
    }
    
    if (!dados.datanascimento) {
        mostrarToast('Data de nascimento é obrigatória', 'error');
        return;
    }
    
    // Validar se a data não é futura
    const hoje = new Date();
    const dataNasc = new Date(dados.datanascimento);
    if (dataNasc > hoje) {
        mostrarToast('Data de nascimento não pode ser futura', 'error');
        return;
    }
    
    try {
        const response = await fetch('/api/clientes', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(dados)
        });
        
        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.erro || 'Erro ao cadastrar cliente');
        }
        
        const novoCliente = await response.json();
        clientes.push(novoCliente);
        renderizarClientes(clientes);
        limparFormulario();
        mostrarToast('Cliente cadastrado com sucesso!');
        
    } catch (error) {
        console.error('Erro:', error);
        mostrarToast(error.message, 'error');
    }
}

// Função para limpar formulário
function limparFormulario() {
    clienteForm.reset();
    document.getElementById('nome').focus();
}

// Função para filtrar clientes
function filtrarClientes() {
    const termo = searchInput.value.toLowerCase().trim();
    
    if (!termo) {
        renderizarClientes(clientes);
        return;
    }
    
    const clientesFiltrados = clientes.filter(cliente => 
        cliente.nome.toLowerCase().includes(termo) ||
        cliente.id.toString().includes(termo)
    );
    
    renderizarClientes(clientesFiltrados);
}

// Função para editar cliente
function editarCliente(id) {
    const cliente = clientes.find(c => c.id === id);
    if (!cliente) {
        mostrarToast('Cliente não encontrado', 'error');
        return;
    }
    
    clienteEditando = cliente;
    
    // Preencher formulário de edição
    document.getElementById('editId').value = cliente.id;
    document.getElementById('editNome').value = cliente.nome;
    document.getElementById('editDatanascimento').value = cliente.datanascimento;
    
    // Mostrar modal
    editModal.style.display = 'block';
    document.getElementById('editNome').focus();
}

// Função para salvar edição
async function salvarEdicao(event) {
    event.preventDefault();
    
    const formData = new FormData(editForm);
    const dados = {
        nome: formData.get('nome').trim(),
        datanascimento: formData.get('datanascimento')
    };
    
    const id = parseInt(document.getElementById('editId').value);
    
    // Validações
    if (!dados.nome) {
        mostrarToast('Nome é obrigatório', 'error');
        return;
    }
    
    if (!dados.datanascimento) {
        mostrarToast('Data de nascimento é obrigatória', 'error');
        return;
    }
    
    // Validar se a data não é futura
    const hoje = new Date();
    const dataNasc = new Date(dados.datanascimento);
    if (dataNasc > hoje) {
        mostrarToast('Data de nascimento não pode ser futura', 'error');
        return;
    }
    
    try {
        const response = await fetch(`/api/clientes/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(dados)
        });
        
        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.erro || 'Erro ao atualizar cliente');
        }
        
        const clienteAtualizado = await response.json();
        
        // Atualizar lista local
        const indice = clientes.findIndex(c => c.id === id);
        if (indice !== -1) {
            clientes[indice] = clienteAtualizado;
        }
        
        renderizarClientes(clientes);
        fecharModal();
        mostrarToast('Cliente atualizado com sucesso!');
        
    } catch (error) {
        console.error('Erro:', error);
        mostrarToast(error.message, 'error');
    }
}

// Função para fechar modal
function fecharModal() {
    editModal.style.display = 'none';
    clienteEditando = null;
}

// Função para excluir cliente
async function excluirCliente(id) {
    const cliente = clientes.find(c => c.id === id);
    if (!cliente) {
        mostrarToast('Cliente não encontrado', 'error');
        return;
    }
    
    if (!confirm(`Tem certeza que deseja excluir o cliente "${cliente.nome}"?`)) {
        return;
    }
    
    try {
        const response = await fetch(`/api/clientes/${id}`, {
            method: 'DELETE'
        });
        
        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.erro || 'Erro ao excluir cliente');
        }
        
        // Remover da lista local
        clientes = clientes.filter(c => c.id !== id);
        renderizarClientes(clientes);
        mostrarToast('Cliente excluído com sucesso!');
        
    } catch (error) {
        console.error('Erro:', error);
        mostrarToast(error.message, 'error');
    }
}

// Função para validar formulário em tempo real
function adicionarValidacaoTemporal() {
    const campos = document.querySelectorAll('input[required]');
    
    campos.forEach(campo => {
        campo.addEventListener('blur', function() {
            if (!this.value.trim()) {
                this.style.borderColor = '#dc3545';
            } else {
                this.style.borderColor = '#4CAF50';
            }
        });
        
        campo.addEventListener('input', function() {
            if (this.style.borderColor === 'rgb(220, 53, 69)') {
                this.style.borderColor = '#e1e5e9';
            }
        });
    });
}

// Inicializar validação temporal quando o DOM carregar
document.addEventListener('DOMContentLoaded', adicionarValidacaoTemporal);
