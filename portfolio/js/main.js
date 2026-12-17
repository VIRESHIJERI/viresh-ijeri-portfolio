// Edit these values
const CONFIG = {
  email: 'vireshaijeri5@gmail.com',
  leetcode: '',        // your LeetCode profile URL
  web3formsKey: ''     // free access key from web3forms.com
};
const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);
document.documentElement.classList.add('js');

$('#email').href = 'mailto:' + CONFIG.email;
if (CONFIG.leetcode) { $('#leetcode').href = CONFIG.leetcode; $('#leetcode').hidden = false; }

// Hide resume buttons until resume.pdf exists
fetch('resume.pdf', { method: 'HEAD' }).then(r => { if (!r.ok) $$('.resume').forEach(a => a.remove()); }).catch(() => {});

// Hero composition: offset contour rings
$('.lines').innerHTML = Array.from({ length: 16 }, (_, i) =>
  `<ellipse cx="400" cy="400" rx="${90 + i * 20}" ry="${60 + i * 17}" transform="rotate(${i * 7} 400 400)"/>`).join('');

const onScroll = () => {
  $('#nav').classList.toggle('solid', scrollY > 40);
  $('#progress').style.transform = `scaleX(${scrollY / (document.body.scrollHeight - innerHeight)})`;
  let current = 'home';
  $$('main section').forEach(s => { if (s.getBoundingClientRect().top < innerHeight / 2) current = s.id; });
  $$('#links a').forEach(a => a.classList.toggle('active', a.hash === '#' + current));
};
addEventListener('scroll', onScroll, { passive: true });
onScroll();

const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: 0.1 });
$$('.reveal').forEach(el => io.observe(el));

const toggle = open => { $('#links').classList.toggle('open', open); $('#menu').setAttribute('aria-expanded', open); };
$('#menu').onclick = () => toggle(!$('#links').classList.contains('open'));
$$('#links a').forEach(a => a.addEventListener('click', () => toggle(false)));

$('#form').addEventListener('submit', async e => {
  e.preventDefault();
  const form = e.target, note = $('#note');
  if (!CONFIG.web3formsKey) { note.textContent = 'The form isn’t connected yet. Please use the email link.'; return; }
  note.textContent = 'Sending…';
  try {
    const body = new FormData(form);
    body.append('access_key', CONFIG.web3formsKey);
    const res = await fetch('https://api.web3forms.com/submit', { method: 'POST', body });
    const data = await res.json();
    if (!data.success) throw new Error();
    form.reset();
    note.textContent = 'Message sent.';
  } catch { note.textContent = 'Message not sent. Please try again or use the email link.'; }
});
