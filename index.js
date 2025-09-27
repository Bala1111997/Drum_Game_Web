var elements = document.querySelectorAll('.drum');

for (var i = 0; i < elements.length; i++) {
    document.querySelectorAll('.drum')[i].addEventListener("click", function () {
        
        var innterText = this.innerHTML;

        makeSound(innterText);

        buttonAnimation(innterText);
        
    
    
    })
}



document.addEventListener("keydown", function(event) {
    
    
    var myKey = event.key;

    makeSound(myKey);

    buttonAnimation(myKey);
    


})


function makeSound(source) {
    switch(source) {
        case("w"):
            var audio = new Audio('./sounds/tom-1.mp3'); audio.play();
            break;
        case("a"):
            var audio = new Audio('./sounds/tom-2.mp3'); audio.play();
            break;
        case("s"):
            var audio = new Audio('./sounds/tom-3.mp3'); audio.play();
            break;
        case("d"):
            var audio = new Audio('./sounds/tom-4.mp3'); audio.play();
            break;
        case("j"):
            var audio = new Audio('./sounds/snare.mp3'); audio.play();
            break;
        case("k"):
            var audio = new Audio('./sounds/crash.mp3'); audio.play();
            break;
        case("l"):
            var audio = new Audio('./sounds/kick-bass.mp3'); audio.play();
            break;
        default:
    }
    
}

function buttonAnimation(currentKey) {

    var activeButton = document.querySelector("." + currentKey);

    activeButton.classList.add("pressed");

    setTimeout(function() {activeButton.classList.remove("pressed")}, 100);
}


