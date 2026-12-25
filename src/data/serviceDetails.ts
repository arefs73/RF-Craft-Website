import type { Language } from '../types';

// Original customer guidance, informed by the linked product documentation and independent price guides.
type Paragraph = [heading: string, text: string];
type Source = [label: string, url: string];
interface ServiceDetails { en: Paragraph[]; nl: Paragraph[]; fa: Paragraph[]; sources: Source[]; }

export const SERVICE_DETAILS: Record<string, ServiceDetails> = {
  "painting": {
    "sources": [
      [
        "GAMMA – muurverf",
        "https://www.gamma.nl/klusadvies/a/hoe-muur-verven"
      ],
      [
        "GAMMA – vliesbehang",
        "https://www.gamma.nl/klusadvies/a/vliesbehang-aanbrengen"
      ],
      [
        "Werkspot – behangkosten",
        "https://www.werkspot.nl/schilderen/prijzen-kosten/behangen-kamer"
      ]
    ],
    "en": [
      [
        "Give your rooms a fresh identity",
        "Interior painting and wallpaper can transform a room without changing its layout. A lighter palette can make a small room feel more open, while a deeper shade or a patterned feature wall can give a living room or bedroom a distinctive focal point."
      ],
      [
        "Paint or wallpaper?",
        "Paint is a versatile choice for walls and ceilings, particularly when you want a simple, uniform finish. Wallpaper adds pattern, relief or texture; non-woven varieties are practical for many interiors, and some are designed to be removed more easily when you next redecorate."
      ],
      [
        "Preparation makes the difference",
        "A smooth finish depends on the condition of the wall underneath. Loose coatings, small holes, uneven areas and differences in absorption need attention before painting or hanging wallpaper. We discuss the required preparation and suitable primer, paint or adhesive before work starts."
      ],
      [
        "Choose for everyday use",
        "The finish should suit the space as well as the design. In a frequently used hallway, a washable coating may be more practical than a delicate matt finish; in humid rooms, use products specifically intended for those conditions and address active damp first."
      ],
      [
        "What affects the price?",
        "The wall and ceiling area, previous finish, number of coats, wallpaper motif and awkward corners all influence the cost. For budgeting only, Dutch platform Werkspot’s 2026 guide estimates wallpaper installation labour at €6–€21/m², excluding materials; additional wall preparation can affect the total. This is not an RF Craft rate. We provide a free tailored quote after discussing the job."
      ]
    ],
    "nl": [
      [
        "Geef uw kamers een nieuw karakter",
        "Met schilderwerk en behang verandert de uitstraling van een ruimte zonder de indeling aan te passen. Lichte kleuren kunnen een kleine kamer ruimer laten ogen, terwijl een diepe kleur of een wand met een opvallend dessin juist sfeer en karakter toevoegt."
      ],
      [
        "Schilderen of behangen?",
        "Verf is veelzijdig voor wanden en plafonds, vooral als u een rustige, egale uitstraling wilt. Behang geeft extra dessin, reliëf of structuur; vliesbehang is in veel interieurs praktisch en bepaalde soorten zijn bij een volgende renovatie makkelijker te verwijderen."
      ],
      [
        "Voorbereiding maakt het verschil",
        "Een strak resultaat begint bij de toestand van de muur. Loszittende verf, kleine gaten, oneffenheden en verschillen in zuiging vragen aandacht voordat er wordt geschilderd of behangen. Vooraf bespreken we het voorwerk en welke primer, verf of lijm past."
      ],
      [
        "Kies voor dagelijks gebruik",
        "De afwerking moet niet alleen mooi zijn, maar ook bij het gebruik passen. In een drukke hal is afwasbare verf vaak praktischer dan een kwetsbare matte laag; in vochtige ruimten zijn daarvoor geschikte producten nodig en moet een bestaand vochtprobleem eerst worden aangepakt."
      ],
      [
        "Waar hangt de prijs van af?",
        "Oppervlakte, bestaande afwerking, aantal verflagen, behangpatroon en lastige hoeken beïnvloeden de kosten. Als indicatie noemt Werkspot in zijn prijsgids voor 2026 €6–€21 per m² aan arbeidskosten voor behangen, exclusief materiaal; extra voorwerk kan de totaalprijs beïnvloeden. Dit is geen RF Craft-tarief. Wij maken graag een gratis offerte op maat."
      ]
    ],
    "fa": [
      [
        "ظاهری تازه برای فضای داخلی",
        "نقاشی ساختمان و نصب کاغذدیواری می‌تواند بدون تغییر نقشهٔ خانه، حس و ظاهر محیط را کاملاً عوض کند. رنگ‌های روشن فضا را بازتر نشان می‌دهند و یک دیوار با رنگ عمیق یا طرح متفاوت می‌تواند نقطهٔ جذاب پذیرایی یا اتاق خواب باشد."
      ],
      [
        "رنگ یا کاغذدیواری؟",
        "رنگ برای دیوار و سقف انتخابی انعطاف‌پذیر و مناسب ظاهر ساده و یکدست است. کاغذدیواری با طرح، نقش برجسته و بافت به فضا شخصیت می‌دهد؛ بعضی انواع کاغذدیواری نبافته نیز هنگام بازسازی بعدی راحت‌تر جدا می‌شوند."
      ],
      [
        "اهمیت آماده‌سازی زیرکار",
        "کیفیت نتیجه به وضعیت دیوار بستگی دارد. رنگ پوسته‌شده، سوراخ‌ها، ناهمواری‌ها و جذب نامساوی سطح باید پیش از اجرا بررسی شوند. پیش از شروع دربارهٔ زیرسازی و انتخاب آستر، رنگ یا چسب مناسب با شما هماهنگ می‌کنیم."
      ],
      [
        "انتخاب متناسب با استفاده",
        "زیبایی تنها معیار نیست؛ مثلاً برای راهروی پرتردد رنگ قابل شست‌وشو می‌تواند کاربردی‌تر از پوشش مات حساس باشد. در محیط مرطوب باید از محصولات مناسب همان شرایط استفاده کرد و علت نم‌زدگی موجود ابتدا برطرف شود."
      ],
      [
        "هزینه چگونه تعیین می‌شود؟",
        "متراژ دیوار و سقف، پوشش قبلی، تعداد لایه‌ها، طرح کاغذدیواری و پیچیدگی گوشه‌ها روی هزینه اثر دارند. برای آشنایی با بازار هلند، راهنمای ۲۰۲۶ Werkspot دستمزد تقریبی نصب کاغذدیواری را ۶ تا ۲۱ یورو به ازای مترمربع، بدون هزینهٔ مصالح، ذکر کرده است؛ زیرسازی اضافی می‌تواند هزینه را افزایش دهد. این نرخ RF Craft نیست؛ برآورد اختصاصی ما رایگان است."
      ]
    ]
  },
  "flooring": {
    "sources": [
      [
        "Quick-Step – vloerverwarming",
        "https://www.quick-step.nl/nl-nl/vloerverwarming"
      ],
      [
        "Quick-Step – bestaande vloer",
        "https://www.quick-step.nl/nl-nl/veelgestelde-vragen/laminaat/algemeen/mag-quick-step-laminaat-geinstalleerd-worden-boven-op-een-bestaande-vloer"
      ],
      [
        "Werkspot – parket",
        "https://www.werkspot.nl/vloeren-tegels/parket-leggen"
      ]
    ],
    "en": [
      [
        "A warmer look underfoot",
        "Parquet and laminate give a room the warmth and visual continuity of wood. In living rooms and bedrooms, the colours and grain can soften a modern interior and create a welcoming atmosphere, especially when the same flooring continues through adjoining rooms."
      ],
      [
        "Parquet, laminate or tiles?",
        "Real wood parquet has natural variation and some products can be refinished, depending on their construction and wear layer. Laminate offers a wide choice of wood-look finishes at different budgets, whereas ceramic tiles are often the practical choice in very wet rooms and can transfer underfloor heat efficiently."
      ],
      [
        "The foundation matters",
        "A stable, dry and sufficiently flat base helps prevent movement, noisy boards and uneven joints. We assess whether the existing floor can stay, whether levelling is needed, and which underlay is compatible with your chosen flooring. In apartments, building or association rules about impact noise also matter."
      ],
      [
        "Layout and finishing",
        "Straight planks give a clean, calm appearance; herringbone creates a more decorative pattern and generally takes more time to install. Skirting, transitions, door clearance and the interaction with underfloor heating should be considered before material is ordered."
      ],
      [
        "What affects the price?",
        "The area, material, laying pattern, removal, preparation and skirting influence the total. Dutch platform Werkspot gives €30–€100/m² as a general wooden-floor budget including labour and materials. That is an independent indication, not our price; we assess the room and prepare a free quote for your specific flooring."
      ]
    ],
    "nl": [
      [
        "Een warme uitstraling onder uw voeten",
        "Parket en laminaat geven een ruimte de warme uitstraling en visuele samenhang van hout. In woon- en slaapkamers kunnen de kleuren en houtnerf een modern interieur verzachten, zeker als dezelfde vloer doorloopt naar aangrenzende kamers."
      ],
      [
        "Parket, laminaat of tegels?",
        "Echt parket heeft natuurlijke variatie en kan bij geschikte producten opnieuw worden afgewerkt, afhankelijk van opbouw en slijtlaag. Laminaat biedt houtlooks voor uiteenlopende budgetten. Keramische tegels zijn juist vaak praktisch in zeer natte ruimten en geleiden de warmte van vloerverwarming goed."
      ],
      [
        "De basis is belangrijk",
        "Een stabiele, droge en voldoende vlakke ondergrond helpt beweging, krakende planken en ongelijke naden voorkomen. We beoordelen of de bestaande vloer kan blijven, of egalisatie nodig is en welke ondervloer past. In appartementen zijn ook de eisen van het gebouw of de VvE aan contactgeluid van belang."
      ],
      [
        "Legpatroon en afwerking",
        "Rechte planken geven rust; visgraat is opvallender en kost doorgaans meer tijd om te leggen. Plinten, overgangen, ruimte onder de deuren en de combinatie met vloerverwarming verdienen aandacht voordat het materiaal wordt besteld."
      ],
      [
        "Waar hangt de prijs van af?",
        "De oppervlakte, het materiaal, legpatroon, verwijdering, voorbereiding en plinten bepalen samen de prijs. Werkspot noemt €30–€100 per m² als algemene indicatie voor een houten vloer inclusief arbeid en materiaal. Dit is geen RF Craft-tarief; na beoordeling ontvangt u een gratis offerte voor uw situatie."
      ]
    ],
    "fa": [
      [
        "گرما و زیبایی در کف خانه",
        "پارکت و لمینت حس گرم و یکپارچهٔ طرح چوب را به فضای داخلی می‌دهند. رنگ و رگه‌های چوب در پذیرایی و اتاق خواب جلوه‌ای دلنشین ایجاد می‌کنند، به‌خصوص وقتی کفپوش چند فضای متصل به هم هماهنگ باشد."
      ],
      [
        "پارکت، لمینت یا سرامیک؟",
        "پارکت چوبی رگه‌های طبیعی دارد و در بعضی انواع، بسته به ساختار و ضخامت لایهٔ رویی، امکان نوسازی سطح وجود دارد. لمینت تنوع طرح و بودجهٔ خوبی دارد. سرامیک در فضاهای بسیار مرطوب اغلب کاربردی‌تر است و انتقال گرمای گرمایش از کف نیز معمولاً در آن مناسب است."
      ],
      [
        "زیرسازی، پایهٔ یک اجرای خوب",
        "سطح پایدار، خشک و صاف به جلوگیری از حرکت کفپوش، صدا و ناهماهنگی درزها کمک می‌کند. بررسی می‌کنیم کف قبلی قابل حفظ است یا نیاز به تراز کردن دارد و زیرلایهٔ مناسب چیست. در آپارتمان‌ها مقررات ساختمان دربارهٔ انتقال صدای ضربه نیز اهمیت دارد."
      ],
      [
        "چیدمان و جزئیات اجرا",
        "طرح ساده فضای آرام‌تری ایجاد می‌کند؛ طرح جناغی جلوهٔ دکوراتیو دارد و معمولاً زمان بیشتری برای نصب می‌خواهد. قرنیز، اتصال بین اتاق‌ها، ارتفاع زیر در و سازگاری با گرمایش از کف باید پیش از سفارش مصالح مشخص شوند."
      ],
      [
        "هزینه چگونه تعیین می‌شود؟",
        "متراژ، نوع چوب یا لمینت، الگوی نصب، برداشتن کف قبلی، زیرسازی و قرنیز عوامل اصلی هستند. Werkspot برای کف چوبی در بازار هلند حدود ۳۰ تا ۱۰۰ یورو بر مترمربع شامل اجرت و مصالح ذکر می‌کند. این نرخ RF Craft نیست؛ پس از بررسی محل، برآورد رایگان مخصوص پروژه‌تان تهیه می‌کنیم."
      ]
    ]
  },
  "kitchen": {
    "sources": [
      [
        "IKEA – fronten vervangen",
        "https://www.ikea.com/nl/nl/circular/repair/vervang-je-lade-of-deurfront-pub7e3709f0/"
      ],
      [
        "IKEA – keukenonderdelen",
        "https://www.ikea.com/nl/nl/customer-service/knowledge/articles/e923a37e-c0d1-4356-8260-509a8b8993ee.html"
      ],
      [
        "Werkspot – keuken wrappen",
        "https://www.werkspot.nl/keuken/prijzen-kosten/kosten-keuken-wrappen"
      ]
    ],
    "en": [
      [
        "A new kitchen look without demolition",
        "Kitchen cabinet refacing means updating the visible surfaces while keeping the existing cabinet bodies and layout when they are sound. New colour, fronts and handles can change the whole character of a kitchen without the disruption of a complete replacement."
      ],
      [
        "When is refacing the smart choice?",
        "If the layout works for you and the cabinet frames are dry, stable and in good condition, keeping them can save material, time and money. If there is swollen MDF, serious water damage, failed cabinet structures or an impractical layout, repairs or replacement may be a better investment."
      ],
      [
        "Wrapping or replacing the fronts",
        "Wrapping uses a specialist decorative film applied to suitable smooth existing fronts. Replacement fronts offer more freedom in design, profile or material, while retaining the cabinet boxes; correctly measured fronts and properly adjusted hinges are essential. MDF edges and surfaces need an appropriate protective finish, especially near water and heat."
      ],
      [
        "A coordinated finish",
        "We look at the fronts, visible side panels, plinths, handles and hinges together, so renewed parts look intentional rather than patched in. You can choose a contemporary matt colour, a warm wood effect or another suitable finish, with existing worktop and appliances retained if they are in good shape."
      ],
      [
        "How much can it cost?",
        "Number and shape of fronts, their condition, selected finish, hardware and extra panels determine the cost. For context, Werkspot’s 2026 Dutch guide puts a standard kitchen wrap at about €700–€2,500 including film, labour and VAT, excluding extra repairs or parts. This is a market guide, not an RF Craft price. A free personalised quote follows assessment."
      ]
    ],
    "nl": [
      [
        "Een nieuwe keukenlook zonder sloop",
        "Bij het vernieuwen van keukenfronten veranderen we de zichtbare delen, terwijl de bestaande kastrompen en indeling behouden kunnen blijven als ze in goede staat zijn. Een andere kleur, nieuwe fronten en grepen kunnen de keuken ingrijpend veranderen zonder de overlast van complete vervanging."
      ],
      [
        "Wanneer is vernieuwen verstandig?",
        "Als de indeling bevalt en de kasten droog, stabiel en stevig zijn, kan hergebruik materiaal, tijd en geld besparen. Bij opgezwollen MDF, ernstige waterschade, beschadigde rompconstructies of een onpraktische indeling is herstel of vervanging soms een betere investering."
      ],
      [
        "Wrappen of nieuwe fronten",
        "Bij wrappen wordt geschikte folie op gladde, bestaande fronten aangebracht. Nieuwe fronten geven meer vrijheid in profiel, materiaal en stijl, terwijl de kasten behouden blijven; nauwkeurig inmeten en goed afstellen van scharnieren zijn belangrijk. MDF-randen en oppervlakken vragen een passende beschermende afwerking, zeker bij water en warmte."
      ],
      [
        "Een samenhangend geheel",
        "We kijken naar de fronten, zichtbare zijpanelen, plinten, grepen en scharnieren als geheel, zodat vernieuwde delen goed bij elkaar passen. Denk aan een rustige matte kleur, een warme houtlook of een andere geschikte afwerking, waarbij het bestaande werkblad en de apparatuur kunnen blijven als ze nog goed zijn."
      ],
      [
        "Wat kan het kosten?",
        "Aantal, vorm en staat van de fronten, de afwerking, het beslag en extra panelen bepalen de prijs. Ter oriëntatie noemt Werkspot voor 2026 €700–€2.500 voor het wrappen van een standaardkeuken, inclusief folie, arbeid en btw, zonder herstelwerk of extra onderdelen. Dit is geen RF Craft-tarief. Na beoordeling maken wij een gratis offerte."
      ]
    ],
    "fa": [
      [
        "آشپزخانه‌ای تازه بدون تخریب کامل",
        "ریفیسینگ کابینت یعنی نوسازی بخش‌های قابل مشاهده و حفظ بدنه و چیدمان کابینت‌ها، به شرط سالم بودن آن‌ها. تغییر رنگ، درها و دستگیره‌ها می‌تواند ظاهر آشپزخانه را متحول کند، بدون دردسر تعویض کامل."
      ],
      [
        "چه زمانی ریفیسینگ انتخاب هوشمندانه است؟",
        "اگر چیدمان آشپزخانه مناسب است و بدنه‌ها خشک، سالم و محکم هستند، حفظ آن‌ها می‌تواند در مصرف مصالح، زمان و هزینه صرفه‌جویی کند. MDF بادکرده، آب‌خوردگی شدید، آسیب ساختاری یا چیدمان نامناسب ممکن است نیاز به تعمیر جدی یا تعویض داشته باشد."
      ],
      [
        "روکش کردن یا تعویض درها؟",
        "در روش روکش، فویل مخصوص روی سطح صاف و مناسب درهای فعلی اجرا می‌شود. تعویض درها امکان انتخاب طرح، جنس و فرم متفاوت را می‌دهد و بدنه حفظ می‌شود؛ اندازه‌گیری دقیق و تنظیم درست لولاها ضروری است. لبه‌ها و سطح MDF به پوشش مناسب در برابر رطوبت و گرما نیاز دارند."
      ],
      [
        "هماهنگی جزئیات",
        "به درها، پنل‌های جانبی، پاخور، دستگیره و لولاها به‌صورت یک مجموعه نگاه می‌کنیم تا نتیجه یکپارچه باشد. می‌توانید رنگ مات مدرن، طرح چوب گرم یا پوشش مناسب دیگری انتخاب کنید و در صورت سالم بودن، صفحه و وسایل آشپزخانه را نگه دارید."
      ],
      [
        "هزینهٔ ریفیسینگ چقدر است؟",
        "تعداد و فرم درها، وضعیت سطح، نوع پوشش، یراق‌آلات و پنل‌های اضافی روی قیمت اثر دارند. راهنمای ۲۰۲۶ Werkspot برای روکش فویلی یک آشپزخانهٔ استاندارد در هلند حدود ۷۰۰ تا ۲۵۰۰ یورو شامل فویل، اجرت و مالیات (بدون تعمیر و قطعات اضافی) ذکر می‌کند. این قیمت RF Craft نیست؛ برآورد دقیق پس از بررسی رایگان است."
      ]
    ]
  },
  "ceiling": {
    "sources": [
      [
        "Gyproc – verlaagd plafond",
        "https://klussenmet.gyproc.nl/klussen/hoe-maak-ik-een-verlaagd-plafond"
      ],
      [
        "Gyproc – plafondplaten",
        "https://klussenmet.gyproc.nl/producten/gipsplaten/gyproc-plafondplaat"
      ],
      [
        "Werkspot – plafondkosten",
        "https://www.werkspot.nl/stucen/prijzen-kosten/plafonds-plaatsen-verlagen"
      ]
    ],
    "en": [
      [
        "Create a clean architectural finish",
        "A well-designed plasterboard ceiling can make a room look calm and contemporary, soften visual clutter and conceal suitable services. It can also introduce a recessed border or a feature above the dining table without having to redecorate the entire room."
      ],
      [
        "Hidden light changes the mood",
        "Indirect LED light can highlight a wall or perimeter without exposing the light source. Combine it with appropriate task lighting for kitchens or workspaces, and choose colour temperature and controls according to how you use the room. Accessible power supplies and safe electrical installation are important."
      ],
      [
        "Function as well as appearance",
        "A suspended ceiling creates a cavity that may accommodate wiring and, with the right system, improve acoustic comfort or other performance. The result depends on the complete construction and existing building, not simply on adding a sheet of plasterboard. Room height and ventilation must be considered."
      ],
      [
        "Finish and preparation",
        "The ceiling system must be appropriate for the span, loads and existing structure. Joint finishing, suitable plaster and primer help achieve a smooth appearance before painting; we discuss edges, lighting positions and the required preparation before starting. Structural or electrical work requiring a specialist must be addressed separately."
      ],
      [
        "What affects the price?",
        "Ceiling area, height, shape, board system, plaster finish and lighting details all influence cost. Werkspot’s 2026 guide lists €55–€70/m² for a suspended plasterboard ceiling, including VAT and excluding finishing; lighting may cost extra. It is an independent budgeting guide, not our rate. Request a free quote for your ceiling design."
      ]
    ],
    "nl": [
      [
        "Een rustige, strakke afwerking",
        "Een goed ontworpen gipsplafond kan een ruimte modern en rustig laten ogen, storende details wegnemen en geschikte leidingen aan het zicht onttrekken. Ook een verlaagde omlijsting of accent boven de eettafel is mogelijk zonder de hele kamer te veranderen."
      ],
      [
        "Verborgen licht bepaalt de sfeer",
        "Indirecte ledverlichting benadrukt een wand of rand zonder dat de lichtbron zichtbaar is. Combineer dit met passend werklicht in keuken of werkruimte; kleurtemperatuur en bediening sluiten aan op het gebruik. Bereikbare voedingen en veilige elektrische installatie zijn belangrijk."
      ],
      [
        "Niet alleen voor het uiterlijk",
        "Een verlaagd plafond creëert ruimte voor bijvoorbeeld bekabeling en kan met het juiste systeem bijdragen aan akoestisch comfort of andere prestaties. Dit hangt af van de volledige constructie en het gebouw, niet alleen van een gipsplaat. Houd ook rekening met plafondhoogte en ventilatie."
      ],
      [
        "Voorbereiding en afwerking",
        "Het plafondsysteem moet passen bij de overspanning, belasting en bestaande constructie. Nette voegafwerking, geschikt stucwerk en primer dragen bij aan een glad resultaat voor het schilderen. We bespreken randen, lichtposities en het voorwerk vooraf. Werk waarvoor een constructief of elektrisch specialist nodig is, wordt afzonderlijk afgestemd."
      ],
      [
        "Waar hangt de prijs van af?",
        "Oppervlakte, hoogte, vorm, type plaatwerk, stucwerk en verlichting bepalen de kosten. Werkspot noemt in zijn gids voor 2026 €55–€70 per m² voor een verlaagd plafond van gipskarton, inclusief btw en exclusief afwerking; verlichting kan apart worden berekend. Dit is geen RF Craft-tarief. Vraag een gratis offerte aan voor uw ontwerp."
      ]
    ],
    "fa": [
      [
        "سقفی صاف با طراحی مدرن",
        "سقف کناف با طراحی مناسب، فضای داخلی را منظم و مدرن نشان می‌دهد و می‌تواند تأسیسات مناسب را از دید پنهان کند. همچنین امکان ایجاد قاب فرورفته یا طرحی ویژه بالای میز غذاخوری را بدون بازسازی تمام اتاق فراهم می‌کند."
      ],
      [
        "نور مخفی و تغییر حال‌وهوای فضا",
        "نور غیرمستقیم LED لبهٔ سقف یا دیوار را روشن می‌کند، بدون اینکه منبع نور مستقیماً دیده شود. در آشپزخانه یا محل کار، نور کاربردی را هم در نظر بگیرید و رنگ نور و کنترل آن را متناسب با استفاده انتخاب کنید. نصب ایمن برق و دسترسی به تجهیزات ضروری است."
      ],
      [
        "کاربرد در کنار زیبایی",
        "فضای خالی پشت سقف کاذب ممکن است برای عبور کابل مناسب باشد و با سیستم درست به آسایش صوتی یا سایر خصوصیات فضا کمک کند. نتیجه به کل ساختار و وضعیت ساختمان بستگی دارد، نه صرفاً نصب صفحهٔ گچی. ارتفاع مفید و تهویه نیز باید بررسی شوند."
      ],
      [
        "زیرسازی و پرداخت نهایی",
        "نوع سیستم سقف باید با دهانه، بار و سازهٔ موجود سازگار باشد. درزگیری درست، گچکاری و آستر مناسب باعث می‌شوند سطح پیش از نقاشی صاف‌تر شود. قبل از شروع دربارهٔ لبه‌ها، محل روشنایی و آماده‌سازی توافق می‌کنیم؛ کار سازه‌ای یا برقی تخصصی جداگانه بررسی می‌شود."
      ],
      [
        "هزینه چگونه تعیین می‌شود؟",
        "متراژ، ارتفاع، شکل سقف، نوع صفحه، گچکاری و جزئیات نورپردازی بر هزینه اثر می‌گذارند. راهنمای ۲۰۲۶ Werkspot برای سقف کاذب گچ‌برگ حدود ۵۵ تا ۷۰ یورو بر مترمربع ذکر کرده است؛ مالیات بر ارزش افزوده لحاظ شده، اما نازک‌کاری در این مبلغ نیست و نورپردازی ممکن است جداگانه محاسبه شود. این نرخ RF Craft نیست؛ برآورد مخصوص طرح شما رایگان است."
      ]
    ]
  },
  "tiling": {
    "sources": [
      [
        "Schlüter – waterproofing",
        "https://eu.schluter.com/en-GB/waterproofing-224/e/22011/kerdi-200"
      ],
      [
        "Schlüter – wet areas",
        "https://www.schluter.com/schluter-us/en_US/blog-waterproofing-membrane-for-a-shower"
      ],
      [
        "Werkspot – tegelwerk",
        "https://www.werkspot.nl/vloeren-tegels/prijzen-kosten/wand-vloertegels-zetten"
      ]
    ],
    "en": [
      [
        "A durable and practical surface",
        "Wall and floor tiles are a popular choice for kitchens, bathrooms and toilets because suitable ceramic and porcelain tiles are hard-wearing and easy to maintain. A new combination of tile colour, size and grout can make even a small space look considered and modern."
      ],
      [
        "Choose the right tile for the room",
        "A tile for a decorative wall does not necessarily meet the requirements of a wet floor. Consider slip resistance, texture, how easily the surface can be cleaned and the type of traffic. Larger tiles give fewer visible grout lines, while smaller formats can suit more detailed patterns and shower slopes."
      ],
      [
        "Protection behind the surface",
        "Tiles and grout alone do not form a complete waterproof system. In shower and other wet areas, a suitable substrate, appropriate waterproofing where required, sealed junctions and drainage details are essential. Hidden moisture damage should be dealt with before the new finish is installed."
      ],
      [
        "Installation and clean finishing",
        "Careful layout reduces awkward narrow cuts and makes joints look consistent. The installer checks the substrate, uses adhesives and grout suitable for the tile and location, and plans corners and movement joints. The finished surface needs the appropriate curing time before normal use."
      ],
      [
        "What affects the price?",
        "The dimensions, tile material and format, pattern, cutting, removal, preparation and any waterproofing all affect the cost. Werkspot’s Dutch guide lists typical tiler labour at around €30–€55 per hour; tiles and additional materials or work can add to that. This is not an RF Craft rate. We provide a free estimate based on your project."
      ]
    ],
    "nl": [
      [
        "Een duurzame, praktische afwerking",
        "Wand- en vloertegels zijn geliefd in keukens, badkamers en toiletten omdat geschikte keramische en porseleinen tegels slijtvast en onderhoudsvriendelijk zijn. Een nieuwe combinatie van kleur, formaat en voeg kan zelfs een kleine ruimte een verzorgde, moderne uitstraling geven."
      ],
      [
        "De juiste tegel voor de ruimte",
        "Een decoratieve wandtegel voldoet niet automatisch aan de eisen van een natte vloer. Let op stroefheid, structuur, schoonmaakgemak en gebruiksintensiteit. Grote tegels geven minder zichtbare voegen; kleine formaten kunnen handig zijn voor gedetailleerde patronen en het afschot in een douche."
      ],
      [
        "Bescherming achter het tegelwerk",
        "Tegels en voegen vormen op zichzelf geen volledig waterdicht systeem. In douches en andere natte zones zijn een geschikte ondergrond, waar nodig afdichting, goed afgewerkte aansluitingen en afvoer belangrijk. Bestaande vochtschade moet eerst worden aangepakt."
      ],
      [
        "Plaatsing en nette details",
        "Met een doordacht patroon voorkomt u onhandige smalle passtukken en blijven voegen mooi verdeeld. De tegelzetter controleert de ondergrond, kiest geschikte lijm en voegmiddel en houdt rekening met hoeken en bewegingsvoegen. Na plaatsing moet de afwerking voldoende uitharden."
      ],
      [
        "Waar hangt de prijs van af?",
        "Oppervlakte, materiaal en formaat, legpatroon, snijwerk, verwijderen, voorwerk en eventuele afdichting bepalen het bedrag. Werkspot noemt voor tegelzetters circa €30–€55 per uur als algemene arbeidsindicatie; tegels en aanvullende materialen of werkzaamheden komen daar mogelijk bij. Dit is geen RF Craft-tarief. Vraag een gratis offerte op maat."
      ]
    ],
    "fa": [
      [
        "پوششی بادوام و کاربردی",
        "کاشی دیوار و کف از انتخاب‌های رایج برای آشپزخانه، حمام و سرویس بهداشتی است؛ انواع مناسب سرامیکی و پرسلان در برابر استفادهٔ روزمره مقاوم و تمیز کردنشان آسان است. ترکیب رنگ، اندازه و بندکشی حتی فضای کوچک را مدرن و مرتب نشان می‌دهد."
      ],
      [
        "انتخاب کاشی متناسب با فضا",
        "کاشی تزئینی دیوار لزوماً برای کف خیس مناسب نیست. میزان لغزندگی، بافت، سهولت نظافت و تردد را بررسی کنید. کاشی بزرگ بندهای کمتری دارد و کاشی کوچک برای بعضی طرح‌ها و شیب کف دوش مناسب‌تر است."
      ],
      [
        "محافظت زیر کاشی",
        "کاشی و بندکشی به‌تنهایی یک سیستم کاملاً آب‌بند ایجاد نمی‌کنند. در حمام و بخش‌های خیس، زیرکار مناسب، آب‌بندی لازم، اتصال‌های درست و مسیر تخلیهٔ آب اهمیت دارند. آسیب ناشی از نم و رطوبت باید پیش از نصب رفع شود."
      ],
      [
        "اجرا و ظرافت در جزئیات",
        "چیدمان حساب‌شده از برش‌های نامناسب و درزهای ناهماهنگ جلوگیری می‌کند. زیرکار، چسب و بندکشی متناسب با محل و نوع کاشی بررسی می‌شوند و برای گوشه‌ها و درزهای حرکتی برنامه‌ریزی می‌شود. بعد از اجرا باید زمان لازم برای خشک و محکم شدن مصالح رعایت شود."
      ],
      [
        "هزینه چگونه تعیین می‌شود؟",
        "متراژ، جنس و اندازهٔ کاشی، الگو، تعداد برش‌ها، جمع‌آوری پوشش قبلی، زیرسازی و آب‌بندی در قیمت تأثیر دارند. Werkspot برای اجرت کاشی‌کار در هلند حدود ۳۰ تا ۵۵ یورو در ساعت ذکر می‌کند و مصالح و کارهای اضافه ممکن است جدا باشند. این نرخ RF Craft نیست؛ برآورد پروژهٔ شما رایگان است."
      ]
    ]
  },
  "smalljobs": {
    "sources": [
      [
        "IKEA – veilig bevestigen",
        "https://www.ikea.com/nl/nl/customer-service/product-support/zet-vast-samen-maken-we-thuis-veiliger-pubd4bb3601/"
      ],
      [
        "GAMMA – montageservice",
        "https://www.gamma.nl/klusservice/meubels"
      ],
      [
        "Werkspot – klusjesman",
        "https://www.werkspot.nl/algemene-klussen/prijzen-kosten/klusjesman-prijs-per-uur"
      ]
    ],
    "en": [
      [
        "Small changes with everyday impact",
        "You do not need a full renovation to make a home work better. Assembling a new wardrobe, improving laundry-room storage or replacing a worn tap can save space, restore convenience and make everyday routines easier."
      ],
      [
        "Furniture that fits your space",
        "Flat-pack furniture and simple cupboards are useful solutions when the dimensions, layout and access are planned first. Careful assembly and alignment make doors and drawers work as intended; anchoring where specified by the manufacturer is important to prevent furniture tipping."
      ],
      [
        "Refresh small fixtures",
        "A tired tap or a poorly working fitting can undermine an otherwise tidy room. Replacing compatible fixtures can restore function and update the look without changing the entire room. The existing connections and condition should be checked; more complex plumbing or electrical work may require a specialist."
      ],
      [
        "Combine tasks in one visit",
        "A short list of small jobs often makes it easier to plan a visit, organise parts and avoid repeated set-up. Send measurements, product model details if relevant and a few photos, so we can understand which jobs are feasible together and what materials are needed."
      ],
      [
        "What affects the price?",
        "Time, complexity, materials and accessibility influence the price, along with any agreed travel or extra preparation. Werkspot’s Dutch guide describes common hourly handyman rates roughly from €30–€50 depending on experience; this is a market reference, not RF Craft’s rate. We agree the scope and provide a free tailored quote."
      ]
    ],
    "nl": [
      [
        "Kleine veranderingen, dagelijks gemak",
        "Een complete verbouwing is niet nodig om uw woning beter te laten functioneren. Een nieuwe kast monteren, de wasruimte slimmer indelen of een versleten kraan vervangen kan ruimte, gemak en een verzorgde uitstraling opleveren."
      ],
      [
        "Meubels passend bij uw woning",
        "Zelfbouwmeubels en eenvoudige kasten zijn handig als afmetingen, indeling en bereikbaarheid eerst goed zijn bekeken. Zorgvuldige montage en afstelling laten deuren en laden goed werken; om kantelen te voorkomen is bevestiging aan de wand volgens de instructies van de fabrikant belangrijk."
      ],
      [
        "Vernieuw kleine onderdelen",
        "Een oude kraan of slecht werkend onderdeel kan in een nette ruimte toch hinderlijk zijn. Een passend nieuw onderdeel kan de functie herstellen zonder de hele ruimte te vervangen. De bestaande aansluitingen en toestand moeten beoordeeld worden; complexer loodgieters- of elektrawerk kan een specialist vereisen."
      ],
      [
        "Combineer meerdere klussen",
        "Een lijstje met kleine werkzaamheden maakt het makkelijker een bezoek te plannen, materialen klaar te zetten en herhaald opstartwerk te beperken. Stuur maten, eventuele productgegevens en enkele foto's; dan kunnen we bekijken welke klussen samen uitvoerbaar zijn en welke onderdelen nodig zijn."
      ],
      [
        "Waar hangt de prijs van af?",
        "Tijd, complexiteit, materiaal en bereikbaarheid tellen mee, evenals eventuele afgesproken reis- of voorbereidingskosten. Werkspot noemt als algemene Nederlandse indicatie ongeveer €30–€50 per uur, afhankelijk van ervaring. Dit is geen RF Craft-tarief; we bespreken de omvang en maken een gratis offerte op maat."
      ]
    ],
    "fa": [
      [
        "تغییرات کوچک، راحتی بیشتر",
        "برای کاربردی‌تر شدن خانه همیشه نیازی به بازسازی کامل نیست. مونتاژ کمد، نظم دادن به فضای لاندری‌روم یا تعویض شیر آب فرسوده می‌تواند استفادهٔ روزمره را آسان‌تر کند و ظاهر مرتب‌تری به خانه بدهد."
      ],
      [
        "مبلمان متناسب با فضا",
        "مونتاژ مبلمان آماده و ساخت کمد ساده زمانی نتیجهٔ بهتری دارد که ابعاد، چیدمان و مسیر دسترسی از قبل مشخص شوند. تنظیم دقیق درها و کشوها به عملکرد درست کمک می‌کند؛ برای جلوگیری از واژگونی نیز مهار مبلمان طبق دستور سازنده مهم است."
      ],
      [
        "نوسازی تجهیزات کوچک",
        "شیر قدیمی یا اتصالاتی که خوب کار نمی‌کنند، راحتی استفاده از یک فضای تمیز را کاهش می‌دهند. تعویض قطعهٔ سازگار بدون تغییر کل فضا می‌تواند کاربرد و ظاهر را بهتر کند. وضعیت اتصالات موجود بررسی می‌شود و کارهای پیچیدهٔ لوله‌کشی یا برق ممکن است به متخصص نیاز داشته باشند."
      ],
      [
        "چند کار در یک نوبت",
        "اگر چند کار کوچک دارید، فهرست کردن آن‌ها به برنامه‌ریزی بهتر، آماده کردن قطعات و کاهش آماده‌سازی تکراری کمک می‌کند. اندازه‌ها، مدل محصول و چند عکس بفرستید تا بتوانیم کارهای قابل انجام در یک نوبت و مصالح موردنیاز را بررسی کنیم."
      ],
      [
        "هزینه چگونه تعیین می‌شود؟",
        "زمان، پیچیدگی، قطعات، دسترسی و هزینهٔ رفت‌وآمد یا آماده‌سازی توافق‌شده در مبلغ اثر دارند. Werkspot برای خدمات عمومی در هلند حدود ۳۰ تا ۵۰ یورو در ساعت بسته به تجربه ذکر می‌کند. این نرخ RF Craft نیست؛ پس از مشخص شدن کار، برآورد رایگان ارائه می‌شود."
      ]
    ]
  },
  "upholstery": {
    "sources": [
      [
        "Kärcher – stoffering reinigen",
        "https://www.karcher.com/nl/nl/home-garden/know-how/stoffering-reinigen-c831"
      ],
      [
        "HEMA – bank reinigen",
        "https://www.hema.nl/inspiratie/huishouden/schoonmaken/bank-reinigen"
      ]
    ],
    "en": [
      [
        "Give well-loved furniture a fresh start",
        "Sofas, armchairs and dining chairs gradually collect dust, crumbs, body oils and everyday marks. A suitable deep clean can refresh their appearance and help you enjoy furniture you already own rather than immediately considering replacement."
      ],
      [
        "More than a quick vacuum",
        "Vacuuming loose dirt is useful, but a deeper upholstery clean may help remove residues held in the fabric. With upholstery equipment, an appropriate cleaning solution can be applied and extracted together with loosened dirt, depending on the material. Steam is an option only where the textile and its care instructions allow it."
      ],
      [
        "Care for the fabric first",
        "Cotton, velvet, synthetic fibres and mixed fabrics can react differently to moisture and heat. Before choosing a method, check the manufacturer’s care label, condition and colour stability and, where appropriate, test in an inconspicuous area. Leather and delicate textiles require a different approach."
      ],
      [
        "Realistic stain and drying expectations",
        "Fresh stains and ordinary soiling are often easier to treat than long-set marks, dye transfer or existing discolouration. Complete removal cannot be guaranteed. Drying depends on the fabric, amount of moisture and ventilation; allow furniture to dry thoroughly before normal use."
      ],
      [
        "What affects the price?",
        "The number of seats or chairs, size, fabric, condition, stain treatment and access all influence the estimate. For an accurate quote, send your town or postcode, the items to be cleaned and ideally a photo of the furniture and care label. We can then prepare a free quote for your particular job."
      ]
    ],
    "nl": [
      [
        "Geef geliefde meubels een frisse start",
        "Banken, fauteuils en eetkamerstoelen verzamelen na verloop van tijd stof, kruimels, huidvet en gebruikssporen. Een passende dieptereiniging kan de uitstraling opfrissen, zodat u langer plezier kunt hebben van uw bestaande meubels in plaats van ze meteen te vervangen."
      ],
      [
        "Meer dan alleen stofzuigen",
        "Los vuil wegzuigen is nuttig, maar dieptereiniging kan helpen resten in de bekleding te verwijderen. Met geschikte meubelreinigingsapparatuur kan afhankelijk van de stof een reinigingsmiddel worden aangebracht en met losgemaakt vuil worden afgezogen. Stoom is alleen een optie als het materiaal en het onderhoudsvoorschrift dit toelaten."
      ],
      [
        "Zorg eerst voor de stof",
        "Katoen, velours, synthetische vezels en mengsels reageren verschillend op vocht en warmte. Bekijk het onderhoudsetiket, de staat en kleurechtheid en test waar nodig op een onopvallende plek voordat een methode wordt gekozen. Leer en kwetsbaar textiel vragen een andere aanpak."
      ],
      [
        "Realistische verwachtingen",
        "Verse vlekken en normaal gebruiksvuil zijn vaak makkelijker te behandelen dan oude ingedroogde vlekken, afgevingen of bestaande verkleuringen. Volledige verwijdering is niet te garanderen. Droogtijd hangt af van stof, hoeveelheid vocht en ventilatie; laat meubels goed drogen voordat u ze weer gebruikt."
      ],
      [
        "Waar hangt de prijs van af?",
        "Het aantal zitplaatsen of stoelen, afmetingen, stof, staat, vlekbehandeling en bereikbaarheid bepalen de kosten. Stuur voor een passende offerte uw woonplaats of postcode, welke meubels gereinigd moeten worden en zo mogelijk een foto van de meubels en het onderhoudsetiket. Wij geven u graag een gratis offerte op maat."
      ]
    ],
    "fa": [
      [
        "تازگی دوباره برای مبلمان خانه",
        "مبل، صندلی ناهارخوری و مبلمان تک‌نفره به‌مرور گردوغبار، خرده‌ریز، چربی و آثار استفاده را جذب می‌کنند. شست‌وشوی مناسب و عمقی می‌تواند ظاهر آن‌ها را تازه کند تا به جای فکر کردن به تعویض فوری، از مبلمان فعلی مدت بیشتری استفاده کنید."
      ],
      [
        "فراتر از جارو کشیدن معمولی",
        "جارو کشیدن برای جمع‌آوری آلودگی سطحی مفید است اما تمیزکاری عمقی ممکن است به خارج شدن آلودگی از بافت پارچه کمک کند. بسته به جنس روکش، دستگاه مخصوص می‌تواند محلول مناسب را همراه با آلودگی جداشده مکش کند. بخارشویی فقط برای پارچه‌هایی مناسب است که دستور نگهداری آن را مجاز می‌داند."
      ],
      [
        "مراقبت متناسب با جنس پارچه",
        "پنبه، مخمل، الیاف مصنوعی و پارچه‌های ترکیبی واکنش متفاوتی به رطوبت و حرارت دارند. قبل از انتخاب روش، برچسب نگهداری، وضعیت و ثبات رنگ بررسی می‌شود و در صورت نیاز آزمایش روی قسمت نامرئی انجام می‌گیرد. چرم و پارچهٔ حساس روش متفاوتی نیاز دارند."
      ],
      [
        "انتظار واقع‌بینانه از لکه‌بری",
        "لکه‌های تازه و آلودگی معمولی اغلب راحت‌تر از لکه‌های قدیمی، رنگ‌گرفتگی یا تغییر رنگ دائمی تمیز می‌شوند. حذف کامل هر لکه تضمین‌شدنی نیست. زمان خشک شدن نیز به جنس، رطوبت و تهویه بستگی دارد و باید پیش از استفادهٔ دوباره، مبلمان کاملاً خشک شود."
      ],
      [
        "هزینه چگونه تعیین می‌شود؟",
        "تعداد نشیمن‌ها یا صندلی‌ها، اندازه، جنس پارچه، وضعیت آلودگی، لکه‌بری و دسترسی بر قیمت اثر دارند. برای برآورد دقیق، شهر یا کدپستی، تعداد و نوع مبلمان و در صورت امکان عکس مبلمان و برچسب نگهداری را بفرستید تا برآورد رایگان مخصوص کار شما تهیه شود."
      ]
    ]
  }
};

export const DETAIL_UI: Record<Language, { more: string; less: string; sources: string }> = {
  en: { more: 'More info', less: 'Show less', sources: 'Sources & further reading' },
  nl: { more: 'Meer info', less: 'Minder info', sources: 'Bronnen en meer informatie' },
  fa: { more: 'اطلاعات بیشتر', less: 'نمایش کمتر', sources: 'منابع و مطالعهٔ بیشتر' },
};
