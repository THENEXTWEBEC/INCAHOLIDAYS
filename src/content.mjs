export const site = {
  name: "Inca Holidays",
  tagline: "Tailor-made journeys through Ecuador and the Galapagos Islands",
  origin: "https://incaholidays.com",
  email: "Info@incaholidays.com",
  emailHref: "incaholidays@yahoo.com",
  emailSecondary: "Incaholidays@yahoo.com",
  whatsappDisplay: "+593 996189559",
  whatsappHref: "593996189559",
  location: "Quito, Ecuador"
};

export const destinations = [
  {
    slug: "galapagos",
    number: "01",
    name: "Galapagos",
    eyebrow: "Cruises & island hopping",
    title: "Wildlife at your pace.",
    short: "Volcanic islands, remarkable wildlife and journeys by sea or land.",
    intro: "Wildlife, island by island.",
    detail: "Cruise volcanic shores and meet the archipelago's remarkable wildlife at your own pace.",
    hero: "hero-galapagos",
    heroWidths: [1200, 2400],
    heroPosition: "50% 46%",
    accent: "lichen",
    experiences: [
      ["Cruises", "Explore the archipelago by water, with each day opening onto a different island environment."],
      ["Island hopping", "Build a land-based journey across islands while keeping the experience personal and flexible."],
      ["Endemic wildlife", "Look for giant tortoises, marine iguanas, sea lions and the birdlife that make the islands singular."],
      ["Flexible duration", "Begin with four days and adapt the itinerary to the time you have available."]
    ],
    gallery: [
      ["galapagos-flamingo.webp", "Galapagos flamingo feeding in shallow water"],
      ["galapagos-seal.webp", "Sea lion and pup on a Galapagos beach"],
      ["galapagos-iguana.webp", "Marine iguana on the volcanic shore"],
      ["galapagos-tortoises.webp", "Giant tortoises beneath island woodland"]
    ],
    credit: "Hero photograph: Bjarn Bronsveld / Unsplash"
  },
  {
    slug: "andes",
    number: "02",
    name: "Andes & Highlands",
    eyebrow: "Volcanoes, heritage & living culture",
    title: "Where the Andes come alive.",
    short: "Volcanoes, markets and living traditions across Ecuador's highlands.",
    intro: "Beyond the peaks.",
    detail: "Volcanoes, markets and living traditions across Ecuador's highlands.",
    storyImage: ["andes-festival.webp", "Traditional dance in an Andean community"],
    hero: "hero-andes",
    heroWidths: [1200, 2400],
    heroPosition: "50% 50%",
    accent: "clay",
    experiences: [
      ["Volcanic landscapes", "Travel through high-altitude scenery shaped by Ecuador's mountain corridor."],
      ["Colonial haciendas", "Stay close to the character and history of the highlands in traditional settings."],
      ["Markets & heritage", "Meet the color, craft and everyday rhythms of Andean towns and markets."],
      ["Local cultures", "Create respectful encounters that connect landscape with the people who live there."]
    ],
    gallery: [
      [
            "andes-quito-historic-center.webp",
            "Quito’s historic center",
            "Centro histórico de Quito"
      ],
      [
            "andes-quito-baroque-interior.webp",
            "Gilded Baroque church interior",
            "Interior barroco dorado de una iglesia"
      ],
      [
            "andes-quito-equator.webp",
            "At the equatorial line",
            "En la línea ecuatorial"
      ],
      [
            "andes-quito-night.webp",
            "Quito after dark",
            "Quito al anochecer"
      ],
      [
            "andes-cuenca-sunset.webp",
            "Cuenca’s domes at sunset",
            "Cúpulas de Cuenca al atardecer"
      ],
      [
            "andes-cuenca-rooftops.webp",
            "Cuenca from above",
            "Cuenca desde las alturas"
      ],
      [
            "andes-cuenca-cathedral.webp",
            "The New Cathedral of Cuenca",
            "La Catedral Nueva de Cuenca"
      ],
      [
            "andes-cuenca-architecture.webp",
            "Historic architecture in Cuenca",
            "Arquitectura histórica de Cuenca"
      ],
      [
            "andes-banos-waterfall.webp",
            "Along the waterfall route",
            "Por la ruta de las cascadas"
      ],
      [
            "andes-banos-adventure.webp",
            "Paths beside the falls",
            "Senderos junto a las cascadas"
      ],
      [
            "andes-banos-basilica.webp",
            "The Basilica of Baños",
            "La basílica de Baños"
      ],
      [
            "andes-banos-volcano.webp",
            "Volcanic scenery around Baños",
            "Paisajes volcánicos alrededor de Baños"
      ],
      [
            "andes-banos-courtyard.webp",
            "A quiet courtyard in Baños",
            "Un tranquilo patio en Baños"
      ],
      [
            "andes-market-crafts.webp",
            "Andean textiles and crafts",
            "Tejidos y artesanías andinas"
      ],
      [
            "andes-market-produce.webp",
            "Fresh produce at the market",
            "Productos frescos del mercado"
      ],
      [
            "andes-market-local-flavors.webp",
            "Local flavors and traditions",
            "Sabores y tradiciones locales"
      ],
      [
            "andes-market-wool.webp",
            "Wool and natural fibers",
            "Lana y fibras naturales"
      ],
      [
            "andes-market-music.webp",
            "Music and craftsmanship",
            "Música y artesanía"
      ],
      [
            "andes-volcano-sunset.webp",
            "An Andean peak at sunset",
            "Una cumbre andina al atardecer"
      ],
      [
            "andes-cloud-mountains.webp",
            "Clouds over the highlands",
            "Nubes sobre las tierras altas"
      ],
      [
            "andes-cloud-forest-hike.webp",
            "Exploring the cloud forest",
            "Explorando el bosque nublado"
      ],
      [
            "andes-llamas.webp",
            "Llamas in the highlands",
            "Llamas en las tierras altas"
      ],
      [
            "andes-local-portrait.webp",
            "Andean clothing and traditions",
            "Vestimenta y tradiciones andinas"
      ],
      [
            "andes-ingapirca.webp",
            "The archaeological complex of Ingapirca",
            "El complejo arqueológico de Ingapirca"
      ],
      [
            "andes-cuenca-el-cajas.webp",
            "Lakes and páramo in El Cajas",
            "Lagunas y páramo en El Cajas"
      ],
      [
            "andes-hacienda-courtyard-blue.webp",
            "A colorful highland hacienda",
            "Una colorida hacienda andina"
      ],
      [
            "andes-hacienda-bedroom.webp",
            "A traditional hacienda guest room",
            "Una habitación de hacienda tradicional"
      ],
      [
            "andes-hacienda-dining-room.webp",
            "The hacienda dining room",
            "El comedor de la hacienda"
      ],
      [
            "andes-hacienda-interior.webp",
            "Inside a historic hacienda",
            "Interior de una hacienda histórica"
      ],
      [
            "andes-hacienda-horses.webp",
            "Horses and hacienda gardens",
            "Caballos y jardines de hacienda"
      ],
      [
            "andes-crater-lake.webp",
            "A highland crater lake",
            "Una laguna de cráter andina"
      ],
      [
            "andes-highland-volcano.webp",
            "Volcanoes along the Andean route",
            "Volcanes de la ruta andina"
      ]
],
    credit: "Hero photograph: Andres Medina / Unsplash"
  },
  {
    slug: "amazon",
    number: "03",
    name: "Amazon Rainforest",
    eyebrow: "Biodiversity & conservation",
    title: "Into the living Amazon.",
    short: "Canoe journeys, forest trails and encounters with local guides.",
    intro: "Where the forest leads.",
    detail: "Travel by canoe and trail with local guides, wildlife and carefully chosen lodges.",
    hero: "la-selva-aerial.jpg",
    heroWidths: [],
    heroPosition: "50% 50%",
    accent: "forest",
    experiences: [
      ["Guided walks", "Read the forest with guides who reveal the relationships hidden beneath the canopy."],
      ["Canoe journeys", "Move quietly along rainforest waterways and experience the landscape from the river."],
      ["Wildlife & birds", "Observe the extraordinary diversity of species that inhabit Ecuador's Amazon basin."],
      ["Cultural connection", "Include thoughtful experiences that place people and conservation within the same story."]
    ],
    storyImage: ["la-selva-1.jpg", "Canoe journey through the Amazon rainforest"],
    gallery: [
      ["la-selva-6.jpg", "Squirrel monkeys in the rainforest canopy"],
      ["la-selva-7.jpg", "Green lizard resting on a rainforest branch"],
      ["la-selva-5.jpg", "Local guide painting a traveler's face at the lodge"],
      ["la-selva-2.jpg", "Dining room overlooking the Amazon river"]
    ],
    credit: ""
  },
  {
    slug: "nono",
    number: "04",
    name: "Nono Cloud Forest",
    eyebrow: "A hidden Andean paradise",
    title: "Cloud forest, close to Quito.",
    short: "Hummingbirds, village life and forest trails in Nono.",
    intro: "A village in the clouds.",
    detail: "Hummingbirds, village life and forest trails, about an hour from Quito.",
    hero: "hero-nono",
    heroWidths: [1200, 2200],
    heroPosition: "50% 52%",
    accent: "jade",
    experiences: [
      ["One, two or four days", "Choose a day among the clouds or stay longer to explore the hummingbird route."],
      ["Active exploration", "Cycle, ride on horseback or walk part of the hummingbird route toward the Tandayapa Valley."],
      ["Birdlife", "Watch hummingbirds and visit a private bird sanctuary within the cloud-forest landscape."],
      ["Local life", "Meet residents, enjoy local gastronomy and stay overnight at Villa Doris Country House."]
    ],
    gallery: [
      ["nono-valley-wide.webp", "The green valley and village of Nono"],
      ["nono-house.webp", "Traditional architecture in Nono"],
      ["nono-hummingbird.webp", "Hummingbird in the Andean cloud forest"],
      ["nono-mural.webp", "Painted village wall in Nono"]
    ],
    credit: "Hero photograph: Chris Charles / Unsplash"
  }
];

export const villa = {
  title: "A home in the cloud forest.",
  intro: "Stay close to nature.",
  detail: "Gardens, local food and forest trails, about an hour from Quito.",
  highlights: [
    ["Nature at the door", "Gardens, mountain air and a landscape rich in birdlife surround the property."],
    ["Close to Quito", "Nono is about an hour from Quito."],
    ["Local hospitality", "The stay connects guests with Ecuadorian hospitality, food and nearby experiences."],
    ["Responsible travel", "The property is presented in the context of community development and responsible tourism."]
  ],
  gallery: [
    ["villa-doris-cottage.webp", "Stone cottage and red roof at Villa Doris"],
    ["villa-doris-terrace.webp", "The sunny terrace and main house at Villa Doris"],
    ["villa-doris-garden.webp", "Flower garden and paths at Villa Doris"],
    ["villa-doris-suite.webp", "Bright guest suite with garden views at Villa Doris"],
    ["villa-doris-dining.webp", "Dining room framed by windows and greenery"],
    ["villa-doris-living.webp", "Rustic living room with fireplace at Villa Doris"],
    ["villa-doris-bath.webp", "Bathroom with a freestanding tub and valley light"],
    ["villa-doris-room-view.webp", "Guest room looking toward the Nono landscape"],
    ["villa-doris-lawn.webp", "Wide lawn and mature trees in the Villa Doris garden"],
    ["villa-doris-patio.webp", "Garden patio tucked among the trees"],
    ["villa-doris-blue-bird.webp", "Blue bird among the branches near Villa Doris"],
    ["villa-doris-hummingbird.webp", "Hummingbird feeding from a pink flower in Nono"],
    ["villa-doris-valley.webp", "Green valley and mountain landscape surrounding Villa Doris"],
    ["villa-doris-bedroom.webp", "Cozy bedroom with timber ceiling at Villa Doris"],
    ["villa-doris-twin-room.webp", "Spacious twin room with timber beams and garden windows"]
  ]
};

export const pages = {
  home: {
    path: "/",
    title: "Tailor-made Ecuador & Galapagos journeys",
    description: "Private, tailor-made journeys through the Galapagos Islands, Ecuadorian Andes, Amazon rainforest and Nono Cloud Forest."
  },
  destinations: {
    path: "/destinations/",
    title: "Destinations in Ecuador & Galapagos",
    description: "Explore tailor-made journeys in Galapagos, the Andes and Highlands, the Amazon rainforest, and Nono Cloud Forest."
  },
  villa: {
    path: "/villa-doris/",
    title: "Villa Doris in Nono Cloud Forest",
    description: "Discover Villa Doris, a country house surrounded by nature in Ecuador's Chocó Andino cloud forest near Quito."
  },
  yacht: {
    path: "/yacht-anahi/",
    title: "Yacht Anahi in the Galapagos",
    description: "Explore the Galapagos aboard Yacht Anahi, with wildlife-led days, island landings and calm nights at sea."
  },
  endemic: {
    path: "/yacht-endemic/",
    title: "Endemic Yacht in the Galapagos",
    description: "Experience the Galapagos aboard Endemic, with elegant suites, open-air spaces and wildlife-led adventures."
  },
  grand: {
    path: "/yacht-grand-ocean-spray/",
    title: "Grand Ocean Spray in the Galapagos",
    description: "Discover the Golden Treasure Expedition aboard Grand Ocean Spray, with its verified eight-day Galapagos itinerary."
  },
  naturalist: {
    path: "/naturalist-expedition/",
    title: "Naturalist Expedition in the Galapagos",
    description: "Explore the Galapagos with wildlife-led landings, volcanic landscapes and time on the water."
  },
  darwins: {
    path: "/darwins-steps/",
    title: "Darwin's Steps from Santa Cruz",
    description: "A land-based Galapagos tour with a Santa Cruz base, wildlife, island landscapes and guided day excursions."
  },
b2b: {
    path: "/b2b-travel-partners/",
    title: "B2B Travel Partners",
    description: "Your trusted local partner in Ecuador."
  },
  about: {
    path: "/about/",
    title: "About Inca Holidays",
    description: "Meet Inca Holidays, a Quito-based travel company creating cultural, soft-adventure and tailor-made journeys for independent travelers and small groups."
  },
  plan: {
    path: "/plan-your-trip/",
    title: "Plan your tailor-made trip",
    description: "Tell Inca Holidays about your dates, interests and travel style to begin a custom Ecuador and Galapagos itinerary."
  },
  privacy: {
    path: "/privacy/",
    title: "Privacy notice",
    description: "How trip enquiry information is handled on the Inca Holidays website."
  },
  terms: {
    path: "/terms/",
    title: "Website terms",
    description: "Terms for using the Inca Holidays website and submitting travel enquiries."
  }
};
