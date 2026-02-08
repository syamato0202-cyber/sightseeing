document.addEventListener('DOMContentLoaded', () => {
    gsap.registerPlugin(ScrollTrigger);

    /* --- 1. HERO ANIMATIONS --- */
    const heroTl = gsap.timeline();

    heroTl.to('.loader', { duration: 1.2, yPercent: -100, ease: "expo.inOut" })
    .from('.hero-bg', { duration: 2, scale: 1.2, ease: "power2.out" }, "-=0.8")
    /* サイドナビゲーションのアニメーションを削除 */
    .from('.main-copy .line', { duration: 1.5, y: 50, opacity: 0, stagger: 0.3, ease: "power4.out" }, "-=1")
    /* reveal-itemクラスも削除されたため、以下のアニメーションも削除 */
    /* .from('.reveal-item', { duration: 0.8, y: 20, opacity: 0, stagger: 0.1, ease: "power2.out" }, "-=0.5") */
    .from('.floating-menu', { duration: 1, x: 50, opacity: 0, ease: "power3.out" }, "-=1");

    // Parallax
    gsap.to('.hero-bg', {
        yPercent: 15, ease: "none",
        scrollTrigger: { trigger: '.hero', start: "top top", end: "bottom top", scrub: true }
    });
    
    gsap.to('.hero-copy-wrapper', {
        y: -30, ease: "none",
        scrollTrigger: { trigger: '.hero', start: "top top", end: "bottom top", scrub: 1.5 }
    });

    /* --- 2. ABOUT SECTION ANIMATIONS --- */
    gsap.fromTo('.about-map-visual', 
        { y: 50, opacity: 0 },
        {
            y: -30, opacity: 1, duration: 1.5, ease: "power2.out",
            scrollTrigger: { trigger: '.about-section', start: "top 70%", end: "bottom top", toggleActions: "play none none reverse" }
        }
    );

    gsap.to('.about-bg-text', {
        y: 100, ease: "none",
        scrollTrigger: { trigger: '.about-section', start: "top bottom", end: "bottom top", scrub: 1 }
    });

    gsap.from('.about-image-col', {
        x: -100, opacity: 0, duration: 1.2, ease: "power3.out",
        scrollTrigger: { trigger: '.about-content-wrapper', start: "top 75%", toggleActions: "play none none reverse" }
    });

    gsap.from('.about-text-col', {
        x: 100, opacity: 0, duration: 1.2, ease: "power3.out", delay: 0.2,
        scrollTrigger: { trigger: '.about-content-wrapper', start: "top 75%", toggleActions: "play none none reverse" }
    });

    /* --- 3. ACCESS SECTION ANIMATIONS --- */
    gsap.from('.access-wrapper', {
        y: 50, opacity: 0, duration: 1.2, ease: "power3.out",
        scrollTrigger: { trigger: '.access-section', start: "top 80%", toggleActions: "play none none reverse" }
    });

    /* --- 4. MAGNETIC CTA BUTTON --- */
    const magneticBtn = document.querySelector('.magnetic-cta');
    
    magneticBtn.addEventListener('mousemove', (e) => {
        const rect = magneticBtn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        
        gsap.to(magneticBtn, {
            x: x * 0.3,
            y: y * 0.3,
            duration: 0.3,
            ease: 'power2.out'
        });
    });

    magneticBtn.addEventListener('mouseleave', () => {
        gsap.to(magneticBtn, {
            x: 0,
            y: 0,
            duration: 0.8,
            ease: 'elastic.out(1, 0.3)'
        });
    });

    /* サイドナビゲーションのマイクロインタラクションを削除 */
});