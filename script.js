let input = document.getElementById('inputBox');
let buttons = document.querySelectorAll('button');

let string = "";
// let arr = Array.from(buttons);

// arr.forEach(button => {
const handleInput = (value) => {

    if (value === '=') 
    {
        try
        {
            string = eval(string);
            input.value = string;
        } 
        
        catch (err)
        {
            input.value = "Error";
            string = "";
        }
    } 
    
    else if (value === 'AC') 
    {
        string = "";
        input.value = string;
    } 
    
    else if (value === 'DEL')
    {
        string = string.toString().substring(0, string.length - 1);
        input.value = string;
    } 
    
    else
    {
        string += value;
        input.value = string;
    }
};

buttons.forEach(button => {
    button.addEventListener('click', (e) => {
        handleInput(e.target.innerHTML);
    });
});

window.addEventListener('keydown', (e) => {
    const key = e.key;

    if (/[0-9]/.test(key) || ['+', '-', '*', '/', '.', '%'].includes(key))
    {
        e.preventDefault();
        handleInput(key);
    }

    if (key === "Enter" || key === "=")
    {
        e.preventDefault();
        handleInput("=");
    }

    if (key === "Backspace")
    {
        e.preventDefault();
        handleInput("DEL");
    }

    if (key === "Escape")
    {
        e.preventDefault();
        handleInput("AC");
    }
});