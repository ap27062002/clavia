/* ------------------------------------------------------------------
   The app's own sign-in page, from the PM's artifact "Clavia Sign-in
   Pages" (11 Nov). Her layout, her words, her photograph; our tokens,
   our fonts, and the Clavia quill the rest of the app draws (quill.js)
   rather than a mark of its own.

   It is the first thing the app shows, once per browser session:
   loginNeeded() says whether to draw it, and loginPage(onDone) returns
   the page, calling onDone once the person is through.

   A prototype, so any username and password are taken. Nothing typed
   is kept: the only thing that outlives the form is the flag saying
   somebody signed in.
------------------------------------------------------------------ */

const LOGIN_KEY = 'clavia-signed-in';

/* Signed in for this browser session? A blocked store answers yes, so a
   locked-down browser is never shut out of the prototype. */
function loginNeeded() {
  if (/[?&]embed=1/.test(location.search)) return false;
  if (/[?&]app=sales/.test(location.search)) return false;   // handed over from the Salesforce page: the rep is already signed in   // Clavia inside another app (Salesforce) is already signed in
  if (document.body && document.body.dataset.entry) return false;   // a page of its own for one view (build.mjs): a shared link opens straight on it
  try { return sessionStorage.getItem(LOGIN_KEY) !== '1'; }
  catch (e) { return false; }
}
function loginRemember() {
  try { sessionStorage.setItem(LOGIN_KEY, '1'); } catch (e) { /* nothing to keep it in */ }
}

const LG_EYE = '<svg width="18" height="18" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1.6 8C3 5.2 5.3 3.6 8 3.6S13 5.2 14.4 8C13 10.8 10.7 12.4 8 12.4S3 10.8 1.6 8Z"/><circle cx="8" cy="8" r="2.1"/></svg>';
const LG_EYE_OFF = '<svg width="18" height="18" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1.6 8C3 5.2 5.3 3.6 8 3.6S13 5.2 14.4 8C13 10.8 10.7 12.4 8 12.4S3 10.8 1.6 8Z"/><circle cx="8" cy="8" r="2.1"/><path d="M2.2 2.2l11.6 11.6"/></svg>';
const LG_WARN = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#B4483C" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7.5v5.5M12 16.5h.01"/></svg>';
const LG_MAIL = '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="1.8" y="3.2" width="12.4" height="9.6" rx="1.8"/><path d="M2.4 4.2L8 8.6l5.6-4.4"/></svg>';

/* The sign-in page. `onDone` runs once, after the person is through. */
function loginPage(onDone) {
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };

  const page = el('div', 'lg');

  /* ---- left: the brand ---------------------------------------- */
  const brand = el('section', 'lg-brand');
  brand.setAttribute('aria-label', 'The Legal Brain');

  const logo = el('div', 'lg-logo');
  logo.append(quillEl('static', { tone: 'rail' }), el('b', null, 'Clavia'));

  const pitch = el('div', 'lg-pitch');
  pitch.append(
    el('h1', null, 'The Legal Brain'),
    el('p', null, 'Your AI legal team across the organization, bringing answers, reviews and signed contracts to every request.'),
  );

  const legal = el('nav', 'lg-legal');
  legal.setAttribute('aria-label', 'Legal');
  for (const word of ['Privacy', 'Terms of Service']) {
    const b = el('button', null, word);
    b.type = 'button';
    b.onclick = () => pbToast(word + ' is not written yet in the prototype.');
    legal.append(b);
  }
  brand.append(logo, pitch, legal);

  /* ---- right: the form ---------------------------------------- */
  const auth = el('section', 'lg-auth');
  const form = el('form', 'lg-card');
  form.noValidate = true;

  const mark = el('div', 'lg-float');
  mark.style.alignSelf = 'center';
  mark.style.display = 'flex';
  const quill = quillEl('greet', { tone: 'paper', cls: 'lg-mark', then: 'idle' });
  mark.append(quill);

  const title = el('h2', 'lg-title');
  title.append(document.createTextNode('Ask '), Object.assign(el('em'), { textContent: 'Clavia' }));
  const tagline = el('p', 'lg-tagline', 'Your Legal Brain that gets work done');

  const bad = el('div', 'lg-banner bad');
  bad.setAttribute('role', 'alert');
  bad.innerHTML = LG_WARN;
  bad.append(el('span', null, 'That username and password don’t match. Check them and try again, or reset your password.'));

  const say = el('div', 'lg-banner say');
  say.setAttribute('role', 'status');
  say.innerHTML = LG_MAIL;
  const sayText = el('span');
  say.append(sayText);

  /* one field: its label, its box and the line that says what is wrong */
  const field = (id, label, type, placeholder, wrong) => {
    const wrap = el('div', 'lg-field' + (type === 'password' ? ' pw' : ''));
    const lab = el('label', null, label);
    lab.htmlFor = id;
    const input = el('input');
    Object.assign(input, { id, type, placeholder, autocomplete: 'off', spellcheck: false });
    if (type === 'text') input.setAttribute('autocapitalize', 'none');
    const err = el('div', 'lg-err', wrong);
    wrap.append(lab, input, err);
    input.oninput = () => { wrap.classList.remove('bad'); bad.classList.remove('on'); };
    return { wrap, input };
  };

  const user = field('lg-username', 'Username*', 'text', 'Enter your username', 'Enter your username.');
  const pass = field('lg-password', 'Password*', 'password', 'Enter your password', 'Enter your password.');

  const eye = el('button', 'lg-eye');
  eye.type = 'button';
  eye.innerHTML = LG_EYE;
  eye.setAttribute('aria-label', 'Show password');
  eye.setAttribute('aria-pressed', 'false');
  eye.onclick = () => {
    const shown = pass.input.type === 'text';
    pass.input.type = shown ? 'password' : 'text';
    eye.innerHTML = shown ? LG_EYE : LG_EYE_OFF;
    eye.setAttribute('aria-label', shown ? 'Show password' : 'Hide password');
    eye.setAttribute('aria-pressed', String(!shown));
  };
  pass.wrap.append(eye);

  const forgot = el('button', 'lg-forgot', 'Forgot password?');
  forgot.type = 'button';
  forgot.onclick = () => {
    sayText.textContent = 'If that account exists, a reset link is on its way. The prototype sends nothing.';
    say.classList.add('on');
    bad.classList.remove('on');
  };

  const go = el('button', 'lg-go', 'Continue');
  go.type = 'submit';
  go.setAttribute('aria-busy', 'false');

  const help = el('p', 'lg-help', 'New to Clavia? Ask your legal operations admin for access.');

  form.append(mark, title, tagline, bad, say, user.wrap, pass.wrap, forgot, go, help);
  auth.append(form);
  page.append(brand, auth);

  /* ---- going through ------------------------------------------ */
  let busy = false;
  form.onsubmit = (e) => {
    e.preventDefault();
    if (busy) return;
    say.classList.remove('on');

    /* an empty box is named, rather than the pair being called wrong */
    const empty = [];
    for (const f of [user, pass]) {
      const blank = !f.input.value.trim();
      f.wrap.classList.toggle('bad', blank);
      if (blank) empty.push(f);
    }
    if (empty.length) { empty[0].input.focus(); return; }

    /* a prototype takes any name and any password; what is typed is
       never kept, and only the flag outlives this page */
    busy = true;
    go.setAttribute('aria-busy', 'true');
    go.textContent = 'Signing in…';
    user.input.disabled = pass.input.disabled = true;
    quillState(quill, 'work');

    setTimeout(() => {
      quillState(quill, 'done', 'idle');
      go.textContent = 'Signed in';
      setTimeout(() => {
        loginRemember();
        page.remove();
        if (typeof onDone === 'function') onDone();
      }, 420);
    }, 900);
  };

  setTimeout(() => user.input.focus(), 60);
  return page;
}
