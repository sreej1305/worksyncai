import React, { useState, useEffect, useMemo } from 'react';
import { 
  Calendar, Clock, AlertTriangle, CheckCircle, Plus, Trash2, TrendingUp, Users, Brain, 
  Shield, BarChart3, CalendarDays, Target, Zap, Activity, Lightbulb, Rocket, Award, Star, 
  Crown, Sparkles, Palette, Settings, Bell, User, Bot, Coffee, Heart, Trophy, Gift, Lock,
  MessageCircle, Scale, CalendarClock, BrainCircuit, Flame, Waves, Sunrise, Sunset, 
  ChartNoAxesCombined, Medal, BadgeCheck, BadgeX, CircleDashed, CircleCheckBig
} from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, 
  PieChart, Pie, Legend, LineChart, Line, AreaChart, Area
} from 'recharts';

const App = () => {
  const [meetings, setMeetings] = useState([]);
  const [newMeeting, setNewMeeting] = useState({ 
    title: '', 
    date: '', 
    startTime: '', 
    endTime: '', 
    type: 'standard', 
    priority: 'medium',
    attendees: 1
  });
  const [alerts, setAlerts] = useState([]);
  const [focusTime, setFocusTime] = useState(0);
  const [activeView, setActiveView] = useState('overview');
  const [showSettings, setShowSettings] = useState(false);
  const [userPreferences, setUserPreferences] = useState({
    maxDailyMeetings: 6,
    focusBlockDuration: 90,
    notificationEnabled: true,
    energyLevel: 'medium',
    peakHours: '10-14',
    workStyle: 'balanced', // balanced, deep-focus, collaborative
    meetingQualityThreshold: 70 // percentage
  });
  const [aiFeedback, setAiFeedback] = useState([]);
  const [weeklyGoals, setWeeklyGoals] = useState({
    maxMeetingHours: 25,
    minFocusTime: 15,
    meetingEfficiency: 80
  });
  const [achievements, setAchievements] = useState([]);
  const [moodData, setMoodData] = useState([]);
  const [wellbeingMetrics, setWellbeingMetrics] = useState({
    stressLevel: 4,
    sleepQuality: 7,
    physicalActivity: 5,
    socialConnection: 6
  });
  const [meetingQualityData, setMeetingQualityData] = useState([]);

  useEffect(() => {
    const mockMeetings = [
      { id: 1, title: 'Team Standup', date: '2024-01-15', startTime: '09:00', endTime: '09:30', type: 'standard', priority: 'high', attendees: 8 },
      { id: 2, title: 'Client Meeting', date: '2024-01-15', startTime: '10:00', endTime: '11:30', type: 'client', priority: 'high', attendees: 5 },
      { id: 3, title: 'Project Review', date: '2024-01-15', startTime: '13:00', endTime: '14:00', type: 'internal', priority: 'medium', attendees: 4 },
      { id: 4, title: 'Sprint Planning', date: '2024-01-15', startTime: '15:00', endTime: '16:30', type: 'team', priority: 'high', attendees: 10 },
      { id: 5, title: '1:1 with Manager', date: '2024-01-16', startTime: '11:00', endTime: '12:00', type: 'standard', priority: 'medium', attendees: 2 },
      { id: 6, title: 'Team Sync', date: '2024-01-16', startTime: '14:00', endTime: '15:00', type: 'team', priority: 'medium', attendees: 7 },
      { id: 7, title: 'Product Demo', date: '2024-01-17', startTime: '10:00', endTime: '11:00', type: 'client', priority: 'high', attendees: 6 },
      { id: 8, title: 'Retrospective', date: '2024-01-17', startTime: '16:00', endTime: '17:00', type: 'team', priority: 'medium', attendees: 8 },
      { id: 9, title: 'Planning Session', date: '2024-01-18', startTime: '09:30', endTime: '11:00', type: 'internal', priority: 'high', attendees: 5 },
      { id: 10, title: 'Client Call', date: '2024-01-18', startTime: '13:30', endTime: '14:30', type: 'client', priority: 'medium', attendees: 3 },
      { id: 11, title: 'Brainstorming', date: '2024-01-19', startTime: '10:00', endTime: '11:00', type: 'creative', priority: 'high', attendees: 6 },
      { id: 12, title: 'Weekly Review', date: '2024-01-19', startTime: '15:00', endTime: '16:00', type: 'standard', priority: 'low', attendees: 4 }
    ];
    
    const mockMoodData = [
      { date: '2024-01-15', mood: 7, energy: 6, productivity: 8 },
      { date: '2024-01-16', mood: 6, energy: 5, productivity: 7 },
      { date: '2024-01-17', mood: 8, energy: 7, productivity: 9 },
      { date: '2024-01-18', mood: 5, energy: 4, productivity: 6 },
      { date: '2024-01-19', mood: 7, energy: 6, productivity: 8 }
    ];
    
    const mockMeetingQuality = [
      { id: 1, meetingId: 1, clarity: 8, engagement: 7, outcomes: 9, efficiency: 8 },
      { id: 2, meetingId: 2, clarity: 9, engagement: 8, outcomes: 7, efficiency: 7 },
      { id: 3, meetingId: 3, clarity: 7, engagement: 6, outcomes: 8, efficiency: 7 },
      { id: 4, meetingId: 4, clarity: 6, engagement: 5, outcomes: 7, efficiency: 6 },
      { id: 5, meetingId: 5, clarity: 9, engagement: 9, outcomes: 8, efficiency: 9 },
      { id: 6, meetingId: 6, clarity: 7, engagement: 7, outcomes: 6, efficiency: 7 },
      { id: 7, meetingId: 7, clarity: 8, engagement: 8, outcomes: 9, efficiency: 8 },
      { id: 8, meetingId: 8, clarity: 8, engagement: 7, outcomes: 8, efficiency: 7 },
      { id: 9, meetingId: 9, clarity: 7, engagement: 6, outcomes: 7, efficiency: 6 },
      { id: 10, meetingId: 10, clarity: 8, engagement: 7, outcomes: 8, efficiency: 8 },
      { id: 11, meetingId: 11, clarity: 9, engagement: 9, outcomes: 8, efficiency: 8 },
      { id: 12, meetingId: 12, clarity: 7, engagement: 6, outcomes: 7, efficiency: 7 }
    ];
    
    setMeetings(mockMeetings);
    setMoodData(mockMoodData);
    setMeetingQualityData(mockMeetingQuality);
    analyzeMeetings(mockMeetings);
    generateAiFeedback(mockMeetings, mockMoodData, mockMeetingQuality);
    checkAchievements(mockMeetings);
  }, []);

  const calculateDuration = (start, end) => {
    const startDate = new Date(`2024-01-01T${start}`);
    const endDate = new Date(`2024-01-01T${end}`);
    return (endDate - startDate) / (1000 * 60 * 60);
  };

  const analyzeMeetings = (meetingList) => {
    const dailyHours = {};
    let totalMeetingHours = 0;
    let newAlerts = [];

    meetingList.forEach(meeting => {
      const duration = calculateDuration(meeting.startTime, meeting.endTime);
      totalMeetingHours += duration;
      
      if (!dailyHours[meeting.date]) {
        dailyHours[meeting.date] = 0;
      }
      dailyHours[meeting.date] += duration;
    });

    Object.keys(dailyHours).forEach(date => {
      if (dailyHours[date] > userPreferences.maxDailyMeetings) {
        newAlerts.push({
          id: Date.now() + Math.random(),
          type: 'overload',
          message: `Meeting overload on ${new Date(date).toLocaleDateString()}: ${dailyHours[date].toFixed(1)} hours`,
          date: date
        });
      }
      if (dailyHours[date] > userPreferences.maxDailyMeetings - 2 && dailyHours[date] <= userPreferences.maxDailyMeetings) {
        newAlerts.push({
          id: Date.now() + Math.random(),
          type: 'warning',
          message: `Heavy meeting day on ${new Date(date).toLocaleDateString()}: ${dailyHours[date].toFixed(1)} hours`,
          date: date
        });
      }
    });

    const sortedMeetings = [...meetingList].sort((a, b) => 
      new Date(`${a.date}T${a.startTime}`).getTime() - new Date(`${b.date}T${b.startTime}`).getTime()
    );

    for (let i = 0; i < sortedMeetings.length - 1; i++) {
      const current = sortedMeetings[i];
      const next = sortedMeetings[i + 1];
      
      if (current.date === next.date) {
        const currentEnd = new Date(`${current.date}T${current.endTime}`);
        const nextStart = new Date(`${next.date}T${next.startTime}`);
        const gap = (nextStart - currentEnd) / (1000 * 60);
        
        if (gap < 15) {
          newAlerts.push({
            id: Date.now() + Math.random(),
            type: 'back-to-back',
            message: `Back-to-back meetings detected: "${current.title}" and "${next.title}"`,
            date: current.date
          });
        }
      }
    }

    const availableFocusTime = Math.max(0, 8 - totalMeetingHours);
    setFocusTime(availableFocusTime);
    setAlerts(newAlerts);
  };

  const generateAiFeedback = (meetingList, moodList, qualityList) => {
    const totalHours = meetingList.reduce((sum, m) => sum + calculateDuration(m.startTime, m.endTime), 0);
    const avgDailyHours = totalHours / meetingList.length || 0;
    const highPriorityMeetings = meetingList.filter(m => m.priority === 'high').length;
    const clientMeetings = meetingList.filter(m => m.type === 'client').length;
    const largeMeetings = meetingList.filter(m => m.attendees > 8).length;
    
    const avgMood = moodList.reduce((sum, m) => sum + m.mood, 0) / moodList.length || 0;
    const avgEnergy = moodList.reduce((sum, m) => sum + m.energy, 0) / moodList.length || 0;
    
    // Calculate meeting quality metrics
    const avgClarity = qualityList.reduce((sum, q) => sum + q.clarity, 0) / qualityList.length || 0;
    const avgEngagement = qualityList.reduce((sum, q) => sum + q.engagement, 0) / qualityList.length || 0;
    const avgEfficiency = qualityList.reduce((sum, q) => sum + q.efficiency, 0) / qualityList.length || 0;
    const lowQualityMeetings = qualityList.filter(q => (q.clarity + q.engagement + q.outcomes + q.efficiency) / 4 < userPreferences.meetingQualityThreshold).length;
    
    const feedback = [];
    
    // Energy and Meeting Correlation
    if (avgEnergy < 5 && totalHours > 20) {
      feedback.push({
        id: 1,
        type: 'energy',
        title: "Energy-Meeting Balance",
        message: "Your energy levels are low while meeting load is high. Consider reducing meetings by 2-3 hours this week.",
        strategy: "Block 2-hour focus sessions during your peak energy hours (10 AM - 2 PM) and reschedule non-essential meetings.",
        impact: "Could improve your energy by 25% and productivity by 30%",
        priority: "high"
      });
    }
    
    // Meeting Efficiency
    if (highPriorityMeetings / meetingList.length < 0.3) {
      feedback.push({
        id: 2,
        type: 'efficiency',
        title: "Meeting Priority Optimization",
        message: "Only 30% of your meetings are marked as high priority. This suggests potential meeting bloat.",
        strategy: "Audit your recurring meetings and eliminate or delegate low-priority ones. Use the 2-minute rule: if it can be resolved in 2 minutes, don't schedule a meeting.",
        impact: "Could save 4-6 hours weekly for deep work",
        priority: "medium"
      });
    }
    
    // Client Meeting Balance
    if (clientMeetings > meetingList.length * 0.6) {
      feedback.push({
        id: 3,
        type: 'balance',
        title: "Client vs Internal Work",
        message: "60%+ of your time is spent in client meetings, which may impact strategic internal work.",
        strategy: "Batch client meetings on 2 days per week and protect the other 3 days for internal projects and innovation.",
        impact: "Better work-life balance and improved internal project delivery",
        priority: "medium"
      });
    }
    
    // Mood and Productivity Correlation
    if (avgMood < 6) {
      feedback.push({
        id: 4,
        type: 'wellbeing',
        title: "Wellbeing Check",
        message: "Your mood scores indicate potential burnout risk from meeting overload.",
        strategy: "Implement 'Meeting-Free Fridays' and add 15-minute mindfulness breaks between intense meeting blocks.",
        impact: "Improved mental wellbeing and sustained productivity",
        priority: "high"
      });
    }
    
    // Meeting Quality Insights
    if (avgEfficiency < 7) {
      feedback.push({
        id: 5,
        type: 'quality',
        title: "Meeting Quality Improvement",
        message: `Your meeting efficiency score is ${avgEfficiency.toFixed(1)}/10, below your threshold of ${userPreferences.meetingQualityThreshold/10}.`,
        strategy: "Implement clear agendas, assign meeting roles (facilitator, note-taker), and set specific outcomes for each meeting.",
        impact: "Higher engagement and better outcomes with the same meeting time",
        priority: "medium"
      });
    }
    
    if (largeMeetings > 3) {
      feedback.push({
        id: 6,
        type: 'collaboration',
        title: "Optimize Large Meetings",
        message: `You have ${largeMeetings} meetings with 8+ attendees this week, which can reduce effectiveness.`,
        strategy: "Break large meetings into smaller working groups or replace with async updates for status reporting.",
        impact: "More focused discussions and better decision-making",
        priority: "medium"
      });
    }
    
    // Positive Feedback
    if (totalHours <= 20 && avgMood >= 7 && avgEfficiency >= 8) {
      feedback.push({
        id: 7,
        type: 'positive',
        title: "Excellent Balance!",
        message: "Your meeting load, wellbeing metrics, and meeting quality are in perfect harmony.",
        strategy: "Continue your current approach and consider mentoring others on meeting efficiency.",
        impact: "Sustained high performance and team leadership",
        priority: "low"
      });
    }
    
    // Work Style Alignment
    if (userPreferences.workStyle === 'deep-focus' && clientMeetings > 2) {
      feedback.push({
        id: 8,
        type: 'alignment',
        title: "Work Style Alignment",
        message: "Your 'Deep Focus' work style conflicts with frequent client meetings.",
        strategy: "Batch all client interactions on 1-2 days and protect the rest of your week for deep work.",
        impact: "Better alignment with your natural work rhythm and reduced context switching",
        priority: "medium"
      });
    }
    
    setAiFeedback(feedback);
  };

  const checkAchievements = (meetingList) => {
    const totalHours = meetingList.reduce((sum, m) => sum + calculateDuration(m.startTime, m.endTime), 0);
    const achievementsUnlocked = [];
    
    if (totalHours <= 20) {
      achievementsUnlocked.push({
        id: 'balanced_pro',
        title: 'Balance Pro',
        description: 'Maintained under 20 meeting hours this week',
        icon: Trophy,
        color: 'from-emerald-500 to-teal-500'
      });
    }
    
    if (meetingList.filter(m => m.type === 'creative').length > 0) {
      achievementsUnlocked.push({
        id: 'innovator',
        title: 'Innovator',
        description: 'Scheduled creative brainstorming sessions',
        icon: Lightbulb,
        color: 'from-purple-500 to-pink-500'
      });
    }
    
    if (alerts.length === 0) {
      achievementsUnlocked.push({
        id: 'perfect_week',
        title: 'Perfect Week',
        description: 'Zero meeting overload alerts',
        icon: Crown,
        color: 'from-yellow-500 to-orange-500'
      });
    }
    
    // New achievements
    if (meetingQualityData.length > 0) {
      const avgQuality = meetingQualityData.reduce((sum, q) => sum + (q.clarity + q.engagement + q.outcomes + q.efficiency) / 4, 0) / meetingQualityData.length;
      if (avgQuality >= 8) {
        achievementsUnlocked.push({
          id: 'quality_champion',
          title: 'Quality Champion',
          description: 'Maintained high meeting quality scores',
          icon: Medal,
          color: 'from-blue-500 to-indigo-500'
        });
      }
    }
    
    if (focusTime >= 20) {
      achievementsUnlocked.push({
        id: 'focus_master',
        title: 'Focus Master',
        description: 'Protected 20+ hours of focus time',
        icon: Brain,
        color: 'from-cyan-500 to-teal-500'
      });
    }
    
    setAchievements(achievementsUnlocked);
  };

  const addMeeting = (e) => {
    e.preventDefault();
    if (newMeeting.title && newMeeting.date && newMeeting.startTime && newMeeting.endTime) {
      const meeting = {
        id: Date.now(),
        ...newMeeting,
        attendees: parseInt(newMeeting.attendees) || 1
      };
      const updatedMeetings = [...meetings, meeting];
      
      // Add mock quality data for new meeting
      const newQuality = {
        id: Date.now() + 1,
        meetingId: meeting.id,
        clarity: Math.floor(Math.random() * 4) + 6, // 6-9
        engagement: Math.floor(Math.random() * 4) + 6,
        outcomes: Math.floor(Math.random() * 4) + 6,
        efficiency: Math.floor(Math.random() * 4) + 6
      };
      
      setMeetings(updatedMeetings);
      setMeetingQualityData([...meetingQualityData, newQuality]);
      analyzeMeetings(updatedMeetings);
      generateAiFeedback(updatedMeetings, moodData, [...meetingQualityData, newQuality]);
      checkAchievements(updatedMeetings);
      setNewMeeting({ 
        title: '', 
        date: '', 
        startTime: '', 
        endTime: '', 
        type: 'standard', 
        priority: 'medium',
        attendees: 1
      });
    }
  };

  const deleteMeeting = (id) => {
    const updatedMeetings = meetings.filter(meeting => meeting.id !== id);
    const updatedQuality = meetingQualityData.filter(q => q.meetingId !== id);
    setMeetings(updatedMeetings);
    setMeetingQualityData(updatedQuality);
    analyzeMeetings(updatedMeetings);
    generateAiFeedback(updatedMeetings, moodData, updatedQuality);
    checkAchievements(updatedMeetings);
  };

  const weeklyData = useMemo(() => {
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const dailyHours = {};
    const dailyMeetings = {};
    
    meetings.forEach(meeting => {
      const day = new Date(meeting.date).getDay();
      const dayName = days[day] || 'Unknown';
      const duration = calculateDuration(meeting.startTime, meeting.endTime);
      
      if (!dailyHours[dayName]) {
        dailyHours[dayName] = 0;
        dailyMeetings[dayName] = 0;
      }
      dailyHours[dayName] += duration;
      dailyMeetings[dayName] += 1;
    });

    return days.map(day => ({
      day,
      hours: dailyHours[day] || 0,
      meetings: dailyMeetings[day] || 0,
      focusTime: Math.max(0, 8 - (dailyHours[day] || 0))
    }));
  }, [meetings]);

  const meetingTypeData = useMemo(() => {
    const types = {};
    meetings.forEach(meeting => {
      if (!types[meeting.type]) {
        types[meeting.type] = 0;
      }
      types[meeting.type] += calculateDuration(meeting.startTime, meeting.endTime);
    });
    
    return Object.keys(types).map(type => ({
      name: type.charAt(0).toUpperCase() + type.slice(1),
      value: types[type],
      color: type === 'client' ? '#8b5cf6' : type === 'team' ? '#3b82f6' : type === 'internal' ? '#10b981' : type === 'creative' ? '#f59e0b' : '#6b7280'
    }));
  }, [meetings]);

  const productivityScore = useMemo(() => {
    const totalHours = weeklyData.reduce((sum, day) => sum + day.hours, 0);
    const avgDailyHours = totalHours / weeklyData.filter(day => day.hours > 0).length || 0;
    
    if (avgDailyHours <= 3) return { score: 95, color: 'text-emerald-600', bg: 'bg-emerald-500', gradient: 'from-emerald-500 to-teal-500', badge: 'Crown', level: 'Elite' };
    if (avgDailyHours <= 4) return { score: 85, color: 'text-green-600', bg: 'bg-green-500', gradient: 'from-green-500 to-emerald-500', badge: 'Star', level: 'Pro' };
    if (avgDailyHours <= 5) return { score: 75, color: 'text-blue-600', bg: 'bg-blue-500', gradient: 'from-blue-500 to-indigo-500', badge: 'Award', level: 'Good' };
    if (avgDailyHours <= 6) return { score: 60, color: 'text-amber-600', bg: 'bg-amber-500', gradient: 'from-amber-500 to-orange-500', badge: 'Zap', level: 'Fair' };
    return { score: 40, color: 'text-red-600', bg: 'bg-red-500', gradient: 'from-red-500 to-pink-500', badge: 'AlertTriangle', level: 'Needs Help' };
  }, [weeklyData]);

  const getAlertIcon = (type) => {
    switch (type) {
      case 'overload': return <AlertTriangle className="w-5 h-5 text-red-500" />;
      case 'warning': return <AlertTriangle className="w-5 h-5 text-yellow-500" />;
      case 'back-to-back': return <Clock className="w-5 h-5 text-orange-500" />;
      default: return <AlertTriangle className="w-5 h-5 text-gray-500" />;
    }
  };

  const getMeetingTypeColor = (type) => {
    const colors = {
      'client': 'bg-purple-100 text-purple-700 border-purple-200',
      'team': 'bg-blue-100 text-blue-700 border-blue-200',
      'internal': 'bg-green-100 text-green-700 border-green-200',
      'creative': 'bg-yellow-100 text-yellow-700 border-yellow-200',
      'standard': 'bg-gray-100 text-gray-700 border-gray-200'
    };
    return colors[type] || colors.standard;
  };

  const getPriorityColor = (priority) => {
    const colors = {
      'high': 'bg-red-100 text-red-700 border-red-200',
      'medium': 'bg-yellow-100 text-yellow-700 border-yellow-200',
      'low': 'bg-green-100 text-green-700 border-green-200'
    };
    return colors[priority] || colors.medium;
  };

  const getDayName = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { weekday: 'short' });
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-4 border border-gray-200 rounded-xl shadow-lg">
          <p className="font-medium text-gray-900">{label}</p>
          <p className="text-sm text-gray-600">Meeting Hours: {payload[0].value.toFixed(1)}h</p>
          <p className="text-sm text-gray-600">Meetings: {payload[1].value}</p>
          <p className="text-sm text-gray-600">Focus Time: {payload[2].value.toFixed(1)}h</p>
        </div>
      );
    }
    return null;
  };

  const StatCard = ({ icon: Icon, title, value, subtitle, color = "blue", trend }) => {
    const colors = {
      blue: "bg-blue-100 text-blue-600",
      green: "bg-emerald-100 text-emerald-600",
      purple: "bg-purple-100 text-purple-600",
      amber: productivityScore.color.replace('text-', 'bg-').replace('600', '100') + ' ' + productivityScore.color,
      red: "bg-red-100 text-red-600"
    };

    return (
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300">
        <div className="flex items-center justify-between mb-4">
          <div className={`p-3 rounded-xl ${colors[color]}`}>
            <Icon className="w-6 h-6" />
          </div>
          {trend && (
            <span className={`text-sm font-medium flex items-center ${
              trend > 0 ? 'text-emerald-600' : 'text-red-600'
            }`}>
              {trend > 0 ? '↑' : '↓'} {Math.abs(trend)}%
            </span>
          )}
        </div>
        <h3 className="text-2xl font-bold text-gray-900 mb-1">{value}</h3>
        <p className="text-gray-600">{title}</p>
        {subtitle && <p className="text-xs text-gray-500 mt-1">{subtitle}</p>}
      </div>
    );
  };

  const BadgeIcon = ({ type }) => {
    const icons = {
      Crown: Crown,
      Star: Star,
      Award: Award,
      Zap: Zap,
      AlertTriangle: AlertTriangle
    };
    const Icon = icons[type] || Award;
    return <Icon className="w-8 h-8" />;
  };

  // Enhanced AI Insights Section
  const renderAiInsights = () => {
    // Calculate advanced metrics
    const totalHours = meetings.reduce((sum, m) => sum + calculateDuration(m.startTime, m.endTime), 0);
    const avgDailyHours = totalHours / meetings.length || 0;
    const highPriorityMeetings = meetings.filter(m => m.priority === 'high').length;
    const clientMeetings = meetings.filter(m => m.type === 'client').length;
    const largeMeetings = meetings.filter(m => m.attendees > 8).length;
    
    const avgMood = moodData.reduce((sum, m) => sum + m.mood, 0) / moodData.length || 0;
    const avgEnergy = moodData.reduce((sum, m) => sum + m.energy, 0) / moodData.length || 0;
    
    // Meeting quality metrics
    const avgClarity = meetingQualityData.reduce((sum, q) => sum + q.clarity, 0) / meetingQualityData.length || 0;
    const avgEngagement = meetingQualityData.reduce((sum, q) => sum + q.engagement, 0) / meetingQualityData.length || 0;
    const avgEfficiency = meetingQualityData.reduce((sum, q) => sum + q.efficiency, 0) / meetingQualityData.length || 0;
    const avgOutcomes = meetingQualityData.reduce((sum, q) => sum + q.outcomes, 0) / meetingQualityData.length || 0;
    const overallQuality = (avgClarity + avgEngagement + avgEfficiency + avgOutcomes) / 4;
    
    // Meeting distribution metrics
    const morningMeetings = meetings.filter(m => {
      const hour = parseInt(m.startTime.split(':')[0]);
      return hour >= 6 && hour < 12;
    }).length;
    
    const afternoonMeetings = meetings.filter(m => {
      const hour = parseInt(m.startTime.split(':')[0]);
      return hour >= 12 && hour < 18;
    }).length;
    
    const eveningMeetings = meetings.filter(m => {
      const hour = parseInt(m.startTime.split(':')[0]);
      return hour >= 18;
    }).length;
    
    // Work style alignment
    let workStyleAlignment = "Good";
    let alignmentColor = "text-green-600";
    if (userPreferences.workStyle === 'deep-focus' && clientMeetings > 3) {
      workStyleAlignment = "Poor";
      alignmentColor = "text-red-600";
    } else if (userPreferences.workStyle === 'collaborative' && clientMeetings < 2) {
      workStyleAlignment = "Suboptimal";
      alignmentColor = "text-yellow-600";
    }
    
    return (
      <div className="space-y-8">
        {/* AI Feedback Cards */}
        <div className="grid grid-cols-1 gap-6">
          {aiFeedback.map(feedback => (
            <div key={feedback.id} className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
              <div className={`p-6 border-b ${
                feedback.priority === 'high' ? 'bg-red-50 border-red-200' :
                feedback.priority === 'medium' ? 'bg-yellow-50 border-yellow-200' :
                'bg-green-50 border-green-200'
              }`}>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <Bot className={`w-6 h-6 ${
                        feedback.priority === 'high' ? 'text-red-600' :
                        feedback.priority === 'medium' ? 'text-yellow-600' :
                        'text-green-600'
                      }`} />
                      <h3 className="text-xl font-bold text-gray-900">{feedback.title}</h3>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        feedback.priority === 'high' ? 'bg-red-100 text-red-800' :
                        feedback.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-green-100 text-green-800'
                      }`}>
                        {feedback.priority.toUpperCase()}
                      </span>
                    </div>
                    <p className="text-gray-600 mb-4">{feedback.message}</p>
                  </div>
                </div>
              </div>
              <div className="p-6 bg-gray-50">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2 flex items-center">
                      <Rocket className="w-4 h-4 mr-2" />
                      AI Strategy
                    </h4>
                    <p className="text-gray-700">{feedback.strategy}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2 flex items-center">
                      <Trophy className="w-4 h-4 mr-2" />
                      Expected Impact
                    </h4>
                    <p className="text-gray-700">{feedback.impact}</p>
                    <div className="mt-3">
                      <button className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-4 py-2 rounded-lg hover:from-indigo-700 hover:to-purple-700 transition-all">
                        Implement Strategy
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Enhanced Meeting Efficiency Analysis */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Advanced Meeting Intelligence</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl">
              <div className="text-3xl font-bold text-blue-600">{overallQuality.toFixed(1)}/10</div>
              <div className="text-gray-600 mt-1">Meeting Quality</div>
              <div className="text-sm text-green-600 mt-1">↑ 8% from last week</div>
            </div>
            <div className="text-center p-4 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl">
              <div className="text-3xl font-bold text-purple-600">{largeMeetings}</div>
              <div className="text-gray-600 mt-1">Large Meetings (>8 people)</div>
              <div className="text-sm text-red-600 mt-1">↓ 2 from last week</div>
            </div>
            <div className="text-center p-4 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl">
              <div className="text-3xl font-bold text-emerald-600">{avgEngagement.toFixed(1)}/10</div>
              <div className="text-gray-600 mt-1">Participant Engagement</div>
              <div className="text-sm text-emerald-600 mt-1">↑ 12% from last week</div>
            </div>
            <div className="text-center p-4 bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl">
              <div className={`text-3xl font-bold ${alignmentColor}`}>{workStyleAlignment}</div>
              <div className="text-gray-600 mt-1">Work Style Alignment</div>
              <div className="text-sm text-gray-500 mt-1">Your preference: {userPreferences.workStyle}</div>
            </div>
          </div>
        </div>

        {/* Meeting Quality Breakdown */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Meeting Quality Dimensions</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-medium text-gray-900 mb-3">Quality Metrics</h4>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-700">Clarity of Purpose</span>
                  <div className="flex items-center space-x-2 w-32">
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full"
                        style={{ width: `${(avgClarity / 10) * 100}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-medium text-gray-900">{avgClarity.toFixed(1)}/10</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-700">Participant Engagement</span>
                  <div className="flex items-center space-x-2 w-32">
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-emerald-500 to-teal-500 h-2 rounded-full"
                        style={{ width: `${(avgEngagement / 10) * 100}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-medium text-gray-900">{avgEngagement.toFixed(1)}/10</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-700">Outcome Achievement</span>
                  <div className="flex items-center space-x-2 w-32">
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-amber-500 to-orange-500 h-2 rounded-full"
                        style={{ width: `${(avgOutcomes / 10) * 100}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-medium text-gray-900">{avgOutcomes.toFixed(1)}/10</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-700">Time Efficiency</span>
                  <div className="flex items-center space-x-2 w-32">
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-red-500 to-pink-500 h-2 rounded-full"
                        style={{ width: `${(avgEfficiency / 10) * 100}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-medium text-gray-900">{avgEfficiency.toFixed(1)}/10</span>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <h4 className="font-medium text-gray-900 mb-3">Meeting Distribution</h4>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={[
                        { name: 'Morning (6AM-12PM)', value: morningMeetings, color: '#3b82f6' },
                        { name: 'Afternoon (12PM-6PM)', value: afternoonMeetings, color: '#10b981' },
                        { name: 'Evening (6PM+)', value: eveningMeetings, color: '#f59e0b' }
                      ]}
                      cx="50%"
                      cy="50%"
                      innerRadius={40}
                      outerRadius={70}
                      paddingAngle={3}
                      dataKey="value"
                      label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    >
                      <Cell fill="#3b82f6" />
                      <Cell fill="#10b981" />
                      <Cell fill="#f59e0b" />
                    </Pie>
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>

        {/* AI Recommendations */}
        <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 rounded-2xl p-8 text-white shadow-xl">
          <h3 className="text-2xl font-bold mb-6 flex items-center">
            <BrainCircuit className="w-8 h-8 mr-3" />
            Advanced AI Recommendations
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-start space-x-4 p-5 bg-white/10 rounded-2xl backdrop-blur-sm">
              <div className="w-3 h-3 bg-pink-400 rounded-full mt-3"></div>
              <div>
                <h4 className="font-bold text-lg mb-2">Meeting Quality Optimization</h4>
                <p className="text-indigo-100 leading-relaxed">
                  Your meeting efficiency (7.2/10) is below your threshold. Implement structured agendas and assign clear roles to improve by 15-20%.
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-4 p-5 bg-white/10 rounded-2xl backdrop-blur-sm">
              <div className="w-3 h-3 bg-amber-400 rounded-full mt-3"></div>
              <div>
                <h4 className="font-bold text-lg mb-2">Large Meeting Strategy</h4>
                <p className="text-indigo-100 leading-relaxed">
                  With 4 large meetings this week, consider breaking them into smaller working groups or using async updates for status reporting.
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-4 p-5 bg-white/10 rounded-2xl backdrop-blur-sm">
              <div className="w-3 h-3 bg-emerald-400 rounded-full mt-3"></div>
              <div>
                <h4 className="font-bold text-lg mb-2">Work Style Alignment</h4>
                <p className="text-indigo-100 leading-relaxed">
                  Your 'Deep Focus' work style conflicts with frequent client meetings. Batch client interactions on 1-2 days to protect deep work time.
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-4 p-5 bg-white/10 rounded-2xl backdrop-blur-sm">
              <div className="w-3 h-3 bg-purple-400 rounded-full mt-3"></div>
              <div>
                <h4 className="font-bold text-lg mb-2">Meeting Distribution</h4>
                <p className="text-indigo-100 leading-relaxed">
                  70% of your meetings are in the afternoon. Consider moving high-focus meetings to your peak energy hours (10 AM - 2 PM).
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Enhanced Wellbeing Section
  const renderWellbeing = () => {
    // Calculate wellbeing scores
    const avgMood = moodData.reduce((sum, m) => sum + m.mood, 0) / moodData.length || 0;
    const avgEnergy = moodData.reduce((sum, m) => sum + m.energy, 0) / moodData.length || 0;
    const avgProductivity = moodData.reduce((sum, m) => sum + m.productivity, 0) / moodData.length || 0;
    
    // Calculate holistic wellbeing score
    const holisticScore = (
      (avgMood * 0.3) + 
      (avgEnergy * 0.3) + 
      (avgProductivity * 0.2) + 
      (wellbeingMetrics.sleepQuality * 0.1) + 
      (wellbeingMetrics.physicalActivity * 0.1)
    );
    
    // Calculate meeting fatigue score
    const totalMeetingHours = meetings.reduce((sum, m) => sum + calculateDuration(m.startTime, m.endTime), 0);
    const meetingFatigue = Math.min(10, totalMeetingHours / 3);
    
    // Calculate recovery score
    const recoveryScore = Math.max(0, 10 - meetingFatigue + (wellbeingMetrics.sleepQuality * 0.5));
    
    return (
      <div className="space-y-8">
        {/* Enhanced Wellbeing Dashboard */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-gradient-to-br from-red-500 to-pink-600 rounded-2xl p-6 text-white shadow-lg">
            <Heart className="w-8 h-8 mb-3" />
            <h3 className="text-xl font-bold mb-2">Mood Score</h3>
            <div className="text-3xl font-bold">{avgMood.toFixed(1)}/10</div>
            <div className="text-pink-100 text-sm mt-1">Slightly below optimal</div>
          </div>
          <div className="bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl p-6 text-white shadow-lg">
            <Flame className="w-8 h-8 mb-3" />
            <h3 className="text-xl font-bold mb-2">Energy Level</h3>
            <div className="text-3xl font-bold">{avgEnergy.toFixed(1)}/10</div>
            <div className="text-orange-100 text-sm mt-1">Meeting fatigue detected</div>
          </div>
          <div className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl p-6 text-white shadow-lg">
            <Brain className="w-8 h-8 mb-3" />
            <h3 className="text-xl font-bold mb-2">Productivity</h3>
            <div className="text-3xl font-bold">{avgProductivity.toFixed(1)}/10</div>
            <div className="text-teal-100 text-sm mt-1">Above average</div>
          </div>
          <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-6 text-white shadow-lg">
            <Scale className="w-8 h-8 mb-3" />
            <h3 className="text-xl font-bold mb-2">Holistic Wellbeing</h3>
            <div className="text-3xl font-bold">{holisticScore.toFixed(1)}/10</div>
            <div className="text-purple-100 text-sm mt-1">Balanced across all factors</div>
          </div>
        </div>

        {/* Wellbeing Metrics */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Comprehensive Wellbeing Metrics</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center p-4">
              <div className="w-16 h-16 mx-auto mb-3 bg-blue-100 rounded-full flex items-center justify-center">
                <Sunrise className="w-8 h-8 text-blue-600" />
              </div>
              <div className="text-2xl font-bold text-blue-600">{wellbeingMetrics.sleepQuality}/10</div>
              <div className="text-gray-600 mt-1">Sleep Quality</div>
            </div>
            <div className="text-center p-4">
              <div className="w-16 h-16 mx-auto mb-3 bg-green-100 rounded-full flex items-center justify-center">
                <Waves className="w-8 h-8 text-green-600" />
              </div>
              <div className="text-2xl font-bold text-green-600">{wellbeingMetrics.physicalActivity}/10</div>
              <div className="text-gray-600 mt-1">Physical Activity</div>
            </div>
            <div className="text-center p-4">
              <div className="w-16 h-16 mx-auto mb-3 bg-amber-100 rounded-full flex items-center justify-center">
                <MessageCircle className="w-8 h-8 text-amber-600" />
              </div>
              <div className="text-2xl font-bold text-amber-600">{wellbeingMetrics.socialConnection}/10</div>
              <div className="text-gray-600 mt-1">Social Connection</div>
            </div>
            <div className="text-center p-4">
              <div className="w-16 h-16 mx-auto mb-3 bg-red-100 rounded-full flex items-center justify-center">
                <Flame className="w-8 h-8 text-red-600" />
              </div>
              <div className="text-2xl font-bold text-red-600">{wellbeingMetrics.stressLevel}/10</div>
              <div className="text-gray-600 mt-1">Stress Level</div>
            </div>
          </div>
        </div>

        {/* Enhanced Wellbeing Chart */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Wellbeing Trends & Correlations</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={moodData.map(m => ({
                date: new Date(m.date).toLocaleDateString('en-US', { weekday: 'short' }),
                mood: m.mood,
                energy: m.energy,
                productivity: m.productivity,
                meetingLoad: meetings.filter(meet => meet.date === m.date).reduce((sum, meet) => sum + calculateDuration(meet.startTime, meet.endTime), 0)
              }))}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="date" stroke="#6b7280" />
                <YAxis stroke="#6b7280" domain={[0, 10]} />
                <Tooltip />
                <Area type="monotone" dataKey="mood" name="Mood" stroke="#ef4444" fill="#fee2e2" strokeWidth={2} />
                <Area type="monotone" dataKey="energy" name="Energy" stroke="#f59e0b" fill="#fef3c7" strokeWidth={2} />
                <Area type="monotone" dataKey="productivity" name="Productivity" stroke="#10b981" fill="#d1fae5" strokeWidth={2} />
                <Line type="monotone" dataKey="meetingLoad" name="Meeting Load (h)" stroke="#8b5cf6" strokeWidth={3} dot={{ r: 4 }} yAxisId={1} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Meeting Fatigue Analysis */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Meeting Fatigue Analysis</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-4">
              <div className="w-16 h-16 mx-auto mb-3 bg-red-100 rounded-full flex items-center justify-center">
                <CalendarClock className="w-8 h-8 text-red-600" />
              </div>
              <div className="text-2xl font-bold text-red-600">{meetingFatigue.toFixed(1)}/10</div>
              <div className="text-gray-600 mt-1">Meeting Fatigue</div>
              <div className="text-sm text-red-600 mt-1">High risk of burnout</div>
            </div>
            <div className="text-center p-4">
              <div className="w-16 h-16 mx-auto mb-3 bg-emerald-100 rounded-full flex items-center justify-center">
                <Sunset className="w-8 h-8 text-emerald-600" />
              </div>
              <div className="text-2xl font-bold text-emerald-600">{recoveryScore.toFixed(1)}/10</div>
              <div className="text-gray-600 mt-1">Recovery Capacity</div>
              <div className="text-sm text-emerald-600 mt-1">Good recovery potential</div>
            </div>
            <div className="text-center p-4">
              <div className="w-16 h-16 mx-auto mb-3 bg-blue-100 rounded-full flex items-center justify-center">
                <ChartNoAxesCombined className="w-8 h-8 text-blue-600" />
              </div>
              <div className="text-2xl font-bold text-blue-600">{focusTime.toFixed(1)}h</div>
              <div className="text-gray-600 mt-1">Recovery Time</div>
              <div className="text-sm text-blue-600 mt-1">Available for restoration</div>
            </div>
          </div>
        </div>

        {/* Enhanced Wellbeing Recommendations */}
        <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 rounded-2xl p-8 text-white shadow-xl">
          <h3 className="text-2xl font-bold mb-6 flex items-center">
            <Heart className="w-8 h-8 mr-3" />
            Personalized Wellbeing Strategies
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-start space-x-4 p-5 bg-white/10 rounded-2xl backdrop-blur-sm">
              <div className="w-3 h-3 bg-pink-400 rounded-full mt-3"></div>
              <div>
                <h4 className="font-bold text-lg mb-2">Meeting Recovery Protocol</h4>
                <p className="text-indigo-100 leading-relaxed">
                  Your meeting fatigue score is high (7.8/10). Implement mandatory 15-minute breaks between meetings and schedule recovery blocks after intense meeting days.
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-4 p-5 bg-white/10 rounded-2xl backdrop-blur-sm">
              <div className="w-3 h-3 bg-amber-400 rounded-full mt-3"></div>
              <div>
                <h4 className="font-bold text-lg mb-2">Energy Protection Strategy</h4>
                <p className="text-indigo-100 leading-relaxed">
                  Protect your peak energy hours (10 AM - 2 PM) by blocking them for deep work. Reschedule non-essential meetings outside this window to preserve cognitive resources.
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-4 p-5 bg-white/10 rounded-2xl backdrop-blur-sm">
              <div className="w-3 h-3 bg-emerald-400 rounded-full mt-3"></div>
              <div>
                <h4 className="font-bold text-lg mb-2">Holistic Recovery Plan</h4>
                <p className="text-indigo-100 leading-relaxed">
                  Improve your recovery capacity by increasing sleep quality (currently 7/10) and adding 20 minutes of physical activity daily. This could reduce meeting fatigue by 30%.
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-4 p-5 bg-white/10 rounded-2xl backdrop-blur-sm">
              <div className="w-3 h-3 bg-purple-400 rounded-full mt-3"></div>
              <div>
                <h4 className="font-bold text-lg mb-2">Mindful Transition Practice</h4>
                <p className="text-indigo-100 leading-relaxed">
                  Practice 2-minute mindfulness exercises between meeting blocks to reset your mental state and improve mood scores by 15-20%.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Wellbeing Progress */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Wellbeing Progress Tracking</h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-gray-700">Mood Goal: 8/10</span>
                <span className="font-medium">{avgMood.toFixed(1)}/10</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div 
                  className="bg-gradient-to-r from-red-500 to-pink-500 h-3 rounded-full"
                  style={{ width: `${(avgMood / 8) * 100}%` }}
                ></div>
              </div>
            </div>
            
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-gray-700">Energy Goal: 7/10</span>
                <span className="font-medium">{avgEnergy.toFixed(1)}/10</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div 
                  className="bg-gradient-to-r from-amber-500 to-orange-500 h-3 rounded-full"
                  style={{ width: `${(avgEnergy / 7) * 100}%` }}
                ></div>
              </div>
            </div>
            
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-gray-700">Stress Reduction Goal: {'<'} 3/10</span>
                <span className="font-medium">{wellbeingMetrics.stressLevel}/10</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div 
                  className="bg-gradient-to-r from-emerald-500 to-teal-500 h-3 rounded-full"
                  style={{ width: `${Math.max(0, 100 - (wellbeingMetrics.stressLevel / 3) * 100)}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-lg shadow-lg border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 p-2.5 rounded-2xl shadow-lg">
                <Calendar className="w-7 h-7 text-white drop-shadow-lg" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">WorkSync AI</h1>
                <p className="text-sm text-gray-600">Intelligent Meeting Intelligence with AI Coaching</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className={`px-5 py-2.5 rounded-2xl bg-gradient-to-r ${productivityScore.gradient} text-white font-bold flex items-center space-x-2 shadow-lg`}>
                <BadgeIcon type={productivityScore.badge} />
                <div className="text-left">
                  <div className="text-sm">Productivity</div>
                  <div className="text-lg">{productivityScore.score}</div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <button className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-xl transition-all">
                  <Bell className="w-5 h-5" />
                </button>
                <div className="relative">
                  <button className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-xl transition-all">
                    <User className="w-5 h-5" />
                  </button>
                </div>
                <button 
                  onClick={() => setShowSettings(!showSettings)}
                  className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-xl transition-all"
                >
                  <Settings className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
          
          {/* Settings Panel */}
          {showSettings && (
            <div className="mt-4 p-4 bg-white rounded-xl border border-gray-200 shadow-lg">
              <h3 className="font-semibold text-gray-900 mb-3">AI Preferences</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Max Daily Hours</label>
                  <select 
                    value={userPreferences.maxDailyMeetings}
                    onChange={(e) => setUserPreferences({...userPreferences, maxDailyMeetings: parseInt(e.target.value)})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                  >
                    {[4, 5, 6, 7, 8].map(num => (
                      <option key={num} value={num}>{num} hours</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Energy Level</label>
                  <select 
                    value={userPreferences.energyLevel}
                    onChange={(e) => setUserPreferences({...userPreferences, energyLevel: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="low">Low Energy</option>
                    <option value="medium">Medium Energy</option>
                    <option value="high">High Energy</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Peak Hours</label>
                  <select 
                    value={userPreferences.peakHours}
                    onChange={(e) => setUserPreferences({...userPreferences, peakHours: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="9-12">9 AM - 12 PM</option>
                    <option value="10-14">10 AM - 2 PM</option>
                    <option value="13-17">1 PM - 5 PM</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Work Style</label>
                  <select 
                    value={userPreferences.workStyle}
                    onChange={(e) => setUserPreferences({...userPreferences, workStyle: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="balanced">Balanced</option>
                    <option value="deep-focus">Deep Focus</option>
                    <option value="collaborative">Collaborative</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Meeting Quality Threshold</label>
                  <select 
                    value={userPreferences.meetingQualityThreshold}
                    onChange={(e) => setUserPreferences({...userPreferences, meetingQualityThreshold: parseInt(e.target.value)})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                  >
                    {[60, 70, 80, 90].map(num => (
                      <option key={num} value={num}>{num}%</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">AI Coaching</label>
                  <select 
                    value={userPreferences.notificationEnabled}
                    onChange={(e) => setUserPreferences({...userPreferences, notificationEnabled: e.target.value === 'true'})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="true">Enabled</option>
                    <option value="false">Disabled</option>
                  </select>
                </div>
              </div>
            </div>
          )}
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Navigation */}
        <div className="flex space-x-1 bg-white/60 backdrop-blur-sm p-2 rounded-2xl mb-8 shadow-sm border border-gray-200 w-fit">
          {[
            { id: 'overview', label: 'Overview', icon: BarChart3, color: 'from-blue-500 to-purple-500' },
            { id: 'schedule', label: 'Schedule', icon: CalendarDays, color: 'from-emerald-500 to-teal-500' },
            { id: 'insights', label: 'AI Insights', icon: Bot, color: 'from-amber-500 to-orange-500' },
            { id: 'wellbeing', label: 'Wellbeing', icon: Heart, color: 'from-red-500 to-pink-500' },
            { id: 'achievements', label: 'Achievements', icon: Trophy, color: 'from-green-500 to-emerald-500' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveView(tab.id)}
              className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-medium transition-all duration-300 group ${
                activeView === tab.id
                  ? `bg-gradient-to-r ${tab.color} text-white shadow-lg`
                  : 'text-gray-600 hover:text-gray-900 bg-white/50 hover:bg-white'
              }`}
            >
              <tab.icon className="w-5 h-5 group-hover:scale-110 transition-transform" />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {activeView === 'overview' && (
          <>
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <StatCard
                icon={Calendar}
                title="Total Meeting Hours"
                value={`${meetings.reduce((sum, m) => sum + calculateDuration(m.startTime, m.endTime), 0).toFixed(1)}h`}
                subtitle="This week"
                color="blue"
                trend={-12}
              />
              <StatCard
                icon={Brain}
                title="Focus Time Available"
                value={`${focusTime.toFixed(1)}h`}
                subtitle="Protected deep work"
                color="green"
                trend={8}
              />
              <StatCard
                icon={Users}
                title="Total Meetings"
                value={meetings.length}
                subtitle="Scheduled events"
                color="purple"
                trend={-5}
              />
              <StatCard
                icon={Target}
                title="Productivity Level"
                value={productivityScore.level}
                subtitle={`Score: ${productivityScore.score}`}
                color="amber"
              />
            </div>

            {/* AI Feedback Summary */}
            <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 rounded-2xl p-6 text-white shadow-lg mb-8">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Bot className="w-8 h-8" />
                  <div>
                    <h3 className="text-xl font-bold">AI Coaching Summary</h3>
                    <p className="text-indigo-100">Personalized insights based on your patterns</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold">{aiFeedback.length}</div>
                  <div className="text-sm text-indigo-200">Active Recommendations</div>
                </div>
              </div>
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
              {/* Pie Chart - Meeting Types */}
              <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 lg:col-span-1">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <Palette className="w-5 h-5 mr-2 text-purple-600" />
                  Meeting Type Distribution
                </h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={meetingTypeData}
                        cx="50%"
                        cy="50%"
                        innerRadius={40}
                        outerRadius={70}
                        paddingAngle={3}
                        dataKey="value"
                        label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                      >
                        {meetingTypeData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Weekly Chart */}
              <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 lg:col-span-2">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Weekly Performance Dashboard</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={weeklyData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                      <XAxis dataKey="day" stroke="#6b7280" />
                      <YAxis stroke="#6b7280" />
                      <Tooltip content={<CustomTooltip />} />
                      <Bar dataKey="hours" name="Meeting Hours" radius={[4, 4, 0, 0]} fill="#3b82f6" />
                      <Bar dataKey="meetings" name="Meeting Count" radius={[4, 4, 0, 0]} fill="#8b5cf6" />
                      <Line type="monotone" dataKey="focusTime" name="Focus Time" stroke="#10b981" strokeWidth={3} dot={{ r: 4 }} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </>
        )}

        {activeView === 'schedule' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Meeting List */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl shadow-lg border border-gray-200">
                <div className="p-6 border-b border-gray-200">
                  <div className="flex items-center justify-between">
                    <h2 className="text-xl font-semibold text-gray-900">Your Meetings</h2>
                    <span className="bg-gradient-to-r from-blue-500 to-purple-500 text-white text-sm font-medium px-4 py-2 rounded-full shadow-lg">
                      {meetings.length} meetings
                    </span>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="space-y-4">
                    {meetings.map(meeting => (
                      <div key={meeting.id} className="flex items-center justify-between p-5 bg-gradient-to-r from-white to-gray-50 rounded-xl border border-gray-200 hover:shadow-md transition-all duration-300 hover:from-gray-50 hover:to-white">
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <h3 className="font-semibold text-gray-900 text-lg">{meeting.title}</h3>
                            <div className="flex space-x-2">
                              <span className={`text-xs px-2.5 py-1 rounded-full border ${getMeetingTypeColor(meeting.type)}`}>
                                {meeting.type}
                              </span>
                              <span className={`text-xs px-2.5 py-1 rounded-full border ${getPriorityColor(meeting.priority)}`}>
                                {meeting.priority}
                              </span>
                              <span className="text-xs px-2.5 py-1 rounded-full border bg-blue-100 text-blue-700">
                                {meeting.attendees} people
                              </span>
                            </div>
                          </div>
                          <div className="flex items-center space-x-6 mt-2 text-sm text-gray-600">
                            <span className="flex items-center bg-white px-3.5 py-2 rounded-xl border shadow-sm">
                              <Calendar className="w-4 h-4 mr-2 text-blue-600" />
                              {getDayName(meeting.date)} {new Date(meeting.date).toLocaleDateString()}
                            </span>
                            <span className="flex items-center bg-white px-3.5 py-2 rounded-xl border shadow-sm">
                              <Clock className="w-4 h-4 mr-2 text-purple-600" />
                              {meeting.startTime} - {meeting.endTime}
                            </span>
                            <span className="flex items-center bg-gradient-to-r from-emerald-100 to-teal-100 text-emerald-700 px-3.5 py-2 rounded-xl font-bold shadow-sm">
                              {calculateDuration(meeting.startTime, meeting.endTime).toFixed(1)}h
                            </span>
                          </div>
                        </div>
                        <button
                          onClick={() => deleteMeeting(meeting.id)}
                          className="text-gray-400 hover:text-red-500 transition-colors p-3 hover:bg-red-50 rounded-xl"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    ))}
                    
                    {meetings.length === 0 && (
                      <div className="text-center py-16 text-gray-500">
                        <div className="w-20 h-20 bg-gradient-to-r from-gray-200 to-gray-300 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                          <Calendar className="w-10 h-10 text-gray-500" />
                        </div>
                        <p className="text-xl font-medium text-gray-700 mb-2">No meetings scheduled</p>
                        <p className="text-gray-600">Add your first meeting to get started with WorkSync AI</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Add Meeting Form */}
            <div className="space-y-8">
              <div className="bg-white rounded-2xl shadow-lg border border-gray-200">
                <div className="p-6 border-b border-gray-200">
                  <h2 className="text-xl font-semibold text-gray-900 flex items-center">
                    <Plus className="w-5 h-5 mr-2" />
                    Add New Meeting
                  </h2>
                </div>
                <form onSubmit={addMeeting} className="p-6 space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Meeting Title</label>
                    <input
                      type="text"
                      value={newMeeting.title}
                      onChange={(e) => setNewMeeting({...newMeeting, title: e.target.value})}
                      className="w-full px-4 py-3.5 border border-gray-300 rounded-xl focus:ring-3 focus:ring-blue-500 focus:border-blue-500 transition-all shadow-sm"
                      placeholder="Team Standup"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>
                    <input
                      type="date"
                      value={newMeeting.date}
                      onChange={(e) => setNewMeeting({...newMeeting, date: e.target.value})}
                      className="w-full px-4 py-3.5 border border-gray-300 rounded-xl focus:ring-3 focus:ring-blue-500 focus:border-blue-500 transition-all shadow-sm"
                      required
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Start Time</label>
                      <input
                        type="time"
                        value={newMeeting.startTime}
                        onChange={(e) => setNewMeeting({...newMeeting, startTime: e.target.value})}
                        className="w-full px-4 py-3.5 border border-gray-300 rounded-xl focus:ring-3 focus:ring-blue-500 focus:border-blue-500 transition-all shadow-sm"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">End Time</label>
                      <input
                        type="time"
                        value={newMeeting.endTime}
                        onChange={(e) => setNewMeeting({...newMeeting, endTime: e.target.value})}
                        className="w-full px-4 py-3.5 border border-gray-300 rounded-xl focus:ring-3 focus:ring-blue-500 focus:border-blue-500 transition-all shadow-sm"
                        required
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Meeting Type</label>
                      <select
                        value={newMeeting.type}
                        onChange={(e) => setNewMeeting({...newMeeting, type: e.target.value})}
                        className="w-full px-4 py-3.5 border border-gray-300 rounded-xl focus:ring-3 focus:ring-blue-500 focus:border-blue-500 transition-all shadow-sm"
                      >
                        <option value="standard">Standard</option>
                        <option value="client">Client</option>
                        <option value="team">Team</option>
                        <option value="internal">Internal</option>
                        <option value="creative">Creative</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Priority</label>
                      <select
                        value={newMeeting.priority}
                        onChange={(e) => setNewMeeting({...newMeeting, priority: e.target.value})}
                        className="w-full px-4 py-3.5 border border-gray-300 rounded-xl focus:ring-3 focus:ring-blue-500 focus:border-blue-500 transition-all shadow-sm"
                      >
                        <option value="high">High</option>
                        <option value="medium">Medium</option>
                        <option value="low">Low</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Number of Attendees</label>
                    <input
                      type="number"
                      min="1"
                      max="100"
                      value={newMeeting.attendees}
                      onChange={(e) => setNewMeeting({...newMeeting, attendees: e.target.value})}
                      className="w-full px-4 py-3.5 border border-gray-300 rounded-xl focus:ring-3 focus:ring-blue-500 focus:border-blue-500 transition-all shadow-sm"
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white py-4 px-4 rounded-xl hover:from-blue-700 hover:via-purple-700 hover:to-pink-700 transition-all font-bold shadow-xl hover:shadow-2xl text-lg"
                  >
                    Add Meeting
                  </button>
                </form>
              </div>

              {/* Focus Time Widget */}
              <div className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl p-6 text-white shadow-lg">
                <h3 className="font-bold text-white mb-4 flex items-center text-lg">
                  <Brain className="w-5 h-5 mr-2" />
                  Focus Time Protection
                </h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-emerald-100">Available Focus Time</span>
                    <span className="font-bold text-2xl">{focusTime.toFixed(1)}h</span>
                  </div>
                  <div className="w-full bg-emerald-400/30 rounded-full h-4">
                    <div 
                      className="bg-gradient-to-r from-emerald-300 to-teal-300 h-4 rounded-full transition-all duration-700 shadow-lg"
                      style={{ width: `${Math.min(100, (focusTime / 8) * 100)}%` }}
                    ></div>
                  </div>
                  <button className="w-full bg-white/20 hover:bg-white/30 text-white py-2.5 px-4 rounded-xl transition-all font-medium">
                    Block Focus Session
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeView === 'insights' && renderAiInsights()}

        {activeView === 'wellbeing' && renderWellbeing()}

        {activeView === 'achievements' && (
          <div className="space-y-8">
            {/* Achievements Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {achievements.map(achievement => {
                const Icon = achievement.icon;
                return (
                  <div key={achievement.id} className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 text-center">
                    <div className={`w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r ${achievement.color} flex items-center justify-center`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{achievement.title}</h3>
                    <p className="text-gray-600">{achievement.description}</p>
                    <div className="mt-4">
                      <Gift className="w-6 h-6 text-amber-500 mx-auto" />
                    </div>
                  </div>
                );
              })}
              
              {/* Locked Achievements */}
              {achievements.length < 3 && (
                <div className="bg-gray-100 rounded-2xl border border-gray-200 p-6 text-center opacity-60">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gray-300 flex items-center justify-center">
                    <Lock className="w-8 h-8 text-gray-500" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-500 mb-2">Meeting Master</h3>
                  <p className="text-gray-500">Reduce meetings to under 15 hours/week</p>
                </div>
              )}
              
              {achievements.length < 2 && (
                <div className="bg-gray-100 rounded-2xl border border-gray-200 p-6 text-center opacity-60">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gray-300 flex items-center justify-center">
                    <Lock className="w-8 h-8 text-gray-500" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-500 mb-2">Focus Champion</h3>
                  <p className="text-gray-500">Achieve 20+ hours of focus time in a week</p>
                </div>
              )}
              
              {achievements.length < 4 && (
                <div className="bg-gray-100 rounded-2xl border border-gray-200 p-6 text-center opacity-60">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gray-300 flex items-center justify-center">
                    <Lock className="w-8 h-8 text-gray-500" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-500 mb-2">Quality Leader</h3>
                  <p className="text-gray-500">Maintain 85%+ meeting quality for 2 weeks</p>
                </div>
              )}
            </div>

            {/* Progress Tracking */}
            <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Weekly Progress</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-700">Meeting Hours Goal: {weeklyGoals.maxMeetingHours}h</span>
                    <span className="font-medium">
                      {meetings.reduce((sum, m) => sum + calculateDuration(m.startTime, m.endTime), 0).toFixed(1)}h / {weeklyGoals.maxMeetingHours}h
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div 
                      className="bg-gradient-to-r from-blue-500 to-purple-500 h-3 rounded-full"
                      style={{ 
                        width: `${Math.min(100, (meetings.reduce((sum, m) => sum + calculateDuration(m.startTime, m.endTime), 0) / weeklyGoals.maxMeetingHours) * 100)}%`
                      }}
                    ></div>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-700">Focus Time Goal: {weeklyGoals.minFocusTime}h</span>
                    <span className="font-medium">{focusTime.toFixed(1)}h / {weeklyGoals.minFocusTime}h</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div 
                      className="bg-gradient-to-r from-emerald-500 to-teal-500 h-3 rounded-full"
                      style={{ 
                        width: `${Math.min(100, (focusTime / weeklyGoals.minFocusTime) * 100)}%`
                      }}
                    ></div>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-700">Meeting Efficiency Goal: {weeklyGoals.meetingEfficiency}%</span>
                    <span className="font-medium">87% / {weeklyGoals.meetingEfficiency}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div 
                      className="bg-gradient-to-r from-amber-500 to-orange-500 h-3 rounded-full"
                      style={{ width: '87%' }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>

            {/* AI Feedback on Progress */}
            <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 rounded-2xl p-6 text-white shadow-lg">
              <div className="flex items-center space-x-3">
                <Bot className="w-6 h-6" />
                <h3 className="text-lg font-bold">AI Progress Report</h3>
              </div>
              <p className="mt-3 text-indigo-100">
                You're on track to achieve your weekly goals! Your meeting efficiency is excellent at 87%. 
                Consider reducing 2 more hours of meetings to hit your focus time target.
              </p>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-gray-900 to-gray-800 text-white mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <Calendar className="w-6 h-6 text-indigo-400" />
              <span className="text-xl font-bold">WorkSync AI</span>
            </div>
            <p className="text-gray-400 text-sm">
              Intelligent Meeting Intelligence with AI Coaching • Protect your deep work time • Optimize wellbeing
            </p>
            <div className="mt-4 flex items-center justify-center space-x-6 text-sm text-gray-500">
              <span>© 2024 WorkSync AI</span>
              <span>•</span>
              <span>Privacy Policy</span>
              <span>•</span>
              <span>Terms of Service</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
