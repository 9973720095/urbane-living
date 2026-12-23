// All website text, images and settings live in the files of this folder.
// Components keep importing from './data/siteData', this file just collects everything.
//
//   config.js        backend URL, CDN, live domain
//   common.js        brand, contact, socials, nav, footer, form options
//   home.js          home page sections
//   roomExplorer.js  home page Room Explorer (photo hotspots)
//   vastu.js         home page Vastu Check (rooms, zones, tips)
//   styleQuiz.js     home page style quiz
//   homeFaq.js       home page FAQ
//   falseCeiling.js  False Ceiling page
//   blog.js          Blog page
//   blogPosts.js     Blog articles (SEO posts at /blog/<slug>)
//   about.js         About Us page
//   contactPage.js   Contact page
//   privacy.js       Privacy Policy page
//   terms.js         Terms & Conditions page
//   refund.js        Refund & Cancellation Policy page
//   disclaimer.js    Disclaimer page
//   rooms/*.js       Living Hall, Bedroom, Kitchen, Wardrobe

export * from './config';
export * from './common';
export * from './home';
export * from './styleQuiz';
export * from './homeFaq';
export * from './falseCeiling';
export * from './blog';
// blogPosts.js is imported directly by the blog pages (src/utils/blogs.js), so its articles are
// not loaded on every page.
export * from './about';
export * from './contactPage';
export * from './privacy';
export * from './terms';
export * from './refund';
export * from './disclaimer';
export * from './roomExplorer';
export * from './vastu';
export * from './rooms/living';
export * from './rooms/bedroom';
export * from './rooms/kitchen';
export * from './rooms/wardrobe';
export * from './factory';