const firstNum = document.querySelector(".first")
const secondNum = document.querySelector(".second")
const compareBtn = document.querySelector(".compare")
const result = document.querySelector("span")

function compare() {
    const numA = Number(firstNum.value)
    const numB = Number(secondNum.value)

    if (firstNum.value ==="" || secondNum.value ==="") {
        alert ("Incorrect value")
        return
    }
    
    switch (true){

        case numA > numB:
            result.innerText = ">"
            break

        case numA < numB:
            result.innerText = "<"
            break

        case numA === numB:
            result.innerText = "="
            break

    }
}

compareBtn.addEventListener("click", compare)