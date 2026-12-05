import { SalonService } from '../models/content.model';

/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  SERVICES  (same order as the salon signboard)
 *  Add, remove or reorder services here. To show a price, set `price`
 *  (e.g. price: 'From ₹1,500'). Without a price the card shows "Price on enquiry".
 *  Images live in src/assets/media/services/ — replace a file with the same
 *  name, or change the `image` path below.
 * ─────────────────────────────────────────────────────────────────────────────
 */
export const SERVICES: SalonService[] = [
  {
    id: 'laser-treatment',
    name: 'Laser Treatment',
    summary: 'Advanced laser care for smoother, clearer-looking skin — planned after a personal consultation.',
    description:
      'Laser treatments can help with concerns such as unwanted hair and uneven-looking skin. Every treatment begins with a consultation so we can understand your skin and recommend whether laser is right for you, how many sessions may be needed and how to care for your skin afterwards.',
    highlights: ['Personal skin consultation', 'Laser hair reduction', 'Skin-focused laser care', 'Aftercare guidance'],
    image: 'assets/media/services/laser-treatment.webp',
    imageAlt: 'Client lying back during a professional face and skin treatment',
    featured: true,
  },
  {
    id: 'body-contouring',
    name: 'Body Contouring & Slimming',
    summary: 'Non-surgical body contouring and slimming sessions tailored to your goals.',
    description:
      'Tell us about the areas you would like to work on and we will suggest a contouring and slimming plan that suits you, along with simple lifestyle tips to support your results.',
    highlights: ['Goal-based consultation', 'Non-surgical sessions', 'Targeted body areas', 'Progress check-ins'],
    image: 'assets/media/services/body-contouring.webp',
    imageAlt: 'Slim, toned waistline – body contouring and slimming',
    featured: false,
  },
  {
    id: 'skin-treatments',
    name: 'Skin Treatments',
    summary: 'Facials and skin treatments for a fresh, healthy and glowing complexion.',
    description:
      'From deep-cleansing facials to glow and hydration treatments, we assess your skin and recommend care for concerns like dullness, uneven tone, tanning and dryness — so your skin looks and feels its best. We also care for dark circles, pigmentation, blackheads and wrinkles around the eyes, nose, lips and neck.',
    highlights: [
      'Skin assessment',
      'Facials & clean-ups',
      'Glow & hydration care',
      'De-tan & brightening',
      'Herbal, fruit, gold, diamond & wine facials',
      'Charcoal, beer & Vitamin C facials',
      'Skin whitening & anti-ageing facials',
      'Hydra, Korean, glass-skin & OxyGeneo facials',
      'Neck, hand, leg & full body facials',
      'Dark circle & under-eye pigmentation care',
      'Under-eye & nose wrinkle care',
      'Blackhead & whitehead removal',
      'Lip dead-skin removal & hydration',
      'Dark neck & neck pigmentation care',
      'Acne treatment & skin tightening mask',
      'Warts removal',
    ],
    image: 'assets/media/services/skin-treatments.webp',
    imageAlt: 'Woman in a spa robe applying face cream after a facial',
    featured: true,
  },
  {
    id: 'bleach-detan',
    name: 'Bleach, De-Tan & Polishing',
    summary: 'Golden, diamond, oxy and herbal bleach, de-tan and full body polishing for brighter-looking skin.',
    description:
      'Remove tan and brighten dull-looking skin with our bleach and de-tan treatments for face, neck, hands, legs and full body, or treat yourself to a full body polishing session.',
    highlights: [
      'Golden & silver bleach',
      'Oxy, herbal & diamond bleach',
      'Face, neck, hand & full body bleach',
      'De-tan for face, neck, hands & legs',
      'Full body polishing',
    ],
    image: 'assets/media/services/bleach-detan.webp',
    imageAlt: 'Woman holding a skincare serum dropper',
    featured: false,
  },
  {
    id: 'threading-waxing',
    name: 'Threading & Waxing',
    summary: 'Eyebrow and face threading, plus bead, Rica, honey and liposoluble waxing for smooth skin.',
    description:
      'Neat brows and smooth skin with gentle threading and waxing. We choose the wax that suits your skin and the area — from upper lip and face to underarms, arms, legs, bikini and full body.',
    highlights: [
      'Eyebrow & upper lip threading',
      'Chin & full face threading',
      'Eyebrow massage',
      'Bead & Rica wax',
      'Honey & liposoluble wax',
      'Face, hand, leg & underarm waxing',
      'Bikini & full body waxing',
    ],
    image: 'assets/media/services/threading-waxing.webp',
    imageAlt: 'Woman with smooth, glowing skin touching her face',
    featured: false,
  },
  {
    id: 'hair-treatments',
    name: 'Hair Treatments',
    summary: 'Hair fall & hair loss treatment and scalp care for healthier, fuller-looking hair.',
    description:
      'Worried about hair fall, thinning or a dry, itchy scalp? We assess your hair and scalp and recommend a hair loss and scalp treatment plan that suits you. We also offer dandruff and split-end care, rebonding, straightening, smoothening, hair botox and nanoplastia.',
    highlights: [
      'Hair fall & hair loss treatment',
      'Scalp care',
      'Hair growth treatment',
      'Dandruff treatment',
      'Split-end & hair repair treatment',
      'Hair protein mask',
      'Rebonding & straightening',
      'Hair smoothening',
      'Hair botox & nanoplastia',
      'Lice & nits treatment',
    ],
    image: 'assets/media/services/hair-treatments.webp',
    imageAlt: 'Close-up of thinning hair on the crown – hair loss treatment',
    featured: true,
  },
  {
    id: 'haircuts-styling',
    name: 'Haircuts, Colour & Styling',
    summary: 'Trendy haircuts for kids and women, hair colour and highlights, blow dry, setting and extensions.',
    description:
      'From a quick trim to a complete new look — we suggest a cut and colour that suits your face shape and hair type, then finish with a blow dry or styling.',
    highlights: [
      'Kids cuts – mushroom, Dora, bob, boy cut',
      'Layer, U, V & step cuts',
      'Butterfly, feather & wolf cuts',
      'Korean cut, fringe & face framing',
      'Root touch-up & global colour',
      'Highlights',
      'Blow dry & hair setting',
      'Hair extensions',
    ],
    image: 'assets/media/services/haircuts-styling.webp',
    imageAlt: 'Bride with braided hairstyle decorated with flowers',
    featured: false,
  },
  {
    id: 'spa-massage',
    name: 'Spa & Head Massage',
    summary: 'Relaxing hair spa, face, hand and full body spa, and hot oil head massage.',
    description:
      'Unwind and refresh with a hair spa for soft, nourished hair, a relaxing face, hand or full body spa, or a soothing head massage.',
    highlights: [
      'Hair spa with scalp treatment',
      'Hair spa without scalp treatment',
      'Face & hand spa',
      'Full body spa',
      'Hot oil head massage',
      'Normal head massage',
    ],
    image: 'assets/media/services/spa-massage.webp',
    imageAlt: 'Spa stones, towels and flowers set for a spa treatment',
    featured: false,
  },
  {
    id: 'botox-fillers',
    name: 'Botox & Fillers',
    summary: 'Aesthetic injectables for a refreshed, natural look — only after a detailed consultation.',
    description:
      'Botox and dermal fillers can soften the look of lines and restore volume for a refreshed appearance. We discuss your goals, suitability, the procedure and aftercare in detail before any treatment is planned.',
    highlights: ['Detailed consultation', 'Natural-looking approach', 'Line softening', 'Volume & contour care'],
    image: 'assets/media/services/botox-fillers.webp',
    imageAlt: 'Woman with smooth, glowing skin applying a serum',
    featured: false,
  },
  {
    id: 'microblading',
    name: 'Microblading',
    summary: 'Semi-permanent, natural-looking brows shaped to suit your face.',
    description:
      'Microblading creates fine, hair-like strokes for fuller, defined brows that save you time every day. We map the brow shape to your face and choose a shade that matches your natural colouring.',
    highlights: ['Brow shape mapping', 'Natural hair-like strokes', 'Shade matching', 'Touch-up sessions'],
    image: 'assets/media/services/microblading.webp',
    imageAlt: 'Close-up of full, well-defined eyebrows',
    featured: true,
  },
  {
    id: 'tattoo',
    name: 'Tattoo',
    summary: 'Custom tattoo designs — from fine-line minimal art to meaningful statement pieces.',
    description:
      'Bring your idea or choose from our designs. We help you finalise the size, placement and style, and guide you on aftercare so your tattoo heals beautifully.',
    highlights: ['Custom designs', 'Fine-line & minimal tattoos', 'Name & symbol tattoos', 'Aftercare guidance'],
    image: 'assets/media/services/tattoo.webp',
    imageAlt: 'Tattoo artist tattooing fine script lettering on an arm',
    featured: false,
  },
  {
    id: 'manicure-pedicure',
    name: 'Manicure, Pedicure & Nail Art',
    summary: 'Manicure, pedicure and cracked heel care for soft hands and feet, with complimentary nail art.',
    description:
      'Clean, shaped nails and soft, cared-for hands and feet. Our manicure and pedicure sessions include cracked skin and cracked heel care, finished with nail art at no extra cost.',
    highlights: [
      'Manicure',
      'Pedicure',
      'Cracked skin care – hands',
      'Cracked heel care – feet',
      'Nail art (complimentary)',
    ],
    image: 'assets/media/services/manicure-pedicure.webp',
    imageAlt: 'Nail technician in pink gloves painting nails',
    featured: false,
  },
  {
    id: 'mehndi',
    name: 'Mehndi & Ear Piercing',
    summary: 'Bridal and party mehndi designs, and safe, hygienic ear piercing.',
    description:
      'Beautiful mehndi designs for weddings, festivals and parties, from simple patterns to full bridal mehndi. We also offer clean, hygienic ear piercing.',
    highlights: [
      'Bridal mehndi',
      'Party & festival mehndi',
      'Simple & modern designs',
      'Ear piercing',
    ],
    image: 'assets/media/services/mehndi.webp',
    imageAlt: 'Artist applying intricate henna mehndi design on a hand and arm',
    featured: false,
  },
  {
    id: 'all-makeups',
    name: 'All Makeups',
    summary: 'Bridal, reception, party and HD makeup — a flawless look for every occasion.',
    description:
      'Your look should feel like you — only more radiant. From complete bridal makeup to engagement, reception and party looks, we design your makeup around your skin, outfit, jewellery and the occasion, with matching hairstyling and saree draping on request.',
    highlights: [
      'Bridal & reception makeup',
      'Engagement & party makeup',
      'HD makeup',
      'Hairstyling & draping',
      'Normal makeup',
      'Glass-skin makeup',
      'Waterproof makeup',
      'Hindu, Muslim & Christian bridal hairdo',
      'Saree pre-pleating',
    ],
    image: 'assets/media/services/all-makeups.webp',
    imageAlt: 'Makeup artist applying lipstick to a client with glam eye makeup',
    featured: true,
  },
];

export function findService(id: string | null | undefined): SalonService | undefined {
  return id ? SERVICES.find((s) => s.id === id) : undefined;
}
