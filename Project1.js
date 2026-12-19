
const container = document.getElementById("container");
const button = document.getElementById("changeGrid");

// Function to create grid
function createGrid(size) {

    // Remove the previous grid
    container.innerHTML = "";

    // Calculate square size
    const squareSize = 960 / size;

    // Create squares using JavaScript
    for (let i = 0; i < size * size; i++) {

        const square = document.createElement("div");

        // Add CSS class
        square.classList.add("square");

        // Set width and height
        square.style.width = squareSize + "px";
        square.style.height = squareSize + "px";

        // Hover effect
        square.addEventListener("mouseenter", function() {
            square.style.backgroundColor = "black";
        });

        // Add square to container
        container.appendChild(square);
    }
}

// Create default 16 × 16 grid
createGrid(16);

// Button functionality
button.addEventListener("click", function() {

    // Ask user for grid size
    let size = prompt("Enter number of squares per side (Maximum 100):");

    // Convert input into number
    size = Number(size);

    // Validate input
    if (Number.isInteger(size) && size >= 1 && size <= 100) {

        createGrid(size);

    } else {
        alert("Please enter a valid number between 1 and 100.");
    }
});
