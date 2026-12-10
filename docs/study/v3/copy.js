document.querySelectorAll('.code-box').forEach((box) => {
  const head = box.querySelector('.code-head');
  const pre = box.querySelector('pre');
  if (!head || !pre) return;

  const actions = document.createElement('div');
  actions.className = 'code-actions';

  const existingTag = head.querySelector(':scope > span:last-child');
  if (existingTag && existingTag !== head.firstElementChild) {
    actions.appendChild(existingTag);
  }

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'copy-btn';
  btn.setAttribute('aria-label', 'Copy code');
  btn.innerHTML = '<i class="bi bi-clipboard"></i><span>Copy</span>';

  btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(pre.textContent);
      btn.classList.add('copied');
      btn.innerHTML = '<i class="bi bi-check2"></i><span>Copied</span>';
      setTimeout(() => {
        btn.classList.remove('copied');
        btn.innerHTML = '<i class="bi bi-clipboard"></i><span>Copy</span>';
      }, 1800);
    } catch {
      btn.innerHTML = '<i class="bi bi-x-lg"></i><span>Failed</span>';
      setTimeout(() => {
        btn.innerHTML = '<i class="bi bi-clipboard"></i><span>Copy</span>';
      }, 1800);
    }
  });

  actions.appendChild(btn);
  head.appendChild(actions);
});
