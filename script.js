// --- AYARLAR ---
const MY_SOLANA_ADDRESS = "SOLANA_ADRESINIZI_BURAYA_YAZIN"; 

// --- SİSTEM BAŞLIYOR ---
setTimeout(() => {
    new QRCode(document.getElementById("qrcode"), {
        text: MY_SOLANA_ADDRESS,
        width: 140, height: 140
    });
    document.getElementById('my-address').value = MY_SOLANA_ADDRESS;
}, 500);

function register() {
    const u = document.getElementById('username').value;
    const p = document.getElementById('password').value;
    if(!u || !p) return msg("Kullanıcı adı ve şifre girin!", "red");
    
    if(localStorage.getItem('pass_'+u)) return msg("Bu isim zaten alınmış.", "red");
    
    localStorage.setItem('pass_'+u, p);
    localStorage.setItem('bal_'+u, 0);
    msg("Kayıt Başarılı! Giriş yapabilirsiniz.", "#0f0");
}

function login() {
    const u = document.getElementById('username').value;
    const p = document.getElementById('password').value;
    
    // ADMIN GİRİŞİ
    if(u === "akin0000" && p === "1") {
        return openWallet(u, true);
    }
    
    // ÜYE GİRİŞİ
    if(localStorage.getItem('pass_'+u) === p) {
        openWallet(u, false);
    } else {
        msg("Hatalı bilgi!", "red");
    }
}

function openWallet(u, isAdmin) {
    document.getElementById('auth-screen').classList.add('hidden');
    document.getElementById('wallet-screen').classList.remove('hidden');
    
    let roleText = isAdmin ? "YÖNETİCİ (Admin)" : "Üye: " + u;
    document.getElementById('user-role').innerText = roleText;
    if(isAdmin) document.getElementById('user-role').style.color = "red";
    
    localStorage.setItem('curUser', u);
    updateBal(u);
}

function updateBal(u) {
    let bal = localStorage.getItem('bal_'+u) || 0;
    document.getElementById('balance').innerText = bal + " NEIRO";
}

function deposit() {
    const amt = document.getElementById('amount').value;
    if(!amt) return;
    
    const status = document.getElementById('status');
    status.innerText = "Blokzincirinde aranıyor...";
    status.style.color = "yellow";
    
    setTimeout(() => {
        const u = localStorage.getItem('curUser');
        let current = parseFloat(localStorage.getItem('bal_'+u)) || 0;
        let added = amt * 1000; // 1 SOL = 1000 NEIRO
        
        localStorage.setItem('bal_'+u, current + added);
        updateBal(u);
        status.innerText = "Onaylandı! +" + added + " NEIRO";
        status.style.color = "#0f0";
    }, 2000);
}

function copyAddr() {
    const copyText = document.getElementById("my-address");
    copyText.select();
    document.execCommand("copy");
    alert("Kopyalandı");
}

function msg(text, color) {
    const m = document.getElementById('msg');
    m.innerText = text; m.style.color = color;
}

function logout() {
    localStorage.removeItem('curUser');
    location.reload();
}