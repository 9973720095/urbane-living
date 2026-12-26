/*
  Area-specific content for the locality pages outside Gurugram
  (/interior-designers/<city>/<area>), so the pages are not copies of each other.
  Same rules as data/gurgaonLocalities.js: general, true descriptions of the area only.
  No prices, no timelines, no society names unless we really worked there.

  Short format per area (turned into the page format at the bottom of this file):
  about: intro text (skipped when localSeo.js already has one for the area)
  homes: [title, text]         the kinds of homes in the area
  focus: [title, text, link]   what owners here ask us for most
  plan:  text                  planning notes for the area
  faqs:  [question, answer]    area-specific questions
*/
const K = (c) => `/modular-kitchen/${c}`;
const W = (c) => `/wardrobe/${c}`;
const C = (c) => `/false-ceiling/${c}`;

const raw = {
  ghaziabad: {
    vaishali: {
      homes: [
        ['Sector apartments', 'Flats in Vaishali’s sectors, many lived in for years and ready for a change.'],
        ['Builder floors', 'Independent floors where every room can be a different shape.'],
        ['Homes near the metro', 'Busy families who want the work planned around their day.'],
      ],
      focus: [
        ['Full home refresh', 'Kitchen, wardrobes, ceilings and living room in one 3D plan.', K('ghaziabad')],
        ['Wardrobes for odd-shaped rooms', 'Made-to-size wardrobes that fit corners and uneven walls.', W('ghaziabad')],
        ['False ceiling with warm lights', 'Gypsum ceilings with cove lights for living rooms and bedrooms.', C('ghaziabad')],
      ],
      plan: [
        'Our office is in Vaishali, so it is easy to visit, see materials and talk to your designer in person.',
        'In builder floors, each room is measured separately at the site visit, so the furniture fits the real walls.',
        'If you are living in the flat, we can plan the work room by room.',
      ],
      faqs: [
        ['Can I visit your office in Vaishali?', 'Yes. Our office is at G-12 Express Green Plaza, Sector-1, Vaishali. Call or WhatsApp us to fix a time, and see materials and finishes in person.'],
        ['Do you work on builder floors in Vaishali?', 'Yes. We measure every room at the site visit and plan made-to-size furniture for each one in a 3D design.'],
      ],
    },
    indirapuram: {
      homes: [
        ['High-rise apartments', 'Mostly 2 and 3 BHK flats in group housing societies.'],
        ['10–15 year old flats', 'Kitchens and wardrobes that are worn out and short on space.'],
        ['Family homes', 'Homes where storage and a study corner matter more every year.'],
      ],
      focus: [
        ['Modular kitchen redo', 'Old kitchens replaced with modular units and better storage.', K('ghaziabad')],
        ['More wardrobe space', 'Floor-to-ceiling wardrobes with lofts, sized to your walls.', W('ghaziabad')],
        ['Kids room', 'Study, storage and beds that grow with your child.', '/kids-room-interior-design'],
      ],
      plan: [
        'Societies usually have fixed work hours and lift rules. Share them and we plan deliveries around them.',
        'Removing old wardrobes and kitchen units comes first, so plan where your things will go for those days.',
        'Fix new switch and light points with the ceiling design, before painting.',
      ],
      faqs: [
        ['My Indirapuram flat is 12 years old. Where do I start?', 'Most families start with the kitchen and wardrobes. Your quote is item-wise, so you can choose what to do first.'],
        ['Can you work while we live in the flat?', 'Yes. We plan the work room by room, so you can keep living at home.'],
      ],
    },
    vasundhara: {
      homes: [
        ['Compact sector flats', 'Smaller homes where every wall has to work as storage.'],
        ['Roomy builder floors', 'Bigger floors where families redo one floor at a time.'],
        ['Older layouts', 'Homes that need better light and smarter storage.'],
      ],
      focus: [
        ['Storage that saves space', 'Floor-to-ceiling wardrobes and loft storage.', W('ghaziabad')],
        ['Kitchen that uses every corner', 'Corner units, tall pantry and drawers in place of open shelves.', K('ghaziabad')],
        ['Bedroom ceiling', 'Simple ceilings with warm cove light.', '/false-ceiling-design-for-bedroom'],
      ],
      plan: [
        'In a small flat, sliding wardrobes save the space a hinged door needs to open.',
        'Lighter shutters and mirrors make compact rooms feel bigger.',
        'Vasundhara is a short drive from our office, so site visits are easy to plan.',
      ],
      faqs: [
        ['My Vasundhara flat is small. Can interiors still look good?', 'Yes. We plan built-in storage on full walls and lighter finishes, so the room stays open.'],
        ['Sliding or hinged wardrobe for a small bedroom?', 'Sliding doors usually suit small bedrooms, as they need no space to open. We check your room at the site visit.'],
      ],
    },
    kaushambi: {
      homes: [
        ['Older apartments', 'Flats near the Delhi border that families have lived in for years.'],
        ['Homes due for a refresh', 'Old kitchens, wardrobes and plain ceilings.'],
        ['Well-connected homes', 'Close to Delhi, so owners want quick, clean work.'],
      ],
      focus: [
        ['Fresh modular kitchen', 'A new kitchen in place of the old one, planned around the plumbing.', K('ghaziabad')],
        ['Smarter wardrobes', 'Inside planning with drawers, hanging and lofts.', W('ghaziabad')],
        ['New living room look', 'TV wall, ceiling and lights for the living room.', '/living-hall'],
      ],
      plan: [
        'Older flats may have old wiring. We check switch points at the site visit and plan new ones with the ceiling.',
        'Decide early which old furniture stays, so the new design works around it.',
        'A room-by-room plan keeps the mess small while you live at home.',
      ],
      faqs: [
        ['Can you make my old Kaushambi flat feel new?', 'Yes. A new kitchen, wardrobes and ceiling with better lighting make the biggest change. We show it all in 3D first.'],
        ['Do you also do just one room?', 'Yes. You can start with one room, and we keep the 3D design so the other rooms match later.'],
      ],
    },
    'raj-nagar-extension': {
      homes: [
        ['New high-rise societies', 'Many flats here are new possessions.'],
        ['2 and 3 BHK flats', 'Family homes with balconies and a utility area.'],
        ['First homes', 'Many owners are doing their first home interiors.'],
      ],
      focus: [
        ['Bare flat to move-in ready', 'Ceiling, kitchen, wardrobes and lights planned together.', K('ghaziabad')],
        ['False ceiling', 'Gypsum ceilings with cove and profile lights.', C('ghaziabad')],
        ['Wardrobes', 'Sliding or hinged, sized to each bedroom.', W('ghaziabad')],
      ],
      plan: [
        'Interiors are easiest right after possession, when the flat is empty.',
        'Check your society’s fit-out rules (deposit, work hours) before fixing the start date.',
        'Plan lights and switch points with the ceiling, before painting.',
      ],
      faqs: [
        ['I just got possession in Raj Nagar Extension. What first?', 'Book a free site visit. We measure the flat, plan every room in 3D and give you an item-wise quote before any work starts.'],
        ['Can I do the kitchen and wardrobes first and the rest later?', 'Yes. The quote is item-wise, and the 3D design keeps later rooms matching.'],
      ],
    },
    'crossings-republik': {
      homes: [
        ['Township flats', 'Flats that share a few standard layouts.'],
        ['2 and 3 BHK homes', 'Mid-size family homes.'],
        ['Rented and own-use flats', 'Some owners furnish to rent, others to live in.'],
      ],
      focus: [
        ['Kitchen for standard layouts', 'A modular kitchen planned for your kitchen’s size and window.', K('ghaziabad')],
        ['Wardrobes', 'Wardrobes that fit the standard bedroom walls well.', W('ghaziabad')],
        ['TV unit', 'A TV wall with storage for the living room.', '/tv-unit-design'],
      ],
      plan: [
        'Even with standard layouts, we measure your flat, as walls and windows can differ a little.',
        'If you plan to rent the flat, choose finishes that are easy to clean and repair.',
        'Plan the kitchen and wardrobes together, so the colours and handles match.',
      ],
      faqs: [
        ['Flats here look the same. Will my design be different?', 'Yes. We use what we know about these layouts, but every home is designed in 3D for your family and style.'],
        ['Do you furnish flats for renting out?', 'Yes. Tell us, and we suggest durable, easy-care finishes.'],
      ],
    },
    'siddharth-vihar': {
      about: 'Siddharth Vihar has newer high-rise societies, and many owners here are planning interiors for a flat they have just received. We help you plan the whole flat in one 3D design, so the kitchen, wardrobes and ceilings are done together.',
      homes: [
        ['Newer high-rise flats', 'Societies with many new possessions.'],
        ['2 and 3 BHK apartments', 'Family flats where storage planning matters.'],
        ['Bare flats', 'Flats waiting for their first kitchen and wardrobes.'],
      ],
      focus: [
        ['Complete new-flat interiors', 'Everything planned together in one 3D design.', K('ghaziabad')],
        ['Bedroom wardrobes', 'Made-to-size wardrobes with lofts.', W('ghaziabad')],
        ['Living room ceiling', 'A layered ceiling with cove lights.', '/false-ceiling-design-for-living-room'],
      ],
      plan: [
        'Ask your society about interior rules before booking the work.',
        'Decide AC positions early, so the ceiling and wardrobes leave room for them.',
        'Keep the 3D design, so anything you add later matches.',
      ],
      faqs: [
        ['Do you do interiors in Siddharth Vihar?', 'Yes. We design and install interiors in Siddharth Vihar, and our office in Vaishali is within easy reach.'],
        ['Can you plan around the AC positions?', 'Yes. We mark AC and light points in the 3D design, so the ceiling and wardrobes fit around them.'],
      ],
    },
    'kavi-nagar': {
      about: 'Kavi Nagar is one of Ghaziabad’s established neighbourhoods, with independent houses and builder floors that many families have lived in for years. We help redo these homes floor by floor, with designs that make older rooms feel bright and modern.',
      homes: [
        ['Independent houses', 'Family homes, often with more than one floor.'],
        ['Builder floors', 'Spacious floors with older kitchens and plain ceilings.'],
        ['Joint family homes', 'Each floor with its own kitchen and bedrooms.'],
      ],
      focus: [
        ['Floor-by-floor refresh', 'One floor at a time, with a common style across the house.', K('ghaziabad')],
        ['Pooja and entrance', 'A mandir unit and shoe storage at the entrance, planned with the home.', '/living-hall'],
        ['False ceiling', 'Ceilings that use the extra height of older rooms.', C('ghaziabad')],
      ],
      plan: [
        'In a joint family home, we can plan each floor separately and keep one look.',
        'Older houses may need wall repair before new work. We check this at the site visit.',
        'Higher ceilings in older homes suit layered false ceilings with cove light.',
      ],
      faqs: [
        ['Can you do one floor of our Kavi Nagar house at a time?', 'Yes. We plan the whole house in 3D, then do one floor at a time, so every floor matches.'],
        ['Our house is old. Can you still do a modern design?', 'Yes. We check the walls and wiring first, then plan a modern design that fits the house.'],
      ],
    },
    govindpuram: {
      about: 'Govindpuram has independent houses, builder floors and some apartments, with many families upgrading homes they already live in. We plan the work so you can keep living at home, starting with the rooms that matter most.',
      homes: [
        ['Independent houses', 'Homes where families redo a few rooms at a time.'],
        ['Builder floors', 'Floors with family-size rooms.'],
        ['Apartments', 'Flats that need more storage.'],
      ],
      focus: [
        ['Kitchen first', 'A modular kitchen with better storage and lighting.', K('ghaziabad')],
        ['Wardrobes', 'Wardrobes built to each bedroom’s wall.', W('ghaziabad')],
        ['Bedroom interiors', 'Bed back panels, wardrobes and ceilings.', '/bedroom'],
      ],
      plan: [
        'Start with the rooms you use most, often the kitchen and main bedroom.',
        'An item-wise quote helps you split the work across months if you like.',
        'Plan storage for the whole family, not only for today.',
      ],
      faqs: [
        ['Do you work in Govindpuram?', 'Yes. We design and install interiors in Govindpuram and across Ghaziabad.'],
        ['Can I do only the kitchen now?', 'Yes. You can start with the kitchen and add other rooms later, matching the same 3D design.'],
      ],
    },
    'shastri-nagar': {
      about: 'Shastri Nagar is an established neighbourhood of independent houses and builder floors. Homes here are often spacious but dated, so families usually ask us for a new kitchen, better wardrobes and modern lighting.',
      homes: [
        ['Independent houses', 'Spacious homes with older interiors.'],
        ['Builder floors', 'Floors where layouts can be opened up.'],
        ['Homes for growing families', 'More storage and a study space needed.'],
      ],
      focus: [
        ['Modern lighting', 'False ceilings with cove and profile lights.', C('ghaziabad')],
        ['New kitchen', 'A modular kitchen in place of the old masonry one.', K('ghaziabad')],
        ['Study room', 'A quiet study or work-from-home corner.', '/study-room-interior-design'],
      ],
      plan: [
        'Spacious older rooms can take a layered ceiling without feeling low.',
        'Check the kitchen plumbing and gas line at the site visit before the kitchen design is final.',
        'Plan a study corner if anyone works or studies from home.',
      ],
      faqs: [
        ['Do you do interiors in Shastri Nagar?', 'Yes. We work across Shastri Nagar and Ghaziabad, from single rooms to full homes.'],
        ['Can you replace our old masonry kitchen?', 'Yes. We plan a modular kitchen around the existing plumbing and gas line, shown in 3D first.'],
      ],
    },
  },

  noida: {
    'sector-50': {
      about: 'Sector 50 is one of Noida’s established sectors, with group housing societies and plotted homes. Many flats here are now due for a refresh, and families usually ask us for a new kitchen, better wardrobes and modern lighting.',
      homes: [
        ['Group housing societies', 'Established apartment societies.'],
        ['Plotted homes', 'Independent houses and builder floors.'],
        ['Homes due for a refresh', 'Flats lived in for many years.'],
      ],
      focus: [
        ['Kitchen and wardrobes', 'The two upgrades that change daily life most.', K('noida')],
        ['Living room ceiling', 'Layered ceilings with warm lights.', C('noida')],
        ['Bedroom wardrobes', 'Floor-to-ceiling wardrobes with lofts.', W('noida')],
      ],
      plan: [
        'Older societies have work-hour and debris rules. We plan around them.',
        'Old wooden wardrobes take time to remove, so we plan that first.',
        'If you live in the flat, we work room by room.',
      ],
      faqs: [
        ['My Sector 50 flat is old. What should I change first?', 'Most families start with the kitchen and wardrobes. Your item-wise quote lets you choose.'],
        ['Do you work on plotted homes in Sector 50 too?', 'Yes. We design both apartments and independent homes, floor by floor if needed.'],
      ],
    },
    'sector-62': {
      about: 'Sector 62 is a busy office and institute hub with apartment societies nearby, and many homes here belong to working professionals. We plan interiors that are practical, easy to maintain and done with as little disruption as possible.',
      homes: [
        ['Apartments near offices', 'Homes of professionals who work close by.'],
        ['Rented flats', 'Owners furnishing flats for tenants.'],
        ['Compact family homes', 'Flats where a work-from-home corner matters.'],
      ],
      focus: [
        ['Home office corner', 'A study or work desk with storage.', '/study-room-interior-design'],
        ['Easy-care kitchen', 'Finishes that are simple to clean.', K('noida')],
        ['Wardrobes', 'Practical wardrobes with good inside planning.', W('noida')],
      ],
      plan: [
        'For a rented flat, choose durable finishes that are easy to repair.',
        'Plan power points for a desk, router and screens if you work from home.',
        'Share your society’s rules on work hours and lift use.',
      ],
      faqs: [
        ['Can you set up a work-from-home corner?', 'Yes. We plan a desk, storage and power points, in a study or a corner of the bedroom.'],
        ['Do you furnish flats for tenants?', 'Yes. Tell us, and we suggest durable, easy-care materials.'],
      ],
    },
    'sector-75': {
      about: 'Sector 75 has large high-rise group housing societies with 2, 3 and 4 BHK flats. Many families here are now upgrading kitchens and wardrobes, or doing interiors for a flat they have just moved into.',
      homes: [
        ['High-rise societies', 'Large towers with many floor plans.'],
        ['2, 3 and 4 BHK flats', 'Family homes of different sizes.'],
        ['Upgrades and new moves', 'Some upgrading, some just moving in.'],
      ],
      focus: [
        ['Modular kitchen', 'L, U or parallel layouts planned to your kitchen.', K('noida')],
        ['Wardrobes', 'Sliding or hinged wardrobes, sized to the wall.', W('noida')],
        ['False ceiling', 'Ceilings with cove lights for the living room.', C('noida')],
      ],
      plan: [
        'Big societies have lift booking and material entry rules. We plan deliveries around them.',
        'Balcony and utility storage is often missed. Plan it with the kitchen.',
        'Mark AC positions before designing ceilings and wardrobes.',
      ],
      faqs: [
        ['Do you do interiors in Sector 75 societies?', 'Yes. We work in high-rise societies across Noida and follow each society’s rules.'],
        ['Can you add storage in the balcony or utility?', 'Yes. We plan weather-friendly units for balconies and utility areas.'],
      ],
    },
    'sector-76': {
      about: 'Sector 76 is home to big apartment societies, many of them a few years old. Families here often want more storage, a modern kitchen and a living room that feels new, without a long, messy renovation.',
      homes: [
        ['Apartment societies', 'Towers with standard floor plans.'],
        ['Flats a few years old', 'Kitchens and wardrobes now due for a change.'],
        ['Growing families', 'More storage needed every year.'],
      ],
      focus: [
        ['More storage', 'Lofts, tall units and full-wall wardrobes.', W('noida')],
        ['Kitchen upgrade', 'Tandem drawers, corner units and a tall pantry.', K('noida')],
        ['TV unit', 'A TV wall with storage and lighting.', '/tv-unit-design'],
      ],
      plan: [
        'Plan storage for how your family lives today, not how the flat was first set up.',
        'A room-by-room plan lets you live at home during the work.',
        'Keep the 3D design so later rooms match.',
      ],
      faqs: [
        ['Can you upgrade my Sector 76 kitchen without changing everything?', 'Yes. We look at what can stay and plan the rest in 3D, with an item-wise quote.'],
        ['Do you design TV units?', 'Yes. We design TV walls with storage, panelling and lighting for your living room.'],
      ],
    },
    'sector-78': {
      about: 'Sector 78 has large high-rise townships with many families and a wide mix of flat sizes. We help owners here plan the whole flat in one 3D design, whether it is a fresh start or an upgrade.',
      homes: [
        ['Large townships', 'Towers with shared amenities and many layouts.'],
        ['Family flats', '2, 3 and 4 BHK homes.'],
        ['Kids in the home', 'Kids rooms and study spaces in demand.'],
      ],
      focus: [
        ['Kids room', 'Beds, study and storage that grow with your child.', '/kids-room-interior-design'],
        ['Full-flat plan', 'Kitchen, wardrobes and ceilings in one design.', K('noida')],
        ['Wardrobes', 'Made-to-size wardrobes for every bedroom.', W('noida')],
      ],
      plan: [
        'Plan the kids room so it works for the next several years.',
        'Townships have rules on work hours. Share them early.',
        'Choose finishes that handle daily use in a busy home.',
      ],
      faqs: [
        ['Do you design kids rooms in Sector 78?', 'Yes. We plan beds, study tables and storage that can change as your child grows.'],
        ['Can you plan the whole flat at once?', 'Yes. Every room is planned in one 3D design, and you choose what to do first.'],
      ],
    },
    'sector-93': {
      about: 'Sector 93 and its nearby pockets have apartment societies close to the Noida Expressway. Homes here range from older flats to newer ones, and we plan interiors for both, from a single room to the whole home.',
      homes: [
        ['Societies near the expressway', 'A mix of older and newer flats.'],
        ['Mid-size apartments', '2 and 3 BHK family homes.'],
        ['Upgrade projects', 'Owners refreshing one room at a time.'],
      ],
      focus: [
        ['Living room makeover', 'New ceiling, TV wall and lights.', '/living-hall'],
        ['Modular kitchen', 'A kitchen planned to your space.', K('noida')],
        ['Bedroom ceiling', 'Simple ceilings with warm cove light.', '/false-ceiling-design-for-bedroom'],
      ],
      plan: [
        'Start with the room you use most.',
        'An item-wise quote helps you plan the work in parts.',
        'Fix light points with the ceiling design, before painting.',
      ],
      faqs: [
        ['Do you work in Sector 93?', 'Yes. We design and install interiors in Sector 93 and across Noida.'],
        ['Can I start with just the living room?', 'Yes. We plan it in 3D, and the design can extend to other rooms later.'],
      ],
    },
    'sector-128': {
      about: 'Sector 128 on the Noida Expressway has premium high-rise apartments and villas. Owners here expect a high finish, so we plan ceilings around AC ducts, name every material in the quote and keep designs clean and timeless.',
      homes: [
        ['Premium apartments', 'Large flats with big living rooms.'],
        ['Villas', 'Multi-floor homes with double-height spaces.'],
        ['High expectations on finish', 'Owners who want premium materials.'],
      ],
      focus: [
        ['Ceiling around AC ducts', 'Ceilings planned around ducts and sprinklers.', C('noida')],
        ['Walk-in wardrobes', 'Walk-ins and full-wall wardrobes.', W('noida')],
        ['Statement living room', 'Layered ceiling, TV wall and lighting.', '/false-ceiling-design-for-living-room'],
      ],
      plan: [
        'Check the AC duct depth at the site visit before the ceiling design.',
        'In double-height spaces, plan lighting and ceiling height carefully.',
        'Every material and brand is named in your quote.',
      ],
      faqs: [
        ['Can the ceiling hide AC ducts in a Sector 128 flat?', 'Yes. We measure the ducts and drop the ceiling only where they run, keeping the rest of the room high.'],
        ['Do you design walk-in wardrobes?', 'Yes. We plan walk-ins with hanging, drawers, shoe storage and lights.'],
      ],
    },
    'sector-137': {
      about: 'Sector 137 along the Noida Expressway has many high-rise societies, popular with working professionals. Homes here range from owner-occupied flats to rented ones, and we design for both.',
      homes: [
        ['Expressway high-rises', 'Societies with many towers.'],
        ['Professionals’ homes', 'Owners who want quick, well-planned work.'],
        ['Rented flats', 'Owners furnishing flats for tenants.'],
      ],
      focus: [
        ['Parallel kitchen', 'Good for narrow kitchens with a door at one end.', '/parallel-modular-kitchen'],
        ['Wardrobes', 'Sliding wardrobes for compact bedrooms.', W('noida')],
        ['Work-from-home corner', 'A desk with storage.', '/study-room-interior-design'],
      ],
      plan: [
        'Many kitchens here are narrow. We check the shape before choosing a layout.',
        'For rented flats, keep finishes simple and durable.',
        'Plan deliveries around your society’s lift booking.',
      ],
      faqs: [
        ['Which kitchen layout suits a Sector 137 flat?', 'It depends on the kitchen’s shape. Narrow kitchens often suit a parallel layout. We show options in 3D.'],
        ['Do you work with society rules here?', 'Yes. Share the rules and we plan work hours, deliveries and debris removal around them.'],
      ],
    },
    'sector-143': {
      about: 'Sector 143 has newer societies along the Noida Expressway, with many owners taking possession. That is the best time for interiors: we plan the whole empty flat in one 3D design and install it with one team.',
      homes: [
        ['Newer societies', 'Many flats are new possessions.'],
        ['Bare flats', 'Flats waiting for their first interiors.'],
        ['2 and 3 BHK homes', 'Family flats planned from scratch.'],
      ],
      focus: [
        ['New flat, complete interiors', 'Everything planned together.', K('noida')],
        ['False ceiling', 'Gypsum ceilings with cove lights.', C('noida')],
        ['U-shaped kitchen', 'Lots of counter space for bigger kitchens.', '/u-shaped-modular-kitchen'],
      ],
      plan: [
        'Take possession, then book the site visit, so nothing is redone later.',
        'Plan lights and switch points with the ceiling.',
        'Check your society’s fit-out rules first.',
      ],
      faqs: [
        ['I got possession in Sector 143. Where do I start?', 'Book a free site visit. We plan every room in 3D with an item-wise quote before any work starts.'],
        ['Is a U-shaped kitchen right for my flat?', 'If your kitchen is wide enough, it gives the most counter space. We check at the site visit.'],
      ],
    },
    'sector-150': {
      about: 'Sector 150 has newer high-rise societies with lots of open green space, and many owners here are setting up a new home. We help you plan a complete, calm home that matches the open feel of the area.',
      homes: [
        ['Newer high-rises', 'Recent societies with green open spaces.'],
        ['New homes', 'Owners setting up their first or next home.'],
        ['Larger flats', '3 and 4 BHK homes with balconies.'],
      ],
      focus: [
        ['Complete home', 'All rooms in one 3D design.', K('noida')],
        ['Living room ceiling', 'A clean, layered ceiling with warm light.', '/false-ceiling-design-for-living-room'],
        ['Wardrobes', 'Floor-to-ceiling wardrobes for every bedroom.', W('noida')],
      ],
      plan: [
        'Big windows and balconies: plan curtain pockets in the ceiling.',
        'Light, natural finishes suit the open feel of these homes.',
        'Mark AC positions early.',
      ],
      faqs: [
        ['Do you do interiors in Sector 150?', 'Yes. We design and install complete interiors in Sector 150 and across Noida.'],
        ['Can the ceiling hide curtain tracks?', 'Yes. We plan a curtain pocket in the false ceiling so curtains sit neatly.'],
      ],
    },
  },

  'greater-noida': {
    'greater-noida-west-noida-extension': {
      about: 'Greater Noida West (Noida Extension) has a large number of new high-rise societies, and many owners here are getting possession of bare flats. We help you go from bare flat to move-in ready with one 3D plan and one team.',
      homes: [
        ['New high-rise societies', 'One of NCR’s biggest new-possession areas.'],
        ['2 and 3 BHK flats', 'Family homes where budget planning matters.'],
        ['First homes', 'Many owners doing interiors for the first time.'],
      ],
      focus: [
        ['Bare flat to move-in ready', 'Kitchen, wardrobes, ceiling and lights together.', K('greater-noida')],
        ['False ceiling', 'Gypsum ceilings with cove lights.', C('greater-noida')],
        ['Wardrobes', 'Sliding or hinged, sized to each bedroom.', W('greater-noida')],
      ],
      plan: [
        'If the budget is tight, do the kitchen and wardrobes before moving in.',
        'Plan the ceiling and lights before painting, even if furniture comes later.',
        'Share your society’s fit-out rules early.',
      ],
      faqs: [
        ['Can you plan my Noida Extension flat within a budget?', 'Yes. Tell us your budget. The quote is item-wise, so you choose what to do now and what later.'],
        ['What should I do before moving in?', 'Usually the kitchen, wardrobes and ceiling with lights. The rest can follow, matching the same 3D design.'],
      ],
    },
    'gaur-city': {
      about: 'Gaur City is a large township in Greater Noida West with many families and a few common floor plans. We know these layouts well, but still design every flat in 3D around your family and style.',
      homes: [
        ['Township flats', 'Many towers with common floor plans.'],
        ['Family homes', '2 and 3 BHK flats.'],
        ['Possession and upgrades', 'New owners and families upgrading.'],
      ],
      focus: [
        ['Kitchen for your layout', 'A modular kitchen planned to your kitchen’s shape.', K('greater-noida')],
        ['Kids room', 'Study and storage for school-going kids.', '/kids-room-interior-design'],
        ['Wardrobes', 'Full-wall wardrobes with lofts.', W('greater-noida')],
      ],
      plan: [
        'We still measure your flat, as small differences change how furniture fits.',
        'Plan a study space if kids study at home.',
        'Township rules on work hours apply. Share them early.',
      ],
      faqs: [
        ['Do you know the Gaur City floor plans?', 'We plan for these layouts often, and still measure and design every home separately in 3D.'],
        ['Can you plan a study space for my kids?', 'Yes. In the kids room or a corner, with a desk, shelves and good light.'],
      ],
    },
    'techzone-4': {
      about: 'Techzone 4 in Greater Noida West has newer high-rise societies with many recent possessions. We help owners plan the full flat in one go, so every room looks like part of one home.',
      homes: [
        ['Newer high-rises', 'Many recent possessions.'],
        ['2 and 3 BHK flats', 'Mid-size family homes.'],
        ['Bare flats', 'Flats waiting for interiors.'],
      ],
      focus: [
        ['Complete new-flat interiors', 'All rooms in one 3D design.', K('greater-noida')],
        ['L-shaped kitchen', 'A practical layout for most flat kitchens.', '/l-shaped-modular-kitchen'],
        ['False ceiling', 'Ceilings with cove and profile lights.', C('greater-noida')],
      ],
      plan: [
        'Right after possession is the best time, while the flat is empty.',
        'Decide AC and light points with the ceiling design.',
        'Check society fit-out rules before booking the start date.',
      ],
      faqs: [
        ['Do you do interiors in Techzone 4?', 'Yes. We design and install interiors in Techzone 4 and across Greater Noida West.'],
        ['Is an L-shaped kitchen good for my flat?', 'It suits many flat kitchens. We check your kitchen’s shape and show options in 3D.'],
      ],
    },
    alpha: {
      about: 'Alpha is one of Greater Noida’s older plotted sectors, with independent houses that many families have lived in for years. We help redo these homes room by room or floor by floor, with a common style that runs through.',
      homes: [
        ['Independent houses', 'Plotted homes, often on more than one floor.'],
        ['Older interiors', 'Homes ready for a full refresh.'],
        ['Joint families', 'Separate floors for different family members.'],
      ],
      focus: [
        ['Floor-by-floor refresh', 'One floor at a time, one style.', K('greater-noida')],
        ['False ceiling', 'Layered ceilings for higher rooms.', C('greater-noida')],
        ['Wardrobes', 'Made-to-size for every bedroom.', W('greater-noida')],
      ],
      plan: [
        'Older houses may need wall repair before new work.',
        'Plan each floor separately but keep one look across the house.',
        'Plan the pooja space and entrance storage with the rest.',
      ],
      faqs: [
        ['Can you do our Alpha house floor by floor?', 'Yes. We plan the house in 3D and do one floor at a time.'],
        ['Do you check old walls before starting?', 'Yes. We check walls and wiring at the site visit and plan any repair first.'],
      ],
    },
    beta: {
      about: 'Beta is an established plotted sector of Greater Noida, with independent houses and builder floors. Families here often ask us for a new kitchen, better storage and modern lighting for homes they have lived in for years.',
      homes: [
        ['Independent houses', 'Spacious family homes.'],
        ['Builder floors', 'Floors with family-size rooms.'],
        ['Homes being upgraded', 'Owners redoing a few rooms at a time.'],
      ],
      focus: [
        ['New kitchen', 'A modular kitchen with better storage.', K('greater-noida')],
        ['Storage', 'Full-wall wardrobes and lofts.', W('greater-noida')],
        ['Living room', 'TV wall, ceiling and lights.', '/living-hall'],
      ],
      plan: [
        'Start with the rooms you use most.',
        'An item-wise quote helps you plan the work in parts.',
        'Keep the 3D design so later rooms match.',
      ],
      faqs: [
        ['Do you work in Beta, Greater Noida?', 'Yes. We design and install interiors in Beta and across Greater Noida.'],
        ['Can we upgrade only some rooms?', 'Yes. Choose the rooms you want now; the rest can follow later in the same style.'],
      ],
    },
    gamma: {
      about: 'Gamma is a plotted sector of Greater Noida with independent houses and builder floors. We help families here turn older homes into bright, practical spaces, with every room planned in 3D before work starts.',
      homes: [
        ['Plotted houses', 'Independent homes with room to redesign.'],
        ['Builder floors', 'Floors rented or used by family.'],
        ['Older layouts', 'Homes that need better light and storage.'],
      ],
      focus: [
        ['Brighter rooms', 'False ceilings with cove and profile lights.', C('greater-noida')],
        ['Kitchen', 'A modular kitchen planned around the plumbing.', K('greater-noida')],
        ['Bedrooms', 'Wardrobes, bed panels and ceilings.', '/bedroom'],
      ],
      plan: [
        'Lighter colours and good lighting make older rooms feel bigger.',
        'Check the kitchen plumbing at the site visit.',
        'For rented floors, choose easy-care finishes.',
      ],
      faqs: [
        ['Can you make an old Gamma house feel modern?', 'Yes. New lighting, a modular kitchen and built-in storage make the biggest change, shown in 3D first.'],
        ['Do you do rented builder floors?', 'Yes. We suggest durable, easy-care finishes for floors you rent out.'],
      ],
    },
    omicron: {
      about: 'Omicron is a newer plotted area of Greater Noida, where many families are building or finishing their own houses. We plan interiors for the whole house in 3D, so every floor is ready together or one at a time.',
      homes: [
        ['New houses', 'Families building or finishing a house.'],
        ['Multi-floor homes', 'Floors for different family members.'],
        ['Fresh starts', 'Interiors planned from an empty shell.'],
      ],
      focus: [
        ['Whole-house plan', 'Every floor planned in one 3D design.', K('greater-noida')],
        ['False ceiling', 'Ceilings planned with the wiring.', C('greater-noida')],
        ['Wardrobes', 'Made-to-size for every bedroom.', W('greater-noida')],
      ],
      plan: [
        'In a new house, plan wiring, lights and AC points with the interiors.',
        'Doing interiors before shifting in is the easiest.',
        'You can finish one floor first and the rest later.',
      ],
      faqs: [
        ['We are building a house in Omicron. When should interiors start?', 'Talk to us before the wiring and plaster are final, so light, switch and AC points match the interior design.'],
        ['Can you do one floor first?', 'Yes. We plan the whole house in 3D and do the floors in the order you choose.'],
      ],
    },
    'pari-chowk': {
      about: 'The area around Pari Chowk is central to Greater Noida, with apartment societies and plotted sectors close by. We design interiors for both, from a single room to a complete home.',
      homes: [
        ['Apartment societies', 'Flats near the centre of Greater Noida.'],
        ['Plotted homes', 'Independent houses in nearby sectors.'],
        ['Well-connected homes', 'Close to the metro and main roads.'],
      ],
      focus: [
        ['Full home', 'All rooms in one 3D design.', K('greater-noida')],
        ['TV unit', 'A TV wall with storage and lights.', '/tv-unit-design'],
        ['Wardrobes', 'Sliding or hinged wardrobes.', W('greater-noida')],
      ],
      plan: [
        'Societies and plotted homes have different rules. We plan around yours.',
        'Plan storage for the whole family.',
        'Fix light points with the ceiling design.',
      ],
      faqs: [
        ['Do you work around Pari Chowk?', 'Yes. We design and install interiors around Pari Chowk and across Greater Noida.'],
        ['Do you do both flats and houses?', 'Yes. We design apartments and independent houses.'],
      ],
    },
    'knowledge-park': {
      about: 'Knowledge Park is Greater Noida’s education hub, with apartments nearby that are home to faculty, families and students. Many owners here furnish flats to rent, so we plan practical, durable interiors that are easy to look after.',
      homes: [
        ['Apartments near colleges', 'Homes of faculty and families.'],
        ['Rented flats', 'Owners furnishing for tenants.'],
        ['Compact flats', 'Smaller homes that need smart storage.'],
      ],
      focus: [
        ['Durable kitchen', 'Easy-care finishes for daily use.', K('greater-noida')],
        ['Space-saving wardrobes', 'Sliding wardrobes and lofts.', W('greater-noida')],
        ['Study space', 'A desk with shelves and good light.', '/study-room-interior-design'],
      ],
      plan: [
        'For rented flats, choose finishes that are easy to clean and repair.',
        'A study corner adds value for tenants and families.',
        'Keep designs simple and neutral if you plan to rent.',
      ],
      faqs: [
        ['Do you furnish flats near Knowledge Park for renting?', 'Yes. We plan durable, easy-care interiors that suit tenants.'],
        ['Can you add a study area in a small flat?', 'Yes. We fit a desk and shelves into a bedroom wall or corner.'],
      ],
    },
    'sector-1': {
      about: 'Sector 1 in Greater Noida West has newer high-rise societies with many recent possessions. We help owners plan the complete flat in one 3D design, with an item-wise quote before any work starts.',
      homes: [
        ['Newer high-rises', 'Recent societies in Greater Noida West.'],
        ['2 and 3 BHK flats', 'Family homes.'],
        ['Bare flats', 'Flats waiting for their first interiors.'],
      ],
      focus: [
        ['New flat interiors', 'Everything planned together.', K('greater-noida')],
        ['Bedroom ceiling', 'Simple ceilings with warm light.', '/false-ceiling-design-for-bedroom'],
        ['Wardrobes', 'Made-to-size wardrobes.', W('greater-noida')],
      ],
      plan: [
        'Start after possession while the flat is empty.',
        'Plan lights and AC points with the ceiling.',
        'Share the society’s fit-out rules early.',
      ],
      faqs: [
        ['Do you do interiors in Sector 1, Greater Noida West?', 'Yes. We design and install interiors here and across Greater Noida West.'],
        ['What do you need for the first visit?', 'Just access to the flat. We measure every room and then show you the 3D design and quote.'],
      ],
    },
  },

  delhi: {
    dwarka: {
      about: 'Dwarka has many group housing societies and DDA flats, often spacious but now 15 to 25 years old. Families here usually want a new kitchen, better wardrobes and modern lighting, planned so they can keep living at home.',
      homes: [
        ['Group housing societies', 'Large flats in cooperative and DDA societies.'],
        ['Older flats', 'Many homes are 15 to 25 years old.'],
        ['Spacious layouts', 'Rooms with space for good storage.'],
      ],
      focus: [
        ['Kitchen redo', 'A modular kitchen in place of the old one.', K('delhi')],
        ['Wardrobes', 'Full-wall wardrobes with lofts.', W('delhi')],
        ['False ceiling', 'Ceilings with warm cove light.', C('delhi')],
      ],
      plan: [
        'Older flats may have old wiring. We check it at the site visit.',
        'Society rules on work hours apply. Share them early.',
        'Room-by-room work keeps the mess small.',
      ],
      faqs: [
        ['My Dwarka flat is 20 years old. Can you redo it?', 'Yes. We plan the whole flat in 3D, including new wiring points, and do it room by room if you like.'],
        ['Do you work in Dwarka societies?', 'Yes. We follow each society’s rules on work hours and material entry.'],
      ],
    },
    rohini: {
      about: 'Rohini has DDA flats, plotted houses and builder floors across its many sectors. We redesign these homes around the space you have, with storage and lighting planned for how your family lives today.',
      homes: [
        ['DDA flats', 'Compact to mid-size flats.'],
        ['Plotted houses', 'Independent homes across sectors.'],
        ['Builder floors', 'Floors with family-size rooms.'],
      ],
      focus: [
        ['Storage for DDA flats', 'Lofts and full-wall wardrobes.', W('delhi')],
        ['Modular kitchen', 'A kitchen that uses every corner.', K('delhi')],
        ['Living room', 'TV wall, ceiling and lights.', '/living-hall'],
      ],
      plan: [
        'In compact flats, sliding wardrobes save space.',
        'Builder floors: each room is measured separately.',
        'Plan new switch points with the ceiling.',
      ],
      faqs: [
        ['Do you work on DDA flats in Rohini?', 'Yes. We plan storage and kitchens that make the most of compact DDA layouts.'],
        ['Do you do builder floors too?', 'Yes. We measure every room and design made-to-size furniture.'],
      ],
    },
    pitampura: {
      about: 'Pitampura is an established neighbourhood with builder floors, independent houses and DDA flats. Many homes here are being redone floor by floor, and we help keep one style across the whole house.',
      homes: [
        ['Builder floors', 'Spacious floors with older interiors.'],
        ['Independent houses', 'Family homes on more than one floor.'],
        ['DDA flats', 'Flats that need more storage.'],
      ],
      focus: [
        ['Floor-by-floor refresh', 'One floor at a time, one style.', K('delhi')],
        ['False ceiling', 'Layered ceilings for living rooms.', '/false-ceiling-design-for-living-room'],
        ['Wardrobes', 'Made-to-size for each bedroom.', W('delhi')],
      ],
      plan: [
        'In builder floors, check with other owners about work hours.',
        'Older floors may have uneven walls. We measure every wall.',
        'Plan the pooja space and entrance storage with the rest.',
      ],
      faqs: [
        ['Can you redo one floor of our Pitampura house?', 'Yes. We can plan the whole house in 3D and do one floor now, the rest later.'],
        ['Our walls are uneven. Will the furniture fit?', 'Yes. We measure every wall at the site visit, and furniture is made to those sizes.'],
      ],
    },
    janakpuri: {
      about: 'Janakpuri is an established neighbourhood of DDA flats, builder floors and independent houses. Families here often ask us to update kitchens and wardrobes and bring better lighting into older rooms.',
      homes: [
        ['DDA flats', 'Established flats in blocks.'],
        ['Builder floors', 'Rebuilt or older floors.'],
        ['Independent houses', 'Family homes.'],
      ],
      focus: [
        ['Kitchen update', 'A modular kitchen with better storage.', K('delhi')],
        ['Wardrobes', 'Wardrobes with smart inside planning.', W('delhi')],
        ['Better lighting', 'Ceilings with cove and profile lights.', C('delhi')],
      ],
      plan: [
        'Start with the kitchen and wardrobes if the budget is limited.',
        'Plan lights with the ceiling, before painting.',
        'Room-by-room work lets you stay at home.',
      ],
      faqs: [
        ['Do you do interiors in Janakpuri?', 'Yes. We design and install interiors in Janakpuri and across West Delhi.'],
        ['Can you improve the lighting in our old flat?', 'Yes. A false ceiling with cove and profile lights brightens rooms evenly.'],
      ],
    },
    'laxmi-nagar': {
      about: 'Laxmi Nagar is a busy, dense neighbourhood with compact flats and builder floors, many of them rented. We design space-saving interiors that make small rooms work harder.',
      homes: [
        ['Compact flats', 'Small homes where space is tight.'],
        ['Builder floors', 'Floors in busy lanes.'],
        ['Rented homes', 'Owners furnishing for tenants.'],
      ],
      focus: [
        ['Space-saving storage', 'Sliding wardrobes and lofts.', W('delhi')],
        ['Compact kitchen', 'A kitchen planned for small spaces.', '/parallel-modular-kitchen'],
        ['Simple ceiling', 'Slim ceilings that keep the room high.', C('delhi')],
      ],
      plan: [
        'Narrow lanes limit delivery. We plan material delivery times with you.',
        'In small rooms, keep the ceiling slim or use only a border.',
        'For rented flats, choose durable finishes.',
      ],
      faqs: [
        ['My Laxmi Nagar flat is small. What helps most?', 'Built-in storage on full walls, sliding doors and a slim ceiling keep the room open.'],
        ['Can you deliver in narrow lanes?', 'Yes. We plan delivery times and carry-in with you before work starts.'],
      ],
    },
    'mayur-vihar': {
      about: 'Mayur Vihar has DDA flats and group housing societies across its phases, many lived in for years. We help families refresh these homes with a new kitchen, better storage and modern lighting.',
      homes: [
        ['DDA flats', 'Established flats across the phases.'],
        ['Group housing societies', 'Apartment societies.'],
        ['Homes due for a refresh', 'Flats lived in for many years.'],
      ],
      focus: [
        ['Kitchen redo', 'A modular kitchen with better storage.', K('delhi')],
        ['Wardrobes', 'Floor-to-ceiling wardrobes.', W('delhi')],
        ['Living room ceiling', 'A ceiling with warm cove light.', '/false-ceiling-design-for-living-room'],
      ],
      plan: [
        'Society and RWA rules apply. Share them early.',
        'Old wardrobes and kitchens come out first.',
        'Plan new wiring points with the ceiling.',
      ],
      faqs: [
        ['Do you work in Mayur Vihar?', 'Yes. We design and install interiors across Mayur Vihar and East Delhi.'],
        ['Can you plan around our society rules?', 'Yes. We plan work hours, deliveries and debris removal around them.'],
      ],
    },
    'preet-vihar': {
      about: 'Preet Vihar is an established neighbourhood of builder floors and independent houses. Homes here are often spacious, and families ask us for interiors that feel modern while making good use of the space.',
      homes: [
        ['Builder floors', 'Spacious floors.'],
        ['Independent houses', 'Family homes.'],
        ['Rebuilt floors', 'New floors needing complete interiors.'],
      ],
      focus: [
        ['Complete floor interiors', 'Every room in one 3D design.', K('delhi')],
        ['Statement ceiling', 'Layered ceilings with cove light.', C('delhi')],
        ['Walk-in wardrobe', 'Walk-ins for larger bedrooms.', W('delhi')],
      ],
      plan: [
        'A newly built floor is best planned before the wiring is final.',
        'Spacious rooms suit layered ceilings.',
        'Check with other floor owners about work hours.',
      ],
      faqs: [
        ['Our Preet Vihar floor is newly built. When do we start?', 'Talk to us before the wiring and plaster are final, so light and AC points match the design.'],
        ['Do you design walk-in wardrobes?', 'Yes. We plan walk-ins with hanging, drawers, shoe storage and lights.'],
      ],
    },
    saket: {
      about: 'Saket has DDA flats and builder floors in a well-established part of South Delhi. Owners here want refined, timeless interiors, with every material named in the quote and work planned around the neighbours.',
      homes: [
        ['DDA flats', 'Established flats in blocks.'],
        ['Builder floors', 'Older and newly rebuilt floors.'],
        ['Premium finishes wanted', 'Owners who expect a high finish.'],
      ],
      focus: [
        ['Timeless kitchen', 'Clean, durable kitchen design.', K('delhi')],
        ['Living room', 'Ceiling, TV wall and lighting.', '/living-hall'],
        ['Wardrobes', 'Floor-to-ceiling wardrobes.', W('delhi')],
      ],
      plan: [
        'Every material and brand is named in your quote.',
        'Plan work hours with neighbours and the RWA.',
        'Rebuilt floors: plan interiors before the wiring is final.',
      ],
      faqs: [
        ['Do you do interiors in Saket?', 'Yes. We design and install interiors in Saket and across South Delhi.'],
        ['Will the quote list the materials?', 'Yes. Every item, material and brand is listed in your item-wise quote.'],
      ],
    },
    'vasant-kunj': {
      about: 'Vasant Kunj has DDA flats in its sectors and pockets, many of them spacious and now due for a refresh. We plan interiors that update these homes while keeping their calm, airy feel.',
      homes: [
        ['DDA flats', 'Spacious flats across sectors and pockets.'],
        ['Older interiors', 'Homes ready for an update.'],
        ['Families staying long term', 'Owners planning for years ahead.'],
      ],
      focus: [
        ['Kitchen update', 'A modular kitchen planned around the plumbing.', K('delhi')],
        ['False ceiling', 'Ceilings with soft, even light.', C('delhi')],
        ['Bedroom interiors', 'Wardrobes, bed panels and ceilings.', '/bedroom'],
      ],
      plan: [
        'Older flats may need new wiring points. We check at the site visit.',
        'Light, natural finishes keep rooms airy.',
        'Room-by-room work lets you stay at home.',
      ],
      faqs: [
        ['Do you work in Vasant Kunj?', 'Yes. We design and install interiors in Vasant Kunj and across South Delhi.'],
        ['Can you keep our flat feeling open?', 'Yes. We use light finishes, slim ceilings and built-in storage so rooms stay airy.'],
      ],
    },
    'greater-kailash': {
      about: 'Greater Kailash has premium builder floors, many of them newly rebuilt. Owners here expect a high finish, so we plan every room in 3D, name every material and keep the design clean and timeless.',
      homes: [
        ['Premium builder floors', 'Many newly rebuilt floors.'],
        ['Large rooms', 'Space for walk-ins and statement ceilings.'],
        ['High expectations on finish', 'Owners who want premium materials.'],
      ],
      focus: [
        ['Complete floor interiors', 'Every room in one 3D design.', K('delhi')],
        ['Walk-in wardrobes', 'Walk-ins and full-wall wardrobes.', W('delhi')],
        ['Statement living room', 'Layered ceiling and lighting.', '/false-ceiling-design-for-living-room'],
      ],
      plan: [
        'Plan interiors before the wiring of a rebuilt floor is final.',
        'Plan ceilings around ducted AC.',
        'Every material and brand is named in your quote.',
      ],
      faqs: [
        ['Do you do premium interiors in Greater Kailash?', 'Yes. We design complete floors with branded materials named in your quote.'],
        ['Can you plan the ceiling around ducted AC?', 'Yes. We measure the ducts and plan the ceiling around them.'],
      ],
    },
  },

  faridabad: {
    'sector-15': {
      about: 'Sector 15 is one of Faridabad’s established sectors, with independent houses and builder floors. Families here often redo their homes floor by floor, and we keep one style across the house.',
      homes: [
        ['Independent houses', 'Established family homes.'],
        ['Builder floors', 'Spacious floors.'],
        ['Older interiors', 'Homes ready for a refresh.'],
      ],
      focus: [
        ['Floor-by-floor refresh', 'One floor at a time.', K('faridabad')],
        ['False ceiling', 'Ceilings with warm light.', C('faridabad')],
        ['Wardrobes', 'Made-to-size for each bedroom.', W('faridabad')],
      ],
      plan: [
        'Older houses may need wall repair first.',
        'Plan each floor separately but keep one look.',
        'Plan the pooja space and entrance storage too.',
      ],
      faqs: [
        ['Do you work in Sector 15, Faridabad?', 'Yes. We design and install interiors in Sector 15 and across Faridabad.'],
        ['Can you do one floor at a time?', 'Yes. We plan the whole house in 3D and do floors in your order.'],
      ],
    },
    'sector-21': {
      about: 'Sector 21 has independent houses, builder floors and some apartments in its sub-sectors. We design interiors for all of them, from a new kitchen to a complete home.',
      homes: [
        ['Independent houses', 'Family homes across sub-sectors.'],
        ['Builder floors', 'Floors with family-size rooms.'],
        ['Apartments', 'Flats that need more storage.'],
      ],
      focus: [
        ['Modular kitchen', 'A kitchen planned to your space.', K('faridabad')],
        ['Wardrobes', 'Full-wall wardrobes with lofts.', W('faridabad')],
        ['Living room', 'TV wall, ceiling and lights.', '/living-hall'],
      ],
      plan: [
        'Start with the rooms you use most.',
        'An item-wise quote lets you plan the work in parts.',
        'Plan light points with the ceiling.',
      ],
      faqs: [
        ['Do you work in Sector 21?', 'Yes. We design and install interiors across Sector 21 and Faridabad.'],
        ['Can we do only the kitchen first?', 'Yes. Other rooms can follow later in the same style.'],
      ],
    },
    'greater-faridabad-neharpar': {
      about: 'Greater Faridabad (Neharpar) has many newer high-rise societies, with lots of owners taking possession of bare flats. We help you go from bare flat to move-in ready with one plan and one team.',
      homes: [
        ['New high-rise societies', 'Many new possessions.'],
        ['2 and 3 BHK flats', 'Family homes.'],
        ['First homes', 'Many owners doing interiors for the first time.'],
      ],
      focus: [
        ['Bare flat to move-in ready', 'Kitchen, wardrobes, ceiling and lights together.', K('faridabad')],
        ['False ceiling', 'Gypsum ceilings with cove lights.', C('faridabad')],
        ['Wardrobes', 'Sliding or hinged wardrobes.', W('faridabad')],
      ],
      plan: [
        'Start right after possession while the flat is empty.',
        'Do the kitchen and wardrobes before moving in if budget is tight.',
        'Check society fit-out rules first.',
      ],
      faqs: [
        ['I got possession in Neharpar. What first?', 'Book a free site visit. We plan every room in 3D with an item-wise quote.'],
        ['Can I add rooms later?', 'Yes. We keep your 3D design so later rooms match.'],
      ],
    },
    'sector-81-89': {
      about: 'Sectors 81 to 89 in Greater Faridabad are full of high-rise societies, many of them recent. We plan complete interiors for these flats, with a 3D design and an item-wise quote before any work starts.',
      homes: [
        ['High-rise societies', 'Many towers and floor plans.'],
        ['Recent possessions', 'Flats ready for first interiors.'],
        ['Family flats', '2, 3 and 4 BHK homes.'],
      ],
      focus: [
        ['Complete flat', 'All rooms in one 3D design.', K('faridabad')],
        ['U-shaped kitchen', 'For wider kitchens.', '/u-shaped-modular-kitchen'],
        ['Kids room', 'Study and storage for kids.', '/kids-room-interior-design'],
      ],
      plan: [
        'Plan lights and AC points with the ceiling.',
        'Plan the kids room for the next several years.',
        'Share your society’s rules early.',
      ],
      faqs: [
        ['Do you do interiors in Sectors 81–89?', 'Yes. We design and install interiors across Greater Faridabad.'],
        ['Which kitchen layout suits my flat?', 'It depends on your kitchen’s size and shape. We show options in 3D.'],
      ],
    },
    nit: {
      about: 'NIT is the older heart of Faridabad, with independent houses and compact homes that families have lived in for years. We help make these homes feel fresh with smart storage, a new kitchen and better lighting.',
      homes: [
        ['Older houses', 'Homes lived in for many years.'],
        ['Compact homes', 'Smaller rooms that need smart storage.'],
        ['Joint families', 'Homes shared across generations.'],
      ],
      focus: [
        ['Smart storage', 'Lofts and full-wall wardrobes.', W('faridabad')],
        ['New kitchen', 'A modular kitchen in place of the old one.', K('faridabad')],
        ['Better lighting', 'Slim ceilings with cove light.', C('faridabad')],
      ],
      plan: [
        'Older houses may need wall and wiring repair first.',
        'In compact rooms, sliding doors save space.',
        'Narrow lanes: we plan deliveries with you.',
      ],
      faqs: [
        ['Can you redo an old house in NIT?', 'Yes. We check walls and wiring, then plan a new design in 3D.'],
        ['Our rooms are small. What helps?', 'Built-in storage, sliding doors and good lighting keep rooms open.'],
      ],
    },
    surajkund: {
      about: 'The Surajkund area, near the Delhi border and the Aravalli hills, has premium societies and independent homes. Owners here want refined interiors, with ceilings and lighting planned carefully for large rooms.',
      homes: [
        ['Premium societies', 'Larger apartments.'],
        ['Independent homes', 'Spacious houses.'],
        ['Large living rooms', 'Space for statement ceilings.'],
      ],
      focus: [
        ['Statement ceiling', 'Layered ceilings with cove light.', '/false-ceiling-design-for-living-room'],
        ['Walk-in wardrobes', 'Walk-ins and full-wall wardrobes.', W('faridabad')],
        ['Kitchen', 'A clean, durable kitchen design.', K('faridabad')],
      ],
      plan: [
        'Large rooms need lighting in layers, planned with the ceiling.',
        'Every material and brand is named in your quote.',
        'Plan curtain pockets for big windows.',
      ],
      faqs: [
        ['Do you do interiors around Surajkund?', 'Yes. We design and install interiors around Surajkund and across Faridabad.'],
        ['Can you plan lighting for a big living room?', 'Yes. We plan cove, profile and spot lights together with the ceiling in 3D.'],
      ],
    },
    ballabgarh: {
      about: 'Ballabgarh has older independent houses as well as newer societies around it. We design interiors for both, from refreshing an old family home to setting up a new flat.',
      homes: [
        ['Older houses', 'Family homes ready for a refresh.'],
        ['Newer societies', 'Flats around the town.'],
        ['Joint families', 'Homes with more than one kitchen.'],
      ],
      focus: [
        ['Kitchen', 'A modular kitchen planned to your space.', K('faridabad')],
        ['Wardrobes', 'Made-to-size wardrobes.', W('faridabad')],
        ['False ceiling', 'Ceilings with warm lights.', C('faridabad')],
      ],
      plan: [
        'Older houses: check walls and wiring first.',
        'New flats: start after possession.',
        'An item-wise quote helps plan the work in parts.',
      ],
      faqs: [
        ['Do you work in Ballabgarh?', 'Yes. We design and install interiors in Ballabgarh and across Faridabad.'],
        ['Do you do both old houses and new flats?', 'Yes. We plan each in 3D around what the home needs.'],
      ],
    },
    'sector-37': {
      about: 'Sector 37 near Mathura Road has a mix of houses and builder floors. We help families here upgrade kitchens, storage and lighting, planned around the space they already have.',
      homes: [
        ['Houses', 'Family homes.'],
        ['Builder floors', 'Floors with family-size rooms.'],
        ['Homes near Mathura Road', 'Well-connected homes.'],
      ],
      focus: [
        ['Kitchen upgrade', 'Better storage and lighting.', K('faridabad')],
        ['Bedrooms', 'Wardrobes, bed panels and ceilings.', '/bedroom'],
        ['Wardrobes', 'Full-wall wardrobes.', W('faridabad')],
      ],
      plan: [
        'Start with the rooms you use most.',
        'Plan storage for the whole family.',
        'Fix light points with the ceiling.',
      ],
      faqs: [
        ['Do you do interiors in Sector 37?', 'Yes. We design and install interiors in Sector 37 and across Faridabad.'],
        ['Can I upgrade just the bedrooms?', 'Yes. Start with any room; the rest can follow in the same style.'],
      ],
    },
    'sector-46': {
      about: 'Sector 46 is an established residential sector with independent houses and builder floors. Families here often want a full refresh: a new kitchen, more storage and a modern living room.',
      homes: [
        ['Independent houses', 'Established family homes.'],
        ['Builder floors', 'Spacious floors.'],
        ['Homes ready for a refresh', 'Older interiors.'],
      ],
      focus: [
        ['Full refresh', 'Every room in one 3D design.', K('faridabad')],
        ['Living room', 'TV wall, ceiling and lights.', '/tv-unit-design'],
        ['False ceiling', 'Ceilings with cove light.', C('faridabad')],
      ],
      plan: [
        'Plan the whole house first, then do it in parts if you like.',
        'Older rooms may have more height for a layered ceiling.',
        'Room-by-room work lets you stay at home.',
      ],
      faqs: [
        ['Do you work in Sector 46?', 'Yes. We design and install interiors in Sector 46 and across Faridabad.'],
        ['Can you plan a full refresh in parts?', 'Yes. The item-wise quote lets you do the work in stages.'],
      ],
    },
    'sector-9': {
      about: 'Sector 9 is one of Faridabad’s older sectors, with independent houses and builder floors. We help families here turn dated rooms into bright, practical spaces, planned in 3D before work starts.',
      homes: [
        ['Independent houses', 'Older family homes.'],
        ['Builder floors', 'Floors with older layouts.'],
        ['Joint families', 'Homes across generations.'],
      ],
      focus: [
        ['Brighter rooms', 'Ceilings with cove and profile lights.', C('faridabad')],
        ['New kitchen', 'A modular kitchen.', K('faridabad')],
        ['Storage', 'Wardrobes and lofts.', W('faridabad')],
      ],
      plan: [
        'Older houses may need wall repair first.',
        'Light colours make older rooms feel bigger.',
        'Plan a pooja unit and entrance storage too.',
      ],
      faqs: [
        ['Do you work in Sector 9, Faridabad?', 'Yes. We design and install interiors in Sector 9 and across Faridabad.'],
        ['Can you brighten our old rooms?', 'Yes. A false ceiling with cove and profile lights gives even, warm light.'],
      ],
    },
  },
};

// raw short format -> the format LocalityPage uses (same as data/gurgaonLocalities.js)
export const ncrLocalityExtra = Object.fromEntries(
  Object.entries(raw).map(([city, areas]) => [
    city,
    Object.fromEntries(
      Object.entries(areas).map(([slug, a]) => [
        slug,
        { ...a, faqs: (a.faqs || []).map(([q, ans]) => ({ q, a: ans })) },
      ]),
    ),
  ]),
);
