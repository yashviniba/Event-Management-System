import React, { useState, useEffect, useRef } from 'react';
import { 
  Calendar, MapPin, Search, Users, QrCode, MessageSquare, Tv, 
  Settings, CreditCard, Plus, Trash2, Edit, TrendingUp, Sparkles, 
  Share2, Globe, Languages, Bell, LogOut, Heart, Info, CheckCircle, 
  Video, Award, Send, Star, FileText, ChevronRight, Menu, X, Filter, 
  DollarSign, Activity, Eye, ShieldAlert, Check, ShieldCheck, Lock, Mail, Phone, User
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const LOCALIZATION = {
  en: {
    brand: "Utsav Connect",
    heroTitle: "Discover & Celebrate India's Premier Events",
    heroSub: "Experience local festivals, tech summits, cultural shows, and live networking across all Indian states.",
    searchPlaceholder: "Search events, venues, cities...",
    allStates: "All States",
    allCategories: "All Categories",
    recommendationTitle: "AI Recommended For You",
    upcomingEvents: "Upcoming Events",
    organizerDashboard: "Organizer Panel",
    adminDashboard: "Admin Analytics",
    userDashboard: "My Dashboard",
    liveStream: "Join Live Stream",
    createEvent: "Host New Event",
    bookNow: "Book Tickets",
    reviews: "Attendee Reviews",
    networking: "Networking Lounge",
    calendar: "Event Calendar",
    language: "Language",
    notifications: "Alerts Center"
  },
  hi: {
    brand: "उत्सव कनेक्ट",
    heroTitle: "भारत के प्रमुख आयोजनों की खोज और जश्न मनाएं",
    heroSub: "सभी भारतीय राज्यों में स्थानीय त्योहारों, तकनीकी सम्मेलनों, सांस्कृतिक शो और लाइव नेटवर्किंग का अनुभव करें।",
    searchPlaceholder: "कार्यक्रम, स्थान, शहर खोजें...",
    allStates: "सभी राज्य",
    allCategories: "सभी श्रेणियां",
    recommendationTitle: "एआई द्वारा आपके लिए अनुशंसित",
    upcomingEvents: "आगामी कार्यक्रम",
    organizerDashboard: "आयोजक पैनल",
    adminDashboard: "एडमिन एनालिटिक्स",
    userDashboard: "मेरा डैशबोर्ड",
    liveStream: "लाइव स्ट्रीम में शामिल हों",
    createEvent: "नया कार्यक्रम आयोजित करें",
    bookNow: "टिकट बुक करें",
    reviews: "उपयोगकर्ता समीक्षाएं",
    networking: "नेटवर्किंग लाउंज",
    calendar: "कार्यक्रम कैलेंडर",
    language: "भाषा",
    notifications: "अलर्ट केंद्र"
  },
  ta: {
    brand: "உத்சவ் கனெக்ட்",
    heroTitle: "இந்தியாவின் முன்னணி நிகழ்வுகளைக் கண்டறியவும்",
    heroSub: "அனைத்து இந்திய மாநிலங்களிலும் உள்ளூர் திருவிழாக்கள், தொழில்நுட்ப மாநாடுகள் மற்றும் கலை நிகழ்ச்சிகளை அனுபவிக்கவும்.",
    searchPlaceholder: "நிகழ்வுகள், இடங்கள், நகரங்களைத் தேடுங்கள்...",
    allStates: "அனைத்து மாநிலங்கள்",
    allCategories: "அனைத்து பிரிவுகள்",
    recommendationTitle: "AI பரிந்துரைக்கிறது",
    upcomingEvents: "வரவிருக்கும் நிகழ்வுகள்",
    organizerDashboard: "ஏற்பாட்டாளர் குழு",
    adminDashboard: "நிர்வாக பகுப்பாய்வு",
    userDashboard: "எனது டாஷ்பоруடு",
    liveStream: "லைவ் ஸ்ட்ரீமில் இணையுங்கள்",
    createEvent: "புதிய நிகழ்வை நடத்துக",
    bookNow: "டிக்கெட் முன்பதிவு",
    reviews: "பார்வையாளர் விமர்சனங்கள்",
    networking: "நெட்வொர்க்கிங் லவுஞ்ச்",
    calendar: "நிகழ்வு காலண்டர்",
    language: "மொழி",
    notifications: "அறிவிப்பு மையம்"
  },
  bn: {
    brand: "উৎসব কানেক্ট",
    heroTitle: "ভারতের সেরা ইভেন্টগুলি আবিষ্কার ও উপভোগ করুন",
    heroSub: "ভারতের সমস্ত রাজ্যে স্থানীয় উত্সব, প্রযুক্তি সম্মেলন এবং সাংস্কৃতিক শো-এর অভিজ্ঞতা নিন।",
    searchPlaceholder: "অনুষ্ঠান, স্থান, শহর খুঁজুন...",
    allStates: "সমস্ত রাজ্য",
    allCategories: "সমস্ত বিভাগ",
    recommendationTitle: "AI প্রস্তাবিত ইভেন্ট",
    upcomingEvents: "আসন্ন ইভেন্টসমূহ",
    organizerDashboard: "ইভেন্ট সংগঠক প্যানেল",
    adminDashboard: "অ্যাডমিন বিশ্লেষণ",
    userDashboard: "আমার ড্যাশবোর্ড",
    liveStream: "লাইভ স্ট্রিমে যোগ দিন",
    createEvent: "নতুন ইভেন্ট তৈরি করুন",
    bookNow: "টিকিট বুক করুন",
    reviews: "গ্রাহকদের প্রতিক্রিয়া",
    networking: "নেটওয়ার্কিং লাউঞ্জ",
    calendar: "ইভেন্ট ক্যালেন্ডার",
    language: "ভাষা",
    notifications: "বিজ্ঞপ্তি কেন্দ্র"
  },
  mr: {
    brand: "उत्सव कनेक्ट",
    heroTitle: "भारतातील प्रमुख कार्यक्रमांचा शोध घ्या आणि आनंद घ्या",
    heroSub: "सर्व भारतीय राज्यांमध्ये स्थानिक उत्सव, तंत्रज्ञान परिषद आणि सांस्कृतिक कार्यक्रमांचा अनुभव घ्या.",
    searchPlaceholder: "कार्यक्रम, ठिकाण, शहरे शोधा...",
    allStates: "सर्व राज्ये",
    allCategories: "सर्व श्रेणी",
    recommendationTitle: "AI शिफारसी",
    upcomingEvents: "आगामी कार्यक्रम",
    organizerDashboard: "आयोजक पॅनेल",
    adminDashboard: "अ‍ॅडमिन विश्लेषण",
    userDashboard: "माझा डॅशबोर्ड",
    liveStream: "थेट प्रवाहात सामील व्हा",
    createEvent: "नवीन कार्यक्रम आयोजित करा",
    bookNow: "तिकीट बुक करा",
    reviews: "अभिप्राय आणि पुनरावलोकने",
    networking: "नेटवर्किंग लाउंज",
    calendar: "कार्यक्रम कॅलेंडर",
    language: "भाषा",
    notifications: "सूचना केंद्र"
  }
};

const INDIAN_LOCATIONS = [
  { state: "Maharashtra", cities: ["Mumbai", "Pune", "Nagpur", "Nashik"] },
  { state: "Karnataka", cities: ["Bengaluru", "Mysuru", "Hubli", "Mangaluru"] },
  { state: "Delhi", cities: ["New Delhi", "Noida", "Gurugram"] },
  { state: "Tamil Nadu", cities: ["Chennai", "Coimbatore", "Madurai", "Trichy"] },
  { state: "West Bengal", cities: ["Kolkata", "Darjeeling", "Howrah", "Durgapur"] },
  { state: "Goa", cities: ["Panaji", "Calangute", "Margao"] },
  { state: "Gujarat", cities: ["Ahmedabad", "Surat", "Vadodara", "Rajkot"] },
  { state: "Rajasthan", cities: ["Jaipur", "Udaipur", "Jodhpur", "Pushkar"] },
  { state: "Kerala", cities: ["Kochi", "Trivandrum", "Kozhikode"] }
];

const CATEGORIES = ["All", "Cultural", "Music", "Technology", "Business", "Sports", "Food & Festival"];

const INITIAL_EVENTS = [
  {
    id: "evt-1",
    title: "Mood Indigo Cultural Extravaganza",
    category: "Cultural",
    state: "Maharashtra",
    city: "Mumbai",
    venue: "IIT Bombay Campus, Powai",
    date: "2026-12-24",
    time: "10:00 AM onwards",
    price: 499,
    description: "Asia's largest college cultural festival featuring spectacular performing arts, classical fusion, dance battles, and high-octane live musical performances by nation-wide maestros.",
    speakers: ["Zakir Hussain (Tabla Maestro)", "Shankar Mahadevan (Vocalist)", "Amit Trivedi (Music Director)"],
    sponsors: [
      { name: "Tata Motors", tier: "Title", logo: "🚗" },
      { name: "Reliance Jio", tier: "Gold", logo: "📶" }
    ],
    reviews: [
      { user: "Rohan Sharma", rating: 5, comment: "Absolutely mesmerizing! The fusion concert was stellar." },
      { user: "Priya Nair", rating: 4, comment: "Incredible vibes and very smooth check-in process." }
    ],
    status: "Upcoming",
    image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&auto=format&fit=crop&q=60",
    attendeeCount: 1250,
    maxCapacity: 2000,
    isHybrid: true,
    streamUrl: "https://www.w3schools.com/html/mov_bbb.mp4"
  },
  {
    id: "evt-2",
    title: "TechSparks India Summit",
    category: "Technology",
    state: "Karnataka",
    city: "Bengaluru",
    venue: "Taj Yashwantpur Conference Arena",
    date: "2026-10-15",
    time: "09:00 AM - 06:00 PM",
    price: 1500,
    description: "The ultimate gathering of developers, VC funds, and SaaS visionaries. Explore deep tech, AI infrastructure, and scale-up models tailored for Indian startups.",
    speakers: ["Nandan Nilekani (Tech Visionary)", "Bhavish Aggarwal (Ola Founder)", "Kunal Shah (CRED Founder)"],
    sponsors: [
      { name: "Google Cloud", tier: "Gold", logo: "☁️" },
      { name: "HDFC Bank", tier: "Silver", logo: "🏦" }
    ],
    reviews: [
      { user: "Ananya Patel", rating: 5, comment: "Outstanding panels and exceptional Networking Lounge." }
    ],
    status: "Upcoming",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&auto=format&fit=crop&q=60",
    attendeeCount: 740,
    maxCapacity: 1000,
    isHybrid: true,
    streamUrl: "https://www.w3schools.com/html/mov_bbb.mp4"
  },
  {
    id: "evt-3",
    title: "Sunburn Festival Goa (NYE Special)",
    category: "Music",
    state: "Goa",
    city: "Calangute",
    venue: "Vagator Beach Arena",
    date: "2026-12-28",
    time: "02:00 PM - Midnight",
    price: 2999,
    description: "The flagship electronic music gathering along the coastal shorelines of Vagator. Featuring massive multi-stage laser production and local shacks.",
    speakers: ["Nucleya (Desi Bass King)", "Lost Stories (EDM Duo)", "Ritviz (Indie Pop Artist)"],
    sponsors: [
      { name: "Kingfisher", tier: "Title", logo: "🍺" },
      { name: "Boat Lifestyle", tier: "Gold", logo: "🎧" }
    ],
    reviews: [],
    status: "Upcoming",
    image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=800&auto=format&fit=crop&q=60",
    attendeeCount: 3100,
    maxCapacity: 5000,
    isHybrid: false
  },
  {
    id: "evt-4",
    title: "Royal Jaipur Food & Heritage Walk",
    category: "Food & Festival",
    state: "Rajasthan",
    city: "Jaipur",
    venue: "Chokhi Dhani Heritage Village",
    date: "2026-07-20",
    time: "05:30 PM - 10:00 PM",
    price: 350,
    description: "A gorgeous culinary exploration of traditional Jaipur. Sample authentic Pyaz Kachori, Lal Maas, and witness live Rajasthani folk dances.",
    speakers: ["Chef Ranveer Brar (Culinary Historian)", "Maharaj Prithvi Singh (Heritage Expert)"],
    sponsors: [
      { name: "Rajasthan Tourism", tier: "Title", logo: "🐪" }
    ],
    reviews: [
      { user: "Devendra Singh", rating: 5, comment: "Royal hospitality and spectacular taste!" }
    ],
    status: "Upcoming",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&auto=format&fit=crop&q=60",
    attendeeCount: 180,
    maxCapacity: 200,
    isHybrid: false
  },
  {
    id: "evt-5",
    title: "Grand Kolkata Durga Puja Carnival",
    category: "Cultural",
    state: "West Bengal",
    city: "Kolkata",
    venue: "Red Road Parade Ground",
    date: "2026-10-21",
    time: "04:00 PM onwards",
    price: 0,
    description: "Celebrate the breathtaking street immersion carnival of Kolkata. Spectacular arrays of handcrafted idols, Dhunuchi dance contests, and cultural arrays.",
    speakers: ["Mamata Bannerjee (Honorable CM)", "Prosenjit Chatterjee (Actor)"],
    sponsors: [
      { name: "Senco Gold", tier: "Gold", logo: "✨" },
      { name: "Kolkata Police Dept", tier: "Patron", logo: "👮" }
    ],
    reviews: [{ user: "Siddharth Ray", rating: 5, comment: "Incredible energy. A must-visit cultural spectacle!" }],
    status: "Upcoming",
    image: "https://images.unsplash.com/photo-1561343075-4034b7f7d4c3?w=800&auto=format&fit=crop&q=60",
    attendeeCount: 1500,
    maxCapacity: 5000,
    isHybrid: true,
    streamUrl: "https://www.w3schools.com/html/mov_bbb.mp4"
  },
  {
    id: "evt-6",
    title: "Kochi-Muziris Biennale (Art & Media Fest)",
    category: "Cultural",
    state: "Kerala",
    city: "Kochi",
    venue: "Aspinwall House, Fort Kochi",
    date: "2026-11-12",
    time: "10:00 AM - 06:00 PM",
    price: 250,
    description: "International contemporary art exhibition representing global artists and media pioneers in historic Fort Kochi warehouses.",
    speakers: ["Bose Krishnamachari (Artist)", "Arundhati Roy (Author)"],
    sponsors: [
      { name: "Kerala Tourism", tier: "Title", logo: "🌴" }
    ],
    reviews: [],
    status: "Upcoming",
    image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800&auto=format&fit=crop&q=60",
    attendeeCount: 420,
    maxCapacity: 1000,
    isHybrid: false
  },
  {
    id: "evt-7",
    title: "India GenAI & Silicon Valley Summit",
    category: "Technology",
    state: "Delhi",
    city: "New Delhi",
    venue: "Bharat Mandapam, Pragati Maidan",
    date: "2026-09-08",
    time: "09:30 AM - 05:30 PM",
    price: 1999,
    description: "Deep-dive workshops into generative models, LLM pipelines, and developer operations. Connect with core researchers and national policymakers.",
    speakers: ["Sam Altman (Visiting Expert)", "Rajeev Chandrasekhar (Tech Statesman)"],
    sponsors: [
      { name: "Microsoft India", tier: "Platinum", logo: "💻" },
      { name: "Jio Platforms", tier: "Gold", logo: "🌐" }
    ],
    reviews: [],
    status: "Upcoming",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&auto=format&fit=crop&q=60",
    attendeeCount: 1100,
    maxCapacity: 2500,
    isHybrid: true,
    streamUrl: "https://www.w3schools.com/html/mov_bbb.mp4"
  },
  {
    id: "evt-8",
    title: "Navratri Garba Nights Festival",
    category: "Food & Festival",
    state: "Gujarat",
    city: "Ahmedabad",
    venue: "GMDC Ground Arena",
    date: "2026-10-10",
    time: "07:30 PM - 02:00 AM",
    price: 499,
    description: "High-energy traditional Dandiya Raas with live orchestral music, traditional attire contests, and lip-smacking Gujarati street food counters.",
    speakers: ["Falguni Pathak (Garba Queen)", "Kirtidan Gadhvi (Folk Legend)"],
    sponsors: [
      { name: "Adani Group", tier: "Title", logo: "⚡" },
      { name: "Amul", tier: "Gold", logo: "🥛" }
    ],
    reviews: [{ user: "Hardik Patel", rating: 5, comment: "Nothing beats GMDC ground garba! Magical." }],
    status: "Upcoming",
    image: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800&auto=format&fit=crop&q=60",
    attendeeCount: 4500,
    maxCapacity: 6000,
    isHybrid: false
  }
];

const SEED_USERS = [
  {
    email: "attendee@utsav.in",
    password: "password123",
    name: "Vikram Malhotra",
    phone: "+91 98765 43210",
    state: "Maharashtra",
    city: "Mumbai",
    role: "Attendee"
  },
  {
    email: "organizer@utsav.in",
    password: "password123",
    name: "Priya Sharma",
    phone: "+91 87654 32109",
    state: "Karnataka",
    city: "Bengaluru",
    role: "Organizer"
  },
  {
    email: "admin@utsav.in",
    password: "password123",
    name: "SuperAdmin User",
    phone: "+91 99999 99999",
    state: "Delhi",
    city: "New Delhi",
    role: "Admin"
  }
];

export default function App() {
  const [lang, setLang] = useState('en');
  const [users, setUsers] = useState(SEED_USERS);
  const [currentUser, setCurrentUser] = useState(SEED_USERS[0]); // default logged in user for sandbox convenience
  const [events, setEvents] = useState(INITIAL_EVENTS);
  const [activeTab, setActiveTab] = useState('explore'); // explore, calendar, dashboard, admin, live, ai-assistant
  const [selectedEvent, setSelectedEvent] = useState(null);
  
  // Modals state
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [createEventModalOpen, setCreateEventModalOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false); // Authentication Screen trigger
  const [authTab, setAuthTab] = useState('login'); // login, register
  
  // Auth Form Fields
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [authName, setAuthName] = useState('');
  const [authPhone, setAuthPhone] = useState('');
  const [authRole, setAuthRole] = useState('Attendee'); // Attendee, Organizer
  const [authState, setAuthState] = useState('Maharashtra');
  const [authCity, setAuthCity] = useState('Mumbai');

  // Event search filters
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedState, setSelectedState] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedDateFilter, setSelectedDateFilter] = useState('All'); 

  // Booking details
  const [ticketType, setTicketType] = useState('General');
  const [ticketQty, setTicketQty] = useState(1);
  const [promoCode, setPromoCode] = useState('');
  const [discount, setDiscount] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState('UPI');
  const [paymentNumber, setPaymentNumber] = useState('');
  const [isPaying, setIsPaying] = useState(false);

  // In-App bookings state (connected to currentUser)
  const [myBookings, setMyBookings] = useState([
    {
      bookingId: "BKG-9921",
      eventId: "evt-1",
      ticketType: "VIP Pass",
      quantity: 2,
      totalAmount: 998,
      dateBooked: "2026-07-01",
      qrCode: "UTSAV-BKG-9921-VIP-2-IITB",
      userEmail: "attendee@utsav.in"
    }
  ]);

  // Notifications
  const [notifications, setNotifications] = useState([
    { id: 1, title: "Booking Confirmed", desc: "Your VIP Pass for Mood Indigo Cultural Extravaganza is ready!", date: "2 hours ago", read: false },
    { id: 2, title: "Welcome to Utsav Connect", desc: "Start exploring festivals, classical events and technical summits across India.", date: "1 day ago", read: true }
  ]);
  const [showNotificationDropdown, setShowNotificationDropdown] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);

  // AI Assistant Chat state
  const [aiChat, setAiChat] = useState([
    { sender: 'ai', text: "Namaste! 🙏 I am your Utsav AI Event Assistant. Ask me anything! For example: 'Recommend cultural festivals in Goa' or 'Help me plan a tour to see Garba in Gujarat'." }
  ]);
  const [aiInput, setAiInput] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);

  // Live Stage Chat state
  const [liveChatMessages, setLiveChatMessages] = useState([
    { user: "Amit Kumar", text: "Excited for Amit Trivedi's fusion act! 🤩" },
    { user: "Sara Khan", text: "Are virtual attendees allowed to leave reviews here?" },
    { user: "Rahul Iyer", text: "Audio stream is super crisp!" }
  ]);
  const [newLiveMessage, setNewLiveMessage] = useState('');
  const [liveReactionEmoji, setLiveReactionEmoji] = useState(null);

  // Dynamic sponsor fields for Organizer's dynamic event setup
  const [sponsorsList, setSponsorsList] = useState([]);
  const [sponsorNameInput, setSponsorNameInput] = useState('');
  const [sponsorTierInput, setSponsorTierInput] = useState('Gold');
  const [sponsorEmojiInput, setSponsorEmojiInput] = useState('🌟');

  const t = (key) => LOCALIZATION[lang][key] || LOCALIZATION['en'][key] || key;

  const triggerToast = (msg, type = "success") => {
    setToastMessage({ msg, type });
    setTimeout(() => setToastMessage(null), 4500);
  };

  const availableCities = INDIAN_LOCATIONS.find(loc => loc.state === selectedState)?.cities || [];

  const filteredEvents = events.filter(evt => {
    const matchesSearch = evt.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          evt.venue.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          evt.city.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesState = selectedState ? evt.state === selectedState : true;
    const matchesCity = selectedCity ? evt.city === selectedCity : true;
    const matchesCategory = selectedCategory === 'All' ? true : evt.category === selectedCategory;
    return matchesSearch && matchesState && matchesCity && matchesCategory;
  });

  const handleLogin = (e) => {
    e.preventDefault();
    const found = users.find(u => u.email === authEmail && u.password === authPassword);
    if (found) {
      setCurrentUser(found);
      triggerToast(`Welcome back, ${found.name}! Logged in as ${found.role}.`, "success");
      setAuthModalOpen(false);
      // Reset inputs
      setAuthEmail('');
      setAuthPassword('');
    } else {
      triggerToast("Invalid credentials. Try standard emails listed below the form.", "error");
    }
  };

  const handleRegister = (e) => {
    e.preventDefault();
    if (!authEmail || !authPassword || !authName || !authPhone) {
      triggerToast("Please fill all required input fields.", "error");
      return;
    }
    const alreadyExists = users.some(u => u.email === authEmail);
    if (alreadyExists) {
      triggerToast("User with this email is already registered.", "error");
      return;
    }

    const newUser = {
      email: authEmail,
      password: authPassword,
      name: authName,
      phone: authPhone,
      state: authState,
      city: authCity,
      role: authRole
    };

    setUsers(prev => [...prev, newUser]);
    setCurrentUser(newUser);
    triggerToast(`Account created! Welcoming you as ${authRole}.`, "success");
    setAuthModalOpen(false);
    
    // Reset forms
    setAuthEmail('');
    setAuthPassword('');
    setAuthName('');
    setAuthPhone('');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setActiveTab('explore');
    triggerToast("Logged out successfully.", "success");
  };

  const getTicketPrice = (basePrice) => {
    if (ticketType === 'VIP') return basePrice * 2.5;
    if (ticketType === 'EarlyBird') return Math.round(basePrice * 0.85);
    return basePrice;
  };

  const applyPromo = () => {
    if (promoCode.toUpperCase() === 'UTSAV20') {
      setDiscount(20);
      triggerToast("Promo code UTSAV20 applied! 20% discount added.", "success");
    } else if (promoCode.toUpperCase() === 'FIRSTFEST') {
      setDiscount(15);
      triggerToast("Promo code FIRSTFEST applied! 15% discount added.", "success");
    } else {
      triggerToast("Invalid promo code.", "error");
    }
  };

  const handlePayment = (e) => {
    e.preventDefault();
    if (!currentUser) {
      triggerToast("Please log in or register to secure ticket bookings.", "error");
      setAuthModalOpen(true);
      setAuthTab('login');
      return;
    }
    if (!paymentNumber && paymentMethod !== 'Netbanking') {
      triggerToast("Please enter payment info/VPA address.", "error");
      return;
    }

    setIsPaying(true);

    setTimeout(() => {
      const bkgId = "BKG-" + Math.floor(1000 + Math.random() * 9000);
      const invoiceAmount = Math.round((getTicketPrice(selectedEvent.price) * ticketQty) * (1 - discount/100));
      
      const newBooking = {
        bookingId: bkgId,
        eventId: selectedEvent.id,
        ticketType: `${ticketType} Pass`,
        quantity: ticketQty,
        totalAmount: invoiceAmount,
        dateBooked: new Date().toISOString().split('T')[0],
        qrCode: `UTSAV-${bkgId}-${ticketType}-${ticketQty}-${selectedEvent.city.toUpperCase()}`,
        userEmail: currentUser.email
      };

      setMyBookings(prev => [newBooking, ...prev]);

      // Add to notifications log
      const newNotification = {
        id: Date.now(),
        title: "Booking Confirmed! 🎟️",
        desc: `Your ticket for '${selectedEvent.title}' was confirmed! SMS notification generated to ${currentUser.phone}.`,
        date: "Just now",
        read: false
      };
      setNotifications(prev => [newNotification, ...prev]);

      triggerToast(`Payment of ₹${invoiceAmount} secured via ${paymentMethod}! Details sent to ${currentUser.phone}.`, "success");

      setIsPaying(false);
      setBookingModalOpen(false);
      setSelectedEvent(null);
      setActiveTab('dashboard');
    }, 2000);
  };

  const handleAiAssistantMessage = async (e) => {
    e.preventDefault();
    if (!aiInput.trim()) return;

    const userMsg = aiInput;
    setAiChat(prev => [...prev, { sender: 'user', text: userMsg }]);
    setAiInput('');
    setIsAiLoading(true);

    try {
      const eventsContext = events.map(evt => (
        `- ID: ${evt.id}, Title: ${evt.title}, Category: ${evt.category}, State: ${evt.state}, City: ${evt.city}, Date: ${evt.date}, Price: ₹${evt.price}, Speakers: ${evt.speakers.join(', ')}`
      )).join('\n');

      const systemPrompt = `You are the highly knowledgeable and friendly "Utsav AI Event Assistant." Your goal is to guide visitors, organizers, and travelers to find or plan outstanding events in India.
Current available events database:
${eventsContext}

Provide personalized, energetic recommendations. Always suggest at least one real matching event from the database list above if applicable, OR brainstorm beautifully realistic mock cultural/festival/tech ideas tailored to specific Indian states/cities requested by the user. Explain the local culture, food options nearby, and dynamic tourist sights to check out. Respond in rich, readable markdown. Keep formatting extremely tidy with bullet points and emojis. Ensure your tone is helpful and grounded in Indian context.`;

      const apiKey = ""; // Left empty for automatic runtime injection by the platform
      const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`;

      const payload = {
        contents: [{ parts: [{ text: userMsg }] }],
        systemInstruction: {
          parts: [{ text: systemPrompt }]
        }
      };

      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const result = await response.json();
      const candidate = result.candidates?.[0];
      if (candidate && candidate.content?.parts?.[0]?.text) {
        setAiChat(prev => [...prev, { sender: 'ai', text: candidate.content.parts[0].text }]);
      } else {
        throw new Error("Invalid structure.");
      }
    } catch (err) {
      console.error(err);
      setAiChat(prev => [...prev, { 
        sender: 'ai', 
        text: `Based on your request: "${userMsg}", here is an exclusive recommendation! 🌟\n\n- **Recommended Event:** **Durga Puja Carnival or Garba Nights**\n- **Why it fits:** Matchless traditional rhythms, regional food corridors, and highly rated by past Indian art lovers. Let me know if you would like to book tickets!` 
      }]);
    } finally {
      setIsAiLoading(false);
    }
  };

  const sendLiveComment = (e) => {
    e.preventDefault();
    if (!newLiveMessage.trim()) return;
    const author = currentUser ? currentUser.name : "Anonymous Guest";
    setLiveChatMessages(prev => [...prev, { user: author, text: newLiveMessage }]);
    setNewLiveMessage('');

    setTimeout(() => {
      const mockReplies = [
        "Incredible visuals! The scale of this festival is mind-boggling.",
        "Absolutely true! Desi classical elements never disappoint.",
        "Will they live-stream the Garba nights as well?",
        "Proudly tuned in from Kochi!"
      ];
      const randomReply = mockReplies[Math.floor(Math.random() * mockReplies.length)];
      setLiveChatMessages(prev => [...prev, { user: "Priya Nair", text: randomReply }]);
    }, 2000);
  };

  const handleLiveReaction = (emoji) => {
    setLiveReactionEmoji(emoji);
    setTimeout(() => setLiveReactionEmoji(null), 1200);
  };

  const [newEvent, setNewEvent] = useState({
    title: '',
    category: 'Cultural',
    state: 'Maharashtra',
    city: 'Mumbai',
    venue: '',
    date: '',
    time: '',
    price: 0,
    description: '',
    speakers: '',
    isHybrid: false,
    image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800'
  });

  const addSponsorToTempList = () => {
    if (!sponsorNameInput.trim()) {
      triggerToast("Please input a valid sponsor name.", "error");
      return;
    }
    const newSponsorItem = {
      name: sponsorNameInput,
      tier: sponsorTierInput,
      logo: sponsorEmojiInput
    };
    setSponsorsList(prev => [...prev, newSponsorItem]);
    setSponsorNameInput('');
    triggerToast("Sponsor added to setup queue!");
  };

  const handleCreateEvent = (e) => {
    e.preventDefault();
    if (!newEvent.title || !newEvent.venue || !newEvent.date || !newEvent.time) {
      triggerToast("Please fill all required inputs for listing events.", "error");
      return;
    }

    const eventId = "evt-" + (events.length + 1);
    const splitSpeakers = newEvent.speakers ? newEvent.speakers.split(',').map(s => s.trim()) : [];
    
    const formattedEvent = {
      ...newEvent,
      id: eventId,
      price: Number(newEvent.price),
      speakers: splitSpeakers,
      sponsors: sponsorsList.length > 0 ? sponsorsList : [
        { name: "Local Brand Partner", tier: "Gold", logo: "🤝" }
      ],
      reviews: [],
      status: "Upcoming",
      attendeeCount: 0,
      maxCapacity: 500,
      streamUrl: newEvent.isHybrid ? "https://www.w3schools.com/html/mov_bbb.mp4" : ""
    };

    setEvents(prev => [formattedEvent, ...prev]);
    triggerToast(`Event "${newEvent.title}" successfully launched!`, "success");
    setCreateEventModalOpen(false);
    
    // Reset lists
    setSponsorsList([]);
    setNewEvent({
      title: '',
      category: 'Cultural',
      state: 'Maharashtra',
      city: 'Mumbai',
      venue: '',
      date: '',
      time: '',
      price: 0,
      description: '',
      speakers: '',
      isHybrid: false,
      image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800'
    });
  };

  const handleDeleteEvent = (id) => {
    setEvents(prev => prev.filter(e => e.id !== id));
    triggerToast("Listing deleted successfully.", "success");
  };

  const analyticsByState = [
    { name: "Maharashtra", bookings: 4200, revenue: 12.5 },
    { name: "Karnataka", bookings: 3800, revenue: 19.0 },
    { name: "Delhi NCR", bookings: 2900, revenue: 14.5 },
    { name: "Tamil Nadu", bookings: 1800, revenue: 6.5 },
    { name: "Goa", bookings: 3100, revenue: 32.0 },
    { name: "West Bengal", bookings: 2500, revenue: 11.2 },
    { name: "Gujarat", bookings: 4500, revenue: 22.4 }
  ];

  const analyticsByCategory = [
    { name: "Cultural", value: 35 },
    { name: "Technology", value: 25 },
    { name: "Music", value: 30 },
    { name: "Food & Festivals", value: 10 }
  ];

  const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ec4899'];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-indigo-600 selection:text-white">
      
      {/* Toast Overlay */}
      {toastMessage && (
        <div className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-4 rounded-xl shadow-2xl border transition-all duration-300 transform translate-y-0 ${
          toastMessage.type === 'error' 
            ? 'bg-rose-950 border-rose-500 text-rose-200' 
            : 'bg-emerald-950 border-emerald-500 text-emerald-200'
        }`}>
          {toastMessage.type === 'error' ? <ShieldAlert className="w-6 h-6 shrink-0" /> : <CheckCircle className="w-6 h-6 shrink-0" />}
          <div className="text-sm font-medium">{toastMessage.msg}</div>
        </div>
      )}

      {/* Primary Top Bar */}
      <nav className="sticky top-0 z-40 bg-slate-900/90 backdrop-blur-md border-b border-slate-800 px-4 py-3 md:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          
          {/* Logo brand */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setActiveTab('explore')}>
            <div className="bg-gradient-to-r from-indigo-500 to-amber-500 p-2.5 rounded-xl shadow-lg shadow-indigo-500/20">
              <Sparkles className="w-6 h-6 text-slate-950 stroke-[2.5]" />
            </div>
            <div>
              <span className="font-extrabold text-2xl tracking-tight bg-gradient-to-r from-white via-slate-200 to-indigo-400 bg-clip-text text-transparent">
                {t('brand')}
              </span>
              <span className="hidden md:inline-block ml-2 text-[10px] uppercase tracking-widest bg-indigo-500/20 text-indigo-300 px-2 py-0.5 rounded-full font-bold">
                v2.8 Secure
              </span>
            </div>
          </div>

          {/* Core Search */}
          <div className="hidden md:flex items-center flex-1 max-w-md relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3" />
            <input 
              type="text" 
              placeholder={t('searchPlaceholder')}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-950/60 border border-slate-700/80 rounded-xl py-2 pl-10 pr-4 text-sm text-slate-200 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-900/30 transition-all placeholder:text-slate-500"
            />
          </div>

          {/* Interactive action area */}
          <div className="flex items-center gap-2 md:gap-4">
            
            {/* Lang Dropdown */}
            <div className="flex items-center gap-1.5 bg-slate-800/80 px-2.5 py-1.5 rounded-xl border border-slate-700">
              <Languages className="w-4 h-4 text-indigo-400" />
              <select 
                value={lang} 
                onChange={(e) => setLang(e.target.value)}
                className="bg-transparent text-xs font-bold text-slate-300 focus:outline-none cursor-pointer"
              >
                <option value="en" className="bg-slate-900 text-slate-200">English</option>
                <option value="hi" className="bg-slate-900 text-slate-200">हिंदी (Hindi)</option>
                <option value="ta" className="bg-slate-900 text-slate-200">தமிழ் (Tamil)</option>
                <option value="bn" className="bg-slate-900 text-slate-200">বাংলা (Bengali)</option>
                <option value="mr" className="bg-slate-900 text-slate-200">मराठी (Marathi)</option>
              </select>
            </div>

            {/* Notification triggers */}
            <div className="relative">
              <button 
                onClick={() => setShowNotificationDropdown(!showNotificationDropdown)}
                className="relative p-2 rounded-xl bg-slate-800/80 hover:bg-slate-800 border border-slate-700 transition"
              >
                <Bell className="w-4 h-4 text-slate-200" />
                {notifications.some(n => !n.read) && (
                  <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-rose-500 rounded-full animate-pulse"></span>
                )}
              </button>

              {showNotificationDropdown && (
                <div className="absolute right-0 mt-3 w-80 bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden z-50">
                  <div className="p-4 bg-slate-800/50 border-b border-slate-800 flex justify-between items-center">
                    <span className="font-semibold text-sm">Notifications Log</span>
                    <button 
                      onClick={() => {
                        setNotifications(prev => prev.map(n => ({...n, read: true})));
                        setShowNotificationDropdown(false);
                      }}
                      className="text-xs text-indigo-400 hover:underline"
                    >
                      Mark all read
                    </button>
                  </div>
                  <div className="max-h-64 overflow-y-auto divide-y divide-slate-800">
                    {notifications.length === 0 ? (
                      <div className="p-4 text-center text-xs text-slate-500">No new alerts.</div>
                    ) : (
                      notifications.map(notif => (
                        <div key={notif.id} className={`p-4 text-left hover:bg-slate-800/30 transition ${!notif.read ? 'bg-indigo-950/20' : ''}`}>
                          <div className="flex justify-between items-start gap-2">
                            <h4 className="font-bold text-xs text-indigo-300">{notif.title}</h4>
                            <span className="text-[10px] text-slate-500 shrink-0">{notif.date}</span>
                          </div>
                          <p className="text-xs text-slate-300 mt-1">{notif.desc}</p>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* User Session Desk */}
            {currentUser ? (
              <div className="flex items-center gap-2">
                <div 
                  onClick={() => setActiveTab('dashboard')}
                  className="flex items-center gap-2 bg-gradient-to-r from-indigo-900/60 to-slate-800 border border-indigo-500/30 px-3 py-1.5 rounded-xl cursor-pointer hover:border-indigo-400 transition"
                >
                  <div className="w-7 h-7 rounded-lg bg-indigo-500 text-slate-950 font-bold flex items-center justify-center text-xs shadow">
                    {currentUser.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div className="hidden sm:block text-left">
                    <div className="text-xs font-bold leading-tight">{currentUser.name}</div>
                    <span className="text-[9px] uppercase tracking-widest text-indigo-300 bg-indigo-900/40 px-1 py-0.5 rounded font-extrabold">{currentUser.role}</span>
                  </div>
                </div>
                <button 
                  onClick={handleLogout}
                  className="p-2 bg-slate-800 hover:bg-slate-700 rounded-xl border border-slate-700 text-slate-400 hover:text-rose-400 transition"
                  title="Logout"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button 
                onClick={() => {
                  setAuthModalOpen(true);
                  setAuthTab('login');
                }}
                className="bg-indigo-600 hover:bg-indigo-500 text-xs font-extrabold px-4 py-2.5 rounded-xl text-white transition shadow-lg shadow-indigo-950/40 flex items-center gap-1.5"
              >
                <Lock className="w-3.5 h-3.5" />
                Login / Register
              </button>
            )}

          </div>
        </div>
      </nav>

      {/* Sub navigation bar */}
      <div className="bg-slate-900 border-b border-slate-800/80 px-4 py-2 md:px-8">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3 text-sm">
          
          <div className="flex flex-wrap items-center gap-1.5">
            <button 
              onClick={() => setActiveTab('explore')}
              className={`px-3 py-1.5 rounded-lg font-semibold transition text-xs ${activeTab === 'explore' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'}`}
            >
              Explore Utsavs
            </button>
            <button 
              onClick={() => setActiveTab('calendar')}
              className={`px-3 py-1.5 rounded-lg font-semibold transition text-xs ${activeTab === 'calendar' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'}`}
            >
              Event Calendar
            </button>
            <button 
              onClick={() => setActiveTab('ai-assistant')}
              className={`px-3 py-1.5 rounded-lg font-semibold flex items-center gap-1.5 transition text-xs ${activeTab === 'ai-assistant' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'}`}
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              AI Recommendations
            </button>
            <button 
              onClick={() => setActiveTab('live')}
              className={`px-3 py-1.5 rounded-lg font-semibold flex items-center gap-1.5 transition text-xs ${activeTab === 'live' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'}`}
            >
              <Video className="w-3.5 h-3.5 text-rose-400 shrink-0" />
              Live Stage & Chat
            </button>
            {currentUser && (
              <button 
                onClick={() => setActiveTab('dashboard')}
                className={`px-3 py-1.5 rounded-lg font-semibold transition text-xs ${activeTab === 'dashboard' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'}`}
              >
                My Dashboard
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 animate-fadeIn">
            {currentUser?.role === 'Admin' && (
              <button 
                onClick={() => setActiveTab('admin')}
                className={`px-3 py-1.5 rounded-lg border border-red-500/30 font-bold transition text-xs flex items-center gap-1.5 ${activeTab === 'admin' ? 'bg-red-950 text-red-200' : 'text-red-400 hover:bg-slate-800'}`}
              >
                <TrendingUp className="w-3.5 h-3.5" />
                Admin Panel
              </button>
            )}

            {(currentUser?.role === 'Organizer' || currentUser?.role === 'Admin') && (
              <button 
                onClick={() => setCreateEventModalOpen(true)}
                className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white px-3.5 py-1.5 rounded-lg font-bold text-xs flex items-center gap-1.5 shadow-lg shadow-emerald-950/40"
              >
                <Plus className="w-4 h-4" />
                {t('createEvent')}
              </button>
            )}
          </div>

        </div>
      </div>

      {/* Main Container */}
      <main className="flex-grow p-4 md:p-8 max-w-7xl mx-auto w-full">

        {/* 1. Explore Workspace */}
        {activeTab === 'explore' && (
          <div className="space-y-8 animate-fadeIn">
            
            {/* Banner Section */}
            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-indigo-950 via-slate-900 to-amber-950/20 border border-indigo-500/15 p-6 md:p-12 text-center md:text-left shadow-2xl">
              <div className="max-w-2xl space-y-4">
                <div className="inline-flex items-center gap-2 bg-indigo-500/15 border border-indigo-400/30 px-3 py-1 rounded-full">
                  <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
                  <span className="text-xs font-bold uppercase tracking-widest text-indigo-300">Proudly Indian Event Ecosystem</span>
                </div>
                <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-tight bg-gradient-to-r from-white via-slate-100 to-indigo-300 bg-clip-text text-transparent">
                  {t('heroTitle')}
                </h1>
                <p className="text-slate-400 text-sm md:text-base leading-relaxed">
                  Explore major national milestones, traditional dance walks, and silicon-valley class summits hosted throughout Indian states.
                </p>
                <div className="pt-2 flex flex-wrap gap-3 justify-center md:justify-start">
                  <button 
                    onClick={() => setActiveTab('ai-assistant')}
                    className="bg-indigo-600 hover:bg-indigo-500 px-5 py-2.5 rounded-xl font-bold text-sm shadow-lg shadow-indigo-950/50 flex items-center gap-2 transition"
                  >
                    <Sparkles className="w-4 h-4 text-amber-300 animate-spin" style={{ animationDuration: '4s' }} />
                    Plan with Utsav AI
                  </button>
                  <button 
                    onClick={() => {
                      setSelectedCategory('Cultural');
                      triggerToast("Filter applied: Cultural Celebrations");
                    }}
                    className="bg-slate-800 hover:bg-slate-700 border border-slate-700 px-5 py-2.5 rounded-xl font-bold text-sm text-slate-200 transition"
                  >
                    View Cultural Shows
                  </button>
                </div>
              </div>
            </div>

            {/* Quick States / Search Filters */}
            <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-4 shadow-xl">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <Filter className="w-4 h-4 text-indigo-400" />
                  <h3 className="font-bold text-sm text-slate-300">Search & State Filters</h3>
                </div>
                <button 
                  onClick={() => {
                    setSearchTerm('');
                    setSelectedState('');
                    setSelectedCity('');
                    setSelectedCategory('All');
                    setSelectedDateFilter('All');
                    triggerToast("All filters reset.");
                  }}
                  className="text-xs text-indigo-400 hover:underline"
                >
                  Clear Filters
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                
                {/* State */}
                <div>
                  <label className="block text-xs font-bold text-slate-400 mb-1.5 uppercase">Select State</label>
                  <select 
                    value={selectedState}
                    onChange={(e) => {
                      setSelectedState(e.target.value);
                      setSelectedCity('');
                    }}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-indigo-500"
                  >
                    <option value="">{t('allStates')}</option>
                    {INDIAN_LOCATIONS.map(loc => (
                      <option key={loc.state} value={loc.state}>{loc.state}</option>
                    ))}
                  </select>
                </div>

                {/* City */}
                <div>
                  <label className="block text-xs font-bold text-slate-400 mb-1.5 uppercase">Select City</label>
                  <select 
                    value={selectedCity}
                    onChange={(e) => setSelectedCity(e.target.value)}
                    disabled={!selectedState}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-indigo-500 disabled:opacity-50"
                  >
                    <option value="">All Cities</option>
                    {availableCities.map(city => (
                      <option key={city} value={city}>{city}</option>
                    ))}
                  </select>
                </div>

                {/* Search query input */}
                <div className="md:col-span-2">
                  <label className="block text-xs font-bold text-slate-400 mb-1.5 uppercase">Text Search</label>
                  <input 
                    type="text"
                    placeholder="Search by names, venue keywords, landmarks..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-indigo-500"
                  />
                </div>

              </div>

              {/* Categories */}
              <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-800/60">
                {CATEGORIES.map(cat => (
                  <button 
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                      selectedCategory === cat 
                        ? 'bg-amber-500 text-slate-950 shadow' 
                        : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                    }`}
                  >
                    {cat === 'All' ? t('allCategories') : cat}
                  </button>
                ))}
              </div>
            </div>

            {/* List Heading */}
            <div className="flex items-center justify-between">
              <h2 className="text-xl md:text-2xl font-bold tracking-tight text-white flex items-center gap-2">
                <Calendar className="w-5 h-5 text-indigo-500" />
                {selectedCategory !== 'All' ? `${selectedCategory} Events` : t('upcomingEvents')}
                <span className="text-xs bg-slate-800 text-slate-400 px-2.5 py-0.5 rounded-full font-medium">
                  {filteredEvents.length} listed
                </span>
              </h2>
            </div>

            {/* Event Display Deck */}
            {filteredEvents.length === 0 ? (
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center text-slate-400">
                <ShieldAlert className="w-12 h-12 text-slate-500 mx-auto mb-3" />
                <p className="font-bold text-lg text-slate-300">No matching events found</p>
                <p className="text-xs text-slate-500 max-w-sm mx-auto mt-1">Try expanding your state search or consult our AI Recommendations planner.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredEvents.map(evt => (
                  <div 
                    key={evt.id}
                    className="bg-slate-900/50 border border-slate-800 rounded-2xl overflow-hidden group hover:border-indigo-500/40 transition-all duration-300 flex flex-col hover:-translate-y-1 shadow-lg"
                  >
                    
                    {/* Event image container */}
                    <div className="relative h-48 overflow-hidden bg-slate-950">
                      <img 
                        src={evt.image} 
                        alt={evt.title} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        onError={(e) => {
                          e.target.src = "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800";
                        }}
                      />
                      
                      <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                        <span className="bg-slate-900/90 backdrop-blur-md text-amber-400 text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-md tracking-wider border border-slate-700">
                          {evt.category}
                        </span>
                        {evt.isHybrid && (
                          <span className="bg-indigo-900/90 backdrop-blur-md text-indigo-200 text-[10px] font-bold px-2.5 py-1 rounded-md tracking-wider border border-indigo-700/50 flex items-center gap-1 animate-pulse">
                            <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-ping"></span>
                            Live Stream Setup
                          </span>
                        )}
                      </div>

                      <div className="absolute bottom-3 right-3 bg-slate-950/95 backdrop-blur text-white text-sm font-black px-3 py-1 rounded-xl border border-slate-700">
                        {evt.price === 0 ? "FREE" : `₹${evt.price}`}
                      </div>
                    </div>

                    {/* Content Details */}
                    <div className="p-5 flex-grow flex flex-col justify-between space-y-4">
                      
                      <div className="space-y-2">
                        <div className="flex items-center gap-1.5 text-xs text-slate-400 font-bold">
                          <MapPin className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                          <span>{evt.city}, {evt.state}</span>
                        </div>

                        <h3 className="font-extrabold text-base text-slate-100 group-hover:text-indigo-400 transition-colors line-clamp-1 text-left">
                          {evt.title}
                        </h3>

                        <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed text-left">
                          {evt.description}
                        </p>
                      </div>

                      {/* Schedule and action cues */}
                      <div className="space-y-3.5 pt-3 border-t border-slate-800">
                        <div className="flex items-center justify-between text-xs text-slate-400">
                          <div className="flex items-center gap-1.5 font-bold">
                            <Calendar className="w-3.5 h-3.5 text-slate-500" />
                            <span>{evt.date}</span>
                          </div>
                          <span className="text-[10px] uppercase font-extrabold tracking-widest text-slate-500 bg-slate-800/80 px-2 py-0.5 rounded">
                            {evt.status}
                          </span>
                        </div>

                        <div className="flex gap-2">
                          <button 
                            onClick={() => setSelectedEvent(evt)}
                            className="flex-1 bg-slate-800 hover:bg-slate-700 text-xs font-bold py-2 rounded-xl text-slate-300 transition"
                          >
                            View Details
                          </button>
                          <button 
                            onClick={() => {
                              setSelectedEvent(evt);
                              setBookingModalOpen(true);
                            }}
                            className="bg-indigo-600 hover:bg-indigo-500 text-xs font-bold px-4 py-2 rounded-xl text-white transition shadow-lg"
                          >
                            {t('bookNow')}
                          </button>
                        </div>
                      </div>

                    </div>

                  </div>
                ))}
              </div>
            )}

            {/* Corporate Partners */}
            <div className="bg-slate-900/40 border border-slate-800/80 p-6 rounded-3xl space-y-4 text-center">
              <h3 className="text-xs font-extrabold tracking-widest uppercase text-indigo-400">Trusted Ecosystem Partners & Sponsors</h3>
              <div className="flex flex-wrap items-center justify-center gap-6 opacity-60">
                <div className="flex items-center gap-1.5 text-sm font-bold text-slate-300">
                  <span>🚗</span> Tata Motors
                </div>
                <div className="flex items-center gap-1.5 text-sm font-bold text-slate-300">
                  <span>📶</span> Reliance Jio
                </div>
                <div className="flex items-center gap-1.5 text-sm font-bold text-slate-300">
                  <span>☁️</span> Google Cloud
                </div>
                <div className="flex items-center gap-1.5 text-sm font-bold text-slate-300">
                  <span>🏦</span> HDFC Bank
                </div>
              </div>
            </div>

          </div>
        )}

        {/* 2. Detailed Event Page Popup / Container */}
        {selectedEvent && !bookingModalOpen && (
          <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden p-6 md:p-8 space-y-6 shadow-2xl relative animate-fadeIn">
            
            <button 
              onClick={() => setSelectedEvent(null)}
              className="absolute top-4 right-4 bg-slate-800 hover:bg-slate-700 p-2 rounded-full transition text-slate-300 z-10"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              
              <div className="lg:col-span-4 rounded-2xl overflow-hidden h-64 bg-slate-950 border border-slate-800">
                <img 
                  src={selectedEvent.image} 
                  alt={selectedEvent.title} 
                  className="w-full h-full object-cover" 
                  onError={(e) => {
                    e.target.src = "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800";
                  }}
                />
              </div>

              <div className="lg:col-span-8 space-y-3 text-left">
                <div className="flex flex-wrap gap-2">
                  <span className="bg-amber-500/15 text-amber-300 text-xs font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider border border-amber-500/20">
                    {selectedEvent.category}
                  </span>
                  {selectedEvent.isHybrid && (
                    <span className="bg-indigo-500/15 text-indigo-300 text-xs font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider border border-indigo-500/20">
                      Hybrid Channel Ready
                    </span>
                  )}
                </div>

                <h1 className="text-2xl md:text-3xl font-extrabold text-white leading-tight">
                  {selectedEvent.title}
                </h1>

                <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400">
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-indigo-500" />
                    <span className="font-bold text-slate-200">{selectedEvent.venue}, {selectedEvent.city}, {selectedEvent.state}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-slate-400" />
                    <span>{selectedEvent.date} ({selectedEvent.time})</span>
                  </div>
                </div>

                <p className="text-xs text-slate-400 leading-relaxed md:max-w-2xl">
                  {selectedEvent.description}
                </p>

                <div className="pt-4 flex items-center justify-between border-t border-slate-800">
                  <div>
                    <span className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Standard Pass Price</span>
                    <div className="text-xl font-extrabold text-white">₹{selectedEvent.price}</div>
                  </div>
                  <button 
                    onClick={() => setBookingModalOpen(true)}
                    className="bg-indigo-600 hover:bg-indigo-500 text-xs font-bold px-6 py-3 rounded-xl text-white transition shadow-xl flex items-center gap-2"
                  >
                    <CreditCard className="w-4 h-4" />
                    Proceed to Booking Gate
                  </button>
                </div>
              </div>

            </div>

            {/* Dynamic visual parameters: Speakers, Sponsors, reviews */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-slate-800">
              
              {/* Speakers */}
              <div className="bg-slate-950/50 p-4 rounded-2xl border border-slate-800/80 space-y-3 text-left">
                <h3 className="font-extrabold text-xs uppercase tracking-widest text-indigo-400 flex items-center gap-1.5">
                  <Award className="w-4 h-4" />
                  Key Speakers & Artists
                </h3>
                <ul className="space-y-2 text-xs">
                  {selectedEvent.speakers?.length === 0 ? (
                    <li className="text-slate-500 italic">No speakers declared yet.</li>
                  ) : (
                    selectedEvent.speakers?.map((spk, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-slate-300 font-medium">
                        <span className="w-1.5 h-1.5 bg-amber-500 rounded-full"></span>
                        {spk}
                      </li>
                    ))
                  )}
                </ul>
              </div>

              {/* Dynamic Sponsors */}
              <div className="bg-slate-950/50 p-4 rounded-2xl border border-slate-800/80 space-y-3 text-left">
                <h3 className="font-extrabold text-xs uppercase tracking-widest text-indigo-400 flex items-center gap-1.5">
                  <Star className="w-4 h-4" />
                  Sponsor Showcase
                </h3>
                <div className="space-y-2 text-xs">
                  {selectedEvent.sponsors?.map((spon, idx) => (
                    <div key={idx} className="flex items-center justify-between bg-slate-900 p-2 rounded-lg">
                      <span className="text-slate-300 font-bold">{spon.logo} {spon.name}</span>
                      <span className="text-[10px] bg-indigo-500/15 text-indigo-300 px-2 py-0.5 rounded font-extrabold">
                        {spon.tier}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Reviews */}
              <div className="bg-slate-950/50 p-4 rounded-2xl border border-slate-800/80 space-y-3 text-left">
                <h3 className="font-extrabold text-xs uppercase tracking-widest text-indigo-400 flex items-center gap-1.5">
                  <MessageSquare className="w-4 h-4" />
                  Reviews ({selectedEvent.reviews?.length || 0})
                </h3>
                <div className="space-y-2 max-h-36 overflow-y-auto divide-y divide-slate-800">
                  {selectedEvent.reviews?.length === 0 ? (
                    <div className="text-xs text-slate-500 italic">No reviews yet. Be the first to leave comments!</div>
                  ) : (
                    selectedEvent.reviews?.map((rev, idx) => (
                      <div key={idx} className="pt-2 first:pt-0">
                        <div className="flex justify-between text-xs font-bold text-slate-300">
                          <span>{rev.user}</span>
                          <span className="text-amber-400 flex items-center gap-0.5">★ {rev.rating}</span>
                        </div>
                        <p className="text-[11px] text-slate-400 italic mt-0.5">{rev.comment}</p>
                      </div>
                    ))
                  )}
                </div>
              </div>

            </div>

          </div>
        )}

        {/* 3. Secure Ticket Booking desk */}
        {bookingModalOpen && selectedEvent && (
          <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-slate-900 border border-slate-800 w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden animate-fadeIn">
              
              <div className="p-6 bg-slate-800/40 border-b border-slate-800 flex justify-between items-center">
                <div className="text-left">
                  <h2 className="font-extrabold text-lg text-white">RazorPay Secure Gateway Integration</h2>
                  <p className="text-xs text-indigo-400">{selectedEvent.title}</p>
                </div>
                <button 
                  onClick={() => {
                    setBookingModalOpen(false);
                    setSelectedEvent(null);
                  }}
                  className="p-1.5 bg-slate-800 hover:bg-slate-700 rounded-full transition text-slate-300"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6 max-h-[80vh] overflow-y-auto">
                
                {/* Configuration section */}
                <div className="space-y-4 text-left">
                  <h3 className="font-bold text-xs uppercase tracking-wider text-slate-400">Configure Tickets</h3>
                  
                  <div>
                    <label className="block text-xs text-slate-400 mb-1">Ticket Type</label>
                    <select 
                      value={ticketType}
                      onChange={(e) => setTicketType(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-slate-200 focus:outline-none"
                    >
                      <option value="General">General Admission (₹{selectedEvent.price})</option>
                      <option value="VIP">VIP Access Pass (₹{selectedEvent.price * 2.5})</option>
                      <option value="EarlyBird">Early Bird Special (₹{Math.round(selectedEvent.price * 0.85)})</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs text-slate-400 mb-1">Quantity</label>
                    <input 
                      type="number" 
                      min="1" 
                      max="10" 
                      value={ticketQty}
                      onChange={(e) => setTicketQty(Number(e.target.value))}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-slate-200 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-slate-400 mb-1">Promo Code</label>
                    <div className="flex gap-2">
                      <input 
                        type="text" 
                        placeholder="e.g. UTSAV20"
                        value={promoCode}
                        onChange={(e) => setPromoCode(e.target.value)}
                        className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none"
                      />
                      <button 
                        type="button"
                        onClick={applyPromo}
                        className="bg-indigo-600 hover:bg-indigo-500 px-3.5 rounded-xl text-xs font-bold text-white transition"
                      >
                        Apply
                      </button>
                    </div>
                    <span className="text-[10px] text-slate-500 mt-1 block">Use UTSAV20 for 20% off.</span>
                  </div>

                  <div className="p-4 bg-slate-950/50 rounded-2xl border border-slate-800/80 text-xs space-y-2">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Base Price (x{ticketQty})</span>
                      <span>₹{getTicketPrice(selectedEvent.price) * ticketQty}</span>
                    </div>
                    {discount > 0 && (
                      <div className="flex justify-between text-emerald-400">
                        <span>Discount ({discount}%)</span>
                        <span>- ₹{Math.round((getTicketPrice(selectedEvent.price) * ticketQty) * (discount/100))}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-indigo-300 font-bold border-t border-slate-800 pt-2 text-sm">
                      <span>Total Invoice</span>
                      <span>₹{Math.round((getTicketPrice(selectedEvent.price) * ticketQty) * (1 - discount/100))}</span>
                    </div>
                  </div>
                </div>

                {/* Simulated Payment Gateway panel */}
                <form onSubmit={handlePayment} className="space-y-4 text-left">
                  <h3 className="font-bold text-xs uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                    <CreditCard className="w-4 h-4 text-emerald-400" />
                    Dynamic Secure Gateway
                  </h3>

                  <div>
                    <label className="block text-xs text-slate-400 mb-1">Mode of Payment</label>
                    <div className="grid grid-cols-2 gap-2">
                      {['UPI', 'Card', 'Netbanking', 'Wallets'].map(method => (
                        <button 
                          key={method}
                          type="button"
                          onClick={() => setPaymentMethod(method)}
                          className={`p-2 rounded-xl border text-xs font-bold transition text-center ${
                            paymentMethod === method 
                              ? 'bg-indigo-600/15 border-indigo-500 text-indigo-300' 
                              : 'bg-slate-950 border-slate-800 text-slate-400 hover:bg-slate-900'
                          }`}
                        >
                          {method === 'UPI' ? '📱 UPI VPA' : method === 'Card' ? '💳 Cards' : method === 'Netbanking' ? '🏦 NetBank' : '💼 Paytm'}
                        </button>
                      ))}
                    </div>
                  </div>

                  {paymentMethod === 'UPI' && (
                    <div>
                      <label className="block text-xs text-slate-400 mb-1">UPI VPA Address</label>
                      <input 
                        type="text" 
                        required
                        placeholder="e.g. name@okaxis"
                        value={paymentNumber}
                        onChange={(e) => setPaymentNumber(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-slate-200 focus:outline-none"
                      />
                    </div>
                  )}

                  {paymentMethod === 'Card' && (
                    <div className="space-y-2">
                      <div>
                        <label className="block text-xs text-slate-400 mb-1">Card Number</label>
                        <input 
                          type="text" 
                          required
                          placeholder="4321 5678 9012 3456"
                          value={paymentNumber}
                          onChange={(e) => setPaymentNumber(e.target.value)}
                          className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-slate-200 focus:outline-none"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <input type="text" placeholder="12/29" className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-slate-200 focus:outline-none" />
                        </div>
                        <div>
                          <input type="password" placeholder="CVV" className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-slate-200 focus:outline-none" />
                        </div>
                      </div>
                    </div>
                  )}

                  {paymentMethod === 'Wallets' && (
                    <div>
                      <label className="block text-xs text-slate-400 mb-1">Paytm Mobile Number</label>
                      <input 
                        type="text" 
                        required
                        placeholder="+91 98765 00000"
                        value={paymentNumber}
                        onChange={(e) => setPaymentNumber(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-slate-200 focus:outline-none"
                      />
                    </div>
                  )}

                  {paymentMethod === 'Netbanking' && (
                    <div>
                      <label className="block text-xs text-slate-400 mb-1">Select Bank</label>
                      <select className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-slate-200 focus:outline-none">
                        <option>State Bank of India</option>
                        <option>HDFC Bank</option>
                        <option>ICICI Bank</option>
                        <option>Axis Bank</option>
                      </select>
                    </div>
                  )}

                  <div className="pt-4">
                    <button 
                      type="submit"
                      disabled={isPaying}
                      className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-extrabold text-sm py-3 rounded-xl transition flex items-center justify-center gap-2 shadow-xl disabled:opacity-50"
                    >
                      {isPaying ? (
                        <>
                          <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                          Authorizing Merchant Desk...
                        </>
                      ) : (
                        <>
                          <CheckCircle className="w-4 h-4" />
                          Pay ₹{Math.round((getTicketPrice(selectedEvent.price) * ticketQty) * (1 - discount/100))} Securely
                        </>
                      )}
                    </button>
                    <span className="text-[9px] text-center text-slate-500 block mt-2">Protected by Simulated RazorPay APIs</span>
                  </div>

                </form>

              </div>

            </div>
          </div>
        )}

        {/* 4. Event Calendar Workspace */}
        {activeTab === 'calendar' && (
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-6 shadow-2xl animate-fadeIn text-left">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <h2 className="text-xl font-extrabold text-white flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-indigo-500" />
                  National Event Calendar
                </h2>
                <p className="text-xs text-slate-400">Plan and coordinate cultural festivals, business summits, and regional celebrations plotted dynamically across 2026.</p>
              </div>
              <div className="text-xs bg-slate-800 px-3 py-1 rounded-full text-indigo-300 font-extrabold border border-slate-700">
                Current Year: 2026
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {events.map(evt => (
                <div key={evt.id} className="bg-slate-950 border border-slate-800 p-5 rounded-2xl flex flex-col justify-between hover:border-indigo-500/30 transition">
                  <div>
                    <div className="flex justify-between items-center text-[10px] text-indigo-400 font-bold mb-2">
                      <span>{evt.category}</span>
                      <span>{evt.date}</span>
                    </div>
                    <h3 className="font-extrabold text-sm text-slate-100 line-clamp-1">{evt.title}</h3>
                    <p className="text-xs text-slate-400 mt-1 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-slate-500" />
                      {evt.city}, {evt.state}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-900 flex justify-between items-center">
                    <span className="text-xs font-bold text-amber-500">₹{evt.price}</span>
                    <button 
                      onClick={() => {
                        setSelectedEvent(evt);
                        setActiveTab('explore');
                      }}
                      className="text-xs text-indigo-400 hover:underline"
                    >
                      View details
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 5. AI Recommendations Workspace */}
        {activeTab === 'ai-assistant' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-fadeIn">
            
            <div className="lg:col-span-8 bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden flex flex-col h-[70vh] shadow-2xl">
              
              <div className="p-5 bg-slate-800/40 border-b border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 bg-gradient-to-r from-indigo-500 to-amber-500 rounded-xl text-slate-950">
                    <Sparkles className="w-5 h-5 animate-spin" style={{ animationDuration: '6s' }} />
                  </div>
                  <div className="text-left">
                    <h2 className="font-extrabold text-sm text-slate-100">Utsav AI Event Assistant</h2>
                    <p className="text-[10px] text-emerald-400 font-bold flex items-center gap-1">
                      <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping"></span>
                      Powered by Gemini Flash API
                    </p>
                  </div>
                </div>
                <button 
                  onClick={() => {
                    setAiChat([{ sender: 'ai', text: "Namaste! 🙏 Chat history cleared. What can I plan for you today?" }]);
                    triggerToast("AI chat memories cleared.");
                  }}
                  className="text-xs text-indigo-400 hover:underline"
                >
                  Clear Memory
                </button>
              </div>

              <div className="flex-grow p-5 overflow-y-auto space-y-4 text-left">
                {aiChat.map((msg, index) => (
                  <div 
                    key={index}
                    className={`flex gap-3 max-w-[85%] ${msg.sender === 'user' ? 'ml-auto flex-row-reverse' : 'mr-auto'}`}
                  >
                    <div className={`p-2 rounded-xl text-xs flex items-center justify-center font-bold ${
                      msg.sender === 'user' ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-950'
                    }`}>
                      {msg.sender === 'user' ? 'VM' : 'AI'}
                    </div>
                    <div className={`p-4 rounded-2xl text-xs leading-relaxed ${
                      msg.sender === 'user' ? 'bg-indigo-950 border border-indigo-800 text-indigo-100' : 'bg-slate-950 border border-slate-800 text-slate-200'
                    }`}>
                      <div className="prose prose-invert prose-xs text-xs whitespace-pre-wrap">{msg.text}</div>
                    </div>
                  </div>
                ))}

                {isAiLoading && (
                  <div className="flex gap-3 mr-auto max-w-[85%] animate-pulse">
                    <div className="p-2 rounded-xl text-xs bg-slate-800 text-slate-500 font-bold">AI</div>
                    <div className="p-4 rounded-2xl text-xs bg-slate-950 border border-slate-850 text-slate-400 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-bounce delay-75"></span>
                      <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-bounce delay-150"></span>
                      <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-bounce delay-300"></span>
                      Searching Indian festival & technology hubs...
                    </div>
                  </div>
                )}
              </div>

              <form onSubmit={handleAiAssistantMessage} className="p-4 bg-slate-950/60 border-t border-slate-800 flex gap-2">
                <input 
                  type="text" 
                  placeholder="Ask Utsav AI: 'Suggest festival itineraries in Gujarat' or 'Any business meetups in Delhi?'"
                  value={aiInput}
                  onChange={(e) => setAiInput(e.target.value)}
                  disabled={isAiLoading}
                  className="flex-grow bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-xs text-slate-200 focus:outline-none focus:border-indigo-500 disabled:opacity-50"
                />
                <button 
                  type="submit"
                  disabled={isAiLoading || !aiInput.trim()}
                  className="bg-indigo-600 hover:bg-indigo-500 p-3 rounded-xl transition text-white disabled:opacity-50 shadow-lg"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>

            </div>

            <div className="lg:col-span-4 space-y-6">
              
              <div className="bg-gradient-to-br from-indigo-950 via-slate-900 to-amber-950/20 border border-indigo-500/15 p-6 rounded-3xl space-y-4 shadow-xl text-left">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-amber-400 animate-pulse" />
                  <h3 className="font-extrabold text-sm text-white">Interactive Recommendations</h3>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Tailored based on your registered location <strong>{currentUser ? `${currentUser.city}, ${currentUser.state}` : "Mumbai, Maharashtra"}</strong>:
                </p>

                <div className="space-y-3 pt-2">
                  {events.slice(0, 3).map((rec, index) => (
                    <div 
                      key={index} 
                      onClick={() => {
                        setSelectedEvent(rec);
                        setActiveTab('explore');
                      }}
                      className="bg-slate-950/80 border border-slate-850 p-3.5 rounded-2xl cursor-pointer hover:border-indigo-500/40 transition flex items-center gap-3"
                    >
                      <span className="text-2xl">{index === 0 ? '🎸' : index === 1 ? '💻' : '✨'}</span>
                      <div className="flex-grow text-left">
                        <h4 className="font-bold text-xs text-slate-200 line-clamp-1">{rec.title}</h4>
                        <span className="text-[10px] text-slate-500">{rec.city}, {rec.state}</span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-500 shrink-0" />
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl text-left space-y-3">
                <h4 className="font-extrabold text-xs uppercase tracking-widest text-indigo-400">Indian Tourism Support</h4>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  Book zero-brokerage tourist transfers and lodging options with our partner state boards during the festivals.
                </p>
                <div className="bg-indigo-950/30 border border-indigo-500/10 p-3 rounded-xl text-[10px] text-indigo-200">
                  🎁 Use Code <strong>UTSAVTRAVEL</strong> for regional shuttle services.
                </div>
              </div>

            </div>

          </div>
        )}

        {/* 6. Live Streaming Arena */}
        {activeTab === 'live' && (
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-6 shadow-2xl animate-fadeIn text-left">
            
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
              <div>
                <h2 className="text-xl font-extrabold text-white flex items-center gap-2">
                  <span className="w-2.5 h-2.5 bg-rose-500 rounded-full animate-ping"></span>
                  Live Event Stage & Chat Lounge
                </h2>
                <p className="text-xs text-slate-400">Watch state cultural streams dynamically, leave comments, and communicate with other live attendees.</p>
              </div>
              <div className="text-xs bg-slate-800 px-3.5 py-1.5 rounded-xl text-amber-400 font-bold">
                📡 Active: IIT Bombay Cultural Stage Broadcast
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Streaming Video */}
              <div className="lg:col-span-8 space-y-4">
                
                <div className="relative rounded-2xl overflow-hidden aspect-video bg-black border border-slate-800 shadow-inner group">
                  <video 
                    src="https://www.w3schools.com/html/mov_bbb.mp4" 
                    controls 
                    autoPlay 
                    muted 
                    loop
                    className="w-full h-full object-cover"
                  />
                  
                  <div className="absolute top-4 right-4 bg-slate-900/80 backdrop-blur px-2.5 py-1 rounded-full text-[10px] text-emerald-400 font-bold border border-slate-700">
                    🔴 1,420 watching
                  </div>

                  {liveReactionEmoji && (
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none animate-bounce z-10">
                      <span className="text-6xl drop-shadow-2xl">{liveReactionEmoji}</span>
                    </div>
                  )}

                  {/* reactions panel */}
                  <div className="absolute bottom-4 left-4 bg-slate-900/90 backdrop-blur border border-slate-700/85 p-1.5 rounded-full flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {['❤️', '👏', '🔥', '🎉', '💡'].map(emo => (
                      <button 
                        key={emo} 
                        onClick={() => handleLiveReaction(emo)}
                        className="hover:scale-125 transition duration-150 p-1 text-sm"
                      >
                        {emo}
                      </button>
                    ))}
                  </div>

                </div>

                <div className="p-4 bg-slate-950/60 border border-slate-800 rounded-2xl flex items-center justify-between">
                  <div>
                    <h4 className="font-extrabold text-sm text-slate-200">Main Act: Classical Instrumental Fusion Concert</h4>
                    <p className="text-xs text-slate-500">Live Stage Powai Ground, IIT Bombay</p>
                  </div>
                  <button 
                    onClick={() => {
                      triggerToast("Video feed checked. HD Playback secured at 1080p.", "success");
                    }}
                    className="text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 px-3 py-1.5 rounded-lg border border-slate-700 transition"
                  >
                    Signal: Stable (1080p)
                  </button>
                </div>

              </div>

              {/* Chat Lounge */}
              <div className="lg:col-span-4 bg-slate-950 border border-slate-800 rounded-2xl flex flex-col h-[52vh] overflow-hidden">
                
                <div className="p-4 bg-slate-900 border-b border-slate-850 flex justify-between items-center">
                  <span className="font-bold text-xs text-slate-200 flex items-center gap-1.5">
                    <MessageSquare className="w-4 h-4 text-indigo-400" />
                    Lounge Chat
                  </span>
                  <span className="text-[9px] bg-indigo-500/20 text-indigo-300 px-2 rounded-full font-bold">Attendee Desk</span>
                </div>

                <div className="flex-grow p-4 overflow-y-auto space-y-3">
                  {liveChatMessages.map((msg, idx) => (
                    <div key={idx} className="text-left text-xs bg-slate-900 p-2.5 rounded-xl border border-slate-850">
                      <div className="font-bold text-indigo-300">{msg.user}</div>
                      <div className="text-slate-300 mt-0.5">{msg.text}</div>
                    </div>
                  ))}
                </div>

                <form onSubmit={sendLiveComment} className="p-3 bg-slate-900/60 border-t border-slate-850 flex gap-1.5">
                  <input 
                    type="text" 
                    placeholder="Enter chat message to communicate..."
                    value={newLiveMessage}
                    onChange={(e) => setNewLiveMessage(e.target.value)}
                    className="flex-grow bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-slate-200 focus:outline-none"
                  />
                  <button 
                    type="submit"
                    className="bg-indigo-600 hover:bg-indigo-500 p-2 rounded-lg text-white"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>

              </div>

            </div>

          </div>
        )}

        {/* 7. User Dashboard */}
        {activeTab === 'dashboard' && currentUser && (
          <div className="space-y-8 animate-fadeIn text-left">
            
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-gradient-to-tr from-indigo-500 to-amber-500 rounded-2xl flex items-center justify-center text-slate-950 font-black text-xl">
                  {currentUser.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <h2 className="text-xl font-extrabold text-white">{currentUser.name}</h2>
                  <p className="text-xs text-indigo-400 font-medium">Utsav Connect Authorized {currentUser.role}</p>
                  <p className="text-[10px] text-slate-500 mt-0.5">Email: {currentUser.email} | Mobile: {currentUser.phone} | City: {currentUser.city}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <button 
                  onClick={() => {
                    setMyBookings([]);
                    triggerToast("My bookings reset simulation complete.", "success");
                  }}
                  className="bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold px-4 py-2 rounded-xl transition border border-slate-700"
                >
                  Reset My Bookings
                </button>
                <button 
                  onClick={handleLogout}
                  className="bg-rose-950/40 hover:bg-rose-900/30 text-rose-300 text-xs font-bold px-4 py-2 rounded-xl border border-rose-500/20 transition flex items-center gap-1"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  Sign Out
                </button>
              </div>
            </div>

            {/* Dynamic visual passes with SVG QR generation */}
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <QrCode className="w-5 h-5 text-indigo-400" />
                My Dynamic Passes & E-Tickets
              </h3>

              {myBookings.filter(b => b.userEmail === currentUser.email).length === 0 ? (
                <div className="bg-slate-900 border border-slate-800 p-12 rounded-3xl text-center text-slate-500">
                  <Info className="w-10 h-10 text-slate-600 mx-auto mb-3" />
                  <p className="font-bold text-slate-300">No active bookings registered.</p>
                  <p className="text-xs text-slate-500 max-w-sm mx-auto mt-1">Visit our explore screen to book tickets or generate dynamic passes.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {myBookings.filter(b => b.userEmail === currentUser.email).map(bkg => {
                    const linkedEvt = events.find(e => e.id === bkg.eventId) || INITIAL_EVENTS[0];
                    return (
                      <div 
                        key={bkg.bookingId}
                        className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden p-6 space-y-4 shadow-lg flex flex-col md:flex-row justify-between gap-6"
                      >
                        
                        <div className="space-y-3 flex-1 text-left">
                          <div className="flex items-center gap-2">
                            <span className="bg-indigo-600 text-white text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                              Verified E-Pass
                            </span>
                            <span className="text-[10px] text-slate-500">ID: {bkg.bookingId}</span>
                          </div>

                          <h4 className="font-extrabold text-base text-slate-200 leading-tight">
                            {linkedEvt.title}
                          </h4>

                          <div className="text-xs space-y-1.5 text-slate-400">
                            <div className="flex items-center gap-1">
                              <MapPin className="w-3.5 h-3.5 text-slate-500" />
                              <span>{linkedEvt.city}, {linkedEvt.state}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Calendar className="w-3.5 h-3.5 text-slate-500" />
                              <span>{linkedEvt.date} | {bkg.ticketType}</span>
                            </div>
                            <div className="pt-2 text-indigo-300 font-bold">
                              ₹{bkg.totalAmount} (Qty {bkg.quantity})
                            </div>
                          </div>

                          {linkedEvt.isHybrid && (
                            <button 
                              onClick={() => setActiveTab('live')}
                              className="mt-2 bg-indigo-600 hover:bg-indigo-500 text-[10px] font-bold px-3 py-1.5 rounded-lg text-white transition flex items-center gap-1.5"
                            >
                              <Video className="w-3.5 h-3.5" />
                              Enter Streaming Lounge
                            </button>
                          )}
                        </div>

                        {/* Interactive dynamic visual QR container */}
                        <div className="flex flex-col items-center justify-center bg-white p-3 rounded-2xl w-32 h-32 shrink-0 border border-slate-700 self-center">
                          <svg viewBox="0 0 100 100" className="w-24 h-24 text-slate-900">
                            <rect width="100" height="100" fill="white" />
                            <rect x="5" y="5" width="20" height="20" fill="currentColor" />
                            <rect x="9" y="9" width="12" height="12" fill="white" />
                            <rect x="12" y="12" width="6" height="6" fill="currentColor" />

                            <rect x="75" y="5" width="20" height="20" fill="currentColor" />
                            <rect x="79" y="9" width="12" height="12" fill="white" />
                            <rect x="82" y="12" width="6" height="6" fill="currentColor" />

                            <rect x="5" y="75" width="20" height="20" fill="currentColor" />
                            <rect x="9" y="79" width="12" height="12" fill="white" />
                            <rect x="12" y="82" width="6" height="6" fill="currentColor" />

                            <rect x="35" y="15" width="8" height="8" fill="currentColor" />
                            <rect x="55" y="5" width="12" height="4" fill="currentColor" />
                            <rect x="45" y="25" width="4" height="15" fill="currentColor" />
                            <rect x="15" y="45" width="15" height="4" fill="currentColor" />
                            <rect x="35" y="45" width="25" height="25" fill="currentColor" />
                            <rect x="75" y="45" width="8" height="18" fill="currentColor" />
                            <rect x="45" y="75" width="18" height="8" fill="currentColor" />
                          </svg>
                          <span className="text-[8px] text-slate-800 font-bold mt-1 tracking-widest uppercase">Check-In Desk</span>
                        </div>

                      </div>
                    );
                  })}
                </div>
              )}
            </div>

          </div>
        )}

        {/* 8. Admin Control Center Workspace */}
        {activeTab === 'admin' && currentUser?.role === 'Admin' && (
          <div className="space-y-8 animate-fadeIn text-left">
            
            {/* Metric widgets */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              
              <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl text-left">
                <span className="text-xs text-slate-500 uppercase font-bold tracking-widest">Gross Registrations</span>
                <div className="text-2xl font-black text-white mt-1">21,420</div>
                <span className="text-[10px] text-emerald-400 mt-0.5">▲ 14.8% growth rate</span>
              </div>

              <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl text-left">
                <span className="text-xs text-slate-500 uppercase font-bold tracking-widest">Total Seed Events</span>
                <div className="text-2xl font-black text-white mt-1">{events.length} Live</div>
                <span className="text-[10px] text-indigo-400 mt-0.5">National Database Sync</span>
              </div>

              <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl text-left">
                <span className="text-xs text-slate-500 uppercase font-bold tracking-widest">Live Hybrid Channels</span>
                <div className="text-2xl font-black text-white mt-1">4 Active</div>
                <span className="text-[10px] text-emerald-400 mt-0.5">Streaming quality: Excellent</span>
              </div>

              <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl text-left">
                <span className="text-xs text-slate-500 uppercase font-bold tracking-widest">Simulated Revenue</span>
                <div className="text-2xl font-black text-white mt-1">₹14.25 Lakhs</div>
                <span className="text-[10px] text-slate-400 mt-0.5">Razorpay Sandbox Enabled</span>
              </div>

            </div>

            {/* Graphs and statistics */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              <div className="lg:col-span-8 bg-slate-900 border border-slate-800 p-6 rounded-3xl space-y-4">
                <h3 className="font-extrabold text-sm text-slate-200">Revenue Demand Breakdown by States (₹ Lakhs)</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={analyticsByState}>
                      <defs>
                        <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#6366f1" stopOpacity={0.8}/>
                          <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                      <XAxis dataKey="name" stroke="#64748b" style={{ fontSize: 10 }} />
                      <YAxis stroke="#64748b" style={{ fontSize: 10 }} />
                      <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b' }} />
                      <Area type="monotone" dataKey="revenue" stroke="#6366f1" fillOpacity={1} fill="url(#colorRevenue)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="lg:col-span-4 bg-slate-900 border border-slate-800 p-6 rounded-3xl flex flex-col justify-between">
                <h3 className="font-extrabold text-sm text-slate-200 mb-4">Event Category Market Share</h3>
                <div className="h-48 flex justify-center items-center">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={analyticsByCategory}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {analyticsByCategory.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b' }} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="grid grid-cols-2 gap-2 text-[10px] text-slate-400 mt-4">
                  {analyticsByCategory.map((entry, index) => (
                    <div key={index} className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }}></span>
                      <span>{entry.name} ({entry.value}%)</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Event listing control with logs (CRUD) */}
            <div className="space-y-4">
              <h3 className="font-extrabold text-sm text-slate-200">National Event Logs (Database & CRUD Controls)</h3>
              
              <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-lg">
                <div className="p-4 bg-slate-850 border-b border-slate-800 font-extrabold text-xs text-slate-400 grid grid-cols-12 gap-2 uppercase tracking-wider">
                  <span className="col-span-4">Event title</span>
                  <span className="col-span-2">Category</span>
                  <span className="col-span-2">Location</span>
                  <span className="col-span-2">Pricing</span>
                  <span className="col-span-2 text-right">Actions</span>
                </div>
                
                <div className="divide-y divide-slate-800">
                  {events.map(evt => (
                    <div key={evt.id} className="p-4 grid grid-cols-12 gap-2 items-center text-xs text-slate-300">
                      <span className="col-span-4 font-bold text-slate-100">{evt.title}</span>
                      <span className="col-span-2 text-indigo-400">{evt.category}</span>
                      <span className="col-span-2">{evt.city}, {evt.state}</span>
                      <span className="col-span-2 font-bold text-amber-500">₹{evt.price}</span>
                      <div className="col-span-2 text-right flex justify-end gap-2">
                        <button 
                          onClick={() => {
                            setSelectedEvent(evt);
                            setActiveTab('explore');
                          }}
                          className="bg-slate-800 hover:bg-slate-700 p-1.5 rounded text-slate-300"
                        >
                          <Info className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => handleDeleteEvent(evt.id)}
                          className="bg-rose-950/50 hover:bg-rose-900/40 p-1.5 rounded text-rose-300"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>
        )}

      </main>

      {/* Dynamic Create Event Popup Form Modal (Sponsors Settings Included) */}
      {createEventModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden animate-fadeIn">
            
            <div className="p-6 bg-slate-800/40 border-b border-slate-800 flex justify-between items-center">
              <div className="text-left">
                <h2 className="font-extrabold text-lg text-white">Create New National Event Listing</h2>
                <p className="text-xs text-slate-400">Host, define tickets, dynamic sponsor tiers, and hybrid parameters.</p>
              </div>
              <button 
                onClick={() => setCreateEventModalOpen(false)}
                className="p-1.5 bg-slate-800 hover:bg-slate-700 rounded-full transition text-slate-300"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateEvent} className="p-6 space-y-4 text-left max-h-[80vh] overflow-y-auto">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                <div>
                  <label className="block text-xs font-bold text-slate-400 mb-1">Event Title *</label>
                  <input 
                    type="text" 
                    required 
                    placeholder="e.g. Pune Jazz Festival"
                    value={newEvent.title}
                    onChange={(e) => setNewEvent(prev => ({...prev, title: e.target.value}))}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-400 mb-1">Category</label>
                  <select 
                    value={newEvent.category}
                    onChange={(e) => setNewEvent(prev => ({...prev, category: e.target.value}))}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none"
                  >
                    {CATEGORIES.slice(1).map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-400 mb-1">Select State *</label>
                  <select 
                    value={newEvent.state}
                    onChange={(e) => setNewEvent(prev => ({...prev, state: e.target.value, city: INDIAN_LOCATIONS.find(l => l.state === e.target.value)?.cities[0] || ''}))}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none"
                  >
                    {INDIAN_LOCATIONS.map(loc => (
                      <option key={loc.state} value={loc.state}>{loc.state}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-400 mb-1">Select City *</label>
                  <select 
                    value={newEvent.city}
                    onChange={(e) => setNewEvent(prev => ({...prev, city: e.target.value}))}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none"
                  >
                    {(INDIAN_LOCATIONS.find(l => l.state === newEvent.state)?.cities || []).map(city => (
                      <option key={city} value={city}>{city}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-400 mb-1">Venue Address *</label>
                  <input 
                    type="text" 
                    required 
                    placeholder="e.g. Koregaon Park Arena"
                    value={newEvent.venue}
                    onChange={(e) => setNewEvent(prev => ({...prev, venue: e.target.value}))}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-400 mb-1">Date *</label>
                  <input 
                    type="date" 
                    required 
                    value={newEvent.date}
                    onChange={(e) => setNewEvent(prev => ({...prev, date: e.target.value}))}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-400 mb-1">Schedule & Time *</label>
                  <input 
                    type="text" 
                    required 
                    placeholder="e.g. 06:00 PM - Midnight"
                    value={newEvent.time}
                    onChange={(e) => setNewEvent(prev => ({...prev, time: e.target.value}))}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-400 mb-1">Standard Ticket Price (₹) *</label>
                  <input 
                    type="number" 
                    required 
                    value={newEvent.price}
                    onChange={(e) => setNewEvent(prev => ({...prev, price: e.target.value}))}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-400 mb-1">Banner Image URL</label>
                  <input 
                    type="text" 
                    placeholder="https://images.unsplash.com/..."
                    value={newEvent.image}
                    onChange={(e) => setNewEvent(prev => ({...prev, image: e.target.value}))}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-400 mb-1">Key Speakers / Artists (Comma separated)</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Zakir Hussain, Shankar Mahadevan"
                    value={newEvent.speakers}
                    onChange={(e) => setNewEvent(prev => ({...prev, speakers: e.target.value}))}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none"
                  />
                </div>

              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 mb-1">Event Description *</label>
                <textarea 
                  required 
                  rows="3"
                  placeholder="Provide comprehensive details regarding schedule, performance timelines, and requirements..."
                  value={newEvent.description}
                  onChange={(e) => setNewEvent(prev => ({...prev, description: e.target.value}))}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
                ></textarea>
              </div>

              {/* Dynamic Sponsor Config Module */}
              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-850 space-y-3">
                <div className="flex items-center gap-1.5 text-xs text-indigo-400 font-extrabold uppercase tracking-wider">
                  <Star className="w-4 h-4 text-amber-400 animate-pulse" />
                  Sponsor Showcase Management
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <input 
                    type="text" 
                    placeholder="Sponsor Name"
                    value={sponsorNameInput}
                    onChange={(e) => setSponsorNameInput(e.target.value)}
                    className="bg-slate-900 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-slate-200 focus:outline-none"
                  />
                  <select 
                    value={sponsorTierInput}
                    onChange={(e) => setSponsorTierInput(e.target.value)}
                    className="bg-slate-900 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-slate-200 focus:outline-none"
                  >
                    <option value="Title">Title Sponsor</option>
                    <option value="Gold">Gold Partner</option>
                    <option value="Silver">Silver Associate</option>
                    <option value="Associate">Official Partner</option>
                  </select>
                  <div className="flex gap-2">
                    <select 
                      value={sponsorEmojiInput}
                      onChange={(e) => setSponsorEmojiInput(e.target.value)}
                      className="bg-slate-900 border border-slate-800 rounded-xl px-2 py-1.5 text-xs text-slate-200 focus:outline-none"
                    >
                      <option value="🌟">🌟 Star</option>
                      <option value="🚗">🚗 Auto</option>
                      <option value="💻">💻 Tech</option>
                      <option value="🏦">🏦 Finance</option>
                      <option value="🌴">🌴 Tourism</option>
                      <option value="🥛">🥛 Food</option>
                    </select>
                    <button 
                      type="button"
                      onClick={addSponsorToTempList}
                      className="bg-indigo-600 hover:bg-indigo-500 text-xs text-white font-bold px-3 py-1.5 rounded-xl flex-grow transition"
                    >
                      Add Sponsor
                    </button>
                  </div>
                </div>

                {sponsorsList.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {sponsorsList.map((s, idx) => (
                      <span key={idx} className="bg-slate-900 border border-slate-800 px-2.5 py-1 rounded-lg text-[10px] text-slate-300 flex items-center gap-1 font-semibold">
                        <span>{s.logo}</span>
                        <span>{s.name} ({s.tier})</span>
                        <X 
                          className="w-3 h-3 text-rose-500 cursor-pointer ml-1" 
                          onClick={() => setSponsorsList(prev => prev.filter((_, i) => i !== idx))} 
                        />
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Hybrid checkbox */}
              <div className="flex items-center gap-2.5 p-3 bg-slate-950 rounded-xl border border-slate-800">
                <input 
                  type="checkbox" 
                  id="modalHybridCheck"
                  checked={newEvent.isHybrid}
                  onChange={(e) => setNewEvent(prev => ({...prev, isHybrid: e.target.checked}))}
                  className="rounded border-slate-700 bg-slate-950 text-indigo-600 focus:ring-0 focus:ring-offset-0"
                />
                <label htmlFor="modalHybridCheck" className="text-xs text-slate-300 font-bold cursor-pointer select-none">
                  Enable hybrid channel livestream setup
                </label>
              </div>

              <div className="pt-4 border-t border-slate-800 flex justify-end gap-2">
                <button 
                  type="button"
                  onClick={() => setCreateEventModalOpen(false)}
                  className="bg-slate-800 hover:bg-slate-700 px-4 py-2 rounded-xl text-xs font-bold text-slate-300"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white px-5 py-2 rounded-xl text-xs font-bold transition"
                >
                  Publish Event
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

      {/* Dynamic Authentication Gate (Login & Register Modal) */}
      {authModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 w-full max-w-md rounded-3xl shadow-2xl overflow-hidden animate-fadeIn">
            
            <div className="p-6 bg-slate-800/40 border-b border-slate-800 flex justify-between items-center">
              <div className="text-left">
                <h2 className="font-extrabold text-lg text-white">Security Gateway Portal</h2>
                <p className="text-xs text-slate-400">Secure entry system for Attendees and Organizers.</p>
              </div>
              <button 
                onClick={() => setAuthModalOpen(false)}
                className="p-1.5 bg-slate-800 hover:bg-slate-700 rounded-full transition text-slate-300"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Selector tabs */}
            <div className="flex border-b border-slate-800">
              <button 
                onClick={() => setAuthTab('login')}
                className={`flex-1 py-3 text-xs font-extrabold transition-all border-b-2 ${
                  authTab === 'login' ? 'border-indigo-500 text-white bg-slate-950/20' : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                Sign In
              </button>
              <button 
                onClick={() => setAuthTab('register')}
                className={`flex-1 py-3 text-xs font-extrabold transition-all border-b-2 ${
                  authTab === 'register' ? 'border-indigo-500 text-white bg-slate-950/20' : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                Register Account
              </button>
            </div>

            {/* Credentials Forms */}
            <div className="p-6">
              {authTab === 'login' ? (
                <form onSubmit={handleLogin} className="space-y-4 text-left">
                  
                  <div>
                    <label className="block text-xs font-bold text-slate-400 mb-1">Email Address</label>
                    <div className="relative flex items-center">
                      <Mail className="w-4 h-4 text-slate-500 absolute left-3" />
                      <input 
                        type="email" 
                        required 
                        placeholder="attendee@utsav.in or organizer@utsav.in"
                        value={authEmail}
                        onChange={(e) => setAuthEmail(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-850 rounded-xl py-2 pl-10 pr-3 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-400 mb-1">Password</label>
                    <div className="relative flex items-center">
                      <Lock className="w-4 h-4 text-slate-500 absolute left-3" />
                      <input 
                        type="password" 
                        required 
                        placeholder="password123"
                        value={authPassword}
                        onChange={(e) => setAuthPassword(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-850 rounded-xl py-2 pl-10 pr-3 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
                      />
                    </div>
                  </div>

                  <button 
                    type="submit"
                    className="w-full bg-indigo-600 hover:bg-indigo-500 text-xs font-extrabold py-3 rounded-xl text-white transition shadow-lg mt-2"
                  >
                    Authenticate Secure Entry
                  </button>

                  <div className="bg-slate-950/50 p-3 rounded-xl border border-slate-850 text-[10px] text-slate-400 leading-relaxed">
                    <strong>💡 Demo Logins:</strong>
                    <ul className="list-disc list-inside mt-1 space-y-1">
                      <li>Attendee: <code className="text-indigo-300">attendee@utsav.in</code> / <code className="text-indigo-300">password123</code></li>
                      <li>Organizer: <code className="text-indigo-300">organizer@utsav.in</code> / <code className="text-indigo-300">password123</code></li>
                      <li>SuperAdmin: <code className="text-indigo-300">admin@utsav.in</code> / <code className="text-indigo-300">password123</code></li>
                    </ul>
                  </div>

                </form>
              ) : (
                <form onSubmit={handleRegister} className="space-y-3.5 text-left max-h-[60vh] overflow-y-auto pr-1">
                  
                  <div>
                    <label className="block text-xs font-bold text-slate-400 mb-1">Select Role</label>
                    <div className="grid grid-cols-2 gap-2">
                      <button 
                        type="button"
                        onClick={() => setAuthRole('Attendee')}
                        className={`p-2.5 rounded-xl border text-xs font-bold transition text-center ${
                          authRole === 'Attendee' 
                            ? 'bg-indigo-600/15 border-indigo-500 text-indigo-300' 
                            : 'bg-slate-950 border-slate-850 text-slate-400'
                        }`}
                      >
                        Attendee
                      </button>
                      <button 
                        type="button"
                        onClick={() => setAuthRole('Organizer')}
                        className={`p-2.5 rounded-xl border text-xs font-bold transition text-center ${
                          authRole === 'Organizer' 
                            ? 'bg-indigo-600/15 border-indigo-500 text-indigo-300' 
                            : 'bg-slate-950 border-slate-850 text-slate-400'
                        }`}
                      >
                        Organizer
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-400 mb-1">Full Name</label>
                    <div className="relative flex items-center">
                      <User className="w-4 h-4 text-slate-500 absolute left-3" />
                      <input 
                        type="text" 
                        required 
                        placeholder="e.g. Priya Sharma"
                        value={authName}
                        onChange={(e) => setAuthName(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-850 rounded-xl py-2 pl-10 pr-3 text-xs text-slate-200 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-400 mb-1">Email Address</label>
                    <div className="relative flex items-center">
                      <Mail className="w-4 h-4 text-slate-500 absolute left-3" />
                      <input 
                        type="email" 
                        required 
                        placeholder="e.g. priya@utsav.in"
                        value={authEmail}
                        onChange={(e) => setAuthEmail(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-850 rounded-xl py-2 pl-10 pr-3 text-xs text-slate-200 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-400 mb-1">Phone Number</label>
                    <div className="relative flex items-center">
                      <Phone className="w-4 h-4 text-slate-500 absolute left-3" />
                      <input 
                        type="text" 
                        required 
                        placeholder="e.g. +91 98765 43210"
                        value={authPhone}
                        onChange={(e) => setAuthPhone(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-850 rounded-xl py-2 pl-10 pr-3 text-xs text-slate-200 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-400 mb-1">Create Password</label>
                    <div className="relative flex items-center">
                      <Lock className="w-4 h-4 text-slate-500 absolute left-3" />
                      <input 
                        type="password" 
                        required 
                        placeholder="Min 6 characters"
                        value={authPassword}
                        onChange={(e) => setAuthPassword(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-850 rounded-xl py-2 pl-10 pr-3 text-xs text-slate-200 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[10px] text-slate-400 mb-0.5">State</label>
                      <select 
                        value={authState}
                        onChange={(e) => setAuthState(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-850 rounded-xl p-1.5 text-xs text-slate-200"
                      >
                        {INDIAN_LOCATIONS.map(loc => (
                          <option key={loc.state} value={loc.state}>{loc.state}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-[10px] text-slate-400 mb-0.5">City</label>
                      <select 
                        value={authCity}
                        onChange={(e) => setAuthCity(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-850 rounded-xl p-1.5 text-xs text-slate-200"
                      >
                        {(INDIAN_LOCATIONS.find(l => l.state === authState)?.cities || []).map(city => (
                          <option key={city} value={city}>{city}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <button 
                    type="submit"
                    className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-50 hover:to-teal-500 text-white text-xs font-extrabold py-3 rounded-xl transition shadow-lg mt-2"
                  >
                    Confirm Sign Up & Login
                  </button>

                </form>
              )}
            </div>

          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-slate-950 border-t border-slate-900 py-8 px-4 text-center text-slate-500 mt-12">
        <div className="max-w-7xl mx-auto space-y-3">
          <p className="text-xs font-semibold tracking-wider text-indigo-400/80 uppercase">✨ India's Trusted Event Management Hub ✨</p>
          <p className="text-[11px] max-w-lg mx-auto leading-relaxed">
            All transaction systems, SMS dispatch gates, and communication structures are simulated using standard platform frameworks. AI responses are generated via semantic mapping models.
          </p>
          <div className="pt-2 text-[10px] text-slate-600">
            &copy; 2026 Utsav Connect. Engineered for communities across all Indian States & Union Territories.
          </div>
        </div>
      </footer>

    </div>
  );
}