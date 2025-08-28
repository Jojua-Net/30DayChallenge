


let toDo = []
try {
    toDo = JSON.parse(localStorage.getItem("todo")) || []
} catch (e) {
    toDo = []
}

const toDoList = document.getElementById("todo-list")
const davaleba = document.getElementById("davaleba")
const add = document.getElementById("add")

const renderTodo = () => {
    toDoList.innerHTML = ""

    

    toDo.forEach((task, index) => {
        const li = document.createElement("li")
        li.innerHTML = `
        ${task}

        <button class="delete" data-index="${index}"><i class="fa-solid fa-trash"></i></button>
    `

        toDoList.appendChild(li)
    })
}

toDoList.addEventListener("click", (e) => {
    if (e.target.closest(".delete")) {
        const index = e.target.closest(".delete").dataset.index
        toDo.splice(index, 1)
        localStorage.setItem("todo", JSON.stringify(toDo))
        renderTodo()
    }
})

renderTodo()

davaleba.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        let value = davaleba.value.trim()


        if (value !== "") {
            toDo.push(value)
            localStorage.setItem("todo", JSON.stringify(toDo))
            renderTodo()
        }

        davaleba.value = ""
    }
})

add.addEventListener("click", () => {
    let value = davaleba.value.trim()


    if (value !== "") {
        toDo.push(value)
        localStorage.setItem("todo", JSON.stringify(toDo))
        renderTodo()

    }

    davaleba.value = ""
})