// ===== CADASTRO =====
function handleCadastro(event) {
    event.preventDefault();
    
    const nome = document.getElementById("cadNome").value.trim();
    const email = document.getElementById("cadEmail").value.trim();
    const senha = document.getElementById("cadSenha").value;
    const senhaConfirm = document.getElementById("cadSenhaConfirm").value;

    // Validações
    if (!nome || !email || !senha) {
        showAlert("Por favor, preencha todos os campos!", "error");
        return false;
    }

    if (senha.length < 6) {
        showAlert("A senha deve ter no mínimo 6 caracteres!", "error");
        return false;
    }

    if (senha !== senhaConfirm) {
        showAlert("As senhas não coincidem!", "error");
        return false;
    }

    // Verificar se email já existe
    if (localStorage.getItem("userEmail")) {
        showAlert("Este email já está cadastrado!", "error");
        return false;
    }

    // Salvar dados
    localStorage.setItem("userEmail", email);
    localStorage.setItem("userSenha", senha);
    localStorage.setItem("userNome", nome);
    localStorage.setItem("logado", "false");

    showAlert("✅ Cadastro realizado com sucesso! Redirecionando para login...", "success");
    
    setTimeout(() => {
        window.location.href = "index.html";
    }, 1500);

    return false;
}

// ===== LOGIN =====
function handleLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById("logEmail").value.trim();
    const senha = document.getElementById("logSenha").value;

    if (!email || !senha) {
        showAlert("Por favor, preencha email e senha!", "error");
        return false;
    }

    const emailSalvo = localStorage.getItem("userEmail");
    const senhaSalva = localStorage.getItem("userSenha");

    if (email === emailSalvo && senha === senhaSalva) {
        localStorage.setItem("logado", "true");
        showAlert("✅ Login realizado com sucesso!", "success");
        
        setTimeout(() => {
            window.location.href = "home.html";
        }, 1000);
    } else {
        showAlert("❌ Email ou senha incorretos!", "error");
    }

    return false;
}

// ===== PROTEGER PÁGINA (verificar se está logado) =====
function protegerPagina() {
    if (localStorage.getItem("logado") !== "true") {
        showAlert("Você precisa fazer login para acessar esta página!", "warning");
        setTimeout(() => {
            window.location.href = "index.html";
        }, 1500);
    }
}

// ===== LOGOUT / SAIR =====
function sair() {
    if (confirm("Tem certeza que deseja sair?")) {
        localStorage.setItem("logado", "false");
        showAlert("👋 Até logo! Você foi desconectado.", "info");
        
        setTimeout(() => {
            window.location.href = "index.html";
        }, 1000);
    }
}

// ===== ALERT CUSTOMIZADO =====
function showAlert(message, type = "info") {
    // Remove alert anterior se existir
    const existingAlert = document.querySelector('.custom-alert');
    if (existingAlert) {
        existingAlert.remove();
    }

    const alertBox = document.createElement('div');
    alertBox.className = `custom-alert alert-${type}`;
    alertBox.innerHTML = message;
    alertBox.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 16px 24px;
        border-radius: 8px;
        background: ${getAlertColor(type)};
        color: white;
        font-weight: 600;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 10000;
        animation: slideIn 0.3s ease-out;
        max-width: 400px;
    `;

    document.body.appendChild(alertBox);

    setTimeout(() => {
        alertBox.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => alertBox.remove(), 300);
    }, 3000);
}

function getAlertColor(type) {
    const colors = {
        success: '#22c55e',
        error: '#ef4444',
        warning: '#f59e0b',
        info: '#6366f1'
    };
    return colors[type] || colors.info;
}

// ===== ANIMAÇÕES CSS =====
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(500px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(500px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Export functions for use when this file is imported as an ES module
export { handleCadastro, handleLogin, protegerPagina, sair };