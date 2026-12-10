import { Language, PortfolioItem, ServiceItem } from '../types';

/* ------------------------------------------------------------------ */
/* Business details: change contact data here only.                    */
/* ------------------------------------------------------------------ */
export const BUSINESS = {
  name: 'RF Craft',
  owner: 'Aref Soleymani',
  phoneDisplay: '+31 6 1416 7492',
  phoneHref: '+31614167492',
  whatsappNumber: '31614167492',
  telegramHandle: 'RFcraft73',
  email: 'rfcraft73@gmail.com',
  kvk: '99957922',
  btwId: 'NL005420979B31',
  registeredAddress: 'Burgersdijkstraat 20, 2522 WE Den Haag',
  googleReviewUrl:
    'https://search.google.com/local/writereview?placeid=ChIJ1yYVDXz9twMRzVmKjVXijGo',
};

/**
 * Quote requests are e-mailed to BUSINESS.email through FormSubmit (formsubmit.co).
 * The first request triggers a one-time activation e-mail to that address:
 * click "Activate Form" in it, after that every request arrives in the inbox.
 */
export const FORM_ENDPOINT = `https://formsubmit.co/ajax/${BUSINESS.email}`;

/* ------------------------------------------------------------------ */
/* Services                                                           */
/* ------------------------------------------------------------------ */
export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'painting',
    iconName: 'PaintRoller',
    imageUrl:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80',
    title: {
      nl: 'Binnenschilderwerk',
      en: 'Interior painting',
      fa: 'نقاشی داخلی ساختمان',
    },
    desc: {
      nl: 'Strak en egaal schilderwerk van wanden en plafonds, inclusief voorbereiding en afplakken.',
      en: 'Clean, even painting of walls and ceilings, including preparation and masking.',
      fa: 'رنگ‌آمیزی تمیز و یکدست دیوار و سقف، همراه با آماده‌سازی سطح و محافظت از اطراف.',
    },
    features: {
      nl: ['Wanden en plafonds', 'Gaten en scheuren vullen', 'Afplakken en afdekken', 'Netjes opgeleverd'],
      en: ['Walls and ceilings', 'Filling holes and cracks', 'Masking and covering', 'Clean handover'],
      fa: ['دیوار و سقف', 'پر کردن سوراخ‌ها و ترک‌ها', 'پوشاندن و محافظت از وسایل', 'تحویل تمیز'],
    },
  },
  {
    id: 'flooring',
    iconName: 'LayoutGrid',
    imageUrl:
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1000&q=80',
    title: {
      nl: 'Parket & vloeren',
      en: 'Parquet & flooring',
      fa: 'کف پارکت و کفپوش',
    },
    desc: {
      nl: 'Nauwkeurig leggen van parket en laminaat, met ondervloer en plinten.',
      en: 'Precise installation of parquet and laminate, with underlay and skirting boards.',
      fa: 'اجرای دقیق و تمیز پارکت و لمینت، همراه با زیرسازی و قرنیز.',
    },
    features: {
      nl: ['Parket en laminaat', 'Ondervloer', 'Rechte of visgraat patronen', 'Plinten en profielen'],
      en: ['Parquet and laminate', 'Underlay', 'Straight or herringbone patterns', 'Skirting and profiles'],
      fa: ['پارکت و لمینت', 'زیرسازی', 'طرح ساده یا جناغی', 'قرنیز و پروفیل'],
    },
  },
  {
    id: 'kitchen',
    iconName: 'Utensils',
    imageUrl:
      'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1000&q=80',
    title: {
      nl: 'Keukenkastjes & MDF vernieuwen',
      en: 'Kitchen cabinet & MDF refacing',
      fa: 'روکش کابینت و MDF آشپزخانه',
    },
    desc: {
      nl: 'Uw keuken als nieuw, zonder alles te vervangen: nieuwe fronten, folie of MDF-afwerking.',
      en: 'A new-look kitchen without full replacement: new fronts, wrapping or MDF finishing.',
      fa: 'نوسازی آشپزخانه بدون تعویض کامل: درِ جدید، روکش یا پوشش MDF.',
    },
    features: {
      nl: ['Nieuwe fronten', 'Folie of MDF-afwerking', 'Grepen en scharnieren', 'Minder kosten dan een nieuwe keuken'],
      en: ['New fronts', 'Wrapping or MDF finishing', 'Handles and hinges', 'Lower cost than a new kitchen'],
      fa: ['درهای جدید', 'روکش یا پوشش MDF', 'دستگیره و لولا', 'هزینهٔ کمتر از آشپزخانهٔ نو'],
    },
  },
  {
    id: 'ceiling',
    iconName: 'Lightbulb',
    imageUrl:
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1000&q=80',
    title: {
      nl: 'Plafonds, stucwerk & verborgen verlichting',
      en: 'Ceilings, plastering & hidden lighting',
      fa: 'سقف کناف، گچکاری و نور مخفی',
    },
    desc: {
      nl: 'Gipsplaten plafonds, strak stucwerk en sfeervolle verborgen ledverlichting in plafond en wand.',
      en: 'Drywall ceilings, smooth plastering and warm hidden LED lighting in ceilings and walls.',
      fa: 'سقف کناف، گچکاری صاف و نور مخفی LED در سقف و دیوار.',
    },
    features: {
      nl: ['Gipsplaten plafonds', 'Stucwerk', 'Verborgen ledstrips', 'Decoratieve details'],
      en: ['Drywall ceilings', 'Plastering', 'Hidden LED strips', 'Decorative details'],
      fa: ['سقف کناف', 'گچکاری', 'نوار LED مخفی', 'جزئیات دکوراتیو'],
    },
  },
  {
    id: 'tiling',
    iconName: 'Grid',
    imageUrl:
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1000&q=80',
    title: {
      nl: 'Tegelwerk',
      en: 'Wall & floor tiling',
      fa: 'کاشی‌کاری و سرامیک',
    },
    desc: {
      nl: 'Tegelwerk voor wand en vloer in badkamer, toilet en keuken.',
      en: 'Wall and floor tiling for bathrooms, toilets and kitchens.',
      fa: 'کاشی‌کاری دیوار و کف برای حمام، سرویس و آشپزخانه.',
    },
    features: {
      nl: ['Wand- en vloertegels', 'Badkamer en toilet', 'Keukenwand', 'Strak gevoegd'],
      en: ['Wall and floor tiles', 'Bathroom and toilet', 'Kitchen backsplash', 'Neat grouting'],
      fa: ['کاشی دیوار و کف', 'حمام و سرویس', 'بین کابینتی', 'بندکشی تمیز'],
    },
  },
  {
    id: 'smalljobs',
    iconName: 'Wrench',
    imageUrl:
      'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=1000&q=80',
    title: {
      nl: 'Kleine klussen',
      en: 'Small home jobs',
      fa: 'کارهای کوچک و روزمرهٔ خانه',
    },
    desc: {
      nl: 'Ook voor kleine klussen in huis: elke klus, groot of klein, met dezelfde zorg.',
      en: 'Small everyday jobs around the house too: every job, whatever its size, with the same care.',
      fa: 'انجام کارهای کوچک خانه: هر کار، در هر اندازه‌ای، با همان دقت.',
    },
    features: {
      nl: ['Eenvoudige kasten voor de wasruimte', 'Meubels monteren (bijv. IKEA)', 'Kranen plaatsen', 'Bidetsproeiers plaatsen'],
      en: ['Simple laundry-room cabinets', 'Furniture assembly (e.g. IKEA)', 'Installing taps', 'Installing bidet sprayers'],
      fa: ['ساخت کمد ساده برای لاندری‌روم', 'مونتاژ کمد و دراور (مانند ایکیا)', 'نصب شیرآلات', 'نصب شلنگ توالت'],
    },
  },
];

/* ------------------------------------------------------------------ */
/* Example photos: placeholders until real project photos are added.   */
/* ------------------------------------------------------------------ */
export const PORTFOLIO_DATA: PortfolioItem[] = [
  {
    id: 'p1',
    beforeImage:
      'https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?auto=format&fit=crop&w=1200&q=80',
    afterImage:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    title: { nl: 'Woonkamer vernieuwen', en: 'Living room makeover', fa: 'نوسازی سالن پذیرایی' },
    description: {
      nl: 'Schilderwerk, plafond met verborgen verlichting en een nieuwe parketvloer.',
      en: 'Painting, a ceiling with hidden lighting and a new parquet floor.',
      fa: 'نقاشی، سقف با نور مخفی و کف پارکت جدید.',
    },
  },
  {
    id: 'p2',
    beforeImage:
      'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=1200&q=80',
    afterImage:
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80',
    title: { nl: 'Badkamer tegelwerk', en: 'Bathroom tiling', fa: 'کاشی‌کاری حمام' },
    description: {
      nl: 'Nieuwe wand- en vloertegels in de badkamer.',
      en: 'New wall and floor tiles in the bathroom.',
      fa: 'کاشی جدید دیوار و کف حمام.',
    },
  },
  {
    id: 'p3',
    beforeImage:
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80',
    afterImage:
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
    title: { nl: 'Plafond met verborgen verlichting', en: 'Ceiling with hidden lighting', fa: 'سقف با نور مخفی' },
    description: {
      nl: 'Gipsplaten plafond met verborgen ledverlichting langs de randen.',
      en: 'Drywall ceiling with hidden LED lighting along the edges.',
      fa: 'سقف کناف با نوار LED مخفی در لبه‌ها.',
    },
  },
  {
    id: 'p4',
    beforeImage:
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80',
    afterImage:
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80',
    title: { nl: 'Wanddetails & sfeerverlichting', en: 'Wall details & accent lighting', fa: 'جزئیات دیوار و نورپردازی' },
    description: {
      nl: 'Decoratieve wandafwerking met verborgen sfeerverlichting.',
      en: 'Decorative wall finishing with hidden accent lighting.',
      fa: 'پوشش دکوراتیو دیوار با نور مخفی.',
    },
  },
  {
    id: 'p5',
    beforeImage:
      'https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?auto=format&fit=crop&w=1200&q=80',
    afterImage:
      'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80',
    title: { nl: 'Keuken & vloer', en: 'Kitchen & floor', fa: 'آشپزخانه و کف' },
    description: {
      nl: 'Vernieuwde keukenkastjes en een nieuwe vloer.',
      en: 'Refaced kitchen cabinets and a new floor.',
      fa: 'روکش کابینت آشپزخانه و کف جدید.',
    },
  },
];

/* ------------------------------------------------------------------ */
/* Interface text                                                     */
/* ------------------------------------------------------------------ */
const en = {
  meta: {
    title: 'RF Craft | Interior renovation & handyman in Limburg & Eindhoven',
  },
  nav: {
    brandName: 'RF Craft',
    brandSubtitle: 'Interior renovation & finishing',
    home: 'Home',
    services: 'Services',
    portfolio: 'Examples',
    whyUs: 'Why RF Craft',
    contact: 'Contact',
    cta: 'Free quote',
    languageLabel: 'Language',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
  },
  hero: {
    badge: '18+ years of construction and renovation experience',
    titleHighlight: 'Interior renovation & finishing',
    titleRest: 'in Limburg & Eindhoven',
    subtitle:
      'Interior painting, parquet flooring, kitchen cabinet and MDF refacing, ceilings with hidden lighting, tiling and small home jobs. Free consultation and quote.',
    ctaPrimary: 'Request a free quote',
    ctaSecondary: 'See examples',
    stat1Number: '18+',
    stat1Label: 'years of experience',
    stat2Number: 'VCA',
    stat2Label: 'safety certified',
    stat3Number: 'Free',
    stat3Label: 'consultation & quote',
    quickPhone: 'Call directly:',
  },
  services: {
    sectionBadge: 'Our services',
    sectionTitle: 'What we do',
    sectionSubtitle: 'Specialist interior work for homes and workplaces, done with high precision.',
    requestThisService: 'Request this service',
    priceLabel: 'Price',
    priceNote: 'Free quote after a visit',
  },
  beforeAfter: {
    badge: 'Before & after',
    beforeLabel: 'BEFORE',
    afterLabel: 'AFTER',
    dragHint: 'Drag the slider',
  },
  portfolio: {
    sectionBadge: 'Examples',
    sectionTitle: 'Examples of the work we do',
    sectionSubtitle: 'Sample photos for illustration. Photos of our own projects will follow soon.',
    sampleTag: 'Sample photo',
    compare: 'Compare before & after',
    enlarge: 'Enlarge photo',
  },
  whyUs: {
    sectionBadge: 'Why RF Craft',
    sectionTitle: 'Why work with us?',
    sectionSubtitle: 'Fine detail, quality work and clear agreements.',
    feature1Title: 'Direct contact with the craftsman',
    feature1Desc: 'You talk directly to the person who does the work. No middlemen.',
    feature2Title: 'Precision and clean work',
    feature2Desc: 'Careful preparation, neat finishing and a clean workplace every day.',
    feature3Title: 'Clear agreements',
    feature3Desc: 'We agree on the planning in advance and stick to it.',
    feature4Title: 'Transparent quote',
    feature4Desc: 'A free, clear quote before we start. No hidden costs.',
    processBadge: 'How it works',
    processTitle: '4 simple steps',
    steps: [
      { title: 'Free visit', desc: 'We look at the job together and take measurements.' },
      { title: 'Clear quote', desc: 'You receive a clear quote with labour, materials and planning.' },
      { title: 'Careful work', desc: 'The work is carried out with precision and care.' },
      { title: 'Clean handover', desc: 'We clean up and check the result together with you.' },
    ],
    credentials: [
      'VCA safety certified',
      'Liability insured (AVB)',
      'Registered with the Dutch Chamber of Commerce (KvK)',
      'Service in Dutch, English and Persian',
    ],
  },
  reviews: {
    sectionBadge: 'Reviews',
    sectionTitle: 'Worked with us?',
    sectionSubtitle: 'Your review helps other customers. Thank you for sharing your experience on Google.',
    cta: 'Leave a Google review',
  },
  contact: {
    sectionBadge: 'Contact',
    sectionTitle: 'Free consultation & quote',
    sectionSubtitle: 'Fill in the form, or message or call us to arrange a visit and get a price.',
    channelsTitle: 'Contact us directly',
    directCall: 'Phone',
    whatsapp: 'WhatsApp',
    whatsappSub: 'Send a message',
    telegram: 'Telegram',
    email: 'E-mail',
    areaTitle: 'Service area',
    areaText: 'Limburg province (Maastricht, Heerlen, Sittard-Geleen, Roermond, Venlo) and Eindhoven',
    hoursTitle: 'Working hours',
    hoursText: 'Monday to Friday, 08:00 to 17:00',
    formTitle: 'Request a free quote',
    formName: 'Name',
    formNamePh: 'Your name',
    formPhone: 'Phone number (WhatsApp)',
    formPhonePh: '06 12345678',
    formEmail: 'E-mail (optional)',
    formEmailPh: 'name@example.com',
    formService: 'Service',
    formServiceOther: 'Other / not sure yet',
    formArea: 'Approximate size (m², optional)',
    formAreaPh: 'e.g. 20',
    formMessage: 'Describe the job',
    formMessagePh: 'What needs to be done, where (town), and when would suit you?',
    consent: 'I agree that RF Craft uses my details to contact me about this request.',
    privacyLink: 'Privacy statement',
    formSubmit: 'Send request',
    submitting: 'Sending...',
    successTitle: 'Thank you, your request has been sent!',
    successText: 'We will contact you soon to arrange a visit.',
    successFollowUp: 'If you haven’t heard from us within 48 hours, please send us a WhatsApp message or call the number listed on this website.',
    newRequest: 'Send another request',
    errorText: 'Sending failed. Please try again, or send us a WhatsApp message or call.',
    waGreeting: 'Hello RF Craft, I would like a quote.',
    waService: 'Service',
    waName: 'Name',
    waArea: 'Size',
    waMessage: 'Details',
    emailSubject: 'New quote request via rfcraft.nl',
  },
  footer: {
    aboutDesc:
      'RF Craft offers specialist interior renovation and small home jobs in Limburg and Eindhoven: painting, parquet, kitchen refacing, ceilings with hidden lighting and tiling.',
    badge: 'VCA certified · Liability insured (AVB)',
    slogan: 'Finesse in every detail, quality in every job — honoring your trust and investment.',
    quickLinks: 'Quick links',
    contactInfo: 'Contact',
    legalTitle: 'Company details',
    registeredAddress: 'Registered address',
    kvk: 'KvK',
    btw: 'VAT ID',
    rights: 'All rights reserved.',
    backToTop: 'Back to top',
    privacy: 'Privacy statement',
  },
  privacy: {
    title: 'Privacy statement',
    close: 'Close',
    paragraphs: [
      'RF Craft (KvK 99957922) uses the details you send through the contact form (name, phone number, e-mail address and the description of the job) only to contact you about your request and to prepare a quote.',
      'The form is delivered to our e-mail inbox by the service FormSubmit (formsubmit.co). We do not sell or share your details with anyone else.',
      'We keep your details for as long as needed for your request and any job that follows, and no longer than legally required for our records.',
      'You can ask us at any time to see, correct or delete your details: send an e-mail to rfcraft73@gmail.com.',
    ],
  },
};

type Dict = typeof en;

const nl: Dict = {
  meta: {
    title: 'RF Craft | Verbouwing & klusjesman in Limburg en Eindhoven',
  },
  nav: {
    brandName: 'RF Craft',
    brandSubtitle: 'Interieurrenovatie & afwerking',
    home: 'Home',
    services: 'Diensten',
    portfolio: 'Voorbeelden',
    whyUs: 'Waarom RF Craft',
    contact: 'Contact',
    cta: 'Gratis offerte',
    languageLabel: 'Taal',
    openMenu: 'Menu openen',
    closeMenu: 'Menu sluiten',
  },
  hero: {
    badge: '18+ jaar ervaring in bouw en renovatie',
    titleHighlight: 'Interieurrenovatie & afwerking',
    titleRest: 'in Limburg en Eindhoven',
    subtitle:
      'Binnenschilderwerk, parket, keukenkastjes en MDF vernieuwen, plafonds met verborgen verlichting, tegelwerk en kleine klussen in huis. Gratis advies en offerte.',
    ctaPrimary: 'Vraag een gratis offerte aan',
    ctaSecondary: 'Bekijk voorbeelden',
    stat1Number: '18+',
    stat1Label: 'jaar ervaring',
    stat2Number: 'VCA',
    stat2Label: 'veiligheid gecertificeerd',
    stat3Number: 'Gratis',
    stat3Label: 'advies & offerte',
    quickPhone: 'Direct bellen:',
  },
  services: {
    sectionBadge: 'Onze diensten',
    sectionTitle: 'Wat wij doen',
    sectionSubtitle: 'Vakkundig interieurwerk voor woningen en bedrijfsruimtes, met oog voor detail.',
    requestThisService: 'Deze dienst aanvragen',
    priceLabel: 'Prijs',
    priceNote: 'Gratis offerte na bezichtiging',
  },
  beforeAfter: {
    badge: 'Voor & na',
    beforeLabel: 'VOOR',
    afterLabel: 'NA',
    dragHint: 'Versleep de schuif',
  },
  portfolio: {
    sectionBadge: 'Voorbeelden',
    sectionTitle: 'Voorbeelden van ons werk',
    sectionSubtitle: "Voorbeeldfoto's ter illustratie. Foto's van onze eigen projecten volgen binnenkort.",
    sampleTag: 'Voorbeeldfoto',
    compare: 'Vergelijk voor & na',
    enlarge: 'Foto vergroten',
  },
  whyUs: {
    sectionBadge: 'Waarom RF Craft',
    sectionTitle: 'Waarom met ons werken?',
    sectionSubtitle: 'Verfijning in de details, kwaliteit in de uitvoering en duidelijke afspraken.',
    feature1Title: 'Direct contact met de vakman',
    feature1Desc: 'U spreekt direct met degene die het werk uitvoert. Geen tussenpersonen.',
    feature2Title: 'Precies en schoon werk',
    feature2Desc: 'Zorgvuldige voorbereiding, nette afwerking en elke dag een opgeruimde werkplek.',
    feature3Title: 'Duidelijke afspraken',
    feature3Desc: 'We spreken de planning vooraf af en houden ons eraan.',
    feature4Title: 'Heldere offerte',
    feature4Desc: 'Een gratis, duidelijke offerte voordat we beginnen. Geen verborgen kosten.',
    processBadge: 'Zo werkt het',
    processTitle: 'In 4 eenvoudige stappen',
    steps: [
      { title: 'Gratis bezichtiging', desc: 'We bekijken de klus samen en nemen de maten op.' },
      { title: 'Heldere offerte', desc: 'U ontvangt een duidelijke offerte met arbeid, materiaal en planning.' },
      { title: 'Zorgvuldige uitvoering', desc: 'Het werk wordt nauwkeurig en met zorg uitgevoerd.' },
      { title: 'Schone oplevering', desc: 'We ruimen op en controleren het resultaat samen met u.' },
    ],
    credentials: [
      'VCA-gecertificeerd',
      'Verzekerd voor bedrijfsaansprakelijkheid (AVB)',
      'Ingeschreven bij de Kamer van Koophandel (KvK)',
      'Wij spreken Nederlands, Engels en Perzisch',
    ],
  },
  reviews: {
    sectionBadge: 'Reviews',
    sectionTitle: 'Met ons gewerkt?',
    sectionSubtitle: 'Uw review helpt andere klanten. Bedankt dat u uw ervaring op Google deelt.',
    cta: 'Laat een Google-review achter',
  },
  contact: {
    sectionBadge: 'Contact',
    sectionTitle: 'Gratis advies & offerte',
    sectionSubtitle: 'Vul het formulier in, of stuur een bericht of bel ons voor een afspraak en een prijs.',
    channelsTitle: 'Direct contact',
    directCall: 'Telefoon',
    whatsapp: 'WhatsApp',
    whatsappSub: 'Stuur een bericht',
    telegram: 'Telegram',
    email: 'E-mail',
    areaTitle: 'Werkgebied',
    areaText: 'Provincie Limburg (Maastricht, Heerlen, Sittard-Geleen, Roermond, Venlo) en Eindhoven',
    hoursTitle: 'Werktijden',
    hoursText: 'Maandag t/m vrijdag, 08:00 tot 17:00',
    formTitle: 'Vraag een gratis offerte aan',
    formName: 'Naam',
    formNamePh: 'Uw naam',
    formPhone: 'Telefoonnummer (WhatsApp)',
    formPhonePh: '06 12345678',
    formEmail: 'E-mail (optioneel)',
    formEmailPh: 'naam@voorbeeld.nl',
    formService: 'Dienst',
    formServiceOther: 'Anders / weet ik nog niet',
    formArea: 'Geschatte oppervlakte (m², optioneel)',
    formAreaPh: 'bijv. 20',
    formMessage: 'Beschrijf de klus',
    formMessagePh: 'Wat moet er gebeuren, waar (plaats), en wanneer komt het u uit?',
    consent: 'Ik ga ermee akkoord dat RF Craft mijn gegevens gebruikt om contact met mij op te nemen over deze aanvraag.',
    privacyLink: 'Privacyverklaring',
    formSubmit: 'Aanvraag versturen',
    submitting: 'Bezig met versturen...',
    successTitle: 'Bedankt, uw aanvraag is verstuurd!',
    successText: 'We nemen snel contact met u op om een afspraak te maken.',
    successFollowUp: 'Heeft u binnen 48 uur geen reactie ontvangen? Stuur ons dan een bericht via WhatsApp of bel het telefoonnummer op deze website.',
    newRequest: 'Nog een aanvraag versturen',
    errorText: 'Versturen is mislukt. Probeer het opnieuw, of stuur ons een WhatsApp-bericht of bel ons.',
    waGreeting: 'Hallo RF Craft, ik wil graag een offerte.',
    waService: 'Dienst',
    waName: 'Naam',
    waArea: 'Oppervlakte',
    waMessage: 'Details',
    emailSubject: 'Nieuwe offerteaanvraag via rfcraft.nl',
  },
  footer: {
    aboutDesc:
      'RF Craft verzorgt vakkundige interieurrenovatie en kleine klussen in Limburg en Eindhoven: schilderwerk, parket, keukenkastjes vernieuwen, plafonds met verborgen verlichting en tegelwerk.',
    badge: 'VCA-gecertificeerd · AVB-verzekerd',
    slogan: 'Verfijning in elk detail, kwaliteit in elke klus — uit respect voor uw vertrouwen en investering.',
    quickLinks: 'Snel naar',
    contactInfo: 'Contact',
    legalTitle: 'Bedrijfsgegevens',
    registeredAddress: 'Vestigingsadres',
    kvk: 'KvK',
    btw: 'Btw-id',
    rights: 'Alle rechten voorbehouden.',
    backToTop: 'Terug naar boven',
    privacy: 'Privacyverklaring',
  },
  privacy: {
    title: 'Privacyverklaring',
    close: 'Sluiten',
    paragraphs: [
      'RF Craft (KvK 99957922) gebruikt de gegevens die u via het contactformulier verstuurt (naam, telefoonnummer, e-mailadres en de omschrijving van de klus) alleen om contact met u op te nemen over uw aanvraag en om een offerte te maken.',
      'Het formulier wordt via de dienst FormSubmit (formsubmit.co) in onze e-mailinbox afgeleverd. Wij verkopen of delen uw gegevens niet met anderen.',
      'We bewaren uw gegevens zolang nodig is voor uw aanvraag en een eventuele opdracht, en niet langer dan wettelijk vereist voor onze administratie.',
      'U kunt ons altijd vragen uw gegevens in te zien, te corrigeren of te verwijderen: stuur een e-mail naar rfcraft73@gmail.com.',
    ],
  },
};

const fa: Dict = {
  meta: {
    title: 'RF Craft | بازسازی و دکوراسیون داخلی در لیمبورگ و آیندهوون',
  },
  nav: {
    brandName: 'RF Craft',
    brandSubtitle: 'بازسازی و دکوراسیون داخلی',
    home: 'صفحهٔ اصلی',
    services: 'خدمات',
    portfolio: 'نمونه‌ها',
    whyUs: 'چرا RF Craft',
    contact: 'تماس',
    cta: 'برآورد هزینهٔ رایگان',
    languageLabel: 'زبان',
    openMenu: 'باز کردن منو',
    closeMenu: 'بستن منو',
  },
  hero: {
    badge: 'بیش از ۱۸ سال سابقهٔ کار ساختمانی و بازسازی',
    titleHighlight: 'بازسازی و دکوراسیون داخلی',
    titleRest: 'در لیمبورگ و آیندهوون',
    subtitle:
      'نقاشی داخلی، کف پارکت، روکش کابینت و MDF آشپزخانه، سقف با نور مخفی، کاشی‌کاری و کارهای کوچک خانه. مشاوره و برآورد هزینهٔ رایگان.',
    ctaPrimary: 'درخواست برآورد هزینهٔ رایگان',
    ctaSecondary: 'مشاهدهٔ نمونه‌ها',
    stat1Number: '+۱۸',
    stat1Label: 'سال سابقه',
    stat2Number: 'VCA',
    stat2Label: 'گواهی ایمنی',
    stat3Number: 'رایگان',
    stat3Label: 'مشاوره و برآورد',
    quickPhone: 'تماس مستقیم:',
  },
  services: {
    sectionBadge: 'خدمات ما',
    sectionTitle: 'چه کارهایی انجام می‌دهیم',
    sectionSubtitle: 'اجرای تخصصی کارهای داخلی خانه و محل کار، با دقت بالا.',
    requestThisService: 'درخواست این خدمت',
    priceLabel: 'قیمت',
    priceNote: 'برآورد رایگان پس از بازدید',
  },
  beforeAfter: {
    badge: 'قبل و بعد',
    beforeLabel: 'قبل',
    afterLabel: 'بعد',
    dragHint: 'اسلایدر را بکشید',
  },
  portfolio: {
    sectionBadge: 'نمونه‌ها',
    sectionTitle: 'نمونه‌ای از کارهایی که انجام می‌دهیم',
    sectionSubtitle: 'عکس‌های نمونه برای نمایش نوع کار. عکس پروژه‌های خودمان به‌زودی اضافه می‌شود.',
    sampleTag: 'عکس نمونه',
    compare: 'مقایسهٔ قبل و بعد',
    enlarge: 'بزرگ‌نمایی عکس',
  },
  whyUs: {
    sectionBadge: 'چرا RF Craft',
    sectionTitle: 'چرا با ما کار کنید؟',
    sectionSubtitle: 'ظرافت در جزئیات، کیفیت در اجرا و توافق‌های روشن.',
    feature1Title: 'ارتباط مستقیم با استادکار',
    feature1Desc: 'مستقیم با کسی صحبت می‌کنید که کار را انجام می‌دهد. بدون واسطه.',
    feature2Title: 'دقت و کار تمیز',
    feature2Desc: 'آماده‌سازی دقیق، اجرای تمیز و جمع‌آوری محل کار در پایان هر روز.',
    feature3Title: 'توافق‌های روشن',
    feature3Desc: 'زمان‌بندی را از قبل توافق می‌کنیم و به آن پایبندیم.',
    feature4Title: 'برآورد شفاف',
    feature4Desc: 'برآورد هزینهٔ رایگان و روشن قبل از شروع کار. بدون هزینهٔ پنهان.',
    processBadge: 'روند کار',
    processTitle: '۴ گام ساده',
    steps: [
      { title: 'بازدید رایگان', desc: 'کار را با هم بررسی می‌کنیم و اندازه‌گیری می‌شود.' },
      { title: 'برآورد روشن', desc: 'برآوردی شفاف با هزینهٔ اجرت، مصالح و زمان‌بندی دریافت می‌کنید.' },
      { title: 'اجرای دقیق', desc: 'کار با دقت و حوصله انجام می‌شود.' },
      { title: 'تحویل تمیز', desc: 'محل کار تمیز می‌شود و نتیجه را با هم بررسی می‌کنیم.' },
    ],
    credentials: [
      'دارای گواهی ایمنی VCA',
      'دارای بیمهٔ مسئولیت (AVB)',
      'ثبت‌شده در اتاق بازرگانی هلند (KvK)',
      'خدمات به زبان هلندی، انگلیسی و فارسی',
    ],
  },
  reviews: {
    sectionBadge: 'نظرات',
    sectionTitle: 'با ما کار کرده‌اید؟',
    sectionSubtitle: 'نظر شما به مشتری‌های دیگر کمک می‌کند. از اینکه تجربه‌تان را در گوگل به اشتراک می‌گذارید سپاسگزاریم.',
    cta: 'ثبت نظر در گوگل',
  },
  contact: {
    sectionBadge: 'تماس',
    sectionTitle: 'مشاوره و برآورد هزینهٔ رایگان',
    sectionSubtitle: 'فرم را پر کنید، یا برای هماهنگی بازدید و دریافت قیمت پیام بدهید یا تماس بگیرید.',
    channelsTitle: 'راه‌های ارتباط مستقیم',
    directCall: 'تلفن',
    whatsapp: 'واتس‌اپ',
    whatsappSub: 'ارسال پیام',
    telegram: 'تلگرام',
    email: 'ایمیل',
    areaTitle: 'محدودهٔ خدمات',
    areaText: 'استان لیمبورگ (ماستریخت، هیرلن، سیتارد-خلین، رورموند، ونلو) و آیندهوون',
    hoursTitle: 'ساعات کاری',
    hoursText: 'دوشنبه تا جمعه، ۸:۰۰ تا ۱۷:۰۰',
    formTitle: 'درخواست برآورد هزینهٔ رایگان',
    formName: 'نام',
    formNamePh: 'نام شما',
    formPhone: 'شمارهٔ تلفن (واتس‌اپ)',
    formPhonePh: '06 12345678',
    formEmail: 'ایمیل (اختیاری)',
    formEmailPh: 'name@example.com',
    formService: 'نوع خدمت',
    formServiceOther: 'سایر / هنوز مطمئن نیستم',
    formArea: 'متراژ تقریبی (متر مربع، اختیاری)',
    formAreaPh: 'مثلاً ۲۰',
    formMessage: 'توضیح کار',
    formMessagePh: 'چه کاری باید انجام شود، کجا (شهر)، و چه زمانی برایتان مناسب است؟',
    consent: 'موافقم که RF Craft از اطلاعات من برای تماس دربارهٔ این درخواست استفاده کند.',
    privacyLink: 'حریم خصوصی',
    formSubmit: 'ارسال درخواست',
    submitting: 'در حال ارسال...',
    successTitle: 'متشکریم، درخواست شما ارسال شد!',
    successText: 'به‌زودی برای هماهنگی بازدید با شما تماس می‌گیریم.',
    successFollowUp: 'اگر تا ۴۸ ساعت پاسخی از ما دریافت نکردید، لطفاً در واتس‌اپ به ما پیام بدهید یا با شمارهٔ درج‌شده در سایت تماس بگیرید.',
    newRequest: 'ارسال درخواست دیگر',
    errorText: 'ارسال انجام نشد. دوباره امتحان کنید، یا در واتس‌اپ پیام بدهید یا تماس بگیرید.',
    waGreeting: 'سلام RF Craft، درخواست برآورد هزینه دارم.',
    waService: 'خدمت',
    waName: 'نام',
    waArea: 'متراژ',
    waMessage: 'توضیحات',
    emailSubject: 'درخواست جدید برآورد هزینه از rfcraft.nl',
  },
  footer: {
    aboutDesc:
      'RF Craft اجرای تخصصی بازسازی داخلی و کارهای کوچک خانه در لیمبورگ و آیندهوون: نقاشی، پارکت، روکش کابینت، سقف با نور مخفی و کاشی‌کاری.',
    badge: 'دارای گواهی VCA · بیمهٔ مسئولیت AVB',
    slogan: 'ظرافت در جزئیات، کیفیت در اجرا، به پاس اعتماد و سرمایه‌تان.',
    quickLinks: 'دسترسی سریع',
    contactInfo: 'تماس',
    legalTitle: 'اطلاعات ثبتی',
    registeredAddress: 'آدرس ثبت‌شده',
    kvk: 'KvK',
    btw: 'شمارهٔ BTW',
    rights: 'تمامی حقوق محفوظ است.',
    backToTop: 'بازگشت به بالا',
    privacy: 'حریم خصوصی',
  },
  privacy: {
    title: 'حریم خصوصی',
    close: 'بستن',
    paragraphs: [
      'RF Craft (شمارهٔ KvK: 99957922) اطلاعاتی را که از طریق فرم تماس ارسال می‌کنید (نام، شمارهٔ تلفن، ایمیل و توضیح کار) فقط برای تماس با شما دربارهٔ درخواستتان و تهیهٔ برآورد هزینه استفاده می‌کند.',
      'فرم از طریق سرویس FormSubmit (formsubmit.co) به صندوق ایمیل ما فرستاده می‌شود. اطلاعات شما را به هیچ‌کس نمی‌فروشیم و با کسی به اشتراک نمی‌گذاریم.',
      'اطلاعات شما فقط تا زمانی که برای درخواست و کار احتمالی بعد از آن لازم است نگهداری می‌شود، و نه بیشتر از مدتی که قانون برای سوابق ما الزام می‌کند.',
      'هر زمان می‌توانید درخواست کنید اطلاعاتتان را ببینید، اصلاح یا حذف کنید: به rfcraft73@gmail.com ایمیل بزنید.',
    ],
  },
};

export const TRANSLATIONS: Record<Language, Dict> = { nl, en, fa };

export const LANGUAGE_LABELS: Record<Language, string> = {
  nl: 'NL',
  en: 'EN',
  fa: 'فا',
};
