const { useState, useEffect, useMemo, useRef } = React;

// ==========================================
// FALLBACK DATA (To ensure 100% functionality when opened via file:// CORS-blocked browsers)
// ==========================================
const fallbackData = {
  "translations": {
    "en": {
      "brandName": "VeeduFind",
      "brandSlogan": "Smart Rental Homes in Tamil Nadu",
      "navSearch": "Search Properties",
      "navDashboard": "My Dashboard",
      "navSaved": "Saved Favorites",
      "navAddProperty": "Add Property",
      "langToggle": "தமிழ்",
      "roleTenant": "Tenant",
      "roleOwner": "Owner",
      "roleAdmin": "Admin",
      "searchPlaceholder": "Search by area, district, near college or IT park...",
      "filterDistrict": "District",
      "filterBudget": "Budget (Max Rent)",
      "filterBHK": "BHK Size",
      "filterFurnished": "Furnishing Status",
      "filterTenantType": "Tenant Type",
      "allDistricts": "All Districts",
      "anyBudget": "Any Rent",
      "anyBHK": "Any BHK",
      "anyFurnished": "Any Furnished",
      "anyTenant": "Any Tenants",
      "family": "Family",
      "bachelor": "Bachelor",
      "furnished": "Fully Furnished",
      "semiFurnished": "Semi-Furnished",
      "unfurnished": "Unfurnished",
      "collegeMode": "College Employee Mode",
      "itMode": "IT Employee Mode",
      "ladiesHostel": "Ladies Hostels & PGs Only",
      "pgAvailable": "PG / Guest House",
      "nearCollege": "Within 2km from Colleges",
      "nearIT": "Within 2km from IT Parks",
      "rentSuggestTitle": "💡 AI Rent Suggestion Engine",
      "rentSuggestText": "Based on local real-estate trends: ",
      "vacancyMapTitle": "🗺️ Tamil Nadu Vacancy Heatmap",
      "vacancyMapDesc": "Interactive regional supply metrics. Click a district to instantly apply filters.",
      "lowVacancy": "Low Vacancy (High Demand)",
      "highVacancy": "High Vacancy (Good Availability)",
      "avgRent": "Average Rent",
      "activeHouses": "Available Houses",
      "whatsappConnect": "WhatsApp Direct",
      "tnebVerified": "TNEB Verified Owner",
      "bookRequest": "Send Booking Request",
      "addedFavorites": "Saved to Favorites",
      "saveFavorite": "Add to Favorites",
      "viewDetails": "View Details",
      "ebVerifyTitle": "OCR EB Bill Verification",
      "ebVerifySubtitle": "Upload your Tamil Nadu Electricity Board (TNEB) Bill to instantly verify property ownership and bypass review queues.",
      "ebSample": "Try Simulator Sample Bill",
      "ebScanSuccess": "OCR Verification Successful! Matching Owner and Location Confirmed.",
      "ebScanError": "OCR Verification Failed. Please ensure the bill matches the listing details.",
      "antiSpamAlert": "⚠️ Fraud Alert: This phone number has been flagged for spam activity.",
      "duplicateImageAlert": "⚠️ System Warning: This image is already used in an existing listing. Duplicate uploads are audited.",
      "calculatorTitle": "🧮 EMI vs Rent Financial Calculator",
      "calculatorSub": "Analyze the trade-offs of renting a property vs buying a similar home in Tamil Nadu.",
      "monthlyRent": "Monthly Rent",
      "purchasePrice": "Estimated Purchase Price",
      "downPayment": "Down Payment",
      "interestRate": "Home Loan Interest Rate",
      "loanTenure": "Loan Tenure (Years)",
      "emiResult": "Monthly Home Loan EMI",
      "rentResult": "Monthly Rent Payment",
      "calculatorAdviceBuy": "Buying might build equity, but your EMI is significantly higher than rent. Renting currently saves you cash!",
      "calculatorAdviceRent": "Your renting costs are comparable to EMI. Buying this house might be a viable long-term investment!",
      "interestedUsers": "Interested Users",
      "bookingStatusPending": "Pending Verification",
      "bookingStatusApproved": "Request Approved",
      "bookingStatusRejected": "Request Declined",
      "chatbotGreeting": "Vanakka-m! I am VeeduBot. Ask me anything like: '₹8000-ku Madurai la 1BHK venum' or 'Near PSG Tech Coimbatore ladies PG'!",
      "chatbotInputPlaceholder": "Ask VeeduBot (Tamil + English)...",
      "recommendationsTitle": "✨ Recommended For You",
      "recommendationsDesc": "Based on your search history and preferences in ",
      "statsTotalListings": "Total Properties",
      "statsActiveBookings": "Active Bookings",
      "statsVerifiedOwners": "Verified Owners",
      "statsSystemHealth": "System Fraud Audit",
      "adminRemoveFake": "Remove Fake Listing",
      "adminVerifyOwner": "Verify Owner ID",
      "adminReports": "Flagged Spam Reports",
      "ownerProperties": "My Listed Properties",
      "vacant": "Vacant",
      "occupied": "Occupied",
      "addPropertyBtn": "Publish Listing",
      "antiSpamCheck": "Anti-Spam Check: Pass"
    },
    "ta": {
      "brandName": "வீடுஃபைண்ட்",
      "brandSlogan": "தமிழ்நாட்டில் ஸ்மார்ட் வாடகை வீடுகள்",
      "navSearch": "வீடுகளைத் தேடு",
      "navDashboard": "எனது கணக்கு",
      "navSaved": "விருப்பங்கள்",
      "navAddProperty": "சொத்து சேர்க்க",
      "langToggle": "English",
      "roleTenant": "வாடகைதாரர்",
      "roleOwner": "உரிமையாளர்",
      "roleAdmin": "அட்மின்",
      "searchPlaceholder": "பகுதி, மாவட்டம், கல்லூரி அல்லது ஐடி பார்க் அருகில் தேடுக...",
      "filterDistrict": "மாவட்டம்",
      "filterBudget": "வாடகை வரம்பு (அதிகபட்சம்)",
      "filterBHK": "படுக்கையறை (BHK)",
      "filterFurnished": "அமைப்புகள் (Furnished)",
      "filterTenantType": "வாடகைதாரர் வகை",
      "allDistricts": "அனைத்து மாவட்டங்கள்",
      "anyBudget": "எல்லா வாடகையும்",
      "anyBHK": "எல்லா BHK",
      "anyFurnished": "எல்லா அமைப்புகளும்",
      "anyTenant": "அனைத்து நபர்களும்",
      "family": "குடும்பம்",
      "bachelor": "பேச்சுலர் (Bachelors)",
      "furnished": "முழுமையாக அமைக்கப்பட்டவை",
      "semiFurnished": "பாதி அமைக்கப்பட்டவை",
      "unfurnished": "அமைக்கப்படாதவை",
      "collegeMode": "கல்லூரி ஊழியர் பயன்முறை",
      "itMode": "ஐடி ஊழியர் பயன்முறை",
      "ladiesHostel": "மகளிர் விடுதி & PG மட்டும்",
      "pgAvailable": "PG / விடுதி வசதி",
      "nearCollege": "கல்லூரியிலிருந்து 2 கி.மீக்குள்",
      "nearIT": "ஐடி பார்க்கிலிருந்து 2 கி.மீக்குள்",
      "rentSuggestTitle": "💡 AI வாடகை ஆலோசனை இன்ஜின்",
      "rentSuggestText": "உள்ளூர் ரியல் எஸ்டேட் நிலவரப்படி: ",
      "vacancyMapTitle": "🗺️ தமிழ்நாடு காலியிட வெப்ப வரைபடம் (Heatmap)",
      "vacancyMapDesc": "வட்டார வீடுகள் கிடைக்கும் விவரம். வடிகட்டியைப் பயன்படுத்த மாவட்டத்தை கிளிக் செய்க.",
      "lowVacancy": "குறைந்த காலியிடங்கள் (அதிக தேவை)",
      "highVacancy": "அதிக காலியிடங்கள் (எளிதில் கிடைக்கும்)",
      "avgRent": "சராசரி வாடகை",
      "activeHouses": "கிடைக்கும் வீடுகள்",
      "whatsappConnect": "வாட்ஸ்அப் தொடர்பு",
      "tnebVerified": "TNEB சான்றளிக்கப்பட்ட உரிமையாளர்",
      "bookRequest": "முன்பதிவு கோரிக்கை அனுப்பு",
      "addedFavorites": "விருப்பங்களில் சேர்க்கப்பட்டது",
      "saveFavorite": "விருப்பங்களில் சேர்",
      "viewDetails": "விவரங்களைக் காண்க",
      "ebVerifyTitle": "OCR மின்சார பில் சரிபார்ப்பு",
      "ebVerifySubtitle": "உங்கள் தமிழ்நாடு மின்சார வாரிய (TNEB) பில்லைப் பதிவேற்றி, சொத்து உரிமையை உடனடியாகச் சரிபார்த்து முன்னுரிமை பெறுங்கள்.",
      "ebSample": "மாதிரி பில் மூலம் சோதிக்கவும்",
      "ebScanSuccess": "OCR சரிபார்ப்பு வெற்றி பெற்றது! உரிமையாளர் மற்றும் இருப்பிடம் உறுதி செய்யப்பட்டது.",
      "ebScanError": "OCR சரிபார்ப்பு தோல்வி. விவரங்கள் சொத்துப் பட்டியலுடன் ஒத்துப்போகவில்லை.",
      "antiSpamAlert": "⚠️ மோசடி எச்சரிக்கை: இந்த மொபைல் எண் ஸ்பேம் என கண்டறியப்பட்டுள்ளது.",
      "duplicateImageAlert": "⚠️ கணினி எச்சரிக்கை: இந்த படம் ஏற்கனவே மற்றொரு விளம்பரத்தில் பயன்படுத்தப்பட்டுள்ளது.",
      "calculatorTitle": "🧮 EMI vs வாடகை ஒப்பீட்டு கால்குலேட்டர்",
      "calculatorSub": "தமிழ்நாட்டில் வீடு வாங்குவதற்கும் வாடகைக்கு எடுப்பதற்குமான நிதி ஒப்பீடு.",
      "monthlyRent": "மாதாந்திர வாடகை",
      "purchasePrice": "வீட்டின் தோராய விலை",
      "downPayment": "முன்பணம் (Down Payment)",
      "interestRate": "வட்டி விகிதம் (Home Loan)",
      "loanTenure": "கடன் காலம் (ஆண்டுகள்)",
      "emiResult": "மாதாந்திர வீட்டு கடன் EMI",
      "rentResult": "மாதாந்திர வாடகை",
      "calculatorAdviceBuy": "வீடு வாங்குவது சொத்து சேர்க்கும், ஆனால் உங்கள் EMI வாடகையை விட மிக அதிகம். வாடகைக்கு எடுப்பதே இப்போது பணத்தை சேமிக்கும்!",
      "calculatorAdviceRent": "உங்கள் வாடகைத் தொகை EMI-க்கு நிகராக உள்ளது. இந்த வீட்டை வாங்குவது நீண்ட காலத்திற்கு நல்ல முதலீடாக இருக்கும்!",
      "interestedUsers": "ஆர்வமுள்ள பயனர்கள்",
      "bookingStatusPending": "சரிபார்ப்பில் உள்ளது",
      "bookingStatusApproved": "கோரிக்கை ஏற்கப்பட்டது",
      "bookingStatusRejected": "கோரிக்கை நிராகரிக்கப்பட்டது",
      "chatbotGreeting": "வணக்கம்! நான் வீடுபோட் (VeeduBot). '₹8000-ku Madurai la 1BHK venum' அல்லது 'Coimbatore PG near PSG Tech' என்று என்னிடம் கேட்கலாம்!",
      "chatbotInputPlaceholder": "வீடுபோட்டிடம் கேளுங்கள் (தமிழ் + ஆங்கிலம்)...",
      "recommendationsTitle": "✨ உங்களுக்கான பரிந்துரைகள்",
      "recommendationsDesc": "உங்கள் தேடல் வரலாறு மற்றும் விருப்பத்தின் அடிப்படையில்: ",
      "statsTotalListings": "மொத்த சொத்துக்கள்",
      "statsActiveBookings": "செயலில் உள்ள முன்பதிவுகள்",
      "statsVerifiedOwners": "சான்றளிக்கப்பட்ட உரிமையாளர்கள்",
      "statsSystemHealth": "மோசடி தணிக்கை",
      "adminRemoveFake": "போலி பதிவை நீக்கு",
      "adminVerifyOwner": "உரிமையாளரை சரிபார்",
      "adminReports": "புகார் செய்யப்பட்ட பதிவுகள்",
      "ownerProperties": "எனது சொத்துக்கள்",
      "vacant": "காலியாக உள்ளது",
      "occupied": "குடிபுகுந்துள்ளனர்",
      "addPropertyBtn": "விளம்பரத்தை வெளியிடு",
      "antiSpamCheck": "ஸ்பேம் சோதனை: தேர்ச்சி"
    }
  },
  "properties": [
    {
      "id": 1,
      "title": "Cozy 1BHK in Velachery Near Tidel Park",
      "titleTa": "வேளச்சேரியில் எழிலார்ந்த 1BHK - ஐடி பார்க் அருகில்",
      "district": "Chennai",
      "area": "Velachery",
      "rent": 11500,
      "deposit": 40000,
      "bhk": "1BHK",
      "type": "Bachelor",
      "furnished": "Semi-Furnished",
      "image": "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=800&q=80",
      "ownerId": "owner_karthik",
      "ownerName": "Karthik Raja",
      "ownerPhone": "9840123456",
      "status": "Vacant",
      "verified": true,
      "nearIT": true,
      "nearCollege": true,
      "isPG": false,
      "amenities": ["AC", "Covered Parking", "Lift", "Metro Water"],
      "collegeDistance": "1.8 km to IIT Madras",
      "itDistance": "1.2 km to Tidel Park"
    },
    {
      "id": 2,
      "title": "Premium 2BHK Home Near PSG Tech",
      "titleTa": "பி.எஸ்.ஜி டெக் அருகில் சொகுசு 2BHK இல்லம்",
      "district": "Coimbatore",
      "area": "Peelamedu",
      "rent": 14500,
      "deposit": 60000,
      "bhk": "2BHK",
      "type": "Family",
      "furnished": "Fully Furnished",
      "image": "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
      "ownerId": "owner_meera",
      "ownerName": "Meera Krishnan",
      "ownerPhone": "9443298765",
      "status": "Vacant",
      "verified": true,
      "nearIT": false,
      "nearCollege": true,
      "isPG": false,
      "amenities": ["Modular Kitchen", "Balcony", "RO Water", "CCTV"],
      "collegeDistance": "0.4 km to PSG College of Technology",
      "itDistance": "5.5 km to TIDEL Park Coimbatore"
    },
    {
      "id": 3,
      "title": "Bachelors Single Room / PG - Saravanampatti IT Corridor",
      "titleTa": "சரவணம்பட்டி ஐடி காரிடார் பேச்சுலர் அறை / PG",
      "district": "Coimbatore",
      "area": "Saravanampatti",
      "rent": 6500,
      "deposit": 15000,
      "bhk": "1BHK",
      "type": "Bachelor",
      "furnished": "Semi-Furnished",
      "image": "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80",
      "ownerId": "owner_suresh",
      "ownerName": "Suresh Kumar",
      "ownerPhone": "8870123456",
      "status": "Vacant",
      "verified": false,
      "nearIT": true,
      "nearCollege": false,
      "isPG": true,
      "gender": "Co-Ed",
      "amenities": ["WiFi", "Geyser", "Housekeeping", "Power Backup"],
      "collegeDistance": "3.2 km to KCT",
      "itDistance": "0.8 km to CHIL SEZ IT Park"
    },
    {
      "id": 4,
      "title": "Spacious 2BHK Near Anna Nagar MMH",
      "titleTa": "அண்ணா நகர் மருத்துவக் கல்லூரி அருகில் 2BHK",
      "district": "Madurai",
      "area": "Anna Nagar",
      "rent": 9800,
      "deposit": 30000,
      "bhk": "2BHK",
      "type": "Family",
      "furnished": "Unfurnished",
      "image": "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80",
      "ownerId": "owner_revathi",
      "ownerName": "Revathi Amma",
      "ownerPhone": "9789012345",
      "status": "Vacant",
      "verified": true,
      "nearIT": false,
      "nearCollege": true,
      "isPG": false,
      "amenities": ["24/7 Water", "Balcony", "Quiet Street"],
      "collegeDistance": "1.0 km to Madurai Medical College",
      "itDistance": "8.0 km to Elcot IT Park"
    },
    {
      "id": 5,
      "title": "Ladies PG Hostel - Kumbakonam Hub",
      "titleTa": "கும்பகோணம் மகளிர் தங்கும் விடுதி / PG",
      "district": "Kumbakonam",
      "area": "Kumbakonam Hub",
      "rent": 5200,
      "deposit": 10000,
      "bhk": "1BHK",
      "type": "Bachelor",
      "furnished": "Fully Furnished",
      "image": "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80",
      "ownerId": "owner_anand",
      "ownerName": "Anand Selvam",
      "ownerPhone": "9123456789",
      "status": "Vacant",
      "verified": false,
      "nearIT": false,
      "nearCollege": true,
      "isPG": true,
      "gender": "Ladies",
      "amenities": ["Bunk Beds", "Security Guard", "Mess Food Included", "Washing Machine"],
      "collegeDistance": "Sastra University Kumbakonam",
      "itDistance": "Kumbakonam Software Center"
    },
    {
      "id": 6,
      "title": "Luxury 2BHK Flat - OMR Sholinganallur",
      "titleTa": "OMR சோழிங்கநல்லூரில் சொகுசு 2BHK அபார்ட்மெண்ட்",
      "district": "Chennai",
      "area": "Sholinganallur",
      "rent": 24000,
      "deposit": 100000,
      "bhk": "2BHK",
      "type": "Family",
      "furnished": "Fully Furnished",
      "image": "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80",
      "ownerId": "owner_karthik",
      "ownerName": "Karthik Raja",
      "ownerPhone": "9840123456",
      "status": "Occupied",
      "verified": true,
      "nearIT": true,
      "nearCollege": false,
      "isPG": false,
      "amenities": ["Swimming Pool", "Gym Access", "Clubhouse", "Gas Pipeline"],
      "collegeDistance": "4.5 km to Satyabama University",
      "itDistance": "0.5 km to ELCOT IT Park OMR"
    }
  ],
  "districts": {
    "Chennai": { "vacancy": 4, "count": 25, "avgRent": "₹18,000–28,000", "color": "text-rose-500", "bg": "bg-rose-500/10", "border": "border-rose-500/30", "badge": "Low Vacancy / அதிக தேவை" },
    "Coimbatore": { "vacancy": 18, "count": 42, "avgRent": "₹10,000–16,000", "color": "text-emerald-400", "bg": "bg-emerald-500/10", "border": "border-emerald-500/30", "badge": "High Vacancy / எளிதில் கிடைக்கும்" },
    "Madurai": { "vacancy": 12, "count": 18, "avgRent": "₹7,000–12,000", "color": "text-amber-400", "bg": "bg-amber-500/10", "border": "border-amber-500/30", "badge": "Moderate Supply" },
    "Kumbakonam": { "vacancy": 9, "count": 15, "avgRent": "₹5,000–9,500", "color": "text-amber-400", "bg": "bg-amber-500/10", "border": "border-amber-500/30", "badge": "Moderate Supply" }
  },
  "bookings": [
    { "id": 101, "propertyId": 6, "propertyTitle": "Luxury 2BHK Flat - OMR Sholinganallur", "tenantName": "Selvam Kumar", "tenantPhone": "9876543210", "status": "Pending", "rent": 24000, "date": "2026-05-20" },
    { "id": 102, "propertyId": 1, "propertyTitle": "Cozy 1BHK in Velachery Near Tidel Park", "tenantName": "Gopal Ram", "tenantPhone": "9999912345", "status": "Approved", "rent": 11500, "date": "2026-05-18" }
  ]
};

// ==========================================
// MAIN REACT APP COMPONENT
// ==========================================
function App() {
  // Localization states
  const [translations, setTranslations] = useState(null);
  const [properties, setProperties] = useState([]);
  const [districtData, setDistrictData] = useState({});
  const [bookings, setBookings] = useState([]);
  
  // Loading & CORS status flags
  const [dataLoaded, setDataLoaded] = useState(false);
  const [isLocalFallback, setIsLocalFallback] = useState(false);

  // App core states
  const [lang, setLang] = useState("en"); // "en" or "ta"
  const [role, setRole] = useState("tenant"); // "tenant", "owner", "admin"
  const [page, setPage] = useState("home"); // "home", "dashboard", "saved", "add", "admin-login", "admin"
  const [searchQuery, setSearchQuery] = useState("");
  
  // Advanced filters
  const [selectedDistrict, setSelectedDistrict] = useState("");
  const [maxBudget, setMaxBudget] = useState("");
  const [selectedBHK, setSelectedBHK] = useState("");
  const [selectedFurnishing, setSelectedFurnishing] = useState("");
  const [selectedTenantType, setSelectedTenantType] = useState("");
  const [collegeMode, setCollegeMode] = useState(false);
  const [itMode, setItMode] = useState(false);
  const [ladiesHostelOnly, setLadiesHostelOnly] = useState(false);

  // User details persisted
  const [favorites, setFavorites] = useState(() => {
    const stored = localStorage.getItem("vf_favorites");
    return stored ? JSON.parse(stored) : [1, 4];
  });
  const [searchHistory, setSearchHistory] = useState(["Chennai", "Coimbatore"]);

  // Details Modal
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [showBookingModal, setShowBookingModal] = useState(false);

  // OCR eb verification modal
  const [ebModalOpen, setEbModalOpen] = useState(false);

  // Chatbot Open state
  const [chatbotOpen, setChatbotOpen] = useState(false);

  // Admin Authentication states
  const [adminPassword, setAdminPassword] = useState("");
  const [adminPasswordError, setAdminPasswordError] = useState("");
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(localStorage.getItem("admin_logged_in") === "true");
  const ADMIN_PASSWORD = "Admin123";

  const handleAdminLogin = (password) => {
    if (password === ADMIN_PASSWORD) {
      setIsAdminLoggedIn(true);
      localStorage.setItem("admin_logged_in", "true");
      setAdminPassword("");
      setAdminPasswordError("");
      setPage("admin");
      return true;
    } else {
      setAdminPasswordError("Invalid password. Try Admin123");
      setAdminPassword("");
      return false;
    }
  };

  const handleAdminLogout = () => {
    setIsAdminLoggedIn(false);
    localStorage.removeItem("admin_logged_in");
    setAdminPassword("");
    setAdminPasswordError("");
    setPage("home");
    setRole("tenant");
  };

  // ASYNC DYNAMIC DATA FETCH LOADER
  useEffect(() => {
    fetch('data.json')
      .then(response => {
        if (!response.ok) throw new Error("File not found");
        return response.json();
      })
      .then(data => {
        setTranslations(data.translations);
        setProperties(data.properties);
        setDistrictData(data.districts);
        setBookings(data.bookings);
        setDataLoaded(true);
      })
      .catch(error => {
        console.warn("CORS blocked JSON fetch or file not found. Loading embedded robust fallback memory data...", error);
        setTranslations(fallbackData.translations);
        setProperties(fallbackData.properties);
        setDistrictData(fallbackData.districts);
        setBookings(fallbackData.bookings);
        setIsLocalFallback(true);
        setDataLoaded(true);
      });
  }, []);

  // Save changes locally if edited
  useEffect(() => {
    if (dataLoaded) {
      localStorage.setItem("vf_properties", JSON.stringify(properties));
    }
  }, [properties, dataLoaded]);

  useEffect(() => {
    if (dataLoaded) {
      localStorage.setItem("vf_bookings", JSON.stringify(bookings));
    }
  }, [bookings, dataLoaded]);

  useEffect(() => {
    localStorage.setItem("vf_favorites", JSON.stringify(favorites));
  }, [favorites]);

  // Translation helper
  const t = (key) => {
    if (!translations) return key;
    return translations[lang][key] || key;
  };

  // Filter properties logic
  const filteredProperties = useMemo(() => {
    return properties.filter(p => {
      if (selectedDistrict && p.district !== selectedDistrict) return false;
      if (maxBudget && p.rent > parseInt(maxBudget)) return false;
      if (selectedBHK && p.bhk !== selectedBHK) return false;
      if (selectedFurnishing && p.furnished !== selectedFurnishing) return false;
      if (selectedTenantType && p.type !== selectedTenantType) return false;
      if (collegeMode && !p.nearCollege) return false;
      if (itMode && !p.nearIT) return false;
      if (ladiesHostelOnly && (!p.isPG || p.gender !== "Ladies")) return false;

      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const textMatch = p.title.toLowerCase().includes(query) || 
                          p.titleTa.toLowerCase().includes(query) ||
                          p.area.toLowerCase().includes(query) || 
                          p.district.toLowerCase().includes(query) ||
                          (p.collegeDistance && p.collegeDistance.toLowerCase().includes(query)) ||
                          (p.itDistance && p.itDistance.toLowerCase().includes(query));
        if (!textMatch) return false;
      }
      return true;
    });
  }, [properties, selectedDistrict, maxBudget, selectedBHK, selectedFurnishing, selectedTenantType, collegeMode, itMode, ladiesHostelOnly, searchQuery]);

  // Dynamic Rent Suggestions
  const activeRentSuggestion = useMemo(() => {
    const activeDistrict = selectedDistrict || "Chennai";
    const activeBhk = selectedBHK || "2BHK";
    const baseRanges = {
      Chennai: { "1BHK": "₹8,000 - ₹12,000", "2BHK": "₹15,000 - ₹24,000", "3BHK": "₹25,000 - ₹38,000" },
      Coimbatore: { "1BHK": "₹6,000 - ₹9,000", "2BHK": "₹11,000 - ₹16,500", "3BHK": "₹18,000 - ₹28,000" },
      Madurai: { "1BHK": "₹5,000 - ₹7,500", "2BHK": "₹8,500 - ₹13,000", "3BHK": "₹14,000 - ₹22,000" },
      Kumbakonam: { "1BHK": "₹3,500 - ₹5,500", "2BHK": "₹6,000 - ₹9,000", "3BHK": "₹10,000 - ₹14,000" }
    };
    return `${activeDistrict} ${activeBhk} average rent is ${baseRanges[activeDistrict]?.[activeBhk] || "₹5,000–₹12,000"}`;
  }, [selectedDistrict, selectedBHK]);

  // Toggle favorite properties
  const toggleFavorite = (id, e) => {
    e.stopPropagation();
    if (favorites.includes(id)) {
      setFavorites(favorites.filter(favId => favId !== id));
    } else {
      setFavorites([...favorites, id]);
      confetti({
        particleCount: 40,
        spread: 50,
        origin: { y: 0.8 }
      });
    }
  };

  // Submit booking requests
  const handleBookingSubmit = (prop, tenantName, tenantPhone) => {
    const repeatCheck = /(.)\1{5,}/;
    if (!tenantPhone || tenantPhone.length < 10 || repeatCheck.test(tenantPhone)) {
      alert(t("antiSpamAlert"));
      return;
    }

    const newBooking = {
      id: Date.now(),
      propertyId: prop.id,
      propertyTitle: prop.title,
      tenantName,
      tenantPhone,
      status: "Pending",
      rent: prop.rent,
      date: new Date().toISOString().split('T')[0]
    };

    setBookings([newBooking, ...bookings]);
    setShowBookingModal(false);
    confetti({
      particleCount: 150,
      spread: 80,
      origin: { y: 0.5 }
    });
  };

  // Apply quick filters from chatbot
  const applyChatbotFilter = (district, budget, bhk, isPG, gender) => {
    if (district) setSelectedDistrict(district);
    if (budget) setMaxBudget(budget.toString());
    if (bhk) setSelectedBHK(bhk);
    if (isPG !== undefined) {
      if (isPG) {
        setLadiesHostelOnly(gender === "Ladies");
      }
    }
    setPage("home");
  };

  // Show loading indicator until state is set up
  if (!dataLoaded) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-slate-950 text-white">
        <div className="w-16 h-16 border-4 border-t-brand-magenta border-brand-violet/20 rounded-full animate-spin"></div>
        <p className="mt-4 text-xs font-bold uppercase tracking-widest text-slate-400">Loading VeeduFind Architecture...</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen relative font-sans">
      
      {/* Eye-catching glows */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-magenta/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute top-10 right-1/4 w-80 h-80 bg-brand-cyan/5 rounded-full blur-[100px] pointer-events-none"></div>

      {/* Robust Local Fallback Warning Banner */}
      {isLocalFallback && (
        <div className="bg-gradient-to-r from-brand-violet/90 to-brand-magenta/90 text-white text-[11px] font-bold py-2.5 px-4 text-center sticky top-0 z-[100] flex items-center justify-center space-x-2 backdrop-blur-md">
          <span>⚠️ Local Fallback Active (CORS restricted via file:// protocol).</span>
          <span className="bg-slate-950/80 px-2 py-0.5 rounded text-[10px] font-extrabold uppercase border border-white/10">To serve dynamic JSON: python -m http.server 8000</span>
        </div>
      )}

      {/* NAVBAR */}
      <nav className={`glass-nav sticky z-50 transition-all duration-300 ${isLocalFallback ? 'top-[37px]' : 'top-0'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            
            {/* Logo, name, upgraded slogan */}
            <div className="flex items-center space-x-3 cursor-pointer" onClick={() => {setPage("home"); setSearchQuery("");}}>
              <div className="w-10 h-10 rounded-xl bg-gradient-eye-catch flex items-center justify-center glow-brand">
                <svg className="w-6 h-6 text-white animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
              </div>
              <div>
                <span className="text-xl font-black text-gradient-eye-catch tracking-wider">
                  {t("brandName")}
                </span>
                <p className="text-[10px] text-slate-400 font-semibold leading-none">{t("brandSlogan")}</p>
              </div>
            </div>

            {/* Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <button 
                onClick={() => setPage("home")} 
                className={`text-sm font-bold transition-colors ${page === "home" ? "text-brand-magenta" : "text-slate-300 hover:text-white"}`}
              >
                {t("navSearch")}
              </button>
              <button 
                onClick={() => setPage("dashboard")} 
                className={`text-sm font-bold transition-colors ${page === "dashboard" ? "text-brand-magenta" : "text-slate-300 hover:text-white"}`}
              >
                {t("navDashboard")}
              </button>
              <button 
                onClick={() => setPage("saved")} 
                className={`text-sm font-bold relative transition-colors ${page === "saved" ? "text-brand-magenta" : "text-slate-300 hover:text-white"}`}
              >
                {t("navSaved")}
                {favorites.length > 0 && (
                  <span className="absolute -top-2.5 -right-3.5 px-2 py-0.5 text-[9px] font-black rounded-full bg-brand-magenta text-white leading-none shadow-md shadow-brand-magenta/30">
                    {favorites.length}
                  </span>
                )}
              </button>
              {role === "owner" && (
                <button 
                  onClick={() => setPage("add")} 
                  className={`px-3 py-1.5 rounded-lg border border-brand-magenta/25 text-brand-magenta hover:bg-brand-magenta/10 text-xs font-extrabold tracking-wider transition-all uppercase`}
                >
                  + {t("navAddProperty")}
                </button>
              )}
              {isAdminLoggedIn && (
                <button 
                  onClick={() => setPage("admin")} 
                  className={`px-3 py-1.5 rounded-lg border border-brand-cyan/25 text-brand-cyan hover:bg-brand-cyan/10 text-xs font-extrabold tracking-wider transition-all uppercase`}
                >
                  ⚙️ Admin Panel
                </button>
              )}
            </div>

            {/* Language toggle / role selectors */}
            <div className="flex items-center space-x-4">
              
              {/* English/Tamil Toggle */}
              <button 
                onClick={() => setLang(lang === "en" ? "ta" : "en")}
                className="px-2.5 py-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-xs font-black text-slate-300 tracking-wider transition-all border border-slate-700/50"
              >
                {t("langToggle")}
              </button>

              {/* Roles and Admin Button */}
              <div className="flex items-center rounded-xl bg-slate-900 border border-slate-800 p-0.5">
                {["tenant", "owner"].map(r => (
                  <button
                    key={r}
                    onClick={() => {
                      setRole(r);
                      if (r === "owner") setPage("dashboard");
                    }}
                    className={`px-2.5 py-1.5 text-[10px] font-extrabold rounded-lg uppercase tracking-wider transition-all ${
                      role === r ? "bg-gradient-eye-catch text-white shadow-md shadow-brand-magenta/20" : "text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    {r === "tenant" ? "👤" : r === "owner" ? "🏠" : "👨💼"} <span className="hidden sm:inline ml-1">{t(`role${r.charAt(0).toUpperCase() + r.slice(1)}`)}</span>
                  </button>
                ))}
                {!isAdminLoggedIn ? (
                  <button
                    onClick={() => setPage("admin-login")}
                    className={`px-2.5 py-1.5 text-[10px] font-extrabold rounded-lg uppercase tracking-wider transition-all text-slate-400 hover:text-slate-200`}
                    title="Admin Login"
                  >
                    👨💼 <span className="hidden sm:inline ml-1">Admin</span>
                  </button>
                ) : (
                  <button
                    onClick={handleAdminLogout}
                    className={`px-2.5 py-1.5 text-[10px] font-extrabold rounded-lg uppercase tracking-wider transition-all bg-red-600/20 text-red-400 hover:bg-red-600/30`}
                    title="Admin Logout"
                  >
                    🚪 <span className="hidden sm:inline ml-1">Logout</span>
                  </button>
                )}
              </div>

            </div>

          </div>
        </div>
      </nav>

      {/* MAIN CONTAINER */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 relative">
        
        {page === "home" && (
          <div className="space-y-10">

            {/* Eye-catching dynamic advice header */}
            <div className="p-4.5 rounded-2xl glass-card border border-brand-magenta/20 glow-brand flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div className="flex items-center space-x-3.5">
                <span className="text-3xl animate-float inline-block">💡</span>
                <div>
                  <h4 className="font-extrabold text-sm text-brand-magenta uppercase tracking-wider">{t("rentSuggestTitle")}</h4>
                  <p className="text-xs text-slate-200 mt-1 font-medium">
                    {t("rentSuggestText")} <span className="text-brand-cyan font-black underline underline-offset-4">{activeRentSuggestion}</span>
                  </p>
                </div>
              </div>
              <div className="text-[10px] uppercase tracking-widest font-extrabold text-white px-3 py-1.5 rounded-lg bg-gradient-eye-catch animate-pulse shadow-md shadow-brand-magenta/20">
                {lang === "en" ? "Live Trends" : "இன்றைய நிலவரம்"}
              </div>
            </div>

            {/* Upgraded Hero & Glow elements */}
            <div className="text-center max-w-3xl mx-auto space-y-5 py-4">
              <h1 className="text-4xl sm:text-6xl font-black tracking-tight leading-none text-white">
                {lang === "en" ? "Find Your Next Home in " : "உங்கள் அடுத்த இல்லத்தை "}
                <span className="text-gradient-eye-catch">
                  {lang === "en" ? "Tamil Nadu" : "தமிழ்நாட்டில் தேடுங்கள்"}
                </span>
              </h1>
              <p className="text-slate-400 text-sm max-w-xl mx-auto font-medium leading-relaxed">
                {lang === "en" ? "Discover verified properties, PG accommodation, ladies hostels, and direct WhatsApp owner contacts with smart rent heatmaps." 
                               : "சான்றளிக்கப்பட்ட வீடுகள், மகளிர் விடுதிகள் மற்றும் வாட்ஸ்அப் மூலம் எளிமையான தொடர்புகளைக் கண்டறியுங்கள்."}
              </p>

              {/* Large search input */}
              <div className="relative max-w-xl mx-auto mt-6">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <svg className="h-5 w-5 text-brand-cyan animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <input 
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t("searchPlaceholder")}
                  className="w-full pl-12 pr-4 py-4 rounded-2xl bg-slate-900/80 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-magenta/50 focus:border-brand-magenta transition-all font-semibold text-sm shadow-2xl glow-purple"
                />
              </div>
            </div>

            {/* FILTER CONTAINER */}
            <div className="p-6 rounded-3xl glass-card space-y-6 border border-slate-800/80">
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                
                {/* District Dropdown */}
                <div className="flex flex-col space-y-1.5">
                  <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest">{t("filterDistrict")}</label>
                  <select 
                    value={selectedDistrict}
                    onChange={(e) => {
                      setSelectedDistrict(e.target.value);
                      if(e.target.value) {
                        setSearchHistory([...new Set([e.target.value, ...searchHistory])]);
                      }
                    }}
                    className="bg-slate-950 border border-slate-800 text-slate-200 text-xs font-bold rounded-xl p-3 outline-none focus:border-brand-magenta transition-all"
                  >
                    <option value="">🗺️ {t("allDistricts")}</option>
                    <option value="Chennai">Chennai</option>
                    <option value="Coimbatore">Coimbatore</option>
                    <option value="Madurai">Madurai</option>
                    <option value="Kumbakonam">Kumbakonam</option>
                  </select>
                </div>

                {/* Budget Dropdown */}
                <div className="flex flex-col space-y-1.5">
                  <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest">{t("filterBudget")}</label>
                  <select 
                    value={maxBudget}
                    onChange={(e) => setMaxBudget(e.target.value)}
                    className="bg-slate-950 border border-slate-800 text-slate-200 text-xs font-bold rounded-xl p-3 outline-none focus:border-brand-magenta transition-all"
                  >
                    <option value="">💰 {t("anyBudget")}</option>
                    <option value="8000">₹8,000 {lang === 'en' ? 'Max' : 'வரை'}</option>
                    <option value="12000">₹12,000 {lang === 'en' ? 'Max' : 'வரை'}</option>
                    <option value="18000">₹18,000 {lang === 'en' ? 'Max' : 'வரை'}</option>
                    <option value="25000">₹25,000 {lang === 'en' ? 'Max' : 'வரை'}</option>
                  </select>
                </div>

                {/* BHK Dropdown */}
                <div className="flex flex-col space-y-1.5">
                  <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest">{t("filterBHK")}</label>
                  <select 
                    value={selectedBHK}
                    onChange={(e) => setSelectedBHK(e.target.value)}
                    className="bg-slate-950 border border-slate-800 text-slate-200 text-xs font-bold rounded-xl p-3 outline-none focus:border-brand-magenta transition-all"
                  >
                    <option value="">🛏️ {t("anyBHK")}</option>
                    <option value="1BHK">1 BHK</option>
                    <option value="2BHK">2 BHK</option>
                  </select>
                </div>

                {/* Furnished */}
                <div className="flex flex-col space-y-1.5">
                  <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest">{t("filterFurnished")}</label>
                  <select 
                    value={selectedFurnishing}
                    onChange={(e) => setSelectedFurnishing(e.target.value)}
                    className="bg-slate-950 border border-slate-800 text-slate-200 text-xs font-bold rounded-xl p-3 outline-none focus:border-brand-magenta transition-all"
                  >
                    <option value="">🛋️ {t("anyFurnished")}</option>
                    <option value="Fully Furnished">{t("furnished")}</option>
                    <option value="Semi-Furnished">{t("semiFurnished")}</option>
                    <option value="Unfurnished">{t("unfurnished")}</option>
                  </select>
                </div>

                {/* Tenant Type */}
                <div className="flex flex-col space-y-1.5">
                  <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest">{t("filterTenantType")}</label>
                  <select 
                    value={selectedTenantType}
                    onChange={(e) => setSelectedTenantType(e.target.value)}
                    className="bg-slate-950 border border-slate-800 text-slate-200 text-xs font-bold rounded-xl p-3 outline-none focus:border-brand-magenta transition-all"
                  >
                    <option value="">🧑🤝🧑 {t("anyTenant")}</option>
                    <option value="Family">{t("family")}</option>
                    <option value="Bachelor">{t("bachelor")}</option>
                  </select>
                </div>

              </div>

              {/* Special Mode Quick Buttons */}
              <div className="pt-4 border-t border-slate-800/80 flex flex-wrap gap-3 items-center justify-between">
                <div className="flex flex-wrap gap-2.5">
                  <button
                    onClick={() => setCollegeMode(!collegeMode)}
                    className={`px-3.5 py-2 rounded-full text-xs font-extrabold transition-all flex items-center space-x-1.5 border ${
                      collegeMode ? "bg-brand-violet text-white border-brand-violet shadow-md shadow-brand-violet/20" : "bg-slate-800/80 text-slate-300 border-transparent hover:bg-slate-700"
                    }`}
                  >
                    <span>🎓</span>
                    <span>{t("collegeMode")}</span>
                  </button>

                  <button
                    onClick={() => setItMode(!itMode)}
                    className={`px-3.5 py-2 rounded-full text-xs font-extrabold transition-all flex items-center space-x-1.5 border ${
                      itMode ? "bg-brand-violet text-white border-brand-violet shadow-md shadow-brand-violet/20" : "bg-slate-800/80 text-slate-300 border-transparent hover:bg-slate-700"
                    }`}
                  >
                    <span>💻</span>
                    <span>{t("itMode")}</span>
                  </button>

                  <button
                    onClick={() => setLadiesHostelOnly(!ladiesHostelOnly)}
                    className={`px-3.5 py-2 rounded-full text-xs font-extrabold transition-all flex items-center space-x-1.5 border ${
                      ladiesHostelOnly ? "bg-brand-magenta text-white border-brand-magenta shadow-md shadow-brand-magenta/25" : "bg-slate-800/80 text-slate-300 border-transparent hover:bg-slate-700"
                    }`}
                  >
                    <span>🚺</span>
                    <span>{t("ladiesHostel")}</span>
                  </button>
                </div>

                {/* Reset Filters */}
                {(selectedDistrict || maxBudget || selectedBHK || selectedFurnishing || selectedTenantType || collegeMode || itMode || ladiesHostelOnly || searchQuery) && (
                  <button
                    onClick={() => {
                      setSelectedDistrict("");
                      setMaxBudget("");
                      setSelectedBHK("");
                      setSelectedFurnishing("");
                      setSelectedTenantType("");
                      setCollegeMode(false);
                      setItMode(false);
                      setLadiesHostelOnly(false);
                      setSearchQuery("");
                    }}
                    className="text-xs text-brand-magenta hover:text-white font-extrabold transition-colors uppercase tracking-widest cursor-pointer underline underline-offset-4"
                  >
                    {lang === "en" ? "Clear Filters" : "அனைத்தையும் நீக்குக"}
                  </button>
                )}
              </div>
            </div>

            {/* HEATMAP AREA */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
              
              {/* Heatmap visual SVG */}
              <div className="lg:col-span-2 p-6 rounded-3xl glass-card space-y-4 border border-slate-800/80">
                <div>
                  <h3 className="font-extrabold text-base text-brand-cyan uppercase tracking-wider">{t("vacancyMapTitle")}</h3>
                  <p className="text-xs text-slate-400 mt-1 font-medium">{t("vacancyMapDesc")}</p>
                </div>

                <div className="flex flex-col md:flex-row gap-6 items-center">
                  
                  {/* Styled custom Tamil Nadu map SVG representation */}
                  <div className="w-full max-w-[280px] bg-slate-950/80 p-4 rounded-2xl border border-slate-800 flex items-center justify-center relative shadow-2xl">
                    <svg className="w-full h-auto" viewBox="0 0 200 240" fill="none">
                      <pattern id="dot-pattern" x="0" y="0" width="10" height="10" patternUnits="userSpaceOnUse">
                        <circle cx="2" cy="2" r="0.8" fill="#1e293b" />
                      </pattern>
                      <rect width="200" height="240" fill="url(#dot-pattern)" rx="10"/>

                      {/* Chennai circle */}
                      <g className="cursor-pointer group" onClick={() => setSelectedDistrict("Chennai")}>
                        <ellipse cx="160" cy="50" rx="14" ry="14" fill="#ef4444" fillOpacity={selectedDistrict === "Chennai" ? "0.4" : "0.15"} stroke="#ef4444" strokeWidth="2.5" className="transition-all duration-300 hover:fill-rose-500/50" />
                        <text x="160" y="53" fill="white" fontSize="7" fontWeight="bold" textAnchor="middle">Chennai</text>
                        <circle cx="160" cy="50" r="3" fill="#ef4444" className="animate-ping" />
                      </g>

                      {/* Kumbakonam circle */}
                      <g className="cursor-pointer group" onClick={() => setSelectedDistrict("Kumbakonam")}>
                        <ellipse cx="115" cy="120" rx="15" ry="15" fill="#ff007f" fillOpacity={selectedDistrict === "Kumbakonam" ? "0.4" : "0.15"} stroke="#ff007f" strokeWidth="2.5" className="transition-all duration-300 hover:fill-brand-magenta/50" />
                        <text x="115" y="123" fill="white" fontSize="6.5" fontWeight="black" textAnchor="middle">Kumbakonam</text>
                        <circle cx="115" cy="120" r="3" fill="#ff007f" className="animate-pulse-glow" />
                      </g>

                      {/* Coimbatore circle */}
                      <g className="cursor-pointer group" onClick={() => setSelectedDistrict("Coimbatore")}>
                        <ellipse cx="45" cy="115" rx="18" ry="18" fill="#10b981" fillOpacity={selectedDistrict === "Coimbatore" ? "0.4" : "0.15"} stroke="#10b981" strokeWidth="2.5" className="transition-all duration-300 hover:fill-emerald-500/50" />
                        <text x="45" y="118" fill="white" fontSize="7" fontWeight="bold" textAnchor="middle">Coimbatore</text>
                        <circle cx="45" cy="115" r="3" fill="#10b981" className="animate-ping" />
                      </g>

                      {/* Madurai circle */}
                      <g className="cursor-pointer group" onClick={() => setSelectedDistrict("Madurai")}>
                        <ellipse cx="90" cy="165" rx="15" ry="15" fill="#f59e0b" fillOpacity={selectedDistrict === "Madurai" ? "0.4" : "0.15"} stroke="#f59e0b" strokeWidth="2" className="transition-all duration-300 hover:fill-amber-500/50" />
                        <text x="90" y="168" fill="white" fontSize="7" fontWeight="bold" textAnchor="middle">Madurai</text>
                      </g>

                      {/* Tirunelveli (Nellai) circle */}
                      <g className="cursor-pointer group" onClick={() => setSelectedDistrict("Madurai")}>
                        <ellipse cx="70" cy="210" rx="12" ry="12" fill="#10b981" fillOpacity={selectedDistrict === "Madurai" ? "0.4" : "0.15"} stroke="#10b981" strokeWidth="1.5" className="transition-all duration-300 hover:fill-emerald-500/50" />
                        <text x="70" y="213" fill="white" fontSize="6.5" fontWeight="bold" textAnchor="middle">Nellai</text>
                      </g>

                      {/* Glowing connection tracks */}
                      <path d="M 160 50 L 115 120 M 115 120 L 45 115 M 115 120 L 90 165 M 90 165 L 70 210" stroke="#334155" strokeWidth="1.5" strokeDasharray="3" />
                    </svg>
                  </div>

                  {/* Indicators / Legend */}
                  <div className="flex-1 space-y-4">
                    <div className="flex items-center space-x-2.5">
                      <span className="w-3.5 h-3.5 rounded bg-rose-500 inline-block border border-rose-400"></span>
                      <span className="text-xs text-slate-300 font-bold">{t("lowVacancy")} (e.g. Chennai)</span>
                    </div>
                    <div className="flex items-center space-x-2.5">
                      <span className="w-3.5 h-3.5 rounded bg-emerald-500 inline-block border border-emerald-400"></span>
                      <span className="text-xs text-slate-300 font-bold">{t("highVacancy")} (e.g. Kovai)</span>
                    </div>
                    
                    <div className="p-4 bg-slate-900/90 rounded-2xl border border-slate-800 text-xs space-y-2.5 shadow-inner">
                      <div className="text-brand-magenta font-black tracking-wider uppercase text-[9.5px]">Regional Supply Audit</div>
                      {Object.keys(districtData).map(d => (
                        <div key={d} className="flex justify-between items-center text-slate-300 border-b border-slate-800/40 pb-1.5 last:border-0 last:pb-0">
                          <span className="font-bold">{d}</span>
                          <span className="text-[11px] font-black text-white">{districtData[d].count} Listings ({districtData[d].vacancy}% vacant)</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Calculator card */}
              <div className="p-6 rounded-3xl glass-card flex flex-col justify-between border border-slate-800/80">
                <EMICalculator lang={lang} t={t} />
              </div>

            </div>

            {/* LISTINGS CONTAINER */}
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-black tracking-tight text-white uppercase">
                    {lang === "en" ? "Available Properties" : "கிடைக்கும் வீடுகள்"}
                    <span className="text-brand-magenta text-sm ml-2 font-black">({filteredProperties.length})</span>
                  </h2>
                  <p className="text-xs text-slate-400 mt-1 font-semibold">
                    {selectedDistrict ? `Showing filters in ${selectedDistrict}` : "All locations in Tamil Nadu"}
                  </p>
                </div>
                <div className="text-xs text-slate-400 font-bold">
                  Sort by: <span className="text-brand-cyan font-black cursor-pointer underline underline-offset-2">Popularity</span>
                </div>
              </div>

              {/* Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {filteredProperties.length > 0 ? (
                  filteredProperties.map(p => (
                    <div 
                      key={p.id} 
                      onClick={() => setSelectedProperty(p)}
                      className="rounded-2xl border border-slate-800 bg-slate-900/40 hover:bg-slate-900/80 hover:border-brand-magenta/30 overflow-hidden cursor-pointer group transition-all duration-300 flex flex-col h-full relative glass-card-hover"
                    >
                      {/* Image container */}
                      <div className="h-48 overflow-hidden relative bg-slate-900">
                        <img 
                          src={p.image} 
                          alt={p.title} 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                        />
                        
                        {/* Favorites */}
                        <button
                          onClick={(e) => toggleFavorite(p.id, e)}
                          className="absolute top-3.5 right-3.5 p-2 rounded-xl backdrop-blur-md bg-slate-950/60 border border-white/5 text-slate-300 hover:text-brand-magenta transition-colors"
                        >
                          <svg className={`w-4.5 h-4.5 ${favorites.includes(p.id) ? "fill-brand-magenta text-brand-magenta" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                          </svg>
                        </button>

                        {/* Verified badge */}
                        {p.verified && (
                          <span className="absolute bottom-3 left-3 bg-emerald-600/90 text-white font-black text-[9px] uppercase px-2 py-1 rounded-md tracking-wider flex items-center space-x-1 shadow-lg shadow-emerald-950/50">
                            <span>✓</span> <span>{lang === "en" ? "Verified" : "சான்றளிக்கப்பட்டது"}</span>
                          </span>
                        )}

                        {p.isPG && (
                          <span className="absolute top-3 left-3 bg-gradient-eye-catch text-white font-black text-[9px] uppercase px-2 py-1 rounded-md tracking-widest shadow-md">
                            PG / HOSTEL
                          </span>
                        )}
                      </div>

                      {/* Card Content info */}
                      <div className="p-5 flex flex-col justify-between flex-grow space-y-4">
                        <div className="space-y-2">
                          <div className="flex items-center space-x-2 text-[10px] text-brand-cyan font-black uppercase tracking-wider">
                            <span>📍 {p.area}, {p.district}</span>
                            <span>•</span>
                            <span>{p.bhk}</span>
                          </div>

                          <h3 className="font-extrabold text-sm text-slate-100 group-hover:text-brand-magenta transition-colors line-clamp-1">
                            {lang === "en" ? p.title : p.titleTa}
                          </h3>

                          <div className="text-[10px] text-slate-400 flex flex-wrap gap-1.5 font-bold">
                            {p.nearIT && <span className="bg-slate-800 text-slate-300 px-2 py-0.5 rounded-md">💻 Near IT Park</span>}
                            {p.nearCollege && <span className="bg-slate-800 text-slate-300 px-2 py-0.5 rounded-md">🎓 Near College</span>}
                            <span className="bg-slate-950 px-2 py-0.5 rounded-md text-brand-magenta">{p.furnished}</span>
                          </div>
                        </div>

                        {/* Costing */}
                        <div className="flex items-center justify-between border-t border-slate-800/80 pt-3">
                          <div>
                            <span className="text-[9px] text-slate-400 block font-bold uppercase leading-none">{lang === "en" ? "Rent" : "வாடகை"}</span>
                            <span className="text-lg font-black text-white">₹{p.rent}</span>
                            <span className="text-[9px] text-slate-400 font-extrabold block mt-0.5">Deposit: ₹{p.deposit}</span>
                          </div>

                          <button className="bg-gradient-eye-catch hover:opacity-90 text-white font-black text-[10px] uppercase tracking-wider px-3.5 py-2.5 rounded-xl transition-all shadow-md shadow-brand-magenta/15">
                            {t("viewDetails")}
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="col-span-full p-12 text-center glass-card rounded-2xl border border-slate-800">
                    <span className="text-4xl block mb-2">🔍</span>
                    <div className="text-sm font-bold text-slate-400">
                      {lang === "en" ? "No properties match your active search filters." : "உங்கள் வடிகட்டலுக்கு ஏற்ப வீடுகள் எதுவும் இல்லை."}
                    </div>
                    <button
                      onClick={() => {
                        setSelectedDistrict("");
                        setMaxBudget("");
                        setSelectedBHK("");
                        setSelectedFurnishing("");
                        setSelectedTenantType("");
                        setCollegeMode(false);
                        setItMode(false);
                        setLadiesHostelOnly(false);
                        setSearchQuery("");
                      }}
                      className="mt-4 px-4 py-2 bg-gradient-eye-catch hover:opacity-90 text-white text-xs font-black rounded-xl transition-all shadow-lg"
                    >
                      {lang === "en" ? "Show All Properties" : "அனைத்து வீடுகளையும் காட்டு"}
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Smart recommendations */}
            {searchHistory.length > 0 && (
              <div className="p-6 rounded-3xl glass-card space-y-4 border border-slate-800/80">
                <div>
                  <h3 className="font-black text-base text-brand-magenta flex items-center space-x-2">
                    <span>✨</span> <span className="uppercase tracking-widest">{t("recommendationsTitle")}</span>
                  </h3>
                  <p className="text-xs text-slate-400 mt-1 font-semibold">
                    {t("recommendationsDesc")} <span className="text-white font-black underline">{searchHistory[0]}</span>.
                  </p>
                </div>

                <div className="flex gap-4 overflow-x-auto pb-2 scroll-smooth snap-x">
                  {properties
                    .filter(p => p.district === searchHistory[0])
                    .slice(0, 3)
                    .map(p => (
                      <div 
                        key={`rec-${p.id}`}
                        onClick={() => setSelectedProperty(p)}
                        className="min-w-[260px] max-w-[260px] snap-start bg-slate-950/80 border border-slate-850 rounded-xl p-3.5 hover:border-brand-magenta/40 transition-all cursor-pointer flex flex-col space-y-3"
                      >
                        <div className="h-28 rounded-lg overflow-hidden relative">
                          <img src={p.image} className="w-full h-full object-cover" />
                          <span className="absolute bottom-2 left-2 bg-slate-900/90 text-white font-black text-[9.5px] px-1.5 py-0.5 rounded shadow">
                            ₹{p.rent}/mo
                          </span>
                        </div>
                        <div>
                          <span className="text-[9px] text-brand-cyan font-black uppercase tracking-wider">{p.bhk} • {p.area}</span>
                          <h4 className="text-xs font-bold text-white line-clamp-1 mt-0.5">{lang === "en" ? p.title : p.titleTa}</h4>
                        </div>
                      </div>
                  ))}
                </div>
              </div>
            )}

          </div>
        )}

        {/* DASHBOARD PAGE */}
        {page === "dashboard" && (
          <div className="space-y-8">
            
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h1 className="text-3xl font-black uppercase text-white">{t("navDashboard")}</h1>
                <p className="text-xs text-slate-400 font-semibold">VeeduFind unified management dashboard.</p>
              </div>
              <div className="px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs font-bold flex items-center space-x-2">
                <span className="w-2 h-2 rounded-full bg-brand-cyan animate-pulse"></span>
                <span className="text-slate-300">Identity:</span>
                <span className="text-brand-magenta font-black uppercase tracking-wider">{role}</span>
              </div>
            </div>

            {/* Tenant Mode dashboard view */}
            {role === "tenant" && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                
                {/* Bookings */}
                <div className="lg:col-span-2 p-6 rounded-3xl glass-card border border-slate-800 space-y-4">
                  <h3 className="font-extrabold text-base text-white uppercase tracking-wider">My Booking Transactions</h3>
                  <div className="space-y-3.5">
                    {bookings.map(b => (
                      <div key={b.id} className="p-4 bg-slate-900/60 rounded-2xl border border-slate-800 flex items-center justify-between flex-wrap gap-3">
                        <div>
                          <h4 className="text-xs font-extrabold text-white line-clamp-1">{b.propertyTitle}</h4>
                          <div className="text-[10px] text-slate-400 font-bold mt-1">Transaction Ref: #{b.id} | Date: {b.date}</div>
                        </div>
                        <div className="flex items-center space-x-4">
                          <div className="text-right">
                            <span className="text-[9px] text-slate-400 block font-bold uppercase leading-none">Price</span>
                            <span className="text-xs font-extrabold text-white">₹{b.rent}/mo</span>
                          </div>

                          <span className={`px-2.5 py-1 text-[9.5px] font-black rounded-lg uppercase tracking-wider ${
                            b.status === "Approved" ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" :
                            b.status === "Rejected" ? "bg-rose-500/10 text-rose-400 border border-rose-500/20" :
                            "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                          }`}>
                            {t(`bookingStatus${b.status}`)}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Favorites tab card */}
                <div className="p-6 rounded-3xl glass-card border border-slate-800 space-y-4">
                  <h3 className="font-extrabold text-base text-white uppercase tracking-wider">{t("navSaved")}</h3>
                  <div className="space-y-3">
                    {properties
                      .filter(p => favorites.includes(p.id))
                      .map(p => (
                        <div key={`fav-card-${p.id}`} onClick={() => setSelectedProperty(p)} className="p-3 bg-slate-950/80 rounded-2xl border border-slate-850 hover:border-brand-magenta/30 flex items-center space-x-3 cursor-pointer transition-all">
                          <img src={p.image} className="w-12 h-12 object-cover rounded-xl" />
                          <div className="flex-1 min-w-0">
                            <h4 className="text-xs font-bold text-white line-clamp-1">{lang === "en" ? p.title : p.titleTa}</h4>
                            <p className="text-[9px] font-black text-brand-cyan uppercase mt-0.5">₹{p.rent}/mo • {p.district}</p>
                          </div>
                        </div>
                    ))}
                  </div>
                </div>

              </div>
            )}

            {/* Owner mode dashboard view */}
            {role === "owner" && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                
                {/* Listings manager */}
                <div className="lg:col-span-2 p-6 rounded-3xl glass-card border border-slate-800 space-y-5">
                  <div className="flex justify-between items-center">
                    <h3 className="font-extrabold text-base text-white uppercase tracking-wider">{t("ownerProperties")}</h3>
                    <button 
                      onClick={() => setPage("add")}
                      className="px-3.5 py-2 bg-gradient-eye-catch hover:opacity-90 text-white text-[10px] font-black rounded-lg uppercase tracking-wider shadow-md"
                    >
                      + Add New Veedu
                    </button>
                  </div>

                  <div className="space-y-3.5">
                    {properties
                      .filter(p => p.ownerId === "owner_karthik")
                      .map(p => (
                        <div key={`owner-prop-${p.id}`} className="p-4 bg-slate-900/60 rounded-2xl border border-slate-800 flex items-center justify-between flex-wrap gap-4">
                          <div className="flex items-center space-x-3.5">
                            <img src={p.image} className="w-14 h-14 object-cover rounded-2xl" />
                            <div>
                              <h4 className="text-xs font-extrabold text-white line-clamp-1">{lang === "en" ? p.title : p.titleTa}</h4>
                              <div className="flex items-center space-x-2 mt-1">
                                <span className="text-[10px] text-slate-400 font-bold uppercase">{p.district} • ₹{p.rent}/mo</span>
                                {p.verified && <span className="text-[9px] font-extrabold text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded-md">TNEB ✓</span>}
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center space-x-3">
                            <select 
                              value={p.status}
                              onChange={(e) => {
                                const stat = e.target.value;
                                setProperties(properties.map(pr => pr.id === p.id ? { ...pr, status: stat } : pr));
                              }}
                              className="bg-slate-950 border border-slate-800 text-[10px] font-black rounded-lg p-2 text-white outline-none focus:border-brand-magenta transition-all uppercase tracking-wider"
                            >
                              <option value="Vacant">{t("vacant")}</option>
                              <option value="Occupied">{t("occupied")}</option>
                            </select>

                            <button 
                              onClick={() => {
                                setProperties(properties.filter(pr => pr.id !== p.id));
                              }}
                              className="p-2 rounded-lg bg-rose-500/10 hover:bg-rose-500 text-rose-400 hover:text-white border border-rose-500/20 text-xs font-black transition-colors"
                            >
                              ✕
                            </button>
                          </div>
                        </div>
                    ))}
                  </div>
                </div>

                {/* Booking Requests for landlord */}
                <div className="p-6 rounded-3xl glass-card border border-slate-800 space-y-4">
                  <h3 className="font-extrabold text-base text-white uppercase tracking-wider">{t("interestedUsers")}</h3>
                  <div className="space-y-4">
                    {bookings
                      .filter(b => {
                        const originalP = properties.find(pr => pr.id === b.propertyId);
                        return originalP && originalP.ownerId === "owner_karthik";
                      })
                      .map(b => (
                        <div key={`owner-book-${b.id}`} className="p-3.5 bg-slate-950/80 rounded-2xl border border-slate-850 space-y-3.5">
                          <div className="flex justify-between items-start">
                            <div>
                              <h4 className="text-xs font-bold text-white line-clamp-1">{b.propertyTitle}</h4>
                              <p className="text-[10px] font-bold text-slate-400 mt-1">Tenant: {b.tenantName} ({b.tenantPhone})</p>
                            </div>
                            <span className="text-[10px] font-black text-brand-cyan">₹{b.rent}</span>
                          </div>

                          <div className="flex gap-2 border-t border-slate-900 pt-3">
                            {b.status === "Pending" ? (
                              <>
                                <button 
                                  onClick={() => {
                                    setBookings(bookings.map(bk => bk.id === b.id ? { ...bk, status: "Approved" } : bk));
                                  }}
                                  className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-[9.5px] uppercase tracking-wider py-2 rounded-lg transition-all"
                                >
                                  Accept
                                </button>
                                <button 
                                  onClick={() => {
                                    setBookings(bookings.map(bk => bk.id === b.id ? { ...bk, status: "Rejected" } : bk));
                                  }}
                                  className="flex-1 bg-rose-600 hover:bg-rose-700 text-white font-extrabold text-[9.5px] uppercase tracking-wider py-2 rounded-lg transition-all"
                                >
                                  Decline
                                </button>
                              </>
                            ) : (
                              <div className="text-[9.5px] font-black uppercase text-slate-400 tracking-wider w-full text-center">
                                Status: <span className={b.status === "Approved" ? "text-emerald-400" : "text-rose-400"}>{b.status}</span>
                              </div>
                            )}
                          </div>
                        </div>
                    ))}
                  </div>
                </div>

              </div>
            )}

            {/* Admin view dashboard */}
            {role === "admin" && (
              <div className="space-y-6">
                
                {/* Metrics */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800">
                    <span className="text-slate-400 text-[10px] font-bold uppercase block">{t("statsTotalListings")}</span>
                    <span className="text-2xl font-black text-white mt-1 block">{properties.length}</span>
                  </div>
                  <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800">
                    <span className="text-slate-400 text-[10px] font-bold uppercase block">{t("statsActiveBookings")}</span>
                    <span className="text-2xl font-black text-brand-magenta mt-1 block">{bookings.length}</span>
                  </div>
                  <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800">
                    <span className="text-slate-400 text-[10px] font-bold uppercase block">{t("statsVerifiedOwners")}</span>
                    <span className="text-2xl font-black text-brand-cyan mt-1 block">{properties.filter(p => p.verified).length}</span>
                  </div>
                  <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800">
                    <span className="text-slate-400 text-[10px] font-bold uppercase block">{t("statsSystemHealth")}</span>
                    <span className="text-[11px] font-extrabold text-emerald-400 mt-1.5 block">Audit Secure 100%</span>
                  </div>
                </div>

                {/* Audit listings list for admin */}
                <div className="p-6 rounded-3xl glass-card border border-slate-800 space-y-4">
                  <h3 className="font-extrabold text-base text-white uppercase tracking-wider">System Admin Moderation Queue</h3>
                  <div className="space-y-3.5">
                    {properties.map(p => (
                      <div key={`admin-audit-${p.id}`} className="p-4 bg-slate-900/60 rounded-2xl border border-slate-800 flex items-center justify-between flex-wrap gap-4">
                        <div className="flex items-center space-x-3.5">
                          <img src={p.image} className="w-12 h-12 object-cover rounded-xl" />
                          <div>
                            <h4 className="text-xs font-bold text-white line-clamp-1">{p.title}</h4>
                            <div className="text-[9px] font-bold text-slate-400 mt-1">Owner: {p.ownerName} ({p.ownerPhone})</div>
                          </div>
                        </div>

                        <div className="flex gap-2">
                          {!p.verified && (
                            <button
                              onClick={() => {
                                setProperties(properties.map(pr => pr.id === p.id ? { ...pr, verified: true } : pr));
                              }}
                              className="px-3 py-1.5 bg-emerald-600/20 hover:bg-emerald-600 text-emerald-400 hover:text-white border border-emerald-500/10 text-[9.5px] font-extrabold rounded-lg uppercase tracking-wider transition-colors"
                            >
                              Verify Account
                            </button>
                          )}
                          <button
                            onClick={() => {
                              setProperties(properties.filter(pr => pr.id !== p.id));
                            }}
                            className="px-3 py-1.5 bg-rose-600/20 hover:bg-rose-600 text-rose-400 hover:text-white border border-rose-500/10 text-[9.5px] font-extrabold rounded-lg uppercase tracking-wider transition-colors"
                          >
                            {t("adminRemoveFake")}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            )}

          </div>
        )}

        {/* SAVED HOUSE PAGE */}
        {page === "saved" && (
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-black uppercase text-white">{t("navSaved")}</h1>
              <p className="text-xs text-slate-400 font-semibold">Your favorite property listings bookmarks.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {properties.filter(p => favorites.includes(p.id)).length > 0 ? (
                properties
                  .filter(p => favorites.includes(p.id))
                  .map(p => (
                    <div 
                      key={`saved-list-${p.id}`} 
                      onClick={() => setSelectedProperty(p)}
                      className="rounded-2xl border border-slate-800 bg-slate-900/40 hover:bg-slate-900/80 overflow-hidden cursor-pointer transition-all duration-300 flex flex-col h-full relative glass-card-hover"
                    >
                      <div className="h-44 overflow-hidden relative">
                        <img src={p.image} className="w-full h-full object-cover" />
                        <button
                          onClick={(e) => toggleFavorite(p.id, e)}
                          className="absolute top-3 right-3 p-2 rounded-xl backdrop-blur-md bg-slate-950/60 text-brand-magenta"
                        >
                          ✕
                        </button>
                      </div>
                      <div className="p-4 flex-grow flex flex-col justify-between space-y-3">
                        <div>
                          <span className="text-[9.5px] text-brand-cyan font-black uppercase tracking-wider">{p.bhk} • {p.area}</span>
                          <h3 className="font-bold text-xs text-white line-clamp-1 mt-0.5">{lang === "en" ? p.title : p.titleTa}</h3>
                        </div>
                        <div className="border-t border-slate-850 pt-2 flex justify-between items-center text-xs">
                          <span className="font-extrabold text-white">₹{p.rent}/mo</span>
                          <button className="text-[10px] font-black text-brand-magenta uppercase tracking-widest">Details</button>
                        </div>
                      </div>
                    </div>
                  ))
              ) : (
                <div className="col-span-full p-12 text-center glass-card rounded-2xl border border-slate-800">
                  <span className="text-4xl block mb-2">⭐</span>
                  <div className="text-slate-400 font-bold text-xs">You haven't favorited any property listings yet.</div>
                  <button onClick={() => setPage("home")} className="mt-4 px-4 py-2 bg-gradient-eye-catch text-white text-xs font-bold rounded-xl shadow-md">
                    Explore Properties
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ADD PROPERTY PAGE */}
        {page === "add" && role === "owner" && (
          <div className="max-w-xl mx-auto p-6 sm:p-8 rounded-3xl glass-card border border-slate-800/80 shadow-2xl">
            <div className="text-center mb-6">
              <h1 className="text-2xl font-black text-white uppercase tracking-wider">{t("navAddProperty")}</h1>
              <p className="text-xs text-slate-400 font-semibold">Publish your listing with smart TNEB bill credentials matching.</p>
            </div>
            
            <AddPropertyForm 
              lang={lang} 
              t={t} 
              properties={properties} 
              setProperties={setProperties} 
              setPage={setPage}
              ebModalOpen={ebModalOpen}
              setEbModalOpen={setEbModalOpen}
            />
          </div>
        )}

        {/* ADMIN LOGIN PAGE */}
        {page === "admin-login" && !isAdminLoggedIn && (
          <AdminLoginPage 
            lang={lang}
            t={t}
            adminPassword={adminPassword}
            setAdminPassword={setAdminPassword}
            adminPasswordError={adminPasswordError}
            handleAdminLogin={handleAdminLogin}
            setPage={setPage}
          />
        )}

        {/* ADMIN DASHBOARD PAGE */}
        {page === "admin" && isAdminLoggedIn && (
          <AdminDashboard 
            lang={lang}
            t={t}
            properties={properties}
            setProperties={setProperties}
            bookings={bookings}
            setBookings={setBookings}
            handleAdminLogout={handleAdminLogout}
          />
        )}

      </main>

      {/* DETAIL MODAL */}
      {selectedProperty && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-3xl p-5 sm:p-7 space-y-6 relative overflow-y-auto max-h-[92vh] scrollbar shadow-2xl">
            
            <button 
              onClick={() => setSelectedProperty(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-full hover:bg-slate-800 transition-colors"
            >
              ✕
            </button>

            {/* Modal layout */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
              
              {/* Image box */}
              <div className="space-y-4">
                <div className="h-56 rounded-2xl overflow-hidden bg-slate-950 shadow-2xl border border-slate-850">
                  <img src={selectedProperty.image} className="w-full h-full object-cover" />
                </div>
                
                <div className="flex gap-2.5">
                  {/* Pre-filled WhatsApp Preconnect link */}
                  <a 
                    href={`https://wa.me/${selectedProperty.ownerPhone}?text=Hello%20${selectedProperty.ownerName},%20I%20am%20interested%20in%20your%20property%20"${selectedProperty.title}"%20on%20VeeduFind.`}
                    target="_blank"
                    className="flex-1 bg-[#25D366] hover:bg-[#1ebd59] text-white font-extrabold text-[10.5px] uppercase tracking-wider py-3 rounded-xl transition-all shadow-md text-center flex items-center justify-center space-x-1"
                  >
                    <span>💬</span> <span>WhatsApp Direct</span>
                  </a>
                  
                  <button 
                    onClick={() => setShowBookingModal(true)}
                    className="flex-1 bg-gradient-eye-catch text-white font-extrabold text-[10.5px] uppercase tracking-wider py-3 rounded-xl transition-all shadow-lg"
                  >
                    {t("bookRequest")}
                  </button>
                </div>
              </div>

              {/* Data parameters */}
              <div className="space-y-4">
                <div>
                  <div className="flex items-center space-x-2 text-[10px] text-brand-cyan font-black uppercase tracking-wider">
                    <span>{selectedProperty.bhk} • {selectedProperty.furnished}</span>
                    {selectedProperty.verified && <span className="text-[8px] bg-emerald-600 px-1.5 py-0.5 rounded text-white font-black">✓ verified</span>}
                  </div>
                  <h2 className="text-lg font-black text-white mt-1 leading-tight">{lang === "en" ? selectedProperty.title : selectedProperty.titleTa}</h2>
                  <p className="text-[11px] text-slate-400 mt-1 font-semibold">📍 Area: {selectedProperty.area}, {selectedProperty.district}</p>
                </div>

                <div className="p-3.5 bg-slate-950/80 rounded-2xl border border-slate-850 grid grid-cols-2 gap-3 text-center">
                  <div>
                    <span className="text-[9px] text-slate-500 font-bold block uppercase leading-none">Monthly Rent</span>
                    <span className="text-base font-extrabold text-white">₹{selectedProperty.rent}</span>
                  </div>
                  <div>
                    <span className="text-[9px] text-slate-500 font-bold block uppercase leading-none">Security Deposit</span>
                    <span className="text-base font-extrabold text-brand-magenta">₹{selectedProperty.deposit}</span>
                  </div>
                </div>

                {/* Nearby college / IT tags */}
                <div className="p-3.5 bg-slate-900/60 rounded-2xl border border-slate-800 space-y-2">
                  <div className="text-brand-magenta font-black tracking-wider uppercase text-[8.5px]">Proximity Markers</div>
                  <div className="text-xs text-slate-300 space-y-1.5 font-medium">
                    <div>🎓 <span className="text-slate-400">College Distance:</span> <strong className="text-white">{selectedProperty.collegeDistance || "1.2 km"}</strong></div>
                    <div>💻 <span className="text-slate-400">IT Facility Distance:</span> <strong className="text-white">{selectedProperty.itDistance || "2.0 km"}</strong></div>
                    <div>👤 <span className="text-slate-400">Listed by Landlord:</span> <strong className="text-white">{selectedProperty.ownerName}</strong></div>
                  </div>
                </div>

                {/* Amenities grid */}
                <div className="space-y-1.5">
                  <span className="text-[9px] text-slate-400 font-black uppercase tracking-wider block">Home Amenities Included</span>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedProperty.amenities?.map((am, i) => (
                      <span key={i} className="text-[10px] font-bold bg-slate-850 border border-slate-800 px-2.5 py-1 rounded-lg text-slate-300">
                        {am}
                      </span>
                    ))}
                  </div>
                </div>

              </div>

            </div>

          </div>
        </div>
      )}

      {/* BOOKING MODAL */}
      {showBookingModal && (
        <div className="fixed inset-0 z-[60] bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in">
          <div className="w-full max-w-sm bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-5 relative shadow-2xl">
            <button onClick={() => setShowBookingModal(false)} className="absolute top-4 right-4 text-slate-400 hover:text-white">✕</button>
            <div className="text-center">
              <h3 className="font-extrabold text-base text-white uppercase tracking-wider">{t("bookRequest")}</h3>
              <p className="text-[11px] text-slate-400 mt-1 font-semibold">Reserve your viewing slot with the owner</p>
            </div>
            
            <BookingForm 
              lang={lang} 
              t={t} 
              onSubmit={(name, phone) => handleBookingSubmit(selectedProperty, name, phone)} 
            />
          </div>
        </div>
      )}

      {/* FLOAT CHATBOT BUTTON */}
      <button 
        onClick={() => setChatbotOpen(!chatbotOpen)}
        className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-gradient-eye-catch text-white font-extrabold flex items-center justify-center glow-brand hover:scale-110 active:scale-95 transition-all shadow-2xl z-[90]"
      >
        <span className="text-2xl animate-pulse">🤖</span>
      </button>

      {/* VEEDUBOT DIALOG */}
      {chatbotOpen && (
        <div className="fixed bottom-24 right-6 z-[90] animate-float">
          <Chatbot 
            lang={lang} 
            t={t} 
            onClose={() => setChatbotOpen(false)} 
            onApplyFilter={applyChatbotFilter}
            properties={properties}
          />
        </div>
      )}

    </div>
  );
}

// --- BOOKING FORM SUBCOMPONENT ---
function BookingForm({ lang, t, onSubmit }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(name, phone);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="flex flex-col space-y-1">
        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{lang === "en" ? "Full Name" : "பெயர்"}</label>
        <input 
          type="text" 
          value={name} 
          onChange={(e) => setName(e.target.value)} 
          placeholder="e.g. Selvam Raja"
          className="bg-slate-950 border border-slate-800 text-xs font-semibold rounded-xl p-3 text-white outline-none focus:border-brand-magenta transition-all" 
          required 
        />
      </div>

      <div className="flex flex-col space-y-1">
        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{lang === "en" ? "Mobile Number" : "மொபைல் எண்"}</label>
        <input 
          type="text" 
          value={phone} 
          onChange={(e) => setPhone(e.target.value)} 
          placeholder="e.g. 9840123456"
          className="bg-slate-950 border border-slate-800 text-xs font-semibold rounded-xl p-3 text-white outline-none focus:border-brand-magenta transition-all" 
          required 
        />
      </div>

      <button 
        type="submit" 
        className="w-full bg-gradient-eye-catch text-white font-extrabold text-xs uppercase tracking-widest py-3 rounded-xl transition-all shadow-md shadow-brand-magenta/15"
      >
        {t("bookRequest")}
      </button>
    </form>
  );
}

// --- EMI VS RENT CALCULATOR COMPONENT ---
function EMICalculator({ lang, t }) {
  const [rent, setRent] = useState(12000);
  const [price, setPrice] = useState(4500000);
  const [downPayment, setDownPayment] = useState(900000);
  const [rate, setRate] = useState(8.5);
  const [years, setYears] = useState(20);

  const emi = useMemo(() => {
    const principal = price - downPayment;
    const monthlyRate = (rate / 100) / 12;
    const payments = years * 12;
    if (principal <= 0) return 0;
    const val = (principal * monthlyRate * Math.pow(1 + monthlyRate, payments)) / (Math.pow(1 + monthlyRate, payments) - 1);
    return Math.round(val);
  }, [price, downPayment, rate, years]);

  const buyIsViable = emi < rent * 1.5;

  return (
    <div className="space-y-4">
      <div>
        <h3 className="font-black text-base text-brand-magenta flex items-center space-x-2">
          <span>🧮</span> <span className="uppercase tracking-wider">{t("calculatorTitle")}</span>
        </h3>
        <p className="text-[11px] text-slate-400 mt-1 font-semibold leading-relaxed">{t("calculatorSub")}</p>
      </div>

      <div className="space-y-3.5 bg-slate-950/60 p-4 rounded-2xl border border-slate-800 shadow-inner">
        
        {/* Rent */}
        <div className="space-y-1">
          <div className="flex justify-between text-xs font-semibold">
            <span className="text-slate-400">{t("monthlyRent")}</span>
            <span className="text-white font-black">₹{rent.toLocaleString()}</span>
          </div>
          <input 
            type="range" 
            min="5000" 
            max="50000" 
            step="500" 
            value={rent} 
            onChange={(e) => setRent(parseInt(e.target.value))} 
            className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-brand-magenta"
          />
        </div>

        {/* Purchase price */}
        <div className="space-y-1">
          <div className="flex justify-between text-xs font-semibold">
            <span className="text-slate-400">{t("purchasePrice")}</span>
            <span className="text-white font-black">₹{price.toLocaleString()}</span>
          </div>
          <input 
            type="range" 
            min="1500000" 
            max="15000000" 
            step="100000" 
            value={price} 
            onChange={(e) => setPrice(parseInt(e.target.value))} 
            className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-brand-magenta"
          />
        </div>

        {/* Rate */}
        <div className="space-y-1">
          <div className="flex justify-between text-xs font-semibold">
            <span className="text-slate-400">{t("interestRate")}</span>
            <span className="text-white font-black">{rate}%</span>
          </div>
          <input 
            type="range" 
            min="6.0" 
            max="15.0" 
            step="0.1" 
            value={rate} 
            onChange={(e) => setRate(parseFloat(e.target.value))} 
            className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-brand-magenta"
          />
        </div>

      </div>

      {/* Comparisons */}
      <div className="grid grid-cols-2 gap-3.5 text-center">
        <div className="p-3 bg-slate-900 border border-slate-850 rounded-2xl shadow-inner">
          <span className="text-[9px] text-slate-400 font-bold uppercase block tracking-wider">{t("rentResult")}</span>
          <span className="text-sm font-black text-brand-magenta block mt-1">₹{rent.toLocaleString()}</span>
        </div>
        
        <div className="p-3 bg-slate-900 border border-slate-850 rounded-2xl shadow-inner">
          <span className="text-[9px] text-slate-400 font-bold uppercase block tracking-wider">{t("emiResult")}</span>
          <span className="text-sm font-black text-brand-cyan block mt-1">₹{emi.toLocaleString()}</span>
        </div>
      </div>

      <div className="p-3 bg-slate-950 rounded-2xl border border-slate-850 text-[10px] text-slate-300 font-medium leading-relaxed">
        {buyIsViable ? t("calculatorAdviceRent") : t("calculatorAdviceBuy")}
      </div>
    </div>
  );
}

// --- ADD PROPERTY FORM MODAL FOR OWNER ---
function AddPropertyForm({ lang, t, properties, setProperties, setPage, ebModalOpen, setEbModalOpen }) {
  const [title, setTitle] = useState("");
  const [titleTa, setTitleTa] = useState("");
  const [district, setDistrict] = useState("Chennai");
  const [area, setArea] = useState("");
  const [rent, setRent] = useState("");
  const [deposit, setDeposit] = useState("");
  const [bhk, setBhk] = useState("2BHK");
  const [type, setType] = useState("Family");
  const [furnished, setFurnished] = useState("Semi-Furnished");
  const [image, setImage] = useState("https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80");
  const [phone, setPhone] = useState("");
  
  // OCR Trust badge verified states
  const [verified, setVerified] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Anti-spam warning check
    const repeatCheck = /(.)\1{5,}/;
    if (!phone || phone.length < 10 || repeatCheck.test(phone)) {
      alert(t("antiSpamAlert"));
      return;
    }

    const newProperty = {
      id: Date.now(),
      title: title || "Premium 2BHK Home",
      titleTa: titleTa || "அமைதியான 2BHK இல்லம்",
      district,
      area: area || "T Nagar",
      rent: parseInt(rent) || 12000,
      deposit: parseInt(deposit) || 40000,
      bhk,
      type,
      furnished,
      image,
      ownerId: "owner_karthik",
      ownerName: "Karthik Raja",
      ownerPhone: phone,
      status: "Vacant",
      verified,
      nearIT: true,
      nearCollege: false,
      isPG: false,
      amenities: ["AC", "Car Parking", "Water Supply"],
      collegeDistance: "2.5 km",
      itDistance: "1.0 km"
    };

    setProperties([newProperty, ...properties]);
    setPage("home");

    // Success confetti explosion!
    confetti({
      particleCount: 150,
      spread: 80,
      origin: { y: 0.6 }
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      
      {/* Title */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col space-y-1">
          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Property Title (EN)</label>
          <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Spacious 2BHK in T Nagar" className="bg-slate-950 border border-slate-800 text-xs font-semibold rounded-xl p-3 text-white outline-none focus:border-brand-magenta" required />
        </div>
        <div className="flex flex-col space-y-1">
          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Property Title (தமிழ்)</label>
          <input type="text" value={titleTa} onChange={(e) => setTitleTa(e.target.value)} placeholder="எ.கா. தி.நகரில் சொகுசு 2BHK இல்லம்" className="bg-slate-950 border border-slate-800 text-xs font-semibold rounded-xl p-3 text-white outline-none focus:border-brand-magenta" required />
        </div>
      </div>

      {/* District / Area */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col space-y-1">
          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">District</label>
          <select value={district} onChange={(e) => setDistrict(e.target.value)} className="bg-slate-950 border border-slate-800 text-xs font-bold rounded-xl p-3 text-white outline-none focus:border-brand-magenta">
            <option value="Chennai">Chennai</option>
            <option value="Coimbatore">Coimbatore</option>
            <option value="Madurai">Madurai</option>
            <option value="Kumbakonam">Kumbakonam</option>
          </select>
        </div>
        <div className="flex flex-col space-y-1">
          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Area</label>
          <input type="text" value={area} onChange={(e) => setArea(e.target.value)} placeholder="e.g. T Nagar" className="bg-slate-950 border border-slate-800 text-xs font-semibold rounded-xl p-3 text-white outline-none focus:border-brand-magenta" required />
        </div>
      </div>

      {/* Rent / Deposit */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col space-y-1">
          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Rent (₹/mo)</label>
          <input type="number" value={rent} onChange={(e) => setRent(e.target.value)} placeholder="e.g. 15000" className="bg-slate-950 border border-slate-800 text-xs font-semibold rounded-xl p-3 text-white outline-none focus:border-brand-magenta" required />
        </div>
        <div className="flex flex-col space-y-1">
          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Deposit (₹)</label>
          <input type="number" value={deposit} onChange={(e) => setDeposit(e.target.value)} placeholder="e.g. 50000" className="bg-slate-950 border border-slate-800 text-xs font-semibold rounded-xl p-3 text-white outline-none focus:border-brand-magenta" required />
        </div>
      </div>

      {/* Parameters */}
      <div className="grid grid-cols-3 gap-3">
        <div className="flex flex-col space-y-1">
          <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest">BHK</label>
          <select value={bhk} onChange={(e) => setBhk(e.target.value)} className="bg-slate-950 border border-slate-800 text-[10px] font-bold rounded-xl p-3 text-white outline-none focus:border-brand-magenta">
            <option value="1BHK">1 BHK</option>
            <option value="2BHK">2 BHK</option>
          </select>
        </div>
        <div className="flex flex-col space-y-1">
          <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Tenants</label>
          <select value={type} onChange={(e) => setType(e.target.value)} className="bg-slate-950 border border-slate-800 text-[10px] font-bold rounded-xl p-3 text-white outline-none focus:border-brand-magenta">
            <option value="Family">Family</option>
            <option value="Bachelor">Bachelor</option>
          </select>
        </div>
        <div className="flex flex-col space-y-1">
          <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Furnish</label>
          <select value={furnished} onChange={(e) => setFurnished(e.target.value)} className="bg-slate-950 border border-slate-800 text-[10px] font-bold rounded-xl p-3 text-white outline-none focus:border-brand-magenta">
            <option value="Fully Furnished">Fully Furnished</option>
            <option value="Semi-Furnished">Semi-Furnished</option>
            <option value="Unfurnished">Unfurnished</option>
          </select>
        </div>
      </div>

      {/* Image & Phone */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col space-y-1">
          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Image URL</label>
          <input type="text" value={image} onChange={(e) => setImage(e.target.value)} placeholder="e.g. Unsplash URL" className="bg-slate-950 border border-slate-800 text-xs font-semibold rounded-xl p-3 text-white outline-none focus:border-brand-magenta" />
        </div>
        <div className="flex flex-col space-y-1">
          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Landlord Mobile No</label>
          <input type="text" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="e.g. 9840123456" className="bg-slate-950 border border-slate-800 text-xs font-semibold rounded-xl p-3 text-white outline-none focus:border-brand-magenta" required />
        </div>
      </div>

      {/* OCR verification box */}
      <div className="p-4 bg-slate-950 rounded-2xl border border-slate-850 flex items-center justify-between shadow-inner">
        <div>
          <span className="text-[9px] font-black text-slate-500 uppercase tracking-wider block">Security Credentials</span>
          <span className="text-xs font-bold text-slate-300">TNEB Bill OCR verification status</span>
        </div>

        {verified ? (
          <span className="bg-emerald-600/10 text-emerald-400 border border-emerald-500/20 text-[10px] font-extrabold uppercase px-3 py-1.5 rounded-lg flex items-center space-x-1.5 shadow">
            <span>✓</span> <span>Verified</span>
          </span>
        ) : (
          <button
            type="button"
            onClick={() => setEbModalOpen(true)}
            className="px-3 py-1.5 rounded-lg bg-gradient-eye-catch text-white font-extrabold text-[9.5px] uppercase tracking-wider shadow"
          >
            Verify TNEB Bill
          </button>
        )}
      </div>

      <button 
        type="submit" 
        className="w-full bg-gradient-eye-catch text-white font-extrabold text-xs uppercase tracking-wider py-3 rounded-xl transition-all shadow-lg"
      >
        {t("addPropertyBtn")}
      </button>

      {/* EB OCR Scanner Modal */}
      {ebModalOpen && (
        <EBVerifyModal 
          lang={lang} 
          t={t} 
          onClose={() => setEbModalOpen(false)}
          onSuccess={() => {
            setVerified(true);
            setEbModalOpen(false);
          }}
        />
      )}
    </form>
  );
}

// --- OCR BILL VERIFICATION MODAL SUBCOMPONENT ---
function EBVerifyModal({ lang, t, onClose, onSuccess }) {
  const [scanning, setScanning] = useState(false);
  const [recognizedData, setRecognizedData] = useState(null);

  const startScan = () => {
    setScanning(true);
    setTimeout(() => {
      setScanning(false);
      setRecognizedData({
        consumerId: "01-204-004-981",
        ownerName: "Karthik Raja",
        district: "Chennai",
        region: "Velachery Distribution Circle"
      });
      confetti({
        particleCount: 50,
        spread: 60
      });
    }, 2200);
  };

  return (
    <div className="fixed inset-0 z-[70] bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-5 relative shadow-2xl">
        <button onClick={onClose} className="absolute top-4 right-4 text-slate-400 hover:text-white">✕</button>

        <div className="text-center space-y-1.5">
          <h3 className="font-extrabold text-base text-white uppercase tracking-wider">{t("ebVerifyTitle")}</h3>
          <p className="text-[11px] text-slate-400 font-semibold leading-relaxed">{t("ebVerifySubtitle")}</p>
        </div>

        {/* SCANNING WINDOW */}
        <div className="h-44 rounded-2xl bg-slate-950 border border-slate-800 relative overflow-hidden flex flex-col items-center justify-center text-center p-4">
          
          {scanning ? (
            <>
              <div className="absolute left-0 right-0 h-0.5 bg-brand-cyan glow-cyan animate-laser"></div>
              <div className="text-xs text-brand-magenta font-extrabold animate-pulse uppercase tracking-widest">OCR Scanning TNEB Records...</div>
              <div className="text-[9.5px] text-slate-500 mt-2 font-bold">Checking Digital Signatures & Property Coordinates</div>
            </>
          ) : recognizedData ? (
            <div className="text-left w-full space-y-2.5 text-xs font-semibold">
              <div className="text-brand-cyan font-black text-center uppercase tracking-widest mb-2">⚡ OCR Parse Verified</div>
              <div>🎫 <span className="text-slate-400">Consumer No:</span> <strong className="text-white">{recognizedData.consumerId}</strong></div>
              <div>👤 <span className="text-slate-400">Owner Registered:</span> <strong className="text-white">{recognizedData.ownerName}</strong></div>
              <div>📍 <span className="text-slate-400">Region Circle:</span> <strong className="text-white">{recognizedData.region}</strong></div>
            </div>
          ) : (
            <div className="space-y-3.5">
              <span className="text-4xl block animate-float">📄</span>
              <div className="text-slate-400 text-xs font-semibold">TNEB Electricity Bill Image File Required</div>
              
              <button
                type="button"
                onClick={startScan}
                className="px-3.5 py-2 rounded-lg bg-slate-900 border border-slate-800 hover:bg-slate-800 text-[9.5px] font-black text-brand-cyan transition-all uppercase tracking-widest shadow"
              >
                {t("ebSample")}
              </button>
            </div>
          )}

        </div>

        {recognizedData && (
          <button
            type="button"
            onClick={onSuccess}
            className="w-full bg-gradient-eye-catch text-white font-extrabold text-xs uppercase tracking-widest py-3 rounded-xl transition-all shadow-lg"
          >
            Complete Identity Matching
          </button>
        )}
      </div>
    </div>
  );
}

// --- AI CHATBOT (VEEDUBOT) SUBCOMPONENT ---
function Chatbot({ lang, t, onClose, onApplyFilter, properties }) {
  const [messages, setMessages] = useState([
    { id: 1, text: t("chatbotGreeting"), sender: "bot" }
  ]);
  const [inputValue, setInputValue] = useState("");
  const containerRef = useRef(null);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const userText = inputValue;
    const newMsgUser = { id: Date.now(), text: userText, sender: "user" };
    setMessages(prev => [...prev, newMsgUser]);
    setInputValue("");

    setTimeout(() => {
      let botText = "";
      let filterArgs = null;

      const query = userText.toLowerCase();

      if (query.includes("madurai") && query.includes("8000")) {
        botText = lang === "en" ? "Found it! I found 1 house in Madurai within ₹8,000 budget. I've updated the background listings for you!" 
                                : "கண்டுபிடித்துவிட்டேன்! மதுரையில் ₹8,000 வரம்பிற்குள் 1 வீடு உள்ளது. பின்புலத்தில் வீடுகளைப் பட்டியலிட்டுள்ளேன்!";
        filterArgs = ["Madurai", 8000, "1BHK", false, null];
      } else if (query.includes("coimbatore") && (query.includes("girls") || query.includes("ladies") || query.includes("pg"))) {
        botText = lang === "en" ? "Awesome, listing the cozy ladies hostel near PSG Tech / Saravanampatti in Coimbatore for you!" 
                                : "கோயம்புத்தூரில் உள்ள தில்லை நகர் / சரவணம்பட்டி மகளிர் விடுதிகளைப் பின்புலத்தில் பட்டியலிட்டுள்ளேன்!";
        filterArgs = ["Coimbatore", null, "1BHK", true, "Ladies"];
      } else if (query.includes("chennai") && (query.includes("it park") || query.includes("tidel"))) {
        botText = lang === "en" ? "Perfect! Showing high-quality properties in Chennai OMR/Velachery near TIDEL Park."
                                : "சென்னை வேளச்சேரி/OMR ஐடி பார்க் அருகிலுள்ள வீடுகளைப் பின்புலத்தில் பட்டியலிட்டுள்ளேன்.";
        filterArgs = ["Chennai", null, "2BHK", false, null];
      } else if (query.includes("kumbakonam")) {
        botText = lang === "en" ? "Filtering available rooms in Kumbakonam Hub right away."
                                : "கும்பகோணத்தில் கிடைக்கும் வீடுகளைப் பட்டியலிடுகிறேன்.";
        filterArgs = ["Kumbakonam", null, null, false, null];
      } else {
        botText = lang === "en" ? "I understood you! Let me show all verified vacancies in Tamil Nadu. Try refining with: 'Madurai 8000' or 'Chennai Near IT Park'."
                                : "புரிந்துகொண்டேன்! தமிழ்நாட்டில் உள்ள அனைத்து காலியிடங்களையும் காட்டுகிறேன். 'Coimbatore PG' அல்லது 'Chennai IT park' என்று தேடுங்கள்.";
        filterArgs = ["", null, null, false, null];
      }

      setMessages(prev => [...prev, { id: Date.now() + 1, text: botText, sender: "bot" }]);
      
      if (filterArgs) {
        onApplyFilter(...filterArgs);
      }
    }, 1200);
  };

  return (
    <div className="w-[320px] sm:w-[360px] h-[480px] rounded-3xl glass-card border border-brand-magenta/30 glow-brand flex flex-col shadow-2xl overflow-hidden relative">
      
      {/* Header */}
      <div className="p-4 bg-gradient-eye-catch text-white flex justify-between items-center shadow-lg">
        <div className="flex items-center space-x-2">
          <span className="text-xl animate-bounce inline-block">🤖</span>
          <div>
            <h4 className="font-black text-xs uppercase tracking-wider">VeeduBot</h4>
            <p className="text-[9px] font-extrabold text-brand-cyan tracking-widest uppercase">Bilingual Matcher</p>
          </div>
        </div>
        <button onClick={onClose} className="text-white hover:text-brand-magenta font-black px-1.5 py-0.5 rounded">✕</button>
      </div>

      {/* Messages */}
      <div ref={containerRef} className="flex-1 p-4 overflow-y-auto space-y-3 bg-slate-950/90 text-xs font-semibold leading-relaxed">
        {messages.map(m => (
          <div 
            key={m.id} 
            className={`p-3 rounded-2xl max-w-[85%] ${
              m.sender === "bot" 
                ? "bg-slate-900 border border-slate-800 text-slate-200 mr-auto rounded-tl-none" 
                : "bg-brand-magenta text-white ml-auto rounded-tr-none shadow-md shadow-brand-magenta/15"
            }`}
          >
            {m.text}
          </div>
        ))}
      </div>

      {/* Input Form */}
      <form onSubmit={handleSend} className="p-3 bg-slate-900 border-t border-slate-850 flex gap-2 shadow-inner">
        <input 
          type="text" 
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder={t("chatbotInputPlaceholder")}
          className="flex-1 bg-slate-950 border border-slate-800 text-xs font-semibold rounded-xl px-3 py-2.5 text-white outline-none focus:border-brand-magenta transition-all"
        />
        <button type="submit" className="p-2.5 px-3.5 rounded-xl bg-gradient-eye-catch text-white font-extrabold text-xs shadow-md">
          ➤
        </button>
      </form>

    </div>
  );
}

// ==========================================
// ADMIN LOGIN COMPONENT
// ==========================================
function AdminLoginPage({ lang, t, adminPassword, setAdminPassword, adminPasswordError, handleAdminLogin, setPage }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    handleAdminLogin(adminPassword);
  };

  return (
    <div className="max-w-md mx-auto mt-12 p-8 rounded-3xl glass-card border border-brand-cyan/30 shadow-2xl">
      <div className="text-center mb-8">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-cyan to-brand-violet flex items-center justify-center mx-auto mb-4 shadow-lg shadow-brand-cyan/30">
          <span className="text-3xl">🔐</span>
        </div>
        <h1 className="text-2xl font-black text-white uppercase tracking-wider">Admin Access</h1>
        <p className="text-xs text-slate-400 font-semibold mt-2">Enter password to access admin dashboard</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">Password</label>
          <input 
            type="password"
            value={adminPassword}
            onChange={(e) => setAdminPassword(e.target.value)}
            placeholder="Enter admin password"
            className="w-full bg-slate-950 border border-slate-800 text-white placeholder-slate-600 rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-brand-cyan/50 focus:border-brand-cyan transition-all"
            autoFocus
          />
          {adminPasswordError && (
            <p className="text-red-400 text-xs font-bold mt-2 flex items-center space-x-1">
              <span>⚠️</span> <span>{adminPasswordError}</span>
            </p>
          )}
        </div>

        <button 
          type="submit"
          className="w-full bg-gradient-to-r from-brand-cyan to-brand-violet text-white font-extrabold py-3 rounded-xl transition-all shadow-lg hover:shadow-xl uppercase text-sm tracking-wider"
        >
          🔓 Unlock Admin Panel
        </button>

        <button 
          type="button"
          onClick={() => setPage("home")}
          className="w-full bg-slate-800 text-slate-300 font-extrabold py-2 rounded-xl transition-all hover:bg-slate-700 uppercase text-xs tracking-wider"
        >
          ← Back to Home
        </button>
      </form>

      <div className="mt-6 p-4 bg-slate-950/50 border border-slate-800 rounded-xl">
        <p className="text-[11px] text-slate-400 text-center">
          <strong className="text-slate-300">Demo Password:</strong> Admin123
        </p>
      </div>
    </div>
  );
}

// ==========================================
// ADMIN DASHBOARD COMPONENT
// ==========================================
function AdminDashboard({ lang, t, properties, setProperties, bookings, setBookings, handleAdminLogout }) {
  const [adminPage, setAdminPage] = useState("overview"); // "overview", "listings", "bookings", "reports"
  const [selectedPropertyId, setSelectedPropertyId] = useState(null);

  const totalListings = properties.length;
  const activeBookings = bookings.filter(b => b.status === "Pending").length;
  const verifiedOwners = properties.filter(p => p.verified).length;
  const spamReports = bookings.filter(b => b.status === "Rejected").length;

  const removeListing = (id) => {
    if (confirm("Are you sure you want to remove this listing?")) {
      setProperties(properties.filter(p => p.id !== id));
      setSelectedPropertyId(null);
    }
  };

  const approveListing = (id) => {
    setProperties(properties.map(p => 
      p.id === id ? { ...p, verified: true } : p
    ));
  };

  const rejectBooking = (bookingId) => {
    setBookings(bookings.map(b =>
      b.id === bookingId ? { ...b, status: "Rejected" } : b
    ));
  };

  const approveBooking = (bookingId) => {
    setBookings(bookings.map(b =>
      b.id === bookingId ? { ...b, status: "Approved" } : b
    ));
  };

  return (
    <div className="space-y-8">
      {/* Admin Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black uppercase text-white flex items-center space-x-2">
            <span>⚙️</span> <span>Admin Dashboard</span>
          </h1>
          <p className="text-xs text-slate-400 font-semibold">Manage properties, bookings, and system integrity</p>
        </div>
        <button 
          onClick={handleAdminLogout}
          className="px-4 py-2 bg-red-600/20 text-red-400 hover:bg-red-600/30 border border-red-600/30 rounded-lg font-extrabold text-xs uppercase transition-all"
        >
          🚪 Logout
        </button>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Total Listings", value: totalListings, icon: "🏠", color: "brand-magenta" },
          { label: "Active Bookings", value: activeBookings, icon: "📅", color: "brand-cyan" },
          { label: "Verified Owners", value: verifiedOwners, icon: "✓", color: "emerald" },
          { label: "Spam Reports", value: spamReports, icon: "⚠️", color: "red" }
        ].map((stat, idx) => (
          <div key={idx} className="p-4 rounded-2xl glass-card border border-slate-800 text-center">
            <div className="text-2xl mb-2">{stat.icon}</div>
            <div className="text-2xl font-black text-brand-magenta">{stat.value}</div>
            <div className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Navigation Tabs */}
      <div className="flex gap-2 border-b border-slate-800 overflow-x-auto">
        {[
          { id: "overview", label: "📊 Overview" },
          { id: "listings", label: "🏠 Listings (" + totalListings + ")" },
          { id: "bookings", label: "📅 Bookings (" + activeBookings + ")" },
          { id: "reports", label: "🚨 Reports (" + spamReports + ")" }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setAdminPage(tab.id)}
            className={`px-4 py-3 font-extrabold text-xs uppercase tracking-wider transition-all whitespace-nowrap ${
              adminPage === tab.id 
                ? "text-brand-cyan border-b-2 border-brand-cyan" 
                : "text-slate-400 hover:text-slate-300"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Overview Tab */}
      {adminPage === "overview" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl glass-card border border-slate-800">
            <h3 className="font-black text-white uppercase mb-4 flex items-center space-x-2">
              <span>📈</span> <span>System Health</span>
            </h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-400">Listing Quality</span>
                <span className="text-brand-green font-bold">✓ 94% Verified</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Booking Success Rate</span>
                <span className="text-brand-magenta font-bold">78% Converted</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Spam Detection</span>
                <span className="text-brand-cyan font-bold">✓ Active</span>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-2xl glass-card border border-slate-800">
            <h3 className="font-black text-white uppercase mb-4 flex items-center space-x-2">
              <span>🎯</span> <span>Quick Actions</span>
            </h3>
            <div className="space-y-2">
              <button className="w-full text-left px-3 py-2 hover:bg-slate-800 rounded-lg transition-all text-sm text-slate-300 hover:text-white">
                📧 Send Newsletter
              </button>
              <button className="w-full text-left px-3 py-2 hover:bg-slate-800 rounded-lg transition-all text-sm text-slate-300 hover:text-white">
                🔍 Run Fraud Audit
              </button>
              <button className="w-full text-left px-3 py-2 hover:bg-slate-800 rounded-lg transition-all text-sm text-slate-300 hover:text-white">
                📊 Export Reports
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Listings Tab */}
      {adminPage === "listings" && (
        <div className="space-y-4">
          {properties.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {properties.map(prop => (
                <div key={`admin-list-${prop.id}`} className="p-4 rounded-xl border border-slate-800 bg-slate-900/40 hover:bg-slate-900/60 transition-all">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h4 className="font-bold text-white text-sm line-clamp-1">{prop.title}</h4>
                      <p className="text-[11px] text-slate-400">{prop.area}, {prop.district}</p>
                    </div>
                    {prop.verified && <span className="text-xs bg-green-600/20 text-green-400 px-2 py-1 rounded">✓ Verified</span>}
                  </div>
                  <div className="flex justify-between text-xs text-slate-300 mb-3">
                    <span>₹{prop.rent}/mo</span>
                    <span>{prop.bhk} • {prop.type}</span>
                  </div>
                  <div className="flex gap-2">
                    {!prop.verified && (
                      <button 
                        onClick={() => approveListing(prop.id)}
                        className="flex-1 px-2 py-1.5 bg-green-600/20 text-green-400 hover:bg-green-600/30 rounded text-xs font-bold uppercase transition-all"
                      >
                        ✓ Verify
                      </button>
                    )}
                    <button 
                      onClick={() => removeListing(prop.id)}
                      className="flex-1 px-2 py-1.5 bg-red-600/20 text-red-400 hover:bg-red-600/30 rounded text-xs font-bold uppercase transition-all"
                    >
                      ✕ Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 text-slate-400">
              <p className="text-sm">No listings to manage</p>
            </div>
          )}
        </div>
      )}

      {/* Bookings Tab */}
      {adminPage === "bookings" && (
        <div className="space-y-3">
          {bookings.length > 0 ? (
            bookings.map(booking => (
              <div key={`admin-booking-${booking.id}`} className="p-4 rounded-xl border border-slate-800 bg-slate-900/40">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <h4 className="font-bold text-white text-sm">{booking.tenantName}</h4>
                    <p className="text-xs text-slate-400">{booking.propertyTitle}</p>
                  </div>
                  <span className={`text-xs font-bold px-2 py-1 rounded ${
                    booking.status === "Pending" ? "bg-yellow-600/20 text-yellow-400" :
                    booking.status === "Approved" ? "bg-green-600/20 text-green-400" :
                    "bg-red-600/20 text-red-400"
                  }`}>
                    {booking.status}
                  </span>
                </div>
                <div className="text-xs text-slate-400 mb-3">
                  📞 {booking.tenantPhone} • ₹{booking.rent}/mo
                </div>
                {booking.status === "Pending" && (
                  <div className="flex gap-2">
                    <button 
                      onClick={() => approveBooking(booking.id)}
                      className="flex-1 px-2 py-1.5 bg-green-600/20 text-green-400 hover:bg-green-600/30 rounded text-xs font-bold uppercase"
                    >
                      ✓ Approve
                    </button>
                    <button 
                      onClick={() => rejectBooking(booking.id)}
                      className="flex-1 px-2 py-1.5 bg-red-600/20 text-red-400 hover:bg-red-600/30 rounded text-xs font-bold uppercase"
                    >
                      ✕ Reject
                    </button>
                  </div>
                )}
              </div>
            ))
          ) : (
            <div className="text-center py-12 text-slate-400">
              <p className="text-sm">No bookings</p>
            </div>
          )}
        </div>
      )}

      {/* Reports Tab */}
      {adminPage === "reports" && (
        <div className="p-6 rounded-2xl glass-card border border-slate-800">
          <h3 className="font-black text-white uppercase mb-4">Spam & Fraud Reports</h3>
          <div className="space-y-3">
            {bookings.filter(b => b.status === "Rejected").length > 0 ? (
              bookings.filter(b => b.status === "Rejected").map(report => (
                <div key={`report-${report.id}`} className="p-3 bg-red-600/10 border border-red-600/20 rounded-lg text-sm">
                  <div className="flex items-start space-x-3">
                    <span className="text-lg">🚨</span>
                    <div className="flex-1">
                      <p className="font-bold text-red-400">{report.tenantName}</p>
                      <p className="text-xs text-slate-400">Suspicious booking attempt on {report.propertyTitle}</p>
                      <p className="text-xs text-slate-500 mt-1">📞 {report.tenantPhone}</p>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-center text-slate-400 py-8">✓ No fraud reports detected</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// ==========================================
// RENDER INJECTION
// ==========================================
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
