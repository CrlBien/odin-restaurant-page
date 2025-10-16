import "./styles/global.css";

import loadHome from "./home";
import loadMenu from "./menu";
import loadAbout from "./about";

function init() {
  const content = document.getElementById("content");

  document.getElementById("home").addEventListener("click", () => {
    content.innerHTML = "";
    loadHome(content);
  });

  document.getElementById("menu").addEventListener("click", () => {
    content.innerHTML = "";
    loadMenu(content);
  });

  document.getElementById("about").addEventListener("click", () => {
    content.innerHTML = "";
    loadAbout(content);
  });

  loadHome(content);
}

init();
