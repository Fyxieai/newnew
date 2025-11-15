// DOM Elements
const videoWrapper = document.getElementById('videoWrapper');
const videoFrame = document.getElementById('videoFrame');
const playButton = document.getElementById('playButton');
const ctaSection = document.getElementById('ctaSection');
const benefitsSection = document.getElementById('benefitsSection');
const progressBar = document.getElementById('progressBar');
const primaryCta = document.getElementById('primaryCta');
const secondaryCta = document.getElementById('secondaryCta');

// Configuration
const CONFIG = {
    // Replace this with your actual video URL (YouTube, Vimeo, Wistia, etc.)
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1&rel=0',
    // Time in seconds after which to show CTA (set to 0 to show immediately when video starts)
    ctaDelaySeconds: 30,
    // Countdown timer duration in minutes
    countdownMinutes: 15
};

// State
let videoStarted = false;
let ctaShown = false;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initVideoPlayer();
    initScrollProgress();
    initCountdownTimer();
    initCTAButtons();
});

// Video Player Initialization
function initVideoPlayer() {
    const placeholder = videoWrapper.querySelector('.video-placeholder');

    if (placeholder) {
        placeholder.addEventListener('click', () => {
            startVideo();
        });
    }
}

function startVideo() {
    if (videoStarted) return;

    const placeholder = videoWrapper.querySelector('.video-placeholder');

    // Set video source and show iframe
    videoFrame.src = CONFIG.videoUrl;
    videoFrame.style.display = 'block';

    // Hide placeholder
    if (placeholder) {
        placeholder.style.display = 'none';
    }

    videoStarted = true;

    // Show CTA after delay
    setTimeout(() => {
        showCTA();
    }, CONFIG.ctaDelaySeconds * 1000);
}

// Show CTA Section
function showCTA() {
    if (ctaShown) return;

    ctaSection.classList.add('visible');
    benefitsSection.classList.add('visible');
    ctaShown = true;

    // Smooth scroll to CTA
    setTimeout(() => {
        ctaSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 300);
}

// Scroll Progress Bar
function initScrollProgress() {
    window.addEventListener('scroll', () => {
        const windowHeight = window.innerHeight;
        const documentHeight = document.documentElement.scrollHeight;
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const scrollPercentage = (scrollTop / (documentHeight - windowHeight)) * 100;

        progressBar.style.width = scrollPercentage + '%';
    });
}

// Countdown Timer
function initCountdownTimer() {
    const minutesElement = document.getElementById('minutes');
    const secondsElement = document.getElementById('seconds');

    // Calculate end time
    const endTime = new Date().getTime() + (CONFIG.countdownMinutes * 60 * 1000);

    // Update timer every second
    const timerInterval = setInterval(() => {
        const now = new Date().getTime();
        const distance = endTime - now;

        if (distance < 0) {
            clearInterval(timerInterval);
            minutesElement.textContent = '00';
            secondsElement.textContent = '00';
            return;
        }

        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        minutesElement.textContent = minutes.toString().padStart(2, '0');
        secondsElement.textContent = seconds.toString().padStart(2, '0');
    }, 1000);
}

// CTA Button Handlers
function initCTAButtons() {
    primaryCta.addEventListener('click', () => {
        handlePrimaryCTA();
    });

    secondaryCta.addEventListener('click', () => {
        handleSecondaryCTA();
    });
}

function handlePrimaryCTA() {
    // Replace with your actual checkout/order page URL
    console.log('Primary CTA clicked - Redirect to checkout');
    // window.location.href = '/checkout';

    // For demo purposes, show an alert
    alert('🎉 Great choice! This would redirect to your checkout page.');
}

function handleSecondaryCTA() {
    // Replace with your actual secondary action (e.g., more info page)
    console.log('Secondary CTA clicked - Show more information');
    // window.location.href = '/learn-more';

    // For demo purposes, scroll to benefits
    benefitsSection.scrollIntoView({ behavior: 'smooth' });
}

// Utility: Prevent right-click on video (optional - for video protection)
videoWrapper.addEventListener('contextmenu', (e) => {
    e.preventDefault();
    return false;
});

// Optional: Track video engagement with console logs
// Replace with actual analytics tracking (Google Analytics, Facebook Pixel, etc.)
function trackEvent(eventName, eventData = {}) {
    console.log('Event tracked:', eventName, eventData);

    // Example: Google Analytics
    // if (typeof gtag !== 'undefined') {
    //     gtag('event', eventName, eventData);
    // }

    // Example: Facebook Pixel
    // if (typeof fbq !== 'undefined') {
    //     fbq('track', eventName, eventData);
    // }
}

// Track important events
document.addEventListener('DOMContentLoaded', () => {
    trackEvent('PageView', { page: 'VSL Landing Page' });
});

videoWrapper.addEventListener('click', () => {
    if (!videoStarted) {
        trackEvent('VideoStarted');
    }
});

primaryCta.addEventListener('click', () => {
    trackEvent('CTAClicked', { button: 'primary' });
});

secondaryCta.addEventListener('click', () => {
    trackEvent('CTAClicked', { button: 'secondary' });
});

// Optional: Auto-show CTA on scroll if user scrolls down without watching video
let scrollThreshold = 0.7; // Show CTA when user scrolls 70% down the page
let scrollCTAShown = false;

window.addEventListener('scroll', () => {
    if (scrollCTAShown || ctaShown) return;

    const scrollPercentage = window.pageYOffset / (document.documentElement.scrollHeight - window.innerHeight);

    if (scrollPercentage > scrollThreshold) {
        showCTA();
        scrollCTAShown = true;
        trackEvent('CTAShownByScroll');
    }
});

// Optional: Exit Intent Detection (show CTA when user tries to leave)
let exitIntentShown = false;

document.addEventListener('mouseleave', (e) => {
    if (exitIntentShown || ctaShown) return;

    // Only trigger if mouse leaves from the top of the page
    if (e.clientY < 10) {
        showCTA();
        exitIntentShown = true;
        trackEvent('CTAShownByExitIntent');
    }
});

// Keyboard accessibility - Allow Enter/Space to play video
videoWrapper.addEventListener('keydown', (e) => {
    if ((e.key === 'Enter' || e.key === ' ') && !videoStarted) {
        e.preventDefault();
        startVideo();
    }
});

// Make video wrapper focusable for accessibility
videoWrapper.setAttribute('tabindex', '0');
videoWrapper.setAttribute('role', 'button');
videoWrapper.setAttribute('aria-label', 'Play video');
