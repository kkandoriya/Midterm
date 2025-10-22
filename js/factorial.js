function calculateFactorial() {
  const input = document.getElementById('numberInput').value;
  const output = document.getElementById('output');

  if (input === '' || input < 0) {
    output.innerText = 'Please enter a non-negative integer.';
    return;
  }

  let factorial = 1;
  for (let i = 1; i <= input; i++) {
    factorial *= i;
  }

  output.innerText = `${input}! = ${factorial}`;
}

// Dark/Light mode toggle
document.addEventListener('click', (e) => {
  if (e.target.dataset.bsThemeValue) {
    document.body.setAttribute('data-bs-theme', e.target.dataset.bsThemeValue);
  }
});