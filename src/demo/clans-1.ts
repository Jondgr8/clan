import type { DemoClan } from './types';

export const education: DemoClan[] = [
  {
    slug: 'edtech-founders', name: 'Lagos EdTech Founders', access: 'premium', isPrivate: true, members: 1284, createdOn: '2026-11-18', fee: [2500, 'Founder dues'],
    description: 'Founders building learning products for African classrooms. Monthly demo nights, honest feedback and warm introductions to schools ready to pilot.',
    rule: 'What founders share about their numbers stays here.',
    people: [
      ['tobi_builds', 'Tobi Adewale', 'Our pilot school in Surulere asked for one thing: make it work without data. We rebuilt everything offline-first and weekly use doubled. Listen to teachers.'],
      ['ify_learns', 'Ifeoma Nwankwo', 'Who here has sold to public schools? How long did it take from first meeting to signed letter?'],
    ],
  },
  {
    slug: 'cbe-parents', name: 'CBE Parents Circle', access: 'free', isPrivate: true, members: 3462, createdOn: '2026-08-22',
    description: 'Parents helping each other through competency-based learning: projects, portfolios, senior school choices and what to do when the glue runs out at 9pm.',
    rule: "Never post a child's full name, school or report.",
    people: [
      ['mama_zuri', 'Caroline Wambui', "Grade 5 project is due tomorrow and I have just been told about it. Tonight. At bedtime. Who has manila paper around Kasarani?"],
      ['baba_leo', 'Dennis Otieno', 'Choosing a senior school pathway with my daughter this holiday. Arts and Sports is her heart. Any parents who went that way?'],
    ],
  },
  {
    slug: 'teachers-lounge', name: 'Nairobi Teachers’ Lounge', access: 'free', members: 6120, createdOn: '2026-10-05',
    description: 'The staffroom, without the bell. Lesson plans, marking tips and moral support from teachers in public and private schools across Nairobi.',
    rule: 'Credit the teacher whose material you share.',
    people: [
      ['mwalimu_grace', 'Grace Njeri', 'I let my Grade 7s teach the last ten minutes of every lesson this term. Quietest kid in class explained fractions better than I do. What small change worked for you?', 'photo'],
      ['tr_brian', 'Brian Kiptoo', 'Sharing my free set of Integrated Science revision cards. 48 cards, print on A4, cut in four. Say "cards" and I will send them.'],
    ],
  },
  {
    slug: 'campus-life', name: 'Campus Life Kenya', access: 'free', isPrivate: true, members: 4875, createdOn: '2026-12-02',
    description: 'For university students from first-year orientation to graduation. Hostels, HELB, attachment openings and friends outside your own course.',
    rule: 'No selling of assignments, exams or term papers.',
    people: [
      ['achieng_ke', 'Mercy Achieng', 'Reporting to campus next month. What do you wish someone had told you in first year? Be honest, I can take it.'],
      ['kev_mutua', 'Kevin Mutua', 'Attachment season! My tip: apply to the small firms too. I did more real work in a six-person office than my friends did in the big ones.'],
    ],
  },
  {
    slug: 'headteachers', name: 'Headteachers Roundtable', access: 'exclusive', members: 742, createdOn: '2026-05-14', fee: [4000, 'Annual conference fund'], adult: true, strikes: 2,
    description: 'Serving headteachers and deputies on leading schools well: staffing, boards of management, budgets and discipline that actually teaches.',
    rule: 'Serving headteachers and deputies only.',
    people: [
      ['principal_okello', 'Samuel Okello', 'We moved our staff meeting from Friday evening to Wednesday tea break. Attendance went from half to everyone. Small respect, big return.'],
      ['madam_halima', 'Halima Yusuf', 'Three new teachers join us next term. What do you do in their first week so that they stay past the first year?'],
    ],
  },
  {
    slug: 'kcse-squad', name: 'KCSE Revision Squad', access: 'free', members: 5318, createdOn: '2026-01-19',
    description: 'Past papers, daily questions and study partners for Form 3 and Form 4 candidates, with teachers dropping in to explain the hard ones.',
    rule: 'Past papers only. Anyone sharing "leaks" is removed.',
    people: [
      ['faith_a_plus', 'Faith Chebet', 'Chemistry Paper 2 finally makes sense after we split the mole concept into five tiny topics. One per evening. Try it.', 'photo'],
      ['ian_studies', 'Ian Mwangi', 'Study partner needed for Maths, evenings after prep. I am strong in vectors and terrible at probability. Fair trade?'],
    ],
  },
];

export const government: DemoClan[] = [
  {
    slug: 'policy-lab', name: 'Abuja Policy Lab', access: 'premium', isPrivate: true, members: 968, createdOn: '2026-09-09', fee: [3000, 'Research pool'],
    description: 'Analysts and advisers turning research into policy people can use. Weekly briefs, peer review and a reading list that is never too long.',
    rule: 'Cite your source or say that it is your opinion.',
    people: [
      ['amina_policy', 'Amina Bello', 'If your policy brief needs a glossary, it is not finished yet. Two pages, plain words, one clear ask.'],
      ['chidi_eze', 'Chidi Eze', 'Looking for good examples of states that publish service delivery data every month. Not PDFs. Actual data.'],
    ],
  },
  {
    slug: 'huduma-officers', name: 'Huduma Desk Officers', access: 'free', isPrivate: true, members: 2310, createdOn: '2026-07-01',
    description: 'Front-office public servants sharing how they cut queues, calm tempers and get wananchi served the first time.',
    rule: 'Leave out names and ID numbers of the people you serve.',
    people: [
      ['lydia_serves', 'Lydia Moraa', 'We put one officer at the door just to check documents before people queue. Waiting time dropped by almost half. No budget needed.'],
      ['juma_desk4', 'Juma Bakari', 'Best thank-you I ever got at the counter was a bag of mangoes from Kilifi. What was yours?'],
    ],
  },
  {
    slug: 'youth-vote', name: 'Youth Vote 254', access: 'free', members: 7240, createdOn: '2026-10-20',
    description: 'Non-partisan voter education by young Kenyans. How to register, how to check your details and how to take part without a fight.',
    rule: 'No campaigning for any party or candidate.',
    people: [
      ['njoki_votes', 'Sharon Njoki', 'Registered eleven people at our estate stand today. The most common question was not who to vote for. It was where. Bring a map!'],
      ['omondi_civic', 'Felix Omondi', 'Civic education idea: explain what your MCA actually does, in one minute, in Sheng. Drop your best attempt.'],
    ],
  },
  {
    slug: 'county-planners', name: 'County Planners Forum', access: 'free', isPrivate: true, members: 1455, createdOn: '2026-03-11',
    description: 'Planners, surveyors and engineers from the counties comparing notes on roads, markets, drainage and public participation.',
    rule: 'Plans marked as draft are not to be shared outside.',
    people: [
      ['planner_kibet', 'Elijah Kibet', 'We asked traders to draw the new market before the architect did. The toilets and the shade moved. So did the opinion of everyone in the room.'],
      ['zawadi_maps', 'Zawadi Mwakio', 'Which county has the clearest spatial plan online? I need a good example to show my team on Monday.'],
    ],
  },
  {
    slug: 'city-managers', name: 'African City Managers', access: 'exclusive', members: 386, createdOn: '2025-11-26', fee: [5000, 'Peer review fee'], adult: true, strikes: 2,
    description: 'Senior city officials on what is working from Accra to Kigali: waste, transport, revenue and keeping the lights on.',
    rule: 'Serving municipal and city officials only.',
    people: [
      ['kwame_city', 'Kwame Boateng', 'We collected more waste with fewer trucks after we changed the start time from 8am to 5am. Traffic was the real problem.'],
      ['uwase_kgl', 'Diane Uwase', 'Car-free Sunday is now the most popular thing our office runs, and the cheapest. Happy to share the checklist.'],
    ],
  },
  {
    slug: 'budget-watch', name: 'Mwananchi Budget Watch', access: 'free', members: 3904, createdOn: '2026-04-28',
    description: 'Ordinary people reading public budgets together, line by line, and asking polite, well-prepared questions about them.',
    rule: 'Quote the page number when you question a figure.',
    people: [
      ['peter_reads', 'Peter Ndungu', 'Read your ward budget this weekend. It takes about 20 minutes and you will never look at that unfinished road the same way.'],
      ['fatuma_asks', 'Fatuma Abdi', 'Our public participation meeting had nine people. Nine! Next one is in two weeks. Who is coming with me?'],
    ],
  },
];

export const energy: DemoClan[] = [
  {
    slug: 'solar-installers', name: 'Naija Solar Installers', access: 'premium', isPrivate: true, members: 2146, createdOn: '2026-10-12', fee: [1500, 'Tools & training'],
    description: 'Certified installers sharing sizing sheets, supplier prices and photos of clean work. Ask before you drill that roof.',
    rule: 'Isolate before you touch. Unsafe work gets a strike.',
    people: [
      ['emeka_solar', 'Emeka Obi', 'Customer wanted to run two ACs on a 3kVA inverter. I drew the load on paper and he understood in one minute. Carry a notebook, people.'],
      ['sade_volts', 'Folasade Ajayi', 'Lithium or tubular for a small salon with six hours of outage a day? Give me your honest numbers, not the brochure.'],
    ],
  },
  {
    slug: 'grid-engineers', name: 'Grid & Substation Crew', access: 'free', isPrivate: true, members: 1732, createdOn: '2026-06-17',
    description: 'Transmission and distribution engineers on faults, protection settings and life on call when the whole town goes dark.',
    rule: 'No live network diagrams or access details.',
    people: [
      ['eng_mutiso', 'Patrick Mutiso', 'Four hours in the rain near Machakos and the culprit was one tree branch. Vegetation clearing is not glamorous, but it is everything.'],
      ['eng_wairimu', 'Joyce Wairimu', 'First woman on our night fault crew. First week: respect. Second week: they let me choose the music. Progress.'],
    ],
  },
  {
    slug: 'geothermal-kenya', name: 'Rift Valley Geothermal', access: 'free', members: 1188, createdOn: '2026-12-08',
    description: 'Drillers, geologists and technicians working the steam fields of the Rift, plus students who want to join them.',
    rule: 'Ask permission before posting photos from a work site.',
    people: [
      ['steam_kiprono', 'Collins Kiprono', 'Sunrise over the steam fields in Naivasha never gets old. Eleven years in and I still take a photo every week.'],
      ['geo_nasimiyu', 'Ruth Nasimiyu', 'Students asking about geothermal careers: geology is one door. Welding, instrumentation and community liaison are doors too.'],
    ],
  },
  {
    slug: 'clean-cooking', name: 'Clean Cooking Champions', access: 'free', isPrivate: true, members: 2870, createdOn: '2026-02-24',
    description: 'Stove makers, biogas owners and health volunteers helping homes move away from smoky kitchens, one household at a time.',
    rule: 'Share real costs, including the refills.',
    people: [
      ['mama_biogas', 'Esther Nyambura', 'Two cows, one digester, and I have not bought charcoal in nine months. Come and see it before you doubt it.'],
      ['ali_jiko', 'Ali Hassan', 'We tested four improved stoves with twelve families in Kwale. The winner was not the most efficient. It was the one that fits a big sufuria.'],
    ],
  },
  {
    slug: 'oil-gas-leaders', name: 'Gulf of Guinea Energy', access: 'exclusive', members: 654, createdOn: '2025-09-30', fee: [5000, 'Executive membership'], adult: true, strikes: 2,
    description: 'Senior operations, HSE and commercial leaders in oil and gas. Private discussions on safety, local content and the energy transition.',
    rule: 'No confidential bid or company information.',
    people: [
      ['ops_tamuno', 'Tamuno Briggs', 'Every incident review I have led ends in the same place: someone noticed early and did not feel safe to speak. Fix that first.'],
      ['hse_ama', 'Ama Owusu', 'We start every shift by asking one person to describe yesterday’s closest call. Two minutes. It changed our whole site.'],
    ],
  },
  {
    slug: 'fundi-wa-stima', name: 'Fundi wa Stima', access: 'free', members: 4412, createdOn: '2026-08-06',
    description: 'Electricians and apprentices trading wiring tips, fair prices and job leads. Beginners welcome, shortcuts are not.',
    rule: 'Never advise a client to bypass a meter.',
    people: [
      ['fundi_musa', 'Musa Wekesa', 'If the socket is warm, it is talking to you. Stop using it and call someone. That is the whole post.'],
      ['shiro_wires', 'Shiro Gathoni', 'Finished my first full house wiring today, three bedrooms in Ruiru. My mother came to switch on the first light.'],
    ],
  },
];

export const faith: DemoClan[] = [
  {
    slug: 'gospel-choirs', name: 'Gospel Choir Directors', access: 'premium', isPrivate: true, members: 1516, createdOn: '2026-11-03', fee: [1000, 'Sheet music library'],
    description: 'Choir leaders sharing arrangements, warm-ups and rehearsal plans, with a library of tonic sol-fa sheets that grows every week.',
    rule: 'Only upload music you have the right to share.',
    people: [
      ['maestro_dami', 'Damilola Ogunleye', 'Altos, I see you. You hold the whole song together and nobody claps for you. This is your post.'],
      ['choir_naomi', 'Naomi Chepkoech', 'The big service is tomorrow and our soprano has lost her voice. Honey, ginger, silence... what else?'],
    ],
  },
  {
    slug: 'morning-prayer', name: '5am Prayer Circle', access: 'free', isPrivate: true, members: 4230, createdOn: '2026-01-04',
    description: 'We wake up early and pray together for twenty minutes, from wherever we are. Bring your requests and carry somebody else’s.',
    rule: 'Prayer requests are never repeated outside.',
    people: [
      ['pastor_kariuki', 'Joseph Kariuki', 'This morning we were 214 people from nine countries. Some on a matatu, some still in bed. All present.'],
      ['sister_akinyi', 'Beatrice Akinyi', 'Thank you to everyone who prayed for my son’s operation. He is home, and he is already complaining about the food.'],
    ],
  },
  {
    slug: 'food-kitchen', name: 'Kibera Community Kitchen', access: 'free', members: 2684, createdOn: '2026-09-15',
    description: 'Volunteers from churches, mosques and the estate next door cooking 300 plates every Saturday. All hands and all faiths welcome.',
    rule: 'Ask before you photograph anyone we serve.',
    people: [
      ['chef_volunteer', 'Mary Atieno', '312 plates today! We ran out of beans at plate 280 and the shopkeeper across the road refused to let us pay for more.', 'photo'],
      ['abdul_helps', 'Abdul Karim', 'We need four people with strong arms on Saturday at 7am. The big sufurias do not carry themselves.'],
    ],
  },
  {
    slug: 'young-muslims', name: 'Young Muslims Mombasa', access: 'free', isPrivate: true, members: 1975, createdOn: '2026-07-19',
    description: 'A friendly circle for young Muslims on the Coast: study sessions, mentorship, sports days and community service.',
    rule: 'Leave questions of ruling to the scholars who join us.',
    people: [
      ['salma_msa', 'Salma Said', 'Our Quran study group for beginners starts after Isha on Tuesdays. No question is too small. I asked all of them myself last year.'],
      ['idris_o', 'Idris Omar', 'Beach clean-up at Nyali: 40 volunteers, 63 bags, and one very determined grandmother who outworked all of us.'],
    ],
  },
  {
    slug: 'clergy-circle', name: 'Clergy Care Circle', access: 'exclusive', members: 418, createdOn: '2026-03-29', fee: [2000, 'Retreat fund'], adult: true, strikes: 2,
    description: 'A confidential space where ministers of every tradition can rest, be honest and look after one another. Counsellors on hand each week.',
    rule: 'What is said here stays here. Always.',
    people: [
      ['rev_mensah', 'Rev. Isaac Mensah', 'I took one full day off this week, phone in a drawer. The church is still standing. Try it.'],
      ['deaconess_ruth', 'Ruth Adhiambo', 'Who looks after the one who looks after everyone? Our next retreat has six places left.'],
    ],
  },
  {
    slug: 'ngo-founders', name: 'Small NGO Founders', access: 'free', members: 3120, createdOn: '2026-05-25',
    description: 'People running small charities on big hearts and tiny budgets. Grant calls, registration help and someone to read your proposal.',
    rule: 'No direct fundraising. Share what you learned instead.',
    people: [
      ['wangari_gives', 'Lucy Wangari', 'Our proposal was rejected four times. We asked the fifth funder what the first four saw. Best question I ever asked. We got it.'],
      ['yusuf_ngo', 'Yusuf Kato', 'How do you explain to your board that the accountant is not "overhead"? Asking from Kampala, tired but hopeful.'],
    ],
  },
];

export const realEstate: DemoClan[] = [
  {
    slug: 'lekki-investors', name: 'Lekki Property Network', access: 'premium', isPrivate: true, members: 2058, createdOn: '2026-08-30', fee: [3500, 'Deal room access'],
    description: 'Buyers, agents and lawyers looking at Lagos property with open eyes. Title checks, flood maps and prices people really paid.',
    rule: 'Declare it if you earn commission on a listing.',
    people: [
      ['bimbo_homes', 'Abimbola Fashola', 'Visit the plot on the rainiest day of the year, not the sunniest. If you still love it, call your lawyer.'],
      ['kunle_titles', 'Kunle Bakare', 'Ask for the survey plan first. If the seller becomes shy, you have your answer and you have saved your money.'],
    ],
  },
  {
    slug: 'first-home', name: 'First Home Kenya', access: 'free', isPrivate: true, members: 5284, createdOn: '2026-10-27',
    description: 'First-time buyers and builders learning together: SACCO loans, title searches, small plots and big patience.',
    rule: 'No plot adverts. Share experience, not listings.',
    people: [
      ['njeri_nyumbani', 'Ann Njeri', 'Seven years of SACCO savings. Yesterday I picked up the keys. I sat on the floor of my empty sitting room and cried happy tears.'],
      ['geoff_builds', 'Geoffrey Barasa', 'Building in Bungoma in phases. Phase one is two rooms and a very proud father. How did you plan yours?'],
    ],
  },
  {
    slug: 'site-engineers', name: 'Site Engineers EA', access: 'free', members: 3376, createdOn: '2026-04-09',
    description: 'Civil and structural engineers across East Africa on concrete, crews and the daily art of making the drawing meet the ground.',
    rule: 'Safety photos: hide faces and company names.',
    people: [
      ['eng_odhiambo', 'Victor Odhiambo', 'Cube test results came back below spec. We broke out the column and poured again. Expensive day, but I will sleep well for thirty years.'],
      ['eng_atim', 'Patricia Atim', 'To every young woman on site for the first time: buy your own boots. The ones in the store are always two sizes too big.'],
    ],
  },
  {
    slug: 'young-architects', name: 'Studio Nairobi Architects', access: 'free', isPrivate: true, members: 1642, createdOn: '2026-12-11',
    description: 'Architecture students and graduates sharing portfolios, crits and competition teams. Kind feedback, sharp pencils.',
    rule: 'Critique the drawing, never the person.',
    people: [
      ['liz_draws', 'Elizabeth Mumbi', 'My tutor asked where the sun comes in at 4pm. I had no answer. I will never submit without a sun study again.'],
      ['mark_section', 'Mark Lemayian', 'Team of three needs one more for a school design competition. Must love courtyards. Portfolio not needed, enthusiasm is.'],
    ],
  },
  {
    slug: 'developers-table', name: 'Developers’ Table', access: 'exclusive', members: 512, createdOn: '2025-12-15', fee: [5000, 'Quarterly site visits'], adult: true, strikes: 2,
    description: 'Developers with completed projects comparing finance, approvals and contractors across Lagos, Nairobi, Accra and Kigali.',
    rule: 'At least one completed project to join.',
    people: [
      ['developer_ngozi', 'Ngozi Okonkwo', 'We sold the last twelve units faster after adding a small playground than after any price cut. Families buy with their children in the room.'],
      ['kofi_estates', 'Kofi Asante', 'Contractor payments every two weeks, no exceptions. Our last project finished three weeks early and this is the only thing we changed.'],
    ],
  },
  {
    slug: 'mjengo-crew', name: 'Mjengo Crew', access: 'free', members: 4790, createdOn: '2026-06-02',
    description: 'Masons, painters, carpenters and tilers finding the next job, comparing day rates and showing off a straight wall.',
    rule: 'Post the real rate. No undercutting each other.',
    people: [
      ['mason_simiyu', 'Wycliffe Simiyu', 'Straight wall, no plaster needed. Twelve years with the same spirit level. I take care of it more than my phone.'],
      ['painter_mwende', 'Agnes Mwende', 'Clients say "just white". There are about forty whites, my friend. Let us sit down and talk.'],
    ],
  },
];

export const healthcare: DemoClan[] = [
  {
    slug: 'skin-studio', name: 'Melanin Skin Studio', access: 'premium', isPrivate: true, members: 3318, createdOn: '2026-12-05', fee: [1500, 'Masterclass pass'],
    description: 'Licensed skin therapists on caring for darker skin: safe products, consultation tips and monthly masterclasses from Lagos.',
    rule: 'No bleaching products. Not here, not ever.',
    people: [
      ['glow_by_temi', 'Temitope Lawal', 'Sunscreen is for us too. I say it to every client, every day, and I will keep saying it until I retire.'],
      ['skin_by_adaeze', 'Adaeze Umeh', 'Client brought eleven products in a bag. We went home with three. Her skin and her wallet both said thank you.'],
    ],
  },
  {
    slug: 'nurses-circle', name: 'Night Shift Nurses', access: 'free', isPrivate: true, members: 3760, createdOn: '2026-05-12',
    description: 'For nurses awake while the country sleeps. Clinical questions, exam prep, study groups and jokes that only make sense at 3am.',
    rule: 'Nothing that could identify a patient.',
    people: [
      ['nurse_jackie', 'Jackline Auma', '3am in the maternity ward: two boys, one girl and a grandmother dancing in the corridor. I love this job.'],
      ['nurse_tom', 'Thomas Mwema', 'Male nurse here. No, I am not the doctor. Yes, I will still find your vein on the first try.'],
    ],
  },
  {
    slug: 'mental-wellness', name: 'Sawa Mind Space', access: 'free', members: 3745, createdOn: '2026-08-10',
    description: 'Gentle conversations about mental health led by volunteer counsellors. We listen first. We also share where to find professional help.',
    rule: 'Support, don’t diagnose.',
    people: [
      ['counsellor_wanja', 'Wanja Muthoni', 'You do not need to be falling apart to talk to somebody. A check-in on an ordinary Tuesday counts too.'],
      ['steve_checks_in', 'Stephen Ouma', 'Men, a question. Who is the last friend you asked "how are you, really?" Send that message today. I just sent mine.'],
    ],
  },
  {
    slug: 'med-students', name: 'White Coat Juniors', access: 'free', isPrivate: true, members: 2217, createdOn: '2026-02-08',
    description: 'Medical, pharmacy and clinical officer students sharing notes, ward survival tips and encouragement before the next CAT.',
    rule: 'Notes and case studies must have no patient details.',
    people: [
      ['daktari_soon', 'Lynn Jepkorir', 'First ward round. I was asked one question and forgot my own name. Consultant smiled and said she did the same in 1998.'],
      ['aziz_anatomy', 'Aziz Rashid', 'Cranial nerves, taught with a Kiswahili song. It is terrible, it is catchy, and all of us passed.'],
    ],
  },
  {
    slug: 'consultants-lounge', name: 'Doctors’ Quiet Room', access: 'exclusive', members: 867, createdOn: '2025-10-21', fee: [4500, 'CPD sessions'], adult: true, strikes: 2,
    description: 'Verified doctors only. Second opinions, continuing education sessions and the difficult conversations we rarely have at work.',
    rule: 'Registration number is checked before you join.',
    people: [
      ['dr_nkechi', 'Dr. Nkechi Obiora', 'The best thing I learned this year came from a clinical officer in a rural post, not a journal. Keep asking the people closest to patients.'],
      ['dr_mwangi_j', 'Dr. James Mwangi', 'Next session: telling families bad news, kindly and clearly. Bring one conversation you wish had gone differently.'],
    ],
  },
  {
    slug: 'braiders-barbers', name: 'Braiders & Barbers Hub', access: 'free', members: 6032, createdOn: '2026-07-24',
    description: 'Salon owners, braiders and barbers sharing styles, prices, product tips and how to handle "I will just sit for five minutes".',
    rule: 'Tag the stylist whose work you post.',
    people: [
      ['braids_by_shiku', 'Shiku Wangui', 'Knotless, waist length, seven hours, two films and one full life story. This job is not for the weak.', 'photo'],
      ['fade_master_ali', 'Ali Mwinyi', 'Walk-in five minutes before closing who wants "something different". My brother, we have eleven people waiting. You are getting a clean fade.'],
    ],
  },
];

export const arts: DemoClan[] = [
  {
    slug: 'afrobeats-producers', name: 'Afrobeats Producers Room', access: 'premium', isPrivate: true, members: 3870, createdOn: '2026-10-31', fee: [2000, 'Sample pack drops'],
    description: 'Producers swapping stems, drum kits and honest notes. A fresh sample pack every month and a listening session every Friday.',
    rule: 'Credit every sample and every co-writer.',
    people: [
      ['kaybeatz', 'Kayode Balogun', 'Took the kick out for the first eight bars and the whole song woke up. Space is an instrument.', 'photo'],
      ['vocals_by_simi', 'Similoluwa Ade', 'Producers, please send the BPM with the beat. I am begging. It takes four seconds.'],
    ],
  },
  {
    slug: 'nairobi-film', name: 'Riverwood Filmmakers', access: 'free', isPrivate: true, members: 2145, createdOn: '2026-08-13',
    description: 'Writers, directors and crew making films in Nairobi with more ideas than budget. Find your sound person here.',
    rule: 'Say clearly whether a job is paid.',
    people: [
      ['director_muli', 'Anthony Muli', 'We lost our location at 6am, so we rewrote the scene for a moving matatu. It is now the best scene in the film.'],
      ['script_wacera', 'Irene Wacera', 'Finished draft seven. In draft one the hero was a man with a gun. In draft seven she is a woman with a wheelbarrow. Much better.'],
    ],
  },
  {
    slug: 'gallery-walk', name: 'Sunday Gallery Walk', access: 'free', members: 1890, createdOn: '2026-11-22',
    description: 'We visit one gallery or studio every Sunday, look slowly, then argue about it over tea. No art degree required.',
    rule: 'Ask before photographing an artwork.',
    people: [
      ['paints_by_nia', 'Nia Muthoni', 'A visitor stood in front of my painting for ten minutes, then said "that is my grandmother’s kitchen". I have never met her grandmother.', 'photo'],
      ['otis_looks', 'Otis Owino', 'This Sunday: a sculptor’s studio in Kitengela. Wear shoes you do not love.'],
    ],
  },
  {
    slug: 'spoken-word', name: 'Mashairi Open Mic', access: 'free', isPrivate: true, members: 1420, createdOn: '2026-03-20',
    description: 'Poets in English, Kiswahili, Sheng and mother tongue. Post a draft, get two kind comments, then read it aloud on Thursday.',
    rule: 'Two comments for every poem you post.',
    people: [
      ['malenga_zena', 'Zena Mohamed', 'Wrote a poem to my late father in Kiswahili and read it in public for the first time. My voice shook. I finished it anyway.'],
      ['poet_barry', 'Barry Onyango', 'Rhyme of the week: find something that rhymes with "matatu" and is not another matatu. Go.'],
    ],
  },
  {
    slug: 'creative-directors', name: 'Creative Directors Club', access: 'exclusive', members: 604, createdOn: '2026-01-27', fee: [4000, 'Studio nights'], adult: true, strikes: 2,
    description: 'Creative leads from agencies, fashion and music in Lagos, Accra and Nairobi. Portfolio reviews and closed-door studio nights.',
    rule: 'Unreleased work never leaves the room.',
    people: [
      ['cd_zainab', 'Zainab Sule', 'Pitch tip: show the client the second-best idea first, then stop talking. Let them ask for more.'],
      ['styled_by_nana', 'Nana Osei', 'Entire campaign shot with fabric from one market stall in Accra. The seller came to the launch and got the loudest applause.'],
    ],
  },
  {
    slug: 'dance-254', name: 'Dance Floor 254', access: 'free', members: 5560, createdOn: '2026-06-25',
    description: 'Dancers of every level learning one routine a week, from Gengetone to rumba. Post your video. Nobody laughs, everybody claps.',
    rule: 'Kind comments only. Everyone was a beginner.',
    people: [
      ['tasha_moves', 'Natasha Awuor', 'New routine is up! Count is 5, 6, 7, 8 and then please forget everything and enjoy yourself.'],
      ['rumba_dan', 'Daniel Musyoka', '58 years old, first dance class, two left feet, best evening of my year. Thank you for clapping.'],
    ],
  },
];

export const banking: DemoClan[] = [
  {
    slug: 'fintech-builders', name: 'Fintech Builders Lagos', access: 'premium', isPrivate: true, members: 2764, createdOn: '2026-09-21', fee: [3000, 'Builder pass'],
    description: 'Engineers, product people and compliance officers building payments, credit and savings products. Post-mortems welcome.',
    rule: 'No customer data. No live credentials. Ever.',
    people: [
      ['ada_payments', 'Adaobi Nnamdi', 'We removed one confirmation screen and complaints went up. People like to be asked twice when it is their money.'],
      ['femi_ledger', 'Oluwafemi Cole', 'Hot take: reconciliation is the product. Everything else is decoration.'],
    ],
  },
  {
    slug: 'chama-circle', name: 'Chama Treasurers', access: 'free', isPrivate: true, members: 5630, createdOn: '2026-11-11',
    description: 'For the brave people who hold the group’s money. Record sheets, meeting templates and how to chase a late contribution with love.',
    rule: 'Never post member balances or account numbers.',
    people: [
      ['treasurer_mama_p', 'Priscilla Wanjiku', 'Our chama turned ten this month. Twelve women, one notebook, zero fights about money. The secret is reading the accounts out loud.', 'photo'],
    ],
  },
  {
    slug: 'money-basics', name: 'Pesa Basics', access: 'free', members: 7820, createdOn: '2026-04-16',
    description: 'Simple conversations about budgeting, saving and getting out of debt. No jargon, no shame and no get-rich-quick stories.',
    rule: 'Share experiences, not investment tips.',
    people: [
      ['budget_na_mercy', 'Mercy Kemunto', 'I wrote down every shilling for 30 days. The biggest leak was not rent or food. It was "small" deliveries. What was yours?'],
      ['saver_elvis', 'Elvis Maina', 'Cleared my last mobile loan today. Two years. I deleted the app and then I took myself for chapati.'],
    ],
  },
  {
    slug: 'finance-students', name: 'CPA Study Group', access: 'free', isPrivate: true, members: 1986, createdOn: '2026-07-08',
    description: 'CPA and finance students working through the syllabus together. Two topics a week, one mock paper a month.',
    rule: 'Show your workings when you answer.',
    people: [
      ['cpa_gladys', 'Gladys Nekesa', 'Passed Advanced Taxation on the third attempt. If you are on your second, I am proof. Keep going.'],
      ['hamisi_audits', 'Hamisi Juma', 'Group mock on Saturday, 9am sharp. Bring a calculator with working batteries. You know who you are.'],
    ],
  },
  {
    slug: 'cfo-forum', name: 'West Africa CFO Forum', access: 'exclusive', members: 476, createdOn: '2025-08-19', fee: [5000, 'Forum membership'], adult: true, strikes: 2,
    description: 'Finance leaders comparing notes on currency risk, treasury, audits and building teams that close the month on time.',
    rule: 'No material non-public information.',
    people: [
      ['cfo_olamide', 'Olamide Shittu', 'We went from a 14-day close to 5. Not new software. We just stopped waiting for perfect and agreed on "good enough to decide".'],
      ['akosua_cfo', 'Akosua Darko', 'Interviewing finance managers this week. My favourite question: tell me about a number you did not trust, and what you did.'],
    ],
  },
  {
    slug: 'sacco-staff', name: 'SACCO Professionals', access: 'free', members: 5400, createdOn: '2026-02-17',
    description: 'Tellers, loan officers and managers in SACCOs sharing service ideas, training and member stories that made their week.',
    rule: 'Member stories only with their permission.',
    people: [
      ['sacco_eunice', 'Eunice Cherono', 'A member paid off her school fees loan and brought her daughter, now a teacher, to say hello. That is why we do this.'],
      ['loans_by_noah', 'Noah Kimani', 'Explaining interest with bottle tops works better than any brochure we have printed. Try it at your next member day.'],
    ],
  },
];
