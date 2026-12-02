export interface CityLanding {
  slug: string;
  city: string;
  state: string;
  tamilCity: string;
  localHook: string;
  neighborhoods: string;
}

export const CITIES_REGISTRY: CityLanding[] = [
  {
    slug: "chennai",
    city: "Chennai",
    state: "Tamil Nadu",
    tamilCity: "சென்னை",
    localHook: "From T. Nagar & Mylapore provision stores to Velachery supermarkets, run 3-second offline POS billing without PC hardware.",
    neighborhoods: "T. Nagar, Anna Nagar, Velachery, Tambaram, Adyar, Porur",
  },
  {
    slug: "coimbatore",
    city: "Coimbatore",
    state: "Tamil Nadu",
    tamilCity: "கோயம்புத்தூர்",
    localHook: "Trusted by growing departmental stores and maligai kadais across Gandhipuram, R.S. Puram, and Peelamedu.",
    neighborhoods: "Gandhipuram, R.S. Puram, Peelamedu, Singanallur, Pollachi",
  },
  {
    slug: "madurai",
    city: "Madurai",
    state: "Tamil Nadu",
    tamilCity: "மதுரை",
    localHook: "Built for busy Madurai grocery shops, sweet stalls, and wholesale provision counters with 1-tap WhatsApp udhaar reminders.",
    neighborhoods: "Anna Nagar, K.K. Nagar, Mattuthavani, Arapalayam, Thirunagar",
  },
  {
    slug: "trichy",
    city: "Trichy",
    state: "Tamil Nadu",
    tamilCity: "திருச்சி",
    localHook: "Fast phone-camera barcode billing and 58mm/80mm Bluetooth printing for Thillai Nagar and Srirangam shopkeepers.",
    neighborhoods: "Thillai Nagar, Srirangam, Cantonment, Woraiyur, K.K. Nagar",
  },
  {
    slug: "salem",
    city: "Salem",
    state: "Tamil Nadu",
    tamilCity: "சேலம்",
    localHook: "Zero internet lag during evening market rush across Fairlands, Hasthampatti, and Shevapet retail stores.",
    neighborhoods: "Fairlands, Hasthampatti, Shevapet, Gugai, Ammapet",
  },
  {
    slug: "erode",
    city: "Erode",
    state: "Tamil Nadu",
    tamilCity: "ஈரோடு",
    localHook: "Smart loose-weight billing and supplier purchase ledgers built for Erode grocery, turmeric, and provision merchants.",
    neighborhoods: "Perundurai Road, Brough Road, Gobichettipalayam, Bhavani",
  },
  {
    slug: "tiruppur",
    city: "Tiruppur",
    state: "Tamil Nadu",
    tamilCity: "திருப்பூர்",
    localHook: "High-speed evening billing for textile-belt supermarkets, bakeries, and residential provision stores.",
    neighborhoods: "Avinashi Road, Kumaran Road, Kangeyam Road, Palladam",
  },
  {
    slug: "tirunelveli",
    city: "Tirunelveli",
    state: "Tamil Nadu",
    tamilCity: "திருநெல்வேலி",
    localHook: "Replace paper bill books and handwritten khata registers across Palayamkottai and Nellai Town shops.",
    neighborhoods: "Palayamkottai, Nellai Town, Vannarpettai, Melapalayam",
  },
  {
    slug: "karur",
    city: "Karur",
    state: "Tamil Nadu",
    tamilCity: "கரூர்",
    localHook: "Engineered in Tamil Nadu for Karur kirana, supermarket, and bakery counters—with direct local phone & WhatsApp support.",
    neighborhoods: "Jawahar Bazaar, Thanthonimalai, Vengamedu, Kulithalai",
  },
  {
    slug: "vellore",
    city: "Vellore",
    state: "Tamil Nadu",
    tamilCity: "வேலூர்",
    localHook: "Keep queues moving near Katpadi and Sathuvachari with instant camera barcode scanning and Bluetooth thermal slips.",
    neighborhoods: "Katpadi, Gandhi Nagar, Sathuvachari, Bagayam",
  },
  {
    slug: "bengaluru",
    city: "Bengaluru",
    state: "Karnataka",
    tamilCity: "பெங்களூரு",
    localHook: "Zero-hardware Android POS for Bengaluru kirana stores, mini-marts, and bakeries across Indiranagar, Jayanagar, and Whitefield.",
    neighborhoods: "Jayanagar, BTM Layout, Indiranagar, Whitefield, Electronic City",
  },
  {
    slug: "hosur",
    city: "Hosur",
    state: "Tamil Nadu",
    tamilCity: "ஓசூர்",
    localHook: "Serve industrial-corridor shoppers fast with offline SQLite billing, UPI QR checkout, and automated low-stock alerts.",
    neighborhoods: "Bagalur Road, Mookandapalli, Sipcot, Shanthi Nagar",
  },
];

export function getCityBySlug(slug: string): CityLanding | undefined {
  return CITIES_REGISTRY.find((c) => c.slug === slug);
}
