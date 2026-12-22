-- ============================================================================
-- LICHT: gift sets. Adds a "Gift Sets" category and 10 ready-made sets built from the
-- 15 products already in the shop, so the collection reads as a fuller range.
-- Run in: Supabase Dashboard > SQL Editor > New query. Safe to re-run (existing rows are left alone).
--
-- Each set is priced at 90% of its items bought separately (a 10% set saving).
-- Sets are published straight away. To hide them, run the HIDE line at the bottom.
-- Stock: every set uses the same units as its items, so a sold set reduces what is left to sell
-- separately. Each set starts at 50 units; change this in Admin > Products to match what you can pack.
-- ============================================================================

insert into public.categories (slug, name, description, image_url, sort_order, is_active) values
  ('gift-sets', 'Gift Sets', 'Ready-to-give sets that pair our favourite pieces at a set price.', null, 4, true)
on conflict (slug) do nothing;

insert into public.products (slug, name, short_description, description, price, price_is_from, category_slug, images, occasions,
  is_personalisable, personalisation_fields, min_quantity, stock, lead_time_days, is_bestseller, is_featured, is_active, sort_order)
select v.slug, v.name, v.short_description, v.description, v.price, false, v.category_slug, array[]::text[], v.occasions,
  false, '[]'::jsonb, 1, 50, 3, v.is_bestseller, v.is_featured, true, v.sort_order
from (values
  ('executive-tech-set', 'Executive Tech Set', 'Power bank, car charger and phone holder.', 'A tidy trio for the busy professional. Includes: Slim Power Bank, Car Charger, Phone Holder. Bought separately these come to $46.60; as a set you save 10%.', 41.94, 'gift-sets', array['corporate','birthdays']::text[], true, true, 16),
  ('desk-and-charge-set', 'Desk & Charge Set', 'Speaker, magnetic power bank and phone holder.', 'Everything for a well-powered desk. Includes: Portable Speaker, Mag Power Bank, Phone Holder. Bought separately these come to $38.40; as a set you save 10%.', 34.56, 'gift-sets', array['corporate','birthdays']::text[], false, false, 17),
  ('home-comfort-set', 'Home Comfort Set', 'Steam iron, aroma diffuser and lint remover.', 'Small home helpers, gift-ready together. Includes: Handheld Steam Iron, Aroma Diffuser, Lint Remover. Bought separately these come to $37.00; as a set you save 10%.', 33.30, 'gift-sets', array['birthdays','anniversaries']::text[], true, false, 18),
  ('travel-companion-set', 'Travel Companion Set', 'Diamond flask, mini fan and magnetic power bank.', 'Light things worth packing for any trip. Includes: Diamond Flask, Diamond Mini Fan, Mag Power Bank. Bought separately these come to $29.40; as a set you save 10%.', 26.46, 'gift-sets', array['birthdays','special']::text[], false, true, 19),
  ('kids-birthday-set', 'Kids'' Birthday Set', 'Backpack, mini fan and diamond flask.', 'A fun, colourful gift for a young birthday guest. Includes: Kids'' Backpack, Diamond Mini Fan, Diamond Flask. Bought separately these come to $31.40; as a set you save 10%.', 28.26, 'gift-sets', array['birthdays']::text[], true, false, 20),
  ('sparkle-gift-duo', 'Sparkle Gift Duo', 'Diamond flask and diamond mini fan.', 'Two sparkling pieces in one simple gift. Includes: Diamond Flask, Diamond Mini Fan. Bought separately these come to $21.60; as a set you save 10%.', 19.44, 'gift-sets', array['birthdays','anniversaries']::text[], false, false, 21),
  ('music-and-power-set', 'Music & Power Set', 'Portable speaker and slim power bank.', 'Play it loud, keep it charged. Includes: Portable Speaker, Slim Power Bank. Bought separately these come to $49.00; as a set you save 10%.', 44.10, 'gift-sets', array['birthdays','corporate']::text[], false, false, 22),
  ('creator-set', 'Creator Set', 'Gimbal camera, slim power bank and phone holder.', 'Shoot steady and keep shooting. Includes: Handheld Gimbal Camera, Slim Power Bank, Phone Holder. Bought separately these come to $132.80; as a set you save 10%.', 119.52, 'gift-sets', array['special','corporate']::text[], false, true, 23),
  ('kitchen-and-home-set', 'Kitchen & Home Set', '2.5L kettle and aroma diffuser.', 'A warm, welcoming pair for any home. Includes: Kettle 2.5L, Aroma Diffuser. Bought separately these come to $37.80; as a set you save 10%.', 34.02, 'gift-sets', array['anniversaries','birthdays']::text[], false, false, 24),
  ('corporate-welcome-set', 'Corporate Welcome Set', 'Two power banks, car charger and phone holder.', 'A practical welcome pack for clients and teams. Includes: Slim Power Bank, Mag Power Bank, Car Charger, Phone Holder. Bought separately these come to $54.40; as a set you save 10%.', 48.96, 'gift-sets', array['corporate']::text[], true, false, 25)
) as v(slug, name, short_description, description, price, category_slug, occasions, is_bestseller, is_featured, sort_order)
on conflict (slug) do nothing;

-- HIDE (optional): remove the leading -- to hide the sets and the category again.
-- update public.products set is_active = false where category_slug = 'gift-sets';
-- update public.categories set is_active = false where slug = 'gift-sets';
