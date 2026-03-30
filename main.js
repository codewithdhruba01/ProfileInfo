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

    // Quotes logic
    const quotes = [
        { text: "Simplicity is the ultimate sophistication.", author: "Leonardo da Vinci" },
        { text: "The best way to predict the future is to create it.", author: "Peter Drucker" },
        { text: "Quality is not an act, it is a habit.", author: "Aristotle" },
        { text: "Design is not just what it looks like and feels like. Design is how it works.", author: "Steve Jobs" },
        { text: "Stay hungry, stay foolish.", author: "Whole Earth Catalog" },
        { text: "Be persistent and resilient, because success takes time.", author: "Ratan Tata" },

    ];

    const initQuotes = () => {
        const quoteSection = document.querySelector('.quotes-section');
        const quoteEl = document.getElementById('quote-text');
        const authorEl = document.getElementById('quote-author');

        if (!quoteSection || !quoteEl || !authorEl) return;

        let currentIndex = Math.floor(Math.random() * quotes.length);

        const updateQuote = () => {
            const nextQuote = quotes[currentIndex];
            quoteEl.textContent = `"${nextQuote.text}"`;
            authorEl.textContent = `— ${nextQuote.author}`;
            currentIndex = (currentIndex + 1) % quotes.length;
        };

        // Initial quote
        updateQuote();

        // Rotation logic every 10 seconds
        setInterval(() => {
            quoteSection.classList.add('fading');

            setTimeout(() => {
                updateQuote();
                quoteSection.classList.remove('fading');
            }, 500); // Wait for fade out
        }, 10000);
    };

    initQuotes();
});
