let input = document.querySelector(".display input");
let operators = document.querySelectorAll(".operator");
let numbers = document.querySelectorAll(".number");
let clear = document.querySelector(".clear");
let equal = document.querySelector(".equal")

let firstNumber;
let operatorfnc;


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
                firstNumber = undefined;
                operatorfnc = undefined;
        })
    }

function handleOperator(){
    operators.forEach(function(button){
        button.addEventListener("click" , function(){
            firstNumber = Number(input.value)
            operatorfnc = button.textContent
            input.value = ""
            
            
        })
    })
        
    }

function result(){
    equal.addEventListener("click" , function(){
       let secondNumber = Number(input.value)
       if(operatorfnc === "+"){
      input.value = (firstNumber + secondNumber)
       }

       else if(operatorfnc === "−"){
        input.value = (firstNumber - secondNumber)
       }

       else if(operatorfnc === "×"){
        input.value = (firstNumber * secondNumber)
       }

       else if(operatorfnc === "÷"){
        input.value = (firstNumber / secondNumber)
       }

    })

}



clearDisplay()
displaynum()
handleOperator()
result()
