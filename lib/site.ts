export const SITE = {
  name: "Bali Wellness Retreat & Yoga Travel",
  url: "https://www.baliwellnessretreat.com",
  email: "info@baliwellnessretreat.com",
  logo: "/images/brand/logo.png",
  badge: "/images/brand/bali-done-right_city-badge-03-003-PHOTO.gif",
};

export type NavItem = { label: string; href: string; children?: { label: string; href: string }[] };

export const NAV: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Retreat Venues",
    href: "/retreat-venues",
    children: [{ label: "In and around Ubud", href: "/retreat-venues#inandaroundubud" }],
  },
  {
    label: "More options",
    href: "/retreat-centers",
    children: [
      { label: "Peaceful Settings", href: "/retreat-centers#PeacefullSettings" },
      { label: "Near the Sea", href: "/retreat-centers#Neartothesea" },
      { label: "A Breath of Luxury", href: "/retreat-centers#breathofluxury" },
    ],
  },
  { label: "Excursions & Activities", href: "/excursions-activities" },
  {
    label: "All about Us",
    href: "/all-about-us",
    children: [
      { label: "Contact Us", href: "/all-about-us/contact-us" },
      { label: "Testimonials", href: "/all-about-us/testimonials" },
      { label: "Terms and Conditions", href: "/all-about-us/terms-and-conditions" },
      { label: "Travel Insurance", href: "/all-about-us/travel-insurance" },
    ],
  },
];

export const SOCIAL = [
  { label: "Facebook", href: "https://www.facebook.com/YogaRetreatsInBali/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/retreatsinbali/" },
  { label: "Pinterest", href: "https://www.pinterest.com/baliwellness/venues-in-bali-to-host-a-retreat-retreat-centers-i/" },
  { label: "Instagram", href: "https://www.instagram.com/baliretreatcenters/" },
  { label: "YouTube", href: "https://www.youtube.com/channel/UCJn0ndy-LXhWV9TZmK4Rqog/videos" },
];

export const CONTACT_HREF = "/all-about-us/contact-us";
