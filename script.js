document.addEventListener('DOMContentLoaded', () => {
    // Scroll Progress Bar Engine
    const scrollBar = document.getElementById('scrollBar');

    window.addEventListener('scroll', () => {
        // Menghitung berapa pixel kita sudah scroll ke bawah
        const windowScroll = document.documentElement.scrollTop || document.body.scrollTop;
        // Menghitung total tinggi halaman web yang bisa di-scroll
        const totalHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        // Mengubahnya menjadi persentase (0% - 100%)
        const scrolledPercentage = (windowScroll / totalHeight) * 100;
        // Memperbarui lebar (width) progress bar di CSS secara real-time
        scrollBar.style.width = scrolledPercentage + '%';
    });
    
    // Initialize Animation Library (AOS)
    AOS.init({
        duration: 800,
        easing: 'ease-out-cubic',
        once: true,
        mirror: false
    });

    // Initialize Typing Animation (Typed.js)
    if (document.getElementById('typed')) {
        new Typed('#typed', {
            strings: [
                'Informatics Engineering Student.',
                'Web Development Enthusiast.',
                'Database Enthusiast.'
            ],
            typeSpeed: 60,
            backSpeed: 40,
            backDelay: 2000,
            loop: true,
            showCursor: false
        });
    }

    // Sticky Navbar Color Transition on Scroll
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 20) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile Navigation Menu Handler (Hamburgerrr Toggle)
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    const toggleMenu = () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : 'auto';
    };

    hamburger.addEventListener('click', toggleMenu);

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('active')) toggleMenu();
        });
    });

    // --- Active Link Observer on Scroll ---
    const sections = document.querySelectorAll('section');
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').slice(1) === current) {
                link.classList.add('active');
            }
        });
    });

    // --- Scroll To Top Engine ---
    const scrollToTopBtn = document.getElementById('scrollToTop');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            scrollToTopBtn.classList.add('show');
        } else {
            scrollToTopBtn.classList.remove('show');
        }
    });

    scrollToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // cntact form strict UI validation systemss
    const form = document.getElementById('portfolio-form');
    const successBanner = document.getElementById('success-banner');
    const errorBanner = document.getElementById('error-banner');

    const validateEmail = (email) => {
        return String(email)
            .toLowerCase()
            .match(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/);
    };

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        //reeeset state
        let hasErrors = false;
        successBanner.style.display = 'none';
        errorBanner.style.display = 'none';

        const fields = [
            { id: 'name', condition: (val) => val.trim() === '' },
            { id: 'email', condition: (val) => !validateEmail(val.trim()) },
            { id: 'subject', condition: (val) => val.trim() === '' },
            { id: 'message', condition: (val) => val.trim() === '' }
        ];

        fields.forEach(field => {
            const inputEl = document.getElementById(field.id);
            const parent = inputEl.parentElement;
            
            if (field.condition(inputEl.value)) {
                parent.classList.add('error');
                hasErrors = true;
            } else {
                parent.classList.remove('error');
            }
        });

        // Trigger Banners based on evaluation state
        if (hasErrors) {
            errorBanner.style.display = 'flex';
            errorBanner.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        } else {
            successBanner.style.display = 'flex';
            form.reset();
            successBanner.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            
            // auto hide success notice after duration
            setTimeout(() => {
                successBanner.style.display = 'none';
            }, 5000);
        }
    });

    // live validation cleanup on structural input changes
    ['name', 'email', 'subject', 'message'].forEach(id => {
        document.getElementById(id).addEventListener('input', function() {
            const parent = this.parentElement;
            if (id === 'email') {
                if (validateEmail(this.value.trim())) parent.classList.remove('error');
            } else {
                if (this.value.trim() !== '') parent.classList.remove('error');
            }
        });
    });
});