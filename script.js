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

button.addEventListener('click', function() {
    card.forEach(item => {
        item.classList.toggle('show');
    });

    button.textContent = 'Скрыть';
});