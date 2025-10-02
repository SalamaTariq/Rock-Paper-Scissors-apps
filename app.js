function choise(){
    let result = document.getElementById("result");
    let choise = Math.floor(Math.random()*3);
    let emoji =["👊","✌","✋"];
    result.innerHTML=emoji[choise];
}