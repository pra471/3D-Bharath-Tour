'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  MessageCircle, 
  Mic, 
  MicOff, 
  Send, 
  Volume2, 
  VolumeX, 
  Bot, 
  X,
  Languages,
  Loader2,
  User
} from 'lucide-react';

interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
  language: string;
}

interface Language {
  code: string;
  name: string;
  nativeName: string;
  flag: string;
}

const SUPPORTED_LANGUAGES: Language[] = [
  { code: 'en', name: 'English', nativeName: 'English', flag: '🇺🇸' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी', flag: '🇮🇳' },
  { code: 'kn', name: 'Kannada', nativeName: 'ಕನ್ನಡ', flag: '🇮🇳' },
  { code: 'te', name: 'Telugu', nativeName: 'తెలుగు', flag: '🇮🇳' },
  { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்', flag: '🇮🇳' },
  { code: 'ml', name: 'Malayalam', nativeName: 'മലയാളം', flag: '🇮🇳' }
];

const SAMPLE_RESPONSES: Record<string, Record<string, string>> = {
  greeting: {
    en: "Namaste! I'm your AI guide for exploring India's incredible heritage. How can I help you discover our cultural treasures today?",
    hi: "नमस्ते! मैं भारत की अविश्वसनीय विरासत की खोज के लिए आपका AI गाइड हूं। आज मैं आपकी सांस्कृतिक खजानों की खोज में कैसे मदद कर सकता हूं?",
    kn: "ನಮಸ್ತೆ! ಭಾರತದ ಅದ್ಭುತ ಪರಂಪರೆಯನ್ನು ಅನ್ವೇಷಿಸಲು ನಾನು ನಿಮ್ಮ AI ಮಾರ್ಗದರ್ಶಿ. ಇಂದು ನಮ್ಮ ಸಾಂಸ್ಕೃತಿಕ ಸಂಪತ್ತುಗಳನ್ನು ಕಂಡುಹಿಡಿಯಲು ನಾನು ಹೇಗೆ ಸಹಾಯ ಮಾಡಬಹುದು?",
    te: "నమస్తే! భారతదేశపు అద్భుతమైన వారసత్వాన్ని అన్వేషించడానికి నేను మీ AI గైడ్‌ని. ఈరోజు మన సాంస్కృతిక సంపదలను కనుగొనడంలో నేను మీకు ఎలా సహాయపడగలను?",
    ta: "வணக்கம்! இந்தியாவின் அற்புதமான பாரம்பரியத்தை ஆராய நான் உங்கள் AI வழிகாட்டி. இன்று நமது கலாச்சார பொக்கிஷங்களைக் கண்டறிய நான் உங்களுக்கு எப்படி உதவ முடியும்?",
    ml: "നമസ്തേ! ഇന്ത്യയുടെ അവിശ്വസനീയമായ പൈതൃകം പര്യവേക്ഷണം ചെയ്യാൻ ഞാൻ നിങ്ങളുടെ AI ഗൈഡാണ്. ഇന്ന് നമ്മുടെ സാംസ്കാരിക നിധികൾ കണ്ടെത്താൻ ഞാൻ എങ്ങനെ സഹായിക്കാം?"
  },
  tajMahal: {
    en: "The Taj Mahal is a magnificent ivory-white marble mausoleum built by Emperor Shah Jahan for his beloved wife Mumtaz Mahal. It's considered the finest example of Mughal architecture and a symbol of eternal love.",
    hi: "ताज महल सम्राट शाह जहाँ द्वारा अपनी प्रिय पत्नी मुमताज महल के लिए बनाया गया एक शानदार हाथी दांत-सफेद संगमरमर का मकबरा है। यह मुगल वास्तुकला का बेहतरीन उदाहरण और शाश्वत प्रेम का प्रतीक माना जाता है।",
    kn: "ತಾಜ್ ಮಹಲ್ ಚಕ್ರವರ್ತಿ ಶಾಹ್ ಜಹಾನ್ ತನ್ನ ಪ್ರಿಯ ಪತ್ನಿ ಮುಮ್ತಾಜ್ ಮಹಲ್‌ಗಾಗಿ ನಿರ್ಮಿಸಿದ ಭವ್ಯವಾದ ದಂತ-ಬಿಳಿ ಅಮೃತಶಿಲೆಯ ಸಮಾಧಿಯಾಗಿದೆ. ಇದು ಮೊಘಲ್ ವಾಸ್ತುಶಿಲ್ಪದ ಅತ್ಯುತ್ತಮ ಉದಾಹರಣೆ ಮತ್ತು ಶಾಶ್ವತ ಪ್ರೀತಿಯ ಸಂಕೇತವೆಂದು ಪರಿಗಣಿಸಲಾಗಿದೆ।",
    te: "తాజ్ మహల్ చక్రవర్తి షాజహాన్ తన ప్రియమైన భార్య ముమ్తాజ్ మహల్ కోసం నిర్మించిన అద్భుతమైన దంత-తెలుపు పాలరాయి సమాధి. ఇది మొఘల్ వాస్తుశిల్పానికి అత్యుత్తమ ఉదాహరణగా మరియు శాశ్వత ప్రేమకు చిహ్నంగా పరిగణించబడుతుంది.",
    ta: "தாஜ் மஹால் பேரரசர் ஷாஜஹான் தனது அன்பு மனைவி மும்தாஜ் மஹாலுக்காக கட்டிய அற்புதமான தந்தம்-வெள்ளை பளிங்கு கல்லறையாகும். இது முகலாய கட்டிடக்கலையின் சிறந்த உதாரணமாகவும் நித்திய காதலின் அடையாளமாகவும் கருதப்படுகிறது.",
    ml: "താജ് മഹൽ ചക്രവർത്തി ഷാജഹാൻ തന്റെ പ്രിയപ്പെട്ട ഭാര്യ മുംതാജ് മഹലിനായി നിർമ്മിച്ച അതിമനോഹരമായ ആനക്കൊമ്പ്-വെള്ള മാർബിൾ ശവകുടീരമാണ്. ഇത് മുഗൾ വാസ്തുവിദ്യയുടെ ഏറ്റവും മികച്ച ഉദാഹരണമായും ശാശ്വത സ്നേഹത്തിന്റെ പ്രതീകമായും കണക്കാക്കപ്പെടുന്നു."
  }
};

export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState<Language>(SUPPORTED_LANGUAGES[0]);
  const [isLanguageMenuOpen, setIsLanguageMenuOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);
  const synthRef = useRef<SpeechSynthesis | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      synthRef.current = window.speechSynthesis;
      
      // Initialize speech recognition
      if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
        const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition;
        recognitionRef.current = new SpeechRecognition();
        recognitionRef.current.continuous = false;
        recognitionRef.current.interimResults = false;
        recognitionRef.current.lang = selectedLanguage.code === 'en' ? 'en-US' : `${selectedLanguage.code}-IN`;
        
        recognitionRef.current.onresult = (event: any) => {
          const transcript = event.results[0][0].transcript;
          setInputText(transcript);
          setIsListening(false);
        };
        
        recognitionRef.current.onerror = () => {
          setIsListening(false);
        };
        
        recognitionRef.current.onend = () => {
          setIsListening(false);
        };
      }
    }
  }, [selectedLanguage]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      // Send greeting message when assistant opens
      const greetingMessage: Message = {
        id: Date.now().toString(),
        text: SAMPLE_RESPONSES.greeting[selectedLanguage.code],
        isUser: false,
        timestamp: new Date(),
        language: selectedLanguage.code
      };
      setMessages([greetingMessage]);
      speakText(greetingMessage.text);
    }
  }, [isOpen, selectedLanguage.code]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const speakText = (text: string) => {
    if (!synthRef.current) return;
    
    synthRef.current.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = selectedLanguage.code === 'en' ? 'en-US' : `${selectedLanguage.code}-IN`;
    utterance.rate = 0.9;
    utterance.pitch = 1;
    
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    
    synthRef.current.speak(utterance);
  };

  const stopSpeaking = () => {
    if (synthRef.current) {
      synthRef.current.cancel();
      setIsSpeaking(false);
    }
  };

  const startListening = () => {
    if (recognitionRef.current && !isListening) {
      recognitionRef.current.lang = selectedLanguage.code === 'en' ? 'en-US' : `${selectedLanguage.code}-IN`;
      recognitionRef.current.start();
      setIsListening(true);
    }
  };

  const stopListening = () => {
    if (recognitionRef.current && isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    }
  };

  const generateResponse = async (userMessage: string): Promise<string> => {
    // Simulate AI processing
    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000));
    
    const lowerMessage = userMessage.toLowerCase();
    
    if (lowerMessage.includes('taj mahal') || lowerMessage.includes('ताज महल')) {
      return SAMPLE_RESPONSES.tajMahal[selectedLanguage.code];
    }
    
    if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('namaste') || lowerMessage.includes('नमस्ते')) {
      return SAMPLE_RESPONSES.greeting[selectedLanguage.code];
    }
    
    // Default responses in selected language
    const defaultResponses: Record<string, string[]> = {
      en: [
        "That's fascinating! India has over 40 UNESCO World Heritage Sites. Would you like to explore any specific monument?",
        "India's cultural diversity is incredible! Each region has unique architectural styles and traditions. What interests you most?",
        "Our heritage spans over 5000 years! From ancient Indus Valley to Mughal architecture. Which period would you like to learn about?",
        "Did you know India has monuments from various dynasties - Mauryan, Gupta, Chola, Mughal, and more? Tell me what you'd like to discover!"
      ],
      hi: [
        "यह दिलचस्प है! भारत में 40 से अधिक यूनेस्को विश्व धरोहर स्थल हैं। क्या आप किसी विशिष्ट स्मारक का अन्वेषण करना चाहेंगे?",
        "भारत की सांस्कृतिक विविधता अविश्वसनीय है! हर क्षेत्र की अनूठी स्थापत्य शैली और परंपराएं हैं। आपको सबसे ज्यादा क्या दिलचस्प लगता है?",
        "हमारी विरासत 5000 साल से अधिक पुरानी है! प्राचीन सिंधु घाटी से मुगल वास्तुकला तक। आप किस काल के बारे में जानना चाहेंगे?",
        "क्या आप जानते हैं कि भारत में विभिन्न राजवंशों के स्मारक हैं - मौर्य, गुप्त, चोल, मुगल, और भी बहुत कुछ? बताएं कि आप क्या खोजना चाहते हैं!"
      ],
      kn: [
        "ಅದು ಆಕರ್ಷಕವಾಗಿದೆ! ಭಾರತದಲ್ಲಿ 40 ಕ್ಕಿಂತ ಹೆಚ್ಚು ಯುನೆಸ್ಕೋ ವಿಶ್ವ ಪರಂಪರೆ ತಾಣಗಳಿವೆ. ನೀವು ಯಾವುದೇ ನಿರ್ದಿಷ್ಟ ಸ್ಮಾರಕವನ್ನು ಅನ್ವೇಷಿಸಲು ಬಯಸುವಿರಾ?",
        "ಭಾರತದ ಸಾಂಸ್ಕೃತಿಕ ವೈವಿಧ್ಯತೆ ಅದ್ಭುತವಾಗಿದೆ! ಪ್ರತಿ ಪ್ರದೇಶವು ವಿಶಿಷ್ಟ ವಾಸ್ತುಶಿಲ್ಪ ಶೈಲಿಗಳು ಮತ್ತು ಸಂಪ್ರದಾಯಗಳನ್ನು ಹೊಂದಿದೆ. ನಿಮಗೆ ಹೆಚ್ಚು ಆಸಕ್ತಿ ಏನು?",
        "ನಮ್ಮ ಪರಂಪರೆ 5000 ವರ್ಷಗಳಿಗಿಂತ ಹೆಚ್ಚು ಹಳೆಯದು! ಪ್ರಾಚೀನ ಸಿಂಧು ಕಣಿವೆಯಿಂದ ಮೊಘಲ್ ವಾಸ್ತುಶಿಲ್ಪದವರೆಗೆ. ನೀವು ಯಾವ ಅವಧಿಯ ಬಗ್ಗೆ ತಿಳಿಯಲು ಬಯಸುತ್ತೀರಿ?",
        "ಭಾರತದಲ್ಲಿ ವಿವಿಧ ರಾಜವಂಶಗಳ ಸ್ಮಾರಕಗಳಿವೆ ಎಂದು ನಿಮಗೆ ತಿಳಿದಿದೆಯೇ - ಮೌರ್ಯ, ಗುಪ್ತ, ಚೋಳ, ಮೊಘಲ್, ಮತ್ತು ಇನ್ನೂ ಅನೇಕ? ನೀವು ಏನನ್ನು ಕಂಡುಹಿಡಿಯಲು ಬಯಸುತ್ತೀರಿ ಎಂದು ಹೇಳಿ!"
      ],
      te: [
        "అది ఆకర్షణీయంగా ఉంది! భారతదేశంలో 40కు మించి యునెస్కో ప్రపంచ వారసత్వ ప్రదేశాలు ఉన్నాయి. మీరు ఏదైనా నిర్దిష్ట స్మారక చిహ్నాన్ని అన్వేషించాలని అనుకుంటున్నారా?",
        "భారతదేశపు సాంస్కృతిక వైవిధ్యం అద్భుతమైనది! ప్రతి ప్రాంతానికి ప్రత్యేకమైన వాస్తు శైలులు మరియు సంప్రదాయాలు ఉన్నాయి. మీకు ఏది ఎక్కువ ఆసక్తిగా ఉంది?",
        "మన వారసత్వం 5000 సంవత్సరాలకు మించినది! పురాతన సింధు లోయ నుండి మొఘల్ వాస్తుశిల్పం వరకు. మీరు ఏ కాలం గురించి తెలుసుకోవాలని అనుకుంటున్నారు?",
        "భారతదేశంలో వివిధ రాజవంశాల స్మారక చిహ్నాలు ఉన్నాయని మీకు తెలుసా - మౌర్య, గుప్త, చోళ, మొఘల్, మరియు మరెన్నో! మీరు ఏమి కనుగొనాలని అనుకుంటున్నారో చెప్పండి!"
      ],
      ta: [
        "அது கவர்ச்சிகரமானது! இந்தியாவில் 40க்கும் மேற்பட்ட யுனெஸ்கோ உலக பாரம்பரிய தளங்கள் உள்ளன. நீங்கள் ஏதேனும் குறிப்பிட்ட நினைவுச்சின்னத்தை ஆராய விரும்புகிறீர்களா?",
        "இந்தியாவின் கலாச்சார பன்முகத்தன்மை நம்பமுடியாதது! ஒவ்வொரு பகுதியும் தனித்துவமான கட்டிடக்கலை பாணிகள் மற்றும் மரபுகளைக் கொண்டுள்ளது. உங்களுக்கு எது மிகவும் சுவாரஸ்யமாக உள்ளது?",
        "நமது பாரம்பரியம் 5000 ஆண்டுகளுக்கும் மேலானது! பண்டைய சிந்து சமவெளியிலிருந்து முகலாய கட்டிடக்கலை வரை. நீங்கள் எந்த காலகட்டத்தைப் பற்றி அறிய விரும்புகிறீர்கள்?",
        "இந்தியாவில் பல்வேறு வம்சங்களின் நினைவுச்சின்னங்கள் உள்ளன என்பது உங்களுக்குத் தெரியுமா - மௌரிய, குப்த, சோழ, முகலாய மற்றும் பல! நீங்கள் எதைக் கண்டுபிடிக்க விரும்புகிறீர்கள் என்று சொல்லுங்கள்!"
      ],
      ml: [
        "അത് ആകർഷകമാണ്! ഇന്ത്യയിൽ 40-ലധികം യുനെസ്കോ ലോക പൈതൃക സ്ഥലങ്ങളുണ്ട്. നിങ്ങൾ ഏതെങ്കിലും പ്രത്യേക സ്മാരകം പര്യവേക്ഷണം ചെയ്യാൻ ആഗ്രഹിക്കുന്നുണ്ടോ?",
        "ഇന്ത്യയുടെ സാംസ്കാരിക വൈവിധ്യം അവിശ്വസനീയമാണ്! ഓരോ പ്രദേശത്തിനും സവിശേഷമായ വാസ്തുവിദ്യാ ശൈലികളും പാരമ്പര്യങ്ങളുമുണ്ട്. നിങ്ങൾക്ക് ഏറ്റവും താൽപ്പര്യമുള്ളത് എന്താണ്?",
        "നമ്മുടെ പൈതൃകം 5000 വർഷത്തിലേറെ പഴക്കമുള്ളതാണ്! പുരാതന സിന്ധു താഴ്വര മുതൽ മുഗൾ വാസ്തുവിദ്യ വരെ. നിങ്ങൾ ഏത് കാലഘട്ടത്തെക്കുറിച്ച് അറിയാൻ ആഗ്രഹിക്കുന്നു?",
        "ഇന്ത്യയിൽ വിവിധ രാജവംശങ്ങളുടെ സ്മാരകങ്ങളുണ്ടെന്ന് നിങ്ങൾക്കറിയാമോ - മൗര്യൻ, ഗുപ്ത, ചോള, മുഗൾ, കൂടാതെ മറ്റു പലതും? നിങ്ങൾ എന്താണ് കണ്ടെത്താൻ ആഗ്രഹിക്കുന്നതെന്ന് പറയൂ!"
      ]
    };
    
    const responses = defaultResponses[selectedLanguage.code] || defaultResponses.en;
    return responses[Math.floor(Math.random() * responses.length)];
  };

  const sendMessage = async () => {
    if (!inputText.trim()) return;
    
    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      isUser: true,
      timestamp: new Date(),
      language: selectedLanguage.code
    };
    
    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsLoading(true);
    
    try {
      const response = await generateResponse(inputText);
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: response,
        isUser: false,
        timestamp: new Date(),
        language: selectedLanguage.code
      };
      
      setMessages(prev => [...prev, aiMessage]);
      speakText(response);
    } catch (error) {
      console.error('Error generating response:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <>
      {/* Floating Assistant Button */}
      <motion.button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 w-16 h-16 bg-heritage-gradient rounded-full shadow-lg flex items-center justify-center text-white z-50 ${isOpen ? 'hidden' : 'block'}`}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
      >
        <Bot className="w-8 h-8" />
      </motion.button>

      {/* Assistant Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: 400 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 400 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed top-0 right-0 w-full md:w-96 h-full bg-white shadow-2xl z-50 flex flex-col"
          >
            {/* Header */}
            <div className="bg-heritage-gradient p-4 text-white">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                    <Bot className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Heritage AI Guide</h3>
                    <p className="text-sm opacity-90">Your cultural companion</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {/* Language Selector */}
                  <div className="relative">
                    <button
                      onClick={() => setIsLanguageMenuOpen(!isLanguageMenuOpen)}
                      className="p-2 hover:bg-white/20 rounded-lg transition-colors duration-200"
                    >
                      <Languages className="w-5 h-5" />
                    </button>
                    
                    <AnimatePresence>
                      {isLanguageMenuOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          className="absolute top-full right-0 mt-2 bg-white rounded-lg shadow-lg border border-slate-200 py-2 min-w-[200px] z-10"
                        >
                          {SUPPORTED_LANGUAGES.map((lang) => (
                            <button
                              key={lang.code}
                              onClick={() => {
                                setSelectedLanguage(lang);
                                setIsLanguageMenuOpen(false);
                              }}
                              className={`w-full px-4 py-2 text-left hover:bg-slate-50 transition-colors duration-200 flex items-center gap-3 ${
                                selectedLanguage.code === lang.code ? 'bg-heritage-gradient/10 text-heritage-pink' : 'text-slate-700'
                              }`}
                            >
                              <span className="text-lg">{lang.flag}</span>
                              <div>
                                <div className="font-medium">{lang.name}</div>
                                <div className="text-sm opacity-70">{lang.nativeName}</div>
                              </div>
                            </button>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                  
                  {/* Close Button */}
                  <button
                    onClick={() => setIsOpen(false)}
                    className="p-2 hover:bg-white/20 rounded-lg transition-colors duration-200"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`flex items-start gap-2 max-w-[80%] ${message.isUser ? 'flex-row-reverse' : 'flex-row'}`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                      message.isUser ? 'bg-slate-200' : 'bg-heritage-gradient'
                    }`}>
                      {message.isUser ? (
                        <User className="w-4 h-4 text-slate-600" />
                      ) : (
                        <Bot className="w-4 h-4 text-white" />
                      )}
                    </div>
                    <div className={`rounded-lg p-3 ${
                      message.isUser 
                        ? 'bg-slate-100 text-slate-900' 
                        : 'bg-heritage-gradient text-white'
                    }`}>
                      <p className="text-sm leading-relaxed">{message.text}</p>
                      <div className={`text-xs mt-1 ${
                        message.isUser ? 'text-slate-500' : 'text-white/70'
                      }`}>
                        {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
              
              {isLoading && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex justify-start"
                >
                  <div className="flex items-start gap-2">
                    <div className="w-8 h-8 rounded-full bg-heritage-gradient flex items-center justify-center">
                      <Bot className="w-4 h-4 text-white" />
                    </div>
                    <div className="bg-heritage-gradient text-white rounded-lg p-3">
                      <div className="flex items-center gap-2">
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span className="text-sm">Thinking...</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
              
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="border-t border-slate-200 p-4">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-sm text-slate-600">Speaking in:</span>
                <span className="text-sm font-medium text-heritage-pink">
                  {selectedLanguage.flag} {selectedLanguage.nativeName}
                </span>
              </div>
              
              <div className="flex items-end gap-2">
                <div className="flex-1 relative">
                  <textarea
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder={`Ask about India's heritage in ${selectedLanguage.name}...`}
                    className="w-full p-3 border border-slate-200 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-heritage-pink/20 focus:border-heritage-pink transition-colors duration-200"
                    rows={2}
                  />
                </div>
                
                <div className="flex flex-col gap-2">
                  {/* Voice Input */}
                  <button
                    onClick={isListening ? stopListening : startListening}
                    className={`p-3 rounded-lg transition-colors duration-200 ${
                      isListening 
                        ? 'bg-red-500 text-white' 
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                    disabled={!recognitionRef.current}
                  >
                    {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
                  </button>
                  
                  {/* Send Button */}
                  <button
                    onClick={sendMessage}
                    disabled={!inputText.trim() || isLoading}
                    className="p-3 bg-heritage-gradient text-white rounded-lg hover:opacity-90 transition-opacity duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Send className="w-5 h-5" />
                  </button>
                </div>
              </div>
              
              {/* Voice Controls */}
              <div className="flex items-center justify-between mt-3 text-sm text-slate-500">
                <div className="flex items-center gap-4">
                  {isListening && (
                    <div className="flex items-center gap-2 text-red-500">
                      <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                      Listening...
                    </div>
                  )}
                  {isSpeaking && (
                    <button
                      onClick={stopSpeaking}
                      className="flex items-center gap-2 text-heritage-pink hover:text-heritage-purple transition-colors duration-200"
                    >
                      <VolumeX className="w-4 h-4" />
                      Stop speaking
                    </button>
                  )}
                </div>
                
                <div className="text-xs">
                  Press Enter to send
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}