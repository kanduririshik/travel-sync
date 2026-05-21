const touristPlaces = [
  {
    id: "goa-beaches",
    name: "Goa Beaches",
    city: "Goa",
    country: "India",
    category: "Beach",
    budget: "medium",
    estimatedCost: 18000,
    rating: 4.8,
    bestTime: "November to February",
    image:
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=80",
    shortDescription: "Sunny beaches, seafood cafes, forts, and relaxed coastal nightlife.",
    description:
      "Goa is ideal for travelers who want beaches, Portuguese heritage, water sports, flea markets, and seafood without planning a complicated trip.",
    highlights: ["Baga Beach", "Fort Aguada", "Dudhsagar Falls", "Anjuna Market"]
  },
  {
    id: "jaipur-heritage",
    name: "Jaipur Heritage Trail",
    city: "Jaipur",
    country: "India",
    category: "Heritage",
    budget: "medium",
    estimatedCost: 15000,
    rating: 4.7,
    bestTime: "October to March",
    image:
      "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1200&q=80",
    shortDescription: "Royal forts, pink streets, bazaars, and traditional Rajasthani food.",
    description:
      "Jaipur is a budget-friendly heritage city with forts, palaces, colorful markets, museums, and easy local transport options.",
    highlights: ["Hawa Mahal", "Amber Fort", "City Palace", "Johari Bazaar"]
  },
  {
    id: "manali-mountains",
    name: "Manali Mountain Escape",
    city: "Manali",
    country: "India",
    category: "Mountain",
    budget: "low",
    estimatedCost: 12000,
    rating: 4.6,
    bestTime: "March to June",
    image:
      "https://images.unsplash.com/photo-1597074866923-dc0589150358?auto=format&fit=crop&w=1200&q=80",
    shortDescription: "Snow views, cafes, adventure sports, and peaceful mountain stays.",
    description:
      "Manali is a favorite mountain destination for students and backpackers, offering scenic valleys, treks, snow activities, and budget stays.",
    highlights: ["Solang Valley", "Hadimba Temple", "Old Manali", "Rohtang Pass"]
  },
  {
    id: "kerala-backwaters",
    name: "Kerala Backwaters",
    city: "Alleppey",
    country: "India",
    category: "Nature",
    budget: "high",
    estimatedCost: 24000,
    rating: 4.9,
    bestTime: "September to March",
    image:
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=80",
    shortDescription: "Houseboats, coconut groves, calm canals, and traditional meals.",
    description:
      "The Kerala backwaters are perfect for slow travel, nature photography, houseboat stays, and experiencing village life along the water.",
    highlights: ["Houseboat Cruise", "Vembanad Lake", "Marari Beach", "Village Walks"]
  },
  {
    id: "varanasi-ghats",
    name: "Varanasi Ghats",
    city: "Varanasi",
    country: "India",
    category: "Spiritual",
    budget: "low",
    estimatedCost: 9000,
    rating: 4.5,
    bestTime: "October to March",
    image:
      "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=1200&q=80",
    shortDescription: "Ancient ghats, boat rides, temples, street food, and evening aarti.",
    description:
      "Varanasi offers a deep cultural and spiritual travel experience with affordable stays, historic lanes, river views, and local food.",
    highlights: ["Dashashwamedh Ghat", "Kashi Vishwanath Temple", "Ganga Aarti", "Boat Ride"]
  },
  {
    id: "andaman-islands",
    name: "Andaman Island Hopping",
    city: "Port Blair",
    country: "India",
    category: "Island",
    budget: "high",
    estimatedCost: 32000,
    rating: 4.8,
    bestTime: "October to May",
    image:
      "https://images.unsplash.com/photo-1586500036706-41963de24d8b?auto=format&fit=crop&w=1200&q=80",
    shortDescription: "Clear blue water, coral beaches, scuba diving, and island ferries.",
    description:
      "Andaman is a premium tropical trip for beach lovers, divers, and explorers who want clean beaches and island activities.",
    highlights: ["Havelock Island", "Radhanagar Beach", "Cellular Jail", "Scuba Diving"]
  }
];

const hotels = [
  {
    id: "hotel-goa-breeze",
    name: "Goa Breeze Inn",
    destination: "Goa",
    pricePerNight: 2800,
    budgetLevel: "medium",
    rating: 4.4,
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=80",
    facilities: ["Breakfast", "Wi-Fi", "Beach access"]
  },
  {
    id: "hotel-jaipur-palace",
    name: "Pink City Palace Stay",
    destination: "Jaipur",
    pricePerNight: 2200,
    budgetLevel: "medium",
    rating: 4.5,
    image:
      "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=900&q=80",
    facilities: ["Rooftop cafe", "Wi-Fi", "Local tours"]
  },
  {
    id: "hotel-manali-hostel",
    name: "Manali Backpacker Hostel",
    destination: "Manali",
    pricePerNight: 900,
    budgetLevel: "low",
    rating: 4.2,
    image:
      "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=900&q=80",
    facilities: ["Dorms", "Bonfire", "Cafe"]
  },
  {
    id: "hotel-kerala-houseboat",
    name: "Alleppey Houseboat Retreat",
    destination: "Alleppey",
    pricePerNight: 6500,
    budgetLevel: "high",
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=900&q=80",
    facilities: ["Meals", "Lake view", "Private deck"]
  },
  {
    id: "hotel-varanasi-ghat",
    name: "Ghat View Guest House",
    destination: "Varanasi",
    pricePerNight: 1200,
    budgetLevel: "low",
    rating: 4.1,
    image:
      "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=900&q=80",
    facilities: ["River view", "Wi-Fi", "Walking tours"]
  },
  {
    id: "hotel-andaman-resort",
    name: "Blue Lagoon Island Resort",
    destination: "Andaman",
    pricePerNight: 7800,
    budgetLevel: "high",
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=900&q=80",
    facilities: ["Pool", "Beach access", "Diving desk"]
  }
];

const activities = [
  {
    id: "activity-scuba",
    name: "Scuba Diving",
    destination: "Andaman",
    category: "Adventure",
    cost: 4500,
    duration: "3 hours",
    image:
      "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=900&q=80",
    description: "Dive into vibrant reefs with expert instructors and premium gear.",
    difficulty: "Moderate",
    bestTime: "November to April",
    highlights: ["Expert Guides", "Underwater Photos", "Safety Equipment", "Coral Reefs"],
    detailedDescription: "Experience the ultimate underwater adventure in Andaman's pristine waters. You'll dive alongside majestic sea turtles, explore vibrant coral gardens, and swim through schools of exotic tropical fish, all under the close supervision of PADI-certified professionals.",
    safetyInfo: "PADI certified guide accompaniment, mandatory medical self-declaration, life jackets for surface intervals, pre-dive safety briefing.",
    includedFeatures: ["Scuba Gear Rental", "Underwater Video/Photos", "Boat Transfer to Reef", "Light Snacks & Drinking Water"]
  },
  {
    id: "activity-jaipur-food",
    name: "Jaipur Food Walk",
    destination: "Jaipur",
    category: "Food",
    cost: 1200,
    duration: "2 hours",
    image:
      "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=80",
    description: "Taste kachori, lassi, sweets, and local snacks in old city lanes.",
    difficulty: "Easy",
    bestTime: "October to March",
    highlights: ["Sample 6+ heritage street foods", "Walk through historic bazaars", "Learn about Rajasthani spices", "Visit a century-old sweet shop"],
    detailedDescription: "Embark on a culinary journey through the pink city's bustling streets. Guided by a local expert, you'll sample Jaipur's most iconic sweet and savory treats, including freshly-fried Pyaaz Kachoris, creamy Lassies in clay cups, and traditional royal desserts.",
    safetyInfo: "Bottled mineral water provided, hygiene-vetted street vendors, walking in pedestrian-friendly zones, alert guide for traffic.",
    includedFeatures: ["Local Food Historian Guide", "6+ Food & Drink Tastings", "Mineral Water", "Digital Recipe Sheet"]
  },
  {
    id: "activity-manali-trek",
    name: "Short Mountain Trek",
    destination: "Manali",
    category: "Adventure",
    cost: 1800,
    duration: "1 day",
    image:
      "https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=900&q=80",
    description: "Trek through pine forests and scenic hill trails with local guides.",
    difficulty: "Challenging",
    bestTime: "April to June, September to November",
    highlights: ["Mountain Views", "Local Guide", "Adventure Trail", "Camping"],
    detailedDescription: "Trek along the scenic ridges of Manali's surrounding mountains. Breathe in the crisp, alpine air as you walk through dense cedar and pine forests, finally emerging at a spectacular viewpoint offering 360-degree views of snow-capped peaks.",
    safetyInfo: "First-aid kit equipped guide, sturdy hiking shoes required, weather updates checked hourly, emergency evacuation plan.",
    includedFeatures: ["Experienced Mountain Guide", "Packed Hot Lunch & Energy Bars", "Trekking Poles (on request)", "Permit Fees Included"]
  },
  {
    id: "activity-goa-kayak",
    name: "Backwater Kayaking",
    destination: "Goa",
    category: "Water Sports",
    cost: 1500,
    duration: "2 hours",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80",
    description: "Paddle through calm water routes near mangroves and villages.",
    difficulty: "Easy",
    bestTime: "October to May",
    highlights: ["Paddle through mangrove tunnels", "Bird watching opportunities", "Premium sit-on-top kayaks", "Safety boat companion"],
    detailedDescription: "Navigate the tranquil backwaters and winding mangrove canals of Goa. This peaceful guided paddling experience lets you escape the crowded beaches to discover local bird species, serene traditional fishing villages, and lush tropical flora.",
    safetyInfo: "Mandatory life jacket at all times, backup rescue boat active, sun protective gear recommended, basic swimming capability preferred.",
    includedFeatures: ["Premium Single/Tandem Kayak", "Life Jacket & Dry Bag", "Experienced Kayaking Guide", "Refreshments & Coconut Water"]
  },
  {
    id: "activity-varanasi-boat",
    name: "Sunrise Boat Ride",
    destination: "Varanasi",
    category: "Culture",
    cost: 700,
    duration: "1 hour",
    image:
      "https://images.unsplash.com/photo-1627894483216-2138af692e32?auto=format&fit=crop&w=900&q=80",
    description: "Watch sunrise over the ghats with a local guide explaining the city.",
    difficulty: "Easy",
    bestTime: "October to March",
    highlights: ["Witness morning Ganga Aarti", "Scenic sunrise photography", "Historical commentary by local guide", "Floating flower clay lamps"],
    detailedDescription: "Watch the ancient city of Varanasi wake up from the best vantage point possible—the holy Ganges River. Experience the serene morning mist, see the soft golden light reflect on the majestic stone ghats, and witness daily spiritual rituals.",
    safetyInfo: "Strict capacity limits per boat, life jackets available onboard, early morning temperatures are low (carry light layers).",
    includedFeatures: ["1-Hour Boat Ride", "Professional Storyteller Guide", "Traditional Flower Offering", "Hot Masala Chai"]
  },
  {
    id: "activity-kerala-cooking",
    name: "Kerala Cooking Class",
    destination: "Alleppey",
    category: "Food",
    cost: 2200,
    duration: "3 hours",
    image:
      "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=900&q=80",
    description: "Learn simple local recipes using coconut, spices, rice, and vegetables.",
    difficulty: "Easy",
    bestTime: "All year round",
    highlights: ["Hands-on culinary session", "Learn traditional spice blending", "Complimentary spice kit", "Eat the prepared feast"],
    detailedDescription: "Discover the secrets of Keralan home cooking in a charming riverside kitchen. Guided by a local home chef, you will master the art of using fresh coconut, curry leaves, and local spices to prepare a delicious multi-course traditional meal served on a banana leaf.",
    safetyInfo: "Kitchen safety guidelines explained, allergen-friendly alternatives available, clean sanitized workstation for every participant.",
    includedFeatures: ["Hands-on Cooking with Home Chef", "All Ingredients & Aprons", "3-Course Lunch Feast", "Take-home Recipe Booklet"]
  }
];

// Simulated fetch helper for local travel content.
function mockFetch(data, delay = 600) {
  return new Promise(function apiPromise(resolve) {
    setTimeout(function finishRequest() {
      resolve(data);
    }, delay);
  });
}

export function fetchTouristPlaces() {
  return mockFetch(touristPlaces);
}

export function fetchHotels() {
  return mockFetch(hotels);
}

export function fetchActivities() {
  return mockFetch(activities);
}

export function fetchPlaceById(id) {
  return new Promise(function apiPromise(resolve, reject) {
    setTimeout(function finishRequest() {
      const place = touristPlaces.find(function matchPlace(item) {
        return item.id === id;
      });

      if (place) {
        resolve(place);
      } else {
        reject(new Error("Place not found"));
      }
    }, 500);
  });
}
