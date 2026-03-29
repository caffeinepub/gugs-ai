import { Badge } from "@/components/ui/badge";
import { Award, Medal, Trophy } from "lucide-react";
import { motion } from "motion/react";

// ============================================================
// Data
// ============================================================

const IPL_SEASONS = [
  {
    year: 2008,
    champion: "Rajasthan Royals",
    championAbbr: "RR",
    championColor: "#EA1A8A",
    championTextColor: "#FFFFFF",
    runnerUp: "Chennai Super Kings",
    runnerUpAbbr: "CSK",
    finalScore: "RR 164/7 vs CSK 163/5",
    mom: "Shane Watson",
    venue: "DY Patil Stadium, Mumbai",
    mostRuns: "Shaun Marsh (616)",
    mostWickets: "Sohail Tanvir (22)",
  },
  {
    year: 2009,
    champion: "Deccan Chargers",
    championAbbr: "DC",
    championColor: "#0073CF",
    championTextColor: "#FFFFFF",
    runnerUp: "Royal Challengers Bangalore",
    runnerUpAbbr: "RCB",
    finalScore: "DC 143/6 vs RCB 137/8",
    mom: "Herschelle Gibbs",
    venue: "Wanderers Stadium, Johannesburg",
    mostRuns: "Matthew Hayden (572)",
    mostWickets: "RP Singh (23)",
  },
  {
    year: 2010,
    champion: "Chennai Super Kings",
    championAbbr: "CSK",
    championColor: "#F5A623",
    championTextColor: "#0A0A0A",
    runnerUp: "Mumbai Indians",
    runnerUpAbbr: "MI",
    finalScore: "CSK 168/5 vs MI 165/9",
    mom: "Suresh Raina",
    venue: "DY Patil Stadium, Mumbai",
    mostRuns: "Sachin Tendulkar (618)",
    mostWickets: "Pragyan Ojha (21)",
  },
  {
    year: 2011,
    champion: "Chennai Super Kings",
    championAbbr: "CSK",
    championColor: "#F5A623",
    championTextColor: "#0A0A0A",
    runnerUp: "Royal Challengers Bangalore",
    runnerUpAbbr: "RCB",
    finalScore: "CSK 205/5 vs RCB 147/8",
    mom: "Murali Vijay",
    venue: "MA Chidambaram Stadium, Chennai",
    mostRuns: "Chris Gayle (608)",
    mostWickets: "Lasith Malinga (28)",
  },
  {
    year: 2012,
    champion: "Kolkata Knight Riders",
    championAbbr: "KKR",
    championColor: "#3A1F6E",
    championTextColor: "#F5D100",
    runnerUp: "Chennai Super Kings",
    runnerUpAbbr: "CSK",
    finalScore: "KKR 190/4 vs CSK 183/5",
    mom: "Manvinder Bisla",
    venue: "MA Chidambaram Stadium, Chennai",
    mostRuns: "Chris Gayle (733)",
    mostWickets: "Morne Morkel (25)",
  },
  {
    year: 2013,
    champion: "Mumbai Indians",
    championAbbr: "MI",
    championColor: "#004BA0",
    championTextColor: "#FFFFFF",
    runnerUp: "Chennai Super Kings",
    runnerUpAbbr: "CSK",
    finalScore: "MI 148/9 vs CSK 125/9",
    mom: "Rohit Sharma",
    venue: "Eden Gardens, Kolkata",
    mostRuns: "Michael Hussey (733)",
    mostWickets: "Dwayne Bravo (32)",
  },
  {
    year: 2014,
    champion: "Kolkata Knight Riders",
    championAbbr: "KKR",
    championColor: "#3A1F6E",
    championTextColor: "#F5D100",
    runnerUp: "Kings XI Punjab",
    runnerUpAbbr: "KXIP",
    finalScore: "KKR 200/7 vs KXIP 199/4",
    mom: "Manish Pandey",
    venue: "M. Chinnaswamy Stadium, Bangalore",
    mostRuns: "Robin Uthappa (660)",
    mostWickets: "Mohammad Shami (17)",
  },
  {
    year: 2015,
    champion: "Mumbai Indians",
    championAbbr: "MI",
    championColor: "#004BA0",
    championTextColor: "#FFFFFF",
    runnerUp: "Chennai Super Kings",
    runnerUpAbbr: "CSK",
    finalScore: "MI 202/5 vs CSK 161/8",
    mom: "Rohit Sharma",
    venue: "Eden Gardens, Kolkata",
    mostRuns: "David Warner (562)",
    mostWickets: "Dwayne Bravo (26)",
  },
  {
    year: 2016,
    champion: "Sunrisers Hyderabad",
    championAbbr: "SRH",
    championColor: "#FF822A",
    championTextColor: "#0A0A0A",
    runnerUp: "Royal Challengers Bangalore",
    runnerUpAbbr: "RCB",
    finalScore: "SRH 208/7 vs RCB 200/7",
    mom: "Ben Cutting",
    venue: "M. Chinnaswamy Stadium, Bangalore",
    mostRuns: "Virat Kohli (973)",
    mostWickets: "Bhuvneshwar Kumar (23)",
  },
  {
    year: 2017,
    champion: "Mumbai Indians",
    championAbbr: "MI",
    championColor: "#004BA0",
    championTextColor: "#FFFFFF",
    runnerUp: "Rising Pune Supergiant",
    runnerUpAbbr: "RPS",
    finalScore: "MI 129/8 vs RPS 128/6",
    mom: "Krunal Pandya",
    venue: "Rajiv Gandhi Intl. Stadium, Hyderabad",
    mostRuns: "David Warner (641)",
    mostWickets: "Bhuvneshwar Kumar (26)",
  },
  {
    year: 2018,
    champion: "Chennai Super Kings",
    championAbbr: "CSK",
    championColor: "#F5A623",
    championTextColor: "#0A0A0A",
    runnerUp: "Sunrisers Hyderabad",
    runnerUpAbbr: "SRH",
    finalScore: "CSK 181/1 vs SRH 178/6",
    mom: "Shane Watson",
    venue: "Wankhede Stadium, Mumbai",
    mostRuns: "Kane Williamson (735)",
    mostWickets: "Andrew Tye (24)",
  },
  {
    year: 2019,
    champion: "Mumbai Indians",
    championAbbr: "MI",
    championColor: "#004BA0",
    championTextColor: "#FFFFFF",
    runnerUp: "Chennai Super Kings",
    runnerUpAbbr: "CSK",
    finalScore: "MI 149/8 vs CSK 148/7",
    mom: "Jasprit Bumrah",
    venue: "Rajiv Gandhi Intl. Stadium, Hyderabad",
    mostRuns: "David Warner (692)",
    mostWickets: "Imran Tahir (26)",
  },
  {
    year: 2020,
    champion: "Mumbai Indians",
    championAbbr: "MI",
    championColor: "#004BA0",
    championTextColor: "#FFFFFF",
    runnerUp: "Delhi Capitals",
    runnerUpAbbr: "DC",
    finalScore: "MI 157/5 vs DC 135/7",
    mom: "Trent Boult",
    venue: "Dubai Intl. Cricket Stadium (UAE)",
    mostRuns: "KL Rahul (670)",
    mostWickets: "Kagiso Rabada (30)",
  },
  {
    year: 2021,
    champion: "Chennai Super Kings",
    championAbbr: "CSK",
    championColor: "#F5A623",
    championTextColor: "#0A0A0A",
    runnerUp: "Kolkata Knight Riders",
    runnerUpAbbr: "KKR",
    finalScore: "CSK 192/3 vs KKR 165/9",
    mom: "Faf du Plessis",
    venue: "Dubai Intl. Cricket Stadium (UAE)",
    mostRuns: "Ruturaj Gaikwad (635)",
    mostWickets: "Harshal Patel (32)",
  },
  {
    year: 2022,
    champion: "Gujarat Titans",
    championAbbr: "GT",
    championColor: "#1C1C3A",
    championTextColor: "#50C8F5",
    runnerUp: "Rajasthan Royals",
    runnerUpAbbr: "RR",
    finalScore: "GT 144/4 vs RR 130/8",
    mom: "Hardik Pandya",
    venue: "Narendra Modi Stadium, Ahmedabad",
    mostRuns: "Jos Buttler (863)",
    mostWickets: "Yuzvendra Chahal (27)",
  },
  {
    year: 2023,
    champion: "Chennai Super Kings",
    championAbbr: "CSK",
    championColor: "#F5A623",
    championTextColor: "#0A0A0A",
    runnerUp: "Gujarat Titans",
    runnerUpAbbr: "GT",
    finalScore: "CSK 171/5 vs GT 214/4 (DLS)",
    mom: "Devon Conway",
    venue: "Narendra Modi Stadium, Ahmedabad",
    mostRuns: "Faf du Plessis (730)",
    mostWickets: "Mohammed Shami (28)",
  },
  {
    year: 2024,
    champion: "Kolkata Knight Riders",
    championAbbr: "KKR",
    championColor: "#3A1F6E",
    championTextColor: "#F5D100",
    runnerUp: "Sunrisers Hyderabad",
    runnerUpAbbr: "SRH",
    finalScore: "KKR 113/2 vs SRH 113/10",
    mom: "Ajinkya Rahane",
    venue: "MA Chidambaram Stadium, Chennai",
    mostRuns: "Virat Kohli (741)",
    mostWickets: "Harshal Patel (24)",
  },
  {
    year: 2025,
    champion: "Royal Challengers Bengaluru",
    championAbbr: "RCB",
    championColor: "#EC1C24",
    championTextColor: "#FFFFFF",
    runnerUp: "Punjab Kings",
    runnerUpAbbr: "PBKS",
    finalScore: "RCB 190/4 vs PBKS 163/9",
    mom: "Virat Kohli",
    venue: "Eden Gardens, Kolkata",
    mostRuns: "Virat Kohli (761)",
    mostWickets: "Yuzvendra Chahal (22)",
  },
];

const CHAMPIONSHIP_COUNT = [
  {
    abbr: "MI",
    name: "Mumbai Indians",
    titles: 5,
    color: "#004BA0",
    textColor: "#FFFFFF",
  },
  {
    abbr: "CSK",
    name: "Chennai Super Kings",
    titles: 5,
    color: "#F5A623",
    textColor: "#0A0A0A",
  },
  {
    abbr: "KKR",
    name: "Kolkata Knight Riders",
    titles: 3,
    color: "#3A1F6E",
    textColor: "#F5D100",
  },
  {
    abbr: "GT",
    name: "Gujarat Titans",
    titles: 1,
    color: "#1C1C3A",
    textColor: "#50C8F5",
  },
  {
    abbr: "RR",
    name: "Rajasthan Royals",
    titles: 1,
    color: "#EA1A8A",
    textColor: "#FFFFFF",
  },
  {
    abbr: "DC",
    name: "Deccan Chargers",
    titles: 1,
    color: "#0073CF",
    textColor: "#FFFFFF",
  },
  {
    abbr: "SRH",
    name: "Sunrisers Hyderabad",
    titles: 1,
    color: "#FF822A",
    textColor: "#0A0A0A",
  },
  {
    abbr: "RCB",
    name: "Royal Challengers Bengaluru",
    titles: 1,
    color: "#EC1C24",
    textColor: "#FFFFFF",
  },
];

const MAX_TITLES = 5;

export function IPLHistory() {
  return (
    <section id="ipl-history" className="space-y-12">
      {/* Section header */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-3">
          <Trophy size={28} className="text-ipl-gold" />
          <h2 className="font-display font-black text-3xl text-white uppercase tracking-wide">
            IPL History
          </h2>
        </div>
        <div className="h-px flex-1 bg-gradient-to-r from-ipl-gold/40 to-transparent" />
        <Badge className="bg-ipl-gold/15 text-ipl-gold border border-ipl-gold/30 text-xs font-bold">
          2008 – 2025
        </Badge>
      </div>

      {/* Championship count bar */}
      <div className="card-dark rounded-2xl p-6 space-y-5">
        <h3 className="font-display font-bold text-lg text-white flex items-center gap-2">
          <Medal size={18} className="text-ipl-gold" />
          Championship Tally
        </h3>
        <div className="space-y-3">
          {CHAMPIONSHIP_COUNT.map((team, i) => (
            <motion.div
              key={team.abbr}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.07, duration: 0.4 }}
              viewport={{ once: true }}
              className="flex items-center gap-3"
              data-ocid={`history.championship.item.${i + 1}`}
            >
              <div
                className="w-12 h-7 rounded flex items-center justify-center text-xs font-black shrink-0"
                style={{ background: team.color, color: team.textColor }}
              >
                {team.abbr}
              </div>
              <div className="flex-1 relative h-7 bg-white/5 rounded overflow-hidden">
                <motion.div
                  className="absolute inset-y-0 left-0 rounded flex items-center px-3"
                  style={{ background: team.color }}
                  initial={{ width: 0 }}
                  whileInView={{
                    width: `${(team.titles / MAX_TITLES) * 100}%`,
                  }}
                  transition={{
                    delay: i * 0.07 + 0.2,
                    duration: 0.7,
                    ease: "easeOut",
                  }}
                  viewport={{ once: true }}
                />
                <span className="relative z-10 text-xs font-bold text-white pl-3 leading-7">
                  {team.name}
                </span>
              </div>
              <div className="flex gap-1 shrink-0">
                {Array.from({ length: team.titles }, (_, j) => j).map((j) => (
                  <Trophy
                    key={j}
                    size={14}
                    style={{
                      color:
                        team.color === "#F5A623"
                          ? "#F5A623"
                          : team.color === "#3A1F6E"
                            ? "#F5D100"
                            : team.textColor === "#FFFFFF"
                              ? team.color
                              : team.color,
                    }}
                    className="opacity-90"
                  />
                ))}
              </div>
              <span className="text-ipl-gold font-black text-sm w-6 text-center shrink-0">
                {team.titles}
              </span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Season cards grid */}
      <div
        className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
        data-ocid="history.seasons.list"
      >
        {IPL_SEASONS.slice()
          .reverse()
          .map((season, i) => (
            <SeasonCard key={season.year} season={season} index={i} />
          ))}
      </div>
    </section>
  );
}

function SeasonCard({
  season,
  index,
}: {
  season: (typeof IPL_SEASONS)[0];
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.45 }}
      viewport={{ once: true, margin: "-60px" }}
      className="relative rounded-2xl overflow-hidden border border-white/8 group hover:border-white/20 transition-all duration-300"
      data-ocid={`history.season.item.${index + 1}`}
      style={{
        background: `linear-gradient(135deg, ${season.championColor}18 0%, oklch(0.12 0.02 255) 60%)`,
      }}
    >
      {/* Top accent bar */}
      <div
        className="h-1 w-full"
        style={{ background: season.championColor }}
      />

      <div className="p-5 space-y-4">
        {/* Year + badge */}
        <div className="flex items-start justify-between">
          <span
            className="font-display font-black text-5xl leading-none opacity-10 select-none absolute top-4 right-4"
            style={{ color: season.championColor }}
          >
            {season.year}
          </span>
          <div>
            <div className="text-ipl-cool-gray text-xs font-semibold uppercase tracking-widest mb-1">
              IPL {season.year}
            </div>
            <div
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black"
              style={{
                background: `${season.championColor}30`,
                color: season.championColor,
              }}
            >
              <Trophy size={11} />
              CHAMPIONS
            </div>
          </div>
        </div>

        {/* Champion name */}
        <div>
          <div
            className="font-display font-black text-xl leading-tight"
            style={{ color: season.championColor }}
          >
            {season.champion}
          </div>
          <div className="text-ipl-cool-gray text-sm mt-0.5">
            def. <span className="text-white/70">{season.runnerUp}</span>
          </div>
        </div>

        {/* Final score */}
        <div className="bg-black/20 rounded-lg px-3 py-2 border border-white/5">
          <div className="text-ipl-cool-gray text-xs font-semibold uppercase tracking-wider mb-0.5">
            Final Score
          </div>
          <div className="text-white text-sm font-mono font-semibold">
            {season.finalScore}
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="bg-black/20 rounded-lg p-2 border border-white/5">
            <div className="text-ipl-cool-gray uppercase tracking-wider text-[10px] mb-0.5">
              Most Runs
            </div>
            <div className="text-white font-semibold truncate">
              {season.mostRuns}
            </div>
          </div>
          <div className="bg-black/20 rounded-lg p-2 border border-white/5">
            <div className="text-ipl-cool-gray uppercase tracking-wider text-[10px] mb-0.5">
              Most Wkts
            </div>
            <div className="text-white font-semibold truncate">
              {season.mostWickets}
            </div>
          </div>
        </div>

        {/* MOM + venue */}
        <div className="flex items-center justify-between pt-1 border-t border-white/8">
          <div className="flex items-center gap-1.5">
            <Award size={13} className="text-ipl-gold" />
            <span className="text-ipl-gold text-xs font-bold">
              {season.mom}
            </span>
          </div>
          <span className="text-ipl-cool-gray text-[10px] truncate max-w-[120px] text-right">
            {season.venue}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
