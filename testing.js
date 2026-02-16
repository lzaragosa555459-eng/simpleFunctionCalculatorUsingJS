

const readline = require("readline").createInterface({
  input: process.stdin,
  output: process.stdout
});



function addition(x, y){
    return x + y;
}
function subtraction(x, y){
    return x - y;
}
function multiplication(x, y){
    return x * y;
}
function division(x, y){
    return x / y;
}
function calculator(){
    readline.question("Enter value for x: ", xInput=>{
        readline.question("Enter value for y: ", yInput=>{
            const x = Number(xInput);
            const y = Number(yInput);
                readline.question("Menu: 1-add, 2-sub, 3-mul, 4-div: ", operation=>{
                switch(operation){
                    case "1":
                    console.log("Result:",addition(x,y));
                    break;
                    case "2":
                    console.log("Result:",subtraction(x,y));
                    break;
                    case "3":
                    console.log("Result:",multiplication(x,y));
                    break;
                    case "4":
                    console.log("Result:",division(x,y));
                    break;
                    default:
                        console.log("Invalid Input!")
                        break;
                }
                readline.close();
        });
    });
});
}




calculator();



