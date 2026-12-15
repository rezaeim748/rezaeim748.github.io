document.addEventListener('DOMContentLoaded', function () {
  var theme = document.querySelector('#theme-toggle [role="button"]');
  if (theme) theme.addEventListener('keydown', function (event) {
    if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); theme.click(); }
  });
});
