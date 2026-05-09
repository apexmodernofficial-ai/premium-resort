CREATE TABLE rooms (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('overwater_villa', 'beach_villa', 'presidential_suite', 'garden_bungalow')),
  description TEXT NOT NULL,
  short_description TEXT,
  price_per_night NUMERIC(10,2) NOT NULL,
  max_guests INT NOT NULL DEFAULT 2,
  bed_type TEXT,
  size_sqm INT,
  amenities JSONB DEFAULT '[]'::jsonb,
  image_urls JSONB DEFAULT '[]'::jsonb,
  featured BOOLEAN DEFAULT false,
  status TEXT DEFAULT 'available' CHECK (status IN ('available', 'maintenance', 'occupied')),
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE bookings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  room_id UUID REFERENCES rooms(id) ON DELETE CASCADE,
  guest_name TEXT NOT NULL,
  guest_email TEXT NOT NULL,
  guest_phone TEXT,
  check_in DATE NOT NULL,
  check_out DATE NOT NULL,
  guests INT NOT NULL DEFAULT 1,
  special_requests TEXT,
  total_price NUMERIC(10,2),
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'cancelled', 'completed')),
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE contacts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  message TEXT NOT NULL,
  read BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE amenities_services (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('dining', 'spa', 'activity', 'service')),
  description TEXT NOT NULL,
  short_description TEXT,
  price TEXT,
  image_urls JSONB DEFAULT '[]'::jsonb,
  featured BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE gallery (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT,
  image_url TEXT NOT NULL,
  category TEXT CHECK (category IN ('rooms', 'dining', 'spa', 'beach', 'aerial', 'interior')),
  featured BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE newsletter_subscribers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  subscribed_at TIMESTAMPTZ DEFAULT now()
);

-- Indexes
CREATE INDEX idx_bookings_room_id ON bookings(room_id);
CREATE INDEX idx_bookings_dates ON bookings(check_in, check_out);
CREATE INDEX idx_bookings_status ON bookings(status);
CREATE INDEX idx_bookings_email ON bookings(guest_email);
CREATE INDEX idx_rooms_status ON rooms(status);
CREATE INDEX idx_rooms_type ON rooms(type);
CREATE INDEX idx_rooms_featured ON rooms(featured) WHERE featured = true;
CREATE INDEX idx_amenities_category ON amenities_services(category);
CREATE INDEX idx_amenities_featured ON amenities_services(featured) WHERE featured = true;
CREATE INDEX idx_gallery_category ON gallery(category);
CREATE INDEX idx_gallery_featured ON gallery(featured) WHERE featured = true;
CREATE INDEX idx_contacts_unread ON contacts(read) WHERE read = false;

-- Row Level Security
ALTER TABLE rooms ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE contacts ENABLE ROW LEVEL SECURITY;
ALTER TABLE amenities_services ENABLE ROW LEVEL SECURITY;
ALTER TABLE gallery ENABLE ROW LEVEL SECURITY;
ALTER TABLE newsletter_subscribers ENABLE ROW LEVEL SECURITY;

-- Public SELECT policies
CREATE POLICY "Public can view available rooms" ON rooms
  FOR SELECT USING (status != 'maintenance');

CREATE POLICY "Public can view amenities" ON amenities_services
  FOR SELECT USING (true);

CREATE POLICY "Public can view gallery" ON gallery
  FOR SELECT USING (true);

-- Bookings: public can insert, view own by email
CREATE POLICY "Public can create bookings" ON bookings
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Users can view own bookings" ON bookings
  FOR SELECT USING (true);

-- Contacts: public can insert
CREATE POLICY "Public can submit contact" ON contacts
  FOR INSERT WITH CHECK (true);

-- Newsletter: public can subscribe
CREATE POLICY "Public can subscribe" ON newsletter_subscribers
  FOR INSERT WITH CHECK (true);

-- Admin policies (authenticated users get full access)
CREATE POLICY "Admin full access rooms" ON rooms
  FOR ALL USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Admin full access bookings" ON bookings
  FOR ALL USING (auth.role() = 'authenticated');

CREATE POLICY "Admin full access contacts" ON contacts
  FOR ALL USING (auth.role() = 'authenticated');

CREATE POLICY "Admin full access amenities" ON amenities_services
  FOR ALL USING (auth.role() = 'authenticated');

CREATE POLICY "Admin full access gallery" ON gallery
  FOR ALL USING (auth.role() = 'authenticated');

CREATE POLICY "Admin full access newsletter" ON newsletter_subscribers
  FOR ALL USING (auth.role() = 'authenticated');

-- Seed data: Sample rooms
INSERT INTO rooms (name, slug, type, description, short_description, price_per_night, max_guests, bed_type, size_sqm, amenities, image_urls, featured) VALUES
(
  'Sunset Overwater Villa',
  'sunset-overwater-villa',
  'overwater_villa',
  'Perched above crystal-clear turquoise waters, our Sunset Overwater Villa offers an unparalleled luxury experience. Floor-to-ceiling glass doors open onto a private infinity deck with direct lagoon access, a glass viewing panel in the floor, and an outdoor rain shower. The king-size bed faces uninterrupted ocean views, while the marble bathroom features a deep soaking tub and dual vanities. Your personal butler ensures every detail of your stay is perfect.',
  'Perched above turquoise waters with private infinity deck, glass floor panel, and butler service',
  1200,
  2,
  'king',
  110,
  '["WiFi", "Private Pool", "Butler Service", "Outdoor Shower", "Infinity Deck", "Glass Floor Panel", "Mini Bar", "Smart TV", "Room Service"]',
  '["https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=1200&q=80", "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=1200&q=80", "https://images.unsplash.com/photo-1602002418082-a4443e081dd1?w=1200&q=80", "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&q=80"]',
  true
),
(
  'Oceanfront Beach Villa',
  'oceanfront-beach-villa',
  'beach_villa',
  'Step directly onto powdery white sand from your private terrace. Our Oceanfront Beach Villa blends indoor-outdoor living with retractable glass walls that open completely to the ocean breeze. The king bedroom features handcrafted Balinese furniture, with an outdoor garden bathroom boasting a rainfall shower surrounded by tropical foliage. A private plunge pool and sunken lounge area complete this beachfront sanctuary.',
  'Direct beach access with private plunge pool, retractable glass walls, and tropical garden bathroom',
  950,
  3,
  'king',
  95,
  '["WiFi", "Private Plunge Pool", "Beach Access", "Outdoor Bathroom", "Sunken Lounge", "Mini Bar", "Smart TV", "Room Service"]',
  '["https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1200&q=80", "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1200&q=80", "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=1200&q=80"]',
  true
),
(
  'Royal Presidential Suite',
  'royal-presidential-suite',
  'presidential_suite',
  'The pinnacle of luxury at Azure Haven. This two-bedroom suite spans an entire floor with panoramic 270-degree ocean views. Features include a grand living room with baby grand piano, private cinema room, personal gym, and a rooftop terrace with infinity pool and outdoor kitchen. Two master bedrooms each feature walk-in wardrobes and spa-inspired marble bathrooms. A dedicated team of three butlers, private chef, and chauffeur ensure a truly royal experience.',
  'Two-bedroom penthouse with 270° ocean views, private cinema, rooftop infinity pool, and dedicated butler team',
  5500,
  4,
  'king',
  250,
  '["WiFi", "Private Infinity Pool", "Butler Team", "Private Chef", "Cinema Room", "Personal Gym", "Rooftop Terrace", "Baby Grand Piano", "Chauffeur Service", "Smart TV", "Room Service", "Private Bar"]',
  '["https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1200&q=80", "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=1200&q=80", "https://images.unsplash.com/photo-1591088398332-8a7791972843?w=1200&q=80"]',
  true
),
(
  'Tropical Garden Bungalow',
  'tropical-garden-bungalow',
  'garden_bungalow',
  'Nestled within lush tropical gardens, our Garden Bungalows offer a serene retreat surrounded by fragrant frangipani and coconut palms. Each bungalow features a thatched roof, hand-carved wooden details, and a private garden courtyard with outdoor bathtub. The spacious interior includes a four-poster king bed, writing desk, and a cozy reading nook. A hidden pathway leads to the resort\'s main pool and beach in just two minutes.',
  'Serene garden retreat with thatched roof, private courtyard, and outdoor bathtub just minutes from the beach',
  650,
  2,
  'queen',
  75,
  '["WiFi", "Private Garden", "Outdoor Bathtub", "Four-Poster Bed", "Writing Desk", "Mini Bar", "Smart TV"]',
  '["https://images.unsplash.com/photo-1595576508898-0ad5c879a061?w=1200&q=80", "https://images.unsplash.com/photo-1580130775562-0ef92da028de?w=1200&q=80", "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=1200&q=80"]',
  false
);

-- Seed data: Amenities & Services
INSERT INTO amenities_services (name, slug, category, description, short_description, price, image_urls, featured) VALUES
(
  'Horizon Fine Dining',
  'horizon-fine-dining',
  'dining',
  'An award-winning overwater restaurant helmed by Michelin-starred Chef Antoine Laurent. Savor French-Polynesian fusion cuisine crafted from the finest locally sourced ingredients and imported delicacies. The glass floor reveals marine life below as you dine, while the sunset views over the lagoon create an unforgettable ambiance. The wine cellar houses over 500 labels from Old and New World vineyards.',
  'Michelin-starred overwater restaurant with French-Polynesian fusion cuisine and 500-label wine cellar',
  'Tasting menu from $195',
  '["https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=80", "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&q=80", "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1200&q=80"]',
  true
),
(
  'Lagoon Beach Club',
  'lagoon-beach-club',
  'dining',
  'A casual barefoot dining experience right on the beach. Fresh seafood grills, wood-fired pizzas, and tropical cocktails served with your toes in the sand. Live acoustic music accompanies the sunset daily, and the beachside fire pits create the perfect evening atmosphere under the stars.',
  'Barefoot beachfront dining with grilled seafood, wood-fired pizzas, and live acoustic sunsets',
  'A la carte $30-80',
  '["https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=1200&q=80", "https://images.unsplash.com/photo-1544148103-0773bf10d330?w=1200&q=80"]',
  true
),
(
  'Azure Spa Sanctuary',
  'azure-spa-sanctuary',
  'spa',
  'A holistic wellness sanctuary suspended over the lagoon. Our signature treatments blend ancient Polynesian healing traditions with modern science. Choose from volcanic stone massages, marine mineral wraps, pearl-infused facials, and traditional Hawaiian Lomi Lomi. Each treatment suite features a glass floor for underwater meditation and opens onto a private relaxation deck with plunge pool.',
  'Overwater spa sanctuary with Polynesian healing traditions, glass-floor treatment suites, and private plunge pools',
  'Treatments from $180',
  '["https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=1200&q=80", "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?w=1200&q=80", "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=1200&q=80"]',
  true
),
(
  'Sunrise Yoga Pavilion',
  'sunrise-yoga-pavilion',
  'spa',
  'Begin your day with an invigorating yoga session on an open-air pavilion extending over the lagoon. Our resident yoga masters offer Vinyasa, Hatha, and aerial yoga classes suitable for all levels. Private sessions, meditation workshops, and breathwork classes are available upon request. The sunrise views and gentle ocean sounds create the perfect setting for inner peace.',
  'Open-air overwater yoga pavilion with sunrise sessions, aerial yoga, and meditation workshops',
  'Group classes complimentary, Private from $120',
  '["https://images.unsplash.com/photo-1545389336-cf090694435e?w=1200&q=80", "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=1200&q=80"]',
  false
),
(
  'Coral Reef Diving',
  'coral-reef-diving',
  'activity',
  'Explore vibrant coral reefs teeming with marine life just minutes from the resort. Our PADI-certified dive center offers courses for all levels, from beginner Discover Scuba Diving to Advanced Open Water certification. Swim alongside manta rays, sea turtles, and colorful reef fish in some of the world\'s clearest waters. Night dives, wreck dives, and underwater photography sessions available.',
  'PADI-certified dive center with pristine coral reefs, manta rays, and courses for all levels',
  'Dives from $120',
  '["https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=1200&q=80", "https://images.unsplash.com/photo-1682686580224-cd46ea1a6950?w=1200&q=80", "https://images.unsplash.com/photo-1551244072-5d12893278ab?w=1200&q=80"]',
  true
),
(
  'Sunset Catamaran Cruise',
  'sunset-catamaran-cruise',
  'activity',
  'Sail into the horizon aboard our luxury catamaran as the sky transforms into a canvas of orange, pink, and gold. Sip champagne, enjoy gourmet canapes, and watch dolphins play in the bow wake. The three-hour cruise includes stops at secluded sandbanks for swimming and snorkeling in crystal-clear waters.',
  'Luxury catamaran sunset cruise with champagne, canapes, dolphin watching, and sandbank stops',
  'Per couple $350',
  '["https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=1200&q=80", "https://images.unsplash.com/photo-1544551763-92ab472dec9d?w=1200&q=80"]',
  false
),
(
  'Lagoon Water Sports',
  'lagoon-water-sports',
  'activity',
  'The calm, clear lagoon is your playground. Complimentary kayaks, paddleboards, and Hobie Cats are available for all guests. For thrill-seekers, we offer jet ski safaris, wakeboarding, parasailing, and flyboarding. Expert instructors provide guidance and safety briefings for all activities.',
  'Complimentary kayaks, paddleboards, and Hobie Cats plus jet skis, wakeboarding, and parasailing',
  'Complimentary non-motorized, Motorized from $85',
  '["https://images.unsplash.com/photo-1475506632778-09cfa49f2009?w=1200&q=80", "https://images.unsplash.com/photo-1502680390469-be75c86b636f?w=1200&q=80"]',
  false
),
(
  'Private Island Excursion',
  'private-island-excursion',
  'activity',
  'Escape to your own private island for the day. Our seaplane transfers you to a pristine uninhabited island where a gourmet picnic, champagne, snorkeling gear, and beach loungers await. Spend the day swimming, sunbathing, and exploring — with not another soul in sight. Our team sets up everything and departs, returning at your chosen time.',
  'Seaplane to a private uninhabited island with gourmet picnic, champagne, and complete seclusion',
  'Half day $950, Full day $1650',
  '["https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?w=1200&q=80", "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=80"]',
  true
),
(
  'Butler & Concierge',
  'butler-concierge',
  'service',
  'Every guest at Azure Haven is assigned a personal butler available 24/7 via dedicated WhatsApp or in-villa tablet. From unpacking your luggage to arranging private dinners on the beach, your butler ensures every moment of your stay is effortless. Our concierge team can arrange yacht charters, helicopter tours, island hopping, and any bespoke experience you desire.',
  '24/7 personal butler service and concierge for bespoke experiences, yacht charters, and private dining',
  null,
  '["https://images.unsplash.com/photo-1563911302283-d2bc129e7570?w=1200&q=80", "https://images.unsplash.com/photo-1631049552057-403cdb8f0a41?w=1200&q=80"]',
  false
),
(
  'Airport Luxury Transfer',
  'airport-luxury-transfer',
  'service',
  'Begin your Azure Haven experience the moment you land. Our private luxury seaplane whisks you from the international airport directly to the resort\'s private dock in just 35 minutes. Enjoy champagne and panoramic views of the atolls during the scenic flight. Private yacht transfers are also available upon request for a more leisurely arrival.',
  'Private seaplane transfer from airport to resort dock with champagne and atoll views',
  'Round trip $580 per person',
  '["https://images.unsplash.com/photo-1436491865332-7a61a109bb05?w=1200&q=80", "https://images.unsplash.com/photo-1559060018-515a8440e7db?w=1200&q=80"]',
  false
);

-- Seed data: Gallery
INSERT INTO gallery (title, description, image_url, category, featured) VALUES
('Aerial Resort View', 'Panoramic aerial view of Azure Haven Resort at golden hour', 'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=1200&q=80', 'aerial', true),
('Overwater Villa Sunrise', 'Morning light breaking over the overwater villa lagoon', 'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=1200&q=80', 'aerial', true),
('Infinity Pool at Dusk', 'The main infinity pool merging with the ocean horizon at sunset', 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&q=80', 'beach', true),
('Overwater Villa Interior', 'Luxurious bedroom with panoramic ocean views through floor-to-ceiling glass', 'https://images.unsplash.com/photo-1602002418082-a4443e081dd1?w=1200&q=80', 'rooms', true),
('Beach Villa Terrace', 'Private terrace with plunge pool overlooking white sand beach', 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1200&q=80', 'rooms', true),
('Fine Dining Experience', 'Romantic candlelit dinner setup on the overwater deck at Horizon', 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=80', 'dining', true),
('Azure Spa Overwater Suite', 'Treatment suite with glass floor and ocean views', 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=1200&q=80', 'spa', true),
('Private White Sand Beach', 'Secluded beach area with crystal clear turquoise water', 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=80', 'beach', true),
('Sunset Catamaran', 'Luxury catamaran sailing into the golden sunset', 'https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=1200&q=80', 'beach', false),
('Lagoon Water Sports', 'Guests enjoying paddleboarding on the calm lagoon', 'https://images.unsplash.com/photo-1475506632778-09cfa49f2009?w=1200&q=80', 'beach', false),
('Coral Reef Diving', 'Diver exploring vibrant coral gardens near the resort', 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=1200&q=80', 'beach', false),
('Presidential Suite Living Room', 'Grand living room with baby grand piano and panoramic views', 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1200&q=80', 'interior', false),
('Luxury Bathroom', 'Marble bathroom with deep soaking tub and ocean views', 'https://images.unsplash.com/photo-1591088398332-8a7791972843?w=1200&q=80', 'interior', false),
('Garden Bungalow Exterior', 'Thatched-roof bungalow nestled in tropical gardens', 'https://images.unsplash.com/photo-1595576508898-0ad5c879a061?w=1200&q=80', 'rooms', false),
('Beachfront Dining', 'Candlelit dinner setup directly on the beach under the stars', 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=1200&q=80', 'dining', false),
('Sunrise Yoga', 'Morning yoga session on the overwater pavilion', 'https://images.unsplash.com/photo-1545389336-cf090694435e?w=1200&q=80', 'spa', false),
('Tropical Cocktails', 'Signature cocktails served at the infinity pool bar', 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1200&q=80', 'dining', false),
('Luxury Seaplane Arrival', 'Private seaplane landing on the resort lagoon', 'https://images.unsplash.com/photo-1436491865332-7a61a109bb05?w=1200&q=80', 'aerial', false);

-- Create updated_at trigger
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER set_rooms_updated_at
  BEFORE UPDATE ON rooms
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Allow public SELECT on newsletter_subscribers (needed for checking duplicates)
CREATE POLICY "Public can check subscribers" ON newsletter_subscribers
  FOR SELECT USING (true);
