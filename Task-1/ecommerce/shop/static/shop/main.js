// Aetheria Shop Core Front-End Interactivity
document.addEventListener("DOMContentLoaded", function() {
    
    // 1. Toast Notification Auto-Dismissal
    const toasts = document.querySelectorAll('.toast');
    if (toasts.length > 0) {
        toasts.forEach(toast => {
            // Fade out after 4 seconds
            setTimeout(() => {
                toast.style.transition = "opacity 0.5s ease, transform 0.5s ease";
                toast.style.opacity = "0";
                toast.style.transform = "translateX(50px)";
                setTimeout(() => {
                    toast.remove();
                }, 500);
            }, 4000);
        });
    }

    // 2. Reading/Scroll Progress Bar
    const progressBar = document.getElementById('progressBar');
    if (progressBar) {
        window.addEventListener('scroll', () => {
            const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
            const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = (winScroll / height) * 100;
            progressBar.style.width = scrolled + "%";
        });
    }

    // 3. User Dropdown Toggle (Fallback for non-hover devices)
    const dropdownTrigger = document.querySelector('.dropdown-trigger');
    const dropdownMenu = document.querySelector('.dropdown-menu');
    if (dropdownTrigger && dropdownMenu) {
        dropdownTrigger.addEventListener('click', (e) => {
            e.stopPropagation();
            const isDisplayed = window.getComputedStyle(dropdownMenu).display === 'block';
            dropdownMenu.style.display = isDisplayed ? 'none' : 'block';
        });

        document.addEventListener('click', () => {
            dropdownMenu.style.display = 'none';
        });
    }

    // 4. Subtle Micro-animations on Button Click (Ripple or Add-to-cart Bounce)
    const addCartBtns = document.querySelectorAll('.add-cart-btn');
    addCartBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Apply scale animation
            this.classList.add('btn-clicked');
            setTimeout(() => {
                this.classList.remove('btn-clicked');
            }, 300);
        });
    });
});
