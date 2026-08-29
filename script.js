function playMusic() {
    let audio = document.getElementById("bg-music");
    if (audio.paused) {
        audio.play();
        alert("Musik dimainkan! 🎵");
    } else {
        audio.pause();
    }
}

let photoCount = 1;
function changePhoto() {
    let imgElement = document.getElementById("photo");
    photoCount++;
    
    if (photoCount > 2) { 
        photoCount = 1;
    }
    
    imgElement.src = "foto" + photoCount + ".jpg";
}

function sendLove() {
    alert("Love sent! Happy Birthday sayang! 🤍✨");
}