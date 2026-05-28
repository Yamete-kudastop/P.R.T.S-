document.addEventListener('DOMContentLoaded', () => {
  // Tab switching for screenshots
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.tab-content');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;
      tabBtns.forEach(b => b.classList.remove('active'));
      tabContents.forEach(c => c.classList.remove('active'));
      btn.classList.add('active');
      const content = document.getElementById('tab-' + target);
      if (content) content.classList.add('active');
    });
  });

  // Auto-cycle tabs
  let currentTab = 0;
  const tabIds = ['dashboard', 'whitelist', 'analyse', 'ia', 'logs'];
  let autoCycle = setInterval(() => {
    currentTab = (currentTab + 1) % tabIds.length;
    const btn = document.querySelector(`[data-tab="${tabIds[currentTab]}"]`);
    if (btn) btn.click();
  }, 5000);

  // Stop auto-cycle on manual click
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      clearInterval(autoCycle);
    });
  });
});
