(function () {
  const total = 5;
  const answers = {
    q1: ['a'],
    q2: ['a', 'b', 'c'],
    q3: ['b'],
    q4: ['a', 'b', 'd'],
    q5: ['b']
  };
  const resultEl = document.getElementById('result');
  const form = document.getElementById('quizForm');
  let lastScore = null;

  function checkAnswers() {
    let score = 0, answered = 0;

    for (let i = 1; i <= total; i++) {
      const inputs = Array.from(document.querySelectorAll('input[name="q' + i + '"]'));
      const selected = inputs.filter(inp => inp.checked).map(inp => inp.value);
      const correct = answers['q' + i];
      if (selected.length) answered++;

      const isRight = selected.length === correct.length &&
        selected.every(val => correct.includes(val));
      if (isRight) score++;

      const box = document.getElementById('box' + i);
      box.classList.remove('right', 'wrong');
      box.classList.add(isRight ? 'right' : 'wrong');

      inputs.forEach(inp => {
        const label = inp.parentElement;
        label.classList.remove('is-correct', 'is-wrong');
        if (correct.includes(inp.value)) label.classList.add('is-correct');
        else if (inp.checked) label.classList.add('is-wrong');
        inp.disabled = true;
      });
    }

    lastScore = score;
    resultEl.classList.remove('warn');
    resultEl.textContent = 'Osvojili ste ' + score + ' od ' + total + ' poena!';
    document.getElementById('checkBtn').disabled = true;
  }

  function retry() {
    form.reset();
    document.querySelectorAll('.question').forEach(b => b.classList.remove('right', 'wrong'));
    document.querySelectorAll('.question label').forEach(l => l.classList.remove('is-correct', 'is-wrong'));
    document.querySelectorAll('#quizForm input').forEach(i => i.disabled = false);
    resultEl.textContent = '';
    lastScore = null;
    document.getElementById('checkBtn').disabled = false;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  document.getElementById('checkBtn').onclick = checkAnswers;
  document.getElementById('retryBtn').onclick = retry;

  Share.init({
    target: '#contentToConvert',
    name: 'Kviz',
    title: 'Kviz - IPI Akademija',
    getSummary: () => lastScore === null
      ? 'Kviz - IPI Akademija'
      : 'Moj rezultat na kvizu: ' + lastScore + ' od ' + total + ' poena.'
  });
})();
