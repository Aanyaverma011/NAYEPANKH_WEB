// High-performance dynamic numerical intersection counters
document.addEventListener('DOMContentLoaded', () => {
    const counters = document.querySelectorAll('.counter');
    
    const runCounter = (el) => {
        const target = +el.getAttribute('data-target');
        const count = +el.innerText;
        const increment = target / 50; // Controls velocity

        if (count < target) {
            el.innerText = Math.ceil(count + increment);
            setTimeout(() => runCounter(el), 25);
        } else {
            el.innerText = target.toLocaleString() + (target === 100 ? '%' : '+');
        }
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                runCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => observer.observe(counter));
});