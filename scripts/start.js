var player_name = document.getElementById("player_name")
var max_fruits = document.getElementById("max_fruits")
var min = document.getElementById("mins")
var sec = document.getElementById("seconds")
var game_start = document.querySelector("#start_game")
var player_name_flag = true 
var max_fruits_flag = true 
var min_flag= true
var sec_flag = true

function isInt(value) {
    return !isNaN(value) && (function(x) { return (x | 0) === x; })(parseFloat(value))
  }


function CheckValidation(element) {
    if (element < 0 || Number(element)=="NaN" || !isInt(element) || element=="") {
        return false
    } else {
        return true
    }
}

function PlayIsAble () {
    if (player_name_flag && max_fruits_flag && min_flag && sec_flag && (min.value!=0 || sec.value!=0) && sec.value < 60) {
        game_start.disabled = false
    } else {
        game_start.disabled = true
    }  
}

player_name.addEventListener("change",  function () {
    if (player_name.value == "" || player_name.value.length > 10) {
        player_name_flag = false
    } else {
        player_name_flag = true
    }
    PlayIsAble ()
})

max_fruits.addEventListener("change",  function () {
    if (max_fruits.value <= 0 || Number(max_fruits.value)=="NaN" || !isInt(max_fruits.value) || max_fruits.value=="") {
        max_fruits_flag = false
    } else {
        max_fruits_flag = true
    }
    PlayIsAble ()
})

min.addEventListener("change",  function () {
    min_flag = CheckValidation(min.value)
    PlayIsAble ()
})

sec.addEventListener("change",  function () {
    sec_flag = CheckValidation(sec.value)
    PlayIsAble ()
})

game_start.addEventListener("click", function () {
    localStorage.setItem('Player_name',player_name.value)
    localStorage.setItem("max_fruits", max_fruits.value)
    localStorage.setItem("min", min.value)
    localStorage.setItem("sec", sec.value)
})
