welcomeMessage();

function welcomeMessage() {
    let userName = prompt("Please enter your name:");

    if (userName == '' || userName == null) {
        userName = "Guest";
    }
    document.getElementById("welcome-speech").innerText = "Halo, " + userName + "!. " + "Selamat Datang";
    console.log("Halo," + userName + "!." + "Selamat Datang");
}

function validateForm(e) {
    e.preventDefault(); // cegah reload

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;

    if (name === '' || email === '' || message === '') {
    alert('Nama, email, dan pesan wajib diisi.');
    return;
  }

    document.getElementById("output").innerText = "Halo! " + name + " dengan email " + email + "\n Pesan Anda: " + message + " (pesan kamu baru nyampe sini karena webnya belum jadi <3)";
    console.log("Halo!" + name + "dengan email " + email + " Pesan Anda: " + message);
}

let indexCarousel = 0;
function nextSlide() {
    const c = document.getElementById('carousel-cards');
    const total = c.children.length;
    indexCarousel = (indexCarousel + 1) % total;
    c.style.transform = `translateX(-${indexCarousel * 100}%)`;
}

function prevSlide() {
    const c = document.getElementById('carousel-cards');
    const total = c.children.length;
    indexCarousel = (indexCarousel - 1 + total) % total;
    c.style.transform = `translateX(-${indexCarousel * 100}%)`;
}

document.getElementById("submit-btn").addEventListener("click", function () {

    const name = document.getElementById("name").value;
    const gender = document.getElementById("gender").value;
    const message = document.getElementById("message").value;

    document.getElementById("result-name").textContent = name || "-";
    document.getElementById("result-gender").textContent = gender || "-";
    document.getElementById("result-message").textContent = message || "-";
});

