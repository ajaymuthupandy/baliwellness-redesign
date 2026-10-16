import type { Testimonial } from "@/components/Testimonials";

// Copy is condensed from the original site: only the essential lines are kept.

export const HOME = {
  slides: [
    { image: "/images/home/DSC_1663cropped-hero.jpg", title: "Thinking of hosting a Wellness retreat in Bali?" },
    { image: "/images/home/IMG_0509hero.jpg", title: "Desire to create a memorable & transformative experience for others?" },
    { image: "/images/home/DSC_0815-hero.jpg", title: "Choose from one of our many exclusive Retreat Centers with breathtaking views" },
    { image: "/images/home/IMG_3102.jpg", title: "Hosting a Yoga retreat is a fantastic way to see the world!" },
    { image: "/images/home/DSCF3377hero.jpg", title: "Don't just dream... LIVE the adventure!" },
    { image: "/images/home/back2.jpg", title: "Let’s start co-creating the journey!" },
  ],
  intro: {
    title: "Hosting Your Retreat in Bali",
    body: "Spiritual, yoga, corporate or any wellness retreat — we offer the largest online resource dedicated exclusively to retreat centers in Bali, for every budget, with full support customizing your journey.",
    image: "/images/home/IMG_5088-2000-web.jpg",
  },
  stats: [
    { value: "50+", label: "Hand-picked venues" },
    { value: "30 yrs", label: "Hospitality experience" },
    { value: "20+", label: "Excursions & rituals" },
    { value: "100%", label: "Venues personally visited" },
  ],
};

export const SETTINGS = [
  { title: "In & Around Ubud", href: "/retreat-venues#inandaroundubud", img: "/images/retreat-venues/IMG_1396cropped2-web-site-retreat-venues.jpg" },
  { title: "Peaceful Settings", href: "/retreat-centers#PeacefullSettings", img: "/images/retreat-centers/IMG_5139b-web-site-retreat-venues-home.jpg" },
  { title: "Near the Sea", href: "/retreat-centers#Neartothesea", img: "/images/retreat-centers/IMG_6999-web-site-retreat-venue-home.jpg" },
  { title: "A Breath of Luxury", href: "/retreat-centers#breathofluxury", img: "/images/retreat-centers/DSCF0031-web-site-retreat-venues-home.jpg" },
];

export const HOME_TESTIMONIALS: Testimonial[] = [
  {
    quote: "I took 9 women from Canada to Bali for a yoga retreat. The tours were excellent, the guides knowledgeable and fun. Thank you for making my dream come true.",
    name: "Brenda Cartier",
    role: "Founder, Exhale Yoga Studio",
  },
  {
    quote: "Clear in their communications and knows the details to what needs to get done. Their ability to be a liaison between cultures and venues is invaluable.",
    name: "Sequoia",
    role: "Founder, 200 & 300 hr Yoga Teacher Training",
  },
  {
    quote: "The water purification ritual and the fire ceremony were beautiful and powerful. We couldn’t have done it without Bali Wellness Retreat.",
    name: "Roger Sams",
    role: "Sacred Arts Holistic Center, Ohio USA",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    quote: "Good listeners, always focused on exceeding our hopes — from local knowledge and activities to door-to-door transport. They don’t just run events, they enable life-changing experiences.",
    name: "Andy",
    role: "ACAST Singapore · Sept 2022",
  },
  HOME_TESTIMONIALS[2],
  {
    quote: "All your suggestions were spot on. We couldn’t decide which of the four hotels we liked best — each was wonderful and different.",
    name: "Sarah L. Voisin",
    role: "Photojournalist, The Washington Post",
  },
  {
    quote: "They patiently and skillfully helped us choose venues and excursions to meet our vision. Upon arrival the service exceeded our expectations — a trip of a lifetime.",
    name: "Jan and Shauna",
    role: "Yoga Centre Winnipeg, Canada",
  },
  {
    quote: "Your team took so much pain and time out of the planning, and provided a perfect venue for 7 days of relaxation and contemplation.",
    name: "Debra Walker",
    role: "Australia",
  },
  HOME_TESTIMONIALS[0],
  {
    quote: "Thank you so much for a very smooth and epic journey in Bali. I keep getting raves from all of my students. You were wonderfully solid.",
    name: "Michelle Baker",
    role: "Founder, Swan River Yoga, New Orleans",
  },
  HOME_TESTIMONIALS[1],
  {
    quote: "They worked closely with me to select the most appropriate venue for my group, with numerous invaluable suggestions and helpful tips.",
    name: "Susan",
    role: "Retreat | Recreate, Melbourne",
  },
  {
    quote: "Everything went along smoothly and the participants really enjoyed themselves. It would not have been possible without their help.",
    name: "Zikri Ali",
    role: "Ohm Santih Yoga Studio, Singapore",
  },
  {
    quote: "Very professional, hardworking and attentive. They helped us organize a spiritual and educational event for 54 participants from China.",
    name: "David Blanco",
    role: "Dayubindu, China",
  },
  {
    quote: "You certainly go above and beyond to co-create the perfect retreat in the mystical and magical Bali. Namaste.",
    name: "Vanessa Jean",
    role: "Director, EarthQuest Institute, Australia",
  },
];

export const EXCURSION_TESTIMONIALS: Testimonial[] = [
  { quote: "Thank you for coordinating our adventures. The purification ceremony and the volcano were highlights!", name: "Anne Marie Soul", role: "Retreat Leader, California" },
  { quote: "Everyone had a wonderful and life-changing experience. Each excursion was equally awesome!", name: "Jan and Shauna", role: "Yoga Centre Winnipeg" },
  { quote: "The girls and I enjoyed our time in Bali & all the great excursions you planned for us.", name: "April", role: "Fire Dragon Yoga, New York" },
];

export const EXCURSIONS_PAGE = {
  slides: [
    { image: "/images/excursions/DSC_5772-hero.jpg", title: "We offer amazing excursions for unforgettable experiences" },
    { image: "/images/excursions/IMG_7316-2000hero.jpg", title: "Discover the incredible landscapes that Bali has to offer" },
    { image: "/images/excursions/IMG_2612-hero.jpg", title: "Some of these activities take you into the heart of the local culture" },
    { image: "/images/excursions/IMG_6846-hero.jpg", title: "Combining Spirituality and tradition for a perfect blend!" },
    { image: "/images/excursions/DSC_4162hero.jpg", title: "Discover Bali through our specialized activities for wellness retreats!" },
  ],
  intro:
    "Popular sights blended with healing and spiritual rituals — temples, purification with a Balinese priest, organic farms, Mount Agung treks, full moon ceremonies and more.",
  also: ["Bike Tours", "Water Rafting", "Jeep Tours", "Horse Riding", "Dolphin Watching", "Cultural Tours"],
  quoteImage: "/images/excursions/IMG_6856-Background-1-web.jpg",
  groups: [
    { title: "Traditional Balinese Experiences", range: [0, 6] as const, image: "/images/excursions/IMG_7277-2000w-BACKGROUND-2-1web.jpg" },
    { title: "Excursions In and Around Bali", range: [6, 14] as const, image: "/images/excursions/IMG_7200-BACKGROUND-Excursion-Main-Page.jpg" },
    { title: "Workshops & Group Sessions", range: [14, 18] as const, image: "/images/excursions/IMG_6101-BACKGROUND-WEB.jpg" },
    { title: "Unique Experiences", range: [18, 20] as const, image: null },
  ],
};

export const ABOUT = {
  hero: "/images/about/hero-aboutus.jpg",
  story:
    "Originally founded as Body and Mind Retreats, we were born from our own personal growth and a desire to connect deeply with people seeking a transformative experience.",
  why: [
    { title: "30 years of experience", text: "Decades in hospitality and close to a decade in wellness — we know the logistics of hosting in Bali." },
    { title: "Every venue visited", text: "We have personally stayed at or visited each venue and know the owners, so you skip the site inspection." },
    { title: "Local team on the ground", text: "Our Balinese team coordinates the back end, so you can focus on your participants." },
  ],
  bali: "‘The Island of the Gods’ — abundant spiritual practice, natural landscapes and healthy local food make Bali the ideal place to focus on healing.",
  map: "/images/about/Surfing-Map-of-Bali2.jpg",
  team: [
    {
      name: "Andrea",
      img: "/images/about/DSCF5275web2.jpg",
      text: "Travel and events planner since Paris in the 1980s. Arrived in Bali in 2003, transformed through a year-long cleanse, and founded Body and Mind Retreats — now Bali Wellness Retreat & Yoga Travel.",
    },
    {
      name: "Sari",
      img: "/images/about/IMG20200301125747-web-export.jpg",
      text: "Born and raised in Bali, often the first face you meet on landing. Her hotel expertise supports you from arrival to departure.",
    },
    {
      name: "Jewel Indonesia",
      img: "/images/about/Jewel-Indonesia-Retreat-Planner-Coordinator-web.jpg",
      text: "Wayan brings 20+ years in Balinese travel and hospitality, crafting unique experiences and excursions across Bali and beyond.",
    },
    {
      name: "Jack’s Bali Adventure",
      img: "/images/about/IMG_7516-web.jpg",
      text: "After years with cruise lines worldwide, Jack returned to his village. He and his team power many of our adventure excursions.",
    },
  ],
};

export const CONTACT = {
  hero: "/images/contact/HERO-for-CONTACT-web.jpg",
  lead: "Ready to share a life-changing journey in Bali? Tell us about your group and we’ll start co-creating — venues, transfers, meals and activities, all coordinated.",
  offices: [
    { title: "DMC Office", lines: ["Putra Sari Abadi Tour and Travel", "Perum. Multi Permai", "Badung, Bali"] },
    { title: "Latin America Sales Office", lines: ["Bogotá, Colombia"] },
    { title: "US Sales Office", lines: ["Coming soon"] },
  ],
};

export const INSURANCE = {
  hero: "/images/insurance/Travel-Insurance.jpg",
  points: [
    "Connecting flights may get canceled",
    "Lost or delayed luggage",
    "Family emergencies",
    "Last-minute cancellations",
    "Accidents or health care abroad",
  ],
  lead: "We believe in foreseeing problems before they happen. We can’t require it, but we HIGHLY recommend Travel Insurance for every participant.",
  advice: "If your current plan doesn’t cover travel, World Nomads offers a wide selection of policies. Read the policy and choose the plan that fits your needs.",
  stories: [2, 3, 4, 5, 6, 7].map((n) => `/images/insurance/Travel-Insurance-${n}.jpg`),
};

/* ------------------------------------------------------------------ */
/* Long-form copy that balances the image-heavy layouts.               */
/* ------------------------------------------------------------------ */

export const PACKAGE_INCLUDES = [
  { title: "Accommodation", text: "Rooms in the categories you select, from shared twin rooms for teacher trainings to private villas." },
  { title: "Healthy half board", text: "Two healthy meals a day — local, vegetarian or adapted to your group’s dietary needs." },
  { title: "Airport transfers", text: "Door-to-door transport for the whole group on arrival and departure day." },
  { title: "One excursion", text: "A cultural outing or ceremony of your choice, guided by our local team." },
  { title: "One spa treatment", text: "A Balinese massage or treatment for every participant — Bali’s healing hands are legendary." },
];

export const GENERAL_FAQ = [
  {
    q: "What kind of retreats do you support?",
    a: "Yoga retreats and yoga teacher trainings, meditation and silent retreats, life coaching, spiritual journeys, corporate off-sites and every other kind of wellness gathering. If your group needs space to share and engage, we can find it.",
  },
  {
    q: "What does a basic package include?",
    a: "Accommodation in your selected room categories, half board of healthy food, airport transfers, one excursion and one spa treatment per participant. Everything else — extra excursions, ceremonies, healers, sound sessions — can be added to suit your program.",
  },
  {
    q: "How much does it cost?",
    a: "It depends on the venue, season and room occupancy. Our listed venues start from around $42 to $180 USD per person per day in double occupancy during low season. Tell us your budget and we’ll match venues to it.",
  },
  {
    q: "How big can my group be?",
    a: "We have looked after intimate groups of under ten and events for more than fifty participants. Venues range from small villas with a handful of rooms to resorts with twenty rooms or more and fully equipped yoga shalas.",
  },
  {
    q: "Do I need to visit Bali before booking?",
    a: "No. We have personally stayed at or visited every venue on this site and know the owners or management, so when we make a suggestion we know exactly what we are presenting — and you save the cost of an inspection trip.",
  },
  {
    q: "Should my participants have travel insurance?",
    a: "We can’t require it, but we highly recommend it. Flights get canceled, luggage goes missing and emergencies happen. See our travel insurance page for what to look for in a policy.",
  },
];

export const HOME_MORE = {
  manifesto:
    "We put all of our efforts into making it easier for the retreat leader to coordinate their retreat in Bali — so you may focus on the well-being of your participants.",
  steps: [
    { title: "Share your vision", text: "Tell us about your group — the style of retreat, your dates, budget and the kind of setting you picture. A few lines is enough to begin." },
    { title: "Receive a shortlist", text: "We suggest venues we have personally stayed at or visited, matched to your group size, practice space and price range." },
    { title: "Co-create the program", text: "Together we shape meals, transfers, excursions and ceremonies around your teaching schedule, and confirm every detail with the venue." },
    { title: "Arrive and hold space", text: "Our Balinese team meets you on landing and coordinates the back end from arrival to departure, so you can be fully present with your group." },
  ],
  care: [
    { title: "Venue sourcing", text: "Fifty-plus retreat centers across Ubud, the mountains, the coastline and boutique villas — every one personally visited." },
    { title: "Transfers & logistics", text: "Airport pick-ups, group transport between venues and excursions, and timing that works around your sessions." },
    { title: "Food that nourishes", text: "Healthy local and vegetarian menus, fresh juices and dietary requirements handled with the kitchen in advance." },
    { title: "Ceremony & culture", text: "Water purification with a Balinese priest, flower and fire ceremonies, temple visits and village walks." },
    { title: "Healing sessions", text: "Spa treatments, traditional healers, sound therapy and kirtan that can be added to any program." },
    { title: "People on the ground", text: "A local team who speaks the language, knows the venue owners and is there whenever something comes up." },
  ],
};

export const VENUES_MORE = {
  intro: [
    "We offer basic packages that allow the retreat leader to create a memorable journey while being relieved of the tedious and time-consuming details of organizing a retreat abroad.",
    "Our primary focus is to create an environment where people have the opportunity to share and engage — a shala with the right light, rooms that suit your group, food that supports the practice, and a team that quietly takes care of everything else.",
  ],
  ubud: [
    "Ubud is the cultural and spiritual heart of Bali. Rice terraces and river valleys wrap around a town full of yoga shalas, traditional healers, art villages, markets and organic cafés.",
    "Most of the venues below sit within a short drive of the center, about an hour from the airport — close enough to explore between sessions, yet quiet enough that mornings begin with birdsong instead of traffic.",
  ],
  ubudFacts: [
    { value: "18", label: "Venues in Ubud" },
    { value: "1 hr", label: "From the airport" },
    { value: "$42", label: "Starting price / day" },
  ],
};

export const CENTERS_MORE = {
  intro: [
    "We invite you to visit more venues from other corners of Bali. View properties tucked away in peaceful settings in the mountains, those bordering the coastal waters, or boutique resorts offering a breath of luxury.",
    "Each setting changes the rhythm of a retreat. Mountains slow everything down; the sea opens the day to swimming, snorkeling and sunsets; a private villa turns a small group into a household.",
  ],
  groups: [
    {
      text: "Mountain villages, rice terraces and jungle valleys in Tabanan, Sidemen, and the quieter east and north of the island. Cooler air, deep silence and wide views make these venues ideal for meditation, silent retreats and teacher trainings that need focus.",
      best: ["Meditation & silent retreats", "Teacher trainings", "Digital detox"],
    },
    {
      text: "From the calm bays of Lovina and Amed to Candidasa, Canggu, the wild west coast and the Nusa islands. Morning practice to the sound of waves, afternoons for snorkeling, dolphins or simply the beach, and sunset sessions on the sand.",
      best: ["Yoga & surf", "Restorative retreats", "Mixed-ability groups"],
    },
    {
      text: "Boutique villas and resorts for the most discerning traveler, with private pools, attentive staff and spa facilities. Perfect for smaller, premium groups and leaders who want every detail to feel effortless.",
      best: ["Premium small groups", "Leadership retreats", "Spa-focused programs"],
    },
  ],
};

export const EXCURSIONS_MORE = {
  intro: [
    "While traveling, taking an interest in learning and exploring the local culture allows the traveler to deepen their experience while abroad.",
    "Some of the ventures we offer include visits to temples, purification rituals with a Balinese priest, organic farms, learning about traditional offerings, treks up Mount Agung and full moon ceremonies. These experiences are ways to witness the diverse ways of life practiced through generations of local tradition.",
  ],
  groupLeads: [
    "Ceremonies held with Balinese priests and families — purification in sacred springs, flower offerings and fire rituals that bring a group together.",
    "Day trips shaped around wherever your venue is: waterfalls, temples, black-sand beaches, rice terraces and the villages in between.",
    "Sessions that come to your venue — healthy cooking, kirtan, sound therapy and face reading — easy to fit between practices.",
    "Rarer experiences for groups that want a day completely different from the rest of their retreat.",
  ],
  goodToKnow: [
    { title: "Dress with respect", text: "Shoulders and knees are covered at temples, and a sarong and sash are worn. We make sure everyone has one." },
    { title: "Start early", text: "Mornings are cooler and quieter. We time excursions around your practice so no one has to choose." },
    { title: "Follow the calendar", text: "Many ceremonies follow the Balinese calendar and moon cycles. We plan around them, and sometimes get lucky." },
    { title: "Come prepared to get wet", text: "Water purification means stepping under holy springs. Bring a change of clothes and a small towel." },
  ],
};

export const ABOUT_MORE = {
  story: [
    "Bali Wellness Retreat was originally founded as Body and Mind Retreats. It was conceptualized through our own personal growth and our desire to connect deeply with people interested in living a transformative experience.",
    "Our combined years of experience in hospitality and events coordination provide you with a professional service — and our love for this island gives it heart.",
  ],
  manifesto:
    "Our on-ground team is composed of locals from the island of Bali, who coordinate the back end of every activity — so retreat leaders can focus on what they came to do.",
  timeline: [
    { title: "1980s · Paris", text: "Andrea begins in leisure and corporate travel and events planning, coordinating groups around the world." },
    { title: "1990s · A turning point", text: "Back in the USA, a meeting with a Buddhist monk inspires great changes and a shift towards consciousness." },
    { title: "2003 · Arriving in Bali", text: "A sabbatical journey ends in Bali, where a year-long cleanse with a nutritionist transforms her life." },
    { title: "Body and Mind Retreats", text: "Her skills realign with her experience, and the first retreat company is born." },
    { title: "Today", text: "Bali Wellness Retreat & Yoga Travel: fifty-plus venues, a Balinese team on the ground, and new projects in Latin America." },
  ],
};

export const TESTIMONIALS_MORE = {
  intro:
    "Here are some comments from the lovely people who have trusted our team, in the present and in the past, to guide them through the experience of hosting a retreat in Bali.",
  featured: {
    quote:
      "The team are ambassadors to the magnificence of Bali and best-in-class hospitality professionals. They don’t just run events — they enable life-changing experiences.",
    by: "Andy, ACAST Singapore",
  },
  origins: ["Canada", "USA", "Australia", "Singapore", "China", "France", "Monaco", "Austria"],
};

export const CONTACT_MORE = {
  next: [
    { title: "We read every message", text: "Your enquiry reaches our team directly and we reply personally." },
    { title: "Venue ideas & a quote", text: "We come back with a shortlist of venues that fit your group, dates and budget, with an indicative package price." },
    { title: "Refine together", text: "We adjust rooms, meals, excursions and ceremonies until the program feels exactly right — then we take care of it." },
  ],
};

export const INSURANCE_MORE = {
  checklist: [
    { title: "Cancellation & interruption", text: "Covers non-refundable costs if a participant has to cancel or cut the trip short." },
    { title: "Medical & evacuation", text: "Healthcare abroad can be expensive; look for emergency medical and evacuation cover." },
    { title: "Baggage & delays", text: "Protection for lost, stolen or delayed luggage and missed connections." },
    { title: "Activities", text: "Check that rafting, trekking, surfing or other excursions on your program are covered." },
    { title: "24/7 assistance", text: "A helpline that answers in an emergency, wherever and whenever it happens." },
  ],
  leaders:
    "For retreat leaders: ask every participant to share their policy details before arrival. It takes a minute, and it means our team can act quickly if anything happens.",
};

export const TERMS_INTRO =
  "Booking any of the programs or services on this website means full acceptance of these General Terms and Conditions. Please take a moment to read them — and if anything is unclear, write to us before you book.";
