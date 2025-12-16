import "./index.css";
import IMG from "./assets/js.png";

[1, 2, 3].map(n => n + 1);

const title = document.createElement("h1");
title.textContent = "I love JavaScript";
const imgHTML = document.createElement("img");
imgHTML.src = IMG;

document.body.append(title, imgHTML);