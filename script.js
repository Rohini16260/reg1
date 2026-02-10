document.addEventListener("DOMContentLoaded", function () {

  let savedColor = localStorage.getItem("bgColor");

  if (savedColor) {
    document.body.style.backgroundColor = savedColor;
  } else {
    document.body.style.backgroundColor = "white";
  }


  const bgBtn = document.getElementById("bgBtn");

  bgBtn.addEventListener("click", function () {
    let colors = [ "#003049", "#dfe4e9"];

    let randomColor = colors[Math.floor(Math.random() * colors.length)];

    document.body.style.backgroundColor = randomColor;
    localStorage.setItem("bgColor", randomColor);
  });

});
