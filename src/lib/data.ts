export const locations = [
  {
    id: "miami",
    city: "Miami",
    state: "FL",
    slug: "miami",
    tagline: "Sun-soaked luxury for your sneakers",
    description:
      "Premium sneaker cleaning in the heart of Miami. We handle everything from limited edition Jordans to luxury designer kicks.",
    image: "/images/miami.jpg",
    available: true,
    phone: "+1 (305) 555-0100",
    email: "miami@sneakkyklean.com",
    address: "Miami, FL",
  },
  {
    id: "new-york",
    city: "New York",
    state: "NY",
    slug: "new-york",
    tagline: "Urban luxury sneaker care",
    description:
      "NYC's premier sneaker cleaning service. We clean, restore, and protect the most sought-after kicks in the city.",
    image: "/images/new-york.jpg",
    available: true,
    phone: "+1 (212) 555-0100",
    email: "nyc@sneakkyklean.com",
    address: "New York, NY",
  },
  {
    id: "saskatoon",
    city: "Saskatoon",
    state: "SK",
    slug: "saskatoon",
    tagline: "Premium minimal sneaker care",
    description:
      "Clean, modern premium sneaker care in Saskatoon. Bringing big-city quality to the prairies.",
    image: "/images/saskatoon.jpg",
    available: true,
    phone: "+1 (306) 555-0100",
    email: "saskatoon@sneakkyklean.com",
    address: "Saskatoon, SK",
  },
];

export const services = [
  {
    id: "basic",
    name: "Basic Klean",
    description:
      "Essential cleaning for everyday sneakers. Perfect for regular maintenance.",
    features: [
      "Exterior cleaning",
      "Sole scrub",
      "Lace cleaning",
      "Odor treatment",
    ],
    turnaround: "2-3 days",
    price: "from $30",
  },
  {
    id: "deep",
    name: "Deep Klean",
    description:
      "Complete deep clean for heavily soiled or premium sneakers.",
    features: [
      "Full exterior deep clean",
      "Interior cleaning",
      "Midsole restoration",
      "Premium conditioning",
      "Lace replacement",
    ],
    turnaround: "3-5 days",
    price: "from $60",
  },
  {
    id: "restoration",
    name: "Restoration",
    description:
      "Full restoration service for vintage or damaged sneakers.",
    features: [
      "Paint restoration",
      "Sole re-glueing",
      "Color touch-up",
      "Crease removal",
      "Waterproofing",
    ],
    turnaround: "7-10 days",
    price: "from $120",
  },
];

export const pricingPlans = [
  {
    id: "starter",
    name: "One-Time",
    description: "Single pair, no commitment",
    price: "$30",
    unit: "/ pair",
    features: [
      "Basic exterior clean",
      "Sole scrub",
      "Lace cleaning",
      "Odor treatment",
      "Ready in 2-3 days",
    ],
    cta: "Book Now",
    highlighted: false,
    badge: undefined as string | undefined,
  },
  {
    id: "klean-club",
    name: "Klean Club",
    badge: "Most Popular" as string | undefined,
    description: "Monthly membership — unlimited freshness",
    price: "$79",
    unit: "/ month",
    features: [
      "2 pairs / month included",
      "Priority turnaround",
      "Deep clean included",
      "Member-only discounts",
      "Free pickup & delivery",
      "Dedicated care specialist",
    ],
    cta: "Join Klean Club",
    highlighted: true,
  },
  {
    id: "elite",
    name: "Elite",
    description: "For serious collectors and sneakerheads",
    price: "$149",
    unit: "/ month",
    features: [
      "5 pairs / month included",
      "Same-day service available",
      "Restoration services included",
      "White-glove pickup & delivery",
      "Custom storage solutions",
      "Personal sneaker concierge",
    ],
    cta: "Go Elite",
    highlighted: false,
    badge: undefined as string | undefined,
  },
];

export const reviews = [
  {
    id: 1,
    name: "Jordan M.",
    location: "Miami, FL",
    rating: 5,
    text: "These guys brought my Off-White 1s back to life. Absolutely premium service — worth every penny.",
    sneaker: "Nike x Off-White Air Force 1",
  },
  {
    id: 2,
    name: "Alex R.",
    location: "New York, NY",
    rating: 5,
    text: "Dropped off my Travis Scott Jordan 1s and got them back looking better than the day I bought them. Unreal.",
    sneaker: "Travis Scott Jordan 1",
  },
  {
    id: 3,
    name: "Maya S.",
    location: "Saskatoon, SK",
    rating: 5,
    text: "Finally a sneaker cleaning service that understands luxury. My Yeezys look immaculate.",
    sneaker: "Adidas Yeezy 350",
  },
  {
    id: 4,
    name: "Chris T.",
    location: "Miami, FL",
    rating: 5,
    text: "The deep clean service is next level. Pickup and delivery made it so easy. 10/10.",
    sneaker: "New Balance 550",
  },
  {
    id: 5,
    name: "Priya K.",
    location: "New York, NY",
    rating: 5,
    text: "Klean Club member for 6 months now. Best investment for my sneaker collection.",
    sneaker: "Salehe Bembury Crocs",
  },
  {
    id: 6,
    name: "Devon L.",
    location: "Saskatoon, SK",
    rating: 5,
    text: "Trusted them with my grails. Not disappointed. Premium care all the way.",
    sneaker: "Air Jordan 4 Retro",
  },
];

export const faqs = [
  {
    q: "What types of sneakers do you clean?",
    a: "We clean all types of sneakers — from everyday runners to ultra-rare limited editions. Our specialists are trained to handle canvas, leather, suede, mesh, and exotic materials.",
  },
  {
    q: "How long does cleaning take?",
    a: "Standard cleaning takes 2-3 days. Deep clean is 3-5 days. Restoration can take 7-10 days. Klean Club members get priority turnaround.",
  },
  {
    q: "Do you offer pickup and delivery?",
    a: "Yes! We offer free pickup and delivery for Klean Club members. One-time customers can also add pickup & delivery for a small fee.",
  },
  {
    q: "How do I know my sneakers are safe?",
    a: "Every pair is photographed on arrival, assigned a unique tracking ID, and stored securely. You'll receive photo updates throughout the cleaning process.",
  },
  {
    q: "What is Klean Club?",
    a: "Klean Club is our premium membership program. Starting at $79/month, you get 2 pairs cleaned monthly, priority service, free pickup & delivery, and exclusive member discounts.",
  },
  {
    q: "Do you handle sneaker restoration?",
    a: "Absolutely. Our restoration service covers sole re-glueing, paint touch-up, crease removal, color restoration, and waterproofing.",
  },
];

export const trustBadges = [
  { label: "Premium Materials", icon: "Shield" },
  { label: "Expert Specialists", icon: "Star" },
  { label: "Free Pickup & Delivery", icon: "Truck" },
  { label: "Satisfaction Guaranteed", icon: "CheckCircle" },
];
