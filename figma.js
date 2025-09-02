var swiper = new Swiper(".mySwiper", {
  slidesPerView: 2.5,
  spaceBetween: 30,
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
});


  function myFunction(id) {
    var x = document.getElementById(id);
    var accordion = x.closest('.accordion1');
  
    if (x.className.indexOf("w3-show") == -1) {
      x.className += " w3-show";
      accordion.classList.add("active");
    } else {
      x.className = x.className.replace(" w3-show", "");
      accordion.classList.remove("active");
    }
  }
  