console.log(document.querySelector("#hotspotHoved"));

document
  .querySelector("#hotspotHoved")
  .addEventListener("mouseover", mouseOverHeadHoved);

function mouseOverHead() {
  console.log("mouseOverHead");
  document.querySelector("#hotspotHoved").style.fill = "blue";
}

document
  .querySelector("#hotspotHoved")
  .addEventListener("mouseout", mouseOutHeadHoved);

function mouseOutHeadHoved() {
  console.log("mouseOuthead");
  document.querySelector("#hotspotHoved").style.fill = "yellow";
}
