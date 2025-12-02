// Comentários explicativos no código nos pontos de relevância [cite: 19]

// 1. Obter o formulário pelo seu ID
const formContato = document.getElementById('form-contato');
// 2. Obter o elemento onde a mensagem de status será exibida
const statusMensagem = document.getElementById('mensagem-status');

// Adiciona um "ouvinte" de evento para quando o formulário for submetido
formContato.addEventListener('submit', function(event) {
    // Previne o comportamento padrão de recarregar a página ao submeter o formulário
    event.preventDefault(); 

    // Chama a função de validação [cite: 58]
    if (validarFormulario()) {
        // Se a validação for bem-sucedida, simula o envio [cite: 60]
        simularEnvio();
    }
});

/**
 * Função para validar se todos os campos estão preenchidos e se o e-mail é válido.
 * @returns {boolean} Retorna true se a validação passar, false caso contrário.
 */
function validarFormulario() {
    // Obter os valores dos campos
    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const mensagem = document.getElementById('mensagem').value.trim();
    
    // Expressão regular simples para verificar o formato do e-mail [cite: 59]
    // Pelo menos um caractere @ pelo menos um ponto
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; 

    // 1. Validação de campos vazios [cite: 58]
    if (nome === '' || email === '' || mensagem === '') {
        alert('Por favor, preencha todos os campos do formulário.'); // Mensagem de erro [cite: 61]
        return false;
    }

    // 2. Validação do formato do e-mail [cite: 59]
    if (!regexEmail.test(email)) {
        alert('Por favor, insira um endereço de e-mail válido (ex: usuario@dominio.com).'); // Mensagem de erro [cite: 61]
        return false;
    }

    // Se passou por todas as verificações, a validação é bem-sucedida
    return true;
}

/**
 * Função para simular o envio do formulário, limpando os campos e exibindo uma mensagem de sucesso.
 * [cite: 60]
 */
function simularEnvio() {
    // Limpar os campos do formulário [cite: 60]
    document.getElementById('nome').value = '';
    document.getElementById('email').value = '';
    document.getElementById('mensagem').value = '';
    
    // Exibir a mensagem de confirmação na tela [cite: 60, 61]
    statusMensagem.textContent = '✅ Mensagem enviada com sucesso! Em breve, entrarei em contato.';
    statusMensagem.style.display = 'block';
    
    // Ocultar a mensagem de sucesso após alguns segundos
    setTimeout(() => {
        statusMensagem.style.display = 'none';
    }, 5000); // 5 segundos
}

// Sugestão opcional: Adicionar uma interação simples, como uma classe no menu para destacar o link ativo
// Embora a navegação por âncora já seja uma interação. [cite: 62]
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function() {
        // Remove 'ativo' de todos
        document.querySelectorAll('nav a').forEach(a => a.classList.remove('ativo'));
        // Adiciona 'ativo' apenas no link clicado
        this.classList.add('ativo');
    });
});