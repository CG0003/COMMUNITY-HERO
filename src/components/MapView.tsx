import React, { useEffect, useRef, useState } from 'react';
import { Issue } from '../types';
import L from 'leaflet';
import { Shield, Sparkles, Filter, ListCollapse, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface MapViewProps {
  issues: Issue[];
  onVote: (id: string, type: 'up' | 'down') => void;
  onVerify: (id: string, type: 'confirm' | 'reject', comment: string) => void;
  onComment: (id: string, comment: string) => void;
  setSelectedIssueForDetail: (issue: Issue | null) => void;
}

export default function MapView({
  issues,
  onVote,
  onVerify,
  onComment,
  setSelectedIssueForDetail,
}: MapViewProps) {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markersGroupRef = useRef<L.LayerGroup | null>(null);

  // Filter state
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedStatus, setSelectedStatus] = useState<string>('All');

  // Filtered list
  const filteredIssues = issues.filter(i => {
    const matchesCategory = selectedCategory === 'All' || i.category === selectedCategory;
    const matchesStatus = selectedStatus === 'All' || i.status === selectedStatus;
    return matchesCategory && matchesStatus;
  });

  // Initialize Leaflet Map
  useEffect(() => {
    if (mapContainerRef.current && !mapRef.current) {
      // Default to SF center
      const centerLat = 37.7749;
      const centerLng = -122.4194;

      const map = L.map(mapContainerRef.current).setView([centerLat, centerLng], 13);
      
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors'
      }).addTo(map);

      mapRef.current = map;
      markersGroupRef.current = L.layerGroup().addTo(map);
    }

    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, []);

  // Update Markers when issues or filters change
  useEffect(() => {
    if (mapRef.current && markersGroupRef.current) {
      // Clear previous layers
      markersGroupRef.current.clearLayers();

      filteredIssues.forEach(issue => {
        // Color mapping for status
        let pinColor = "bg-yellow-500 shadow-yellow-500/30"; // Pending yellow
        if (issue.status === "Resolved") pinColor = "bg-emerald-500 shadow-emerald-500/30";
        else if (issue.status === "In Progress" || issue.status === "Assigned") pinColor = "bg-blue-500 shadow-blue-500/30";
        else if (issue.severity === "Critical" || issue.severity === "High") pinColor = "bg-rose-500 shadow-rose-500/30 animate-pulse";

        let pinIcon = "fa-exclamation-triangle";
        if (issue.category === "Road Damage") pinIcon = "fa-road";
        else if (issue.category === "Water Leakage") pinIcon = "fa-tint";
        else if (issue.category === "Garbage Overflow") pinIcon = "fa-trash";
        else if (issue.category === "Streetlight") pinIcon = "fa-lightbulb";

        // Create beautiful custom divIcon
        const customDivIcon = L.divIcon({
          html: `<div class="h-10 w-10 rounded-full flex items-center justify-center text-white ${pinColor} shadow-lg border-2 border-white transition transform hover:scale-110">
                   <i class="fas ${pinIcon} text-xs"></i>
                 </div>`,
          className: "custom-leaflet-marker-wrapper",
          iconSize: [40, 40],
          iconAnchor: [20, 40]
        });

        // Instantiate leaflet marker
        const marker = L.marker([issue.latitude, issue.longitude], { icon: customDivIcon });

        // Build popup HTML safely
        const popupContent = `
          <div class="p-2 min-w-[200px]">
            <span class="text-[10px] font-bold text-primary-500 uppercase">${issue.category}</span>
            <h4 class="font-bold text-sm text-slate-800 dark:text-slate-100 mt-1 mb-1">${issue.title}</h4>
            <p class="text-xs text-slate-500 line-clamp-2">${issue.description}</p>
            <div class="mt-3 flex justify-between items-center border-t border-slate-100 pt-2 text-[10px]">
              <span class="font-bold text-slate-700">Status: ${issue.status}</span>
              <button class="px-2 py-1 bg-primary-500 text-white rounded font-bold hover:bg-primary-600 cursor-pointer" onclick="window.triggerIssueFlyout('${issue.id}')">View Details</button>
            </div>
          </div>
        `;

        marker.bindPopup(popupContent).addTo(markersGroupRef.current!);
      });

      // Adjust map viewport to fit markers if present
      if (filteredIssues.length > 0) {
        const bounds = L.latLngBounds(filteredIssues.map(i => [i.latitude, i.longitude]));
        mapRef.current.fitBounds(bounds, { padding: [40, 40] });
      }
    }
  }, [issues, selectedCategory, selectedStatus]);

  // Bind trigger to global window for popup clicks
  useEffect(() => {
    (window as any).triggerIssueFlyout = (id: string) => {
      const issue = issues.find(i => i.id === id);
      if (issue) setSelectedIssueForDetail(issue);
    };
    return () => {
      delete (window as any).triggerIssueFlyout;
    };
  }, [issues]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 h-[calc(100vh-4rem)] flex flex-col md:flex-row gap-6 relative overflow-hidden">
      {/* Control Sidebar */}
      <motion.div 
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ type: "spring", stiffness: 100, damping: 15 }}
        className="w-full md:w-80 hyper-glass-interactive rounded-3xl p-6 border border-white/40 dark:border-slate-700/50 shadow-sm shrink-0 flex flex-col h-full z-10"
      >
        <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white flex items-center gap-2 mb-4">
          <Filter className="h-4.5 w-4.5 text-primary-500 animate-spin-slow" />
          Map Filter Controls
        </h3>

        <div className="space-y-4 flex-1 overflow-y-auto pr-1">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <label className="text-xs font-bold text-slate-400 block mb-1.5 uppercase font-mono">Category Filter</label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full rounded-xl border border-slate-200 dark:border-slate-850 p-2.5 text-xs font-bold bg-slate-50 dark:bg-slate-850 focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="All">All Categories</option>
              <option value="Road Damage">Road Damage</option>
              <option value="Water Leakage">Water Leakage</option>
              <option value="Garbage Overflow">Garbage Overflow</option>
              <option value="Streetlight">Streetlight</option>
              <option value="Public Infrastructure">Public Infrastructure</option>
              <option value="Sewage">Sewage</option>
              <option value="Traffic Signal">Traffic Signal</option>
            </select>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
          >
            <label className="text-xs font-bold text-slate-400 block mb-1.5 uppercase font-mono">Resolution Status</label>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="w-full rounded-xl border border-slate-200 dark:border-slate-850 p-2.5 text-xs font-bold bg-slate-50 dark:bg-slate-850 focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="All">All Statuses</option>
              <option value="Pending">Pending Review</option>
              <option value="Under Review">Under Review</option>
              <option value="Verified">Verified Hazard</option>
              <option value="Assigned">Assigned Crew</option>
              <option value="In Progress">In Progress</option>
              <option value="Resolved">Resolved</option>
            </select>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="pt-4 border-t border-white/40 dark:border-slate-700/50"
          >
            <span className="text-xs font-bold text-slate-400 block uppercase mb-2 font-mono">Color Pin Reference</span>
            <div className="space-y-2.5 text-xs font-semibold text-slate-600 dark:text-slate-300">
              <motion.div whileHover={{ x: 2 }} className="flex items-center gap-2">
                <span className="h-4 w-4 rounded-full bg-rose-500 block shadow-md shadow-rose-500/20 animate-pulse" />
                <span>Critical / High Severity</span>
              </motion.div>
              <motion.div whileHover={{ x: 2 }} className="flex items-center gap-2">
                <span className="h-4 w-4 rounded-full bg-yellow-500 block shadow-md shadow-yellow-500/20" />
                <span>Pending Review</span>
              </motion.div>
              <motion.div whileHover={{ x: 2 }} className="flex items-center gap-2">
                <span className="h-4 w-4 rounded-full bg-blue-500 block shadow-md shadow-blue-500/20" />
                <span>Crew Scheduled / Active</span>
              </motion.div>
              <motion.div whileHover={{ x: 2 }} className="flex items-center gap-2">
                <span className="h-4 w-4 rounded-full bg-emerald-500 block shadow-md shadow-emerald-500/20" />
                <span>Fully Resolved / Closed</span>
              </motion.div>
            </div>
          </motion.div>
        </div>

        <div className="pt-4 border-t border-white/40 dark:border-slate-700/50 text-[10px] text-slate-400 font-mono flex items-center gap-1">
          <Shield className="h-3.5 w-3.5 text-emerald-500" />
          <span>Showing {filteredIssues.length} active markers.</span>
        </div>
      </motion.div>

      {/* Main Map Container */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring", stiffness: 80, damping: 14 }}
        className="flex-1 h-full rounded-3xl overflow-hidden border border-white/40 dark:border-slate-700/50 shadow-sm relative z-0"
      >
        <div ref={mapContainerRef} className="absolute inset-0 z-0 pointer-events-auto"></div>
      </motion.div>
    </div>
  );
}
