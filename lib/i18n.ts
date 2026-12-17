
export interface TranslationStrings {
  // Header & Branding
  title: string;
  appSubtitle: string;
  communityHelper: string;
  welcomeHeading: string;
  welcomeSubtitle?: string;
  quickCheckButton: string;
  commonQuestionsLabel: string;
  chip1: string;
  chip2: string;

  // Sidebar
  questionsHistory: string;
  historyEmpty: string;
  officialPortals: string;
  pmjayOfficialSite: string;
  mySchemePortal: string;
  aboutProject: string;
  back: string;
  home: string;
  clearHistory: string;

  // Input & Status
  inputPlaceholder: string;
  sendButton: string;
  listening: string;
  demoMode: string;
  exitDemo: string;
  footerDisclaimer: string;

  // ResultCard labels
  schemeEligibility: string;
  eligible: string;
  notEligible: string;
  maybe: string;
  why: string;
  documentsToBring: string;
  mustBring: string;
  mayBeAskedFor: string;
  whatToDoNext: string;
  source: string;
  copyChecklist: string;
  copied: string;
  print: string;
  printVisitSlip: string;
  confirmWithOffice: string;
  readAloud: string;
  stopReading: string;
  askFollowUp: string;

  // Quick check (Guided)
  continue: string;
  seeResult: string;
  cancel: string;
  guidedCheckTitle: string;
  guidedStepIndicator: string;
  step1Title: string;
  village: string;
  villageSubtitle: string;
  city: string;
  citySubtitle: string;
  step2Title: string;
  below70: string;
  below70Subtitle: string;
  age70Plus: string;
  age70PlusSubtitle: string;
  step3VillageTitle: string;
  kuchaRoom: string;
  noAdult1659: string;
  femaleHeaded: string;
  disabledMember: string;
  scStFamily: string;
  landlessLabour: string;
  noneOfThese: string;
  step3CityTitle: string;
  rickshawPuller: string;
  domesticWorker: string;
  streetVendor: string;
  constructionWorker: string;
  sweeper: string;
  tailor: string;
  driver: string;
  shopWorker: string;
  electrician: string;
  washerman: string;
  ragpicker: string;
  otherOccupation: string;
  step4Title: string;
  ashaAnganwadi: string;
  bocwWorker: string;
  noSpecialGroup: string;

  // About Modal
  aboutTitle: string;
  aboutKioskSubtitle: string;
  aboutModalBody: string;
  gotIt: string;

  // Location Consent & Extras
  locationConsentTitle: string;
  locationConsentDesc: string;
  locationConsentAllow: string;
  locationConsentChooseMyself: string;
  detectedState: string;
  changeLanguage: string;

  // Aliases for backwards compatibility
  howThisWorks?: string;
  howThisWorksDesc?: string;
  disclaimer?: string;
  continueBtn?: string;
  backBtn?: string;
  confirmBeforeTravel?: string;
  documentsMustBring?: string;
  documentsMayBeAsked?: string;
  demoFallbackMessage?: string;
  rulesFollowUpQuestion?: string;
  noVoiceNotice?: string;
  preparingAudio?: string;
}

export interface RuleCardLocale {
  eligibleYes: string;
  eligibleMaybe: string;
  seniorWhy: string;
  seniorMustBring: string[];
  seniorMayBeAsked: string[];
  seniorSteps: string[];
  ashaWhy: string;
  ashaMustBring: string[];
  bocwWhy: string;
  bocwMustBring: string[];
  workerMayBeAsked: string[];
  workerSteps: string[];
  ruralWhy: string;
  ruralMustBring: string[];
  ruralMayBeAsked: string[];
  ruralSteps: string[];
  urbanWhy: string;
  urbanMustBring: string[];
  urbanMayBeAsked: string[];
  urbanSteps: string[];
  maybeWhy: string;
  maybeMustBring: string[];
  maybeMayBeAsked: string[];
  maybeSteps: string[];
  sourceText: string;
}

export interface FallbackLocale {
  demoFallbackMessage: string;
  rulesFollowUpQuestion: string;
  rules: RuleCardLocale;
}

export const TRANSLATIONS: Record<string, TranslationStrings> = {
  "en-IN": {
    title: "Swasthya Sahayak (स्वास्थ्य सहायक)",
    appSubtitle: "A free community tool for Ayushman Bharat PM-JAY eligibility",
    communityHelper: "Community Helper",
    welcomeHeading: "Namaste! Check your Ayushman Bharat eligibility",
    welcomeSubtitle: "Ask in your language about your age, work, family situation, or ration card.",
    quickCheckButton: "Quick eligibility check (4 taps)",
    commonQuestionsLabel: "Or ask common questions:",
    chip1: "I am 72 years old, can I get Ayushman card?",
    chip2: "I am a rickshaw puller in a city, am I eligible?",

    questionsHistory: "Questions History",
    historyEmpty: "Your recent questions will appear here.",
    officialPortals: "Official Portals",
    pmjayOfficialSite: "PM-JAY official site",
    mySchemePortal: "myScheme: AB PM-JAY",
    aboutProject: "About Project",
    back: "Back",
    home: "Home",
    clearHistory: "Clear",

    inputPlaceholder: "Ask about your eligibility, documents, or benefits...",
    sendButton: "Send",
    listening: "Listening... Speak now",
    demoMode: "Demo mode",
    exitDemo: "Exit Demo",
    footerDisclaimer: "Independent community tool. Not an official Government of India service. History is saved only on this device.",

    schemeEligibility: "Scheme Eligibility",
    eligible: "Eligible",
    notEligible: "Not eligible",
    maybe: "Maybe",
    why: "Why",
    documentsToBring: "Documents to bring",
    mustBring: "Must bring",
    mayBeAskedFor: "May be asked for",
    whatToDoNext: "What to do next",
    source: "Source",
    copyChecklist: "Copy Checklist",
    copied: "Copied!",
    print: "Print",
    printVisitSlip: "Print visit slip",
    confirmWithOffice: "Confirm with your local health office before travelling.",
    readAloud: "Read aloud",
    stopReading: "Stop",
    askFollowUp: "Ask a follow-up question",

    continue: "Continue",
    seeResult: "See result",
    cancel: "Cancel",
    guidedCheckTitle: "Guided Eligibility Check",
    guidedStepIndicator: "Step {step} of 4",
    step1Title: "Where do you live?",
    village: "Village",
    villageSubtitle: "Rural Gram Panchayat",
    city: "City",
    citySubtitle: "Urban Municipality",
    step2Title: "What is your age?",
    below70: "Below 70",
    below70Subtitle: "Standard family coverage",
    age70Plus: "70 or above",
    age70PlusSubtitle: "Ayushman Vay Vandana Card",
    step3VillageTitle: "Rural conditions (select all that apply):",
    kuchaRoom: "Only one kucha room",
    noAdult1659: "No adult aged 16-59",
    femaleHeaded: "Female-headed with no adult male",
    disabledMember: "Disabled member and no able-bodied adult",
    scStFamily: "SC/ST family",
    landlessLabour: "Landless, earns from manual labour",
    noneOfThese: "None of these",
    step3CityTitle: "Occupation category (11 urban categories):",
    rickshawPuller: "Rickshaw puller",
    domesticWorker: "Domestic worker",
    streetVendor: "Street vendor",
    constructionWorker: "Construction worker",
    sweeper: "Sweeper / Sanitation worker",
    tailor: "Tailor",
    driver: "Driver / Transport worker",
    shopWorker: "Shop worker / Assistant",
    electrician: "Electrician / Mechanic",
    washerman: "Washerman (Dhobi)",
    ragpicker: "Ragpicker",
    otherOccupation: "Other occupation",
    step4Title: "Which special group?",
    ashaAnganwadi: "ASHA / Anganwadi worker",
    bocwWorker: "Construction worker (BOCW)",
    noSpecialGroup: "None of these",

    aboutTitle: "About Swasthya Sahayak",
    aboutKioskSubtitle: "Independent Community Healthcare Kiosk",
    aboutModalBody: "Swasthya Sahayak helps residents understand PM-JAY eligibility and which documents to bring, in their own language. Answers come only from the information we loaded. Confirm with your local health office before travelling.",
    gotIt: "Got it",

    locationConsentTitle: "Pick language automatically?",
    locationConsentDesc: "Allow location to pick your language automatically? We only use your state and never store your location.",
    locationConsentAllow: "Allow",
    locationConsentChooseMyself: "Choose myself",
    detectedState: "Detected",
    changeLanguage: "Change",

    continueBtn: "Continue",
    backBtn: "Back",
    confirmBeforeTravel: "Confirm with your local health office before travelling.",
    documentsMustBring: "Must bring",
    documentsMayBeAsked: "May be asked for",
    howThisWorks: "How this works",
    howThisWorksDesc: "Answers come only from PM-JAY information we loaded. If unsure, we say so.",
    disclaimer: "Independent community tool. Not an official Government of India service. History is saved only on this device.",
  },

  "hi-IN": {
    title: "Swasthya Sahayak (स्वास्थ्य सहायक)",
    appSubtitle: "आयुष्मान भारत PM-JAY पात्रता के लिए निःशुल्क सामुदायिक साधन",
    communityHelper: "सामुदायिक सहायक",
    welcomeHeading: "नमस्ते! अपनी आयुष्मान भारत पात्रता की जांच करें",
    welcomeSubtitle: "अपनी भाषा में पूछें। जैसे: आपकी उम्र, काम, परिवार की स्थिति या राशन कार्ड का प्रकार।",
    quickCheckButton: "त्वरित पात्रता जांच (4 टैप)",
    commonQuestionsLabel: "या सामान्य प्रश्न पूछें:",
    chip1: "मेरी उम्र 72 वर्ष है, क्या मुझे आयुष्मान कार्ड मिल सकता है?",
    chip2: "मैं शहर में रिक्शा चालक हूँ, क्या मैं पात्र हूँ?",

    questionsHistory: "प्रश्नों का इतिहास",
    historyEmpty: "आपके हाल के प्रश्न यहाँ दिखाई देंगे।",
    officialPortals: "आधिकारिक पोर्टल",
    pmjayOfficialSite: "PM-JAY आधिकारिक वेबसाइट",
    mySchemePortal: "myScheme: AB PM-JAY",
    aboutProject: "परियोजना के बारे में",
    back: "पीछे",
    home: "मुख्य पृष्ठ",
    clearHistory: "साफ़ करें",

    inputPlaceholder: "अपनी पात्रता, दस्तावेज़ या लाभ के बारे में पूछें...",
    sendButton: "भेजें",
    listening: "सुन रहे हैं... कृपया बोलें",
    demoMode: "डेमो मोड",
    exitDemo: "डेमो बंद करें",
    footerDisclaimer: "स्वतंत्र सामुदायिक साधन। यह भारत सरकार की आधिकारिक सेवा नहीं है। इतिहास केवल इसी डिवाइस पर सुरक्षित रहता है।",

    schemeEligibility: "योजना पात्रता",
    eligible: "पात्र हैं",
    notEligible: "पात्र नहीं हैं",
    maybe: "संभवतः",
    why: "कारण",
    documentsToBring: "लाने वाले दस्तावेज़",
    mustBring: "ज़रूरी दस्तावेज़",
    mayBeAskedFor: "मांगे जा सकने वाले दस्तावेज़",
    whatToDoNext: "आगे क्या करना है",
    source: "स्रोत",
    copyChecklist: "दस्तावेज़ सूची कॉपी करें",
    copied: "कॉपी हो गया!",
    print: "प्रिंट करें",
    printVisitSlip: "विज़िट पर्ची प्रिंट करें",
    confirmWithOffice: "यात्रा करने से पहले अपने स्थानीय स्वास्थ्य कार्यालय से पुष्टि करें।",
    readAloud: "बोलकर सुनाएं",
    stopReading: "रोकें",
    askFollowUp: "आगे का प्रश्न पूछें",

    continue: "आगे बढ़ें",
    seeResult: "परिणाम देखें",
    cancel: "रद्द करें",
    guidedCheckTitle: "चरण-दर-चरण पात्रता जांच",
    guidedStepIndicator: "चरण {step} / 4",
    step1Title: "आप कहाँ रहते हैं?",
    village: "गाँव",
    villageSubtitle: "ग्रामीण ग्राम पंचायत",
    city: "शहर",
    citySubtitle: "शहरी नगरपालिका",
    step2Title: "आपकी आयु क्या है?",
    below70: "70 वर्ष से कम",
    below70Subtitle: "सामान्य पारिवारिक कवर",
    age70Plus: "70 वर्ष या उससे अधिक",
    age70PlusSubtitle: "आयुष्मान वय वंदना कार्ड",
    step3VillageTitle: "ग्रामीण स्थितियाँ (जो भी लागू हों चुनें):",
    kuchaRoom: "केवल एक कच्चा कमरा",
    noAdult1659: "16-59 वर्ष का कोई वयस्क सदस्य नहीं",
    femaleHeaded: "महिला प्रधान परिवार (बिना वयस्क पुरुष)",
    disabledMember: "दिव्यांग सदस्य और कोई सक्षम वयस्क नहीं",
    scStFamily: "एससी/एसटी (SC/ST) परिवार",
    landlessLabour: "भूमिहीन, शारीरिक मजदूरी से आय",
    noneOfThese: "इनमें से कोई नहीं",
    step3CityTitle: "व्यावसायिक श्रेणी (11 शहरी श्रेणियाँ):",
    rickshawPuller: "रिक्शा/ऑटो चालक",
    domesticWorker: "घरेलू कामगार (दाई/नौकर)",
    streetVendor: "सड़क विक्रेता / फेरीवाले",
    constructionWorker: "निर्माण श्रमिक (मजदूर/कारीगर)",
    sweeper: "सफाई कर्मचारी",
    tailor: "दर्जी",
    driver: "चालक / परिवहन कर्मी",
    shopWorker: "दुकान सहायक / हेल्पर",
    electrician: "इलेक्ट्रीशियन / मैकेनिक",
    washerman: "धोबी",
    ragpicker: "कचरा बीनने वाले",
    otherOccupation: "अन्य व्यवसाय",
    step4Title: "क्या आप किसी विशेष समूह में आते हैं?",
    ashaAnganwadi: "आशा / आंगनवाड़ी कार्यकर्ता",
    bocwWorker: "निर्माण श्रमिक (BOCW पंजीकृत)",
    noSpecialGroup: "इनमें से कोई नहीं",

    aboutTitle: "स्वास्थ्य सहायक के बारे में",
    aboutKioskSubtitle: "स्वतंत्र सामुदायिक स्वास्थ्य सेवा केंद्र",
    aboutModalBody: "स्वास्थ्य सहायक नागरिकों को उनकी अपनी भाषा में आयुष्मान भारत पात्रता और आवश्यक दस्तावेज़ों को समझने में मदद करता है। उत्तर केवल हमारे द्वारा लोड की गई जानकारी से आते हैं। यात्रा करने से पहले अपने स्थानीय स्वास्थ्य कार्यालय से पुष्टि करें।",
    gotIt: "समझ गया",

    locationConsentTitle: "भाषा का स्वचालित चयन?",
    locationConsentDesc: "भाषा को स्वचालित रूप से चुनने के लिए स्थान की अनुमति दें? हम केवल आपके राज्य का उपयोग करते हैं और स्थान कभी संग्रहीत नहीं करते।",
    locationConsentAllow: "अनुमति दें",
    locationConsentChooseMyself: "स्वयं चुनें",
    detectedState: "पहचाना गया",
    changeLanguage: "बदलें",

    continueBtn: "आगे बढ़ें",
    backBtn: "पीछे जाएं",
    confirmBeforeTravel: "यात्रा करने से पहले अपने स्थानीय स्वास्थ्य कार्यालय से पुष्टि करें।",
    documentsMustBring: "ज़रूरी दस्तावेज़",
    documentsMayBeAsked: "मांगे जा सकने वाले दस्तावेज़",
    howThisWorks: "यह कैसे काम करता है",
    howThisWorksDesc: "उत्तर केवल हमारे द्वारा लोड की गई PM-JAY जानकारी से आते हैं। यदि संशय हो, तो हम वैसा ही कहते हैं।",
    disclaimer: "स्वतंत्र सामुदायिक साधन। यह भारत सरकार की आधिकारिक सेवा नहीं है।",
  },

  "kn-IN": {
    title: "Swasthya Sahayak (स्वास्थ्य सहायक)",
    appSubtitle: "ಆಯುಷ್ಮಾನ್ ಭಾರತ್ PM-JAY ಅರ್ಹತೆಗಾಗಿ ಉಚಿತ ಸಮುದಾಯ ಸಾಧನ",
    communityHelper: "ಸಮುದಾಯ ಸಹಾಯಕ",
    welcomeHeading: "ನಮಸ್ತೆ! ನಿಮ್ಮ ಆಯುಷ್ಮಾನ್ ಭಾರತ್ ಅರ್ಹತೆಯನ್ನು ಪರಿಶೀಲಿಸಿ",
    welcomeSubtitle: "ನಿಮ್ಮ ಸ್ವಂತ ಭಾಷೆಯಲ್ಲಿ ಕೇಳಿ. ಉದಾಹರಣೆಗೆ: ನಿಮ್ಮ ವಯಸ್ಸು, ಕೆಲಸ, ಕುಟುಂಬದ ಸ್ಥಿತಿ ಅಥವಾ ರೇಷನ್ ಕಾರ್ಡ್ ವಿವರ.",
    quickCheckButton: "ತ್ವರಿತ ಅರ್ಹತೆ ಪರಿಶೀಲನೆ (4 ಟ್ಯಾಪ್‌ಗಳು)",
    commonQuestionsLabel: "ಅಥವಾ ಸಾಮಾನ್ಯ ಪ್ರಶ್ನೆಗಳನ್ನು ಕೇಳಿ",
    chip1: "ನನಗೆ 72 ವರ್ಷ, ನನಗೆ ಆಯುಷ್ಮಾನ್ ಕಾರ್ಡ್ ಸಿಗಬಹುದೇ?",
    chip2: "ನಾನು ನಗರದಲ್ಲಿ ರಿಕ್ಷಾ ಚಾಲಕ, ನಾನು ಅರ್ಹನೇ?",

    questionsHistory: "ಪ್ರಶ್ನೆಗಳ ಇತಿಹಾಸ",
    historyEmpty: "ನಿಮ್ಮ ಇತ್ತೀಚಿನ ಪ್ರಶ್ನೆಗಳು ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತವೆ.",
    officialPortals: "ಅಧಿಕೃತ ಪೋರ್ಟಲ್‌ಗಳು",
    pmjayOfficialSite: "PM-JAY ಅಧಿಕೃತ ತಾಣ",
    mySchemePortal: "myScheme: AB PM-JAY",
    aboutProject: "ಯೋಜನೆಯ ಬಗ್ಗೆ",
    back: "ಹಿಂದೆ",
    home: "ಮುಖಪುಟ",
    clearHistory: "ತೆರವುಗೊಳಿಸಿ",

    inputPlaceholder: "ನಿಮ್ಮ ಅರ್ಹತೆ, ದಾಖಲೆಗಳು ಅಥವಾ ಸೌಲಭ್ಯಗಳ ಬಗ್ಗೆ ಕೇಳಿ...",
    sendButton: "ಕಳುಹಿಸಿ",
    listening: "ಕೇಳಿಸಿಕೊಳ್ಳುತ್ತಿದ್ದೇವೆ... ಮಾತನಾಡಿ",
    demoMode: "ಡೆಮೊ ಮೋಡ್",
    exitDemo: "ಡೆಮೊ ಮುಕ್ತಾಯ",
    footerDisclaimer: "ಸ್ವತಂತ್ರ ಸಮುದಾಯ ಸಾಧನ. ಇದು ಭಾರತ ಸರ್ಕಾರದ ಅಧಿಕೃತ ಸೇವೆಯಲ್ಲ. ಇತಿಹಾಸವನ್ನು ಈ ಸಾಧನದಲ್ಲಿ ಮಾತ್ರ ಉಳಿಸಲಾಗುತ್ತದೆ.",

    schemeEligibility: "ಯೋಜನೆ ಅರ್ಹತೆ",
    eligible: "ಅರ್ಹರು",
    notEligible: "ಅರ್ಹರಲ್ಲ",
    maybe: "ಇರಬಹುದು",
    why: "ಏಕೆ",
    documentsToBring: "ತರಬೇಕಾದ ದಾಖಲೆಗಳು",
    mustBring: "ಕಡ್ಡಾಯ",
    mayBeAskedFor: "ಕೇಳಬಹುದಾದ ದಾಖಲೆಗಳು",
    whatToDoNext: "ಮುಂದೆ ಏನು ಮಾಡಬೇಕು",
    source: "ಮೂಲ",
    copyChecklist: "ಪಟ್ಟಿ ನಕಲಿಸಿ",
    copied: "ನಕಲಿಸಲಾಗಿದೆ!",
    print: "ಮುದ್ರಿಸಿ",
    printVisitSlip: "ಭೇಟಿ ಚೀಟಿ ಮುದ್ರಿಸಿ",
    confirmWithOffice: "ಪ್ರಯಾಣಿಸುವ ಮೊದಲು ನಿಮ್ಮ ಸ್ಥಳೀಯ ಆರೋಗ್ಯ ಕಚೇರಿಯಲ್ಲಿ ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.",
    readAloud: "ಓದಿ ಹೇಳಿ",
    stopReading: "ನಿಲ್ಲಿಸಿ",
    askFollowUp: "ಮುಂದಿನ ಪ್ರಶ್ನೆ ಕೇಳಿ",

    continue: "ಮುಂದುವರಿಸಿ",
    seeResult: "ಫಲಿತಾಂಶ ನೋಡಿ",
    cancel: "ರದ್ದುಮಾಡಿ",
    guidedCheckTitle: "ಹಂತ-ಹಂತದ ಅರ್ಹತಾ ಪರಿಶೀಲನೆ",
    guidedStepIndicator: "ಹಂತ {step} / 4",
    step1Title: "ನೀವು ಎಲ್ಲಿ ವಾಸಿಸುತ್ತೀರಿ?",
    village: "ಹಳ್ಳಿ / ಗ್ರಾಮ",
    villageSubtitle: "ಗ್ರಾಮೀಣ ಗ್ರಾಮ ಪಂಚಾಯತಿ",
    city: "ನಗರ",
    citySubtitle: "ನಗರ ಪುರಸಭೆ",
    step2Title: "ನಿಮ್ಮ ವಯಸ್ಸು ಎಷ್ಟು?",
    below70: "70 ಕ್ಕಿಂತ ಕಡಿಮೆ",
    below70Subtitle: "ಸಾಮಾನ್ಯ ಕುಟುಂಬ ವ್ಯಾಪ್ತಿ",
    age70Plus: "70 ಅಥವಾ ಅದಕ್ಕಿಂತ ಹೆಚ್ಚು",
    age70PlusSubtitle: "ಆಯುಷ್ಮಾನ್ ವಯ ವಂದನಾ ಕಾರ್ಡ್",
    step3VillageTitle: "ಗ್ರಾಮೀಣ ಪರಿಸ್ಥಿತಿಗಳು (ಅನ್ವಯವಾಗುವ ಎಲ್ಲವನ್ನೂ ಆಯ್ಕೆಮಾಡಿ):",
    kuchaRoom: "ಒಂದೇ ಒಂದು ಕಚ್ಚಾ ಕೋಣೆ",
    noAdult1659: "16-59 ವರ್ಷದ ವಯಸ್ಕರಿಲ್ಲದ ಕುಟುಂಬ",
    femaleHeaded: "ವಯಸ್ಕ ಪುರುಷರಿಲ್ಲದ ಮಹಿಳಾ ಪ್ರಧಾನ ಕುಟುಂಬ",
    disabledMember: "ಅಂಗವಿಕಲ ಸದಸ್ಯ ಮತ್ತು ಯಾವುದೇ ಸಶಕ್ತ ವಯಸ್ಕರಿಲ್ಲ",
    scStFamily: "ಪರಿಶಿಷ್ಟ ಜಾತಿ / ಪಂಗಡ (SC/ST) ಕುಟುಂಬ",
    landlessLabour: "ಭೂಹೀನ, ದೈಹಿಕ ಕೂಲಿ ಕೆಲಸದ ಆದಾಯ",
    noneOfThese: "ಇವುಗಳಲ್ಲಿ ಯಾವುದೂ ಇಲ್ಲ",
    step3CityTitle: "ವೃತ್ತಿಪರ ವರ್ಗ (11 ನಗರ ವರ್ಗಗಳು):",
    rickshawPuller: "ರಿಕ್ಷಾ/ಆಟೋ ಚಾಲಕರು",
    domesticWorker: "ಮನೆಕೆಲಸದವರು",
    streetVendor: "ಬೀದಿ ವ್ಯಾಪಾರಿಗಳು",
    constructionWorker: "ಕಟ್ಟಡ ಕಾರ್ಮಿಕರು",
    sweeper: "ಪೌರಕಾರ್ಮಿಕರು / ಸ್ವಚ್ಛತಾ ಕಾರ್ಮಿಕರು",
    tailor: "ಟೈಲರ್",
    driver: "ಡ್ರೈವರ್ / ಸಾರಿಗೆ ಕಾರ್ಮಿಕರು",
    shopWorker: "ಅಂಗಡಿ ಕೆಲಸಗಾರರು",
    electrician: "ಎಲೆಕ್ಟ್ರಿಷಿಯನ್ / ಮೆಕ್ಯಾನಿಕ್",
    washerman: "ಅಗಸರು (ಧೋಬಿ)",
    ragpicker: "ಕಸ ಹೆಕ್ಕುವವರು",
    otherOccupation: "ಇತರೆ ವೃತ್ತಿ",
    step4Title: "ಯಾವ ವಿಶೇಷ ಗುಂಪು?",
    ashaAnganwadi: "ಆಶಾ / ಅಂಗನವಾಡಿ ಕಾರ್ಯಕರ್ತೆ",
    bocwWorker: "ಕಟ್ಟಡ ಕಾರ್ಮಿಕರು (BOCW ನೋಂದಾಯಿತ)",
    noSpecialGroup: "ಯಾವುದೂ ಇಲ್ಲ",

    aboutTitle: "ಸ್ವಾಸ್ಥ್ಯ ಸಹಾಯಕ ಕುರಿತು",
    aboutKioskSubtitle: "ಸ್ವತಂತ್ರ ಸಮುದಾಯ ಆರೋಗ್ಯ ಕೇಂದ್ರ",
    aboutModalBody: "ಸ್ವಾಸ್ಥ್ಯ ಸಹಾಯಕ ನಿವಾಸಿಗಳಿಗೆ ತಮ್ಮದೇ ಭಾಷೆಯಲ್ಲಿ PM-JAY ಅರ್ಹತೆ ಮತ್ತು ಯಾವ ದಾಖಲೆಗಳನ್ನು ತರಬೇಕು ಎಂಬುದನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ. ನಾವು ಲೋಡ್ ಮಾಡಿದ ಮಾಹಿತಿಯಿಂದ ಮಾತ್ರ ಉತ್ತರಗಳು ಬರುತ್ತವೆ. ಪ್ರಯಾಣಿಸುವ ಮೊದಲು ನಿಮ್ಮ ಸ್ಥಳೀಯ ಆರೋಗ್ಯ ಕಚೇರಿಯಲ್ಲಿ ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.",
    gotIt: "ತಿಳಿಯಿತು",

    locationConsentTitle: "ಭಾಷೆಯನ್ನು ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಆರಿಸಿ?",
    locationConsentDesc: "ನಿಮ್ಮ ಭಾಷೆಯನ್ನು ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಆಯ್ಕೆ ಮಾಡಲು ಸ್ಥಳ ಅನುಮತಿ ನೀಡಿ? ನಾವು ನಿಮ್ಮ ರಾಜ್ಯವನ್ನು ಮಾತ್ರ ಬಳಸುತ್ತೇವೆ ಮತ್ತು ಸ್ಥಳವನ್ನು ಎಂದಿಗೂ ಸಂಗ್ರಹಿಸುವುದಿಲ್ಲ.",
    locationConsentAllow: "ಅನುಮತಿಸಿ",
    locationConsentChooseMyself: "ನಾನೇ ಆಯ್ಕೆ ಮಾಡುತ್ತೇನೆ",
    detectedState: "ಪತ್ತೆಯಾಗಿದೆ",
    changeLanguage: "ಬದಲಾಯಿಸಿ",

    continueBtn: "ಮುಂದುವರಿಸಿ",
    backBtn: "ಹಿಂದೆ",
    confirmBeforeTravel: "ಪ್ರಯಾಣಿಸುವ ಮೊದಲು ನಿಮ್ಮ ಸ್ಥಳೀಯ ಆರೋಗ್ಯ ಕಚೇರಿಯಲ್ಲಿ ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.",
    documentsMustBring: "ಕಡ್ಡಾಯ",
    documentsMayBeAsked: "ಕೇಳಬಹುದಾದ ದಾಖಲೆಗಳು",
    howThisWorks: "ಇದು ಹೇಗೆ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ",
    howThisWorksDesc: "ಉತ್ತರಗಳು ನಾವು ಲೋಡ್ ಮಾಡಿದ PM-JAY ಮಾಹಿತಿಯಿಂದ ಮಾತ್ರ ಬರುತ್ತವೆ.",
    disclaimer: "ಸ್ವತಂತ್ರ ಸಮುದಾಯ ಸಾಧನ. ಇದು ಭಾರತ ಸರ್ಕಾರದ ಅಧಿಕೃತ ಸೇವೆಯಲ್ಲ. ಇತಿಹಾಸವನ್ನು ಈ ಸಾಧನದಲ್ಲಿ ಮಾತ್ರ ಉಳಿಸಲಾಗುತ್ತದೆ.",
  },

  "ta-IN": {
    title: "Swasthya Sahayak (स्वास्थ्य सहायक)",
    appSubtitle: "ஆயுஷ்மான் பாரத் PM-JAY தகுதிக்கான இலவச சமூகக் கருவி",
    communityHelper: "சமூக உதவியாளர்",
    welcomeHeading: "வணக்கம்! உங்கள் ஆயுஷ்மான் பாரத் தகுதியைச் சரிபார்க்கவும்",
    welcomeSubtitle: "உங்கள் சொந்த மொழியில் கேளுங்கள்: உங்கள் வயது, வேலை, குடும்ப சூழல் அல்லது ரேஷன் அட்டை விவரங்கள்.",
    quickCheckButton: "விரைவான தகுதி சரிபார்ப்பு (4 தட்டுகள்)",
    commonQuestionsLabel: "அல்லது பொதுவான கேள்விகளைக் கேட்கவும்:",
    chip1: "எனக்கு 72 வயது, ஆயுஷ்மான் கார்டு கிடைக்குமா?",
    chip2: "நான் நகரத்தில் ஆட்டோ ஓட்டுநர், எனக்குத் தகுதி உள்ளதா?",

    questionsHistory: "கேள்விகள் வரலாறு",
    historyEmpty: "உங்கள் சமீபத்திய கேள்விகள் இங்கே தோன்றும்.",
    officialPortals: "அதிகாரப்பூர்வ போர்ட்டல்கள்",
    pmjayOfficialSite: "PM-JAY அதிகாரப்பூர்வ தளம்",
    mySchemePortal: "myScheme: AB PM-JAY",
    aboutProject: "திட்டம் பற்றி",
    back: "பின்செல்",
    home: "முகப்பு",
    clearHistory: "அழி",

    inputPlaceholder: "உங்கள் தகுதி, ஆவணங்கள் அல்லது நன்மைகள் பற்றி கேட்கவும்...",
    sendButton: "அனுப்பு",
    listening: "கேட்கிறது... பேசவும்",
    demoMode: "டெமோ பயன்முறை",
    exitDemo: "டெமோவிலிருந்து வெளியேறு",
    footerDisclaimer: "சுயாதீன சமூகக் கருவி. இது இந்திய அரசின் அதிகாரப்பூர்வ சேவை அல்ல. வரலாறு இந்தச் சாதனத்தில் மட்டுமே சேமிக்கப்படும்.",

    schemeEligibility: "திட்டத் தகுதி",
    eligible: "தகுதியுடையவர்",
    notEligible: "தகுதியற்றவர்",
    maybe: "வாய்ப்புள்ளது",
    why: "காரணம்",
    documentsToBring: "கொண்டுவர வேண்டிய ஆவணங்கள்",
    mustBring: "கட்டாயம்",
    mayBeAskedFor: "கேட்கப்படக்கூடிய ஆவணங்கள்",
    whatToDoNext: "அடுத்து என்ன செய்ய வேண்டும்",
    source: "ஆதாரம்",
    copyChecklist: "பட்டியலை நகலெடு",
    copied: "நகலெடுக்கப்பட்டது!",
    print: "அச்சிடு",
    printVisitSlip: "வருகை சீட்டு அச்சிடு",
    confirmWithOffice: "பயணம் செய்வதற்கு முன் உங்கள் உள்ளூர் சுகாதார அலுவலகத்தில் உறுதிப்படுத்தவும்.",
    readAloud: "வாசித்துக் காட்டு",
    stopReading: "நிறுத்து",
    askFollowUp: "தொடர் கேள்வி கேளுங்கள்",

    continue: "தொடரவும்",
    seeResult: "முடிவைக் காண்க",
    cancel: "ரத்து செய்",
    guidedCheckTitle: "வழிகாட்டப்பட்ட தகுதி சரிபார்ப்பு",
    guidedStepIndicator: "படி {step} / 4",
    step1Title: "நீங்கள் எங்கு வசிக்கிறீர்கள்?",
    village: "கிராமம்",
    villageSubtitle: "ஊரக கிராம பஞ்சாயத்து",
    city: "நகரம்",
    citySubtitle: "நகராட்சி",
    step2Title: "உங்கள் வயது என்ன?",
    below70: "70க்கு கீழ்",
    below70Subtitle: "நிலையான குடும்ப பாதுகாப்பு",
    age70Plus: "70 அல்லது அதற்கு மேல்",
    age70PlusSubtitle: "ஆயுஷ்மான் வய வந்தனா அட்டை",
    step3VillageTitle: "கிராமப்புற நிலைகள் (பொருந்துபவற்றை தேர்ந்தெடுக்கவும்):",
    kuchaRoom: "ஒரே ஒரு कच्चா அறை மட்டும்",
    noAdult1659: "16-59 வயதுடைய முதியவர் இல்லை",
    femaleHeaded: "பெண் தலைமை குடும்பம் (ஆண் முதியவர் இல்லை)",
    disabledMember: "மாற்றுத்திறனாளி உறுப்பினர் உள்ள குடும்பம்",
    scStFamily: "SC/ST குடும்பம்",
    landlessLabour: "நிலமற்ற உடலுழைப்பு தொழிலாளி",
    noneOfThese: "இதில் எதுவுமில்லை",
    step3CityTitle: "தொழில் வகை (11 நகர்ப்புற பிரிவுகள்):",
    rickshawPuller: "ரிக்‌ஷா / ஆட்டோ ஓட்டுநர்",
    domesticWorker: "வீட்டுப் பணியாளர்",
    streetVendor: "தெருவோர வியாபாரி",
    constructionWorker: "கட்டுமானத் தொழிலாளி",
    sweeper: "தூய்மைப் பணியாளர்",
    tailor: "தையல்காரர்",
    driver: "ஓட்டுநர் / போக்குவரத்து தொழிலாளி",
    shopWorker: "கடை உதவியாளர்",
    electrician: "எலக்ட்ரீஷியன் / மெக்கானிக்",
    washerman: "சலவைத் தொழிலாளி",
    ragpicker: "குப்பை சேகரிப்பவர்",
    otherOccupation: "பிற தொழில்",
    step4Title: "எந்த சிறப்பு குழு?",
    ashaAnganwadi: "ஆஷா / அங்கன்வாடி பணியாளர்",
    bocwWorker: "கட்டுமான வாரிய தொழிலாளி (BOCW)",
    noSpecialGroup: "இதில் எதுவுமில்லை",

    aboutTitle: "சுவஸ்திய சகாயக் பற்றி",
    aboutKioskSubtitle: "சுயாதீன சமூக சுகாதார சேவை மையம்",
    aboutModalBody: "ஆயுஷ்மான் பாரத் தகுதி மற்றும் கொண்டுவர வேண்டிய ஆவணங்களை பொதுமக்கள் தங்கள் சொந்த மொழியில் புரிந்துகொள்ள சுவஸ்திய சகாயக் உதவுகிறது. நாங்கள் ஏற்றிய தகவல்களிலிருந்து மட்டுமே பதில்கள் வருகின்றன. பயணம் செய்வதற்கு முன் உள்ளூர் சுகாதார அலுவலகத்தில் உறுதிப்படுத்தவும்.",
    gotIt: "சரி",

    locationConsentTitle: "மொழியைத் தானாகத் தேர்ந்தெடுக்கவா?",
    locationConsentDesc: "மொழியைத் தேர்ந்தெடுக்க இருப்பிட அனுமதியை அனுமதிக்கவும். இருப்பிடம் சேமிக்கப்படாது.",
    locationConsentAllow: "அனுமதி",
    locationConsentChooseMyself: "நானே தேர்வு செய்கிறேன்",
    detectedState: "கண்டறியப்பட்டது",
    changeLanguage: "மாற்று",

    continueBtn: "தொடரவும்",
    backBtn: "பின்செல்",
    confirmBeforeTravel: "பயணம் செய்வதற்கு முன் உங்கள் உள்ளூர் சுகாதார அலுவலகத்தில் உறுதிப்படுத்தவும்.",
    documentsMustBring: "கட்டாயம்",
    documentsMayBeAsked: "கேட்கப்படக்கூடிய ஆவணங்கள்",
  },

  "te-IN": {
    title: "Swasthya Sahayak (स्वास्थ्य सहायक)",
    appSubtitle: "ఆయుష్మాన్ భారత్ PM-JAY అర్హత కోసం ఉచిత కమ్యూనిటీ సాధనం",
    communityHelper: "కమ్యూనిటీ సహాయకుడు",
    welcomeHeading: "నమస్తే! మీ ఆయుష్మాన్ భారత్ అర్హతను తనిఖీ చేయండి",
    welcomeSubtitle: "మీ వయస్సు, వృత్తి, కుటుంబ వివరాలు లేదా రేషన్ కార్డు గురించి మీ భాషలోనే అడగండి.",
    quickCheckButton: "శీఘ్ర అర్హత తనిఖీ (4 ట్యాప్‌లు)",
    commonQuestionsLabel: "లేదా సాధారణ ప్రశ్నలను అడగండి:",
    chip1: "నాకు 72 సంవత్సరాలు, నాకు ఆయుష్మాన్ కార్డు లభిస్తుందా?",
    chip2: "నేను నగరంలో రిక్షా కార్మికుడిని, నేను అర్హుడనా?",

    questionsHistory: "ప్రశ్నల చరిత్ర",
    historyEmpty: "మీ ఇటీవలి ప్రశ్నలు ఇక్కడ కనిపిస్తాయి.",
    officialPortals: "అధికారిక పోర్టల్‌లు",
    pmjayOfficialSite: "PM-JAY అధికారిక పోర్టల్",
    mySchemePortal: "myScheme: AB PM-JAY",
    aboutProject: "ప్రాజెక్ట్ గురించి",
    back: "వెనుకకు",
    home: "హోమ్",
    clearHistory: "క్లియర్",

    inputPlaceholder: "మీ అర్హత, పత్రాలు లేదా ప్రయోజనాల గురించి అడగండి...",
    sendButton: "పంపండి",
    listening: "వింటున్నాము... మాట్లాడండి",
    demoMode: "డెమో మోడ్",
    exitDemo: "డెమో ముగించు",
    footerDisclaimer: "స్వతంత్ర కమ్యూనిటీ సాధనం. ఇది భారత ప్రభుత్వ అధికారిక సేవ కాదు. చరిత్ర ఈ పరికరంలో మాత్రమే సేవ్ చేయబడుతుంది.",

    schemeEligibility: "పథకం అర్హత",
    eligible: "అర్హులు",
    notEligible: "అర్హులు కారు",
    maybe: "అవకాశం ఉంది",
    why: "కారణం",
    documentsToBring: "తీసుకురావాల్సిన పత్రాలు",
    mustBring: "తప్పనిసరి",
    mayBeAskedFor: "అడగబడే పత్రాలు",
    whatToDoNext: "తరువాత ఏమి చేయాలి",
    source: "మూలం",
    copyChecklist: "జాబితాను కాపీ చేయండి",
    copied: "కాపీ చేయబడింది!",
    print: "ప్రింట్",
    printVisitSlip: "సందర్శన స్లిప్ ప్రింట్ చేయండి",
    confirmWithOffice: "ప్రయాణించే ముందు మీ స్థానిక ఆరోగ్య కార్యాలయంతో ధృవీకరించుకోండి.",
    readAloud: "వినండి",
    stopReading: "ఆపండి",
    askFollowUp: "తరువాతి ప్రశ్న అడగండి",

    continue: "కొనసాగించండి",
    seeResult: "ఫలితం చూడండి",
    cancel: "రద్దు చేయండి",
    guidedCheckTitle: "దశలవారీ అర్హత తనిఖీ",
    guidedStepIndicator: "దశ {step} / 4",
    step1Title: "మీరు ఎక్కడ నివసిస్తున్నారు?",
    village: "గ్రామం",
    villageSubtitle: "గ్రామీణ గ్రామ పంచాయతీ",
    city: "నగరం",
    citySubtitle: "పట్టణ పురపాలక సంఘం",
    step2Title: "మీ వయస్సు ఎంత?",
    below70: "70 లోపు",
    below70Subtitle: "సాధారణ కుటుంబ కవరేజ్",
    age70Plus: "70 లేదా అంతకంటే ఎక్కువ",
    age70PlusSubtitle: "ఆయుష్మాన్ వయ వందన కార్డు",
    step3VillageTitle: "గ్రామీణ పరిస్థితులు (వర్తించేవన్నీ ఎంచుకోండి):",
    kuchaRoom: "ఒకే ఒక కచ్చా గది",
    noAdult1659: "16-59 ఏళ్ల పెద్దలు లేని కుటుంబం",
    femaleHeaded: "మహిళా యజమాని గల కుటుంబం",
    disabledMember: "దివ్యాంగులు ఉన్న కుటుంబం",
    scStFamily: "SC/ST కుటుంబం",
    landlessLabour: "భూమిలేని శ్రామిక కుటుంబం",
    noneOfThese: "వీటిలో ఏదీ కాదు",
    step3CityTitle: "నగర వృత్తి వర్గం (11 వర్గాలు):",
    rickshawPuller: "రిక్షా / ఆటో డ్రైవర్",
    domesticWorker: "ఇంటి పనివారు",
    streetVendor: "వీధి వ్యాపారి",
    constructionWorker: "భవన నిర్మాణ కార్మికుడు",
    sweeper: "పారిశుద్ధ్య కార్మికుడు",
    tailor: "టైలర్",
    driver: "డ్రైవర్ / రవాణా కార్మికుడు",
    shopWorker: "దుకాణ సహాయకుడు",
    electrician: "ఎలక్ట్రీషియన్ / మెకానిక్",
    washerman: "రజకుడు (ధోబీ)",
    ragpicker: "చెత్త సేకరించేవారు",
    otherOccupation: "ఇతర వృత్తి",
    step4Title: "ఏదైనా ప్రత్యేక సమూహమా?",
    ashaAnganwadi: "ఆశా / అంగన్‌వాడీ కార్యకర్త",
    bocwWorker: "భవన నిర్మాణ బోర్డు కార్మికుడు (BOCW)",
    noSpecialGroup: "ఏదీ కాదు",

    aboutTitle: "స్వాస్థ్య సహాయక్ గురించి",
    aboutKioskSubtitle: "స్వతంత్ర కమ్యూనిటీ ఆరోగ్య సేవ కియోస్క్",
    aboutModalBody: "ఆయుష్మాన్ భారత్ అర్హత మరియు పత్రాల వివరాలను తమ సొంత భాషలో అర్థం చేసుకోవడానికి పౌరులకు స్వాస్థ్య సహాయక్ తోడ్పడుతుంది. మేము లోడ్ చేసిన సమాచారం నుంచే సమాధానాలు వస్తాయి. ప్రయాణానికి ముందు స్థానిక ఆరోగ్య కేంద్రంతో నిర్ధారించుకోండి.",
    gotIt: "అర్థమైంది",

    locationConsentTitle: "భాషను స్వయంచాలకంగా ఎంచుకోవాలా?",
    locationConsentDesc: "మీ రాష్ట్రం ఆధారంగా భాషను ఎంచుకోవడానికి అనుమతించండి.",
    locationConsentAllow: "అనుమతించు",
    locationConsentChooseMyself: "నేనే ఎంచుకుంటాను",
    detectedState: "గుర్తించబడింది",
    changeLanguage: "మార్చండి",

    continueBtn: "కొనసాగించండి",
    backBtn: "వెనుకకు",
    confirmBeforeTravel: "ప్రయాణించే ముందు మీ స్థానిక ఆరోగ్య కార్యాలయంతో ధృవీకరించుకోండి.",
    documentsMustBring: "తప్పనిసరి",
    documentsMayBeAsked: "అడగబడే పత్రాలు",
  },

  "mr-IN": {
    title: "Swasthya Sahayak (स्वास्थ्य सहायक)",
    appSubtitle: "आयुष्मान भारत PM-JAY पात्रतेसाठी मोफत समुदाय साधन",
    communityHelper: "समुदाय सहाय्यक",
    welcomeHeading: "नमस्ते! तुमची आयुष्मान भारत पात्रता तपासा",
    welcomeSubtitle: "आपल्या स्वतःच्या भाषेत वय, व्यवसाय, कुटुंब किंवा रेशन कार्डबद्दल विचारा.",
    quickCheckButton: "जलद पात्रता तपासणी (4 टॅप)",
    commonQuestionsLabel: "किंवा सामान्य प्रश्न विचारा:",
    chip1: "माझे वय 72 वर्षे आहे, मला आयुष्मान कार्ड मिळू शकते का?",
    chip2: "मी शहरात रिक्षा चालक आहे, मी पात्र आहे का?",

    questionsHistory: "प्रश्नांचा इतिहास",
    historyEmpty: "तुमचे अलीकडील प्रश्न येथे दिसतील.",
    officialPortals: "अधिकृत पोर्टल्स",
    pmjayOfficialSite: "PM-JAY अधिकृत संकेतस्थळ",
    mySchemePortal: "myScheme: AB PM-JAY",
    aboutProject: "प्रकल्पाविषयी",
    back: "मागे",
    home: "मुख्यपृष्ठ",
    clearHistory: "साफ करा",

    inputPlaceholder: "तुमची पात्रता, कागदपत्रे किंवा लाभांबद्दल विचारा...",
    sendButton: "पाठवा",
    listening: "ऐकत आहे... कृपया बोला",
    demoMode: "डेमो मोड",
    exitDemo: "डेमो बंद करा",
    footerDisclaimer: "स्वतंत्र समुदाय साधन. ही भारत सरकारची अधिकृत सेवा नाही. इतिहास केवळ याच उपकरणावर सेव्ह केला जातो.",

    schemeEligibility: "योजना पात्रता",
    eligible: "पात्र",
    notEligible: "अपात्र",
    maybe: "कदाचित",
    why: "कारण",
    documentsToBring: "आणावयाची कागदपत्रे",
    mustBring: "अनिवार्य",
    mayBeAskedFor: "मागितली जाऊ शकणारी कागदपत्रे",
    whatToDoNext: "पुढे काय करावे",
    source: "स्रोत",
    copyChecklist: "यादी कॉपी करा",
    copied: "कॉपी झाले!",
    print: "प्रिंट करा",
    printVisitSlip: "भेट पावती प्रिंट करा",
    confirmWithOffice: "प्रवास करण्यापूर्वी आपल्या स्थानिक आरोग्य कार्यालयाशी संपर्क साधा.",
    readAloud: "वाचून दाखवा",
    stopReading: "थांबवा",
    askFollowUp: "पुढील प्रश्न विचारा",

    continue: "पुढे जा",
    seeResult: "निकाल पहा",
    cancel: "रद्द करा",
    guidedCheckTitle: "चरणबद्ध पात्रता तपासणी",
    guidedStepIndicator: "टप्पा {step} / 4",
    step1Title: "आपण कुठे राहता?",
    village: "गाव",
    villageSubtitle: "ग्रामीण ग्रामपंचायत",
    city: "शहर",
    citySubtitle: "शहरी नगरपालिका",
    step2Title: "आपले वय किती आहे?",
    below70: "70 पेक्षा कमी",
    below70Subtitle: "मानक कुटुंब संरक्षण",
    age70Plus: "70 किंवा त्याहून अधिक",
    age70PlusSubtitle: "आयुष्मान वय वंदना कार्ड",
    step3VillageTitle: "ग्रामीण परिस्थिती (लागू असलेले निवडा):",
    kuchaRoom: "फक्त एक कच्चे घर / खोली",
    noAdult1659: "16-59 वयोगटातील प्रौढ नसलेले कुटुंब",
    femaleHeaded: "महिला प्रमुख असलेले कुटुंब",
    disabledMember: "दिव्यांग सदस्य असलेले कुटुंब",
    scStFamily: "SC/ST कुटुंब",
    landlessLabour: "भूमिहीन शेतमजूर",
    noneOfThese: "यापैकी काहीही नाही",
    step3CityTitle: "शहरी व्यवसाय वर्ग (11 वर्ग):",
    rickshawPuller: "रिक्षा / ऑटो चालक",
    domesticWorker: "घरगुती कामगार",
    streetVendor: "फेरीवाला / पथविक्रेता",
    constructionWorker: "बांधकाम कामगार",
    sweeper: "सफाई कामगार",
    tailor: "शिंपी",
    driver: "चालक / वाहतूक कामगार",
    shopWorker: "दुकान मदतनीस",
    electrician: "इलेक्ट्रिशियन / मेकॅनिक",
    washerman: "धोबी",
    ragpicker: "कचरा वेचक",
    otherOccupation: "इतर व्यवसाय",
    step4Title: "कोणताही विशेष गट?",
    ashaAnganwadi: "आशा / अंगणवाडी कार्यकर्ती",
    bocwWorker: "बांधकाम कामगार (BOCW नोंदणीकृत)",
    noSpecialGroup: "काहीही नाही",

    aboutTitle: "स्वास्थ्य सहाय्यकाबद्दल",
    aboutKioskSubtitle: "स्वतंत्र समुदाय आरोग्य सेवा केंद्र",
    aboutModalBody: "नागरिकांना त्यांच्या स्वतःच्या भाषेत PM-JAY पात्रता आणि आवश्यक कागदपत्रे समजून घेण्यास स्वास्थ्य सहाय्यक मदत करतो. प्रवास करण्यापूर्वी स्थानिक आरोग्य कार्यालयाशी संपर्क साधा.",
    gotIt: "समजले",

    locationConsentTitle: "भाषा आपोआप निवडावी का?",
    locationConsentDesc: "राज्य ओळखण्यासाठी स्थान परवानगी द्या. स्थान जतन केले जात नाही.",
    locationConsentAllow: "परवानगी द्या",
    locationConsentChooseMyself: "मी स्वतः निवडतो",
    detectedState: "ओळखले गेले",
    changeLanguage: "बदला",

    continueBtn: "पुढे जा",
    backBtn: "मागे",
    confirmBeforeTravel: "प्रवास करण्यापूर्वी आपल्या स्थानिक आरोग्य कार्यालयाशी संपर्क साधा.",
    documentsMustBring: "अनिवार्य",
    documentsMayBeAsked: "मागितली जाऊ शकणारी कागदपत्रे",
  },

  "bn-IN": {
    title: "Swasthya Sahayak (स्वास्थ्य सहायक)",
    appSubtitle: "আয়ুষ্মান ভারত PM-JAY যোগ্যতার জন্য বিনামূল্যের সম্প্রদায় সরঞ্জাম",
    communityHelper: "সম্প্রদায় সহায়ক",
    welcomeHeading: "নমস্কার! আপনার আয়ুষ্মান ভারত যোগ্যতা পরীক্ষা করুন",
    welcomeSubtitle: "আপনার বয়স, পেশা, পরিবারের অবস্থা বা রেশন কার্ড সম্পর্কে আপনার নিজের ভাষায় জিজ্ঞাসা করুন।",
    quickCheckButton: "দ্রুত যোগ্যতা পরীক্ষা (৪ ট্যাপ)",
    commonQuestionsLabel: "অথবা সাধারণ প্রশ্ন জিজ্ঞাসা করুন:",
    chip1: "আমার বয়স ৭২ বছর, আমি কি আয়ুষ্মান কার্ড পেতে পারি?",
    chip2: "আমি শহরে রিকশাচালক, আমি কি যোগ্য?",

    questionsHistory: "প্রশ্নের ইতিহাস",
    historyEmpty: "আপনার সাম্প্রতিক প্রশ্নগুলি এখানে প্রদর্শিত হবে।",
    officialPortals: "অফিসিয়াল পোর্টাল",
    pmjayOfficialSite: "PM-JAY অফিসিয়াল সাইট",
    mySchemePortal: "myScheme: AB PM-JAY",
    aboutProject: "প্রকল্প সম্পর্কে",
    back: "পেছনে",
    home: "হোম",
    clearHistory: "মুছুন",

    inputPlaceholder: "আপনার যোগ্যতা, নথিপত্র বা সুবিধা সম্পর্কে জিজ্ঞাসা করুন...",
    sendButton: "পাঠান",
    listening: "শুনছি... অনুগ্রহ করে বলুন",
    demoMode: "ডেমো মোড",
    exitDemo: "ডেমো বন্ধ করুন",
    footerDisclaimer: "স্বাধীন সম্প্রদায় সরঞ্জাম। এটি ভারত সরকারের আনুষ্ঠানিক পরিষেবা নয়। ইতিহাস কেবল এই ডিভাইসেই সংরক্ষিত থাকে।",

    schemeEligibility: "পরিকল্পনা যোগ্যতা",
    eligible: "যোগ্য",
    notEligible: "যোগ্য নন",
    maybe: "সম্ভবত",
    why: "কারণ",
    documentsToBring: "আনার মতো নথিপত্র",
    mustBring: "বাধ্যতামূলক",
    mayBeAskedFor: "চাওয়া হতে পারে এমন নথিপত্র",
    whatToDoNext: "এরপর কী করতে হবে",
    source: "উৎস",
    copyChecklist: "তালিকা কপি করুন",
    copied: "কপি হয়েছে!",
    print: "প্রিন্ট",
    printVisitSlip: "ভিজিট স্লিপ প্রিন্ট করুন",
    confirmWithOffice: "ভ্রমণের পূর্বে আপনার স্থানীয় স্বাস্থ্য কার্যালয়ে নিশ্চিত করুন।",
    readAloud: "পড়ে শোনান",
    stopReading: "থামুন",
    askFollowUp: "পরবর্তী প্রশ্ন করুন",

    continue: "চালিয়ে যান",
    seeResult: "ফলাফল দেখুন",
    cancel: "বাতিল করুন",
    guidedCheckTitle: "ধাপে ধাপে যোগ্যতা পরীক্ষা",
    guidedStepIndicator: "ধাপ {step} / ৪",
    step1Title: "আপনি কোথায় থাকেন?",
    village: "গ্রাম",
    villageSubtitle: "গ্রামীণ গ্রাম পঞ্চায়েত",
    city: "শহর",
    citySubtitle: "পৌরসভা",
    step2Title: "আপনার বয়স কত?",
    below70: "৭০-এর নিচে",
    below70Subtitle: "সাধারণ পারিবারিক সুরক্ষা",
    age70Plus: "৭০ বা তার বেশি",
    age70PlusSubtitle: "আয়ুষ্মান বয় বন্দনা কার্ড",
    step3VillageTitle: "গ্রামীণ অবস্থা (প্রযোজ্য সব নির্বাচন করুন):",
    kuchaRoom: "কেবলমাত্র একটি কাঁচা ঘর",
    noAdult1659: "১৬-৫৯ বছর বয়সী কোনও প্রাপ্তবয়স্ক নেই",
    femaleHeaded: "মহিলা চালিত পরিবার",
    disabledMember: "প্রতিবন্ধী সদস্যযুক্ত পরিবার",
    scStFamily: "SC/ST পরিবার",
    landlessLabour: "ভূমিহীন দিনমজুর",
    noneOfThese: "এগুলির কোনটিই নয়",
    step3CityTitle: "পেশাগত শ্রেণি (১১টি নগর শ্রেণি):",
    rickshawPuller: "রিকশা / অটো চালক",
    domesticWorker: "গৃহকর্মী",
    streetVendor: "হকার / পথবিক্রেতা",
    constructionWorker: "নির্মাণ শ্রমিক",
    sweeper: "পরিচ্ছন্নতাকর্মী",
    tailor: "দর্জি",
    driver: "চালক / পরিবহন কর্মী",
    shopWorker: "দোকান সহায়ক",
    electrician: "ইলেকট্রিশিয়ান / মেকানিক",
    washerman: "ধোপা",
    ragpicker: "টোকাই / আবর্জনা সংগ্রাহক",
    otherOccupation: "অন্যান্য পেশা",
    step4Title: "কোনও বিশেষ গোষ্ঠী?",
    ashaAnganwadi: "আশা / অঙ্গনওয়াড়ি কর্মী",
    bocwWorker: "নির্মাণ কর্মী (BOCW)",
    noSpecialGroup: "কোনটিই নয়",

    aboutTitle: "স্বাস্থ্য সহায়ক সম্পর্কে",
    aboutKioskSubtitle: "স্বাধীন সম্প্রদায় স্বাস্থ্য পরিষেবা কিওস্ক",
    aboutModalBody: "স্বাস্থ্য সহায়ক নাগরিকদের তাদের নিজস্ব ভাষায় PM-JAY যোগ্যতা এবং কী কী নথি আনতে হবে তা বুঝতে সহায়তা করে। ভ্রমণ করার আগে স্থানীয় স্বাস্থ্য কেন্দ্রে যাচাই করুন।",
    gotIt: "বুঝেছি",

    locationConsentTitle: "স্বয়ংক্রিয়ভাবে ভাষা নির্বাচন করবেন?",
    locationConsentDesc: "ভাষা চয়নের জন্য অবস্থানের অনুমতি দিন। অবস্থান সংরক্ষণ করা হয় না।",
    locationConsentAllow: "অনুমতি দিন",
    locationConsentChooseMyself: "নিজে নির্বাচন করব",
    detectedState: "সনাক্ত হয়েছে",
    changeLanguage: "পরিবর্তন",

    continueBtn: "চালিয়ে যান",
    backBtn: "পেছনে",
    confirmBeforeTravel: "ভ্রমণের পূর্বে আপনার স্থানীয় স্বাস্থ্য কার্যালয়ে নিশ্চিত করুন।",
    documentsMustBring: "বাধ্যতামূলক",
    documentsMayBeAsked: "চাওয়া হতে পারে এমন নথিপত্র",
  },

  "ml-IN": {
    title: "Swasthya Sahayak (स्वास्थ्य सहायक)",
    appSubtitle: "ആയുഷ്മാൻ ഭാരത് PM-JAY യോഗ്യതയ്ക്കുള്ള സൗജന്യ കമ്മ്യൂണിറ്റി ഉപകരണം",
    communityHelper: "കമ്മ്യൂണിറ്റി സഹായി",
    welcomeHeading: "നമസ്കാരം! നിങ്ങളുടെ ആയുഷ്മാൻ ഭാരത് യോഗ്യത പരിശോധിക്കുക",
    welcomeSubtitle: "നിങ്ങളുടെ പ്രായം, ജോലി, കുടുംബ സാഹചര്യം അല്ലെങ്കിൽ റേഷൻ കാർഡ് എന്നിവയെക്കുറിച്ച് നിങ്ങളുടെ മാതൃഭാഷയിൽ ചോദിക്കുക.",
    quickCheckButton: "ദ്രുത യോഗ്യതാ പരിശോധന (4 ടാപ്പുകൾ)",
    commonQuestionsLabel: "അല്ലെങ്കിൽ പൊതുവായ ചോദ്യങ്ങൾ ചോദിക്കുക:",
    chip1: "എനിക്ക് 72 വയസ്സായി, എനിക്ക് ആയുഷ്മാൻ കാർഡ് ലഭിക്കുമോ?",
    chip2: "ഞാൻ നഗരത്തിൽ റിക്ഷാ തൊഴിലാളിയാണ്, എനിക്ക് അർഹതയുണ്ടോ?",

    questionsHistory: "ചോദ്യങ്ങളുടെ ചരിത്രം",
    historyEmpty: "നിങ്ങളുടെ സമീപകാല ചോദ്യങ്ങൾ ഇവിടെ ദൃശ്യമാകും.",
    officialPortals: "ഔദ്യോഗിക പോർട്ടലുകൾ",
    pmjayOfficialSite: "PM-JAY ഔദ്യോഗിക സൈറ്റ്",
    mySchemePortal: "myScheme: AB PM-JAY",
    aboutProject: "പദ്ധതിയെക്കുറിച്ച്",
    back: "പിന്നോട്ട്",
    home: "ഹോം",
    clearHistory: "മായ്ക്കുക",

    inputPlaceholder: "നിങ്ങളുടെ യോഗ്യത, രേഖകൾ അല്ലെങ്കിൽ ആനുകൂല്യങ്ങളെക്കുറിച്ച് ചോദിക്കുക...",
    sendButton: "അയക്കുക",
    listening: "ശ്രദ്ധിക്കുന്നു... സംസാരിക്കുക",
    demoMode: "ഡെമോ മോഡ്",
    exitDemo: "ഡെമോ അവസാനിപ്പിക്കുക",
    footerDisclaimer: "സ്വതന്ത്ര കമ്മ്യൂണിറ്റി ഉപകരണം. ഇത് ഇന്ത്യാ ഗവൺമെന്റിന്റെ ഔദ്യോഗിക സേവനമല്ല. ചരിത്രം ഈ ഉപകരണത്തിൽ മാത്രമേ സംരക്ഷിക്കപ്പെടൂ.",

    schemeEligibility: "പദ്ധതി യോഗ്യത",
    eligible: "അർഹതയുണ്ട്",
    notEligible: "അർഹതയില്ല",
    maybe: "സാധ്യതയുണ്ട്",
    why: "കാരണം",
    documentsToBring: "കൊണ്ടുവരേണ്ട രേഖകൾ",
    mustBring: "നിർബന്ധം",
    mayBeAskedFor: "ആവശ്യപ്പെട്ടേക്കാവുന്ന രേഖകൾ",
    whatToDoNext: "അടുത്തതായി എന്ത് ചെയ്യണം",
    source: "ഉറവിടം",
    copyChecklist: "പട്ടിക പകർത്തുക",
    copied: "പകർത്തി!",
    print: "പ്രിന്റ് ചെയ്യുക",
    printVisitSlip: "വിസിറ്റ് സ്ലിപ്പ് പ്രിന്റ് ചെയ്യുക",
    confirmWithOffice: "യാത്ര ചെയ്യുന്നതിന് മുൻപ് നിങ്ങളുടെ പ്രാദേശിക ആരോഗ്യ ഓഫീസുമായി സ്ഥിരീകരിക്കുക.",
    readAloud: "വായിച്ചു കേൾക്കുക",
    stopReading: "നിർത്തുക",
    askFollowUp: "തുടർചോദ്യം ചോദിക്കുക",

    continue: "തുടരുക",
    seeResult: "ഫലം കാണുക",
    cancel: "റദ്ദാക്കുക",
    guidedCheckTitle: "ഘട്ടം ഘട്ടമായുള്ള യോഗ്യതാ പരിശോധന",
    guidedStepIndicator: "ഘട്ടം {step} / 4",
    step1Title: "നിങ്ങൾ എവിടെയാണ് താമസിക്കുന്നത്?",
    village: "ഗ്രാമം",
    villageSubtitle: "ഗ്രാമപഞ്ചായത്ത്",
    city: "നഗരം",
    citySubtitle: "മുനിസിപ്പാലിറ്റി",
    step2Title: "നിങ്ങളുടെ പ്രായം എത്രയാണ്?",
    below70: "70 വയസ്സിന് താഴെ",
    below70Subtitle: "സാധാരണ കുടുംബ പരിരക്ഷ",
    age70Plus: "70 വയസ്സോ അതിൽ കൂടുതലോ",
    age70PlusSubtitle: "ആയുഷ്മാൻ വയോ വന്ദന കാർഡ്",
    step3VillageTitle: "ഗ്രാമീണ സാഹചര്യങ്ങൾ (ബാധകമായവ തിരഞ്ഞെടുക്കുക):",
    kuchaRoom: "ഒരു കച്ചാ മുറി മാത്രമുള്ള വീട്",
    noAdult1659: "16-59 പ്രായത്തിലുള്ള മുതിർന്നവരില്ലാത്ത കുടുംബം",
    femaleHeaded: "സ്ത്രീ ഗൃഹനാഥയായ കുടുംബം",
    disabledMember: "ഭിന്നശേഷിയുള്ള അംഗമുള്ള കുടുംബം",
    scStFamily: "SC/ST കുടുംബം",
    landlessLabour: "ഭൂമിയില്ലാത്ത കൂലിപ്പണിക്കാർ",
    noneOfThese: "ഇതൊന്നുമല്ല",
    step3CityTitle: "നഗര തൊഴിൽ വിഭാഗം (11 വിഭാഗങ്ങൾ):",
    rickshawPuller: "റിക്ഷാ / ഓട്ടോ തൊഴിലാളി",
    domesticWorker: "ഗാർഹിക തൊഴിലാളി",
    streetVendor: "തെരുവ് കച്ചവടക്കാരൻ",
    constructionWorker: "നിർമ്മാണ തൊഴിലാളി",
    sweeper: "ശുചീകരണ തൊഴിലാളി",
    tailor: "തയ്യൽക്കാരൻ",
    driver: "ഡ്രൈവർ / ഗതാഗത തൊഴിലാളി",
    shopWorker: "കടയിലെ സഹായി",
    electrician: "ഇലക്ട്രീഷ്യൻ / മെക്കാനിക്",
    washerman: "അലക്കുകാരൻ (ധോബി)",
    ragpicker: "ആക്രി പെറുക്കുന്നവർ",
    otherOccupation: "മറ്റ് തൊഴിൽ",
    step4Title: "പ്രത്യേക വിഭാഗങ്ങൾ എന്തെങ്കിലും?",
    ashaAnganwadi: "ആശ / അങ്കണവാടി പ്രവർത്തകർ",
    bocwWorker: "നിർമ്മാണ തൊഴിലാളി (BOCW)",
    noSpecialGroup: "ഇതൊന്നുമല്ല",

    aboutTitle: "സ്വാസ്ഥ്യ സഹായക് കുറിച്ച്",
    aboutKioskSubtitle: "സ്വതന്ത്ര കമ്മ്യൂണിറ്റി ഹെൽത്ത് കെയർ കിയോസ്ക്",
    aboutModalBody: "ആയുഷ്മാൻ ഭാരത് യോഗ്യതയും കൊണ്ടുവരേണ്ട രേഖകളും സ്വന്തം ഭാഷയിൽ മനസ്സിലാക്കാൻ സ്വാസ്ഥ്യ സഹായക് ജനങ്ങളെ സഹായിക്കുന്നു. യാത്ര തിരിക്കുന്നതിന് മുൻപ് പ്രാദേശിക ആരോഗ്യ ഓഫീസുമായി ബന്ധപ്പെടുക.",
    gotIt: "മനസ്സിലായി",

    locationConsentTitle: "ഭാഷ സ്വയമേവ തിരഞ്ഞെടുക്കണോ?",
    locationConsentDesc: "സംസ്ഥാനം തിരിച്ചറിയാൻ ലൊക്കേഷൻ അനുമതി നൽകുക. ലൊക്കേഷൻ വിവരങ്ങൾ സൂക്ഷിക്കില്ല.",
    locationConsentAllow: "അനുവദിക്കുക",
    locationConsentChooseMyself: "സ്വയം തിരഞ്ഞെടുക്കുക",
    detectedState: "കണ്ടെത്തി",
    changeLanguage: "മാറ്റുക",

    continueBtn: "തുടരുക",
    backBtn: "പിന്നോട്ട്",
    confirmBeforeTravel: "യാത്ര ചെയ്യുന്നതിന് മുൻപ് നിങ്ങളുടെ പ്രാദേശിക ആരോഗ്യ ഓഫീസുമായി സ്ഥിരീകരിക്കുക.",
    documentsMustBring: "നിർബന്ധം",
    documentsMayBeAsked: "ആവശ്യപ്പെട്ടേക്കാവുന്ന രേഖകൾ",
  },
};

export const FALLBACK_TRANSLATIONS: Record<string, FallbackLocale> = {
  "en-IN": {
    demoFallbackMessage:
      "The AI assistant is not reachable right now. Please tap the \"Quick eligibility check (4 taps)\" button to check your PM-JAY eligibility offline, or verify with your nearest health office.",
    rulesFollowUpQuestion: "Do you live in a village or a city? What is your age?",
    rules: {
      eligibleYes: "Eligible",
      eligibleMaybe: "Maybe - check with your health office",
      seniorWhy:
        "All senior citizens aged 70 years and above are eligible for up to ₹5 lakh annual health coverage (Ayushman Vay Vandana Card) under Ayushman Bharat PM-JAY.",
      seniorMustBring: ["Aadhaar Card (proof of age and identity)"],
      seniorMayBeAsked: ["Ration Card or Family ID", "Active mobile phone linked to Aadhaar (for OTP verification)"],
      seniorSteps: [
        "Visit your nearest Village Common Service Centre (CSC) or Arogya Mitra desk at an empanelled hospital.",
        "Complete Aadhaar-based biometric e-KYC.",
        "Collect your Ayushman Vay Vandana Card.",
      ],
      ashaWhy: "ASHA and Anganwadi workers are eligible for ₹5 lakh annual health coverage under Ayushman Bharat PM-JAY.",
      ashaMustBring: ["Aadhaar Card", "ASHA / Anganwadi Official ID"],
      bocwWhy: "Registered Building and Other Construction Workers (BOCW) are eligible for ₹5 lakh annual health cover under Ayushman Bharat PM-JAY.",
      bocwMustBring: ["Aadhaar Card", "BOCW Registration Card / Labour Welfare Card"],
      workerMayBeAsked: ["Ration Card or Family ID", "Aadhaar-linked active mobile phone"],
      workerSteps: [
        "Visit your nearest Village Common Service Centre (CSC) or Arogya Mitra desk.",
        "Provide your Worker ID and Aadhaar for verification.",
        "Obtain your Ayushman Bharat golden card.",
      ],
      ruralWhy:
        "Rural households meeting SECC 2011 criteria (such as SC/ST families, single kucha room, landless manual labour, disabled members, or female-headed households) are eligible for ₹5 lakh annual healthcare coverage under PM-JAY.",
      ruralMustBring: ["Aadhaar Card for family members", "Ration Card or Family Register copy"],
      ruralMayBeAsked: ["Category Certificate (SC/ST) or Disability Certificate (if applicable)", "Aadhaar-linked mobile phone"],
      ruralSteps: [
        "Visit your nearest Village Common Service Centre (CSC) or Gram Panchayat office.",
        "Check your family details on beneficiary.nha.gov.in and complete Aadhaar e-KYC.",
        "Collect your Ayushman Bharat golden card.",
      ],
      urbanWhy:
        "Workers in the 11 urban occupational categories (rickshaw pullers, auto drivers, domestic workers, street vendors, construction workers, sweepers, tailors, shop workers, electricians, washermen, and ragpickers) are eligible for ₹5 lakh annual health coverage under Ayushman Bharat PM-JAY.",
      urbanMustBring: ["Aadhaar Card", "Ration Card or Family ID"],
      urbanMayBeAsked: ["Occupation ID / Trade Card / Driving License (if available)", "Aadhaar-linked active mobile phone"],
      urbanSteps: [
        "Visit your local CSC centre or hospital Arogya Mitra desk.",
        "Verify your name on beneficiary.nha.gov.in and complete biometric e-KYC.",
        "Receive your Ayushman Bharat golden card.",
      ],
      maybeWhy:
        "Maybe - check with your health office. Your family may qualify on the SECC beneficiary list or under a state health scheme. Confirm with an Arogya Mitra or CSC operator.",
      maybeMustBring: ["Aadhaar Card", "Ration Card or Family ID"],
      maybeMayBeAsked: ["Proof of residence", "Aadhaar-linked active mobile phone"],
      maybeSteps: [
        "Visit your nearest Village Common Service Centre (CSC) or empanelled hospital.",
        "Ask the operator to check your family name on beneficiary.nha.gov.in using your Ration Card or Aadhaar.",
        "If listed, complete Aadhaar e-KYC to generate your card.",
      ],
      sourceText: "Ayushman Bharat PM-JAY / National Health Authority (NHA)",
    },
  },

  "hi-IN": {
    demoFallbackMessage:
      "AI सेवा अभी उपलब्ध नहीं है। कृपया अपनी PM-JAY पात्रता ऑफ़लाइन जांचने के लिए \"त्वरित पात्रता जांच (4 टैप)\" बटन दबाएं, या अपने नजदीकी स्वास्थ्य कार्यालय में पुष्टि करें।",
    rulesFollowUpQuestion: "क्या आप गाँव में रहते हैं या शहर में? आपकी उम्र क्या है?",
    rules: {
      eligibleYes: "पात्र हैं",
      eligibleMaybe: "शायद - अपने स्वास्थ्य कार्यालय में जांच कराएं",
      seniorWhy:
        "70 वर्ष या उससे अधिक आयु के सभी वरिष्ठ नागरिक आयुष्मान भारत PM-JAY के तहत प्रति वर्ष ₹5 लाख तक के निःशुल्क इलाज (आयुष्मान वय वंदना कार्ड) के पात्र हैं।",
      seniorMustBring: ["आधार कार्ड (उम्र और पहचान सत्यापन हेतु)"],
      seniorMayBeAsked: ["राशन कार्ड (परिवार सत्यापन हेतु)", "आधार से जुड़ा मोबाइल नंबर (OTP सत्यापन के लिए)"],
      seniorSteps: [
        "अपने निकटतम ग्राम सेवा केंद्र (CSC) या अस्पताल के आरोग्य मित्र काउंटर पर जाएं।",
        "अपना आधार कार्ड देकर बायोमेट्रिक e-KYC पूरा करें।",
        "अपना आयुष्मान वय वंदना कार्ड प्राप्त करें।",
      ],
      ashaWhy: "आशा और आंगनवाड़ी कार्यकर्ता आयुष्मान भारत PM-JAY के ₹5 लाख वार्षिक स्वास्थ्य कवर के लिए पात्र हैं।",
      ashaMustBring: ["आधार कार्ड", "आशा/आंगनवाड़ी पहचान पत्र"],
      bocwWhy: "पंजीकृत भवन एवं अन्य सन्निर्माण कर्मकार (BOCW) श्रमिक आयुष्मान भारत PM-JAY के ₹5 लाख स्वास्थ्य कवर के लिए पात्र हैं।",
      bocwMustBring: ["आधार कार्ड", "BOCW श्रमिक पंजीकरण कार्ड"],
      workerMayBeAsked: ["राशन कार्ड या परिवार पहचान पत्र", "आधार से जुड़ा मोबाइल नंबर"],
      workerSteps: [
        "अपने पहचान पत्र और आधार कार्ड के साथ नजदीकी सीएससी केंद्र या स्वास्थ्य केंद्र जाएं।",
        "e-KYC सत्यापन पूरा करें।",
        "अपना आयुष्मान कार्ड प्राप्त करें।",
      ],
      ruralWhy:
        "ग्रामीण SECC 2011 मानदंडों (जैसे SC/ST परिवार, एक कच्चा कमरा, भूमिहीन दिहाड़ी मजदूर, दिव्यांग सदस्य या महिला प्रधान परिवार) के अंतर्गत आने वाले परिवार आयुष्मान भारत PM-JAY के ₹5 लाख वार्षिक स्वास्थ्य कवर के लिए पात्र हैं।",
      ruralMustBring: ["परिवार के सदस्यों का आधार कार्ड", "राशन कार्ड या परिवार रजिस्टर नकल"],
      ruralMayBeAsked: ["जाति प्रमाण पत्र (SC/ST) या दिव्यांग प्रमाण पत्र", "आधार से जुड़ा मोबाइल नंबर"],
      ruralSteps: [
        "अपने मूल आधार कार्ड और राशन कार्ड के साथ निकटतम ग्राम सेवा केंद्र (CSC) जाएं।",
        "पोर्टल पर पात्रता जांच करवाएं और बायोमेट्रिक e-KYC करें।",
        "अपना आयुष्मान कार्ड प्राप्त करें।",
      ],
      urbanWhy:
        "शहरी क्षेत्रों की 11 व्यावसायिक श्रेणियों (रिक्शा/ऑटो चालक, घरेलू कामगार, रेहड़ी-पटरी विक्रेता, निर्माण श्रमिक, सफाईकर्मी, दर्जी, दुकान सहायक, इलेक्ट्रीशियन, धोबी, कचरा बीनने वाले) के परिवार ₹5 लाख वार्षिक स्वास्थ्य कवर के लिए पात्र हैं।",
      urbanMustBring: ["आधार कार्ड", "राशन कार्ड या परिवार पहचान पत्र"],
      urbanMayBeAsked: ["व्यावसायिक पहचान पत्र / ड्राइविंग लाइसेंस (यदि उपलब्ध हो)", "आधार से जुड़ा मोबाइल नंबर"],
      urbanSteps: [
        "निकटतम सीएससी केंद्र या अस्पताल के आरोग्य मित्र काउंटर पर जाएं।",
        "beneficiary.nha.gov.in पर नाम जांच करवाएं और e-KYC कराएं।",
        "आयुष्मान गोल्डन कार्ड प्राप्त करें।",
      ],
      maybeWhy:
        "शायद - अपने स्वास्थ्य कार्यालय से जांच कराएं। यदि आपका परिवार SECC सूची में है या राज्य की स्वास्थ्य योजना में आता है, तो आप पात्र हो सकते हैं।",
      maybeMustBring: ["आधार कार्ड", "राशन कार्ड"],
      maybeMayBeAsked: ["निवास प्रमाण पत्र", "आधार से जुड़ा मोबाइल नंबर"],
      maybeSteps: [
        "अपने निकटतम ग्राम सेवा केंद्र (CSC) या सरकारी अस्पताल जाएं।",
        "ऑपरेटर से beneficiary.nha.gov.in पर राशन कार्ड या आधार से नाम खोजने को कहें।",
        "नाम मिलने पर तुरंत e-KYC करवाएं।",
      ],
      sourceText: "आयुष्मान भारत PM-JAY / राष्ट्रीय स्वास्थ्य प्राधिकरण (NHA)",
    },
  },

  "kn-IN": {
    demoFallbackMessage:
      "AI ಸೇವೆ ಸದ್ಯಕ್ಕೆ ಲಭ್ಯವಿಲ್ಲ. ನಿಮ್ಮ PM-JAY ಅರ್ಹತೆಯನ್ನು ಆಫ್‌ಲೈನ್‌ನಲ್ಲಿ ಪರಿಶೀಲಿಸಲು ದಯವಿಟ್ಟು \"ತ್ವರಿತ ಅರ್ಹತೆ ಪರಿಶೀಲನೆ (4 ಟ್ಯಾಪ್‌ಗಳು)\" ಬಟನ್ ಒತ್ತಿರಿ, ಅಥವಾ ನಿಮ್ಮ ಹತ್ತಿರದ ಆರೋಗ್ಯ ಕಚೇರಿಯಲ್ಲಿ ವಿಚಾರಿಸಿ.",
    rulesFollowUpQuestion: "ನೀವು ಹಳ್ಳಿಯಲ್ಲಿ ವಾಸಿಸುತ್ತೀರಾ ಅಥವಾ ನಗರದಲ್ಲಿ? ನಿಮ್ಮ ವಯಸ್ಸು ಎಷ್ಟು?",
    rules: {
      eligibleYes: "ಅರ್ಹರು",
      eligibleMaybe: "ಇರಬಹುದು - ನಿಮ್ಮ ಆರೋಗ್ಯ ಕಚೇರಿಯಲ್ಲಿ ಪರಿಶೀಲಿಸಿ",
      seniorWhy:
        "70 ವರ್ಷ ಮತ್ತು ಅದಕ್ಕಿಂತ ಹೆಚ್ಚಿನ ವಯಸ್ಸಿನ ಎಲ್ಲಾ ಹಿರಿಯ ನಾಗರಿಕರು ಆಯುಷ್ಮಾನ್ ಭಾರತ್ PM-JAY ಅಡಿಯಲ್ಲಿ ₹5 ಲಕ್ಷದವರೆಗೆ ವಾರ್ಷಿಕ ಉಚಿತ ಚಿಕಿತ್ಸೆಗೆ (ಆಯುಷ್ಮಾನ್ ವಯ ವಂದನಾ ಕಾರ್ಡ್) ಅರ್ಹರಾಗಿದ್ದಾರೆ.",
      seniorMustBring: ["ಆಧಾರ್ ಕಾರ್ಡ್ (ವಯಸ್ಸು ಮತ್ತು ಗುರುತಿನ ದೃಢೀಕರಣಕ್ಕಾಗಿ)"],
      seniorMayBeAsked: ["ರೇಷನ್ ಕಾರ್ಡ್ (ಕುಟುಂಬದ ವಿವರಗಳಿಗಾಗಿ)", "ಆಧಾರ್ ಲಿಂಕ್ ಆಗಿರುವ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ (OTP ಗಾಗಿ)"],
      seniorSteps: [
        "ನಿಮ್ಮ ಹತ್ತಿರದ ಗ್ರಾಮ ಒನ್ / ಸಿಎಸ್‌ಸಿ ಕೇಂದ್ರ ಅಥವಾ ಆಸ್ಪತ್ರೆಯ ಆರೋಗ್ಯ ಮಿತ್ರ ಕೌಂಟರ್‌ಗೆ ಭೇಟಿ ನೀಡಿ.",
        "ಆಧಾರ್ ಬಯೋಮೆಟ್ರಿಕ್ ಇ-ಕೆವೈಸಿ ಮಾಡಿಸಿ.",
        "ನಿಮ್ಮ ಆಯುಷ್ಮಾನ್ ವಯ ವಂದನಾ ಕಾರ್ಡ್ ಪಡೆದುಕೊಳ್ಳಿ.",
      ],
      ashaWhy: "ಆಶಾ ಮತ್ತು ಅಂಗನವಾಡಿ ಕಾರ್ಯಕರ್ತೆಯರು ಆಯುಷ್ಮಾನ್ ಭಾರತ್ PM-JAY ಅಡಿಯಲ್ಲಿ ₹5 ಲಕ್ಷ ವಾರ್ಷಿಕ ಆರೋಗ್ಯ ರಕ್ಷಣೆಗೆ ಅರ್ಹರಾಗಿದ್ದಾರೆ.",
      ashaMustBring: ["ಆಧಾರ್ ಕಾರ್ಡ್", "ಆಶಾ/ಅಂಗನವಾಡಿ ಗುರುತಿನ ಚೀಟಿ"],
      bocwWhy: "ನೋಂದಾಯಿತ ಕಟ್ಟಡ ಕಾರ್ಮಿಕರು (BOCW) ಆಯುಷ್ಮಾನ್ ಭಾರತ್ PM-JAY ಅಡಿಯಲ್ಲಿ ₹5 ಲಕ್ಷ ವಾರ್ಷಿಕ ಚಿಕಿತ್ಸಾ ರಕ್ಷಣೆಗೆ ಅರ್ಹರಾಗಿದ್ದಾರೆ.",
      bocwMustBring: ["ಆಧಾರ್ ಕಾರ್ಡ್", "BOCW ಕಾರ್ಮಿಕ ನೋಂದಣಿ ಕಾರ್ಡ್"],
      workerMayBeAsked: ["ರೇಷನ್ ಕಾರ್ಡ್", "ಮೊಬೈಲ್ ಸಂಖ್ಯೆ"],
      workerSteps: [
        "ನಿಮ್ಮ ದಾಖಲೆಗಳೊಂದಿಗೆ ಹತ್ತಿರದ ಗ್ರಾಮ ಒನ್ ಅಥವಾ ಸಿಎಸ್‌ಸಿ ಕೇಂದ್ರಕ್ಕೆ ಭೇಟಿ ನೀಡಿ.",
        "ಇ-ಕೆವೈಸಿ ಮಾಡಿಸಿ.",
        "ನಿಮ್ಮ ಆಯುಷ್ಮಾನ್ ಕಾರ್ಡ್ ಪಡೆದುಕೊಳ್ಳಿ.",
      ],
      ruralWhy:
        "ಗ್ರಾಮೀಣ SECC ಮಾನದಂಡಗಳ (ಪರಿಶಿಷ್ಟ ಜಾತಿ/ಪಂಗಡ, ಕಚ್ಚಾ ಮನೆ, ಭೂಹೀನ ಕೂಲಿ ಕಾರ್ಮಿಕರು, ಅಂಗವಿಕಲ ಸದಸ್ಯರು ಅಥವಾ ಮಹಿಳಾ ಪ್ರಧಾನ ಕುಟುಂಬ) ಅಡಿಯಲ್ಲಿ ಬರುವ ಕುಟುಂಬಗಳು ₹5 ಲಕ್ಷ ವಾರ್ಷಿಕ ಉಚಿತ ಚಿಕಿತ್ಸೆಗೆ ಅರ್ಹವಾಗಿವೆ.",
      ruralMustBring: ["ಕುಟುಂಬದ ಸದಸ್ಯರ ಆಧಾರ್ ಕಾರ್ಡ್", "ರೇಷನ್ ಕಾರ್ಡ್"],
      ruralMayBeAsked: ["ಜಾತಿ ಪ್ರಮಾಣ ಪತ್ರ (SC/ST) ಅಥವಾ ಅಂಗವಿಕಲ ಪ್ರಮಾಣ ಪತ್ರ", "ಮೊಬೈಲ್ ಸಂಖ್ಯೆ"],
      ruralSteps: [
        "ನಿಮ್ಮ ಮೂಲ ದಾಖಲೆಗಳೊಂದಿಗೆ ಹತ್ತಿರದ ಗ್ರಾಮ ಒನ್ ಅಥವಾ ಸಿಎಸ್‌ಸಿ ಕೇಂದ್ರಕ್ಕೆ ಭೇಟಿ ನೀಡಿ.",
        "ಇ-ಕೆವೈಸಿ ಪರಿಶೀಲನೆ ಪೂರ್ಣಗೊಳಿಸಿ.",
        "ನಿಮ್ಮ ಆಯುಷ್ಮಾನ್ ಕಾರ್ಡ್ ಪಡೆದುಕೊಳ್ಳಿ.",
      ],
      urbanWhy:
        "ನಗರ ಪ್ರದೇಶಗಳಲ್ಲಿ 11 ವೃತ್ತಿಪರ ವರ್ಗಗಳ (ರಿಕ್ಷಾ/ಆಟೋ ಚಾಲಕರು, ಮನೆಕೆಲಸದವರು, ಬೀದಿ ವ್ಯಾಪಾರಿಗಳು, ಕಟ್ಟಡ ಕಾರ್ಮಿಕರು, ಪೌರಕಾರ್ಮಿಕರು, ಟೈಲರ್, ಅಂಗಡಿ ಕೆಲಸಗಾರರು, ಎಲೆಕ್ಟ್ರಿಷಿಯನ್, ಅಗಸರು, ಕಸ ಹೆಕ್ಕುವವರು) ಕುಟುಂಬಗಳು ₹5 ಲಕ್ಷ ವಾರ್ಷಿಕ ಚಿಕಿತ್ಸೆಗೆ ಅರ್ಹವಾಗಿವೆ.",
      urbanMustBring: ["ಆಧಾರ್ ಕಾರ್ಡ್", "ರೇಷನ್ ಕಾರ್ಡ್ ಅಥವಾ ಕುಟುಂಬ ಗುರುತಿನ ಚೀಟಿ"],
      urbanMayBeAsked: ["ವೃತ್ತಿ ಗುರುತಿನ ಚೀಟಿ / ಚಾಲನಾ ಪರವಾನಗಿ (ಲಭ್ಯವಿದ್ದರೆ)", "ಮೊಬೈಲ್ ಸಂಖ್ಯೆ"],
      urbanSteps: [
        "ನಿಮ್ಮ ಹತ್ತಿರದ ಸಿಎಸ್‌ಸಿ ಕೇಂದ್ರ ಅಥವಾ ಆಸ್ಪತ್ರೆಯ ಆರೋಗ್ಯ ಮಿತ್ರ ಕೌಂಟರ್‌ಗೆ ಭೇಟಿ ನೀಡಿ.",
        "ಇ-ಕೆವೈಸಿ ಮಾಡಿಸಿ.",
        "ನಿಮ್ಮ ಆಯುಷ್ಮಾನ್ ಕಾರ್ಡ್ ಪಡೆದುಕೊಳ್ಳಿ.",
      ],
      maybeWhy:
        "ಇರಬಹುದು - ನಿಮ್ಮ ಸ್ಥಳೀಯ ಆರೋಗ್ಯ ಕಚೇರಿಯಲ್ಲಿ ಪರಿಶೀಲಿಸಿ. ನಿಮ್ಮ ಹೆಸರು SECC ಪಟ್ಟಿಯಲ್ಲಿದ್ದರೆ ಅಥವಾ ರಾಜ್ಯ ಸರ್ಕಾರದ ಆರೋಗ್ಯ ಯೋಜನೆಯಲ್ಲಿದ್ದರೆ ನೀವು ಅರ್ಹರಾಗಿರಬಹುದು.",
      maybeMustBring: ["ಆಧಾರ್ ಕಾರ್ಡ್", "ರೇಷನ್ ಕಾರ್ಡ್"],
      maybeMayBeAsked: ["ನಿವಾಸ ಪ್ರಮಾಣ ಪತ್ರ", "ಮೊಬೈಲ್ ಸಂಖ್ಯೆ"],
      maybeSteps: [
        "ನಿಮ್ಮ ಹತ್ತಿರದ ಗ್ರಾಮ ಒನ್ ಅಥವಾ ಸಿಎಸ್‌ಸಿ ಕೇಂದ್ರಕ್ಕೆ ಭೇಟಿ ನೀಡಿ.",
        "ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ನಿಮ್ಮ ಹೆಸರು ಹುಡುಕಲು ಸಿಬ್ಬಂದಿಗೆ ವಿನಂತಿಸಿ.",
        "ಹೆಸರು ಕಂಡುಬಂದರೆ ಇ-ಕೆವೈಸಿ ಮಾಡಿಸಿ ಕಾರ್ಡ್ ಪಡೆದುಕೊಳ್ಳಿ.",
      ],
      sourceText: "ರಾಷ್ಟ್ರೀಯ ಆರೋಗ್ಯ ಪ್ರಾಧಿಕಾರ (NHA) / PM-JAY",
    },
  },

  "ta-IN": {
    demoFallbackMessage:
      "AI சேவை தற்போது கிடைக்கவில்லை. உங்கள் PM-JAY தகுதியை ஆஃப்லைனில் சரிபார்க்க \"விரைவான தகுதி சரிபார்ப்பு (4 தட்டுகள்)\" பொத்தானைத் தட்டவும் அல்லது உள்ளூர் சுகாதார அலுவலகத்தில் உறுதிப்படுத்தவும்.",
    rulesFollowUpQuestion: "நீங்கள் கிராமத்தில் வசிக்கிறீர்களா அல்லது நகரத்தில் வசிக்கிறீர்களா? உங்கள் வயது என்ன?",
    rules: {
      eligibleYes: "தகுதியுடையவர்",
      eligibleMaybe: "வாய்ப்புள்ளது - உள்ளூர் சுகாதார அலுவலகத்தில் சரிபார்க்கவும்",
      seniorWhy: "70 வயது மற்றும் அதற்கு மேற்பட்ட அனைத்து மூத்த குடிமக்களும் ஆயுஷ்மான் பாரத் PM-JAY கீழ் ஆண்டுக்கு ₹5 லட்சம் வரை இலவச மருத்துவக் காப்பீட்டுக்கு (ஆயுஷ்மான் வய வந்தனா அட்டை) தகுதியுடையவர்கள்.",
      seniorMustBring: ["ஆதார் அட்டை (வயது மற்றும் அடையாளச் சான்று)"],
      seniorMayBeAsked: ["ரேஷன் அட்டை", "ஆதாருடன் இணைக்கப்பட்ட கைபேசி எண் (OTP)"],
      seniorSteps: ["அருகிலுள்ள இ-சேவை / CSC மையம் அல்லது மருத்துவமனை ஆரோக்கிய மித்ரா மையத்திற்குச் செல்லவும்.", "ஆதார் e-KYC முடிக்கவும்.", "ஆயுஷ்மான் வய வந்தனா அட்டையைப் பெறவும்."],
      ashaWhy: "ஆஷா மற்றும் அங்கன்வாடி பணியாளர்கள் ஆயுஷ்மான் பாரத் PM-JAY ₹5 லட்சம் மருத்துவக் காப்பீட்டுக்குத் தகுதியுடையவர்கள்.",
      ashaMustBring: ["ஆதார் அட்டை", "ஆஷா / அங்கன்வாடி அடையாள அட்டை"],
      bocwWhy: "பதிவுசெய்யப்பட்ட கட்டுமானத் தொழிலாளர்கள் (BOCW) ஆயுஷ்மான் பாரத் PM-JAY ₹5 லட்சம் காப்பீட்டுக்குத் தகுதியுடையவர்கள்.",
      bocwMustBring: ["ஆதார் அட்டை", "BOCW தொழிலாளர் பதிவு அட்டை"],
      workerMayBeAsked: ["ரேஷன் அட்டை", "கைபேசி எண்"],
      workerSteps: ["அடையாள அட்டை மற்றும் ஆதாருடன் அருகிலுள்ள CSC மையத்திற்குச் செல்லவும்.", "e-KYC முடிக்கவும்.", "ஆயுஷ்மான் அட்டையைப் பெறவும்."],
      ruralWhy: "கிராமப்புற SECC 2011 விதிகளின் கீழ் (SC/ST குடும்பம், கச்சா அறை, நிலமற்ற கூலித் தொழிலாளர், மாற்றுத்திறனாளி உறுப்பினர், பெண் தலைமை குடும்பம்) வரும் குடும்பங்கள் ₹5 லட்சம் காப்பீட்டுக்குத் தகுதியுடையவை.",
      ruralMustBring: ["குடும்ப உறுப்பினர்களின் ஆதார் அட்டை", "ரேஷன் அட்டை"],
      ruralMayBeAsked: ["சாதிச் சான்றிதழ் (SC/ST) அல்லது மாற்றுத்திறனாளி சான்றிதழ்", "கைபேசி எண்"],
      ruralSteps: ["அருகிலுள்ள CSC மையத்திற்குச் செல்லவும்.", "e-KYC சரிபார்ப்பை முடிக்கவும்.", "ஆயுஷ்மான் அட்டையைப் பெறவும்."],
      urbanWhy: "11 நகர்ப்புற தொழில் பிரிவுகளில் (ரிக்‌ஷா/ஆட்டோ ஓட்டுநர், வீட்டுப் பணியாளர், தெருவோர வியாபாரி, கட்டுமானத் தொழிலாளி, தூய்மைப் பணியாளர், தையல்காரர், கடை உதவியாளர், எலக்ட்ரீஷியன், சலவைத் தொழிலாளி, குப்பை சேகரிப்பவர்) உள்ள குடும்பங்கள் ₹5 லட்சம் காப்பீட்டுக்குத் தகுதியுடையவை.",
      urbanMustBring: ["ஆதார் அட்டை", "ரேஷன் அட்டை"],
      urbanMayBeAsked: ["தொழில் அடையாள அட்டை / ஓட்டுநர் உரிமம்", "கைபேசி எண்"],
      urbanSteps: ["அருகிலுள்ள CSC மையம் அல்லது ஆரோக்கிய மித்ரா மையத்திற்குச் செல்லவும்.", "பெயரைச் சரிபார்த்து e-KYC முடிக்கவும்.", "ஆயுஷ்மான் அட்டையைப் பெறவும்."],
      maybeWhy: "வாய்ப்புள்ளது - உங்கள் உள்ளூர் சுகாதார அலுவலகத்தில் சரிபார்க்கவும். SECC பட்டியல் அல்லது மாநில திட்டத்தில் பெயர் இருந்தால் நீங்கள் தகுதி பெறலாம்.",
      maybeMustBring: ["ஆதார் அட்டை", "ரேஷன் அட்டை"],
      maybeMayBeAsked: ["முகவரிச் சான்று", "கைபேசி எண்"],
      maybeSteps: ["அருகிலுள்ள CSC மையம் அல்லது அரசு மருத்துவமனைக்குச் செல்லவும்.", "beneficiary.nha.gov.in இல் பெயரைச் சரிபார்க்கவும்.", "பெயர் இருந்தால் e-KYC செய்து அட்டை பெறவும்."],
      sourceText: "ஆயுஷ்மான் பாரத் PM-JAY / NHA",
    },
  },

  "te-IN": {
    demoFallbackMessage:
      "AI సేవ ప్రస్తుతం అందుబాటులో లేదు. మీ PM-JAY అర్హతను ఆఫ్‌లైన్‌లో తనిఖీ చేయడానికి \"శీఘ్ర అర్హత తనిఖీ (4 ట్యాప్‌లు)\" బటన్‌ను నొక్కండి లేదా మీ సమీప ఆరోగ్య కార్యాలయంలో నిర్ధారించుకోండి.",
    rulesFollowUpQuestion: "మీరు గ్రామంలో నివసిస్తున్నారా లేదా నగరంలోనా? మీ వయస్సు ఎంత?",
    rules: {
      eligibleYes: "అర్హులు",
      eligibleMaybe: "అవకాశం ఉంది - ఆరోగ్య కార్యాలయంలో తనిఖీ చేయండి",
      seniorWhy: "70 ఏళ్లు మరియు అంతకంటే ఎక్కువ వయస్సు ఉన్న సీనియర్ సిటిజన్లందరూ ఆయుష్మాన్ భారత్ PM-JAY కింద ఏటా ₹5 లక్షల ఉచిత వైద్య కవరేజ్ (ఆయుష్మాన్ వయ వందన కార్డు) పొందడానికి అర్హులు.",
      seniorMustBring: ["ఆధార్ కార్డు (వయస్సు మరియు గుర్తింపు కోసం)"],
      seniorMayBeAsked: ["రేషన్ కార్డు", "ఆధార్‌తో లింక్ అయిన మొబైల్ నంబర్ (OTP)"],
      seniorSteps: ["సమీపంలోని CSC లేదా ఆసుపత్రి ఆరోగ్య మిత్ర కౌంటర్‌కు వెళ్లండి.", "ఆధార్ e-KYC పూర్తి చేయండి.", "మీ ఆయుష్మాన్ వయ వందన కార్డును పొందండి."],
      ashaWhy: "ఆశా మరియు అంగన్‌వాడీ కార్యకర్తలు ఆయుష్మాన్ భారత్ PM-JAY ₹5 లక్షల వైద్య కవరేజ్‌కు అర్హులు.",
      ashaMustBring: ["ఆధార్ కార్డు", "ఆశా / అంగన్‌వాడీ గుర్తింపు కార్డు"],
      bocwWhy: "నమోదిత భవన నిర్మాణ కార్మికులు (BOCW) ఆయుష్మాన్ భారత్ PM-JAY ₹5 లక్షల కవరేజ్‌కు అర్హులు.",
      bocwMustBring: ["ఆధార్ కార్డు", "BOCW కార్మిక నమోదు కార్డు"],
      workerMayBeAsked: ["రేషన్ కార్డు", "మొబైల్ నంబర్"],
      workerSteps: ["మీ గుర్తింపు కార్డు మరియు ఆధార్‌తో సమీప CSC కేంద్రానికి వెళ్లండి.", "e-KYC పూర్తి చేయండి.", "ఆయుష్మాన్ కార్డును పొందండి."],
      ruralWhy: "గ్రామీణ SECC 2011 నిబంధనల ప్రకారం (SC/ST కుటుంబం, కచ్చా ఇల్లు, భూమిలేని కూలీలు, దివ్యాంగులు ఉన్న కుటుంబం, మహిళా యజమాని గల కుటుంబం) అర్హత ఉన్న కుటుంబాలకు ₹5 లక్షల వార్షిక ఆరోగ్య కవరేజ్ లభిస్తుంది.",
      ruralMustBring: ["కుటుంబ సభ్యుల ఆధార్ కార్డులు", "రేషన్ కార్డు"],
      ruralMayBeAsked: ["కుల ధృవీకరణ పత్రం (SC/ST) లేదా దివ్యాంగ ధృవీకరణ పత్రం", "మొబైల్ నంబర్"],
      ruralSteps: ["సమీప గ్రామ సచివాలయం / CSC కేంద్రానికి వెళ్లండి.", "e-KYC పూర్తి చేయండి.", "ఆయుష్మాన్ కార్డు పొందండి."],
      urbanWhy: "11 పట్టణ వృత్తి వర్గాలలోని కుటుంబాలు (రిక్షా/ఆటో డ్రైవర్లు, ఇంటి పనివారు, వీధి వ్యాపారులు, నిర్మాణ కార్మికులు, పారిశుద్ధ్య కార్మికులు, టైలర్లు, దుకాణ సహాయకులు, ఎలక్ట్రీషియన్లు, రజకులు, చెత్త సేకరించేవారు) ₹5 లక్షల వార్షిక ఆరోగ్య బీమాకు అర్హులు.",
      urbanMustBring: ["ఆధార్ కార్డు", "రేషన్ కార్డు"],
      urbanMayBeAsked: ["వృత్తి గుర్తింపు కార్డు / డ్రైవింగ్ లైసెన్స్", "మొబైల్ నంబర్"],
      urbanSteps: ["సమీప CSC లేదా ఆరోగ్య మిత్ర కేంద్రానికి వెళ్లండి.", "జాబితాలో పేరు తనిఖీ చేసి e-KYC చేయించుకోండి.", "ఆయుష్మాన్ కార్డు పొందండి."],
      maybeWhy: "అవకాశం ఉంది - మీ స్థానిక ఆరోగ్య కార్యాలయంలో తనిఖీ చేయండి. SECC జాబితా లేదా రాష్ట్ర ఆరోగ్య పథకంలో పేరు ఉంటే మీరు అర్హులు కావచ్చు.",
      maybeMustBring: ["ఆధార్ కార్డు", "రేషన్ కార్డు"],
      maybeMayBeAsked: ["నివాస ధృవీకరణ పత్రం", "మొబైల్ నంబర్"],
      maybeSteps: ["సమీప CSC లేదా ప్రభుత్వ ఆసుపత్రికి వెళ్లండి.", "beneficiary.nha.gov.in లో పేరు చూడమని అడగండి.", "పేరు ఉంటే e-KYC పూర్తి చేయండి."],
      sourceText: "ఆయుష్మాన్ భారత్ PM-JAY / NHA",
    },
  },

  "mr-IN": {
    demoFallbackMessage:
      "AI सेवा सध्या उपलब्ध नाही. तुमची PM-JAY पात्रता ऑफलाइन तपासण्यासाठी कृपया \"जलद पात्रता तपासणी (4 टॅप)\" बटण दाबा किंवा तुमच्या जवळच्या आरोग्य कार्यालयाशी संपर्क साधा.",
    rulesFollowUpQuestion: "तुम्ही गावात राहता की शहरात? तुमचे वय किती आहे?",
    rules: {
      eligibleYes: "पात्र",
      eligibleMaybe: "कदाचित - तुमच्या आरोग्य कार्यालयात तपासा",
      seniorWhy: "70 वर्षे आणि त्याहून अधिक वयाचे सर्व ज्येष्ठ नागरिक आयुष्मान भारत PM-JAY अंतर्गत दरवर्षी ₹5 लाखांपर्यंत मोफत उपचारांसाठी (आयुष्मान वय वंदना कार्ड) पात्र आहेत.",
      seniorMustBring: ["आधार कार्ड (वय आणि ओळखीचा पुरावा)"],
      seniorMayBeAsked: ["रेशन कार्ड", "आधारशी लिंक केलेला मोबाईल नंबर (OTP साठी)"],
      seniorSteps: ["जवळच्या CSC केंद्र किंवा रुग्णालयातील आरोग्य मित्र काउंटरवर जा.", "आधार e-KYC पूर्ण करा.", "तुमचे आयुष्मान वय वंदना कार्ड मिळवा."],
      ashaWhy: "आशा आणि अंगणवाडी कार्यकर्त्या आयुष्मान भारत PM-JAY च्या ₹5 लाख आरोग्य संरक्षणासाठी पात्र आहेत.",
      ashaMustBring: ["आधार कार्ड", "आशा / अंगणवाडी ओळखपत्र"],
      bocwWhy: "नोंदणीकृत बांधकाम कामगार (BOCW) आयुष्मान भारत PM-JAY च्या ₹5 लाख आरोग्य संरक्षणासाठी पात्र आहेत.",
      bocwMustBring: ["आधार कार्ड", "BOCW कामगार नोंदणी कार्ड"],
      workerMayBeAsked: ["रेशन कार्ड", "मोबाईल नंबर"],
      workerSteps: ["तुमचे ओळखपत्र आणि आधार कार्ड घेऊन जवळच्या CSC केंद्रात जा.", "e-KYC पूर्ण करा.", "तुमचे आयुष्मान कार्ड मिळवा."],
      ruralWhy: "ग्रामीण SECC 2011 निकषांमध्ये (SC/ST कुटुंब, कच्चे घर, भूमिहीन शेतमजूर, दिव्यांग सदस्य किंवा महिला प्रमुख कुटुंब) येणारी कुटुंबे PM-JAY अंतर्गत ₹5 लाख आरोग्य संरक्षणासाठी पात्र आहेत.",
      ruralMustBring: ["कुटुंबातील सदस्यांचे आधार कार्ड", "रेशन कार्ड"],
      ruralMayBeAsked: ["जात प्रमाणपत्र (SC/ST) किंवा दिव्यांग प्रमाणपत्र", "मोबाईल नंबर"],
      ruralSteps: ["जवळच्या CSC केंद्र किंवा ग्रामपंचायत कार्यालयात जा.", "e-KYC पूर्ण करा.", "आयुष्मान कार्ड मिळवा."],
      urbanWhy: "11 शहरी व्यवसाय वर्गातील कुटुंबे (रिक्षा/ऑटो चालक, घरगुती कामगार, पथविक्रेते, बांधकाम कामगार, सफाई कामगार, शिंपी, दुकान मदतनीस, इलेक्ट्रिशियन, धोबी, कचरा वेचक) ₹5 लाख आरोग्य संरक्षणासाठी पात्र आहेत.",
      urbanMustBring: ["आधार कार्ड", "रेशन कार्ड"],
      urbanMayBeAsked: ["व्यवसाय ओळखपत्र / ड्रायव्हिंग लायसन्स", "मोबाईल नंबर"],
      urbanSteps: ["जवळच्या CSC केंद्रात किंवा आरोग्य मित्र काउंटरवर जा.", "नाव तपासून e-KYC पूर्ण करा.", "आयुष्मान कार्ड मिळवा."],
      maybeWhy: "कदाचित - तुमच्या स्थानिक आरोग्य कार्यालयात तपासा. तुमचे नाव SECC यादीत किंवा राज्य योजनेत असल्यास तुम्ही पात्र ठरू शकता.",
      maybeMustBring: ["आधार कार्ड", "रेशन कार्ड"],
      maybeMayBeAsked: ["रहिवासी पुरावा", "मोबाईल नंबर"],
      maybeSteps: ["जवळच्या CSC केंद्र किंवा सरकारी रुग्णालयात जा.", "beneficiary.nha.gov.in वर नाव तपासण्यास सांगा.", "नाव असल्यास e-KYC करा."],
      sourceText: "आयुष्मान भारत PM-JAY / NHA",
    },
  },

  "bn-IN": {
    demoFallbackMessage:
      "AI পরিষেবা এখন উপলব্ধ নয়। অফলাইনে আপনার PM-JAY যোগ্যতা পরীক্ষা করতে দয়া করে \"দ্রুত যোগ্যতা পরীক্ষা (৪ ট্যাপ)\" বোতামে ট্যাপ করুন, অথবা আপনার নিকটস্থ স্বাস্থ্য অফিসে যোগাযোগ করুন।",
    rulesFollowUpQuestion: "আপনি কি গ্রামে থাকেন না শহরে? আপনার বয়স কত?",
    rules: {
      eligibleYes: "যোগ্য",
      eligibleMaybe: "সম্ভবত - আপনার স্বাস্থ্য অফিসে যাচাই করুন",
      seniorWhy: "৭০ বছর বা তার বেশি বয়সী সকল প্রবীণ নাগরিক আয়ুষ্মান ভারত PM-JAY-এর আওতায় বছরে ₹৫ লক্ষ পর্যন্ত বিনামূল্যে চিকিৎসার (আয়ুষ্মান বয় বন্দনা কার্ড) জন্য যোগ্য।",
      seniorMustBring: ["আধার কার্ড (বয়স ও পরিচয়ের প্রমাণ)"],
      seniorMayBeAsked: ["রেশন কার্ড", "আধারের সাথে যুক্ত মোবাইল নম্বর (OTP-র জন্য)"],
      seniorSteps: ["নিকটস্থ CSC কেন্দ্র বা হাসপাতালের আরোগ্য মিত্র ডেস্কে যান।", "আধার e-KYC সম্পন্ন করুন।", "আপনার আয়ুষ্মান বয় বন্দনা কার্ড সংগ্রহ করুন।"],
      ashaWhy: "আশা ও অঙ্গনওয়াড়ি কর্মীরা আয়ুষ্মান ভারত PM-JAY-এর ₹৫ লক্ষ স্বাস্থ্য সুরক্ষার জন্য যোগ্য।",
      ashaMustBring: ["আধার কার্ড", "আশা / অঙ্গনওয়াড়ি পরিচয়পত্র"],
      bocwWhy: "নিবন্ধিত নির্মাণ শ্রমিকরা (BOCW) আয়ুষ্মান ভারত PM-JAY-এর ₹৫ লক্ষ স্বাস্থ্য সুরক্ষার জন্য যোগ্য।",
      bocwMustBring: ["আধার কার্ড", "BOCW শ্রমিক নিবন্ধন কার্ড"],
      workerMayBeAsked: ["রেশন কার্ড", "মোবাইল নম্বর"],
      workerSteps: ["পরিচয়পত্র ও আধার নিয়ে নিকটস্থ CSC কেন্দ্রে যান।", "e-KYC সম্পন্ন করুন।", "আয়ুষ্মান কার্ড সংগ্রহ করুন।"],
      ruralWhy: "গ্রামীণ SECC 2011 মানদণ্ডের (SC/ST পরিবার, একটি কাঁচা ঘর, ভূমিহীন দিনমজুর, প্রতিবন্ধী সদস্য বা মহিলা প্রধান পরিবার) অধীনে থাকা পরিবারগুলি ₹৫ লক্ষ স্বাস্থ্য সুরক্ষার জন্য যোগ্য।",
      ruralMustBring: ["পরিবারের সদস্যদের আধার কার্ড", "রেশন কার্ড"],
      ruralMayBeAsked: ["জাতিগত শংসাপত্র (SC/ST) বা প্রতিবন্ধী শংসাপত্র", "মোবাইল নম্বর"],
      ruralSteps: ["নিকটস্থ CSC কেন্দ্র বা গ্রাম পঞ্চায়েত অফিসে যান।", "e-KYC সম্পন্ন করুন।", "আয়ুষ্মান কার্ড সংগ্রহ করুন।"],
      urbanWhy: "১১টি নগর পেশাগত শ্রেণির পরিবারগুলি (রিকশা/অটো চালক, গৃহকর্মী, হকার, নির্মাণ শ্রমিক, পরিচ্ছন্নতাকর্মী, দর্জি, দোকান সহায়ক, ইলেকট্রিশিয়ান, ধোপা, আবর্জনা সংগ্রাহক) ₹৫ লক্ষ স্বাস্থ্য সুরক্ষার জন্য যোগ্য।",
      urbanMustBring: ["আধার কার্ড", "রেশন কার্ড"],
      urbanMayBeAsked: ["পেশাগত পরিচয়পত্র / ড্রাইভিং লাইসেন্স", "মোবাইল নম্বর"],
      urbanSteps: ["নিকটস্থ CSC বা আরোগ্য মিত্র কেন্দ্রে যান।", "নাম যাচাই করে e-KYC করুন।", "আয়ুষ্মান কার্ড নিন।"],
      maybeWhy: "সম্ভবত - আপনার স্থানীয় স্বাস্থ্য অফিসে যাচাই করুন। SECC তালিকায় বা রাজ্য প্রকল্পে নাম থাকলে আপনি যোগ্য হতে পারেন।",
      maybeMustBring: ["আধার কার্ড", "রেশন কার্ড"],
      maybeMayBeAsked: ["বাসিন্দার প্রমাণপত্র", "মোবাইল নম্বর"],
      maybeSteps: ["নিকটস্থ CSC বা সরকারি হাসপাতালে যান।", "beneficiary.nha.gov.in-এ নাম খুঁজতে বলুন।", "তালিকায় নাম থাকলে e-KYC করুন।"],
      sourceText: "আয়ুষ্মান ভারত PM-JAY / NHA",
    },
  },

  "ml-IN": {
    demoFallbackMessage:
      "AI സേവനം ഇപ്പോൾ ലഭ്യമല്ല. നിങ്ങളുടെ PM-JAY യോഗ്യത ഓഫ്‌ലൈനായി പരിശോധിക്കാൻ \"ദ്രുത യോഗ്യതാ പരിശോധന (4 ടാപ്പുകൾ)\" ബട്ടൺ അമർത്തുക, അല്ലെങ്കിൽ പ്രാദേശിക ആരോഗ്യ ഓഫീസിൽ ബന്ധപ്പെടുക.",
    rulesFollowUpQuestion: "നിങ്ങൾ ഗ്രാമത്തിലാണോ നഗരത്തിലാണോ താമസിക്കുന്നത്? നിങ്ങളുടെ പ്രായം എത്രയാണ്?",
    rules: {
      eligibleYes: "അർഹതയുണ്ട്",
      eligibleMaybe: "സാധ്യതയുണ്ട് - ആരോഗ്യ ഓഫീസിൽ പരിശോധിക്കുക",
      seniorWhy: "70 വയസ്സും അതിൽ കൂടുതലുമുള്ള എല്ലാ മുതിർന്ന പൗരന്മാരും ആയുഷ്മാൻ ഭാരത് PM-JAY പ്രകാരം പ്രതിവർഷം ₹5 ലക്ഷം വരെ സൗജന്യ ചികിത്സയ്ക്ക് (ആയുഷ്മാൻ വയോ വന്ദന കാർഡ്) അർഹരാണ്.",
      seniorMustBring: ["ആധാർ കാർഡ് (പ്രായവും തിരിച്ചറിയലും തെളിയിക്കാൻ)"],
      seniorMayBeAsked: ["റേഷൻ കാർഡ്", "ആധാറുമായി ബന്ധിപ്പിച്ച മൊബൈൽ നമ്പർ (OTP)"],
      seniorSteps: ["അടുത്തുള്ള അക്ഷയ / CSC കേന്ദ്രത്തിലോ ആശുപത്രിയിലെ ആരോഗ്യ മിത്ര കൗണ്ടറിലോ സന്ദർശിക്കുക.", "ആധാർ e-KYC പൂർത്തിയാക്കുക.", "ആയുഷ്മാൻ വയോ വന്ദന കാർഡ് കൈപ്പറ്റുക."],
      ashaWhy: "ആശ, അങ്കണവാടി പ്രവർത്തകർ ആയുഷ്മാൻ ഭാരത് PM-JAY ₹5 ലക്ഷം ആരോഗ്യ പരിരക്ഷയ്ക്ക് അർഹരാണ്.",
      ashaMustBring: ["ആധാർ കാർഡ്", "ആശ / അങ്കണവാടി തിരിച്ചറിയൽ കാർഡ്"],
      bocwWhy: "രജിസ്റ്റർ ചെയ്ത നിർമ്മാണ തൊഴിലാളികൾ (BOCW) ആയുഷ്മാൻ ഭാരത് PM-JAY ₹5 ലക്ഷം പരിരക്ഷയ്ക്ക് അർഹരാണ്.",
      bocwMustBring: ["ആധാർ കാർഡ്", "BOCW തൊഴിലാളി രജിസ്ട്രേഷൻ കാർഡ്"],
      workerMayBeAsked: ["റേഷൻ കാർഡ്", "മൊബൈൽ നമ്പർ"],
      workerSteps: ["തിരിച്ചറിയൽ കാർഡും ആധാറുമായി അടുത്തുള്ള CSC കേന്ദ്രത്തിൽ പോകുക.", "e-KYC പൂർത്തിയാക്കുക.", "ആയുഷ്മാൻ കാർഡ് നേടുക."],
      ruralWhy: "ഗ്രാമീണ SECC 2011 മാനദണ്ഡങ്ങൾ (SC/ST കുടുംബം, കച്ചാ വീട്, ഭൂമിയില്ലാത്ത കൂലിപ്പണിക്കാർ, ഭിന്നശേഷി അംഗങ്ങൾ, സ്ത്രീ ഗൃഹനാഥയായ കുടുംബം) പാലിക്കുന്ന കുടുംബങ്ങൾക്ക് ₹5 ലക്ഷം വാർഷിക ആരോഗ്യ പരിരക്ഷ ലഭിക്കും.",
      ruralMustBring: ["കുടുംബാംഗങ്ങളുടെ ആധാർ കാർഡ്", "റേഷൻ കാർഡ്"],
      ruralMayBeAsked: ["ജാതി സർട്ടിഫിക്കറ്റ് (SC/ST) അല്ലെങ്കിൽ ഭിന്നശേഷി സർട്ടിഫിക്കറ്റ്", "മൊബൈൽ നമ്പർ"],
      ruralSteps: ["അടുത്തുള്ള CSC കേന്ദ്രത്തിൽ സന്ദർശിക്കുക.", "e-KYC പൂർത്തിയാക്കുക.", "ആയുഷ്മാൻ കാർഡ് നേടുക."],
      urbanWhy: "11 നഗര തൊഴിൽ വിഭാഗങ്ങളിലുള്ള കുടുംബങ്ങൾ (റിക്ഷാ/ഓട്ടോ തൊഴിലാളികൾ, ഗാർഹിക തൊഴിലാളികൾ, തെരുവ് കച്ചവടക്കാർ, നിർമ്മാണ തൊഴിലാളികൾ, ശുചീകരണ തൊഴിലാളികൾ, തയ്യൽക്കാർ, കടയിലെ സഹായികൾ, ഇലക്ട്രീഷ്യൻ, അലക്കുകാർ, ആക്രി പെറുക്കുന്നവർ) ₹5 ലക്ഷം പരിരക്ഷയ്ക്ക് അർഹരാണ്.",
      urbanMustBring: ["ആധാർ കാർഡ്", "റേഷൻ കാർഡ്"],
      urbanMayBeAsked: ["തൊഴിൽ തിരിച്ചറിയൽ കാർഡ് / ഡ്രൈവിംഗ് ലൈസൻസ്", "മൊബൈൽ നമ്പർ"],
      urbanSteps: ["അടുത്തുള്ള CSC അല്ലെങ്കിൽ ആരോഗ്യ മിത്ര കേന്ദ്രത്തിൽ പോകുക.", "പേര് പരിശോധിച്ച് e-KYC പൂർത്തിയാക്കുക.", "ആയുഷ്മാൻ കാർഡ് നേടുക."],
      maybeWhy: "സാധ്യതയുണ്ട് - പ്രാദേശിക ആരോഗ്യ ഓഫീസിൽ പരിശോധിക്കുക. SECC പട്ടികയിലോ സംസ്ഥാന ആരോഗ്യ പദ്ധതിയിലോ പേരുണ്ടെങ്കിൽ നിങ്ങൾക്ക് അർഹതയുണ്ടാകാം.",
      maybeMustBring: ["ആധാർ കാർഡ്", "റേഷൻ കാർഡ്"],
      maybeMayBeAsked: ["താമസരേഖ", "മൊബൈൽ നമ്പർ"],
      maybeSteps: ["അടുത്തുള്ള CSC അല്ലെങ്കിൽ സർക്കാർ ആശുപത്രി സന്ദർശിക്കുക.", "beneficiary.nha.gov.in-ൽ പേര് പരിശോധിക്കാൻ ആവശ്യപ്പെടുക.", "പേരുണ്ടെങ്കിൽ e-KYC പൂർത്തിയാക്കുക."],
      sourceText: "ആയുഷ്മാൻ ഭാരത് PM-JAY / NHA",
    },
  },
};

export function getFallbackTranslations(langCode: string = "en-IN"): FallbackLocale {
  if (FALLBACK_TRANSLATIONS[langCode]) {
    return FALLBACK_TRANSLATIONS[langCode];
  }
  const shortCode = (langCode || "en").split("-")[0].toLowerCase();
  for (const [key, value] of Object.entries(FALLBACK_TRANSLATIONS)) {
    if (key.toLowerCase().startsWith(shortCode)) {
      return value;
    }
  }
  return FALLBACK_TRANSLATIONS["en-IN"];
}

export const NO_VOICE_NOTICES: Record<string, string> = {
  "en-IN": "English speech voice is not available on this device. Install English speech in Windows Settings > Time & language > Language.",
  "hi-IN": "हिन्दी आवाज़ इस डिवाइस पर उपलब्ध नहीं है। Windows Settings > Time & language > Language में हिन्दी स्पीच इंस्टॉल करें।",
  "kn-IN": "ಕನ್ನಡ ಧ್ವನಿ ಈ ಸಾಧನದಲ್ಲಿ ಲಭ್ಯವಿಲ್ಲ. Windows Settings > Time & language > Language ನಲ್ಲಿ ಕನ್ನಡ ಸ್ಪೀಚ್ ಸ್ಥಾಪಿಸಿ.",
  "ta-IN": "தமிழ் குரல் இந்த சாதனத்தில் இல்லை. Windows Settings > Time & language > Language-ல் தமிழ் பேச்சை நிறுவவும்.",
  "te-IN": "ఈ పరికరంలో తెలుగు వాయిస్ అందుబాటులో లేదు. Windows Settings > Time & language > Language లో తెలుగు స్పీచ్‌ను ఇన్‌స్టాల్ చేయండి.",
  "mr-IN": "मराठी आवाज या डिव्हाइसवर उपलब्ध नाही. Windows Settings > Time & language > Language मध्ये मराठी स्पीच स्थापित करा.",
  "bn-IN": "এই ডিভাইসে বাংলা ভয়েস উপলব্ধ নয়। Windows Settings > Time & language > Language-এ বাংলা স্পিচ ইনস্টল করুন।",
  "ml-IN": "ഈ ഉപകരണത്തിൽ മലയാളം ശബ്ദം ലഭ്യമല്ല. Windows Settings > Time & language > Language-ൽ മലയാളം സ്പീച്ച് ഇൻസ്റ്റാൾ ചെയ്യുക.",
};

export function getNoVoiceNotice(langCode: string = "en-IN"): string {
  if (NO_VOICE_NOTICES[langCode]) return NO_VOICE_NOTICES[langCode];
  const shortCode = (langCode || "en").split("-")[0].toLowerCase();
  for (const [key, value] of Object.entries(NO_VOICE_NOTICES)) {
    if (key.toLowerCase().startsWith(shortCode)) return value;
  }
  return NO_VOICE_NOTICES["en-IN"];
}

export const PREPARING_AUDIO_TEXT: Record<string, string> = {
  "en-IN": "Preparing audio...",
  "hi-IN": "ऑडियो तैयार हो रहा है...",
  "kn-IN": "ಆಡಿಯೋ ಸಿದ್ಧಪಡಿಸಲಾಗುತ್ತಿದೆ...",
  "ta-IN": "ஒலி தயாராகிறது...",
  "te-IN": "ఆడియో సిద్ధమవుతోంది...",
  "mr-IN": "ऑडिओ तयार होत आहे...",
  "bn-IN": "অডিও তৈরি হচ্ছে...",
  "ml-IN": "ഓഡിയോ തയ്യാറാകുന്നു...",
};

export function getPreparingAudioText(langCode: string = "en-IN"): string {
  if (PREPARING_AUDIO_TEXT[langCode]) return PREPARING_AUDIO_TEXT[langCode];
  const shortCode = (langCode || "en").split("-")[0].toLowerCase();
  for (const [key, value] of Object.entries(PREPARING_AUDIO_TEXT)) {
    if (key.toLowerCase().startsWith(shortCode)) return value;
  }
  return PREPARING_AUDIO_TEXT["en-IN"];
}

/**
 * Robust getter that supports exact codes ("kn-IN") or short codes ("kn")
 */
export function getTranslations(langCode: string = "en-IN"): TranslationStrings & {
  howThisWorks: string;
  howThisWorksDesc: string;
  disclaimer: string;
  demoFallbackMessage: string;
  rulesFollowUpQuestion: string;
  noVoiceNotice: string;
  preparingAudio: string;
} {
  let matched: TranslationStrings = TRANSLATIONS[langCode];

  if (!matched) {
    const shortCode = (langCode || "en").split("-")[0].toLowerCase();
    for (const [key, value] of Object.entries(TRANSLATIONS)) {
      if (key.toLowerCase().startsWith(shortCode)) {
        matched = value;
        break;
      }
    }
  }

  if (!matched) {
    matched = TRANSLATIONS["en-IN"];
  }

  const fb = getFallbackTranslations(langCode);

  return {
    ...matched,
    howThisWorks: matched.howThisWorks || "How this works",
    howThisWorksDesc: matched.howThisWorksDesc || "Answers come only from PM-JAY information we loaded. If unsure, we say so.",
    disclaimer: matched.disclaimer || matched.footerDisclaimer || TRANSLATIONS["en-IN"].footerDisclaimer,
    demoFallbackMessage: fb.demoFallbackMessage,
    rulesFollowUpQuestion: fb.rulesFollowUpQuestion,
    noVoiceNotice: getNoVoiceNotice(langCode),
    preparingAudio: getPreparingAudioText(langCode),
  };
}
