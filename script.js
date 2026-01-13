let num=0

let ans1=document.getElementById("number1")
let ans2=document.getElementById("number2")
function increaseBy1 () {
    num += 1
    ans1.textContent=num
}
function increaseBy2 () {
    num += 2
    ans1.textContent=num
}
function increaseBy3 () {
    num += 2
    ans1.textContent=num
}


function increaseBy10 () {
    num += 1
    ans2.textContent=num
}
function increaseBy20 () {
    num += 2
    ans2.textContent=num
}
function increaseBy30 () {
    num += 2
    ans2.textContent=num
}

let res=document.getElementById("resetBtn")
function reset () {
    num=0
    ans1.textContent=num
    ans2.textContent=num
}
