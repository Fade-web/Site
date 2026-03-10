/**
 * Librairie Fadel - Main JavaScript File
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            const icon = mobileMenuBtn.querySelector('i');
            if (navMenu.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

    // Close menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            if (mobileMenuBtn) {
                const icon = mobileMenuBtn.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    });

    // 2. Navbar Scroll Effect & Active Links
    const navbar = document.querySelector('.navbar');
    const sections = document.querySelectorAll('section');

    window.addEventListener('scroll', () => {
        // Navbar styling on scroll
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Active link highlighting
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - 150)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });

    // 3. Scroll Animations (Intersection Observer)
    const fadeElements = document.querySelectorAll('.animate-on-scroll');
    
    const appearOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const appearOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, appearOptions);

    fadeElements.forEach(el => {
        appearOnScroll.observe(el);
    });

    // 4. Dynamic Data Injection for Articles (Coups de cœur)
    // Facilitates easy modification by the owner later
    const articlesData = [
        {
            id: 1,
            title: "Mathématiques Terminale Scientifique",
            category: "Livres Scolaires",
            price: "8 500 FCFA",
            image: "images/article_1.jpg",
            waText: "le livre de Mathématiques Terminale Scientifique"
        },
        {
            id: 2,
            title: "L'Enfant Noir - Camara Laye",
            category: "Romans & Littérature",
            price: "4 000 FCFA",
            image: "images/article_2.jpg",
            waText: "le roman L'Enfant Noir"
        },
        {
            id: 3,
            title: "Sac à dos orthopédique Premium",
            category: "Sacs & Fournitures",
            price: "15 000 FCFA",
            image: "images/article_3.jpg",
            waText: "le sac à dos orthopédique"
        },
        {
            id: 4,
            title: "Père Riche, Père Pauvre",
            category: "Développement Personnel",
            price: "6 500 FCFA",
            image: "images/article_4.jpg",
            waText: "le livre Père Riche Père Pauvre"
        },
        {
            id: 5,
            title: "Calculatrice Scientifique Casio",
            category: "Sciences & Technologie",
            price: "12 000 FCFA",
            image: "images/article_5.jpg",
            waText: "la calculatrice scientifique Casio"
        },
        {
            id: 6,
            title: "Agenda Exécutif 2026 en Cuir",
            category: "Agendas & Planners",
            price: "9 000 FCFA",
            image: "images/article_6.jpg",
            waText: "l'agenda exécutif 2026"
        }
    ];

    const articlesContainer = document.getElementById('articles-container');
    const waBaseUrl = "https://wa.me/22899434193?text=";

    if (articlesContainer) {
        articlesData.forEach((article, index) => {
            // Apply staggered animation delays
            const delay = index * 0.1;
            const message = encodeURIComponent(`Bonjour Librairie Fadel, je souhaite commander ${article.waText} au prix de ${article.price}.`);
            
            const articleHTML = `
                <div class="article-card" style="transition-delay: ${delay}s">
                    <div class="article-img">
                        <span class="article-category">${article.category}</span>
                        <img src="${article.image}" alt="${article.title}" onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1497633762265-9d179a990aa6?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80';">
                    </div>
                    <div class="article-content">
                        <h3 class="article-title">${article.title}</h3>
                        <div class="article-price">${article.price}</div>
                        <a href="${waBaseUrl}${message}" target="_blank" class="btn btn-whatsapp">
                            <i class="fab fa-whatsapp"></i> Commander
                        </a>
                    </div>
                </div>
            `;
            articlesContainer.innerHTML += articleHTML;
        });
    }
});
