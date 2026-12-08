// Mobil menyu: hamburger tugmasi
var nav = document.getElementById("nav");
var btn = document.getElementById("bg");
btn.addEventListener("click", function () {
  var open = nav.classList.toggle("open");
  btn.classList.toggle("x", open);
  btn.setAttribute("aria-expanded", open);
});
