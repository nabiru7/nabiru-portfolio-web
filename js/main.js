document.documentElement.classList.add('js');

// Let the visitor interact with the floating pet.
(function () {
  var pet = document.querySelector('.pet');
  var message = document.getElementById('pet-message');
  if (!pet || !message) return;

  var greetings = [
    'Hey! Nice to see you.',
    'Keep exploring — there is more to discover.',
    'Hope your day is going well!'
  ];
  var greetingIndex = 0;

  pet.addEventListener('click', function () {
    message.textContent = greetings[greetingIndex];
    message.hidden = false;
    greetingIndex = (greetingIndex + 1) % greetings.length;

    pet.classList.remove('is-excited');
    window.requestAnimationFrame(function () {
      pet.classList.add('is-excited');
    });
  });

  pet.addEventListener('animationend', function (event) {
    if (event.animationName === 'pet-bounce') {
      pet.classList.remove('is-excited');
    }
  });
})();

// Update the terminal's last-login line every second.
(function () {
  var el = document.getElementById('last-login');
  if (!el) return;

  var days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  var months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  function renderLoginTime() {
    var now = new Date();
    var dayName = days[now.getDay()];
    var monthName = months[now.getMonth()];
    var dayNum = now.getDate();
    var dateSep = dayNum < 10 ? '  ' : ' ';
    var hours = String(now.getHours()).padStart(2, '0');
    var minutes = String(now.getMinutes()).padStart(2, '0');
    var seconds = String(now.getSeconds()).padStart(2, '0');

    el.textContent =
      '# Last login: ' +
      dayName + ' ' +
      monthName +
      dateSep +
      dayNum + ' ' +
      hours + ':' +
      minutes + ':' +
      seconds +
      ' on ttys001';
  }

  renderLoginTime();
  setInterval(renderLoginTime, 1000);
})();

// Type each terminal command, reveal its output, and move the cursor.
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var typed = [].slice.call(document.querySelectorAll('.typed'));
  var cursor = document.querySelector('.cursor');
  var endPrompt = document.getElementById('end-prompt');

  function finish() {
    endPrompt.classList.add('on');
    endPrompt.appendChild(cursor);
  }

  if (reduce) {
    document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('on'); });
    typed.forEach(function (el) { el.textContent = el.dataset.text; });
    finish();
    return;
  }

  typed.forEach(function (el) { el.textContent = ''; });

  function typeOne(el, done) {
    var text = el.dataset.text, i = 0;
    el.after(cursor);
    (function step() {
      el.textContent = text.slice(0, ++i);
      if (i < text.length) setTimeout(step, 45 + Math.random() * 35);
      else setTimeout(done, 250);
    })();
  }

  var idx = 0;
  (function next() {
    if (idx >= typed.length) { finish(); return; }
    var el = typed[idx++];
    typeOne(el, function () {
      var out = el.closest('section').querySelector('.reveal');
      if (out) out.classList.add('on');
      setTimeout(next, 200);
    });
  })();
})();
