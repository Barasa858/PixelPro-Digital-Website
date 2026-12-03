
// PixelPro Digital

console.log("Welcome to PixelPro Digital!");

const buttons = document.querySelectorAll(".btn");

buttons.forEach(button => {
    button.addEventListener("click", function() {
        console.log("Customer clicked: " + button.textContent);
    });
});
