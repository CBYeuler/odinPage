import { loadHome } from "./home";
import { menuLoad } from "./menu";
import { loadAbout } from "./about";
console.log("working");

document.getElementById("Menu")
const btnMenu = document.getElementById("Menu");
const btnHome = document.getElementById("Home");
const btnAbout = document.getElementById("About");

btnMenu.addEventListener("click", () =>{
    menuLoad();
})

btnHome.addEventListener("click", () =>{
    loadHome()
})


btnAbout.addEventListener("click", () =>{
    loadAbout()
})