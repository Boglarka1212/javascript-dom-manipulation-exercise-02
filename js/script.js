"use strict"


const nightColorBtn = document.getElementById("nightColorBtn");
const lightColorBtn = document.getElementById("lightColorBtn");
const blueColorBtn = document.getElementById("blueColorBtn");



nightColorBtn.addEventListener("click", () => {
    document.body.style.background = "#121212";
})

lightColorBtn.addEventListener("click", () => {
   document.body.style.background = "#FFFFFF"; 
})

blueColorBtn.addEventListener("click", () =>{
    document.body.style.backgroundColor = "blue";
})
