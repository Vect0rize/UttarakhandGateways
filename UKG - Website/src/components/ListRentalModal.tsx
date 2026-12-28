import React, { useState, useEffect, useMemo, useRef } from 'react';
import { RoomCountInput } from './RoomCountInput';
import { 
  X, 
  Building2, 
  MapPin, 
  IndianRupee, 
  Home, 
  ShieldCheck, 
  Phone, 
  Mail, 
  User, 
  Sparkles,
  Camera,
  CheckCircle2,
  AlertTriangle,
  Video,
  Key,
  Calendar,
  Layers,
  Zap,
  Droplets,
  Car,
  Wifi,
  Eye,
  Shield,
  Loader2,
  Trash2,
  Lock,
  Check,
  Plus,
  RotateCcw,
  ChevronDown
} from 'lucide-react';
import { Property, PropertyCategory, PropertyType, UttarakhandCity } from '../types';
import { CITIES } from '../data/properties';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { compressAndNormalizeImage, moderateImageWithAI, validateUploadFile } from '../utils/imageModeration';
import { formatEnhancedDescription } from '../utils/descriptionEnhancer';
import { resolveApiUrl } from '../config/apiConfig';
import { LegalPolicyId } from '../data/legalPolicies';
import {
  AREA_UNITS,
  AreaUnit,
  formatAreaValueWithUnit,
  getAreaUnitConfig,
  isLandOrPlotType,
} from '../utils/areaUnits';

interface ListRentalModalProps {
  isOpen: boolean;
  onClose: () => void;
  onRentalUploaded: (property: Property) => void;
  onOpenLegalPolicy?: (policyId: LegalPolicyId) => void;
}

export type RentalFrequency = 'month' | 'quarter' | 'year';

export type FurnishingStatus = 'Furnished' | 'Semi-Furnished' | 'Unfurnished';

export type TenantPreference = 'Anyone' | 'Family Only' | 'Working Professionals' | 'Bachelors' | 'Corporate / Company';

type RentalCategory = 'Residential' | 'Commercial' | 'Land/Plot';

const RENTAL_PRESET_AMENITIES = [
  '24/7 Water Supply',
  'Electricity / Power Backup',
  'Dedicated Car Parking',
  'Modular Kitchen',
  'High-Speed Wi-Fi / Fiber',
  'Mountain & Valley View',
  'Geyser / Hot Water',
  '24x7 Security & CCTV',
  'Wide Pitch / Paved Road Access',
];

export const ListRentalModal: React.FC<ListRentalModalProps> = ({
  isOpen,
  onClose,
  onRentalUploaded,
  onOpenLegalPolicy,
}) => {
  const { isHindi } = useLanguage();
  const { currentUser, openAuthModal } = useAuth();

  // Category & Property Type State
  const [rentalCategory, setRentalCategory] = useState<RentalCategory>('Residential');
  const [propertySubtype, setPropertySubtype] = useState<string>('Flat');

  // Basic Information
  const [title, setTitle] = useState('');
  const [bedrooms, setBedrooms] = useState<number>(0);
  const [bathrooms, setBathrooms] = useState<number>(0);
  const [furnishing, setFurnishing] = useState<FurnishingStatus | ''>('');
  const [tenantPreference, setTenantPreference] = useState<TenantPreference | ''>('');
  const [availableFrom, setAvailableFrom] = useState<string>('');

  // Size
  const [areaValue, setAreaValue] = useState<string>('');
  const [areaUnit, setAreaUnit] = useState<AreaUnit>('sqft');

  // Rental Pricing & Frequency (Month / Quarter / Year)
  const [rentPriceInput, setRentPriceInput] = useState<string>('');
  const [rentalFrequency, setRentalFrequency] = useState<RentalFrequency>('month');
  const [securityDeposit, setSecurityDeposit] = useState<string>('');
  const [collapsedSections, setCollapsedSections] = useState<Record<number, boolean>>({});
  const toggleSection = (num: number) =>
    setCollapsedSections((prev) => ({ ...prev, [num]: !prev[num] }));
  const ensureSectionOpen = (num: number) =>
    setCollapsedSections((prev) => (prev[num] ? { ...prev, [num]: false } : prev));

  // Location
  const [city, setCity] = useState<UttarakhandCity>('Dehradun');
  const [localityAddress, setLocalityAddress] = useState('');
  const [landmark, setLandmark] = useState('');

  // Media & Images
  const [imageUrls, setImageUrls] = useState<string[]>([]);
  const [videoUrl, setVideoUrl] = useState('');
  const videoFileInputRef = useRef<HTMLInputElement>(null);
  const [isScanningImages, setIsScanningImages] = useState(false);
  const [scanProgress, setScanProgress] = useState<{ current: number; total: number; filename?: string } | null>(null);
  const [scanNotice, setScanNotice] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Amenities: Presets + Other text box
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
  const [otherAmenity, setOtherAmenity] = useState('');
  const [taglineInput, setTaglineInput] = useState('');
  const [description, setDescription] = useState('');
  const [isEnhancingDesc, setIsEnhancingDesc] = useState(false);
  const [prevDescription, setPrevDescription] = useState<string | null>(null);
  const [descEnhanceNotice, setDescEnhanceNotice] = useState<string | null>(null);

  // Landlord / Seller Info
  const [sellerName, setSellerName] = useState(currentUser?.username || '');
  const [sellerPhone, setSellerPhone] = useState('');
  const [sellerType, setSellerType] = useState<'Owner' | 'Broker'>('Owner');

  useEffect(() => {
    if (currentUser?.username && (!sellerName.trim() || sellerName.trim().toLowerCase() === 'amit1986.delhi')) {
      setSellerName(currentUser.username);
    }
  }, [currentUser?.username]);

  const [formSubmitted, setFormSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Synchronize subtype options based on Category (Zero slashes: 1 clean type in 1 option)
  const subtypeOptions = useMemo(() => {
    if (rentalCategory === 'Residential') {
      return [
        'House',
        'Villa',
        'Flat',
        'Apartment',
        'Cottage',
        'Homestay',
        'Studio',
        'Penthouse',
        'Duplex',
        'Farmhouse',
        'PG',
        'Hostel'
      ];
    }
    if (rentalCategory === 'Commercial') {
      return [
        'Shop',
        'Showroom',
        'Office Space',
        'Hotel',
        'Resort',
        'Restaurant',
        'Cafe',
        'Warehouse',
        'Industrial Space'
      ];
    }
    return [
      'Agricultural Land',
      'Commercial Plot',
      'Residential Plot'
    ];
  }, [rentalCategory]);

  const isLandOrPlot = rentalCategory === 'Land/Plot' || isLandOrPlotType(propertySubtype);

  // Unit conversion
  const enteredAreaNum = parseFloat(areaValue) || 0;
  const unitConfig = getAreaUnitConfig(areaUnit);
  const numericAreaSqFt = Math.round(enteredAreaNum * unitConfig.toSqFt);

  // Numeric Rent Calculations
  const numericRent = parseFloat(rentPriceInput) || 0;

  // Monthly equivalent for standard database sorting and filtering
  const monthlyEquivalentPrice = useMemo(() => {
    if (rentalFrequency === 'month') return numericRent;
    if (rentalFrequency === 'quarter') return Math.round(numericRent / 3);
    if (rentalFrequency === 'year') return Math.round(numericRent / 12);
    return numericRent;
  }, [numericRent, rentalFrequency]);

  // Price Display label
  const formattedPriceDisplay = useMemo(() => {
    const formatted = `₹${numericRent.toLocaleString('en-IN')}`;
    if (rentalFrequency === 'month') {
      return isHindi ? `${formatted} / माह` : `${formatted} / month`;
    }
    if (rentalFrequency === 'quarter') {
      return isHindi ? `${formatted} / तिमाही (Quarter)` : `${formatted} / quarter`;
    }
    return isHindi ? `${formatted} / वर्ष (Year)` : `${formatted} / year`;
  }, [numericRent, rentalFrequency, isHindi]);

  const handleToggleAmenity = (amenity: string) => {
    setSelectedAmenities(prev => 
      prev.includes(amenity) ? prev.filter(a => a !== amenity) : [...prev, amenity]
    );
  };

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawFiles = e.target.files;
    if (!rawFiles || rawFiles.length === 0) return;

    const files = Array.from(rawFiles);
    if (files.length === 0) return;

    setIsScanningImages(true);
    setScanNotice(null);
    const approvedBatch: string[] = [];

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const check = validateUploadFile(file, 'image', isHindi);
      if (!check.valid) {
        setScanNotice(check.error || 'File exceeds 20 MB limit or is an unsupported format.');
        continue;
      }
      setScanProgress({ current: i + 1, total: files.length, filename: file.name });

      try {
        const compressedBase64 = await compressAndNormalizeImage(file, 1200, 0.8);
        const modResult = await moderateImageWithAI(compressedBase64, file.name);

        if (modResult.isSafe && !modResult.isNSFW) {
          approvedBatch.push(compressedBase64);
        } else {
          setScanNotice(modResult.reason || 'One or more images did not pass safety moderation.');
        }
      } catch {
        const fallback = await compressAndNormalizeImage(file, 1200, 0.8);
        approvedBatch.push(fallback);
      }
    }

    if (approvedBatch.length > 0) {
      setImageUrls(prev => [...approvedBatch, ...prev]);
    }
    setIsScanningImages(false);
    setScanProgress(null);
  };

  const handleRemovePhoto = (idx: number) => {
    setImageUrls(prev => prev.filter((_, i) => i !== idx));
  };

  const handleVideoFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const check = validateUploadFile(file, 'video', isHindi);
    if (!check.valid) {
      setErrorMessage(check.error || 'Video exceeds 20 MB limit.');
      e.target.value = '';
      return;
    }
    const url = URL.createObjectURL(file);
    setVideoUrl(url);
  };

  const handleEnhanceDescription = async () => {
    if (!description.trim() || isEnhancingDesc) return;
    if (description.trim().length < 5) {
      alert(isHindi ? 'कृपया सुधारने से पहले रेंटल प्रॉपर्टी के बारे में कुछ विवरण लिखें।' : 'Please enter a few details about your rental property first before enhancing.');
      return;
    }

    setIsEnhancingDesc(true);
    setDescEnhanceNotice(null);

    const meta = {
      title: title.trim(),
      location: localityAddress.trim(),
      city: city.trim(),
      propertyType: propertySubtype,
      amenities: selectedAmenities,
      language: isHindi ? 'hi' : 'en',
    };

    try {
      const res = await fetch(resolveApiUrl('/api/enhance-description'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          description: description.trim(),
          ...meta,
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (data?.success && data?.enhancedDescription && data.enhancedDescription.trim() !== description.trim()) {
        setPrevDescription(description);
        setDescription(data.enhancedDescription);
        setDescEnhanceNotice(isHindi ? '✨ AI द्वारा प्रस्तुति सुधारी गई (कोई नई जानकारी नहीं जोड़ी गई)' : '✨ Presentation refined with AI (no extra info added)');
      } else {
        const clientEnhanced = formatEnhancedDescription(description.trim(), meta);
        setPrevDescription(description);
        setDescription(clientEnhanced);
        setDescEnhanceNotice(isHindi ? '✨ प्रस्तुति सुधारी गई (मुख्य बिंदु और प्रारूप)' : '✨ Presentation refined (structured highlights & layout)');
      }
    } catch {
      const clientEnhanced = formatEnhancedDescription(description.trim(), meta);
      setPrevDescription(description);
      setDescription(clientEnhanced);
      setDescEnhanceNotice(isHindi ? '✨ प्रस्तुति सुधारी गई (मुख्य बिंदु और प्रारूप)' : '✨ Presentation refined (structured highlights & layout)');
    } finally {
      setIsEnhancingDesc(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!title.trim()) {
      ensureSectionOpen(2);
      setErrorMessage(isHindi ? 'कृपया प्रॉपर्टी का शीर्षक दर्ज करें।' : 'Please enter a property title.');
      return;
    }
    if (enteredAreaNum <= 0 || numericAreaSqFt <= 0 || !areaUnit) {
      ensureSectionOpen(3);
      setErrorMessage(isHindi ? 'कृपया प्रॉपर्टी का मान्य क्षेत्रफल और माप इकाई दर्ज करें।' : 'Please enter a valid property area value and unit.');
      return;
    }
    if (numericRent <= 0) {
      ensureSectionOpen(4);
      setErrorMessage(isHindi ? 'कृपया वैध किराया राशि दर्ज करें।' : 'Please enter a valid rental amount.');
      return;
    }
    if (!sellerName.trim()) {
      ensureSectionOpen(8);
      setErrorMessage(isHindi ? 'कृपया मालिक / ब्रोकर का नाम दर्ज करें।' : 'Please enter the owner or broker name.');
      return;
    }
    if (!sellerPhone.trim() || sellerPhone.trim().replace(/\D/g, '').length < 10) {
      ensureSectionOpen(8);
      setErrorMessage(isHindi ? 'कृपया वैध 10-अंकीय संपर्क फ़ोन नंबर दर्ज करें (अनिवार्य)।' : 'Please enter a valid 10-digit contact phone number (Compulsory).');
      return;
    }

    const effectiveImages = imageUrls.length > 0 ? imageUrls : [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80'
    ];

    const parsedHighlights = taglineInput
      .split(',')
      .map(t => t.trim())
      .filter(Boolean);

    // Map rentalCategory to PropertyCategory standard
    const mappedCategory: PropertyCategory = 
      rentalCategory === 'Commercial' ? 'Commercial' : 
      rentalCategory === 'Land/Plot' ? 'Agriculture' : 'Residential';

    // Map to PropertyType (Support separated types without slashes)
    let mappedType: PropertyType = 'Rent/Lease';
    if (propertySubtype === 'PG') mappedType = 'PG';
    else if (propertySubtype === 'Hostel') mappedType = 'Hostel';
    else if (propertySubtype === 'House') mappedType = 'House';
    else if (propertySubtype === 'Villa') mappedType = 'Villa';
    else if (propertySubtype === 'Flat') mappedType = 'Flat';
    else if (propertySubtype === 'Apartment') mappedType = 'Apartment';
    else if (propertySubtype === 'Cottage') mappedType = 'Cottage';
    else if (propertySubtype === 'Homestay') mappedType = 'Homestay';
    else if (propertySubtype === 'Studio') mappedType = 'Studio';
    else if (propertySubtype === 'Penthouse') mappedType = 'Penthouse';
    else if (propertySubtype === 'Duplex') mappedType = 'Duplex';
    else if (propertySubtype === 'Farmhouse') mappedType = 'Farmhouse';
    else if (propertySubtype === 'Shop') mappedType = 'Shop';
    else if (propertySubtype === 'Showroom') mappedType = 'Showroom';
    else if (propertySubtype === 'Office Space') mappedType = 'Office';
    else if (propertySubtype === 'Hotel') mappedType = 'Hotel';
    else if (propertySubtype === 'Resort') mappedType = 'Resort';
    else if (propertySubtype === 'Restaurant') mappedType = 'Restaurant';
    else if (propertySubtype === 'Cafe') mappedType = 'Cafe';
    else if (propertySubtype === 'Warehouse' || propertySubtype === 'Industrial Space') mappedType = 'Warehouse';
    else if (propertySubtype.includes('Plot')) mappedType = 'Plot';
    else if (propertySubtype.includes('Land')) mappedType = 'Land';

    // Combine preset amenities + other custom amenity
    const finalAmenities = [
      ...selectedAmenities,
      ...(otherAmenity.trim() ? [otherAmenity.trim()] : [])
    ];

    const newRentalProperty: Property = {
      id: `rental-prop-${Date.now()}-${Math.random().toString(36).substr(2, 6)}`,
      title: title.trim(),
      tagline: parsedHighlights[0] || (isHindi ? 'सत्यापित रेंटल प्रॉपर्टी (कोई प्लेटफॉर्म शुल्क नहीं)' : 'Verified Rental Property (NO PLATFORM FEE)'),
      type: mappedType,
      category: mappedCategory,
      price: monthlyEquivalentPrice,
      priceDisplay: formattedPriceDisplay,
      location: localityAddress.trim() ? `${localityAddress.trim()}, ${city}` : city,
      city,
      region: ['Dehradun', 'Mussoorie', 'Rishikesh', 'Haridwar', 'Devprayag', 'Uttarkashi', 'Chakrata', 'Dhanaulti', 'Kanatal', 'Tehri Garhwal', 'Rudraprayag', 'Kotdwar'].includes(city) ? 'Garhwal' : 'Kumaon',
      areaSqFt: numericAreaSqFt,
      areaValue: enteredAreaNum > 0 ? enteredAreaNum : undefined,
      areaDisplay: enteredAreaNum > 0 ? formatAreaValueWithUnit(enteredAreaNum, areaUnit, false) : '',
      areaUnit: areaUnit,
      pricingUnit: rentalFrequency === 'month' ? 'Per Month' : rentalFrequency === 'quarter' ? 'Per Quarter' : 'Per Year',
      configuration: isLandOrPlot 
        ? (enteredAreaNum > 0 ? `${formatAreaValueWithUnit(enteredAreaNum, areaUnit, false)} Lease Plot` : propertySubtype)
        : propertySubtype.includes('PG')
        ? `${bedrooms > 1 ? `${bedrooms}-Sharing` : 'Single Room'} PG${furnishing ? ` (${furnishing})` : ''}`
        : bedrooms === 0
        ? `${propertySubtype}${furnishing ? ` (${furnishing})` : ''}`
        : `${bedrooms} BHK ${propertySubtype}${furnishing ? ` (${furnishing})` : ''}`,
      bedrooms: isLandOrPlot || rentalCategory === 'Commercial' ? 0 : bedrooms,
      bathrooms: isLandOrPlot ? 0 : bathrooms,
      possession: availableFrom ? (availableFrom === 'Immediate' ? 'Immediate Move-in' : `Available ${availableFrom}`) : undefined,
      reraStatus: 'Verified Rental Agreement',
      images: effectiveImages,
      videoUrl: videoUrl.trim() || undefined,
      description: description.trim() || (isHindi 
        ? `उत्तराखंड में किराये हेतु उत्तम संपत्ति।${furnishing ? ` सुसज्जित: ${furnishing}.` : ''}${tenantPreference ? ` प्राथमिकता: ${tenantPreference}.` : ''}${securityDeposit ? ` सुरक्षा जमा: ₹${securityDeposit}.` : ''}` 
        : `Well-maintained rental in ${city}.${furnishing ? ` Furnishing: ${furnishing}.` : ''}${tenantPreference ? ` Preferred Tenants: ${tenantPreference}.` : ''}${securityDeposit ? ` Security Deposit: ₹${securityDeposit}.` : ''} NO PLATFORM FEE.`),
      highlights: parsedHighlights.length > 0 ? parsedHighlights : [
        'NO PLATFORM FEE',
        ...(isLandOrPlot || !furnishing ? [] : [furnishing]),
        ...(tenantPreference ? [`${tenantPreference} Welcome`] : []),
      ],
      amenities: isLandOrPlot ? [] : finalAmenities,
      furnishing: isLandOrPlot || !furnishing ? undefined : furnishing,
      sellerName: (sellerType === 'Owner' && currentUser?.username)
        ? currentUser.username
        : (sellerName.trim() || currentUser?.username || (sellerType === 'Broker' ? 'Verified Rental Broker' : 'Direct Property Owner')),
      sellerPhone: sellerPhone.trim(),
      sellerType: sellerType,
      ownerId: currentUser?.id || `guest-${Date.now()}`,
      ownerContact: sellerPhone.trim() || currentUser?.contact,
      ownerUsername: (sellerType === 'Owner' && currentUser?.username)
        ? currentUser.username
        : (currentUser?.username || sellerName.trim() || 'Property Owner'),
      isSold: false,
      isAvailableForRent: true,
      purpose: 'rent',
      roadAccess: '20 ft Motorable Road',
      waterSource: '24/7 Water Supply Connection',
      views: 0,
      shares: 0,
      inquiries: 0,
      createdAt: new Date().toISOString(),
    };

    setFormSubmitted(true);
    setTimeout(() => {
      onRentalUploaded(newRentalProperty);
      onClose();
      setFormSubmitted(false);
    }, 1200);
  };

  if (!isOpen) return null;

  if (isOpen && !currentUser) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
        <div className="w-full max-w-md bg-white dark:bg-[#07241a] rounded-3xl p-6 sm:p-7 shadow-2xl border-2 border-teal-500 dark:border-teal-600 text-center space-y-4 animate-in zoom-in-95">
          <div className="w-16 h-16 rounded-2xl bg-teal-100 dark:bg-teal-950/80 text-teal-600 dark:text-teal-400 flex items-center justify-center mx-auto shadow-sm">
            <Lock className="w-8 h-8" />
          </div>
          <div>
            <h3 className="text-xl font-black text-slate-900 dark:text-white">
              {isHindi ? 'किराये की संपत्ति लिस्ट करने हेतु लॉगिन आवश्यक है' : 'Login Required to List Rental'}
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
              {isHindi 
                ? 'कोई प्लेटफॉर्म शुल्क नहीं के साथ किरायेदार खोजने हेतु कृपया अपने ईमेल (ओटीपी) से लॉगिन करें।' 
                : 'Please log in with your email via OTP to list a rental property with NO PLATFORM FEE.'}
            </p>
          </div>
          <div className="flex gap-2.5 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3 rounded-xl border border-slate-300 dark:border-slate-700 font-bold text-xs hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 transition-colors"
            >
              {isHindi ? 'रद्द करें' : 'Cancel'}
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                openAuthModal('login', isHindi ? 'किराये की संपत्ति लिस्ट करने हेतु कृपया ईमेल (ओटीपी) से लॉगिन करें।' : 'Please log in with your email via OTP to list a property.');
              }}
              className="flex-1 py-3 rounded-xl bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white font-extrabold text-xs shadow-md transition-all active:scale-95"
            >
              {isHindi ? 'ईमेल OTP से लॉगिन' : 'Log In via Email OTP'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="w-full max-w-4xl max-h-[92vh] bg-white dark:bg-[#07241a] rounded-3xl shadow-2xl border-2 border-teal-500/80 dark:border-teal-700 flex flex-col overflow-hidden text-left"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header: Organized Dedicated Rental Branding */}
        <div className="p-5 sm:p-6 bg-gradient-to-r from-teal-900 via-emerald-900 to-slate-950 text-white flex items-center justify-between shrink-0 shadow-md border-b border-teal-700/50">
          <div className="flex items-center gap-3">
            <span className="p-2.5 rounded-2xl bg-teal-500/20 border border-teal-400/30 text-teal-300 shadow-sm shrink-0">
              <Key className="w-5 h-5 text-teal-300" />
            </span>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="text-lg sm:text-xl font-black tracking-tight text-white">
                  {isHindi ? 'किराये हेतु लिस्ट करें' : 'List Your Rental'}
                </h3>
                <span className="text-[10px] uppercase font-black px-2.5 py-0.5 rounded-full bg-teal-400 text-teal-950 shadow-xs">
                  NO PLATFORM FEE
                </span>
                <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-200 border border-emerald-400/30 hidden sm:inline-block">
                  Rent Only
                </span>
              </div>
              <p className="text-xs text-teal-100/80 mt-0.5">
                {isHindi 
                  ? 'मासिक, तिमाही या वार्षिक किराये हेतु सीधे सत्यापित किरायेदारों से जुड़ें।' 
                  : 'Direct tenant connection for flats, cottages, PG, shops, or land across Uttarakhand.'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer shrink-0 ml-2"
            title={isHindi ? 'बंद करें' : 'Close'}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-7 space-y-6">
          {formSubmitted ? (
            <div className="py-14 text-center space-y-3">
              <div className="w-16 h-16 rounded-full bg-teal-100 dark:bg-teal-900/60 text-teal-600 dark:text-teal-300 flex items-center justify-center mx-auto shadow-md animate-bounce">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h4 className="text-2xl font-bold text-slate-900 dark:text-white">
                {isHindi ? 'रेंटल प्रॉपर्टी सफलतापूर्वक लिस्ट हो गई!' : 'Rental Property Listed Successfully!'}
              </h4>
              <p className="text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto">
                {isHindi 
                  ? 'आपकी रेंटल प्रॉपर्टी अब लाइव है। किरायेदार सीधे आपसे संपर्क कर सकते हैं।' 
                  : 'Your rental listing is now live in the Uttarakhand rental catalog with NO PLATFORM FEE.'}
              </p>
            </div>
          ) : (
            <form noValidate onSubmit={handleSubmit} className="space-y-6">
              
              {errorMessage && (
                <div className="p-3.5 rounded-2xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-900 flex items-center gap-2 text-xs font-semibold text-rose-800 dark:text-rose-200">
                  <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {/* PROMINENT OWNER VS BROKER CHOICE */}
              <div className="p-4 sm:p-5 rounded-2xl bg-teal-50/80 dark:bg-teal-950/40 border-2 border-teal-300 dark:border-teal-700/80 space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                    <User className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                    <span>{isHindi ? 'आप इस किराये की प्रॉपर्टी के क्या हैं? (मालिक या ब्रोकर) *' : 'Are you an Owner or a Broker? *'}</span>
                  </label>
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-teal-200 dark:bg-teal-900 text-teal-900 dark:text-teal-100">
                    Required
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setSellerType('Owner')}
                    className={`p-3.5 sm:p-4 rounded-xl border-2 text-left transition-all cursor-pointer flex items-center gap-3.5 ${
                      sellerType === 'Owner'
                        ? 'border-teal-600 bg-white dark:bg-[#07241a] ring-2 ring-teal-500/30 shadow-md'
                        : 'border-slate-200 dark:border-slate-700 bg-white/70 dark:bg-slate-900/60 hover:border-teal-300 opacity-80'
                    }`}
                  >
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-lg shrink-0 ${
                      sellerType === 'Owner' ? 'bg-teal-600 text-white' : 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                    }`}>
                      👤
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs sm:text-sm font-black text-slate-900 dark:text-white flex items-center gap-1.5">
                        <span>{isHindi ? 'मैं मकान मालिक हूँ' : 'I am the Property Owner'}</span>
                        <span className="text-[9px] font-extrabold text-teal-700 dark:text-teal-300 bg-teal-100 dark:bg-teal-950 px-1.5 py-0.2 rounded-md">NO PLATFORM FEE</span>
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                        {isHindi ? 'मकान मालिक / सीधा मालिकाना हक' : 'Direct property owner / landlord'}
                      </div>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSellerType('Broker')}
                    className={`p-3.5 sm:p-4 rounded-xl border-2 text-left transition-all cursor-pointer flex items-center gap-3.5 ${
                      sellerType === 'Broker'
                        ? 'border-blue-600 bg-white dark:bg-[#07202c] ring-2 ring-blue-500/30 shadow-md'
                        : 'border-slate-200 dark:border-slate-700 bg-white/70 dark:bg-slate-900/60 hover:border-blue-300 opacity-80'
                    }`}
                  >
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-lg shrink-0 ${
                      sellerType === 'Broker' ? 'bg-blue-600 text-white' : 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                    }`}>
                      🏢
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs sm:text-sm font-black text-slate-900 dark:text-white flex items-center gap-1.5">
                        <span>{isHindi ? 'मैं ब्रोकर हूँ' : 'I am a Broker'}</span>
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                        {isHindi ? 'अधिकृत रेंटल ब्रोकर' : 'Authorized rental broker'}
                      </div>
                    </div>
                  </button>
                </div>
              </div>

              {/* SECTION 1: ORGANIZED RENTAL CATEGORY TAB HEADER */}
              <div className="space-y-3">
                <button
                  type="button"
                  onClick={() => toggleSection(1)}
                  aria-expanded={!collapsedSections[1]}
                  className="w-full flex items-center justify-between cursor-pointer text-left"
                >
                  <h4 className="text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300 flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5" />
                    <span>1. Rental Category & Property Type</span>
                  </h4>
                  <span className="flex items-center gap-2">
                    <span className="text-[11px] font-semibold text-teal-700 dark:text-teal-300 bg-teal-50 dark:bg-teal-950/70 px-2 py-0.5 rounded-md border border-teal-200 dark:border-teal-800">
                      Category Selection
                    </span>
                    <ChevronDown className={`w-4 h-4 text-teal-700 dark:text-teal-300 transition-transform duration-200 ${collapsedSections[1] ? '' : 'rotate-180'}`} />
                  </span>
                </button>

                <div className={collapsedSections[1] ? 'hidden' : 'space-y-3'}>
                {/* Clean Organized Segmented Tab Header */}
                <div className="bg-slate-100 dark:bg-slate-900/90 p-1.5 rounded-2xl border border-slate-200 dark:border-slate-800 grid grid-cols-3 gap-1.5 shadow-inner">
                  <button
                    type="button"
                    onClick={() => {
                      setRentalCategory('Residential');
                      setPropertySubtype('House');
                    }}
                    className={`py-2.5 px-3 rounded-xl font-bold text-xs sm:text-sm transition-all cursor-pointer flex flex-col sm:flex-row items-center justify-center gap-1.5 sm:gap-2 text-center sm:text-left ${
                      rentalCategory === 'Residential'
                        ? 'bg-teal-600 text-white shadow-md shadow-teal-700/25 ring-2 ring-teal-400/40'
                        : 'bg-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-white/60 dark:hover:bg-slate-800/60'
                    }`}
                  >
                    <Home className="w-4 h-4 shrink-0" />
                    <div>
                      <div className="leading-tight">Residential</div>
                      <div className="text-[10px] font-normal opacity-85 hidden sm:block">Flats, Houses & PG</div>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setRentalCategory('Commercial');
                      setPropertySubtype('Shop');
                    }}
                    className={`py-2.5 px-3 rounded-xl font-bold text-xs sm:text-sm transition-all cursor-pointer flex flex-col sm:flex-row items-center justify-center gap-1.5 sm:gap-2 text-center sm:text-left ${
                      rentalCategory === 'Commercial'
                        ? 'bg-teal-600 text-white shadow-md shadow-teal-700/25 ring-2 ring-teal-400/40'
                        : 'bg-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-white/60 dark:hover:bg-slate-800/60'
                    }`}
                  >
                    <Building2 className="w-4 h-4 shrink-0" />
                    <div>
                      <div className="leading-tight">Commercial</div>
                      <div className="text-[10px] font-normal opacity-85 hidden sm:block">Shops & Offices</div>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setRentalCategory('Land/Plot');
                      setPropertySubtype('Agricultural Land');
                    }}
                    className={`py-2.5 px-3 rounded-xl font-bold text-xs sm:text-sm transition-all cursor-pointer flex flex-col sm:flex-row items-center justify-center gap-1.5 sm:gap-2 text-center sm:text-left ${
                      rentalCategory === 'Land/Plot'
                        ? 'bg-teal-600 text-white shadow-md shadow-teal-700/25 ring-2 ring-teal-400/40'
                        : 'bg-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-white/60 dark:hover:bg-slate-800/60'
                    }`}
                  >
                    <MapPin className="w-4 h-4 shrink-0" />
                    <div>
                      <div className="leading-tight">Plots & Land</div>
                      <div className="text-[10px] font-normal opacity-85 hidden sm:block">Leasehold Plots</div>
                    </div>
                  </button>
                </div>

                {/* Subtype Dropdown */}
                <div className="pt-1">
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Specific Property Type *
                  </label>
                  <select
                    value={propertySubtype}
                    onChange={(e) => setPropertySubtype(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500 font-medium cursor-pointer"
                  >
                    {subtypeOptions.map((sub) => (
                      <option key={sub} value={sub}>{sub}</option>
                    ))}
                  </select>
                </div>
              </div>
              </div>

              {/* SECTION 2: BASIC INFO & CONFIGURATION */}
              <div className="space-y-4 pt-4 border-t border-slate-200 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => toggleSection(2)}
                  aria-expanded={!collapsedSections[2]}
                  className="w-full flex items-center justify-between cursor-pointer text-left"
                >
                  <h4 className="text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300 flex items-center gap-1.5">
                    <Home className="w-3.5 h-3.5" />
                    <span>2. Rental Property Title & Configuration</span>
                  </h4>
                  <ChevronDown className={`w-4 h-4 text-teal-700 dark:text-teal-300 transition-transform duration-200 ${collapsedSections[2] ? '' : 'rotate-180'}`} />
                </button>

                <div className={collapsedSections[2] ? 'hidden' : 'space-y-4'}>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Rental Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. Fully Furnished 2 BHK Valley-View Flat on Rajpur Road, Dehradun"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {/* Bedrooms (BHK) */}
                  {!isLandOrPlot && (
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                        Bedrooms
                      </label>
                      <RoomCountInput
                        value={bedrooms}
                        onChange={setBedrooms}
                        disabled={rentalCategory === 'Commercial'}
                        placeholder="0"
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs sm:text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500 disabled:opacity-50"
                      />
                    </div>
                  )}

                  {/* Bathrooms */}
                  {!isLandOrPlot && (
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                        Bathrooms
                      </label>
                      <RoomCountInput
                        value={bathrooms}
                        onChange={setBathrooms}
                        placeholder="0"
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs sm:text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500 disabled:opacity-50"
                      />
                    </div>
                  )}

                  {/* Furnishing Status */}
                  {!isLandOrPlot && (
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                        Furnishing (Optional)
                      </label>
                      <select
                        value={furnishing}
                        onChange={(e) => setFurnishing(e.target.value as FurnishingStatus | '')}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500"
                      >
                        <option value="">Not specified (Optional)</option>
                        <option value="Furnished">Fully Furnished</option>
                        <option value="Semi-Furnished">Semi-Furnished</option>
                        <option value="Unfurnished">Unfurnished</option>
                      </select>
                    </div>
                  )}

                  {/* Preferred Tenants */}
                  <div className={isLandOrPlot ? 'col-span-2 sm:col-span-4' : ''}>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Preferred Tenants (Optional)
                    </label>
                    <select
                      value={tenantPreference}
                      onChange={(e) => setTenantPreference(e.target.value as TenantPreference | '')}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500"
                    >
                      <option value="">Not specified (Optional)</option>
                      <option value="Anyone">Anyone / All Welcome</option>
                      <option value="Family Only">Family Only</option>
                      <option value="Working Professionals">Working Professionals</option>
                      <option value="Bachelors">Bachelors / Students</option>
                      <option value="Corporate / Company">Company / Corporate Lease</option>
                    </select>
                  </div>
                </div>
                </div>
              </div>

              {/* SECTION 3: PROPERTY SIZE & DIMENSIONS */}
              <div className="space-y-4 pt-4 border-t border-slate-200 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => toggleSection(3)}
                  aria-expanded={!collapsedSections[3]}
                  className="w-full flex items-center justify-between cursor-pointer text-left"
                >
                  <h4 className="text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>3. Property Size & Land Area</span>
                  </h4>
                  <ChevronDown className={`w-4 h-4 text-teal-700 dark:text-teal-300 transition-transform duration-200 ${collapsedSections[3] ? '' : 'rotate-180'}`} />
                </button>

                <div className={collapsedSections[3] ? 'hidden' : 'space-y-4'}>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    {isHindi ? 'क्षेत्रफल (Area) *' : 'Area *'}
                  </label>
                  <div className="flex items-center rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 overflow-hidden focus-within:ring-2 focus-within:ring-teal-500">
                    <input
                      type="number"
                      required
                      min="1"
                      step="any"
                      value={areaValue}
                      onChange={(e) => setAreaValue(e.target.value)}
                      placeholder={isHindi ? 'क्षेत्रफल दर्ज करें (e.g. 1200)' : 'Enter area (e.g. 1200)'}
                      className="flex-1 min-w-0 px-3.5 py-2 bg-transparent text-xs sm:text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none"
                    />
                    <div className="h-5 w-px bg-slate-300 dark:bg-slate-700 shrink-0" />
                    <select
                      required
                      value={areaUnit}
                      onChange={(e) => setAreaUnit(e.target.value as AreaUnit)}
                      aria-label={isHindi ? 'माप की इकाई' : 'Area Unit'}
                      className="px-3 py-2 bg-slate-50 dark:bg-slate-800 text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none cursor-pointer shrink-0"
                    >
                      {AREA_UNITS.map((u) => (
                        <option key={u.value} value={u.value} className="bg-white dark:bg-slate-800 text-slate-900 dark:text-white">
                          {isHindi ? u.labelHi : u.labelEn}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {numericAreaSqFt > 0 && (
                  <div className="p-2.5 rounded-xl bg-teal-50/70 dark:bg-teal-950/40 border border-teal-200 dark:border-teal-900 text-xs text-teal-900 dark:text-teal-200 flex items-center justify-between">
                    <span>Equivalent Area:</span>
                    <span className="font-bold">
                      {numericAreaSqFt.toLocaleString('en-IN')} sq.ft • {Math.round(numericAreaSqFt / 9)} Gaj • {(numericAreaSqFt / 2160).toFixed(2)} Nali
                    </span>
                  </div>
                )}
                </div>
              </div>

              {/* SECTION 4: RENTAL PRICING STRUCTURE (MONTH, QUARTER, YEAR) */}
              <div className="space-y-4 pt-4 border-t border-slate-200 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => toggleSection(4)}
                  aria-expanded={!collapsedSections[4]}
                  className="w-full flex items-center justify-between cursor-pointer text-left"
                >
                  <h4 className="text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300 flex items-center gap-1.5">
                    <IndianRupee className="w-3.5 h-3.5" />
                    <span>4. Rental Price & Payment Cycle (Month / Quarter / Year)</span>
                  </h4>
                  <span className="flex items-center gap-2">
                    {numericRent > 0 && (
                      <span className="text-xs font-black text-teal-700 dark:text-teal-300">
                        {formattedPriceDisplay}
                      </span>
                    )}
                    <ChevronDown className={`w-4 h-4 text-teal-700 dark:text-teal-300 transition-transform duration-200 ${collapsedSections[4] ? '' : 'rotate-180'}`} />
                  </span>
                </button>

                <div className={collapsedSections[4] ? 'hidden' : 'p-4 rounded-2xl bg-teal-50/50 dark:bg-teal-950/30 border border-teal-200 dark:border-teal-800/80 space-y-4'}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Asking Rent */}
                    <div>
                      <label className="block text-xs font-bold text-slate-800 dark:text-slate-200 mb-1">
                        Rent Amount (₹) *
                      </label>
                      <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-xs">₹</span>
                        <input
                          type="number"
                          required
                          min="100"
                          step="any"
                          value={rentPriceInput}
                          onChange={(e) => setRentPriceInput(e.target.value)}
                          placeholder="Enter rent amount"
                          className="w-full pl-7 pr-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-black text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500"
                        />
                      </div>
                    </div>

                    {/* Rental Frequency: Month, Quarter, Year */}
                    <div>
                      <label className="block text-xs font-bold text-slate-800 dark:text-slate-200 mb-1">
                        Rental Frequency / Period *
                      </label>
                      <div className="grid grid-cols-3 gap-1.5">
                        {[
                          { id: 'month', label: 'Per Month', icon: '📅' },
                          { id: 'quarter', label: 'Per Quarter', icon: '📊' },
                          { id: 'year', label: 'Per Year', icon: '🗓️' },
                        ].map((freq) => (
                          <button
                            key={freq.id}
                            type="button"
                            onClick={() => setRentalFrequency(freq.id as RentalFrequency)}
                            className={`py-2 px-2 rounded-xl text-xs font-bold border transition-all cursor-pointer flex flex-col items-center justify-center ${
                              rentalFrequency === freq.id
                                ? 'bg-teal-700 text-white border-teal-600 shadow-sm'
                                : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-teal-50'
                            }`}
                          >
                            <span>{freq.icon}</span>
                            <span className="text-[11px] mt-0.5">{freq.label}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Security Deposit */}
                  <div className="pt-2 border-t border-teal-200/60 dark:border-teal-900/60">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                        Security Deposit (₹)
                      </label>
                      <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-xs">₹</span>
                        <input
                          type="number"
                          min="0"
                          value={securityDeposit}
                          onChange={(e) => setSecurityDeposit(e.target.value)}
                          placeholder="Enter security deposit"
                          className="w-full pl-7 pr-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* SECTION 5: ADDRESS & LOCATION */}
              <div className="space-y-4 pt-4 border-t border-slate-200 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => toggleSection(5)}
                  aria-expanded={!collapsedSections[5]}
                  className="w-full flex items-center justify-between cursor-pointer text-left"
                >
                  <h4 className="text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>5. Address & Location</span>
                  </h4>
                  <ChevronDown className={`w-4 h-4 text-teal-700 dark:text-teal-300 transition-transform duration-200 ${collapsedSections[5] ? '' : 'rotate-180'}`} />
                </button>

                <div className={collapsedSections[5] ? 'hidden' : 'space-y-4'}>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      City / Destination *
                    </label>
                    <select
                      value={city}
                      onChange={(e) => setCity(e.target.value as UttarakhandCity)}
                      className="w-full px-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs sm:text-sm font-semibold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500 cursor-pointer"
                    >
                      {CITIES.map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Locality / Colony / Sector (Optional)
                    </label>
                    <input
                      type="text"
                      value={localityAddress}
                      onChange={(e) => setLocalityAddress(e.target.value)}
                      placeholder="e.g. Rajpur Road, Near Silver City Mall / Jakhan"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Nearby Landmark / Road Access (Optional)
                  </label>
                  <input
                    type="text"
                    value={landmark}
                    onChange={(e) => setLandmark(e.target.value)}
                    placeholder="e.g. 5 mins walk to public transport, wide 30ft motorable road"
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>
                </div>
              </div>

              {/* SECTION 6: PHOTOS & MEDIA */}
              <div className="space-y-4 pt-4 border-t border-slate-200 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => toggleSection(6)}
                  aria-expanded={!collapsedSections[6]}
                  className="w-full flex items-center justify-between cursor-pointer text-left"
                >
                  <h4 className="text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300 flex items-center gap-1.5">
                    <Camera className="w-3.5 h-3.5" />
                    <span>6. Property Photos & Video Tour</span>
                  </h4>
                  <span className="flex items-center gap-2">
                    <span className="text-[11px] text-slate-400">
                      {imageUrls.length} photos ready
                    </span>
                    <ChevronDown className={`w-4 h-4 text-teal-700 dark:text-teal-300 transition-transform duration-200 ${collapsedSections[6] ? '' : 'rotate-180'}`} />
                  </span>
                </button>

                <div className={collapsedSections[6] ? 'hidden' : 'space-y-4'}>
                {/* Upload Action Card */}
                <div 
                  onClick={() => fileInputRef.current?.click()}
                  className="p-6 border-2 border-dashed border-teal-300 dark:border-teal-700/80 rounded-2xl bg-teal-50/40 dark:bg-teal-950/20 hover:bg-teal-50 dark:hover:bg-teal-950/40 transition-colors flex flex-col items-center justify-center text-center cursor-pointer group"
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={handleFileSelect}
                    className="hidden"
                  />
                  <div className="w-12 h-12 rounded-full bg-teal-600/10 text-teal-600 flex items-center justify-center group-hover:scale-110 transition-transform mb-2">
                    <Camera className="w-6 h-6" />
                  </div>
                  <span className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-200">
                    {isHindi ? 'तस्वीरें अपलोड करने हेतु क्लिक करें' : 'Click to Upload Rental Photos'}
                  </span>
                  <span className="text-[11px] text-slate-500 mt-0.5">
                    JPEG, PNG, WebP up to 10MB (AI Auto-moderated for family safety)
                  </span>
                </div>

                {/* Scanning indicator */}
                {isScanningImages && (
                  <div className="p-3 bg-teal-500/10 border border-teal-500/30 rounded-xl flex items-center gap-2.5 text-xs text-teal-900 dark:text-teal-200 animate-pulse">
                    <Loader2 className="w-4 h-4 animate-spin text-teal-600" />
                    <span>
                      {scanProgress ? `Scanning photo ${scanProgress.current} of ${scanProgress.total}...` : 'Scanning images for content safety...'}
                    </span>
                  </div>
                )}

                {scanNotice && (
                  <div className="p-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/50 border border-amber-200 text-xs text-amber-800 dark:text-amber-200">
                    {scanNotice}
                  </div>
                )}

                {/* Thumbnail Strip */}
                {imageUrls.length > 0 && (
                  <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                    {imageUrls.map((url, idx) => (
                      <div key={idx} className="relative aspect-video rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 group">
                        <img src={url} alt={`Rental ${idx + 1}`} className="w-full h-full object-cover" />
                        <button
                          type="button"
                          onClick={() => handleRemovePhoto(idx)}
                          className="absolute top-1 right-1 p-1 rounded-full bg-black/60 hover:bg-rose-600 text-white transition-colors cursor-pointer"
                          title="Remove photo"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {/* Direct Video Upload Section */}
                <div className="space-y-3 pt-3 border-t border-slate-200 dark:border-slate-800">
                  <div className="flex items-center justify-between">
                    <label className="block text-xs font-bold text-slate-800 dark:text-teal-200 flex items-center gap-1.5">
                      <Video className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                      <span>{isHindi ? 'प्रॉपर्टी वीडियो (वैकल्पिक)' : 'Property Video (Optional)'}</span>
                    </label>
                    <span className="text-[10px] text-teal-700 dark:text-teal-300 font-bold uppercase tracking-wider bg-teal-100/80 dark:bg-teal-950 px-2 py-0.5 rounded-md border border-teal-300 dark:border-teal-800">
                      Video Tour
                    </span>
                  </div>

                  <input
                    ref={videoFileInputRef}
                    type="file"
                    accept="video/mp4,video/webm,video/quicktime,video/*"
                    onChange={handleVideoFileSelect}
                    className="hidden"
                  />

                  {!videoUrl ? (
                    <button
                      type="button"
                      onClick={() => videoFileInputRef.current?.click()}
                      className="w-full py-3 px-4 rounded-xl border border-dashed border-teal-300 dark:border-teal-700 bg-teal-50/50 dark:bg-teal-950/20 hover:bg-teal-50 text-teal-800 dark:text-teal-200 text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer transition-colors"
                    >
                      <Video className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                      <span>{isHindi ? 'वीडियो फाइल अपलोड करें (.mp4, .mov)' : 'Upload Video (.mp4, .mov, .webm)'}</span>
                    </button>
                  ) : (
                    <div className="relative rounded-2xl overflow-hidden border border-teal-300 dark:border-teal-700 bg-black aspect-video max-w-sm">
                      <video src={videoUrl} controls className="w-full h-full object-contain" />
                      <button
                        type="button"
                        onClick={() => setVideoUrl('')}
                        className="absolute top-2 right-2 p-1.5 rounded-full bg-rose-600 text-white hover:bg-rose-700 transition-colors shadow-md cursor-pointer"
                        title="Remove video"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </div>
                </div>
              </div>

              {/* SECTION 7: RENTAL AMENITIES */}
              {!isLandOrPlot && (
                <div className="space-y-4 pt-4 border-t border-slate-200 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => toggleSection(7)}
                    aria-expanded={!collapsedSections[7]}
                    className="w-full flex items-center justify-between cursor-pointer text-left"
                  >
                    <h4 className="text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>7. Amenities & Facilities</span>
                    </h4>
                    <span className="flex items-center gap-2">
                      <span className="text-[11px] text-slate-400">
                        {selectedAmenities.length + (otherAmenity.trim() ? 1 : 0)} selected
                      </span>
                      <ChevronDown className={`w-4 h-4 text-teal-700 dark:text-teal-300 transition-transform duration-200 ${collapsedSections[7] ? '' : 'rotate-180'}`} />
                    </span>
                  </button>

                  <div className={collapsedSections[7] ? 'hidden' : 'space-y-4'}>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1.5">
                      {isHindi ? 'सुविधाएं (Amenities):' : 'Amenities:'}
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {RENTAL_PRESET_AMENITIES.map((amenity) => {
                        const isChecked = selectedAmenities.includes(amenity);
                        return (
                          <label
                            key={amenity}
                            className={`p-2.5 rounded-xl border text-xs font-semibold flex items-center gap-2 cursor-pointer transition-all ${
                              isChecked
                                ? 'bg-teal-50 dark:bg-teal-950/60 border-teal-400 text-teal-950 dark:text-teal-100 shadow-2xs'
                                : 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100'
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={isChecked}
                              onChange={() => handleToggleAmenity(amenity)}
                              className="w-4 h-4 rounded text-teal-600 focus:ring-teal-500 accent-teal-600"
                            />
                            <span className="truncate">{amenity}</span>
                          </label>
                        );
                      })}

                      {/* Instead of 360 degree mountain view: Other Text Box */}
                      <div className="p-1 rounded-xl border border-teal-300 dark:border-teal-700 bg-teal-50/40 dark:bg-teal-950/30 flex items-center">
                        <div className="relative w-full">
                          <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-xs font-bold text-teal-700 dark:text-teal-300">
                            {isHindi ? 'अन्य (Other):' : 'Other:'}
                          </span>
                          <input
                            type="text"
                            value={otherAmenity}
                            onChange={(e) => setOtherAmenity(e.target.value)}
                            placeholder={isHindi ? '1 और सुविधा लिखें...' : 'Write 1 more amenity...'}
                            className="w-full pl-24 pr-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500 font-medium"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                  </div>
                </div>
              )}

              {/* SECTION 8: SELLER / LANDLORD INFO */}
              <div className="space-y-4 pt-4 border-t border-slate-200 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => toggleSection(8)}
                  aria-expanded={!collapsedSections[8]}
                  className="w-full flex items-center justify-between cursor-pointer text-left"
                >
                  <h4 className="text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300 flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5" />
                    <span>8. Landlord / Host Information</span>
                  </h4>
                  <ChevronDown className={`w-4 h-4 text-teal-700 dark:text-teal-300 transition-transform duration-200 ${collapsedSections[8] ? '' : 'rotate-180'}`} />
                </button>

                <div className={collapsedSections[8] ? 'hidden' : 'grid grid-cols-1 sm:grid-cols-2 gap-3'}>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      {sellerType === 'Broker'
                        ? (isHindi ? 'ब्रोकर / एजेंसी का नाम *' : 'Broker / Agency Name *')
                        : (isHindi ? 'मालिक का यूज़रनेम / नाम *' : 'Owner Username / Name *')}
                    </label>
                    <input
                      type="text"
                      required
                      value={sellerName}
                      onChange={(e) => setSellerName(e.target.value)}
                      placeholder="Enter your name"
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs sm:text-sm font-semibold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1 flex items-center justify-between">
                      <span className="flex items-center gap-1.5">
                        <Phone className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
                        <span>Contact Phone (Compulsory) *</span>
                      </span>
                      <span className="text-[10px] text-rose-600 dark:text-rose-400 font-bold uppercase tracking-wider">Required</span>
                    </label>
                    <input
                      type="tel"
                      required
                      value={sellerPhone}
                      onChange={(e) => setSellerPhone(e.target.value)}
                      placeholder="Enter your mobile number"
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs sm:text-sm font-semibold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                  </div>
                </div>
              </div>

              {/* SECTION 9: DESCRIPTION & TERMS */}
              <div className="space-y-4 pt-4 border-t border-slate-200 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => toggleSection(9)}
                  aria-expanded={!collapsedSections[9]}
                  className="w-full flex items-center justify-between cursor-pointer text-left"
                >
                  <h4 className="text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300 flex items-center gap-1.5">
                    <Key className="w-3.5 h-3.5" />
                    <span>9. Description & Lease Terms</span>
                  </h4>
                  <ChevronDown className={`w-4 h-4 text-teal-700 dark:text-teal-300 transition-transform duration-200 ${collapsedSections[9] ? '' : 'rotate-180'}`} />
                </button>

                <div className={collapsedSections[9] ? 'hidden' : 'space-y-4'}>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Key Highlights (Comma separated, e.g. Mountain View, Low Deposit)
                  </label>
                  <input
                    type="text"
                    value={taglineInput}
                    onChange={(e) => setTaglineInput(e.target.value)}
                    placeholder="Mountain View, Low Deposit, Family Friendly, Wi-Fi"
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                      {isHindi ? 'विस्तृत रेंटल विवरण व नियम (वैकल्पिक)' : 'Detailed Rental Description & Rules (Optional)'}
                    </label>
                    <div className="flex items-center gap-2">
                      {prevDescription && (
                        <button
                          type="button"
                          onClick={() => {
                            setDescription(prevDescription);
                            setPrevDescription(null);
                            setDescEnhanceNotice(null);
                          }}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/60 hover:bg-amber-100 dark:hover:bg-amber-900/60 border border-amber-300 dark:border-amber-700 transition-all active:scale-95 cursor-pointer shadow-2xs"
                          title={isHindi ? 'विवरण में किए गए परिवर्तनों को पहले जैसा करें' : 'Revert AI changes to original description'}
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          <span>{isHindi ? 'पूर्ववत करें (Revert)' : 'Revert Changes'}</span>
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={handleEnhanceDescription}
                        disabled={isEnhancingDesc || !description.trim()}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold transition-all duration-200 border ${
                          isEnhancingDesc
                            ? 'bg-teal-50 dark:bg-teal-950/40 text-teal-600 border-teal-300 animate-pulse cursor-wait'
                            : !description.trim()
                            ? 'bg-slate-100 dark:bg-slate-800 text-slate-400 border-slate-200 dark:border-slate-700 cursor-not-allowed'
                            : 'bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-500 hover:to-emerald-500 text-white border-teal-500 shadow-xs hover:shadow-md active:scale-95 cursor-pointer'
                        }`}
                        title={isHindi ? 'AI से विवरण की प्रस्तुति सुधारें (कोई नई जानकारी नहीं जोड़ी जाएगी)' : 'Enhance description presentation with AI (does not add extra info)'}
                      >
                        {isEnhancingDesc ? (
                          <>
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                            <span>{isHindi ? 'सुधारा जा रहा है...' : 'Enhancing...'}</span>
                          </>
                        ) : (
                          <>
                            <Sparkles className="w-3.5 h-3.5" />
                            <span>{isHindi ? 'AI से सुधारें' : 'Enhance with AI'}</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                  <textarea
                    rows={4}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Provide details about security deposit refund terms, notice period (e.g. 1 month), pet policy, proximity to schools/markets, etc."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500 leading-relaxed"
                  />
                  {descEnhanceNotice && (
                    <div className="flex items-center justify-between p-2.5 rounded-xl bg-teal-50 dark:bg-teal-950/60 border border-teal-300 dark:border-teal-800 text-[11px] font-semibold text-teal-900 dark:text-teal-200 mt-1.5">
                      <span className="flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400 shrink-0" />
                        <span>{descEnhanceNotice}</span>
                      </span>
                      {prevDescription && (
                        <button
                          type="button"
                          onClick={() => {
                            setDescription(prevDescription);
                            setPrevDescription(null);
                            setDescEnhanceNotice(null);
                          }}
                          className="ml-2 px-2 py-0.5 rounded-md bg-white dark:bg-slate-900 border border-amber-300 dark:border-amber-700 text-amber-700 dark:text-amber-300 hover:bg-amber-50 dark:hover:bg-amber-950/80 font-bold inline-flex items-center gap-1 cursor-pointer transition-all active:scale-95 shadow-2xs"
                          title={isHindi ? 'परिवर्तन पूर्ववत करें' : 'Revert to original text'}
                        >
                          <RotateCcw className="w-3 h-3" />
                          <span>{isHindi ? 'पूर्ववत करें' : 'Revert'}</span>
                        </button>
                      )}
                    </div>
                  )}
                </div>
                </div>
              </div>

              {/* MODAL FOOTER */}
              <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  <span>By publishing, you agree to our </span>
                  <button
                    type="button"
                    onClick={() => onOpenLegalPolicy?.('terms')}
                    className="text-teal-600 dark:text-teal-400 font-bold hover:underline cursor-pointer"
                  >
                    Rental & Listing Policy
                  </button>
                  <span> with NO PLATFORM FEE.</span>
                </div>

                <div className="flex items-center gap-2.5 w-full sm:w-auto">
                  <button
                    type="button"
                    onClick={onClose}
                    className="w-full sm:w-auto px-5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    disabled={isScanningImages}
                    className={`w-full sm:w-auto px-7 py-3 rounded-xl font-black text-sm text-white shadow-lg transition-all flex items-center justify-center gap-2 ${
                      isScanningImages
                        ? 'bg-slate-400 cursor-not-allowed opacity-60'
                        : 'bg-gradient-to-r from-teal-600 via-emerald-600 to-cyan-700 hover:from-teal-700 hover:to-emerald-700 shadow-teal-600/30 active:scale-95 cursor-pointer ring-2 ring-teal-400/40'
                    }`}
                  >
                    <Key className="w-4 h-4 text-teal-200" />
                    <span>{isHindi ? 'रेंटल तुरंत लाइव करें' : 'Publish Rental Listing Now'}</span>
                  </button>
                </div>
              </div>

            </form>
          )}
        </div>
      </div>
    </div>
  );
};
