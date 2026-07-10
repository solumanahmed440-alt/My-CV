document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Menu Toggle
    const sidebarToggle = document.getElementById('sidebar-toggle');
    const sidebar = document.getElementById('sidebar');
    
    sidebarToggle.addEventListener('click', () => {
        sidebar.classList.toggle('active');
        const icon = sidebarToggle.querySelector('i');
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-times');
    });

    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 992) {
                sidebar.classList.remove('active');
                sidebarToggle.querySelector('i').classList.replace('fa-times', 'fa-bars');
            }
        });
    });

    // 2. Scroll Reveal Animations
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.nav-links a');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal');
                const currentId = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${currentId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, { threshold: 0.15, rootMargin: "0px" });

    sections.forEach(section => observer.observe(section));

    // 3. WhatsApp Form Submission
    const whatsappForm = document.getElementById('whatsapp-form');
    if (whatsappForm) {
        whatsappForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('sender-name').value.trim();
            const subject = document.getElementById('sender-subject').value.trim();
            const message = document.getElementById('sender-message').value.trim();
            
            // رقمك المباشر
            const whatsappNumber = "967774642391";
            
            const formattedText = `مرحباً مهندس أحمد،\n\n*الاسم:* ${name}\n*الموضوع:* ${subject}\n*الرسالة:* ${message}\n\n---\nتم الإرسال من معرض أعمالك (Portfolio).`;
            const encodedText = encodeURIComponent(formattedText);
            
            const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodedText}`;
            window.open(whatsappURL, '_blank');
            
            whatsappForm.reset();
        });
    }
});