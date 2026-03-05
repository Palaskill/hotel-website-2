/* ═══════════════════════════════════════════════════════════════
   AMBROSE HOUSE — Main JavaScript
   Language switcher, mobile menu, scroll animations, counters
   ═══════════════════════════════════════════════════════════════ */

// ─── Translation Data ───
const translations = {
    en: {
        nav_about: "About",
        nav_rooms: "Rooms",
        nav_amenities: "Amenities",
        nav_restaurant: "Restaurant",
        nav_gallery: "Gallery",
        nav_location: "Location",
        nav_book: "Book Now",
        hero_tag: "Est. 1886 — Montreal, Canada",
        hero_title_1: "A Timeless",
        hero_title_2: "Victorian Retreat",
        hero_desc: "Where 19th-century elegance meets modern comfort in the heart of downtown Montreal.",
        hero_book: "Reserve Your Stay",
        hero_discover: "Discover More",
        hero_scroll: "Scroll",
        stat_years: "Years of Heritage",
        stat_rooms: "Curated Rooms",
        stat_guests: "Happy Guests",
        stat_rating: "Star Rating",
        about_tag: "Our Story",
        about_title: "A Legacy of Elegance Since 1886",
        about_p1: "Nestled in the vibrant heart of downtown Montreal, Ambrose House is a beautifully preserved 19th-century Victorian residence that has been welcoming travelers for over a century. Our historic guesthouse blends old-world charm with contemporary comfort, offering an intimate escape from the ordinary.",
        about_p2: "Each corner of our property tells a story — from the ornate ironwork balconies to the meticulously restored period furnishings. Whether you're visiting for business or leisure, Ambrose House provides a home away from home, with personalized service and attention to every detail.",
        about_f1: "Heritage Building",
        about_f2: "Personalized Service",
        about_f3: "Prime Location",
        rooms_tag: "Accommodations",
        rooms_title: "Our Curated Rooms",
        rooms_subtitle: "Each room has been thoughtfully designed to offer a perfect balance of Victorian charm and modern convenience.",
        room_popular: "Most Popular",
        room1_name: "Classic Victorian",
        room1_desc: "Spacious room with period furnishings, queen bed, en-suite bathroom, and city views through tall heritage windows.",
        room1_f1: "Queen Bed",
        room1_f2: "En-suite Bath",
        room1_f3: "City View",
        room2_name: "Cozy Economic",
        room2_desc: "A warm and comfortable retreat with all essential amenities. Perfect for solo travelers and short stays.",
        room2_f1: "Double Bed",
        room2_f2: "Shared Bath",
        room2_f3: "Compact",
        room3_name: "Family Suite",
        room3_desc: "Generous space for families, featuring two bedrooms, a private bathroom, and a cozy sitting area with heritage details.",
        room3_f1: "Two Bedrooms",
        room3_f2: "Private Bath",
        room3_f3: "Sitting Area",
        room_wifi: "Free WiFi",
        room_from: "From",
        room_night: " / night",
        room_book: "Book Now",
        amenities_tag: "What We Offer",
        amenities_title: "Premium Amenities",
        amenity1_title: "Free WiFi",
        amenity1_desc: "High-speed internet throughout the property",
        amenity2_title: "Climate Control",
        amenity2_desc: "Individual air conditioning and heating",
        amenity3_title: "Breakfast",
        amenity3_desc: "Complimentary continental breakfast daily",
        amenity4_title: "Cable TV",
        amenity4_desc: "Flat-screen TV with international channels",
        amenity5_title: "Safe & Secure",
        amenity5_desc: "In-room safe and 24/7 security",
        amenity6_title: "Concierge",
        amenity6_desc: "Local tips, tours, and daily assistance",
        amenity7_title: "Library",
        amenity7_desc: "Curated reading lounge for guests",
        amenity8_title: "Laundry",
        amenity8_desc: "Guest laundry service available",
        rest_tag: "Dine With Us",
        rest_title: "Restaurant & Café",
        rest_p1: "Our on-site restaurant brings together the best of French culinary tradition and Asian flavors, creating a unique fusion dining experience exclusive to Ambrose House.",
        rest_p2: "Start your morning with freshly baked pastries and artisanal coffee, then return for an evening of refined cuisine paired with carefully selected wines.",
        rest_h1_title: "Breakfast",
        rest_h1_desc: "7:00 AM — 10:30 AM",
        rest_h2_title: "Lunch",
        rest_h2_desc: "11:30 AM — 2:30 PM",
        rest_h3_title: "Dinner",
        rest_h3_desc: "5:30 PM — 10:00 PM",
        gallery_tag: "Visual Tour",
        gallery_title: "Explore Ambrose House",
        gal_1: "Historic Facade",
        gal_2: "Victorian Room",
        gal_3: "Restaurant & Café",
        gal_4: "Heritage Details",
        gal_5: "Montreal Views",
        loc_tag: "Find Us",
        loc_title: "Prime Downtown Location",
        loc_desc: "Located on Rue Stanley, steps from Montreal's finest attractions, world-class dining, and vibrant arts scene. Our central position makes exploring the city effortless.",
        loc_address_label: "Address",
        loc_phone_label: "Phone",
        loc_email_label: "Email",
        loc_nearby: "Nearby Attractions",
        loc_nearby1: "McGill University — 3 min walk",
        loc_nearby2: "Montreal Museum of Fine Arts — 8 min walk",
        loc_nearby3: "Old Montreal — 15 min walk",
        loc_nearby4: "Mont-Royal Park — 12 min walk",
        cta_title: "Begin Your Montreal Story",
        cta_desc: "Book your stay at Ambrose House and experience the perfect blend of heritage charm and modern luxury.",
        cta_book: "Reserve Your Room",
        footer_tagline: "A timeless Victorian retreat in the heart of Montreal.",
        footer_explore: "Explore",
        footer_info: "Information",
        footer_book: "Book a Room",
        footer_contact: "Contact",
        footer_rights: "All rights reserved."
    },
    fr: {
        nav_about: "À propos",
        nav_rooms: "Chambres",
        nav_amenities: "Services",
        nav_restaurant: "Restaurant",
        nav_gallery: "Galerie",
        nav_location: "Emplacement",
        nav_book: "Réserver",
        hero_tag: "Depuis 1886 — Montréal, Canada",
        hero_title_1: "Une Retraite",
        hero_title_2: "Victorienne Intemporelle",
        hero_desc: "Où l'élégance du 19e siècle rencontre le confort moderne au cœur du centre-ville de Montréal.",
        hero_book: "Réservez Votre Séjour",
        hero_discover: "En Savoir Plus",
        hero_scroll: "Défiler",
        stat_years: "Années d'Héritage",
        stat_rooms: "Chambres Soignées",
        stat_guests: "Clients Satisfaits",
        stat_rating: "Étoiles",
        about_tag: "Notre Histoire",
        about_title: "Un Héritage d'Élégance Depuis 1886",
        about_p1: "Niché au cœur vibrant du centre-ville de Montréal, Ambrose House est une résidence victorienne du 19e siècle magnifiquement préservée qui accueille les voyageurs depuis plus d'un siècle. Notre maison d'hôtes historique allie le charme d'antan au confort contemporain, offrant une escapade intime loin de l'ordinaire.",
        about_p2: "Chaque recoin de notre propriété raconte une histoire — des balcons en fer forgé ornés aux meubles d'époque méticuleusement restaurés. Que vous soyez en voyage d'affaires ou de loisirs, Ambrose House vous offre un chez-soi loin de chez soi, avec un service personnalisé et une attention à chaque détail.",
        about_f1: "Bâtiment Patrimonial",
        about_f2: "Service Personnalisé",
        about_f3: "Emplacement Idéal",
        rooms_tag: "Hébergement",
        rooms_title: "Nos Chambres Soignées",
        rooms_subtitle: "Chaque chambre a été soigneusement conçue pour offrir un équilibre parfait entre le charme victorien et le confort moderne.",
        room_popular: "Plus Populaire",
        room1_name: "Victorienne Classique",
        room1_desc: "Chambre spacieuse avec mobilier d'époque, lit queen, salle de bain privée et vue sur la ville à travers de hautes fenêtres patrimoniales.",
        room1_f1: "Lit Queen",
        room1_f2: "Salle de Bain Privée",
        room1_f3: "Vue sur la Ville",
        room2_name: "Économique Confortable",
        room2_desc: "Un refuge chaleureux et confortable avec toutes les commodités essentielles. Parfait pour les voyageurs solos et les courts séjours.",
        room2_f1: "Lit Double",
        room2_f2: "Salle de Bain Partagée",
        room2_f3: "Compacte",
        room3_name: "Suite Familiale",
        room3_desc: "Un espace généreux pour les familles, comprenant deux chambres, une salle de bain privée et un coin salon chaleureux avec des détails patrimoniaux.",
        room3_f1: "Deux Chambres",
        room3_f2: "Salle de Bain Privée",
        room3_f3: "Coin Salon",
        room_wifi: "WiFi Gratuit",
        room_from: "À partir de",
        room_night: " / nuit",
        room_book: "Réserver",
        amenities_tag: "Nos Services",
        amenities_title: "Commodités Premium",
        amenity1_title: "WiFi Gratuit",
        amenity1_desc: "Internet haut débit dans toute la propriété",
        amenity2_title: "Climatisation",
        amenity2_desc: "Climatisation et chauffage individuels",
        amenity3_title: "Petit-Déjeuner",
        amenity3_desc: "Petit-déjeuner continental offert chaque jour",
        amenity4_title: "Télévision",
        amenity4_desc: "TV écran plat avec chaînes internationales",
        amenity5_title: "Coffre-Fort",
        amenity5_desc: "Coffre-fort en chambre et sécurité 24/7",
        amenity6_title: "Conciergerie",
        amenity6_desc: "Conseils locaux, excursions et assistance",
        amenity7_title: "Bibliothèque",
        amenity7_desc: "Salon de lecture pour les invités",
        amenity8_title: "Buanderie",
        amenity8_desc: "Service de buanderie pour les invités",
        rest_tag: "Restauration",
        rest_title: "Restaurant & Café",
        rest_p1: "Notre restaurant sur place réunit le meilleur de la tradition culinaire française et des saveurs asiatiques, créant une expérience gastronomique fusion unique à Ambrose House.",
        rest_p2: "Commencez votre matinée avec des pâtisseries fraîchement préparées et un café artisanal, puis revenez pour une soirée de cuisine raffinée accompagnée de vins soigneusement sélectionnés.",
        rest_h1_title: "Petit-Déjeuner",
        rest_h1_desc: "7h00 — 10h30",
        rest_h2_title: "Déjeuner",
        rest_h2_desc: "11h30 — 14h30",
        rest_h3_title: "Dîner",
        rest_h3_desc: "17h30 — 22h00",
        gallery_tag: "Visite Visuelle",
        gallery_title: "Explorez Ambrose House",
        gal_1: "Façade Historique",
        gal_2: "Chambre Victorienne",
        gal_3: "Restaurant & Café",
        gal_4: "Détails Patrimoniaux",
        gal_5: "Vues de Montréal",
        loc_tag: "Nous Trouver",
        loc_title: "Emplacement Central Idéal",
        loc_desc: "Situé sur la rue Stanley, à quelques pas des plus belles attractions de Montréal, de restaurants de classe mondiale et d'une scène artistique vibrante. Notre position centrale rend l'exploration de la ville sans effort.",
        loc_address_label: "Adresse",
        loc_phone_label: "Téléphone",
        loc_email_label: "Courriel",
        loc_nearby: "Attractions à Proximité",
        loc_nearby1: "Université McGill — 3 min à pied",
        loc_nearby2: "Musée des Beaux-Arts — 8 min à pied",
        loc_nearby3: "Vieux-Montréal — 15 min à pied",
        loc_nearby4: "Parc du Mont-Royal — 12 min à pied",
        cta_title: "Commencez Votre Histoire Montréalaise",
        cta_desc: "Réservez votre séjour à Ambrose House et vivez le mélange parfait de charme patrimonial et de luxe moderne.",
        cta_book: "Réservez Votre Chambre",
        footer_tagline: "Une retraite victorienne intemporelle au cœur de Montréal.",
        footer_explore: "Explorer",
        footer_info: "Informations",
        footer_book: "Réserver une Chambre",
        footer_contact: "Contact",
        footer_rights: "Tous droits réservés."
    }
};

// ─── State ───
let currentLang = localStorage.getItem('ambrose-lang') || 'en';

// ─── DOM Ready ───
document.addEventListener('DOMContentLoaded', () => {
    initLanguage();
    initNavbar();
    initMobileMenu();
    initScrollAnimations();
    initCounterAnimation();
    initSmoothScroll();
    initBackToTop();
});

// ═══════════════════════════════════════
// LANGUAGE SWITCHER
// ═══════════════════════════════════════

function initLanguage() {
    applyLanguage(currentLang);
}

function applyLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('ambrose-lang', lang);
    document.documentElement.lang = lang === 'fr' ? 'fr' : 'en';

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang] && translations[lang][key]) {
            el.textContent = translations[lang][key];
        }
    });

    const langActive = document.querySelector('.lang-active');
    const langInactive = document.querySelector('.lang-inactive');
    if (langActive && langInactive) {
        langActive.textContent = lang.toUpperCase();
        langInactive.textContent = lang === 'en' ? 'FR' : 'EN';
    }

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
        metaDesc.content = lang === 'fr'
            ? "Ambrose House & Café — Une charmante maison d'hôtes victorienne du 19e siècle au cœur de Montréal."
            : "Ambrose House & Café — A charming 19th-century Victorian guesthouse in the heart of Montreal.";
    }

    // Update page title
    document.title = lang === 'fr'
        ? "Ambrose House & Café — Maison d'Hôtes Boutique à Montréal"
        : "Ambrose House & Café — Boutique Hotel in Montreal";
}

document.getElementById('langToggle').addEventListener('click', () => {
    const newLang = currentLang === 'en' ? 'fr' : 'en';
    applyLanguage(newLang);
});

// ═══════════════════════════════════════
// NAVBAR — transparent to glass on scroll
// ═══════════════════════════════════════

function initNavbar() {
    const navbar = document.getElementById('navbar');

    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 60) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }, { passive: true });
}

// ═══════════════════════════════════════
// MOBILE MENU
// ═══════════════════════════════════════

function initMobileMenu() {
    const hamburger = document.getElementById('hamburger');
    const mobileOverlay = document.getElementById('mobileOverlay');
    const mobileLinks = mobileOverlay.querySelectorAll('a');

    hamburger.addEventListener('click', () => {
        const isOpen = mobileOverlay.classList.contains('active');
        hamburger.classList.toggle('active');
        mobileOverlay.classList.toggle('active');
        document.body.style.overflow = isOpen ? '' : 'hidden';

        // When opening mobile menu, make hamburger dark if overlay is white
        if (!isOpen) {
            hamburger.querySelectorAll('span').forEach(s => s.style.background = '#1e1c18');
        } else {
            hamburger.querySelectorAll('span').forEach(s => s.style.background = '');
        }
    });

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            mobileOverlay.classList.remove('active');
            document.body.style.overflow = '';
            hamburger.querySelectorAll('span').forEach(s => s.style.background = '');
        });
    });
}

// ═══════════════════════════════════════
// SCROLL ANIMATIONS (IntersectionObserver)
// ═══════════════════════════════════════

function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const siblings = Array.from(entry.target.parentElement.querySelectorAll('.reveal'));
                const idx = siblings.indexOf(entry.target);
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, idx * 120);
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

// ═══════════════════════════════════════
// COUNTER ANIMATION
// ═══════════════════════════════════════

function initCounterAnimation() {
    const counters = document.querySelectorAll('.stat-number[data-target]');
    let animated = false;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !animated) {
                animated = true;
                counters.forEach(counter => animateCounter(counter));
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.4 });

    const statsBar = document.getElementById('statsBar');
    if (statsBar) observer.observe(statsBar);
}

function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-target'));
    const duration = 2200;
    const start = performance.now();

    function update(now) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        element.textContent = Math.round(eased * target).toLocaleString();
        if (progress < 1) requestAnimationFrame(update);
    }

    requestAnimationFrame(update);
}

// ═══════════════════════════════════════
// SMOOTH SCROLLING
// ═══════════════════════════════════════

function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const id = this.getAttribute('href');
            if (id === '#') return;

            const el = document.querySelector(id);
            if (el) {
                const navH = document.getElementById('navbar').offsetHeight;
                window.scrollTo({
                    top: el.getBoundingClientRect().top + window.pageYOffset - navH,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ═══════════════════════════════════════
// BACK TO TOP
// ═══════════════════════════════════════

function initBackToTop() {
    const btn = document.getElementById('backToTop');
    if (!btn) return;

    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 600) {
            btn.classList.add('visible');
        } else {
            btn.classList.remove('visible');
        }
    }, { passive: true });

    btn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}
