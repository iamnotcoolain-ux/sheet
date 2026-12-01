const photoInput = document.querySelector('#photoInput');
const captureButton = document.querySelector('#captureButton');
const uploadState = document.querySelector('#uploadState');
const previewState = document.querySelector('#previewState');
const previewImage = document.querySelector('#previewImage');
const removeButton = document.querySelector('#removeButton');
const generateButton = document.querySelector('#generateButton');
const loadingState = document.querySelector('#loadingState');
const sheet = document.querySelector('#sheet');
const sheetContent = document.querySelector('#sheetContent');
const startOverButton = document.querySelector('#startOverButton');
const copyButton = document.querySelector('#copyButton');
const themeButton = document.querySelector('#themeButton');

captureButton.addEventListener('click', () => photoInput.click());

photoInput.addEventListener('change', () => {
  const file = photoInput.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = ({ target }) => {
    previewImage.src = target.result;
    uploadState.hidden = true;
    previewState.hidden = false;
  };
  reader.readAsDataURL(file);
});

removeButton.addEventListener('click', resetUpload);
startOverButton.addEventListener('click', resetUpload);

function resetUpload() {
  photoInput.value = '';
  previewImage.removeAttribute('src');
  previewState.hidden = true;
  loadingState.hidden = true;
  uploadState.hidden = false;
  sheet.hidden = true;
}

generateButton.addEventListener('click', () => {
  previewState.hidden = true;
  loadingState.hidden = false;

  window.setTimeout(() => {
    loadingState.hidden = true;
    sheet.hidden = false;
    sheetContent.innerHTML = `
      <div class="step"><div class="step-number">1</div><div><strong>Identify the question</strong>Read the prompt and underline what the question is asking you to find.</div></div>
      <div class="step"><div class="step-number">2</div><div><strong>List the given information</strong>Write down the numbers, terms, formulas, or facts shown in the image.</div></div>
      <div class="step"><div class="step-number">3</div><div><strong>Choose the right approach</strong>Use the smallest relevant formula or process that connects the given information to the goal.</div></div>
      <div class="step"><div class="step-number">4</div><div><strong>Work through it carefully</strong>Complete each operation one line at a time and include units or labels where needed.</div></div>
      <div class="step"><div class="step-number">5</div><div><strong>Check your answer</strong>Does the result make sense? Compare it with the question and verify the units.</div></div>
    `;
    sheet.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 1100);
});

copyButton.addEventListener('click', async () => {
  const text = sheetContent.innerText;
  await navigator.clipboard?.writeText(text);
  copyButton.setAttribute('aria-label', 'Copied');
  window.setTimeout(() => copyButton.setAttribute('aria-label', 'Copy cheat sheet'), 1500);
});

themeButton.addEventListener('click', () => {
  document.body.classList.toggle('dark');
});
