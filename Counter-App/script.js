let count = document.getElementById("count")
let value = 0

document.querySelector(".increase").addEventListener("click", ()=>{
    value ++;
    count.textContent = value
})

document.querySelector(".decrease").addEventListener("click", ()=>{
    value --;
    count.textContent = value
})

document.querySelector(".reset").addEventListener("click", ()=>{
    count.textContent = 0
})