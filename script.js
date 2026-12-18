
function showMessage() {
    document.getElementById("message").innerHTML =
        "You are someone truly special! ❤️✨";
}

function secretYes() {
    document.getElementById("surpriseCard").style.display = "block";
}

function secretLater() {
    document.getElementById("surpriseCard").style.display = "none";
    alert("Hehe! Take your time... The surprise will wait for you! 🙈💕");
}

function openEnvelope() {
    const letter = document.getElementById("letter");
    letter.classList.add("open");

    document.querySelector(".envelope p").innerHTML =
        "Your little letter is open! 💗";
}

function finalSurprise() {
    document.getElementById("finalMessage").style.display = "block";

    for (let i = 0; i < 15; i++) {
        const heart = document.createElement("span");
        heart.innerHTML = "❤️";
        heart.className = "burst-heart";
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.animationDelay = Math.random() * 0.5 + "s";

        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 2500);
    }
}

const titleText = "Hey, You! ❤️";
let titleIndex = 0;

function typeTitle() {
    if (titleIndex < titleText.length) {
        document.getElementById("mainTitle").textContent +=
            titleText.charAt(titleIndex);

        titleIndex++;
        setTimeout(typeTitle, 120);
    }
}

window.onload = typeTitle;
