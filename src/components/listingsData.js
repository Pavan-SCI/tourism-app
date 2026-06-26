// Mock listings database for each service category
export const CATEGORY_LISTINGS = {
  'tailor-made-tours': [
    {
      id: 'tmt-heritage',
      title: 'Ancient Kingdoms & Cultural Explorer',
      duration: '7 - 10 Days',
      difficulty: 'Easy',
      summary: 'Explore Sri Lanka\'s UNESCO-listed ancient cities, temples, and village life with a private guide.',
      highlights: [
        'Climb Sigiriya Rock Fortress at sunrise',
        'Explore the ancient ruins of Polonnaruwa by bicycle',
        'Visit the Sacred Temple of the Tooth Relic in Kandy',
        'Traditional cooking class in a rural Hiriwadunna village'
      ],
      priceRange: 'Premium / Luxury customisable',
      bestSeason: 'Year-round (Dry season: Dec - Apr & Jul - Sep)',
      tags: ['Culture', 'UNESCO', 'Family']
    },
    {
      id: 'tmt-nature',
      title: 'Wildlife Safari & Lush Highlands Escape',
      duration: '8 - 12 Days',
      difficulty: 'Moderate',
      summary: 'Journey through misty tea valleys, scale scenic peaks, and track leopards in their wild habitat.',
      highlights: [
        'Private jeep safari in Yala National Park to spot leopards',
        'Scenic colonial-era train ride from Kandy to Ella',
        'Hike to World\'s End in Horton Plains National Park',
        'Private tour of a working tea plantation and factory'
      ],
      priceRange: 'Eco-Luxury / Premium customisable',
      bestSeason: 'Dec - Aug',
      tags: ['Nature', 'Wildlife', 'Adventure']
    },
    {
      id: 'tmt-surf-wellness',
      title: 'Coastal Surf, Yoga & Wellness Sanctuary',
      duration: '6 - 10 Days',
      difficulty: 'Easy',
      summary: 'Rejuvenate your soul with Ayurveda therapy, beach yoga sessions, and beginner-to-advanced surf lessons.',
      highlights: [
        'Daily yoga sessions overlooking the ocean in Hiriketiya',
        'Personalised Ayurvedic consultation and daily body massages',
        'Private surf lessons with certified instructors in Weligama',
        'Whale watching yacht charter in Mirissa'
      ],
      priceRange: 'Boutique / Wellness customisable',
      bestSeason: 'Nov - Apr (West & South Coast), May - Sep (East Coast)',
      tags: ['Wellness', 'Beach', 'Surf']
    }
  ],

  'one-day-tours': [
    {
      id: 'odt-sigiriya',
      title: 'Sigiriya Rock & Dambulla Cave Temple Day Tour',
      duration: '12 Hours',
      price: '$65',
      unit: 'per person',
      summary: 'Witness the iconic "Lion Rock" fortress and marvel at the 2,000-year-old rock temple murals.',
      highlights: [
        'Climb the 200m high Sigiriya Rock Fortress',
        'Marvel at the ancient frescoes and lion paws ruins',
        'Explore the Golden Cave Temple complex in Dambulla',
        'Authentic Sri Lankan buffet lunch served in a clay hut'
      ],
      includes: [
        'Private roundtrip transport in air-conditioned car',
        'Certified English-speaking guide/chauffeur',
        'All entrance tickets & taxes',
        'Bottled drinking water throughout the day'
      ],
      schedule: 'Pick up at 6:30 AM | Return at 6:30 PM'
    },
    {
      id: 'odt-galle',
      title: 'Galle Dutch Fort & Southern Coast Day Tour',
      duration: '10 Hours',
      price: '$55',
      unit: 'per person',
      summary: 'Walk the historic cobblestone streets of Galle Fort and witness stilt fishermen on the southern shore.',
      highlights: [
        'Guided walking tour of the 17th-century Galle Dutch Fort',
        'Watch traditional stilt fishermen in Koggala',
        'Explore a local Sea Turtle Hatchery & Conservation project',
        'Scenic mangrove boat safari on the Madu River in Balapitiya'
      ],
      includes: [
        'Private transport in AC sedan',
        'Experienced driver-guide',
        'Madu River boat safari tickets',
        'Turtle sanctuary entrance fees'
      ],
      schedule: 'Pick up at 7:30 AM | Return at 5:30 PM'
    },
    {
      id: 'odt-kandy',
      title: 'Kandy Royal Heritage & Botanical Gardens Tour',
      duration: '10 Hours',
      price: '$50',
      unit: 'per person',
      summary: 'Discover the cultural capital of Sri Lanka, visit Kandy temple, and stroll through royal botanic gardens.',
      highlights: [
        'Pay homage at the Sacred Temple of the Tooth Relic',
        'Walk through the exotic Royal Botanical Gardens, Peradeniya',
        'Panoramic view of the city from the Bahirawakanda Buddha statue',
        'Visit a tea factory with a premium tea tasting session'
      ],
      includes: [
        'Private AC transport',
        'Local guide services',
        'Entrance tickets to Tooth Temple & Botanic Gardens',
        'Traditional Kandyan cultural dance show ticket'
      ],
      schedule: 'Pick up at 7:00 AM | Return at 5:00 PM'
    },
    {
      id: 'odt-udawalawe',
      title: 'Udawalawe Wildlife Safari Day Tour',
      duration: '12 Hours',
      price: '$85',
      unit: 'per person',
      summary: 'Meet orphaned baby elephants and spot dozens of wild Asian elephants in their natural habitat.',
      highlights: [
        '3-Hour private 4x4 jeep safari in Udawalawe National Park',
        'Observe feeding time for baby elephants at the Elephant Transit Home',
        'Spot wild elephants, crocodiles, deer, and colorful waterbirds',
        'Relaxing countryside drive with lunch overlooking the lake'
      ],
      includes: [
        'Private transport from coastal hotels',
        'Dedicated 4x4 safari jeep with experienced driver-tracker',
        'Park entry permits & fees',
        'Tickets to the Elephant Transit Home'
      ],
      schedule: 'Pick up at 6:00 AM | Return at 6:00 PM'
    }
  ],

  'itinerary-tours': [
    {
      id: 'it-classic',
      title: 'Classic Sri Lanka Essentials',
      duration: '8 Days / 7 Nights',
      price: '$680',
      unit: 'per person',
      summary: 'The ultimate route for first-time visitors, covering cultural landmarks, tea estates, and wild safaris.',
      route: 'Colombo → Sigiriya → Kandy → Nuwara Eliya → Yala → Galle → Colombo',
      accommodation: 'Handpicked 3-star or 4-star boutique hotels',
      days: [
        { day: 'Day 1', title: 'Arrival & Colombo City Drive' },
        { day: 'Day 2', title: 'Dambulla Caves & Sigiriya Horizon Sunset' },
        { day: 'Day 3', title: 'Sigiriya Rock Climb & Spice Garden to Kandy' },
        { day: 'Day 4', title: 'Temple of the Tooth & Scenic Train to Nuwara Eliya' },
        { day: 'Day 5', title: 'Tea Estate Walk & Drive to Yala' },
        { day: 'Day 6', title: 'Leopard Safari in Yala & Travel to Galle Coast' },
        { day: 'Day 7', title: 'Galle Dutch Fort Tour & Sandy Beach Relaxing' },
        { day: 'Day 8', title: 'Depart via Colombo Airport' }
      ]
    },
    {
      id: 'it-wild',
      title: 'Wild Peaks, Safaris & Secret Beaches',
      duration: '10 Days / 9 Nights',
      price: '$850',
      unit: 'per person',
      summary: 'An active tour designed for nature lovers and adventurers. Features rafting, hiking, and safaris.',
      route: 'Colombo → Kitulgala → Ella → Yala → Mirissa → Hikkaduwa → Colombo',
      accommodation: 'Premium eco-lodges, treehouses, and beachfront resorts',
      days: [
        { day: 'Day 1', title: 'Arrival & Relax in Negombo beach' },
        { day: 'Day 2', title: 'White-Water Rafting in Kitulgala Forest' },
        { day: 'Day 3', title: 'Travel to Ella & Hike Little Adams Peak' },
        { day: 'Day 4', title: 'Ella Rock Trek & Nine Arch Bridge Lookout' },
        { day: 'Day 5', title: 'Ravana Falls & Afternoon Drive to Yala' },
        { day: 'Day 6', title: 'Full Day Yala Safari with Picnic Lunch' },
        { day: 'Day 7', title: 'Move to Mirissa Beach & Surf Lessons' },
        { day: 'Day 8', title: 'Early Morning Whale Watching Cruise' },
        { day: 'Day 9', title: 'Snorkeling with Sea Turtles in Hikkaduwa' },
        { day: 'Day 10', title: 'Departure' }
      ]
    },
    {
      id: 'it-luxury',
      title: 'Tropical Romance & Luxury Wellness Escape',
      duration: '8 Days / 7 Nights',
      price: '$1,150',
      unit: 'per person',
      summary: 'Curated for honeymooners and wellness seekers, featuring high-end boutique retreats and premium tours.',
      route: 'Colombo → Tea Hills → Tangalle Coast → Weligama Beach → Colombo',
      accommodation: '5-star luxury boutique resorts and eco-villas',
      days: [
        { day: 'Day 1', title: 'Arrive Colombo & Private Transfer to Luxury Hotel' },
        { day: 'Day 2', title: 'Helicopter Transfer / Drive to Tea Hills Estate' },
        { day: 'Day 3', title: 'Couples Ayurvedic Massage & Tea Tasting' },
        { day: 'Day 4', title: 'Transfer to Secluded Beach Resort in Tangalle' },
        { day: 'Day 5', title: 'Candlelight Dinner on the Beach sands' },
        { day: 'Day 6', title: 'Private Catamaran Cruise in Weligama' },
        { day: 'Day 7', title: 'Galle Fort Heritage Walk & Boutique Shopping' },
        { day: 'Day 8', title: 'Departure transfer' }
      ]
    }
  ],

  'bike-rental': [
    {
      id: 'bike-dio',
      name: 'Honda Dio 110cc',
      category: 'Scooter (Automatic)',
      price: '$10',
      unit: 'per day',
      specs: {
        engine: '109.2 cc (Automatic)',
        mileage: '48 - 52 km/L',
        fuelCap: '5.3 Litres',
        weight: '105 kg'
      },
      description: 'The absolute favorite scooter in Sri Lanka. Lightweight, fully automatic, and extremely easy to ride. Perfect for coasting along Galle, Mirissa, and Weligama beach roads.',
      features: ['2 Helmets included', 'Under-seat storage space', 'Phone mount with charger', 'Unlimited mileage'],
      image: '/images/bike-dio.jpg',
      badge: 'Most Popular'
    },
    {
      id: 'bike-fz',
      name: 'Yamaha FZ-S 150cc',
      category: 'Street Bike (Manual)',
      price: '$18',
      unit: 'per day',
      specs: {
        engine: '149 cc (5-Speed Manual)',
        mileage: '40 - 45 km/L',
        fuelCap: '12 Litres',
        weight: '137 kg'
      },
      description: 'A comfortable and stable street bike with a thick pillion seat and dual disk brakes. Ideal for long highway cruising and riding up the winding roads of Kandy and Ella.',
      features: ['2 Full-face helmets', 'Heavy-duty rear luggage rack', 'Comprehensive insurance', 'Mobile phone holder'],
      image: '/images/bike-fz.jpg',
      badge: 'Comfort Cruise'
    },
    {
      id: 'bike-xr',
      name: 'Honda XR 150cc',
      category: 'Dual Sport (Manual)',
      price: '$25',
      unit: 'per day',
      specs: {
        engine: '149.1 cc (5-Speed Manual)',
        mileage: '38 - 42 km/L',
        fuelCap: '12 Litres',
        weight: '129 kg'
      },
      description: 'Built for adventure. High ground clearance, off-road knobby tires, and long-travel suspension make this bike perfect for exploring country trails, tea estate tracks, and Ella mountains.',
      features: ['Off-road safety helmets', 'Rear metal carrier rack', 'High-clearance suspension', '24/7 Roadside breakdown cover'],
      image: '/images/bike-xr.jpg',
      badge: 'Adventure Ready'
    },
    {
      id: 'bike-bullet',
      name: 'Royal Enfield Classic 350cc',
      category: 'Cruiser (Manual)',
      price: '$38',
      unit: 'per day',
      specs: {
        engine: '349 cc (5-Speed Manual)',
        mileage: '32 - 35 km/L',
        fuelCap: '13 Litres',
        weight: '195 kg'
      },
      description: 'The ultimate touring experience. Ride with unmatched retro style and a deep thumping engine. Extremely popular for long-distance cruising across Sri Lanka\'s scenic landscapes.',
      features: ['Premium leather helmets', 'Waterproof saddlebags', 'Heavy crash guard', 'Retro aesthetic styling'],
      image: '/images/bike-bullet.jpg',
      badge: 'Ultimate Cruiser'
    }
  ],

  'car-rental': [
    {
      id: 'car-wagonr',
      name: 'Suzuki Wagon R (Hybrid)',
      category: 'Economy Hatchback',
      priceSelfDrive: '$25',
      priceChauffeur: '$45',
      unit: 'per day',
      specs: {
        seats: '4 Seats',
        luggage: '1 Large, 1 Small bag',
        engine: '660cc Hybrid (Auto)',
        fuelType: 'Petrol (Extremely Eco)'
      },
      description: 'Compact, hybrid hatchback. Outstanding fuel economy and easy maneuvering through busy streets. Best for couples or solo travelers planning short journeys or city travel.',
      features: ['Ice-cold Air Conditioning', 'Bluetooth touch audio system', 'Reverse camera assistance', 'Full insurance cover']
    },
    {
      id: 'car-axio',
      name: 'Toyota Corolla Axio (Hybrid)',
      category: 'Comfort Sedan',
      priceSelfDrive: '$35',
      priceChauffeur: '$55',
      unit: 'per day',
      specs: {
        seats: '5 Seats',
        luggage: '2 Large, 1 Small bag',
        engine: '1500cc Hybrid (Auto)',
        fuelType: 'Petrol (Highly efficient)'
      },
      description: 'A spacious and comfortable family sedan with smooth hybrid power. Excellent boot space and quiet ride. Perfect for touring across the island in complete comfort.',
      features: ['Dual-zone climate control', 'Spacious leather interior', 'Active lane departure sensor', 'Premium audio system']
    },
    {
      id: 'car-prado',
      name: 'Toyota Land Cruiser Prado',
      category: 'Premium 4WD SUV',
      priceSelfDrive: '$75',
      priceChauffeur: '$95',
      unit: 'per day',
      specs: {
        seats: '7 Seats',
        luggage: '4 Large, 2 Small bags',
        engine: '2700cc 4WD (Auto)',
        fuelType: 'Diesel (Powerful)'
      },
      description: 'Premium luxury and go-anywhere capability. High ground clearance, double-wishbone suspension, and 4WD. Perfect for large families and tackling off-highway mountain tracks in Ella or Yala borders.',
      features: ['Dual AC front & back', 'Sunroof and leather seats', 'Excellent mountain climbing capability', 'GPS navigation console']
    },
    {
      id: 'car-kdh',
      name: 'Toyota Hiace KDH Luxury Van',
      category: 'Passenger Van',
      priceSelfDrive: 'N/A',
      priceChauffeur: '$80',
      unit: 'per day',
      specs: {
        seats: '10 - 14 Seats',
        luggage: '6 Large, 4 Small bags',
        engine: '3000cc Turbo Diesel (Auto)',
        fuelType: 'Diesel'
      },
      description: 'The gold standard for tourist groups and large family travel. High roof, fully adjustable luxury seats, and powerful cooling dual AC. Available only with our English-speaking professional chauffeur.',
      features: ['Reclining passenger seats', 'Individual air vents for all rows', 'Dedicated experienced tour chauffeur', 'Large luggage space']
    }
  ],

  'hotel-booking': [
    {
      id: 'ht-mansion',
      name: 'Galle Fort Heritage Mansion',
      type: 'Luxury Boutique Villa',
      location: 'Galle Dutch Fort',
      priceRange: '$180 - $350',
      unit: 'per night',
      rating: 5,
      amenities: ['Swimming Pool', 'Ayurvedic Spa', 'Free Wi-Fi', 'AC Rooms', 'Fine Dining Restaurant', '24h Butler'],
      description: 'A beautifully restored 18th-century Dutch colonial mansion inside the historic Galle Fort. Exudes antique charm with modern luxury, four-poster canopy beds, and high timbered ceilings.',
      highlights: ['Located in the heart of Galle Fort', 'Gourmet breakfast included', 'Personal butler service']
    },
    {
      id: 'ht-treehouse',
      name: 'Ella Ridge Wilderness Treehouses',
      type: 'Eco-Luxury Nature Lodge',
      location: 'Ella Mountains',
      priceRange: '$120 - $220',
      unit: 'per night',
      rating: 4.8,
      amenities: ['Panoramic View Deck', 'Private Outdoor Jacuzzi', 'Wi-Fi', 'Hot water shower', 'Mini-bar', 'Room service'],
      description: 'Stunning luxury treehouses elevated on wooden stilts among the canopy of Ella Forest. Spot birds and monkeys from your private balcony with breathtaking views of the Ella Gap valley.',
      highlights: ['Private balcony with jacuzzi', 'Guided morning hike included', 'Eco-friendly organic cuisine']
    },
    {
      id: 'ht-beachfront',
      name: 'Mirissa Secret Beach Club & Resort',
      type: 'Beachfront Boutique Resort',
      location: 'Mirissa Coastal Bay',
      priceRange: '$150 - $280',
      unit: 'per night',
      rating: 4.9,
      amenities: ['Private Beach Access', 'Infinity Pool', 'Cocktail Beach Bar', 'Free Wi-Fi', 'Air Conditioning', 'Surfboard Rental'],
      description: 'A quiet coastal sanctuary hidden inside a secluded bay in Mirissa. Walk directly onto soft white sands. Perfect for relaxing beach days, sunset drinks, and learning to surf.',
      highlights: ['Direct beach step-out access', 'Infinity pool overlooking sunset', 'Complimentary afternoon beach yoga']
    },
    {
      id: 'ht-sanctuary',
      name: 'Kandy Royal Hills Sanctuary',
      type: 'Premium Cultural Retreat',
      location: 'Kandy Forest Reserves',
      priceRange: '$100 - $190',
      unit: 'per night',
      rating: 4.7,
      amenities: ['Hilltop Outdoor Pool', 'Yoga Pavillion', 'Organic Garden Kitchen', 'Wi-Fi', 'AC Rooms', 'Fitness Gym'],
      description: 'Perched high on Kandy\'s hills overlooking the Knuckles mountain range. Surrounded by peaceful spice gardens, this sanctuary is only a 10-minute drive from the Temple of the Tooth.',
      highlights: ['Breathtaking panoramic forest views', 'Traditional herbal tea garden', 'Complimentary shuttle to Kandy city']
    }
  ]
};
