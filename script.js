let expression = '';

function updateDisplay() {
  document.getElementById('expression').textContent = expression
    .replace(/\*/g, '×')
    .replace(/\//g, '÷');
}

function appendToExpression(value) {
  if (value === '.' && expression.split(/[\+\-\*\/\%]/).pop().includes('.')) {
    return;
  }
  expression += value;
  updateDisplay();
}

function clearAll() {
  expression = '';
  document.getElementById('expression').textContent = '';
  document.getElementById('result').textContent = '0';
}

function deleteLast() {
  expression = expression.slice(0, -1);
  updateDisplay();
}

function calculate() {
  if (!expression) return;

  try {
    let sanitized = expression.replace(/[^0-9+\-*/.%]/g, '');
    let result = Function('"use strict"; return (' + sanitized + ')')();

    if (!isFinite(result)) {
      document.getElementById('result').textContent = '错误';
      return;
    }

    result = Math.round(result * 1e10) / 1e10;
    document.getElementById('result').textContent = result;
    expression = String(result);
    updateDisplay();
  } catch {
    document.getElementById('result').textContent = '错误';
  }
}

document.addEventListener('keydown', function (e) {
  if (e.key >= '0' && e.key <= '9') appendToExpression(e.key);
  else if (e.key === '.') appendToExpression('.');
  else if (e.key === '+') appendToExpression('+');
  else if (e.key === '-') appendToExpression('-');
  else if (e.key === '*') appendToExpression('*');
  else if (e.key === '/') { e.preventDefault(); appendToExpression('/'); }
  else if (e.key === '%') appendToExpression('%');
  else if (e.key === 'Enter') calculate();
  else if (e.key === 'Escape') clearAll();
  else if (e.key === 'Backspace') deleteLast();
});
