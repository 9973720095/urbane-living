// False ceiling landing pages (Gurugram first): one page per material + price + contractor.
// Layout: pages/CeilingLandingPage.jsx. Route + sitemap: App.js and public/sitemap.xml (path = '/' + slug).
// Rules: no prices on the website (the calculator shows the customer's own estimate), only true claims,
// only our own photos. Photos are galleries managed in Admin -> False Ceiling Types.
import { slot, slotAlt, gallery } from './media';

const page = (slug, label) => ({ slug, label: `${label} page` });

// [photo key, caption]
const photos = (slug, label, list) =>
  gallery(`${slug}.gallery`, `${label} page › Photos`, list.map(([key, title]) => ({ key, title })))
    .map((x) => ({ id: x.id, title: x.title, alt: x.alt, src: x.src(1200), thumb: x.src(720) }));

const hero = (slug, label, key) => ({
  image: slot(`${slug}.banner`, key, 1600, `${label} page › Top banner`),
  imageAlt: slotAlt(`${slug}.banner`, key),
});

const gurgaonAreas = [
  ['Golf Course Road', '/interior-designers/gurgaon/golf-course-road'],
  ['Golf Course Extension Road', '/interior-designers/gurgaon/golf-course-extension-road'],
  ['Sohna Road', '/interior-designers/gurgaon/sohna-road'],
  ['Dwarka Expressway', '/interior-designers/gurgaon/dwarka-expressway'],
  ['New Gurgaon', '/interior-designers/gurgaon/new-gurgaon'],
  ['DLF Phase 1–5', '/interior-designers/gurgaon/dlf-phase-1-5'],
  ['South City', '/interior-designers/gurgaon/south-city'],
  ['Palam Vihar', '/interior-designers/gurgaon/palam-vihar'],
  ['Sector 56', '/interior-designers/gurgaon/sector-56'],
  ['Sector 57', '/interior-designers/gurgaon/sector-57'],
  ['MG Road', '/interior-designers/gurgaon/mg-road'],
];

const commonFacts = ['Free site visit & 3D design', 'Done in about 7 days*', '10-year anti-crack warranty', 'Itemised quote, locked when you book'];

/* ───────────────────────── 1. Gypsum ───────────────────────── */
const G = page('gypsum-false-ceiling', 'Gypsum False Ceiling');
const gypsum = {
  ...G,
  material: 'gypsum',
  menu: 'Gypsum',
  seo: {
    title: 'Gypsum False Ceiling in Gurgaon | Designs, Price per Sq Ft',
    description: 'Gypsum false ceiling in Gurgaon & Delhi NCR: cove and layered designs on a GI frame, done in about 7 days* with a 10-year anti-crack warranty. Free calculator.',
  },
  hero: {
    title: 'Gypsum False Ceiling',
    highlight: 'in Gurgaon & Delhi NCR',
    subTitle: 'Smooth, crack-resistant gypsum ceilings with cove and spot lights planned in, fitted by our own team.',
    formTitle: 'Get Your Gypsum Ceiling Quote',
    ...hero(G.slug, G.label, 'livingCoveCeiling'),
  },
  intro: {
    tag: 'GYPSUM FALSE CEILING',
    title: 'Why most Gurugram flats choose gypsum',
    paragraphs: [
      'A gypsum false ceiling is made of factory-made gypsum boards screwed to a galvanised steel (GI) frame that hangs from your roof slab. The joints are taped, filled and finished with putty and paint, so the ceiling looks like one smooth surface.',
      'Because the boards come ready from the factory, the work is mostly dry and quick: less dust and mess in your flat, and an even finish in every room. That is why gypsum is the default choice for living rooms and bedrooms in Gurugram apartments and builder floors.',
    ],
  },
  benefits: {
    title: 'What you get with a gypsum ceiling',
    items: [
      ['Fast and clean work', 'Dry board work instead of wet plaster, so a typical home is ready in about 7 days* with much less dust.'],
      ['Smooth, even finish', 'Factory-made boards give the same flat finish in every room, ideal under soft cove light.'],
      ['Hides wires and AC pipes', 'Wiring, AC drain pipes and duct work stay above the ceiling, with service panels where needed.'],
      ['Lights planned in', 'Cove strips, spot lights and panel lights are marked in the 3D design before work starts.'],
      ['Fire-resistant board', 'Gypsum does not catch fire easily, which makes it a safe choice for homes.'],
      ['Cooler, quieter rooms', 'The air gap above the ceiling helps keep heat and outside noise down a little.'],
    ],
  },
  uses: {
    title: 'Where gypsum works best',
    items: [
      ['Living room', 'Peripheral cove with hidden LED strip, spot lights over the sofa and a chandelier point.'],
      ['Bedroom', 'A soft cove for indirect light, with the AC grille kept inside the ceiling line.'],
      ['Dining area', 'A raised panel with a pendant point over the table.'],
      ['Kitchen', 'Moisture-resistant gypsum board, with space kept for the chimney duct.'],
    ],
  },
  goodToKnow: {
    title: 'Good to know before you choose gypsum',
    pros: ['Quickest and cleanest option for ready flats', 'Most consistent finish', 'Easy to repair: a damaged board section can be cut out and replaced'],
    cons: ['Standard gypsum does not like water: use moisture-resistant board or PVC in bathrooms and balconies', 'Very detailed curves and mouldings are easier in POP'],
  },
  gallery: { title: 'Gypsum ceiling designs by our team', items: photos(G.slug, G.label, [
    ['livingRoundCeiling', 'Round layered ceiling over the living room'],
    ['livingTvWall', 'Layered ceiling with cove light and chandelier'],
    ['plumBedroom', 'Bedroom ceiling with soft cove light'],
    ['openPlanLiving', 'Peripheral ceiling with track lights'],
    ['diningPendant', 'Recessed ceiling over the dining table'],
    ['kitchenLOpen', 'Clean flat ceiling in an open kitchen'],
  ]) },
  faqs: [
    { q: 'What is the gypsum false ceiling price per sq ft in Gurgaon?', a: 'It depends on the design (flat, cove or multi-level), the measured area, the number of light points and the board and channel brands. Select Gypsum in the free calculator on this page to see the estimate for your room in seconds; the final rate is fixed in an itemised quote after a free site visit.' },
    { q: 'How long does a gypsum false ceiling last?', a: 'A gypsum ceiling on a galvanised steel frame, with every joint taped and filled, can last 15–20 years or more. We give a written 10-year anti-crack warranty.' },
    { q: 'Can gypsum false ceiling be used in a bathroom or kitchen?', a: 'Use moisture-resistant gypsum board in kitchens. For bathrooms and open balconies, PVC panels or moisture-resistant board are the right choice; standard gypsum should not be used where it gets wet.' },
    { q: 'Does a gypsum ceiling crack?', a: 'Cracks usually come from weak framing or untaped joints. We use GI channels, correct hanger spacing, tape and fill every joint and leave a shadow gap at the walls, which prevents most cracks.' },
    { q: 'How long does gypsum ceiling work take?', a: 'A typical home of up to about 1,000 sq. ft. of ceiling takes around 7 working days after the design is approved: framing, board fixing, jointing, putty and paint.' },
    { q: 'Is gypsum better than POP?', a: 'For most flats, yes: it is faster, cleaner and more even. POP is better only for curved or detailed designs. Many homes use gypsum for the main ceiling and POP for one feature.' },
  ],
};

/* ───────────────────────── 2. POP ───────────────────────── */
const P = page('pop-false-ceiling', 'POP False Ceiling');
const pop = {
  ...P,
  material: 'pop',
  menu: 'POP',
  seo: {
    title: 'POP False Ceiling in Gurgaon | Designs & Price per Sq Ft',
    description: 'POP false ceiling in Gurgaon & Delhi NCR for curved, round and detailed designs, with cove lights planned in. Free calculator, site visit, 10-year warranty.',
  },
  hero: {
    title: 'POP False Ceiling',
    highlight: 'in Gurgaon & Delhi NCR',
    subTitle: 'Curves, domes and detailed mouldings shaped by hand on a steel frame, with lights planned in.',
    formTitle: 'Get Your POP Ceiling Quote',
    ...hero(P.slug, P.label, 'livingFlowerCeiling'),
  },
  intro: {
    tag: 'POP FALSE CEILING',
    title: 'When POP is the right choice',
    paragraphs: [
      'POP (Plaster of Paris) is a powder made from gypsum. It is mixed with water at site and shaped on a metal frame, so a skilled team can form almost any shape: round centre panels, waves, domes and classic mouldings.',
      'That freedom is why POP is chosen for designer living rooms, feature panels over a dining table and playful kids room ceilings. It needs more labour and drying time than gypsum boards, so we plan the work around your move-in date.',
    ],
  },
  benefits: {
    title: 'What POP does best',
    items: [
      ['Any shape you like', 'Round, curved, wavy or dome designs that boards cannot follow easily.'],
      ['Detailed mouldings', 'Classic cornices, borders and patterns for a traditional or luxury look.'],
      ['Seamless finish', 'Shaped as one piece at site, then finished with putty and paint.'],
      ['Matches old POP', 'Ideal when you repair or extend an existing POP ceiling.'],
      ['Mix with gypsum', 'Gypsum for the main ceiling, POP for one feature: the best of both.'],
      ['Lights planned in', 'Cove and spot lights are marked in your 3D design before shaping starts.'],
    ],
  },
  uses: {
    title: 'Where POP works best',
    items: [
      ['Living room centre', 'A round or curved panel with cove light over the seating area.'],
      ['Dining area', 'A circular panel over a round table, with a pendant point.'],
      ['Kids room', 'Stars, clouds or soft curves for a playful room.'],
      ['Classic interiors', 'Cornices and mouldings for a traditional look.'],
    ],
  },
  goodToKnow: {
    title: 'Good to know before you choose POP',
    pros: ['Best for curves and detail', 'One seamless surface', 'Easy to match with an old POP ceiling'],
    cons: ['Wet work: more dust and mess than gypsum boards', 'Needs drying time, so it takes longer', 'The finish depends a lot on the skill of the team'],
  },
  gallery: { title: 'Curved and designer ceilings (POP suits shapes like these)', items: photos(P.slug, P.label, [
    ['masterBedroomRound', 'Round cove ceiling in a master bedroom'],
    ['kidsBedroomBlue', 'Sun-shaped ceiling in a kids room'],
    ['livingRoundCeiling', 'Round layered ceiling over the sofa'],
    ['diningOpenKitchen', 'Dining ceiling with cluster pendant'],
    ['livingSofa', 'Layered ceiling with chandelier'],
    ['plumBedroom', 'Arched bed wall under a cove ceiling'],
  ]) },
  faqs: [
    { q: 'What is the POP false ceiling price per sq ft in Gurgaon?', a: 'POP costs about the same per sq. ft. as gypsum, with more labour and drying time for curves and mouldings. Select POP in the free calculator on this page to see your estimate; the final rate is fixed in an itemised quote after a free site visit.' },
    { q: 'Is POP better than gypsum?', a: 'POP is better for curved, round and detailed designs. For straight lines and cove lighting, gypsum is faster, cleaner and more even. Many homes use both.' },
    { q: 'Does POP false ceiling crack?', a: 'POP cracks if the mix or curing is rushed or the frame is weak. We use a galvanised steel frame, give it proper drying time and leave a shadow gap at the walls. We give a written 10-year anti-crack warranty.' },
    { q: 'How long does POP ceiling work take?', a: 'Longer than gypsum, because POP is wet work that needs drying time. Your quote includes a written timeline for your rooms.' },
    { q: 'Can POP be used in a bathroom?', a: 'No. POP does not like moisture. Use PVC panels or moisture-resistant gypsum in bathrooms and open balconies.' },
    { q: 'Can you repair or extend my old POP ceiling?', a: 'Yes. POP is the right material to repair or extend an existing POP ceiling so the new part matches the old.' },
  ],
};

/* ───────────────────────── 3. PVC ───────────────────────── */
const V = page('pvc-false-ceiling', 'PVC False Ceiling');
const pvc = {
  ...V,
  material: 'pvc',
  menu: 'PVC',
  seo: {
    title: 'PVC False Ceiling for Bathroom & Balcony | Gurgaon & NCR',
    description: 'PVC false ceiling for bathrooms, balconies and utility areas in Gurgaon & Delhi NCR: waterproof, easy to clean, quick to fit. Free calculator and site visit.',
  },
  hero: {
    title: 'PVC False Ceiling',
    highlight: 'for Bathrooms & Balconies',
    subTitle: 'Waterproof, easy-to-clean ceiling panels for wet and outdoor areas, fitted quickly by our own team.',
    formTitle: 'Get Your PVC Ceiling Quote',
    ...hero(V.slug, V.label, 'bathroomStoneVanity'),
  },
  intro: {
    tag: 'PVC FALSE CEILING',
    title: 'The ceiling for wet and outdoor areas',
    paragraphs: [
      'PVC ceiling panels are light, waterproof plastic panels that click together on a frame. They do not soak up water, so they do not swell, sag or get damp patches the way plaster can in a bathroom.',
      'That makes PVC the practical choice for bathrooms, open balconies, utility areas and spots near the kitchen sink, where steam, monsoon humidity or rain would damage a gypsum or POP ceiling.',
    ],
  },
  benefits: {
    title: 'Why PVC for wet areas',
    items: [
      ['100% waterproof', 'Steam, splashes and humidity do not damage the panels.'],
      ['Easy to clean', 'Wipe with a damp cloth; no repainting needed.'],
      ['Quick to fit', 'Panels click together, so a bathroom ceiling is fitted fast.'],
      ['Many finishes', 'Plain white, wood-look and printed panels.'],
      ['Light weight', 'Easy on the frame, simple to open for maintenance.'],
      ['No damp marks', 'No peeling paint or fungus patches like on plaster ceilings.'],
    ],
  },
  uses: {
    title: 'Where PVC works best',
    items: [
      ['Bathrooms', 'Over the shower area and the whole bathroom, with exhaust and light cut-outs.'],
      ['Open balconies', 'Wood-look panels that handle sun, rain and dust.'],
      ['Utility & wash area', 'Near washing machines and drying areas.'],
      ['Near the kitchen sink', 'Where steam and water reach the ceiling.'],
    ],
  },
  goodToKnow: {
    title: 'Good to know before you choose PVC',
    pros: ['Waterproof and easy to clean', 'Fast installation', 'Good for rented homes and quick upgrades'],
    cons: ['Looks less premium than a painted gypsum ceiling in living rooms', 'Not for curves or cove designs', 'Keep away from direct heat sources like a chimney outlet'],
  },
  gallery: { title: 'Bathrooms and wet areas we design', items: photos(V.slug, V.label, [
    ['guestBathroom', 'Bathroom with backlit mirror and glass shower'],
    ['bathroomBeige', 'Beige bathroom with niche shelf'],
    ['guestBathroomShower', 'Shower area with glass partition'],
    ['bathroomVanity', 'Bathroom vanity with patterned tiles'],
    ['guestBathroomVanity', 'Backlit mirror and wooden vanity'],
    ['galleyKitchen', 'Parallel kitchen near the utility area'],
  ]) },
  faqs: [
    { q: 'What is the PVC false ceiling price per sq ft?', a: 'It depends on the panel type and finish, the area and the cut-outs for lights and exhaust. Select PVC in the free calculator on this page to see your estimate; the final rate comes in an itemised quote after a free site visit.' },
    { q: 'Is PVC false ceiling good for a bathroom?', a: 'Yes. PVC is waterproof and easy to clean, so it is one of the best choices for bathrooms, along with moisture-resistant gypsum board.' },
    { q: 'Can PVC ceiling be used in a balcony?', a: 'Yes. PVC and wood-look PVC panels handle sun, rain and dust on open balconies, and can have warm lights for the evening.' },
    { q: 'How long does a PVC ceiling last?', a: 'Good-quality PVC panels on a proper frame last many years in wet areas. Keep them away from direct heat such as a chimney outlet.' },
    { q: 'PVC or gypsum: which is better for a kitchen?', a: 'Moisture-resistant gypsum gives a smoother, more premium look; PVC is fully waterproof and easier to wipe clean. Near the sink or in a utility area, PVC is often the practical pick.' },
    { q: 'Can you put lights in a PVC ceiling?', a: 'Yes. Spot or panel lights and the exhaust fan are fitted in neat cut-outs planned before the work.' },
  ],
};

/* ───────────────────────── 4. Wooden ───────────────────────── */
const W = page('wooden-false-ceiling', 'Wooden False Ceiling');
const wooden = {
  ...W,
  material: 'wooden',
  menu: 'Wooden',
  seo: {
    title: 'Wooden False Ceiling Designs in Gurgaon & Delhi NCR',
    description: 'Wooden false ceiling in Gurgaon & Delhi NCR: wooden strips, slats and veneer panels over the bed, dining table or balcony. Free calculator and site visit.',
  },
  hero: {
    title: 'Wooden False Ceiling',
    highlight: 'Designs in Gurgaon & NCR',
    subTitle: 'Warm wooden strips, slats and veneer panels as a feature over the bed, dining table or lounge.',
    formTitle: 'Get Your Wooden Ceiling Quote',
    ...hero(W.slug, W.label, 'swingLounge'),
  },
  intro: {
    tag: 'WOODEN FALSE CEILING',
    title: 'A warm feature, not the whole ceiling',
    paragraphs: [
      'A wooden false ceiling uses wooden strips, slats or veneer and laminate panels on a frame. It brings warmth and texture that a plain white ceiling cannot.',
      'In most homes, wood works best as an accent: a strip above the bed, a panel over the dining table, slats in a lounge corner or a wood-look balcony ceiling, combined with a gypsum ceiling in the rest of the room.',
    ],
  },
  benefits: {
    title: 'Why choose a wooden ceiling',
    items: [
      ['Warm, natural look', 'Wood grain and slats add texture and a premium, hotel-like feel.'],
      ['Great with lights', 'Hidden strips between slats or around a panel give a soft glow.'],
      ['Works with gypsum', 'Wood for the feature, gypsum for the rest of the ceiling.'],
      ['Many finishes', 'Veneer, laminate in wood grain, or slats in different widths.'],
      ['Hides beams neatly', 'A wooden panel can turn an awkward beam into a feature.'],
      ['Easy upkeep', 'A sealed or laminated finish just needs dusting; no repainting.'],
    ],
  },
  uses: {
    title: 'Where a wooden ceiling works best',
    items: [
      ['Over the bed', 'A wooden strip that runs from the bed wall onto the ceiling.'],
      ['Dining area', 'A wooden panel with a pendant light over the table.'],
      ['Lounge & TV corner', 'Slats or panels for a cosy, warm corner.'],
      ['Balcony', 'Wood-look panels that handle sun and rain.'],
    ],
  },
  goodToKnow: {
    title: 'Good to know before you choose wood',
    pros: ['Warm, premium look', 'Pairs well with gypsum and hidden lights', 'Can hide beams'],
    cons: ['Costs more than gypsum or POP per sq. ft.', 'Needs proper treatment against moisture and termites', 'Best used as an accent, not for the full ceiling'],
  },
  gallery: { title: 'Wood in our ceilings and rooms', items: photos(W.slug, W.label, [
    ['parentsBedroom', 'Wooden ceiling panels in a bedroom'],
    ['swingLoungeAlt', 'Lounge with wooden partition and swing'],
    ['livingArchway', 'Wooden archway and warm living room'],
    ['diningCrockery', 'Dining area with wooden crockery unit'],
    ['livingTvWallWide', 'Wooden TV wall under a cove ceiling'],
    ['diningToKitchen', 'Wooden tall unit beside the dining area'],
  ]) },
  faqs: [
    { q: 'What is the wooden false ceiling price per sq ft?', a: 'Wooden ceilings cost more than gypsum or POP, and the rate depends on the wood or veneer, the design and the lights. Select Wooden in the free calculator on this page to see your estimate; the final rate comes in an itemised quote after a free site visit.' },
    { q: 'Is a wooden false ceiling a good idea?', a: 'Yes, as an accent. A wooden strip or panel over the bed, dining table or lounge gives warmth, while gypsum covers the rest of the ceiling.' },
    { q: 'Will a wooden ceiling get termites or moisture damage?', a: 'Not when the wood or board is treated and the panels are kept away from leaks. Fix any seepage in the slab before the ceiling is made.' },
    { q: 'Can a wooden ceiling be used on a balcony?', a: 'Use wood-look PVC or treated exterior-grade panels on open balconies, so sun and rain do not damage them.' },
    { q: 'Can you add lights in a wooden ceiling?', a: 'Yes. Hidden LED strips between slats or around a panel, and spot lights, are planned in the 3D design.' },
    { q: 'Wood or wood-look laminate: which should I choose?', a: 'Real veneer gives natural grain; wood-grain laminate is tougher and easier to maintain. Both are shown to you in the 3D design and named in your quote.' },
  ],
};

/* ───────────────────────── 5. Price ───────────────────────── */
const R = page('false-ceiling-price', 'False Ceiling Price');
const price = {
  ...R,
  material: null,
  menu: 'Price per sq ft',
  linkLabel: 'False Ceiling Price per Sq Ft',
  seo: {
    title: 'False Ceiling Price per Sq Ft with Material | Free Calculator',
    description: 'Calculate your false ceiling price per sq ft with material in 30 seconds: gypsum, POP, PVC or wooden, any design and lights. Free site visit in Gurugram & NCR.',
  },
  hero: {
    title: 'False Ceiling Price',
    highlight: 'per Sq Ft with Material',
    subTitle: 'Work out your own estimate in 30 seconds, then get an itemised quote locked when you book.',
    formTitle: 'Get Your Exact Quote',
    ...hero(R.slug, R.label, 'livingTvWallWide'),
  },
  estimatorFirst: true,
  intro: {
    tag: 'FALSE CEILING PRICE',
    title: 'What decides your price per sq ft',
    paragraphs: [
      'A false ceiling rate per sq. ft. covers the board or panel with material, the metal frame, labour and finishing. Light points are usually counted separately. So two quotes with different "rates" may not include the same things.',
      'Use the calculator above for your own estimate. The five things below decide the final figure in your itemised quote after a free site visit.',
    ],
  },
  benefits: {
    title: 'The 5 things that decide the price',
    items: [
      ['1. Material', 'Gypsum and POP are the most economical; PVC and wood cost more and are used in smaller areas.'],
      ['2. Design', 'Flat costs the least, a peripheral cove more, and multi-level or curved designs the most.'],
      ['3. Area', 'Length × width of each room, plus the vertical drops of cove and layered designs.'],
      ['4. Lights', 'Each spot, panel or strip point with wiring is usually counted separately.'],
      ['5. Finishing & warranty', 'Tape, putty, primer and paint, and a written warranty. Ours is 10 years anti-crack.'],
      ['Also called "fall ceiling"', 'Many people search for a fall ceiling price: it is the same thing as a false ceiling.'],
    ],
  },
  uses: {
    title: 'Price by material: where each one fits',
    items: [
      ['Gypsum', 'Base option for living rooms and bedrooms.', '/gypsum-false-ceiling'],
      ['POP', 'About the same as gypsum, more labour for curves.', '/pop-false-ceiling'],
      ['PVC', 'Higher; used in bathrooms and balconies.', '/pvc-false-ceiling'],
      ['Wooden', 'Highest; used as an accent.', '/wooden-false-ceiling'],
    ],
  },
  goodToKnow: {
    title: 'Compare quotes the right way',
    pros: ['Measured area written for each room', 'Board and channel brand names in writing', 'Light points counted, with wiring and fittings stated', 'Putty, primer and paint included', 'Written timeline and warranty'],
    cons: ['A low rate that leaves out wiring and lights', 'Wooden battens instead of GI channels', 'Quotes that stop at "board fixing" with no finishing', 'No written warranty'],
    prosTitle: 'Check that your quote has',
    consTitle: 'Watch out for',
  },
  gallery: { title: 'Designs at every budget', items: photos(R.slug, R.label, [
    ['guestRoom', 'Simple flat ceiling in a guest room'],
    ['livingCoveCeiling', 'Cove-lit layered ceiling in a living room'],
    ['masterBedroomRound', 'Round cove ceiling in a master bedroom'],
    ['diningPendant', 'Recessed dining ceiling with pendant'],
    ['swingLounge', 'Wooden ceiling over a lounge corner'],
    ['bathroomStoneVanity', 'Bathroom with a moisture-proof ceiling'],
  ]) },
  faqs: [
    { q: 'What is the false ceiling price per sq ft with material?', a: 'It depends on the material (gypsum, POP, PVC or wooden), the design (flat, cove or multi-level), the area and the light points. Use the free calculator on this page to see your estimate in about 30 seconds; the final rate is fixed in an itemised quote after a free site visit.' },
    { q: 'Is the false ceiling rate per sq ft the full price?', a: 'Usually not. Light points, wiring and fittings are often counted separately, and some quotes leave out putty, primer and paint. Ask for all of it in writing.' },
    { q: 'Which false ceiling material is the cheapest?', a: 'Gypsum and POP are the most economical for living rooms and bedrooms. PVC and wooden ceilings cost more and are usually used in smaller areas.' },
    { q: 'Is a fall ceiling the same as a false ceiling?', a: 'Yes. "Fall ceiling" is another name for a false ceiling: a second ceiling hung below the slab to hide wiring and pipes and add lights.' },
    { q: 'How do I measure my ceiling area?', a: 'Length × width of the room gives the flat area. Cove and multi-level designs also count the vertical drops, so the billed area can be a little higher. Ask for the measured area in writing.' },
    { q: 'Is the site visit free?', a: 'Yes. The site visit, measurement and 3D design are free. You decide after you see the design and the itemised quote.' },
  ],
};

/* ───────────────────────── 6. Contractor, Gurgaon ───────────────────────── */
const C = page('false-ceiling-contractor-gurgaon', 'False Ceiling Contractor Gurgaon');
const contractor = {
  ...C,
  material: null,
  menu: 'Contractor in Gurgaon',
  linkLabel: 'False Ceiling Contractor in Gurgaon',
  seo: {
    title: 'False Ceiling Contractor in Gurgaon | 3D Design, 7 Days*',
    description: 'False ceiling contractor in Gurgaon: free site visit, 3D design, itemised quote and our own team for gypsum, POP, PVC and wooden ceilings. 10-year warranty.',
  },
  hero: {
    title: 'False Ceiling Contractor',
    highlight: 'in Gurgaon (Gurugram)',
    subTitle: 'One team from measurement and 3D design to a finished, painted ceiling, with a written warranty.',
    formTitle: 'Book a Free Site Visit',
    ...hero(C.slug, C.label, 'ceilingHeroLiving'),
  },
  intro: {
    tag: 'FALSE CEILING CONTRACTOR IN GURGAON',
    title: 'Why families in Gurugram book us',
    paragraphs: [
      'We design your ceiling in 3D with the lights planned in, give you an itemised quote that is locked when you book, and install it with our own team, not passed on to a sub-contractor. One point of contact from the first visit to handover.',
      'In Gurugram we have done false ceiling and wardrobes for a 3 BHK at DLF Park Place on Golf Course Road, and complete home interiors on Sohna Road and MG Road.',
    ],
  },
  benefits: {
    title: 'What you get',
    items: [
      ['Free site visit', 'We measure every room and check beams, AC ducts and light points.'],
      ['3D design first', 'You see the ceiling and lights in 3D before any work starts.'],
      ['Itemised quote', 'Area, materials, brands, lights and finishing written room by room, locked when you book.'],
      ['Our own team', 'Framing, boards, jointing, putty and paint by one team.'],
      ['About 7 days*', 'A typical home of up to about 1,000 sq. ft. of ceiling after design approval.'],
      ['10-year warranty', 'A written anti-crack warranty on our false ceiling work.'],
    ],
  },
  uses: {
    title: 'What works in each kind of Gurugram home',
    items: [
      ['Premium apartments', 'Golf Course Road & Extension: layered gypsum with a cove, spots and chandelier points; ducted AC grilles planned into the ceiling line.'],
      ['New possession flats', 'Dwarka Expressway, Sohna Road, New Gurgaon: do the ceiling after electrical and AC piping, before kitchens and wardrobes.'],
      ['Builder floors', 'DLF Phases, South City, Palam Vihar, Sectors 56–57: a peripheral ceiling that hides beams and keeps the centre high.'],
      ['Older apartments', 'MG Road and central Gurugram: a simple cove and better lighting, without a long renovation.'],
    ],
  },
  goodToKnow: {
    title: 'Before you book any contractor',
    pros: ['Measured area written for each room', 'GI channels and board brands named', 'Light points and wiring stated', 'Putty, primer, paint and cleaning included', 'Written timeline and warranty'],
    cons: ['No 3D design or drawing before work', 'Verbal rates without a written quote', 'Society rules (working hours, lift booking, debris) not planned', 'No warranty'],
    prosTitle: 'Ask for',
    consTitle: 'Red flags',
  },
  areas: { title: 'Areas we cover in Gurugram', items: gurgaonAreas },
  gallery: { title: 'Ceilings by our team', items: photos(C.slug, C.label, [
    ['livingTvWall', 'Layered ceiling with cove light and chandelier'],
    ['livingCoveCeiling', 'Cove-lit layered living room ceiling'],
    ['parentsBedroom', 'Wooden ceiling panels over a bed'],
    ['kidsRoomJungle', 'Kids room ceiling with soft light'],
    ['uShapeKitchen', 'Kitchen ceiling with recessed lights'],
    ['diningOpenKitchen', 'Dining ceiling with cluster pendant'],
  ]) },
  faqs: [
    { q: 'How do I choose a false ceiling contractor in Gurgaon?', a: 'Ask for a 3D design, a written itemised quote with the measured area, board and channel brands and light points, a written timeline and a written warranty. Check that putty, primer, paint and cleaning are included.' },
    { q: 'Which areas of Gurgaon do you cover?', a: 'All of Gurugram, including Golf Course Road, Golf Course Extension Road, Sohna Road, Dwarka Expressway, New Gurgaon, DLF Phases 1–5, South City, Palam Vihar, Sector 56, Sector 57 and MG Road.' },
    { q: 'Do you work with your own team?', a: 'Yes. Framing, board work, jointing, putty and paint are done by our own team, with one point of contact from the site visit to handover.' },
    { q: 'How long does a false ceiling take in Gurgaon?', a: 'Around 7 working days after design approval for a typical home of up to about 1,000 sq. ft. of ceiling. In high-rises we plan the schedule with your society for working hours and lift booking.' },
    { q: 'What is the false ceiling cost in Gurgaon?', a: 'It depends on the material, design, area and lights. Use our free calculator for your estimate; the final rate is fixed in an itemised quote after a free site visit.' },
    { q: 'Do you give a warranty?', a: 'Yes, a written 10-year anti-crack warranty on our false ceiling work.' },
  ],
};


/* ═════════════════════════ Phase 2: room pages ═════════════════════════ */

/* ───────────────────────── 7. Bedroom ───────────────────────── */
const B = page('false-ceiling-design-for-bedroom', 'Bedroom False Ceiling');
const bedroom = {
  ...B,
  material: 'gypsum',
  menu: 'Bedroom',
  seo: {
    title: 'False Ceiling Design for Bedroom | Gurgaon & Delhi NCR',
    description: 'Bedroom false ceiling designs in Gurgaon & Delhi NCR: soft cove light, wooden strips over the bed, AC kept in the ceiling line. Free 3D design and calculator.',
  },
  hero: {
    title: 'False Ceiling Design',
    highlight: 'for Bedroom',
    subTitle: 'Soft, indirect light for better sleep, with the AC and wiring hidden neatly in the ceiling.',
    formTitle: 'Get Your Bedroom Ceiling Quote',
    ...hero(B.slug, B.label, 'masterBedroomRound'),
  },
  intro: {
    tag: 'BEDROOM FALSE CEILING',
    title: 'A ceiling made for rest',
    paragraphs: [
      'A bedroom ceiling should calm the room down, not light it up like an office. The best bedroom designs use a soft cove of hidden LED light around the edge, a few warm spot lights for reading, and dimmable control so the light can drop at night.',
      'We plan the ceiling with the bed, wardrobe and AC position together in your 3D design, so the AC grille, curtain pelmet and lights all line up, and nothing shines straight into your eyes when you lie down.',
    ],
  },
  benefits: {
    title: 'What makes a good bedroom ceiling',
    items: [
      ['Soft cove light', 'Hidden LED strip around the edge gives a warm glow without glare.'],
      ['No light over the pillow', 'Spot lights are placed away from where you lie, so they never shine in your eyes.'],
      ['Dimmable and warm', 'Warm white light that you can dim for the night.'],
      ['AC kept in the ceiling line', 'Split or ducted AC grilles planned into the design, not added later.'],
      ['Curtain pelmet built in', 'A recess for curtain tracks and hidden light along the window.'],
      ['Feature over the bed', 'A wooden strip or panel that runs from the bed wall onto the ceiling.'],
    ],
  },
  uses: {
    title: 'Bedroom ceiling ideas',
    items: [
      ['Simple cove', 'A peripheral gypsum ceiling with hidden LED: clean and timeless.'],
      ['Wooden strip over the bed', 'Warm wood running from the bed wall onto the ceiling.'],
      ['Round or curved centre', 'A soft round panel with cove light for a larger master bedroom.'],
      ['Low ceiling? Keep it slim', 'Only a slim border, so a low room still feels open.'],
    ],
  },
  goodToKnow: {
    title: 'Good to know for bedrooms',
    pros: ['Gypsum is quick, clean and gives an even finish for cove light', 'Plan the bed, wardrobe and AC first', 'Use warm white, dimmable lights'],
    cons: ['Avoid a full drop in a room with a low ceiling', 'Avoid bright spots right above the bed', 'Do not leave the AC grille position for later'],
  },
  gallery: { title: 'Bedroom ceilings by our team', items: photos(B.slug, B.label, [
    ['plumBedroom', 'Arched bed wall under a soft cove ceiling'],
    ['parentsBedroom', 'Wooden ceiling panels over a bed'],
    ['guestRoom', 'Simple ceiling in a guest room'],
    ['kidsRoomJungle', 'Kids bedroom with lit shelves'],
  ]) },
  faqs: [
    { q: 'Which false ceiling is best for a bedroom?', a: 'Gypsum, usually as a peripheral cove with hidden LED light. It is quick to install, low on dust and gives an even finish for soft light.' },
    { q: 'What is the bedroom false ceiling cost?', a: 'It depends on the room size, design and number of lights. Use the free calculator on this page for your estimate; the final rate comes in an itemised quote after a free site visit.' },
    { q: 'Is a false ceiling good for a small or low bedroom?', a: 'Yes, if you keep it slim: a narrow peripheral border with a cove keeps the centre high, so the room does not feel low.' },
    { q: 'Where should lights go in a bedroom ceiling?', a: 'A cove around the edge for soft light, warm spots near the wardrobe and reading spots by the bed, never right above the pillow.' },
    { q: 'Can the AC be hidden in the bedroom ceiling?', a: 'Yes. Split AC piping and ducted AC grilles are planned into the ceiling line in the 3D design.' },
    { q: 'How long does a bedroom false ceiling take?', a: 'A single bedroom is usually done in a few days; a full home of up to about 1,000 sq. ft. of ceiling takes around 7 working days after design approval.' },
  ],
};

/* ───────────────────────── 8. Living room & hall ───────────────────────── */
const L = page('false-ceiling-design-for-living-room', 'Living Room False Ceiling');
const livingRoom = {
  ...L,
  material: 'gypsum',
  menu: 'Living Room & Hall',
  seo: {
    title: 'Living Room & Hall False Ceiling Design | Gurgaon & NCR',
    description: 'Living room and hall false ceiling designs in Gurgaon & NCR: layered coves, spot lights and chandelier points planned in 3D. Free calculator and site visit.',
  },
  hero: {
    title: 'Living Room & Hall',
    highlight: 'False Ceiling Designs',
    subTitle: 'Layered ceilings with cove, spot and chandelier lights, planned around your sofa, TV wall and dining.',
    formTitle: 'Get Your Living Room Ceiling Quote',
    ...hero(L.slug, L.label, 'livingRoundCeiling'),
  },
  intro: {
    tag: 'LIVING ROOM & HALL FALSE CEILING',
    title: 'The ceiling guests notice first',
    paragraphs: [
      'The living room, or hall, is where a false ceiling makes the biggest difference. A layered design with a cove of hidden light, spots over the sofa and a chandelier or pendant point over the centre table turns a plain room into the heart of the home.',
      'We plan the ceiling with the TV wall, sofa, dining and AC together in 3D, so lights fall where you need them: soft for movie nights, bright when guests come over.',
    ],
  },
  benefits: {
    title: 'What a good living room ceiling does',
    items: [
      ['Lighting in layers', 'Cove for mood, spots for focus and a chandelier point for the centre.'],
      ['Defines the zones', 'Separate ceiling shapes for the seating, dining and entrance areas of an open hall.'],
      ['Hides AC and wiring', 'Ducted AC, split AC pipes and wiring kept above the ceiling.'],
      ['Frames the TV wall', 'A cove or recess that lines up with the TV unit.'],
      ['Makes the room feel bigger', 'A peripheral design keeps the centre high and draws the eye up.'],
      ['Planned in 3D', 'You see the ceiling and the light at night before work starts.'],
    ],
  },
  uses: {
    title: 'Living room ceiling ideas',
    items: [
      ['Layered cove', 'Two levels with hidden LED and spots: the most popular choice.'],
      ['Round centre panel', 'A round or curved panel over the seating, often in POP.'],
      ['Wooden accent', 'A wooden strip that links the TV wall and the ceiling.'],
      ['Open hall zoning', 'Different shapes over living, dining and entrance areas.'],
    ],
  },
  goodToKnow: {
    title: 'Good to know for living rooms',
    pros: ['Gypsum for the main ceiling, POP for one curved feature', 'Plan the chandelier hook and its weight before the ceiling closes', 'Keep lights on separate switches for different moods'],
    cons: ['Too many levels in a small hall can make it feel heavy', 'Spots directly over the TV cause glare on the screen', 'Do not close the ceiling before AC and wiring are done'],
  },
  gallery: { title: 'Living room ceilings by our team', items: photos(L.slug, L.label, [
    ['livingTvWall', 'Layered ceiling with chandelier over the TV wall'],
    ['livingCoveCeiling', 'Cove-lit layered living room ceiling'],
    ['livingFlowerCeiling', 'Flower-shaped ceiling panel with cove light'],
    ['livingSofa', 'Gypsum ceiling with chandelier over the sofa'],
    ['openPlanLiving', 'Track lights over an open-plan living room'],
    ['livingArchway', 'Warm living room seen through a wooden arch'],
  ]) },
  faqs: [
    { q: 'Which false ceiling design is best for a living room?', a: 'A layered gypsum ceiling with a hidden cove, spot lights over the sofa and a chandelier point over the centre table suits most living rooms and halls.' },
    { q: 'What is the hall false ceiling cost?', a: 'It depends on the area, design levels and number of lights. Use the free calculator on this page for your estimate; the final rate comes in an itemised quote after a free site visit.' },
    { q: 'Is the living room and hall the same for a false ceiling?', a: 'Yes. In most Indian homes the hall is the living room. In open halls we often give the living, dining and entrance areas different ceiling shapes.' },
    { q: 'How many lights does a living room ceiling need?', a: 'Usually a cove strip around the edge plus 6–10 spot or panel lights, depending on the size, and a chandelier or pendant point if you want one.' },
    { q: 'Can a false ceiling hold a chandelier?', a: 'Yes, when the hook is fixed to the slab and planned before the ceiling is closed. We plan the chandelier point and weight in the design.' },
    { q: 'Gypsum or POP for the hall?', a: 'Gypsum for the main ceiling; POP for a round or curved feature panel if your design has one.' },
  ],
};

/* ───────────────────────── 9. Kitchen ───────────────────────── */
const K = page('kitchen-false-ceiling', 'Kitchen False Ceiling');
const kitchenCeiling = {
  ...K,
  material: 'gypsum',
  menu: 'Kitchen',
  seo: {
    title: 'Kitchen False Ceiling Design: Gypsum & PVC | Gurgaon & NCR',
    description: 'Kitchen false ceiling in Gurgaon & NCR: moisture-resistant gypsum or PVC, bright light over the counter and the chimney duct planned in. Free calculator.',
  },
  hero: {
    title: 'Kitchen False Ceiling',
    highlight: 'Gypsum & PVC Designs',
    subTitle: 'Moisture-safe ceilings with bright, even light over the counter and the chimney duct planned in.',
    formTitle: 'Get Your Kitchen Ceiling Quote',
    ...hero(K.slug, K.label, 'uShapeKitchen'),
  },
  intro: {
    tag: 'KITCHEN FALSE CEILING',
    title: 'Built for steam, heat and bright light',
    paragraphs: [
      'A kitchen ceiling has a harder job than any other: steam, heat from cooking, oil and a chimney duct that has to run out of the room. That is why the material and the layout matter more here than the design.',
      'We use moisture-resistant gypsum board or PVC panels, plan the chimney duct and exhaust before the ceiling closes, and put bright, even lights over the counter so you never cook in your own shadow.',
    ],
  },
  benefits: {
    title: 'What a good kitchen ceiling needs',
    items: [
      ['Moisture-safe material', 'Moisture-resistant gypsum board or PVC panels, not standard board.'],
      ['Chimney duct planned', 'The duct route and a service panel are planned in, so the chimney can be cleaned and serviced.'],
      ['Light on the counter', 'Bright, even panel or spot lights over the work area, not behind you.'],
      ['Easy to clean', 'A flat, simple surface that is easy to wipe; PVC is the easiest.'],
      ['Matches the cabinets', 'The ceiling line meets the top of tall units and lofts neatly.'],
      ['Done in the right order', 'Ceiling after electrical and plumbing, before the modular kitchen is fitted.'],
    ],
  },
  uses: {
    title: 'Kitchen ceiling ideas',
    items: [
      ['Flat & bright', 'A flat moisture-resistant gypsum ceiling with panel lights: simple and practical.'],
      ['PVC near the sink', 'PVC over the wet area and utility, where steam and water reach the ceiling.'],
      ['Open kitchen cove', 'A cove that continues from the living area into an open kitchen.'],
      ['Under the loft', 'A slim drop that lines up with loft cabinets and hides the duct.'],
    ],
  },
  goodToKnow: {
    title: 'Good to know for kitchens',
    pros: ['Use moisture-resistant gypsum or PVC', 'Keep a service panel for the chimney duct', 'Put lights over the counter, not in the middle of the room'],
    cons: ['Standard gypsum or POP near the hob or sink', 'Closing the ceiling before the duct route is fixed', 'Decorative designs that collect oil and dust'],
  },
  gallery: { title: 'Kitchens by our team', items: photos(K.slug, K.label, [
    ['kitchenLOpen', 'Open kitchen with a clean flat ceiling'],
    ['lShapeKitchenFridge', 'L-shaped kitchen with tall fridge unit'],
    ['galleyKitchen', 'Parallel kitchen with built-in microwave'],
    ['diningToKitchen', 'Kitchen opening from the dining area'],
  ]) },
  faqs: [
    { q: 'Is a false ceiling good for a kitchen?', a: 'Yes, with the right material: moisture-resistant gypsum or PVC, with the chimney duct and lights planned in.' },
    { q: 'Which false ceiling is best for a kitchen, gypsum or PVC?', a: 'Moisture-resistant gypsum gives a smooth, painted look; PVC is fully waterproof and easiest to wipe. Many kitchens use gypsum for the main area and PVC near the sink or utility.' },
    { q: 'Will the chimney duct fit above the false ceiling?', a: 'Yes. We plan the duct route and keep a service panel so the chimney can be serviced later.' },
    { q: 'What is the kitchen false ceiling cost?', a: 'It depends on the area, material and lights. Use the free calculator on this page; the final rate comes in an itemised quote after a free site visit.' },
    { q: 'Should the false ceiling be done before the modular kitchen?', a: 'Yes. Do electrical and plumbing first, then the ceiling, then fit the modular kitchen.' },
    { q: 'Can POP be used in a kitchen?', a: 'It is better not to. POP does not handle steam well; use moisture-resistant gypsum or PVC.' },
  ],
};

/* ───────────────────────── 10. Kids room ───────────────────────── */
const KR = page('kids-room-false-ceiling', 'Kids Room False Ceiling');
const kidsRoom = {
  ...KR,
  material: 'pop',
  menu: 'Kids Room',
  seo: {
    title: 'Kids Room False Ceiling Design | Gurgaon & Delhi NCR',
    description: 'Kids room false ceiling designs in Gurgaon & NCR: playful shapes, soft night glow and bright light over the study table. Free 3D design and calculator.',
  },
  hero: {
    title: 'Kids Room',
    highlight: 'False Ceiling Designs',
    subTitle: 'Playful shapes, a soft night glow and bright light for homework, planned in 3D with you and your child.',
    formTitle: 'Get Your Kids Room Ceiling Quote',
    ...hero(KR.slug, KR.label, 'kidsRoomJungle'),
  },
  intro: {
    tag: 'KIDS ROOM FALSE CEILING',
    title: 'Fun to look at, easy to grow out of',
    paragraphs: [
      'A kids room ceiling can be the most fun ceiling in the house: a cloud, a sun, stars or soft waves, with a warm glow for bedtime. It also has a practical job: bright, even light over the study table and nothing fragile within reach of a bunk bed.',
      'We keep the base simple and add the playful part as one feature, so the room can grow with your child. A new paint colour later is all it takes to make it feel older.',
    ],
  },
  benefits: {
    title: 'What a good kids room ceiling does',
    items: [
      ['One playful feature', 'A sun, cloud, stars or wave shape, usually in POP, on a simple base.'],
      ['Night glow', 'A soft cove or star lights for bedtime, on a dimmer.'],
      ['Bright study light', 'Even, glare-free light over the study table.'],
      ['Safe near bunk beds', 'No hanging lights or fragile fittings close to an upper bunk.'],
      ['Grows with the child', 'A simple base that only needs new paint as your child grows.'],
      ['Designed together', 'See it in 3D with your child before work starts.'],
    ],
  },
  uses: {
    title: 'Kids room ceiling ideas',
    items: [
      ['Sun or cloud panel', 'A cut-out shape with cove light around it.'],
      ['Starry night', 'Small spot or fibre lights set in a dark ceiling panel.'],
      ['Soft waves', 'Curved POP bands with hidden light.'],
      ['Simple cove', 'A clean cove for older children and teens.'],
    ],
  },
  goodToKnow: {
    title: 'Good to know for kids rooms',
    pros: ['Keep the playful part as one feature', 'Put a dimmer on the night light', 'Plan the study table light first'],
    cons: ['Hanging lights near a bunk bed', 'Very busy designs that a child outgrows quickly', 'Bright cool light for sleeping time'],
  },
  gallery: { title: 'Kids rooms by our team', items: photos(KR.slug, KR.label, [
    ['kidsBedroomBlue', 'Sun-shaped ceiling over a kids study area'],
  ]) },
  faqs: [
    { q: 'Which false ceiling is best for a kids room?', a: 'A simple gypsum base with one playful feature, often in POP for curves and cut-out shapes, and warm, dimmable light for bedtime.' },
    { q: 'Is a false ceiling safe in a kids room with a bunk bed?', a: 'Yes. We keep hanging lights and fragile fittings away from the upper bunk and use flush lights near the bed.' },
    { q: 'What is the kids room false ceiling cost?', a: 'It depends on the room size, the feature shape and the lights. Use the free calculator on this page for your estimate; the final rate comes in an itemised quote after a free site visit.' },
    { q: 'What lights should a kids room ceiling have?', a: 'Bright, even light over the study table, a soft cove or star lights for bedtime, and a dimmer.' },
    { q: 'Will my child outgrow the design?', a: 'Not if the playful shape is one feature on a simple base; a new paint colour later gives the room a grown-up look.' },
    { q: 'Can you make star or galaxy ceilings?', a: 'Yes, with small spot or fibre-optic lights set in a dark ceiling panel, planned in the 3D design.' },
  ],
};

/* ───────────────────────── 11. Dining room ───────────────────────── */
const D = page('false-ceiling-design-for-dining-room', 'Dining Room False Ceiling');
const diningRoom = {
  ...D,
  material: 'gypsum',
  menu: 'Dining Room',
  seo: {
    title: 'Dining Room False Ceiling Design | Gurgaon & Delhi NCR',
    description: 'Dining room false ceiling designs in Gurgaon & NCR: a raised panel or wooden accent with a pendant centred over the table. Free 3D design and calculator.',
  },
  hero: {
    title: 'Dining Room',
    highlight: 'False Ceiling Designs',
    subTitle: 'A ceiling feature centred over your table, with a pendant point and warm light for family meals.',
    formTitle: 'Get Your Dining Ceiling Quote',
    ...hero(D.slug, D.label, 'diningPendant'),
  },
  intro: {
    tag: 'DINING ROOM FALSE CEILING',
    title: 'Light where the family sits',
    paragraphs: [
      'In most flats the dining area is part of the hall, so the ceiling does two jobs: it marks the dining zone and it holds the light over the table. A raised panel, a round shape or a wooden accent centred over the table does both.',
      'The key is the centre: we fix the table position first, then centre the ceiling feature and the pendant point over it, so the light falls on the table and not on someone\'s head.',
    ],
  },
  benefits: {
    title: 'What a good dining ceiling does',
    items: [
      ['Centred on the table', 'The feature and pendant point line up with the table, not the room.'],
      ['Marks the dining zone', 'A different shape from the living area makes an open hall feel organised.'],
      ['Warm, focused light', 'A pendant or cluster light with soft cove light around it.'],
      ['Wooden accent option', 'A wooden panel adds warmth over the table.'],
      ['Matches the crockery unit', 'Light and lines that work with the crockery or bar unit.'],
      ['Pendant planned in', 'The hook, wiring and weight are fixed before the ceiling closes.'],
    ],
  },
  uses: {
    title: 'Dining ceiling ideas',
    items: [
      ['Raised panel', 'A rectangular recess with cove light over a 6-seater table.'],
      ['Round panel', 'A circular shape over a round table, often in POP.'],
      ['Wooden panel', 'Wooden or wood-look panel with a pendant in the middle.'],
      ['Cluster pendant', 'A group of pendants over a long table.'],
    ],
  },
  goodToKnow: {
    title: 'Good to know for dining areas',
    pros: ['Fix the table size and position first', 'Plan the pendant hook in the slab', 'Keep dining lights on their own switch'],
    cons: ['Centring the feature on the room instead of the table', 'Pendants hung too low or too high', 'Bright cool light over the table'],
  },
  gallery: { title: 'Dining areas by our team', items: photos(D.slug, D.label, [
    ['diningOpenKitchen', 'Dining ceiling with cluster pendant light'],
    ['diningCrockery', 'Dining area with wooden crockery unit'],
    ['diningToKitchen', 'Dining space opening into the kitchen'],
    ['openPlanLiving', 'Open-plan living and dining'],
  ]) },
  faqs: [
    { q: 'Which false ceiling design suits a dining area?', a: 'A raised panel, round shape or wooden accent centred over the table, with a pendant point and soft cove light around it.' },
    { q: 'What is the dining room false ceiling cost?', a: 'It depends on the size, design and lights. Use the free calculator on this page for your estimate; the final rate comes in an itemised quote after a free site visit.' },
    { q: 'How high should a pendant light hang over a dining table?', a: 'Usually about 30–36 inches above the table top, so it lights the table without blocking the view across it.' },
    { q: 'My dining area is part of the hall. Does it need a separate ceiling?', a: 'A different ceiling shape over the dining area helps mark the zone in an open hall, while the cove ties both areas together.' },
    { q: 'Gypsum, POP or wood for a dining ceiling?', a: 'Gypsum for the base; POP for a round shape; a wooden panel for warmth. Many dining ceilings combine two of them.' },
    { q: 'Can a false ceiling hold a heavy chandelier over the table?', a: 'Yes, when the hook is fixed to the slab and planned before the ceiling is closed.' },
  ],
};

export const ceilingPages = [gypsum, pop, pvc, wooden, price, contractor, bedroom, livingRoom, kitchenCeiling, kidsRoom, diningRoom];
export const findCeilingPage = (slug) => ceilingPages.find((p) => p.slug === slug);
// link text for a ceiling page, e.g. 'Gypsum False Ceiling', 'Bedroom False Ceiling'
export const ceilingLinkLabel = (p) => p.linkLabel || `${p.menu} False Ceiling`;
export const ceilingPageLinks = ceilingPages.map((p) => ({ to: `/${p.slug}`, label: ceilingLinkLabel(p) }));
export const ceilingFacts = commonFacts;
