let num1=0

let ans1=document.getElementById("number1")
let ans2=document.getElementById("number2")
function increaseBy1 () {
    num1 += 1
    ans1.textContent=num1
}
function increaseBy2 () {
    num1 += 2
    ans1.textContent=num1
}
function increaseBy3 () {
    num1 += 3
    ans1.textContent=num1
}

let num2=0
function increaseBy10 () {
    num2 += 1
    ans2.textContent=num2
}
function increaseBy20 () {
    num2 += 2
    ans2.textContent=num2
}
function increaseBy30 () {
    num2 += 3
    ans2.textContent=num2
}

let res=document.getElementById("resetBtn")
function reset () {
    num1=0
    num2=0
    ans1.textContent=num1
    ans2.textContent=num2
}
