// The first view is the card and detail-page lead. The remaining views show the service or a relevant result.
const servicePhotos = {
  'bridal-makeup-baraat': ['makeup-baraat', 'makeup-gallery-baraat-veil', 'makeup-gallery-baraat-drape'],
  'bridal-makeup-walima': ['makeup-walima', 'photo-12', 'photo-06'],
  'nikah-engagement-makeup': ['makeup-nikah', 'makeup-gallery-nikah-veil', 'makeup-soft-glam'],
  'mehndi-makeup': ['makeup-mehndi', 'makeup-gallery-mehndi-curls', 'makeup-gallery-mehndi-floral-bun'],
  'party-makeup': ['makeup-party', 'makeup-gallery-party-waves'],
  'signature-soft-glam': ['makeup-soft-glam', 'makeup-gallery-soft-glam-rose'],
  'hair-cut-regular': ['hair-cut', 'hair-result'],
  'hair-cut-signature': ['hair-result', 'hair-cut', 'hair-styling'],
  'blow-dry': ['hair-styling', 'hair-result', 'photo-33'],
  'hair-setting': ['photo-34', 'photo-31', 'photo-32'],
  'hair-dye-global': ['hair-result', 'hair-treatment'],
  'balayage-ombre': ['photo-33', 'photo-31', 'hair-result'],
  'foil-streaking': ['hair-colour', 'photo-33', 'hair-result'],
  'cap-streaking': ['hair-cap', 'photo-33'],
  'baby-lights': ['hair-colour', 'hair-result'],
  'hair-chunks': ['hair-chunks', 'hair-colour'],
  'hair-keratin': ['keratin-treatment', 'hair-smoothing'],
  'hair-botox': ['hair-treatment', 'hair-result', 'hair-smoothing'],
  'hair-spa': ['hair-spa-steam', 'hair-treatment'],
  'protein-hair-facial': ['protein-hair-facial', 'hair-styling'],
  'hair-oiling': ['scalp-care', 'hair-treatment'],
  'hair-straightening': ['hair-smoothing', 'keratin-treatment'],
  'hair-extensions': ['photo-31', 'photo-35'],
  'egyptian-gold-facial': ['gold-facial', 'facial-steam', 'facial-mask'],
  'omega-3-facial': ['omega-facial', 'facial-mask'],
  'whitening-signature-facial': ['signature-facial', 'facial-steam'],
  'organic-glow-facial': ['organic-facial', 'facial-mask'],
  'deep-cleansing-facial': ['facial-steam', 'facial-mask'],
  'fruity-whitening-facial': ['fruity-facial', 'facial-steam', 'facial-mask'],
  'face-polish': ['face-polish', 'facial-mask'],
  'hydra-facial-7': ['hydra-facial', 'facial-mask'],
  'hydra-facial-14': ['hydra-facial', 'facial-steam', 'facial-mask'],
  'dermabrasion': ['skin-polish', 'facial-mask'],
  'relaxing-massage': ['spa-massage', 'spa-kit'],
  'deep-tissue-massage': ['deep-massage', 'spa-massage'],
  'hot-stone-massage': ['spa-kit', 'spa-massage'],
  'full-body-ubtan': ['ubtan', 'body-scrub'],
  'body-polish': ['body-scrub', 'spa-massage'],
  'full-body-spa': ['spa-massage', 'body-scrub', 'spa-kit'],
  'waxing': ['waxing', 'body-scrub'],
  'threading': ['threading', 'facial-mask'],
  'manicure': ['photo-22', 'photo-27', 'photo-25'],
  'pedicure': ['pedicure', 'photo-18'],
  'whitening-mani-pedi': ['pedicure', 'photo-22', 'photo-27'],
  'nail-colour': ['photo-27', 'photo-25', 'photo-22'],
  'nail-art': ['photo-23', 'photo-21', 'photo-26'],
  'synthetic-nails': ['photo-20', 'photo-24', 'photo-26'],
  'classic-eyelash': ['lash-extensions', 'lash-extension-finish'],
  'eyelash-lifting': ['lash-lift', 'lash-lift-finish'],
  'regular-mehndi': ['simple-mehndi', 'mehndi'],
  'bridal-mehndi': ['bridal-henna', 'mehndi', 'makeup-mehndi']
};

const collectionPhotos = {
  'bridal-makeup': 'makeup-baraat',
  'party-makeup': 'makeup-party',
  'hair-style': 'tile-hair-cut',
  'hair-dye': 'tile-hair-colour',
  'hair-care': 'tile-hair-treatment',
  'signature-facial': 'tile-gold-facial',
  'regular-facials': 'facial-mask',
  'hydra-facial': 'hydra-facial',
  'massage': 'spa-massage',
  'body-spa': 'spa-kit',
  'wax-threading': 'waxing',
  'manicure': 'photo-22',
  'pedicure': 'pedicure',
  'nails': 'photo-23',
  'eyelash': 'tile-lash-extensions',
  'mehndi': 'mehndi'
};

const serviceArtwork = Object.fromEntries(Object.entries({
  'hair-cut': 'Stylist trimming layered hair',
  'hair-colour': 'Stylist applying colour to a section of hair',
  'hair-cap': 'Hair highlights applied through a cap',
  'hair-chunks': 'Dark hair with broad caramel and burgundy highlights',
  'hair-smoothing': 'Stylist smoothing a section of dark hair',
  'keratin-treatment': 'Stylist working keratin treatment through wet hair at the wash basin',
  'hair-treatment': 'Stylist rinsing a client’s hair at a wash station',
  'hair-spa-steam': 'Client under a hood during a steam hair treatment',
  'protein-hair-facial': 'Stylist brushing a conditioning mask onto a section of hair',
  'scalp-care': 'Client receiving a scalp massage at a salon',
  'facial-steam': 'Client relaxing beside a facial steamer',
  'gold-facial': 'Woman wearing a gold cosmetic face mask',
  'omega-facial': 'Facial serum being applied with a dropper',
  'signature-facial': 'Aesthetician spreading a cooling facial mask with a spatula',
  'organic-facial': 'Botanical cream being brushed onto a client’s face',
  'fruity-facial': 'Facial treatment with a mask and tomato slices',
  'face-polish': 'Aesthetician massaging a client’s face',
  'hydra-facial': 'Hydrating facial with a cosmetic handpiece',
  'skin-polish': 'Facial resurfacing treatment with a cosmetic handpiece',
  'spa-massage': 'Therapist massaging a client’s shoulders',
  'deep-massage': 'Focused deep-pressure massage of the upper back',
  'body-scrub': 'Exfoliating salts in a wooden bowl beside a spa towel',
  'ubtan': 'Brush applying a pale paste to the back of a hand',
  'waxing': 'Salon technician applying wax to a client’s leg',
  'threading': 'Stylist shaping an eyebrow with cotton thread',
  'lash-extensions': 'Lash artist placing individual extensions',
  'lash-extension-finish': 'Close-up of a blue eye with long curled lashes',
  'lash-lift': 'Natural lashes arranged on a silicone lift shield',
  'lash-lift-finish': 'Side-by-side lash lift comparison showing natural eyelashes',
  'mehndi': 'Traditional henna designs on both hands',
  'simple-mehndi': 'Henna artist drawing a floral design on the back of one hand',
  'bridal-henna': 'Detailed bridal henna across the hands and wrists',
  'pedicure': 'Nail technician working on a client’s toenails',
  'group-voucher': 'Three friends enjoying a salon visit together'
}).map(([key, alt]) => [key, {
  alt, small: 'images/web/service-'+key+'-320.webp',
  medium: 'images/web/service-'+key+'-720.webp', full: 'images/web/service-'+key+'-960.webp'
}]));

for (const key of ['hair-cut', 'hair-colour', 'hair-treatment', 'gold-facial', 'lash-extensions']) {
  serviceArtwork['tile-'+key] = {
    alt: serviceArtwork[key].alt,
    medium: 'images/web/collection-'+key+'-720.webp'
  };
}

Object.assign(serviceArtwork, Object.fromEntries(Object.entries({
  'makeup-baraat': ['baraat', 'Baraat bridal makeup with a crimson dupatta and gold jewelry'],
  'makeup-walima': ['walima', 'Soft Walima makeup with jasmine and a champagne veil'],
  'makeup-nikah': ['nikah', 'Nikah makeup with gold jewelry and an ivory veil'],
  'makeup-party': ['party', 'Bronze party makeup with long chestnut waves'],
  'makeup-soft-glam': ['soft-glam', 'Soft glam makeup with rose blush, neutral lips and a low bun'],
  'makeup-mehndi': ['mehndi', 'Mehndi makeup with emerald bridal dress and henna-decorated hands']
}).map(([key, [art, alt]]) => [key, {
  alt, small: 'images/web/makeup-card-'+art+'-300.webp',
  medium: 'images/web/makeup-card-'+art+'-600.webp', full: 'images/web/makeup-card-'+art+'-900.webp'
}])));

// Supporting makeup portraits are composed for the fixed 4:5 detail gallery.
for (const [name, alt] of Object.entries({
  'baraat-veil': 'Baraat bride looking down beneath a red veil and gold headpiece',
  'baraat-drape': 'Baraat bride in red and gold holding a burgundy drape',
  'nikah-veil': 'Nikah makeup with an ivory dupatta, gold headpiece and soft brown curls',
  'mehndi-curls': 'Mehndi makeup with chestnut curls, an emerald outfit and colorful jewelry',
  'mehndi-floral-bun': 'Mehndi chignon with yellow flowers and delicate white blossoms',
  'party-waves': 'Party makeup with defined eyes and dark loose waves',
  'soft-glam-rose': 'Rose blush and neutral lips with a sleek bun and crystal earrings'
})) {
  const key = 'makeup-gallery-' + name;
  const file = 'images/web/' + key;
  serviceArtwork[key] = {
    alt, small: file + '-240.webp', medium: file + '-560.webp', full: file + '-960.webp'
  };
}

Object.assign(serviceArtwork, Object.fromEntries(Object.entries({
  'hair-result': ['category-hair-360', 'Long, smooth brunette hair seen from the back', 'category-hair-960'],
  'hair-styling': ['featured-hair', 'Stylist drying a client’s dark hair'],
  'facial-mask': ['category-skin-360', 'Facial mask brushed onto a client’s cheek', 'category-skin-960'],
  'salon-facial': ['skin-preview', 'Client reclining during a salon facial'],
  'deal-mithai': ['deal-mithai', 'Beautician brushing a white facial mask onto a reclining client'],
  'deal-hydra-14': ['deal-hydra-14', 'Client receiving a Hydra Facial beside the treatment monitor'],
  'deal-hydra-7': ['deal-hydra-7', 'Front view of a client receiving a Hydra Facial with a blue-tipped handpiece'],
  'deal-student': ['deal-student', 'Stylist blow-drying and setting a client’s long hair'],
  'voucher-glow-saver': ['voucher-glow-saver', 'Beautician brushing a botanical facial mask onto a reclining client'],
  'spa-kit': ['category-body-spa-720', 'Basalt massage stones and white spa towels'],
  'voucher-gift': ['category-vouchers-360', 'Salon gift voucher and burgundy envelope']
}).map(([key, [file, alt, full = file]]) => [key, {
  alt, small: 'images/web/'+file+'.webp', medium: 'images/web/'+file+'.webp', full: 'images/web/'+full+'.webp'
}])));

const galleryPhotos = [
  {
    "collection": "salon",
    "title": "Reception",
    "alt": "Glow & Grace beauty reception",
    "small": "images/web-gallery/photo-28-320.webp",
    "medium": "images/web-gallery/photo-28-640.webp",
    "full": "images/web-gallery/photo-28-full.webp"
  },
  {
    "collection": "salon",
    "title": "Makeup studio",
    "alt": "Glow & Grace makeup studio",
    "small": "images/web-gallery/photo-01-320.webp",
    "medium": "images/web-gallery/photo-01-640.webp",
    "full": "images/web-gallery/photo-01-full.webp"
  },
  {
    "collection": "salon",
    "title": "Hair stations",
    "alt": "Modern salon shampoo stations for hair services",
    "small": "images/web-gallery/photo-30-320.webp",
    "medium": "images/web-gallery/photo-30-640.webp",
    "full": "images/web-gallery/photo-30-full.webp",
    "anchor": "hair-stations"
  },
  {
    "collection": "salon",
    "title": "Facial and skincare room",
    "alt": "Glow & Grace facial and skincare treatment room",
    "small": "images/web-gallery/photo-29-320.webp",
    "medium": "images/web-gallery/photo-29-640.webp",
    "full": "images/web-gallery/photo-29-full.webp"
  },
  {
    "collection": "salon",
    "title": "Pedicure lounge",
    "alt": "Bright modern spa pedicure lounge",
    "small": "images/web-gallery/photo-18-320.webp",
    "medium": "images/web-gallery/photo-18-640.webp",
    "full": "images/web-gallery/photo-18-full.webp"
  },
  {
    "collection": "salon",
    "title": "Nail studio",
    "alt": "Bright symmetrical nail salon interior",
    "small": "images/web-gallery/photo-19-320.webp",
    "medium": "images/web-gallery/photo-19-640.webp",
    "full": "images/web-gallery/photo-19-full.webp"
  },
  {
    "collection": "bridal-makeup",
    "title": "Bridal Glow",
    "alt": "Bridal Glow and Grace portrait",
    "small": "images/web-gallery/photo-02-320.webp",
    "medium": "images/web-gallery/photo-02-640.webp",
    "full": "images/web-gallery/photo-02-full.webp"
  },
  {
    "collection": "bridal-makeup",
    "title": "Elegant Bridal Portrait",
    "alt": "Elegant Glow and Grace bridal portrait",
    "small": "images/web-gallery/photo-03-320.webp",
    "medium": "images/web-gallery/photo-03-640.webp",
    "full": "images/web-gallery/photo-03-full.webp"
  },
  {
    "collection": "bridal-makeup",
    "title": "Maroon Bridal Glam",
    "alt": "Glamorous maroon bridal portrait",
    "small": "images/web-gallery/photo-04-320.webp",
    "medium": "images/web-gallery/photo-04-640.webp",
    "full": "images/web-gallery/photo-04-full.webp"
  },
  {
    "collection": "bridal-makeup",
    "title": "Bridal Glamour",
    "alt": "Glow and Grace bridal glamour",
    "small": "images/web-gallery/photo-05-320.webp",
    "medium": "images/web-gallery/photo-05-640.webp",
    "full": "images/web-gallery/photo-05-full.webp"
  },
  {
    "collection": "bridal-makeup",
    "title": "Golden Glow Bride",
    "alt": "Golden glow bridal portrait",
    "small": "images/web-gallery/photo-06-320.webp",
    "medium": "images/web-gallery/photo-06-640.webp",
    "full": "images/web-gallery/photo-06-full.webp"
  },
  {
    "collection": "bridal-makeup",
    "title": "Golden Grace Portrait",
    "alt": "Golden Grace bridal portrait",
    "small": "images/web-gallery/photo-07-320.webp",
    "medium": "images/web-gallery/photo-07-640.webp",
    "full": "images/web-gallery/photo-07-full.webp"
  },
  {
    "collection": "bridal-makeup",
    "title": "Golden Grace Bridal",
    "alt": "Golden Grace bridal portrait",
    "small": "images/web-gallery/photo-08-320.webp",
    "medium": "images/web-gallery/photo-08-640.webp",
    "full": "images/web-gallery/photo-08-full.webp"
  },
  {
    "collection": "bridal-makeup",
    "title": "Red & Gold Bridal",
    "alt": "Opulent red and gold bridal portrait",
    "small": "images/web-gallery/photo-09-320.webp",
    "medium": "images/web-gallery/photo-09-640.webp",
    "full": "images/web-gallery/photo-09-full.webp"
  },
  {
    "collection": "bridal-makeup",
    "title": "Bridal Glamour",
    "alt": "Bridal glamour makeup look",
    "small": "images/web-gallery/photo-10-320.webp",
    "medium": "images/web-gallery/photo-10-640.webp",
    "full": "images/web-gallery/photo-10-full.webp"
  },
  {
    "collection": "bridal-makeup",
    "title": "Bridal Glam",
    "alt": "Bridal glam makeup look",
    "small": "images/web-gallery/photo-11-320.webp",
    "medium": "images/web-gallery/photo-11-640.webp",
    "full": "images/web-gallery/photo-11-full.webp"
  },
  {
    "collection": "bridal-makeup",
    "title": "Bridal Elegance",
    "alt": "Elegant bridal makeup look",
    "small": "images/web-gallery/photo-12-320.webp",
    "medium": "images/web-gallery/photo-12-640.webp",
    "full": "images/web-gallery/photo-12-full.webp"
  },
  {
    "collection": "bridal-makeup",
    "title": "Bridal Beauty",
    "alt": "Glow and Grace bridal beauty portrait",
    "small": "images/web-gallery/photo-14-320.webp",
    "medium": "images/web-gallery/photo-14-640.webp",
    "full": "images/web-gallery/photo-14-full.webp"
  },
  {
    "collection": "bridal-makeup",
    "title": "Gilded Bridal",
    "alt": "Gilded bridal makeup portrait",
    "small": "images/web-gallery/photo-15-320.webp",
    "medium": "images/web-gallery/photo-15-640.webp",
    "full": "images/web-gallery/photo-15-full.webp"
  },
  {
    "collection": "bridal-makeup",
    "title": "Emerald Bridal Glow",
    "alt": "Emerald bridal makeup look",
    "small": "images/web-gallery/photo-16-320.webp",
    "medium": "images/web-gallery/photo-16-640.webp",
    "full": "images/web-gallery/photo-16-full.webp"
  },
  {
    "collection": "bridal-makeup",
    "title": "Elegant Bridal",
    "alt": "Elegant Glow and Grace bridal makeup portrait",
    "small": "images/web-gallery/photo-17-320.webp",
    "medium": "images/web-gallery/photo-17-640.webp",
    "full": "images/web-gallery/photo-17-full.webp"
  },
  {
    "collection": "party-makeup",
    "title": "Beauty Portrait",
    "alt": "Glow and Grace beauty makeup portrait",
    "small": "images/web-gallery/photo-13-320.webp",
    "medium": "images/web-gallery/photo-13-640.webp",
    "full": "images/web-gallery/photo-13-full.webp"
  },
  {
    "collection": "hair-style",
    "title": "Bridal Cascading Curls",
    "alt": "Bridal cascading curls by Glow and Grace",
    "small": "images/web-gallery/photo-31-320.webp",
    "medium": "images/web-gallery/photo-31-640.webp",
    "full": "images/web-gallery/photo-31-full.webp"
  },
  {
    "collection": "hair-style",
    "title": "Elegant Bridal Ponytail",
    "alt": "Elegant bridal ponytail with gold embellishments",
    "small": "images/web-gallery/photo-32-320.webp",
    "medium": "images/web-gallery/photo-32-640.webp",
    "full": "images/web-gallery/photo-32-full.webp"
  },
  {
    "collection": "hair-style",
    "title": "Bridal Updo",
    "alt": "Glow and Grace bridal updo",
    "small": "images/web-gallery/photo-34-320.webp",
    "medium": "images/web-gallery/photo-34-640.webp",
    "full": "images/web-gallery/photo-34-full.webp"
  },
  {
    "collection": "hair-style",
    "title": "Floral Bubble Hairstyle",
    "alt": "Glow and Grace floral bubble hairstyle",
    "small": "images/web-gallery/photo-35-320.webp",
    "medium": "images/web-gallery/photo-35-640.webp",
    "full": "images/web-gallery/photo-35-full.webp"
  },
  {
    "collection": "hair-style",
    "title": "Golden Floral Chignon",
    "alt": "Golden floral bridal chignon",
    "small": "images/web-gallery/photo-36-320.webp",
    "medium": "images/web-gallery/photo-36-640.webp",
    "full": "images/web-gallery/photo-36-full.webp"
  },
  {
    "collection": "hair-dye",
    "title": "Glossy Highlighted Waves",
    "alt": "Glossy highlighted waves at Glow and Grace",
    "small": "images/web-gallery/photo-33-320.webp",
    "medium": "images/web-gallery/photo-33-640.webp",
    "full": "images/web-gallery/photo-33-full.webp"
  },
  {
    "collection": "nails",
    "title": "Glitter French Tips",
    "alt": "Pink glitter French tip nail art",
    "small": "images/web-gallery/photo-20-320.webp",
    "medium": "images/web-gallery/photo-20-640.webp",
    "full": "images/web-gallery/photo-20-full.webp"
  },
  {
    "collection": "nails",
    "title": "Burgundy & Gold",
    "alt": "Burgundy tip nails with gold details",
    "small": "images/web-gallery/photo-21-320.webp",
    "medium": "images/web-gallery/photo-21-640.webp",
    "full": "images/web-gallery/photo-21-full.webp"
  },
  {
    "collection": "nails",
    "title": "Soft pink manicure",
    "alt": "Soft pink almond nails with a subtle accent",
    "small": "images/web-gallery/photo-22-320.webp",
    "medium": "images/web-gallery/photo-22-640.webp",
    "full": "images/web-gallery/photo-22-full.webp"
  },
  {
    "collection": "nails",
    "title": "Heart Nail Art",
    "alt": "Pink and red heart nail art",
    "small": "images/web-gallery/photo-23-320.webp",
    "medium": "images/web-gallery/photo-23-640.webp",
    "full": "images/web-gallery/photo-23-full.webp"
  },
  {
    "collection": "nails",
    "title": "Iridescent Chrome",
    "alt": "Iridescent chrome nails with crystal accents",
    "small": "images/web-gallery/photo-24-320.webp",
    "medium": "images/web-gallery/photo-24-640.webp",
    "full": "images/web-gallery/photo-24-full.webp"
  },
  {
    "collection": "nails",
    "title": "Soft Pink Glitter",
    "alt": "Soft pink glitter nail design",
    "small": "images/web-gallery/photo-25-320.webp",
    "medium": "images/web-gallery/photo-25-640.webp",
    "full": "images/web-gallery/photo-25-full.webp"
  },
  {
    "collection": "nails",
    "title": "White & Silver Crystals",
    "alt": "White nails with silver crystal accents",
    "small": "images/web-gallery/photo-26-320.webp",
    "medium": "images/web-gallery/photo-26-640.webp",
    "full": "images/web-gallery/photo-26-full.webp"
  },
  {
    "collection": "nails",
    "title": "Pink Shimmer",
    "alt": "Pink shimmer almond nail art",
    "small": "images/web-gallery/photo-27-320.webp",
    "medium": "images/web-gallery/photo-27-640.webp",
    "full": "images/web-gallery/photo-27-full.webp"
  }
];

const galleryPhotosById = new Map(galleryPhotos.map(photo => [
  photo.medium.split('/').pop().replace('-640.webp', ''),
  photo
]));
