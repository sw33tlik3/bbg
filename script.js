function createConfetti() {
    const wrapper = document.getElementById('confetti-wrapper');
    const colors = [' #9b1e3f', '#ac3663', '#e8828a', '#fa2a55', '#e83256'];

    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        const x = (Math.random() - 0.5) * 800;
        const y = (Math.random() - 0.5) * 800;
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.setProperty('--x', `${x}px`);
        confetti.style.setProperty('--y', `${y}px`);
        confetti.style.left = '50%';
        confetti.style.top = '50%';
        wrapper.appendChild(confetti);
        setTimeout(() => confetti.remove(), 3500);
    }
}

function checkName() {
    const userInput = document.getElementById("nameInput").value.trim().toLowerCase();
    const validNames = ["lylia", "ليليا", "yomna's girlfriend"];

    if (validNames.includes(userInput)) {
    document.body.style.backgroundImage = "url('p.jpg')";
        document.getElementById("quiz-section").classList.add("hidden");
        document.getElementById("result-section").classList.remove("hidden");
        document.getElementById("wishMessage").innerHTML = "Happy Birthday baby !!! <br> I wish you the happiest <br>day of your life hun !! <br> you are the best girlfriend ever !! <br> mawah ( ˶˘ ³˘(ˊᗜˋ*)!♡ <br> &nbsp;&nbsp; ༝༚༝༚";
        createConfetti();
    } else {
        alert("f u dont touch my gf's stuff !! ٩(ˋᗣˊ*)و ");
    }
}