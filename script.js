const items = [
  {name:'Vada Pav',mr:'वडा पाव',text:'Crisp batata vada, soft pav and fiery red chutney',price:'₹25',category:'favourites'},
  {name:'Vada Rassa Pav',mr:'वडा रस्सा पाव',text:'Batata vada with a generous ladle of spiced rassa',price:'₹70',category:'favourites'},
  {name:'Bhaji Usal Pav',mr:'भाजी उसळ पाव',text:'A hearty bowl of usal, bhaji and fresh pav',price:'₹75',category:'favourites'},
  {name:'Dahi Misal',mr:'दही मिसळ',text:'Spiced misal cooled with creamy fresh dahi',price:'₹70',category:'favourites'},
  {name:'Misal Pav',mr:'मिसळ पाव',text:'Matki usal, farsan, rassa, onion and pav',price:'₹55',category:'favourites'},
  {name:'Usal Pav',mr:'उसळ पाव',text:'Comforting sprouted-bean usal with pav',price:'₹65',category:'favourites'},
  {name:'Vada Plate',mr:'वडा प्लेट',text:'Two crisp batata vadas with house chutney',price:'₹44',category:'favourites'},
  {name:'Upvasachi Kheer',mr:'उपवासाची खीर',text:'A gently sweet fasting-day speciality',price:'₹30',category:'favourites'},
  {name:'Extra Pav',mr:'एक्स्ट्रा पाव',text:'One extra soft, fresh pav',price:'₹8',category:'sides'},
  {name:'Taak',mr:'ताक',text:'Cooling, lightly spiced buttermilk',price:'₹25',category:'sides'},
  {name:'Dahi Vati',mr:'दही वाटी',text:'A fresh bowl of creamy curd',price:'₹15',category:'sides'},
  {name:'Tea',mr:'चहा',text:'Classic hot cutting chai',price:'₹12',category:'drinks'},
  {name:'Special Tea',mr:'स्पेशल चहा',text:'A richer, stronger house chai',price:'₹15',category:'drinks'},
  {name:'Coffee',mr:'कॉफी',text:'Warm and comforting milk coffee',price:'₹20',category:'drinks'},
  {name:'Kora Chaha',mr:'कोरा चहा',text:'Simple black tea, served hot',price:'₹10',category:'drinks'},
  {name:'Orange Soda',mr:'ऑरेंज सोडा',text:'Chilled fizzy orange soda',price:'₹12',category:'drinks'},
  {name:'Jeera Soda',mr:'जिरा सोडा',text:'Refreshing cumin-flavoured soda',price:'₹12',category:'drinks'},
  {name:'Lemon Soda',mr:'लेमन सोडा',text:'Bright, chilled lemon soda',price:'₹12',category:'drinks'},
  {name:'Cold Drinks',mr:'थंड पेय',text:'Maaza, Sprite or Thums Up',price:'₹40',category:'drinks'}
];
const cards = document.querySelector('#menuCards');
function showMenu(category){
  cards.innerHTML = items.filter(item => item.category === category).map((item,index) =>
    `<article class="card"><small>${String(index+1).padStart(2,'0')}</small><h3>${item.name}<span>${item.mr}</span></h3><p>${item.text}</p><b>${item.price}</b></article>`
  ).join('');
}
document.querySelectorAll('.tabs button').forEach(button => button.addEventListener('click', () => {
  document.querySelector('.tabs .active').classList.remove('active');
  button.classList.add('active');
  showMenu(button.dataset.category);
}));
document.querySelector('.nav-button').addEventListener('click', () => document.querySelector('nav').classList.toggle('open'));
document.querySelectorAll('nav a').forEach(link => link.addEventListener('click', () => document.querySelector('nav').classList.remove('open')));
document.querySelector('#contactForm').addEventListener('submit', event => {
  event.preventDefault();
  event.currentTarget.reset();
  document.querySelector('#formMessage').textContent = 'Thank you. Please call +91 73500 23181 for the quickest reply.';
});
showMenu('favourites');

const revealItems = document.querySelectorAll(
  '.about > div, .menu-title, .tabs, .cards, .board-scene, .board-copy, .income-stats article, .income-breakdown > div, .income-note, .visit > div'
);
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  }), { threshold: 0.12 });
  revealItems.forEach(item => {
    item.classList.add('reveal-ready');
    observer.observe(item);
  });
}
