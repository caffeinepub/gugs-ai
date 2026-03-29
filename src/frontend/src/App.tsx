import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Menu,
  Radio,
  Search,
  Star,
  TrendingUp,
  Trophy,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { IPLHistory } from "./components/IPLHistory";

// ============================================================
// Data
// ============================================================

const TEAMS = [
  {
    abbr: "MI",
    name: "Mumbai Indians",
    color: "#004BA0",
    textColor: "#FFFFFF",
    wins: 7,
    losses: 7,
    pts: 14,
    nrr: "+0.42",
    played: 14,
  },
  {
    abbr: "CSK",
    name: "Chennai Super Kings",
    color: "#F5A623",
    textColor: "#0A0A0A",
    wins: 7,
    losses: 7,
    pts: 14,
    nrr: "+0.28",
    played: 14,
  },
  {
    abbr: "KKR",
    name: "Kolkata Knight Riders",
    color: "#3A1F6E",
    textColor: "#F5D100",
    wins: 7,
    losses: 7,
    pts: 14,
    nrr: "+0.35",
    played: 14,
  },
  {
    abbr: "GT",
    name: "Gujarat Titans",
    color: "#1C1C3A",
    textColor: "#50C8F5",
    wins: 6,
    losses: 8,
    pts: 12,
    nrr: "+0.14",
    played: 14,
  },
  {
    abbr: "RR",
    name: "Rajasthan Royals",
    color: "#EA1A8A",
    textColor: "#FFFFFF",
    wins: 6,
    losses: 8,
    pts: 12,
    nrr: "+0.09",
    played: 14,
  },
  {
    abbr: "SRH",
    name: "Sunrisers Hyderabad",
    color: "#FF822A",
    textColor: "#0A0A0A",
    wins: 5,
    losses: 9,
    pts: 10,
    nrr: "-0.08",
    played: 14,
  },
  {
    abbr: "LSG",
    name: "Lucknow Super Giants",
    color: "#00A3A3",
    textColor: "#FFFFFF",
    wins: 5,
    losses: 9,
    pts: 10,
    nrr: "-0.12",
    played: 14,
  },
  {
    abbr: "DC",
    name: "Delhi Capitals",
    color: "#0078BC",
    textColor: "#FFFFFF",
    wins: 4,
    losses: 10,
    pts: 8,
    nrr: "-0.31",
    played: 14,
  },
  {
    abbr: "RCB",
    name: "Royal Challengers Bengaluru",
    color: "#CC0000",
    textColor: "#FFD700",
    wins: 4,
    losses: 10,
    pts: 8,
    nrr: "-0.44",
    played: 14,
  },
  {
    abbr: "PBKS",
    name: "Punjab Kings",
    color: "#AA0000",
    textColor: "#FFD700",
    wins: 3,
    losses: 11,
    pts: 6,
    nrr: "-0.61",
    played: 14,
  },
];

const MATCHES = [
  {
    id: 1,
    team1: "CSK",
    team2: "MI",
    score1: "182/4",
    score2: "158/9",
    overs1: "20",
    overs2: "20",
    result: "CSK won by 24 runs",
    venue: "Chepauk Stadium, Chennai",
    date: "May 5, 2024",
    status: "completed",
  },
  {
    id: 2,
    team1: "KKR",
    team2: "RCB",
    score1: "222/6",
    score2: "112 all out",
    overs1: "20",
    overs2: "14.3",
    result: "KKR won by 110 runs",
    venue: "Eden Gardens, Kolkata",
    date: "May 4, 2024",
    status: "completed",
  },
  {
    id: 3,
    team1: "GT",
    team2: "RR",
    score1: "168/5",
    score2: "171/3",
    overs1: "20",
    overs2: "19.2",
    result: "RR won by 7 wickets",
    venue: "Narendra Modi Stadium, Ahmedabad",
    date: "May 3, 2024",
    status: "completed",
  },
  {
    id: 4,
    team1: "SRH",
    team2: "DC",
    score1: "266/7",
    score2: "174/8",
    overs1: "20",
    overs2: "20",
    result: "SRH won by 92 runs",
    venue: "Rajiv Gandhi Intl. Stadium, Hyderabad",
    date: "May 2, 2024",
    status: "completed",
  },
  {
    id: 5,
    team1: "LSG",
    team2: "PBKS",
    score1: "199/4",
    score2: "177/9",
    overs1: "20",
    overs2: "20",
    result: "LSG won by 22 runs",
    venue: "BRSABV Ekana Cricket Stadium, Lucknow",
    date: "May 1, 2024",
    status: "completed",
  },
  {
    id: 6,
    team1: "MI",
    team2: "KKR",
    score1: "144/9",
    score2: "145/3",
    overs1: "20",
    overs2: "15.5",
    result: "KKR won by 7 wickets",
    venue: "Wankhede Stadium, Mumbai",
    date: "Apr 30, 2024",
    status: "completed",
  },
];

const LIVE_MATCH = {
  team1: {
    abbr: "CSK",
    name: "Chennai Super Kings",
    score: "182/4",
    overs: "20.0",
    color: "#F5A623",
    textColor: "#0A0A0A",
  },
  team2: {
    abbr: "MI",
    name: "Mumbai Indians",
    score: "112/5",
    overs: "14.3",
    color: "#004BA0",
    textColor: "#FFFFFF",
  },
  status: "LIVE",
  commentary: "MI need 71 runs off 33 balls",
  batsmen: [
    { name: "MS Dhoni", runs: 32, balls: 18, fours: 2, sixes: 3 },
    { name: "Hardik Pandya", runs: 24, balls: 15, fours: 1, sixes: 2 },
  ],
  bowler: { name: "Jasprit Bumrah", overs: "2.3", runs: 18, wickets: 2 },
  venue: "Chepauk Stadium, Chennai",
  match: "Match 47 · IPL 2024",
};

const SCHEDULE = [
  {
    match: 48,
    team1: "KKR",
    team2: "GT",
    date: "May 8, 2024",
    time: "7:30 PM IST",
    venue: "Eden Gardens, Kolkata",
  },
  {
    match: 49,
    team1: "RR",
    team2: "SRH",
    date: "May 9, 2024",
    time: "3:30 PM IST",
    venue: "Sawai Mansingh Stadium, Jaipur",
  },
  {
    match: 50,
    team1: "PBKS",
    team2: "DC",
    date: "May 9, 2024",
    time: "7:30 PM IST",
    venue: "Himachal Pradesh Cricket Association Stadium",
  },
  {
    match: 51,
    team1: "MI",
    team2: "LSG",
    date: "May 10, 2024",
    time: "7:30 PM IST",
    venue: "Wankhede Stadium, Mumbai",
  },
  {
    match: 52,
    team1: "CSK",
    team2: "RCB",
    date: "May 11, 2024",
    time: "3:30 PM IST",
    venue: "Chepauk Stadium, Chennai",
  },
  {
    match: 53,
    team1: "SRH",
    team2: "KKR",
    date: "May 12, 2024",
    time: "7:30 PM IST",
    venue: "Rajiv Gandhi Intl. Stadium, Hyderabad",
  },
];

const TOP_BATSMEN = [
  {
    rank: 1,
    name: "Shubman Gill",
    team: "GT",
    runs: 890,
    avg: 55.6,
    sr: 158.2,
    fifties: 6,
    hundreds: 1,
  },
  {
    rank: 2,
    name: "Virat Kohli",
    team: "RCB",
    runs: 741,
    avg: 52.9,
    sr: 154.4,
    fifties: 7,
    hundreds: 0,
  },
  {
    rank: 3,
    name: "Rohit Sharma",
    team: "MI",
    runs: 531,
    avg: 37.9,
    sr: 152.0,
    fifties: 3,
    hundreds: 0,
  },
  {
    rank: 4,
    name: "KL Rahul",
    team: "LSG",
    runs: 520,
    avg: 40.0,
    sr: 141.3,
    fifties: 4,
    hundreds: 0,
  },
  {
    rank: 5,
    name: "Ruturaj Gaikwad",
    team: "CSK",
    runs: 583,
    avg: 44.8,
    sr: 149.6,
    fifties: 5,
    hundreds: 0,
  },
  {
    rank: 6,
    name: "Travis Head",
    team: "SRH",
    runs: 567,
    avg: 47.25,
    sr: 191.2,
    fifties: 4,
    hundreds: 1,
  },
  {
    rank: 7,
    name: "Sai Sudharsan",
    team: "GT",
    runs: 527,
    avg: 43.9,
    sr: 147.5,
    fifties: 4,
    hundreds: 0,
  },
  {
    rank: 8,
    name: "Yashasvi Jaiswal",
    team: "RR",
    runs: 491,
    avg: 40.9,
    sr: 163.7,
    fifties: 3,
    hundreds: 0,
  },
  {
    rank: 9,
    name: "Quinton de Kock",
    team: "KKR",
    runs: 476,
    avg: 43.3,
    sr: 157.9,
    fifties: 3,
    hundreds: 0,
  },
  {
    rank: 10,
    name: "Abhishek Sharma",
    team: "SRH",
    runs: 463,
    avg: 38.6,
    sr: 204.4,
    fifties: 3,
    hundreds: 0,
  },
];

const TOP_BOWLERS = [
  {
    rank: 1,
    name: "Yuzvendra Chahal",
    team: "RR",
    wickets: 21,
    avg: 20.5,
    econ: 8.2,
    bbm: "4/22",
  },
  {
    rank: 2,
    name: "Harshal Patel",
    team: "RCB",
    wickets: 18,
    avg: 22.1,
    econ: 9.1,
    bbm: "3/18",
  },
  {
    rank: 3,
    name: "Rashid Khan",
    team: "GT",
    wickets: 17,
    avg: 24.3,
    econ: 7.9,
    bbm: "3/23",
  },
  {
    rank: 4,
    name: "Jasprit Bumrah",
    team: "MI",
    wickets: 15,
    avg: 19.8,
    econ: 6.7,
    bbm: "3/15",
  },
  {
    rank: 5,
    name: "Mohammed Shami",
    team: "GT",
    wickets: 14,
    avg: 26.4,
    econ: 8.5,
    bbm: "3/27",
  },
  {
    rank: 6,
    name: "T Natarajan",
    team: "SRH",
    wickets: 13,
    avg: 28.1,
    econ: 9.4,
    bbm: "3/30",
  },
  {
    rank: 7,
    name: "Kuldeep Yadav",
    team: "DC",
    wickets: 12,
    avg: 25.7,
    econ: 8.8,
    bbm: "4/35",
  },
  {
    rank: 8,
    name: "Mitchell Starc",
    team: "KKR",
    wickets: 11,
    avg: 29.3,
    econ: 9.0,
    bbm: "3/22",
  },
  {
    rank: 9,
    name: "Piyush Chawla",
    team: "CSK",
    wickets: 10,
    avg: 31.4,
    econ: 7.6,
    bbm: "2/18",
  },
  {
    rank: 10,
    name: "Arshdeep Singh",
    team: "PBKS",
    wickets: 9,
    avg: 33.2,
    econ: 9.8,
    bbm: "3/28",
  },
];

const TICKER_ITEMS = [
  "CSK 182/4 (20) vs MI 112/5 (14.3) ● LIVE",
  "KKR beat RCB by 110 runs | Starc 3/22",
  "Shubman Gill leads batting charts with 890 runs",
  "RR vs GT tomorrow at 3:30 PM IST | Sawai Mansingh Stadium",
  "Chahal takes 21st wicket of the season",
  "SRH 266/7 vs DC — highest team total of the season",
  "Kohli needs 59 more runs to become first player to 800 in a season",
  "Bumrah most economical pacer with 6.7 economy rate",
];

const NAV_LINKS = [
  "Home",
  "Scores",
  "Schedule",
  "Points Table",
  "Teams",
  "Players",
  "IPL History",
];

function getTeamColor(abbr: string) {
  const t = TEAMS.find((t) => t.abbr === abbr);
  return t ? t.color : "#333";
}

function getTeamTextColor(abbr: string) {
  const t = TEAMS.find((t) => t.abbr === abbr);
  return t ? t.textColor : "#FFF";
}

// ============================================================
// Sub-components
// ============================================================

function TeamBadge({
  abbr,
  size = "md",
}: { abbr: string; size?: "sm" | "md" | "lg" }) {
  const bg = getTeamColor(abbr);
  const fg = getTeamTextColor(abbr);
  const sizes = {
    sm: "w-8 h-8 text-xs",
    md: "w-12 h-12 text-sm",
    lg: "w-16 h-16 text-base",
  };
  return (
    <div
      className={`${sizes[size]} rounded-full flex items-center justify-center font-display font-black shrink-0`}
      style={{ backgroundColor: bg, color: fg }}
    >
      {abbr}
    </div>
  );
}

function LiveBadge() {
  return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-bold uppercase tracking-widest bg-ipl-live-red text-white">
      <span className="w-1.5 h-1.5 rounded-full bg-white live-pulse" />
      LIVE
    </span>
  );
}

// ============================================================
// Header
// ============================================================

function Header({
  activeSection,
  onNav,
}: { activeSection: string; onNav: (s: string) => void }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header
      className="sticky top-0 z-50 w-full"
      style={{
        background: "oklch(0.13 0.03 260 / 0.97)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid oklch(0.28 0.04 255)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
        {/* Logo */}
        <div
          className="flex items-center gap-3 shrink-0"
          data-ocid="header.link"
        >
          <img
            src="/assets/generated/ipl-logo-transparent.dim_200x200.png"
            alt="IPL Hub"
            className="w-10 h-10 object-contain"
          />
          <div>
            <div className="font-display font-black text-xl leading-none text-white">
              IPL HUB
            </div>
            <div className="text-xs text-ipl-cool-gray tracking-widest uppercase">
              Cricket 2024
            </div>
          </div>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <button
              type="button"
              key={link}
              data-ocid={`nav.${link.toLowerCase().replace(/\s+/g, "_")}.link`}
              onClick={() => onNav(link)}
              className={`px-3 py-1.5 rounded text-sm font-semibold transition-colors ${
                activeSection === link
                  ? "text-ipl-orange bg-ipl-orange/10"
                  : "text-ipl-cool-gray hover:text-white hover:bg-white/5"
              }`}
            >
              {link}
            </button>
          ))}
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold text-white bg-ipl-live-red/90">
            <Radio size={10} className="live-pulse" />
            LIVE NOW
          </div>
          <button
            type="button"
            data-ocid="header.search_input"
            className="p-2 rounded-full text-ipl-cool-gray hover:text-white hover:bg-white/10 transition-colors"
          >
            <Search size={18} />
          </button>
          <button
            type="button"
            className="md:hidden p-2 rounded-full text-ipl-cool-gray hover:text-white hover:bg-white/10 transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            data-ocid="nav.toggle"
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden"
            style={{
              background: "oklch(0.13 0.03 260)",
              borderTop: "1px solid oklch(0.28 0.04 255)",
            }}
          >
            <div className="px-4 py-3 flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <button
                  type="button"
                  key={link}
                  onClick={() => {
                    onNav(link);
                    setMenuOpen(false);
                  }}
                  className="text-left px-3 py-2 rounded text-sm font-semibold text-ipl-cool-gray hover:text-white hover:bg-white/5 transition-colors"
                >
                  {link}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

// ============================================================
// Hero Section
// ============================================================

function HeroSection() {
  const [slide, setSlide] = useState(0);
  const SLIDE_COUNT = 3;
  const slides = [0, 1, 2];

  useEffect(() => {
    const t = setInterval(() => setSlide((s) => (s + 1) % SLIDE_COUNT), 6000);
    return () => clearInterval(t);
  }, []);

  return (
    <section
      id="home"
      className="relative overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, oklch(0.11 0.04 265) 0%, oklch(0.14 0.04 255) 60%, oklch(0.12 0.025 250) 100%)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 py-8 lg:py-14">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          {/* Left: Live match info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-5"
          >
            <div className="flex items-center gap-3">
              <LiveBadge />
              <span className="text-ipl-cool-gray text-sm">
                {LIVE_MATCH.match}
              </span>
            </div>
            <h1 className="font-display font-black text-3xl lg:text-5xl text-white leading-tight uppercase tracking-tight">
              IPL 2024
              <br />
              <span className="text-ipl-orange">LIVE MATCH</span>
            </h1>

            {/* Score block */}
            <div className="card-dark rounded-xl p-5 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <TeamBadge abbr={LIVE_MATCH.team1.abbr} size="lg" />
                  <div>
                    <div className="font-display font-black text-white text-xl">
                      {LIVE_MATCH.team1.abbr}
                    </div>
                    <div className="text-ipl-cool-gray text-xs">
                      {LIVE_MATCH.team1.name}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-display font-black text-2xl text-white">
                    {LIVE_MATCH.team1.score}
                  </div>
                  <div className="text-ipl-cool-gray text-xs">
                    ({LIVE_MATCH.team1.overs} ov)
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 py-1">
                <div className="flex-1 h-px bg-border" />
                <span className="text-ipl-orange font-black text-sm">VS</span>
                <div className="flex-1 h-px bg-border" />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <TeamBadge abbr={LIVE_MATCH.team2.abbr} size="lg" />
                  <div>
                    <div className="font-display font-black text-white text-xl">
                      {LIVE_MATCH.team2.abbr}
                    </div>
                    <div className="text-ipl-cool-gray text-xs">
                      {LIVE_MATCH.team2.name}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-display font-black text-2xl text-ipl-orange">
                    {LIVE_MATCH.team2.score}
                  </div>
                  <div className="text-ipl-cool-gray text-xs">
                    ({LIVE_MATCH.team2.overs} ov) ●
                  </div>
                </div>
              </div>

              <div className="bg-ipl-orange/10 border border-ipl-orange/20 rounded-lg p-3">
                <p className="text-ipl-orange font-semibold text-sm">
                  {LIVE_MATCH.commentary}
                </p>
              </div>

              {/* Batsmen */}
              <div className="grid grid-cols-2 gap-3">
                {LIVE_MATCH.batsmen.map((b) => (
                  <div key={b.name} className="bg-card rounded-lg p-3">
                    <div className="text-white font-semibold text-sm">
                      {b.name}
                    </div>
                    <div className="font-display font-black text-ipl-orange text-lg">
                      {b.runs}*
                    </div>
                    <div className="text-ipl-cool-gray text-xs">
                      {b.balls}b · {b.fours}×4 · {b.sixes}×6
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between text-sm">
                <div className="text-ipl-cool-gray">
                  <span className="font-semibold text-white">
                    {LIVE_MATCH.bowler.name}
                  </span>{" "}
                  · {LIVE_MATCH.bowler.overs} ov · {LIVE_MATCH.bowler.runs} runs
                  ·{" "}
                  <span className="text-ipl-orange">
                    {LIVE_MATCH.bowler.wickets}wkts
                  </span>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <Button
                data-ocid="hero.primary_button"
                className="bg-ipl-orange hover:bg-ipl-orange-bright text-white font-bold px-6 uppercase tracking-wider orange-glow"
              >
                Watch Live
              </Button>
              <Button
                data-ocid="hero.secondary_button"
                variant="outline"
                className="border-ipl-orange/40 text-ipl-orange hover:bg-ipl-orange/10 font-bold uppercase tracking-wider"
              >
                Match Center
              </Button>
            </div>
          </motion.div>

          {/* Right: action photo */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="relative hidden lg:block"
          >
            <div
              className="relative rounded-2xl overflow-hidden"
              style={{ boxShadow: "0 0 60px oklch(0.67 0.18 42 / 0.2)" }}
            >
              <img
                src="/assets/generated/ipl-hero.dim_1200x600.jpg"
                alt="IPL 2024 Action"
                className="w-full h-[420px] object-cover"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to right, oklch(0.11 0.04 265 / 0.7) 0%, transparent 60%)",
                }}
              />
              <div className="absolute top-4 right-4">
                <div className="card-dark rounded-lg px-3 py-2 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-ipl-live-red live-pulse" />
                  <span className="text-white font-bold text-sm">
                    LIVE BROADCAST
                  </span>
                </div>
              </div>
              <div className="absolute bottom-4 left-4 right-4">
                <div className="card-dark rounded-lg px-4 py-3">
                  <div className="text-ipl-cool-gray text-xs mb-1">
                    {LIVE_MATCH.venue}
                  </div>
                  <div className="text-white font-semibold text-sm">
                    IPL 2024 · Qualifier Race Intensifies
                  </div>
                </div>
              </div>
            </div>

            {/* Slide dots */}
            <div className="flex justify-center gap-2 mt-4">
              {slides.map((i) => (
                <button
                  type="button"
                  key={i}
                  onClick={() => setSlide(i)}
                  className={`h-1.5 rounded-full transition-all ${
                    slide === i ? "w-8 bg-ipl-orange" : "w-2 bg-white/20"
                  }`}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Decorative */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute -top-40 -right-40 w-96 h-96 rounded-full opacity-5"
          style={{
            background: "radial-gradient(circle, #F06A1A, transparent)",
          }}
        />
        <div
          className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full opacity-5"
          style={{
            background: "radial-gradient(circle, #004BA0, transparent)",
          }}
        />
      </div>
    </section>
  );
}

// ============================================================
// Ticker
// ============================================================

function Ticker() {
  const items = [...TICKER_ITEMS, ...TICKER_ITEMS];
  return (
    <div
      className="w-full overflow-hidden py-2.5"
      style={{
        background: "oklch(0.15 0.04 260)",
        borderBottom: "1px solid oklch(0.28 0.04 255)",
      }}
    >
      <div className="flex items-center gap-0">
        <div className="shrink-0 px-4 py-0.5 text-xs font-black uppercase tracking-widest bg-ipl-orange text-white mr-4">
          UPDATES
        </div>
        <div className="overflow-hidden flex-1">
          <div className="flex gap-8 ticker-scroll whitespace-nowrap">
            {items.map((item) => (
              <span key={item} className="text-sm text-ipl-cool-gray">
                <span className="text-ipl-orange mr-2">●</span>
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// Match Cards
// ============================================================

function MatchCard({ match }: { match: (typeof MATCHES)[0] }) {
  return (
    <div
      className="card-dark rounded-xl p-4 space-y-3 hover:border-ipl-orange/30 transition-colors"
      data-ocid={`matches.item.${match.id}`}
    >
      <div className="flex items-center justify-between">
        <span className="text-xs text-ipl-cool-gray">{match.date}</span>
        <Badge variant="secondary" className="text-xs">
          {match.status === "completed" ? "Full Time" : "Upcoming"}
        </Badge>
      </div>

      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <TeamBadge abbr={match.team1} size="sm" />
          <div>
            <div className="font-display font-black text-white">
              {match.team1}
            </div>
            <div className="font-semibold text-sm text-ipl-cool-gray">
              {match.score1} ({match.overs1})
            </div>
          </div>
        </div>
        <span className="text-ipl-orange font-black text-xs">VS</span>
        <div className="flex items-center gap-2 text-right">
          <div>
            <div className="font-display font-black text-white">
              {match.team2}
            </div>
            <div className="font-semibold text-sm text-ipl-cool-gray">
              {match.score2} ({match.overs2})
            </div>
          </div>
          <TeamBadge abbr={match.team2} size="sm" />
        </div>
      </div>

      <div className="border-t border-border pt-2 space-y-1">
        <p className="text-ipl-orange text-xs font-semibold">{match.result}</p>
        <p className="text-ipl-cool-gray text-xs">{match.venue}</p>
      </div>

      <Button
        data-ocid={`matches.${match.id}.button`}
        size="sm"
        variant="outline"
        className="w-full border-ipl-orange/30 text-ipl-orange hover:bg-ipl-orange/10 text-xs font-bold uppercase tracking-wider"
      >
        Match Center <ExternalLink size={10} className="ml-1" />
      </Button>
    </div>
  );
}

// ============================================================
// Points Table
// ============================================================

function PointsTable() {
  return (
    <div id="points-table" className="card-dark rounded-xl overflow-hidden">
      <div className="px-5 py-4 flex items-center justify-between border-b border-border">
        <h2 className="font-display font-black text-white text-lg uppercase tracking-wide flex items-center gap-2">
          <Trophy size={18} className="text-ipl-orange" /> Points Table
        </h2>
        <span className="text-ipl-cool-gray text-xs">IPL 2024</span>
      </div>
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="border-border hover:bg-transparent">
              <TableHead className="text-ipl-cool-gray text-xs w-8">
                #
              </TableHead>
              <TableHead className="text-ipl-cool-gray text-xs">Team</TableHead>
              <TableHead className="text-ipl-cool-gray text-xs text-center">
                P
              </TableHead>
              <TableHead className="text-ipl-cool-gray text-xs text-center">
                W
              </TableHead>
              <TableHead className="text-ipl-cool-gray text-xs text-center">
                L
              </TableHead>
              <TableHead className="text-ipl-cool-gray text-xs text-center">
                NRR
              </TableHead>
              <TableHead className="text-ipl-cool-gray text-xs text-center font-black text-ipl-orange">
                Pts
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {TEAMS.map((team, i) => (
              <TableRow
                key={team.abbr}
                data-ocid={`points_table.item.${i + 1}`}
                className={`border-border transition-colors ${
                  i < 4
                    ? "bg-ipl-orange/5 hover:bg-ipl-orange/10"
                    : "hover:bg-white/3"
                }`}
              >
                <TableCell
                  className={`font-black text-sm ${i < 4 ? "text-ipl-orange" : "text-ipl-cool-gray"}`}
                >
                  {i + 1}
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <TeamBadge abbr={team.abbr} size="sm" />
                    <div>
                      <div className="font-bold text-white text-sm">
                        {team.abbr}
                      </div>
                      <div className="text-ipl-cool-gray text-xs hidden sm:block truncate max-w-[120px]">
                        {team.name}
                      </div>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="text-center text-ipl-cool-gray text-sm">
                  {team.played}
                </TableCell>
                <TableCell className="text-center text-white font-semibold text-sm">
                  {team.wins}
                </TableCell>
                <TableCell className="text-center text-ipl-cool-gray text-sm">
                  {team.losses}
                </TableCell>
                <TableCell
                  className={`text-center text-sm font-semibold ${Number.parseFloat(team.nrr) > 0 ? "text-green-400" : "text-red-400"}`}
                >
                  {team.nrr}
                </TableCell>
                <TableCell className="text-center font-black text-ipl-orange text-base">
                  {team.pts}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      <div className="px-5 py-3 border-t border-border">
        <p className="text-ipl-cool-gray text-xs">
          Top 4 teams qualify for playoffs
        </p>
      </div>
    </div>
  );
}

// ============================================================
// Team Grid
// ============================================================

function TeamGrid() {
  return (
    <section id="teams">
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-display font-black text-2xl text-white uppercase tracking-wide">
          All IPL Teams
        </h2>
        <span className="text-ipl-cool-gray text-sm">2024 Season</span>
      </div>
      <div
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4"
        data-ocid="teams.list"
      >
        {TEAMS.map((team, i) => (
          <motion.div
            key={team.abbr}
            data-ocid={`teams.item.${i + 1}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            whileHover={{ scale: 1.04 }}
            className="relative rounded-xl overflow-hidden cursor-pointer group"
            style={{
              background: `linear-gradient(135deg, ${team.color}dd, ${team.color}88)`,
              border: `1px solid ${team.color}44`,
            }}
          >
            <div className="p-4 text-center space-y-2">
              <div
                className="w-14 h-14 mx-auto rounded-full flex items-center justify-center font-display font-black text-base"
                style={{
                  backgroundColor: `${team.color}33`,
                  color: team.textColor,
                  border: `2px solid ${team.color}66`,
                }}
              >
                {team.abbr}
              </div>
              <div
                className="font-bold text-sm leading-tight"
                style={{ color: team.textColor }}
              >
                {team.abbr}
              </div>
              <div
                className="text-xs opacity-70 leading-tight"
                style={{ color: team.textColor }}
              >
                {team.name}
              </div>
              <div
                className="flex justify-center gap-3 text-xs font-bold"
                style={{ color: team.textColor }}
              >
                <span>{team.pts}pts</span>
                <span className="opacity-50">·</span>
                <span>{team.wins}W</span>
              </div>
            </div>
            <div className="absolute inset-0 bg-white/0 group-hover:bg-white/5 transition-colors" />
          </motion.div>
        ))}
      </div>
    </section>
  );
}

// ============================================================
// Top Players
// ============================================================

function TopPlayers() {
  const [tab, setTab] = useState<"batting" | "bowling">("batting");
  const data = tab === "batting" ? TOP_BATSMEN : TOP_BOWLERS;

  return (
    <section id="players">
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-display font-black text-2xl text-white uppercase tracking-wide flex items-center gap-2">
          <Star size={20} className="text-ipl-orange" /> Top Player Stats
        </h2>
      </div>

      {/* Orange Cap / Purple Cap */}
      <div className="grid sm:grid-cols-2 gap-4 mb-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="card-dark rounded-xl p-5 flex items-center gap-4"
          style={{ border: "1px solid oklch(0.72 0.17 55 / 0.4)" }}
          data-ocid="players.orange_cap.card"
        >
          <img
            src="/assets/generated/player-kohli.dim_120x120.jpg"
            alt="Virat Kohli"
            className="w-20 h-20 rounded-xl object-cover shrink-0"
            style={{ border: "2px solid #F7931A" }}
          />
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-lg">🧡</span>
              <span
                className="font-bold text-sm uppercase tracking-widest"
                style={{ color: "#F7931A" }}
              >
                Orange Cap
              </span>
            </div>
            <div className="font-display font-black text-xl text-white">
              Virat Kohli
            </div>
            <div className="text-ipl-cool-gray text-sm">
              Royal Challengers Bengaluru
            </div>
            <div
              className="font-display font-black text-2xl"
              style={{ color: "#F7931A" }}
            >
              741 runs
            </div>
            <div className="text-ipl-cool-gray text-xs">
              Avg 52.9 · SR 154.4 · 7 fifties
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="card-dark rounded-xl p-5 flex items-center gap-4"
          style={{ border: "1px solid oklch(0.52 0.23 285 / 0.4)" }}
          data-ocid="players.purple_cap.card"
        >
          <img
            src="/assets/generated/player-chahal.dim_120x120.jpg"
            alt="Yuzvendra Chahal"
            className="w-20 h-20 rounded-xl object-cover shrink-0"
            style={{ border: "2px solid #7A3FF2" }}
          />
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-lg">💜</span>
              <span
                className="font-bold text-sm uppercase tracking-widest"
                style={{ color: "#7A3FF2" }}
              >
                Purple Cap
              </span>
            </div>
            <div className="font-display font-black text-xl text-white">
              Yuzvendra Chahal
            </div>
            <div className="text-ipl-cool-gray text-sm">Rajasthan Royals</div>
            <div
              className="font-display font-black text-2xl"
              style={{ color: "#7A3FF2" }}
            >
              21 wickets
            </div>
            <div className="text-ipl-cool-gray text-xs">
              Avg 20.5 · Econ 8.2 · Best 4/22
            </div>
          </div>
        </motion.div>
      </div>

      {/* Tab toggle */}
      <div className="flex gap-2 mb-4">
        <button
          type="button"
          data-ocid="players.batting.tab"
          onClick={() => setTab("batting")}
          className={`px-5 py-2 rounded-lg font-bold text-sm uppercase tracking-wider transition-colors ${
            tab === "batting"
              ? "bg-ipl-orange text-white"
              : "bg-card text-ipl-cool-gray hover:text-white hover:bg-white/10 border border-border"
          }`}
        >
          🏏 Top Batsmen
        </button>
        <button
          type="button"
          data-ocid="players.bowling.tab"
          onClick={() => setTab("bowling")}
          className={`px-5 py-2 rounded-lg font-bold text-sm uppercase tracking-wider transition-colors ${
            tab === "bowling"
              ? "bg-ipl-purple text-white"
              : "bg-card text-ipl-cool-gray hover:text-white hover:bg-white/10 border border-border"
          }`}
        >
          🎳 Top Bowlers
        </button>
      </div>

      {/* Stats table */}
      <div className="card-dark rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="border-border hover:bg-transparent">
                <TableHead className="text-ipl-cool-gray text-xs w-8">
                  #
                </TableHead>
                <TableHead className="text-ipl-cool-gray text-xs">
                  Player
                </TableHead>
                <TableHead className="text-ipl-cool-gray text-xs text-center">
                  Team
                </TableHead>
                {tab === "batting" ? (
                  <>
                    <TableHead className="text-ipl-cool-gray text-xs text-center">
                      Runs
                    </TableHead>
                    <TableHead className="text-ipl-cool-gray text-xs text-center">
                      Avg
                    </TableHead>
                    <TableHead className="text-ipl-cool-gray text-xs text-center">
                      SR
                    </TableHead>
                    <TableHead className="text-ipl-cool-gray text-xs text-center">
                      50s
                    </TableHead>
                  </>
                ) : (
                  <>
                    <TableHead className="text-ipl-cool-gray text-xs text-center">
                      Wkts
                    </TableHead>
                    <TableHead className="text-ipl-cool-gray text-xs text-center">
                      Avg
                    </TableHead>
                    <TableHead className="text-ipl-cool-gray text-xs text-center">
                      Econ
                    </TableHead>
                    <TableHead className="text-ipl-cool-gray text-xs text-center">
                      BBM
                    </TableHead>
                  </>
                )}
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.map((player) => (
                <TableRow
                  key={player.name}
                  data-ocid={`players.stats.item.${player.rank}`}
                  className="border-border hover:bg-white/3 transition-colors"
                >
                  <TableCell
                    className={`font-black text-sm ${player.rank <= 3 ? "text-ipl-orange" : "text-ipl-cool-gray"}`}
                  >
                    {player.rank}
                  </TableCell>
                  <TableCell>
                    <div className="font-semibold text-white text-sm">
                      {player.name}
                    </div>
                  </TableCell>
                  <TableCell className="text-center">
                    <TeamBadge abbr={player.team} size="sm" />
                  </TableCell>
                  {tab === "batting" ? (
                    <>
                      <TableCell className="text-center font-black text-ipl-orange text-sm">
                        {(player as (typeof TOP_BATSMEN)[0]).runs}
                      </TableCell>
                      <TableCell className="text-center text-white text-sm">
                        {(player as (typeof TOP_BATSMEN)[0]).avg}
                      </TableCell>
                      <TableCell className="text-center text-ipl-cool-gray text-sm">
                        {(player as (typeof TOP_BATSMEN)[0]).sr}
                      </TableCell>
                      <TableCell className="text-center text-white text-sm">
                        {(player as (typeof TOP_BATSMEN)[0]).fifties}
                      </TableCell>
                    </>
                  ) : (
                    <>
                      <TableCell className="text-center font-black text-ipl-purple text-sm">
                        {(player as (typeof TOP_BOWLERS)[0]).wickets}
                      </TableCell>
                      <TableCell className="text-center text-white text-sm">
                        {(player as (typeof TOP_BOWLERS)[0]).avg}
                      </TableCell>
                      <TableCell className="text-center text-ipl-cool-gray text-sm">
                        {(player as (typeof TOP_BOWLERS)[0]).econ}
                      </TableCell>
                      <TableCell className="text-center text-white text-sm">
                        {(player as (typeof TOP_BOWLERS)[0]).bbm}
                      </TableCell>
                    </>
                  )}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </section>
  );
}

// ============================================================
// Schedule
// ============================================================

function Schedule() {
  return (
    <section id="schedule">
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-display font-black text-2xl text-white uppercase tracking-wide">
          Upcoming Matches
        </h2>
        <Button
          data-ocid="schedule.button"
          variant="outline"
          size="sm"
          className="border-ipl-orange/30 text-ipl-orange hover:bg-ipl-orange/10 font-bold uppercase tracking-wider text-xs"
        >
          Full Schedule
        </Button>
      </div>
      <div
        className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
        data-ocid="schedule.list"
      >
        {SCHEDULE.map((m, i) => (
          <motion.div
            key={m.match}
            data-ocid={`schedule.item.${i + 1}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.07 }}
            className="card-dark rounded-xl p-4 space-y-3 hover:border-ipl-orange/30 transition-colors"
          >
            <div className="flex items-center justify-between">
              <Badge
                variant="outline"
                className="text-xs border-ipl-orange/30 text-ipl-orange"
              >
                Match {m.match}
              </Badge>
              <span className="text-ipl-cool-gray text-xs">{m.date}</span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <div className="flex flex-col items-center gap-1">
                <TeamBadge abbr={m.team1} size="md" />
                <span className="font-display font-black text-white text-sm">
                  {m.team1}
                </span>
              </div>
              <div className="text-center">
                <div className="font-black text-ipl-orange text-lg">VS</div>
                <div className="text-ipl-cool-gray text-xs">{m.time}</div>
              </div>
              <div className="flex flex-col items-center gap-1">
                <TeamBadge abbr={m.team2} size="md" />
                <span className="font-display font-black text-white text-sm">
                  {m.team2}
                </span>
              </div>
            </div>
            <div className="border-t border-border pt-2">
              <p className="text-ipl-cool-gray text-xs text-center">
                {m.venue}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

// ============================================================
// Footer
// ============================================================

function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined"
      ? encodeURIComponent(window.location.hostname)
      : "";
  return (
    <footer
      className="mt-16"
      style={{
        background: "oklch(0.09 0.02 265)",
        borderTop: "1px solid oklch(0.22 0.04 255)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo & about */}
          <div className="space-y-3 lg:col-span-2">
            <div className="flex items-center gap-3">
              <img
                src="/assets/generated/ipl-logo-transparent.dim_200x200.png"
                alt="IPL Hub"
                className="w-10 h-10 object-contain"
              />
              <div>
                <div className="font-display font-black text-xl text-white">
                  IPL HUB
                </div>
                <div className="text-xs text-ipl-cool-gray uppercase tracking-widest">
                  Cricket 2024
                </div>
              </div>
            </div>
            <p className="text-ipl-cool-gray text-sm leading-relaxed max-w-sm">
              Your premier destination for IPL 2024 live scores, match results,
              points table, player statistics, and team news.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-display font-black text-white uppercase tracking-wide mb-4 text-sm">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="text-ipl-cool-gray hover:text-ipl-orange transition-colors text-sm"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Teams quick ref */}
          <div>
            <h4 className="font-display font-black text-white uppercase tracking-wide mb-4 text-sm">
              Teams 2024
            </h4>
            <div className="grid grid-cols-2 gap-1">
              {TEAMS.map((t) => (
                <div key={t.abbr} className="flex items-center gap-1.5">
                  <span
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{ backgroundColor: t.color }}
                  />
                  <span className="text-ipl-cool-gray text-xs">{t.abbr}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-ipl-cool-gray text-xs">
            © {year} IPL Cricket Hub. Fan-made information portal. Not
            affiliated with BCCI/IPL.
          </p>
          <p className="text-ipl-cool-gray text-xs">
            Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${hostname}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ipl-orange hover:underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

// ============================================================
// Main App
// ============================================================

export default function App() {
  const [activeSection, setActiveSection] = useState("Home");
  const sectionsRef = useRef<HTMLDivElement>(null);

  const scrollToSection = (section: string) => {
    setActiveSection(section);
    const idMap: Record<string, string> = {
      Home: "home",
      Scores: "scores",
      Schedule: "schedule",
      "Points Table": "points-table",
      Teams: "teams",
      Players: "players",
      "IPL History": "ipl-history",
    };
    const id = idMap[section];
    if (id) {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div
      className="min-h-screen"
      style={{
        background:
          "linear-gradient(180deg, oklch(0.10 0.025 265) 0%, oklch(0.13 0.025 255) 100%)",
      }}
    >
      <Header activeSection={activeSection} onNav={scrollToSection} />
      <HeroSection />
      <Ticker />

      {/* Main content */}
      <main
        ref={sectionsRef}
        className="max-w-7xl mx-auto px-4 py-10 space-y-14"
      >
        {/* Scores + Points table */}
        <section id="scores" className="grid lg:grid-cols-[1fr_420px] gap-8">
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-display font-black text-2xl text-white uppercase tracking-wide">
                Recent Results
              </h2>
              <TrendingUp size={20} className="text-ipl-orange" />
            </div>
            <div className="grid sm:grid-cols-2 gap-4" data-ocid="matches.list">
              {MATCHES.map((m) => (
                <MatchCard key={m.id} match={m} />
              ))}
            </div>
          </div>
          <PointsTable />
        </section>

        <TeamGrid />
        <TopPlayers />
        <Schedule />
        <IPLHistory />
      </main>

      <Footer />
    </div>
  );
}
