let number = document.querySelector('.number');
let saveEl = document.querySelector('.save');

let count  = 0;
console.log(count);


// function increment(){
//     count =  count+1

//     number.innerText =count
// }
// function reset(){
//     count = 0
//     number.textContent = count;
// }

// function save()
// {
//     let value = count + "-";
//    saveEl.textContent += value;
//     // saveEl.innerText = count;
// }
let dispEl = document.querySelector('.home__score__value');
let dispEl1 = document.querySelector('.guest__score__value');

let homeCount = 0;
let guestCount = 0;
function homeIncrement(num){
    homeCount += num;
    homeDisplay();


}

function guestIncrement(num){
    guestCount += num;
    guestDisplay();


}


function homeDisplay(){

    dispEl.innerText = homeCount;

}
function guestDisplay(){
        dispEl1.innerText = guestCount;


}

function reset(){
    dispEl1.innerText = 0;
    dispEl.innerText = 0
}