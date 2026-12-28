// Existing checkout IDs and confirmed prices are preserved.
export const products = [
  {
    "id": "flower-pouchy",
    "name": "Flower Pouchy",
    "category": "pouches",
    "price": 30,
    "image": "/images/campaign/p-003-product.webp",
    "description": "Blue floral fabric pouch with dark reverse, zipper and wrist loop.",
    "code": "P-003",
    "gallery": [
      "/images/campaign/p-003-product.webp",
      "/images/campaign/p-003-lifestyle.webp"
    ]
  },
  {
    "id": "monochrome-drawstring",
    "name": "Monochrome Drawstring Bag",
    "category": "bags",
    "price": 135,
    "image": "/images/monochrome-drawstring-bag.jpg",
    "description": "Graphic maze pattern with contrast base and adjustable cinch cords."
  },
  {
    "id": "olive-utility-tote",
    "name": "Olive Utility Pocket Tote",
    "category": "bags",
    "price": 165,
    "image": "/images/campaign/b-003-product.webp",
    "description": "Olive denim tote with practical front pockets and matching fabric handles.",
    "code": "B-003",
    "gallery": [
      "/images/campaign/b-003-product.webp"
    ]
  },
  {
    "id": "terra",
    "name": "Terra Mare Blue Tote",
    "category": "bags",
    "price": 245,
    "image": "/images/terra-mare-laura-hero.jpg",
    "gallery": [
      "/images/terra-mare-laura-hero.jpg",
      "/images/terra-mare-blue-tote.png"
    ],
    "description": "Denim, rope handles, and an eye for detail."
  },
  {
    "id": "valencia",
    "name": "Valencia Market Tote",
    "category": "bags",
    "price": 225,
    "image": "/images/valencia-bags.png",
    "description": "A choice of indigo, embroidered and graphic designs."
  },
  {
    "id": "military",
    "name": "Military Utility Bag",
    "category": "bags",
    "price": 150,
    "image": "/images/military-bag.jpg",
    "description": "Soft olive tones. An everyday utility silhouette."
  },
  {
    "id": "geometric",
    "name": "Geometric City Bag",
    "category": "bags",
    "price": 235,
    "image": "/images/campaign/b-002-product.webp",
    "description": "Black tote with contrasting diagonal panels in brown and cream.",
    "code": "B-002",
    "gallery": [
      "/images/campaign/b-002-product.webp",
      "/images/campaign/b-002-lifestyle.webp"
    ]
  },
  {
    "id": "charm",
    "name": "Braided Waist Charm",
    "category": "charms",
    "price": 58,
    "image": "/images/lady-charm.jpg",
    "description": "Black and white cord, worn your way."
  },
  {
    "id": "everyday",
    "name": "Everyday Bag Charm",
    "category": "charms",
    "price": 48,
    "image": "/images/people-and-charms.png",
    "description": "Braided cords and beads for your bag or belt loop."
  },
  {
    "id": "peace-heart",
    "name": "Peace Heart",
    "category": "bracelets",
    "price": 45,
    "image": "/images/campaign/br-004-product.webp",
    "description": "Multicolour cord bracelet with silver-tone heart and chain details.",
    "code": "BR-004",
    "gallery": [
      "/images/campaign/br-004-product.webp"
    ]
  },
  {
    "id": "white-halo",
    "name": "White Halo",
    "category": "bracelets",
    "price": 35,
    "image": "/images/campaign/br-007-product.webp",
    "description": "White braided bracelet with decorative silver-tone bead.",
    "code": "BR-007",
    "gallery": [
      "/images/campaign/br-007-product.webp"
    ]
  },
  {
    "id": "jade-whisper",
    "name": "Jade Whisper",
    "category": "jewelry",
    "price": 50,
    "image": "/images/jade-whisper.png",
    "description": "White braid, green beads, and a silver-tone floral charm."
  },
  {
    "id": "midnight-bloom",
    "name": "Midnight Bloom",
    "category": "bracelets",
    "price": 40,
    "image": "/images/campaign/br-008-product.webp",
    "description": "Black braided bracelet with a dark floral centerpiece.",
    "code": "BR-008",
    "gallery": [
      "/images/campaign/br-008-product.webp",
      "/images/campaign/br-008-lifestyle.webp"
    ]
  },
  {
    "id": "myriad-chain",
    "name": "Myriad Chain",
    "category": "bracelets",
    "price": 55,
    "image": "/images/campaign/br-006-product.webp",
    "description": "Braided multicolour bracelet with chain and green bead accents.",
    "code": "BR-006",
    "gallery": [
      "/images/campaign/br-006-product.webp",
      "/images/campaign/br-006-lifestyle.webp"
    ]
  },
  {
    "id": "yin-yang-heart",
    "name": "Yin & Yang Heart Pendant",
    "category": "necklaces",
    "price": 75,
    "image": "/images/campaign/n-007-lifestyle.webp",
    "gallery": [
      "/images/campaign/n-007-lifestyle.webp"
    ],
    "description": "Black-and-white knotted cord pendant necklace.",
    "code": "N-007"
  },
  {
    "id": "jade",
    "name": "Jade Ring Pendant",
    "category": "necklaces",
    "price": 125,
    "image": "/images/campaign/n-005-lifestyle.webp",
    "description": "Green ring pendant on a dark necklace cord.",
    "code": "N-005",
    "gallery": [
      "/images/campaign/n-005-lifestyle.webp"
    ]
  },
  {
    "id": "knot",
    "name": "Knot Cord Pendant",
    "category": "jewelry",
    "price": 110,
    "image": "/images/knot-cord-pendant.png",
    "description": "A sculptural knot in black and white."
  },
  {
    "id": "solar",
    "name": "Solar Braid",
    "category": "jewelry",
    "price": 95,
    "image": "/images/solar-braid.png",
    "description": "Braided color with silver details."
  },
  {
    "id": "desert",
    "name": "Desert Stripe",
    "category": "jewelry",
    "price": 105,
    "image": "/images/desert-stripe.png",
    "description": "A woven bracelet with a quietly bold stripe."
  }
];

// Only owner-selected campaign images are shown. Items without approved prices cannot be purchased.
export const campaignProducts = [
  {
    "id": "b-001",
    "name": "Mare Terra",
    "category": "bags",
    "description": "Dark denim tote with patterned fabric handles and contrasting braided trim.",
    "catalogOnly": true,
    "image": "/images/campaign/b-001-product.webp",
    "gallery": [
      "/images/campaign/b-001-product.webp"
    ],
    "code": "B-001"
  },
  {
    "id": "b-004",
    "name": "Attitude",
    "category": "bags",
    "description": "Black shoulder bag with a long strap and signature ATTITUDE patch.",
    "catalogOnly": true,
    "image": "/images/campaign/b-004-product.webp",
    "gallery": [
      "/images/campaign/b-004-product.webp"
    ],
    "code": "B-004"
  },
  {
    "id": "br-001",
    "name": "Golden Emerald",
    "category": "bracelets",
    "description": "Green-and-yellow braided bracelet with a silver-tone central detail.",
    "catalogOnly": true,
    "image": "/images/campaign/br-001-product.webp",
    "gallery": [
      "/images/campaign/br-001-product.webp",
      "/images/campaign/br-001-lifestyle.webp"
    ],
    "code": "BR-001"
  },
  {
    "id": "br-009",
    "name": "Turquoise Heritage",
    "category": "bracelets",
    "description": "Tan-and-turquoise cord bracelet with a colourful decorative bead and metal accents.",
    "catalogOnly": true,
    "image": "/images/campaign/br-009-product.webp",
    "gallery": [
      "/images/campaign/br-009-product.webp",
      "/images/campaign/br-009-lifestyle.webp"
    ],
    "code": "BR-009"
  },
  {
    "id": "ck-006",
    "name": "Midnight Heart",
    "category": "charms",
    "description": "Black knotted cord charm with a heart-shaped metal ring. 20 cm.",
    "catalogOnly": true,
    "image": "/images/campaign/ck-006-product.webp",
    "gallery": [
      "/images/campaign/ck-006-product.webp",
      "/images/campaign/ck-006-lifestyle.webp"
    ],
    "code": "CK-006"
  },
  {
    "id": "ck-007",
    "name": "Silver Infinity",
    "category": "charms",
    "description": "Black-and-white braided loop with silver-tone ring and fittings. 20 cm / 10 cm folded.",
    "catalogOnly": true,
    "image": "/images/campaign/ck-007-product.webp",
    "gallery": [
      "/images/campaign/ck-007-product.webp"
    ],
    "code": "CK-007"
  },
  {
    "id": "ck-008",
    "name": "Golden Sun",
    "category": "charms",
    "description": "Golden-yellow knotted cord charm with a metal ring and tasseled ends. 18 cm.",
    "catalogOnly": true,
    "image": "/images/campaign/ck-008-product.webp",
    "gallery": [
      "/images/campaign/ck-008-product.webp"
    ],
    "code": "CK-008"
  },
  {
    "id": "ck-009",
    "name": "Silver Fusion",
    "category": "charms",
    "description": "Silver, black and white braided cord with a loop and knotted ends. 20 cm.",
    "catalogOnly": true,
    "image": "/images/campaign/ck-009-product.webp",
    "gallery": [
      "/images/campaign/ck-009-product.webp",
      "/images/campaign/ck-009-lifestyle.webp"
    ],
    "code": "CK-009"
  },
  {
    "id": "ck-010",
    "name": "Purple Flame",
    "category": "charms",
    "description": "Red and purple wrapped cord charm with a metal ring. 20 cm.",
    "catalogOnly": true,
    "image": "/images/campaign/ck-010-product.webp",
    "gallery": [
      "/images/campaign/ck-010-product.webp",
      "/images/campaign/ck-010-lifestyle.webp"
    ],
    "code": "CK-010"
  },
  {
    "id": "ck-011",
    "name": "Four Elements",
    "category": "charms",
    "description": "Braided neutral cord charm with four contrasting coloured beads. 15 cm.",
    "catalogOnly": true,
    "image": "/images/campaign/ck-011-product.webp",
    "gallery": [
      "/images/campaign/ck-011-product.webp"
    ],
    "code": "CK-011"
  },
  {
    "id": "ck-012",
    "name": "Blue Rose",
    "category": "charms",
    "description": "Blue and pink braided loop charm with a dark wrapped closure. 15 cm.",
    "catalogOnly": true,
    "image": "/images/campaign/ck-012-product.webp",
    "gallery": [
      "/images/campaign/ck-012-product.webp",
      "/images/campaign/ck-012-lifestyle.webp"
    ],
    "code": "CK-012"
  },
  {
    "id": "ck-013",
    "name": "Silver Shadow",
    "category": "charms",
    "description": "Black and white cord charm with metal clip and circular details.",
    "catalogOnly": true,
    "image": "/images/campaign/ck-013-product.webp",
    "gallery": [
      "/images/campaign/ck-013-product.webp"
    ],
    "code": "CK-013"
  },
  {
    "id": "ck-014",
    "name": "Silver Cascade",
    "category": "charms",
    "description": "Black-and-white braided cord with silver-tone carabiner and knotted sections.",
    "catalogOnly": true,
    "image": "/images/campaign/ck-014-product.webp",
    "gallery": [
      "/images/campaign/ck-014-product.webp"
    ],
    "code": "CK-014"
  },
  {
    "id": "ck-015",
    "name": "Ocean Drift",
    "category": "charms",
    "description": "Dark braided chain charm with metal fittings and a blue accent.",
    "catalogOnly": true,
    "image": "/images/campaign/ck-015-product.webp",
    "gallery": [
      "/images/campaign/ck-015-product.webp",
      "/images/campaign/ck-015-lifestyle.webp"
    ],
    "code": "CK-015"
  },
  {
    "id": "ck-016",
    "name": "Golden Earth",
    "category": "charms",
    "description": "Dark cord charm with warm gold-tone details, styled on a handbag.",
    "catalogOnly": true,
    "image": "/images/campaign/ck-016-lifestyle.webp",
    "gallery": [
      "/images/campaign/ck-016-lifestyle.webp"
    ],
    "code": "CK-016"
  },
  {
    "id": "ck-018",
    "name": "Midnight Gold",
    "category": "charms",
    "description": "Black-and-white loop charm with a gold-tone floral accent.",
    "catalogOnly": true,
    "image": "/images/campaign/ck-018-product.webp",
    "gallery": [
      "/images/campaign/ck-018-product.webp",
      "/images/campaign/ck-018-lifestyle.webp"
    ],
    "code": "CK-018"
  },
  {
    "id": "ck-020",
    "name": "Cherry Twist",
    "category": "charms",
    "description": "White cord with red flecks, central knot and metal ring.",
    "catalogOnly": true,
    "image": "/images/campaign/ck-020-product.webp",
    "gallery": [
      "/images/campaign/ck-020-product.webp"
    ],
    "code": "CK-020"
  },
  {
    "id": "ck-022",
    "name": "Urban Silver",
    "category": "charms",
    "description": "Silver-and-black braided charm with a dark attachment ring.",
    "catalogOnly": true,
    "image": "/images/campaign/ck-022-product.webp",
    "gallery": [
      "/images/campaign/ck-022-product.webp",
      "/images/campaign/ck-022-lifestyle.webp"
    ],
    "code": "CK-022"
  },
  {
    "id": "ck-023",
    "name": "Monochrome Fringe",
    "category": "charms",
    "description": "Black and cream knotted cord with tasseled ends and attachment ring.",
    "catalogOnly": true,
    "image": "/images/campaign/ck-023-product.webp",
    "gallery": [
      "/images/campaign/ck-023-product.webp"
    ],
    "code": "CK-023"
  },
  {
    "id": "ck-024",
    "name": "Earth Fusion",
    "category": "charms",
    "description": "Neutral flecked cords with metal clip and knotted ends.",
    "catalogOnly": true,
    "image": "/images/campaign/ck-024-product.webp",
    "gallery": [
      "/images/campaign/ck-024-product.webp"
    ],
    "code": "CK-024"
  },
  {
    "id": "ck-025",
    "name": "Silver Orbit",
    "category": "charms",
    "description": "Silver-tone braided loop with metal ring and black wrapped closure.",
    "catalogOnly": true,
    "image": "/images/campaign/ck-025-product.webp",
    "gallery": [
      "/images/campaign/ck-025-product.webp"
    ],
    "code": "CK-025"
  },
  {
    "id": "ck-026",
    "name": "Champagne Twist",
    "category": "charms",
    "description": "Light-toned braided loop charm, shown on travel luggage.",
    "catalogOnly": true,
    "image": "/images/campaign/ck-026-lifestyle.webp",
    "gallery": [
      "/images/campaign/ck-026-lifestyle.webp"
    ],
    "code": "CK-026"
  },
  {
    "id": "ck-027",
    "name": "Emerald Chain",
    "category": "charms",
    "description": "Green and metallic braided chain charm with ring and bead accents.",
    "catalogOnly": true,
    "image": "/images/campaign/ck-027-product.webp",
    "gallery": [
      "/images/campaign/ck-027-product.webp"
    ],
    "code": "CK-027"
  },
  {
    "id": "ck-029",
    "name": "Fjord Heritage",
    "category": "charms",
    "description": "Olive and pale green twisted rope charm with knotted, fringed ends.",
    "catalogOnly": true,
    "image": "/images/campaign/ck-029-product.webp",
    "gallery": [
      "/images/campaign/ck-029-product.webp"
    ],
    "code": "CK-029"
  },
  {
    "id": "ck-030",
    "name": "Ocean Lock",
    "category": "charms",
    "description": "Blue and neutral braided loop with silver-tone carabiner.",
    "catalogOnly": true,
    "image": "/images/campaign/ck-030-product.webp",
    "gallery": [
      "/images/campaign/ck-030-product.webp",
      "/images/campaign/ck-030-lifestyle.webp"
    ],
    "code": "CK-030"
  },
  {
    "id": "ck-033",
    "name": "Golden Links",
    "category": "charms",
    "description": "Gold-toned patterned cord with black attachment ring.",
    "catalogOnly": true,
    "image": "/images/campaign/ck-033-product.webp",
    "gallery": [
      "/images/campaign/ck-033-product.webp"
    ],
    "code": "CK-033"
  },
  {
    "id": "ck-034",
    "name": "Olive Bloom",
    "category": "charms",
    "description": "Olive braided cord charm with tassel and decorative metal accents.",
    "catalogOnly": true,
    "image": "/images/campaign/ck-034-product.webp",
    "gallery": [
      "/images/campaign/ck-034-product.webp"
    ],
    "code": "CK-034"
  },
  {
    "id": "n-004",
    "name": "White Jade",
    "category": "necklaces",
    "description": "Pendant necklace with a light-coloured ring on a dark cord.",
    "catalogOnly": true,
    "image": "/images/campaign/n-004-lifestyle.webp",
    "gallery": [
      "/images/campaign/n-004-lifestyle.webp"
    ],
    "code": "N-004"
  },
  {
    "id": "n-006",
    "name": "Black & Gold",
    "category": "necklaces",
    "description": "Gold-toned cord necklace with dark focal pendant.",
    "catalogOnly": true,
    "image": "/images/campaign/n-006-lifestyle.webp",
    "gallery": [
      "/images/campaign/n-006-lifestyle.webp"
    ],
    "code": "N-006"
  },
  {
    "id": "p-001",
    "name": "Floral Sand",
    "category": "pouches",
    "description": "Floral fabric pouch with neutral reverse, zipper and wrist loop.",
    "catalogOnly": true,
    "image": "/images/campaign/p-001-product.webp",
    "gallery": [
      "/images/campaign/p-001-product.webp",
      "/images/campaign/p-001-lifestyle.webp"
    ],
    "code": "P-001"
  },
  {
    "id": "p-002",
    "name": "Floral Mist",
    "category": "pouches",
    "description": "Black-and-white floral pouch with grey reverse, zipper and wrist loop.",
    "catalogOnly": true,
    "image": "/images/campaign/p-002-product.webp",
    "gallery": [
      "/images/campaign/p-002-product.webp",
      "/images/campaign/p-002-lifestyle.webp"
    ],
    "code": "P-002"
  }
];
