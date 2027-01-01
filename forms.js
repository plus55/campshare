// Sends each form as JSON to the address in its data-to, and shows data-done when it arrives.
for (const form of document.querySelectorAll('form[data-to]')) {
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const said = form.querySelector('[role=status]'), btn = form.querySelector('button');
    btn.disabled = true;
    said.textContent = 'Sending…';
    try {
      const res = await fetch(form.dataset.to, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!res.ok) throw new Error(res.status);
      form.reset();
      said.textContent = form.dataset.done;
    } catch {
      said.textContent = 'That didn’t send. Please email hello@campshare.co.nz instead.';
    }
    btn.disabled = false;
  });
}
