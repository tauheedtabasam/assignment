// --------------TASK 1-----------------
let name = prompt("Enter Your Name : ");
document.getElementById("task1").innerHTML = name;
// ----------------Task 2----------------
let time = new Date().getHours();
if (time => 4 || time < 11) {
    document.getElementById("2").innerHTML = "Good Morning"
}
else if (time => 11 || time < 17) {
    document.getElementById("2").innerHTML = "Good Afternoon"
}
else if (time > 17 || time <= 19) {
    document.getElementById("2").innerHTML = "Good Evening"
}
else {
    document.getElementById("2").innerHTML = "Good Night"
}
// -----------------TASK 3-----------------------

let day = new Date().getDay();
switch (day) {
    case 1:
        document.getElementById("3").innerHTML = "Today is Moday"
        break;
    case 2:
        document.getElementById("3").innerHTML = "today is tuesday"
        break;
    case 3:
        document.getElementById("3").innerHTML = "today is wednesday"
        break;
    case 4:
        document.getElementById("3").innerHTML = "today is thursday"
        break;
    case 5:
        document.getElementById("3").innerHTML = "today is friday"
        break;
    case 6:
        document.getElementById("3").innerHTML = "today is saturday"
        break;
    case 7:
        document.getElementById("3").innerHTML = "today is sunday"
        break;
}
// -----------------TASK 4------------------------------
function showmonths(){
    let months = ["January","febraury","March","April","May","June","July","August","September","October","November","December"];
    let result = "";
    for(let i of months){
        result += i + "  ";
        document.getElementById("4").innerHTML = result;
    }
}
// =-----------------------task 5--------------

  document.getElementById("alertbtn").addEventListener("click" , function (){
alert("Button was clicked ")
  });

// -----------------------TASK 6-----------------
function press(value){
    document.getElementById("display").value += value;
}
function cleardisplay(){
    document.getElementById("display").value = "";
}
 function calculate() {
    try {
      let result = eval(document.getElementById("display").value);
      document.getElementById("display").value = result;
    } catch {
      document.getElementById("display").value = "Error";
    }
  }
// ----------------------------------Task 7----------------------
