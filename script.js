
const  input =document.getElementById('input');
const input2 =document.getElementById('input2');
const calculate =document.getElementById('calculate');
const result =document.getElementById('result');
const btn =document.getElementById('btn');
const btn1 =document.getElementById('btn1');
const btn2 =document.getElementById('btn2');
const btn3 =document.getElementById('btn3');

btn.addEventListener('click', () => {
    let javob=+input.value + +input2.value;
    result.textContent = `Natija: `+javob;
})

btn1.addEventListener('click', () => {
    let javob=+input.value - +input2.value;
    result.textContent = `Natija: `+javob;
})

btn2.addEventListener('click', () => {
    let javob=+input.value * +input2.value;
    result.textContent = `Natija: `+javob;
})

btn3.addEventListener('click', () => {
    let javob=+input.value / +input2.value;
    result.textContent = `Natija: `+javob;
})
