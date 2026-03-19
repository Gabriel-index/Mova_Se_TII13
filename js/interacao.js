//carrossel 
$(document).ready(function(){
    $('#destaque').slick({
        dots:true,
        autoplay: true,
        autoplaySpeed: 3000,
        arrows: false

    });
});

// ----------------MODAL------------------

const abrirModal = document.getElementById("#modaljs");
const fecharModal = document.getElementById("#BtnFecharModal");
const botoes = document.querySelectorAll(".pac-flex");
