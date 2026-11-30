export const siteConfig = {
  name: 'BadDevs',

  tagline: 'Building Games. Creating Worlds.',

  description:
    'BadDevs provides game development, art, design, technical art, and creative services.',

  contact: {
    email: 'workwithbaddevs@gmail.com',
    instagram: 'YOUR_INSTAGRAM_URL_HERE',
    linkedin: 'YOUR_LINKEDIN_URL_HERE',
  },

  navigation: [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Our Works', path: '/works' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ],
} as const;
