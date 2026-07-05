const pages = document.querySelectorAll(".page");
let currentPage = 1;

function nextPage(page){
    pages.forEach(p=>p.classList.remove("active"));
    document.getElementById("page"+page).classList.add("active");
    currentPage=page;
}

function checkSlider(slider,warningId){
    const warning=document.getElementById(warningId);

    if(slider.value==100){
        warning.style.display="none";
    }else{
        warning.style.display="block";
        warning.innerHTML="🐰 Нинини! Тыкай на максимум! 💕";
    }
}

function goNext(num,next){
    const slider=document.getElementById("love"+num);

    if(slider.value==100){
        nextPage(next);
    }else{
        const warning=document.getElementById("warn"+num);
        warning.style.display="block";
        warning.innerHTML="🐱 Нинини! Только 100%! ❤️";
    }
}

function createHeart(){

    const heart=document.createElement("div");
    heart.className="heart";

    const emojis=[
    "💖",
    "💕",
    "💗",
    "💞",
    "❤️",
    "🐱",
    "🐰",
    "✨"
    ];

    heart.innerHTML=emojis[Math.floor(Math.random()*emojis.length)];

    heart.style.left=Math.random()*100+"%";

    heart.style.animationDuration=
    (5+Math.random()*5)+"s";

    heart.style.fontSize=
    (18+Math.random()*28)+"px";

    document.getElementById("hearts").appendChild(heart);

    setTimeout(()=>{
        heart.remove();
    },9000);

}

setInterval(createHeart,300);

function loveExplosion(){

    for(let i=0;i<120;i++){
        setTimeout(createHeart,i*30);
    }

    setTimeout(()=>{
        alert("💕 Через месяц мы обязательно встретимся, мой любименький ханойка! ❤️");
    },1000);

}