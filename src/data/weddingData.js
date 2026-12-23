/* =====================================================================
 *  WEDDING DATA: sirf is ek file ko edit karo.
 *
 *  ▸ Har text 3 bhasha me hai:  { en: 'English', hi: 'हिंदी', gu: 'ગુજરાતી' }
 *    Agar kisi text ka sirf ek hi version rakhna hai to seedha string likho,
 *    jaise  title: 'Tirth'  (wo har language me same dikhega).
 *
 *  ▸ Date : "YYYY-MM-DD"  (e.g. "2027-02-02")
 *  ▸ Time : "HH:mm" 24-hour (e.g. "13:30" = 1:30 PM), India time (IST)
 *
 *  ▸ scene (event ka background), in me se koi bhi:
 *      "haldi"     → Haveli aangan, Ganesh ji, haldi ke katore
 *      "mameru"    → Udaipur ki rangeen gali, mameru ke thaal
 *      "havan"     → Grahshanti havan kund, navgraha
 *      "bhojan"    → Lake Pichola kinare raat ka bhojan
 *      "jaan"      → Saja hua haathi, City Palace gate, aatishbaazi
 *      "lagna"     → Jag Mandir ke saamne jheel kinare mandap
 * ===================================================================== */

const weddingData = {
  // Default language jab koi pehli baar khole: 'en' | 'hi' | 'gu'
  defaultLanguage: 'en',

  pageTitle: {
    en: 'Tirth weds Krupali · Wedding Invitation',
    hi: 'तीर्थ संग कृपाली · विवाह निमंत्रण',
    gu: 'તીર્થ સંગ કૃપાલી · લગ્ન આમંત્રણ',
  },

  invocation: [
    { en: '|| Shree Ganeshay Namah ||', hi: '॥ श्री गणेशाय नमः ॥', gu: '॥ શ્રી ગણેશાય નમઃ ॥' },
    { en: '|| Manraj Mataji ni Krupa ||', hi: '॥ मनराज माताजी की कृपा ॥', gu: '॥ મનરાજ માતાજીની કૃપા ॥' },
  ],

  // Pehli screen (palace ke darwaze)
  gate: {
    monogram: { left: 'T', right: 'K' },
    text: { en: 'You are cordially invited', hi: 'आप सादर आमंत्रित हैं', gu: 'આપ સાદર આમંત્રિત છો' },
    chooseLanguage: { en: 'Choose language to open', hi: 'खोलने के लिए भाषा चुनें', gu: 'ખોલવા માટે ભાષા પસંદ કરો' },
  },

  hero: {
    tagline: { en: 'With Love, We Invite You', hi: 'सप्रेम आमंत्रण', gu: 'સ્નેહભર્યું આમંત્રણ' },
    subtitle: {
      en: "to our family's wedding celebration",
      hi: 'हमारे परिवार के विवाह उत्सव में',
      gu: 'અમારા પરિવારના લગ્નોત્સવમાં',
    },
    // theme line: khaali '' rakhoge to nahi dikhegi
    journey: {
      en: 'From the lakes of Udaipur to the Pink City of Jaipur',
      hi: 'उदयपुर की झीलों से जयपुर की गुलाबी नगरी तक',
      gu: 'ઉદયપુરના તળાવોથી જયપુરના ગુલાબી નગર સુધી',
    },
  },

  groom: {
    name: { en: 'Tirth', hi: 'तीर्थ', gu: 'તીર્થ' },
    parents: {
      en: 'Son of Mr. Gaurangkumar Jashbhai Patel & Mrs. Bhavanaben Gaurangkumar Patel',
      hi: 'सुपुत्र श्री गौरांगकुमार जशभाई पटेल एवं श्रीमती भावनाबेन गौरांगकुमार पटेल',
      gu: 'ચિ. શ્રી ગૌરાંગકુમાર જશભાઈ પટેલ તથા શ્રીમતી ભાવનાબેન ગૌરાંગકુમાર પટેલના સુપુત્ર',
    },
  },

  bride: {
    name: { en: 'Krupali', hi: 'कृपाली', gu: 'કૃપાલી' },
    parents: {
      en: 'Daughter of Mr. Prakashbhai Jagjivanbhai Patoliya & Mrs. Jalpaben Prakashbhai Patoliya',
      hi: 'सुपुत्री श्री प्रकाशभाई जगजीवनभाई पटोलिया एवं श्रीमती जल्पाबेन प्रकाशभाई पटोलिया',
      gu: 'ચિ. શ્રી પ્રકાશભાઈ જગજીવનભાઈ પટોળીયા તથા શ્રીમતી જલ્પાબેન પ્રકાશભાઈ પટોળીયાની સુપુત્રી',
    },
  },

  blessings: {
    en: 'With the eternal blessings of Late Jashbhai Bhailalbhai Patel & Gangaswaroop Dakshaben Jashbhai Patel',
    hi: 'स्व. जशभाई भाईलालभाई पटेल एवं गंगास्वरूप दक्षाबेन जशभाई पटेल के शाश्वत आशीर्वाद सहित',
    gu: 'સ્વ. જશભાઈ ભાઈલાલભાઈ પટેલ તથા ગંગાસ્વરૂપ દક્ષાબેન જશભાઈ પટેલના શુભાશિષ સાથે',
  },

  // Main wedding muhurat: countdown isi tak chalega
  wedding: {
    date: '2027-02-02',
    time: '08:30',
  },

  events: [
    {
      title: { en: 'Ganesh Sthapna & Haldi', hi: 'गणेश स्थापना एवं हल्दी', gu: 'ગણેશ સ્થાપના અને પીઠી' },
      date: '2027-02-01',
      time: '13:30',
      durationMinutes: 90,
      venue: {
        en: 'Champavalu Faliyu, Mandala, Dabhoi, Vadodara',
        hi: 'चंपावालु फलियु, मांडला, डभोई, वडोदरा',
        gu: 'ચંપાવાળું ફળિયું, માંડલા, ડભોઈ, વડોદરા',
      },
      mapUrl: 'https://maps.app.goo.gl/RvFEByoJSCQ7pCR77',
      scene: 'haldi',
    },
    {
      title: { en: 'Rudu Mameru', hi: 'रूडु मामेरु', gu: 'રૂડું મામેરું' },
      date: '2027-02-01',
      time: '15:00',
      durationMinutes: 120,
      venue: {
        en: 'Champavalu Faliyu, Mandala, Dabhoi, Vadodara',
        hi: 'चंपावालु फलियु, मांडला, डभोई, वडोदरा',
        gu: 'ચંપાવાળું ફળિયું, માંડલા, ડભોઈ, વડોદરા',
      },
      mapUrl: 'https://maps.app.goo.gl/RvFEByoJSCQ7pCR77',
      scene: 'mameru',
    },
    {
      title: { en: 'Grahshanti', hi: 'ग्रहशांति', gu: 'ગ્રહશાંતિ' },
      date: '2027-02-01',
      time: '18:00',
      durationMinutes: 120,
      venue: {
        en: 'Champavalu Faliyu, Mandala, Dabhoi, Vadodara',
        hi: 'चंपावालु फलियु, मांडला, डभोई, वडोदरा',
        gu: 'ચંપાવાળું ફળિયું, માંડલા, ડભોઈ, વડોદરા',
      },
      mapUrl: 'https://maps.app.goo.gl/RvFEByoJSCQ7pCR77',
      scene: 'havan',
    },
    {
      title: { en: 'Suruchi Bhojan', hi: 'सुरुचि भोजन', gu: 'સુરુચિ ભોજન' },
      date: '2027-02-01',
      time: '22:00',
      durationMinutes: 120,
      venue: {
        en: 'Champavalu Faliyu, Mandala, Dabhoi, Vadodara',
        hi: 'चंपावालु फलियु, मांडला, डभोई, वडोदरा',
        gu: 'ચંપાવાળું ફળિયું, માંડલા, ડભોઈ, વડોદરા',
      },
      mapUrl: 'https://maps.app.goo.gl/RvFEByoJSCQ7pCR77',
      scene: 'bhojan',
    },
    {
      title: { en: 'Jaan Prasthan', hi: 'बारात प्रस्थान', gu: 'જાન પ્રસ્થાન' },
      date: '2027-02-01',
      time: '', // time na ho to khali chhod do
      durationMinutes: 60,
      venue: {
        en: 'The Jaan departs from Mandala and arrives at Junagadh',
        hi: 'बारात मांडला से प्रस्थान कर जूनागढ़ पहुँचेगी',
        gu: 'જાન માંડલાથી પ્રસ્થાન કરી જૂનાગઢ પહોંચશે',
      },
      mapUrl: 'https://maps.app.goo.gl/RvFEByoJSCQ7pCR77',
      mapLabel: { en: 'Directions (Mandala)', hi: 'रास्ता (मांडला)', gu: 'રસ્તો (માંડલા)' },
      scene: 'jaan',
    },
    {
      title: { en: 'Shubh Lagna', hi: 'शुभ लग्न', gu: 'શુભ લગ્ન' },
      date: '2027-02-02',
      time: '08:30',
      durationMinutes: 240,
      note: {
        en: 'Samvat 2083 • Posh Vad 11 (Agiyaras)',
        hi: 'संवत २०८३ • पौष वद ११ (एकादशी)',
        gu: 'સંવત ૨૦૮૩ • પોષ વદ ૧૧ (અગિયારસ)',
      },
      venue: {
        en: 'Vivah Farm, near Desipakvan Hotel, Joshipura, Khalilpur, Junagadh, Gujarat 362002',
        hi: 'विवाह फार्म, देसी पकवान होटल के पास, जोशीपुरा, खलीलपुर, जूनागढ़, गुजरात ३६२००२',
        gu: 'વિવાહ ફાર્મ, દેશી પકવાન હોટલ પાસે, જોશીપુરા, ખલીલપુર, જૂનાગઢ, ગુજરાત ૩૬૨૦૦૨',
      },
      mapUrl:
        'https://www.google.com/maps/dir/?api=1&destination=Vivah+Farm,+near+Desipakvan+Hotel,+Joshipura,+Khalilpur,+Junagadh,+Gujarat+362002',
      scene: 'lagna',
      highlight: true,
    },
  ],

  // Mitho Tahuko: bhasha hamesha GUJARATI hi rahegi.
  //   en → Gujarati, English letters me (Gujlish)
  //   hi → Gujarati, Hindi (Devanagari) lipi me
  //   gu → Gujarati, Gujarati lipi me
  message: {
    heading: { en: ':: Mitho Tahuko ::', hi: ':: मीठो टहुको ::', gu: ':: મીઠો ટહુકો ::' },
    body: {
      en:
        'Jem kesar garam doodh ma dhime dhime ogline rang ane sugandh bhele chhe, tem j be parivaro aaje prem thi ek thava jai rahya chhe. ' +
        'Aangane toran bandhaya chhe, dhol-shernai na soor gunjva aatur chhe ane haiyu harakh thi chhalkay chhe. ' +
        'Amara vahala Tirthbhai ane Krupalibhabhi na shubh lagnaprasange aap sahaparivar padhari, navdampati ne aashirvad aapi, ' +
        'amara aanand ne bamno karsho evi amari hruday-purvak ni vinanti chhe.',
      hi:
        'जेम केसर गरम दूधमां धीमे धीमे ओगळीने रंग अने सुगंध भेळवे छे, तेम ज बे परिवारो आजे प्रेमथी एक थवा जई रह्या छे. ' +
        'आंगणे तोरण बंधाया छे, ढोल-शरणाईना सूर गुंजवा आतुर छे अने हैयुं हरखथी छलकाय छे. ' +
        'अमारा वहाला तीर्थभाई अने कृपालीभाभीना शुभ लग्नप्रसंगे आप सहपरिवार पधारी, नवदंपतीने आशीर्वाद आपी, ' +
        'अमारा आनंदने बमणो करशो एवी अमारी हृदयपूर्वकनी विनंती छे.',
      gu:
        'જેમ કેસર ગરમ દૂધમાં ધીમે ધીમે ઓગળીને રંગ અને સુગંધ ભેળવે છે, તેમ જ બે પરિવારો આજે પ્રેમથી એક થવા જઈ રહ્યા છે. ' +
        'આંગણે તોરણ બંધાયા છે, ઢોલ-શરણાઈના સૂર ગુંજવા આતુર છે અને હૈયું હરખથી છલકાય છે. ' +
        'અમારા વહાલા તીર્થભાઈ અને કૃપાલીભાભીના શુભ લગ્નપ્રસંગે આપ સહપરિવાર પધારી, નવદંપતીને આશીર્વાદ આપી, ' +
        'અમારા આનંદને બમણો કરશો એવી અમારી હૃદયપૂર્વકની વિનંતી છે.',
    },
    signedBy: { en: '— Mudra, Aishvarya, Kunj', hi: '— मुद्रा, ऐश्वर्या, कुंज', gu: '— મુદ્રા, ઐશ્વર્યા, કુંજ' },
  },

  nimantrak: {
    label: { en: 'Nimantrak', hi: 'निमंत्रक', gu: 'નિમંત્રક' },
    names: {
      en: 'Mr. Gaurangkumar Jashbhai Patel & Mrs. Bhavanaben Gaurangkumar Patel',
      hi: 'श्री गौरांगकुमार जशभाई पटेल एवं श्रीमती भावनाबेन गौरांगकुमार पटेल',
      gu: 'શ્રી ગૌરાંગકુમાર જશભાઈ પટેલ તથા શ્રીમતી ભાવનાબેન ગૌરાંગકુમાર પટેલ',
    },
  },

  pet: {
    heading: { en: 'Paws & Blessings', hi: 'पंजे और आशीर्वाद', gu: 'પંજા અને આશીર્વાદ' },
    title: {
      en: 'From Paw-some Dates to Fur-ever Mates!',
      hi: 'प्यारी मुलाक़ातों से हमेशा के साथ तक!',
      gu: 'મીઠી મુલાકાતોથી જીવનભરના સાથ સુધી!',
    },
    subtitle: {
      en: 'My Hoomans Are Tying the Knot!',
      hi: 'मेरे इंसानों की शादी है!',
      gu: 'મારા માણસોના લગ્ન છે!',
    },
    body: {
      en: "I've approved this match after many belly rubs and careful sniff-tests. Please come, eat lots, dance more, and maybe sneak me a treat or two.",
      hi: 'बहुत सारे दुलार और सूँघ-परख के बाद मैंने यह रिश्ता पास किया है। ज़रूर आइए, खूब खाइए, जमकर नाचिए और चुपके से मुझे भी कुछ खिला दीजिए।',
      gu: 'ઘણા લાડ-પ્યાર અને સૂંઘી-પારખીને મેં આ સંબંધ મંજૂર કર્યો છે. જરૂર પધારજો, મન ભરીને જમજો, ખૂબ નાચજો અને છાનુંમાનું મને પણ કંઈક ખવડાવજો.',
    },
    signedBy: { en: 'With love & purrs, MAX', hi: 'ढेर सारे प्यार के साथ, MAX', gu: 'ઢગલો પ્રેમ સાથે, MAX' },
  },

  countdown: {
    heading: {
      en: "We can't wait to celebrate with you",
      hi: 'आपके साथ जश्न मनाने का इंतज़ार है',
      gu: 'આપની સાથે ઉજવણીની આતુરતા છે',
    },
    finished: { en: 'The celebrations have begun!', hi: 'उत्सव शुरू हो गया है!', gu: 'ઉત્સવ શરૂ થઈ ગયો છે!' },
  },

  closing: {
    message: {
      en: 'Your presence and blessings are the greatest gift for Tirth & Krupali as they begin their lifelong journey together.',
      hi: 'तीर्थ और कृपाली के जीवन के इस नए सफ़र की शुरुआत में आपकी उपस्थिति और आशीर्वाद ही सबसे बड़ा उपहार है।',
      gu: 'તીર્થ અને કૃપાલીના જીવનની આ નવી સફરની શરૂઆતમાં આપની હાજરી અને આશીર્વાદ જ સૌથી મોટી ભેટ છે.',
    },
    signOff: { en: 'With love,', hi: 'सस्नेह,', gu: 'સ્નેહાધીન,' },
    families: { en: 'the Patel & Patoliya Families', hi: 'पटेल एवं पटोलिया परिवार', gu: 'પટેલ તથા પટોળીયા પરિવાર' },
  },

  rsvp: {
    // Country code ke saath, bina + ke (e.g. 919876543210)
    whatsappNumber: '919999999999',
    whatsappMessage: {
      en: 'Jai Shree Krishna! We are delighted to accept the invitation for the wedding of Tirth & Krupali.',
      hi: 'जय श्री कृष्ण! तीर्थ और कृपाली के विवाह का निमंत्रण सहर्ष स्वीकार है।',
      gu: 'જય શ્રી કૃષ્ણ! તીર્થ અને કૃપાલીના લગ્નનું આમંત્રણ સહર્ષ સ્વીકાર્ય છે.',
    },
  },

  calendarFileName: 'Tirth-weds-Krupali.ics',

  // ---- Extra (3rd party) links: khaali '' rakhoge to button nahi dikhega ----
  extras: {
    // YouTube Live ka link (Shubh Lagna aur aakhri page par "Watch Live" button)
    liveStreamUrl: '',
    // Google Photos / Drive album ka link
    photoAlbumUrl: '',
    // Shagun: UPI ID daaloge to QR code ke saath "Shagun" button aayega
    shagun: {
      upiId: '', // e.g. 'patelfamily@okicici'
      payeeName: 'Patel Family',
      note: 'Shagun - Tirth weds Krupali',
    },
  },

  // Site khulte hi scenes apne aap aage badhein (har scene ~7-10 sec).
  // Band karna ho to false kar do.
  autoPlay: true,

  // Buttons aur chhote labels
  labels: {
    watchLive: { en: 'Watch Live', hi: 'लाइव देखें', gu: 'લાઇવ જુઓ' },
    photoAlbum: { en: 'Photo Album', hi: 'फोटो एल्बम', gu: 'ફોટો આલ્બમ' },
    shagun: { en: 'Send Shagun', hi: 'शगुन भेजें', gu: 'શગુન મોકલો' },
    shagunNote: {
      en: 'Your blessings are our greatest gift. Scan with any UPI app.',
      hi: 'आपका आशीर्वाद ही हमारा सबसे बड़ा उपहार है। किसी भी UPI ऐप से स्कैन करें।',
      gu: 'આપના આશીર્વાદ જ અમારી સૌથી મોટી ભેટ છે. કોઈપણ UPI એપથી સ્કેન કરો.',
    },
    payUpi: { en: 'Open UPI App', hi: 'UPI ऐप खोलें', gu: 'UPI એપ ખોલો' },
    copyUpi: { en: 'Copy UPI ID', hi: 'UPI ID कॉपी करें', gu: 'UPI ID કૉપિ કરો' },
    upiCopied: { en: 'Copied!', hi: 'कॉपी हो गया!', gu: 'કૉપિ થઈ ગયું!' },
    autoPause: { en: 'Pause auto-scroll', hi: 'ऑटो-स्क्रॉल रोकें', gu: 'ઓટો-સ્ક્રોલ રોકો' },
    autoPlay: { en: 'Play: scroll by itself', hi: 'चलाएँ: अपने आप स्क्रॉल', gu: 'ચલાવો: આપમેળે સ્ક્રોલ' },
    weds: { en: 'weds', hi: 'संग', gu: 'સંગ' },
    scroll: { en: 'Scroll to explore', hi: 'आगे देखें', gu: 'આગળ જુઓ' },
    directions: { en: 'Get Directions', hi: 'रास्ता देखें', gu: 'રસ્તો જુઓ' },
    saveDate: { en: 'Save', hi: 'सेव करें', gu: 'સેવ કરો' },
    rsvp: { en: 'RSVP on WhatsApp', hi: 'WhatsApp पर जवाब दें', gu: 'WhatsApp પર જવાબ આપો' },
    rsvpShort: { en: 'RSVP', hi: 'जवाब', gu: 'જવાબ' },
    calendar: { en: 'Add to Calendar', hi: 'कैलेंडर में जोड़ें', gu: 'કેલેન્ડરમાં ઉમેરો' },
    share: { en: 'Share Invitation', hi: 'निमंत्रण साझा करें', gu: 'આમંત્રણ શેર કરો' },
    events: { en: 'Events', hi: 'कार्यक्रम', gu: 'પ્રસંગો' },
    groom: { en: 'The Groom', hi: 'वर', gu: 'વર' },
    bride: { en: 'The Bride', hi: 'वधू', gu: 'કન્યા' },
    theWedding: { en: 'The Wedding', hi: 'विवाह', gu: 'લગ્ન' },
    days: { en: 'Days', hi: 'दिन', gu: 'દિવસ' },
    hours: { en: 'Hours', hi: 'घंटे', gu: 'કલાક' },
    mins: { en: 'Mins', hi: 'मिनट', gu: 'મિનિટ' },
    secs: { en: 'Secs', hi: 'सेकंड', gu: 'સેકન્ડ' },
    copied: { en: 'Invitation link copied!', hi: 'निमंत्रण लिंक कॉपी हो गया!', gu: 'આમંત્રણ લિંક કૉપિ થઈ ગઈ!' },
    calendarSaved: {
      en: 'Calendar file downloaded, open it to save',
      hi: 'कैलेंडर फ़ाइल डाउनलोड हुई, खोलकर सेव करें',
      gu: 'કેલેન્ડર ફાઇલ ડાઉનલોડ થઈ, ખોલીને સેવ કરો',
    },
  },
};

export default weddingData;
