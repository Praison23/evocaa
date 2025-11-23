document.addEventListener('DOMContentLoaded', () => {
    const links = document.querySelectorAll('.top-nav a');

    // Smooth scrolling for navigation links
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);

            if (targetSection) {
                console.log(`Navigating to ${targetId}`);

                // Visual active state
                links.forEach(l => l.classList.remove('active'));
                link.classList.add('active');

                // For the home section (which is the scroll container), we might want to scroll to specific projects
                // But currently the links are just placeholders mostly, except Home.
            }
        });
    });

    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    const projects = document.querySelectorAll('.project-item');
    projects.forEach(project => {
        // Set initial state for animation
        project.style.opacity = '0';
        project.style.transform = 'translateY(50px)';
        project.style.transition = 'all 0.8s ease-out';

        observer.observe(project);
    });
});
