"use strict";
const form = document.getElementById('search-form');
const imput = document.getElementById('search-input');
const button = form.querySelector('button');

form.addEventListener('submit', (event) => {
    event.preventDefault();
    const text = imput.value.trim();
    if (text !== '') {
        const Url = `https://www.google.com/search?q=${encodeURIComponent(text)}`;
        window.open(Url, '_blank');
    }
});

button.addEventListener('mousedown', (e) => {
    const rect = button.getBoundingClientRect();
    ripple.className = 'ripple';
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    button.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
});

imput.addEventListener('focus', () => {
    imput.style.transition = 'all 0.3s ease';
});
