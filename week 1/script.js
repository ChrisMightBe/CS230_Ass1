let timer;
let minutes = 25;
let seconds = 0;
let isPause = false;
const pausebut = document.getElementById('pause')



function startTimer(){
    timer = setInterval(updateTimer, 1000);
}


function updateTimer()
{
    const timeCount = document.getElementById("timer");
    timeCount.textContent =  `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;

    if(minutes === 0 && seconds === 0)
    {
        clearInterval(timer);
        alert("Time's up, take a break.")
    }
    else if(!isPause)
    {
        if(seconds > 0)
        {
            seconds--;
        }
        else{
            seconds = 59;
            minutes--;
        }
    }

    if(minutes<1)
    {
        timeCount.classList.add("min");
    }
    else{
        timeCount.classList.remove("min")
    }
}


function pauseBut()
{
    
    isPause = !isPause

    if(isPause)
    {
        clearInterval(timer);
        pausebut.textContent = 'resume';
    }
    else
    {
        startTimer();
        pausebut.textContent = 'pause';
    }
}

function stopBut() 
{
    clearInterval(timer);
    minutes = 25;
    seconds = 0;
    updateTimer();
    pausebut.textContent = "pause";
    isPause = false;
}

