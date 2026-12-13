/* Bodhi Trails — site data.
   Place facts come from public sources listed in SOURCES (checked Dec 2026).
   Prices are the Group 11 test hypotheses. Hosts and bookings are sample data. */

const IMG = 'assets/img/';

const PLACES = [
  {id:'mahabodhi',name:'Mahabodhi Temple Complex',img:'mahabodhi.jpg',type:'Heritage',
   dist:'Town centre',hours:'Usually 5:00 am – 9:00 pm',entry:'Free; camera and video fees apply',
   facts:['UNESCO World Heritage Site since 2002','Main temple about 50 m tall (UNESCO)','First temple built by Emperor Ashoka in the 3rd century BCE; the present temple dates from the 5th–6th century CE','Marks the place where the Buddha attained enlightenment'],
   src:[0,1]},
  {id:'bodhi-tree',name:'Bodhi Tree & Vajrasana',img:'bodhi-tree.jpg',type:'Heritage',
   dist:'Inside the Mahabodhi complex',hours:'With the temple complex',entry:'Free',
   facts:['A descendant of the tree under which the Buddha meditated','The Vajrasana, the "diamond throne", marks his seat of enlightenment','Pilgrims from across Asia meditate and chant here daily'],
   src:[0]},
  {id:'great-buddha',name:'Great Buddha Statue',img:'great-buddha.jpg',type:'Heritage',
   dist:'About 1 km from Mahabodhi',hours:'Usually 7:00 am – 12:00, 2:00 – 5:30 pm',entry:'Free',
   facts:['About 80 ft (around 25 m) tall','The Buddha seated in meditation on a lotus, in the open air','Unveiled in 1989'],
   src:[4,5]},
  {id:'thai-monastery',name:'Royal Thai Monastery (Wat Thai)',img:'thai-monastery.jpg',type:'Monastery',
   dist:'About 700 m from Mahabodhi',hours:'Daytime; times vary by season',entry:'Free',
   facts:['Built in 1957 by Thai monks and the Thai government','Curved Thai-style roof with gilded tiles','One of many national monasteries that make Bodh Gaya an international town'],
   src:[4]},
  {id:'sujata',name:'Sujata Stupa, Bakraur',img:'sujata-stupa.jpg',type:'Heritage',
   dist:'Across the Niranjana (Phalgu) river, about 2 km',hours:'Usually 7:00 am – 7:00 pm',entry:'Free',
   facts:['In Bakraur village, the ancient Senanigrama','Dedicated to Sujata, the village woman whose offering of rice-milk ended the Buddha\'s long fast','A large brick stupa set among village fields'],
   src:[6]},
  {id:'dungeshwari',name:'Dungeshwari Cave Temples (Mahakala Caves)',img:'dungeshwari-cave.jpg',type:'Heritage',
   dist:'About 12 km north-east',hours:'Daylight hours',entry:'Free',
   facts:['Tradition holds the Buddha practised severe austerities here for about six years','A cave shrine holds an image of the emaciated, fasting Buddha','A neighbouring shrine is dedicated to the Hindu goddess Dungeshwari','The walk up passes small family stalls and village life'],
   src:[2,7]},
  {id:'patharkatti',name:'Patharkatti stone-carvers\' village',img:'artisan-ai.jpg',type:'Craft',ai:true,
   dist:'About 40 km from Gaya',hours:'By arrangement with artisans',entry:'Workshop fee',
   facts:['Known for carving black stone into idols, Buddha figures and household objects','Carvers from Rajasthan settled here after working on the Vishnupad temple at Gaya, rebuilt under Queen Ahilyabai Holkar','Bihar Tourism cites 500–700 artisan families','Listed as "Gaya Pattharkatti Stone Craft" in India\'s Geographical Indication register'],
   src:[3,8,9]}
];

const EXPERIENCES = [
  {id:'mahabodhi-trail',cat:'heritage',title:'Mahabodhi Heritage Audio Trail',img:'mahabodhi-arch.jpg',place:'mahabodhi',
   dur:'2 hours',group:'Self-guided',price:99,max:149,lang:['English','Hindi','Japanese','Thai'],
   blurb:'Walk the temple complex at your own pace with QR stops and short audio stories in your language.',
   plan:['Start at the main gate and set your language','Mahabodhi Temple: how it was built, lost and restored','Bodhi Tree and Vajrasana','Votive stupas and their carved panels','Ends with a pointer to the Patharkatti carvers who still work in stone'],
   incl:['Audio stories for 6 stops','Offline map','Digital travel journal entry'],next:'patharkatti-workshop'},
  {id:'dungeshwari-trail',cat:'heritage',title:'Dungeshwari Caves Walking Trail',img:'dungeshwari-cave.jpg',place:'dungeshwari',
   dur:'3 hours',group:'Self-guided',price:149,lang:['English','Hindi'],
   blurb:'The hill where the Buddha is said to have fasted, told in audio, ending at a local family snack stop.',
   plan:['Base village and the story of the "prior enlightenment" hill','Climb to the Mahakala caves','The fasting Buddha shrine and the Dungeshwari shrine','Walk down to a participating family stall'],
   incl:['Audio stories for 4 stops','Map with water and rest points','Snack-stop voucher'],next:'family-snack-stop'},
  {id:'sujata-trail',cat:'heritage',title:'Sujata Village & River Walk',img:'sujata-stupa.jpg',place:'sujata',
   dur:'2.5 hours',group:'Self-guided',price:99,lang:['English','Hindi'],
   blurb:'Cross the Niranjana river to Bakraur and hear the story of Sujata\'s offering at the great brick stupa.',
   plan:['Riverbank view of the Mahabodhi spire','Cross to Bakraur village','Sujata Stupa','Optional village tea with a host family'],
   incl:['Audio stories for 4 stops','Sunrise or sunset timing guide'],next:'village-immersion'},
  {id:'monastery-trail',cat:'heritage',title:'Monasteries of the World Trail',img:'thai-monastery.jpg',place:'thai-monastery',
   dur:'3 hours',group:'Self-guided',price:149,lang:['English','Hindi','Japanese','Thai'],
   blurb:'Thai, Japanese, Bhutanese and Tibetan monasteries, and the Great Buddha Statue, in one loop.',
   plan:['Royal Thai Monastery','Great Buddha Statue','Japanese and Bhutanese monasteries','Back to Mahabodhi for evening chanting'],
   incl:['Audio stories for 7 stops','Etiquette guide for monasteries'],next:'patharkatti-visit'},
  {id:'patharkatti-workshop',cat:'makers',title:'Patharkatti Stone-Carving Workshop',img:'artisan-ai.jpg',ai:true,place:'patharkatti',
   dur:'Half day',group:'Up to 8',price:399,max:699,lang:['Hindi','English (with translator)'],
   blurb:'Watch a master carver shape black stone, then try a supervised beginner carving of your own.',
   plan:['Travel to Patharkatti (about 40 km from Gaya)','Story of the craft and the GI listing','Live carving demonstration','Supervised try-it session','Buy direct from the artisan if you wish'],
   incl:['Workshop and tools','Safety goggles','Small practice stone to take home'],next:'family-snack-stop'},
  {id:'patharkatti-visit',cat:'makers',title:'Artisan Studio Visit & Craft Shopping',img:'votive-stupas.jpg',place:'patharkatti',
   dur:'2 hours',group:'Up to 10',price:399,lang:['Hindi','English (with translator)'],
   blurb:'Meet carving families in their workshops and buy authentic pieces directly from the maker.',
   plan:['Walk through working studios','Meet two or three artisan families','Shop with prices set by the makers'],
   incl:['Host introduction','Packing help for purchases'],next:'curated-journey'},
  {id:'family-snack-stop',cat:'taste',title:'Family Snack Stop at Dungeshwari',img:'snack-prep.jpg',place:'dungeshwari',consent:true,
   dur:'1 hour',group:'Up to 8',price:499,lang:['Hindi'],
   blurb:'Fresh samosas fried the traditional way by a family-run stall at the foot of the hill.',
   plan:['Meet the family and see the stall','Watch fresh snacks being made','Eat together and chat'],
   incl:['Snacks and tea','Translation card'],next:'dungeshwari-trail'},
  {id:'litti-evening',cat:'taste',title:'Litti Chokha & Tilkut Food Evening',img:'litti-chokha.jpg',place:'mahabodhi',
   dur:'2 hours',group:'Up to 8',price:499,max:799,lang:['Hindi','English'],
   blurb:'Bihar\'s signature litti chokha roasted over coals, plus Gaya\'s famous tilkut sesame sweet in winter.',
   plan:['Meet the host family','See litti being shaped and roasted','Dinner together','Tilkut tasting (October–February)'],
   incl:['Full meal','Recipe card'],next:'village-immersion'},
  {id:'village-immersion',cat:'taste',title:'Village Immersion & Home Meal',img:'food-ai.jpg',ai:true,place:'sujata',
   dur:'4 hours',group:'Up to 6',price:499,max:799,lang:['Hindi','English (with translator)'],
   blurb:'Spend an afternoon in a village near Bodh Gaya: fields, kitchens and a meal with a host family.',
   plan:['Village walk with a local guide','Traditional cooking','Shared home meal'],
   incl:['Meal','Local guide','Return transport'],next:'sujata-trail'},
  {id:'curated-journey',cat:'journey',title:'Bodh Gaya in a Day: Curated Cultural Journey',img:'mahabodhi.jpg',place:'mahabodhi',
   dur:'Full day',group:'Up to 8',price:999,max:1499,lang:['English','Hindi'],featured:true,
   blurb:'Heritage trail at dawn, Patharkatti workshop, family lunch and Sujata Stupa at sunset.',
   plan:['Sunrise at the Mahabodhi Temple with audio trail','Drive to Patharkatti carving workshop','Home-style lunch with a host family','Sujata Stupa and riverbank at sunset'],
   incl:['All experiences in the day','Local transport','Booking assistance','Digital travel journal'],next:null},
  {id:'half-day-journey',cat:'journey',title:'Half-Day Story-to-Experience',img:'sunset.jpg',place:'mahabodhi',
   dur:'4 hours',group:'Up to 8',price:999,lang:['English','Hindi'],
   blurb:'One audio trail that ends with a hosted craft or food encounter of your choice.',
   plan:['Choose a heritage trail','Choose a craft or food encounter','We connect the two with transport'],
   incl:['One trail and one encounter','Local transport'],next:null}
];

const CATS = {heritage:'Discover the Heritage',makers:'Meet the Makers',taste:'Taste the Local Life',journey:'Curated Journeys'};

const TRAILS = {
  'mahabodhi-trail':{name:'Mahabodhi Heritage Trail',km:'1.2 km',stops:[
    {n:'Main gate',x:8,y:82,s:'Welcome to Bodh Gaya. Set your language here. The complex is a working place of worship, so shoes come off at the shoe stand and photos inside the sanctum are not allowed.'},
    {n:'Mahabodhi Temple',x:34,y:50,s:'A temple has stood here since Emperor Ashoka in the 3rd century BCE. The brick temple you see dates from the 5th to 6th century CE and rises about 50 metres. UNESCO listed it as a World Heritage Site in 2002.',place:'mahabodhi'},
    {n:'Bodhi Tree & Vajrasana',x:52,y:38,s:'This tree descends from the one under which the Buddha sat until he attained enlightenment. The stone slab beneath it, the Vajrasana, marks his seat.',place:'bodhi-tree'},
    {n:'Votive stupas',x:66,y:58,s:'Hundreds of small stupas were offered by pilgrims over many centuries. Look closely at the carved Buddha panels: the same craft of carving stone still lives on in Patharkatti village.',exp:'patharkatti-workshop'},
    {n:'Meditation garden',x:80,y:30,s:'A quieter corner for sitting. Monks and visitors from Sri Lanka, Thailand, Tibet, Japan and beyond often meditate here.'},
    {n:'Exit to the market',x:92,y:72,s:'You have finished the trail. Next: meet the people who still carve the Buddha in stone.',exp:'patharkatti-workshop'}]},
  'dungeshwari-trail':{name:'Dungeshwari Caves Trail',km:'about 2 km walking',stops:[
    {n:'Base village',x:10,y:80,s:'About 12 km north-east of Bodh Gaya. Tradition holds that the Buddha practised extreme austerities on this hill before going down to Bodh Gaya.'},
    {n:'Hill path',x:36,y:56,s:'The path climbs past rock and scrub. Grey langurs are common here, so keep food out of sight.'},
    {n:'Mahakala caves',x:60,y:26,s:'In the main cave a golden image shows the Buddha emaciated from fasting. He later gave up extreme self-denial for the Middle Way. A neighbouring shrine honours the Hindu goddess Dungeshwari.',place:'dungeshwari'},
    {n:'Family snack stop',x:88,y:70,s:'Our idea began here, when our group stopped at a family stall for fresh snacks. Participating families set their own prices and hours.',exp:'family-snack-stop'}]},
  'sujata-trail':{name:'Sujata Village Walk',km:'about 3 km',stops:[
    {n:'Riverbank',x:10,y:40,s:'From the bank of the Niranjana (Phalgu) river you can see the Mahabodhi spire. In the dry season the riverbed is a wide stretch of sand.'},
    {n:'Bakraur village',x:46,y:62,s:'Bakraur is identified with ancient Senanigrama, Sujata\'s village.'},
    {n:'Sujata Stupa',x:82,y:36,s:'Sujata offered the weakened ascetic a bowl of rice cooked in milk. Strengthened, he crossed the river and sat beneath the Bodhi Tree. This great brick stupa honours her.',place:'sujata',exp:'village-immersion'}]}
};

const PACKAGES = [
  {name:'Premium Trail',price:'₹99–149',sub:'Self-guided digital trail',exp:'mahabodhi-trail',feat:['QR-enabled stops','Multilingual audio stories','Offline map','Digital travel journal']},
  {name:'Artisan Workshop',price:'₹399–699',sub:'Meet the makers',exp:'patharkatti-workshop',feat:['Live carving demonstration','Supervised try-it session','Buy direct from the artisan','The story of Patharkatti']},
  {name:'Cultural Journey',price:'₹999–1,499',sub:'Our core offer',exp:'curated-journey',feat:['Heritage trail at sunrise','Artisan workshop','Family lunch','Transport and booking help'],featured:true},
  {name:'Village Immersion',price:'₹499–799',sub:'Taste the local life',exp:'village-immersion',feat:['Village walk','Traditional cooking','Shared home meal','Community-led host']}
];

const TEAM = [
  ['Sedhesh Raj K','Strategy & business model'],['Anurag','Operations & pilot execution'],
  ['Nikita Ovhal','Customer research & segmentation'],['Kashish Hussain','Branding & marketing'],
  ['Porika Ashish Nayak','Research & content validation'],['Aniket Verma','Technology & digital workflow'],
  ['Navneet Kashyap','Community partner mapping'],['Virendra Yadav','Customer journey & coordination']
];

const BUDGET = [
  ['Website and booking platform',40000],['Marketing',40000],['Audio content, research and translation',35000],
  ['Working capital and contingency',35000],['Partner onboarding and pilot arrangements',30000],
  ['Local transport and logistics',30000],['Photography and video',25000],['Branding and QR materials',15000]
];

const FOODS = [
  {n:'Litti chokha',d:'Roasted wheat balls stuffed with spiced sattu (roasted gram flour), served with mashed, smoked aubergine, tomato and potato. Bihar\'s best-known dish.'},
  {n:'Tilkut',d:'A crisp sweet of pounded sesame and jaggery or sugar. Gaya is famous for it, and it is made mostly in winter, around Makar Sankranti.'},
  {n:'Samosa & local snacks',d:'Fried fresh at roadside stalls like the one our group found at Dungeshwari.'},
  {n:'Kheer',d:'Rice cooked in milk: the dish Sujata is said to have offered the Buddha.'}
];

const SOURCES = [
  ['UNESCO World Heritage Centre: Mahabodhi Temple Complex at Bodh Gaya','https://whc.unesco.org/en/list/1056/'],
  ['Bihar Tourism: Mahabodhi Temple','https://tourism.bihar.gov.in/en/destinations/gaya/mahabodhi-temple'],
  ['Bihar Tourism: Dungeshwari Mandir','https://tourism.bihar.gov.in/en/destinations/gaya/dungeshwari-mandir'],
  ['Bihar Tourism: Stone Craft','https://tourism.bihar.gov.in/en/experiences/art-and-craft/textiles-and-handicraft/stone-craft'],
  ['Wikivoyage: Bodh Gaya','https://en.wikivoyage.org/wiki/Bodh_Gaya'],
  ['Incredible India: A spiritual travel guide to Gaya','https://www.incredibleindia.gov.in/en/bihar/gaya/a-spiritual-travel-guide-to-gaya'],
  ['Bihar Tourism: Sujata Stupa','https://tourism.bihar.gov.in/en/destinations/gaya/sujata-stupa'],
  ['Incredible India: Dungeshwari Temple','https://prod.incredibleindia.gov.in/content/incredible-india-v2/en/destinations/gaya/dungeshwari-temple.html'],
  ['The Better India: Patharkatti village','https://thebetterindia.com/259174/patharkatti-village-bihar-black-granite-stone-artefacts-maharani-ahilyabai-history-art'],
  ['Folkartopedia: Patharkatti, village of stone carvers','https://www.folkartopedia.com/crafts/patharkatti-village-of-stone-carvers-in-bihar-sk/'],
  ['Bihar Tourism: Provisional statistics of tourist visits, 2025','https://tourism.bihar.gov.in/']
];

const CREDITS = [
  ['mahabodhi.jpg','Mahabodhi temple complex, Bodhgaya 24','Rohit Sharma','CC BY-SA 4.0'],
  ['mahabodhi-arch.jpg','Mahabodhi temple complex, Bodhgaya 16','Rohit Sharma','CC BY-SA 4.0'],
  ['bodhi-tree.jpg','Bodhi tree, Mahabodhi temple complex 03','Rohit Sharma','CC BY-SA 4.0'],
  ['sujata-stupa.jpg','Sujata Stupa front','Rohit Sharma','CC BY-SA 4.0'],
  ['great-buddha.jpg','Great Buddha statue at Bodh Gaya, Bihar, India','K. Venkataramana','CC0'],
  ['thai-monastery.jpg','Royal Thai Monastery Bodh Gaya 16 March 2024','Dharmabum33blue','CC BY-SA 4.0'],
  ['dungeshwari-cave.jpg','Dungeshwari Cave Bodh Gaya India','Hiroki Ogawa','CC BY 3.0'],
  ['sunset.jpg','Sunset Maha Bodhi Temple Niranjana River Bodh Gaya','Hiroki Ogawa','CC BY 3.0'],
  ['votive-stupas.jpg','Votive Stupas, Mahabodhi Temple Complex (13)','Sumitsurai','CC BY-SA 4.0'],
  ['litti-chokha.jpg','Litti Chokha-MB49','Rajeeb Dutta','CC BY-SA 4.0'],
  ['dungeshwari-visit.jpg','Group 11 field visit, Dungeshwari','Group 11','Own photo'],
  ['snack-prep.jpg','Family snack stall, Dungeshwari','Group 11','Own photo'],
  ['artisan-ai.jpg','Stone carver (illustration)','AI-generated','Illustration'],
  ['temple-ai.jpg','Temple (illustration)','AI-generated','Illustration'],
  ['food-ai.jpg','Village food (illustration)','AI-generated','Illustration']
];

/* Sample partner data for the dashboard demo */
const SAMPLE_PARTNER = {
  name:'Sample Artisan Studio, Patharkatti',
  listing:'patharkatti-workshop',
  bookings:[
    {d:'2026-12-14',slot:'9:00 am',g:4,who:'Traveller from Japan',st:'Confirmed'},
    {d:'2026-12-15',slot:'2:00 pm',g:2,who:'Traveller from Delhi',st:'Confirmed'},
    {d:'2026-12-18',slot:'9:00 am',g:6,who:'College group, Patna',st:'Pending'},
    {d:'2026-12-20',slot:'2:00 pm',g:3,who:'Traveller from Thailand',st:'Pending'},
    {d:'2026-12-09',slot:'9:00 am',g:5,who:'Traveller from Sri Lanka',st:'Completed'},
    {d:'2026-12-06',slot:'2:00 pm',g:2,who:'Traveller from Germany',st:'Completed'}
  ],
  months:[['Jul',4200],['Aug',5600],['Sep',7300],['Oct',11900],['Nov',16800],['Dec',13200]]
};
