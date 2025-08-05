
const ADMIN_PASS = "Cyberadmin123";

function login() {
    const inputPass = document.getElementById("adminPassword").value;
    if (inputPass === ADMIN_PASS) {
        document.getElementById("loginPanel").style.display = "none";
        document.getElementById("mainContent").style.display = "block";
    } else {
        alert("Incorrect password");
    }
}

function saveRateList() {
    alert("Rate list saved (in this version, it's not stored permanently).");
}

function resetRateList() {
    location.reload();
}

function toggleChat() {
    const panel = document.getElementById("chatPanel");
    panel.style.display = (panel.style.display === "block") ? "none" : "block";
}

function sendMessage() {
    const msgBox = document.getElementById("userMessage");
    const chat = document.getElementById("chatMessages");
    if (msgBox.value.trim() !== "") {
        const msg = document.createElement("div");
        msg.textContent = "You: " + msgBox.value;
        chat.appendChild(msg);
        msgBox.value = "";
    }
}
