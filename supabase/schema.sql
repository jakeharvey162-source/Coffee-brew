-- ============================================================
-- COFFEE BREW PLATFORM - COMPLETE DATABASE SCHEMA
-- ============================================================

-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ============================================================
-- ADMIN USERS & ROLES
-- ============================================================

CREATE TABLE IF NOT EXISTS admin_users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  full_name TEXT,
  role TEXT NOT NULL DEFAULT 'viewer' CHECK (role IN ('super_admin', 'admin', 'editor', 'staff', 'viewer')),
  is_active BOOLEAN DEFAULT true,
  is_suspended BOOLEAN DEFAULT false,
  whatsapp_number TEXT,
  avatar_url TEXT,
  permissions JSONB DEFAULT '{}',
  created_by UUID REFERENCES admin_users(id),
  last_login_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS admin_sessions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  admin_user_id UUID NOT NULL REFERENCES admin_users(id) ON DELETE CASCADE,
  token TEXT UNIQUE NOT NULL,
  expires_at TIMESTAMPTZ NOT NULL,
  ip_address TEXT,
  user_agent TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS admin_audit_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  admin_user_id UUID REFERENCES admin_users(id),
  action TEXT NOT NULL,
  resource_type TEXT,
  resource_id TEXT,
  old_data JSONB,
  new_data JSONB,
  ip_address TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- SITE SETTINGS & BRANDING (WHITE LABEL)
-- ============================================================

CREATE TABLE IF NOT EXISTS site_settings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  key TEXT UNIQUE NOT NULL,
  value JSONB,
  category TEXT DEFAULT 'general',
  description TEXT,
  updated_by UUID REFERENCES admin_users(id),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS themes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  is_active BOOLEAN DEFAULT false,
  colors JSONB NOT NULL DEFAULT '{}',
  fonts JSONB NOT NULL DEFAULT '{}',
  border_radius TEXT DEFAULT '0.5rem',
  shadows JSONB DEFAULT '{}',
  spacing JSONB DEFAULT '{}',
  animations JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- PAGES & CMS
-- ============================================================

CREATE TABLE IF NOT EXISTS pages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  page_type TEXT DEFAULT 'custom' CHECK (page_type IN ('home','about','story','menu','reservations','gallery','blog','events','locations','faq','reviews','careers','contact','privacy','terms','landing','seasonal','custom')),
  status TEXT DEFAULT 'draft' CHECK (status IN ('draft','published','hidden','scheduled')),
  publish_at TIMESTAMPTZ,
  meta_title TEXT,
  meta_description TEXT,
  meta_keywords TEXT,
  og_image TEXT,
  schema_markup JSONB,
  canonical_url TEXT,
  sort_order INTEGER DEFAULT 0,
  is_in_nav BOOLEAN DEFAULT false,
  nav_label TEXT,
  parent_id UUID REFERENCES pages(id),
  created_by UUID REFERENCES admin_users(id),
  updated_by UUID REFERENCES admin_users(id),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS page_sections (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  page_id UUID NOT NULL REFERENCES pages(id) ON DELETE CASCADE,
  section_type TEXT NOT NULL CHECK (section_type IN ('hero','image','video','gallery','testimonials','faq','contact','map','products','countdown','newsletter','instagram','tiktok','pricing','team','menu','text','cta','banner','custom')),
  title TEXT,
  content JSONB DEFAULT '{}',
  sort_order INTEGER DEFAULT 0,
  is_visible BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- HERO SLIDES
-- ============================================================

CREATE TABLE IF NOT EXISTS hero_slides (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  page_id UUID REFERENCES pages(id) ON DELETE CASCADE,
  title TEXT,
  subtitle TEXT,
  description TEXT,
  media_type TEXT DEFAULT 'image' CHECK (media_type IN ('image','video','youtube','vimeo')),
  media_url TEXT,
  media_thumbnail TEXT,
  overlay_color TEXT DEFAULT 'rgba(0,0,0,0.4)',
  overlay_opacity FLOAT DEFAULT 0.4,
  cta_primary_label TEXT,
  cta_primary_url TEXT,
  cta_secondary_label TEXT,
  cta_secondary_url TEXT,
  text_align TEXT DEFAULT 'center',
  animation TEXT DEFAULT 'fade',
  autoplay BOOLEAN DEFAULT true,
  loop BOOLEAN DEFAULT true,
  muted BOOLEAN DEFAULT true,
  sort_order INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- MENU SYSTEM
-- ============================================================

CREATE TABLE IF NOT EXISTS menu_categories (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,
  image_url TEXT,
  sort_order INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS menu_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  category_id UUID REFERENCES menu_categories(id) ON DELETE SET NULL,
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,
  price DECIMAL(10,2),
  price_variants JSONB DEFAULT '[]',
  image_url TEXT,
  video_url TEXT,
  thumbnail_url TEXT,
  blur_placeholder TEXT,
  tags TEXT[] DEFAULT '{}',
  allergens TEXT[] DEFAULT '{}',
  nutritional_info JSONB,
  is_featured BOOLEAN DEFAULT false,
  is_seasonal BOOLEAN DEFAULT false,
  is_available BOOLEAN DEFAULT true,
  availability_schedule JSONB,
  sort_order INTEGER DEFAULT 0,
  meta_title TEXT,
  meta_description TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- BLOG SYSTEM
-- ============================================================

CREATE TABLE IF NOT EXISTS blog_categories (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,
  image_url TEXT,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS blog_posts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  category_id UUID REFERENCES blog_categories(id) ON DELETE SET NULL,
  author_id UUID REFERENCES admin_users(id),
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  excerpt TEXT,
  content TEXT,
  featured_image TEXT,
  featured_video TEXT,
  tags TEXT[] DEFAULT '{}',
  status TEXT DEFAULT 'draft' CHECK (status IN ('draft','published','hidden','scheduled')),
  publish_at TIMESTAMPTZ,
  is_featured BOOLEAN DEFAULT false,
  meta_title TEXT,
  meta_description TEXT,
  og_image TEXT,
  schema_markup JSONB,
  read_time INTEGER,
  view_count INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- GALLERY
-- ============================================================

CREATE TABLE IF NOT EXISTS gallery_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT,
  description TEXT,
  media_type TEXT DEFAULT 'image' CHECK (media_type IN ('image','video','gif','youtube','vimeo')),
  media_url TEXT NOT NULL,
  thumbnail_url TEXT,
  blur_placeholder TEXT,
  webp_url TEXT,
  alt_text TEXT,
  tags TEXT[] DEFAULT '{}',
  sort_order INTEGER DEFAULT 0,
  is_featured BOOLEAN DEFAULT false,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- RESERVATIONS
-- ============================================================

CREATE TABLE IF NOT EXISTS reservations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  whatsapp_number TEXT,
  date DATE NOT NULL,
  time TIME NOT NULL,
  guest_count INTEGER NOT NULL DEFAULT 1,
  special_requests TEXT,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending','confirmed','cancelled','completed','no_show')),
  location_id UUID,
  confirmation_sent BOOLEAN DEFAULT false,
  whatsapp_sent BOOLEAN DEFAULT false,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- EVENTS
-- ============================================================

CREATE TABLE IF NOT EXISTS events (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,
  content TEXT,
  featured_image TEXT,
  featured_video TEXT,
  start_date TIMESTAMPTZ NOT NULL,
  end_date TIMESTAMPTZ,
  location_id UUID,
  location_name TEXT,
  ticket_price DECIMAL(10,2),
  max_attendees INTEGER,
  current_attendees INTEGER DEFAULT 0,
  is_featured BOOLEAN DEFAULT false,
  status TEXT DEFAULT 'upcoming' CHECK (status IN ('upcoming','ongoing','completed','cancelled')),
  meta_title TEXT,
  meta_description TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- LOCATIONS
-- ============================================================

CREATE TABLE IF NOT EXISTS locations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  address TEXT NOT NULL,
  city TEXT NOT NULL,
  province TEXT,
  country TEXT DEFAULT 'South Africa',
  postal_code TEXT,
  phone TEXT,
  email TEXT,
  whatsapp_number TEXT,
  latitude DECIMAL(10,8),
  longitude DECIMAL(11,8),
  google_maps_url TEXT,
  google_maps_embed TEXT,
  opening_hours JSONB DEFAULT '{}',
  is_main BOOLEAN DEFAULT false,
  is_active BOOLEAN DEFAULT true,
  image_url TEXT,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- REVIEWS & TESTIMONIALS
-- ============================================================

CREATE TABLE IF NOT EXISTS reviews (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  author_name TEXT NOT NULL,
  author_avatar TEXT,
  rating INTEGER CHECK (rating >= 1 AND rating <= 5),
  content TEXT NOT NULL,
  source TEXT DEFAULT 'website' CHECK (source IN ('website','google','tripadvisor','manual')),
  is_featured BOOLEAN DEFAULT false,
  is_approved BOOLEAN DEFAULT false,
  location_id UUID REFERENCES locations(id),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- FAQs
-- ============================================================

CREATE TABLE IF NOT EXISTS faqs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  question TEXT NOT NULL,
  answer TEXT NOT NULL,
  category TEXT DEFAULT 'general',
  sort_order INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- CAREERS
-- ============================================================

CREATE TABLE IF NOT EXISTS job_listings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  department TEXT,
  location_id UUID REFERENCES locations(id),
  location_name TEXT,
  employment_type TEXT DEFAULT 'full-time' CHECK (employment_type IN ('full-time','part-time','contract','internship')),
  description TEXT,
  requirements TEXT,
  responsibilities TEXT,
  salary_range TEXT,
  is_active BOOLEAN DEFAULT true,
  expires_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS job_applications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  job_id UUID REFERENCES job_listings(id),
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  cover_letter TEXT,
  cv_url TEXT,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending','reviewing','shortlisted','rejected','hired')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- CONTACT MESSAGES
-- ============================================================

CREATE TABLE IF NOT EXISTS contact_messages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  subject TEXT,
  message TEXT NOT NULL,
  status TEXT DEFAULT 'unread' CHECK (status IN ('unread','read','replied','archived')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- NEWSLETTER
-- ============================================================

CREATE TABLE IF NOT EXISTS newsletter_subscribers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email TEXT UNIQUE NOT NULL,
  full_name TEXT,
  is_active BOOLEAN DEFAULT true,
  source TEXT DEFAULT 'website',
  subscribed_at TIMESTAMPTZ DEFAULT NOW(),
  unsubscribed_at TIMESTAMPTZ
);

-- ============================================================
-- LOYALTY SYSTEM
-- ============================================================

CREATE TABLE IF NOT EXISTS loyalty_customers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email TEXT UNIQUE NOT NULL,
  full_name TEXT NOT NULL,
  phone TEXT,
  points INTEGER DEFAULT 0,
  tier TEXT DEFAULT 'bronze' CHECK (tier IN ('bronze','silver','gold','platinum')),
  referral_code TEXT UNIQUE DEFAULT encode(gen_random_bytes(6), 'hex'),
  referred_by UUID REFERENCES loyalty_customers(id),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS coupons (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  code TEXT UNIQUE NOT NULL,
  discount_type TEXT DEFAULT 'percentage' CHECK (discount_type IN ('percentage','fixed')),
  discount_value DECIMAL(10,2) NOT NULL,
  min_order_amount DECIMAL(10,2),
  max_uses INTEGER,
  current_uses INTEGER DEFAULT 0,
  expires_at TIMESTAMPTZ,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- ADS SYSTEM
-- ============================================================

CREATE TABLE IF NOT EXISTS advertisements (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  ad_type TEXT NOT NULL CHECK (ad_type IN ('banner','popup','floating','sidebar','exit_intent','announcement','homepage','landing')),
  media_type TEXT DEFAULT 'image' CHECK (media_type IN ('image','video','gif','html')),
  media_url TEXT,
  content JSONB DEFAULT '{}',
  target_url TEXT,
  target_pages TEXT[] DEFAULT '{}',
  start_at TIMESTAMPTZ,
  end_at TIMESTAMPTZ,
  is_active BOOLEAN DEFAULT true,
  is_paused BOOLEAN DEFAULT false,
  view_count INTEGER DEFAULT 0,
  click_count INTEGER DEFAULT 0,
  sort_order INTEGER DEFAULT 0,
  created_by UUID REFERENCES admin_users(id),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- LANDING PAGES
-- ============================================================

CREATE TABLE IF NOT EXISTS landing_pages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  campaign_type TEXT,
  status TEXT DEFAULT 'draft' CHECK (status IN ('draft','published','hidden','scheduled')),
  publish_at TIMESTAMPTZ,
  expires_at TIMESTAMPTZ,
  sections JSONB DEFAULT '[]',
  meta_title TEXT,
  meta_description TEXT,
  og_image TEXT,
  has_countdown BOOLEAN DEFAULT false,
  countdown_end TIMESTAMPTZ,
  has_lead_form BOOLEAN DEFAULT false,
  whatsapp_cta TEXT,
  view_count INTEGER DEFAULT 0,
  lead_count INTEGER DEFAULT 0,
  created_by UUID REFERENCES admin_users(id),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS landing_page_leads (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  landing_page_id UUID REFERENCES landing_pages(id) ON DELETE CASCADE,
  full_name TEXT,
  email TEXT,
  phone TEXT,
  whatsapp_number TEXT,
  message TEXT,
  source TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- MEDIA LIBRARY
-- ============================================================

CREATE TABLE IF NOT EXISTS media_library (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  file_name TEXT NOT NULL,
  original_name TEXT,
  file_type TEXT NOT NULL CHECK (file_type IN ('image','video','gif','document')),
  mime_type TEXT,
  file_size INTEGER,
  url TEXT NOT NULL,
  thumbnail_url TEXT,
  webp_url TEXT,
  blur_placeholder TEXT,
  width INTEGER,
  height INTEGER,
  duration FLOAT,
  alt_text TEXT,
  tags TEXT[] DEFAULT '{}',
  folder TEXT DEFAULT 'general',
  is_optimized BOOLEAN DEFAULT false,
  uploaded_by UUID REFERENCES admin_users(id),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- ANALYTICS
-- ============================================================

CREATE TABLE IF NOT EXISTS analytics_events (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  event_type TEXT NOT NULL,
  page_path TEXT,
  referrer TEXT,
  user_agent TEXT,
  country TEXT,
  city TEXT,
  device_type TEXT,
  browser TEXT,
  session_id TEXT,
  metadata JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS analytics_daily (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  date DATE UNIQUE NOT NULL,
  page_views INTEGER DEFAULT 0,
  unique_visitors INTEGER DEFAULT 0,
  sessions INTEGER DEFAULT 0,
  reservations INTEGER DEFAULT 0,
  contact_messages INTEGER DEFAULT 0,
  newsletter_signups INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- SEO SETTINGS
-- ============================================================

CREATE TABLE IF NOT EXISTS seo_settings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  page_path TEXT UNIQUE NOT NULL,
  meta_title TEXT,
  meta_description TEXT,
  meta_keywords TEXT,
  og_title TEXT,
  og_description TEXT,
  og_image TEXT,
  twitter_title TEXT,
  twitter_description TEXT,
  twitter_image TEXT,
  canonical_url TEXT,
  robots TEXT DEFAULT 'index,follow',
  schema_markup JSONB,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- TRANSLATIONS
-- ============================================================

CREATE TABLE IF NOT EXISTS translations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  language_code TEXT NOT NULL CHECK (language_code IN ('en','fr','ar','pt','zu','sw')),
  namespace TEXT NOT NULL DEFAULT 'common',
  key TEXT NOT NULL,
  value TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(language_code, namespace, key)
);

-- ============================================================
-- PROMOTIONS
-- ============================================================

CREATE TABLE IF NOT EXISTS promotions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  description TEXT,
  image_url TEXT,
  video_url TEXT,
  discount_type TEXT CHECK (discount_type IN ('percentage','fixed','free_item','bogo')),
  discount_value DECIMAL(10,2),
  coupon_code TEXT,
  start_at TIMESTAMPTZ,
  end_at TIMESTAMPTZ,
  is_active BOOLEAN DEFAULT true,
  target_pages TEXT[] DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- NAVIGATION
-- ============================================================

CREATE TABLE IF NOT EXISTS navigation_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  nav_location TEXT NOT NULL DEFAULT 'header' CHECK (nav_location IN ('header','footer','mobile')),
  label TEXT NOT NULL,
  url TEXT NOT NULL,
  icon TEXT,
  parent_id UUID REFERENCES navigation_items(id),
  sort_order INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  open_in_new_tab BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- SOCIAL MEDIA
-- ============================================================

CREATE TABLE IF NOT EXISTS social_links (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  platform TEXT NOT NULL,
  url TEXT NOT NULL,
  icon TEXT,
  is_active BOOLEAN DEFAULT true,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- INDEXES FOR PERFORMANCE
-- ============================================================

CREATE INDEX IF NOT EXISTS idx_pages_slug ON pages(slug);
CREATE INDEX IF NOT EXISTS idx_pages_status ON pages(status);
CREATE INDEX IF NOT EXISTS idx_blog_posts_slug ON blog_posts(slug);
CREATE INDEX IF NOT EXISTS idx_blog_posts_status ON blog_posts(status);
CREATE INDEX IF NOT EXISTS idx_menu_items_category ON menu_items(category_id);
CREATE INDEX IF NOT EXISTS idx_menu_items_slug ON menu_items(slug);
CREATE INDEX IF NOT EXISTS idx_reservations_date ON reservations(date);
CREATE INDEX IF NOT EXISTS idx_reservations_status ON reservations(status);
CREATE INDEX IF NOT EXISTS idx_analytics_events_type ON analytics_events(event_type);
CREATE INDEX IF NOT EXISTS idx_analytics_events_date ON analytics_events(created_at);
CREATE INDEX IF NOT EXISTS idx_admin_sessions_token ON admin_sessions(token);
CREATE INDEX IF NOT EXISTS idx_admin_users_email ON admin_users(email);
CREATE INDEX IF NOT EXISTS idx_media_library_type ON media_library(file_type);

-- ============================================================
-- DEFAULT DATA
-- ============================================================

-- Default theme
INSERT INTO themes (name, is_active, colors, fonts) VALUES (
  'Coffee Premium',
  true,
  '{
    "primary": "#1a0a00",
    "secondary": "#6b3a2a",
    "accent": "#c8a96e",
    "background": "#ffffff",
    "surface": "#faf8f5",
    "text": "#1a0a00",
    "textMuted": "#6b5c52",
    "border": "#e8ddd5",
    "gold": "#c8a96e",
    "cream": "#faf3e8",
    "darkBrown": "#1a0a00",
    "mediumBrown": "#6b3a2a",
    "lightBrown": "#c8a96e"
  }',
  '{
    "heading": "Playfair Display, serif",
    "body": "Inter, sans-serif",
    "accent": "Cormorant Garamond, serif"
  }'
) ON CONFLICT DO NOTHING;

-- Default site settings
INSERT INTO site_settings (key, value, category, description) VALUES
  ('site_name', '"Coffee Brew"', 'general', 'The name of the coffee shop'),
  ('site_tagline', '"Crafted with Passion"', 'general', 'Site tagline'),
  ('site_description', '"Premium coffee experience in South Africa"', 'general', 'Site description'),
  ('site_logo', 'null', 'branding', 'Logo URL'),
  ('site_favicon', 'null', 'branding', 'Favicon URL'),
  ('whatsapp_number', '"+27000000000"', 'contact', 'WhatsApp number'),
  ('contact_email', '"hello@coffeebrew.co.za"', 'contact', 'Contact email'),
  ('contact_phone', '"+27000000000"', 'contact', 'Contact phone'),
  ('google_maps_api_key', '""', 'integrations', 'Google Maps API key'),
  ('instagram_url', '"https://instagram.com"', 'social', 'Instagram URL'),
  ('facebook_url', '"https://facebook.com"', 'social', 'Facebook URL'),
  ('tiktok_url', '"https://tiktok.com"', 'social', 'TikTok URL'),
  ('youtube_url', '"https://youtube.com"', 'social', 'YouTube URL'),
  ('currency', '"ZAR"', 'general', 'Currency code'),
  ('currency_symbol', '"R"', 'general', 'Currency symbol'),
  ('timezone', '"Africa/Johannesburg"', 'general', 'Timezone'),
  ('default_language', '"en"', 'general', 'Default language'),
  ('enabled_languages', '["en","fr","ar","pt","zu","sw"]', 'general', 'Enabled languages'),
  ('maintenance_mode', 'false', 'general', 'Maintenance mode toggle'),
  ('analytics_enabled', 'true', 'analytics', 'Enable analytics tracking'),
  ('pwa_enabled', 'true', 'pwa', 'Enable PWA features'),
  ('ai_enabled', 'true', 'ai', 'Enable AI assistant')
ON CONFLICT (key) DO NOTHING;

-- Default navigation
INSERT INTO navigation_items (nav_location, label, url, sort_order, is_active) VALUES
  ('header', 'Home', '/', 1, true),
  ('header', 'Menu', '/menu', 2, true),
  ('header', 'About', '/about', 3, true),
  ('header', 'Story', '/story', 4, true),
  ('header', 'Gallery', '/gallery', 5, true),
  ('header', 'Blog', '/blog', 6, true),
  ('header', 'Events', '/events', 7, true),
  ('header', 'Locations', '/locations', 8, true),
  ('header', 'Reservations', '/reservations', 9, true),
  ('header', 'Contact', '/contact', 10, true),
  ('footer', 'Privacy Policy', '/privacy', 1, true),
  ('footer', 'Terms of Service', '/terms', 2, true),
  ('footer', 'FAQ', '/faq', 3, true),
  ('footer', 'Careers', '/careers', 4, true)
ON CONFLICT DO NOTHING;

-- Default FAQ
INSERT INTO faqs (question, answer, category, sort_order, is_active) VALUES
  ('What are your opening hours?', 'Our opening hours vary by location. Please check our Locations page for specific hours.', 'general', 1, true),
  ('Do you offer reservations?', 'Yes! You can make a reservation through our website or by calling us directly.', 'reservations', 2, true),
  ('Do you have vegan options?', 'Yes, we offer a range of vegan and plant-based options on our menu.', 'menu', 3, true),
  ('Can I order online?', 'Currently we accept reservations online. For orders, please visit us in store or call ahead.', 'ordering', 4, true)
ON CONFLICT DO NOTHING;

-- Default menu categories
INSERT INTO menu_categories (name, slug, description, sort_order, is_active) VALUES
  ('Coffee', 'coffee', 'Our signature coffee selection', 1, true),
  ('Espresso', 'espresso', 'Classic and specialty espresso drinks', 2, true),
  ('Tea', 'tea', 'Premium loose leaf and herbal teas', 3, true),
  ('Cold Drinks', 'cold-drinks', 'Refreshing cold beverages', 4, true),
  ('Pastries', 'pastries', 'Freshly baked pastries and breads', 5, true),
  ('Breakfast', 'breakfast', 'Hearty breakfast options', 6, true),
  ('Desserts', 'desserts', 'Sweet treats and desserts', 7, true)
ON CONFLICT (slug) DO NOTHING;

-- Default blog categories
INSERT INTO blog_categories (name, slug, description, sort_order) VALUES
  ('Coffee Culture', 'coffee-culture', 'Stories about coffee culture and lifestyle', 1),
  ('Brewing Guides', 'brewing-guides', 'How to brew the perfect cup', 2),
  ('Origin Stories', 'origin-stories', 'Where our coffee comes from', 3),
  ('News & Updates', 'news-updates', 'Latest news from our shop', 4)
ON CONFLICT (slug) DO NOTHING;
