const svg = document.getElementById("theater");

// const screen = document.createElementNS(
//     "http://www.w3.org/2000/svg",
//     "path"
// );

// screen.setAttribute("d", "M200 40 Q450 90 700 40");
// screen.setAttribute("stroke", "#ffffff");
// screen.setAttribute("stroke-width", "13");
// screen.setAttribute("fill", "none");
// screen.setAttribute("stroke-linecap", "round");

// svg.appendChild(screen);

// const text = document.createElementNS(
//     "http://www.w3.org/2000/svg",
//     "text"
// );

// text.setAttribute("x", "450");
// text.setAttribute("y", "45");
// text.setAttribute("text-anchor", "middle");
// text.setAttribute("fill", "#ffffff");
// text.setAttribute("font-size", "20");
// text.textContent = "SCREEN";

// svg.appendChild(text);


// Create Screen
const screen = document.createElementNS(
    "http://www.w3.org/2000/svg",
    "path"
);

// Curved screen
screen.setAttribute("d", "M160 40 Q450 75 700 40");
screen.setAttribute("stroke", "#ffffff");
screen.setAttribute("stroke-width", "12");
screen.setAttribute("fill", "none");
screen.setAttribute("stroke-linecap", "round");

// Add screen to SVG
svg.appendChild(screen);

// Create SCREEN text
const text = document.createElementNS(
    "http://www.w3.org/2000/svg",
    "text"
);

text.setAttribute("x", "430");
text.setAttribute("y", "40");
text.setAttribute("text-anchor", "middle");
text.setAttribute("fill", "#d1d5db");
text.setAttribute("font-size", "20");
text.setAttribute("font-family", "Arial");
text.setAttribute("font-weight", "bold");

text.textContent = "SCREEN";

// Add text to SVG
svg.appendChild(text);

let rows = 12;
let cols = 14;

let setwidth = 35;
let setheight = 30;


for (let r = 0; r < rows; r++) {
  for (let c = 0; c < cols; c++) {
    let x = c * 45 + 80;

    if (c >= 7) x = x + 50;

    let y = r * 40 + 100;

    if(r>=4) {
        y = y+30;
    }
    if(r>=8) {
        y = y+30;
    }

    let seat = document.createElementNS("http://www.w3.org/2000/svg", "rect");

    seat.setAttribute("x" , x);
    seat.setAttribute("y" , y);
    seat.setAttribute("width" , setwidth);
    seat.setAttribute("height" , setheight);
    seat.setAttribute("rx" , 6);

    if(r<4){
      seat.setAttribute("fill" , "#9CA3AF")
    }

    else if(r<8){
      seat.setAttribute("fill" , "#F59E0B"); 
    }

    else{
      seat.setAttribute("fill" , "#3B82F6")
    }
    

    seat.classList.add("seat");

    seat.addEventListener("click", () => {

    seat.classList.toggle("selected");

});
    svg.appendChild(seat);
  }
}


