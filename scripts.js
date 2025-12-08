// ===== IMPORTS DO FIREBASE (V9 - MODULAR) =====
import { 
    initializeApp 
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";

import { 
    getAuth, 
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";


// ===== SUA CONFIGURAÇÃO (USE A SUA QUE JÁ TEM) =====
const firebaseConfig = {
    apiKey: "SUA_API_KEY",
    authDomain: "SEU_AUTH_DOMAIN",
    projectId: "SEU_PROJECT_ID",
    storageBucket: "SEU_STORAGE_BUCKET",
    messagingSenderId: "SEU_SENDER_ID",
    appId: "SEU_APP_ID",
    measurementId: "SEU_MEASUREMENT_ID"
};


// ===== INICIALIZAÇÃO DO APP =====
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);


// ===== FUNÇÃO: CADASTRO =====
export function cadastrar() {
    const email = document.getElementById("cadEmail").value;
    const senha = document.getElementById("cadSenha").value;

    createUserWithEmailAndPassword(auth, email, senha)
        .then(() => {
            alert("Conta criada com sucesso!");
            window.location.href = "index.html";
        })
        .catch((error) => {
            alert(error.message);
        });
}


// ===== FUNÇÃO: LOGIN =====
export function logar() {
    const email = document.getElementById("logEmail").value;
    const senha = document.getElementById("logSenha").value;

    signInWithEmailAndPassword(auth, email, senha)
        .then(() => {
            window.location.href = "home.html";
        })
        .catch((error) => {
            alert("Erro: " + error.message);
        });
}


// ===== VERIFICAR SE USUÁRIO ESTÁ LOGADO =====
export function protegerPagina() {
    onAuthStateChanged(auth, (user) => {
        if (!user) {
            window.location.href = "index.html";
        }
    });
}


// ===== LOGOUT =====
export function sair() {
    signOut(auth);
}