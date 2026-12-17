const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-links a');

const observerOptions = {
    root: null,
    threshold: 0.6
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            navLinks.forEach((link) => link.classList.remove('active'));

            const id = entry.target.getAttribute('id');
            const activeLink = document.querySelector(`.nav-links a[href="#${id}"]`);
            if(activeLink) {
                activeLink.classList.add('active');
            }
        }
    });
}, observerOptions);

sections.forEach((section) => observer.observe(section));


    const newsCards = document.querySelectorAll('.news-card');
    const heroBanner = document.querySelector('.hero-banner');
    const readBtn= document.querySelector('.read-btn');

    newsCards.forEach((card) => {
        card.addEventListener('click', () => {
           const titleEl = document.getElementById('story-title');
           const descEl =  document.getElementById('story-description');
           const metaEl =  document.getElementById('story-meta');

           
           if (titleEl) titleEl.innerText = card.dataset.title || '';
           if (descEl) descEl.innerText = card.dataset.description || '';
           if (metaEl) metaEl.innerText = card.dataset.meta || '';

           // SWAP BANNER BACKGROUND IMAGE
            if (heroBanner && card.dataset.image) {
                heroBanner.style.backgroundImage = `url('${card.dataset.image}')`;
            }

            if (readBtn && card.dataset.link) {
                readBtn.href = card.dataset.link;
            }

            // MOVE ACTIVE HIGHLIGHT
            newsCards.forEach((c) => c.classList.remove('active'));
            card.classList.add('active');
        });
    });
