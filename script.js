
// Mobile Navigation

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function() {
    navLinks.classList.toggle("show");
});


// Play Button

document.getElementById("playBtn").addEventListener("click", function() {
    alert("Welcome to ChessArena! Play Online is coming soon.");
});


// Login Button

document.getElementById("loginBtn").addEventListener("click", function() {
    alert("Login feature is coming soon!");
});


// Sign Up Button

document.getElementById("signupBtn").addEventListener("click", function() {
    alert("Sign Up feature is coming soon!");
});


// Feature Buttons

const featureButtons = document.querySelectorAll(".feature-btn");

featureButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const feature = button.getAttribute("data-feature");

        alert(feature + " is Coming Soon! Stay Tuned.");

    });

});


// Call To Action Button

document.getElementById("ctaBtn").addEventListener("click", function() {
    alert("Thank you for your interest! Sign Up is coming soon.");
});


// Chessboard

const chessboard = document.getElementById("chessboard");

const pieces = [
    ["♜", "♞", "♝", "♛", "♚", "♝", "♞", "♜"],
    ["♟", "♟", "♟", "♟", "♟", "♟", "♟", "♟"],
    ["", "", "", "", "", "", "", ""],
    ["", "", "", "", "", "", "", ""],
    ["", "", "", "", "", "", "", ""],
    ["", "", "", "", "", "", "", ""],
    ["♙", "♙", "♙", "♙", "♙", "♙", "♙", "♙"],
    ["♖", "♘", "♗", "♕", "♔", "♗", "♘", "♖"]
];


// Create the 64 squares

for (let row = 0; row < 8; row++) {

    for (let col = 0; col < 8; col++) {

        const square = document.createElement("div");

        square.classList.add("square");

        if ((row + col) % 2 === 0) {
            square.classList.add("light");
        } else {
            square.classList.add("dark");
        }

        square.textContent = pieces[row][col];


        // Select a square

        square.addEventListener("click", function() {

            const previous = document.querySelector(".square.selected");

            if (previous) {
                previous.classList.remove("selected");
            }

            square.classList.add("selected");

            document.getElementById("boardMessage").textContent =
                "Selected row " + (row + 1) +
                ", column " + (col + 1) + ".";

        });

        chessboard.appendChild(square);

    }

}
