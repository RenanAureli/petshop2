// script.js - funções JS para Fase 2
// saudacao: exibe uma saudação baseada na hora do dia
function saudacao() {
    const el = document.getElementById('saudacao');
    if (!el) return;
    const hora = new Date().getHours();
    let msg = '';
    if (hora < 12) msg = 'Bom dia! 🐾 Bem-vindo ao Petshop Feliz.';
    else if (hora < 18) msg = 'Boa tarde! 🐶 Bem-vindo ao Petshop Feliz.';
    else msg = 'Boa noite! 🐱 Bem-vindo ao Petshop Feliz.';
    el.textContent = msg;
}

// validarFormulario: valida alguns campos básicos antes de "enviar"
function validarFormulario(e) {
    e.preventDefault();
    const form = document.getElementById('formCadastro');
    const nome = form.nome.value.trim();
    const email = form.email.value.trim();
    const cpf = form.cpf.value.trim();
    const servico = form.servico.value;
    const data = form.data.value;
    const hora = form.hora.value;

    // checagem simples
    if (!nome || !email || !cpf || !servico || !data || !hora) {
        alert('Por favor, preencha todos os campos obrigatórios.');
        return false;
    }

    // validar formato de CPF básico (apenas regex de formato)
    const cpfRegex = /^\d{3}\.\d{3}\.\d{3}-\d{2}$/;
    if (!cpfRegex.test(cpf)) {
        alert('CPF inválido. Use o formato 000.000.000-00');
        return false;
    }

    // validar data: não aceitar data passada
    const hoje = new Date();
    const dataEscolhida = new Date(data + 'T' + hora);
    if (dataEscolhida < hoje) {
        alert('Selecione uma data/hora futura para o agendamento.');
        return false;
    }

    // se passou nas validações, processa envio simulado
    mostrarConfirmacao(form);
    form.reset();
    return false;
}

// mostrarConfirmacao: exibe resumo do agendamento
function mostrarConfirmacao(form) {
    const msgEl = document.getElementById('mensagemConfirm');
    const nome = form.nome.value.trim();
    const nomePet = form.nomePet.value.trim();
    const servico = form.servico.value;
    const metodo = form.metodo ? (form.metodo.value) : (document.querySelector('input[name="metodo"]:checked') ? document.querySelector('input[name="metodo"]:checked').value : '');
    const data = form.data.value;
    const hora = form.hora.value;
    const texto = `Agendamento recebido: ${servico} para ${nomePet} (tutor: ${nome}) em ${data} às ${hora}. Método: ${metodo}. Entraremos em contato por e-mail.`;
    msgEl.innerText = texto;
    // opção: mostrar alerta visual por alguns segundos
    msgEl.className = 'alert alert-success p-3';
    // foco para leitores de tela
    msgEl.focus();
}
