(function () {
  var themeToggle = document.getElementById('theme-toggle');

  if (!themeToggle) {
    return;
  }

  var storedTheme = null;

  try {
    storedTheme = window.localStorage.getItem('portfolio-theme');
  } catch (error) {
    storedTheme = null;
  }

  var isDark = storedTheme === 'dark';
  themeToggle.checked = isDark;
  document.documentElement.dataset.theme = isDark ? 'dark' : 'light';

  themeToggle.addEventListener('change', function () {
    var theme = themeToggle.checked ? 'dark' : 'light';

    document.documentElement.dataset.theme = theme;

    try {
      window.localStorage.setItem('portfolio-theme', theme);
    } catch (error) {
      // The theme still applies for the current page if storage is unavailable.
    }
  });

  window.addEventListener('storage', function (event) {
    if (event.key !== 'portfolio-theme') {
      return;
    }

    var darkMode = event.newValue === 'dark';
    themeToggle.checked = darkMode;
    document.documentElement.dataset.theme = darkMode ? 'dark' : 'light';
  });
})();
