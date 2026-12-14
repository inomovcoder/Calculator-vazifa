class Calculator {
    constructor() {
        this.sonlar = document.querySelectorAll(".num"),
        this.input = document.querySelector(".displayInput")
        this.sign = document.querySelectorAll(".sign")
        this.clearAll = document.querySelector(".c")
        this.deleteOne = document.querySelector(".r")
        this.rest = document.querySelector(".equal")
        this.float = document.querySelector(".dot")
    }

    start() {
        this.sonlar.forEach(son => {
            son.addEventListener("click", () => {
                 this.input.value += son.textContent
            })
        })
    }

operation() {
    let operators = ["+", "-", "X", "÷"]

    this.sign.forEach(btn => {
        btn.addEventListener("click", (event) => {

            let value = this.input.value
            let lastChar = value.slice(-1)
            let newOperator = event.target.textContent

            if (value === "") {
                return
            }

            if (operators.includes(lastChar)) {
                this.input.value = value.slice(0, -1) + newOperator
            } else {
                this.input.value += newOperator
            }

        })
    })
}
    clear(){
        this.clearAll.addEventListener("click", () => {
            this.input.value = ""
        })
    }
    delete(){
        this.deleteOne.addEventListener("click", () => {
            this.input.value = this.input.value.slice(0, -1)
        })
    }

    result(){
        this.rest.addEventListener("click", () => {
          let natija = eval(this.input.value
            .replaceAll("X", "*")
            .replaceAll("÷", "/"))
        if (Number.isInteger(natija)) {
            this.input.value = natija
        }
        else {
            this.input.value = natija.toFixed(2)
        }
    })
    }

    floatNum(){
        this.float.addEventListener("click", () => {
                if(this.input.value.slice(-1) == ""){
                    return
                }
                if(this.input.value.slice(-1) == "."){
                    return
                }
                else{
                    this.input.value += "."
                }
        })
    }
    
}


const calculator = new Calculator()
calculator.start()
calculator.operation()
calculator.clear()
calculator.delete()
calculator.result()
calculator.floatNum()