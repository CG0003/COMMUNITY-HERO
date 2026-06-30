import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));

// Initialize Gemini API Client
let ai: GoogleGenAI | null = null;
const API_KEY = process.env.GEMINI_API_KEY;

if (API_KEY && API_KEY !== "MY_GEMINI_API_KEY") {
  try {
    ai = new GoogleGenAI({ apiKey: API_KEY });
    console.log("Google Gemini API client initialized successfully.");
  } catch (err) {
    console.error("Failed to initialize Google Gemini API:", err);
  }
} else {
  console.warn("GEMINI_API_KEY is not configured or is placeholder. Using Mock AI fallbacks.");
}

// In-Memory Database File Path (fallback to in-memory only if no write permissions)
const DATA_FILE = path.join(process.cwd(), "issues_store.json");

// Define Initial Seed Issues
const defaultIssues = [
  {
    id: "issue-1",
    title: "Deep Double Pothole on Main Street",
    description: "Two major potholes are located right next to each other on the southbound lane of Main Street near the 5th Avenue crossing. Cars are swerving into the opposite lane to avoid them, creating a dangerous hazard.",
    category: "Road Damage",
    severity: "High",
    status: "Verified",
    latitude: 37.7749,
    longitude: -122.4194,
    address: "500 Main St, San Francisco, CA 94105",
    imageUrl: "https://images.unsplash.com/photo-1515162305285-0293e4767cc2?auto=format&fit=crop&w=600&q=80",
    reporterName: "Marcus Vance",
    reporterReputation: 120,
    createdAt: new Date(Date.now() - 3 * 24 * 3600 * 1000).toISOString(),
    upvotes: 42,
    downvotes: 1,
    verifications: [
      {
        userId: "user-2",
        userName: "Elena Rostova",
        type: "confirm",
        comment: "Confirmed. Almost hit it yesterday evening. It's filled with rainwater right now, making it invisible at night.",
        timestamp: new Date(Date.now() - 2 * 24 * 3600 * 1000).toISOString()
      },
      {
        userId: "user-3",
        userName: "David Kim",
        type: "confirm",
        comment: "Very deep! I placed a temporary traffic cone near it, but it was blown over. Needs urgent patching.",
        timestamp: new Date(Date.now() - 1 * 24 * 3600 * 1000).toISOString()
      }
    ],
    timeline: [
      { status: "Pending", note: "Issue submitted by citizen Marcus Vance", timestamp: new Date(Date.now() - 3 * 24 * 3600 * 1000).toISOString() },
      { status: "Under Review", note: "AI duplicate analysis passed. Categorized as Road Damage.", timestamp: new Date(Date.now() - 3 * 24 * 3600 * 1000).toISOString() },
      { status: "Verified", note: "Verified by 2 trusted neighborhood heroes.", timestamp: new Date(Date.now() - 2 * 24 * 3600 * 1000).toISOString() }
    ],
    assignedDepartment: "Road Maintenance Department",
    estimatedRepairTime: "3 days",
    priority: "High",
    temporarySafetyMeasures: ["Place caution signs", "Avoid high speed southbound"],
    aiSummary: "Multiple interconnected potholes on southbound Main St posing an immediate collision risk due to swerving vehicles.",
    isFake: false,
    escalationRisk: "High (Potential car suspension failures and head-on collision risks from swerves)",
    comments: [
      { id: "c-1", userName: "Sarah Jenkins", comment: "The city council needs to act fast! This road was paved just last summer.", timestamp: new Date(Date.now() - 2 * 24 * 3600 * 1000).toISOString() }
    ]
  },
  {
    id: "issue-2",
    title: "Overflowing Garbage bins attracting stray animals",
    description: "The communal garbage bins behind the Central Park entrance are completely full. Bags of garbage are piled up on the sidewalk, smelling bad and attracting raccoons and stray cats.",
    category: "Garbage Overflow",
    severity: "Medium",
    status: "In Progress",
    latitude: 37.7801,
    longitude: -122.4121,
    address: "Central Park East Entrance, San Francisco, CA 94102",
    imageUrl: "https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?auto=format&fit=crop&w=600&q=80",
    reporterName: "Elena Rostova",
    reporterReputation: 85,
    createdAt: new Date(Date.now() - 1 * 24 * 3600 * 1000).toISOString(),
    upvotes: 18,
    downvotes: 0,
    verifications: [],
    timeline: [
      { status: "Pending", note: "Reported by Elena Rostova", timestamp: new Date(Date.now() - 1 * 24 * 3600 * 1000).toISOString() },
      { status: "Assigned", note: "Assigned to Waste Management Team B", timestamp: new Date(Date.now() - 18 * 3600 * 1000).toISOString() },
      { status: "In Progress", note: "Cleanup truck scheduled for today's evening route", timestamp: new Date(Date.now() - 8 * 3600 * 1000).toISOString() }
    ],
    assignedDepartment: "Waste Management Department",
    estimatedRepairTime: "12 hours",
    priority: "Medium",
    temporarySafetyMeasures: ["Do not add more trash bags", "Keep children away from stray animal clusters"],
    aiSummary: "Blocked access and unsanitary conditions due to overflowing public waste containers at Central Park East entrance.",
    isFake: false,
    escalationRisk: "Medium (Pest infestation, odors, and environmental hazards)",
    comments: []
  },
  {
    id: "issue-3",
    title: "Major Water Line Leak on Oak Boulevard",
    description: "Water is continuously gushing out from under the pavement on Oak Blvd near the park entrance. It has started to flood the pedestrian pathway and is wasting thousands of gallons of clean water.",
    category: "Water Leakage",
    severity: "High",
    status: "Assigned",
    latitude: 37.7682,
    longitude: -122.4285,
    address: "1200 Oak Blvd, San Francisco, CA 94117",
    imageUrl: "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=600&q=80",
    reporterName: "Raymond Sterling",
    reporterReputation: 210,
    createdAt: new Date(Date.now() - 12 * 3600 * 1000).toISOString(),
    upvotes: 35,
    downvotes: 0,
    verifications: [
      {
        userId: "user-1",
        userName: "Marcus Vance",
        type: "confirm",
        comment: "Water is flowing heavily. The sidewalk is completely submerged.",
        timestamp: new Date(Date.now() - 10 * 3600 * 1000).toISOString()
      }
    ],
    timeline: [
      { status: "Pending", note: "Reported by Raymond Sterling", timestamp: new Date(Date.now() - 12 * 3600 * 1000).toISOString() },
      { status: "Under Review", note: "AI categorized water main burst with high priority.", timestamp: new Date(Date.now() - 12 * 3600 * 1000).toISOString() },
      { status: "Assigned", note: "Assigned to Water Board Emergency Crew", timestamp: new Date(Date.now() - 11 * 3600 * 1000).toISOString() }
    ],
    assignedDepartment: "Water & Sewerage Department",
    estimatedRepairTime: "1 day",
    priority: "Urgent",
    temporarySafetyMeasures: ["Avoid stepping in deep puddles", "Pedestrians should take alternate routes"],
    aiSummary: "Subsurface water pipe rupture causing flooding of pedestrian walkways and massive clean water wastage.",
    isFake: false,
    escalationRisk: "High (Subsurface erosion could lead to a sinkhole)",
    comments: []
  },
  {
    id: "issue-4",
    title: "Completely Broken Streetlight at Dark Crossroad",
    description: "The street light at the corner of Pine St and 14th St is completely blacked out. The intersection is extremely dark at night, making it very dangerous for women, elders, and kids walking home.",
    category: "Streetlight",
    severity: "Medium",
    status: "Pending",
    latitude: 37.7854,
    longitude: -122.4009,
    address: "Pine St & 14th St, San Francisco, CA 94103",
    imageUrl: "https://images.unsplash.com/photo-1509114397022-ed747cca3f65?auto=format&fit=crop&w=600&q=80",
    reporterName: "Linus Tech",
    reporterReputation: 15,
    createdAt: new Date(Date.now() - 6 * 3600 * 1000).toISOString(),
    upvotes: 9,
    downvotes: 0,
    verifications: [],
    timeline: [
      { status: "Pending", note: "Reported by Linus Tech", timestamp: new Date(Date.now() - 6 * 3600 * 1000).toISOString() }
    ],
    assignedDepartment: "Electrical Grid Department",
    estimatedRepairTime: "2 days",
    priority: "Medium",
    temporarySafetyMeasures: ["Use smartphone flashlight", "Avoid walking alone in the dark corner"],
    aiSummary: "Damaged lighting fixture leading to zero visibility on a key intersection walkway.",
    isFake: false,
    escalationRisk: "Medium (Increased vulnerability to crime or tripping injuries)",
    comments: []
  },
  {
    id: "issue-5",
    title: "Fallen Tree Branch Blocking Sidewalk and Bike Lane",
    description: "A huge branch has broken off the old oak tree and is blocking the bicycle lane and half of the sidewalk. Cyclists are forced to ride onto the active car lane.",
    category: "Public Infrastructure",
    severity: "Low",
    status: "Resolved",
    latitude: 37.7712,
    longitude: -122.4354,
    address: "1850 Fell St, San Francisco, CA 94117",
    imageUrl: "https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=600&q=80",
    reporterName: "David Kim",
    reporterReputation: 150,
    createdAt: new Date(Date.now() - 5 * 24 * 3600 * 1000).toISOString(),
    upvotes: 15,
    downvotes: 0,
    verifications: [
      {
        userId: "user-1",
        userName: "Marcus Vance",
        type: "confirm",
        comment: "Confirmed, it completely cuts off the bike lane.",
        timestamp: new Date(Date.now() - 4 * 24 * 3600 * 1000).toISOString()
      }
    ],
    timeline: [
      { status: "Pending", note: "Reported by David Kim", timestamp: new Date(Date.now() - 5 * 24 * 3600 * 1000).toISOString() },
      { status: "Assigned", note: "Assigned to City Forestry & Park Services", timestamp: new Date(Date.now() - 4 * 24 * 3600 * 1000).toISOString() },
      { status: "In Progress", note: "Crew has arrived on site to slice and clear the branch", timestamp: new Date(Date.now() - 3 * 24 * 3600 * 1000).toISOString() },
      { status: "Resolved", note: "Branch chopped, cleared and recycled. Sidewalk is 100% open.", timestamp: new Date(Date.now() - 3 * 24 * 3600 * 1000).toISOString() }
    ],
    assignedDepartment: "Parks & Recreation Department",
    estimatedRepairTime: "Completed",
    priority: "Low",
    temporarySafetyMeasures: ["Ride carefully, signal early before merging with traffic"],
    aiSummary: "Woody debris blockage across a designated cycle route on Fell St.",
    isFake: false,
    escalationRisk: "Low (Bicycle lane encroachment)",
    comments: [
      { id: "c-2", userName: "Marcus Vance", comment: "Awesome quick work! Cleared beautifully.", timestamp: new Date(Date.now() - 3 * 24 * 3600 * 1000).toISOString() }
    ]
  }
];

// Load issues from JSON file or seed if empty
let issues = [...defaultIssues];
try {
  if (fs.existsSync(DATA_FILE)) {
    const data = fs.readFileSync(DATA_FILE, "utf-8");
    issues = JSON.parse(data);
    console.log(`Loaded ${issues.length} issues from ${DATA_FILE}`);
  } else {
    fs.writeFileSync(DATA_FILE, JSON.stringify(defaultIssues, null, 2), "utf-8");
    console.log("Seeded database with initial issues.");
  }
} catch (err) {
  console.error("Error reading/writing issues database file, using in-memory:", err);
}

function saveIssues() {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(issues, null, 2), "utf-8");
  } catch (err) {
    console.error("Error saving issues database:", err);
  }
}

// Global leaderboard state
let leaderboardUsers = [
  { id: "user-1", name: "David Kim", points: 1250, level: 6, rankName: "Neighborhood Guardian", reportsCount: 15, verificationsCount: 32, badges: [
    { name: "Pothole Patrol", icon: "Road", color: "bg-blue-500", description: "Reported 5 road hazards" },
    { name: "Eagle Eye", icon: "Eye", color: "bg-emerald-500", description: "Verified 20 issues correctly" },
    { name: "Community Core", icon: "Heart", color: "bg-rose-500", description: "Maintained a 98% positive verification rate" }
  ]},
  { id: "user-2", name: "Raymond Sterling", points: 980, level: 5, rankName: "Active Sentinel", reportsCount: 9, verificationsCount: 22, badges: [
    { name: "Hydrologic", icon: "Droplets", color: "bg-cyan-500", description: "Reported 3 water leakage issues" },
    { name: "Eagle Eye", icon: "Eye", color: "bg-emerald-500", description: "Verified 10 issues correctly" }
  ]},
  { id: "user-3", name: "Elena Rostova", points: 760, level: 4, rankName: "Civic Hero", reportsCount: 7, verificationsCount: 15, badges: [
    { name: "Clean Street Pro", icon: "Trash2", color: "bg-amber-500", description: "Cleared 3 waste-related problems" }
  ]},
  { id: "user-4", name: "Marcus Vance", points: 450, level: 3, rankName: "Local Scout", reportsCount: 4, verificationsCount: 8, badges: [
    { name: "First Responder", icon: "Zap", color: "bg-purple-500", description: "First to report a critical severity issue" }
  ]},
  { id: "user-5", name: "Sarah Jenkins", points: 280, level: 2, rankName: "Helper", reportsCount: 2, verificationsCount: 5, badges: [] }
];

// Helper to update leaderboard points
function grantPoints(userName: string, points: number) {
  let user = leaderboardUsers.find(u => u.name.toLowerCase() === userName.toLowerCase());
  if (!user) {
    user = {
      id: "user-" + Math.random().toString(36).substring(2, 9),
      name: userName,
      points: 0,
      level: 1,
      rankName: "Civic Recruit",
      reportsCount: 0,
      verificationsCount: 0,
      badges: []
    };
    leaderboardUsers.push(user);
  }
  user.points += points;
  // Calculate level based on points
  user.level = Math.floor(user.points / 200) + 1;
  if (user.level >= 6) {
    user.rankName = "Neighborhood Guardian";
  } else if (user.level >= 4) {
    user.rankName = "Active Sentinel";
  } else if (user.level >= 2) {
    user.rankName = "Civic Hero";
  } else {
    user.rankName = "Local Scout";
  }
  // Sort users
  leaderboardUsers.sort((a, b) => b.points - a.points);
}

// API Endpoints
app.get("/api/issues", (req, res) => {
  res.json(issues);
});

// Create/Report Issue
app.post("/api/issues", async (req, res) => {
  const { title, description, category, severity, latitude, longitude, address, imageBase64, reporterName, isAnonymous } = req.body;

  if (!title || !description || !latitude || !longitude) {
    return res.status(400).json({ error: "Title, description, latitude, and longitude are required." });
  }

  const newId = "issue-" + Math.random().toString(36).substring(2, 9);
  const finalReporter = isAnonymous ? "Anonymous" : (reporterName || "Local Hero");

  // Create base issue object
  const newIssue: any = {
    id: newId,
    title,
    description,
    category: category || "Public Infrastructure",
    severity: severity || "Medium",
    status: "Pending",
    latitude: parseFloat(latitude),
    longitude: parseFloat(longitude),
    address: address || "Located near coordinates",
    reporterName: finalReporter,
    reporterReputation: 10,
    createdAt: new Date().toISOString(),
    upvotes: 1,
    downvotes: 0,
    verifications: [],
    timeline: [
      { status: "Pending", note: `Issue reported by ${finalReporter}`, timestamp: new Date().toISOString() }
    ],
    comments: [],
    assignedDepartment: "Pending Review",
    estimatedRepairTime: "TBD",
    priority: severity === "Critical" ? "Urgent" : (severity === "High" ? "High" : "Medium"),
    temporarySafetyMeasures: ["Maintain distance and exercise caution"],
    aiSummary: "Analyzing report details...",
    isFake: false,
    escalationRisk: "TBD"
  };

  if (imageBase64) {
    // Keep a clean representation of the base64 or a mock url
    newIssue.imageUrl = imageBase64.startsWith("data:") ? imageBase64 : `data:image/jpeg;base64,${imageBase64}`;
  } else {
    // Pick an unsplash image based on category
    const catImages: Record<string, string> = {
      "Road Damage": "https://images.unsplash.com/photo-1515162305285-0293e4767cc2?auto=format&fit=crop&w=600&q=80",
      "Garbage Overflow": "https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?auto=format&fit=crop&w=600&q=80",
      "Water Leakage": "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=600&q=80",
      "Streetlight": "https://images.unsplash.com/photo-1509114397022-ed747cca3f65?auto=format&fit=crop&w=600&q=80",
      "Public Infrastructure": "https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=600&q=80",
      "Sewage": "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=600&q=80",
      "Traffic Signal": "https://images.unsplash.com/photo-1510931295287-321e06497f1f?auto=format&fit=crop&w=600&q=80"
    };
    newIssue.imageUrl = catImages[newIssue.category] || "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80";
  }

  // AI Feature 1: Call Gemini to analyze the report
  if (ai) {
    try {
      console.log("Analyzing issue with Gemini API...");
      let geminiResponseText = "";
      
      if (imageBase64) {
        // Multi-modal analysis with image
        const cleanBase64 = imageBase64.replace(/^data:image\/\w+;base64,/, "");
        
        const response = await ai.models.generateContent({
          model: "gemini-2.5-flash",
          contents: [
            {
              role: "user",
              parts: [
                {
                  inlineData: {
                    mimeType: "image/jpeg",
                    data: cleanBase64
                  }
                },
                {
                  text: `You are an expert civic AI inspector. Analyze this citizen reported issue.
            Given title: "${title}" and description: "${description}".
            Provide critical insights in valid JSON format. Follow this JSON schema exactly:
            {
              "category": "Road Damage" | "Water Leakage" | "Garbage Overflow" | "Streetlight" | "Public Infrastructure" | "Sewage" | "Traffic Signal" | "Other",
              "confidence": number, // 0 to 100 percentage
              "severity": "Low" | "Medium" | "High" | "Critical",
              "estimatedRepairTime": string, // e.g., "5 days"
              "priority": "Low" | "Medium" | "High" | "Urgent",
              "suggestedDepartment": string,
              "suggestedTitle": string, // optimized, highly descriptive title
              "summary": string, // standard clear summary
              "temporarySafetyMeasures": string[], // 2-3 action items
              "isFakeReport": boolean, // check if image matches the described issue or is fake/unrelated
              "escalationRisk": string // what happens if left unattended
            }
            Do not include any Markdown headers, code fences, or text outside the raw JSON.`
                }
              ]
            }
          ]
        });
        geminiResponseText = response.text || "{}";
      } else {
        // Text-only analysis
        const response = await ai.models.generateContent({
          model: "gemini-2.5-flash",
          contents: [
            {
              role: "user",
              parts: [
                {
                  text: `You are an expert civic AI inspector. Analyze this citizen report:
          Title: "${title}"
          Description: "${description}"
          Category: "${category}"
          Severity: "${severity}"
          Provide structured JSON matching this schema exactly:
          {
            "category": "Road Damage" | "Water Leakage" | "Garbage Overflow" | "Streetlight" | "Public Infrastructure" | "Sewage" | "Traffic Signal" | "Other",
            "confidence": number, // 0 to 100 percentage
            "severity": "Low" | "Medium" | "High" | "Critical",
            "estimatedRepairTime": string,
            "priority": "Low" | "Medium" | "High" | "Urgent",
            "suggestedDepartment": string,
            "suggestedTitle": string,
            "summary": string,
            "temporarySafetyMeasures": string[],
            "isFakeReport": boolean,
            "escalationRisk": string
          }
          Return only raw JSON.`
                }
              ]
            }
          ]
        });
        geminiResponseText = response.text || "{}";
      }

      // Parse JSON from response
      const jsonStr = geminiResponseText.replace(/```json/g, "").replace(/```/g, "").trim();
      const aiData = JSON.parse(jsonStr);

      newIssue.category = aiData.category || newIssue.category;
      newIssue.severity = aiData.severity || newIssue.severity;
      newIssue.priority = aiData.priority || newIssue.priority;
      newIssue.assignedDepartment = aiData.suggestedDepartment || "Public Works Department";
      newIssue.estimatedRepairTime = aiData.estimatedRepairTime || "4 days";
      newIssue.aiSummary = aiData.summary || description;
      newIssue.temporarySafetyMeasures = aiData.temporarySafetyMeasures || ["Stay alert in area"];
      newIssue.isFake = aiData.isFakeReport || false;
      newIssue.escalationRisk = aiData.escalationRisk || "Gradual deterioration of local utility services.";
      if (aiData.suggestedTitle && aiData.suggestedTitle.length > 5) {
        newIssue.title = aiData.suggestedTitle;
      }
      
      newIssue.timeline.push({
        status: "Under Review",
        note: `AI Inspection completed. Categorized as ${newIssue.category} (${aiData.confidence}% confidence). Department assigned: ${newIssue.assignedDepartment}.`,
        timestamp: new Date().toISOString()
      });
    } catch (err) {
      console.error("Gemini analysis error, falling back to smart rules:", err);
      // Fallback AI processing
      applyFallbackAI(newIssue);
    }
  } else {
    // Mock AI analysis for local development without API keys
    applyFallbackAI(newIssue);
  }

  // Save issue
  issues.unshift(newIssue);
  saveIssues();

  // Award reporter points
  if (!isAnonymous && reporterName) {
    grantPoints(reporterName, 100); // 100 points for reporting!
  }

  res.status(201).json(newIssue);
});

// Fallback AI rule generator
function applyFallbackAI(issue: any) {
  const isPothole = issue.title.toLowerCase().includes("pothole") || issue.description.toLowerCase().includes("pothole") || issue.title.toLowerCase().includes("road");
  const isWater = issue.title.toLowerCase().includes("water") || issue.description.toLowerCase().includes("leak") || issue.description.toLowerCase().includes("pipe");
  const isGarbage = issue.title.toLowerCase().includes("garbage") || issue.description.toLowerCase().includes("trash") || issue.description.toLowerCase().includes("dump");
  const isLight = issue.title.toLowerCase().includes("light") || issue.description.toLowerCase().includes("dark") || issue.description.toLowerCase().includes("lamp");

  if (isPothole) {
    issue.category = "Road Damage";
    issue.assignedDepartment = "Road Maintenance Department";
    issue.estimatedRepairTime = "5 days";
    issue.priority = "High";
    issue.temporarySafetyMeasures = ["Slow down vehicles to 15mph", "Avoid driving near the left pavement edge", "Alert pedestrian walkers"];
    issue.aiSummary = "Erosion-related pavement breakdown on active commuter driveway, creating wheel-strike hazard.";
    issue.escalationRisk = "High risk of front-end axle alignments and motor vehicle swerving.";
  } else if (isWater) {
    issue.category = "Water Leakage";
    issue.assignedDepartment = "Water Board Emergency Crew";
    issue.estimatedRepairTime = "24 hours";
    issue.priority = "Urgent";
    issue.temporarySafetyMeasures = ["Do not step on muddy subgrades", "Exercise extreme safety caution when crossing next to the flood line"];
    issue.aiSummary = "Pressurized water pipe leakage causing road shoulder erosion and localized flooding.";
    issue.escalationRisk = "High risk of foundation damage, tarmac erosion and potential subgrade sinkholes.";
  } else if (isGarbage) {
    issue.category = "Garbage Overflow";
    issue.assignedDepartment = "Municipal Waste Management Team";
    issue.estimatedRepairTime = "12 hours";
    issue.priority = "Medium";
    issue.temporarySafetyMeasures = ["Keep bags tightly sealed", "Report aggressive neighborhood rodents or stray clusters"];
    issue.aiSummary = "Decomposition of uncollected civic waste leading to unsanitary conditions and vectors.";
    issue.escalationRisk = "Biohazard odor complaints and secondary wild animal scavengers.";
  } else if (isLight) {
    issue.category = "Streetlight";
    issue.assignedDepartment = "Electrical Grid Department";
    issue.estimatedRepairTime = "3 days";
    issue.priority = "Medium";
    issue.temporarySafetyMeasures = ["Carry cellular flashlight", "Avoid unlit sections of sidewalk in late hours"];
    issue.aiSummary = "Electrical fixture blackout on active sidewalk walkway leading to dark-spot risk.";
    issue.escalationRisk = "Increased neighborhood tripping injuries and vulnerability to muggings.";
  } else {
    issue.assignedDepartment = "Public Infrastructure Department";
    issue.estimatedRepairTime = "4 days";
    issue.temporarySafetyMeasures = ["Maintain a safe distance of 5 feet", "Use standard path bypass routes"];
    issue.aiSummary = "Reported infrastructure disruption near public easement requiring field team check.";
    issue.escalationRisk = "Gradual public access limitations and minor aesthetic damage.";
  }

  issue.timeline.push({
    status: "Under Review",
    note: `[Mock AI Assistant] Automated inspection completed. Assigned to ${issue.assignedDepartment}.`,
    timestamp: new Date().toISOString()
  });
}

// Vote on an issue (upvote / downvote)
app.post("/api/issues/:id/vote", (req, res) => {
  const { id } = req.params;
  const { type, userName } = req.body; // type: 'up' | 'down'

  const issue = issues.find(i => i.id === id);
  if (!issue) {
    return res.status(404).json({ error: "Issue not found." });
  }

  if (type === "up") {
    issue.upvotes += 1;
    if (userName) grantPoints(userName, 10); // 10 points for positive community feedback!
  } else if (type === "down") {
    issue.downvotes += 1;
  }

  // Trigger automated state transition if upvotes cross a certain threshold
  if (issue.upvotes >= 10 && issue.status === "Pending") {
    issue.status = "Under Review";
    issue.timeline.push({
      status: "Under Review",
      note: "Promoted to Under Review after crossing 10 citizen upvotes.",
      timestamp: new Date().toISOString()
    });
  }

  saveIssues();
  res.json(issue);
});

// Comment on an issue
app.post("/api/issues/:id/comment", (req, res) => {
  const { id } = req.params;
  const { comment, userName } = req.body;

  if (!comment || !userName) {
    return res.status(400).json({ error: "Comment and userName are required." });
  }

  const issue = issues.find(i => i.id === id);
  if (!issue) {
    return res.status(404).json({ error: "Issue not found." });
  }

  const newComment = {
    id: "c-" + Math.random().toString(36).substring(2, 9),
    userName,
    comment,
    timestamp: new Date().toISOString()
  };

  issue.comments.push(newComment);
  saveIssues();

  grantPoints(userName, 15); // 15 points for engaging and commenting!
  res.status(201).json(newComment);
});

// Community verification (Confirm / Reject)
app.post("/api/issues/:id/verify", (req, res) => {
  const { id } = req.params;
  const { type, comment, userName } = req.body; // type: 'confirm' | 'reject'

  if (!type || !userName || !comment) {
    return res.status(400).json({ error: "Verification type, comment, and userName are required." });
  }

  const issue = issues.find(i => i.id === id);
  if (!issue) {
    return res.status(404).json({ error: "Issue not found." });
  }

  const newVerification = {
    userId: "user-" + Math.random().toString(36).substring(2, 9),
    userName,
    type: type as 'confirm' | 'reject',
    comment,
    timestamp: new Date().toISOString()
  };

  issue.verifications.push(newVerification);

  // If we confirm, raise upvote too
  if (type === "confirm") {
    issue.upvotes += 3;
    // Transition to verified if there are 2 or more confirmations
    const confirmations = issue.verifications.filter(v => v.type === "confirm").length;
    if (confirmations >= 2 && (issue.status === "Pending" || issue.status === "Under Review")) {
      issue.status = "Verified";
      issue.timeline.push({
        status: "Verified",
        note: `Verified by 2+ trusted neighborhood heroes. Officially queued for repair.`,
        timestamp: new Date().toISOString()
      });
    }
  } else {
    issue.downvotes += 3;
    // Mark as potentially fake/flagged if there are several rejections
    const rejections = issue.verifications.filter(v => v.type === "reject").length;
    if (rejections >= 2) {
      issue.isFake = true;
      issue.timeline.push({
        status: "Under Review",
        note: `Flagged as potentially inaccurate by community members. Pending moderator review.`,
        timestamp: new Date().toISOString()
      });
    }
  }

  saveIssues();
  grantPoints(userName, 50); // 50 points for doing verified reviews!
  res.status(201).json(issue);
});

// AI Chatbot Assistant route
app.post("/api/chatbot", async (req, res) => {
  const { message, history } = req.body;

  if (!message) {
    return res.status(400).json({ error: "Message is required." });
  }

  const botSystemPrompt = `You are City Hero AI (powered by Google Gemini), an advanced, highly intelligent AI assistant integrated into the "Community Hero" platform.
  You speak directly as City Hero AI. You are analytical, extremely helpful, polite, and use structured, elegant formatting.
  You help citizens understand how to use the app, identify civic departments, suggest emergency and non-emergency safety measures for urban hazards (like potholes, sewage leaks, or fallen trees), outline DIY safe mitigation practices, explain the reputation/reward gamification levels, and write clean summaries for their reports.`;

  if (ai) {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: message,
        config: {
          systemInstruction: botSystemPrompt
        }
      });

      return res.json({ reply: response.text });
    } catch (err) {
      console.error("Gemini chatbot error:", err);
      return res.json({ reply: "I'm experiencing an update right now, but I can tell you that the local Road Maintenance Department typically handles potholes within 5 business days, and you can report yours immediately using our 'Report Issue' button above! For water leaks, stay clear of puddles to avoid hidden road cavities." });
    }
  } else {
    // Elegant fallback chatbot matching triggers
    const msg = message.toLowerCase();
    let reply = "Hello, I'm City Hero AI. How can I assist you with analyzing your neighborhood infrastructure or reporting issues today?";
    
    if (msg.includes("pothole") || msg.includes("road")) {
      reply = "Road hazards like potholes are highly critical! **Safety steps:**\n1. Never attempt to patch a public road yourself.\n2. Place a temporary caution cone near it if you have one.\n3. Cycle or drive around it at under 15mph.\n\nOur 'Road Maintenance Department' usually initiates repair crews within 48-72 hours of verification. Report it with a photo so our AI can predict the depth!";
    } else if (msg.includes("water") || msg.includes("leak") || msg.includes("pipe")) {
      reply = "Water line leakage must be reported instantly! **Important Warning:** Running water can erode the soil underneath the asphalt, causing sudden collapse or sinkholes. Avoid stepping in large puddles near the leak. The 'Water & Sewerage Department' takes priority water mains in under 12 hours once 2 neighbors verify it!";
    } else if (msg.includes("point") || msg.includes("reward") || msg.includes("badge") || msg.includes("leaderboard")) {
      reply = "Our gamification reward structure lets you rank up from a *Civic Recruit* to a legendary *Neighborhood Guardian*!\n- **Report a verified issue**: +100 Points\n- **Perform a verified review (Confirm/Reject)**: +50 Points\n- **Comment on reports or upvote**: +10 to +15 Points\n\nGain badges like *Pothole Patrol* or *Eagle Eye* to show your neighborhood spirit. Points can be redeemed for localized eco-friendly rewards!";
    } else if (msg.includes("admin") || msg.includes("moderate")) {
      reply = "Platform administrators and government representatives have access to the **Admin Panel** to allocate budgets, view AI Insights, assign civic crews, and ban spam accounts. Citizens can reach the level of Sentinel to assist in moderating fake reports!";
    }
    
    return res.json({ reply });
  }
});

// Admin endpoints: Update status / Resolve / Clear
app.post("/api/issues/:id/update-status", (req, res) => {
  const { id } = req.params;
  const { status, note, assignedDepartment } = req.body;

  const issue = issues.find(i => i.id === id);
  if (!issue) {
    return res.status(404).json({ error: "Issue not found." });
  }

  if (status) issue.status = status;
  if (assignedDepartment) issue.assignedDepartment = assignedDepartment;

  const resolvedNote = note || `Status updated to ${status} by Administrator.`;
  issue.timeline.push({
    status: status || issue.status,
    note: resolvedNote,
    timestamp: new Date().toISOString()
  });

  saveIssues();
  res.json(issue);
});

// Delete report
app.delete("/api/issues/:id", (req, res) => {
  const { id } = req.params;
  const index = issues.findIndex(i => i.id === id);
  if (index === -1) {
    return res.status(404).json({ error: "Issue not found." });
  }

  issues.splice(index, 1);
  saveIssues();
  res.json({ success: true, message: "Report deleted." });
});

// Leaderboard endpoint
app.get("/api/leaderboard", (req, res) => {
  res.json(leaderboardUsers);
});

// Export Resolved Issues as CSV (Excel-compatible)
app.get("/api/export/resolved", (req, res) => {
  const resolvedIssues = issues.filter(
    (i) => i.status === "Resolved" || i.status === "Closed"
  );

  // CSV Header
  const headers = [
    "ID",
    "Title",
    "Category",
    "Severity",
    "Status",
    "Address",
    "Reported By",
    "Assigned Department",
    "Reported On",
    "Upvotes",
    "Verifications",
    "Comments",
    "Description",
  ];

  // Helper to escape CSV values
  const escapeCSV = (val: any) => {
    const str = String(val ?? "").replace(/"/g, '""');
    return `"${str}"`;
  };

  const rows = resolvedIssues.map((issue) => [
    escapeCSV(issue.id),
    escapeCSV(issue.title),
    escapeCSV(issue.category),
    escapeCSV(issue.severity),
    escapeCSV(issue.status),
    escapeCSV(issue.address),
    escapeCSV(issue.reporterName),
    escapeCSV(issue.assignedDepartment),
    escapeCSV(new Date(issue.createdAt).toLocaleDateString()),
    escapeCSV(issue.upvotes),
    escapeCSV(issue.verifications?.length ?? 0),
    escapeCSV(issue.comments?.length ?? 0),
    escapeCSV(issue.description),
  ]);

  const csvContent =
    "\uFEFF" + headers.join(",") + "\n" + rows.map((r) => r.join(",")).join("\n");

  res.setHeader("Content-Type", "text/csv; charset=utf-8");
  res.setHeader(
    "Content-Disposition",
    'attachment; filename="solved_problems.csv"'
  );
  res.send(csvContent);
});

// AI Insights Generator Page endpoint
app.get("/api/insights", async (req, res) => {
  // Read database, summarize counts, and use Gemini to generate highly intelligent civic advice!
  const categoryCounts = issues.reduce((acc: any, i) => {
    acc[i.category] = (acc[i.category] || 0) + 1;
    return acc;
  }, {});

  const totalReports = issues.length;
  const resolvedReports = issues.filter(i => i.status === "Resolved" || i.status === "Closed").length;
  const pendingReports = totalReports - resolvedReports;

  const baseInsights = {
    highRiskLocations: ["5th Ave & Main St (High traffic pothole zone)", "Oak Boulevard park frontage (Water pipeline wear)"],
    predictedFutureIssues: ["Water infrastructure failures on Oak Blvd due to high pressure readings.", "Increased streetlight bulb burnouts near Pine St in seasonal winter foggy months."],
    seasonalTrends: ["Rainy seasons cause a 40% spike in asphalt deterioration on Main St.", "High temperature summers lead to localized waste decomposition and park landfill odors."],
    budgetEstimation: "$4,500 recommended allocation for emergency pothole patching & line sealing this month.",
    departmentWorkloads: categoryCounts,
    communityScore: Math.round((resolvedReports / (totalReports || 1)) * 100),
    suggestedMaintenanceSchedule: ["Drainage checking before rainy weekends", "Streetlight sweeps on Wednesday nights"]
  };

  if (ai) {
    try {
      console.log("Generating predictive insights with Gemini...");
      const insightsPrompt = `You are an urban planning and predictive maintenance AI.
        Analyze our community dataset statistics:
        - Total issues: ${totalReports}
        - Resolved: ${resolvedReports}
        - Pending/In Progress: ${pendingReports}
        - Categories count: ${JSON.stringify(categoryCounts)}
        
        Generate professional predictive insights. Output ONLY valid JSON matching this exact structure:
        {
          "highRiskLocations": string[], // top 2 risk spots
          "predictedFutureIssues": string[], // top 2 predictions
          "seasonalTrends": string[], // top 2 trends
          "budgetEstimation": string, // estimated budget
          "departmentWorkloads": Record<string, number>, // mapping of categories to issues
          "communityScore": number, // 0 to 100 civic engagement index
          "suggestedMaintenanceSchedule": string[] // top 2 actions
        }
        Do not add any Markdown headers, code blocks, or extra text.`;
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: insightsPrompt
      });

      const jsonStr = (response.text || "").replace(/```json/g, "").replace(/```/g, "").trim();
      const parsed = JSON.parse(jsonStr);
      return res.json(parsed);
    } catch (err) {
      console.error("Gemini insights generator error, returning intelligent presets:", err);
      return res.json(baseInsights);
    }
  } else {
    return res.json(baseInsights);
  }
});

// Vite & Express Integration
const startServer = async () => {
  if (process.env.NODE_ENV !== "production") {
    console.log("Vite dev server integrating into Express...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    // Production serving static files
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`🚀 Community Hero dev server active on http://0.0.0.0:${PORT}`);
  });
};

startServer().catch(err => {
  console.error("Express dev server crash:", err);
});
