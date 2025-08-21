// Create the main container for the grid
const container = document.createElement("div");
container.style.display = "flex";
container.style.flexWrap = "wrap";

// Array to hold all grid divs
const divs = [];

// Create a 16x16 grid of divs
for (let i = 0; i < 16; i++) {
    for (let j = 0; j < 16; j++) {
        const newDiv = document.createElement('div');
        divs.push(newDiv);
    }
}

// Style each div and add mouseover event to change color to black
divs.forEach((div) => {
    div.style.width = "30px";
    div.style.height = "30px";
    div.style.margin = "2px";
    div.style.border = "1px solid #ddd";
    div.style.padding = "5px";
    div.style.background = "aliceblue";
    div.addEventListener('mouseover', function() {
        div.style.backgroundColor = "black";
    });
    container.appendChild(div);
});

// Add the grid container to the document body
document.body.appendChild(container);

// Array of possible hex characters for color generation
let colors = [0,1,2,3,4,5,6,7,8,9,"A","B","C","D","E","F"];

// Helper function to get a character from the colors array
function getCharacter(index) {
    return colors[index];
}

// Generate a random hex color string
function generateNewColor() {
    let hexColorRep = "#";
    for (let position = 0; position < 6; position++) {
        const randomPosition = Math.floor(Math.random() * colors.length);
        hexColorRep += getCharacter(randomPosition);
    }
    return hexColorRep;
}

console.log(generateNewColor());

// Select the first button element on the page
const btn = document.querySelector('button');

// Change all grid box colors to a random color when hovering over the button
btn.addEventListener('mouseover', function() {
    const newColor = generateNewColor();
    divs.forEach((box) => {
        box.style.backgroundColor = newColor;
    });
});

//fix logic tommorrow




























