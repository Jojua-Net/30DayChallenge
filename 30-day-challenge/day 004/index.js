

const count = document.getElementById("count")
const plus = document.getElementById("plus")
const minus = document.getElementById("minus")
const reset = document.getElementById("reset")

let countt = parseInt(localStorage.getItem("count")) || 0


count.innerText = countt

plus.addEventListener("click", () => {
    countt++
    count.innerText = countt
    localStorage.setItem("count", countt)
})

minus.addEventListener("click", () => {
    countt--
    count.innerText = countt
    localStorage.setItem("count", countt)
})

reset.addEventListener("click", () => {
    countt = 0
    count.innerText = countt
    localStorage.setItem("count", countt)
})

