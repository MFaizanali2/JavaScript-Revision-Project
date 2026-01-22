let body = document.querySelector("body")
let btn = document.querySelector(".btn")
let p = document.querySelector(".color-box p")

let colors = ["red", "green", "blue", "purple", "orange", "pink", "yellow"];

btn.addEventListener("click", () => {
    let colorRound = Math.floor(Math.random() * colors.length)
    let colorCheck = colors[colorRound]

    body.style.background = colorCheck;
    p.textContent = `Current Color: ${colorCheck}`
})