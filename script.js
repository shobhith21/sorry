const slides = [...document.querySelectorAll('.slide')];
const progress = document.querySelector('#progress');
let current = 0;

function showSlide(index) {
  current = index;
  slides.forEach((slide, i) => slide.classList.toggle('active', i === index));
  progress.textContent = `${String(index + 1).padStart(2, '0')} / 05`;
}

document.querySelectorAll('.next').forEach(button => button.addEventListener('click', () => showSlide(current + 1)));

const yes = document.querySelector('#yesBtn');
const no = document.querySelector('#noBtn');
const note = document.querySelector('#noNote');
let noCount = 0;
const noReplies = [
  'Di, oru chance tharamo? 🥺',
  'Itrem deshyam? Cat also is crying…',
  'Okay okay, no button is getting shy now.',
  'This button has officially given up, ketto. 😭'
];

no.addEventListener('click', () => {
  noCount += 1;
  note.textContent = noReplies[Math.min(noCount - 1, noReplies.length - 1)];
  const scale = Math.max(.28, 1 - noCount * .2);
  no.style.transform = `scale(${scale})`;
  no.style.padding = `${Math.max(4, 15 - noCount * 3)}px ${Math.max(6, 20 - noCount * 4)}px`;
  yes.style.transform = `scale(${1 + noCount * .08})`;
  if (noCount >= 4) no.classList.add('vanish');
});

yes.addEventListener('click', () => showSlide(4));
document.querySelector('#restart').addEventListener('click', () => {
  noCount = 0; note.textContent = ''; no.classList.remove('vanish');
  no.removeAttribute('style'); yes.removeAttribute('style'); showSlide(0);
});
