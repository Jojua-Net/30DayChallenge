


const text = document.getElementById("text")
const btn = document.getElementById("btn")
const textOutput = document.getElementById("text-output")


btn.addEventListener("click", () => {
    textOutput.innerText = text.value
    text.value = "" 
})