// Contact details, jobs and tools. The designs are listed in designs.js.

// Address of a file in the public folder
export const file = (path) => import.meta.env.BASE_URL + path

export const contact = {
  phone: '63696 62778',
  tel: '+916369662778',
  email: 'jayamrock100@gmail.com',
  linkedin: 'https://www.linkedin.com/in/m-vetrivel-4a35521b8',
  instagram: 'https://www.instagram.com/vetrii_official',
  resume: file('Vetrivel-M-Resume.pdf'),
}

export const formats = [
  { id: 'banner', name: 'Flex banner', size: '10 × 4 ft', ratio: 2.5 },
  { id: 'post', name: 'Social post', size: '1080 × 1350 px', ratio: 0.8 },
  { id: 'story', name: 'Story', size: '1080 × 1920 px', ratio: 0.5625 },
  { id: 'card', name: 'Visiting card', size: '3.5 × 2 in', ratio: 1.75 },
]

export const jobs = [
  {
    company: 'OPPO / FRQ BRO Pvt Ltd.',
    short: 'OPPO',
    role: 'Graphics Designer',
    years: '2025 – 2026',
    text: 'Branding, social media creatives, print design and advertising. I make campaign and promotional designs, and keep the brand consistent from screen to print.',
  },
  {
    company: 'Integra Global Solutions',
    short: 'Integra',
    role: 'Jr. Graphics Designer',
    years: '2022 – 2024',
    text: 'Real estate projects: 3D illustrations, Google Maps work and the visual content that went with them.',
  },
  {
    company: 'Rainbow Printing Center',
    short: 'Rainbow',
    role: 'Designer',
    years: '2021 – 2022',
    text: 'Flex printing, from the customer’s request to the finished print. I created the designs and prepared the print files.',
  },
  {
    company: 'Zolo Corp',
    short: 'Zolo',
    role: 'Property Manager',
    years: '2020 – 2021',
    text: 'Looked after properties and kept every customer’s KYC records verified and up to date.',
  },
]

export const tools = ['Photoshop', 'Illustrator', 'CorelDRAW', 'InDesign', 'Canva', 'Premier Pro']

// Page links, used in the header and footer
export const sections = [
  ['about', 'About'],
  ['work', 'Work'],
  ['experience', 'Experience'],
  ['tools', 'Tools'],
  ['education', 'Education'],
]
