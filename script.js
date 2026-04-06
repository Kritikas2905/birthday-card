function openCard() {
    let card = document.querySelector('.card');
    card.classList.toggle('open');

    // Music play
    let music = document.getElementById("music");
    music.play();
}

// QR Code generate
new QRCode(document.getElementById("qrcode"), {
    text: "https://your-link.com", // 👈 apna link yaha daalo
    width: 120,
    height: 120
});