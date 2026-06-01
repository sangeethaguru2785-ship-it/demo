$(document).ready(function(){

    /* --- Particle Vector Light Network Engine --- */
    function initParticleMesh() {
        const canvas = document.getElementById('particle-mesh-canvas');
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        
        let width = canvas.width = window.innerWidth;
        let height = canvas.height = window.innerHeight;
        
        let particles = [];
        const isMobile = window.innerWidth < 768;
        const maxParticles = isMobile ? 25 : 65;
        const connectionDistance = 145;
        
        class Particle {
            constructor() {
                this.x = Math.random() * width;
                this.y = Math.random() * height;
                this.vx = (Math.random() - 0.5) * 0.35;
                this.vy = (Math.random() - 0.5) * 0.35;
                this.radius = Math.random() * 2 + 1.5; /* Slightly thicker for premium visibility */
            }
            update() {
                this.x += this.vx;
                this.y += this.vy;
                
                if (this.x < 0 || this.x > width) this.vx *= -1;
                if (this.y < 0 || this.y > height) this.vy *= -1;
            }
            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(6, 182, 212, 0.7)'; /* Brightened opacity for dark contrast */
                ctx.fill();
            }
        }
        
        for (let i = 0; i < maxParticles; i++) {
            particles.push(new Particle());
        }
        
        function animate() {
            ctx.clearRect(0, 0, width, height);
            
            for (let i = 0; i < particles.length; i++) {
                particles[i].update();
                particles[i].draw();
                
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    
                    if (dist < connectionDistance) {
                        ctx.beginPath();
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.strokeStyle = `rgba(99, 102, 241, ${0.25 * (1 - dist / connectionDistance)})`;
                        ctx.lineWidth = 1.1;
                        ctx.stroke();
                    }
                }
            }
            requestAnimationFrame(animate);
        }
        
        window.addEventListener('resize', () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        });
        
        animate();
    }
    initParticleMesh();

    /* --- Responsive Navigation Drawer Handles --- */
    $('.menu-toggle-icon').click(function(){
        $(this).toggleClass('fa-times');
        $('.navbar').toggleClass('nav-toggle');
    });

    /* --- Premium Glass Navigation Header Dynamic Sync --- */
    $(window).on('load scroll', function(){
        $('.menu-toggle-icon').removeClass('fa-times');
        $('.navbar').removeClass('nav-toggle');

        var scrollTopValue = $(window).scrollTop();

        // If header is directly on top of the dark hero segment, optimize contrast visibility rules
        if(scrollTopValue < 50) {
            $('.header').removeClass('dark-active-state').css({
                'background': 'transparent',
                'padding': '2.5rem 6%',
                'box-shadow': 'none',
                'border-bottom': 'none',
                'backdrop-filter': 'none',
                '-webkit-backdrop-filter': 'none'
            });
            $('.header').addClass('dark-active-state');
        } else {
            $('.header').removeClass('dark-active-state').css({
                'background': 'rgba(255, 255, 255, 0.92)',
                'backdrop-filter': 'blur(20px)',
                '-webkit-backdrop-filter': 'blur(20px)',
                'padding': '1.6rem 6%',
                'box-shadow': '0 10px 30px rgba(15, 23, 42, 0.04)',
                'border-bottom': '1px solid #e2e8f0'
            });
        }

        if (scrollTopValue > 300) {
            $('.back-to-nexus-btn').css('display', 'flex');
        } else {
            $('.back-to-nexus-btn').hide();
        }
    });

    /* --- Routed Overlays Navigation Controls --- */
    $('.error-trigger').click(function(e) {
        e.preventDefault();
        $('#error-screen-404').addClass('active');
        $('body').css('overflow', 'hidden');
    });

    $('.home-link').click(function(e) {
        e.preventDefault();
        $('#error-screen-404').removeClass('active');
        $('body').css('overflow', 'auto');
        $('html, body').animate({scrollTop: 0}, 800);
    });

    $('#close-404-btn').click(function(){
        $('#error-screen-404').removeClass('active');
        $('body').css('overflow', 'auto');
    });

    $('.back-to-nexus-btn').click(function(e){
        e.preventDefault();
        $('html, body').animate({scrollTop: 0}, 800);
    });

    /* --- Smooth Linear Progression Counters Logic --- */
    var countDurationTicks = 60;
    $('.counter-val').each(function() {
        var $this = $(this);
        var targetMetric = +$this.attr('data-target');
        var initialVal = 0;
        var progressStep = Math.ceil(targetMetric / countDurationTicks);

        var counterInterval = setInterval(function() {
            initialVal += progressStep;
            if(initialVal >= targetMetric) {
                $this.text(targetMetric.toLocaleString());
                clearInterval(counterInterval);
            } else {
                $this.text(initialVal.toLocaleString());
            }
        }, 25);
    });

    /* --- Owl Carousel Extension Hooks --- */
    if ($.fn.owlCarousel) {
        $(".testimonials-carousel").owlCarousel({
            autoplay: true,
            autoplayTimeout: 6000,
            smartSpeed: 800,
            dots: true,
            loop: true,
            margin: 30,
            responsive: {
                0: { items: 1 },
                768: { items: 2 },
                1150: { items: 3 }
            }
        });

        // Loop configured correctly with proper layout separating margins
        $(".clients-carousel").owlCarousel({
            autoplay: true,
            autoplayTimeout: 3000,
            smartSpeed: 600,
            dots: false,
            loop: true,
            margin: 40,
            responsive: {
                0: { items: 2 },
                576: { items: 3 },
                992: { items: 5 }
            }
        });
    }

    /* --- Accordion Interactive Multi-Collapse Configuration --- */
    $('.faq-item-wrapper').click(function(){
        var secondaryPanel = $(this).find('.faq-content-slider-panel');
        var contextualIcon = $(this).find('.faq-icon-indicator i');
        
        $('.faq-content-slider-panel').not(secondaryPanel).slideUp(300);
        $('.faq-icon-indicator i').not(contextualIcon).removeClass('fa-times').addClass('fa-plus');

        secondaryPanel.slideToggle(300, function() {
            if(secondaryPanel.is(':visible')) {
                contextualIcon.removeClass('fa-plus').addClass('fa-minus');
            } else {
                contextualIcon.removeClass('fa-minus').addClass('fa-plus');
            }
        });
    });

});