// Edit this file, save, then refresh index.html.
// Use YYYY-MM-DD for dates. Weekdays and Hindi numerals are automatic.
// Use \n for an intentional line break. Leave unknown times and venues blank.
window.WEDDING_CONFIG = {
  theme: 1,                  // 1 = Banaras, 2 = Shiv–Parvati
  language: "en",            // "en" or "hi" on a first visit
  // Public WhatsApp RSVP numbers. Leave either blank to open the chat picker for that side.
  whatsapp: "918787070897",       // Groom and default invitations
  brideWhatsapp: "917903691893",  // Bride invitations
  groom: { en: "Yogesh", hi: "योगेश" },
  bride: { en: "Naina", hi: "नैना" },
  boatTilt: true,
  nameTilt: true, // tilt both names and move the foil highlight
  boatTiltStrength: 2, // multiplier for sensor-driven travel and rotation
  boatDrift: true, // False for tilt-only movement
  groomFamily: { en: "S/o Durga Prasad (Babloo), Varanasi", hi: "सुपुत्र श्री दुर्गा प्रसाद (बबलू), वाराणसी" },
  brideFamily: { en: "D/o Surendra Sharma, Hajipur", hi: "सुपुत्री श्री सुरेन्द्र शर्मा, हाजीपुर" },
  guest: { en: "", hi: "" }, // A guest name in the URL overrides this greeting.
  wedding: {
    date: "2027-04-25",
    time: { en: "Night ceremony", hi: "रात्रि" },
    city: { en: "Varanasi", hi: "वाराणसी" },
    venue: { en: "Sanskriti Banquet\n& Lawn", hi: "संस्कृति बैंक्वेट\nएंड लॉन" },
    address: { en: "Ring Road, Dandupur, Varanasi, Uttar Pradesh", hi: "रिंग रोड, दांदूपुर, वाराणसी, उत्तर प्रदेश" },
    landmark: { en: "Near Funtasia Water Park", hi: "फंटासिया वॉटर पार्क के पास" },
    map: "https://maps.app.goo.gl/XPXGkpFxjd3Z4qbH9"
  },
  mehndi: {
    name: { en: "Mehndi", hi: "मेहंदी" },
    date: "2027-04-24", // groom
    brideDate: "2027-04-24",
    tentative: false,
    time: { en: "", hi: "" },
    venue: { en: "At our family home", hi: "हमारे घर पर" },
    map: ""
  },
  haldi: {
    name: { en: "Haldi", hi: "हल्दी" },
    date: "2027-04-23", // groom
    brideDate: "2027-04-24",
    tentative: false,
    time: { en: "", hi: "" },
    venue: { en: "At our family home", hi: "हमारे घर पर" },
    map: ""
  },
  invitation: {
    heading: { en: "The wedding of", hi: "शुभ विवाह" },
    blessing: { en: "With the blessings of", hi: "शिव-पार्वती के आशीर्वाद से" },
    title: { en: "Shiva & Parvati", hi: "सादर निमंत्रण" },
    message: { en: "Please join us with your family in Kashi as we take our wedding vows.", hi: "काशी में हमारे विवाह के शुभ अवसर पर आप सपरिवार पधारें और हमें अपना आशीर्वाद दें।" },
    festivities: { en: "Before the wedding", hi: "विवाह से पहले की रस्में" },
    venue: { en: "Wedding venue", hi: "विवाह स्थल" },
    rsvp: {
      en: "Hi {groom} and {bride}! {guest}Confirming attendance for your wedding on {date} in {city}. Looking forward to celebrating with you!",
      hi: "नमस्ते {groom} और {bride}! {guest}हम {date} को {city} में आपके विवाह में ज़रूर आएँगे। शुभकामनाएँ!"
    }
  },
  welcomePrayer: { en: "॥ Shri Ganeshaya Namah ॥", hi: "॥ श्री गणेशाय नमः ॥" },
  invocation: "॥ श्री गणेशाय नमः ॥",
  story: {
    from: { en: "Bengaluru", hi: "बेंगलुरु" },
    to: { en: "Delhi", hi: "दिल्ली" },
    request: {en: "It began with a simple request,\nacross two cities, miles apart.", hi: "एक छोटी सी पहल,\nदो शहरों के बीच अनगिनत बातें।"},
    meeting: {en: "What seemed like a coincidence\nwas destiny writing our forever.", hi: "फिर एक मुलाकात,\nऔर तक़दीर ने लिख दी उम्र भर की कहानी।"}
  },
  unnamedGreeting: {
    en: "With immense joy, we invite {guest} to celebrate the beginning of our forever.",
    hi: "हम बड़े हर्ष के साथ {guest} अपने विवाह में सादर आमंत्रित करते हैं।"
  },
  greeting: {
    en: "Your presence and blessings would make our celebration truly special.",
    hi: "आपके आगमन और आशीर्वाद से हमारा यह शुभ अवसर और भी विशेष हो जाएगा।"
  },
  mehndiSecret: { en: "His name on her palm.\nHer name on his.\nTwo hearts, one destiny.", hi: "{bride} की हथेली पर {groom},\n{groom} की हथेली पर {bride}।\nदो दिल, एक तक़दीर।" },
  resumeAfterIdleSeconds: 10, // Seconds after the last interaction before scenes continue
  autoScrollDelay: 10000, // fallback in ms, 0 disables automatic advance
  sceneHolds: { ganesha: 11500, banaras: 8000, shiv: 8000, names: 7000, story: 10000, haldi: 7000, mehndi: 10000, venue: 12000 },
  countdown: true, // Days remaining at the wedding venue, India time
  ambience: true, // Soft river and bell sounds while music is on
  crossfade: 2.4, // seconds
  blessingHold: 8000,  // time to read the blessing in milliseconds
  nameReveal: 3650,    // total travel and reveal time in milliseconds
  scrollDuration: 2200, // milliseconds per laptop transition
  familyHeading: { en: "Our families", hi: "हमारे दोनों परिवार" },
  personalWelcome: {
    en: "warmly welcome {guest} to Kashi for the wedding.",
    hi: "काशी में {guest} का हार्दिक स्वागत करते हैं।"
  },
  closing: {
    en: "warmly welcome {guest} to Kashi for the wedding.",
    hi: "काशी में {guest} हार्दिक स्वागत करते हैं।"
  },
  motion: true,   // false uses simple scene changes
  music: {
    ganesha: "audio/ganesha.mp3",
    banaras: "audio/tum-tak.mp3",
    shiv: "audio/sundar-hain-shiv.mp3",
    names: "audio/kesariya.mp3",
    story: "audio/nazm.mp3",
    haldi: "audio/navrai.mp3",
    mehndi: "audio/mehendi.mp3",
    venue: "audio/kudmayi.mp3",
    closing: "audio/shubh.mp3"
  }
};
