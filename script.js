document.getElementById('continueBtn').addEventListener('click', () => {
  document.querySelector('.login-container').style.display = 'none';
  document.querySelector('.home-container').style.display = 'flex';
});

document.querySelectorAll('.nav-item').forEach(item => {
  item.addEventListener('click', () => {
    document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
    item.classList.add('active');
  });
});
