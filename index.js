const inputString = str => str.split('').reverse().join('');
const inputPalindrome =   num => num.toLowerCase().split('').reverse().join('') === num.toLowerCase();
const totalTip = (subTotal, tipPercentage) => subTotal *(tipPercentage / 100);


document.addEventListener("DOMContentLoaded", () =>{


    //Reverse Section
    const userInput = document.getElementById("reverseInput");
    const reverseButton = document.getElementById("reverse");
    const reveOutput = document.getElementById("reversedOutput");

    const reversedClicked = () =>{
        const text = userInput.value;
        if (text.trim() === "") {
            reveOutput.textContent = "Please enter a valid string.";
            return;
        } else {
            const reversed = inputString(text);
            reveOutput.textContent = reversed;
        }
    };
    reverseButton.addEventListener("click", reversedClicked);

    userInput.addEventListener("input", (event) => {
        reverseButton.disabled = event.target.value.trim() === "";
    });
    
    
    //Palindrome Section
    const paliInput = document.getElementById("numInput");
    const paliButton = document.getElementById("paliButton");
    const paliOutput = document.getElementById("paliOut");

    const poliClicked = () =>{
        const nums = paliInput.value;
        if (nums.trim() === ""){
            paliOutput.textConten = "Please enter a valid number sequence."
        }else{
            const pali = inputPalindrome(nums);
            paliOutput.textContent = pali;
        }
    };
    
    paliButton.addEventListener("click", poliClicked);
     
    paliInput.addEventListener("input", (event) => {
        paliButton.disabled = event.target.value.trim() === "";
    });

    //Subtotal Section
    const subTotal = document.getElementById("subTotalInput");
    const tipPercentage = document.getElementById("tipPercentage");
    const subButton = document.getElementById("subTotalButton");
    const subOut = document.getElementById("totalAmount");
    const tipOut = document.getElementById("tipTotal");

    const subClicked = () =>{

        const subAmount = subTotal.value;
        const tip = tipPercentage.value;
        
        if (subAmount.trim() !== "" && tip.trim() !== "") {
            const tiptotal = totalTip(subAmount, tip);
            const total = parseFloat(subAmount) + parseFloat(tiptotal);
            subOut.textContent = total;
            tipOut.textContent = tiptotal;
        
        } else if (subAmount.trim() === "" ){
            subOut.textContent = "Please enter a valid subtotal amount.";
        
        } else if (tip.trim() === "") {
            tipOut.textContent = "Please enter a valid tip percentage.";
        } 
    };
    subButton.addEventListener("click", subClicked);

    subTotal.addEventListener("input", (event) => {
        subButton.disabled = event.target.value.trim() === "";
    });
    
    tipPercentage.addEventListener("input", (event) => {
        subButton.disabled = event.target.value.trim() === "";
    });
});
