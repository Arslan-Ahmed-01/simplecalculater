function calculator(){
    var userInput = document.getElementById("input-screen").innerText;
    var result = document.getElementById("screen-answer")
    result.innerText = eval(userInput)
}

var screenDiv = document.getElementById("input-screen");
function editScreen(data){
    if(data == "c"){
        screenDiv.innerText = ""
        return 
    }

    if(data == "del"){
        var textLength = screenDiv.innerText.length;
        screenDiv.innerText = screenDiv.innerText.slice(0,textLength - 1)
        return
    }   

    screenDiv.innerText += data

}


