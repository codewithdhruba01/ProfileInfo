document.addEventListener('DOMContentLoaded', () => {
    console.log('Profile page loaded');

    // Icon loading system: Fetch and inject SVGs from the icons directory
    const loadIcons = async () => {
        const iconElements = document.querySelectorAll('[data-icon]');
        for (const el of iconElements) {
            const iconName = el.getAttribute('data-icon');
            try {
                const response = await fetch(`icons/${iconName}.svg`);
                if (!response.ok) throw new Error(`Failed to load icon: ${iconName}`);
                const svgText = await response.text();
                
                // Parse SVG and insert it
                const tempDiv = document.createElement('div');
                tempDiv.innerHTML = svgText.trim();
                const svg = tempDiv.querySelector('svg');
                
                if (svg) {
                    // Match current UI sizing
                    svg.setAttribute('width', '14');
                    svg.setAttribute('height', '14');
                    el.replaceWith(svg);
                }
            } catch (err) {
                console.error(err);
            }
        }
    };

    loadIcons();

    // Interaction for polaroids
    const polaroids = document.querySelectorAll('.polaroid');
    polaroids.forEach(p => {
        p.addEventListener('mouseenter', () => {
            // Already handled in CSS
        });
    });
});
