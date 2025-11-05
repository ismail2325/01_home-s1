    // header

    const navSlide = () => {
  const burger = document.querySelector('.burger');
  const nav = document.querySelector('.nav-links');
  const navLinks = document.querySelectorAll('.nav-links li');
  
  //Toggle Nav
  burger.addEventListener('click', ()=>{
    nav.classList.toggle('nav-active');
    
    //Animate Links
    navLinks.forEach((link, index)=>{
      if(link.style.animation){
        link.style.animation = ''
      }else{
            link.style.animation = `navLinkFade 0.5s ease forwards ${index / 7 + 0.5}s`;

      }
    });
    
    //burger animation
    burger.classList.toggle('toggle');
    
    
  });    
}
navSlide();


  /* <!-- ===============video section starts=============== --> */

const playBtn = document.getElementById('playBtn');
const videoPopup = document.getElementById('videoPopup');
const closeBtn = document.getElementById('closeBtn');

playBtn.addEventListener('click', () => {
  videoPopup.style.display = 'flex';
});

closeBtn.addEventListener('click', () => {
  videoPopup.style.display = 'none';
});

  /* <!-- ===============video section ends=============== --> */
   /* <!-- ===============counter starts=============== --> */

const counterUp = window.counterUp.default

const callback = entries => {
	entries.forEach( entry => {
		const el = entry.target
		if ( entry.isIntersecting && ! el.classList.contains( 'is-visible' ) ) {
			counterUp( el, {
				duration: 2000,
				delay: 16,
			} )
			el.classList.add( 'is-visible' )
		}
	} )
}

const IO = new IntersectionObserver(callback, { threshold: 1 });

document.querySelectorAll('.counter').forEach(el => {
  IO.observe(el);
});

 /* <!-- ===============counter ends=============== --> */

 // <!-- ===============best-plan section starts=============== -->


    const options = document.querySelectorAll('.toggle-option');

    options.forEach(option => {
      option.addEventListener('click', () => {
        options.forEach(opt => opt.classList.remove('active'));
        option.classList.add('active');
      });
    });

      /* <!-- ===============Swiper section starts=============== --> */

              var swiper = new Swiper(".mySwiper", {
      slidesPerView: 3,
      spaceBetween: 30,
      loop: true,
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },
      navigation: {
        nextEl: ".swiper-button-right",
        prevEl: ".swiper-button-left",
      },
      breakpoints: {
        0: { slidesPerView: 1 },
        768: { slidesPerView: 1 },
        1024: { slidesPerView: 1 }
      }
    });

// card and price section starts here
const monthlyBtn = document.getElementById("monthly");
    const yearlyBtn = document.getElementById("yearly");

    const prices = [
      { id: "price1", monthly: 20, yearly: 200 },
      { id: "price2", monthly: 50, yearly: 500 },
      { id: "price3", monthly: 100, yearly: 1000 }
    ];

    yearlyBtn.addEventListener("click", () => {
      yearlyBtn.classList.add("active");
      monthlyBtn.classList.remove("active");
      prices.forEach(item => {
        document.getElementById(item.id).innerHTML = `$${item.yearly}<span class="small">/y</span>`;
      });
    });

    monthlyBtn.addEventListener("click", () => {
      monthlyBtn.classList.add("active");
      yearlyBtn.classList.remove("active");
      prices.forEach(item => {
        document.getElementById(item.id).innerHTML = `$${item.monthly}<span class="small">/m</span>`;
      });
    });



// Scroll animation effect starts

      const texts = document.querySelectorAll(".animate-text");

  window.addEventListener("scroll", () => {
    texts.forEach(text => {
      const rect = text.getBoundingClientRect();
      if (rect.top < window.innerHeight - 100) {
        text.classList.add("show");
      }
    });
  });

  // Scroll animation effect ends