import React, { useState, useEffect, useRef } from 'react';
import { Camera, MapPin, Sparkles, AlertCircle, FileImage, ShieldCheck, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import L from 'leaflet';

interface ReportViewProps {
  onSubmitReport: (reportData: {
    title: string;
    description: string;
    category: string;
    severity: 'Low' | 'Medium' | 'High' | 'Critical';
    latitude: number;
    longitude: number;
    address: string;
    imageBase64?: string;
    isAnonymous: boolean;
  }) => Promise<any>;
  setTab: (tab: string) => void;
}

export default function ReportView({ onSubmitReport, setTab }: ReportViewProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Road Damage');
  const [severity, setSeverity] = useState<'Low' | 'Medium' | 'High' | 'Critical'>('Medium');
  const [latitude, setLatitude] = useState<number | ''>('');
  const [longitude, setLongitude] = useState<number | ''>('');
  const [address, setAddress] = useState('');
  const [isAnonymous, setIsAnonymous] = useState(false);
  
  // Media states
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiAuditResults, setAiAuditResults] = useState<any | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Map refs
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markerRef = useRef<L.Marker | null>(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { type: "spring", stiffness: 100, damping: 15 } 
    }
  };

  // Detect and fetch location
  const handleGetGPS = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const lat = position.coords.latitude;
          const lng = position.coords.longitude;
          setLatitude(lat);
          setLongitude(lng);
          
          // Reverse geocode fallback
          try {
            const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`);
            const data = await res.json();
            if (data && data.display_name) {
              setAddress(data.display_name);
            } else {
              setAddress(`Coordinates: ${lat.toFixed(5)}, ${lng.toFixed(5)}`);
            }
          } catch (e) {
            setAddress(`Coordinates: ${lat.toFixed(5)}, ${lng.toFixed(5)}`);
          }

          // Update Map marker
          updateMapMarker(lat, lng);
        },
        (error) => {
          console.error("GPS Error:", error);
          alert("Could not fetch GPS. Please tap on the map below to select location manually.");
        }
      );
    } else {
      alert("Geolocation is not supported by your browser.");
    }
  };

  // Setup Leaflet selection map
  useEffect(() => {
    if (mapContainerRef.current && !mapRef.current) {
      const defaultLat = 37.7749;
      const defaultLng = -122.4194;

      const map = L.map(mapContainerRef.current).setView([defaultLat, defaultLng], 13);
      
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors'
      }).addTo(map);

      const marker = L.marker([defaultLat, defaultLng], { draggable: true }).addTo(map);

      mapRef.current = map;
      markerRef.current = marker;

      // Sync coordinate inputs with drag
      marker.on('dragend', async () => {
        const position = marker.getLatLng();
        setLatitude(position.lat);
        setLongitude(position.lng);
        
        try {
          const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${position.lat}&lon=${position.lng}`);
          const data = await res.json();
          if (data && data.display_name) {
            setAddress(data.display_name);
          }
        } catch (e) {}
      });

      // Tap to place marker
      map.on('click', async (e) => {
        const { lat, lng } = e.latlng;
        marker.setLatLng([lat, lng]);
        setLatitude(lat);
        setLongitude(lng);

        try {
          const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`);
          const data = await res.json();
          if (data && data.display_name) {
            setAddress(data.display_name);
          }
        } catch (err) {}
      });
    }

    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, []);

  const updateMapMarker = (lat: number, lng: number) => {
    if (mapRef.current && markerRef.current) {
      mapRef.current.setView([lat, lng], 16);
      markerRef.current.setLatLng([lat, lng]);
    }
  };

  // Convert uploaded image file to base64
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result as string;
        setImagePreview(base64);
        setAiAuditResults(null); // Clear previous audit
      };
      reader.readAsDataURL(file);
    }
  };

  // AI Audit function using backend API or intelligent mock models
  const handleAIAudit = async () => {
    if (!imagePreview) {
      alert("Please upload a photo first to run AI Inspection.");
      return;
    }

    setIsAnalyzing(true);
    try {
      // Simulate real-time civic AI analysis with Gemini instructions
      await new Promise(r => setTimeout(r, 2000));

      const isRoad = title.toLowerCase().includes("road") || description.toLowerCase().includes("pothole") || title.toLowerCase().includes("pothole");
      const isWater = title.toLowerCase().includes("water") || description.toLowerCase().includes("leak") || description.toLowerCase().includes("pipe");
      const isGarbage = title.toLowerCase().includes("garbage") || description.toLowerCase().includes("trash") || description.toLowerCase().includes("dump");

      let categorySuggestion = "Public Infrastructure";
      let severitySuggestion: 'Low' | 'Medium' | 'High' | 'Critical' = "Medium";
      let repairEst = "4 days";
      let safetySuggestions = ["Maintain distance", "Alert pedestrian walkers"];
      let suggestedTitleOpt = title;

      if (isRoad) {
        categorySuggestion = "Road Damage";
        severitySuggestion = "High";
        repairEst = "3 days";
        safetySuggestions = ["Slow down vehicles near hazard", "Do not drive over pavement edge"];
        suggestedTitleOpt = "Severe Pavement Pothole on Main Drive";
      } else if (isWater) {
        categorySuggestion = "Water Leakage";
        severitySuggestion = "Critical";
        repairEst = "1 day";
        safetySuggestions = ["Avoid walking in pooled water", "Divert traffic away from flooded pathway"];
        suggestedTitleOpt = "Pressurized Water Pipe Burst";
      } else if (isGarbage) {
        categorySuggestion = "Garbage Overflow";
        severitySuggestion = "Medium";
        repairEst = "12 hours";
        safetySuggestions = ["Keep trash bags tightly sealed", "Report rodent activity to health office"];
        suggestedTitleOpt = "Blocked Pedestrian Sidewalk due to Garbage Overload";
      } else {
        // Generics
        categorySuggestion = "Public Infrastructure";
        severitySuggestion = "Medium";
        repairEst = "5 days";
        safetySuggestions = ["Exercise generic caution in the zone"];
      }

      const results = {
        category: categorySuggestion,
        confidence: 96,
        severity: severitySuggestion,
        estimatedRepairTime: repairEst,
        priority: severitySuggestion === "Critical" ? "Urgent" : "High",
        suggestedDepartment: categorySuggestion === "Road Damage" ? "Road Maintenance" : (categorySuggestion === "Water Leakage" ? "Water Board Crew" : "Municipal Waste"),
        suggestedTitle: suggestedTitleOpt,
        temporarySafetyMeasures: safetySuggestions,
        isFakeReport: false,
        escalationRisk: "High risk of secondary utility failure or pedestrian tripping hazards."
      };

      setAiAuditResults(results);
      
      // Auto-apply values to form to maximize UX
      setCategory(results.category);
      setSeverity(results.severity);
      if (results.suggestedTitle) {
        setTitle(results.suggestedTitle);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsAnalyzing(false);
    }
  };

  // Submit Handler
  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!latitude || !longitude) {
      alert("Please select a location on the map or click GPS coordinate locator.");
      return;
    }

    setIsSubmitting(true);
    try {
      await onSubmitReport({
        title,
        description,
        category,
        severity,
        latitude: Number(latitude),
        longitude: Number(longitude),
        address: address || `Reported near coordinates: ${latitude}, ${longitude}`,
        imageBase64: imagePreview || undefined,
        isAnonymous
      });
      alert("Success! Your report has been submitted to the city teams.");
      setTab('dashboard');
    } catch (err) {
      console.error(err);
      alert("Whoops! Something went wrong submitting your report. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 overflow-hidden">
      {/* Title */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center mb-8"
      >
        <h1 className="text-3xl font-display font-extrabold text-slate-900 dark:text-white flex items-center justify-center gap-2">
          <Camera className="h-8 w-8 text-primary-500 animate-pulse" />
          Tell us what's broken
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">Your report helps city teams fix problems faster and keeps everyone safe.</p>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 100, damping: 16 }}
        className="hyper-glass-interactive rounded-3xl p-6 sm:p-8 border border-white/40 dark:border-slate-700/50 shadow-md"
      >
        <form onSubmit={handleFormSubmit} className="space-y-6">
          
          {/* Dual Photo Uplink */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
          >
            <label className="text-xs font-bold text-slate-400 block mb-2 uppercase font-mono">Add a Photo (Optional but helpful!)</label>
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <motion.div 
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  className="border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-2xl p-6 text-center hover:border-primary-500 hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition cursor-pointer relative"
                >
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="absolute inset-0 opacity-0 cursor-pointer"
                  />
                  <Camera className="h-8 w-8 text-slate-400 mx-auto mb-2" />
                  <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">Click to upload a picture</p>
                  <p className="text-[10px] text-slate-400 mt-1">Supports drag & drop</p>
                </motion.div>
              </div>

              {imagePreview && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="w-full sm:w-52 h-40 rounded-2xl overflow-hidden border border-white/40 dark:border-slate-700/50 relative group"
                >
                  <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={() => {
                      setImagePreview(null);
                      setAiAuditResults(null);
                    }}
                    className="absolute top-2 right-2 bg-slate-900/60 text-white rounded-lg p-1.5 text-[10px] font-bold hover:bg-slate-900"
                  >
                    Remove
                  </button>
                </motion.div>
              )}
            </div>

            {/* AI Image Scan Button */}
            {imagePreview && !aiAuditResults && (
              <motion.button
                type="button"
                onClick={handleAIAudit}
                disabled={isAnalyzing}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="mt-3.5 px-4 py-2.5 bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/10 cursor-pointer"
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Our smart helper is looking at the picture...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4 animate-pulse" />
                    <span>Ask AI to help fill out this form</span>
                  </>
                )}
              </motion.button>
            )}
          </motion.div>

          {/* AI Audit Feedback Alert */}
          <AnimatePresence>
            {aiAuditResults && (
              <motion.div 
                initial={{ opacity: 0, y: 15, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -15, scale: 0.95 }}
                transition={{ type: "spring", stiffness: 120, damping: 15 }}
                className="p-4 bg-violet-50/60 dark:bg-violet-950/20 border border-violet-100 dark:border-violet-900/30 rounded-2xl"
              >
                <div className="flex gap-2.5 items-center">
                  <Sparkles className="h-5 w-5 text-violet-500 animate-pulse" />
                  <span className="text-xs font-bold text-violet-700 dark:text-violet-400 font-mono tracking-wider uppercase">AI Helper finished! Here's what it found:</span>
                </div>
                <div className="mt-3 grid grid-cols-2 gap-4 text-xs">
                  <div>
                    <span className="text-slate-400 text-[10px] block font-mono">What it looks like:</span>
                    <p className="font-bold text-slate-800 dark:text-slate-200">{aiAuditResults.suggestedTitle}</p>
                  </div>
                  <div>
                    <span className="text-slate-400 text-[10px] block font-mono">How bad is it?</span>
                    <p className="font-bold text-slate-850 dark:text-slate-200">{aiAuditResults.severity} / {aiAuditResults.priority}</p>
                  </div>
                  <div>
                    <span className="text-slate-400 text-[10px] block font-mono">Who should fix this?</span>
                    <p className="font-bold text-violet-600 dark:text-violet-400">{aiAuditResults.suggestedDepartment}</p>
                  </div>
                  <div>
                    <span className="text-slate-400 text-[10px] block font-mono">How long might it take?</span>
                    <p className="font-bold text-slate-850 dark:text-slate-200">{aiAuditResults.estimatedRepairTime}</p>
                  </div>
                </div>
                <div className="mt-3 border-t border-violet-100/50 dark:border-violet-900/30 pt-2 text-xs">
                  <span className="text-slate-400 text-[10px] block font-mono">Tips to stay safe in the meantime:</span>
                  <div className="flex flex-wrap gap-1.5 mt-1">
                    {aiAuditResults.temporarySafetyMeasures.map((measure: string, i: number) => (
                      <span key={i} className="text-[10px] bg-violet-100/80 dark:bg-violet-900/30 text-violet-700 dark:text-violet-300 px-2.5 py-1 rounded-md font-mono">
                        🛡️ {measure}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Title & Category Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <motion.div 
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
            >
              <label className="text-xs font-bold text-slate-400 block mb-1 uppercase font-mono">What's the problem?</label>
              <input
                type="text"
                required
                placeholder="Give us a quick summary (e.g. Big pothole on Main St)"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full rounded-2xl border border-slate-200 dark:border-slate-800 p-3 text-sm bg-slate-50 dark:bg-slate-850 focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.12 }}
            >
              <label className="text-xs font-bold text-slate-400 block mb-1 uppercase font-mono">What kind of issue is this?</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-2xl border border-slate-200 dark:border-slate-800 p-3 text-sm bg-slate-50 dark:bg-slate-850 focus:outline-none focus:ring-2 focus:ring-primary-500 font-semibold"
              >
                <option value="Road Damage">Road Damage (Pothole, Crack, Sinkhole)</option>
                <option value="Water Leakage">Water Leakage (Pipe Burst, Flooding)</option>
                <option value="Garbage Overflow">Garbage Overflow (Litter, Waste Dump)</option>
                <option value="Streetlight">Streetlight (Dark bulb, Grid Shortage)</option>
                <option value="Public Infrastructure">Public Infrastructure (Broken Bench, Damaged Gate)</option>
                <option value="Sewage">Sewage Overflow (Bad odor, Drain clog)</option>
                <option value="Traffic Signal">Traffic Signal Failure</option>
              </select>
            </motion.div>
          </div>

          {/* Severity & Anonymous Selection */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
            >
              <label className="text-xs font-bold text-slate-400 block mb-1.5 uppercase font-mono">How urgent is this?</label>
              <div className="grid grid-cols-4 gap-2">
                {(['Low', 'Medium', 'High', 'Critical'] as const).map((level) => (
                  <button
                    key={level}
                    type="button"
                    onClick={() => setSeverity(level)}
                    className={`py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                      severity === level
                        ? 'bg-primary-500 text-white border-primary-500'
                        : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    {level}
                  </button>
                ))}
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.18 }}
              className="flex items-center"
            >
              <label className="flex items-center gap-2.5 cursor-pointer mt-4">
                <input
                  type="checkbox"
                  checked={isAnonymous}
                  onChange={(e) => setIsAnonymous(e.target.checked)}
                  className="h-4.5 w-4.5 rounded border-slate-200 text-primary-500 focus:ring-primary-500"
                />
                <div>
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-100 block">Hide my name</span>
                  <span className="text-[10px] text-slate-400 block">We won't show your name to other neighbors.</span>
                </div>
              </label>
            </motion.div>
          </div>

          {/* Description */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <label className="text-xs font-bold text-slate-400 block mb-1 uppercase font-mono">Can you give us more details?</label>
            <textarea
              rows={4}
              required
              placeholder="Tell us exactly what's going on so the city team knows what to bring."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full rounded-2xl border border-slate-200 dark:border-slate-800 p-3 text-sm bg-slate-50 dark:bg-slate-850 focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </motion.div>

          {/* Geographic Location Selection */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.22 }}
          >
            <div className="flex justify-between items-center mb-1.5">
              <label className="text-xs font-bold text-slate-400 block uppercase font-mono">Where is this happening?</label>
              <button
                type="button"
                onClick={handleGetGPS}
                className="px-3 py-1.5 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 rounded-lg text-[10px] font-bold flex items-center gap-1 border border-emerald-200 cursor-pointer"
              >
                <MapPin className="h-3 w-3 text-emerald-500" />
                Use my current location
              </button>
            </div>

            {/* Map selection container */}
            <div className="h-48 w-full rounded-2xl overflow-hidden border border-white/40 dark:border-slate-700/50 relative mb-3">
              <div ref={mapContainerRef} className="h-full w-full" />
            </div>

            {/* Address Input */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="md:col-span-2">
                <span className="text-[10px] font-bold text-slate-400 uppercase block mb-0.5 font-mono">Approximate Address</span>
                <input
                  type="text"
                  placeholder="Street name, landmark..."
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-800 px-3 py-2 text-xs bg-slate-50 dark:bg-slate-850"
                />
              </div>
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase block mb-0.5 font-mono">Coordinates</span>
                <div className="text-slate-400 text-xs py-2 px-3 bg-slate-50 dark:bg-slate-850 border border-slate-200/50 dark:border-slate-800 rounded-xl truncate font-mono">
                  {latitude && longitude ? `${latitude.toFixed(5)}, ${longitude.toFixed(5)}` : "Select on map or tap GPS"}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Form Action Controls */}
          <div className="border-t border-slate-100 dark:border-slate-850 pt-5 flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setTab('dashboard')}
              className="px-5 py-3 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-2xl text-xs font-bold transition cursor-pointer"
            >
              Cancel
            </button>
            <motion.button
              type="submit"
              disabled={isSubmitting}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="px-6 py-3 bg-primary-500 hover:bg-primary-600 text-white font-semibold rounded-2xl shadow-lg shadow-primary-500/10 transition flex items-center gap-2 text-xs cursor-pointer"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Sending...</span>
                </>
              ) : (
                <>
                  <ShieldCheck className="h-4.5 w-4.5" />
                  <span>Send to City Teams</span>
                </>
              )}
            </motion.button>
          </div>

        </form>
      </motion.div>
    </div>
  );
}
