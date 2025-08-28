

const myBtn = document.getElementById("mybtn")
let clickCount = 0

myBtn.addEventListener("click", () => {
    clickCount++

    switch (clickCount) {
        case 1:
            myBtn.innerText = "როგორ ხარ?"
            break
        case 2:
            myBtn.innerText = "გამარჯობა"
            break
        case 3:
            myBtn.innerText = "კარგად შენ?"
            break
        case 4:
            myBtn.innerText = "კარგია მეც კარგად"
            break

        default:
            clickCount = 0
            myBtn.innerText = "გამარჯობა"
        
    }
})