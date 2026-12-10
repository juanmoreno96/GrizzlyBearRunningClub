"use client";

import Footer from "../components/footer";
import Navbar from "../components/Navbar";
import Image from "next/image";
import { useState } from "react";
import LoadingContent from "../components/LoadingContent";
import Head from "next/head";
import Link from "next/link";

const Events = () => {
  type LeaderboardTab = "5k" | "10k" | "halfMarathon" | "marathon";

  const leaderboardData: Record<LeaderboardTab, { name: string; time: string; event: string; place: string }[]> = {
    "5k": [
      { name: "Juan B", time: "25:45", event: "TAMIU Zombie Run", place: "Laredo Tx" },
      { name: "Sophia M", time: "37:41", event: "Dia De Lost Muertos 5K", place: "Laredo Tx" },
      { name: "Juan M", time: "54:57", event: "CASA Superhero Run", place: "Laredo Tx" },
      { name: "Carlos D", time: "59:29", event: "Run George Run", place: "Laredo TX" },
    ],
    "10k": [],
    "halfMarathon": [
      { name: "Juan B", time: "2:26:25", event: "Laredo Half Marathon", place: "Laredo Tx" },
    ],
    "marathon": [
      { name: "Juan B", time: "6:32:53", event: "Austin Marathon 2026", place: "Austin Tx" }
    ],
  };

  const getDefaultTab = (): LeaderboardTab => {
    const tabs: LeaderboardTab[] = ["marathon", "halfMarathon", "10k", "5k"];
    for (const tab of tabs) {
      if (leaderboardData[tab].length > 0) {
        return tab;
      }
    }
    return "5k";
  };

  const [activeTab, setActiveTab] = useState<LeaderboardTab>(getDefaultTab());
  const [activeYear, setActiveYear] = useState("2026");

  const pastEventsByYear: Record<string, string[]> = {
    "2026": [
      "San Antonio Marathon – December 4-6, 2026",
      "Laredo Marathon – November 2026",
      "Austin Marathon – February 15, 2026"
    ],
    "2025": [
      "Run George Run 5K – February 3, 2025",
      "CASA Superhero Run – April 26, 2025",
      "TAMIU Zombie Run – October 11, 2025",
      "Steps Forward 5K – October 19, 2025",
      "Día de Los Muertos 5K – November 1, 2025",
      "Laredo Marathon – November 16, 2025",
      "Guajolote 10k Run – November 27, 2025"
    ],
    "2024": [
      "Zombie Run – October 12, 2024",
      "Día de Los Muertos 5K – November 2, 2024",
      "Rock &apos;n&apos; Roll San Antonio – December 7, 2024",
      "Run Santa Run – December 24, 2024",
    ],
  };

  const seasonHighlights = [
    {
      title: "Austin Marathon",
      date: "February 15, 2026",
      location: "Austin, Texas",
      image: "/blogPhotos/austinMarathon26/austinMarathon_running_crowd.JPG",
      tag: "Marathon",
      note: "The race that kicked off our 2026 season.",
    },
    {
      title: "Laredo Marathon",
      date: "November 2026",
      location: "Laredo, Texas",
      image: "/gallery/events/2026-season/943667314_18507386866097242_3077069429640799700_n.jpg",
      tag: "Hometown Race",
      note: "Back on home roads with the pack.",
    },
    {
      title: "San Antonio Marathon",
      date: "December 4-6, 2026",
      location: "San Antonio, Texas",
      image: "/gallery/events/2026-season/948755460_18507386881097242_7274379179655893350_n.jpg",
      tag: "Season Finale",
      note: "A strong close to the year in San Antonio.",
    },
  ];

  const featuredHighlight = seasonHighlights[2];
  const sideHighlights = [seasonHighlights[0], seasonHighlights[1]];

  return (
    <>
      <Head>
        <title>Grizzly Bear Running Club | Events & Leaderboard</title>
        <meta name="description" content="Explore Grizzly Bear Running Club events, season highlights, and our running leaderboard with top performances in 5K, 10K, half marathon, and marathon." />
        <meta name="keywords" content="running events, race calendar, marathon, half marathon, 5K, 10K, Laredo running events, leaderboard, race results" />
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content="Grizzly Bear Running Club | Events & Leaderboard" />
        <meta property="og:description" content="Explore our race highlights and view top runners in our community leaderboard." />
        <meta property="og:image" content="https://grizzlybearrunningclub.com/bannerPhotos/events-banner.jpg" />
        <meta property="og:url" content="https://grizzlybearrunningclub.com/events" />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Grizzly Bear Running Club Events" />
        <meta name="twitter:description" content="Explore race highlights and view our community leaderboard." />
      </Head>

      <LoadingContent>
        <div className="min-h-screen flex flex-col bg-rose-950 text-on-surface bg-diagonal-stripes">
          <Navbar />

          {/* Hero Section */}
          <div className="relative">
            <div className="absolute inset-0 h-[300px] md:h-[400px] overflow-hidden">
              <Image
                src="/bannerPhotos/home-banner.jpg"
                alt="Grizzly Bear Running Club runners"
                fill
                className="object-cover object-[center]"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-primary/60 via-primary/30 to-rose-950" />
            </div>
            <header className="relative max-w-7xl mx-auto px-6 pt-48 md:pt-56 pb-16">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div className="max-w-2xl">
                  <span className="font-label text-secondary font-semibold tracking-widest uppercase text-xs mb-4 block">2026 Season Recap</span>
                  <h1 className="font-headline text-5xl md:text-7xl font-extrabold text-white tracking-tight leading-[0.9]">Season Wrapped.</h1>
                  <p className="mt-6 text-white/90 text-lg md:text-xl font-medium leading-relaxed">We&apos;re done for the year. Three races, countless miles, and a pack that showed up every time. Here&apos;s a look back at the 2026 season.</p>
                </div>
                <div className="flex gap-2 pb-2">
                  <span className="px-6 py-2 rounded-full font-label text-sm font-bold shadow-sm bg-primary-container text-on-primary-container">
                    2026 Highlights
                  </span>
                </div>
              </div>
            </header>
          </div>

          {/* Season Highlights */}
          <section className="max-w-7xl mx-auto px-6 pb-20">
            <div className="mb-8">
              <p className="font-label text-secondary text-xs font-bold uppercase tracking-widest">2026 Race Highlights</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
              {/* Featured Highlight */}
              <div className="md:col-span-8 group">
                <div className="relative h-[500px] w-full rounded-xl overflow-hidden">
                  <div className="absolute inset-0 z-0">
                    <Image
                      src={featuredHighlight.image}
                      alt={featuredHighlight.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/30 to-transparent" />
                  </div>
                  <div className="relative z-10 p-8 flex flex-col justify-end h-full">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="bg-secondary px-3 py-1 rounded text-[10px] font-label font-bold text-white uppercase tracking-tighter">{featuredHighlight.tag}</span>
                      <span className="text-white/80 font-label text-sm">{featuredHighlight.date}</span>
                    </div>
                    <h2 className="font-headline text-4xl md:text-5xl font-extrabold text-white mb-4 tracking-tighter">{featuredHighlight.title}</h2>
                    <p className="text-white/85 max-w-xl mb-5">{featuredHighlight.note}</p>
                    <div className="flex flex-wrap items-center gap-6 text-white/90">
                      <div className="flex items-center gap-2">
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-secondary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                        <span className="font-medium text-sm">{featuredHighlight.location}</span>
                      </div>
                      <span className="font-label text-xs uppercase tracking-widest text-white/80">Completed</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Secondary Highlight */}
              <div className="md:col-span-4 group">
                <div className="h-[500px] w-full bg-surface-container-low rounded-xl overflow-hidden flex flex-col transition-all duration-300">
                  <div className="h-1/2 overflow-hidden relative">
                    <Image
                      src={sideHighlights[0].image}
                      alt={sideHighlights[0].title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-8 flex flex-col justify-between flex-grow">
                    <div>
                      <span className="font-label text-secondary text-xs font-bold uppercase tracking-widest">{sideHighlights[0].tag}</span>
                      <h3 className="font-headline text-2xl font-bold mt-2 leading-tight">{sideHighlights[0].title}</h3>
                      <p className="mt-3 text-on-surface-variant text-sm leading-relaxed">{sideHighlights[0].note}</p>
                      <div className="mt-4 space-y-2">
                        <div className="flex items-center gap-2 text-on-surface-variant text-sm">
                          <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>
                          <span>{sideHighlights[0].date}</span>
                        </div>
                        <div className="flex items-center gap-2 text-on-surface-variant text-sm">
                          <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                          <span>{sideHighlights[0].location}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Wide Highlight */}
              <div className="md:col-span-12 group">
                <div className="h-full bg-surface-container-low rounded-xl overflow-hidden flex flex-col md:flex-row transition-all duration-300">
                  <div className="md:w-3/5 p-8 flex flex-col justify-center">
                    <span className="font-label text-secondary text-xs font-bold uppercase tracking-widest">{sideHighlights[1].tag}</span>
                    <h3 className="font-headline text-3xl font-extrabold mt-3 leading-tight">{sideHighlights[1].title}</h3>
                    <p className="mt-4 text-on-surface-variant leading-relaxed max-w-xl">{sideHighlights[1].note}</p>
                    <div className="grid grid-cols-2 gap-4 mt-8">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-surface-container-highest flex items-center justify-center">
                          <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/></svg>
                        </div>
                        <div>
                          <p className="text-[10px] text-on-surface-variant font-label font-bold">DATE</p>
                          <p className="text-sm font-medium">{sideHighlights[1].date}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-surface-container-highest flex items-center justify-center">
                          <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                        </div>
                        <div>
                          <p className="text-[10px] text-on-surface-variant font-label font-bold">LOCATION</p>
                          <p className="text-sm font-medium">{sideHighlights[1].location}</p>
                        </div>
                      </div>
                    </div>
                    <p className="mt-8 font-label text-xs uppercase tracking-widest text-secondary font-bold">Completed</p>
                  </div>
                  <div className="md:w-2/5 h-64 md:h-auto overflow-hidden relative">
                    <Image
                      src={sideHighlights[1].image}
                      alt={sideHighlights[1].title}
                      fill
                      className="object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110"
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Club Leaderboard Section */}
          <section className="max-w-7xl mx-auto px-6 pb-20">
            <div className="bg-zinc-100 dark:bg-zinc-900 rounded-2xl p-8 md:p-12 border border-zinc-200 dark:border-zinc-800">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
                <div>
                  <h2 className="font-headline text-3xl md:text-4xl font-extrabold text-white tracking-tight">Club Leaderboard</h2>
                  <p className="text-white mt-2">Celebrating the pack&apos;s seasonal milestones.</p>
                </div>
                <div className="flex gap-2">
                  <button className="px-4 py-2 rounded-lg bg-red-950 text-white text-xs font-bold font-label">All-Time</button>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-zinc-200 dark:border-zinc-800">
                      <th className="py-3 md:py-4 font-label text-[10px] font-bold uppercase tracking-widest text-white">Rank</th>
                      <th className="py-3 md:py-4 font-label text-[10px] font-bold uppercase tracking-widest text-white">Runner</th>
                      <th className="py-3 md:py-4 font-label text-[10px] font-bold uppercase tracking-widest text-white text-right">Time</th>
                      <th className="py-3 md:py-4 font-label text-[10px] font-bold uppercase tracking-widest text-white text-right hidden md:table-cell">Event</th>
                      <th className="py-3 md:py-4 font-label text-[10px] font-bold uppercase tracking-widest text-white text-right hidden md:table-cell">Location</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                    {leaderboardData[activeTab].map((entry, index) => (
                      <tr key={index} className="group hover:bg-zinc-200/50 dark:hover:bg-zinc-800/50 transition-colors">
                        <td className="py-3 md:py-5 font-bold text-white">#{index + 1}</td>
                        <td className="py-3 md:py-5">
                          <div className="flex items-center gap-2 md:gap-3">
                            <div className="w-6 h-6 md:w-8 md:h-8 rounded-full bg-zinc-300 dark:bg-zinc-700 overflow-hidden flex items-center justify-center">
                              <span className="text-[10px] md:text-xs font-bold">{entry.name.charAt(0)}</span>
                            </div>
                            <span className="font-medium text-white text-sm md:text-base">{entry.name}</span>
                          </div>
                        </td>
                        <td className="py-3 md:py-5 text-right font-medium text-white text-sm md:text-base">{entry.time}</td>
                        <td className="py-3 md:py-5 text-right text-white text-sm md:text-base hidden md:table-cell">{entry.event}</td>
                        <td className="py-3 md:py-5 text-right text-white text-sm md:text-base hidden md:table-cell">{entry.place}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Leaderboard Tabs */}
              <div className="flex flex-wrap justify-center mt-8 gap-1 sm:gap-2">
                {(["5k", "10k", "halfMarathon", "marathon"] as LeaderboardTab[]).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-2 sm:px-4 py-2 rounded transition-colors text-xs sm:text-sm ${activeTab === tab ? "bg-primary-container text-on-primary-container font-bold border-2 border-secondary" : "bg-surface-container-high text-on-surface-variant hover:bg-surface-container-highest"}`}
                  >
                    {tab === "halfMarathon" ? "Half" : tab.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* Events Section */}
          <section className="py-20 bg-surface-container-low">
            <div className="max-w-7xl mx-auto px-6">
              <div className="flex flex-col md:flex-row items-center justify-center w-full gap-8">

                {/* Left: Image */}
                <div className="md:w-1/2 flex justify-center p-6">
                  <Image
                    src="/gallery/events/477042486_659149196830259_7450223642701792381_n.jpg"
                    alt="Grizzly Bear Running Club event"
                    className="rounded-lg shadow-lg"
                    width={800}
                    height={600}
                  />
                </div>

                {/* Right: Stacked Cards */}
                <div className="md:w-1/2 flex flex-col gap-6">

                  {/* Past Events Card */}
                  <div className="text-center bg-white dark:bg-zinc-900 p-6 rounded-xl shadow-lg">
                    <h2 className="text-3xl font-bold mb-4 text-white">Past Events</h2>
                    <div className="flex justify-center mb-4 space-x-2">
                      {Object.keys(pastEventsByYear).map((year) => (
                        <button
                          key={year}
                          className={`px-4 py-2 rounded ${activeYear === year ? "bg-primary-container text-on-primary-container font-bold" : "bg-surface-container-high text-on-surface-variant hover:bg-surface-container-highest"}`}
                          onClick={() => setActiveYear(year)}
                        >
                          {year}
                        </button>
                      ))}
                    </div>
                    <ul className="list-disc list-inside text-left space-y-2">
                      {pastEventsByYear[activeYear].map((event, idx) => (
                        <li className="text-lg text-white" key={idx}>{event}</li>
                      ))}
                    </ul>
                  </div>

                  {/* Season Status Card */}
                  <div className="text-center bg-white dark:bg-zinc-900 p-6 rounded-xl shadow-lg">
                    <h2 className="text-3xl font-bold mb-4 text-white">Upcoming Events</h2>
                    <p className="text-lg text-white/90">Season complete — see you in 2027.</p>
                    <p className="mt-3 text-sm text-white/70">We&apos;ll share the next race lineup when the new season is ready.</p>
                  </div>

                </div>
              </div>
            </div>
          </section>

          {/* Explore CTA */}
          <section className="max-w-3xl mx-auto px-6 py-20 text-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-16 h-16 text-red-950 dark:text-red-500 mx-auto mb-6" viewBox="0 0 24 24" fill="currentColor"><path d="m8 3 4 8 5-5 5 15H2L8 3z"/></svg>
            <h2 className="font-headline text-4xl font-extrabold tracking-tight mb-4 text-red-950 dark:text-red-50">Never Run Alone.</h2>
            <p className="text-on-surface-variant text-lg mb-10">The 2026 season is in the books. Want to run with us when the next season starts? Reach out and join the pack.</p>
            <Link href="/contact">
              <button className="px-10 py-5 rounded-md bg-gradient-to-br from-red-950 to-red-900 text-white font-label font-extrabold tracking-widest uppercase text-sm shadow-2xl hover:scale-[1.02] active:scale-95 transition-all">
                Join the Pack
              </button>
            </Link>
          </section>
        </div>

        <Footer />
      </LoadingContent>
    </>
  );
};

export default Events;
