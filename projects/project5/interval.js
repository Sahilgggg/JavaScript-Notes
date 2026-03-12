// here we have to do folloing things
// first make a function thate generates random colors
// second make a fucnition that appy random colors hex value to the backgroud
// then assigen the set intereval
// make start and stop function
// add eventListners
const randomcolor = function(){
    const hex = '0123456789ABCDEF'
    let color = '#'
    for (let i = 0; i < 6; i++) {
        color += hex[Math.floor(Math.random() * 16)];
     }
     return color;
}
const changecolor = function(){
    document.querySelector('body').style.backgroundColor = randomcolor();
}
let interevalId;
const startchangingcolor = function(){
    if (!interevalId) {
      interevalId =  setInterval(changecolor,1000);
    }
}
const stopchangingcolor = function(){
    clearInterval(interevalId);
    interevalId = null;
}
document.querySelector('#start').addEventListener('click',startchangingcolor);
document.getElementById('stop').addEventListener('click',stopchangingcolor);