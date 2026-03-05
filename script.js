document.addEventListener('DOMContentLoaded', () => {

    const navbar = document.getElementById('navbar');

    // Navbar scroll effect (only add 'scrolled' class on scroll for homepage)
    if (navbar) {
        window.addEventListener('scroll', () => {
            navbar.classList.toggle('scrolled', window.scrollY > 60);
        });
        // Trigger on load too
        if (window.scrollY > 60) navbar.classList.add('scrolled');
    }

    // --- Property Data & Rendering ---

    const properties = [
        {
            id: 1,
            title: "The Kileleshwa Residence",
            price: "KES 45,000,000",
            location: "Kileleshwa, Nairobi",
            bedrooms: "3",
            bathrooms: "2",
            image: "images/property-1.png",
            tag: "Residential",
            status: "available",
            featured: true
        },
        {
            id: 2,
            title: "Westlands Commercial Tower",
            price: "KES 120,000,000",
            location: "Westlands, Nairobi",
            bedrooms: "N/A",
            bathrooms: "Multiple",
            image: "images/property-2.png",
            tag: "Commercial",
            status: "available",
            featured: true
        },
        {
            id: 3,
            title: "Karen Villa Estate",
            price: "KES 85,000,000",
            location: "Karen, Nairobi",
            bedrooms: "5",
            bathrooms: "4",
            image: "images/property-3.png",
            tag: "Luxury",
            status: "available",
            featured: true
        },
        {
            id: 4,
            title: "Athi River Warehouse Complex",
            price: "KES 65,000,000",
            location: "Athi River, Machakos",
            bedrooms: "N/A",
            bathrooms: "2",
            image: "images/1.jpg",
            tag: "Industrial",
            status: "available",
            featured: false
        },
        {
            id: 5,
            title: "Lavington Garden Suite",
            price: "KES 35,000,000",
            location: "Lavington, Nairobi",
            bedrooms: "2",
            bathrooms: "2",
            image: "images/3.jpg",
            tag: "Residential",
            status: "available",
            featured: false
        },
        {
            id: 6,
            title: "Runda Executive Mansion",
            price: "KES 150,000,000",
            location: "Runda, Nairobi",
            bedrooms: "6",
            bathrooms: "5",
            image: "images/6.jpg",
            tag: "Luxury",
            status: "available",
            featured: false
        }
    ];

    const renderProperties = (containerId, featuredOnly = false) => {
        const container = document.getElementById(containerId);
        if (!container) return;

        let filtered = properties.filter(p => p.status === 'available');
        if (featuredOnly) {
            filtered = filtered.filter(p => p.featured);
        }

        container.innerHTML = filtered.map(p => `
            <div class="property-card animate-on-scroll">
                <div class="property-image">
                    <img src="${p.image}" alt="${p.title}" loading="lazy">
                    <span class="property-tag">${p.tag}</span>
                </div>
                <div class="property-info">
                    <h3 class="property-name">${p.title}</h3>
                    <p class="property-location">${p.location}</p>
                    <div class="property-meta">
                        <span>
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M3 20v-8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v8" />
                                <path d="M5 10V6a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v4" />
                                <path d="M3 18h18" />
                            </svg>
                            ${p.bedrooms} Beds
                        </span>
                        <span>
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M7 21h10" />
                                <path d="M9 5v14" />
                                <path d="M15 5v14" />
                                <path d="M18 11V7a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v4" />
                            </svg>
                            ${p.bathrooms} Baths
                        </span>
                    </div>
                    <p class="property-price">${p.price}</p>
                    <a href="coming-soon.html" class="btn btn-small">View Details</a>
                </div>
            </div>
        `).join('');

        // Observe new elements for animations
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

        container.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));
    };

    // Initialize rendering
    renderProperties('property-container', false);
    renderProperties('featured-container', true);

    // Mobile menu toggle
    const toggle = document.getElementById('navToggle');
    const menu = document.getElementById('navMenu');
    if (toggle && menu) {
        toggle.addEventListener('click', () => {
            toggle.classList.toggle('active');
            menu.classList.toggle('open');
        });
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                toggle.classList.remove('active');
                menu.classList.remove('open');
            });
        });
    }

    // Initial scroll animations via IntersectionObserver (for non-dynamic elements)
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));

    // Lead capture form (on contact page)
    const form = document.getElementById('leadCaptureForm');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const data = Object.fromEntries(new FormData(form));
            console.log('Lead captured:', data);
            const btn = document.getElementById('submitLead');
            btn.textContent = 'Thank You!';
            btn.style.background = 'var(--teal-dark)';
            btn.style.color = '#fff';
            btn.disabled = true;
            setTimeout(() => {
                form.reset();
                btn.textContent = 'Get Private Listings';
                btn.style.background = '';
                btn.style.color = '';
                btn.disabled = false;
            }, 3000);
        });
    }

});

