let display = document.getElementById("display");
let buttons = document.querySelectorAll('.button'); 
const sound = document.querySelector(".soundeffect");

let string = ""; 

buttons.forEach((button) => {
    button.addEventListener('click', (e) => {
        
        
        if (sound) {
            sound.currentTime = 0;
            sound.play().catch(err => console.log("Audio play blocked by browser", err));
        }

        const btnText = e.target.innerHTML;

        
        if (btnText === "=") {
            try {
                
                string = String(eval(string));
                display.value = string;
            } catch (error) {
                
                display.value = "Error";
                string = ""; 
            }
        } 
        else if (btnText === "AC") {
            string = "";
            display.value = string;
        } 
        else if (btnText === "DEL") {
            string = string.substring(0, string.length - 1);
            display.value = string;
        } 
        else {
            string += btnText;
            display.value = string;
        }
    });
});