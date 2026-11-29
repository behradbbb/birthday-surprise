const $ = (selector) => document.querySelector(selector);
const sectionIds = ['chapter','story','secrets','heartSection','wonder','final'];

$('#enterBtn').addEventListener('click', () => {
  sectionIds.forEach(id => $('#' + id).classList.remove('hidden'));
  $('#chapter').scrollIntoView({ behavior: 'smooth' });
});

$('#choiceGrid').addEventListener('click', (event) => {
  const button = event.target.closest('button[data-answer]');
  if (!button) return;
  $('#choiceResult').textContent = button.dataset.answer === 'right'
    ? 'آفرین! معلومه که جواب درست رو می‌دونستی. جایزه‌ات: ادامه‌ی سورپرایز! ♡'
    : 'نههه! یه بار دیگه فکر کن؛ اژدهای کوچولو هم جواب رو می‌دونه! 🐉';
});

const secrets = [
  'راز اول: از بین تمام آدمای دنیا، من خوش‌شانس بودم که مسیرم به تو رسید.',
  'راز دوم: بعضی وقتا یه پیام کوتاه از تو می‌تونه کل روزمو عوض کنه.',
  'راز سوم: حتی وقتی از هم دوریم، کلی لحظه هست که با یاد تو لبخند می‌زنم.',
  'راز چهارم: دلم می‌خواد سال جدید زندگیت پر از اتفاقایی باشه که از خوشحالی ذوق کنی؛ و منم از دور باهات ذوق کنم.'
];
let opened = 0;
let heartRevealed = false;
const persianNumbers = ['۰','۱','۲','۳','۴'];

function updateHeart() {
  document.querySelectorAll('.heart-piece').forEach((piece, index) => {
    piece.classList.toggle('filled', index < opened);
  });
  $('#heartStatus').textContent = `${persianNumbers[opened]} از ۴ تکه باز شده`;
}

$('#heartRevealBtn').addEventListener('click', () => {
  heartRevealed = true;
  $('#heartPuzzleWrap').classList.add('revealed');
  $('#heartPuzzleContent').setAttribute('aria-hidden', 'false');
  $('#heartRevealBtn').setAttribute('aria-expanded', 'true');
  $('#heartRevealBtn').textContent = 'قلبم رو برات باز کردم… ♥';
});

$('#secretBtn').addEventListener('click', () => {
  if (!heartRevealed) {
    $('#secretText').textContent = 'اول روی قلب بزن تا سورپرایز کوچیکش رو ببینی! ♥';
    $('#heartRevealBtn').focus();
    return;
  }
  if (opened >= 4) return;
  $('#secretText').textContent = secrets[opened];
  opened += 1;
  $('#secretCount').textContent = opened < 4 ? `SECRET 0${opened + 1} / 04` : 'ALL SECRETS UNLOCKED';
  $('#progressFill').style.width = `${opened * 25}%`;
  updateHeart();
  if (opened === 4) {
    $('#secretBtn').textContent = 'همه‌ی رازها باز شدن! ♡';
    $('#secretBtn').disabled = true;
    setTimeout(() => $('#heartSection').scrollIntoView({ behavior: 'smooth', block: 'center' }), 500);
  }
});
updateHeart();

// Detective mini-game: collect four clues, then make the final deduction.
const wonderCards = [...document.querySelectorAll('.wonder-card')];
let cluesFound = 0;
const persianDigits = ['۰','۱','۲','۳','۴'];
function updateEvidenceBoard() {
  $('#clueCount').textContent = `${persianDigits[cluesFound]} / ۴`;
  $('#evidenceDots').textContent = Array.from({length: 4}, (_, i) => i < cluesFound ? '●' : '○').join(' ');
}
wonderCards.forEach(card => card.addEventListener('click', () => {
  if (card.classList.contains('open')) return;
  card.classList.add('open');
  card.setAttribute('aria-expanded', 'true');
  card.querySelector('.evidence-status').textContent = 'COLLECTED ✓';
  card.classList.add('collected');
  cluesFound += 1;
  updateEvidenceBoard();
  if (cluesFound === 4) {
    $('#deductionPanel').hidden = false;
    $('#deductionPanel').scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
}));

document.querySelectorAll('.suspect-choice').forEach(choice => choice.addEventListener('click', () => {
  const result = $('#deductionResult');
  document.querySelectorAll('.suspect-choice').forEach(item => item.classList.remove('selected','wrong-pick'));
  if (choice.dataset.suspect === 'birthday') {
    choice.classList.add('selected');
    result.textContent = '🎯 دقیقاً! همه‌ی سرنخ‌ها به خودِ تو می‌رسن. اژدها قلبش رو با افتخار بهت داده!';
    $('#wonderFinale').hidden = false;
    $('#wonderFinale').scrollIntoView({ behavior: 'smooth', block: 'center' });
  } else {
    choice.classList.add('wrong-pick');
    result.textContent = choice.dataset.suspect === 'dragon'
      ? 'نه! اژدها خودش شاکیه که قلبش گم شده؛ یه بار دیگه مدارک رو مرور کن! 🐉'
      : 'نزدیک شدی، اما سازنده فقط ردِ علاقه‌ش رو جا گذاشته؛ مظنون اصلی یه نفر دیگه‌ست…';
  }
}));
updateEvidenceBoard();

$('#replayBtn').addEventListener('click', () => {
  opened = 0;
  heartRevealed = false;
  $('#heartPuzzleWrap').classList.remove('revealed');
  $('#heartPuzzleContent').setAttribute('aria-hidden', 'true');
  $('#heartRevealBtn').setAttribute('aria-expanded', 'false');
  $('#heartRevealBtn').textContent = 'یه سورپرایز کوچیک اینجاست… ♥';
  $('#secretText').textContent = 'برای باز کردن اولین راز، دکمه رو بزن…';
  $('#secretCount').textContent = 'SECRET 01 / 04';
  $('#progressFill').style.width = '0%';
  $('#secretBtn').disabled = false;
  $('#secretBtn').innerHTML = 'راز بعدی رو باز کن <span>↙</span>';
  wonderCards.forEach(card => { card.classList.remove('open','collected'); card.setAttribute('aria-expanded', 'false'); card.querySelector('.evidence-status').textContent = 'SEALED'; });
  cluesFound = 0;
  updateEvidenceBoard();
  $('#deductionPanel').hidden = true;
  $('#deductionResult').textContent = '';
  document.querySelectorAll('.suspect-choice').forEach(item => item.classList.remove('selected','wrong-pick'));
  $('#wonderFinale').hidden = true;
  updateHeart();
  sectionIds.forEach(id => $('#' + id).classList.add('hidden'));
  $('#home').scrollIntoView({ behavior: 'smooth' });
});

const audio = $('#bgMusic');
let musicOn = false;
const musicGate = $('#musicGate');
const startSurpriseBtn = $('#startSurpriseBtn');
startSurpriseBtn.addEventListener('click', async () => {
  try {
    await audio.play();
    musicOn = true;
    $('#musicBtn').innerHTML = '♫ <small>ON</small>';
    musicGate.classList.add('gate-hidden');
    document.body.classList.add('surprise-started');
  } catch (error) {
    alert('اول فایل آهنگ را با نام gharibe.mp3 داخل پوشه music قرار بده، بعد سایت را دوباره باز کن.');
  }
});
$('#musicBtn').addEventListener('click', async () => {
  if (!musicOn) {
    try {
      await audio.play();
      musicOn = true;
      $('#musicBtn').innerHTML = '♫ <small>ON</small>';
    } catch (error) {
      $('#musicBtn').innerHTML = '♫ <small>ADD MP3</small>';
      alert('برای پخش آهنگ، فایل مجاز «gharibe.mp3» رو داخل پوشه‌ی music قرار بده.');
    }
  } else {
    audio.pause();
    musicOn = false;
    $('#musicBtn').innerHTML = '♫ <small>MUSIC</small>';
  }
});
