
const container = document.querySelector("#container");
const settingsBtn = document.querySelector("#settings-btn");
const closeBtn = document.querySelector("#close-btn");
const submitBtn = document.querySelector("#submit-btn");
const randomColorCheckbox = document.querySelector("#random-color");
const popupModal = document.querySelector("#popup");
let squareColor;


function makeGrid(gridSize) {
    noOfSquares = gridSize * gridSize;

    percentageWidth = 100/gridSize;
    for (let i = 0; i < noOfSquares; i++) {
        let square = document.createElement("div");
        square.classList.add('square');
        square.style.border = "1px solid black";
        square.style.flex = `0 0 ${percentageWidth}%`;
        square.style.height = `${percentageWidth}%`;

        container.append(square);
    }
}

function deleteGrid() {
    while (container.firstChild) {
        container.removeChild(container.firstChild);
    }
}

container.addEventListener('mouseover', (event) => {
    let square = event.target.closest('.square');
    if (!square) return;

    if (randomColorCheckbox.checked) {
            const r = Math.floor(Math.random() * 256);
            const g = Math.floor(Math.random() * 256);
            const b = Math.floor(Math.random() * 256);

            squareColor = `rgb(${r}, ${g}, ${b})`;
        }
    else {
        squareColor = "blue";
    }
    square.style.backgroundColor = squareColor;
    opacity = parseFloat(square.style.opacity) || 0;
    square.style.opacity = opacity + 0.1;
    
});


settingsBtn.addEventListener('click', (event) => {
    popupModal.showModal();
})

closeBtn.addEventListener('click', (event) => {
    popupModal.close();
});

submitBtn.addEventListener('click', (event) => {
    event.preventDefault();
    const inputElement = document.getElementById("grid-size");
    const inputValue = inputElement.value;

    if (inputValue < 1 || inputValue > 100) {
        alert("Please enter a number between 1 and 100!");
    } else {
        popupModal.close()
        deleteGrid();
        makeGrid(inputValue);
    }
})

makeGrid(16);