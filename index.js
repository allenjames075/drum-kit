// Add click listeners
document.querySelectorAll(".drum").forEach(button => {
    button.addEventListener("click", function () {
        const key = this.innerHTML;
        makeSound(key);
        buttonAnimation(key);
    });
});

// Add keyboard listener
document.addEventListener("keydown", function (event) {
    makeSound(event.key);
    buttonAnimation(event.key);
});

// Play sound based on key
function makeSound(key) {
    const soundMap = {
        w: "sounds/tom-1.mp3",
        a: "sounds/tom-2.mp3",
        s: "sounds/tom-3.mp3",
        d: "sounds/tom-4.mp3",
        j: "sounds/snare.mp3",
        k: "sounds/crash.mp3",
        l: "sounds/kick-bass.mp3"
    };

    if (soundMap[key]) {
        new Audio(soundMap[key]).play();
    }
}

// Button animation
function buttonAnimation(currentKey) {
    const activeButton = document.querySelector("." + currentKey);

    if (!activeButton) return; // prevent errors

    activeButton.classList.add("pressed");
    setTimeout(() => {
        activeButton.classList.remove("pressed");
    }, 100);
}
