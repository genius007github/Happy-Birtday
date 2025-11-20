// Typewriter
let text = "Happy Birthday AFSU ❤️";
let i = 0;
function typeTitle() {
    if(i<text.length){
        document.getElementById("title").innerHTML += text.charAt(i);
        i++;
        setTimeout(typeTitle,120);
    }
}
typeTitle();

// Birthday Form (no redirect)
document.getElementById("birthdayForm").addEventListener("submit", function(e){
    e.preventDefault();
    let formData = new FormData(this);
    fetch("https://formsubmit.co/mdfaizanahmad001@gmail.com", {
        method:"POST",
        body:formData
    })
    .then(()=>{alert("Your message has been sent ❤️"); document.getElementById("birthdayForm").reset();})
    .catch(()=>{alert("Something went wrong. Please try again.");});
});

// Surprise Open
document.getElementById("openBtn").addEventListener("click", function(){
    let screen = document.getElementById("surpriseScreen");
    screen.style.animation = "fadeOut 1s forwards";
    setTimeout(()=>screen.style.display="none",900);
});

/* ---------------- MUSIC SYSTEM ---------------- */
let music1 = document.getElementById("music1");
let music2 = document.getElementById("music2");
let music3 = document.getElementById("music3");

let currentMusic = null;

function toggleMusic(num){
    // stop current playing
    if(currentMusic) currentMusic.pause();
    
    // determine which music
    if(num===1){
        if(currentMusic!==music1){music1.play(); currentMusic=music1;} else {currentMusic=null;}
    }
    else if(num===2){
        if(currentMusic!==music2){music2.play(); currentMusic=music2;} else {currentMusic=null;}
    }
    else if(num===3){
        if(currentMusic!==music3){music3.play(); currentMusic=music3;} else {currentMusic=null;}
    }
}
