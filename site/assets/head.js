// Runs in <head> before first paint (kept out of inline <script> so the site's CSP can stay script-src 'self').
document.documentElement.classList.add('m-enter', 'mo-js');
setTimeout(() => document.documentElement.classList.add('m-enter-done'), 700);
setTimeout(() => document.documentElement.classList.add('mo-safe'), 2500);
