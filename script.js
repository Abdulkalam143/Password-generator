/**
 * PassForge — Password Generator
 * script.js
 */

'use strict';

/* ── Character Sets ── */
const CHAR_SETS = {
  uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  lowercase: 'abcdefghijklmnopqrstuvwxyz',
  numbers:   '0123456789',
  symbols:   '!@#$%^&*()_+-=[]{}|;:,.<>?',
};

let currentPassword = '';

function buildCharPool(checkboxes) {
  let pool = '';
  if (checkboxes.uppercase.checked) pool += CHAR_SETS.uppercase;
  if (checkboxes.lowercase.checked) pool += CHAR_SETS.lowercase;
  if (checkboxes.numbers.checked)   pool += CHAR_SETS.numbers;
  if (checkboxes.symbols.checked)   pool += CHAR_SETS.symbols;
  return pool;
}

function secureRandom(max) {
  const array = new Uint32Array(1);
  const limit = Math.floor(0xFFFFFFFF / max) * max;
  let result;
  do {
    crypto.getRandomValues(array);
    result = array[0];
  } while (result >= limit);
  return result % max;
}

function generatePassword(length, pool, checkboxes) {
  const password = [];
  const selectedSets = [];
  if (checkboxes.uppercase.checked) selectedSets.push(CHAR_SETS.uppercase);
  if (checkboxes.lowercase.checked) selectedSets.push(CHAR_SETS.lowercase);
  if (checkboxes.numbers.checked)   selectedSets.push(CHAR_SETS.numbers);
  if (checkboxes.symbols.checked)   selectedSets.push(CHAR_SETS.symbols);

  for (const set of selectedSets) {
    if (password.length < length) {
      password.push(set[secureRandom(set.length)]);
    }
  }

  const poolChars = pool.split('');
  while (password.length < length) {
    password.push(poolChars[secureRandom(poolChars.length)]);
  }

  for (let i = password.length - 1; i > 0; i--) {
    const j = secureRandom(i + 1);
    [password[i], password[j]] = [password[j], password[i]];
  }

  return password.join('');
}

function analyzeStrength(password) {
  if (!password) return { level: 0, label: '—', color: '' };
  let score = 0;
  const len = password.length;
  if (len >= 8)  score++;
  if (len >= 12) score++;
  if (len >= 16) score++;
  const variety = [/[A-Z]/.test(password), /[a-z]/.test(password), /[0-9]/.test(password), /[^A-Za-z0-9]/.test(password)].filter(Boolean).length;
  if (variety >= 3) score++;
  if (variety === 4) score++;
  const level = Math.max(1, Math.min(4, score));
  return {
    level,
    label: ['', 'Weak', 'Fair', 'Strong', 'Max'][level],
    color: ['', 'var(--strength-weak)', 'var(--strength-fair)', 'var(--strength-strong)', 'var(--strength-max)'][level],
  };
}

document.addEventListener('DOMContentLoaded', function () {

  const passwordText  = document.getElementById('passwordText');
  const copyBtn       = document.getElementById('copyBtn');
  const generateBtn   = document.getElementById('generateBtn');
  const lengthSlider  = document.getElementById('lengthSlider');
  const lengthValue   = document.getElementById('lengthValue');
  const sliderFill    = document.getElementById('sliderFill');
  const errorMsg      = document.getElementById('errorMsg');
  const strengthLabel = document.getElementById('strengthLabel');
  const strengthBar   = document.querySelector('.strength-bar-container');

  const checkboxes = {
    uppercase: document.getElementById('optUppercase'),
    lowercase: document.getElementById('optLowercase'),
    numbers:   document.getElementById('optNumbers'),
    symbols:   document.getElementById('optSymbols'),
  };

  function updateSlider(value) {
    const min = parseInt(lengthSlider.min);
    const max = parseInt(lengthSlider.max);
    const pct = ((value - min) / (max - min)) * 100;
    sliderFill.style.width = pct + '%';
    lengthValue.textContent = value;
    lengthValue.classList.add('is-updating');
    setTimeout(() => lengthValue.classList.remove('is-updating'), 180);
  }

  let errorTimer = null;
  function showError(msg) {
    errorMsg.textContent = msg;
    clearTimeout(errorTimer);
    errorTimer = setTimeout(() => { errorMsg.textContent = ''; }, 3000);
  }

  function updateStrengthUI(password) {
    const { level, label, color } = analyzeStrength(password);
    strengthBar.dataset.strength = level || '';
    strengthLabel.textContent    = label;
    strengthLabel.style.color    = color || '';
  }

  function displayPassword(password) {
    passwordText.classList.remove('is-placeholder');
    passwordText.classList.add('is-generating');
    passwordText.textContent = password;
    setTimeout(() => passwordText.classList.remove('is-generating'), 400);
    copyBtn.disabled = false;
  }

  function handleGenerate() {
    errorMsg.textContent = '';
    const pool   = buildCharPool(checkboxes);
    const length = parseInt(lengthSlider.value);

    if (!pool) {
      showError('Select at least one character type.');
      return;
    }

    generateBtn.classList.add('is-generating');
    setTimeout(() => generateBtn.classList.remove('is-generating'), 500);

    const password = generatePassword(length, pool, checkboxes);
    currentPassword = password;
    displayPassword(password);
    updateStrengthUI(password);
  }

  async function copyToClipboard() {
    if (!currentPassword) return;
    try {
      await navigator.clipboard.writeText(currentPassword);
    } catch {
      const tmp = document.createElement('textarea');
      tmp.value = currentPassword;
      tmp.style.cssText = 'position:fixed;opacity:0';
      document.body.appendChild(tmp);
      tmp.select();
      document.execCommand('copy');
      document.body.removeChild(tmp);
    }
    copyBtn.classList.add('is-copied');
    copyBtn.setAttribute('aria-label', 'Copied!');
    setTimeout(() => {
      copyBtn.classList.remove('is-copied');
      copyBtn.setAttribute('aria-label', 'Copy password to clipboard');
    }, 2000);
  }

  generateBtn.addEventListener('click', handleGenerate);
  copyBtn.addEventListener('click', copyToClipboard);

  lengthSlider.addEventListener('input', function () {
    updateSlider(this.value);
    handleGenerate();
  });

  Object.values(checkboxes).forEach(cb => {
    cb.addEventListener('change', function () {
      handleGenerate();
    });
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') handleGenerate();
  });

  updateSlider(lengthSlider.value);
  handleGenerate();
});