//swiper javascript
document.addEventListener("DOMContentLoaded", function () {
  const swiper = new Swiper("#swiper1", {
    slidesPerView: 3,
    spaceBetween: 20,
    loop: true,
    speed: 1500,
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
    breakpoints: {
      0: { slidesPerView: 1 },
      576: { slidesPerView: 2 },
      992: { slidesPerView: 3 },
    }
  });
});

document.addEventListener("DOMContentLoaded", function () {
  const swiper = new Swiper("#swiper2", {
    slidesPerView: 3,
    spaceBetween: 20,
    loop: true,
    speed: 1000,
    autoplay: true,
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    breakpoints: {
      0: { slidesPerView: 1 },
      768: { slidesPerView: 2 },
      992: { slidesPerView: 3 },
    }
  });
});

document.addEventListener("DOMContentLoaded", function () {
  const swiper = new Swiper("#swiper3", {
    slidesPerView: "auto",
    spaceBetween: 30,
    loop: true,
    speed: 2500,
    autoplay: {
      delay: 0, 
      disableOnInteraction: false,
    },
    allowTouchMove: false, 
    breakpoints: {
      0: { slidesPerView: 2 },
      768: { slidesPerView: 4 },
      992: { slidesPerView: 6 },
    },
  });
});



// add to cart
var add=document.querySelectorAll(".add-icon");
var counters=document.querySelectorAll(".order-count");
var count =0;
add.forEach(btn=>{
  btn.style.cursor="pointer";
  btn.addEventListener("click",function(){
    count++; 
    counters.forEach(counter => {
      counter.textContent = count + "+";   
    });
  });
});


//add and remove item quntity
document.querySelectorAll(".item-row").forEach(row => {
  const incBtn = row.querySelector(".add-qty");
  const decBtn = row.querySelector(".remove-qty");
  const qtyDisplay = row.querySelector(".qty-num");

  var count = 0;

  incBtn.addEventListener("click", () => {
    count++;
    qtyDisplay.textContent=count;
  });

  decBtn.addEventListener("click", () => {
    if (count > 1) {
      count--;
    }
   qtyDisplay.textContent=count;
  });
});


//remove perticular item order
var rmvbtn=document.querySelectorAll(".remove-btn");

rmvbtn.forEach(btn=>{
  btn.addEventListener("click",function(){
     const itemRow = btn.closest(".item-row");
     if(itemRow){
      itemRow.remove();
     }
  });
});

