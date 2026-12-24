import type { DemoClan } from './types';

export const sports: DemoClan[] = [
  {
    slug: 'football-scouts', name: 'Naija Grassroots Football', access: 'premium', isPrivate: true, members: 4128, createdOn: '2026-07-30', fee: [1000, 'Kit & pitch fund'],
    description: 'Coaches and scouts finding young talent on sandy pitches and school fields. Fixtures, trials and proper boots for the ones without.',
    rule: 'Players under 18 only with a parent in the chat.',
    people: [
      ['coach_segun', 'Segun Alabi', 'Fourteen boys shared nine pairs of boots last season. This season everybody has their own. Thank you, all of you.'],
      ['scout_uche', 'Uche Ibe', 'Watch the player who runs back after losing the ball. Skill you can teach. That, you cannot.'],
    ],
  },
  {
    slug: 'ngong-runners', name: 'Ngong Road Runners', access: 'free', isPrivate: true, members: 2360, createdOn: '2026-10-09',
    description: 'Easy runs on Tuesday, hills on Thursday and long runs on Saturday, with chai afterwards. All paces, nobody left behind.',
    rule: 'We finish together. Wait for the last runner.',
    people: [
      ['runs_with_joan', 'Joan Chelimo', 'Slow run today. Truly slow. A man with a wheelbarrow overtook me and wished me well.'],
      ['pace_martin', 'Martin Kamande', 'First 10K done in 71 minutes. Six months ago I could not run to the gate. Next stop: 21.'],
    ],
  },
  {
    slug: 'harambee-fans', name: 'Harambee Terrace', access: 'free', members: 8450, createdOn: '2026-09-02',
    description: 'Home of supporters who sing for the full ninety minutes. Match-day meetups, travel plans and arguments about the line-up.',
    rule: 'Tease the team, never the person.',
    people: [
      ['terrace_queen', 'Diana Anyango', 'Lost my voice in the 60th minute and my shoe in the 88th. Worth it.'],
      ['shabiki_kim', 'Kimani Waweru', 'Who is bringing the drum on Saturday? Last time we had three trumpets and no drum. It sounded like traffic.'],
    ],
  },
  {
    slug: 'campus-hoops', name: 'Campus Hoops League', access: 'free', isPrivate: true, members: 1674, createdOn: '2026-12-09',
    description: 'University basketball teams, results and pick-up games. Men’s and women’s leagues, and a court near you most evenings.',
    rule: 'Captains post the scores, both teams confirm.',
    people: [
      ['hoops_brenda', 'Brenda Akoth', 'Down by nine with four minutes left. Won by two. My knees are finished but my heart is full.', 'photo'],
      ['big_mwas', 'Allan Mwaura', 'Pick-up game at 5pm. We have nine players. NINE. Somebody please come and stand under the basket.'],
    ],
  },
  {
    slug: 'elite-coaches', name: 'Elite Coaches Network', access: 'exclusive', members: 538, createdOn: '2026-02-03', fee: [3500, 'Coaching clinics'], adult: true, strikes: 2,
    description: 'Licensed coaches from athletics, football and rugby on training loads, recovery and guiding young athletes with care.',
    rule: 'Clean sport only. No exceptions.',
    people: [
      ['coach_rono', 'David Rono', 'The hardest session I coach is the rest day. Champions hate it. Champions also need it.'],
      ['coach_blessing', 'Blessing Etim', 'I ask every athlete about school before I ask about splits. One day the running stops. The person continues.'],
    ],
  },
  {
    slug: 'boxing-gym', name: 'Mathare Boxing Gym', access: 'free', members: 1985, createdOn: '2026-05-06',
    description: 'A neighbourhood gym with big dreams. Free sessions for girls and boys, fight nights and homework club before gloves go on.',
    rule: 'Homework first, then gloves.',
    people: [
      ['champ_wanza', 'Lilian Wanza', 'Six girls came to the first session. Today we were thirty-one. We need more gloves and a bigger mirror.'],
      ['corner_man_oti', 'George Otieno', 'Jab, jab, breathe. Works in the ring. Works with your landlord too.'],
    ],
  },
];

export const agriculture: DemoClan[] = [
  {
    slug: 'agri-exporters', name: 'Agro Export Desk Naija', access: 'premium', isPrivate: true, members: 1846, createdOn: '2026-11-25', fee: [2500, 'Market reports'],
    description: 'Exporters of sesame, ginger, cashew and hibiscus sharing buyer requirements, paperwork checklists and weekly market reports.',
    rule: 'Name the grade and the quantity in every offer.',
    people: [
      ['ginger_hauwa', 'Hauwa Danladi', 'Shipment cleared with zero queries. The difference was moisture readings on every bag, written down and signed.'],
      ['cashew_sola', 'Olusola Akande', 'First-time exporters: get your certificate before you look for a buyer. Not after. I learned the expensive way.'],
    ],
  },
  {
    slug: 'kuku-farmers', name: 'Kuku Farmers Kenya', access: 'free', isPrivate: true, members: 6742, createdOn: '2026-03-04',
    description: 'Kienyeji, layers and broilers. Vaccination calendars, feed recipes and early warnings when disease is reported nearby.',
    rule: 'Sick birds: isolate first, post second, call a vet always.',
    people: [
      ['mama_kuku', 'Rose Nafula', 'From 20 chicks to 400 layers in three years. The only shortcut was no shortcut. Ask me anything about brooding.'],
      ['kuku_kelvin', 'Kelvin Mbugua', 'Day-old chicks arrived at 5am and my whole house is now a brooder. My wife has started giving them names.'],
    ],
  },
  {
    slug: 'soko-prices', name: 'Soko Prices Daily', access: 'free', members: 9380, createdOn: '2026-01-13',
    description: 'Today’s farm-gate and market prices for tomatoes, onions, potatoes and greens, posted by farmers and traders on the ground.',
    rule: 'Post the market, the date and the unit with each price.',
    people: [
      ['soko_janet', 'Janet Kerubo', 'Onions moved at Wakulima this morning before sunrise. If you are harvesting, sort by size first. Mixed bags are getting the lowest price.', 'photo'],
      ['trader_hassan', 'Hassan Guyo', 'Potatoes from Nyandarua are coming in heavy. If yours can wait in the store two weeks, let them wait.'],
    ],
  },
  {
    slug: 'young-farmers', name: 'Shamba Rookies', access: 'free', isPrivate: true, members: 3215, createdOn: '2026-08-18',
    description: 'Young people starting out on a quarter acre or less. Kitchen gardens, sack farming and seasoned farmers who answer patiently.',
    rule: 'No question is silly. Answer the way you wish you were taught.',
    people: [
      ['shamba_liz', 'Lizbeth Katumbi', 'Left my office job six months ago. Sold my first 80 kilos of capsicum today. My hands are ruined and I have never been happier.'],
    ],
  },
  {
    slug: 'coffee-growers', name: 'Highland Coffee Estates', access: 'exclusive', members: 429, createdOn: '2025-12-02', fee: [4000, 'Cupping sessions'], adult: true, strikes: 2,
    description: 'Estate owners and factory managers from Kenya, Ethiopia, Rwanda and Uganda on quality, cupping and selling direct.',
    rule: 'Estate owners and factory managers only.',
    people: [
      ['coffee_tesfaye', 'Tesfaye Bekele', 'We slowed drying by three days and the cup changed completely. Patience tastes like peach, apparently.'],
      ['kahawa_nyokabi', 'Margaret Nyokabi', 'Third generation on this farm. My grandmother never drank the coffee she grew. We now start every meeting with a cup for her.'],
    ],
  },
  {
    slug: 'dairy-digest', name: 'Dairy Digest', access: 'free', members: 4056, createdOn: '2026-06-10',
    description: 'Small-scale dairy farmers on feed, calving, milk hygiene and cooperatives. Vets answer questions every Wednesday.',
    rule: 'Dosage questions go to the vet, not the comments.',
    people: [
      ['dairy_korir', 'Benjamin Korir', 'She went from 9 to 14 litres. We changed only two things: clean water all day, and she stopped walking to find it.'],
      ['vet_salome', 'Salome Naliaka', 'Wednesday clinic is open. Send me the age, the feed and a clear photo. Not a video of your cow running away, please.'],
    ],
  },
];

export const tech: DemoClan[] = [
  {
    slug: 'backend-guild', name: 'Yaba Backend Guild', access: 'premium', isPrivate: true, members: 3542, createdOn: '2026-08-04', fee: [2000, 'Guild pass'],
    description: 'Backend engineers in and around Lagos on APIs, databases and staying calm during incidents. Code review pairs every week.',
    rule: 'No blame in post-mortems.',
    people: [
      ['dev_tunde', 'Tunde Ogunbanjo', 'The bug was a time zone. It is always a time zone. When it is not a time zone, it is a cache.', 'photo'],
      ['queries_by_ese', 'Ese Omoregie', 'Added one index and a report went from 40 seconds to 200 milliseconds. My manager thinks I am a magician. Do not tell him.'],
    ],
  },
  {
    slug: 'women-in-tech', name: 'She Codes Nairobi', access: 'free', isPrivate: true, members: 5108, createdOn: '2026-10-16',
    description: 'Women learning, building and leading in tech. Study circles, interview practice, salary talk and mentors who reply.',
    rule: 'Recruiters must post the salary range.',
    people: [
      ['codes_by_wambo', 'Wambui Githinji', 'Said my salary number first, out loud, without apologising. They said yes. Practise with a friend, it works.', 'photo'],
      ['cynthia_ships', 'Cynthia Moraa', 'Returning to work after two years at home with my son. Pushed my first commit today while he slept on my shoulder.'],
    ],
  },
  {
    slug: 'startup-stories', name: 'Silicon Savannah Stories', access: 'free', members: 6290, createdOn: '2026-12-14',
    description: 'Founders and first employees telling the real story: the wins, the payroll scares and what they would do differently.',
    rule: 'No pitching. Tell us what happened.',
    people: [
      ['founder_njoro', 'Paul Njoroge', 'We shut down after four years. Paid everyone, returned what was left and slept for a week. I am proud of how we ended.'],
      ['ops_makena', 'Makena Mutwiri', 'Employee number three here. Nobody tells you that you will also be the plumber, the DJ and the one who knows the Wi-Fi password.'],
    ],
  },
  {
    slug: 'campus-coders', name: 'Campus Coders EA', access: 'free', isPrivate: true, members: 2876, createdOn: '2026-05-20',
    description: 'Student developers from Nairobi, Kampala, Kigali and Dar es Salaam building projects together, one weekend at a time.',
    rule: 'Finish something small before you start something big.',
    people: [
      ['hacks_by_aine', 'Ainembabazi Joan', 'Our timetable app has 300 users and one server, which is my old laptop under my bed. Please nobody trip over the cable.'],
      ['eric_compiles', 'Eric Habimana', 'Hackathon teammates wanted: one designer and one person who can say no to extra features.'],
    ],
  },
  {
    slug: 'cto-circle', name: 'CTO Circle Africa', access: 'exclusive', members: 398, createdOn: '2026-02-12', fee: [5000, 'Circle membership'], adult: true, strikes: 2,
    description: 'Technology leaders on hiring, architecture, security and saying "not yet" to the board. Small groups, closed doors.',
    rule: 'CTOs and heads of engineering only.',
    people: [
      ['cto_babajide', 'Babajide Oni', 'Moved back from nine microservices to two. Deploys are boring again. Boring is the goal.'],
      ['cto_selam', 'Selam Haile', 'I now ask candidates to explain something they love to me as if I am ten. Best interview change we have made.'],
    ],
  },
  {
    slug: 'product-designers', name: 'Pixels & Kitenge', access: 'free', members: 3560, createdOn: '2026-04-02',
    description: 'Product and interface designers sharing work in progress, usability notes and colour inspiration from everyday Africa.',
    rule: 'Say what kind of feedback you want.',
    people: [
      ['ux_by_leila', 'Leila Abdullahi', 'Tested our app with my aunt in Garissa. She ignored every icon and read every word. Label your icons.'],
    ],
  },
];

export const fmcg: DemoClan[] = [
  {
    slug: 'brand-builders', name: 'Lagos Brand Managers', access: 'premium', isPrivate: true, members: 1734, createdOn: '2026-10-22', fee: [2500, 'Insight reports'],
    description: 'Brand and trade marketers for the things we buy every day. Shelf photos, launch lessons and quarterly shopper insight.',
    rule: 'Launch plans stay in the Clan.',
    people: [
      ['brand_titi', 'Titilayo Bankole', 'Our "small" sachet outsells the big pack eight to one. The customer told us her budget. We finally listened.'],
    ],
  },
  {
    slug: 'duka-owners', name: 'Duka Owners Kenya', access: 'free', isPrivate: true, members: 8145, createdOn: '2026-09-18',
    description: 'For the shop at the corner that everybody depends on. Stock lists, supplier prices and how to say no to "I will pay tomorrow".',
    rule: 'Verify a supplier before you recommend them.',
    people: [
      ['duka_la_mama', 'Tabitha Nduta', 'Started with bread, milk and airtime in 2019. Today I hired my second employee. She is better at maths than me.'],
    ],
  },
  {
    slug: 'distributors', name: 'Last Mile Distributors', access: 'free', members: 3022, createdOn: '2026-06-29',
    description: 'Distributors, riders and warehouse teams getting stock from depot to doorstep across East Africa.',
    rule: 'Report road closures as soon as you see them.',
    people: [
      ['route_kassim', 'Kassim Mwalimu', 'Road past Voi is slow today, leave an extra hour. The mandazi at the usual stop is still excellent.'],
      ['depot_sharon', 'Sharon Wavinya', 'We repacked the vans so that the last delivery goes in first. Obvious, I know. It took us four years to do it.'],
    ],
  },
  {
    slug: 'campus-reps', name: 'Campus Brand Reps', access: 'free', isPrivate: true, members: 1268, createdOn: '2026-12-01',
    description: 'Student ambassadors for everyday brands. Activation ideas, payment reviews and how to sample 500 people before lunch.',
    rule: 'Paid gigs only. Exposure is not payment.',
    people: [
      ['rep_vanessa', 'Vanessa Adhiambo', '500 yoghurt samples gone in 40 minutes. The secret is to stand next to the library, not the cafeteria.'],
    ],
  },
  {
    slug: 'category-managers', name: 'Retail Category Leaders', access: 'exclusive', members: 347, createdOn: '2026-01-31', fee: [4500, 'Leaders’ breakfast'], adult: true, strikes: 2,
    description: 'Senior buyers and category managers from supermarkets across the continent on ranging, waste and fair supplier terms.',
    rule: 'Never discuss future prices between competitors.',
    people: [
      ['buyer_chanda', 'Chanda Mwila', 'We cut 20% of our juice range and sales went up. Too much choice is just a wall of colours.'],
      ['buyer_lindiwe', 'Lindiwe Dube', 'We now pay our smallest suppliers within seven days. Fewer empty shelves within a quarter, I promise you.'],
    ],
  },
  {
    slug: 'mama-mboga', name: 'Mama Mboga Network', access: 'free', members: 7390, createdOn: '2026-03-23',
    description: 'Fresh produce sellers planning market runs together, sharing transport and keeping greens looking good until evening.',
    rule: 'Share transport costs fairly and on the day.',
    people: [
      ['mboga_ciku', 'Ciku Wairimu', 'Three of us now share one pickup from Marikiti at 4am. Transport cost is down to a third, and the gossip is excellent.'],
    ],
  },
];

export const hospitality: DemoClan[] = [
  {
    slug: 'travel-agents', name: 'Jollof & Jetlag', access: 'premium', isPrivate: true, members: 2895, createdOn: '2026-12-07', fee: [1500, 'Fare alerts'],
    description: 'Travellers and agents with fare alerts, visa experiences and city guides written by people who have actually been.',
    rule: 'Visa advice: say when and where you applied.',
    people: [
      ['jetlag_kemi', 'Oluwakemi Dada', 'Lagos to Nairobi for a wedding, stayed three weeks. If you know, you know.', 'photo'],
    ],
  },
  {
    slug: 'hotel-front-desk', name: 'Front Desk Diaries', access: 'free', isPrivate: true, members: 1968, createdOn: '2026-07-14',
    description: 'Hotel staff from reception to housekeeping. Service recovery ideas, job openings and the requests you will not believe.',
    rule: 'No guest names, room numbers or photos.',
    people: [
      ['frontdesk_nelly', 'Nelly Kwamboka', 'Guest asked for a room "with less Wednesday". I gave her a sea view and a cup of tea. Five stars.'],
    ],
  },
  {
    slug: 'weekend-getaways', name: 'Weekend Out of Nairobi', access: 'free', members: 8872, createdOn: '2026-11-05',
    description: 'Day trips and two-night escapes with real budgets. Hikes, lakes, small lodges and whether a small car will make it.',
    rule: 'Include your total cost. Carry your litter home.',
    people: [
      ['weekend_wendy', 'Wendy Mwikali', 'Up before sunrise, mist on the hills, one flask of tea between four people. Best weekend of the year and we were home by Sunday lunch.', 'photo'],
    ],
  },
  {
    slug: 'student-travel', name: 'Backpack on a Budget', access: 'free', isPrivate: true, members: 2430, createdOn: '2026-04-21',
    description: 'Students and young travellers crossing borders by bus. Hostels, ferry times, safe routes and travel buddies.',
    rule: 'Meet travel buddies in a public place first.',
    people: [
      ['bus_to_dar', 'Rehema Mushi', 'Dar to Kigali by bus. 30 hours, two friends made and one chicken who travelled more comfortably than I did.'],
    ],
  },
  {
    slug: 'safari-operators', name: 'Safari Operators Guild', access: 'exclusive', members: 583, createdOn: '2025-10-07', fee: [4000, 'Guild membership'], adult: true, strikes: 2,
    description: 'Licensed operators and senior guides on conservation, guest safety and running fair businesses with local communities.',
    rule: 'Never share live locations of rhinos or elephants.',
    people: [
      ['guide_lekuton', 'Simon Lekuton', 'Guest wanted the Big Five by lunch. I showed him a dung beetle for twenty minutes. He says it was the best part of the trip.'],
      ['operator_neema', 'Neema Mollel', 'We hired four guides from the villages next to the park this season. Our guests ask for them by name.'],
    ],
  },
  {
    slug: 'truckers-ea', name: 'Northern Corridor Truckers', access: 'free', members: 5210, createdOn: '2026-02-26',
    description: 'Long-distance drivers between Mombasa, Kampala, Kigali and Juba. Border queues, safe parking and company on the night shift.',
    rule: 'Rest is part of the job. Don’t type while driving.',
    people: [
      ['trucker_baraka', 'Baraka Nyongesa', 'Malaba queue is moving well this morning. Get your papers ready before the weighbridge. Safe journey, everyone.', 'photo'],
      ['trucker_judy', 'Judy Wanjala', 'Nine years driving. They still look for "the driver" when I step out of the cab. I wave.'],
    ],
  },
];

export const food: DemoClan[] = [
  {
    slug: 'cake-artists', name: 'Lagos Cake Artists', access: 'premium', isPrivate: true, members: 3156, createdOn: '2026-09-26', fee: [1500, 'Masterclass library'],
    description: 'Celebration cake makers on sugar flowers, stable tiers, pricing your time and delivering in Third Mainland traffic.',
    rule: 'Credit the original designer when you recreate a cake.',
    people: [
      ['cakes_by_bola', 'Bolanle Ajose', 'Five tiers, two hours of traffic, 34 degrees outside. It arrived standing. I did not.'],
      ['sugar_by_chi', 'Chiamaka Orji', 'Charge for your time. The flour is the cheapest thing in that cake.'],
    ],
  },
  {
    slug: 'home-cooks', name: 'Sunday Pilau Club', access: 'free', isPrivate: true, members: 5492, createdOn: '2026-06-14',
    description: 'Home cooks trading family recipes from the Coast to the Lake. We all cook the same dish on Sunday and compare plates.',
    rule: 'Write the recipe. "A little bit of this" is not a measure.',
    people: [
      ['pilau_by_mwana', 'Mwanaisha Ali', 'Brown the onions until you are afraid. Then one more minute. That is the colour of proper pilau.'],
    ],
  },
  {
    slug: 'street-food', name: 'Mtaa Street Eats', access: 'free', members: 7615, createdOn: '2026-10-29',
    description: 'Hunting the best smokies, mutura, viazi karai and mahindi choma in every estate. Location, price and a rating out of ten.',
    rule: 'Always post the location and the price.',
    people: [
      ['eats_with_bri', 'Brian Lumumba', 'Roast maize by the stage in Umoja, extra chilli, extra lemon. 9.5 out of 10. Half a point lost because I dropped it.'],
      ['mtaa_foodie', 'Stacy Nyaboke', 'Viazi karai in Mombasa at sunset, with tamarind sauce. I am not coming home. Tell my boss.'],
    ],
  },
  {
    slug: 'culinary-students', name: 'Culinary School Crew', access: 'free', isPrivate: true, members: 1138, createdOn: '2026-12-03',
    description: 'Student chefs on knife skills, stocks, attachments and the hotel kitchens that treat trainees well.',
    rule: 'Food safety first. Label and date everything.',
    people: [
      ['knife_skills_jo', 'Josephine Mumo', 'Chopped 20 kilos of onions today. I have no more tears left for my ex. Efficient.'],
    ],
  },
  {
    slug: 'head-chefs', name: 'Head Chefs’ Pass', access: 'exclusive', members: 295, createdOn: '2026-03-07', fee: [4000, 'Guest kitchen nights'], adult: true, strikes: 2,
    description: 'Executive and head chefs across Africa on menus, margins, calm kitchens and putting local ingredients at the centre.',
    rule: 'Serving head chefs only. Leave the ego outside.',
    people: [
      ['chef_adjoa', 'Adjoa Sarpong', 'Put my grandmother’s groundnut soup on a tasting menu. A guest from Kumasi wept, then asked who taught me to do it so badly. Fair.'],
    ],
  },
  {
    slug: 'bread-bakers', name: 'Mkate Bakers Guild', access: 'free', members: 2648, createdOn: '2026-01-22',
    description: 'Bread, mandazi, chapati and mahamri bakers. Oven hacks, dough rescue and selling your first ten loaves.',
    rule: 'Post your flour and oven when asking for help.',
    people: [
      ['mkate_wa_susan', 'Susan Waithera', 'Started with a sufuria and hot sand. Today my first real oven arrived. I have already burnt the first batch and I do not care.'],
    ],
  },
];

export const professional: DemoClan[] = [
  {
    slug: 'consulting-collective', name: 'Independent Consultants NG', access: 'premium', isPrivate: true, members: 1592, createdOn: '2026-11-14', fee: [3000, 'Templates & leads'],
    description: 'Independent consultants sharing contract templates, day rates and client leads that they are too busy to take.',
    rule: 'Refer only people you have worked with.',
    people: [
      ['consult_yemisi', 'Yemisi Afolabi', 'Raised my rate by 40%. Lost one client, gained my weekends and two better clients. Terrifying. Recommended.'],
      ['consult_hakeem', 'Hakeem Salami', 'A scope of work is a love letter to your future self. Write it properly.'],
    ],
  },
  {
    slug: 'legal-minds', name: 'Wakili Network', access: 'free', isPrivate: true, members: 2784, createdOn: '2026-08-27',
    description: 'Advocates, pupils and legal officers on drafting, practice management and surviving pupillage with a sense of humour.',
    rule: 'No client matters. General questions only.',
    people: [
      ['wakili_sheila', 'Sheila Nyambane', 'Won my first matter today. Called my mother before I even took off the gown.'],
    ],
  },
  {
    slug: 'career-switchers', name: 'Career Switchers Kenya', access: 'free', members: 6348, createdOn: '2026-10-02',
    description: 'For anyone starting again at 28, 38 or 58. CV reviews, short courses that are worth it and stories from people who made the jump.',
    rule: 'Encourage first, correct second.',
    people: [
      ['switch_winnie', 'Winnie Gakii', 'Fifteen years a banker. On Monday I start as a trainee landscape gardener. I am 41 and I bought my own spade.'],
    ],
  },
  {
    slug: 'graduate-network', name: 'Fresh Graduates 2026', access: 'free', isPrivate: true, members: 3907, createdOn: '2026-12-12',
    description: 'The class of 2026 looking for a first job together. Openings, interview reports and someone to check your cover letter.',
    rule: 'Report any "job" that asks you for money.',
    people: [
      ['grad_mitchelle', 'Mitchelle Atieno', 'Interview number nine. This time I asked THEM three questions. They called back the same evening!', 'photo'],
    ],
  },
  {
    slug: 'partners-circle', name: 'Managing Partners Circle', access: 'exclusive', members: 264, createdOn: '2025-09-12', fee: [5000, 'Partner dinners'], adult: true, strikes: 2,
    description: 'Leaders of law, audit and advisory firms on succession, culture and growing without losing what made the firm good.',
    rule: 'Chatham House rule applies to everything.',
    people: [
      ['partner_adeola', 'Adeola Martins', 'Our youngest associate now chairs one partners’ meeting every quarter. She ends on time. We never did.'],
      ['partner_gitau', 'Francis Gitau', 'Handed over my biggest client this year. Hardest thing I have done. Watching someone else do it better is oddly wonderful.'],
    ],
  },
  {
    slug: 'hr-hub', name: 'HR Without the Jargon', access: 'free', members: 3571, createdOn: '2026-05-29',
    description: 'People managers speaking plainly about hiring, leave, performance and hard conversations. Templates in simple language.',
    rule: 'Remove names from any case you describe.',
    people: [
      ['hr_with_pauline', 'Pauline Chepngetich', 'Replaced "we are a family" with "we pay on the 25th, every month". Applications doubled.'],
    ],
  },
];

export const domestic: DemoClan[] = [
  {
    slug: 'cleaning-business', name: 'Sparkle Business Owners', access: 'premium', isPrivate: true, members: 1457, createdOn: '2026-10-07', fee: [1000, 'Supplier discounts'],
    description: 'Owners of cleaning companies on quoting, training staff, keeping clients and buying supplies together at better prices.',
    rule: 'Pay your team fairly. We will ask.',
    people: [
      ['sparkle_joke', 'Jokotade Peters', 'I began with one mop and my cousin. Fifteen staff today, all with contracts. Put it in writing, even for family.'],
    ],
  },
  {
    slug: 'caregivers', name: 'Caregivers Tea Break', access: 'free', isPrivate: true, members: 2563, createdOn: '2026-09-04',
    description: 'For people who look after elders, children and loved ones with disabilities. Practical tips, training and ten minutes to breathe.',
    rule: 'Protect the dignity of the people we care for.',
    people: [
      ['care_by_monica', 'Monica Syombua', 'She does not remember my name, but every morning she saves me the bigger piece of bread. That is enough.', 'photo'],
    ],
  },
  {
    slug: 'handy-tips', name: 'Fix It Fundis', access: 'free', members: 5938, createdOn: '2026-11-29',
    description: 'Dripping taps, stuck doors and noisy fridges. Post a photo and a fundi will tell you if it is a DIY job or a phone call.',
    rule: 'Gas and mains electricity: call a professional.',
    people: [
      ['plumber_ndegwa', 'Charles Ndegwa', 'Before you call me about low pressure, clean the tap filter. You just saved a call-out fee. You are welcome.'],
    ],
  },
  {
    slug: 'nanny-network', name: 'Nannies & House Managers', access: 'free', isPrivate: true, members: 3684, createdOn: '2026-04-13',
    description: 'House managers and nannies on fair pay, rights at work, first aid and rainy-day activities that do not involve a screen.',
    rule: 'Never post photos of the children you care for.',
    people: [
      ['nanny_phoebe', 'Phoebe Khaemba', 'Finished my paediatric first aid course on my days off. My employer paid for it and gave me a raise. Ask! Just ask.'],
      ['aunty_lucia', 'Lucia Mwongeli', 'Rainy day game: hide ten bottle tops, first to find them all chooses the story. One hour of peace, guaranteed.'],
    ],
  },
  {
    slug: 'agency-owners', name: 'Household Agency Leaders', access: 'exclusive', members: 318, createdOn: '2026-02-20', fee: [3500, 'Compliance clinic'], adult: true, strikes: 2,
    description: 'Registered agencies placing domestic workers on vetting, contracts, safe placement and following up after the first month.',
    rule: 'Registered agencies only. Workers never pay to be placed.',
    people: [
      ['agency_folake', 'Folake Adeniyi', 'We call every worker privately after week one. Two minutes. It has stopped more problems than any contract.'],
    ],
  },
  {
    slug: 'laundry-pros', name: 'Mama Fua Collective', access: 'free', members: 4827, createdOn: '2026-07-06',
    description: 'Laundry professionals setting fair rates by the load, sharing clients in busy weeks and rescuing white shirts since forever.',
    rule: 'Agree the price before the water goes in.',
    people: [
      ['fua_na_jane', 'Jane Muthoki', 'Red sock. White school shirts. Sunday night. Cold water, bicarbonate and prayer. All five shirts survived.'],
    ],
  },
];
