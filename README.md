# CareLens Landing Page

A single-page marketing website for CareLens, a healthcare decision companion that reduces care-avoidance through cost and logistics transparency.

## Features

- **Hero Section** – Full-viewport hero with animated gradient, confident typography, and scroll indicator
- **Statistics Section** – "Did You Know?" stat cards with hover effects and scroll-triggered animations
- **CTA Section** – Three prominent buttons: Join Waitlist, About This Product, Contact Us
- **Modal** – "About This Product" overlay with full product description
- **Responsive Design** – Mobile-first, breakpoints at 640px, 1024px, 1440px
- **Accessibility** – WCAG 2.1 AA compliant, keyboard nav, ARIA labels, reduced-motion support

## Tech Stack

- Pure HTML, CSS, JavaScript (no frameworks)
- CSS Grid, Flexbox, CSS Variables
- Intersection Observer for scroll animations

## Project Structure

```
/
├── index.html
├── css/
│   ├── reset.css
│   ├── variables.css
│   ├── typography.css
│   ├── components.css
│   └── main.css
├── js/
│   ├── animations.js
│   ├── modal.js
│   └── main.js
└── README.md
```

## Running Locally

Open `index.html` in a browser, or use a local server:

```bash
# Python 3
python -m http.server 8000

# Node.js (npx)
npx serve .
```

## Links

- **Waitlist**: [Google Form](https://forms.gle/RfQG5B8TSyuzxz4q6)
- **Contact**: danniellamboo77@gmail.com

## Disclaimer

CareLens does not provide medical advice, diagnosis, or treatment recommendations. Always consult with qualified healthcare professionals for medical decisions.
