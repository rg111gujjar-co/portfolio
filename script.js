// 1. Tailwind Configuration
tailwind.config = {
    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            },
            colors: {
                'background': '#000000',
                'primary-text': '#ffffff',
                'secondary-text': '#9ca3af', 
                'card-bg': '#0a0a0a',
                'border-dark': '#1f2937', 
            }
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    // 2. Mobile Menu Logic
    const btn = document.getElementById('mobile-menu-btn');
    const menu = document.getElementById('mobile-menu');

    if (btn && menu) {
        btn.addEventListener('click', () => {
            menu.classList.toggle('hidden');
        });

        const mobileLinks = menu.querySelectorAll('a');
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                menu.classList.add('hidden');
            });
        });
    }

    // 3. Lightbox Logic
    const videoContainers = document.querySelectorAll('.video-container');
    const lightbox = document.getElementById('video-lightbox');
    const lightboxVideo = document.getElementById('lightbox-video');
    const lightboxIframe = document.getElementById('lightbox-iframe');
    const closeBtn = document.getElementById('close-lightbox');

    videoContainers.forEach(container => {
        container.addEventListener('click', (e) => {
            e.preventDefault();
            const videoSrc = container.getAttribute('data-src');
            
            if (videoSrc) {
                lightbox.classList.remove('hidden');
                requestAnimationFrame(() => {
                    lightbox.classList.remove('opacity-0');
                });

                if (videoSrc.includes('youtube.com') || videoSrc.includes('youtu.be')) {
                    if (lightboxVideo) {
                        lightboxVideo.classList.add('hidden');
                        lightboxVideo.pause();
                        lightboxVideo.src = "";
                    }
                    if (lightboxIframe) {
                        lightboxIframe.classList.remove('hidden');
                        lightboxIframe.src = videoSrc; 
                    }
                } else {
                    if (lightboxIframe) {
                        lightboxIframe.classList.add('hidden');
                        lightboxIframe.src = "";
                    }
                    if (lightboxVideo) {
                        lightboxVideo.classList.remove('hidden');
                        lightboxVideo.src = videoSrc;
                        lightboxVideo.play();
                    }
                }
            }
        });
    });

    const closeLightbox = () => {
        lightbox.classList.add('opacity-0');
        setTimeout(() => {
            lightbox.classList.add('hidden');
            if (lightboxVideo) {
                lightboxVideo.pause();
                lightboxVideo.currentTime = 0;
                lightboxVideo.src = ""; 
            }
            if (lightboxIframe) {
                lightboxIframe.src = "";
            }
        }, 300); 
    };

    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    
    if (lightbox) {
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox || e.target.closest('.relative') === null) {
                closeLightbox();
            }
        });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightbox && !lightbox.classList.contains('hidden')) {
            closeLightbox();
        }
    });

    // 4. Auto-Scroll Logic
    const track = document.getElementById('short-form-track');
    let scrollInterval;
    let isHovered = false;

    const startScrolling = () => {
        if (track && window.innerWidth >= 768) { 
            scrollInterval = setInterval(() => {
                if (!isHovered) {
                    track.scrollLeft += 1;
                    if (track.scrollLeft >= (track.scrollWidth / 2)) {
                        track.scrollLeft = 0;
                    }
                }
            }, 20); 
        }
    };

    const stopScrolling = () => {
        clearInterval(scrollInterval);
    };

    startScrolling();

    if (track) {
        track.addEventListener('mouseenter', () => { isHovered = true; });
        track.addEventListener('mouseleave', () => { isHovered = false; });
    }

    window.addEventListener('resize', () => {
        stopScrolling();
        startScrolling();
    });

    // 5. "View More" Logic
    const toggleViewMore = (btnId, itemClass) => {
        const btn = document.getElementById(btnId);
        const items = document.querySelectorAll(itemClass);
        
        if(btn) {
            btn.addEventListener('click', () => {
                const isHidden = items[0].classList.contains('hidden');
                items.forEach(el => {
                    if (isHidden) {
                        el.classList.remove('hidden');
                        el.classList.add('fade-in'); 
                    } else {
                        el.classList.add('hidden');
                    }
                });
                btn.textContent = isHidden ? "Show Less" : "View More";
            });
        }
    };

    toggleViewMore('view-more-shorts', '.extra-short');
    toggleViewMore('view-more-projects', '.extra-project');
});