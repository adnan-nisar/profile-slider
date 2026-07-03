const slider = document.getElementById("slider");

document.getElementById("next").addEventListener("click", () => {
    slider.scrollBy({
        left:300,
        behavior:"smooth"
    });
});

document.getElementById("prev").addEventListener("click", () => {
    slider.scrollBy({
        left:-300,
        behavior:"smooth"
    });
});