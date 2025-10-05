// Год в футере
document.getElementById('year').textContent = new Date().getFullYear();

// Бургер + блокировка скролла
const burger = document.getElementById('burger');
const nav = document.getElementById('site-nav');
burger.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  burger.classList.toggle('active', open);
  burger.setAttribute('aria-expanded', String(open));
  document.documentElement.style.overflow = open ? 'hidden' : '';
});

// Имитация отправки формы (без бэка)
const form = document.getElementById('contact-form');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form).entries());
  if(!data.name || !data.email || !data.message){
    alert('Заполни все поля.');
    return;
  }
  alert('Заявка отправлена. Оля свяжется с тобой по email.');
  form.reset();
});

// Лайтбокс для работ (минимализм)
const lb = document.getElementById('lightbox');
const lbImg = lb.querySelector('.lb-img');
document.querySelectorAll('[data-lightbox]').forEach(a=>{
  a.addEventListener('click', (e)=>{
    e.preventDefault();
    lbImg.src = a.getAttribute('href');
    lb.hidden = false;
  });
});
lb.addEventListener('click', (e)=>{
  if(e.target === lb || e.target.classList.contains('lb-close')){
    lb.hidden = true; lbImg.removeAttribute('src');
    document.documentElement.style.overflow = '';
  }
});
