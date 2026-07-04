let input = document.querySelector(".display input");
let buttons = document.querySelectorAll(".btn");
let operators = document.querySelectorAll(".operator");
let numbers = document.querySelectorAll(".number");
let clear = document.querySelector(".clear");



function displaynum(){
    numbers.forEach(function(button){
        button.addEventListener("click" , function(){
            let currentDisplay = input.value + button.textContent
           input.value = currentDisplay
        })

    })

}
function clearDisplay(){    
        clear.addEventListener("click" , function(){
                input.value = ""
        })
    }

clearDisplay()
displaynum()
