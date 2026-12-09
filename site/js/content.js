// Everything the room's panels say. Edit here to update the portfolio.

export const PROFILE = {
  name: 'Mark Christofher Rodriguez',
  nick: 'Topz',
  role: 'Front-End & WordPress Developer',
  city: 'Iloilo City, Philippines',
  timezone: 'Asia/Manila',
};

export const ABOUT = [
  "Hi, I'm Mark — friends call me Topz. I'm a front-end developer based in Iloilo City, Philippines.",
  'I love bringing designs to life: building responsive, user-friendly websites that look good and hold up technically. Most of my work is WordPress — custom builds with Elementor and ACF — for law firms, coaches, agencies and brands in the US, UK, Australia and New Zealand.',
  "I keep learning, follow what's new in web development, and like trading notes with other developers in communities and trainings.",
  'Away from the desk I recharge with video games and time with family and friends. And Mochi, obviously.',
];

// the case study pinned at the top of the Projects panel
export const FEATURED = {
  name: 'Suki POS',
  tagline: 'A point-of-sale system for small Filipino shops, built and run by me',
  url: 'https://suki-pos.pages.dev/',
  problem: 'Small restaurants and sari-sari style variety stores in the Philippines still run on paper and memory. Most POS systems cost too much, need special hardware, or expect a developer to set them up.',
  built: [
    'Cashier POS that works on any phone, tablet or laptop, installable as a PWA, with barcode scanning by scanner or phone camera',
    'Kitchen display, "now serving" screen and menu board TV, all updating live as orders come in',
    'QR ordering at the table, with e-wallet prepayment',
    'Online ordering with delivery riders and cash on delivery; payments by cash, GCash, Maya and GoTyme',
    'Owner dashboard: menu, recipe-based stock that follows every sale, sales reports and staff accounts',
    'Multi-business SaaS: each owner signs up and runs their own shop, with a super-admin view over all of them',
  ],
  stack: ['JavaScript', 'PWA', 'Cloudflare Pages', 'Supabase', 'Figma'],
  family: 'The same platform now powers two spin-offs: Suki Hardware (for hardware and construction supply stores) and Suki Sounds (for sound-equipment rental and sales shops).',
};

export const PROJECTS = [
  { group: 'WordPress + Elementor', items: [
    ['Matthew Hussey', 'https://matthewhussey.com/', 'matthewhussey'],
    ['Shunnarah', 'https://shunnarah.com/', 'shunnarah'],
    ['Secure Visa', 'https://www.securevisa.com/', 'secure-visa'],
    ['Chris Dreyer', 'https://chrisdreyer.co/', 'chris-dreyer'],
    ['KJC Law Firm', 'https://www.kjclawfirm.com/', 'kjc-law-firm'],
    ['Bella Solanot', 'https://www.bellasolanot.com/', 'bella-solanot'],
    ['Rankings.io PIM', 'https://rankings.io/pim', 'pim-podcast'],
    ['Lou Corleto', 'https://www.loucorleto.com/', 'lou-corleto'],
    ['Sabrish Chandrakanth', 'https://sabrishchand.com/', 'sabrish-chand'],
    ['Sandeep Anand', 'https://www.sandeepanand.com/', 'sandeep-anand'],
    ['Upper Limb Specialist', 'https://upperlimbspecialist.co.uk/', 'harpal'],
  ] },
  { group: 'WordPress + ACF custom fields', items: [
    ['Hemmat Law Group', 'https://hemmatlaw.com/', 'hemmat'],
    ['Grossman Young & Hammond', 'https://www.grossmanyoung.com/', 'grossman'],
    ['Dehoyos Accident Attorneys', 'https://www.dehoyosinjury.com/', 'dehoyos'],
    ['Green by Nature AU', 'https://greenbynature.com.au/', 'green-nature-au'],
    ['Green by Nature NZ', 'https://greenbynature.co.nz/', 'green-nature-nz'],
    ['Online Marketing Gurus', 'https://www.onlinemarketinggurus.com.au/', 'online-marketing-gurus'],
  ] },
];

export const CONTACT = [
  ['Email', 'devmarkchristofher@gmail.com', 'mailto:devmarkchristofher@gmail.com'],
  ['Phone', '+63 991 965 9170', 'tel:+639919659170'],
  ['LinkedIn', 'in/mark-christofher', 'https://www.linkedin.com/in/mark-christofher/'],
  ['GitHub', '@anir4tak', 'https://github.com/anir4tak'],
  ['Facebook', 'christofhermark', 'https://www.facebook.com/christofhermark'],
  ['Discord', 'Message me', 'https://discordapp.com/users/776705848835309579'],
];

// what the status strip at the bottom cycles through
export const STATUS = [
  'Topz is building something in WordPress',
  'Topz is pushing pixels around in Figma',
  'Topz is chasing a CSS bug',
  'Topz is shipping a Suki POS update',
  'Mochi is supervising',
];

// the jukebox: public Spotify playlists, played through Spotify's own embed
export const SPOTIFY = {
  profile: 'https://open.spotify.com/user/22ladn56wg5hw32rfgmb7aa2q',
  playlists: [
    { name: 'Mugiwara Luffy', id: '3WEkRJpppqngsXGW4Vyl2K' },
    { name: 'Baby Metal', id: '3MoWHM96y8qyoDPGwiwHyG' },
    { name: 'Disney Mc Elle', id: '0AAERB2kPaW6ekaAU0JOiv' },
    { name: 'Anime Songs', id: '7JHlw8fOfnkwJw0L43VBGD' },
    { name: 'OPM', id: '4WP9I0rgR7sJdQQHOeWfNu' },
    { name: 'Barefoot', id: '3LX5aTSCksKvK35N4kOz2I' },
  ],
};

// "now playing" on the jukebox. Spotify only tells a server with Topz's own
// login what he is listening to, so this points at a tiny worker
// (see worker/README.md). Leave it empty and the room says he isn't listening.
export const NOW_PLAYING_URL = 'https://topz-now-playing.devmarkchristofher.workers.dev';

// Topz's Discord user ID. Lanyard (lanyard.rest) shares the game Discord sees him
// playing (League, Valorant, Steam games…). Empty string hides the game card.
export const DISCORD_ID = '776705848835309579';

// the window shows the real weather here (Open-Meteo, no key needed)
export const WEATHER_AT = { name: 'Iloilo', lat: 10.72, lon: 122.56 };

