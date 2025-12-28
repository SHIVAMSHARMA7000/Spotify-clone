console.log("Welcome to Spotify!");
let songindex = 0;
let audioelement = new Audio('songs/1.mp3');
let masterplay = document.getElementById("masterplay");
let myprogress = document.getElementById("myprogress");
let songbar = document.getElementById("song-visible");
let songitem = Array.from(document.getElementsByClassName("songitem"));
let previous = document.getElementById("previous");
let next = document.getElementById("next");
let mastersongname = document.getElementById("mastersongname");


let songs = [
    {songname : "Waariya- mortal", filepath:"songs/1.mp3", coverpath:"covers/1.jpg"},
    {songname : "ceilo heima-human", filepath:"songs/2.mp3", coverpath:"covers/2.jpg"},
    {songname : "deaf key - pop", filepath:"songs/3.mp3", coverpath:"covers/3.jpg"},
    {songname : "differnet heaven &hide", filepath:"songs/4.mp3", coverpath:"covers/4.jpg"},
    {songname : "janji-heores", filepath:"songs/5.mp3", coverpath:"covers/5.jpg"},
    {songname : "love- dose", filepath:"songs/6.mp3", coverpath:"covers/6.jpg"},
    {songname : "moabatein", filepath:"songs/7.mp3", coverpath:"covers/7.jpg"},
    {songname : "khamosiyan", filepath:"songs/8.mp3", coverpath:"covers/8.jpg"},
    {songname : "pyar mohabbat", filepath:"songs/9.mp3", coverpath:"covers/9 .jpg"},
    {songname : "yaariyan", filepath:"songs/10.mp3", coverpath:"covers/10 .jpg"},
]
// for playing and pausing the song and changing the icon

    masterplay.addEventListener('click',()=>{
    if(audioelement.paused||audioelement.currentTime<=0){
        audioelement.play();
        masterplay.classList.remove('fa-play-circle');
        masterplay.classList.add('fa-pause-circle');
        songbar.style.opacity = "1";


    }
    else{
         audioelement.pause();
        masterplay.classList.remove('fa-pause-circle');
        masterplay.classList.add('fa-play-circle');
        songbar.style.opacity = "0";
    }
})


audioelement.addEventListener('timeupdate',()=>{
    
    progress = parseInt((audioelement.currentTime/audioelement.duration)*100);
    myprogress.value =progress;
    

})

myprogress.addEventListener('change',()=>{
    audioelement.currentTime = myprogress.value*audioelement.duration/100;
})
songitem.forEach((element,i) => {
    element.getElementsByClassName("songname")[0].innerHTML=songs[i].songname;
    
});
const makeallplay = ()=>{
    Array.from(document.getElementsByClassName("songplay")).forEach((element)=>{
        element.classList.remove("fa-pause-circle");
        element.classList.add("fa-play-circle");
        audioelement.pause();
    })
}
Array.from(document.getElementsByClassName("songplay")).forEach((element)=>{
element.addEventListener('click',(e)=>{
    makeallplay();
    e.target.classList.remove("fa-play-circle");
    e.target.classList.add("fa-pause-circle");
    songindex = parseInt(e.target.id)
    audioelement.src = `songs/${songindex}.mp3`;
     mastersongname.innerText = songs[songindex-1].songname;
    audioelement.currentTime = 0;
    audioelement.play();
    masterplay.classList.remove('fa-play-circle');
    masterplay.classList.add('fa-pause-circle');
    songbar.style.opacity = 1;
    
   
    
})
})
previous.addEventListener('click',()=>{
      
    
    if(songindex<=0){
        songindex = 10;
    }
    else{
        songindex--;
    }
    mastersongname.innerText = songs[songindex-1].songname;
   
    audioelement.src = `songs/${songindex}.mp3`;
    audioelement.currentTime = 0;
    audioelement.play();
    masterplay.classList.remove('fa-play-circle');
    masterplay.classList.add('fa-pause-circle');
    songbar.style.opacity = 1;
    
})
next.addEventListener('click',()=>{
      
    
    if(songindex>=10){
        songindex = 1;
    }
    else{
        songindex++;
    }
    mastersongname.innerText = songs[songindex-1].songname;
    audioelement.src = `songs/${songindex}.mp3`;
    audioelement.currentTime = 0;
    audioelement.play();
    masterplay.classList.remove('fa-play-circle');
    masterplay.classList.add('fa-pause-circle');
    songbar.style.opacity = 1;
    
})