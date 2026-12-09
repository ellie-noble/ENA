var video = document.getElementById ('video')

if(document.querySelector('video')){
    //do thing

video.addEventListener('ended', function(){
    video.currentTime = 0;
    video.pause();
});

}