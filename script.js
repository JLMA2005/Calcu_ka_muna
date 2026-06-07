const display = document.getElementById("display");
const resultBox = document.getElementById("resultBox");

function appendValue(value){
    display.value += value;
}

function clearDisplay(){
    display.value = "";
    resultBox.innerHTML = "";
}

function calculate(){
    try{
        const result = eval(display.value);

        resultBox.innerHTML = `
            <h3>Result: ${result}</h3>

            <video controls autoplay>
                <source src="whatif.mp4" type="video/mp4">
                Your browser does not support the video tag.
            </video>
        `;
    }
    catch(error){
        resultBox.innerHTML = `
            <h3>❌ Invalid Input</h3>
        `;
    }
}