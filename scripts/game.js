function getRandomInt(max) {
  return Math.floor(Math.random() * max);
}

function getRandomIntInterval(min, max) {
  min = Math.ceil(min);
  max = Math.floor(max);
  return Math.floor(Math.random() * (max - min) + min); // Максимум не включается, минимум включается
}

$(document).ready(function() {
    var btn = $(".pause_button");
    btn.click(function() {
      btn.toggleClass("paused");
      Run()
      return false;
    });
  });

  document.querySelector(".player_name").innerHTML = localStorage.getItem("Player_name")
  var max_fruits = localStorage.getItem("max_fruits")

  all_images = new Array (
    "../styles/apple.png",
    "../styles/grape.png",
    "../styles/strawberry.png",
    "../styles/cherry.png",
    "../styles/lemon.png");
    var ImgNum = getRandomInt(all_images.length);
    var counter = 0
    var Sliderdelay = 2500;
    var lock = false;
    var run;
    var falling
    var timer 
    var slide_show = document.getElementById("slider_show")
    var score_field = document.querySelector(".score_field")
    var FruitNumber = 0
    var FruitArray = []
    var Points = 0
    var Minutes = Number(localStorage.getItem("min"))
    var Seconds = Number(localStorage.getItem("sec"))
    var CoutDownSeconds = Minutes*60 + Seconds

    // Чтобы не было бага с отсуствующим таймером
    document.querySelector(".timer_field").innerHTML = `${Minutes < 10 ? '0' + Minutes : Minutes}:${Seconds < 10 ? '0' + Seconds : Seconds}`

    slide_show.src = all_images[ImgNum];

     score_field.innerHTML += Points

    function chgImg() {
      if (document.images) {
        ImgNum = getRandomInt(all_images.length)
        slide_show.src = all_images[ImgNum];
      }
     }

function Run() {
  if (lock == true) {
    lock = false;
     window.clearInterval(run)
     window.clearInterval(falling)
      window.clearInterval(timer)
      
      
   } else if (lock == false) {
    lock = true;
    run = setInterval(chgImg, Sliderdelay);
    falling = setInterval(DownFruit, 17)
    timer = setInterval(MiliCounter, 100)
   }
    }

function MiliCounter () {
  counter++
  if (counter % 10 == 0) {
    CoutDown()
  }
}

var field_coords = document.querySelector("#game_field").getBoundingClientRect()

function Fall(Fruit, img) {
   if (document.getElementsByClassName("falling_fruit").length<max_fruits) {
     SpawnFruit()
   }
if (img) {
  img.style.top = Number(Fruit.CurPose +=Fruit.speed) + "px"
   if (Fruit.CurPose >= Math.ceil(field_coords.bottom)) {
    let fruit_counter_line = String(img.src.slice(29, -4))+"_fall"
    eval(img.src.slice(29, -4)).falled+=1
    document.getElementById(fruit_counter_line).innerHTML = eval(img.src.slice(29, -4)).falled
    img.remove()
   }
  }
}

function SpawnFruit() {
  if (document.getElementsByClassName("falling_fruit").length<max_fruits) {
      let image = all_images[getRandomInt(all_images.length)]
      let  point = getRandomIntInterval(Math.ceil(field_coords.left)+slide_show.clientWidth, Math.ceil(field_coords.right)-slide_show.clientWidth)
      let speed = getRandomIntInterval(1, 7)
  FruitArray.push(new FallingFruit(image, point, speed))

 FruitNumber++ 
  }
    
}

function DownFruit () {
  for (let i = 0; i<FruitArray.length; i++) {
    Fall (FruitArray[i], document.querySelector(`#fruit_${i}`))
  }
}

class FallingFruit {
  constructor (image, position,speed) {
    this.image = image
    this.position = position
    this.speed = speed
    
    this.field = document.getElementById("game_field")
    this.element = ` <img src="${this.image}" class="falling_fruit" id="fruit_${FruitNumber}" style="position: absolute; left:${this.position}px; top:40px"
    onclick="FruitClick(this)" draggable="false">`
    this.field.innerHTML +=this.element
    this.img = this.field.querySelector(`#fruit_${FruitNumber}`)
    this.CurPose = Number(this.img.style.top.replace("px","")) 
  }
}

class FruitStatistic {
  falled = 0
  got = 0 
}

var apple = new FruitStatistic()
var grape = new FruitStatistic()
var strawberry = new FruitStatistic()
var cherry = new FruitStatistic()
var lemon = new FruitStatistic()


Run()
SpawnFruit()

function FruitClick(data) {
  let fruit_counter_line = String(data.src.slice(29, -4))+"_get"
  if (lock) {
    data.remove()
    if (data.src == slide_show.src) {
        Points+=100
        eval(data.src.slice(29, -4)).got+=1
        score_field.innerHTML = "Очки: " + Points
        document.getElementById(fruit_counter_line).innerHTML = eval(data.src.slice(29, -4)).got
    } else {
      Points-=50
      score_field.innerHTML = "Очки: " + Points
    }
  } 
}

function CoutDown() {
  if (CoutDownSeconds > 0) {
      CoutDownSeconds -= 1
      let minutes = Math.floor(CoutDownSeconds/60)
      let seconds = CoutDownSeconds%60
      let min_text = minutes < 10 ? '0' + minutes : minutes
      let sec_text = seconds < 10 ? '0' + seconds : seconds; 
      let TimeText = `${min_text}:${sec_text}`
      document.querySelector(".timer_field").innerHTML = TimeText
  } else {
    localStorage.setItem("points", Points)
    window.location.replace('http://127.0.0.1:5500/result.html')
  }
}





