import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import Navbar from './components/Navbar';
import LoginView from './components/LoginView';
import LogoutView from './components/LogoutView';
import LandingView from './components/LandingView';
import DashboardView from './components/DashboardView';
import ReportView from './components/ReportView';
import MapView from './components/MapView';
import AnalyticsView from './components/AnalyticsView';
import LeaderboardView from './components/LeaderboardView';
import InsightsView from './components/InsightsView';
import AdminPanel from './components/AdminPanel';
import ProfileView from './components/ProfileView';
import IssueDetailModal from './components/IssueDetailModal';
import AIChatbot from './components/AIChatbot';
import CustomCursor from './components/CustomCursor';
import ThreeDBackground from './components/ThreeDBackground';
import { Issue } from './types';
import { audio } from './utils/audio';

export default function App() {
  const [tab, setTab] = useState('landing');
  const [darkMode, setDarkMode] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  
  // User Profile details
  const [userName, setUserName] = useState('Marcus Vance');
  const [userPoints, setUserPoints] = useState(450);
  const [userLevel, setUserLevel] = useState(3);

  // Issues data state
  const [issues, setIssues] = useState<Issue[]>([]);
  const [selectedIssueDetail, setSelectedIssueDetail] = useState<Issue | null>(null);

  // Load Issues from Server on Mount
  const fetchIssuesFromBackend = async () => {
    try {
      const res = await fetch('/api/issues');
      const data = await res.json();
      setIssues(data);
    } catch (e) {
      console.error("Error fetching issues:", e);
    }
  };

  useEffect(() => {
    fetchIssuesFromBackend();
  }, []);

  // Handle dark mode toggle globally
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.classList.add('light');
    }
  }, [darkMode]);



  // Global click sound feedback for interactive elements
  useEffect(() => {
    const handleGlobalClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (!target) return;

      // Traverse up to find if clicked inside an interactive element
      let current: HTMLElement | null = target;
      let isInteractive = false;
      while (current && current !== document.body) {
        const tagName = current.tagName.toLowerCase();
        const role = current.getAttribute('role');
        const hasPointerClass = current.classList.contains('cursor-pointer');
        const isTab = current.getAttribute('data-tab') !== null;
        
        if (
          tagName === 'button' || 
          tagName === 'a' || 
          tagName === 'input' || 
          tagName === 'select' ||
          tagName === 'textarea' ||
          role === 'button' || 
          role === 'tab' || 
          role === 'link' ||
          hasPointerClass ||
          isTab
        ) {
          isInteractive = true;
          break;
        }
        current = current.parentElement;
      }

      if (isInteractive) {
        audio.playClick();
      }
    };

    document.addEventListener('click', handleGlobalClick, true);
    return () => {
      document.removeEventListener('click', handleGlobalClick, true);
    };
  }, []);

  // Handle reporting new issues
  const handleReportSubmit = async (reportData: {
    title: string;
    description: string;
    category: string;
    severity: 'Low' | 'Medium' | 'High' | 'Critical';
    latitude: number;
    longitude: number;
    address: string;
    imageBase64?: string;
    isAnonymous: boolean;
  }) => {
    try {
      const res = await fetch('/api/issues', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...reportData,
          reporterName: userName
        })
      });
      const newIssue = await res.json();
      // Prepend to list
      setIssues(prev => [newIssue, ...prev]);
      
      // Play a beautiful success chime!
      audio.playSuccess();

      // Give points to user!
      if (!reportData.isAnonymous) {
        setUserPoints(prev => {
          const next = prev + 100;
          setUserLevel(Math.floor(next / 200) + 1);
          return next;
        });
      }
      return newIssue;
    } catch (e) {
      console.error(e);
      throw e;
    }
  };

  // Upvote/Downvote actions
  const handleVote = async (id: string, type: 'up' | 'down') => {
    try {
      const res = await fetch(`/api/issues/${id}/vote`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type, userName })
      });
      const updated = await res.json();
      
      setIssues(prev => prev.map(issue => issue.id === id ? updated : issue));
      
      // Play toggle audio cue
      audio.playToggle();
      
      // Update selected issue detail modal if open
      if (selectedIssueDetail && selectedIssueDetail.id === id) {
        setSelectedIssueDetail(updated);
      }

      if (type === 'up') {
        setUserPoints(prev => {
          const next = prev + 10;
          setUserLevel(Math.floor(next / 200) + 1);
          return next;
        });
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Vouch/Verify actions
  const handleVerify = async (id: string, type: 'confirm' | 'reject', comment: string) => {
    try {
      const res = await fetch(`/api/issues/${id}/verify`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type, comment, userName })
      });
      const updated = await res.json();
      
      setIssues(prev => prev.map(issue => issue.id === id ? updated : issue));
      
      // Update modal if open
      if (selectedIssueDetail && selectedIssueDetail.id === id) {
        setSelectedIssueDetail(updated);
      }

      setUserPoints(prev => {
        const next = prev + 50; // generous rewards for auditing
        setUserLevel(Math.floor(next / 200) + 1);
        return next;
      });

      // Play success chime for verified contribution
      audio.playSuccess();
    } catch (err) {
      console.error(err);
    }
  };

  // Comment posting action
  const handleComment = async (id: string, commentText: string) => {
    try {
      const res = await fetch(`/api/issues/${id}/comment`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ comment: commentText, userName })
      });
      const newComment = await res.json();
      
      setIssues(prev => prev.map(issue => {
        if (issue.id === id) {
          return {
            ...issue,
            comments: [...issue.comments, newComment]
          };
        }
        return issue;
      }));

      // Update modal state if open
      if (selectedIssueDetail && selectedIssueDetail.id === id) {
        setSelectedIssueDetail(prev => prev ? {
          ...prev,
          comments: [...prev.comments, newComment]
        } : null);
      }

      setUserPoints(prev => {
        const next = prev + 15;
        setUserLevel(Math.floor(next / 200) + 1);
        return next;
      });
    } catch (err) {
      console.error(err);
    }
  };

  // Administrator update actions
  const handleAdminUpdateStatus = async (id: string, status: Issue['status'], note?: string, assignedDept?: string) => {
    try {
      const res = await fetch(`/api/issues/${id}/update-status`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status, note, assignedDepartment: assignedDept })
      });
      const updated = await res.json();
      
      setIssues(prev => prev.map(issue => issue.id === id ? updated : issue));
      
      if (selectedIssueDetail && selectedIssueDetail.id === id) {
        setSelectedIssueDetail(updated);
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Administrator delete complaint action
  const handleAdminDeleteIssue = async (id: string) => {
    try {
      await fetch(`/api/issues/${id}`, { method: 'DELETE' });
      setIssues(prev => prev.filter(issue => issue.id !== id));
      if (selectedIssueDetail && selectedIssueDetail.id === id) {
        setSelectedIssueDetail(null);
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Render correct view on nav changes
  const renderCurrentView = () => {
    let content: React.ReactNode;
    switch (tab) {
      case 'landing':
        content = <LandingView setTab={setTab} />;
        break;
      case 'dashboard':
        content = (
          <DashboardView
            issues={issues}
            setTab={setTab}
            onVote={handleVote}
            onVerify={handleVerify}
            onComment={handleComment}
            userName={userName}
            setSelectedIssueForDetail={setSelectedIssueDetail}
          />
        );
        break;
      case 'report':
        content = <ReportView onSubmitReport={handleReportSubmit} setTab={setTab} />;
        break;
      case 'map':
        content = (
          <MapView
            issues={issues}
            onVote={handleVote}
            onVerify={handleVerify}
            onComment={handleComment}
            setSelectedIssueForDetail={setSelectedIssueDetail}
          />
        );
        break;
      case 'analytics':
        content = <AnalyticsView issues={issues} />;
        break;
      case 'leaderboard':
        content = <LeaderboardView userPoints={userPoints} userLevel={userLevel} />;
        break;
      case 'insights':
        content = <InsightsView />;
        break;
      case 'admin':
        content = (
          <AdminPanel
            issues={issues}
            onUpdateStatus={handleAdminUpdateStatus}
            onDeleteIssue={handleAdminDeleteIssue}
          />
        );
        break;
      case 'profile':
        content = (
          <ProfileView
            userName={userName}
            setUserName={setUserName}
            userPoints={userPoints}
            userLevel={userLevel}
          />
        );
        break;
      case 'logout':
        content = <LogoutView key="logout" onConfirmLogout={() => setIsAuthenticated(false)} onCancel={() => setTab('dashboard')} />;
        break;
      default:
        content = <LandingView setTab={setTab} />;
    }

    return (
      <motion.div
        key={tab}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -12 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
      >
        {content}
      </motion.div>
    );
  };

  return (
    <AnimatePresence mode="wait">
      {!isAuthenticated ? (
        <LoginView key="login" onLogin={(name) => {
          setUserName(name || 'Marcus Vance');
          setIsAuthenticated(true);
        }} />
      ) : (
        <motion.div 
          key="app"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className={`min-h-screen flex flex-col lg:flex-row ${tab === 'landing' ? 'bg-transparent text-slate-100' : 'bg-transparent text-slate-800 dark:text-slate-100'} transition-colors duration-300`}
        >
          {tab !== 'landing' && <ThreeDBackground monochrome={true} />}
          
          {/* Dynamic Navbar */}
          <Navbar
            currentTab={tab}
            setTab={setTab}
            darkMode={darkMode}
            setDarkMode={setDarkMode}
            userPoints={userPoints}
            userLevel={userLevel}
            isAdmin={isAdmin}
            setIsAdmin={setIsAdmin}
            onLogout={() => setIsAuthenticated(false)}
          />

          {/* Primary content router */}
          <main className="flex-grow flex-1 pointer-events-none relative w-full lg:w-auto h-screen overflow-y-auto">
            <div className="min-h-full pb-20 lg:pb-8 pt-4 lg:pt-8 px-4 lg:px-8">
              <AnimatePresence mode="wait">
                {renderCurrentView()}
              </AnimatePresence>
            </div>
          </main>

          {/* Detail Flyout Popup Modal */}
          {selectedIssueDetail && (
            <IssueDetailModal
              issue={selectedIssueDetail}
              onClose={() => setSelectedIssueDetail(null)}
              onVote={handleVote}
              onComment={handleComment}
            />
          )}

          {/* Floating AI Agent Assistant Chatbot */}
          <AIChatbot />

          {/* Modern custom cursor component */}
          <CustomCursor />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
