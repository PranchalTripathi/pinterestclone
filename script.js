// Initialize animations when page loads
document.addEventListener('DOMContentLoaded', function() {
    // Add any shared JavaScript functionality here
    console.log('Minimalist Muse initialized');
    
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
});