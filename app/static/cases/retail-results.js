const field = document.getElementById('choice');
function update() {
  document.getElementById('result').textContent = Number(field.value).toFixed(2)+' units · LSTM error is '+(Math.abs(1-26.02/field.value)*100).toFixed(2)+'% '+(field.value>=26.02?'lower':'higher')+' than this baseline.';
}
field.addEventListener('input', update);
update();
