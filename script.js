/* =========================
   FALLING PETALS
========================= */

function createPetal() {

    const petal = document.createElement("div");

    petal.classList.add("petal");

    petal.style.left = Math.random() * 100 + "vw";

    petal.style.animationDuration =
        (4 + Math.random() * 5) + "s";

    petal.style.transform =
        `rotate(${Math.random() * 360}deg)`;

    const size = 10 + Math.random() * 12;

    petal.style.width = size + "px";
    petal.style.height = size * 1.5 + "px";

    document.getElementById("petals").appendChild(petal);

    setTimeout(() => {
        petal.remove();
    }, 9000);
}


setInterval(createPetal, 350);


/* =========================
   FLOATING HEARTS
========================= */

function createHeart() {

    const heart = document.createElement("div");

    heart.classList.add("heart");

    heart.innerHTML = "❤️";

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.animationDuration =
        (5 + Math.random() * 5) + "s";

    heart.style.fontSize =
        (12 + Math.random() * 18) + "px";

    document.getElementById("hearts").appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 10000);
}


setInterval(createHeart, 1200);


/* =========================
   OPEN GIFT
========================= */

function openGift() {

    const gift = document.getElementById("gift");

    const message =
        document.getElementById("finalMessage");

    gift.classList.add("open");

    setTimeout(() => {

        message.style.display = "block";

        createConfetti();

    }, 600);
}


/* =========================
   CONFETTI
========================= */

function createConfetti() {

    for (let i = 0; i < 80; i++) {

        const confetti =
            document.createElement("div");

        confetti.style.position = "fixed";

        confetti.style.width = "8px";
        confetti.style.height = "14px";

        confetti.style.background =
            getRandomColor();

        confetti.style.left =
            Math.random() * 100 + "vw";

        confetti.style.top = "-20px";

        confetti.style.zIndex = "100";

        confetti.style.transform =
            `rotate(${Math.random() * 360}deg)`;

        document.body.appendChild(confetti);

        const duration =
            2 + Math.random() * 3;

        confetti.animate(

            [
                {
                    transform:
                        "translateY(0) rotate(0deg)"
                },

                {
                    transform:
                        `translateY(110vh) rotate(720deg)`
                }
            ],

            {
                duration: duration * 1000,

                easing: "linear"
            }

        );

        setTimeout(() => {

            confetti.remove();

        }, duration * 1000);
    }
}


/* =========================
   RANDOM CONFETTI COLORS
========================= */

function getRandomColor() {

    const colors = [
        "#ff3864",
        "#ffd84d",
        "#ff8fab",
        "#ffffff",
        "#f59e0b",
        "#c084fc"
    ];

    return colors[
        Math.floor(
            Math.random() * colors.length
        )
    ];
}