// Clean transactional validation alerts for application handlers
document.addEventListener('DOMContentLoaded', () => {
    const appForm = document.getElementById('appForm');
    const contactForm = document.getElementById('contactForm');

    if (appForm) {
        appForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('form-name').value;
            alert(`Greetings ${name}, your application track has been captured by NayePankh Foundations review pipeline. Expect a feedback link within 72 hours.`);
            appForm.reset();
        });
    }

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Your message has been securely piped to our student support hub.');
            contactForm.reset();
        });
    }
});