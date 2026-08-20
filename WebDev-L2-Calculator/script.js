const expressionEl = document.getElementById('expression');
const resultEl = document.getElementById('result');
const buttons = document.querySelector('.buttons');

let currentInput = '0';
let previousInput = '';
let operator = null;
let shouldResetInput = false;
let lastEvaluated = false;

function updateDisplay() {
  resultEl.textContent = currentInput;
  resultEl.classList.remove('error');

  let expr = '';
  if (previousInput && operator) {
    const opSymbol = { '+': '+', '-': '−', '*': '×', '/': '÷' }[operator];
    expr = `${previousInput} ${opSymbol}`;
  }
  expressionEl.textContent = expr;

  document.querySelectorAll('.btn--operator').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.operator === operator && shouldResetInput);
  });

  if (currentInput.length > 10) {
    resultEl.style.fontSize = '28px';
  } else {
    resultEl.style.fontSize = '';
  }
}

function inputNumber(num) {
  if (lastEvaluated && num !== '.') {
    currentInput = '0';
    previousInput = '';
    operator = null;
    lastEvaluated = false;
  }

  if (num === '.') {
    if (shouldResetInput) {
      currentInput = '0.';
      shouldResetInput = false;
      updateDisplay();
      return;
    }
    if (currentInput.includes('.')) return;
    currentInput += '.';
    updateDisplay();
    return;
  }

  if (shouldResetInput) {
    currentInput = num;
    shouldResetInput = false;
  } else {
    currentInput = currentInput === '0' ? num : currentInput + num;
  }
  lastEvaluated = false;
  updateDisplay();
}

function calculate(a, op, b) {
  const numA = parseFloat(a);
  const numB = parseFloat(b);
  switch (op) {
    case '+': return numA + numB;
    case '-': return numA - numB;
    case '*': return numA * numB;
    case '/':
      if (numB === 0) return 'ERROR';
      return numA / numB;
    default: return numB;
  }
}

function formatResult(value) {
  if (typeof value === 'string') return value;
  if (Number.isInteger(value)) return value.toString();
  const str = parseFloat(value.toPrecision(12)).toString();
  return str.length > 14 ? value.toExponential(6) : str;
}

function handleOperator(op) {
  lastEvaluated = false;

  if (operator && !shouldResetInput) {
    const result = calculate(previousInput, operator, currentInput);
    if (result === 'ERROR') {
      showError('Can\'t divide by zero');
      return;
    }
    currentInput = formatResult(result);
    previousInput = currentInput;
  } else {
    previousInput = currentInput;
  }

  operator = op;
  shouldResetInput = true;
  updateDisplay();
}

function handleEquals() {
  if (!operator || !previousInput) return;

  const result = calculate(previousInput, operator, currentInput);
  if (result === 'ERROR') {
    showError('Can\'t divide by zero');
    return;
  }

  const opSymbol = { '+': '+', '-': '−', '*': '×', '/': '÷' }[operator];
  expressionEl.textContent = `${previousInput} ${opSymbol} ${currentInput} =`;

  currentInput = formatResult(result);
  previousInput = '';
  operator = null;
  shouldResetInput = false;
  lastEvaluated = true;
  resultEl.textContent = currentInput;
  resultEl.classList.remove('error');
  resultEl.style.fontSize = currentInput.length > 10 ? '28px' : '';

  document.querySelectorAll('.btn--operator').forEach(b => b.classList.remove('active'));
}

function handleClear() {
  currentInput = '0';
  previousInput = '';
  operator = null;
  shouldResetInput = false;
  lastEvaluated = false;
  updateDisplay();
}

function handleBackspace() {
  if (lastEvaluated) {
    handleClear();
    return;
  }
  currentInput = currentInput.length > 1 ? currentInput.slice(0, -1) : '0';
  updateDisplay();
}

function handlePercent() {
  currentInput = formatResult(parseFloat(currentInput) / 100);
  lastEvaluated = true;
  updateDisplay();
}

function showError(msg) {
  currentInput = msg;
  previousInput = '';
  operator = null;
  shouldResetInput = false;
  lastEvaluated = true;
  resultEl.textContent = msg;
  resultEl.classList.add('error');
  expressionEl.textContent = '';
  document.querySelectorAll('.btn--operator').forEach(b => b.classList.remove('active'));
}

buttons.addEventListener('click', (e) => {
  const btn = e.target.closest('.btn');
  if (!btn) return;

  if (btn.dataset.number !== undefined) {
    inputNumber(btn.dataset.number);
  } else if (btn.dataset.operator) {
    handleOperator(btn.dataset.operator);
  } else if (btn.dataset.action) {
    switch (btn.dataset.action) {
      case 'clear': handleClear(); break;
      case 'backspace': handleBackspace(); break;
      case 'equals': handleEquals(); break;
      case 'percent': handlePercent(); break;
    }
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key >= '0' && e.key <= '9') inputNumber(e.key);
  else if (e.key === '.') inputNumber('.');
  else if (e.key === '+') handleOperator('+');
  else if (e.key === '-') handleOperator('-');
  else if (e.key === '*') handleOperator('*');
  else if (e.key === '/') { e.preventDefault(); handleOperator('/'); }
  else if (e.key === 'Enter' || e.key === '=') handleEquals();
  else if (e.key === 'Escape') handleClear();
  else if (e.key === 'Backspace') handleBackspace();
  else if (e.key === '%') handlePercent();
});

updateDisplay();
