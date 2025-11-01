const openFormBtn = document.getElementById('openFormBtn');
const modal = document.getElementById('modal');
const closeFormSpan = document.getElementById('closing');
const messengerMax = document.getElementById('messengerMax');
const nameInput = document.getElementById('nameInput');
const emailInput = document.getElementById('emailInput');

function openForm() {
    modal.style.display = "flex";
}

function closeForm() {
    modal.style.display = "none";
}

function MAX() {
    alert('Спасибо за регистрацию в мессенджере MAX!');
}

messengerMax.addEventListener('click', MAX);
openFormBtn.addEventListener('click', openForm);
closeFormSpan.addEventListener('click', closeForm);
window.onclick = e => { if (e.target === modal) modal.style.display = "none"; };