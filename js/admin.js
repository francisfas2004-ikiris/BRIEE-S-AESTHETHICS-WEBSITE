// The static site has no server-side authentication, so the browser-only editor
// remains disabled. Do not replace this with a client-side password check.
(() => {
  document.addEventListener('DOMContentLoaded', () => {
    const login = document.querySelector('#admin-login');
    const tools = document.querySelector('#admin-tools');
    const warning = document.querySelector('.warning-box');

    if (login) login.hidden = true;
    if (tools) tools.hidden = true;

    if (warning) {
      warning.textContent = 'Product editing is disabled because this static site has no secure server-side authentication. Set up trusted hosting access controls or an authenticated backend before enabling admin tools.';
    }
  });
})();
