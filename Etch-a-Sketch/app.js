// Create the main container for the grid
const container = document.createElement("div");
container.style.display = "flex";
container.style.flexWrap = "wrap";

// Array to hold all grid divs
const divs = [];

//Current color (starts as black)
let currentColor = 'black';

// Create a 16x16 grid of divs
for (let i = 0; i < 16; i++) {
    for (let j = 0; j < 16; j++) {
        const newDiv = document.createElement('div');
        newDiv.style.width = "30px";
        newDiv.style.height = "30px";
        newDiv.style.margin = "2px";
        newDiv.style.border = "1px solid #ddd";
        newDiv.style.background = "aliceblue";
        newDiv.style.padding ="5px";
        // Use whatever the current color is
        newDiv.addEventListener('mouseover', function() {
            newDiv.style.backgroundColor = currentColor;
        });

        divs.push(newDiv);
        container.appendChild(newDiv);
    }
}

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
btn.style.margin = "10px";
btn.style.padding ="10px";

// Change all grid box colors to a random color when hovering over the button
btn.addEventListener('click', function() {
    divs.forEach((div) => {
        div.addEventListener('mouseover', function (){
            div.style.backgroundColor = generateNewColor();
            
        } )
        
    });
     

});


const resetbtn = document.querySelector('#resetBtn');
resetbtn.style.margin ="10px";
resetbtn.style.padding ="10px";
resetbtn.addEventListener('click', function () {
    divs.forEach(box => {
        box.style.backgroundColor = "aliceblue"; // back to default
    });

    // Reset back to default black mode
    currentColor = "black";
});
































