# VSL Landing Page

A professional, conversion-optimized Video Sales Letter (VSL) landing page with modern design and advanced features.

## Features

- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Video Player**: Placeholder with custom play button, supports YouTube, Vimeo, Wistia, etc.
- **Timed CTA**: Call-to-action appears after video plays for a set duration
- **Countdown Timer**: Creates urgency with a countdown timer
- **Progress Bar**: Visual scroll progress indicator
- **Trust Indicators**: Social proof elements to build credibility
- **Benefits Section**: Highlight key features and benefits
- **Exit Intent**: Shows CTA when user tries to leave
- **Scroll Detection**: Auto-shows CTA if user scrolls without watching
- **Analytics Ready**: Built-in event tracking structure
- **Accessibility**: Keyboard navigation and ARIA labels

## Setup Instructions

### 1. Add Your Video

Edit `script.js` and update the video URL on line 15:

```javascript
videoUrl: 'YOUR_VIDEO_URL_HERE'
```

**Supported Video Platforms:**
- **YouTube**: `https://www.youtube.com/embed/VIDEO_ID?autoplay=1&rel=0`
- **Vimeo**: `https://player.vimeo.com/video/VIDEO_ID?autoplay=1`
- **Wistia**: `https://fast.wistia.net/embed/iframe/VIDEO_ID?autoplay=1`

### 2. Customize Content

Edit `index.html` to update:
- Headline and subheadline
- CTA button text
- Benefits section
- Trust indicators
- Footer information

### 3. Configure Settings

In `script.js`, adjust the configuration:

```javascript
const CONFIG = {
    videoUrl: 'YOUR_VIDEO_URL',
    ctaDelaySeconds: 30,        // Show CTA after 30 seconds
    countdownMinutes: 15        // 15-minute countdown timer
};
```

### 4. Set Up CTA Actions

Edit the CTA button handlers in `script.js`:

```javascript
function handlePrimaryCTA() {
    window.location.href = '/checkout'; // Your checkout page
}

function handleSecondaryCTA() {
    window.location.href = '/learn-more'; // Your info page
}
```

### 5. Add Analytics (Optional)

Uncomment and configure analytics in `script.js`:

**Google Analytics:**
```javascript
if (typeof gtag !== 'undefined') {
    gtag('event', eventName, eventData);
}
```

**Facebook Pixel:**
```javascript
if (typeof fbq !== 'undefined') {
    fbq('track', eventName, eventData);
}
```

## Customization

### Colors

Edit CSS variables in `styles.css`:

```css
:root {
    --primary-color: #FF4757;
    --primary-dark: #E63946;
    --secondary-color: #2D3561;
    --success-color: #10B981;
}
```

### Fonts

Update the font family in `styles.css`:

```css
body {
    font-family: 'Your Font', sans-serif;
}
```

## File Structure

```
├── index.html      # Main HTML structure
├── styles.css      # All styling and animations
├── script.js       # Interactive functionality
└── README.md       # This file
```

## Features Breakdown

### Video Player
- Custom play button with hover effects
- Prevents right-click for basic video protection
- Keyboard accessible (Enter/Space to play)

### CTA System
- Timed reveal based on video progress
- Scroll-triggered as fallback
- Exit-intent detection
- Smooth animations

### Countdown Timer
- Creates urgency
- Customizable duration
- Auto-stops at zero

### Trust Indicators
- Customer count
- Money-back guarantee
- Secure checkout badge

### Benefits Grid
- Responsive grid layout
- Hover effects
- Icon-based visual hierarchy

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance

- Optimized CSS animations
- Lazy loading ready
- Minimal JavaScript
- Fast page load

## Deployment

### GitHub Pages
1. Push to GitHub
2. Enable GitHub Pages in repository settings
3. Select main branch
4. Access at: `https://yourusername.github.io/repository-name`

### Netlify
1. Drag and drop folder to Netlify
2. Or connect GitHub repository
3. Auto-deploys on push

### Vercel
1. Import repository
2. Auto-detects configuration
3. Deploy with one click

## Tips for High Conversions

1. **Video Length**: Keep it 10-20 minutes for best results
2. **CTA Timing**: Show CTA at 30-50% through the video
3. **Headline**: Focus on benefits, not features
4. **Urgency**: Use countdown timer effectively
5. **Trust**: Add testimonials and social proof
6. **Mobile**: Test thoroughly on mobile devices
7. **Loading**: Ensure video loads quickly
8. **A/B Testing**: Test different headlines and CTAs

## License

Free to use for personal and commercial projects.

## Support

For issues or questions, please refer to the comments in the code files.
