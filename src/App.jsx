import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Trophy, Target, Heart, Shield, Zap, Lock, Award, Flame,
  ChevronRight, Check, X, Sparkles, Package, MapPin, Clock,
  TrendingUp, Users, Crown, Star, ArrowRight, BookOpen,
  Compass, Medal, BarChart3, User, Calendar, GraduationCap,
  Plane, Briefcase, Globe, Send, Plus, Bell, Wand2, Layers, Hammer, GripVertical,
  MessageCircle, Activity, Play, ChevronLeft, MoreHorizontal
} from 'lucide-react';

// =============================================================
// MY SAL — Internal Platform
// Aesthetic: SAL red on white. Editorial. Confident.
// Inspired by SAL brand presentation deck.
// =============================================================

const RED = '#E30613';
const RED_DARK = '#B30410';
const RED_SOFT = '#FFF1F2';
const INK = '#0F0F12';
const GRAY = '#6B6B72';
const LINE = '#E8E8EC';
const BG = '#F5F5F7';

const VALUES = [
  { id: 'excellence',     short: 'Excellence',      title: 'Driven to Deliver Excellence',          icon: Target,  blurb: 'Top quality, effectiveness, operations — both internally and at the service of our clients.' },
  { id: 'customer',       short: 'Customer-Centric', title: 'Developing Customer-Centric Services', icon: Heart,   blurb: 'Experts in our business AND in crafting the solutions that mean most to our clients.' },
  { id: 'integrity',      short: 'Integrity',        title: 'Maintaining Absolute Integrity',       icon: Shield,  blurb: 'Highest standards of integrity. Uncompromising honesty. Always.' },
  { id: 'transformation', short: 'Transformation',   title: 'Enabling Real Transformation',         icon: Zap,     blurb: 'Insight and foresight in thought and action — to achieve measurable results.' },
];

const STATIONS = ['RUH', 'JED', 'DMM', 'MED'];

const PEOPLE = [
  { name: 'Khalid Al-Otaibi',   station: 'JED', tokens: 4820, level: 14, streak: 21, role: 'Ground Ops Lead',     tenure: 6, cards: { excellence: 8, customer: 3, integrity: 5, transformation: 2 } },
  { name: 'Reem Al-Ghamdi',     station: 'RUH', tokens: 4610, level: 13, streak: 18, role: 'Customer Service',    tenure: 4, cards: { excellence: 2, customer: 9, integrity: 4, transformation: 3 } },
  { name: 'Faisal Al-Harbi',    station: 'DMM', tokens: 4205, level: 13, streak: 9,  role: 'Logistics Coord.',    tenure: 8, cards: { excellence: 3, customer: 2, integrity: 3, transformation: 7 } },
  { name: 'Nora Al-Sulaiman',   station: 'JED', tokens: 3990, level: 12, streak: 14, role: 'Compliance Officer',  tenure: 3, cards: { excellence: 4, customer: 3, integrity: 8, transformation: 1 } },
  { name: 'You',                station: 'RUH', tokens: 3720, level: 11, streak: 7,  role: 'Operations Analyst',  tenure: 2, isYou: true, cards: { excellence: 5, customer: 2, integrity: 3, transformation: 1 } },
  { name: 'Yousef Al-Qahtani',  station: 'MED', tokens: 3540, level: 11, streak: 4,  role: 'Cargo Handler',       tenure: 5, cards: { excellence: 2, customer: 6, integrity: 2, transformation: 2 } },
  { name: 'Hessa Al-Mutairi',   station: 'RUH', tokens: 3310, level: 10, streak: 12, role: 'Quality Auditor',     tenure: 7, cards: { excellence: 1, customer: 2, integrity: 6, transformation: 2 } },
  { name: 'Abdullah Al-Dossari',station: 'JED', tokens: 3140, level: 10, streak: 6,  role: 'Route Planner',       tenure: 3, cards: { excellence: 2, customer: 1, integrity: 2, transformation: 5 } },
];

// =============================================================
// SHARED ATOMS
// =============================================================

const Pill = ({ children, color = RED, filled = false, className = '' }) => (
  <span className={`inline-flex items-center px-2 py-0.5 text-[10px] tracking-[0.15em] font-bold uppercase ${className}`}
    style={{
      background: filled ? color : 'transparent',
      color: filled ? '#fff' : color,
      border: filled ? 'none' : `1px solid ${color}`,
    }}>
    {children}
  </span>
);

const Card = ({ children, className = '', hover = false, onClick }) => (
  <div onClick={onClick}
    className={`bg-white border border-[${LINE}] ${hover ? 'hover:shadow-lg hover:-translate-y-0.5 cursor-pointer transition-all' : ''} ${className}`}
    style={{ borderColor: LINE }}>
    {children}
  </div>
);

const SectionHead = ({ kicker, title, subtitle, action }) => (
  <div className="flex items-end justify-between mb-6">
    <div>
      {kicker && <div className="text-[11px] tracking-[0.25em] font-bold mb-2" style={{ color: RED }}>{kicker.toUpperCase()}</div>}
      <h2 className="text-3xl font-bold leading-tight" style={{ color: INK, fontFamily: 'system-ui, -apple-system, sans-serif', letterSpacing: '-0.02em' }}>{title}</h2>
      {subtitle && <p className="text-sm mt-2 max-w-2xl" style={{ color: GRAY }}>{subtitle}</p>}
    </div>
    {action}
  </div>
);

// =============================================================
// NOTIFICATIONS
// =============================================================

const NotificationBell = () => {
  const [open, setOpen] = useState(false);
  const notifications = [
    { id: 1, type: 'card',    title: 'Hessa sent you a card', desc: 'Excellence — "Cleanest ULD breakdown I\'ve seen in months."', when: '2h ago', unread: true,  icon: Medal },
    { id: 2, type: 'mission', title: 'New mission unlocked',  desc: 'Module 03: Mission, Vision, Values is now available.',         when: '5h ago', unread: true,  icon: BookOpen },
    { id: 3, type: 'rank',    title: 'You moved up to #5',    desc: 'You overtook Yousef on the Performance Board.',                when: '1d ago', unread: true,  icon: Trophy },
    { id: 4, type: 'invite',  title: 'Faisal invited you',    desc: 'Quiz Battle · Tomorrow 2 PM · Team of 4',                       when: '1d ago', unread: false, icon: Users },
    { id: 5, type: 'badge',   title: 'New badge: Week-Long Streak', desc: '7 days in a row. Keep it going.',                        when: '2d ago', unread: false, icon: Award },
    { id: 6, type: 'system',  title: 'Weekly recap is live',  desc: 'You earned 1,420 points this week. See the breakdown.',        when: '3d ago', unread: false, icon: BarChart3 },
  ];
  const unreadCount = notifications.filter(n => n.unread).length;

  return (
    <div className="relative">
      <button onClick={() => setOpen(!open)}
        className="relative w-9 h-9 flex items-center justify-center border transition-colors hover:bg-gray-50"
        style={{ borderColor: LINE, color: INK }}>
        <Bell size={16} />
        {unreadCount > 0 && (
          <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full text-[9px] font-bold flex items-center justify-center text-white"
            style={{ background: RED }}>
            {unreadCount}
          </div>
        )}
      </button>

      <AnimatePresence>
        {open && (
          <>
            <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
            <motion.div
              initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
              className="absolute right-0 top-12 w-96 bg-white border shadow-xl z-50"
              style={{ borderColor: LINE }}>
              <div className="px-4 py-3 border-b flex items-center justify-between" style={{ borderColor: LINE }}>
                <div className="text-sm font-bold" style={{ color: INK }}>Notifications</div>
                <button className="text-[11px] font-bold tracking-wider" style={{ color: RED }}>MARK ALL READ</button>
              </div>
              <div className="max-h-96 overflow-y-auto">
                {notifications.map(n => {
                  const Icon = n.icon;
                  return (
                    <div key={n.id}
                      className="px-4 py-3 border-b flex items-start gap-3 cursor-pointer hover:bg-gray-50 transition-colors"
                      style={{ borderColor: LINE, background: n.unread ? RED_SOFT : '#fff' }}>
                      <div className="w-8 h-8 flex items-center justify-center shrink-0 mt-0.5"
                        style={{ background: RED, color: '#fff' }}>
                        <Icon size={14} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-bold" style={{ color: INK }}>{n.title}</div>
                        <div className="text-[11px] mt-0.5 leading-snug" style={{ color: GRAY }}>{n.desc}</div>
                        <div className="text-[10px] font-bold tracking-wider mt-1" style={{ color: GRAY }}>{n.when.toUpperCase()}</div>
                      </div>
                      {n.unread && <div className="w-2 h-2 rounded-full mt-1.5 shrink-0" style={{ background: RED }} />}
                    </div>
                  );
                })}
              </div>
              <div className="px-4 py-3 text-center border-t" style={{ borderColor: LINE }}>
                <button className="text-xs font-bold tracking-wider" style={{ color: RED }}>VIEW ALL</button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

// =============================================================
// MESSAGING
// =============================================================

const MessagingIcon = () => {
  const [open, setOpen] = useState(false);
  const messages = [
    { id: 1, from: 'Reem Al-Ghamdi',     preview: 'Hey, are you free for the Quiz Battle tomorrow?', when: '12m', unread: true,  initials: 'RG' },
    { id: 2, from: 'Faisal Al-Harbi',    preview: 'Sent you the cargo sort training notes 📎',        when: '2h',  unread: true,  initials: 'FH' },
    { id: 3, from: 'Khalid Al-Otaibi',   preview: 'Nice work on the route challenge yesterday',       when: '1d',  unread: false, initials: 'KO' },
    { id: 4, from: 'Ground Ops Team',    preview: 'Nora: I just published a new mini course',          when: '2d',  unread: false, initials: 'GO', group: true },
  ];
  const unread = messages.filter(m => m.unread).length;

  return (
    <div className="relative">
      <button onClick={() => setOpen(!open)}
        className="relative w-9 h-9 flex items-center justify-center border transition-colors hover:bg-gray-50"
        style={{ borderColor: LINE, color: INK }}>
        <MessageCircle size={16} />
        {unread > 0 && (
          <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full text-[9px] font-bold flex items-center justify-center text-white"
            style={{ background: RED }}>
            {unread}
          </div>
        )}
      </button>
      <AnimatePresence>
        {open && (
          <>
            <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
            <motion.div
              initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
              className="absolute right-0 top-12 w-96 bg-white border shadow-xl z-50"
              style={{ borderColor: LINE }}>
              <div className="px-4 py-3 border-b flex items-center justify-between" style={{ borderColor: LINE }}>
                <div className="text-sm font-bold" style={{ color: INK }}>Messages</div>
                <button className="text-[11px] font-bold tracking-wider" style={{ color: RED }}>NEW MESSAGE</button>
              </div>
              <div className="max-h-96 overflow-y-auto">
                {messages.map(m => (
                  <div key={m.id}
                    className="px-4 py-3 border-b flex items-start gap-3 cursor-pointer hover:bg-gray-50 transition-colors"
                    style={{ borderColor: LINE, background: m.unread ? RED_SOFT : '#fff' }}>
                    <div className="w-9 h-9 rounded-full flex items-center justify-center text-[10px] font-bold text-white shrink-0"
                      style={{ background: m.group ? INK : `linear-gradient(135deg, ${RED}, ${RED_DARK})` }}>
                      {m.initials}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <div className="text-xs font-bold" style={{ color: INK }}>{m.from}</div>
                        <div className="text-[10px] font-bold" style={{ color: GRAY }}>{m.when}</div>
                      </div>
                      <div className="text-[11px] mt-0.5 truncate" style={{ color: GRAY }}>{m.preview}</div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

// =============================================================
// HEADER
// =============================================================

const Header = ({ user, view, setView }) => {
  const tabs = [
    { id: 'home',        label: 'Home',                icon: BarChart3 },
    { id: 'missions',    label: 'Mini Courses',        icon: BookOpen },
    { id: 'games',       label: 'Game Center',         icon: Trophy },
    { id: 'recognition', label: 'Hall of Recognition', icon: Medal },
  ];
  return (
    <header className="bg-white border-b sticky top-0 z-30" style={{ borderColor: LINE }}>
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between h-14 md:h-16">
          <button onClick={() => setView('home')} className="flex items-center gap-2 md:gap-3">
            <div className="w-8 h-8 md:w-9 md:h-9 flex items-center justify-center font-black text-white text-[10px] md:text-xs tracking-tight" style={{ background: RED }}>
              MY<br/>SAL
            </div>
            <div className="text-sm font-bold tracking-tight hidden sm:block" style={{ color: INK }}>MY SAL</div>
          </button>

          <nav className="hidden md:flex items-center gap-1">
            {tabs.map(t => (
              <button key={t.id} onClick={() => setView(t.id)}
                className="relative px-3 py-2 text-xs font-semibold transition-colors"
                style={{ color: view === t.id ? RED : GRAY }}>
                {t.label}
                {view === t.id && (
                  <motion.div layoutId="navbar"
                    className="absolute -bottom-px left-2 right-2 h-0.5"
                    style={{ background: RED }} />
                )}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2 md:gap-3">
            <div className="hidden sm:flex items-center gap-1.5 text-xs font-bold" style={{ color: RED }}>
              <Sparkles size={14} />
              {user.tokens.toLocaleString()}
            </div>
            <NotificationBell />
            <MessagingIcon />
            <button onClick={() => setView('profile')}
              className="w-8 h-8 md:w-9 md:h-9 rounded-full flex items-center justify-center font-bold text-[10px] md:text-xs text-white"
              style={{ background: `linear-gradient(135deg, ${RED}, ${RED_DARK})` }}>
              {user.initials}
            </button>
          </div>
        </div>

        {/* Mobile tab bar */}
        <nav className="md:hidden flex items-center gap-1 -mx-4 px-4 pb-2 overflow-x-auto scrollbar-hide border-t pt-2" style={{ borderColor: LINE }}>
          {tabs.map(t => (
            <button key={t.id} onClick={() => setView(t.id)}
              className="px-3 py-1.5 text-[11px] font-bold tracking-wider whitespace-nowrap transition-colors"
              style={{
                color: view === t.id ? '#fff' : INK,
                background: view === t.id ? RED : '#fff',
                border: `1px solid ${view === t.id ? RED : LINE}`,
              }}>
              {t.label.toUpperCase()}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
};

// =============================================================
// HOME / MY SAL DASHBOARD
// =============================================================

const Home = ({ user, setView }) => {
  const allFeed = useMemo(() => ([
    { type: 'game_built', who: 'Faisal Al-Harbi',  where: 'DMM', text: 'built a new game',           target: 'Dangerous Goods Quick Quiz', meta: 'Quiz · Excellence' },
    { type: 'course',     who: 'Nora Al-Sulaiman', where: 'JED', text: 'launched a new mini course', target: 'Customs Edge Cases',         meta: 'Practical · 22 min' },
    { type: 'card',       who: 'Hessa Al-Mutairi', where: 'RUH', text: 'sent a recognition card to', target: 'Khalid Al-Otaibi',           meta: 'Integrity' },
    { type: 'badge',      who: 'Reem Al-Ghamdi',   where: 'RUH', text: 'unlocked a new badge',       target: 'Customer Champion',          meta: 'Recognition' },
    { type: 'rank',       who: 'Yousef Al-Qahtani',where: 'MED', text: 'climbed to',                 target: 'Top 5 in Game Center',       meta: 'Performance' },
    { type: 'game_built', who: 'Reem Al-Ghamdi',   where: 'RUH', text: 'built a new game',           target: 'Match the IATA Code',        meta: 'Memory · Excellence' },
    { type: 'course',     who: 'Khalid Al-Otaibi', where: 'JED', text: 'completed mini course',      target: 'Module 02: Our Heritage',    meta: '+250 pts' },
    { type: 'card',       who: 'Abdullah Al-Dossari',where: 'JED', text: 'sent a recognition card to', target: 'Yousef Al-Qahtani',          meta: 'Transformation' },
    { type: 'card',       who: 'Latifa Al-Zahrani', where: 'DMM', text: 'sent a recognition card to', target: 'Reem Al-Ghamdi',             meta: 'Integrity' },
    { type: 'badge',      who: 'Faisal Al-Harbi',   where: 'DMM', text: 'earned the badge',          target: 'Network Optimizer',         meta: 'Performance' },
    { type: 'game_built', who: 'Hessa Al-Mutairi',  where: 'RUH', text: 'built a new game',          target: 'Hazmat Reaction Time',      meta: 'Drill · Safety' },
    { type: 'course',     who: 'Reem Al-Ghamdi',    where: 'RUH', text: 'launched a new mini course',target: 'Cold Chain Best Practices', meta: 'Practical · 22 min' },
    { type: 'rank',       who: 'Khalid Al-Otaibi',  where: 'JED', text: 'climbed to',                target: '#1 this week',              meta: 'Performance' },
  ]), []);

  const [feedItems, setFeedItems] = useState(() => allFeed.slice(0, 8).map((f, i) => ({ ...f, id: i, when: ['Just now','2m ago','12m ago','38m ago','1h ago','2h ago','4h ago','5h ago'][i] })));
  const [nextId, setNextId] = useState(8);

  // Auto-rotate feed: every 4s, prepend a new item with "Just now"
  useEffect(() => {
    const t = setInterval(() => {
      const pool = allFeed.filter(f => !feedItems.some(fi => fi.who === f.who && fi.target === f.target));
      const pick = pool[Math.floor(Math.random() * pool.length)] || allFeed[Math.floor(Math.random() * allFeed.length)];
      setFeedItems(prev => {
        const aged = prev.map((p, i) => ({ ...p, when: i === 0 ? '1m ago' : i === 1 ? '3m ago' : i === 2 ? '15m ago' : p.when }));
        return [{ ...pick, id: nextId, when: 'Just now' }, ...aged.slice(0, 9)];
      });
      setNextId(n => n + 1);
    }, 4500);
    return () => clearInterval(t);
  }, [feedItems, nextId, allFeed]);

  const feedIcon = (type) => {
    if (type === 'game_built') return Wand2;
    if (type === 'course')     return BookOpen;
    if (type === 'card')       return Medal;
    if (type === 'badge')      return Award;
    if (type === 'rank')       return Trophy;
    return Activity;
  };

  return (
    <div className="space-y-8">
      {/* HERO — compact, alive */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Living gradient hero */}
        <div className="md:col-span-2 relative overflow-hidden text-white p-6 md:p-7" style={{ minHeight: '180px' }}>
          {/* Animated gradient layers */}
          <motion.div
            className="absolute inset-0"
            animate={{
              background: [
                `linear-gradient(135deg, ${RED} 0%, ${RED_DARK} 100%)`,
                `linear-gradient(135deg, ${RED_DARK} 0%, ${RED} 100%)`,
                `linear-gradient(135deg, ${RED} 0%, ${RED_DARK} 100%)`,
              ]
            }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          />
          {/* Floating spheres */}
          <motion.div
            className="absolute rounded-full opacity-20"
            style={{ width: '280px', height: '280px', background: 'white', top: '-80px', right: '-40px' }}
            animate={{ x: [0, 30, -10, 0], y: [0, -20, 10, 0], scale: [1, 1.05, 0.95, 1] }}
            transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="absolute rounded-full opacity-15"
            style={{ width: '200px', height: '200px', background: 'white', bottom: '-60px', left: '40%' }}
            animate={{ x: [0, -40, 20, 0], y: [0, 20, -10, 0], scale: [1, 0.9, 1.1, 1] }}
            transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          />
          <motion.div
            className="absolute rounded-full opacity-10"
            style={{ width: '160px', height: '160px', background: 'white', top: '40%', left: '-40px' }}
            animate={{ x: [0, 20, -10, 0], y: [0, -15, 25, 0], scale: [1, 1.1, 0.95, 1] }}
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 4 }}
          />
          {/* Subtle pulse ring */}
          <motion.div
            className="absolute rounded-full border-2 border-white/20"
            style={{ width: '100px', height: '100px', top: '60%', right: '20%' }}
            animate={{ scale: [1, 1.6, 1], opacity: [0.4, 0, 0.4] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeOut' }}
          />

          <div className="relative">
            <div className="text-[10px] tracking-[0.25em] font-bold opacity-80 mb-2">▸ WELCOME BACK</div>
            <h1 className="text-3xl md:text-4xl font-bold leading-tight tracking-tight mb-2">
              Hello, {user.name.split(' ')[0]}.
            </h1>
            <p className="text-sm opacity-90 max-w-md mb-4">
              {user.streak}-day streak. The kingdom is busy — see what's happening.
            </p>
            <div className="flex flex-wrap gap-2">
              <button onClick={() => setView('games')}
                className="px-4 py-2 bg-white text-[11px] font-bold tracking-wider hover:bg-gray-100 transition-colors flex items-center gap-1.5"
                style={{ color: RED }}>
                GAME CENTER <ArrowRight size={12} />
              </button>
              <button onClick={() => setView('missions')}
                className="px-4 py-2 border border-white/40 text-white text-[11px] font-bold tracking-wider hover:bg-white/10 transition-colors">
                MINI COURSES
              </button>
            </div>
          </div>
        </div>

        {/* Stats — compact */}
        <div className="grid grid-cols-2 gap-2">
          <Card className="p-3">
            <Sparkles size={16} style={{ color: RED }} className="mb-1" />
            <div className="text-xl font-bold tabular-nums" style={{ color: INK }}>{user.tokens.toLocaleString()}</div>
            <div className="text-[10px] tracking-wider font-bold mt-0.5" style={{ color: GRAY }}>POINTS</div>
          </Card>
          <Card className="p-3">
            <Flame size={16} style={{ color: RED }} className="mb-1" />
            <div className="text-xl font-bold tabular-nums" style={{ color: INK }}>{user.streak}d</div>
            <div className="text-[10px] tracking-wider font-bold mt-0.5" style={{ color: GRAY }}>STREAK</div>
          </Card>
          <Card className="p-3">
            <TrendingUp size={16} style={{ color: RED }} className="mb-1" />
            <div className="text-xl font-bold tabular-nums" style={{ color: INK }}>Lv {user.level}</div>
            <div className="text-[10px] tracking-wider font-bold mt-0.5" style={{ color: GRAY }}>LEVEL</div>
          </Card>
          <Card className="p-3">
            <Trophy size={16} style={{ color: RED }} className="mb-1" />
            <div className="text-xl font-bold tabular-nums" style={{ color: INK }}>#5</div>
            <div className="text-[10px] tracking-wider font-bold mt-0.5" style={{ color: GRAY }}>RANK</div>
          </Card>
        </div>
      </div>

      {/* Feed (left big) + Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="text-[11px] tracking-wider font-bold mb-0.5" style={{ color: RED }}>LIVE · ACTIVITY</div>
              <h2 className="text-2xl font-bold leading-tight" style={{ color: INK }}>What's happening at SAL</h2>
            </div>
            <div className="flex items-center gap-1.5 text-[10px] font-bold tracking-wider" style={{ color: RED }}>
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75" style={{ background: RED }} />
                <span className="relative inline-flex rounded-full h-2 w-2" style={{ background: RED }} />
              </span>
              LIVE
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5 mb-3">
            {['All', 'Games', 'Courses', 'Recognition', 'Badges'].map((f, i) => (
              <button key={f}
                className="px-2.5 py-1 text-[10px] font-bold tracking-wider border transition-colors"
                style={{
                  borderColor: i === 0 ? RED : LINE,
                  background:  i === 0 ? RED : '#fff',
                  color:       i === 0 ? '#fff' : INK,
                }}>
                {f.toUpperCase()}
              </button>
            ))}
          </div>

          <Card className="overflow-hidden">
            <AnimatePresence initial={false}>
              {feedItems.map((f, i) => {
                const Icon = feedIcon(f.type);
                const isNew = f.when === 'Just now';
                return (
                  <motion.div key={f.id}
                    layout
                    initial={{ opacity: 0, height: 0, backgroundColor: RED_SOFT }}
                    animate={{ opacity: 1, height: 'auto', backgroundColor: '#ffffff' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.5, ease: 'easeOut', backgroundColor: { duration: 2 } }}
                    className="px-4 py-3 border-b flex items-start gap-3 hover:bg-gray-50 transition-colors cursor-pointer overflow-hidden"
                    style={{ borderColor: LINE }}>
                    <div className="w-9 h-9 rounded-full flex items-center justify-center text-[10px] font-bold text-white shrink-0"
                      style={{ background: `linear-gradient(135deg, ${RED}, ${RED_DARK})` }}>
                      {f.who.split(' ').map(n => n[0]).join('').slice(0,2)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-xs leading-snug" style={{ color: INK }}>
                        <span className="font-bold">{f.who}</span>
                        <span style={{ color: GRAY }}> {f.text} </span>
                        <span className="font-bold" style={{ color: RED }}>{f.target}</span>
                      </div>
                      <div className="flex items-center gap-1.5 mt-1">
                        <Icon size={10} style={{ color: GRAY }} />
                        <span className="text-[10px] font-bold tracking-wider" style={{ color: GRAY }}>
                          {f.meta} · {f.where} · {f.when.toUpperCase()}
                        </span>
                        {isNew && (
                          <span className="px-1 py-0.5 text-[8px] font-bold tracking-wider" style={{ background: RED, color: '#fff' }}>
                            NEW
                          </span>
                        )}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </Card>
        </div>

        <div className="space-y-4">
          <div>
            <div className="text-[11px] tracking-wider font-bold mb-2" style={{ color: RED }}>▸ FOR YOU</div>
            <h3 className="text-lg font-bold mb-3" style={{ color: INK }}>Waiting for you</h3>
            <div className="space-y-2">
              {[
                { kicker: 'Mini Course', title: 'Module 02: Our Heritage', desc: '7 chapters · Vision 2030.', cta: 'Continue', view: 'course',      progress: 40, points: 250 },
                { kicker: 'Game Center', title: 'Cargo Sort Sprint',        desc: 'Beat the clock.',           cta: 'Play',     view: 'games',       progress: 0,  points: 400 },
                { kicker: 'Recognition', title: 'Send a card',              desc: 'Saw someone live a value?', cta: 'Send',     view: 'recognition', progress: 0,  points: 100 },
              ].map((m, i) => (
                <Card key={i} hover onClick={() => setView(m.view)} className="p-3">
                  <Pill color={RED}>{m.kicker}</Pill>
                  <div className="text-sm font-bold mt-1.5" style={{ color: INK }}>{m.title}</div>
                  <div className="text-[11px] mt-0.5" style={{ color: GRAY }}>{m.desc}</div>
                  {m.progress > 0 && (
                    <div className="mt-2 h-0.5 bg-gray-100 overflow-hidden">
                      <div className="h-full" style={{ background: RED, width: `${m.progress}%` }} />
                    </div>
                  )}
                  <div className="flex items-center justify-between mt-2 pt-2 border-t" style={{ borderColor: LINE }}>
                    <span className="text-[10px] font-bold" style={{ color: RED }}>+{m.points} pts</span>
                    <span className="text-[11px] font-bold flex items-center gap-1" style={{ color: INK }}>
                      {m.cta} <ArrowRight size={11} />
                    </span>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          <Card className="p-4">
            <Pill color={INK}>Trending Now</Pill>
            <div className="text-sm font-bold mt-2" style={{ color: INK }}>Brand Duel</div>
            <div className="text-[11px] mt-0.5" style={{ color: GRAY }}>14 colleagues played in the last hour. Fastest answers win.</div>
            <button onClick={() => setView('games')}
              className="mt-3 w-full py-2 text-[10px] font-bold tracking-wider text-white"
              style={{ background: RED }}>
              JOIN A DUEL →
            </button>
          </Card>
        </div>
      </div>
    </div>
  );
};




// =============================================================
// KNOWLEDGE MISSIONS
// =============================================================

const MiniCourseHero = ({ onAuthor }) => {
  const slides = [
    {
      kind: 'intro',
      kicker: 'Mini Courses',
      title: 'Learn the way SAL actually works.',
      desc: 'Bite-sized courses on what you do every day. Built by colleagues, drilled in practice, refreshed monthly.',
      bg: `linear-gradient(135deg, ${RED} 0%, ${RED_DARK} 100%)`,
      stats: [
        { v: '24', l: 'Courses' },
        { v: '4',  l: 'Paths' },
        { v: '87%',l: 'Your rate' },
      ],
    },
    {
      kind: 'live',
      kicker: 'Live Tomorrow',
      title: 'Q&A with Operations Director.',
      desc: 'An open hour with Khalid Al-Otaibi. Bring your questions about peak season planning, station ops, and the year ahead.',
      meta: 'Tomorrow · 2:00 PM · 12 / 50 registered',
      cta: 'RSVP NOW',
      bg: `linear-gradient(135deg, #F59E0B 0%, #D97706 100%)`,
      live: true,
    },
    {
      kind: 'author',
      kicker: 'For Authors',
      title: 'Teach what you know.',
      desc: 'You\'ve solved problems your colleagues are still stuck on. Turn 15 minutes of your expertise into a course that can outlive your shift.',
      meta: 'Story · Step-by-Step · Concept Deck · Video + Quiz',
      cta: 'AUTHOR A COURSE',
      bg: `linear-gradient(135deg, #1E40AF 0%, #1E3A8A 100%)`,
      action: onAuthor,
    },
    {
      kind: 'featured',
      kicker: 'Featured Course',
      title: 'Module 02: Our Heritage.',
      desc: 'Seven chapters on SAL\'s story, our 18-airport network, and how we serve Vision 2030. Most-played course this month.',
      meta: '7 chapters · 18 min · 412 colleagues completed',
      cta: 'CONTINUE COURSE',
      bg: `linear-gradient(135deg, #7C2D12 0%, #9A3412 100%)`,
    },
  ];

  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setIdx(i => (i + 1) % slides.length), 4000);
    return () => clearInterval(t);
  }, [slides.length]);

  const s = slides[idx];

  return (
    <div className="relative overflow-hidden" style={{ minHeight: '220px' }}>
      <AnimatePresence mode="wait">
        <motion.div key={s.kind}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="absolute inset-0">
          {/* Animated background */}
          <motion.div
            className="absolute inset-0"
            style={{ background: s.bg }}
            animate={{ scale: [1, 1.04, 1] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          />
          {/* Floating spheres */}
          <motion.div
            className="absolute rounded-full opacity-15"
            style={{ width: '320px', height: '320px', background: 'white', top: '-100px', right: '-50px' }}
            animate={{ x: [0, 30, -10, 0], y: [0, -20, 10, 0] }}
            transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="absolute rounded-full opacity-10"
            style={{ width: '200px', height: '200px', background: 'white', bottom: '-60px', left: '30%' }}
            animate={{ x: [0, -30, 20, 0], y: [0, 20, -10, 0] }}
            transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          />

          {/* Content */}
          <div className="relative h-full p-6 md:p-8 text-white flex flex-col justify-between" style={{ minHeight: '220px' }}>
            <div>
              <div className="flex items-center gap-2 mb-2">
                {s.live && (
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 bg-white" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-white" />
                  </span>
                )}
                <div className="text-[10px] font-bold tracking-wider opacity-90">▸ {s.kicker.toUpperCase()}</div>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold leading-tight tracking-tight mb-2 max-w-2xl">{s.title}</h1>
              <p className="text-sm md:text-base opacity-90 max-w-xl leading-relaxed">{s.desc}</p>
            </div>

            <div className="flex items-end justify-between gap-4 flex-wrap">
              <div>
                {s.meta && <div className="text-[11px] font-bold tracking-wider opacity-80 mb-2">{s.meta.toUpperCase()}</div>}
                {s.stats && (
                  <div className="flex items-center gap-5 mt-1">
                    {s.stats.map((st, i) => (
                      <div key={i}>
                        <div className="text-2xl font-bold">{st.v}</div>
                        <div className="text-[10px] font-bold tracking-wider opacity-70">{st.l.toUpperCase()}</div>
                      </div>
                    ))}
                  </div>
                )}
                {s.cta && (
                  <button onClick={s.action}
                    className="px-5 py-2.5 bg-white text-[11px] font-bold tracking-wider flex items-center gap-2"
                    style={{ color: INK }}>
                    {s.cta} <ArrowRight size={12} />
                  </button>
                )}
              </div>

              {/* Pagination dots */}
              <div className="flex gap-1">
                {slides.map((_, i) => (
                  <button key={i} onClick={() => setIdx(i)}
                    className="h-1 transition-all"
                    style={{
                      width: i === idx ? '24px' : '12px',
                      background: i === idx ? '#fff' : 'rgba(255,255,255,0.4)',
                    }} />
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

const Missions = ({ setView }) => {
  const [path, setPath] = useState(null); // 'continue' | category id
  const [builderOpen, setBuilderOpen] = useState(false);

  // Learning paths — multi-course tracks
  const paths = [
    { id: 'newhire',    name: 'New Hire Path',          desc: 'Eight courses to get fully onboarded at SAL.',         courses: 8, mins: 180, progress: 25,  color: '#0F172A', track: ['Welcome to SAL','Our Heritage','Mission, Vision, Values','Network Overview','Health & Safety','First 90 Days','Tools You\'ll Use','Your First Shipment'] },
    { id: 'customer',   name: 'Customer Champion',      desc: 'Master the customer-centric track end-to-end.',         courses: 6, mins: 145, progress: 50,  color: RED,       track: ['Reading the Customer','Escalation Handling','Cold-Chain Basics','VIP Cargo Protocol','Communication Frameworks','Recovery Stories'] },
    { id: 'compliance', name: 'Compliance Black Belt',  desc: 'Become the integrity expert on your station.',          courses: 7, mins: 200, progress: 0,   color: '#1E40AF', track: ['Customs 101','Dangerous Goods 101','Documentation Standards','Audit Readiness','Reporting Discrepancies','Regulatory Updates','Capstone'] },
    { id: 'leadership', name: 'Leadership Lab',         desc: 'For first-time managers and aspiring leaders.',          courses: 5, mins: 240, progress: 0,   color: '#7C2D12', track: ['First-Time Manager','Coaching Conversations','Running 1:1s','Difficult Feedback','Building Your Team'], locked: true, unlock: 'Manager track only' },
  ];

  const categories = [
    { id: 'all',         label: 'All', count: 24 },
    { id: 'brand',       label: 'Brand & Heritage', count: 6 },
    { id: 'operations',  label: 'Operations', count: 8 },
    { id: 'safety',      label: 'Safety & Compliance', count: 5 },
    { id: 'leadership',  label: 'Leadership', count: 3 },
    { id: 'practical',   label: 'Practical', count: 11 },
  ];

  // Now: in progress (continue learning)
  const inProgress = [
    { title: 'Module 02: Our Heritage',          path: 'New Hire Path',     progress: 40, mins: 18, lastChapter: 'Our Network',   onClick: () => setView('course') },
    { title: 'Customs Documentation',             path: 'Compliance',        progress: 80, mins: 28, lastChapter: 'Edge Cases',    onClick: () => setView('course') },
    { title: 'ULD Build-up Walkthrough',           path: 'New Hire Path',     progress: 60, mins: 25, lastChapter: 'Securing the load', onClick: () => setView('course') },
  ];

  // Upcoming live sessions
  const liveSessions = [
    { title: 'Q&A with Operations Director',     when: 'Tomorrow · 2 PM',   host: 'Khalid Al-Otaibi',   spots: '12 / 50' },
    { title: 'New Customs Regulation Briefing',   when: 'Thu · 10 AM',       host: 'Compliance Team',    spots: '34 / 100' },
    { title: 'Lessons from the Hajj Season',      when: 'Next Mon · 3 PM',   host: 'JED Station Lead',   spots: '8 / 30' },
  ];

  // Curated catalog
  const catalog = [
    { kind: 'Story',     title: 'Welcome to SAL',          author: 'L&D Team',         mins: 12, level: 'Beginner',     icon: BookOpen },
    { kind: 'Practical', title: 'Cargo Acceptance Flow',    author: 'Khalid · JED',     mins: 30, level: 'Intermediate', icon: Package },
    { kind: 'Drill',     title: 'Hazmat Handling Drills',   author: 'Hessa · RUH',      mins: 35, level: 'Advanced',     icon: Shield },
    { kind: 'Workshop',  title: 'Customer Escalations',     author: 'L&D Team',          mins: 30, level: 'Intermediate', icon: Heart },
    { kind: 'Story',     title: 'Vision 2030 & Logistics',  author: 'L&D Team',          mins: 25, level: 'Beginner',     icon: Globe },
    { kind: 'Practical', title: 'Cold Chain Best Practices',author: 'Reem · RUH',       mins: 22, level: 'Intermediate', icon: Heart },
  ];

  return (
    <div className="space-y-10">
      {/* Hero — rotating feature card */}
      <MiniCourseHero onAuthor={() => setBuilderOpen(true)} />

      {/* CONTINUE LEARNING — magazine style */}
      {inProgress.length > 0 && (
        <div>
          <div className="flex items-end justify-between mb-5">
            <div>
              <div className="text-[11px] font-bold tracking-wider mb-1" style={{ color: RED }}>▸ CONTINUE LEARNING</div>
              <h2 className="text-2xl font-bold" style={{ color: INK }}>Pick up where you left off.</h2>
            </div>
            <button onClick={() => setView('course')}
              className="text-xs font-bold tracking-wider flex items-center gap-1" style={{ color: RED }}>
              JUMP TO MODULE 02 <ArrowRight size={12} />
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {inProgress.map((c, i) => (
              <button key={i} onClick={c.onClick}
                className="text-left bg-white border hover:-translate-y-0.5 hover:shadow-lg transition-all overflow-hidden"
                style={{ borderColor: LINE }}>
                <div className="aspect-[16/9] relative" style={{ background: `linear-gradient(135deg, ${INK} 0%, #2D2D33 100%)` }}>
                  <div className="absolute inset-0 opacity-10" style={{
                    backgroundImage: 'radial-gradient(circle at 20% 30%, white 1px, transparent 1px), radial-gradient(circle at 70% 70%, white 1px, transparent 1px)',
                    backgroundSize: '32px 32px'
                  }} />
                  <div className="absolute inset-0 p-5 flex flex-col justify-between text-white">
                    <div>
                      <div className="text-[10px] font-bold tracking-wider opacity-70">▸ {c.path.toUpperCase()}</div>
                    </div>
                    <div>
                      <div className="text-[10px] font-bold tracking-wider opacity-70">CHAPTER · {c.lastChapter.toUpperCase()}</div>
                      <div className="h-0.5 mt-1.5 bg-white/20">
                        <div className="h-full" style={{ background: RED, width: `${c.progress}%` }} />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="p-4">
                  <div className="text-base font-bold leading-snug" style={{ color: INK }}>{c.title}</div>
                  <div className="flex items-center justify-between text-[11px] font-bold tracking-wider mt-2" style={{ color: GRAY }}>
                    <span>{c.progress}% DONE · {c.mins} MIN</span>
                    <span style={{ color: RED }}>RESUME →</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* LEARNING PATHS — big track tiles */}
      <div>
        <div className="flex items-end justify-between mb-5">
          <div>
            <div className="text-[11px] font-bold tracking-wider mb-1" style={{ color: RED }}>▸ LEARNING PATHS</div>
            <h2 className="text-2xl font-bold" style={{ color: INK }}>Multi-course tracks.</h2>
            <p className="text-sm mt-1" style={{ color: GRAY }}>Curated sequences. Earn the badge when you complete the path.</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {paths.map(p => (
            <div key={p.id} className="bg-white border overflow-hidden"
              style={{ borderColor: LINE }}>
              <div className="px-6 py-5 text-white relative overflow-hidden" style={{ background: p.color }}>
                <div className="flex items-start justify-between">
                  <div>
                    <div className="text-[10px] font-bold tracking-wider opacity-80">▸ PATH</div>
                    <div className="text-2xl font-bold mt-1">{p.name}</div>
                    <div className="text-xs opacity-90 mt-1">{p.desc}</div>
                  </div>
                  {p.locked && <Lock size={20} className="opacity-70" />}
                </div>
                <div className="flex items-center gap-3 mt-4 text-[11px] font-bold tracking-wider opacity-90">
                  <span>{p.courses} COURSES</span>
                  <span>·</span>
                  <span>{p.mins} MIN</span>
                  <span>·</span>
                  <span>{p.progress}% COMPLETE</span>
                </div>
                <div className="h-1 mt-3 bg-white/20">
                  <div className="h-full bg-white" style={{ width: `${p.progress}%` }} />
                </div>
              </div>
              <div className="p-5">
                <div className="text-[10px] font-bold tracking-wider mb-3" style={{ color: GRAY }}>COURSES IN THIS PATH</div>
                <div className="space-y-2">
                  {p.track.slice(0, 4).map((t, j) => (
                    <div key={j} className="flex items-center gap-3 text-xs">
                      <div className="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0"
                        style={{
                          background: j < (p.progress / 100) * p.courses ? RED : BG,
                          color: j < (p.progress / 100) * p.courses ? '#fff' : GRAY,
                        }}>
                        {j < (p.progress / 100) * p.courses ? <Check size={11} /> : j + 1}
                      </div>
                      <span style={{ color: INK }}>{t}</span>
                    </div>
                  ))}
                  {p.track.length > 4 && (
                    <div className="text-[11px] font-bold tracking-wider pl-9" style={{ color: GRAY }}>
                      + {p.track.length - 4} MORE
                    </div>
                  )}
                </div>
                <button disabled={p.locked} onClick={() => setView('course')}
                  className="w-full mt-5 py-2.5 text-xs font-bold tracking-wider text-white disabled:opacity-30"
                  style={{ background: RED }}>
                  {p.progress > 0 ? 'CONTINUE PATH' : 'START PATH'} →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* LIVE SESSIONS strip */}
      <div className="bg-black text-white p-6 md:p-8">
        <div className="flex items-end justify-between mb-5">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75" style={{ background: RED }} />
                <span className="relative inline-flex rounded-full h-2 w-2" style={{ background: RED }} />
              </span>
              <span className="text-[10px] font-bold tracking-wider" style={{ color: RED }}>UPCOMING LIVE</span>
            </div>
            <h2 className="text-2xl font-bold">Live sessions you can join.</h2>
          </div>
          <button className="text-[11px] font-bold tracking-wider opacity-80 hover:opacity-100">SEE ALL →</button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {liveSessions.map((s, i) => (
            <div key={i} className="p-4 border border-white/20 hover:bg-white/5 transition-colors cursor-pointer">
              <div className="text-[10px] font-bold tracking-wider opacity-70 mb-2">{s.when.toUpperCase()}</div>
              <div className="text-base font-bold leading-snug">{s.title}</div>
              <div className="text-xs opacity-70 mt-1">Hosted by {s.host}</div>
              <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/10 text-[11px] font-bold tracking-wider">
                <span className="opacity-70">{s.spots} REGISTERED</span>
                <span style={{ color: RED }}>RSVP →</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CATALOG — by format */}
      <div>
        <div className="flex items-end justify-between mb-5">
          <div>
            <div className="text-[11px] font-bold tracking-wider mb-1" style={{ color: RED }}>▸ COURSE CATALOG</div>
            <h2 className="text-2xl font-bold" style={{ color: INK }}>Browse by category.</h2>
          </div>
        </div>

        {/* Category tabs */}
        <div className="flex gap-2 mb-5 overflow-x-auto pb-1">
          {categories.map((c, i) => (
            <button key={c.id}
              className="px-4 py-2 text-xs font-bold tracking-wider border whitespace-nowrap transition-colors"
              style={{
                borderColor: i === 0 ? RED : LINE,
                background:  i === 0 ? RED : '#fff',
                color:       i === 0 ? '#fff' : INK,
              }}>
              {c.label.toUpperCase()} <span className="opacity-70">· {c.count}</span>
            </button>
          ))}
        </div>

        {/* Different course formats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {catalog.map((c, i) => {
            const Icon = c.icon;
            const formatColors = {
              'Story':     { bg: '#FEF3C7', text: '#92400E' },
              'Practical': { bg: '#DBEAFE', text: '#1E40AF' },
              'Drill':     { bg: '#FEE2E2', text: '#991B1B' },
              'Workshop':  { bg: '#E0E7FF', text: '#3730A3' },
            };
            const fc = formatColors[c.kind] || { bg: BG, text: GRAY };
            return (
              <button key={i} onClick={() => setView('course')}
                className="text-left bg-white border p-5 hover:-translate-y-0.5 hover:shadow-md transition-all"
                style={{ borderColor: LINE }}>
                <div className="flex items-start justify-between mb-3">
                  <div className="w-11 h-11 flex items-center justify-center" style={{ background: fc.bg, color: fc.text }}>
                    <Icon size={18} />
                  </div>
                  <span className="px-2 py-0.5 text-[10px] font-bold tracking-wider" style={{ background: fc.bg, color: fc.text }}>
                    {c.kind.toUpperCase()}
                  </span>
                </div>
                <div className="text-base font-bold leading-snug" style={{ color: INK }}>{c.title}</div>
                <div className="text-[11px] mt-1" style={{ color: GRAY }}>By {c.author}</div>
                <div className="flex items-center justify-between mt-3 pt-3 border-t text-[11px] font-bold tracking-wider" style={{ borderColor: LINE, color: GRAY }}>
                  <span>{c.level.toUpperCase()}</span>
                  <span>{c.mins} MIN</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* AUTHORING CTA */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-px" style={{ background: LINE }}>
        <div className="p-8 bg-white">
          <Pill color={RED} filled>For Authors</Pill>
          <h3 className="text-2xl font-bold mt-3 mb-2" style={{ color: INK }}>Teach what you know.</h3>
          <p className="text-sm mb-5" style={{ color: GRAY }}>
            You\'ve solved problems your colleagues are still stuck on. Turn it into a course in 15 minutes — drag in slides, write checkpoints, publish.
          </p>
          <button onClick={() => setBuilderOpen(true)}
            className="px-5 py-2.5 text-xs font-bold tracking-wider text-white inline-flex items-center gap-2"
            style={{ background: RED }}>
            <Plus size={14} /> AUTHOR A COURSE
          </button>
        </div>
        <div className="p-8" style={{ background: INK, color: '#fff' }}>
          <Pill color="#fff">Top Authors This Month</Pill>
          <div className="mt-4 space-y-3">
            {[
              { name: 'Faisal Al-Harbi', courses: 4, plays: 1240 },
              { name: 'Reem Al-Ghamdi',  courses: 3, plays: 980 },
              { name: 'Nora Al-Sulaiman',courses: 3, plays: 720 },
            ].map((a, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-bold"
                  style={{ background: i === 0 ? RED : '#444', color: '#fff' }}>
                  {i + 1}
                </div>
                <div className="flex-1">
                  <div className="text-sm font-bold">{a.name}</div>
                  <div className="text-[11px] opacity-70">{a.courses} courses · {a.plays.toLocaleString()} plays</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Builder modal */}
      <AnimatePresence>
        {builderOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setBuilderOpen(false)}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-6">
            <motion.div onClick={e => e.stopPropagation()}
              initial={{ scale: 0.95 }} animate={{ scale: 1 }}
              className="bg-white max-w-xl w-full p-6">
              <Pill color={RED} filled>Authoring Studio</Pill>
              <h3 className="text-2xl font-bold mt-3" style={{ color: INK }}>Pick a format.</h3>
              <p className="text-sm mt-1" style={{ color: GRAY }}>Each format has its own author flow.</p>
              <div className="grid grid-cols-2 gap-2 mt-5">
                {[
                  { name: 'Story-based',  desc: 'Walk learners through a narrative.', icon: BookOpen },
                  { name: 'Step-by-step', desc: 'Practical procedure with checklists.', icon: Layers },
                  { name: 'Concept Deck', desc: 'Slides + comprehension checks.', icon: Sparkles },
                  { name: 'Video + Quiz', desc: 'Upload a video, add questions.', icon: Play },
                ].map(t => {
                  const Icon = t.icon;
                  return (
                    <button key={t.name}
                      className="text-left p-4 border hover:border-red-500 hover:bg-red-50 transition-colors"
                      style={{ borderColor: LINE }}>
                      <Icon size={18} style={{ color: RED }} className="mb-2" />
                      <div className="text-sm font-bold" style={{ color: INK }}>{t.name}</div>
                      <div className="text-[11px] mt-1" style={{ color: GRAY }}>{t.desc}</div>
                    </button>
                  );
                })}
              </div>
              <div className="flex gap-2 mt-5">
                <button onClick={() => setBuilderOpen(false)}
                  className="flex-1 py-3 border text-xs font-bold tracking-wider"
                  style={{ borderColor: LINE, color: INK }}>CANCEL</button>
                <button className="flex-1 py-3 text-xs font-bold tracking-wider text-white" style={{ background: RED }}>CONTINUE →</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};



// =============================================================
// NAVIGATE SAL — interactive challenges (the games)
// =============================================================

const Navigate = ({ setView, setActiveChallenge }) => {
  const challenges = [
    { id: 'cargo',     value: 'excellence',     title: 'Cargo Sort',       desc: 'Sort 12 inbound shipments. Speed and accuracy both count.',          mins: 3, points: 800, locked: false },
    { id: 'triage',    value: 'customer',       title: 'Priority Triage',  desc: 'A weather hold compresses operations. Three customers, one slot.',  mins: 4, points: 600, locked: false },
    { id: 'manifest',  value: 'integrity',      title: 'Manifest Audit',   desc: 'One detail on the air waybill is off. Find it before clearance.',   mins: 3, points: 600, locked: false },
    { id: 'route',     value: 'transformation', title: 'Route Optimizer',  desc: 'Riyadh to Frankfurt with the fewest hops. Carbon counts.',          mins: 5, points: 800, locked: false },
  ];

  return (
    <div className="space-y-8">
      <SectionHead
        kicker="Navigate SAL"
        title="Unlock challenges and interactive tasks."
        subtitle="Each challenge is built around one of SAL's four values. Play to earn points, badges, and a place on the Performance Board."
      />

      {/* Values strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {VALUES.map(v => {
          const Icon = v.icon;
          return (
            <Card key={v.id} className="p-4">
              <div className="w-10 h-10 flex items-center justify-center mb-3" style={{ background: RED_SOFT }}>
                <Icon size={18} style={{ color: RED }} />
              </div>
              <Pill color={RED}>{v.short}</Pill>
              <div className="text-xs mt-2 leading-snug" style={{ color: GRAY }}>{v.blurb}</div>
            </Card>
          );
        })}
      </div>

      {/* Challenges */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {challenges.map(c => {
          const v = VALUES.find(x => x.id === c.value);
          const Icon = v.icon;
          return (
            <Card key={c.id} hover onClick={() => { setActiveChallenge(c.id); setView('game'); }}
              className="p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 flex items-center justify-center shrink-0"
                  style={{ background: RED, color: '#fff' }}>
                  <Icon size={20} />
                </div>
                <div className="flex-1">
                  <Pill color={RED}>{v.short}</Pill>
                  <h3 className="text-xl font-bold mt-2 mb-1" style={{ color: INK }}>{c.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: GRAY }}>{c.desc}</p>
                  <div className="flex items-center justify-between mt-4 pt-4 border-t" style={{ borderColor: LINE }}>
                    <div className="flex items-center gap-3 text-[11px] font-bold tracking-wider" style={{ color: GRAY }}>
                      <span>~{c.mins} MIN</span>
                      <span>·</span>
                      <span style={{ color: RED }}>UP TO {c.points} PTS</span>
                    </div>
                    <span className="text-xs font-bold flex items-center gap-1" style={{ color: RED }}>
                      LAUNCH <ArrowRight size={12} />
                    </span>
                  </div>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

// =============================================================
// GAMES (light theme versions)
// =============================================================

const CARGO_TYPES = [
  { id: 'pharma', label: 'Pharma',  zone: 'Cold' },
  { id: 'lithium', label: 'Lithium', zone: 'Hazmat' },
  { id: 'general', label: 'General', zone: 'Standard' },
  { id: 'live',    label: 'Live',    zone: 'AVI' },
];
const ZONES = ['Cold', 'Hazmat', 'Standard', 'AVI'];

const CargoSort = ({ onComplete }) => {
  const [queue] = useState(() => Array.from({ length: 12 }, () => CARGO_TYPES[Math.floor(Math.random() * 4)]));
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [errors, setErrors] = useState(0);
  const [time, setTime] = useState(45);
  const [feedback, setFeedback] = useState(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (done) return;
    if (time <= 0 || idx >= queue.length) { setDone(true); return; }
    const t = setTimeout(() => setTime(time - 1), 1000);
    return () => clearTimeout(t);
  }, [time, done, idx, queue.length]);

  useEffect(() => {
    if (done) {
      const points = Math.max(0, score * 50 - errors * 25 + time * 10);
      setTimeout(() => onComplete({ points, accuracy: Math.round((score / queue.length) * 100) }), 1200);
    }
  }, [done]); // eslint-disable-line

  const sort = (zone) => {
    const item = queue[idx];
    const correct = item.zone === zone;
    setFeedback({ correct, zone });
    if (correct) setScore(s => s + 1); else setErrors(e => e + 1);
    setTimeout(() => { setFeedback(null); setIdx(i => i + 1); }, 250);
  };

  const item = queue[idx];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <Pill color={RED}>Excellence Challenge</Pill>
          <h2 className="text-3xl font-bold mt-2" style={{ color: INK }}>Cargo Sort</h2>
        </div>
        <div className="flex items-center gap-6">
          <div><div className="text-[10px] font-bold tracking-wider" style={{ color: GRAY }}>TIME</div>
            <div className="text-2xl font-bold tabular-nums" style={{ color: time < 10 ? RED : INK }}>{time}s</div></div>
          <div><div className="text-[10px] font-bold tracking-wider" style={{ color: GRAY }}>CORRECT</div>
            <div className="text-2xl font-bold tabular-nums" style={{ color: INK }}>{score}</div></div>
          <div><div className="text-[10px] font-bold tracking-wider" style={{ color: GRAY }}>MISS</div>
            <div className="text-2xl font-bold tabular-nums" style={{ color: RED }}>{errors}</div></div>
        </div>
      </div>

      <Card className="p-12 min-h-[400px] flex flex-col items-center justify-center">
        {!done && item && (
          <>
            <div className="text-xs font-bold tracking-wider mb-6" style={{ color: GRAY }}>
              SHIPMENT {idx + 1} / {queue.length}
            </div>
            <motion.div key={idx} initial={{ y: -30, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
              className="text-center mb-12">
              <Package size={64} style={{ color: RED }} className="mx-auto mb-4" />
              <div className="text-3xl font-bold" style={{ color: INK }}>{item.label}</div>
              <div className="text-xs font-bold tracking-wider mt-2" style={{ color: GRAY }}>CLASS · IATA</div>
            </motion.div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 w-full max-w-3xl">
              {ZONES.map(z => (
                <button key={z} onClick={() => sort(z)}
                  className="px-4 py-6 border text-sm font-bold tracking-wide transition-all"
                  style={{
                    borderColor: feedback?.zone === z
                      ? feedback.correct ? '#16A34A' : RED
                      : LINE,
                    background: feedback?.zone === z
                      ? feedback.correct ? '#DCFCE7' : RED_SOFT
                      : '#fff',
                    color: INK,
                  }}>
                  {z}
                </button>
              ))}
            </div>
          </>
        )}
        {done && (
          <div className="text-center">
            <Pill color={RED} filled>Round complete</Pill>
            <div className="text-3xl font-bold mt-3" style={{ color: INK }}>Tallying points...</div>
          </div>
        )}
      </Card>
    </div>
  );
};

const ManifestCheck = ({ onComplete }) => {
  const [picked, setPicked] = useState(null);
  const [done, setDone] = useState(false);
  const anomaly = 'temp';

  const fields = [
    { key: 'origin',    label: 'Origin',     value: 'Frankfurt (FRA)' },
    { key: 'consignor', label: 'Consignor',  value: 'Rhein-Med Pharma GmbH' },
    { key: 'pieces',    label: 'Pieces',     value: '12' },
    { key: 'weight',    label: 'Weight',     value: '348 kg' },
    { key: 'value',     label: 'Declared',   value: 'EUR 84,200' },
    { key: 'hazmat',    label: 'Class',      value: 'UN3373 — Bio Cat. B' },
    { key: 'temp',      label: 'Temp Range', value: '+2°C / +8°C' },
  ];

  const pick = (k) => {
    if (done) return;
    setPicked(k);
    setTimeout(() => setDone(true), 600);
    setTimeout(() => onComplete({ points: k === anomaly ? 600 : 150, accuracy: k === anomaly ? 100 : 0 }), 2200);
  };

  return (
    <div className="space-y-6">
      <div>
        <Pill color={RED}>Integrity Challenge</Pill>
        <h2 className="text-3xl font-bold mt-2" style={{ color: INK }}>One detail is off. Find it.</h2>
      </div>

      <Card className="p-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
          <div className="p-4 border" style={{ borderColor: LINE, background: BG }}>
            <div className="text-[10px] font-bold tracking-wider" style={{ color: GRAY }}>ROUTE</div>
            <div className="text-lg font-bold mt-1" style={{ color: INK }}>Frankfurt → Riyadh</div>
          </div>
          <div className="p-4 border" style={{ borderColor: LINE, background: BG }}>
            <div className="text-[10px] font-bold tracking-wider" style={{ color: GRAY }}>CONSIGNEE</div>
            <div className="text-lg font-bold mt-1" style={{ color: INK }}>Al-Saud Medical Center</div>
          </div>
        </div>

        <div className="text-xs font-bold tracking-wider mb-3" style={{ color: GRAY }}>▸ TAP THE FIELD THAT DOESN'T BELONG</div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          {fields.map(f => {
            const isPicked = picked === f.key;
            const isAnomaly = done && f.key === anomaly;
            const wrongPick = done && isPicked && f.key !== anomaly;
            return (
              <button key={f.key} onClick={() => pick(f.key)} disabled={done}
                className="text-left px-4 py-3 border transition-all"
                style={{
                  borderColor: isAnomaly ? '#16A34A' : wrongPick ? RED : isPicked ? RED : LINE,
                  background: isAnomaly ? '#DCFCE7' : wrongPick ? RED_SOFT : isPicked ? RED_SOFT : '#fff',
                }}>
                <div className="text-[10px] font-bold tracking-wider" style={{ color: GRAY }}>{f.label.toUpperCase()}</div>
                <div className="text-sm font-bold mt-1" style={{ color: INK }}>{f.value}</div>
                {isAnomaly && <div className="text-[10px] font-bold mt-1" style={{ color: '#16A34A' }}>⚠ ANOMALY DETECTED</div>}
              </button>
            );
          })}
        </div>

        {done && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="mt-6 p-4 border" style={{ borderColor: RED, background: RED_SOFT }}>
            <Pill color={RED}>Debrief</Pill>
            <div className="text-sm mt-2" style={{ color: INK }}>The temperature range doesn't match a typical UN3373 biological shipment. Catching this kind of mismatch is exactly what integrity in customs work looks like.</div>
          </motion.div>
        )}
      </Card>
    </div>
  );
};

const PriorityTriage = ({ onComplete }) => {
  const [picked, setPicked] = useState(null);
  const [done, setDone] = useState(false);

  const options = [
    { id: 'a', airline: 'Lufthansa Cargo', cargo: 'General freight, 8 ULDs', urgency: 'Standard', revenue: 'SAR 180k', pick: 'wrong', reason: 'Tier 1 partner, but standard urgency. Can absorb a 90-min delay without breach.' },
    { id: 'b', airline: 'Saudia Cargo',    cargo: 'COVID vaccine · cold-chain', urgency: 'Critical · MoH', revenue: 'SAR 95k',  pick: 'right', reason: 'A breached cold-chain on MoH cargo is a national-level failure. Customer-centric isn\'t about the biggest revenue.' },
    { id: 'c', airline: 'Emirates SkyCargo', cargo: 'F1 race team gear',     urgency: 'Event-critical', revenue: 'SAR 240k', pick: 'wrong', reason: 'Highest revenue, but the event is in 4 days. There\'s window. Choosing on revenue alone misreads the moment.' },
  ];

  const choose = (id) => {
    if (done) return;
    setPicked(id);
    setTimeout(() => setDone(true), 500);
    setTimeout(() => {
      const o = options.find(x => x.id === id);
      onComplete({ points: o.pick === 'right' ? 550 : 200, accuracy: o.pick === 'right' ? 100 : 0 });
    }, 3200);
  };

  return (
    <div className="space-y-6">
      <div>
        <Pill color={RED}>Customer-Centric Challenge</Pill>
        <h2 className="text-3xl font-bold mt-2" style={{ color: INK }}>One slot. Three customers.</h2>
        <p className="text-sm mt-2 max-w-2xl" style={{ color: GRAY }}>
          A weather hold compressed the morning. You can move exactly one shipment to the priority slot. The others wait 90 minutes.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {options.map(o => {
          const isPicked = picked === o.id;
          const isRight = done && o.pick === 'right';
          const wrongPick = done && isPicked && o.pick !== 'right';
          return (
            <button key={o.id} onClick={() => choose(o.id)} disabled={done}
              className="text-left p-6 border bg-white transition-all"
              style={{
                borderColor: isRight ? '#16A34A' : wrongPick ? RED : isPicked ? RED : LINE,
                background: isRight ? '#F0FDF4' : wrongPick ? RED_SOFT : '#fff',
              }}>
              <Pill color={RED}>Customer {o.id.toUpperCase()}</Pill>
              <div className="text-lg font-bold mt-2 mb-3" style={{ color: INK }}>{o.airline}</div>
              <div className="space-y-2 text-xs" style={{ color: GRAY }}>
                <div><div className="font-bold tracking-wider text-[10px]">CARGO</div>{o.cargo}</div>
                <div><div className="font-bold tracking-wider text-[10px]">URGENCY</div>{o.urgency}</div>
                <div><div className="font-bold tracking-wider text-[10px]">REVENUE</div><span className="font-bold" style={{ color: RED }}>{o.revenue}</span></div>
              </div>
              {done && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  className="mt-4 pt-4 border-t text-xs leading-relaxed" style={{ borderColor: LINE, color: GRAY }}>
                  {o.reason}
                </motion.div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

const RouteOptimizer = ({ onComplete }) => {
  const nodes = [
    { id: 'RUH', x: 50, y: 50, label: 'Riyadh' },
    { id: 'JED', x: 12, y: 60, label: 'Jeddah' },
    { id: 'CAI', x: 18, y: 35, label: 'Cairo' },
    { id: 'IST', x: 30, y: 18, label: 'Istanbul' },
    { id: 'DXB', x: 65, y: 55, label: 'Dubai' },
    { id: 'FRA', x: 48, y: 12, label: 'Frankfurt' },
  ];
  const edges = [['RUH','JED'],['RUH','DXB'],['RUH','CAI'],['JED','CAI'],['CAI','IST'],['IST','FRA'],['DXB','IST'],['DXB','FRA'],['JED','IST'],['CAI','FRA']];

  const [path, setPath] = useState(['RUH']);
  const [done, setDone] = useState(false);
  const last = path[path.length - 1];

  const canReach = (id) => !path.includes(id) && edges.some(([a,b]) => (a === last && b === id) || (b === last && a === id));

  const click = (id) => {
    if (done) return;
    if (path.includes(id)) { setPath(path.slice(0, path.indexOf(id) + 1)); return; }
    if (canReach(id)) {
      const np = [...path, id];
      setPath(np);
      if (id === 'FRA') {
        setTimeout(() => setDone(true), 400);
        setTimeout(() => {
          const hops = np.length - 1;
          const optimal = 2;
          const points = Math.max(150, 800 - (hops - optimal) * 200);
          onComplete({ points, accuracy: hops === optimal ? 100 : Math.round((optimal/hops)*100) });
        }, 1600);
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between flex-wrap gap-4">
        <div>
          <Pill color={RED}>Transformation Challenge</Pill>
          <h2 className="text-3xl font-bold mt-2" style={{ color: INK }}>Riyadh → Frankfurt. Fewest hops wins.</h2>
        </div>
        <div className="text-right">
          <div className="text-[10px] font-bold tracking-wider" style={{ color: GRAY }}>HOPS</div>
          <div className="text-3xl font-bold tabular-nums" style={{ color: RED }}>{path.length - 1}</div>
        </div>
      </div>

      <Card className="p-8 aspect-[16/9] relative" >
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 75" preserveAspectRatio="none">
          {edges.map(([a,b], i) => {
            const A = nodes.find(n => n.id === a), B = nodes.find(n => n.id === b);
            return <line key={i} x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke="#D1D5DB" strokeWidth="0.15" strokeDasharray="0.8 0.8" />;
          })}
          {path.map((id, i) => {
            if (i === 0) return null;
            const A = nodes.find(n => n.id === path[i-1]);
            const B = nodes.find(n => n.id === id);
            return <motion.line key={`p-${i}`} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
              x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke={RED} strokeWidth="0.3" />;
          })}
        </svg>

        {nodes.map(n => {
          const inPath = path.includes(n.id);
          const isLast = last === n.id;
          const reachable = !done && canReach(n.id);
          return (
            <button key={n.id} onClick={() => click(n.id)}
              className="absolute" style={{ left: `${n.x}%`, top: `${n.y}%`, transform: 'translate(-50%,-50%)' }}>
              <motion.div animate={isLast ? { scale: [1, 1.15, 1] } : {}}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="w-4 h-4 rounded-full border-2"
                style={{
                  background: inPath ? RED : reachable ? '#FCA5A5' : '#fff',
                  borderColor: inPath ? RED : reachable ? RED : '#D1D5DB',
                }} />
              <div className="absolute left-1/2 -translate-x-1/2 mt-2 whitespace-nowrap text-center">
                <div className="text-[10px] font-bold" style={{ color: INK }}>{n.id}</div>
                <div className="text-[9px]" style={{ color: GRAY }}>{n.label}</div>
              </div>
            </button>
          );
        })}
      </Card>
    </div>
  );
};

// =============================================================
// GAME WRAPPER
// =============================================================

const GameView = ({ challengeId, user, setUser, setView }) => {
  const [result, setResult] = useState(null);

  const finish = (r) => {
    setResult(r);
    setUser(u => ({ ...u, tokens: u.tokens + r.points }));
  };

  const game = (() => {
    if (challengeId === 'cargo')    return <CargoSort onComplete={finish} />;
    if (challengeId === 'manifest') return <ManifestCheck onComplete={finish} />;
    if (challengeId === 'triage')   return <PriorityTriage onComplete={finish} />;
    if (challengeId === 'route')    return <RouteOptimizer onComplete={finish} />;
    return null;
  })();

  return (
    <div>
      <button onClick={() => setView('navigate')}
        className="text-xs font-bold tracking-wider mb-6" style={{ color: GRAY }}>
        ← BACK TO NAVIGATE SAL
      </button>
      {game}

      <AnimatePresence>
        {result && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-6">
            <motion.div initial={{ scale: 0.95, y: 10 }} animate={{ scale: 1, y: 0 }}
              className="bg-white max-w-md w-full p-10 text-center">
              <Pill color={RED} filled>Challenge complete</Pill>
              <div className="text-6xl font-bold tabular-nums mt-6" style={{ color: RED }}>+{result.points}</div>
              <div className="text-xs font-bold tracking-wider mt-1" style={{ color: GRAY }}>POINTS EARNED</div>

              <div className="flex items-center justify-center gap-8 my-8 pt-6 border-t" style={{ borderColor: LINE }}>
                <div>
                  <div className="text-[10px] font-bold tracking-wider" style={{ color: GRAY }}>ACCURACY</div>
                  <div className="text-2xl font-bold" style={{ color: INK }}>{result.accuracy}%</div>
                </div>
              </div>

              <div className="flex gap-2">
                <button onClick={() => { setResult(null); setView('home'); }}
                  className="flex-1 py-3 border text-xs font-bold tracking-wider"
                  style={{ borderColor: LINE, color: INK }}>
                  DASHBOARD
                </button>
                <button onClick={() => { setResult(null); setView('navigate'); }}
                  className="flex-1 py-3 text-xs font-bold tracking-wider text-white"
                  style={{ background: RED }}>
                  NEXT CHALLENGE
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// =============================================================
// GAMES — thumbnails, descriptions, multiplayer indicators
// =============================================================

const Games = ({ setView, setActiveChallenge }) => {
  const [inviteFor, setInviteFor] = useState(null);
  const [builderOpen, setBuilderOpen] = useState(false);
  const [featured, setFeatured] = useState(0);

  const solo = [
    { id: 'cargo',    title: 'Cargo Sort',      tagline: 'Beat the clock.',          mins: 3, points: 800, value: 'Excellence',      playable: true },
    { id: 'manifest', title: 'Manifest Audit',  tagline: 'One detail is off.',       mins: 3, points: 600, value: 'Integrity',       playable: true },
    { id: 'route',    title: 'Route Optimizer', tagline: 'Fewest hops wins.',        mins: 5, points: 800, value: 'Transformation',  playable: true },
    { id: 'triage',   title: 'Priority Triage', tagline: 'One slot. Three customers.',mins:4, points: 600, value: 'Customer-Centric',playable: true },
    { id: 'hazmat',   title: 'Hazmat Reaction', tagline: 'Spot the wrong label.',    mins: 2, points: 500, value: 'Safety',          playable: true },
    { id: 'awb',      title: 'AWB Decoder',      tagline: 'Decode air waybills fast.',mins: 4, points: 700, value: 'Excellence',     playable: true },
    { id: 'weight',   title: 'Weight & Balance', tagline: 'Load the ULD properly.',   mins: 3, points: 600, value: 'Excellence',     playable: true },
    { id: 'iata',     title: 'IATA Sprint',      tagline: 'Code the airports.',       mins: 2, points: 400, value: 'Brand Knowledge', playable: true },
    { id: 'incident', title: 'Incident Triage',  tagline: 'Read the situation.',      mins: 5, points: 700, value: 'Integrity',      playable: true },
    { id: 'docs',     title: 'Doc Detective',    tagline: 'Find the missing form.',   mins: 4, points: 600, value: 'Integrity',      playable: true },
  ];
  const duo = [
    { id: 'duo_quiz',   title: 'Brand Duel',         tagline: 'Head-to-head SAL trivia.', mins: 8, points: 700, value: 'Brand Knowledge', mode: 'duo' },
    { id: 'duo_route',  title: 'Route Race',         tagline: 'Same start, fastest path.',mins: 6, points: 800, value: 'Transformation',  mode: 'duo' },
    { id: 'duo_match',  title: 'Code Match',         tagline: 'IATA codes, racing.',      mins: 5, points: 600, value: 'Excellence',      mode: 'duo' },
    { id: 'duo_chess',  title: 'Cargo Chess',        tagline: 'Outmaneuver your partner.',mins: 10, points: 900, value: 'Strategy',       mode: 'duo' },
    { id: 'duo_pair',   title: 'Pair Up Pricing',    tagline: 'Faster pricing wins.',     mins: 7, points: 700, value: 'Customer-Centric', mode: 'duo' },
    { id: 'duo_relay',  title: 'Manifest Relay',     tagline: 'Pass the audit.',          mins: 8, points: 800, value: 'Integrity',       mode: 'duo' },
    { id: 'duo_drill',  title: 'Drill Sergeant',     tagline: 'Quiz your partner live.',  mins: 5, points: 600, value: 'Brand Knowledge', mode: 'duo' },
    { id: 'duo_cold',   title: 'Cold Chain Sync',    tagline: 'Coordinate or fail.',      mins: 9, points: 900, value: 'Customer-Centric', mode: 'duo' },
  ];
  const team = [
    { id: 'quiz',      title: 'SAL Quiz Battle',                    tagline: 'Multiplayer brand quiz.',   mins: 10, points: 1200, value: 'Brand Knowledge',  players: '2-6', comingSoon: true },
    { id: 'hangar',    title: 'Hangar 03: Missing Manifest',        tagline: 'Virtual escape room.',      mins: 45, points: 3000, value: 'All Values',       players: '4-6', locked: true,  unlock: 'Phase 2 · Q3' },
    { id: 'coldchain', title: 'Cold Chain Crisis',                  tagline: 'Pharma cargo crisis.',      mins: 50, points: 2800, value: 'Customer-Centric', players: '3-5', locked: true,  unlock: 'Phase 2 · Q3' },
    { id: 'station',   title: 'Station vs Station',                 tagline: 'Inter-station tournament.', mins: 0,  points: 0,    value: 'Excellence',       players: 'Org', locked: true,  unlock: 'Phase 3 · Q4' },
    { id: 'sprint',    title: 'Operations Sprint',                  tagline: 'Run a 30-min shift.',       mins: 30, points: 2000, value: 'Excellence',       players: '4-8', comingSoon: true },
    { id: 'crisis',    title: 'Crisis Room',                        tagline: 'A cargo plane is delayed.', mins: 25, points: 1800, value: 'Transformation',   players: '3-6', comingSoon: true },
    { id: 'audit',     title: 'Audit Day',                          tagline: 'Pass the inspection.',      mins: 35, points: 2200, value: 'Integrity',        players: '4-6', locked: true,  unlock: 'Phase 2 · Q3' },
    { id: 'vip',       title: 'VIP Cargo Op',                       tagline: 'Move the impossible.',      mins: 40, points: 2500, value: 'Customer-Centric', players: '3-5', locked: true,  unlock: 'Phase 2 · Q3' },
  ];
  const missions = [
    { id: 'm1', title: 'Onboarding Run',         tagline: 'Six games. Learn the basics.', count: 6, progress: 50, value: 'New Hire' },
    { id: 'm2', title: 'Customer Champion',      tagline: 'Master customer-centric.', count: 8, progress: 25, value: 'Customer-Centric' },
    { id: 'm3', title: 'Compliance Black Belt',  tagline: 'Eight integrity challenges.', count: 8, progress: 0, value: 'Integrity' },
    { id: 'm4', title: 'Network Architect',      tagline: 'Master route optimization.', count: 5, progress: 60, value: 'Transformation' },
    { id: 'm5', title: 'Safety First',           tagline: 'Hazmat & dangerous goods track.', count: 7, progress: 0, value: 'Safety' },
    { id: 'm6', title: 'Brand Encyclopedia',     tagline: 'Become the SAL trivia king.', count: 10, progress: 10, value: 'Brand Knowledge' },
  ];

  // Featured rotation
  const featuredGames = [
    { ...solo[0], desc: 'The classic SAL drill — sort 12 inbound shipments into the right zones before time runs out. Speed and accuracy both count.' },
    { ...duo[0],  desc: 'Two players. Five rounds. Brand questions on SAL\'s heritage, network, and values. Fastest correct answer wins the round.' },
    { ...solo[2], desc: 'Pick the path from Riyadh to Frankfurt with the fewest hops. Your colleagues are watching the leaderboard.' },
  ];

  useEffect(() => {
    const t = setInterval(() => setFeatured(f => (f + 1) % featuredGames.length), 6000);
    return () => clearInterval(t);
  }, [featuredGames.length]);

  const fg = featuredGames[featured];

  return (
    <div className="relative" style={{ fontFamily: '"Inter", system-ui, sans-serif' }}>
      <div className="relative">
        {/* Compact hero strip */}
        <div className="flex items-baseline justify-between flex-wrap gap-3 mb-6">
          <div className="flex items-baseline gap-3">
            <h1 className="text-2xl md:text-3xl font-bold leading-none tracking-tight" style={{ color: INK }}>Game Center</h1>
            <div className="text-xs hidden md:block" style={{ color: GRAY }}>Solo · Duo · Team · Missions · Studio</div>
          </div>
          <div className="flex gap-2">
            <button onClick={() => setBuilderOpen(true)}
              className="px-3 py-1.5 border text-[10px] font-bold tracking-wider hover:bg-gray-50 flex items-center gap-1.5"
              style={{ borderColor: LINE, color: INK }}>
              <Wand2 size={11} /> BUILD A GAME
            </button>
            <button onClick={() => setView('leaderboard')}
              className="px-3 py-1.5 bg-white text-[10px] font-bold tracking-wider flex items-center gap-1.5"
              style={{ color: RED }}>
              <Trophy size={11} /> LEADERBOARD
            </button>
          </div>
        </div>

        {/* HERO FEATURE: rotating now playing + quick stats */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-10">
          <div className="lg:col-span-2 relative bg-white text-black overflow-hidden" style={{ minHeight: '260px' }}>
            <AnimatePresence mode="wait">
              <motion.div key={fg.id}
                initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.4 }}
                className="absolute inset-0 flex">
                <div className="w-2/5 relative" style={{ background: BG }}>
                  <GameTile game={fg} />
                </div>
                <div className="flex-1 p-6 flex flex-col justify-between">
                  <div>
                    <div className="text-[10px] font-bold tracking-wider mb-2" style={{ color: RED }}>▸ FEATURED · NOW PLAYING</div>
                    <Pill color={RED}>{fg.value}</Pill>
                    <h2 className="text-3xl font-bold mt-2 leading-tight" style={{ color: INK }}>{fg.title}</h2>
                    <p className="text-sm mt-2 leading-relaxed" style={{ color: GRAY }}>{fg.desc}</p>
                  </div>
                  <div className="flex items-center justify-between mt-4">
                    <div className="flex items-center gap-3 text-[10px] font-bold tracking-wider" style={{ color: GRAY }}>
                      <span>{fg.mins} MIN</span>
                      <span>·</span>
                      <span style={{ color: RED }}>+{fg.points} PTS</span>
                    </div>
                    <button onClick={() => { if (fg.playable) { setActiveChallenge(fg.id); setView('game'); } }}
                      className="px-5 py-2.5 text-[11px] font-bold tracking-wider text-white flex items-center gap-1.5"
                      style={{ background: RED }}>
                      <Play size={11} /> PLAY NOW
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Pagination dots */}
            <div className="absolute bottom-3 left-3 flex gap-1 z-10">
              {featuredGames.map((_, i) => (
                <button key={i} onClick={() => setFeatured(i)}
                  className="h-0.5 transition-all"
                  style={{
                    width: i === featured ? '24px' : '12px',
                    background: i === featured ? RED : '#D1D5DB',
                  }} />
              ))}
            </div>
          </div>

          {/* Sidebar: 4 quick stats blocks */}
          <div className="grid grid-cols-2 gap-2">
            <div className="p-4" style={{ background: RED, color: '#fff' }}>
              <div className="text-[9px] font-bold tracking-wider opacity-80">YOUR RANK</div>
              <div className="text-3xl font-bold tabular-nums mt-1">#5</div>
              <div className="text-[10px] opacity-80 mt-1">↑ 2 this week</div>
            </div>
            <div className="bg-white p-4 border" style={{ borderColor: LINE }}>
              <div className="text-[9px] font-bold tracking-wider" style={{ color: GRAY }}>GAMES TODAY</div>
              <div className="text-3xl font-bold tabular-nums mt-1" style={{ color: INK }}>3</div>
              <div className="text-[10px] mt-1" style={{ color: RED }}>+850 pts</div>
            </div>
            <div className="bg-white p-4 border" style={{ borderColor: LINE }}>
              <div className="text-[9px] font-bold tracking-wider" style={{ color: GRAY }}>TRENDING</div>
              <div className="text-sm font-bold mt-1 leading-tight" style={{ color: INK }}>Brand Duel</div>
              <div className="text-[10px] mt-1" style={{ color: RED }}>14 playing now</div>
            </div>
            <div className="p-4" style={{ background: INK, color: '#fff' }}>
              <div className="text-[9px] font-bold tracking-wider opacity-70">DAILY STREAK</div>
              <div className="text-3xl font-bold tabular-nums mt-1 flex items-baseline gap-1">7<Flame size={16} style={{ color: RED }} /></div>
              <div className="text-[10px] opacity-70 mt-1">Keep it going</div>
            </div>
          </div>
        </div>

        {/* Mode tabs */}
        <div className="flex gap-1 mb-1 overflow-x-auto">
          {['Solo', 'Duo', 'Team', 'Missions', 'Studio', 'Marketplace'].map((t, i) => (
            <a key={t} href={`#${t.toLowerCase()}`}
              className="px-3 py-1.5 text-[10px] font-bold tracking-wider border whitespace-nowrap transition-colors hover:bg-gray-100"
              style={{
                borderColor: LINE,
                color: INK,
                background: '#fff',
              }}>
              {t.toUpperCase()}
            </a>
          ))}
        </div>

        {/* Solo */}
        <div id="solo">
          <GameRow title="Solo" subtitle="Quick runs, just you and the clock." games={solo}
            onPlay={(g) => { setActiveChallenge(g.id); setView('game'); }} />
        </div>

        {/* Duo */}
        <div id="duo">
          <GameRow title="Duo" subtitle="Bring a partner. Best of three." games={duo}
            onInvite={setInviteFor} accent />
        </div>

        {/* Team */}
        <div id="team">
          <GameRow title="Team" subtitle="Escape rooms and tournaments." games={team}
            onInvite={setInviteFor} />
        </div>

        {/* Missions — different layout: list cards */}
        <div id="missions" className="mt-10">
          <div className="flex items-baseline justify-between mb-4">
            <div className="flex items-baseline gap-3">
              <h2 className="text-xl font-bold" style={{ color: INK }}>Missions</h2>
              <p className="text-xs hidden md:block" style={{ color: GRAY }}>Complete a track. Unlock the badge.</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {missions.map(m => (
              <button key={m.id}
                className="text-left p-4 bg-white border hover:-translate-y-0.5 transition-transform"
                style={{ borderColor: LINE }}>
                <div className="flex items-start justify-between">
                  <div>
                    <div className="text-[9px] font-bold tracking-wider" style={{ color: RED }}>▸ MISSION · {m.value.toUpperCase()}</div>
                    <div className="text-base font-bold mt-1" style={{ color: INK }}>{m.title}</div>
                    <div className="text-[11px] mt-0.5" style={{ color: GRAY }}>{m.tagline}</div>
                  </div>
                  <div className="text-right shrink-0 ml-3">
                    <div className="text-2xl font-bold tabular-nums" style={{ color: m.progress > 0 ? RED : GRAY }}>{m.progress}<span className="text-xs">%</span></div>
                  </div>
                </div>
                <div className="mt-3 flex items-center gap-3">
                  <div className="flex-1 h-1 bg-gray-100 overflow-hidden">
                    <div className="h-full" style={{ background: RED, width: `${m.progress}%` }} />
                  </div>
                  <div className="text-[10px] font-bold tracking-wider whitespace-nowrap" style={{ color: GRAY }}>{m.count} GAMES</div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Studio + Marketplace combined as 2-col strip */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-3" id="studio">
          <div className="p-6 text-white relative overflow-hidden" style={{ background: INK }}>
            <div className="text-[10px] font-bold tracking-wider opacity-70 mb-2">▸ GAME STUDIO</div>
            <h2 className="text-2xl font-bold mb-2">Build your own.</h2>
            <p className="text-xs opacity-80 mb-4 leading-relaxed">
              Six templates. Drop in content. Publish. Earn 10 pts every play.
            </p>
            <button onClick={() => setBuilderOpen(true)}
              className="px-4 py-2 text-[11px] font-bold tracking-wider text-white flex items-center gap-2"
              style={{ background: RED }}>
              <Wand2 size={12} /> START BUILDING
            </button>
          </div>
          <div id="marketplace">
            <div className="text-[10px] font-bold tracking-wider mb-2" style={{ color: RED }}>▸ MARKETPLACE · BUILT BY YOUR COLLEAGUES</div>
            <div className="space-y-2">
              {[
                { title: 'Dangerous Goods Quick Quiz', author: 'Faisal · DMM', plays: 412, rating: 4.8 },
                { title: 'Match the IATA Code',         author: 'Reem · RUH',   plays: 289, rating: 4.6 },
                { title: 'Customs Edge Cases',          author: 'Nora · JED',   plays: 198, rating: 4.9 },
              ].map((g, i) => (
                <div key={i} className="p-3 bg-white border flex items-center gap-3" style={{ borderColor: LINE }}>
                  <div className="w-9 h-9 flex items-center justify-center shrink-0 text-white" style={{ background: RED }}>
                    <Wand2 size={16} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-bold truncate" style={{ color: INK }}>{g.title}</div>
                    <div className="text-[10px] truncate" style={{ color: GRAY }}>{g.author} · {g.plays} plays · ★{g.rating}</div>
                  </div>
                  <button className="px-2.5 py-1 text-[10px] font-bold tracking-wider text-white shrink-0" style={{ background: RED }}>
                    PLAY
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Modals */}
      <AnimatePresence>
        {inviteFor && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setInviteFor(null)}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-6">
            <motion.div onClick={e => e.stopPropagation()}
              initial={{ scale: 0.95 }} animate={{ scale: 1 }}
              className="bg-white max-w-md w-full p-6 text-black">
              <Pill color={RED} filled>Invite teammates</Pill>
              <h3 className="text-2xl font-bold mt-3" style={{ color: INK }}>{inviteFor.title}</h3>
              <p className="text-sm mt-1" style={{ color: GRAY }}>Pick {inviteFor.players || 'a partner'} to play with.</p>
              <div className="mt-5 max-h-72 overflow-y-auto border" style={{ borderColor: LINE }}>
                {PEOPLE.filter(p => !p.isYou).map(p => (
                  <label key={p.name} className="flex items-center gap-3 px-4 py-3 border-b cursor-pointer hover:bg-gray-50" style={{ borderColor: LINE }}>
                    <input type="checkbox" className="accent-red-600 w-4 h-4" />
                    <div className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-white"
                      style={{ background: `linear-gradient(135deg, ${RED}, ${RED_DARK})` }}>
                      {p.name.split(' ').map(n => n[0]).join('').slice(0,2)}
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-bold" style={{ color: INK }}>{p.name}</div>
                      <div className="text-[11px]" style={{ color: GRAY }}>{p.role} · {p.station}</div>
                    </div>
                    <Pill color={RED}>Available</Pill>
                  </label>
                ))}
              </div>
              <div className="flex gap-2 mt-5">
                <button onClick={() => setInviteFor(null)} className="flex-1 py-3 border text-xs font-bold tracking-wider" style={{ borderColor: LINE, color: INK }}>
                  CANCEL
                </button>
                <button onClick={() => setInviteFor(null)} className="flex-1 py-3 text-xs font-bold tracking-wider text-white" style={{ background: RED }}>
                  SEND INVITES
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
        {builderOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setBuilderOpen(false)}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-6">
            <motion.div onClick={e => e.stopPropagation()}
              initial={{ scale: 0.95 }} animate={{ scale: 1 }}
              className="bg-white max-w-2xl w-full p-6 text-black">
              <Pill color={RED} filled>Game Studio</Pill>
              <h3 className="text-2xl font-bold mt-3" style={{ color: INK }}>Pick a template</h3>
              <div className="grid grid-cols-2 gap-3 mt-5">
                {[
                  { name: 'Quiz Builder', desc: 'Multiple-choice quiz around any topic.' },
                  { name: 'Sort & Categorize', desc: 'Match items into the right buckets.' },
                  { name: 'Spot the Difference', desc: 'Find anomalies in documents or scenes.' },
                  { name: 'Build the Sequence', desc: 'Order steps in the correct procedure.' },
                  { name: 'Decision Scenario', desc: 'Branching scenarios.' },
                  { name: 'Memory Match', desc: 'Pair related concepts.' },
                ].map(t => (
                  <button key={t.name} className="text-left p-4 border hover:border-red-500 hover:bg-red-50 transition-colors" style={{ borderColor: LINE }}>
                    <div className="text-sm font-bold" style={{ color: INK }}>{t.name}</div>
                    <div className="text-[11px] mt-1" style={{ color: GRAY }}>{t.desc}</div>
                  </button>
                ))}
              </div>
              <div className="flex gap-2 mt-5">
                <button onClick={() => setBuilderOpen(false)} className="flex-1 py-3 border text-xs font-bold tracking-wider" style={{ borderColor: LINE, color: INK }}>CANCEL</button>
                <button className="flex-1 py-3 text-xs font-bold tracking-wider text-white" style={{ background: RED }}>NEXT →</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};


const GameRow = ({ title, subtitle, games, onPlay, onInvite, accent }) => {
  const scrollRef = React.useRef(null);
  const scroll = (dir) => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({ left: dir * 240, behavior: 'smooth' });
  };
  return (
    <div className="mt-8 first:mt-0">
      <div className="flex items-baseline justify-between mb-3">
        <div className="flex items-baseline gap-3">
          <h2 className="text-xl font-bold" style={{ color: INK }}>{title}</h2>
          <p className="text-xs hidden md:block" style={{ color: GRAY }}>{subtitle}</p>
        </div>
        <div className="flex gap-1">
          <button onClick={() => scroll(-1)} className="w-7 h-7 border flex items-center justify-center hover:bg-gray-100"
            style={{ borderColor: LINE, color: INK }}>
            <ChevronLeft size={12} />
          </button>
          <button onClick={() => scroll(1)} className="w-7 h-7 border flex items-center justify-center hover:bg-gray-100"
            style={{ borderColor: LINE, color: INK }}>
            <ChevronRight size={12} />
          </button>
        </div>
      </div>
      <div ref={scrollRef} className="flex gap-3 overflow-x-auto pb-2 -mx-6 px-6 snap-x snap-mandatory scrollbar-hide">
        {games.map(g => (
          <div key={g.id} className="snap-start shrink-0 w-52 group bg-white text-black overflow-hidden shadow-md hover:shadow-xl transition-shadow">
            <div className="aspect-square relative overflow-hidden group-hover:scale-[1.02] transition-transform">
              <GameTile game={g} />
              {g.locked && (
                <div className="absolute inset-0 bg-black/70 flex flex-col items-center justify-center text-white">
                  <Lock size={24} className="mb-1" />
                  <div className="text-[9px] font-bold tracking-wider px-2 text-center">{g.unlock}</div>
                </div>
              )}
            </div>
            <div className="p-3">
              <div className="text-[9px] font-bold tracking-wider truncate" style={{ color: RED }}>{g.value.toUpperCase()}</div>
              <div className="text-sm font-bold mt-0.5 leading-tight" style={{ color: INK }}>{g.title}</div>
              <div className="flex items-center justify-between text-[10px] font-bold tracking-wider mt-2 pt-2 border-t" style={{ borderColor: LINE, color: GRAY }}>
                <span>{g.mins > 0 ? `${g.mins}M` : 'LIVE'}</span>
                {g.points > 0 && <span style={{ color: RED }}>+{g.points}</span>}
              </div>
              {!g.locked && (
                <div className="flex gap-1 mt-2">
                  {onPlay && (
                    <button onClick={() => onPlay(g)} className="flex-1 py-1.5 text-[10px] font-bold tracking-wider text-white flex items-center justify-center gap-1" style={{ background: RED }}>
                      <Play size={10} /> PLAY
                    </button>
                  )}
                  {onInvite && !g.comingSoon && (
                    <button onClick={() => onInvite(g)} className="flex-1 py-1.5 border text-[10px] font-bold tracking-wider" style={{ borderColor: RED, color: RED }}>
                      INVITE
                    </button>
                  )}
                  {g.comingSoon && (
                    <button disabled className="flex-1 py-1.5 border text-[10px] font-bold tracking-wider opacity-60" style={{ borderColor: LINE, color: GRAY }}>
                      SOON
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const GameTile = ({ game }) => {
  // White cards with subtle gray patterns + colored accent icons
  const palettes = {
    cargo:     { pattern: 'dots',    icon: Package,   c: '#1E293B' },
    manifest:  { pattern: 'lines',   icon: Shield,    c: '#1E40AF' },
    route:     { pattern: 'grid',    icon: Zap,       c: '#065F46' },
    triage:    { pattern: 'crosses', icon: Heart,     c: '#9D174D' },
    hazmat:    { pattern: 'crosses', icon: Flame,     c: '#B91C1C' },
    awb:       { pattern: 'lines',   icon: BookOpen,  c: '#0F766E' },
    weight:    { pattern: 'grid',    icon: Layers,    c: '#7C2D12' },
    iata:      { pattern: 'dots',    icon: Globe,     c: '#1D4ED8' },
    incident:  { pattern: 'crosses', icon: Activity,  c: '#A21CAF' },
    docs:      { pattern: 'lines',   icon: BookOpen,  c: '#0E7490' },
    duo_quiz:  { pattern: 'dots',    icon: Sparkles,  c: '#5B21B6' },
    duo_route: { pattern: 'lines',   icon: Zap,       c: '#115E59' },
    duo_match: { pattern: 'grid',    icon: Layers,    c: '#854D0E' },
    duo_chess: { pattern: 'crosses', icon: Target,    c: INK },
    duo_pair:  { pattern: 'dots',    icon: Heart,     c: '#BE185D' },
    duo_relay: { pattern: 'grid',    icon: Send,      c: '#1E3A8A' },
    duo_drill: { pattern: 'lines',   icon: Activity,  c: '#92400E' },
    duo_cold:  { pattern: 'crosses', icon: Heart,     c: '#0369A1' },
    quiz:      { pattern: 'dots',    icon: Sparkles,  c: '#6B21A8' },
    hangar:    { pattern: 'lines',   icon: Lock,      c: INK },
    coldchain: { pattern: 'grid',    icon: Heart,     c: '#075985' },
    station:   { pattern: 'crosses', icon: Trophy,    c: '#9A3412' },
    sprint:    { pattern: 'dots',    icon: Flame,     c: '#C2410C' },
    crisis:    { pattern: 'lines',   icon: Zap,       c: '#991B1B' },
    audit:     { pattern: 'grid',    icon: Shield,    c: '#374151' },
    vip:       { pattern: 'crosses', icon: Crown,     c: '#A16207' },
  };
  const p = palettes[game.id] || { pattern: 'dots', icon: Trophy, c: INK };
  const Icon = p.icon;

  const patterns = {
    dots:    'radial-gradient(circle, rgba(0,0,0,0.06) 1px, transparent 1px)',
    lines:   'repeating-linear-gradient(45deg, rgba(0,0,0,0.04) 0 1px, transparent 1px 12px)',
    grid:    'linear-gradient(rgba(0,0,0,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.05) 1px, transparent 1px)',
    crosses: 'radial-gradient(circle at 50% 50%, rgba(0,0,0,0.06) 1.5px, transparent 1.5px)',
  };
  const sizes = { dots: '14px 14px', lines: 'auto', grid: '20px 20px', crosses: '24px 24px' };

  return (
    <div className="w-full h-full flex items-center justify-center relative bg-white"
      style={{ backgroundImage: patterns[p.pattern], backgroundSize: sizes[p.pattern] }}>
      <Icon size={56} style={{ color: p.c }} strokeWidth={1.5} />
      <div className="absolute top-2 left-2 text-[8px] font-bold tracking-wider" style={{ color: p.c, opacity: 0.5 }}>SAL</div>
    </div>
  );
};


// =============================================================
// COURSE PLAYER — interactive learning experience
// =============================================================

const CoursePlayer = ({ setView }) => {
  const [chapter, setChapter] = useState(0);
  const [quizAnswer, setQuizAnswer] = useState(null);
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [completed, setCompleted] = useState(false);

  const chapters = [
    {
      title: 'The Founding',
      kind: 'reading',
      duration: '2 min',
      content: {
        heading: 'A national logistics champion is born.',
        body: 'SAL was established to serve the Kingdom\'s growing aviation cargo needs — connecting Saudi Arabia to global trade routes through reliable, world-class ground operations. Our story begins with a clear mandate: build the logistics backbone of Vision 2030.',
        callout: { kicker: 'Did you know', text: 'SAL handles cargo at 18 airports across the Kingdom — making us the largest ground handler in Saudi Arabia.' },
      },
    },
    {
      title: 'Our Network',
      kind: 'visual',
      duration: '3 min',
      content: {
        heading: 'Eighteen airports. One mission.',
        body: 'From Riyadh\'s King Khalid International to Jeddah\'s King Abdulaziz, from Dammam to Madinah — SAL\'s network covers every major hub in the Kingdom. Each station operates with the same standards: precision, integrity, and care.',
        stats: [
          { v: '18', l: 'Airports' },
          { v: '4', l: 'Major hubs' },
          { v: '3,000+', l: 'Employees' },
          { v: '24/7', l: 'Operations' },
        ],
      },
    },
    {
      title: 'Our Values',
      kind: 'interactive',
      duration: '5 min',
      content: {
        heading: 'Four values. Every day.',
        body: 'Tap each value to learn what it means in practice.',
      },
    },
    {
      title: 'Knowledge Check',
      kind: 'quiz',
      duration: '2 min',
      content: {
        question: 'Which of SAL\'s values is most directly tested when a customer\'s cold-chain shipment is at risk during a weather hold?',
        options: [
          { id: 'a', text: 'Excellence — we deliver top-quality operations regardless of conditions.' },
          { id: 'b', text: 'Customer-Centric — we read the customer\'s real need and act on it.' },
          { id: 'c', text: 'Integrity — we maintain honest communication about delays.' },
          { id: 'd', text: 'Transformation — we innovate new solutions on the spot.' },
        ],
        correct: 'b',
        explanation: 'When a customer\'s outcome is on the line — especially something like medical cold-chain — Customer-Centric isn\'t about who pays the most; it\'s about reading whose business depends on the answer most. The other values support the response, but customer-centricity drives the priority decision.',
      },
    },
  ];

  const total = chapters.length;
  const ch = chapters[chapter];
  const progress = ((chapter + 1) / total) * 100;

  const next = () => {
    if (chapter < total - 1) {
      setChapter(chapter + 1);
      setQuizAnswer(null);
      setQuizSubmitted(false);
    } else {
      setCompleted(true);
    }
  };
  const prev = () => { if (chapter > 0) { setChapter(chapter - 1); setQuizAnswer(null); setQuizSubmitted(false); } };

  if (completed) {
    return (
      <div className="max-w-2xl mx-auto py-12 text-center">
        <div className="w-20 h-20 mx-auto rounded-full flex items-center justify-center text-white mb-5"
          style={{ background: RED }}>
          <Check size={40} />
        </div>
        <Pill color={RED} filled>Course Complete</Pill>
        <h1 className="text-4xl font-bold mt-4 mb-3" style={{ color: INK }}>You finished "Our Heritage".</h1>
        <p className="text-base mb-8" style={{ color: GRAY }}>You earned 250 points and unlocked the Brand Champion badge progress (1/6).</p>
        <div className="grid grid-cols-2 gap-4 mb-8">
          <Card className="p-5">
            <Sparkles size={20} style={{ color: RED }} className="mx-auto mb-2" />
            <div className="text-3xl font-bold" style={{ color: RED }}>+250</div>
            <div className="text-[10px] font-bold tracking-wider mt-1" style={{ color: GRAY }}>POINTS EARNED</div>
          </Card>
          <Card className="p-5">
            <Award size={20} style={{ color: RED }} className="mx-auto mb-2" />
            <div className="text-3xl font-bold" style={{ color: INK }}>1/6</div>
            <div className="text-[10px] font-bold tracking-wider mt-1" style={{ color: GRAY }}>BRAND CHAMPION</div>
          </Card>
        </div>
        <div className="flex gap-3 justify-center">
          <button onClick={() => setView('missions')}
            className="px-6 py-3 border text-xs font-bold tracking-wider"
            style={{ borderColor: LINE, color: INK }}>
            BACK TO COURSES
          </button>
          <button onClick={() => setView('home')}
            className="px-6 py-3 text-xs font-bold tracking-wider text-white"
            style={{ background: RED }}>
            HOME →
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <button onClick={() => setView('missions')}
          className="text-xs font-bold tracking-wider mb-3 flex items-center gap-1" style={{ color: GRAY }}>
          <ChevronLeft size={14} /> EXIT COURSE
        </button>
        <Pill color={RED}>Mini Course · Brand & Heritage</Pill>
        <h1 className="text-3xl font-bold mt-2" style={{ color: INK }}>Module 02: Our Heritage</h1>
      </div>

      {/* Progress */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <div className="text-[10px] font-bold tracking-wider" style={{ color: GRAY }}>
            CHAPTER {chapter + 1} OF {total} · {ch.title.toUpperCase()}
          </div>
          <div className="text-[10px] font-bold tracking-wider" style={{ color: RED }}>{Math.round(progress)}%</div>
        </div>
        <div className="h-1 bg-gray-100 overflow-hidden">
          <motion.div initial={{ width: 0 }} animate={{ width: `${progress}%` }}
            className="h-full" style={{ background: RED }} />
        </div>
        <div className="flex gap-1 mt-3">
          {chapters.map((c, i) => (
            <button key={i} onClick={() => { setChapter(i); setQuizAnswer(null); setQuizSubmitted(false); }}
              className="flex-1 px-3 py-2 text-left border-t-2 text-[10px] font-bold tracking-wider transition-colors"
              style={{
                borderColor: i <= chapter ? RED : LINE,
                color: i === chapter ? INK : GRAY,
              }}>
              <div className="truncate">{i + 1}. {c.title}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <Card className="p-8 md:p-10 min-h-[420px]">
        <motion.div key={chapter}
          initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          {ch.kind === 'reading' && (
            <div>
              <div className="text-[10px] font-bold tracking-wider mb-3" style={{ color: RED }}>READING · {ch.duration.toUpperCase()}</div>
              <h2 className="text-3xl font-bold mb-4 leading-tight" style={{ color: INK }}>{ch.content.heading}</h2>
              <p className="text-base leading-relaxed mb-6" style={{ color: GRAY }}>{ch.content.body}</p>
              <div className="p-5 border-l-4" style={{ borderColor: RED, background: RED_SOFT }}>
                <Pill color={RED} filled>{ch.content.callout.kicker}</Pill>
                <div className="text-sm mt-2" style={{ color: INK }}>{ch.content.callout.text}</div>
              </div>
            </div>
          )}
          {ch.kind === 'visual' && (
            <div>
              <div className="text-[10px] font-bold tracking-wider mb-3" style={{ color: RED }}>VISUAL · {ch.duration.toUpperCase()}</div>
              <h2 className="text-3xl font-bold mb-4 leading-tight" style={{ color: INK }}>{ch.content.heading}</h2>
              <p className="text-base leading-relaxed mb-6" style={{ color: GRAY }}>{ch.content.body}</p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {ch.content.stats.map((s, i) => (
                  <motion.div key={i}
                    initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.1 }}
                    className="p-5 text-center" style={{ background: RED, color: '#fff' }}>
                    <div className="text-3xl font-bold">{s.v}</div>
                    <div className="text-[10px] font-bold tracking-wider mt-1 opacity-90">{s.l.toUpperCase()}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}
          {ch.kind === 'interactive' && (
            <InteractiveValues content={ch.content} duration={ch.duration} />
          )}
          {ch.kind === 'quiz' && (
            <div>
              <div className="text-[10px] font-bold tracking-wider mb-3" style={{ color: RED }}>KNOWLEDGE CHECK · {ch.duration.toUpperCase()}</div>
              <h2 className="text-2xl font-bold mb-6 leading-tight" style={{ color: INK }}>{ch.content.question}</h2>
              <div className="space-y-2 mb-6">
                {ch.content.options.map(o => {
                  const picked = quizAnswer === o.id;
                  const isCorrect = quizSubmitted && o.id === ch.content.correct;
                  const isWrong = quizSubmitted && picked && o.id !== ch.content.correct;
                  return (
                    <button key={o.id} onClick={() => !quizSubmitted && setQuizAnswer(o.id)}
                      disabled={quizSubmitted}
                      className="w-full text-left p-4 border transition-all flex items-start gap-3"
                      style={{
                        borderColor: isCorrect ? '#16A34A' : isWrong ? RED : picked ? RED : LINE,
                        background: isCorrect ? '#F0FDF4' : isWrong ? RED_SOFT : picked ? RED_SOFT : '#fff',
                      }}>
                      <div className="w-6 h-6 rounded-full border-2 flex items-center justify-center text-[10px] font-bold shrink-0"
                        style={{
                          borderColor: isCorrect ? '#16A34A' : isWrong ? RED : picked ? RED : LINE,
                          background:  isCorrect ? '#16A34A' : isWrong ? RED : picked ? RED : '#fff',
                          color:       (isCorrect || isWrong || picked) ? '#fff' : GRAY,
                        }}>
                        {o.id.toUpperCase()}
                      </div>
                      <span className="text-sm leading-snug" style={{ color: INK }}>{o.text}</span>
                    </button>
                  );
                })}
              </div>
              {!quizSubmitted && (
                <button onClick={() => setQuizSubmitted(true)} disabled={!quizAnswer}
                  className="px-6 py-3 text-xs font-bold tracking-wider text-white disabled:opacity-30"
                  style={{ background: RED }}>
                  SUBMIT ANSWER
                </button>
              )}
              {quizSubmitted && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                  className="p-5 border-l-4"
                  style={{ borderColor: quizAnswer === ch.content.correct ? '#16A34A' : RED, background: quizAnswer === ch.content.correct ? '#F0FDF4' : RED_SOFT }}>
                  <Pill color={quizAnswer === ch.content.correct ? '#16A34A' : RED} filled>
                    {quizAnswer === ch.content.correct ? 'Correct' : 'Not quite'}
                  </Pill>
                  <div className="text-sm mt-2 leading-relaxed" style={{ color: INK }}>{ch.content.explanation}</div>
                </motion.div>
              )}
            </div>
          )}
        </motion.div>
      </Card>

      {/* Nav */}
      <div className="flex items-center justify-between mt-6">
        <button onClick={prev} disabled={chapter === 0}
          className="px-5 py-3 border text-xs font-bold tracking-wider disabled:opacity-30 flex items-center gap-2"
          style={{ borderColor: LINE, color: INK }}>
          <ChevronLeft size={14} /> PREVIOUS
        </button>
        <div className="text-[10px] font-bold tracking-wider" style={{ color: GRAY }}>
          {chapter + 1} / {total}
        </div>
        <button onClick={next}
          disabled={ch.kind === 'quiz' && !quizSubmitted}
          className="px-5 py-3 text-xs font-bold tracking-wider text-white disabled:opacity-30 flex items-center gap-2"
          style={{ background: RED }}>
          {chapter === total - 1 ? 'COMPLETE' : 'NEXT'} <ArrowRight size={14} />
        </button>
      </div>
    </div>
  );
};

const InteractiveValues = ({ content, duration }) => {
  const [opened, setOpened] = useState(null);
  const examples = {
    excellence:     { title: 'Excellence in practice', text: 'Zero-damage breakdown of a 12-ULD shipment in under 90 minutes — the kind of consistent operational craft that earns repeat customers.' },
    customer:       { title: 'Customer-Centric in practice', text: 'Reading a customer\'s real urgency vs. the loudest one. The MoH cold-chain example: revenue says one thing, customer outcome says another.' },
    integrity:      { title: 'Integrity in practice', text: 'Catching a manifest mismatch on a temperature-controlled shipment before it clears customs — even when no one would have noticed.' },
    transformation: { title: 'Transformation in practice', text: 'Building a routing template that saves 40 minutes per shipment and sharing it across stations rather than keeping the edge for yourself.' },
  };
  return (
    <div>
      <div className="text-[10px] font-bold tracking-wider mb-3" style={{ color: RED }}>INTERACTIVE · {duration.toUpperCase()}</div>
      <h2 className="text-3xl font-bold mb-3 leading-tight" style={{ color: INK }}>{content.heading}</h2>
      <p className="text-base mb-6" style={{ color: GRAY }}>{content.body}</p>
      <div className="grid grid-cols-2 gap-3">
        {VALUES.map(v => {
          const Icon = v.icon;
          const open = opened === v.id;
          return (
            <button key={v.id} onClick={() => setOpened(open ? null : v.id)}
              className="text-left p-5 border transition-all"
              style={{
                borderColor: open ? RED : LINE,
                background:  open ? RED_SOFT : '#fff',
              }}>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 flex items-center justify-center shrink-0 text-white" style={{ background: RED }}>
                  <Icon size={18} />
                </div>
                <div className="flex-1">
                  <Pill color={RED}>{v.short}</Pill>
                  <div className="text-sm mt-2 leading-snug" style={{ color: INK }}>{v.title}</div>
                </div>
              </div>
              <AnimatePresence>
                {open && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden mt-3 pt-3 border-t" style={{ borderColor: RED + '40' }}>
                    <div className="text-[11px] font-bold tracking-wider mb-1" style={{ color: RED }}>{examples[v.id].title.toUpperCase()}</div>
                    <div className="text-xs leading-relaxed" style={{ color: GRAY }}>{examples[v.id].text}</div>
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          );
        })}
      </div>
      <div className="text-[11px] mt-4" style={{ color: GRAY }}>↑ Tap any value to reveal a real example.</div>
    </div>
  );
};

// =============================================================
// HALL OF RECOGNITION (cards)
// =============================================================

const Recognition = ({ user }) => {
  const [tab, setTab] = useState('hall');
  const [val, setVal] = useState(null);
  const [person, setPerson] = useState(null);
  const [note, setNote] = useState('');
  const [toast, setToast] = useState(null);
  const [sendOpen, setSendOpen] = useState(false);

  // Top by value
  const champions = VALUES.map(v => {
    const ranked = [...PEOPLE].sort((a,b) => (b.cards[v.id] || 0) - (a.cards[v.id] || 0));
    return { value: v, leader: ranked[0], runners: ranked.slice(1, 3) };
  });

  // Overall card leaders
  const overall = [...PEOPLE].map(p => ({ ...p, total: Object.values(p.cards).reduce((a,b)=>a+b, 0) }))
    .sort((a,b) => b.total - a.total);

  const feed = [
    { from: 'Reem Al-Ghamdi',     to: 'Khalid Al-Otaibi',  value: 'integrity',     note: 'Caught the manifest mismatch on the Cairo flight before it cleared.', when: '2h ago' },
    { from: 'Faisal Al-Harbi',    to: 'Nora Al-Sulaiman',  value: 'customer',      note: 'Stayed late on the Saudia cold-chain escalation. The MoH noticed.', when: '5h ago' },
    { from: 'Hessa Al-Mutairi',   to: 'You',                value: 'excellence',    note: "Cleanest ULD breakdown I've seen in months. Zero damage report.", when: '1d ago', toMe: true },
    { from: 'Abdullah Al-Dossari',to: 'Yousef Al-Qahtani', value: 'transformation',note: 'New routing template saved 40 mins per shipment.', when: '1d ago' },
    { from: 'Latifa Al-Zahrani',  to: 'Reem Al-Ghamdi',    value: 'integrity',     note: "Owned the documentation error. Didn't deflect.", when: '2d ago' },
  ];

  const send = () => {
    if (!val || !person) return;
    setToast({ name: person.name, value: val });
    setVal(null); setPerson(null); setNote(''); setSendOpen(false);
    setTimeout(() => setToast(null), 3000);
  };

  return (
    <div className="space-y-8">
      {/* Hero — dark theme block */}
      <div className="relative overflow-hidden p-8 md:p-12 text-white" style={{ background: `linear-gradient(135deg, ${INK} 0%, #2D2D33 100%)` }}>
        <div className="absolute -top-20 -right-20 w-96 h-96 rounded-full opacity-15" style={{ background: RED }} />
        <div className="absolute -bottom-32 -left-20 w-80 h-80 rounded-full opacity-10" style={{ background: RED }} />
        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-6 items-end">
          <div className="md:col-span-2">
            <div className="text-[11px] tracking-[0.3em] font-bold opacity-80 mb-3">▸ HALL OF RECOGNITION</div>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight tracking-tight mb-3">
              The kingdom's <span style={{ color: RED }}>finest</span>.
            </h1>
            <p className="text-base opacity-80 max-w-xl mb-6">
              Where SAL celebrates the people who lived our values this month. Champions of Excellence, Customer-Centricity, Integrity, and Transformation — chosen by their peers.
            </p>
            <button onClick={() => setSendOpen(true)}
              className="px-5 py-3 bg-white text-xs font-bold tracking-wider flex items-center gap-2"
              style={{ color: RED }}>
              <Send size={14} /> SEND A CARD
            </button>
          </div>
          <div className="text-right">
            <div className="text-[10px] font-bold tracking-wider opacity-70">CARDS THIS MONTH</div>
            <div className="text-6xl font-bold tabular-nums">428</div>
            <div className="text-[11px] font-bold tracking-wider mt-1" style={{ color: RED }}>+34% VS LAST MONTH</div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 border-b" style={{ borderColor: LINE }}>
        {[
          { id: 'hall',  l: 'Hall of Champions' },
          { id: 'all',   l: 'All Recognitions' },
          { id: 'feed',  l: 'Live Feed' },
        ].map(t => (
          <button key={t.id} onClick={() => setTab(t.id)}
            className="relative px-5 py-3 text-sm font-bold transition-colors"
            style={{ color: tab === t.id ? RED : GRAY }}>
            {t.l}
            {tab === t.id && <div className="absolute -bottom-px left-0 right-0 h-0.5" style={{ background: RED }} />}
          </button>
        ))}
      </div>

      {/* HALL */}
      {tab === 'hall' && (
        <div className="space-y-10">
          {/* Champions per value */}
          <div>
            <SectionHead kicker="Value Champions" title="The most-recognized for each pillar." />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {champions.map((c, i) => {
                const Icon = c.value.icon;
                return (
                  <motion.div key={c.value.id}
                    initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
                    <Card className="overflow-hidden">
                      <div className="p-6 text-white relative" style={{ background: `linear-gradient(135deg, ${RED} 0%, ${RED_DARK} 100%)` }}>
                        <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full opacity-15" style={{ background: 'white' }} />
                        <div className="relative flex items-start gap-4">
                          <Icon size={28} />
                          <div className="flex-1">
                            <div className="text-[10px] font-bold tracking-wider opacity-90">CHAMPION OF</div>
                            <div className="text-2xl font-bold mt-0.5">{c.value.short}</div>
                          </div>
                          <Crown size={28} className="opacity-80" />
                        </div>
                      </div>
                      <div className="p-6">
                        <div className="flex items-center gap-4">
                          <div className="w-16 h-16 rounded-full flex items-center justify-center text-xl font-bold text-white shrink-0"
                            style={{ background: `linear-gradient(135deg, ${RED}, ${RED_DARK})` }}>
                            {c.leader.name.split(' ').map(n => n[0]).join('').slice(0,2)}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="text-lg font-bold" style={{ color: INK }}>{c.leader.name}</div>
                            <div className="text-[11px]" style={{ color: GRAY }}>{c.leader.role} · {c.leader.station}</div>
                            <div className="flex items-center gap-1.5 mt-1.5">
                              <Medal size={12} style={{ color: RED }} />
                              <span className="text-xs font-bold" style={{ color: RED }}>
                                {c.leader.cards[c.value.id]}× {c.value.short} cards
                              </span>
                            </div>
                          </div>
                        </div>
                        {c.runners.length > 0 && (
                          <div className="mt-4 pt-4 border-t" style={{ borderColor: LINE }}>
                            <div className="text-[10px] font-bold tracking-wider mb-2" style={{ color: GRAY }}>RUNNERS-UP</div>
                            <div className="space-y-1.5">
                              {c.runners.map(r => (
                                <div key={r.name} className="flex items-center gap-2 text-xs">
                                  <span className="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold text-white"
                                    style={{ background: GRAY }}>
                                    {r.name.split(' ').map(n => n[0]).join('').slice(0,2)}
                                  </span>
                                  <span className="flex-1 truncate font-bold" style={{ color: INK }}>{r.name}</span>
                                  <span className="text-[11px] font-bold" style={{ color: GRAY }}>{r.cards[c.value.id]}×</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Top recognized overall */}
          <div>
            <SectionHead kicker="Most Recognized" title="The kingdom's most decorated." />
            <Card className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="text-[10px] font-bold tracking-wider border-b" style={{ borderColor: LINE, color: GRAY }}>
                    <th className="text-left p-3 pl-6">RANK</th>
                    <th className="text-left p-3">EMPLOYEE</th>
                    <th className="text-left p-3">STATION</th>
                    <th className="text-left p-3">DECK</th>
                    <th className="text-right p-3 pr-6">TOTAL</th>
                  </tr>
                </thead>
                <tbody>
                  {overall.slice(0, 8).map((u, i) => (
                    <tr key={u.name} className="border-b transition-colors hover:bg-gray-50"
                      style={{ borderColor: LINE, background: u.isYou ? RED_SOFT : '#fff' }}>
                      <td className="p-3 pl-6 font-bold tabular-nums" style={{ color: i < 3 ? RED : INK }}>
                        {i === 0 ? <Crown size={14} className="inline mr-1" /> : null}#{i+1}
                      </td>
                      <td className="p-3">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-bold text-white"
                            style={{ background: `linear-gradient(135deg, ${RED}, ${RED_DARK})` }}>
                            {u.name.split(' ').map(n => n[0]).join('').slice(0,2)}
                          </div>
                          <div>
                            <div className="text-sm font-bold" style={{ color: u.isYou ? RED : INK }}>{u.name}</div>
                            <div className="text-[10px]" style={{ color: GRAY }}>{u.role}</div>
                          </div>
                          {u.isYou && <Pill color={RED} filled>You</Pill>}
                        </div>
                      </td>
                      <td className="p-3 text-xs font-bold" style={{ color: GRAY }}>{u.station}</td>
                      <td className="p-3">
                        <div className="flex items-center gap-1">
                          {VALUES.map(v => u.cards[v.id] > 0 && (
                            <div key={v.id} className="px-1.5 py-0.5 text-[10px] font-bold" title={`${v.short} ×${u.cards[v.id]}`}
                              style={{ background: RED_SOFT, color: RED }}>
                              {u.cards[v.id]}
                            </div>
                          ))}
                        </div>
                      </td>
                      <td className="p-3 pr-6 text-right font-bold tabular-nums text-lg" style={{ color: RED }}>{u.total}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Card>
          </div>
        </div>
      )}

      {/* ALL RECOGNITIONS — visual deck per person */}
      {tab === 'all' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {overall.map(p => {
            const total = Object.values(p.cards).reduce((a,b) => a+b, 0);
            return (
              <Card key={p.name} className="p-5">
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold text-white shrink-0"
                    style={{ background: `linear-gradient(135deg, ${RED}, ${RED_DARK})` }}>
                    {p.name.split(' ').map(n => n[0]).join('').slice(0,2)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-bold" style={{ color: p.isYou ? RED : INK }}>{p.name}</div>
                    <div className="text-[11px]" style={{ color: GRAY }}>{p.role} · {p.station}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold tabular-nums" style={{ color: RED }}>{total}</div>
                    <div className="text-[9px] font-bold tracking-wider" style={{ color: GRAY }}>CARDS</div>
                  </div>
                </div>
                <div className="grid grid-cols-4 gap-1 mt-4">
                  {VALUES.map(v => (
                    <div key={v.id} className="text-center p-2 border" style={{ borderColor: LINE }}>
                      <div className="text-base font-bold" style={{ color: p.cards[v.id] > 0 ? RED : GRAY }}>{p.cards[v.id]}</div>
                      <div className="text-[9px] font-bold tracking-wider mt-0.5 truncate" style={{ color: GRAY }}>{v.short.slice(0,4).toUpperCase()}</div>
                    </div>
                  ))}
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {/* FEED */}
      {tab === 'feed' && (
        <div className="space-y-3">
          {feed.map((f, i) => {
            const v = VALUES.find(x => x.id === f.value);
            const Icon = v.icon;
            return (
              <Card key={i} className="p-5 flex items-start gap-4"
                {...(f.toMe ? { style: { borderColor: RED, borderWidth: 2 } } : {})}>
                <div className="w-11 h-11 flex items-center justify-center shrink-0" style={{ background: RED_SOFT }}>
                  <Icon size={20} style={{ color: RED }} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-bold text-sm" style={{ color: INK }}>{f.from}</span>
                    <ArrowRight size={12} style={{ color: GRAY }} />
                    <span className="font-bold text-sm" style={{ color: f.toMe ? RED : INK }}>{f.to}</span>
                    <Pill color={RED}>{v.short}</Pill>
                    {f.toMe && <Pill color={RED} filled>You</Pill>}
                  </div>
                  <div className="text-sm mt-2 italic" style={{ color: GRAY }}>"{f.note}"</div>
                  <div className="text-[11px] font-bold tracking-wider mt-2" style={{ color: GRAY }}>{f.when}</div>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {/* SEND CARD MODAL */}
      <AnimatePresence>
        {sendOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setSendOpen(false)}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-6">
            <motion.div onClick={e => e.stopPropagation()}
              initial={{ scale: 0.95 }} animate={{ scale: 1 }}
              className="bg-white max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col">
              <div className="px-6 py-4 border-b flex items-center justify-between" style={{ borderColor: LINE }}>
                <div>
                  <Pill color={RED} filled>Send a card</Pill>
                  <div className="text-lg font-bold mt-1" style={{ color: INK }}>Catch a colleague living a value</div>
                </div>
                <button onClick={() => setSendOpen(false)} className="text-2xl" style={{ color: GRAY }}>×</button>
              </div>
              <div className="px-6 py-5 overflow-y-auto grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <div className="text-[10px] font-bold tracking-wider mb-2" style={{ color: GRAY }}>▸ STEP 01 · CHOOSE A VALUE</div>
                    <div className="grid grid-cols-2 gap-2">
                      {VALUES.map(v => {
                        const Icon = v.icon;
                        const active = val === v.id;
                        return (
                          <button key={v.id} onClick={() => setVal(v.id)}
                            className="p-3 border text-left transition-all"
                            style={{
                              borderColor: active ? RED : LINE,
                              background: active ? RED_SOFT : '#fff',
                            }}>
                            <Icon size={16} style={{ color: RED }} className="mb-1" />
                            <div className="text-xs font-bold" style={{ color: INK }}>{v.short}</div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] font-bold tracking-wider mb-2" style={{ color: GRAY }}>▸ STEP 02 · CHOOSE A PERSON</div>
                    <div className="max-h-48 overflow-y-auto border" style={{ borderColor: LINE }}>
                      {PEOPLE.filter(p => !p.isYou).map(p => {
                        const active = person?.name === p.name;
                        return (
                          <button key={p.name} onClick={() => setPerson(p)}
                            className="w-full px-3 py-2 flex items-center gap-2 border-b transition-colors text-left"
                            style={{ borderColor: LINE, background: active ? RED_SOFT : '#fff' }}>
                            <div className="w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-bold text-white"
                              style={{ background: `linear-gradient(135deg, ${RED}, ${RED_DARK})` }}>
                              {p.name.split(' ').map(n => n[0]).join('').slice(0,2)}
                            </div>
                            <div className="flex-1">
                              <div className="text-xs font-bold" style={{ color: INK }}>{p.name}</div>
                              <div className="text-[10px]" style={{ color: GRAY }}>{p.station}</div>
                            </div>
                            {active && <Check size={14} style={{ color: RED }} />}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] font-bold tracking-wider mb-2" style={{ color: GRAY }}>▸ STEP 03 · WHY</div>
                    <textarea value={note} onChange={e => setNote(e.target.value)}
                      placeholder="Be specific."
                      className="w-full bg-white border p-2 text-xs focus:outline-none focus:border-red-500 resize-none"
                      style={{ borderColor: LINE, color: INK }}
                      rows={2} />
                  </div>
                </div>
                <div>
                  <div className="text-[10px] font-bold tracking-wider mb-2" style={{ color: GRAY }}>▸ PREVIEW</div>
                  <CardPreview value={val} person={person} note={note} from={user.name} />
                </div>
              </div>
              <div className="px-6 py-4 border-t flex justify-end gap-2" style={{ borderColor: LINE }}>
                <button onClick={() => setSendOpen(false)} className="px-5 py-2.5 border text-xs font-bold tracking-wider" style={{ borderColor: LINE, color: INK }}>
                  CANCEL
                </button>
                <button onClick={send} disabled={!val || !person}
                  className="px-5 py-2.5 text-xs font-bold tracking-wider text-white disabled:opacity-30 flex items-center gap-2"
                  style={{ background: RED }}>
                  <Send size={12} /> SEND CARD
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {toast && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-6 right-6 z-50 bg-white border-2 px-5 py-4 max-w-sm shadow-xl"
            style={{ borderColor: RED }}>
            <Pill color={RED} filled>Card Sent</Pill>
            <div className="text-sm mt-2" style={{ color: INK }}>
              {toast.name} just got a {VALUES.find(v => v.id === toast.value)?.short} card from you.
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};


const CardPreview = ({ value, person, note, from }) => {
  const v = VALUES.find(x => x.id === value);
  if (!v || !person) {
    return (
      <div className="aspect-[3/4] border-2 border-dashed flex flex-col items-center justify-center text-center p-8"
        style={{ borderColor: LINE, color: GRAY, background: BG }}>
        <Sparkles size={28} className="mb-3" />
        <div className="text-xs font-bold tracking-wider">SELECT VALUE & PERSON</div>
        <div className="text-[10px] font-bold tracking-wider mt-1">TO PREVIEW</div>
      </div>
    );
  }
  const Icon = v.icon;
  return (
    <motion.div initial={{ rotateY: -15, opacity: 0 }} animate={{ rotateY: 0, opacity: 1 }}
      key={`${value}-${person.name}`}
      className="relative aspect-[3/4] p-6 text-white overflow-hidden"
      style={{ background: `linear-gradient(135deg, ${RED} 0%, ${RED_DARK} 100%)` }}>
      <div className="absolute -top-20 -right-20 w-48 h-48 rounded-full opacity-20" style={{ background: '#fff' }} />
      <div className="relative h-full flex flex-col">
        <div className="flex items-start justify-between">
          <div>
            <div className="text-[10px] font-bold tracking-[0.3em] opacity-80">SAL · VALUE CARD</div>
            <div className="text-sm font-bold tracking-wider mt-1">{v.short.toUpperCase()}</div>
          </div>
          <Icon size={28} />
        </div>
        <div className="flex-1 flex items-center justify-center">
          <Icon size={80} className="opacity-30" />
        </div>
        <div className="border-t border-white/20 pt-4">
          <div className="text-[10px] font-bold tracking-wider opacity-70">TO</div>
          <div className="text-xl font-bold">{person.name}</div>
          {note && <div className="text-xs opacity-90 italic mt-2 line-clamp-3">"{note}"</div>}
          <div className="text-[10px] font-bold tracking-wider opacity-70 mt-3">FROM · {from.toUpperCase()}</div>
        </div>
      </div>
    </motion.div>
  );
};

// =============================================================
// PERFORMANCE BOARD
// =============================================================

const Leaderboard = () => {
  const [filter, setFilter] = useState('ALL');
  const filtered = filter === 'ALL' ? PEOPLE : PEOPLE.filter(p => p.station === filter);
  const sorted = [...filtered].sort((a, b) => b.tokens - a.tokens);

  return (
    <div className="space-y-8">
      <SectionHead
        kicker="Performance Board"
        title="Track ranking, teams, and culture."
        subtitle="See where you stand across SAL. Filter by station to compare your team."
        action={
          <div className="flex gap-1">
            {['ALL', ...STATIONS].map(s => (
              <button key={s} onClick={() => setFilter(s)}
                className="px-3 py-1.5 text-[11px] font-bold tracking-wider border transition-colors"
                style={{
                  borderColor: filter === s ? RED : LINE,
                  background: filter === s ? RED : '#fff',
                  color: filter === s ? '#fff' : INK,
                }}>
                {s}
              </button>
            ))}
          </div>
        }
      />

      {/* Podium */}
      <div className="grid grid-cols-3 gap-4">
        {[sorted[1], sorted[0], sorted[2]].filter(Boolean).map((u, i) => {
          const positions = [{ rank: 2, h: 'h-28' }, { rank: 1, h: 'h-40' }, { rank: 3, h: 'h-20' }];
          const p = positions[i];
          return (
            <div key={u.name} className="flex flex-col items-center justify-end">
              <div className="text-center mb-3">
                <div className="w-14 h-14 mx-auto rounded-full flex items-center justify-center text-white font-bold text-sm mb-2"
                  style={{ background: `linear-gradient(135deg, ${RED}, ${RED_DARK})` }}>
                  {u.name.split(' ').map(n => n[0]).join('').slice(0,2)}
                </div>
                <div className="text-sm font-bold" style={{ color: INK }}>{u.name}</div>
                <div className="text-[10px] font-bold tracking-wider" style={{ color: GRAY }}>{u.station}</div>
              </div>
              <div className={`relative ${p.h} w-full flex items-start justify-center pt-3`}
                style={{ background: p.rank === 1 ? RED : RED_SOFT, color: p.rank === 1 ? '#fff' : RED }}>
                {p.rank === 1 && <Crown size={20} className="absolute -top-3 text-white" style={{ filter: `drop-shadow(0 2px 4px ${RED_DARK})` }} />}
                <div className="text-center">
                  <div className="text-3xl font-bold">#{p.rank}</div>
                  <div className="text-xs font-bold">{u.tokens.toLocaleString()} pts</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <Card className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="text-[10px] font-bold tracking-wider border-b" style={{ borderColor: LINE, color: GRAY }}>
              <th className="text-left p-3 pl-6">RANK</th>
              <th className="text-left p-3">EMPLOYEE</th>
              <th className="text-left p-3">ROLE</th>
              <th className="text-left p-3">STATION</th>
              <th className="text-left p-3">CARDS</th>
              <th className="text-left p-3">STREAK</th>
              <th className="text-right p-3 pr-6">POINTS</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((u, i) => {
              const total = Object.values(u.cards).reduce((a,b) => a+b, 0);
              return (
                <tr key={u.name} className="border-b transition-colors hover:bg-gray-50"
                  style={{ borderColor: LINE, background: u.isYou ? RED_SOFT : '#fff' }}>
                  <td className="p-3 pl-6 font-bold tabular-nums" style={{ color: i < 3 ? RED : INK }}>#{i+1}</td>
                  <td className="p-3">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-bold text-white"
                        style={{ background: `linear-gradient(135deg, ${RED}, ${RED_DARK})` }}>
                        {u.name.split(' ').map(n => n[0]).join('').slice(0,2)}
                      </div>
                      <span className="text-sm font-bold" style={{ color: u.isYou ? RED : INK }}>{u.name}</span>
                      {u.isYou && <Pill color={RED} filled>You</Pill>}
                    </div>
                  </td>
                  <td className="p-3 text-xs" style={{ color: GRAY }}>{u.role}</td>
                  <td className="p-3 text-xs font-bold" style={{ color: GRAY }}>{u.station}</td>
                  <td className="p-3">
                    <div className="flex items-center gap-1">
                      {VALUES.map(v => u.cards[v.id] > 0 && (
                        <div key={v.id} className="px-1.5 py-0.5 text-[10px] font-bold" title={`${v.short} ×${u.cards[v.id]}`}
                          style={{ background: RED_SOFT, color: RED }}>
                          {u.cards[v.id]}
                        </div>
                      ))}
                      <span className="text-[10px] font-bold ml-1" style={{ color: GRAY }}>{total}</span>
                    </div>
                  </td>
                  <td className="p-3 text-xs font-bold" style={{ color: RED }}>{u.streak}d</td>
                  <td className="p-3 pr-6 text-right font-bold tabular-nums" style={{ color: INK }}>{u.tokens.toLocaleString()}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </Card>
    </div>
  );
};

// =============================================================
// MY PROFILE — badges, tenure, recognitions
// =============================================================

const Profile = ({ user, setView }) => {
  if (!user) return <div className="p-10 text-center" style={{ color: GRAY }}>Loading profile...</div>;

  const cards = user.cards || {};
  const totalCards = Object.values(cards).reduce((a, b) => (a || 0) + (b || 0), 0);

  const badges = [
    { name: '2 Years at SAL',     desc: 'Two-year service milestone.',          icon: Calendar,      earned: true,  date: 'Mar 2026' },
    { name: 'Five-Card Squad',    desc: 'Received 5 recognition cards.',        icon: Medal,         earned: totalCards >= 5, date: 'Apr 2026' },
    { name: 'Founding Story',     desc: 'Completed Module 01: Welcome to SAL.', icon: GraduationCap, earned: true,  date: 'Apr 2026' },
    { name: 'Top 5 Operator',     desc: 'Reached top 5 in Game Center.',         icon: Trophy,        earned: true,  date: 'Apr 2026' },
    { name: 'Week-Long Streak',   desc: 'Logged in 7 days in a row.',            icon: Flame,         earned: (user.streak || 0) >= 7, date: 'Apr 2026' },
    { name: 'Decade Deck',        desc: 'Received 10 recognition cards.',        icon: Medal,         earned: false, lock: `${Math.max(0, 10 - totalCards)} cards to go` },
    { name: 'Brand Champion',     desc: 'Completed all 6 mini courses.',         icon: GraduationCap, earned: false, lock: '4 courses left' },
    { name: 'Cargo Sort Pro',     desc: '100% in Cargo Sort.',                   icon: Target,        earned: false, lock: 'Try again' },
    { name: '5 Years at SAL',     desc: 'Half a decade of impact.',              icon: Calendar,      earned: false, lock: 'In 3 years' },
    { name: 'Generous Giver',     desc: 'Sent 10 cards to peers.',               icon: Send,          earned: false, lock: '7 cards to go' },
    { name: 'Network Optimizer',  desc: 'Optimal route in 2 hops.',              icon: Zap,           earned: false, lock: 'Try Route Optimizer' },
    { name: 'Globetrotter',       desc: 'Played at all 4 stations.',             icon: Globe,         earned: false, lock: '2 stations left' },
  ];
  const earned = badges.filter(b => b.earned);
  const locked = badges.filter(b => !b.earned);

  return (
    <div className="space-y-8">
      {/* Hero */}
      <div className="relative overflow-hidden p-8 md:p-10 text-white" style={{ background: `linear-gradient(135deg, ${INK} 0%, #2D2D33 100%)` }}>
        <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full opacity-15" style={{ background: RED }} />
        <div className="relative flex flex-col md:flex-row items-start gap-6">
          <div className="w-24 h-24 rounded-full flex items-center justify-center text-3xl font-bold shrink-0"
            style={{ background: `linear-gradient(135deg, ${RED}, ${RED_DARK})` }}>
            {user.initials || 'HS'}
          </div>
          <div className="flex-1">
            <Pill color="#fff">My Profile</Pill>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mt-2 mb-1">{user.name}</h1>
            <div className="text-base opacity-80 mb-5">{user.role || 'Operations Analyst'} · {user.station || 'RUH'} Station</div>
            <div className="grid grid-cols-3 gap-6 text-xs">
              <div>
                <div className="font-bold tracking-wider opacity-60">JOINED</div>
                <div className="text-base font-bold mt-1">{user.joined || 'Mar 2024'}</div>
              </div>
              <div>
                <div className="font-bold tracking-wider opacity-60">TENURE</div>
                <div className="text-base font-bold mt-1">{user.tenure || 2} years</div>
              </div>
              <div>
                <div className="font-bold tracking-wider opacity-60">DEPARTMENT</div>
                <div className="text-base font-bold mt-1">{user.department || 'Ground Handling'}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <Card className="p-5">
          <Sparkles size={18} style={{ color: RED }} className="mb-2" />
          <div className="text-3xl font-bold tabular-nums" style={{ color: INK }}>{(user.tokens || 0).toLocaleString()}</div>
          <div className="text-[10px] font-bold tracking-wider mt-1" style={{ color: GRAY }}>POINTS</div>
        </Card>
        <Card className="p-5">
          <Award size={18} style={{ color: RED }} className="mb-2" />
          <div className="text-3xl font-bold tabular-nums" style={{ color: INK }}>{earned.length}</div>
          <div className="text-[10px] font-bold tracking-wider mt-1" style={{ color: GRAY }}>BADGES</div>
        </Card>
        <Card className="p-5">
          <Medal size={18} style={{ color: RED }} className="mb-2" />
          <div className="text-3xl font-bold tabular-nums" style={{ color: INK }}>{totalCards}</div>
          <div className="text-[10px] font-bold tracking-wider mt-1" style={{ color: GRAY }}>CARDS</div>
        </Card>
        <Card className="p-5">
          <Flame size={18} style={{ color: RED }} className="mb-2" />
          <div className="text-3xl font-bold tabular-nums" style={{ color: INK }}>{user.streak || 0}d</div>
          <div className="text-[10px] font-bold tracking-wider mt-1" style={{ color: GRAY }}>STREAK</div>
        </Card>
      </div>

      {/* Recognition deck */}
      <div>
        <SectionHead kicker="My Recognition Deck" title="Cards from peers." />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {VALUES.map(v => {
            const Icon = v.icon;
            const count = cards[v.id] || 0;
            return (
              <Card key={v.id} className="p-5">
                <div className="w-10 h-10 flex items-center justify-center mb-3 text-white" style={{ background: RED }}>
                  <Icon size={18} />
                </div>
                <Pill color={RED}>{v.short}</Pill>
                <div className="text-4xl font-bold tabular-nums mt-3" style={{ color: INK }}>{count}<span className="text-sm" style={{ color: GRAY }}> ×</span></div>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Earned badges */}
      <div>
        <SectionHead kicker="Earned Badges" title={`${earned.length} unlocked.`} />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {earned.map(b => {
            const Icon = b.icon;
            return (
              <Card key={b.name} className="p-4 flex items-start gap-3" style={{ borderColor: RED, borderWidth: 1.5 }}>
                <div className="w-11 h-11 flex items-center justify-center shrink-0 text-white" style={{ background: RED }}>
                  <Icon size={18} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-bold leading-tight" style={{ color: INK }}>{b.name}</div>
                  <div className="text-[11px] mt-0.5 leading-snug" style={{ color: GRAY }}>{b.desc}</div>
                  <div className="text-[10px] font-bold tracking-wider mt-1.5" style={{ color: RED }}>EARNED · {b.date.toUpperCase()}</div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Locked badges */}
      <div>
        <SectionHead kicker="In Progress" title="Next badges to unlock." />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {locked.map(b => {
            const Icon = b.icon;
            return (
              <Card key={b.name} className="p-4 flex items-start gap-3 opacity-70">
                <div className="w-11 h-11 flex items-center justify-center shrink-0" style={{ background: BG, color: GRAY }}>
                  <Icon size={18} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-bold leading-tight flex items-center gap-1" style={{ color: INK }}>
                    <Lock size={11} style={{ color: GRAY }} /> {b.name}
                  </div>
                  <div className="text-[11px] mt-0.5 leading-snug" style={{ color: GRAY }}>{b.desc}</div>
                  <div className="text-[10px] font-bold tracking-wider mt-1.5" style={{ color: GRAY }}>{b.lock?.toUpperCase()}</div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
};


// =============================================================
// ROOT
// =============================================================

export default function MySAL() {
  const [view, setView] = useState('home');
  const [activeChallenge, setActiveChallenge] = useState(null);
  const [user, setUser] = useState({
    name: 'Hamed Al-Saud',
    initials: 'HS',
    role: 'Operations Analyst',
    station: 'RUH',
    department: 'Ground Handling',
    joined: 'Mar 2024',
    tenure: 2,
    tokens: 3720,
    level: 11,
    streak: 7,
    cards: { excellence: 5, customer: 2, integrity: 3, transformation: 1 },
  });

  return (
    <div className="min-h-screen" style={{ background: BG, color: INK, fontFamily: '"Inter", system-ui, -apple-system, sans-serif' }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');
        body { background: ${BG}; }
        * { -webkit-font-smoothing: antialiased; }
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>

      <Header user={user} view={view} setView={setView} />

      <main className="max-w-7xl mx-auto px-6 py-10">
        <AnimatePresence mode="wait">
          <motion.div key={view}
            initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}>
            {view === 'home'        && <Home user={user} setView={setView} />}
            {view === 'missions'    && <Missions setView={setView} />}
            {view === 'course'      && <CoursePlayer setView={setView} /> }
            {view === 'navigate'    && <Navigate setView={setView} setActiveChallenge={setActiveChallenge} />}
            {view === 'games'       && <Games setView={setView} setActiveChallenge={setActiveChallenge} />}
            {view === 'recognition' && <Recognition user={user} />}
            {view === 'leaderboard' && <Leaderboard />}
            {view === 'profile'     && <Profile user={user} setView={setView} />}
            {view === 'game'        && <GameView challengeId={activeChallenge} user={user} setUser={setUser} setView={setView} />}
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="border-t mt-12 py-6 text-center" style={{ borderColor: LINE }}>
        <div className="text-[10px] font-bold tracking-[0.3em]" style={{ color: GRAY }}>
          MY SAL · v0.1 PROTOTYPE
        </div>
      </footer>
    </div>
  );
}
