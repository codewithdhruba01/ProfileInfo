document.addEventListener('DOMContentLoaded', () => {
    // Add subtle interactive features if needed
    console.log('Profile page loaded');
    
    const polaroids = document.querySelectorAll('.polaroid');
    
    polaroids.forEach(p => {
        p.addEventListener('mouseenter', () => {
            // Reordering z-index on hover is already handled by CSS z-index: 100
        });
    });
});
