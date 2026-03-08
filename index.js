let display=document.getElementById("display");
let buttons=document.querySelectorAll('button');
const sound=document.querySelector(".soundeffect");
const button=document.querySelectorAll(".button");
let string=0;
let array=Array.from(buttons);
array.forEach(button=>{
    button.addEventListener(`click`,(e)=>{

        sound.currentTime=0;
    sound.play()
        if(e.target.innerHTML=="="){
            string=eval(string);
            display.value=string;
        }
        else if (e.target.innerHTML=="AC"){
            string="";
            display.value=string;

        }
        else if(e.target.innerHTML=="DEL"){
            string=string.substring(0,string.length-1);
            display.value=string;

        }
        else{
            string+=e.target.innerHTML;
            display.value=string;
        }

    })
})

