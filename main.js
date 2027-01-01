// Shared site behaviour
document.addEventListener('DOMContentLoaded', () => {
  // Mobile nav toggle
  const toggle = document.querySelector('.menu-toggle');
  const links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', () => links.classList.toggle('open'));
  }

  // Footer year
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Newsletter form — sends to API
  document.querySelectorAll('.cta-form').forEach(f => {
    f.addEventListener('submit', async e => {
      e.preventDefault();
      const input = f.querySelector('input');
      const btn = f.querySelector('button');
      const email = input.value.trim();
      if (!email) return;
      const originalText = btn.textContent;
      btn.textContent = 'Sending...';
      btn.disabled = true;
      try {
        const res = await fetch('/api/newsletter', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email })
        });
        if (!res.ok) throw new Error('Failed');
        btn.textContent = 'Subscribed ✓';
        input.value = '';
        setTimeout(() => { btn.textContent = originalText; btn.disabled = false; }, 4000);
      } catch (err) {
        btn.textContent = originalText;
        btn.disabled = false;
        alert('Something went wrong. Please try again or email hello@campshare.co.nz');
      }
    });
  });

  // Earnings calculator
  const calcInput = document.getElementById('calc-days');
  const calcResult = document.getElementById('calc-result');
  if (calcInput && calcResult) {
    const update = () => {
      const days = Math.max(0, Math.min(180, parseFloat(calcInput.value) || 0));
      const exampleRate = 175; // illustrative nightly rate
      const hostKeep = 0.95; // 5% host fee, as charged by the booking app
      const earnings = Math.round(days * exampleRate * hostKeep);
      calcResult.innerHTML = `<strong>$${earnings.toLocaleString()}</strong><span>estimated annual earnings · at an example rate of $${exampleRate} a night</span>`;
    };
    calcInput.addEventListener('input', update);
    update();
  }

  // FAQ filter
  document.querySelectorAll('.faq-cat').forEach(btn => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.cat;
      document.querySelectorAll('.faq-cat').forEach(b => b.classList.toggle('active', b === btn));
      document.querySelectorAll('.faq-item').forEach(item => {
        item.style.display = (cat === 'all' || item.dataset.cat === cat) ? '' : 'none';
      });
    });
  });
});
