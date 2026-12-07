// All site content lives here, so text, phone numbers and images can be
// changed in one place without touching the page layouts.

export const IMG = "/assets/img"; // copy the old site's assets/ folder into public/

export const company = {
  name: "Limaz Enterprises",
  short: "Limaz",
  tagline: "Premium Makhana & Turmeric from Katihar, Bihar",
  about:
    "We, Limaz Enterprises, are an eminent Makhana manufacturer and supplier. We supply makhana in a wide variety of packs including the Loose Makhana, Makhana Flake, Round Phool Makhana, Raw Fox Nuts, and more.",
  phone: "+918294935694",
  phoneDisplay: "(+91) 82949 35694",
  phone2: "+918294075592",
  phone2Display: "(+91) 82940 75592",
  email: "info@limaz.in",
  location: "Katihar, Bihar, India",
  fssai: "10424350000111",
  social: { facebook: "", instagram: "", youtube: "" }, // TODO: add real links
};

export type NavItem = { label: string; href: string; children?: NavItem[] };

// Enquiry isn't listed here: the header shows it as the "Enquire Now" button.
export const nav: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Company",
    href: "#",
    children: [
      { label: "About Us", href: "/about/" },
      { label: "Management", href: "/management/" },
      { label: "Documents & Certificates", href: "/documents/" },
    ],
  },
  {
    label: "Products",
    href: "#",
    children: [
      { label: "Makhana", href: "/makhana/" },
      { label: "Turmeric (Haldi)", href: "/haldi/" },
    ],
  },
  {
    label: "Processing",
    href: "#",
    children: [
      { label: "Makhana Processing", href: "/makhana-processing/" },
      { label: "Turmeric (Haldi) Processing", href: "/haldi-processing/" },
      { label: "Kasturi Haldi (Wild Turmeric)", href: "/kasturi-haldi-processing/" },
    ],
  },
  { label: "Gallery", href: "/gallery/" },
  { label: "Contact", href: "/contact/" },
];

export const usefulLinks: NavItem[] = [
  { label: "About", href: "/about/" },
  { label: "Makhana", href: "/makhana/" },
  { label: "Turmeric (Haldi)", href: "/haldi/" },
  { label: "Gallery", href: "/gallery/" },
  { label: "Management", href: "/management/" },
  { label: "Contact", href: "/contact/" },
  { label: "Enquiry", href: "/enquiry/" },
];

// `makhana3d` shows the floating 3D makhana layer on that slide only.
export const heroSlides = [
  {
    title: "Premium Makhana from Katihar",
    text: "Hand-harvested lotus seeds, roasted and popped fresh on our own farm.",
    image: `${IMG}/banner-makhana.png`,
    cta: { label: "View Makhana", href: "/makhana/" },
    makhana3d: true,
  },
  {
    title: "Pure Turmeric, High Curcumin",
    text: "Farm-fresh turmeric powder and Kasturi Haldi from Bihar.",
    image: `${IMG}/banner-turmeric.png`,
    cta: { label: "View Turmeric", href: "/haldi/" },
    makhana3d: false,
  },
  {
    title: "Kasturi Haldi, Wild Turmeric",
    text: "Aromatic wild turmeric for radiant, natural skin. Pure, farm-grown and free from added colour.",
    image: `${IMG}/banner-kasturi-haldi.png`,
    cta: { label: "View Kasturi Haldi", href: "/products/kasturi-turmeric-powder/" },
    makhana3d: false,
    position: "78% center", // keeps the pouch in view when a narrow screen crops the sides
  },
];

export type Faq = { q: string; a: string };
// `detail` (paragraphs) and `faqs` fill the product's own page at /products/<slug>/.
export type Product = { name: string; desc?: string; image: string; detail?: string[]; faqs?: Faq[] };

export const featuredProducts: Product[] = [
  { name: "White Phool Makhana", desc: "Lotus seeds sourced from India with their original flavour, preserved with a salt compound.", image: `${IMG}/product-phool-makhana.png` },
  { name: "Kasturi Haldi", desc: "Aromatic wild turmeric, used as a cosmetic herb for centuries.", image: `${IMG}/product-kasturi-haldi.png` },
  { name: "White Fresh Fox Nuts", desc: "A premium product grown with traditional farming methods for an authentic taste.", image: `${IMG}/product-fox-nuts.png` },
  { name: "Original Turmeric Powder", desc: "Fresh, pure, bright-yellow natural turmeric from our own farm.", image: `${IMG}/product-turmeric-powder.png` },
];

export const makhanaProducts: Product[] = [
  {
    name: "Raw Fox Nuts",
    image: `${IMG}/makhana-raw-fox-nuts.png`,
    detail: [
      "Raw Fox Nuts are a popular snack originating from India. These nuts are fresh and have an original flavor that leaves a delightful taste in your mouth. Raw Fox Nuts are cultivated commonly and have a shelf life of 6-12 months. They are preserved using salt, which adds to their flavor and increases their longevity.",
      "These nuts are perfect for those who want to indulge in a healthy snack that is both tasty and nutritious. Raw Fox Nuts are also a great source of protein and fiber, making them an excellent addition to your diet. Whether you're at home, work, or on-the-go, these nuts are the perfect snack to keep you going throughout the day.",
    ],
    faqs: [
      { q: "What are Raw Fox Nuts?", a: "Raw Fox Nuts are a type of nut that originates from India. They are fresh and have an original flavor." },
      { q: "What is the shelf life of Raw Fox Nuts?", a: "Raw Fox Nuts have a shelf life of 6-12 months." },
      { q: "How are Raw Fox Nuts preserved?", a: "Raw Fox Nuts are preserved using salt, which adds to their flavor and increases their longevity." },
      { q: "Are Raw Fox Nuts healthy?", a: "Yes, Raw Fox Nuts are a great source of protein and fiber, making them an excellent addition to your diet." },
      { q: "Who can enjoy Raw Fox Nuts?", a: "Raw Fox Nuts are perfect for anyone who wants to indulge in a healthy snack that is both tasty and nutritious. They are great for those who are at home, work, or on-the-go." },
    ],
  },
  {
    name: "Loose Makhana",
    image: `${IMG}/makhana-loose.png`,
    detail: [
      "Introducing Loose Makhana, a high-quality snack that originated from India. These fresh, common-cultivated lotus seeds are preserved with salt, giving them an original flavor that will satisfy your taste buds. With a shelf life of 6-12 months, you can enjoy this snack for a longer period.",
      "This product is perfect for those who are health-conscious as it is low in calories and high in protein. You can eat it as a snack or use it as an ingredient in your favorite dishes.",
    ],
    faqs: [
      { q: "What is Loose Makhana made of?", a: "Loose Makhana is made of lotus seeds that are common-cultivated in India." },
      { q: "What is the flavor of Loose Makhana?", a: "Loose Makhana has an original flavor that is preserved with salt." },
      { q: "How long is the shelf life of Loose Makhana?", a: "The shelf life of Loose Makhana is 6-12 months." },
      { q: "Is Loose Makhana a healthy snack?", a: "Yes, Loose Makhana is a healthy snack as it is low in calories and high in protein." },
      { q: "How can I consume Loose Makhana?", a: "You can eat Loose Makhana as a snack or use it as an ingredient in your favorite dishes." },
    ],
  },
  {
    name: "White Phool Makhana",
    image: `${IMG}/makhana-white-phool.png`,
    detail: [
      "White Phool Makhana is a delicious and nutritious snack that is perfect for any time of day. These fresh and original-flavored lotus seeds are sourced from India and are carefully preserved with a salt compound, ensuring a shelf life of 6 to 12 months.",
      "The cultivation type is common, meaning that these lotus seeds are grown using traditional farming methods. They are a great source of protein, fiber, and antioxidants, making them a healthy snack option. You can enjoy them on their own or use them in recipes to add a crunchy texture.",
    ],
    faqs: [
      { q: "What are the benefits of eating White Phool Makhana?", a: "White Phool Makhana is a great source of protein, fiber, and antioxidants. They are also low in calories and fat, making them a healthy snack option." },
      { q: "How should I store White Phool Makhana?", a: "Store them in an airtight container in a cool and dry place to ensure maximum freshness." },
      { q: "Can I use White Phool Makhana in recipes?", a: "Yes, White Phool Makhana can be used in recipes to add a crunchy texture. They are a great addition to salads, curries, and desserts." },
      { q: "Are White Phool Makhana suitable for a vegan diet?", a: "Yes, White Phool Makhana is suitable for a vegan diet as they are a plant-based snack." },
      { q: "What is the origin of White Phool Makhana?", a: "White Phool Makhana is sourced from India, where they are grown using traditional farming methods." },
    ],
  },
  {
    name: "White Fresh Fox Nuts",
    image: `${IMG}/makhana-white-fresh-fox-nuts.png`,
    detail: [
      "Introducing White Fresh Fox Nuts, a premium quality product that is cultivated through common farming methods to ensure its authentic taste. These nuts have a distinct original flavor that will tantalize your taste buds with every bite. The nuts are preserved with the right amount of salt to maintain their freshness for up to 6-12 months.",
      "Freshly packed, these nuts are a perfect snack for those who like to munch on healthy options. Sourced from India, these nuts are delivered fresh to your doorstep. As a distributor, manufacturer, supplier, or trader, you can now offer your customers a snack that is both healthy and delicious.",
    ],
    faqs: [
      { q: "How are these nuts cultivated?", a: "These nuts are cultivated through common farming methods." },
      { q: "What is the flavor of these nuts?", a: "These nuts have an original flavor that is distinct and delicious." },
      { q: "How long is the shelf life of these nuts?", a: "The shelf life of these nuts is 6-12 months." },
      { q: "How are these nuts preserved?", a: "These nuts are preserved with the right amount of salt to maintain their freshness." },
      { q: "Where are these nuts sourced from?", a: "These nuts are sourced from India and delivered fresh to your doorstep." },
    ],
  },
  {
    name: "Round Phool Makhana",
    image: `${IMG}/makhana-round-phool.png`,
    detail: [
      "Introducing Round Phool Makhana, a fresh and original-flavored snack that is perfect for any occasion. This product is sourced from India and has a common cultivation type, ensuring that it is available all year round. The makhana is preserved with salt, giving it a savory taste that will satisfy your cravings. With a shelf life of 6-12 months, you can enjoy this snack for a long time.",
      "The round shape of the makhana makes it easy to munch on, and the original flavor is sure to please everyone's taste buds. Whether you're watching a movie, studying, or just hanging out with friends, Round Phool Makhana is the perfect snack to munch on.",
    ],
    faqs: [
      { q: "What is the origin of Round Phool Makhana?", a: "Round Phool Makhana is sourced from India." },
      { q: "What is the shelf life of Round Phool Makhana?", a: "The shelf life of Round Phool Makhana is 6-12 months." },
      { q: "What is the flavor of Round Phool Makhana?", a: "The flavor of Round Phool Makhana is original." },
      { q: "How is Round Phool Makhana preserved?", a: "Round Phool Makhana is preserved with salt." },
      { q: "What is the cultivation type of Round Phool Makhana?", a: "The cultivation type of Round Phool Makhana is common." },
    ],
  },
  {
    name: "Makhana Flake",
    image: `${IMG}/makhana-flake.png`,
    detail: [
      "Makhana Flake is a delicious snack that is perfect for any time of the day. Made from the finest quality lotus seeds, this snack has a crispy texture and a savory taste that will leave you wanting more. The original flavor of Makhana Flake is simply irresistible, and it is sure to be a hit with everyone who tries it.",
      "The shelf life of Makhana Flake is 6 - 12 months, making it a great snack to stock up on. The preserving compound used in the snack is salt, which adds to its flavor and helps to keep it fresh. The cultivation type of the lotus seeds used in Makhana Flake is common, and they are sourced from India. The snack is made in a fresh style, ensuring that you get the best quality and taste.",
    ],
    faqs: [
      { q: "What is Makhana Flake?", a: "Makhana Flake is a snack made from lotus seeds that has a crispy texture and savory taste." },
      { q: "What is the flavor of Makhana Flake?", a: "The flavor of Makhana Flake is original." },
      { q: "What is the shelf life of Makhana Flake?", a: "The shelf life of Makhana Flake is 6 - 12 months." },
      { q: "What is the preserving compound used in Makhana Flake?", a: "The preserving compound used in Makhana Flake is salt." },
      { q: "Where are the lotus seeds used in Makhana Flake sourced from?", a: "The lotus seeds used in Makhana Flake are sourced from India." },
    ],
  },
];

export const haldiProducts: Product[] = [
  {
    name: "Turmeric Powder",
    image: `${IMG}/haldi-turmeric-powder.png`,
    detail: [
      "Limaz Turmeric Powder is made from turmeric grown on our own farm in Katihar, Bihar. The rhizomes are harvested at full maturity, cleaned, boiled, sun-dried and polished before being ground into a fine, bright-yellow powder.",
      "Nothing else goes into the pack: no artificial colour, no fillers and no added preservatives. You get the natural colour, warm aroma and earthy taste of pure haldi, ready for curries, dals, rice, pickles, haldi doodh and traditional home remedies.",
    ],
    faqs: [
      { q: "What is Limaz Turmeric Powder made from?", a: "It is made only from dried turmeric rhizomes (Curcuma longa) grown on our own farm. Nothing else is added." },
      { q: "Does it contain any added colour?", a: "No. The bright yellow colour comes naturally from the turmeric itself." },
      { q: "What can I use it for?", a: "Use it in everyday cooking such as curries, dals, rice and pickles, in haldi doodh (turmeric milk), or in traditional face packs." },
      { q: "How should I store Turmeric Powder?", a: "Keep it in an airtight container in a cool, dry place away from direct sunlight, and always use a dry spoon." },
    ],
  },
  {
    name: "Kasturi Turmeric Powder",
    image: `${IMG}/haldi-kasturi-powder.png`,
    detail: [
      "Kasturi Turmeric Powder is made from Kasturi Haldi (Curcuma aromatica), the aromatic wild turmeric that has been valued for centuries as a natural beauty herb. Our rhizomes are dried slowly, away from direct sunlight, to protect their natural fragrance and soft cream-yellow colour, and are then finely ground.",
      "Unlike kitchen turmeric, Kasturi Haldi is meant for skin care. Mix it with milk, rose water, honey or curd for a simple, natural face pack. It is pure Kasturi Haldi, with no added colour, fragrance or chemicals.",
    ],
    faqs: [
      { q: "How is Kasturi Haldi different from regular turmeric?", a: "It comes from a different plant, Curcuma aromatica. It is lighter in colour, has a distinct pleasant fragrance and is used mainly for skin care rather than cooking." },
      { q: "Can Kasturi Turmeric Powder be used in food?", a: "Kasturi Haldi is traditionally used externally, on the skin. For cooking, please use our regular Turmeric Powder." },
      { q: "How do I use it as a face pack?", a: "Mix half a teaspoon with milk, rose water, honey or curd into a smooth paste, apply for 10-15 minutes and rinse with water. Do a small patch test first if you have sensitive skin." },
      { q: "How was it dried?", a: "The rhizomes are dried slowly, shielded from direct sunlight, which helps keep their natural aroma and colour." },
      { q: "How should I store it?", a: "Keep it in an airtight container in a cool, dry place, away from moisture and sunlight." },
    ],
  },
  {
    name: "Natural Turmeric Powder",
    image: `${IMG}/haldi-organic-powder.png`,
    detail: [
      "Limaz Natural Turmeric Powder comes from turmeric grown on our own farm in Katihar, Bihar, using traditional farming practices. Every batch is harvested by hand, carefully cleaned, sun-dried and finely ground into a smooth, aromatic powder.",
      "It is pure turmeric and nothing else: no artificial colour, no fillers and no added preservatives. Its rich colour and full flavour make it ideal for daily cooking, herbal drinks like haldi doodh and golden milk, and natural home care.",
    ],
    faqs: [
      { q: "What makes this turmeric powder special?", a: "It is grown on our own farm using traditional, natural farming practices and is processed in small batches, so you know exactly where it comes from." },
      { q: "Is anything added to the powder?", a: "No. It is 100% turmeric, with no artificial colour, fillers or added preservatives." },
      { q: "How can I use Natural Turmeric Powder?", a: "Use it in curries, dals, soups, rice and pickles, stir it into warm milk for haldi doodh, or use it in home-made face packs." },
      { q: "How should I store it?", a: "Store it in an airtight container in a cool, dry place away from direct sunlight to keep its colour and aroma." },
    ],
  },
  {
    name: "Turmeric Finger",
    image: `${IMG}/haldi-turmeric-finger.png`,
    detail: [
      "Our Turmeric Fingers are the slender side rhizomes of the turmeric plant, harvested fresh from our own farm once the crop reaches full maturity. They are cleaned of soil and roots and sorted by size so you receive uniform, healthy fingers.",
      "Fresh turmeric fingers have a juicy texture and a bright, earthy flavour. Grate them into curries, make traditional haldi pickle, blend them into juices and herbal drinks, or dry and grind them at home for your own fresh haldi.",
    ],
    faqs: [
      { q: "What are turmeric fingers?", a: "Turmeric fingers are the long side branches of the turmeric rhizome. They are the part most commonly used for cooking, pickling and making powder." },
      { q: "Are these fingers fresh or dried?", a: "These are fresh turmeric fingers. If you need dried fingers for grinding or long storage, see our Dry Turmeric Finger." },
      { q: "How can I use fresh turmeric fingers?", a: "Grate them into curries and soups, make haldi pickle, blend them into juices and herbal teas, or dry and grind them at home." },
      { q: "How should I store fresh turmeric fingers?", a: "Keep them in a cool, dry and airy place, or wrapped in paper in the refrigerator, and use them within a few weeks for the best flavour." },
    ],
  },
  {
    name: "Turmeric Roots",
    image: `${IMG}/haldi-turmeric-roots.png`,
    detail: [
      "Limaz Turmeric Roots are whole turmeric rhizomes harvested straight from our own farm, with the central 'mother' rhizome and its fingers kept together. They are dug out by hand when the leaves turn yellow and the crop is fully mature, then cleaned of excess soil.",
      "Whole roots keep their freshness, aroma and natural oils for longer. They are ideal for traditional processing (boiling, drying and grinding), for making fresh pastes and pickles, and for farmers looking for healthy rhizomes to plant.",
    ],
    faqs: [
      { q: "What is the difference between turmeric roots and turmeric fingers?", a: "Turmeric roots are the whole rhizome clump, including the central mother rhizome. Fingers are the side branches separated from it." },
      { q: "Can these roots be used for planting?", a: "Yes. Healthy whole rhizomes are traditionally used as planting material. Please mention this in your enquiry so we can select suitable roots." },
      { q: "How can I use turmeric roots at home?", a: "Wash, peel and grate them into food, make fresh turmeric paste or pickle, or boil, dry and grind them into your own turmeric powder." },
      { q: "How should I store turmeric roots?", a: "Store them in a cool, dry and well-ventilated place away from direct sunlight and moisture." },
    ],
  },
  {
    name: "Dry Turmeric Finger",
    image: `${IMG}/haldi-dry-finger.png`,
    detail: [
      "Our Dry Turmeric Fingers are made the traditional way. Fresh fingers from our own farm are boiled to cure them, spread in thin layers to dry in the sun for many days, and then polished to remove the rough outer skin.",
      "The result is hard, golden fingers with a long storage life and a rich, concentrated aroma. They are the raw material of choice for spice grinders, traders and households who prefer to grind fresh turmeric powder whenever they need it.",
    ],
    faqs: [
      { q: "How are Dry Turmeric Fingers processed?", a: "Fresh fingers are cleaned, boiled (cured), sun-dried for several days and then polished. No chemicals or artificial colour are used." },
      { q: "Why buy dry fingers instead of powder?", a: "Whole dry fingers keep their aroma and colour for longer than powder, and you can grind them fresh in the quantity you need." },
      { q: "How do I make turmeric powder from them?", a: "Break the fingers into small pieces and grind them in a spice grinder or mill, then sieve for a fine, even powder." },
      { q: "How should I store Dry Turmeric Fingers?", a: "Keep them in an airtight container or sealed bag in a cool, dry place, away from moisture and pests." },
    ],
  },
];

// Shown on every product page: the farm promise and common questions, added after each product's own FAQs.
export const farmHighlights = [
  "Grown on our own farm in Katihar, Bihar",
  "100% natural, with no artificial colour or flavour",
  "Hand-harvested, cleaned and carefully graded",
  "Hygienically processed and packed",
];

export const farmFaqs: Faq[] = [
  { q: "Is this a natural farm product?", a: "Yes. Every Limaz product is grown and harvested on our own farm in Katihar, Bihar, and processed using traditional methods, with no artificial colour or flavour added." },
  { q: "Do you supply in bulk or wholesale?", a: "Yes. We supply distributors, wholesalers, traders and retailers. Send us an enquiry with the quantity you need and we will share pricing and availability." },
];

export const productSlug = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

// Every product with its own page; "Related Products" come from the same range.
export const productRanges = [
  { label: "Makhana", href: "/makhana/", products: makhanaProducts },
  { label: "Haldi", href: "/haldi/", products: haldiProducts },
];

export function findProduct(slug: string) {
  for (const range of productRanges) {
    const product = range.products.find((p) => productSlug(p.name) === slug);
    if (product) return { product, range };
  }
}

export const certifications = [
  // "kind" picks the badge artwork in TrustBand.tsx
  { kind: "organic", title: "Naturally Grown", sub: "Farm fresh harvest" },
  { kind: "fssai", title: "FSSAI Licensed", sub: "Central Licensing Authority" },
  { kind: "pure", title: "100% Pure & Natural", sub: "No chemicals, no additives" },
] as const;

export type Certification = (typeof certifications)[number];

// Certificate images are SPECIMEN previews with masked numbers (privacy): never put the real scans in public/.
// Regenerate them from the scratchpad script if details change. Keep these rows masked the same way.
const DOC = `${IMG}/docs`;

// Home page "Our Certifications". Details copied from the certificates themselves – keep in sync on renewal.
export const licenses = [
  {
    issuer: "FSSAI · Govt. of India",
    title: "Food Safety License",
    image: `${DOC}/doc-fssai.png`,
    rows: [["License no.", "1042435XXXXXXX"], ["Category", "Central License"], ["Valid until", "28 Sep 2026"]],
  },
  {
    issuer: "Katihar Municipal Corporation",
    title: "Municipal Trade License",
    image: `${DOC}/doc-municipal.png`,
    rows: [["License no.", "KMCTL70XXXXX/2025"], ["Period", "2025 – 2026"], ["Business", "Agri products, spices & foxnut"]],
  },
  {
    issuer: "Govt. of India · GST REG-06",
    title: "GST Registration",
    image: `${DOC}/doc-gst.png`,
    rows: [["GSTIN", "10XXXXXXXXXX1ZW"], ["Type", "Regular"], ["Registered", "12 Sep 2024"]],
  },
];

export const visionMission = [
  {
    title: "Our Mission",
    text: "To deliver premium-quality Makhana and Turmeric products sourced from our own farm, ensuring customer satisfaction, fostering trust, and promoting healthier living through sustainable and reliable best practices.",
    image: `${IMG}/vision-lotus-farm.png`,
  },
  {
    title: "Our Vision",
    text: "To become a globally recognized leader in the wholesale supply of Fox Nuts (Makhana) and Turmeric (Haldi), renowned for quality, integrity, and commitment to excellence while supporting sustainable agricultural practices and empowering communities.",
    image: `${IMG}/vision-farmers.png`,
  },
  {
    title: "Our Values",
    list: [
      { name: "Trust", text: "To build lasting relationships with our customers, partners, and communities by consistently delivering what we promise and honoring our commitments." },
      { name: "Transparency", text: "To conduct all our operations with honesty, clarity, and openness, ensuring confidence and accountability at every stage." },
      { name: "Innovation", text: "To continuously improve our processes, products, and practices by embracing creativity and technology, delivering greater value to our customers." },
      { name: "Integrity", text: "To uphold the highest ethical standards in every decision and action, fostering respect, fairness, and responsibility across all interactions." },
      { name: "Customer Focus", text: "To prioritize customer needs and satisfaction, creating premium-quality products and services that exceed expectations and enhance healthier living." },
    ],
    image: `${IMG}/values-balance.png`,
  },
];

export type Step = { title: string; text: string; image?: string };

export const makhanaIntro =
  "Makhana (also called Fox Nut or Euryale ferox) is a highly nutritious aquatic crop mostly grown in Bihar, Madhya Pradesh, and parts of Eastern India. Its processing is quite unique, involving traditional as well as semi-mechanized methods.";

const MAKHANA_STEP_IMG = `${IMG}/makhana-step-harvesting-photo.png`;
export const makhanaSteps: Step[] = [
  { title: "Harvesting", image: MAKHANA_STEP_IMG, text: "Makhana comes from the aquatic plant Euryale ferox, which grows naturally in ponds, wetlands, and low-lying fields filled with water. The seeds are embedded in the plant's spongy fruit and later sink to the bottom of the water body. Farmers harvest these seeds using bamboo poles or nets, carefully collecting them from the muddy pond bed. This work is labor-intensive, as the seeds are slippery and often hidden in slush. After collection, the raw seeds appear blackish in color with a hard outer shell." },
  { title: "Cleaning & Drying", image: `${IMG}/makhana-step-cleaning.png`, text: "The freshly harvested seeds are usually mixed with mud, weeds, and organic matter. To make them suitable for further processing, they are thoroughly washed several times in clean water. Once washed, the seeds are spread out on mats or clean ground for sun drying. This drying step usually lasts 2-3 days, depending on the weather. The drying reduces the moisture content of the seeds, making them harder and less prone to fungal contamination during roasting." },
  { title: "Roasting (Bhunaai)", image: `${IMG}/makhana-step-roasting.png`, text: "The dried seeds are then roasted in a heavy cast-iron pan or earthen pot at very high temperatures (around 250-300°C). During roasting, the seeds are continuously stirred to ensure uniform heating and prevent burning. The roasting step is very important because it makes the hard outer shell brittle, which helps in the next step – popping. Roasting also partially gelatinizes the starch inside the seed, which is essential for puffing into fluffy white makhana." },
  { title: "Popping (Phoolai)", image: `${IMG}/makhana-step-popping.png`, text: "After roasting, the seeds are quickly taken out and popped manually. Traditionally, this is done by striking the roasted seed with a wooden hammer or by pressing it against a hard surface. Only seeds with the right amount of starch expansion potential will pop into the soft, white, lightweight flakes we recognize as makhana. Not all roasted seeds pop – typically, only 30-40% of the raw seeds yield high-quality popped makhana, while the rest remain unpopped or break into small pieces." },
  { title: "Polishing & Grading", image: `${IMG}/makhana-step-polishing.png`, text: "The popped makhana is still covered with thin, blackish skin or husk, which needs to be removed. This is done through polishing, where the makhana is rubbed in baskets or treated in polishing machines until the husk peels off, leaving behind smooth, white kernels. Once polished, the makhana is graded based on size, fluffiness, and quality. Larger, rounder, and evenly puffed makhanas are considered premium grade, while smaller or broken pieces are sold at lower grades." },
  { title: "Packaging & Storage", image: `${IMG}/makhana-step-packaging.png`, text: "Finally, the polished and graded makhana is packed in air-tight pouches, tins, or jars to protect it from moisture and pests. Proper packaging ensures that the makhana remains crisp, light, and fresh for long periods. Nowadays, flavored makhana (spicy, salted, caramelized, etc.) is also produced using seasoning and light roasting with oil or ghee before packing. These value-added varieties have gained great popularity as healthy snacks." },
];

export const haldiSteps: Step[] = [
  { title: "Cultivation & Harvesting", image: `${IMG}/haldi-step-harvesting.png`, text: "Turmeric (Curcuma longa) is a tropical crop cultivated mainly in India. The plant takes around 7-9 months to mature. Once the leaves turn yellow and start drying, the crop is ready for harvest. Farmers carefully dig out the rhizomes (underground root-like stems) from the soil. These rhizomes are the raw turmeric that undergoes further processing." },
  { title: "Cleaning & Boiling", image: `${IMG}/haldi-step-boiling.png`, text: "The freshly harvested rhizomes are often muddy and covered with soil. They are thoroughly washed to remove dirt and roots. Next, the cleaned rhizomes are boiled (curing process) in large containers with water (sometimes mixed with lime or other natural agents). Boiling softens the rhizomes, reduces their raw odor, and helps in developing the bright yellow-orange color." },
  { title: "Drying", image: `${IMG}/haldi-step-drying.png`, text: "After boiling, the turmeric rhizomes are spread out in thin layers under direct sunlight. This drying process usually lasts 10-15 days, depending on weather conditions. Proper drying is very important because it reduces moisture content and prevents fungal growth. The rhizomes shrink, harden, and take on their characteristic golden-yellow appearance." },
  { title: "Polishing", image: `${IMG}/haldi-step-polishing.png`, text: "Once dried, turmeric rhizomes appear rough and dull. To improve their appearance, they are polished by rubbing them manually in gunny bags or using mechanical polishers. In this step, the outer rough skin is removed, and the rhizomes become smooth and shiny. Sometimes, a small quantity of turmeric powder is added during polishing to enhance the surface gloss." },
  { title: "Grinding (Powder Making)", image: `${IMG}/haldi-step-grinding.png`, text: "Polished turmeric rhizomes are either sold as whole dried fingers or ground into fine turmeric powder. For powder making, the rhizomes are first broken into small pieces, dried further to reduce moisture, and then ground in hammer mills or pulverizers. The powder is then sieved to ensure uniform fineness." },
  { title: "Packaging & Storage", image: `${IMG}/haldi-step-packaging.png`, text: "The final turmeric powder or polished fingers are packed in air-tight bags or containers to protect them from moisture, pests, and light. Proper packaging is essential to retain color, aroma, and medicinal qualities. Turmeric is then distributed for culinary use, medicinal applications, and cosmetic industries worldwide." },
];

export const kasturiIntro =
  "Processed by harvesting the rhizomes, followed by a drying process that shields them from direct sunlight, allowing them to dry slowly in the shade to preserve their natural compounds and aroma. After drying, the rhizomes are ground into a fine powder for use in cosmetics and traditional skincare rituals.";

// Kasturi Haldi page: processing steps, shown as a simple numbered list.
export const kasturiProcess: Step[] = [
  { title: "Harvesting", text: "The fresh turmeric rhizomes of Curcuma aromatica are harvested from the plant." },
  { title: "Drying", text: "The harvested tubers are then subjected to a slow and gentle drying process in the shade. - This method is crucial to retain the delicate aroma, natural compounds, and potency of the Kasturi haldi. - Direct sunlight is avoided as it can destroy some of the beneficial properties and color of the turmeric." },
  { title: "Grinding", text: "Once completely dried, the rhizomes are carefully ground into a fine powder. - This powder, known as Kasturi haldi powder, is then used for external applications on the skin." },
];

// Kasturi Haldi page: face mask recipes (icons are drawn in components/FaceMasks.tsx)
export type MaskIcon = "turmeric" | "honey" | "orange" | "aloe" | "lemon" | "yogurt" | "tomato" | "egg" | "avocado";
export type FaceMask = { title: string; with: string; tone: "orange" | "green" | "red" | "gold"; items: { icon: MaskIcon; qty: string; name: string }[] };
export const faceMasks: FaceMask[] = [
  { title: "Brightening", with: "with honey & orange", tone: "orange", items: [
    { icon: "turmeric", qty: "1 tsp", name: "Turmeric" }, { icon: "honey", qty: "1 tsp", name: "Honey" }, { icon: "orange", qty: "2 tbsp", name: "Orange juice" } ] },
  { title: "Nourishing", with: "with aloe & lemon", tone: "green", items: [
    { icon: "turmeric", qty: "1 tsp", name: "Turmeric" }, { icon: "aloe", qty: "1 tsp", name: "Aloe vera gel" }, { icon: "lemon", qty: "2 tbsp", name: "Lemon juice" } ] },
  { title: "Soothing", with: "with yogurt & tomato", tone: "red", items: [
    { icon: "turmeric", qty: "1 tsp", name: "Turmeric" }, { icon: "yogurt", qty: "2 tsp", name: "Plain yogurt" }, { icon: "tomato", qty: "2 tbsp", name: "Tomato pulp" } ] },
  { title: "Glowing", with: "with egg & avocado", tone: "gold", items: [
    { icon: "turmeric", qty: "1 tsp", name: "Turmeric" }, { icon: "egg", qty: "1", name: "Egg yolk" }, { icon: "avocado", qty: "1½ tbsp", name: "Mashed avocado" } ] },
];
export const maskSteps = ["Mix the ingredients into a smooth paste.", "Apply on a clean face and leave for 10–15 minutes.", "Rinse with lukewarm water and pat dry."];
export const maskWarning = "Patch-test on your inner arm first. Lemon and tomato can sting sensitive skin — skip them if they irritate, and avoid sun right after using citrus.";

export const kasturiTraits: Step[] = [
  { title: "Cosmetic Use", text: "Kasturi haldi is primarily used for cosmetic purposes and is considered a valuable ingredient in Ayurvedic skincare." },
  { title: "Skin Benefits", text: "The powder is known for its skin-brightening properties, ability to combat signs of aging like wrinkles, and potential to fight acne and blemishes." },
  { title: "Traditional Practices", text: "It has a long history of use in India for various skincare rituals, as a natural antiseptic, and in traditional face masks." },
  { title: "Color and Aroma", text: "The processing aims to preserve the distinct, lighter color and delicate aroma that set it apart from common turmeric." },
];

export type TeamMember = {
  slug: string; // URL: /management/<slug>/
  name: string;
  role: string;
  photo?: string; // file in public/assets/img
  qualifications?: string[];
  current?: string[]; // "Currently serving as"
  past?: string[]; // "Previously served as"
};

// Members without qualifications show "Profile details coming soon" on their page.
export const team: TeamMember[] = [
  {
    slug: "mohammed-ather-raza",
    name: "Mohammed Ather Raza",
    role: "CEO",
    photo: "team-ather-raza.png",
    qualifications: [
      "MS Industrial Chemistry from AMU, Aligarh",
      "PGD in Quality Control and ISO9000 from AIIMAS, Chennai",
      "Chartered Environmental Professional (Registered in NREP)",
      "Registered Engineer in Saudi Council of Engineers",
      "IRCA certified Lead Auditor (For: ISO9001, ISO14001 & ISO45001)",
      "GRI Certified ESG & Sustainability Reporter",
      "Served as RC/GPCA Sub-committee member for Renewable Energy",
    ],
    current: [
      "Senior Advisor for ESG & Sustainability at TASNEE/KSA",
      "Board Member – CBSE affiliated School (OOS, Daniha)",
    ],
  },
  {
    slug: "md-reyaz-alam",
    name: "Md Reyaz Alam",
    role: "Director – Operation & Supply Chain",
    photo: "team-reyaz-alam.png",
    qualifications: ["B.Sc. (Chemistry Hons.)"],
    current: ["Chairman – Our Own School, Daniha"],
    past: [
      "SAFCO (Saudi Arabia Fertilizer Corporation Limited)",
      "HADEED (Saudi Iron and Steel Limited)",
      "Ideal Group of Education",
    ],
  },
  {
    slug: "asif-aqubal",
    name: "Asif Aqubal",
    role: "Director – Legal, Governance, Risks & Compliance",
    photo: "team-asif-aqubal.png",
    qualifications: [
      "B.A. (Hons.), Patna University, Patna",
      "LL.B., Patna University, Patna",
      "PG Journalism, NOU, Patna",
    ],
    current: ["Director – Aflatun ITI, Katihar"],
  },
  {
    slug: "zeba-salim-khan",
    name: "Zeba Salim Khan",
    role: "Director – Strategy & Growth",
    photo: "team-zeba-salim-khan.png",
    qualifications: ["MS Industrial Chemistry from AMU, Aligarh", "B.Ed. from Ranchi University"],
    past: ["Lecturer and Senior Teacher at various colleges and schools in India and overseas"],
  },
];

export const documents = [
  { title: "FSSAI Food Safety License", image: `${DOC}/doc-fssai.png` },
  { title: "GST Registration", image: `${DOC}/doc-gst.png` },
  { title: "Import & Export Code (IEC)", image: `${DOC}/doc-iec.png` },
  { title: "MSME Udyam Registration", image: `${DOC}/doc-udyam.png` },
  { title: "ISO 9001:2015 Certification", image: `${DOC}/doc-iso.png` },
  { title: "Municipal Trade License", image: `${DOC}/doc-municipal.png` },
];

export const galleryCats = [
  { id: "makhana", label: "Makhana" },
  { id: "farm", label: "Farm" },
  { id: "packing", label: "Packing & export" },
  { id: "turmeric", label: "Turmeric" },
] as const;
export type GalleryCat = (typeof galleryCats)[number]["id"];
export type GalleryItem = { file: string; title: string; cat: GalleryCat; size?: "big" | "wide" | "tall" };

// Order matters: with the 4-column grid this order reproduces the gallery layout exactly.
// Photos live in public/assets/img/gallery/<file>.
export const gallery: GalleryItem[] = [
  { file: "phool-makhana.png", title: "Phool makhana, hand-graded", cat: "makhana", size: "big" },
  { file: "makhana-ponds.png", title: "Makhana ponds of Katihar", cat: "farm", size: "wide" },
  { file: "export-sacks.png", title: "Export-ready 10 kg sacks", cat: "packing", size: "tall" },
  { file: "premium-pops.png", title: "Large, premium pops", cat: "makhana" },
  { file: "plant-in-bloom.png", title: "Makhana plant in bloom", cat: "farm" },
  { file: "container-loading.png", title: "Container loading for export", cat: "packing", size: "tall" },
  { file: "seed-pod.png", title: "The seed pod where makhana begins", cat: "farm" },
  { file: "retail-pack.png", title: "Limaz Makhana retail pack", cat: "makhana" },
  { file: "warehouse-stock.png", title: "Stock at our warehouse", cat: "packing", size: "wide" },
  { file: "uniform-makhana.png", title: "Clean, uniform makhana", cat: "makhana" },
  { file: "turmeric-harvest.png", title: "Fresh turmeric harvest", cat: "turmeric" },
  { file: "turmeric-powder-pack.png", title: "Limaz Turmeric Powder", cat: "turmeric", size: "tall" },
  { file: "loaded-container.png", title: "A fully loaded container", cat: "packing" },
  { file: "ready-to-snack.png", title: "Ready to snack", cat: "makhana" },
  { file: "ground-turmeric.png", title: "Ground turmeric", cat: "turmeric" },
  { file: "labelled-sacks.png", title: "Labelled sacks, ready to ship", cat: "packing" },
  { file: "harvest-day.png", title: "Harvest day at the farm", cat: "farm", size: "wide" },
  { file: "pack-nutrition.png", title: "Pack back with nutrition facts", cat: "makhana" },
  { file: "haldi-powder.png", title: "Pure haldi powder", cat: "turmeric" },
  // extra photos: fill rows 8–9 of the grid exactly (big + wide + two singles)
  { file: "leaf-to-seed.png", title: "From lotus leaf to seed", cat: "farm", size: "big" },
  { file: "makhana-range.png", title: "Our makhana range", cat: "makhana", size: "wide" },
  { file: "graded-fox-nuts.png", title: "Graded fox nuts", cat: "makhana" },
  { file: "light-and-crunchy.png", title: "Light and crunchy", cat: "makhana" },
];

const MARKETING_ADDRESS = "Gate No. 2, D. S. College Road, Katihar, Bihar 854105";

export const offices = [
  {
    kind: "factory",
    eyebrow: "Factory",
    title: "Production Office",
    address: "Daniha, PO & PS Azam Nagar, Dist. Katihar, Bihar 855113",
    hours: "9 AM – 9 PM daily",
    email: "info@limaz.in",
    phone: "+918294935694",
    phoneDisplay: "+91 82949 35694",
    directions: "https://www.google.com/maps/dir/?api=1&destination=25.52393,87.826858", // the Limaz Enterprises map pin
  },
  {
    kind: "sales",
    eyebrow: "Sales & Enquiries",
    title: "Marketing Office",
    address: MARKETING_ADDRESS,
    hours: "9 AM – 9 PM daily",
    email: "info@limaz.in",
    phone: "+919113364350",
    phoneDisplay: "+91 91133 64350",
    directions: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(MARKETING_ADDRESS)}`,
  },
] as const;

export const mapEmbed =
  "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d6844.574282997924!2d87.826858!3d25.523930000000004!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39fab7f1f85fa8d9%3A0x646c62322f68cd24!2sLimaz%20Enterprises!5e1!3m2!1sen!2sin!4v1795270352987!5m2!1sen!2sin";
// Opens the Limaz Enterprises listing itself (cid = the place id inside mapEmbed, in decimal).
export const mapLink = "https://maps.google.com/?cid=7236266668960828708";
export const mapCard = { name: "Limaz Enterprises", address: "Azam Nagar, Vill. Dahnia, Katihar, Bihar 855113" };

// Where the enquiry form posts. On Plesk hosting, public/send-enquiry.php
// handles it. On Vercel, set NEXT_PUBLIC_FORM_ENDPOINT to a form service URL.
export const formEndpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT || "/send-enquiry.php";
