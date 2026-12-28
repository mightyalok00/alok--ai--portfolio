const field = document.getElementById('choice');
function update() {
  document.getElementById('result').textContent = ["18.41 images per second \u00b7 54.309 ms per batch on average \u00b7 54.309 ms per image", "70.96 images per second \u00b7 56.371 ms per batch on average \u00b7 14.093 ms per image", "148.75 images per second \u00b7 53.782 ms per batch on average \u00b7 6.723 ms per image", "275.82 images per second \u00b7 58.009 ms per batch on average \u00b7 3.626 ms per image"][field.selectedIndex];
}
field.addEventListener('input', update);
update();
