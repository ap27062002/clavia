/* ==================================================================
   Clavia for Word · the add-in signs in first.

   The sign-in screen from the "Clavia for Word · Sign in" design
   (handoff/word-signin/Login.dc.html), rebuilt on the house pieces.
   The first time a contract page would show the review pane — the
   add-in grown out of it — the pane is this screen instead, with the
   document still beside it; signing in reveals the pane and one
   sessionStorage flag keeps it from ever asking twice that session.

   Scripted, like everything here: any username and password are
   accepted and nothing typed is kept. Continue with a field empty
   shows the design's own error alert; Forgot password only says, in
   a toast, what the design's reset notice says.

   Loaded before review.js; runs at call time.
   ================================================================== */

const WSI_KEY = 'clavia-word-signin';

function wordSignedIn() {
  try { return sessionStorage.getItem(WSI_KEY) === '1'; } catch { return true; }
}

function wordSigninPane(onDone) {
  const pane = h('div', { class: 'wsi' });
  let busy = false, timer = 0;

  /* the quill and its swoosh, as the design draws them */
  const QUILL =
    '<svg width="72" height="72" viewBox="0 0 48 48" role="img" aria-label="Clavia">'
    + '<path class="wsi-swoosh" pathLength="100" d="M6.8 46.1C13 44.2 18 47.6 25 45.8S37 44.2 43.5 45.6" fill="none" stroke="currentColor" stroke-width="0.9" stroke-linecap="round" stroke-opacity="0.75"/>'
    + '<g class="wsi-quill">'
    + '<path d="M13.2 34.15L12.64 32.44L13.23 29.91L14.05 27.76L15.01 25.78L16.08 23.91L17.23 22.15L18.46 20.46L19.75 18.86L21.1 17.33L22.5 15.87L25.42 13.16L26.93 11.91L28.47 10.74L30.01 9.64L31.57 8.62L33.12 7.68L34.67 6.82L36.19 6.07L37.67 5.45L39.09 4.98L40.37 4.79L41.9 5.2L42.95 5.96L43.67 6.9L43.66 7.98L43.05 9.73L42 11.58L40.67 13.48L38.56 16.09L37.39 17.4L35.49 19.4L33.45 21.4L31.25 23.42L28.89 25.45L26.35 27.49L23.57 29.56L20.4 31.66L17.83 33.11L16.2 33.87Z" fill="currentColor" fill-opacity="0.62"/>'
    + '<path d="M9.46 42.71L13.44 35.23L17.96 28.68L23.43 22.13L29.86 15.59L36.14 9.99L41.9 5.34L41.7 5.06L35.8 9.58L29.34 15.02L22.67 21.41L17.69 26.94L13.39 32.51L9.77 38.12L7.74 41.89Z" fill="currentColor"/>'
    + '<path d="M9.5 42.73L6.8 46.1L7.7 41.87Z" fill="currentColor"/>'
    + '</g></svg>';
  const ALERT_IC =
    '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#D2332B" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7.5v5.5"/><path d="M12 16.5h.01"/></svg>';
  const EYE =
    '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1.6 8C3 5.2 5.3 3.6 8 3.6C10.7 3.6 13 5.2 14.4 8C13 10.8 10.7 12.4 8 12.4C5.3 12.4 3 10.8 1.6 8Z"/><circle cx="8" cy="8" r="2.1"/></svg>';
  const EYE_OFF =
    '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.2 2.2L13.8 13.8"/><path d="M6.4 3.8C6.9 3.7 7.4 3.6 8 3.6C10.7 3.6 13 5.2 14.4 8C13.9 9 13.3 9.8 12.6 10.5M10.3 11.9C9.6 12.2 8.8 12.4 8 12.4C5.3 12.4 3 10.8 1.6 8C2.2 6.8 3 5.8 3.9 5.1"/><path d="M6.6 6.6C6.2 7 6 7.5 6 8C6 9.1 6.9 10 8 10C8.5 10 9 9.8 9.4 9.4"/></svg>';
  const PEN =
    '<svg width="18" height="18" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><g class="wsi-pen"><path d="M10.9 2.2C11.4 1.7 12.2 1.7 12.7 2.2L13.3 2.8C13.8 3.3 13.8 4.1 13.3 4.6L6.2 11.7L3.4 12.5L4.2 9.7L10.9 2.2Z"/><path d="M9.8 3.4L12.1 5.7"/></g><path class="wsi-penline" pathLength="10" d="M2.2 14.4C3.6 13.6 4.6 14.8 6 14.1C7.4 13.4 8.4 14.6 9.8 13.9" stroke-width="1.2"/></svg>';
  const RING_TICK =
    '<svg width="56" height="56" viewBox="0 0 56 56" aria-hidden="true"><circle class="wsi-ring" pathLength="100" cx="28" cy="28" r="25" fill="none" stroke="#1A8A3F" stroke-width="2" stroke-linecap="round" transform="rotate(-90 28 28)"/><path class="wsi-tick" pathLength="100" d="M18 28.6L24.8 35.2L38.4 21.6" fill="none" stroke="#1A8A3F" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  const user = h('input', { id: 'wsi-user', class: 'wsi-input', type: 'text', autocomplete: 'username',
    autocapitalize: 'none', spellcheck: 'false', placeholder: 'Enter your username' });
  const pw = h('input', { id: 'wsi-pw', class: 'wsi-input', type: 'password',
    autocomplete: 'current-password', placeholder: 'Enter your password' });
  const eye = h('button', { class: 'wsi-eye', type: 'button', 'aria-label': 'Show password', html: EYE });
  eye.onclick = () => {
    const show = pw.type === 'password';
    pw.type = show ? 'text' : 'password';
    eye.innerHTML = show ? EYE_OFF : EYE;
    eye.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
  };

  const alertSlot = h('div', {});
  const go = h('button', { class: 'wsi-continue', type: 'button' }, 'Continue');

  /* the design's error alert, its words exactly */
  const complain = () => {
    alertSlot.innerHTML = '';
    alertSlot.append(h('div', { class: 'wsi-alert', role: 'alert' },
      h('span', { html: ALERT_IC }),
      h('span', {}, 'That username and password don’t match. Check them and try again, or reset your password.')));
    user.classList.toggle('is-bad', !user.value.trim());
    pw.classList.toggle('is-bad', !pw.value);
  };

  const submit = () => {
    if (busy) return;
    if (!user.value.trim() || !pw.value) { complain(); return; }
    busy = true;
    alertSlot.innerHTML = '';
    user.disabled = pw.disabled = eye.disabled = true;
    go.innerHTML = ''; go.setAttribute('aria-busy', 'true');
    go.append(h('span', { html: PEN }), 'Signing in…');
    /* the name shown back is read from the box, never kept */
    const typed = user.value.trim();
    const name = (typed.split('@')[0] || '').split(/[._-]/)[0];
    const first = name ? name.charAt(0).toUpperCase() + name.slice(1) : '';
    timer = setTimeout(() => {
      if (!pane.isConnected) return;
      sheet.innerHTML = '';
      sheet.append(h('div', { class: 'wsi-done', role: 'status' },
        h('span', { html: RING_TICK }),
        h('h1', { class: 'wsi-h1' }, first ? `Welcome back, ${first}` : 'Welcome back'),
        h('p', { class: 'wsi-done-as' }, `Signed in as ${typed}`),
        h('div', { class: 'wsi-track' }, h('div', { class: 'wsi-bar' })),
        h('p', { class: 'wsi-done-note' }, 'Opening your workspace…')));
      timer = setTimeout(() => {
        if (!pane.isConnected) return;
        try { sessionStorage.setItem(WSI_KEY, '1'); } catch {}
        onDone?.();
      }, 600);
    }, 900);
  };
  go.onclick = submit;
  const onKey = (e) => { if (e.key === 'Enter') { e.preventDefault(); submit(); } };
  user.onkeydown = onKey; pw.onkeydown = onKey;

  /* a dead control here, like everywhere in the prototype: it only says */
  const forgot = h('button', { class: 'wsi-forgot', type: 'button', onclick: () => {
    if (busy) return;
    const typed = user.value.trim();
    pbToast(typed
      ? `We’ve sent a reset link to the email on file for ${typed}. It expires in 30 minutes.`
      : 'Enter your username first, then we’ll send a reset link');
  } }, 'Forgot password?');

  const sheet = h('main', { class: 'wsi-sheet' },
    h('div', { class: 'wsi-form' },
      h('h1', { class: 'wsi-h1' }, 'Sign in'),
      h('p', { class: 'wsi-lead' }, 'Use your work account to open Clavia in Word.'),
      alertSlot,
      h('div', { class: 'wsi-fields' },
        h('div', {},
          h('label', { class: 'wsi-label', for: 'wsi-user' }, 'Username'), user),
        h('div', {},
          h('label', { class: 'wsi-label', for: 'wsi-pw' }, 'Password'),
          h('div', { class: 'wsi-pwwrap' }, pw, eye))),
      h('div', { class: 'wsi-forgot-row' }, forgot),
      go));

  pane.append(
    h('header', { class: 'wsi-head' },
      h('div', { class: 'wsi-float', html: QUILL }),
      h('div', {},
        h('div', { class: 'wsi-word' }, 'Clavia'),
        h('div', { class: 'wsi-tag' }, 'Legal work, drafted with care'))),
    sheet);
  return pane;
}
