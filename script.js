
function calculate(){
    let num1=Number(document.getElementById("num1").value);
    let num2=Number(document.getElementById("num2").value);
    let output=document.getElementById("output");
    
    let sum=num1+num2;
    let product=num1*num2;
    let difference=num1-num2;
    let quotient=num1/num2;
    document.getElementById("output").innerHTML="Sum = "+sum+"<br>"+ 
    "Product = "+product+"<br>"+
    "Difference = "+difference+"<br>"+
    "Quotient = "+quotient;

    if(isNaN(num1)||isNaN(num2)){
        output.innerHTML="Please enter valid numbers.";
        return;
    }
    if(num2===0){
        output.innerHTML="Cannot be divided by 0";
        return;
    }
}
