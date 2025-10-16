const loadText = document.querySelector(".loading-text");
const bg = document.querySelector(".bg");
const progress = document.querySelector(".progress");
const progressBar = document.querySelector(".progress-bar");

let load = 0;

const blurring = () => {
    load++;
    if (load > 99) {
        clearInterval(int);

    //Smooth fade out effect//
setTimeout (() => {
    loadText.style.transition = "opacity 0.8s ease";
    progressBar.style.transition = "opacity 0.8s ease";
    loadText.style.opacity = 0;
    progressBar.style.opacity=0;
}, 500);
}

    loadText.innerText = `${load}%`;
    loadText.style.opacity = scale(load, 0, 100, 1, 0);
    bg.style.filter = `blur(${scale(load, 0, 100, 30, 0)}px)`;

    progress.style.width = `${load}%`;
};

const scale = (num, in_min, in_max, out_min, out_max) => {
    return ((num - in_min) * (out_max - out_min))/(in_max - in_min) + out_min;
};

let int = setInterval(blurring, 30)

//Smooth fade//
/*
const opacityValue = 1 - load / 100;
const blurValue = 30 - (load * 30) / 100;
loadText.style.opacity = opacityValue;
bg.style.filter = `blur(${blurValue}px)`
*/