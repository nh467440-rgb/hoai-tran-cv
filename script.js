(() => {
  const toastEl = document.getElementById('toast');
  const printBtn = document.getElementById('printBtn');
  const copyTriggers = document.querySelectorAll('[data-copy]');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('is-visible');
    }, 2200);
  }

  async function copyText(value) {
    if (!value) return;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(value);
      } else {
        const tempInput = document.createElement('textarea');
        tempInput.value = value;
        tempInput.setAttribute('readonly', '');
        tempInput.style.position = 'fixed';
        tempInput.style.opacity = '0';
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);
      }
      showToast(`Đã sao chép: ${value}`);
    } catch {
      showToast('Không thể sao chép tự động, vui lòng bôi đen văn bản.');
    }
  }

  copyTriggers.forEach((btn) => {
    btn.addEventListener('click', () => {
      copyText(btn.dataset.copy);
    });
  });

  if (printBtn) {
    printBtn.addEventListener('click', () => {
      window.print();
    });
  }
})();
