
    // Mobile Hamburger Menu
    //Getting HTML elements
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('nav-menu');

    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        // Toggle Icon
        const icon = hamburger.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });




const slides = [
    {
        background: "assets/img/Gemini_Generated_Image_u0wwwou0wwwou0ww.png",      
        team: "https://shreevishwanath.in/assets/images/bg/3.jpg"          
    },
    {
        background: "assets/img/Screenshot\ 2025-12-19\ 015605.png",    
        team: "https://shreevishwanath.in/assets/images/bg/1.jpg"          
    },
    {
        background: "assets/img/Screenshot\ 2025-12-19\ 023445.png",     
        team: "https://shreevishwanath.in/assets/images/bg/4.jpg"             
    },
     {
        background: "assets/img/Gemini_Generated_Image_qx1mgfqx1mgfqx1m.png",     
        team: "https://shreevishwanath.in/assets/images/bg/2.jpg"             
    }
   
   
];

// 2. The Function to Change Slides
function changeSlide(index) {
    const heroBg = document.getElementById('hero-bg');
    const teamImg = document.getElementById('team-img');
    const dots = document.querySelectorAll('.dot');

    
    if (index >= slides.length) return;

    heroBg.style.backgroundImage = `url('${slides[index].background}')`;
    
    
    teamImg.style.opacity = 0; 
    setTimeout(() => {
        teamImg.src = slides[index].team; 
        teamImg.style.opacity = 1; 
    }, 200);

    
    dots.forEach(dot => dot.classList.remove('active')); 
    dots[index].classList.add('active'); 
}


document.addEventListener('DOMContentLoaded', () => {
    changeSlide(0); 
});


document.addEventListener("DOMContentLoaded", () => {
    const goalSection = document.querySelector("#our-goals");
    const counters = document.querySelectorAll(".goal-number");
    const speed = 200; // The lower the number, the faster the count

    // Function to perform the counting animation
    const startCounting = () => {
        counters.forEach(counter => {
            const updateCount = () => {
                const target = +counter.getAttribute('data-target');
                const count = +counter.innerText;
                
                // Calculate increment step based on speed
                const inc = target / speed;

                if (count < target) {
                    counter.innerText = Math.ceil(count + inc);
                    setTimeout(updateCount, 15); // Run loop every 15ms
                } else {
                    counter.innerText = target; // Ensure final value is correct
                }
            };
            updateCount();
        });
    };

    // Intersection Observer to trigger animation on scroll
    const sectionObserver = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return; 
            } else {
                startCounting();
                observer.unobserve(entry.target); // Run only once
            }
        });
    }, {
        threshold: 0.3 // Trigger when 30% of the section is visible
    });

    sectionObserver.observe(goalSection);
});





const jobs = document.querySelectorAll('.job-header');
        jobs.forEach(job => {
            job.addEventListener('click', () => {
                job.classList.toggle('active');
                const body = job.nextElementSibling;
                if (job.classList.contains('active')) {
                    body.style.maxHeight = body.scrollHeight + "px";
                    job.querySelector('.job-toggle').textContent = "-";
                } else {
                    body.style.maxHeight = 0;
                    job.querySelector('.job-toggle').textContent = "+";
                }
            });
        });