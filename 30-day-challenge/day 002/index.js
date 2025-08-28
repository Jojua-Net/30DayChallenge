



const hexColorGenBtn = document.getElementById("hexcolorgen")
const hexcolor = document.getElementById("hexcolor")

hexColorGenBtn.addEventListener("click", () => {
    let randomHexColor = "#" + Math.floor(Math.random() * 16777215).toString(16)
    document.body.style.backgroundColor = randomHexColor
    hexcolor.innerText = randomHexColor
})

