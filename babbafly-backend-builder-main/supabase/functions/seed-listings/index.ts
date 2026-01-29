import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

const categoryIds = {
  electronics: '1c2a393d-8330-466e-abdb-5d93b982325c',
  fashion: 'aae0f4cf-e520-424f-9563-c8a769e8609d',
  'home-garden': 'd8dcec7e-5d2d-46db-b3b9-005dee414ef7',
  vehicles: '847e3a92-8f7a-4917-a794-a07cc0f9688d',
  sports: '03b2b4c6-693a-4ada-b2ed-63502ec9b159',
  books: 'cfbcffe2-7e2d-4316-834e-1b618d68497c',
  services: 'b598123f-1225-425f-b8e6-6b7d366870de',
  jobs: '0dee9c75-a7b5-4e87-a1c2-0a1fd6296f3c',
}

const locations = ['New York', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix', 'Philadelphia', 'San Antonio', 'San Diego', 'Dallas', 'San Jose', 'Austin', 'Jacksonville', 'Fort Worth', 'Columbus', 'Charlotte', 'Seattle', 'Denver', 'Boston', 'Detroit', 'Portland']

const sellerNames = ['TechGuru', 'StyleMaster', 'HomeExpert', 'AutoPro', 'FitLife', 'BookWorm', 'ServiceKing', 'CareerPro', 'ShopSmart', 'DealFinder', 'ValueHub', 'PrimeGoods', 'TrustSeller', 'QuickSale', 'TopChoice']

const electronicsItems = [
  { title: 'iPhone 15 Pro Max 256GB', desc: 'Brand new sealed iPhone 15 Pro Max with warranty', price: [999, 1299] },
  { title: 'Samsung Galaxy S24 Ultra', desc: 'Latest Samsung flagship phone, excellent condition', price: [899, 1199] },
  { title: 'MacBook Pro 16" M3 Pro', desc: 'Powerful laptop for professionals and creatives', price: [1999, 2499] },
  { title: 'Sony PlayStation 5', desc: 'PS5 console with controller, mint condition', price: [399, 499] },
  { title: 'Apple Watch Ultra 2', desc: 'Premium smartwatch with titanium case', price: [699, 899] },
  { title: 'iPad Pro 12.9" M2', desc: 'Large screen iPad perfect for work and entertainment', price: [899, 1199] },
  { title: 'Sony WH-1000XM5 Headphones', desc: 'Industry-leading noise canceling headphones', price: [299, 399] },
  { title: 'DJI Mini 3 Pro Drone', desc: 'Compact drone with 4K camera and obstacle avoidance', price: [599, 799] },
  { title: 'Nintendo Switch OLED', desc: 'Handheld gaming console with vibrant display', price: [299, 349] },
  { title: 'Dell XPS 15 Laptop', desc: 'Premium Windows laptop with OLED display', price: [1299, 1799] },
  { title: 'GoPro Hero 12 Black', desc: 'Action camera with stabilization', price: [349, 449] },
  { title: 'Bose QuietComfort Earbuds', desc: 'True wireless earbuds with ANC', price: [229, 299] },
  { title: 'Canon EOS R6 Mark II', desc: 'Professional mirrorless camera body', price: [2199, 2599] },
  { title: 'Samsung 65" OLED TV', desc: '4K OLED smart TV with vivid colors', price: [1499, 1999] },
  { title: 'Apple AirPods Pro 2', desc: 'Wireless earbuds with spatial audio', price: [199, 249] },
]

const fashionItems = [
  { title: 'Nike Air Jordan 1 Retro High', desc: 'Classic basketball sneakers in iconic colorway', price: [150, 350] },
  { title: 'Gucci Leather Belt', desc: 'Authentic designer belt with GG buckle', price: [350, 550] },
  { title: 'Levi\'s 501 Original Jeans', desc: 'Timeless denim jeans in classic fit', price: [59, 98] },
  { title: 'North Face Puffer Jacket', desc: 'Warm winter jacket with down insulation', price: [199, 299] },
  { title: 'Ray-Ban Aviator Sunglasses', desc: 'Classic aviator style with UV protection', price: [129, 189] },
  { title: 'Adidas Ultraboost Running Shoes', desc: 'Comfortable running shoes with boost technology', price: [140, 180] },
  { title: 'Louis Vuitton Neverfull Bag', desc: 'Iconic designer tote bag, gently used', price: [800, 1500] },
  { title: 'Zara Blazer Jacket', desc: 'Stylish blazer for office or casual wear', price: [79, 129] },
  { title: 'Calvin Klein Underwear Set', desc: 'Premium cotton underwear multipack', price: [35, 65] },
  { title: 'Patagonia Fleece Pullover', desc: 'Sustainable outdoor fleece jacket', price: [99, 149] },
  { title: 'Coach Leather Wallet', desc: 'Genuine leather bifold wallet', price: [89, 149] },
  { title: 'H&M Summer Dress', desc: 'Floral print casual summer dress', price: [29, 59] },
  { title: 'Tommy Hilfiger Polo Shirt', desc: 'Classic fit cotton polo in various colors', price: [49, 89] },
  { title: 'Nike Dri-FIT Running Shorts', desc: 'Breathable athletic shorts', price: [35, 55] },
  { title: 'Rolex Submariner Watch', desc: 'Luxury automatic dive watch', price: [8000, 15000] },
  { title: 'Burberry Scarf', desc: 'Iconic check pattern cashmere scarf', price: [350, 500] },
  { title: 'Converse Chuck Taylor All Star', desc: 'Classic canvas sneakers', price: [45, 75] },
  { title: 'Versace Medusa T-Shirt', desc: 'Designer cotton tee with logo', price: [200, 350] },
  { title: 'Canada Goose Expedition Parka', desc: 'Extreme cold weather jacket', price: [1000, 1400] },
  { title: 'Tiffany & Co Silver Bracelet', desc: 'Sterling silver chain bracelet', price: [250, 450] },
  { title: 'Prada Nylon Backpack', desc: 'Sleek designer backpack', price: [900, 1300] },
  { title: 'Polo Ralph Lauren Oxford Shirt', desc: 'Button-down dress shirt', price: [89, 129] },
  { title: 'Hermès Silk Scarf', desc: 'Luxury printed silk scarf', price: [400, 600] },
  { title: 'New Balance 990v5 Sneakers', desc: 'Premium made in USA sneakers', price: [175, 225] },
  { title: 'Chanel Classic Flap Bag', desc: 'Iconic quilted leather handbag', price: [5000, 8000] },
  { title: 'Lululemon Yoga Leggings', desc: 'High-waisted athletic leggings', price: [88, 128] },
  { title: 'Valentino Rockstud Heels', desc: 'Designer studded pumps', price: [800, 1100] },
  { title: 'Diesel Denim Jacket', desc: 'Distressed trucker jacket', price: [150, 250] },
  { title: 'Michael Kors Crossbody Bag', desc: 'Compact leather crossbody', price: [149, 249] },
  { title: 'Under Armour Sports Bra', desc: 'High support workout bra', price: [40, 60] },
]

const homeGardenItems = [
  { title: 'Dyson V15 Vacuum Cleaner', desc: 'Cordless vacuum with laser detection', price: [599, 749] },
  { title: 'KitchenAid Stand Mixer', desc: 'Professional grade stand mixer', price: [349, 449] },
  { title: 'Instant Pot Duo 8 Quart', desc: 'Multi-use pressure cooker', price: [79, 129] },
  { title: 'Philips Hue Starter Kit', desc: 'Smart LED lighting system', price: [149, 199] },
  { title: 'Ninja Air Fryer XL', desc: 'Large capacity air fryer', price: [129, 179] },
  { title: 'Herman Miller Aeron Chair', desc: 'Ergonomic office chair', price: [999, 1499] },
  { title: 'Roomba i7+ Robot Vacuum', desc: 'Self-emptying robot vacuum', price: [599, 799] },
  { title: 'Nespresso Vertuo Coffee Machine', desc: 'Premium espresso maker', price: [149, 229] },
  { title: 'Le Creuset Dutch Oven', desc: 'Enameled cast iron pot', price: [299, 399] },
  { title: 'Breville Smart Oven Air', desc: 'Convection toaster oven', price: [349, 449] },
  { title: 'Sonos Arc Soundbar', desc: 'Premium Dolby Atmos soundbar', price: [799, 899] },
  { title: 'Weber Genesis Gas Grill', desc: 'Outdoor propane BBQ grill', price: [899, 1199] },
  { title: 'Casper Original Mattress Queen', desc: 'Memory foam mattress', price: [995, 1295] },
  { title: 'Vitamix Professional Blender', desc: 'Commercial grade blender', price: [449, 599] },
  { title: 'Ring Video Doorbell Pro', desc: 'Smart doorbell with camera', price: [179, 249] },
]

const vehicleItems = [
  { title: '2022 Tesla Model 3', desc: 'Electric sedan with autopilot, low miles', price: [35000, 45000] },
  { title: '2021 Toyota Camry', desc: 'Reliable sedan with great fuel economy', price: [22000, 28000] },
  { title: '2020 Ford F-150', desc: 'Full-size pickup truck, 4x4', price: [35000, 45000] },
  { title: '2023 Honda CR-V', desc: 'Popular SUV with latest safety features', price: [32000, 38000] },
  { title: '2019 BMW 3 Series', desc: 'Luxury sport sedan, M Sport package', price: [28000, 35000] },
  { title: '2022 Chevrolet Silverado', desc: 'Heavy duty truck, towing package', price: [40000, 52000] },
  { title: 'Yamaha MT-07 Motorcycle', desc: 'Sport motorcycle, low mileage', price: [6000, 8000] },
  { title: '2021 Jeep Wrangler', desc: 'Off-road SUV, lifted with mods', price: [38000, 48000] },
  { title: '2020 Mercedes-Benz C-Class', desc: 'Elegant luxury sedan', price: [32000, 42000] },
  { title: 'Harley-Davidson Sportster', desc: 'Classic cruiser motorcycle', price: [8000, 12000] },
  { title: '2023 Hyundai Tucson', desc: 'Compact SUV with hybrid option', price: [28000, 35000] },
  { title: '2018 Audi A4', desc: 'Quattro AWD, premium plus', price: [22000, 28000] },
  { title: 'Honda Gold Wing', desc: 'Touring motorcycle, fully loaded', price: [15000, 22000] },
  { title: '2022 RAM 1500', desc: 'Crew cab pickup, Hemi V8', price: [42000, 55000] },
  { title: '2021 Lexus RX 350', desc: 'Luxury crossover SUV', price: [38000, 48000] },
]

const sportsItems = [
  { title: 'Peloton Bike+', desc: 'Connected exercise bike with classes', price: [1995, 2495] },
  { title: 'Bowflex SelectTech Dumbbells', desc: 'Adjustable weights 5-52.5 lbs', price: [349, 449] },
  { title: 'Callaway Rogue ST Driver', desc: 'Premium golf driver', price: [399, 549] },
  { title: 'Wilson Pro Staff Tennis Racket', desc: 'Professional grade racket', price: [199, 279] },
  { title: 'Schwinn IC4 Indoor Bike', desc: 'Stationary cycling bike', price: [799, 999] },
  { title: 'TaylorMade Stealth Irons Set', desc: 'Complete golf iron set', price: [899, 1199] },
  { title: 'Yeti Tundra 65 Cooler', desc: 'Premium insulated cooler', price: [325, 425] },
  { title: 'NordicTrack Treadmill', desc: 'Commercial grade home treadmill', price: [1299, 1799] },
  { title: 'Burton Custom Snowboard', desc: 'All-mountain snowboard', price: [499, 649] },
  { title: 'Trek Domane Road Bike', desc: 'Carbon fiber road bicycle', price: [2500, 4000] },
  { title: 'Titleist Pro V1 Golf Balls', desc: 'Premium golf balls dozen', price: [45, 55] },
  { title: 'Osprey Atmos Backpack', desc: 'Hiking backpack 65L', price: [250, 320] },
  { title: 'Garmin Fenix 7 Watch', desc: 'GPS multisport smartwatch', price: [599, 799] },
  { title: 'Rogue Power Rack', desc: 'Home gym squat rack', price: [495, 695] },
  { title: 'Concept2 Rowing Machine', desc: 'Indoor rower, gym quality', price: [900, 1100] },
]

const bookItems = [
  { title: 'The Complete Harry Potter Collection', desc: 'All 7 books hardcover box set', price: [99, 149] },
  { title: 'Atomic Habits by James Clear', desc: 'Bestselling self-help book, new', price: [15, 25] },
  { title: 'The Lord of the Rings Trilogy', desc: 'Illustrated deluxe edition', price: [75, 125] },
  { title: 'Kindle Paperwhite', desc: 'E-reader with 6.8" display', price: [119, 159] },
  { title: 'Stephen King Collection', desc: 'Set of 10 horror novels', price: [49, 89] },
  { title: 'Think and Grow Rich', desc: 'Classic business book, first edition', price: [20, 45] },
  { title: 'Game of Thrones Box Set', desc: 'Complete series 5 books', price: [45, 75] },
  { title: 'The Psychology of Money', desc: 'Finance bestseller, hardcover', price: [18, 28] },
  { title: 'Manga Collection Naruto', desc: 'Volumes 1-72 complete set', price: [299, 449] },
  { title: 'Rich Dad Poor Dad', desc: 'Personal finance classic', price: [12, 20] },
  { title: 'Encyclopedia Britannica Set', desc: 'Complete 32 volume set', price: [500, 800] },
  { title: 'The Art of War', desc: 'Leather bound collector edition', price: [35, 55] },
  { title: 'Childrens Picture Books Bundle', desc: '20 popular kids books', price: [40, 70] },
  { title: 'Cookbooks Collection', desc: 'Set of 5 bestselling cookbooks', price: [60, 100] },
  { title: 'Medical Textbooks Bundle', desc: 'Pre-med student essentials', price: [150, 250] },
]

const serviceItems = [
  { title: 'Professional House Cleaning', desc: 'Deep cleaning service, 3-4 hours', price: [100, 200] },
  { title: 'Moving & Delivery Service', desc: 'Local moving help, truck included', price: [150, 350] },
  { title: 'Home Repair Handyman', desc: 'General repairs and maintenance', price: [50, 150] },
  { title: 'Lawn Care & Landscaping', desc: 'Weekly lawn maintenance service', price: [40, 100] },
  { title: 'Personal Training Sessions', desc: 'Certified trainer, 5 session pack', price: [200, 400] },
  { title: 'Pet Sitting & Dog Walking', desc: 'Daily visits while you travel', price: [25, 50] },
  { title: 'Photography Session', desc: 'Professional photo shoot 2 hours', price: [150, 350] },
  { title: 'Tutoring Services', desc: 'Math, Science, English tutoring', price: [30, 60] },
  { title: 'Computer Repair & IT Support', desc: 'Virus removal, setup, troubleshoot', price: [50, 150] },
  { title: 'Plumbing Services', desc: 'Leak repair, installation', price: [75, 200] },
  { title: 'Electrical Work', desc: 'Licensed electrician services', price: [80, 250] },
  { title: 'Interior Painting', desc: 'Room painting, per room price', price: [200, 400] },
  { title: 'Auto Detailing', desc: 'Full car detail, interior/exterior', price: [100, 250] },
  { title: 'Music Lessons', desc: 'Piano/Guitar lessons, per hour', price: [40, 80] },
  { title: 'Tax Preparation Services', desc: 'Personal and small business', price: [100, 300] },
]

const jobItems = [
  { title: 'Software Engineer - Remote', desc: 'Full stack developer position, 100k-150k', price: [100000, 150000] },
  { title: 'Marketing Manager', desc: 'Lead marketing team, hybrid role', price: [70000, 95000] },
  { title: 'Registered Nurse', desc: 'Hospital nursing position, benefits', price: [60000, 85000] },
  { title: 'Sales Representative', desc: 'B2B sales, base + commission', price: [45000, 80000] },
  { title: 'Graphic Designer', desc: 'Creative agency position', price: [50000, 75000] },
  { title: 'Delivery Driver', desc: 'Local delivery, flexible hours', price: [35000, 50000] },
  { title: 'Restaurant Server', desc: 'Fine dining, tips included', price: [30000, 55000] },
  { title: 'Data Analyst', desc: 'Entry level analytics role', price: [55000, 75000] },
  { title: 'Construction Worker', desc: 'Experienced laborer needed', price: [40000, 60000] },
  { title: 'Customer Service Rep', desc: 'Call center, work from home', price: [35000, 45000] },
  { title: 'Warehouse Associate', desc: 'Fulfillment center, day shift', price: [32000, 42000] },
  { title: 'Real Estate Agent', desc: 'Licensed agents, commission based', price: [40000, 120000] },
  { title: 'Teacher - Elementary', desc: 'Full time teaching position', price: [45000, 65000] },
  { title: 'Accountant CPA', desc: 'Senior accountant role', price: [65000, 90000] },
  { title: 'Executive Assistant', desc: 'C-suite support, downtown office', price: [50000, 70000] },
]

const images = {
  electronics: [
    'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop',
  ],
  fashion: [
    'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=400&h=300&fit=crop',
  ],
  'home-garden': [
    'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1556909114-44e3e70034e2?w=400&h=300&fit=crop',
  ],
  vehicles: [
    'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop',
  ],
  sports: [
    'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1461896836934- voices-of-youth-3?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=400&h=300&fit=crop',
  ],
  books: [
    'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=400&h=300&fit=crop',
  ],
  services: [
    'https://images.unsplash.com/photo-1521791136064-7986c2920216?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1556761175-4b46a572b786?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=400&h=300&fit=crop',
  ],
  jobs: [
    'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&h=300&fit=crop',
  ],
}

const categoryItemsMap: Record<string, typeof electronicsItems> = {
  electronics: electronicsItems,
  fashion: fashionItems,
  'home-garden': homeGardenItems,
  vehicles: vehicleItems,
  sports: sportsItems,
  books: bookItems,
  services: serviceItems,
  jobs: jobItems,
}

function getRandomElement<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]
}

function getRandomPrice(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

function getRandomRating(): number {
  return Math.round((3.5 + Math.random() * 1.5) * 10) / 10
}

function generateListings(categorySlug: string, count: number) {
  const listings = []
  const items = categoryItemsMap[categorySlug]
  const categoryImages = images[categorySlug as keyof typeof images] || images.electronics
  const categoryId = categoryIds[categorySlug as keyof typeof categoryIds]

  for (let i = 0; i < count; i++) {
    const item = getRandomElement(items)
    const price = getRandomPrice(item.price[0], item.price[1])
    const listingImages = [getRandomElement(categoryImages), getRandomElement(categoryImages)]
    
    listings.push({
      title: `${item.title}${i > items.length ? ` #${i}` : ''}`,
      description: item.desc,
      price,
      location: getRandomElement(locations),
      category_id: categoryId,
      images: listingImages,
      is_featured: Math.random() < 0.1,
      rating: getRandomRating(),
      seller_name: getRandomElement(sellerNames),
      seller_avatar: `https://i.pravatar.cc/150?u=${Math.random()}`,
    })
  }

  return listings
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders })
  }

  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    const supabase = createClient(supabaseUrl, supabaseKey)

    console.log('Starting to seed listings...')

    // Check if already seeded
    const { count } = await supabase.from('listings').select('*', { count: 'exact', head: true })
    if (count && count > 100) {
      return new Response(JSON.stringify({ message: 'Already seeded', count }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      })
    }

    // Generate listings for each category
    const allListings = [
      ...generateListings('fashion', 700),
      ...generateListings('electronics', 80),
      ...generateListings('home-garden', 60),
      ...generateListings('vehicles', 50),
      ...generateListings('sports', 50),
      ...generateListings('books', 40),
      ...generateListings('services', 35),
      ...generateListings('jobs', 35),
    ]

    console.log(`Generated ${allListings.length} listings`)

    // Insert in batches of 100
    const batchSize = 100
    let inserted = 0
    
    for (let i = 0; i < allListings.length; i += batchSize) {
      const batch = allListings.slice(i, i + batchSize)
      const { error } = await supabase.from('listings').insert(batch)
      
      if (error) {
        console.error('Batch insert error:', error)
        throw error
      }
      
      inserted += batch.length
      console.log(`Inserted ${inserted}/${allListings.length}`)
    }

    return new Response(JSON.stringify({ 
      success: true, 
      message: `Seeded ${inserted} listings`,
      breakdown: {
        fashion: 700,
        electronics: 80,
        'home-garden': 60,
        vehicles: 50,
        sports: 50,
        books: 40,
        services: 35,
        jobs: 35,
      }
    }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    })

  } catch (error) {
    console.error('Error seeding listings:', error)
    const message = error instanceof Error ? error.message : 'Unknown error'
    return new Response(JSON.stringify({ error: message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    })
  }
})
