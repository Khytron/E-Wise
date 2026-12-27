/* ==========================================================================
   UM E-WISE — Static Data Layer (Categories, Collection Points, Seeds,
   Articles & Sorting Mini-Game)
   ========================================================================== */
(function () {
  'use strict';

  window.EWISE = window.EWISE || {};

  var CATEGORIES = [
    {
      id: 'mobile',
      label: 'Mobile Devices',
      fullTitle: 'Mobile Devices',
      marketCategory: 'Mobile Devices',
      defaultTypeLabel: 'Smartphone',
      image: 'assets/cat-mobile.jpg',
      warning:
        'Do not attempt to remove a built-in battery yourself. If it is swollen, leaking or damaged, do not charge, puncture, or send it through ordinary delivery. Contact the collection center for safe handling instructions.',
      steps: [
        {
          id: '1.1',
          shortLabel: 'Back up your data',
          title: 'Back up your data',
          description:
            'Save your photos, contacts, chats, and important documents to cloud storage or an external drive before resetting your phone or tablet.',
          mockupType: 'mobile-backup'
        },
        {
          id: '1.2',
          shortLabel: 'Sign out of accounts',
          title: 'Sign out of accounts',
          description:
            'Log out of your Google, Apple ID, Samsung, and email accounts so Activation Lock or Factory Reset Protection does not block safe reuse or recycling.',
          mockupType: 'mobile-signout'
        },
        {
          id: '1.3',
          shortLabel: 'Factory reset',
          title: 'Factory reset',
          description:
            'Perform a full factory data reset in your device settings to permanently erase all personal files, saved passwords, and app sessions.',
          mockupType: 'mobile-reset'
        },
        {
          id: '1.4',
          shortLabel: 'Remove accessories',
          title: 'Remove accessories',
          description:
            'Take out SIM cards, microSD memory cards, phone cases, screen accessories, and detached chargers. Keep reusable cables separate for sorting.'
        },
        {
          id: '1.5',
          shortLabel: 'Check device condition',
          title: 'Check device condition',
          description:
            'Inspect for cracked screens, leaking ports, or swollen batteries. If the battery looks puffy or warm, place it gently in a non-flammable container and alert staff at drop-off.'
        }
      ]
    },
    {
      id: 'computers',
      label: 'Computers',
      fullTitle: 'Computers',
      marketCategory: 'Computer',
      defaultTypeLabel: 'Laptop',
      image: 'assets/cat-computer.jpg',
      warning:
        'Do not dismantle the computer or remove internal components just to prepare it for recycling. Keep the device intact unless the authorised collection centre gives specific instructions.',
      steps: [
        {
          id: '1.1',
          shortLabel: 'Back up your data',
          title: 'Back up your data',
          description:
            'Copy assignment folders, photos, browser bookmarks, and project files to cloud storage (such as Google Drive or OneDrive) or an external hard drive.',
          mockupType: 'pc-backup'
        },
        {
          id: '1.2',
          shortLabel: 'Sign out of accounts',
          title: 'Sign out of accounts',
          description:
            'Sign out of Microsoft, Apple, Google, Steam, and licensed software accounts, and de-authorise the machine so your digital identity stays protected.',
          mockupType: 'pc-accounts'
        },
        {
          id: '1.3',
          shortLabel: 'Erase personal data',
          title: 'Erase personal data',
          description:
            'Use "Reset this PC" (Remove everything) or macOS Erase All Content and Settings. For older hard drives you plan to discard, overwrite or request certified data wiping.',
          mockupType: 'pc-reset'
        },
        {
          id: '1.4',
          shortLabel: 'Disconnect components',
          title: 'Disconnect components',
          description:
            'Remove USB dongles, SD cards, external drives, CDs/DVDs, and detach power adapters or monitors so each component can be recycled through the right stream.'
        },
        {
          id: '1.5',
          shortLabel: 'Check physical condition',
          title: 'Check physical condition',
          description:
            'Look for loose hinges, exposed wires, cracked LCD glass, or bulging laptop batteries. Keep damaged batteries separate and tape exposed terminals before transport.'
        }
      ]
    },
    {
      id: 'accessories',
      label: 'Accessories',
      fullTitle: 'Electronic Accessories',
      marketCategory: 'Accessories',
      defaultTypeLabel: 'Accessories',
      image: 'assets/cat-accessories.jpg',
      warning:
        'Not every collection center accepts all small accessories. Confirm whether they accept items such as cables, headphones and powerbanks before visiting. Keep batteries separate only according to the collector\'s instructions.',
      steps: [
        {
          id: '1.1',
          shortLabel: 'Sort your accessories',
          title: 'Sort your accessories',
          description:
            'Group similar items such as cables, chargers and headphones.',
          image: 'assets/guide-accessories.jpg'
        },
        {
          id: '1.2',
          shortLabel: 'Disconnect from devices',
          title: 'Disconnect from devices',
          description:
            'Unplug all adapters from wall sockets and remove Bluetooth receivers, AA/AAA batteries, or detachable cables from hubs and peripherals.'
        },
        {
          id: '1.3',
          shortLabel: 'Check battery condition',
          title: 'Check battery condition (if any)',
          description:
            'Check power banks, wireless mice, and earbuds for swelling, rust, or leaking residue. Tape metal terminals on loose cells and store them separately.'
        },
        {
          id: '1.4',
          shortLabel: 'Keep items together',
          title: 'Keep items together',
          description:
            'Bundle tangled cords neatly with a rubber band or place small items in a reusable pouch or cardboard box to prevent stray parts from getting lost during collection.'
        }
      ]
    },
    {
      id: 'home',
      label: 'Home Electronics',
      fullTitle: 'Home Electronics',
      marketCategory: 'Home Electronics',
      defaultTypeLabel: 'Home Appliance',
      image: 'assets/cat-home.jpg',
      warning:
        'Do not dismantle appliances or attempt to remove refrigerants, electrical components or internal parts yourself. Large appliances may require a special collection arrangement.',
      steps: [
        {
          id: '1.1',
          shortLabel: 'Switch off the appliance',
          title: 'Switch off the appliance',
          description:
            'Turn off and unplug the appliance where safe to do so.',
          image: 'assets/guide-unplug.jpg'
        },
        {
          id: '1.2',
          shortLabel: 'Remove personal belongings',
          title: 'Remove personal belongings',
          description:
            'Remove food, laundry, or other items inside the appliances.',
          image: 'assets/guide-fridge.jpg'
        },
        {
          id: '1.3',
          shortLabel: 'Clean the exterior',
          title: 'Clean the exterior',
          description:
            'Wipe away grease, dust, or moisture from the outer surface and cords with a dry or slightly damp cloth so handlers can lift the item safely.'
        },
        {
          id: '1.4',
          shortLabel: 'Secure loose parts',
          title: 'Secure loose parts',
          description:
            'Coil power cords neatly and tape doors, drawers, glass plates, or detachable lids shut so nothing swings open or shatters during transport.'
        },
        {
          id: '1.5',
          shortLabel: 'Check collection requirements',
          title: 'Check collection requirements',
          description:
            'Bulky appliances such as refrigerators, TVs, and air conditioners often require scheduled pick-up instead of standard drop-off bins. Check centre guidelines before travelling.'
        }
      ]
    }
  ];

  var OTHER_CATEGORY = {
    id: 'other',
    label: 'Other Devices',
    fullTitle: 'Other Electronic Devices',
    marketCategory: 'Accessories',
    defaultTypeLabel: 'Electronic Device',
    image: 'assets/cat-accessories.jpg',
    isOther: true,
    warning:
      'Unfamiliar electronics can still contain circuit boards, internal batteries, or toxic substances. Do not force open sealed casings or dispose of them in ordinary landfill bins.',
    steps: [
      {
        id: '1.1',
        shortLabel: 'Power off and unplug',
        title: 'Power off and unplug',
        description:
          'Turn off the device completely, unplug it from power, and let it cool down if it was recently in use.'
      },
      {
        id: '1.2',
        shortLabel: 'Clear personal data',
        title: 'Clear personal data (if applicable)',
        description:
          'If your item stores photos, audio, health logs, or Wi-Fi credentials, back up what you need and perform a factory reset before disposal.'
      },
      {
        id: '1.3',
        shortLabel: 'Inspect battery & condition',
        title: 'Inspect battery & physical condition',
        description:
          'Remove detachable batteries if safe to do so, tape exposed contacts, and keep cracked, leaking, or swollen units sealed separately.'
      },
      {
        id: '1.4',
        shortLabel: 'Check collection requirements',
        title: 'Check collection requirements',
        description:
          'Confirm with your chosen UM or licensed e-waste drop-off centre whether special handling is required for oversized or unusual equipment.'
      }
    ]
  };

  var CATEGORY_BY_ID = {
    mobile: CATEGORIES[0],
    computers: CATEGORIES[1],
    accessories: CATEGORIES[2],
    home: CATEGORIES[3],
    other: OTHER_CATEGORY
  };

  function getCategory(id) {
    if (!id) return OTHER_CATEGORY;
    return CATEGORY_BY_ID[String(id).toLowerCase()] || OTHER_CATEGORY;
  }

  var COLLECTION_POINTS = [
    {
      id: 'cp-erth',
      name: 'ERTH: Electronic Recycling Through Heroes (E-Waste)',
      shortName: 'ERTH Cyberjaya',
      area: 'Cyberjaya',
      serviceType: 'Waste-Management Service',
      hours: 'Mon-Fri, 10.00 - 22.00',
      address: 'Ground Floor, G-3A, Kanvas Retail @ Prima 5, Jalan Teknokrat, 63000 Cyberjaya, Selangor.',
      phone: '014-XXX XXXX',
      accepted: 'Phones, laptops, desktops, monitors, cables, printers',
      x: 48,
      y: 81,
      mapsUrl: 'https://www.google.com/maps/dir/?api=1&destination=ERTH+E-Waste+Recycling+Cyberjaya'
    },
    {
      id: 'cp-volt',
      name: 'Volt Recycle | E-Waste Recycling Kuala Lumpur & Selangor',
      shortName: 'Volt Recycle',
      area: 'KL Gateway Menara SuezCap 2',
      serviceType: 'Waste-Management Service',
      hours: '24 Hours',
      address: 'KL Gateway, Menara SuezCap 2, Jalan Kerinchi, 59200 Kuala Lumpur',
      phone: '010-XXX XXXX',
      accepted: 'Smartphones, tablets, chargers, earbuds, small gadgets',
      x: 43,
      y: 44,
      mapsUrl: 'https://www.google.com/maps/dir/?api=1&destination=KL+Gateway+Menara+SuezCap+2+Kuala+Lumpur'
    },
    {
      id: 'cp-um',
      name: 'UM Zero Waste Campaign Hub',
      shortName: 'UM Zero Waste Hub',
      area: 'Universiti Malaya',
      serviceType: 'Campus E-Waste Drop-off Hub',
      hours: 'Mon-Fri 09.00-17.00',
      address: 'Level 1, Kompleks Perdanasiswa, Universiti Malaya, 50603 Kuala Lumpur',
      phone: '03-7967 3500',
      accepted: 'Student laptops, phones, batteries, cables, small appliances',
      x: 34,
      y: 34,
      mapsUrl: 'https://www.google.com/maps/dir/?api=1&destination=Kompleks+Perdanasiswa+Universiti+Malaya'
    },
    {
      id: 'cp-alam',
      name: 'Alam Avani Sdn Bhd',
      shortName: 'Alam Avani PJ',
      area: 'Petaling Jaya',
      serviceType: 'DOE-Licensed Collection Centre',
      hours: 'Mon-Sat 09.00-18.00',
      address: 'No. 18, Jalan SS 8/2, Sungai Way Free Industrial Zone, 47300 Petaling Jaya, Selangor',
      phone: '03-7877 2410',
      accepted: 'Computers, servers, TVs, air conditioners, refrigerators',
      x: 19,
      y: 48,
      mapsUrl: 'https://www.google.com/maps/dir/?api=1&destination=Sungai+Way+Petaling+Jaya+Selangor'
    },
    {
      id: 'cp-equiflux',
      name: 'Equiflux Tech',
      shortName: 'Equiflux Tech',
      area: 'Bukit Jalil',
      serviceType: 'Authorized Recovery & Drop-off',
      hours: 'Tue-Sun 10.00-19.00',
      address: 'Jalan Jalil Perkasa 13, Aked Esplanad, Bukit Jalil, 57000 Kuala Lumpur',
      phone: '03-8994 6120',
      accepted: 'Laptops, PC parts, monitors, peripherals, home electronics',
      x: 68,
      y: 61,
      mapsUrl: 'https://www.google.com/maps/dir/?api=1&destination=Aked+Esplanad+Bukit+Jalil+Kuala+Lumpur'
    }
  ];

  var SEED_LISTINGS = [
    {
      id: 'lst-dell',
      title: 'DELL 14 inch Laptop',
      category: 'Computer',
      typeLabel: 'Laptop',
      price: 800,
      description:
        'Laptop is in good working condition with minimal scratches. The screen, keyboard and touchpad work perfectly. Battery still holds charge well. Suitable for students, office work and daily use.',
      contactLink: 'https://wa.me/6011XXX_XXXX?s=t',
      image: 'assets/market-dell.jpg',
      createdAt: '2026-12-10'
    },
    {
      id: 'lst-acer',
      title: 'Acer Aspire 5',
      category: 'Computer',
      typeLabel: 'Laptop',
      price: 650,
      description:
        'Laptop is fully functional with some visible scratches and signs of usage. Keyboard and screen are in good condition. Battery still lasts comfortably for lectures and assignments.',
      contactLink: 'https://wa.me/601100000002?text=Hi%2C%20I%27m%20interested%20in%20the%20Acer%20Aspire%205',
      image: 'assets/market-acer.jpg',
      createdAt: '2026-12-11'
    },
    {
      id: 'lst-ibm',
      title: 'IBM ThinkCentre S50',
      category: 'Computer',
      typeLabel: 'Desktop',
      price: 580,
      description:
        'Classic IBM desktop computer in good working condition. Comes with a monitor and keyboard. Shows signs of age on the casing but runs reliably for basic tasks.',
      contactLink: 'https://wa.me/601100000003?text=Hi%2C%20I%27m%20interested%20in%20the%20IBM%20ThinkCentre%20S50',
      image: 'assets/market-ibm.jpg',
      createdAt: '2026-12-09'
    },
    {
      id: 'lst-samsung',
      title: 'Samsung Galaxy S21 FE',
      category: 'Mobile Devices',
      typeLabel: 'Smartphone',
      price: 720,
      description:
        'Unlocked Samsung Galaxy S21 FE (128GB) in very good condition with minimal wear. Bright AMOLED screen, sharp triple camera, and accounts fully signed out after factory reset. Meet-up at UM KK8 or Perdanasiswa.',
      contactLink: 'https://wa.me/601100000004?text=Hi%2C%20I%27m%20interested%20in%20the%20Samsung%20Galaxy%20S21%20FE',
      image: 'assets/market-phone.jpg',
      createdAt: '2026-12-12'
    },
    {
      id: 'lst-sony',
      title: 'Sony WH-1000XM4 Headphones',
      category: 'Accessories',
      typeLabel: 'Headphones',
      price: 450,
      description:
        'Industry-leading noise cancelling headphones with strong battery life and clean ear cushions. Comes with carrying case and USB-C charging cable. Perfect for quiet study sessions at the UM Central Library.',
      contactLink: 'https://wa.me/601100000005?text=Hi%2C%20I%27m%20interested%20in%20the%20Sony%20WH-1000XM4',
      image: 'assets/market-headphones.jpg',
      createdAt: '2026-12-13'
    }
  ];

  var REPORT_CATEGORIES = [
    'Improper E-Waste Disposal',
    'Overflowing Collection Bin',
    'Damaged Drop-off Signage',
    'Hazardous Battery Leak',
    'Other'
  ];

  var SEED_REPORTS = [
    {
      id: 'RPT001',
      category: 'Improper E-Waste Disposal',
      location: 'Kuala Lumpur',
      dateSubmitted: '12/12/2026',
      status: 'Pending',
      name: 'Aina Sofea',
      phone: '012-XXX 4821',
      email: 'aina.sofea@siswa.um.edu.my',
      description:
        'Several discarded desktop monitors and tangled power cables were left beside the general waste bin near the walkway after evening cleaning. Requesting safe scheduled pickup before rain damages the units.',
      imageUrl: ''
    },
    {
      id: 'RPT002',
      category: 'Overflowing Collection Bin',
      location: 'UM KK8 Residential College',
      dateSubmitted: '10/12/2026',
      status: 'Under Review',
      name: 'Daniel Hakim',
      phone: '013-XXX 7194',
      email: 'daniel.hakim@siswa.um.edu.my',
      description:
        'The small e-waste collection bin near the KK8 block entrance is completely full with old chargers, keyboards, and battery packs. End-of-semester move-out has increased drop-offs this week.',
      imageUrl: ''
    },
    {
      id: 'RPT003',
      category: 'Damaged Drop-off Signage',
      location: 'Dewan Tunku Canselor, UM',
      dateSubmitted: '05/12/2026',
      status: 'Resolved',
      name: 'Nurul Izzah',
      phone: '017-XXX 2058',
      email: 'nurul.izzah@siswa.um.edu.my',
      description:
        'Directional signage pointing visitors to the temporary e-waste collection booth outside Dewan Tunku Canselor had peeled off during heavy rain. Replacement weatherproof signage has since been installed.',
      imageUrl: ''
    }
  ];

  var INFO_CATEGORIES = [
    {
      id: 'basics',
      title: 'E-Waste Basics',
      subtitle: 'Understanding electronic waste.',
      icon: 'book',
      image: 'assets/info-basics-1.jpg',
      description:
        'Learn the fundamentals of electronic waste and understand why responsible management matters.'
    },
    {
      id: 'recycling-guide',
      title: 'Recycling Guide',
      subtitle: 'Learn proper disposal methods.',
      icon: 'recycle',
      image: 'assets/info-recycle-1.jpg',
      description:
        'Learn how to dispose of and recycle electronic devices properly.'
    },
    {
      id: 'news',
      title: 'Latest News',
      subtitle: 'Updates and developments.',
      icon: 'news',
      image: 'assets/info-news-1.jpg',
      description:
        'Stay informed about e-waste developments, initiatives and campaigns.'
    },
    {
      id: 'tips',
      title: 'Tips and Awareness',
      subtitle: 'Simple ways to reduce e-waste.',
      icon: 'bulb',
      image: 'assets/info-tips-1.jpg',
      description:
        'Simple everyday practices to reduce electronic waste.'
    }
  ];

  var ARTICLES = [
    /* --- E-Waste Basics (3) --- */
    {
      id: 'what-is-ewaste',
      categoryId: 'basics',
      title: 'What is e-waste?',
      summary:
        'In Malaysia, E-waste is categorized as Scheduled Wastes under the Code SW110, First Schedule, Environmental Quality (Scheduled Wastes) Regulations 2005.',
      image: 'assets/info-basics-1.jpg',
      readTime: '4 min read',
      publishedDate: '02/12/2026',
      body: [
        'Electronic waste—or e-waste—refers to any broken, outdated, or unwanted electrical and electronic equipment (EEE) that runs on electricity or batteries. That covers everyday student essentials like laptops, smartphones, chargers, earbuds, and desk lamps, as well as larger household appliances such as refrigerators and washing machines.',
        'In Malaysia, e-waste is legally classified as a scheduled waste under Code SW110 of the Environmental Quality (Scheduled Wastes) Regulations 2005, overseen by the Department of Environment (DOE). Because these devices contain hazardous materials alongside valuable recoverable metals, they require licensed collection and recovery rather than standard landfill disposal.',
        'Many discarded gadgets still hold reusable gold, silver, copper, and rare-earth elements. At the same time, careless dumping releases toxic substances like lead, mercury, and cadmium that threaten human health and water sources. Understanding what e-waste is marks the first step toward keeping Universiti Malaya clean and sustainable.'
      ]
    },
    {
      id: 'types-of-ewaste',
      categoryId: 'basics',
      title: 'Types of e-waste',
      summary:
        'Technology is advancing rapidly, and every new device leaves hundreds of old ones behind. However, the e-waste problem is not all about cell phones and laptops. ICT equipment is only a small percentage of the world\'s e-waste. What else is e-waste?',
      image: 'assets/info-basics-2.jpg',
      readTime: '3 min read',
      publishedDate: '04/12/2026',
      body: [
        'E-waste spans a wide range of items that differ in size, composition, and recycling requirements. Grouping electronics into clear categories helps collection centres route each item to the right treatment process.',
        'Common student and campus categories include Mobile Devices (smartphones, tablets, smartwatches), Computers (laptops, desktops, monitors, keyboards), and Electronic Accessories (charging cables, adapters, earphones, power banks, and external drives). These smaller items are the easiest to overlook—and the most likely to accumulate forgotten in drawers.',
        'Larger items fall under Home Electronics and Temperature-Exchange Equipment, including mini-fridges, microwaves, fans, rice cookers, and air conditioners. Fluorescent lamps, batteries, and printed circuit boards require extra care because they contain concentrated hazardous substances that must never be crushed or mixed with ordinary recyclables.'
      ]
    },
    {
      id: 'environmental-impact-of-ewaste',
      categoryId: 'basics',
      title: 'Environmental impact of e-waste',
      summary:
        'E-waste includes all your favourite gadgets. However useful they are while functioning, towards the end of their "useful" life, they are threatening majorly because of the danger they pose on the environment!',
      image: 'assets/info-basics-3.jpg',
      readTime: '4 min read',
      publishedDate: '06/12/2026',
      body: [
        'When electronics end up in open landfills or informal burn piles, rain and heat gradually break down protective casings. Heavy metals such as lead, mercury, and chromium leach into surrounding soil and groundwater, entering local rivers and eventually reaching food and drinking water supplies.',
        'Informal backyard dismantling poses an even sharper danger. Burning insulated wires to retrieve copper releases toxic dioxins and fine particulate smoke into the air, harming nearby communities and sanitation workers.',
        'Proper recycling reverses much of that harm. Recovering copper, aluminium, and precious metals from old devices requires dramatically less energy than mining virgin ore from the earth—cutting greenhouse gas emissions while conserving finite natural resources for future generations.'
      ]
    },

    /* --- Recycling Guide (3) --- */
    {
      id: 'how-to-dispose-properly',
      categoryId: 'recycling-guide',
      title: 'How to dispose of e-waste properly',
      summary:
        'E-waste comprises a wide range of electronic products that have reached the end of their life cycle. These products can contain hazardous substances which can pose health risks to both humans and wildlife.',
      image: 'assets/info-recycle-1.jpg',
      readTime: '4 min read',
      publishedDate: '03/12/2026',
      body: [
        'Responsible e-waste disposal starts before you ever visit a collection point. For phones, tablets, and laptops, always back up important files first, sign out of cloud and email accounts, and complete a full factory reset so your personal data cannot be recovered.',
        'Next, remove external accessories such as SIM cards, microSD cards, cables, and protective cases. Inspect rechargeable batteries carefully: if a battery looks swollen, corroded, or unusually warm, never squeeze or puncture it—place it in a separate non-flammable container and inform the drop-off staff upon arrival.',
        'Finally, choose between dropping items off at a UM campus hub or DOE-licensed collector, or scheduling a certified pick-up for bulky appliances. Use the interactive UM E-WISE Guide anytime to walk through preparation steps tailored to your exact device.'
      ]
    },
    {
      id: 'where-to-recycle-ewaste',
      categoryId: 'recycling-guide',
      title: 'Where can you recycle e-waste?',
      summary:
        'If you\'re passionate and serious about recycling household waste, read on to learn more about e-waste management, and where and how to dispose of electronic and electrical items in Malaysia.',
      image: 'assets/info-recycle-2.jpg',
      readTime: '3 min read',
      publishedDate: '05/12/2026',
      body: [
        'Living or studying in the Klang Valley makes proper e-waste drop-off more convenient than ever. On campus, the UM Zero Waste Campaign Hub at Kompleks Perdanasiswa collects small gadgets, cables, and student laptops during weekday office hours.',
        'Outside campus, 24-hour smart kiosks such as Volt Recycle at KL Gateway Menara SuezCap 2 let you drop off phones, tablets, and chargers at any time of day. Scheduled services like ERTH (E-Waste Recycling Through Heroes) in Cyberjaya also accept working and broken electronics and offer doorstep pick-up options.',
        'Always verify that a collector is DOE-registered or partnered with an official recycling initiative before handing over bulk equipment. Licensed facilities ensure safe dismantling and prevent discarded devices from leaking back into illegal dumping sites.'
      ]
    },
    {
      id: 'what-items-can-be-recycled',
      categoryId: 'recycling-guide',
      title: 'What items can be recycled?',
      summary:
        'Find out which electronic devices and components are accepted at e-waste recycling facilities.',
      image: 'assets/info-recycle-3.jpg',
      readTime: '3 min read',
      publishedDate: '07/12/2026',
      body: [
        'Most items powered by a plug or battery qualify for e-waste recycling. Accepted everyday devices include smartphones, feature phones, laptops, desktop towers, LCD monitors, routers, printers, keyboards, computer mice, charging cables, power adapters, and earbuds.',
        'Household appliances such as electric kettles, irons, rice cookers, standing fans, microwaves, washing machines, and refrigerators are also recyclable through licensed collection hubs—though larger units may require pre-arranged transport.',
        'Certain fragile items need extra attention: fluorescent tubes, CRT monitors, refrigerant-containing units, and swollen or leaking lithium-ion batteries must be flagged as hazardous so trained technicians can neutralise them safely without risking breakage or fires.'
      ]
    },

    /* --- Latest News (3) --- */
    {
      id: 'ewaste-awareness-campaign-malaysia',
      categoryId: 'news',
      title: 'E-waste awareness campaign in Malaysia',
      summary:
        'Programs in the form of awareness campaigns are very important in ensuring that electrical and electronic waste or known as "e-waste" can be managed properly. According to data, Malaysians produce approximately 365,000 tons of e-waste every year.',
      image: 'assets/info-news-1.jpg',
      readTime: '4 min read',
      publishedDate: '08/12/2026',
      body: [
        'Malaysia generates an estimated 365,000 tons of electronic waste every year—equivalent to hundreds of thousands of discarded phones, computers, and appliances—yet only a fraction enters formal recycling streams. Rapid upgrade cycles and low awareness of drop-off options remain two of the biggest hurdles.',
        'Nationwide campaigns led by the Department of Environment (DOE), municipal councils, and university sustainability teams are bridging that gap through campus collection drives, neighbourhood drop-off weekends, and digital directories that make locating licensed recyclers effortless.',
        'At Universiti Malaya, initiatives such as the Zero Waste Campaign encourage students to treat semester move-outs as an opportunity to repair, resell, or responsibly recycle rather than abandoning cables and small appliances near hostel refuse rooms.'
      ]
    },
    {
      id: 'malaysia-efforts-ewaste-management',
      categoryId: 'news',
      title: "Malaysia's efforts towards better e-waste management",
      summary:
        'Learn about national efforts, environmental policies and initiatives to improve electronic waste management.',
      image: 'assets/info-news-2.jpg',
      readTime: '4 min read',
      publishedDate: '09/12/2026',
      body: [
        'Over the past decade, Malaysia has expanded its network of licensed e-waste recovery facilities and household collection centres across major cities and university corridors. Public-private partnerships now bring drop-off bins directly into shopping malls, residential lobbies, and campuses.',
        'Regulators have also tightened oversight against illegal e-waste imports and unlicensed backyard dismantling, protecting both workers and local river basins from toxic runoff. At the same time, policy discussions around Extended Producer Responsibility (EPR) aim to involve manufacturers more directly in take-back and recycling costs.',
        'Together with public education portals like MyEWaste and student-built tools such as UM E-WISE, these efforts are gradually shifting Malaysia from a throwaway electronics model toward a safer circular economy.'
      ]
    },
    {
      id: 'future-ewaste-recycling-tech',
      categoryId: 'news',
      title: 'The future of e-waste recycling technology',
      summary:
        'Discover new technologies and developments that are improving electronic waste recovery and recycling.',
      image: 'assets/info-news-3.jpg',
      readTime: '3 min read',
      publishedDate: '11/12/2026',
      body: [
        'Next-generation recycling plants are replacing slow, manual dismantling with computer-vision sensors and robotic sorting arms. These systems identify device models, separate circuit boards, and extract valuable components far more accurately and safely than older mechanical shredders.',
        'Meanwhile, greener chemical methods such as hydrometallurgy and bioleaching are emerging as cleaner alternatives to high-temperature smelting, recovering copper, gold, lithium, and cobalt with lower carbon emissions and fewer toxic fumes.',
        'Just as important is upstream innovation: modular laptops, standardised USB-C chargers, and right-to-repair policies make future electronics simpler to upgrade, fix, and keep in service long before they ever reach a recycling facility.'
      ]
    },

    /* --- Tips and Awareness (3) --- */
    {
      id: 'how-to-reduce-ewaste',
      categoryId: 'tips',
      title: 'How to reduce electronic waste',
      summary:
        'Reducing electronic waste begins with mindful, responsible choices. Take a moment today to review the devices in your home and choose one action you can implement.',
      image: 'assets/info-tips-1.jpg',
      readTime: '3 min read',
      publishedDate: '01/12/2026',
      body: [
        'The greenest piece of electronics is the one you already own. Following the waste hierarchy—reduce, reuse, repair, and only then recycle—dramatically shrinks your personal e-waste footprint during university life and beyond.',
        'Before buying new peripherals, check if you can borrow equipment from faculty labs, share printers with housemates, or choose a dependable refurbished laptop instead of a brand-new model. Standardising around universal USB-C cables also stops drawers from filling with incompatible chargers.',
        'When a gadget genuinely no longer fits your needs while still working well, pass it on via the UM E-WISE Marketplace or campus student groups so another student can put it to good use.'
      ]
    },
    {
      id: 'tips-extend-device-lifespan',
      categoryId: 'tips',
      title: 'Tips to extend the lifespan of your devices',
      summary:
        'Learn simple maintenance habits that can help keep your electronic devices working for longer.',
      image: 'assets/info-tips-2.jpg',
      readTime: '4 min read',
      publishedDate: '07/12/2026',
      body: [
        'Battery health is the most common reason students replace functional gadgets early. Avoid leaving laptops plugged in at 100% under heavy heat, keep everyday phone charge roughly between 20% and 80% when convenient, and always use certified chargers that match your device wattage.',
        'Physical protection pays off fast: a sturdy laptop sleeve, tempered glass screen protector, and dust-free desk reduce accidental drops and overheating. Gently brushing dust from laptop vents every few months keeps fans quieter and extends processor life.',
        'Finally, install security updates regularly, clear unused apps and oversized temporary files, and consider simple upgrades like adding RAM or swapping an ageing battery—often costing a fraction of a brand-new machine.'
      ]
    },
    {
      id: 'think-before-you-throw',
      categoryId: 'tips',
      title: 'Think before you throw: Responsible Electronic Consumption',
      summary:
        'Understand how choosing durable products, buying refurbished devices and donating usable electronics can reduce e-waste.',
      image: 'assets/info-tips-3.jpg',
      readTime: '3 min read',
      publishedDate: '12/12/2026',
      body: [
        'Marketing cycles push us to upgrade phones, earbuds, and smart gadgets every year, even when minor tweaks would keep our current tools performing brilliantly. Pausing for 48 hours before a tech purchase helps separate real needs from impulse upgrades.',
        'Before throwing any device away, ask three questions: Can it be repaired cheaply? Could another student reuse it through resale or donation? If it truly is end-of-life, how do I prepare and drop it off safely? Nine times out of ten, a cleaner option beats the bin.',
        'Small, consistent decisions across thousands of Universiti Malaya students add up to tonnes of avoided landfill waste—proving that small devices really do have big environmental impacts.'
      ]
    }
  ];

  var MINIGAME_ITEMS = [
    {
      id: 'mg-laptop',
      name: 'Working Laptop',
      hint: '2 years old, screen intact, holds a 4-hour charge.',
      correctBin: 'resell',
      explanation: 'Still works great! Reset it and list it on the Marketplace so another student can reuse it.',
      image: 'assets/market-dell.jpg'
    },
    {
      id: 'mg-swollen-battery',
      name: 'Swollen Phone Battery',
      hint: 'Puffy casing, removed from an older smartphone.',
      correctBin: 'hazard',
      explanation: 'Swollen lithium-ion batteries are a fire risk and need isolated hazardous handling at a licensed facility.',
      image: 'assets/cat-mobile.jpg'
    },
    {
      id: 'mg-usb-cables',
      name: 'Broken USB Cables',
      hint: 'Frayed connectors that no longer charge any device.',
      correctBin: 'recycle',
      explanation: 'Unusable cables contain recoverable copper—bundle them neatly and drop them in an e-waste recycle bin.',
      image: 'assets/guide-accessories.jpg'
    },
    {
      id: 'mg-cracked-fridge',
      name: 'Old Cracked CRT / Mini Fridge',
      hint: 'Bulky damaged unit with leaded glass or cooling coils.',
      correctBin: 'hazard',
      explanation: 'CRT monitors and damaged fridges contain toxic lead or refrigerants requiring specialist hazardous recovery.',
      image: 'assets/guide-fridge.jpg'
    },
    {
      id: 'mg-charger',
      name: 'Spare Samsung Charger',
      hint: 'Original fast charger in clean working condition.',
      correctBin: 'resell',
      explanation: 'Functional chargers are always in demand—resell, share, or donate instead of letting it turn into waste.',
      image: 'assets/cat-accessories.jpg'
    },
    {
      id: 'mg-ipad',
      name: 'Unused iPad in Good Condition',
      hint: 'Clean display, signs out cleanly, just no longer used.',
      correctBin: 'resell',
      explanation: 'Reuse beats recycling! Back up, factory reset, and pass it on to a new owner.',
      image: 'assets/market-phone.jpg'
    },
    {
      id: 'mg-powerbank',
      name: 'Leaking Power Bank',
      hint: 'Chemical residue around the seam and odd smell.',
      correctBin: 'hazard',
      explanation: 'Leaking batteries release corrosive chemicals and must be handled strictly as hazardous e-waste.',
      image: 'assets/info-recycle-1.jpg'
    },
    {
      id: 'mg-mouse',
      name: 'Dead Wired Mouse',
      hint: 'Sensor failed permanently, plastic shell still intact.',
      correctBin: 'recycle',
      explanation: 'Dead peripherals carry small circuit boards and wiring—perfect for campus e-waste recycling drop-off.',
      image: 'assets/cat-computer.jpg'
    }
  ];

  window.EWISE.data = {
    CATEGORIES: CATEGORIES,
    OTHER_CATEGORY: OTHER_CATEGORY,
    CATEGORY_BY_ID: CATEGORY_BY_ID,
    getCategory: getCategory,
    COLLECTION_POINTS: COLLECTION_POINTS,
    SEED_LISTINGS: SEED_LISTINGS,
    REPORT_CATEGORIES: REPORT_CATEGORIES,
    SEED_REPORTS: SEED_REPORTS,
    INFO_CATEGORIES: INFO_CATEGORIES,
    ARTICLES: ARTICLES,
    MINIGAME_ITEMS: MINIGAME_ITEMS
  };
})();
