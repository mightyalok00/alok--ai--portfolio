const field = document.getElementById('choice');
function update() {
  document.getElementById('result').textContent = ["10 cases \u00b7 First place 100% \u00b7 Top three 100%", "5 cases \u00b7 First place 0% \u00b7 Top three 0%", "5 cases \u00b7 First place 100% \u00b7 Top three 100%", "5 cases \u00b7 First place 0% \u00b7 Top three 80%", "5 cases \u00b7 First place 100% \u00b7 Top three 100%"][field.selectedIndex];
}
field.addEventListener('input', update);
update();
