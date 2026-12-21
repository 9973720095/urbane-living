// Home interior landing pages (Gurugram first): by home size, by room and by kitchen layout.
// Layout: pages/InteriorLandingPage.jsx. Route + sitemap: App.js and public/sitemap.xml (path = '/' + slug).
// Rules: no prices on the website, only true claims, only our own photos.
// Interiors have NO fixed timeline or warranty promise here: the timeline is written in each quote.
// The only warranty we name is the 10-year anti-crack warranty on our false ceilings.
// Photos are galleries managed in Admin -> Interior Topic Pages.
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

const commonFacts = ['Free site visit & 3D design', 'Itemised quote, no hidden costs', 'Branded materials, named in your quote', 'Written timeline in your quote'];

/* ───────────────────────── 1. 2 BHK ───────────────────────── */
const B2 = page('2bhk-interior-design-gurgaon', '2 BHK Interior');
const bhk2 = {
  ...B2,
  menu: '2 BHK Interior',
  serviceType: 'Home Interior Design',
  seo: {
    title: '2 BHK Interior Design in Gurgaon | Smart Storage, 3D Design',
    description: '2 BHK interior design in Gurgaon: modular kitchen, wardrobes, TV unit and false ceiling planned together to make a compact flat feel bigger. Free 3D design.',
  },
  hero: {
    title: '2 BHK Interior Design',
    highlight: 'in Gurgaon',
    subTitle: 'Make every square foot work: smart storage, a practical kitchen and light, open rooms, designed in 3D first.',
    formTitle: 'Get Your 2 BHK Interior Quote',
    ...hero(B2.slug, B2.label, 'livingSofaAlt'),
  },
  intro: {
    tag: '2 BHK INTERIOR DESIGN',
    title: 'A compact home that never feels small',
    paragraphs: [
      'Most 2 BHK flats in Gurugram are between about 900 and 1,300 sq. ft. That is enough for a comfortable home, but only if storage is planned well. When wardrobes, the kitchen and the TV unit are designed one by one, the flat quickly fills up and feels cramped.',
      'We design the whole flat together: wardrobes that go up to the ceiling, a kitchen layout that suits the room, a slim TV unit with closed storage and light colours with soft cove lighting. You see every room in 3D and get one itemised quote before any work starts.',
    ],
  },
  benefits: {
    title: 'What we plan in a 2 BHK',
    items: [
      ['Storage up to the ceiling', 'Full-height wardrobes and lofts use the space above your head, so the floor stays free.'],
      ['Kitchen that fits the room', 'L-shaped or parallel layouts for typical 2 BHK kitchens, with a tall unit for the fridge and pantry.'],
      ['Living + dining as one space', 'A TV wall, crockery unit and dining zone that work together in one hall.'],
      ['Light colours, soft light', 'Light shutters and a cove-lit false ceiling make rooms feel taller and bigger.'],
      ['Multi-use furniture', 'Beds with storage, a study desk in the second bedroom and a foldable or wall-mounted option where space is short.'],
      ['One quote for the flat', 'Every room in one itemised quote, so you can see where the budget goes and choose what to do first.'],
    ],
  },
  uses: {
    title: 'Rooms we design in a 2 BHK',
    items: [
      ['Living & dining', 'TV wall with closed storage, a crockery unit and a dining zone in the same hall.', '/tv-unit-design', 'TV unit designs'],
      ['Master bedroom', 'A full-height wardrobe, bed with storage and a soft cove-lit ceiling.', '/bedroom', 'Bedroom designs'],
      ['Second bedroom', 'A guest room, kids room or study, or all three with a daybed and wall desk.', '/study-room-interior-design', 'Study & home office'],
      ['Kitchen', 'An L-shaped or parallel modular kitchen with soft-close drawers and a tall unit.', '/l-shaped-modular-kitchen', 'L-shaped kitchens'],
    ],
  },
  goodToKnow: {
    title: 'Good to know for a 2 BHK',
    pros: ['Take wardrobes and lofts up to the ceiling', 'Pick light shutters and keep one darker accent', 'Plan the kitchen and the hall together if the kitchen is open'],
    cons: ['Bulky furniture that blocks walking space', 'Too many open shelves that collect dust and clutter', 'Designing rooms one by one with no common colour plan'],
  },
  gallery: { title: 'Compact home designs by our team', items: photos(B2.slug, B2.label, [
    ['livingSofaAlt', 'Bright living room with an L-shaped sofa and TV wall'],
    ['galleyKitchen', 'Parallel kitchen with a built-in microwave'],
    ['kitchenLOpen', 'Open kitchen opening into the living room'],
    ['guestRoom', 'Second bedroom with a tall wardrobe and study unit'],
    ['diningPendant', 'Dining area with a pendant light'],
    ['kidsBedroomBlue', 'Kids bedroom with a study table and wardrobe'],
  ]) },
  faqs: [
    { q: 'What is the 2 BHK interior design cost in Gurgaon?', a: 'It depends on what you include (kitchen, wardrobes, TV unit, false ceiling, paint), the size of each room and the materials and finishes you choose. After a free site visit you get an itemised quote with the cost of every item, so you can decide what to do now and what later.' },
    { q: 'What does 2 BHK interior work usually include?', a: 'Most families choose a modular kitchen, wardrobes in both bedrooms, a TV unit, a false ceiling with lights and painting. Some add a crockery unit, a study desk or a pooja unit. You choose the list; we design it all together.' },
    { q: 'How long does a 2 BHK interior take?', a: 'It depends on the scope and finishes. Your quote includes a written timeline from design approval to handover.' },
    { q: 'How can I make my 2 BHK look bigger?', a: 'Use full-height storage, light shutters and walls, a cove-lit false ceiling, slim furniture and keep the walking paths clear. Mirrors and glass shutters also help.' },
    { q: 'Can I do my 2 BHK interior in stages?', a: 'Yes. The itemised quote lets you start with the kitchen and wardrobes and add the TV unit, ceiling or study later, all from the same design.' },
    { q: 'Will I see the design before work starts?', a: 'Yes. You get a 3D design of every room first. Work starts only after you approve it.' },
  ],
};

/* ───────────────────────── 2. 3 BHK ───────────────────────── */
const B3 = page('3bhk-interior-design-gurgaon', '3 BHK Interior');
const bhk3 = {
  ...B3,
  menu: '3 BHK Interior',
  serviceType: 'Home Interior Design',
  seo: {
    title: '3 BHK Interior Design in Gurgaon | Full Home, 3D Design First',
    description: '3 BHK interior design in Gurgaon: kitchen, wardrobes, TV unit, kids room and false ceiling in one design and one itemised quote. Free site visit and 3D design.',
  },
  hero: {
    title: '3 BHK Interior Design',
    highlight: 'in Gurgaon',
    subTitle: 'A home for the whole family: every room designed together in 3D, with one itemised quote and one team.',
    formTitle: 'Get Your 3 BHK Interior Quote',
    ...hero(B3.slug, B3.label, 'livingTvWall'),
  },
  intro: {
    tag: '3 BHK INTERIOR DESIGN',
    title: 'Three bedrooms, three different needs',
    paragraphs: [
      'A 3 BHK is usually home to a growing family: a master bedroom for the parents, a room for the children and a third room for grandparents, guests or work from home. Each room needs different storage, light and furniture, but the home should still feel like one design.',
      'We start with how your family lives, then design the living room, kitchen and every bedroom together in 3D. On Golf Course Road we have done a 3 BHK at DLF Park Place with false ceilings and wardrobes, and the same approach applies to every home: you approve the 3D design and the itemised quote before work starts.',
    ],
  },
  benefits: {
    title: 'What we plan in a 3 BHK',
    items: [
      ['One look for the whole home', 'A common colour and material plan, so every room feels part of the same home.'],
      ['A bedroom for each need', 'Master bedroom, kids room and a guest or study room, each planned around who uses it.'],
      ['Kitchen for family cooking', 'L-shaped or U-shaped layouts with a tall pantry and space for every appliance.'],
      ['A real TV and living wall', 'TV unit, display shelves and a crockery unit that fit the size of your hall.'],
      ['Ceilings and lights planned in', 'False ceiling designs with cove and spot lights, marked in the 3D design.'],
      ['One team, one point of contact', 'Design, production and installation by one team, with one person to call.'],
    ],
  },
  uses: {
    title: 'Rooms we design in a 3 BHK',
    items: [
      ['Living & dining', 'TV wall, crockery unit, dining ceiling and lights for a hall where the family spends most of its time.', '/living-hall', 'Living room designs'],
      ['Master bedroom', 'A full-height wardrobe, a panelled bed wall and a cove-lit ceiling.', '/bedroom', 'Bedroom designs'],
      ['Kids room', 'Bunk or single beds, a study table and storage that grows with the child.', '/kids-room-interior-design', 'Kids room designs'],
      ['Kitchen', 'A modular kitchen planned for daily family cooking.', '/u-shaped-modular-kitchen', 'U-shaped kitchens'],
    ],
  },
  goodToKnow: {
    title: 'Good to know for a 3 BHK',
    pros: ['Decide what the third bedroom is for before designing it', 'Keep one colour plan for the whole home', 'Plan electrical points for every room before the ceiling closes'],
    cons: ['Designing the kids room only for today’s age', 'Leaving the kitchen until last when it decides many electrical points', 'Different contractors for each room with no common plan'],
  },
  gallery: { title: '3 BHK home designs by our team', items: photos(B3.slug, B3.label, [
    ['livingTvWall', 'Living room with a fluted TV wall and chandelier'],
    ['masterBedroomRound', 'Master bedroom with a round cove-lit ceiling'],
    ['kidsRoomJungle', 'Kids room with a bunk bed and study table'],
    ['lShapeKitchenFridge', 'L-shaped kitchen with a tall fridge unit'],
    ['diningOpenKitchen', 'Dining area opening into the kitchen'],
    ['parentsBedroom', 'Parents bedroom with wooden ceiling panels'],
  ]) },
  faqs: [
    { q: 'What is the 3 BHK interior design cost in Gurgaon?', a: 'It depends on the rooms and items you include, the sizes and the materials and finishes. After a free site visit you get an itemised quote with the cost of every item.' },
    { q: 'What is included in 3 BHK interior work?', a: 'Usually a modular kitchen, wardrobes in all bedrooms, a TV unit, a crockery unit, false ceilings with lights and painting. Kids room furniture, a study or a pooja unit can be added. You choose the list.' },
    { q: 'How long does a 3 BHK interior take?', a: 'It depends on the scope and finishes. Your quote includes a written timeline from design approval to handover.' },
    { q: 'Have you done 3 BHK homes in Gurgaon?', a: 'Yes. One of our projects is a 3 BHK at DLF Park Place on Golf Course Road, where we did the false ceilings and wardrobes.' },
    { q: 'Can we live at home while the work is going on?', a: 'Often yes, if the work is planned room by room. We discuss this at the site visit and plan the order of work with you.' },
    { q: 'Will I see the design before work starts?', a: 'Yes. You get a 3D design of every room first. Work starts only after you approve it.' },
  ],
};

/* ───────────────────────── 3. 4 BHK ───────────────────────── */
const B4 = page('4bhk-interior-design-gurgaon', '4 BHK Interior');
const bhk4 = {
  ...B4,
  menu: '4 BHK Interior',
  serviceType: 'Home Interior Design',
  seo: {
    title: '4 BHK Interior Design in Gurgaon | Luxury Homes & Penthouses',
    description: '4 BHK and large home interior design in Gurgaon: grand living rooms, walk-in wardrobes, family lounge and ceilings with layered light, designed in 3D first.',
  },
  hero: {
    title: '4 BHK Interior Design',
    highlight: 'in Gurgaon',
    subTitle: 'Large homes that still feel warm: grand living spaces, private bedrooms and a family lounge, designed in 3D before work starts.',
    formTitle: 'Get Your 4 BHK Interior Quote',
    ...hero(B4.slug, B4.label, 'livingSofa'),
  },
  intro: {
    tag: '4 BHK INTERIOR DESIGN',
    title: 'Space to live well, without feeling empty',
    paragraphs: [
      'A 4 BHK on Golf Course Road, Golf Course Extension Road or Dwarka Expressway has big rooms and high expectations. The challenge is not finding space, it is making large rooms feel warm and connected instead of empty.',
      'We zone big halls into living, dining and lounge areas with partitions, ceiling shapes and light, and give every bedroom its own character while keeping one design language for the home. Every detail is shown in 3D and named in an itemised quote.',
    ],
  },
  benefits: {
    title: 'What we plan in a 4 BHK',
    items: [
      ['Zoned living spaces', 'Living, dining and family lounge marked with partitions, ceiling shapes and light.'],
      ['Statement TV and feature walls', 'Fluted panels, stone-look finishes and lit display units for a large hall.'],
      ['Walk-in and full-height wardrobes', 'Wardrobes with lofts, drawers and lit shelves in every bedroom.'],
      ['Layered lighting', 'Cove, spot, profile and pendant lights on separate switches for every mood.'],
      ['Private bedroom suites', 'Each bedroom with its own bed wall, TV unit or sitting area.'],
      ['One team for a big project', 'Design, production and installation by one team, with one point of contact.'],
    ],
  },
  uses: {
    title: 'Spaces we design in a 4 BHK',
    items: [
      ['Grand living room', 'A statement TV wall, display units and a layered ceiling with a chandelier point.', '/living-hall', 'Living room designs'],
      ['Family lounge', 'A second, relaxed sitting area for TV time, games or a swing.', '/tv-unit-design', 'TV unit designs'],
      ['Master suite', 'A panelled bed wall, walk-in or full-height wardrobe and a sitting corner.', '/bedroom', 'Bedroom designs'],
      ['Kitchen & dining', 'A U-shaped or island-style kitchen with a dining area for the whole family.', '/u-shaped-modular-kitchen', 'U-shaped kitchens'],
    ],
  },
  goodToKnow: {
    title: 'Good to know for a large home',
    pros: ['Zone big halls with ceilings, partitions and light', 'Use warm materials like wood to stop rooms feeling cold', 'Plan lights on separate switches and dimmers'],
    cons: ['Filling big rooms with too much furniture', 'One flat light in a large hall', 'Every room in a different style with nothing in common'],
  },
  gallery: { title: 'Large home designs by our team', items: photos(B4.slug, B4.label, [
    ['livingSofa', 'Living room with a sectional sofa and wooden partition'],
    ['plumBedroom', 'Master bedroom with a backlit arched bed wall'],
    ['livingRoundCeiling', 'Living room with a round layered ceiling'],
    ['uShapeKitchen', 'U-shaped kitchen with walnut base cabinets'],
    ['swingLounge', 'Lounge with a hanging swing and aquarium wall'],
    ['guestRoom', 'Guest room with a tall wardrobe and daybed'],
  ]) },
  faqs: [
    { q: 'What is the 4 BHK interior design cost in Gurgaon?', a: 'It depends on the rooms, sizes, materials and level of detail. After a free site visit you get an itemised quote with the cost of every item.' },
    { q: 'Do you design penthouses and large builder floors?', a: 'Yes. Large flats, penthouses and builder floors follow the same process: site visit, 3D design of every space and an itemised quote.' },
    { q: 'How long does a 4 BHK interior take?', a: 'It depends on the scope and finishes. Your quote includes a written timeline from design approval to handover.' },
    { q: 'How do you make a big hall feel cosy?', a: 'By zoning it into living, dining and lounge areas with ceiling shapes, partitions and light, and by using warm materials like wood and fabric.' },
    { q: 'Can you work with my own architect or furniture?', a: 'Yes. We can design around furniture you already have, and coordinate with your architect on layouts and services.' },
    { q: 'Will I see the design before work starts?', a: 'Yes. You get a 3D design of every space first. Work starts only after you approve it.' },
  ],
};

/* ───────────────────────── 4. Full home ───────────────────────── */
const FH = page('full-home-interior-design-gurgaon', 'Full Home Interior');
const fullHome = {
  ...FH,
  menu: 'Full Home Interior',
  serviceType: 'Home Interior Design',
  seo: {
    title: 'Full Home Interior Design in Gurgaon | End-to-End, One Team',
    description: 'Full home interiors in Gurgaon from design to handover: kitchen, wardrobes, living room, ceilings and lights by one team, with one itemised quote.',
  },
  hero: {
    title: 'Full Home Interiors',
    highlight: 'in Gurgaon, End to End',
    subTitle: 'From the first measurement to the final clean-up: one design, one itemised quote and one team for your whole home.',
    formTitle: 'Get Your Full Home Quote',
    ...hero(FH.slug, FH.label, 'openPlanLiving'),
  },
  intro: {
    tag: 'FULL HOME INTERIOR',
    title: 'One team instead of five contractors',
    paragraphs: [
      'Doing a home with separate carpenters, ceiling workers, electricians and painters means you become the project manager: fixing dates, sorting out who damaged what and matching colours across rooms.',
      'With a full home interior, one team handles it all. We design every room in 3D, list every item and brand in one quote, make the furniture to size and install it in the right order. We have done full homes on Sohna Road and MG Road in Gurugram, and the process is the same for every home.',
    ],
  },
  benefits: {
    title: 'What full home interiors include',
    items: [
      ['Design of every room', 'Living, dining, kitchen, bedrooms and utility, designed together in 3D.'],
      ['Furniture made to size', 'Kitchen, wardrobes, TV unit, crockery unit and more, made to fit your rooms.'],
      ['False ceilings and lights', 'Ceilings with cove and spot lights, with a 10-year anti-crack warranty on our false ceilings.'],
      ['Work in the right order', 'Electrical, ceiling, furniture and paint in the correct sequence, so nothing is redone.'],
      ['One itemised quote', 'Every item and brand listed, so you know exactly what you are paying for.'],
      ['One point of contact', 'One person to call from the first visit to handover.'],
    ],
  },
  uses: {
    title: 'How a full home project runs',
    items: [
      ['1. Visit & measure', 'A designer visits, measures every room and understands how your family lives.'],
      ['2. 3D design & quote', 'You see every room in 3D and get an itemised quote. Changes are welcome.'],
      ['3. Production', 'Furniture is made to size with branded materials and fittings.'],
      ['4. Install & hand over', 'Our team installs, cleans up and hands over your finished home.'],
    ],
  },
  goodToKnow: {
    title: 'Good to know before a full home project',
    pros: ['Finalise the layout and electrical points first', 'Approve the full 3D design before production', 'Keep one person responsible for the whole job'],
    cons: ['Changing layouts after furniture is in production', 'Buying furniture before the design is fixed', 'Starting paint before carpentry and ceilings are done'],
  },
  gallery: { title: 'Full home designs by our team', items: photos(FH.slug, FH.label, [
    ['openPlanLiving', 'Open-plan living and dining'],
    ['livingArchway', 'Living room seen through a wooden archway'],
    ['masterBedroomRound', 'Master bedroom with a round cove-lit ceiling'],
    ['diningToKitchen', 'Dining space opening into the kitchen'],
    ['diningCrockery', 'Dining area with a wooden crockery unit'],
    ['livingCoveCeiling', 'Living room with a layered cove-lit ceiling'],
  ]) },
  faqs: [
    { q: 'What does a full home interior include?', a: 'Usually the modular kitchen, wardrobes, TV and crockery units, false ceilings with lights, wall panels and painting. You choose the list and we design it all together.' },
    { q: 'What is the full home interior cost in Gurgaon?', a: 'It depends on the size of your home, the items you choose and the materials and finishes. After a free site visit you get an itemised quote with the cost of every item.' },
    { q: 'How long does a full home interior take?', a: 'It depends on the scope and finishes. Your quote includes a written timeline from design approval to handover.' },
    { q: 'Have you done full homes in Gurgaon?', a: 'Yes. We have done full home interiors on Sohna Road and MG Road in Gurugram.' },
    { q: 'Do you do new flats and old homes?', a: 'Both. For new flats we start from bare rooms; for older homes we plan what to keep, what to replace and the order of work.' },
    { q: 'Will I see the design before work starts?', a: 'Yes. You get a 3D design of every room first. Work starts only after you approve it.' },
  ],
};

/* ───────────────────────── 5. TV unit ───────────────────────── */
const TV = page('tv-unit-design', 'TV Unit Design');
const tvUnit = {
  ...TV,
  menu: 'TV Unit',
  serviceType: 'TV Unit Design and Installation',
  seo: {
    title: 'TV Unit Design for Living Room & Bedroom | Gurgaon & Delhi NCR',
    description: 'Modern TV unit and TV wall designs for living rooms and bedrooms in Gurgaon & NCR: fluted panels, lit shelves and hidden wires, made to size. Free 3D design.',
  },
  hero: {
    title: 'TV Unit Designs',
    highlight: 'for Living Room & Bedroom',
    subTitle: 'A TV wall that looks good with the TV off: panels, lit shelves, closed storage and every wire hidden.',
    formTitle: 'Get Your TV Unit Quote',
    ...hero(TV.slug, TV.label, 'livingTvWallWide'),
  },
  intro: {
    tag: 'TV UNIT DESIGN',
    title: 'The wall everyone looks at',
    paragraphs: [
      'The TV wall is usually the first thing you see in a living room, so it sets the look of the whole space. A good TV unit balances three things: the screen at the right height, enough closed storage for the set-top box and clutter, and a few open or lit shelves to show what you love.',
      'We design the TV unit with the room: the sofa distance, the window, the ceiling lights and the electrical points. Wires run inside the panel, so you only see a clean wall.',
    ],
  },
  benefits: {
    title: 'What a good TV unit does',
    items: [
      ['Right viewing height', 'The screen centre at eye level from your sofa, not too high.'],
      ['Hidden wires', 'A conduit and cut-outs inside the panel, so no wires hang down the wall.'],
      ['Closed + open storage', 'Drawers and shutters for clutter, a few shelves or lit niches for display.'],
      ['Feature wall finishes', 'Fluted panels, laminate, veneer or stone-look finishes, with profile lights.'],
      ['Planned with the ceiling', 'Cove and spot lights that do not reflect on the screen.'],
      ['Made to size', 'Built to the exact wall size, not a standard catalogue unit.'],
    ],
  },
  uses: {
    title: 'TV unit ideas',
    items: [
      ['Full-height TV wall', 'Panelled wall from floor to ceiling with a floating console.', '/living-hall', 'Living room designs'],
      ['Wall-mounted console', 'A slim floating unit that keeps the floor free in small rooms.'],
      ['TV + display units', 'Glass display shelves with lights on one or both sides of the TV.'],
      ['Bedroom TV panel', 'A compact panel opposite the bed, often joined to the wardrobe.', '/bedroom', 'Bedroom designs'],
    ],
  },
  goodToKnow: {
    title: 'Good to know for TV units',
    pros: ['Fix the TV size before the design', 'Plan power, HDMI and internet points behind the panel', 'Keep most storage closed'],
    cons: ['Mounting the TV too high', 'Glossy finishes that reflect lights and windows', 'Too many open shelves that collect dust'],
  },
  gallery: { title: 'TV units by our team', items: photos(TV.slug, TV.label, [
    ['livingTvWall', 'Fluted TV wall with lit display units'],
    ['livingTvWallWide', 'Backlit TV wall with glass display units'],
    ['livingCoveCeiling', 'Panelled TV wall under a layered ceiling'],
    ['livingFlowerCeiling', 'TV unit under a flower-shaped ceiling'],
    ['livingSofaAlt', 'Bright living room with a TV wall'],
    ['parentsBedroom', 'Bedroom with a TV unit and lit bed wall'],
  ]) },
  faqs: [
    { q: 'What is the right height for a TV unit?', a: 'For most sofas the centre of the screen should be about 40–45 inches from the floor, close to eye level when seated. We set it from your sofa and viewing distance.' },
    { q: 'Which material is best for a TV unit?', a: 'Plywood or a good-quality board with laminate, veneer or PU finish. Your quote names the board, finish and fittings.' },
    { q: 'Can you hide the TV wires?', a: 'Yes. We plan a conduit and cut-outs inside the panel, and place power and HDMI points behind it.' },
    { q: 'What is the TV unit cost?', a: 'It depends on the wall size, design, finish and lights. After a free site visit you get an itemised quote.' },
    { q: 'Wall-mounted or floor TV unit: which is better?', a: 'A wall-mounted console keeps the floor free and is easy to clean; a floor unit gives more storage. Many designs combine a full-height panel with a floating console.' },
    { q: 'Can the TV unit be made with the false ceiling and lights?', a: 'Yes. We design them together, so profile and cove lights frame the wall without reflecting on the screen.' },
  ],
};

/* ───────────────────────── 6. Pooja room ───────────────────────── */
const PJ = page('pooja-room-design', 'Pooja Room Design');
// built only when called, so its (deleted) photos are not listed in the admin panel
const makePooja = () => ({
  ...PJ,
  menu: 'Pooja Unit',
  serviceType: 'Pooja Unit Design and Installation',
  seo: {
    title: 'Pooja Room & Mandir Design for Home | Gurgaon & Delhi NCR',
    description: 'Pooja room and wooden mandir unit designs for flats in Gurgaon & NCR: carved panels, soft light, storage for puja items and Vastu-friendly placement.',
  },
  hero: {
    title: 'Pooja Room & Mandir',
    highlight: 'Designs for Your Home',
    subTitle: 'A calm, beautiful place for prayer, even in a compact flat: carved panels, soft light and storage for every puja item.',
    formTitle: 'Get Your Pooja Unit Quote',
    ...hero(PJ.slug, PJ.label, 'studyPrayerNook'),
  },
  intro: {
    tag: 'POOJA ROOM DESIGN',
    title: 'A sacred corner that fits your home',
    paragraphs: [
      'Not every flat has a separate pooja room, but every family wants a calm, clean place for prayer. A well-designed mandir unit can fit in a corner of the living room, the dining area or a bedroom, and still feel special.',
      'We design pooja units with carved or jaali panels, a warm back light, a drawer for diyas, incense and books, and a surface that is easy to clean. We can also suggest a Vastu-friendly placement; try our free Vastu analyser for your floor plan.',
    ],
  },
  benefits: {
    title: 'What a good pooja unit has',
    items: [
      ['Carved or jaali panels', 'CNC-cut or carved designs in wood, MDF or a white finish.'],
      ['Soft, warm light', 'A back-lit panel or hidden strip light that makes the idols glow.'],
      ['Storage for puja items', 'Drawers and shelves for diyas, incense, books and puja samagri.'],
      ['Easy to clean', 'A stone or laminate base where oil and ash wipe off easily.'],
      ['Fits small spaces', 'Wall-mounted or corner units for compact flats.'],
      ['Vastu-friendly placement', 'Placement suggested with Vastu in mind, if you want it.'],
    ],
  },
  uses: {
    title: 'Pooja unit ideas',
    items: [
      ['Wall-mounted mandir', 'A floating unit with a carved back panel, for small flats.'],
      ['Corner pooja unit', 'Uses a free corner of the living or dining room.'],
      ['Pooja with doors', 'Folding or jaali doors to close the mandir when not in use.'],
      ['Pooja + study nook', 'A shared wall with a study desk, as in our design below.', '/study-room-interior-design', 'Study room designs'],
    ],
  },
  goodToKnow: {
    title: 'Good to know for a pooja unit',
    pros: ['Keep a heat-safe surface for diyas', 'Plan a light point and switch inside the unit', 'Choose the placement before the design'],
    cons: ['Placing it under a staircase or beam', 'Open shelves that collect soot and dust', 'Very dark finishes that make the corner gloomy'],
  },
  gallery: { title: 'Pooja units by our team', items: photos(PJ.slug, PJ.label, [
    ['studyPrayerNook', 'Study corner with a carved wooden pooja unit'],
    ['studyGuestRoom', 'Guest room with a carved white pooja unit'],
  ]) },
  faqs: [
    { q: 'Which direction is best for a pooja room?', a: 'In Vastu the north-east is considered the best direction, with the person praying facing east or north. Try our free Vastu analyser for your own floor plan.' },
    { q: 'Can I have a pooja unit in a small flat?', a: 'Yes. A wall-mounted or corner mandir unit fits in a small living room, dining area or bedroom.' },
    { q: 'Which material is best for a mandir unit?', a: 'Wood or MDF with a carved or CNC jaali panel, with a stone or laminate base that is easy to clean. Your quote names every material.' },
    { q: 'What is the pooja unit cost?', a: 'It depends on the size, carving, material and lights. After a free site visit you get an itemised quote.' },
    { q: 'Can the pooja unit have doors?', a: 'Yes. Folding, sliding or jaali doors can close the mandir when it is not in use.' },
    { q: 'Do you make the pooja unit with the rest of the home?', a: 'Yes. It is usually designed together with the living room or dining area, so it matches the rest of the home.' },
  ],
});

/* ───────────────────────── 7. Kids room ───────────────────────── */
const KI = page('kids-room-interior-design', 'Kids Room Interior');
const kidsInterior = {
  ...KI,
  menu: 'Kids Room',
  serviceType: 'Kids Room Interior Design',
  seo: {
    title: 'Kids Room Interior Design | Bunk Beds, Study & Storage | Gurgaon',
    description: 'Kids room interior design in Gurgaon & NCR: bunk beds, study tables, wardrobes and playful walls that grow with your child. Free 3D design with your child.',
  },
  hero: {
    title: 'Kids Room',
    highlight: 'Interior Designs',
    subTitle: 'Bunk beds, a proper study table, toy storage and a playful wall, designed to grow with your child.',
    formTitle: 'Get Your Kids Room Quote',
    ...hero(KI.slug, KI.label, 'kidsRoomJungle'),
  },
  intro: {
    tag: 'KIDS ROOM INTERIOR',
    title: 'A room they love today and still use at 15',
    paragraphs: [
      'A kids room has to do a lot: sleep, study, play and store a surprising amount of stuff. Two children often share one room, so bunk beds, two study spots and clever storage matter more than in any other room.',
      'We keep the furniture simple and strong and put the fun into walls, colours and lights, which are easy to change later. You see the room in 3D first, and your child can help choose.',
    ],
  },
  benefits: {
    title: 'What we plan in a kids room',
    items: [
      ['Bunk or space-saving beds', 'Bunk beds, beds with storage or a trundle for sleepovers.'],
      ['A real study table', 'A desk with good light, shelves and space for a computer.'],
      ['Storage for everything', 'Wardrobe, toy drawers and open shelves at a child’s height.'],
      ['Playful but grown-up base', 'Fun walls and colours on simple furniture that lasts.'],
      ['Safe details', 'Rounded corners, secure fittings and no hanging lights near an upper bunk.'],
      ['Soft night light', 'A warm, dimmable light for bedtime and a bright one for homework.'],
    ],
  },
  uses: {
    title: 'Kids room ideas',
    items: [
      ['Bunk bed room', 'Two children, one room: a bunk bed, two study spots and shared wardrobe.'],
      ['Theme wall', 'A jungle, space or sports wall with lit shelves.'],
      ['Study-first room', 'A long desk under the window with shelves above, for older kids.'],
      ['Playful ceiling', 'A sun, cloud or starry ceiling with a soft night glow.', '/kids-room-false-ceiling', 'Kids room false ceiling'],
    ],
  },
  goodToKnow: {
    title: 'Good to know for kids rooms',
    pros: ['Keep furniture simple and colours playful', 'Plan the study light first', 'Leave floor space to play'],
    cons: ['Cartoon furniture a child outgrows in two years', 'Hanging lights near an upper bunk', 'Glass shutters and sharp corners at a child’s height'],
  },
  gallery: { title: 'Kids rooms by our team', items: photos(KI.slug, KI.label, [
    ['kidsRoomJungle', 'Kids room with a green bunk bed and jungle wallpaper'],
    ['kidsBedroomBlue', 'Kids bedroom with a sun-shaped ceiling light'],
  ]) },
  faqs: [
    { q: 'How do I design a kids room for two children?', a: 'A bunk bed or two single beds, two study spots and a shared wardrobe with separate sections. We plan it so each child has their own space.' },
    { q: 'What is the kids room interior cost?', a: 'It depends on the furniture, size and finishes. After a free site visit you get an itemised quote.' },
    { q: 'How do I make a kids room that grows with the child?', a: 'Keep the furniture simple and strong, and put the fun into walls, colours and lights, which are easy to change later.' },
    { q: 'Are bunk beds safe?', a: 'Yes, when they have a guard rail, a strong ladder and no hanging lights or fittings near the upper bunk. We plan these in the design.' },
    { q: 'What study table size does a child need?', a: 'Usually about 3.5–4 ft wide and 2 ft deep, with shelves above and a light that does not cause shadows.' },
    { q: 'Can my child see the design before work starts?', a: 'Yes. You get a 3D design of the room first, and children enjoy choosing the colours and theme.' },
  ],
};

/* ───────────────────────── 8. Study / home office ───────────────────────── */
const ST = page('study-room-interior-design', 'Study Room Interior');
const study = {
  ...ST,
  menu: 'Study & Home Office',
  serviceType: 'Study Room and Home Office Interior Design',
  seo: {
    title: 'Study Room & Home Office Interior Design | Gurgaon & Delhi NCR',
    description: 'Study room and home office interiors in Gurgaon & NCR: wall desks, bookshelves, good light and storage, even in a guest room. Free 3D design.',
  },
  hero: {
    title: 'Study Room & Home Office',
    highlight: 'Interior Designs',
    subTitle: 'A calm place to work or study at home, with the right desk, light and storage, even in a shared room.',
    formTitle: 'Get Your Study Room Quote',
    ...hero(ST.slug, ST.label, 'guestRoom'),
  },
  intro: {
    tag: 'STUDY ROOM INTERIOR',
    title: 'Work from home without working from the bed',
    paragraphs: [
      'Many families now need a proper place to work or study at home. Most flats do not have a spare room for it, so the study usually shares space with a guest room, a bedroom or the living area.',
      'We design wall-mounted desks, bookshelves and storage that fit into these rooms without taking them over. A daybed or sofa-cum-bed keeps the guest room usable, and good light makes long hours at the desk easier.',
    ],
  },
  benefits: {
    title: 'What a good study room has',
    items: [
      ['The right desk', 'A wall-mounted or free-standing desk at the right height and depth for a laptop or monitor.'],
      ['Good, even light', 'Daylight from the side and a task light with no glare on the screen.'],
      ['Storage for files and books', 'Closed cabinets for files and open shelves for books.'],
      ['Shares space well', 'Works with a guest bed, a daybed or a bedroom without crowding it.'],
      ['Power where you need it', 'Sockets, charging and internet points at desk height.'],
      ['Calm background', 'A neat wall behind you for video calls.'],
    ],
  },
  uses: {
    title: 'Study room ideas',
    items: [
      ['Guest room + study', 'A wall desk and shelves with a daybed for guests.'],
      ['Bedroom study corner', 'A slim desk joined to the wardrobe or bed wall.', '/bedroom', 'Bedroom designs'],
      ['Window desk', 'A long desk under the window with a seat and shelves.'],
      ['Kids study', 'A long desk with shelves in the kids room.', '/kids-room-interior-design', 'Kids room designs'],
    ],
  },
  goodToKnow: {
    title: 'Good to know for a home study',
    pros: ['Place the desk so light comes from the side', 'Plan sockets at desk height', 'Keep most storage closed'],
    cons: ['A desk facing a bright window', 'A bed right behind you on video calls', 'Shallow desks that do not fit a monitor'],
  },
  gallery: { title: 'Study rooms by our team', items: photos(ST.slug, ST.label, [
    ['guestRoom', 'Guest room with a wall-mounted study unit and daybed'],
  ]) },
  faqs: [
    { q: 'What is the right size for a study desk?', a: 'Usually about 2 ft deep and at least 3.5–4 ft wide, at about 30 inches high. With a large monitor, a deeper desk helps.' },
    { q: 'Can a guest room also be a study?', a: 'Yes. A wall-mounted desk with shelves and a daybed or sofa-cum-bed keeps both uses comfortable.' },
    { q: 'What is the study room interior cost?', a: 'It depends on the furniture, size and finishes. After a free site visit you get an itemised quote.' },
    { q: 'Where should the study desk face?', a: 'Ideally with daylight coming from the side, not straight behind or in front of the screen. In Vastu, facing east or north is preferred.' },
    { q: 'Do you design home offices for professionals?', a: 'Yes. We plan the desk, storage, lights and a neat background for video calls around how you work.' },
    { q: 'Will I see the design before work starts?', a: 'Yes. You get a 3D design of the room first. Work starts only after you approve it.' },
  ],
};

/* ───────────────────────── 9. L-shaped kitchen ───────────────────────── */
const KL = page('l-shaped-modular-kitchen', 'L-Shaped Modular Kitchen');
const lKitchen = {
  ...KL,
  menu: 'L-Shaped Kitchen',
  serviceType: 'Modular Kitchen Design and Installation',
  seo: {
    title: 'L-Shaped Modular Kitchen Design in Gurgaon | Ideas & Sizes',
    description: 'L-shaped modular kitchen designs in Gurgaon & NCR: corner units, tall pantry, soft-close drawers and an easy work triangle. Free site visit and 3D design.',
  },
  hero: {
    title: 'L-Shaped Modular Kitchen',
    highlight: 'Designs in Gurgaon',
    subTitle: 'The most popular kitchen for Indian flats: an easy work triangle, a corner that uses every inch and room for a tall unit.',
    formTitle: 'Get Your L-Shaped Kitchen Quote',
    ...hero(KL.slug, KL.label, 'lShapeKitchenFridge'),
  },
  intro: {
    tag: 'L-SHAPED KITCHEN',
    title: 'Why most Gurugram flats get an L-shaped kitchen',
    paragraphs: [
      'An L-shaped kitchen runs along two walls that meet at a corner. It suits small and medium kitchens and open kitchens, and it keeps the sink, hob and fridge close to each other without anyone walking through the cooking zone.',
      'The corner is where most L-shaped kitchens waste space. We plan a corner unit (carousel, magic corner or blind corner pull-out), a tall unit for the fridge and pantry, and drawers for heavy pots, so every part of the kitchen is used.',
    ],
  },
  benefits: {
    title: 'What an L-shaped kitchen does well',
    items: [
      ['Easy work triangle', 'Sink, hob and fridge close together for less walking.'],
      ['Corner that works', 'Carousel or magic corner units instead of a dark, wasted corner.'],
      ['Room for a tall unit', 'A tall pantry or fridge unit at one end of the L.'],
      ['Good for open kitchens', 'The open side can face the dining area or a breakfast counter.'],
      ['Fits most flats', 'Works in small and medium kitchens where U-shaped would be tight.'],
      ['Soft-close fittings', 'Smooth, quiet drawers and hinges, named in your quote.'],
    ],
  },
  uses: {
    title: 'L-shaped kitchen ideas',
    items: [
      ['With tall fridge unit', 'Fridge, oven and microwave stacked in a tall unit at one end.'],
      ['Open to the dining', 'The short side opens to the dining area or a breakfast counter.'],
      ['Glass wall units', 'Glass shutters with lights on the upper cabinets.'],
      ['Compare layouts', 'Not sure L-shaped is right? See U-shaped and parallel kitchens.', '/u-shaped-modular-kitchen', 'U-shaped kitchens'],
    ],
  },
  goodToKnow: {
    title: 'Good to know for L-shaped kitchens',
    pros: ['Plan the corner unit first', 'Keep the hob away from the corner and the window', 'Use drawers, not shelves, for heavy pots'],
    cons: ['A corner with no fitting that becomes a dark store', 'Sink and hob too close together', 'No space planned for the chimney duct'],
  },
  gallery: { title: 'L-shaped kitchens by our team', items: photos(KL.slug, KL.label, [
    ['lShapeKitchenFridge', 'L-shaped kitchen with a tall fridge unit and lit shelves'],
    ['kitchenLOpen', 'Open kitchen with handle-less cabinets'],
    ['diningToKitchen', 'Kitchen opening from the dining area'],
  ]) },
  faqs: [
    { q: 'Is an L-shaped kitchen good for a small kitchen?', a: 'Yes. It suits most small and medium kitchens and keeps the sink, hob and fridge close together.' },
    { q: 'What is the minimum size for an L-shaped kitchen?', a: 'Each arm should usually be at least about 5–6 ft long, with about 3.5–4 ft of walking space. We confirm it after measuring your kitchen.' },
    { q: 'How do you use the corner in an L-shaped kitchen?', a: 'With a carousel, magic corner or blind corner pull-out, chosen to fit your corner size.' },
    { q: 'What is the L-shaped modular kitchen cost?', a: 'It depends on the size, material, finish and fittings. After a free site visit you get an itemised quote for every unit.' },
    { q: 'Where should the hob go in an L-shaped kitchen?', a: 'Usually on the longer side, away from the corner and the window, with space for the chimney duct.' },
    { q: 'Will I see the kitchen in 3D first?', a: 'Yes. You get a 3D design of your kitchen first. Work starts only after you approve it.' },
  ],
};

/* ───────────────────────── 10. U-shaped kitchen ───────────────────────── */
const KU = page('u-shaped-modular-kitchen', 'U-Shaped Modular Kitchen');
const uKitchen = {
  ...KU,
  menu: 'U-Shaped Kitchen',
  serviceType: 'Modular Kitchen Design and Installation',
  seo: {
    title: 'U-Shaped Modular Kitchen Design in Gurgaon | Maximum Storage',
    description: 'U-shaped modular kitchen designs in Gurgaon & NCR: three walls of counter and storage, separate zones for prep, cooking and washing. Free 3D design.',
  },
  hero: {
    title: 'U-Shaped Modular Kitchen',
    highlight: 'Designs in Gurgaon',
    subTitle: 'Three walls of counter and storage for families who cook a lot, with separate zones for prep, cooking and washing.',
    formTitle: 'Get Your U-Shaped Kitchen Quote',
    ...hero(KU.slug, KU.label, 'uShapeKitchen'),
  },
  intro: {
    tag: 'U-SHAPED KITCHEN',
    title: 'The most storage and counter space',
    paragraphs: [
      'A U-shaped kitchen uses three walls. It gives the most counter space and storage of any layout, which is why it suits larger kitchens and families who cook several meals a day.',
      'With three sides there are two corners to plan, and the room must be wide enough for two people to work comfortably. We measure first and suggest U-shaped only when it truly fits; otherwise an L-shaped or parallel kitchen will work better.',
    ],
  },
  benefits: {
    title: 'What a U-shaped kitchen does well',
    items: [
      ['Most counter space', 'Room to prep, cook and serve without moving things around.'],
      ['Most storage', 'Base and wall cabinets on three walls, plus corner units.'],
      ['Separate work zones', 'Prep, cooking and washing each on their own side.'],
      ['Two people can cook', 'Enough room for two people to work at the same time.'],
      ['Appliances planned in', 'Space and power points for chimney, hob, oven, microwave, fridge and dishwasher.'],
      ['Soft-close fittings', 'Smooth, quiet drawers and hinges, named in your quote.'],
    ],
  },
  uses: {
    title: 'U-shaped kitchen ideas',
    items: [
      ['Two-tone kitchen', 'Wood-look base cabinets with light wall units.'],
      ['Window sink', 'The sink under the window on the middle wall.'],
      ['Glass display units', 'Lit glass shutters for crockery on one side.'],
      ['Compare layouts', 'Smaller kitchen? See L-shaped and parallel kitchens.', '/l-shaped-modular-kitchen', 'L-shaped kitchens'],
    ],
  },
  goodToKnow: {
    title: 'Good to know for U-shaped kitchens',
    pros: ['Check the room width first', 'Plan both corner units', 'Give each side one job: prep, cook or wash'],
    cons: ['A U-shape in a narrow kitchen', 'Wall units on all three sides that make the room feel closed', 'No landing space next to the hob'],
  },
  gallery: { title: 'U-shaped kitchens by our team', items: photos(KU.slug, KU.label, [
    ['uShapeKitchen', 'U-shaped kitchen with walnut base cabinets and glass shutters'],
    ['diningToKitchen', 'Dining space opening into the kitchen'],
  ]) },
  faqs: [
    { q: 'What size kitchen is needed for a U-shaped layout?', a: 'Usually a kitchen at least about 8 ft wide, so there is about 4 ft of walking space between the counters. We confirm it after measuring your kitchen.' },
    { q: 'Is a U-shaped kitchen better than L-shaped?', a: 'It gives more storage and counter space, but needs a bigger room. L-shaped suits most small and medium kitchens.' },
    { q: 'What is the U-shaped modular kitchen cost?', a: 'It depends on the size, material, finish and fittings. After a free site visit you get an itemised quote for every unit.' },
    { q: 'How are the two corners used?', a: 'With carousel, magic corner or blind corner pull-outs, chosen to fit each corner.' },
    { q: 'Where should the sink go in a U-shaped kitchen?', a: 'Often on the middle wall under the window, with the hob on one side and the fridge or tall unit on the other.' },
    { q: 'Will I see the kitchen in 3D first?', a: 'Yes. You get a 3D design of your kitchen first. Work starts only after you approve it.' },
  ],
};

/* ───────────────────────── 11. Parallel kitchen ───────────────────────── */
const KP = page('parallel-modular-kitchen', 'Parallel Modular Kitchen');
const pKitchen = {
  ...KP,
  menu: 'Parallel Kitchen',
  serviceType: 'Modular Kitchen Design and Installation',
  seo: {
    title: 'Parallel Modular Kitchen Design in Gurgaon | Narrow Kitchens',
    description: 'Parallel (galley) modular kitchen designs in Gurgaon & NCR for narrow kitchens: two counters, smart storage and a built-in microwave and fridge. Free 3D design.',
  },
  hero: {
    title: 'Parallel Modular Kitchen',
    highlight: 'Designs in Gurgaon',
    subTitle: 'Two counters facing each other: the smartest layout for a long, narrow kitchen in a flat.',
    formTitle: 'Get Your Parallel Kitchen Quote',
    ...hero(KP.slug, KP.label, 'galleyKitchen'),
  },
  intro: {
    tag: 'PARALLEL KITCHEN',
    title: 'Made for long, narrow kitchens',
    paragraphs: [
      'Many flats in Gurugram have a long, narrow kitchen, often with a utility or balcony door at the end. A parallel (galley) kitchen puts counters on both long walls, so you get two full work surfaces and storage on both sides.',
      'Usually one side is for washing and prep and the other for cooking. We plan the walking space, the door to the utility and a tall unit for the fridge and microwave so the kitchen does not feel tight.',
    ],
  },
  benefits: {
    title: 'What a parallel kitchen does well',
    items: [
      ['Two full counters', 'One side for washing and prep, the other for cooking.'],
      ['Fits narrow rooms', 'Works where L-shaped or U-shaped would block the walkway.'],
      ['No corners to waste', 'Straight runs of cabinets, so every unit is easy to reach.'],
      ['Tall unit for appliances', 'Fridge, oven and microwave stacked at one end.'],
      ['Utility door stays clear', 'The walkway leads to the utility or balcony.'],
      ['Soft-close fittings', 'Smooth, quiet drawers and hinges, named in your quote.'],
    ],
  },
  uses: {
    title: 'Parallel kitchen ideas',
    items: [
      ['White + wood', 'White and wood cabinets with a built-in microwave and steel fridge.'],
      ['Black glass wall units', 'Glass shutters with under-cabinet lights over a dark counter.'],
      ['Straight kitchen', 'For very narrow rooms, one straight wall with a tall unit.'],
      ['Compare layouts', 'Wider kitchen? See L-shaped and U-shaped kitchens.', '/l-shaped-modular-kitchen', 'L-shaped kitchens'],
    ],
  },
  goodToKnow: {
    title: 'Good to know for parallel kitchens',
    pros: ['Keep at least about 3.5–4 ft between the counters', 'Put the sink and hob on opposite sides', 'Use light shutters to make the room feel wider'],
    cons: ['Tall units on both sides that make it feel like a corridor', 'Doors and drawers that clash when open', 'No light over one of the counters'],
  },
  gallery: { title: 'Parallel kitchens by our team', items: photos(KP.slug, KP.label, [
    ['galleyKitchen', 'Parallel kitchen with white and wood cabinets'],
  ]) },
  faqs: [
    { q: 'Is a parallel kitchen good for a narrow kitchen?', a: 'Yes. It is the best layout for long, narrow kitchens, with two full counters and no corners to waste.' },
    { q: 'How much space is needed between the two counters?', a: 'Usually about 3.5–4 ft, so two people can pass and drawers can open fully.' },
    { q: 'What is the parallel modular kitchen cost?', a: 'It depends on the size, material, finish and fittings. After a free site visit you get an itemised quote for every unit.' },
    { q: 'Where should the sink and hob go?', a: 'Usually on opposite counters: sink and prep on one side, hob and chimney on the other.' },
    { q: 'Parallel or L-shaped: which is better?', a: 'Parallel suits long, narrow kitchens; L-shaped suits squarer kitchens and open kitchens. We suggest the right one after measuring.' },
    { q: 'Will I see the kitchen in 3D first?', a: 'Yes. You get a 3D design of your kitchen first. Work starts only after you approve it.' },
  ],
};

// pooja: waiting for our own pooja unit photos (the old ones were deleted from Cloudinary), add it back then
export const interiorPages = [bhk2, bhk3, bhk4, fullHome, tvUnit, kidsInterior, study, lKitchen, uKitchen, pKitchen];
export const pendingInteriorPages = [makePooja];
export const findInteriorPage = (slug) => interiorPages.find((p) => p.slug === slug);
export const interiorLinkLabel = (p) => p.linkLabel || p.menu;
export const interiorFacts = commonFacts;
export const isKitchenPage = (p) => p.slug.endsWith('modular-kitchen');

// Gurugram interior designer area pages, linked from every interior topic page
export const gurgaonInteriorAreas = [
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
