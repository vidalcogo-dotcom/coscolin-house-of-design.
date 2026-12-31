// Catalogue review: original checkout IDs/prices locked. Legacy duplicates hidden on the storefront. New prices remain proposed.
export const products = [
  {
    "id": "flower-pouchy",
    "code": "P-003",
    "name": "Flower Pouchy",
    "category": "pouches",
    "price": 30,
    "description": "Handmade floral cotton pouch with loop handle and zip closure.",
    "gallery": [
      "/images/campaign/p-003-lifestyle.webp",
      "/images/campaign/p-003-product.webp"
    ],
    "image": "/images/campaign/p-003-lifestyle.webp",
    "photoReview": {
      "model": true,
      "studio": true,
      "draftCount": 0
    }
  },
  {
    "id": "monochrome-drawstring",
    "name": "Monochrome Drawstring Bag",
    "category": "bags",
    "price": 135,
    "description": "Graphic maze pattern with contrast base and adjustable cinch cords.",
    "gallery": [
      "/images/monochrome-drawstring-bag.jpg"
    ],
    "image": "/images/monochrome-drawstring-bag.jpg",
    "photoReview": {
      "model": false,
      "studio": true,
      "draftCount": 0
    }
  },
  {
    "id": "olive-utility-tote",
    "name": "Olive Utility Pocket Tote",
    "category": "bags",
    "price": 165,
    "description": "Repurposed olive denim with structured dual front utility pockets.",
    "legacyHidden": true,
    "mergedInto": "military",
    "image": "/images/military-bag.jpg",
    "gallery": [
      "/images/military-bag.jpg"
    ],
    "photoReview": {
      "hiddenLegacy": true
    }
  },
  {
    "id": "terra",
    "code": "B-001",
    "name": "Terra Mare Blue Tote",
    "category": "bags",
    "price": 245,
    "description": "Denim, rope handles, and an eye for detail.",
    "gallery": [
      "/images/terra-mare-laura-hero.jpg",
      "/images/campaign/b-001-lifestyle.webp",
      "/images/campaign/b-001-product.webp"
    ],
    "image": "/images/terra-mare-laura-hero.jpg",
    "reviewPhotos": [
      "/images/campaign/b-001-lifestyle.webp"
    ],
    "photoReview": {
      "model": true,
      "studio": true,
      "draftCount": 1
    }
  },
  {
    "id": "valencia",
    "name": "Valencia Market Tote",
    "category": "bags",
    "price": 225,
    "description": "A choice of indigo, embroidered and graphic designs.",
    "gallery": [
      "/images/valencia-bags.png"
    ],
    "image": "/images/valencia-bags.png",
    "photoReview": {
      "model": false,
      "studio": true,
      "draftCount": 0,
      "legacyImageNeedsReplacement": true
    }
  },
  {
    "id": "military",
    "code": "B-003",
    "name": "Military Utility Bag",
    "category": "bags",
    "price": 150,
    "description": "Soft olive tones. An everyday utility silhouette.",
    "gallery": [
      "/images/military-bag.jpg",
      "/images/campaign/b-003-lifestyle.webp",
      "/images/campaign/b-003-product.webp"
    ],
    "image": "/images/military-bag.jpg",
    "reviewPhotos": [
      "/images/campaign/b-003-lifestyle.webp"
    ],
    "photoReview": {
      "model": true,
      "studio": true,
      "draftCount": 1
    }
  },
  {
    "id": "geometric",
    "code": "B-002",
    "name": "Geometric City Bag",
    "category": "bags",
    "price": 235,
    "description": "Graphic attitude for the everyday city carry.",
    "gallery": [
      "/images/campaign/b-002-lifestyle.webp",
      "/images/campaign/b-002-product.webp"
    ],
    "image": "/images/campaign/b-002-lifestyle.webp",
    "photoReview": {
      "model": true,
      "studio": true,
      "draftCount": 0
    }
  },
  {
    "id": "charm",
    "name": "Braided Waist Charm",
    "category": "charms",
    "price": 58,
    "description": "Black and white cord, worn your way.",
    "gallery": [
      "/images/lady-charm.jpg"
    ],
    "image": "/images/lady-charm.jpg",
    "photoReview": {
      "model": true,
      "studio": false,
      "draftCount": 0,
      "legacyImageNeedsReplacement": true
    }
  },
  {
    "id": "everyday",
    "name": "Everyday Bag Charm",
    "category": "charms",
    "price": 48,
    "description": "Braided cords and beads for your bag or belt loop.",
    "gallery": [
      "/images/people-and-charms.png"
    ],
    "image": "/images/people-and-charms.png",
    "photoReview": {
      "model": true,
      "studio": false,
      "draftCount": 0,
      "legacyImageNeedsReplacement": true
    }
  },
  {
    "id": "peace-heart",
    "code": "BR-004",
    "name": "Peace Heart",
    "category": "bracelets",
    "price": 45,
    "description": "White, red, and gray cords with a peace-heart charm.",
    "gallery": [
      "/images/campaign/br-004-lifestyle.webp",
      "/images/campaign/br-004-product.webp"
    ],
    "image": "/images/campaign/br-004-lifestyle.webp",
    "reviewPhotos": [
      "/images/campaign/br-004-lifestyle.webp"
    ],
    "photoReview": {
      "model": true,
      "studio": true,
      "draftCount": 1
    }
  },
  {
    "id": "white-halo",
    "code": "BR-007",
    "name": "White Halo",
    "category": "bracelets",
    "price": 35,
    "description": "White satin braid with an ornate silver-tone bead.",
    "gallery": [
      "/images/campaign/br-007-lifestyle.webp",
      "/images/campaign/br-007-product.webp"
    ],
    "image": "/images/campaign/br-007-lifestyle.webp",
    "reviewPhotos": [
      "/images/campaign/br-007-lifestyle.webp"
    ],
    "photoReview": {
      "model": true,
      "studio": true,
      "draftCount": 1
    }
  },
  {
    "id": "jade-whisper",
    "code": "BR-003",
    "name": "Jade Whisper",
    "category": "bracelets",
    "price": 50,
    "description": "White braid, green beads, and a silver-tone floral charm.",
    "gallery": [
      "/images/campaign/br-003-lifestyle.webp",
      "/images/campaign/br-003-product.webp"
    ],
    "image": "/images/campaign/br-003-lifestyle.webp",
    "photoCropTop": [
      "/images/campaign/br-003-product.webp"
    ],
    "reviewPhotos": [
      "/images/campaign/br-003-lifestyle.webp",
      "/images/campaign/br-003-product.webp"
    ],
    "photoReview": {
      "model": true,
      "studio": true,
      "draftCount": 2
    }
  },
  {
    "id": "midnight-bloom",
    "code": "BR-008",
    "name": "Midnight Bloom",
    "category": "bracelets",
    "price": 40,
    "description": "Black braid with a dark faceted floral centerpiece.",
    "gallery": [
      "/images/campaign/br-008-lifestyle.webp",
      "/images/campaign/br-008-product.webp"
    ],
    "image": "/images/campaign/br-008-lifestyle.webp",
    "photoReview": {
      "model": true,
      "studio": true,
      "draftCount": 0
    }
  },
  {
    "id": "myriad-chain",
    "code": "BR-006",
    "name": "Myriad Chain",
    "category": "bracelets",
    "price": 55,
    "description": "Tricolor braids with a gold-tone chain and bead accents.",
    "gallery": [
      "/images/campaign/br-006-lifestyle.webp",
      "/images/campaign/br-006-product.webp"
    ],
    "image": "/images/campaign/br-006-lifestyle.webp",
    "photoReview": {
      "model": true,
      "studio": true,
      "draftCount": 0
    }
  },
  {
    "id": "yin-yang-heart",
    "code": "N-006",
    "name": "Yin & Yang Heart Pendant",
    "category": "necklaces",
    "price": 75,
    "description": "Knotted cord pendant of infinite time, a symbol of true love commitment.",
    "gallery": [
      "/images/campaign/n-006-lifestyle.webp"
    ],
    "image": "/images/campaign/n-006-lifestyle.webp",
    "photoReview": {
      "model": true,
      "studio": false,
      "draftCount": 0
    }
  },
  {
    "id": "jade",
    "code": "N-005",
    "name": "Jade Ring Pendant",
    "category": "necklaces",
    "price": 125,
    "description": "A green ring pendant on a simple black cord.",
    "gallery": [
      "/images/campaign/n-005-lifestyle.webp"
    ],
    "image": "/images/campaign/n-005-lifestyle.webp",
    "photoReview": {
      "model": true,
      "studio": false,
      "draftCount": 0
    }
  },
  {
    "id": "knot",
    "code": "N-007",
    "name": "Knot Cord Pendant",
    "category": "necklaces",
    "price": 110,
    "description": "A sculptural knot in black and white.",
    "gallery": [
      "/images/campaign/n-007-lifestyle.webp"
    ],
    "image": "/images/campaign/n-007-lifestyle.webp",
    "photoReview": {
      "model": true,
      "studio": false,
      "draftCount": 0
    }
  },
  {
    "id": "solar",
    "code": "BR-002",
    "name": "Solar Braid",
    "category": "bracelets",
    "price": 95,
    "description": "Braided color with silver details.",
    "gallery": [
      "/images/campaign/br-002-lifestyle.webp",
      "/images/campaign/br-002-product.webp"
    ],
    "image": "/images/campaign/br-002-lifestyle.webp",
    "photoCropTop": [
      "/images/campaign/br-002-product.webp"
    ],
    "reviewPhotos": [
      "/images/campaign/br-002-lifestyle.webp",
      "/images/campaign/br-002-product.webp"
    ],
    "photoReview": {
      "model": true,
      "studio": true,
      "draftCount": 2
    }
  },
  {
    "id": "desert",
    "code": "BR-009",
    "name": "Desert Stripe",
    "category": "bracelets",
    "price": 105,
    "description": "A woven bracelet with a quietly bold stripe.",
    "gallery": [
      "/images/campaign/br-009-lifestyle.webp",
      "/images/campaign/br-009-product.webp"
    ],
    "image": "/images/campaign/br-009-lifestyle.webp",
    "photoReview": {
      "model": true,
      "studio": true,
      "draftCount": 0
    }
  }
];

export const campaignProducts = [
  {
    "id": "ck-001",
    "code": "CK-001",
    "name": "Monochrome Flow — 35 cm",
    "category": "charms",
    "price": 45,
    "description": "Handcrafted cord charm or keychain. 35 cm.",
    "size": "35 cm",
    "catalogOnly": true,
    "gallery": [
      "/images/campaign/ck-001-lifestyle.webp",
      "/images/campaign/ck-001-product.webp"
    ],
    "image": "/images/campaign/ck-001-lifestyle.webp",
    "photoReview": {
      "model": true,
      "studio": true,
      "draftCount": 0
    }
  },
  {
    "id": "ck-002",
    "code": "CK-002",
    "name": "Silver Eclipse — 25 cm",
    "category": "charms",
    "price": 35,
    "description": "Handcrafted cord charm or keychain. 25 cm.",
    "size": "25 cm",
    "catalogOnly": true,
    "gallery": [
      "/images/campaign/ck-002-lifestyle.webp",
      "/images/campaign/ck-002-product.webp"
    ],
    "image": "/images/campaign/ck-002-lifestyle.webp",
    "photoReview": {
      "model": true,
      "studio": true,
      "draftCount": 0
    }
  },
  {
    "id": "ck-003",
    "code": "CK-003",
    "name": "Rainbow Galaxy — 25 cm",
    "category": "charms",
    "price": 35,
    "description": "Handcrafted cord charm or keychain. 25 cm.",
    "size": "25 cm",
    "catalogOnly": true,
    "gallery": [
      "/images/campaign/ck-003-lifestyle.webp",
      "/images/campaign/ck-003-product.webp"
    ],
    "image": "/images/campaign/ck-003-lifestyle.webp",
    "photoReview": {
      "model": true,
      "studio": true,
      "draftCount": 0
    }
  },
  {
    "id": "ck-004",
    "code": "CK-004",
    "name": "Fjord Braid — 25 cm",
    "category": "charms",
    "price": 35,
    "description": "Handcrafted cord charm or keychain. 25 cm.",
    "size": "25 cm",
    "catalogOnly": true,
    "gallery": [
      "/images/campaign/ck-004-lifestyle.webp",
      "/images/campaign/ck-004-product.webp"
    ],
    "image": "/images/campaign/ck-004-lifestyle.webp",
    "photoReview": {
      "model": true,
      "studio": true,
      "draftCount": 0
    }
  },
  {
    "id": "ck-005",
    "code": "CK-005",
    "name": "Fjord Twist — 20 cm",
    "category": "charms",
    "price": 30,
    "description": "Handcrafted cord charm or keychain. 20 cm.",
    "size": "20 cm",
    "catalogOnly": true,
    "gallery": [
      "/images/campaign/ck-005-lifestyle.webp",
      "/images/campaign/ck-005-product.webp"
    ],
    "image": "/images/campaign/ck-005-lifestyle.webp",
    "photoReview": {
      "model": true,
      "studio": true,
      "draftCount": 0
    }
  },
  {
    "id": "ck-006",
    "code": "CK-006",
    "name": "Midnight Heart",
    "category": "charms",
    "price": 30,
    "description": "Black knotted cord charm with a heart-shaped metal ring. 20 cm.",
    "size": "20 cm",
    "catalogOnly": true,
    "gallery": [
      "/images/campaign/ck-006-lifestyle.webp",
      "/images/campaign/ck-006-product.webp"
    ],
    "image": "/images/campaign/ck-006-lifestyle.webp",
    "photoReview": {
      "model": true,
      "studio": true,
      "draftCount": 0
    }
  },
  {
    "id": "ck-007",
    "code": "CK-007",
    "name": "Silver Infinity",
    "category": "charms",
    "price": 30,
    "description": "Black-and-white braided loop with silver-tone ring and fittings. 20 cm / 10 cm folded.",
    "size": "20 cm / 10 cm folded",
    "catalogOnly": true,
    "gallery": [
      "/images/campaign/ck-007-product.webp"
    ],
    "image": "/images/campaign/ck-007-product.webp",
    "photoReview": {
      "model": false,
      "studio": true,
      "draftCount": 0
    }
  },
  {
    "id": "ck-008",
    "code": "CK-008",
    "name": "Golden Sun",
    "category": "charms",
    "price": 28,
    "description": "Golden-yellow knotted cord charm with a metal ring and tasseled ends. 18 cm.",
    "size": "18 cm",
    "catalogOnly": true,
    "gallery": [
      "/images/campaign/ck-008-product.webp"
    ],
    "image": "/images/campaign/ck-008-product.webp",
    "photoReview": {
      "model": false,
      "studio": true,
      "draftCount": 0
    }
  },
  {
    "id": "ck-009",
    "code": "CK-009",
    "name": "Silver Fusion",
    "category": "charms",
    "price": 30,
    "description": "Silver, black and white braided cord with a loop and knotted ends. 20 cm.",
    "size": "20 cm",
    "catalogOnly": true,
    "gallery": [
      "/images/campaign/ck-009-lifestyle.webp",
      "/images/campaign/ck-009-product.webp"
    ],
    "image": "/images/campaign/ck-009-lifestyle.webp",
    "photoReview": {
      "model": true,
      "studio": true,
      "draftCount": 0
    }
  },
  {
    "id": "ck-010",
    "code": "CK-010",
    "name": "Purple Flame",
    "category": "charms",
    "price": 30,
    "description": "Red and purple wrapped cord charm with a metal ring. 20 cm.",
    "size": "20 cm",
    "catalogOnly": true,
    "gallery": [
      "/images/campaign/ck-010-lifestyle.webp",
      "/images/campaign/ck-010-product.webp"
    ],
    "image": "/images/campaign/ck-010-lifestyle.webp",
    "photoReview": {
      "model": true,
      "studio": true,
      "draftCount": 0
    }
  },
  {
    "id": "ck-011",
    "code": "CK-011",
    "name": "Four Elements",
    "category": "charms",
    "price": 25,
    "description": "Braided neutral cord charm with four contrasting coloured beads. 15 cm.",
    "size": "15 cm",
    "catalogOnly": true,
    "gallery": [
      "/images/campaign/ck-011-lifestyle.webp",
      "/images/campaign/ck-011-product.webp"
    ],
    "image": "/images/campaign/ck-011-lifestyle.webp",
    "reviewPhotos": [
      "/images/campaign/ck-011-lifestyle.webp"
    ],
    "photoReview": {
      "model": true,
      "studio": true,
      "draftCount": 1
    }
  },
  {
    "id": "ck-012",
    "code": "CK-012",
    "name": "Blue Rose",
    "category": "charms",
    "price": 25,
    "description": "Blue and pink braided loop charm with a dark wrapped closure. 15 cm.",
    "size": "15 cm",
    "catalogOnly": true,
    "gallery": [
      "/images/campaign/ck-012-lifestyle.webp",
      "/images/campaign/ck-012-product.webp"
    ],
    "image": "/images/campaign/ck-012-lifestyle.webp",
    "photoReview": {
      "model": true,
      "studio": true,
      "draftCount": 0
    }
  },
  {
    "id": "ck-013",
    "code": "CK-013",
    "name": "Silver Shadow",
    "category": "charms",
    "price": 30,
    "description": "Black and white cord charm with metal clip and circular details.",
    "catalogOnly": true,
    "gallery": [
      "/images/campaign/ck-013-lifestyle.webp",
      "/images/campaign/ck-013-product.webp"
    ],
    "image": "/images/campaign/ck-013-lifestyle.webp",
    "reviewPhotos": [
      "/images/campaign/ck-013-lifestyle.webp"
    ],
    "photoReview": {
      "model": true,
      "studio": true,
      "draftCount": 1
    }
  },
  {
    "id": "ck-014",
    "code": "CK-014",
    "name": "Silver Cascade",
    "category": "charms",
    "price": 35,
    "description": "Black-and-white braided cord with silver-tone carabiner and knotted sections.",
    "catalogOnly": true,
    "gallery": [
      "/images/campaign/ck-014-lifestyle.webp",
      "/images/campaign/ck-014-product.webp"
    ],
    "image": "/images/campaign/ck-014-lifestyle.webp",
    "reviewPhotos": [
      "/images/campaign/ck-014-lifestyle.webp"
    ],
    "photoReview": {
      "model": true,
      "studio": true,
      "draftCount": 1
    }
  },
  {
    "id": "ck-015",
    "code": "CK-015",
    "name": "Ocean Drift",
    "category": "charms",
    "price": 35,
    "description": "Dark braided chain charm with metal fittings and a blue accent.",
    "catalogOnly": true,
    "gallery": [
      "/images/campaign/ck-015-lifestyle.webp",
      "/images/campaign/ck-015-product.webp"
    ],
    "image": "/images/campaign/ck-015-lifestyle.webp",
    "photoReview": {
      "model": true,
      "studio": true,
      "draftCount": 0
    }
  },
  {
    "id": "ck-016",
    "code": "CK-016",
    "name": "Golden Earth",
    "category": "charms",
    "price": 30,
    "description": "Dark cord charm with warm gold-tone details, styled on a handbag.",
    "catalogOnly": true,
    "gallery": [
      "/images/campaign/ck-016-lifestyle.webp",
      "/images/campaign/ck-016-product.webp"
    ],
    "image": "/images/campaign/ck-016-lifestyle.webp",
    "photoCropTop": [
      "/images/campaign/ck-016-product.webp"
    ],
    "reviewPhotos": [
      "/images/campaign/ck-016-product.webp"
    ],
    "photoReview": {
      "model": true,
      "studio": true,
      "draftCount": 1
    }
  },
  {
    "id": "ck-017",
    "code": "CK-017",
    "name": "Urban Loop",
    "category": "charms",
    "price": 30,
    "description": "Handcrafted cord charm or keychain. Designed for everyday accessories.",
    "catalogOnly": true,
    "gallery": [
      "/images/campaign/ck-017-lifestyle.webp",
      "/images/campaign/ck-017-product.webp"
    ],
    "image": "/images/campaign/ck-017-lifestyle.webp",
    "photoCropTop": [
      "/images/campaign/ck-017-product.webp"
    ],
    "reviewPhotos": [
      "/images/campaign/ck-017-lifestyle.webp",
      "/images/campaign/ck-017-product.webp"
    ],
    "photoReview": {
      "model": true,
      "studio": true,
      "draftCount": 2
    }
  },
  {
    "id": "ck-018",
    "code": "CK-018",
    "name": "Midnight Gold",
    "category": "charms",
    "price": 35,
    "description": "Black-and-white loop charm with a gold-tone floral accent.",
    "catalogOnly": true,
    "gallery": [
      "/images/campaign/ck-018-lifestyle.webp",
      "/images/campaign/ck-018-product.webp"
    ],
    "image": "/images/campaign/ck-018-lifestyle.webp",
    "photoReview": {
      "model": true,
      "studio": true,
      "draftCount": 0
    }
  },
  {
    "id": "ck-019",
    "code": "CK-019",
    "name": "Cherry Frost",
    "category": "charms",
    "price": 25,
    "description": "Handcrafted cord charm or keychain. Designed for everyday accessories.",
    "catalogOnly": true,
    "gallery": [
      "/images/campaign/ck-019-lifestyle.webp"
    ],
    "image": "/images/campaign/ck-019-lifestyle.webp",
    "reviewPhotos": [
      "/images/campaign/ck-019-lifestyle.webp"
    ],
    "photoReview": {
      "model": true,
      "studio": false,
      "draftCount": 1
    }
  },
  {
    "id": "ck-020",
    "code": "CK-020",
    "name": "Cherry Twist",
    "category": "charms",
    "price": 25,
    "description": "White cord with red flecks, central knot and metal ring.",
    "catalogOnly": true,
    "gallery": [
      "/images/campaign/ck-020-lifestyle.webp",
      "/images/campaign/ck-020-product.webp"
    ],
    "image": "/images/campaign/ck-020-lifestyle.webp",
    "reviewPhotos": [
      "/images/campaign/ck-020-lifestyle.webp"
    ],
    "photoReview": {
      "model": true,
      "studio": true,
      "draftCount": 1
    }
  },
  {
    "id": "ck-021",
    "code": "CK-021",
    "name": "Mono Mini",
    "category": "charms",
    "price": 20,
    "description": "Handcrafted cord charm or keychain. Designed for everyday accessories.",
    "catalogOnly": true,
    "gallery": [
      "/images/campaign/ck-021-lifestyle.webp"
    ],
    "image": "/images/campaign/ck-021-lifestyle.webp",
    "reviewPhotos": [
      "/images/campaign/ck-021-lifestyle.webp"
    ],
    "photoReview": {
      "model": true,
      "studio": false,
      "draftCount": 1
    }
  },
  {
    "id": "ck-022",
    "code": "CK-022",
    "name": "Urban Silver",
    "category": "charms",
    "price": 35,
    "description": "Silver-and-black braided charm with a dark attachment ring.",
    "catalogOnly": true,
    "gallery": [
      "/images/campaign/ck-022-lifestyle.webp",
      "/images/campaign/ck-022-product.webp"
    ],
    "image": "/images/campaign/ck-022-lifestyle.webp",
    "photoReview": {
      "model": true,
      "studio": true,
      "draftCount": 0
    }
  },
  {
    "id": "ck-023",
    "code": "CK-023",
    "name": "Monochrome Fringe",
    "category": "charms",
    "price": 30,
    "description": "Black and cream knotted cord with tasseled ends and attachment ring.",
    "catalogOnly": true,
    "gallery": [
      "/images/campaign/ck-023-lifestyle.webp",
      "/images/campaign/ck-023-product.webp"
    ],
    "image": "/images/campaign/ck-023-lifestyle.webp",
    "reviewPhotos": [
      "/images/campaign/ck-023-lifestyle.webp"
    ],
    "photoReview": {
      "model": true,
      "studio": true,
      "draftCount": 1
    }
  },
  {
    "id": "ck-024",
    "code": "CK-024",
    "name": "Earth Fusion",
    "category": "charms",
    "price": 30,
    "description": "Neutral flecked cords with metal clip and knotted ends.",
    "catalogOnly": true,
    "gallery": [
      "/images/campaign/ck-024-product.webp"
    ],
    "image": "/images/campaign/ck-024-product.webp",
    "photoReview": {
      "model": false,
      "studio": true,
      "draftCount": 0
    }
  },
  {
    "id": "ck-025",
    "code": "CK-025",
    "name": "Silver Orbit",
    "category": "charms",
    "price": 30,
    "description": "Silver-tone braided loop with metal ring and black wrapped closure.",
    "catalogOnly": true,
    "gallery": [
      "/images/campaign/ck-025-lifestyle.webp",
      "/images/campaign/ck-025-product.webp"
    ],
    "image": "/images/campaign/ck-025-lifestyle.webp",
    "reviewPhotos": [
      "/images/campaign/ck-025-lifestyle.webp"
    ],
    "photoReview": {
      "model": true,
      "studio": true,
      "draftCount": 1
    }
  },
  {
    "id": "ck-026",
    "code": "CK-026",
    "name": "Champagne Twist",
    "category": "charms",
    "price": 35,
    "description": "Light-toned braided loop charm, shown on travel luggage.",
    "catalogOnly": true,
    "gallery": [
      "/images/campaign/ck-026-lifestyle.webp",
      "/images/campaign/ck-026-product.webp"
    ],
    "image": "/images/campaign/ck-026-lifestyle.webp",
    "photoCropTop": [
      "/images/campaign/ck-026-product.webp"
    ],
    "reviewPhotos": [
      "/images/campaign/ck-026-product.webp"
    ],
    "photoReview": {
      "model": true,
      "studio": true,
      "draftCount": 1
    }
  },
  {
    "id": "ck-027",
    "code": "CK-027",
    "name": "Emerald Chain",
    "category": "charms",
    "price": 35,
    "description": "Green and metallic braided chain charm with ring and bead accents.",
    "catalogOnly": true,
    "gallery": [
      "/images/campaign/ck-027-lifestyle.webp",
      "/images/campaign/ck-027-product.webp"
    ],
    "image": "/images/campaign/ck-027-lifestyle.webp",
    "reviewPhotos": [
      "/images/campaign/ck-027-lifestyle.webp"
    ],
    "photoReview": {
      "model": true,
      "studio": true,
      "draftCount": 1
    }
  },
  {
    "id": "ck-028",
    "code": "CK-028",
    "name": "Golden Eye",
    "category": "charms",
    "price": 30,
    "description": "Handcrafted cord charm or keychain. Designed for everyday accessories.",
    "catalogOnly": true,
    "gallery": [
      "/images/campaign/ck-028-lifestyle.webp",
      "/images/campaign/ck-028-product.webp"
    ],
    "image": "/images/campaign/ck-028-lifestyle.webp",
    "photoCropTop": [
      "/images/campaign/ck-028-product.webp"
    ],
    "reviewPhotos": [
      "/images/campaign/ck-028-lifestyle.webp",
      "/images/campaign/ck-028-product.webp"
    ],
    "photoReview": {
      "model": true,
      "studio": true,
      "draftCount": 2
    }
  },
  {
    "id": "ck-029",
    "code": "CK-029",
    "name": "Fjord Heritage",
    "category": "charms",
    "price": 35,
    "description": "Olive and pale green twisted rope charm with knotted, fringed ends.",
    "catalogOnly": true,
    "gallery": [
      "/images/campaign/ck-029-lifestyle.webp",
      "/images/campaign/ck-029-product.webp"
    ],
    "image": "/images/campaign/ck-029-lifestyle.webp",
    "reviewPhotos": [
      "/images/campaign/ck-029-lifestyle.webp"
    ],
    "photoReview": {
      "model": true,
      "studio": true,
      "draftCount": 1
    }
  },
  {
    "id": "ck-030",
    "code": "CK-030",
    "name": "Ocean Lock",
    "category": "charms",
    "price": 35,
    "description": "Blue and neutral braided loop with silver-tone carabiner.",
    "catalogOnly": true,
    "gallery": [
      "/images/campaign/ck-030-lifestyle.webp",
      "/images/campaign/ck-030-product.webp"
    ],
    "image": "/images/campaign/ck-030-lifestyle.webp",
    "photoReview": {
      "model": true,
      "studio": true,
      "draftCount": 0
    }
  },
  {
    "id": "ck-031",
    "code": "CK-031",
    "name": "Autumn Leaf",
    "category": "charms",
    "price": 30,
    "description": "Handcrafted cord charm or keychain. Designed for everyday accessories.",
    "catalogOnly": true,
    "gallery": [
      "/images/campaign/ck-031-lifestyle.webp"
    ],
    "image": "/images/campaign/ck-031-lifestyle.webp",
    "reviewPhotos": [
      "/images/campaign/ck-031-lifestyle.webp"
    ],
    "photoReview": {
      "model": true,
      "studio": false,
      "draftCount": 1
    }
  },
  {
    "id": "ck-032",
    "code": "CK-032",
    "name": "Crystal Heart",
    "category": "charms",
    "price": 35,
    "description": "Handcrafted cord charm or keychain. Designed for everyday accessories.",
    "catalogOnly": true,
    "gallery": [
      "/images/campaign/ck-032-lifestyle.webp"
    ],
    "image": "/images/campaign/ck-032-lifestyle.webp",
    "reviewPhotos": [
      "/images/campaign/ck-032-lifestyle.webp"
    ],
    "photoReview": {
      "model": true,
      "studio": false,
      "draftCount": 1
    }
  },
  {
    "id": "ck-033",
    "code": "CK-033",
    "name": "Golden Links",
    "category": "charms",
    "price": 35,
    "description": "Gold-toned patterned cord with black attachment ring.",
    "catalogOnly": true,
    "gallery": [
      "/images/campaign/ck-033-lifestyle.webp",
      "/images/campaign/ck-033-product.webp"
    ],
    "image": "/images/campaign/ck-033-lifestyle.webp",
    "reviewPhotos": [
      "/images/campaign/ck-033-lifestyle.webp"
    ],
    "photoReview": {
      "model": true,
      "studio": true,
      "draftCount": 1
    }
  },
  {
    "id": "ck-034",
    "code": "CK-034",
    "name": "Olive Bloom",
    "category": "charms",
    "price": 30,
    "description": "Olive braided cord charm with tassel and decorative metal accents.",
    "catalogOnly": true,
    "gallery": [
      "/images/campaign/ck-034-lifestyle.webp",
      "/images/campaign/ck-034-product.webp"
    ],
    "image": "/images/campaign/ck-034-lifestyle.webp",
    "reviewPhotos": [
      "/images/campaign/ck-034-lifestyle.webp"
    ],
    "photoReview": {
      "model": true,
      "studio": true,
      "draftCount": 1
    }
  },
  {
    "id": "b-004",
    "code": "B-004",
    "name": "Attitude",
    "category": "bags",
    "price": 135,
    "description": "Black shoulder bag with a long strap and signature ATTITUDE patch.",
    "catalogOnly": true,
    "gallery": [
      "/images/campaign/b-004-lifestyle.webp",
      "/images/campaign/b-004-product.webp"
    ],
    "image": "/images/campaign/b-004-lifestyle.webp",
    "reviewPhotos": [
      "/images/campaign/b-004-lifestyle.webp"
    ],
    "photoReview": {
      "model": true,
      "studio": true,
      "draftCount": 1
    }
  },
  {
    "id": "p-001",
    "code": "P-001",
    "name": "Floral Sand",
    "category": "pouches",
    "price": 30,
    "description": "Floral fabric pouch with neutral reverse, zipper and wrist loop.",
    "catalogOnly": true,
    "gallery": [
      "/images/campaign/p-001-lifestyle.webp",
      "/images/campaign/p-001-product.webp"
    ],
    "image": "/images/campaign/p-001-lifestyle.webp",
    "photoReview": {
      "model": true,
      "studio": true,
      "draftCount": 0
    }
  },
  {
    "id": "p-002",
    "code": "P-002",
    "name": "Floral Mist",
    "category": "pouches",
    "price": 30,
    "description": "Black-and-white floral pouch with grey reverse, zipper and wrist loop.",
    "catalogOnly": true,
    "gallery": [
      "/images/campaign/p-002-lifestyle.webp",
      "/images/campaign/p-002-product.webp"
    ],
    "image": "/images/campaign/p-002-lifestyle.webp",
    "photoReview": {
      "model": true,
      "studio": true,
      "draftCount": 0
    }
  },
  {
    "id": "n-001",
    "code": "N-001",
    "name": "Malachite Essence",
    "category": "necklaces",
    "price": 95,
    "description": "Handcrafted necklace with a decorative focal detail.",
    "catalogOnly": true,
    "gallery": [
      "/images/campaign/n-001-lifestyle.webp"
    ],
    "image": "/images/campaign/n-001-lifestyle.webp",
    "reviewPhotos": [
      "/images/campaign/n-001-lifestyle.webp"
    ],
    "photoReview": {
      "model": true,
      "studio": false,
      "draftCount": 1
    }
  },
  {
    "id": "n-002",
    "code": "N-002",
    "name": "Tiger’s Eye",
    "category": "necklaces",
    "price": 95,
    "description": "Handcrafted necklace with a decorative focal detail.",
    "catalogOnly": true,
    "gallery": [
      "/images/campaign/n-002-lifestyle.webp"
    ],
    "image": "/images/campaign/n-002-lifestyle.webp",
    "reviewPhotos": [
      "/images/campaign/n-002-lifestyle.webp"
    ],
    "photoReview": {
      "model": true,
      "studio": false,
      "draftCount": 1
    }
  },
  {
    "id": "n-003",
    "code": "N-003",
    "name": "Obsidian Eclipse",
    "category": "necklaces",
    "price": 85,
    "description": "Handcrafted necklace with a decorative focal detail.",
    "catalogOnly": true,
    "gallery": [
      "/images/campaign/n-003-lifestyle.webp"
    ],
    "image": "/images/campaign/n-003-lifestyle.webp",
    "reviewPhotos": [
      "/images/campaign/n-003-lifestyle.webp"
    ],
    "photoReview": {
      "model": true,
      "studio": false,
      "draftCount": 1
    }
  },
  {
    "id": "n-004",
    "code": "N-004",
    "name": "White Jade",
    "category": "necklaces",
    "price": 65,
    "description": "Pendant necklace with a light-coloured ring on a dark cord.",
    "catalogOnly": true,
    "gallery": [
      "/images/campaign/n-004-lifestyle.webp"
    ],
    "image": "/images/campaign/n-004-lifestyle.webp",
    "photoReview": {
      "model": true,
      "studio": false,
      "draftCount": 0
    }
  },
  {
    "id": "n-008",
    "code": "N-008",
    "name": "Silver Drift",
    "category": "necklaces",
    "price": 75,
    "description": "Handcrafted necklace with a decorative focal detail.",
    "catalogOnly": true,
    "gallery": [
      "/images/campaign/n-008-lifestyle.webp"
    ],
    "image": "/images/campaign/n-008-lifestyle.webp",
    "reviewPhotos": [
      "/images/campaign/n-008-lifestyle.webp"
    ],
    "photoReview": {
      "model": true,
      "studio": false,
      "draftCount": 1
    }
  },
  {
    "id": "n-009",
    "code": "N-009",
    "name": "Crimson Flow",
    "category": "necklaces",
    "price": 85,
    "description": "Handcrafted necklace with a decorative focal detail.",
    "catalogOnly": true,
    "gallery": [
      "/images/campaign/n-009-lifestyle.webp"
    ],
    "image": "/images/campaign/n-009-lifestyle.webp",
    "reviewPhotos": [
      "/images/campaign/n-009-lifestyle.webp"
    ],
    "photoReview": {
      "model": true,
      "studio": false,
      "draftCount": 1
    }
  },
  {
    "id": "n-010",
    "code": "N-010",
    "name": "Emerald Bloom",
    "category": "necklaces",
    "price": 85,
    "description": "Handcrafted necklace with a decorative focal detail.",
    "catalogOnly": true,
    "gallery": [
      "/images/campaign/n-010-lifestyle.webp"
    ],
    "image": "/images/campaign/n-010-lifestyle.webp",
    "reviewPhotos": [
      "/images/campaign/n-010-lifestyle.webp"
    ],
    "photoReview": {
      "model": true,
      "studio": false,
      "draftCount": 1
    }
  },
  {
    "id": "br-001",
    "code": "BR-001",
    "name": "Golden Emerald",
    "category": "bracelets",
    "price": 55,
    "description": "Green-and-yellow braided bracelet with a silver-tone central detail.",
    "catalogOnly": true,
    "gallery": [
      "/images/campaign/br-001-lifestyle.webp",
      "/images/campaign/br-001-product.webp"
    ],
    "image": "/images/campaign/br-001-lifestyle.webp",
    "photoReview": {
      "model": true,
      "studio": true,
      "draftCount": 0
    }
  },
  {
    "id": "br-005",
    "code": "BR-005",
    "name": "Silver Essence",
    "category": "bracelets",
    "price": 50,
    "description": "Handcrafted bracelet.",
    "catalogOnly": true,
    "gallery": [
      "/images/campaign/br-005-lifestyle.webp",
      "/images/campaign/br-005-product.webp"
    ],
    "image": "/images/campaign/br-005-lifestyle.webp",
    "photoCropTop": [
      "/images/campaign/br-005-product.webp"
    ],
    "reviewPhotos": [
      "/images/campaign/br-005-lifestyle.webp",
      "/images/campaign/br-005-product.webp"
    ],
    "photoReview": {
      "model": true,
      "studio": true,
      "draftCount": 2
    }
  },
  {
    "id": "x-001",
    "code": "X-001",
    "name": "Classic Noel — Red & Green",
    "category": "christmas",
    "price": 25,
    "description": "Handmade festive cord ornament, large size, red & green.",
    "size": "Large",
    "catalogOnly": true,
    "gallery": [
      "/images/campaign/x-001-lifestyle.webp",
      "/images/campaign/x-001-product.webp"
    ],
    "image": "/images/campaign/x-001-lifestyle.webp",
    "photoCropTop": [
      "/images/campaign/x-001-product.webp"
    ],
    "reviewPhotos": [
      "/images/campaign/x-001-lifestyle.webp",
      "/images/campaign/x-001-product.webp"
    ],
    "photoReview": {
      "model": true,
      "studio": true,
      "draftCount": 2
    }
  },
  {
    "id": "x-002",
    "code": "X-002",
    "name": "Candy Noel — Red & White",
    "category": "christmas",
    "price": 20,
    "description": "Handmade festive cord ornament, small size, red & white.",
    "size": "Small",
    "catalogOnly": true,
    "gallery": [
      "/images/campaign/x-002-lifestyle.webp",
      "/images/campaign/x-002-product.webp"
    ],
    "image": "/images/campaign/x-002-lifestyle.webp",
    "photoCropTop": [
      "/images/campaign/x-002-product.webp"
    ],
    "reviewPhotos": [
      "/images/campaign/x-002-lifestyle.webp",
      "/images/campaign/x-002-product.webp"
    ],
    "photoReview": {
      "model": true,
      "studio": true,
      "draftCount": 2
    }
  },
  {
    "id": "x-003",
    "code": "X-003",
    "name": "Golden Noel — Gold & Green",
    "category": "christmas",
    "price": 25,
    "description": "Handmade festive cord ornament, medium size, gold & green.",
    "size": "Medium",
    "catalogOnly": true,
    "gallery": [
      "/images/campaign/x-003-lifestyle.webp",
      "/images/campaign/x-003-product.webp"
    ],
    "image": "/images/campaign/x-003-lifestyle.webp",
    "photoCropTop": [
      "/images/campaign/x-003-product.webp"
    ],
    "reviewPhotos": [
      "/images/campaign/x-003-lifestyle.webp",
      "/images/campaign/x-003-product.webp"
    ],
    "photoReview": {
      "model": true,
      "studio": true,
      "draftCount": 2
    }
  }
];
