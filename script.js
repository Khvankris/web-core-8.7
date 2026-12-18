// const swiper = new Swiper('.swiper', {
//     direction: 'horizontal',
//     loop: false,

//     pagination:{
//         el: '.swiper-pagination',
//         clickable: true,
//     },

//     slidesPerView: 2,


    
// });

const button = document.querySelector('.companies__expand')

button.addEventListener('click', () =>{
    button.textContent = 'Скрыть';
})