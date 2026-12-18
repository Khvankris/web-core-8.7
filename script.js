// const swiper = new Swiper('.swiper', {
//     direction: 'horizontal',
//     loop: false,

//     pagination:{
//         el: '.swiper-pagination',
//         clickable: true,
//     },

//     slidesPerView: 2,


    
// });

const card = document.querySelectorAll('.hidden');
const button = document.querySelector('.companies__button');
const text = document.querySelector('.button-text');
const arrow = document.querySelector('.button-arrow')

button.addEventListener('click', function() {
    card.forEach(item => {
        item.classList.toggle('show');
    });

    const isShown = 
    card[0].classList.contains('show');

    if (isShown){
        text.textContent = 'Скрыть';
        arrow.classList.add('active');
    } else{
        text.textContent = 'Показать все';
        arrow.classList.remove('active');
    }
   
});