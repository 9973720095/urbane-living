/*
  Extra, area-specific content for the Gurugram locality pages
  (/interior-designers/gurgaon/<area>). Each area gets its own text so the pages
  are not copies of each other.
  Rules: no prices, no timelines, no promises we can't keep, no society names
  unless we really worked there (those go in localSeo.js -> localityInfo.societies).

  homes: the kinds of homes we usually see in the area
  focus: [title, text, link] what owners here ask for most (link = our page on it)
  plan:  planning notes for this area
  faqs:  area-specific questions (shown before the common FAQs)
*/
export const gurgaonLocalityExtra = {
  'dlf-phase-1-5': {
    homes: [
      ['Independent builder floors', 'Common in DLF Phase 1 to 4. Rooms are generous, but kitchens and wardrobes are often old and ceilings plain.'],
      ['Premium high-rise apartments', 'Mostly in DLF Phase 5, with large living rooms, servant rooms and ducted AC.'],
      ['Older kothis and villas', 'Bigger homes where families redo one floor at a time.'],
    ],
    focus: [
      ['Full home refresh', 'New kitchen, wardrobes, ceilings and lighting planned together, so the floor looks like one home.', '/full-home-interior-design-gurgaon'],
      ['Modular kitchen redo', 'Old masonry kitchens replaced with modular units, planned around the existing plumbing.', '/kitchen'],
      ['Living room ceiling', 'Layered gypsum ceilings with cove lights for large drawing rooms.', '/false-ceiling-design-for-living-room'],
    ],
    plan: [
      'In a builder floor, check with the other floor owners and the RWA about work hours and lift or stair use before work starts.',
      'Older floors may have uneven walls and ceilings. We measure every wall at the site visit, so the 3D design and quote match the real room.',
      'If you are redoing one floor while living on another, we can plan the work room by room.',
    ],
    faqs: [
      { q: 'Do you work on builder floors in DLF Phase 1 to 4?', a: 'Yes. Builder floors are a big part of our work in DLF. We plan the whole floor in one 3D design, so the kitchen, wardrobes, ceilings and living room match.' },
      { q: 'Can you match the finish of a premium DLF Phase 5 apartment?', a: 'Yes. We use branded materials that are named in your quote, and we plan the ceiling around AC ducts, sprinklers and lights before work starts.' },
    ],
  },
  'golf-course-road': {
    homes: [
      ['Large premium apartments', '3, 4 and 5 BHK flats in high-rise towers, often with ducted AC and big glass windows.'],
      ['Penthouses and duplexes', 'Double-height living rooms and staircases that need careful ceiling and lighting plans.'],
      ['Homes being refreshed', 'Many towers here are a few years old, and owners now want a modern look.'],
    ],
    focus: [
      ['False ceiling around AC ducts', 'Ceilings planned around ducts, sprinklers and smoke detectors, with access panels where needed.', '/false-ceiling-contractor-gurgaon'],
      ['Wardrobes and walk-ins', 'Floor-to-ceiling wardrobes and walk-in closets sized to your walls.', '/wardrobe'],
      ['4 BHK interiors', 'Large homes planned room by room, with a common style that runs through.', '/4bhk-interior-design-gurgaon'],
    ],
    plan: [
      'High-rise societies usually have fixed work hours, lift booking and material entry rules. We plan deliveries around them.',
      'Ducted AC changes what ceiling height you can keep. We check the duct depth at the site visit before designing the ceiling.',
      'Large glass windows bring glare. We plan curtain pockets in the false ceiling so the curtains sit neatly.',
    ],
    faqs: [
      { q: 'Have you worked on Golf Course Road?', a: 'Yes. We did the false ceiling and wardrobes for a 3 BHK at DLF Park Place on Golf Course Road, designed in 3D and installed by our team.' },
      { q: 'Can the false ceiling hide AC ducts without losing too much height?', a: 'Yes. We measure the duct depth and plan a ceiling that drops only where the ducts run, keeping the rest of the room as high as possible.' },
    ],
  },
  'golf-course-extension-road': {
    homes: [
      ['New high-rise flats', 'Many societies here are recent, so lots of owners have just got possession of a bare flat.'],
      ['3 and 4 BHK apartments', 'Family homes with separate dining areas, balconies and a utility space.'],
      ['Investor flats', 'Flats being done up to rent out, where durable, easy-care finishes matter.'],
    ],
    focus: [
      ['New flat, complete interiors', 'Kitchen, wardrobes, ceilings and living room in one plan, right after possession.', '/full-home-interior-design-gurgaon'],
      ['3 BHK interiors', 'A complete 3 BHK planned in 3D, with an itemised quote so you can decide what to do first.', '/3bhk-interior-design-gurgaon'],
      ['Modular kitchen', 'L-shaped, U-shaped or parallel kitchens planned to your kitchen size.', '/l-shaped-modular-kitchen'],
    ],
    plan: [
      'Right after possession is the best time for interiors: the flat is empty, so ceilings, wiring and wardrobes can be done in one go.',
      'Check your builder’s possession rules for interior work (deposit, NOC, work hours) before booking the start date.',
      'If you plan to rent the flat out, tell us. We will suggest finishes that are easy to clean and last.',
    ],
    faqs: [
      { q: 'I just got possession on Golf Course Extension Road. Where do I start?', a: 'Book a free site visit. We measure the flat, plan every room in one 3D design and give you an itemised quote, so you know the full picture before any work starts.' },
      { q: 'Can you work with the builder’s interior rules?', a: 'Yes. Share the society’s fit-out rules with us and we plan deliveries, work hours and debris removal around them.' },
    ],
  },
  'sohna-road': {
    homes: [
      ['Established apartment societies', 'Flats that are some years old, where kitchens and wardrobes need a change.'],
      ['New towers further down the road', 'New possessions where owners need complete interiors.'],
      ['2 and 3 BHK family homes', 'Most homes here are mid-size flats, so storage planning matters a lot.'],
    ],
    focus: [
      ['Full home interior', 'Every room planned in one 3D design and done by one team.', '/full-home-interior-design-gurgaon'],
      ['2 BHK interiors', 'Smart storage and space planning for 2 BHK flats.', '/2bhk-interior-design-gurgaon'],
      ['Kids room', 'Study, storage and beds planned so the room grows with your child.', '/kids-room-interior-design'],
    ],
    plan: [
      'For an older flat, decide early which old furniture stays. We design around what you keep.',
      'If you are refreshing while living in the flat, we can do it room by room.',
      'An itemised quote helps you split the work: do the kitchen and wardrobes now, and the living room later if you like.',
    ],
    faqs: [
      { q: 'Have you done a full home on Sohna Road?', a: 'Yes. We did a complete home interior on Sohna Road, from 3D design to handover, with one team.' },
      { q: 'Can I do only some rooms now and the rest later?', a: 'Yes. Your quote is item-wise, so you can choose the rooms to do now. We keep the 3D design so the later rooms match.' },
    ],
  },
  'mg-road': {
    homes: [
      ['Older apartment societies', 'Well-located flats near the metro, many of them due for a full refresh.'],
      ['Builder floors', 'Independent floors where layouts can be opened up with the right design.'],
      ['Compact city flats', 'Smaller homes where every wall needs to work as storage.'],
    ],
    focus: [
      ['Full home refresh', 'Old kitchens, wardrobes and ceilings replaced in one planned project.', '/full-home-interior-design-gurgaon'],
      ['TV unit and living room', 'A TV wall with storage and lighting that becomes the centre of the room.', '/tv-unit-design'],
      ['Bedroom false ceiling', 'Simple, clean ceilings with warm lights for bedrooms.', '/false-ceiling-design-for-bedroom'],
    ],
    plan: [
      'Older flats may have old wiring. We check the switch points at the site visit and plan new ones with the ceiling and furniture.',
      'Busy roads mean traffic and parking limits. We plan material delivery times with you and your society.',
      'In a compact flat, built-in storage on full walls frees up floor space.',
    ],
    faqs: [
      { q: 'Have you worked on MG Road?', a: 'Yes. We did a complete home interior on MG Road, from 3D design to handover, with one team.' },
      { q: 'My flat is old. Can you redo it completely?', a: 'Yes. We plan the whole home in 3D first, including new switch points and lighting, and then do the work with one team.' },
    ],
  },
  'dwarka-expressway': {
    homes: [
      ['Brand-new bare flats', 'One of Gurugram’s biggest new-possession areas, with many flats still bare.'],
      ['2, 3 and 4 BHK towers', 'Large societies with many floor plans, often with balconies on two sides.'],
      ['First homes', 'Many young families buying their first home here.'],
    ],
    focus: [
      ['Bare flat to move-in ready', 'False ceiling, kitchen, wardrobes and lighting planned together.', '/full-home-interior-design-gurgaon'],
      ['3 BHK interiors', 'A full 3 BHK planned in 3D with an itemised quote.', '/3bhk-interior-design-gurgaon'],
      ['U-shaped and parallel kitchens', 'Kitchen layouts chosen for your kitchen size and how you cook.', '/u-shaped-modular-kitchen'],
    ],
    plan: [
      'Take possession, then book the site visit. We plan every room before work starts, so nothing is redone later.',
      'Plan lights and switch points with the false ceiling, before the walls are painted.',
      'Many new societies have strict fit-out rules. Share them and we will plan around them.',
    ],
    faqs: [
      { q: 'Do you do complete interiors for new flats on Dwarka Expressway?', a: 'Yes. We go from bare flat to move-in ready: false ceiling, modular kitchen, wardrobes, lighting and living room, planned in one 3D design and installed by one team.' },
      { q: 'Which kitchen layout suits a new Dwarka Expressway flat?', a: 'It depends on the kitchen’s size and door and window positions. We check at the site visit and show you the options in 3D.' },
    ],
  },
  'south-city': {
    homes: [
      ['Builder floors in South City I and II', 'Spacious floors, often with older kitchens and plain ceilings.'],
      ['Independent houses', 'Family homes where one or two floors are redone at a time.'],
      ['Rented floors being upgraded', 'Owners updating floors before a new tenant moves in.'],
    ],
    focus: [
      ['Smarter storage', 'Wardrobes and lofts planned for older layouts that lack storage.', '/wardrobe'],
      ['Modular kitchen', 'Old kitchens redone with modular units and better lighting.', '/kitchen'],
      ['Study room', 'A quiet work-from-home corner or study room.', '/study-room-interior-design'],
    ],
    plan: [
      'Older floors often have more height. A false ceiling with cove lights uses that height well.',
      'If you live in the house during the work, we redesign room by room.',
      'For a rented floor, choose finishes that are easy to clean and repair.',
    ],
    faqs: [
      { q: 'Do you work on builder floors in South City?', a: 'Yes. We redesign builder floors room by room or all at once, planned in one 3D design.' },
      { q: 'Can you add storage to an old South City floor?', a: 'Yes. We plan floor-to-ceiling wardrobes, lofts and built-in units sized to your walls.' },
    ],
  },
  'palam-vihar': {
    homes: [
      ['Plotted houses', 'Independent homes, many lived in for years and ready for a refresh.'],
      ['Builder floors', 'Floors built on old plots, with family-size rooms.'],
      ['Joint family homes', 'Homes where each floor has its own kitchen and bedrooms.'],
    ],
    focus: [
      ['Modular kitchen', 'A new modular kitchen in place of the old one.', '/kitchen'],
      ['Made-to-size wardrobes', 'Wardrobes built to each bedroom’s wall.', '/wardrobe'],
      ['False ceiling with warm lights', 'Modern ceilings for living rooms and bedrooms.', '/false-ceiling'],
    ],
    plan: [
      'In a joint family home, we can plan each floor separately and keep one common style.',
      'Older houses may need wall repair before new work. We check this at the site visit.',
      'Plan the pooja space and shoe storage at the entrance with the rest of the home.',
    ],
    faqs: [
      { q: 'Do you work in Palam Vihar?', a: 'Yes. We help families in Palam Vihar with kitchens, wardrobes, false ceilings and full home refreshes.' },
      { q: 'Can you do one floor of our house at a time?', a: 'Yes. We plan the whole house in 3D, then do one floor at a time, so every floor matches.' },
    ],
  },
  'sector-56': {
    homes: [
      ['Group housing societies', 'Flats that are 10 to 20 years old, close to Golf Course Road.'],
      ['Plotted homes', 'Independent houses and builder floors in the sector.'],
      ['Families upgrading', 'Owners who have lived here for years and now want a modern home.'],
    ],
    focus: [
      ['Kitchen and wardrobe change', 'The two upgrades that change daily life the most.', '/kitchen'],
      ['Living room makeover', 'A new TV wall, ceiling and lights for the living room.', '/living-hall'],
      ['Bedroom interiors', 'Bed back panels, wardrobes and ceilings for bedrooms.', '/bedroom'],
    ],
    plan: [
      'Older societies have their own rules on work hours and debris. We plan around them.',
      'Removing old wooden wardrobes takes time. We plan it in the first days of work.',
      'Decide the AC positions early, so the ceiling and wardrobes leave space for them.',
    ],
    faqs: [
      { q: 'My Sector 56 flat is old. What should I change first?', a: 'Most families start with the kitchen and wardrobes, as they make the biggest daily difference. We give you an item-wise quote so you can choose.' },
      { q: 'Do you follow society rules on work hours?', a: 'Yes. Share your society’s rules and we plan work, deliveries and debris removal around them.' },
    ],
  },
  'sector-57': {
    homes: [
      ['Apartments', 'Societies between Golf Course Road and Sohna Road.'],
      ['Builder floors', 'Independent floors with older layouts.'],
      ['Mid-size family flats', '2 and 3 BHK homes where storage is the main need.'],
    ],
    focus: [
      ['Open, bright layouts', 'Lighter colours, better lighting and smart storage for older layouts.', '/living-hall'],
      ['Wardrobes', 'Sliding or hinged wardrobes, sized to your bedroom.', '/wardrobe'],
      ['Parallel kitchens', 'Good for narrow kitchens with a door at one end.', '/parallel-modular-kitchen'],
    ],
    plan: [
      'In older layouts, mirrors, lighter shutters and good lighting make rooms feel bigger.',
      'Plan storage for how your family lives now, not how the flat was first set up.',
      'If you are selling or renting later, simple, neutral finishes suit most buyers.',
    ],
    faqs: [
      { q: 'Do you do interiors in Sector 57?', a: 'Yes. We design and install interiors in Sector 57 and across Gurugram, from single rooms to full homes.' },
      { q: 'My kitchen is narrow. What layout works?', a: 'A parallel kitchen often works well in narrow kitchens. We check your kitchen at the site visit and show the options in 3D.' },
    ],
  },
  'new-gurgaon': {
    homes: [
      ['New sectors along NH-48', 'Newer societies with many families moving into their first flat.'],
      ['Affordable and mid-size flats', '2 and 3 BHK flats where budget planning matters.'],
      ['Possession-ready towers', 'Bare flats waiting for their first interiors.'],
    ],
    focus: [
      ['Complete home within budget', 'An itemised quote so you choose what to do now and what can wait.', '/full-home-interior-design-gurgaon'],
      ['2 BHK interiors', 'Space-saving furniture and storage for 2 BHK homes.', '/2bhk-interior-design-gurgaon'],
      ['Kitchen and wardrobes first', 'The essentials before you move in.', '/kitchen'],
    ],
    plan: [
      'If the budget is tight, do the kitchen and wardrobes before moving in, and the rest later.',
      'Plan the false ceiling and lights before painting, even if you do the furniture later.',
      'Keep the 3D design, so later rooms match the first ones.',
    ],
    faqs: [
      { q: 'Can you plan my New Gurgaon flat within a budget?', a: 'Yes. Tell us your budget at the consultation. Your quote is item-wise, so you can choose what to do now and what to add later.' },
      { q: 'Do you do 2 BHK flats in New Gurgaon?', a: 'Yes. We plan 2 BHK flats with smart storage and space-saving furniture, in one 3D design.' },
    ],
  },
};
