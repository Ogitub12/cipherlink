console.log("CipherLink Startup Ready");

// ============================
// 🪖 DETECTION APPAREIL
// ============================
function detectDevice() {
    const ua = navigator.userAgent;

    let result = "🌐 Web";

    if (ua.includes("Android")) result = "🤖 Android détecté";
    else if (ua.includes("Windows")) result = "🪟 Windows détecté";
    else if (ua.includes("iPhone") || ua.includes("iPad")) result = "🍎 iOS détecté";

    const el = document.getElementById("autoDetect");
    if (el) el.innerText = result;
}

detectDevice();

// ============================
// 📦 DOWNLOAD SYSTEM (DEMO)
// ============================
function download(type) {

    let link = "";

    switch (type) {
        case "android":
            link = "downloads/CipherLink.apk";
            break;

        case "windows":
            link = "downloads/CipherLink.exe";
            break;

        case "web":
            link = "index.html";
            break;
    }

    if (link.startsWith("http")) {
        window.location.href = link;
    } else {
        const a = document.createElement("a");
        a.href = link;
        a.download = "";
        a.click();
    }
}

// ============================
// 📲 PWA INSTALL SYSTEM
// ============================
let deferredPrompt = null;

window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredPrompt = e;
});

function installPWA() {
    if (deferredPrompt) {
        deferredPrompt.prompt();

        deferredPrompt.userChoice.then(() => {
            deferredPrompt = null;
        });
    } else {
        alert("📲 Ajoute l'app via : 'Ajouter à l'écran d'accueil'");
    }
}

// ============================
// 🔐 CRYPTO (SIMPLE MAIS PROPRE)
// ============================

// clé dérivée simple (démo startup)
function simpleKey(key) {
    return btoa(key).slice(0, 16);
}

// ENCRYPT
window.encryptData = function () {

    const key = document.getElementById("key").value;
    const data = document.getElementById("data").value;

    if (!data) return alert("Message vide");

    const encoded = btoa(unescape(encodeURIComponent(data)));

    const fakeKey = simpleKey(key);

    const payload = {
        data: encoded,
        key: fakeKey
    };

    document.getElementById("output").innerText =
        "🔐 ENCRYPTED:\n" + JSON.stringify(payload, null, 2);
};

function downloadCipherLink() {

const app = `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<title>CipherLink Vault</title>
<style>
body {
    background:black;
    color:#00ffcc;
    font-family:monospace;
    text-align:center;
    padding:20px;
}
input, button {
    margin:5px;
    padding:10px;
    background:black;
    border:1px solid #00ffcc;
    color:#00ffcc;
}
pre {
    margin-top:20px;
    border:1px solid #00ffcc;
    padding:10px;
}
</style>
</head>

<body>

<h1>🔐 CipherLink Vault</h1>

<input id="data" placeholder="Message"><br>
<input id="key" placeholder="Clé (optionnel)"><br>

<button onclick="encrypt()">ENCRYPT</button>
<button onclick="decrypt()">DECRYPT</button>

<pre id="output"></pre>

<script>

let store = "";

// 🔐 ENCRYPT
function encrypt() {
    const data = document.getElementById("data").value;

    if (!data) return;

    store = btoa(unescape(encodeURIComponent(data)));

    document.getElementById("output").innerText =
    "🔐 ENCRYPTED:\\n" + store;
}

// 🔓 DECRYPT
function decrypt() {

    try {
        const decoded = decodeURIComponent(escape(atob(store)));

        document.getElementById("output").innerText =
        "🔓 DECRYPTED:\\n" + decoded;

    } catch (e) {
        document.getElementById("output").innerText =
        "ERROR";
    }
}

</script>

</body>
</html>`;

    const blob = new Blob([app], { type: "text/html" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "CipherLinkVault.html";
    a.click();

    URL.revokeObjectURL(url);
}

// DECRYPT
window.decryptData = function () {

    const raw = document.getElementById("output").innerText;

    try {
        const payload = JSON.parse(raw.replace("🔐 ENCRYPTED:\n", ""));

        const decoded = decodeURIComponent(escape(atob(payload.data)));

        document.getElementById("output").innerText =
            "🔓 DECRYPTED:\n" + decoded;

    } catch (e) {
        document.getElementById("output").innerText = "ERROR";
    }
};