'use strict';

const form = document.querySelector('.gift-form');

if (form) {
  const name = document.querySelector('#recipient');
  const wish = document.querySelector('#wish');
  const previewName = document.querySelector('#preview-name');
  const previewWish = document.querySelector('#preview-wish');
  const previewGift = document.querySelector('#preview-gift');
  const defaultName = previewName.textContent;
  const defaultWish = previewWish.textContent;

  function updateCertificate() {
    previewName.textContent = name.value.trim() || defaultName;
    previewWish.textContent = wish.value.trim() || defaultWish;
    previewGift.textContent = form.querySelector('input[name="gift"]:checked').dataset.preview;
  }

  form.addEventListener('submit', event => event.preventDefault());
  form.addEventListener('input', updateCertificate);
  form.addEventListener('change', updateCertificate);
  window.addEventListener('pageshow', updateCertificate);
  document.querySelector('#print').addEventListener('click', () => window.print());
  updateCertificate();
}
