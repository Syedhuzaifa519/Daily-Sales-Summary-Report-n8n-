document.addEventListener('DOMContentLoaded', () => {
    // Initial counter animation
    animateCounters();

    // Trigger button interaction
    const btn = document.getElementById('triggerBtn');
    btn.addEventListener('click', () => {
        const icon = btn.querySelector('i');
        icon.className = 'fas fa-spinner fa-spin';
        btn.innerHTML = '';
        btn.appendChild(icon);
        btn.appendChild(document.createTextNode(' Running Workflow...'));
        btn.disabled = true;
        btn.style.opacity = '0.7';

        // Add glow to nodes sequentially
        const nodes = document.querySelectorAll('.node');
        nodes.forEach((node, index) => {
            setTimeout(() => {
                node.style.borderColor = 'var(--accent-orange)';
                node.style.boxShadow = '0 0 15px rgba(249, 115, 22, 0.4)';
                
                setTimeout(() => {
                    node.style.borderColor = '';
                    node.style.boxShadow = '';
                }, 800);
            }, index * 800);
        });

        // Reset and update numbers after 'workflow' finishes
        setTimeout(() => {
            icon.className = 'fas fa-check';
            btn.innerHTML = '';
            btn.appendChild(icon);
            btn.appendChild(document.createTextNode(' Success!'));
            btn.style.background = 'var(--accent-green)';
            
            // Generate some new random data
            const newOrders = Math.floor(Math.random() * 50) + 150;
            const newAov = (Math.random() * 20 + 85).toFixed(2);
            const newRev = (newOrders * newAov).toFixed(2);

            updateCounterData(newOrders, newRev, newAov);
            animateCounters();

            setTimeout(() => {
                icon.className = 'fas fa-play';
                btn.innerHTML = '';
                btn.appendChild(icon);
                btn.appendChild(document.createTextNode(' Run Manually'));
                btn.disabled = false;
                btn.style.opacity = '1';
                btn.style.background = '';
            }, 3000);
        }, nodes.length * 800 + 500);
    });
});

function animateCounters() {
    const counters = document.querySelectorAll('.counter');
    const speed = 200;

    counters.forEach(counter => {
        const target = parseFloat(counter.getAttribute('data-target'));
        const decimals = parseInt(counter.getAttribute('data-decimals') || 0);
        
        // Start from 0 unless updating
        const p = counter.innerText.replace(/,/g, '');
        let count = parseFloat(p) || 0;
        
        let inc = target / speed;
        if (inc < 1 && decimals === 0) inc = 1;

        const updateCount = () => {
            count += inc;
            if (count < target) {
                counter.innerText = count.toFixed(decimals);
                setTimeout(updateCount, 10);
            } else {
                counter.innerText = target.toFixed(decimals);
            }
        };

        // Reset text before re-animating
        counter.innerText = (0).toFixed(decimals);
        updateCount();
    });
}

function updateCounterData(orders, rev, aov) {
    const counters = document.querySelectorAll('.counter');
    counters[0].setAttribute('data-target', orders);
    counters[1].setAttribute('data-target', rev);
    counters[2].setAttribute('data-target', aov);

    // Update mockup text
    const mockupText = document.querySelector('.mockup-body p:nth-child(2)');
    mockupText.innerHTML = `<b>Total Orders:</b> ${orders} | <b>Revenue:</b> $${rev} | <b>Avg Order:</b> $${aov}`;
}
