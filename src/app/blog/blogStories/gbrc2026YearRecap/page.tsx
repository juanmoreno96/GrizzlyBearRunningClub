"use client";
import Image from "next/image";
import Navbar from "../../../components/Navbar";
import Footer from "../../../components/footer";

const GBRC2026YearRecap = () => {
  return (
    <div className="bg-rose-950 min-h-screen">
      <Navbar />
      <div className="py-24 px-4">
        <h2 className="text-3xl text-center font-bold mb-4 text-white px-4 max-w-6xl mx-auto">
          GBRC 2026: A Year of Miles, Lessons, and Mighty Roars
        </h2>
        <p className="text-center text-rose-200 mb-12 font-label text-xs uppercase tracking-[0.2em]">
          December 2026 · Community
        </p>

        <div className="max-w-6xl mx-auto pb-12 space-y-16">
          {/* Intro */}
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="text-white text-center space-y-4">
              <p className="text-xl font-semibold">Three cities. Three marathons. One year that humbled us and made us laugh for the Grizzly Bear Running Club.</p>
              <p className="text-lg">
                If you had told us in February that 2026 would take us from an Austin start line, to a tough day in Laredo, to a street party on the San Antonio River Walk, we&apos;d have believed you about the miles. We would not have believed you about the free beer.
              </p>
              <p className="text-lg">
                We opened 2026 in Austin, got a reality check in Laredo, and closed the year in San Antonio. Each race had its own personality, and together they taught us a lot.
              </p>
            </div>
            <div className="rounded-xl overflow-hidden shadow-2xl">
              <Image
                src="/gallery/events/2026-season/938213818_18507386854097242_8022176038429641875_n.jpg"
                alt="Grizzly Bear Running Club group at a 2026 season race"
                width={1440}
                height={1440}
                className="w-full h-auto object-cover"
              />
            </div>
          </div>

          {/* Austin */}
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="rounded-xl overflow-hidden shadow-2xl order-2 md:order-1">
              <Image
                src="/blogPhotos/austinMarathon26/austinMarathon_running_crowd.JPG"
                alt="Running crowd at the Austin Marathon"
                width={1200}
                height={800}
                className="w-full h-auto object-cover"
              />
            </div>
            <div className="bg-gradient-to-bl from-white/20 to-white/5 backdrop-blur-sm rounded-xl p-8 text-white space-y-4 order-1 md:order-2">
              <h3 className="text-2xl font-bold">February: Austin, Where It Got Serious</h3>
              <p className="text-lg">
                Our year kicked off in the capital city with the Austin Marathon and 5K. The team came in focused, with race plans, early alarms, and a healthy dose of pre-race jitters. We also made time for the health expo, soaking in the energy of thousands of runners all chasing the same finish line.
              </p>
              <p className="text-lg">
                Austin was competitive, well organized, and a little intense, the kind of race where everyone is locked in.
              </p>
            </div>
          </div>

          {/* Laredo */}
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="bg-gradient-to-br from-white/20 to-white/5 backdrop-blur-sm rounded-xl p-8 text-white space-y-4">
              <h3 className="text-2xl font-bold">Laredo: The One That Humbled Us</h3>
              <p className="text-lg">
                Then came Laredo, and we&apos;ll be honest: this one didn&apos;t go our way. It was the toughest race of our year, and a lot of our team members did not finish.
              </p>
              <p className="text-lg">
                We had run this race before, and maybe that was the problem. We underestimated it. Maybe we weren&apos;t locked in the way we were in Austin, or maybe we just had an off day. Whatever the reason, it reminded us that no marathon is easy, no matter how familiar the course feels.
              </p>
              <p className="text-lg font-semibold">
                We&apos;re proud of everyone who toughed it out, and just as proud of those who made the hard call to stop. Showing up on a day like that still counts.
              </p>
            </div>
            <div className="rounded-xl overflow-hidden shadow-2xl">
              <Image
                src="/gallery/events/2026-season/943667314_18507386866097242_3077069429640799700_n.jpg"
                alt="Grizzly Bear Running Club runners at the Laredo Marathon"
                width={1440}
                height={1440}
                className="w-full h-auto object-cover"
              />
            </div>
          </div>

          {/* San Antonio */}
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="rounded-xl overflow-hidden shadow-2xl order-2 md:order-1">
              <Image
                src="/gallery/events/2026-season/948755460_18507386881097242_7274379179655893350_n.jpg"
                alt="Grizzly Bear Running Club crew at the San Antonio Marathon weekend"
                width={1440}
                height={1440}
                className="w-full h-auto object-cover"
              />
            </div>
            <div className="bg-gradient-to-bl from-white/20 to-white/5 backdrop-blur-sm rounded-xl p-8 text-white space-y-4 order-1 md:order-2">
              <h3 className="text-2xl font-bold">December: San Antonio, Where the Party Never Stopped</h3>
              <p className="text-lg">
                After a tough day in Laredo, San Antonio felt like the perfect reset. From the moment we got to town, we could feel it: the lights, the music, the energy.
              </p>
              <p className="text-lg">
                <span className="font-semibold">Night One: The 5K Party.</span> The weekend opened with the 5K at 8 p.m. in downtown San Antonio. It was less a race than a rolling celebration. We ran through DJs, Christmas lights, and crowds of fans cheering for every single runner. It ended the way only a San Antonio race could, with a free beer in our hands at the finish line.
              </p>
              <p className="text-lg">
                <span className="font-semibold">Rest Day: Exploring the City.</span> Saturday was for recovery and sightseeing. The rest of the team rolled in, and together we explored the beauty of San Antonio and visited the health expo. There&apos;s something special about the day before a big race, when the whole team is finally together and the nerves are mixed with excitement.
              </p>
              <p className="text-lg">
                <span className="font-semibold">Race Day: The San Antonio Marathon.</span> Sunday morning was the main event, and it felt nothing like the marathons we&apos;d run before. Those were serious. This one was joyful. The start line opened with a prayer led by a local priest, followed by a local artist singing the national anthem. Then the countdown: 3, 2, 1, and we were off! The course was flat and much kinder than we expected, lined with families, friends, and neighbors cheering us on. Every mile felt friendly. And yes, at 10 in the morning, there was another beer waiting at the finish.
              </p>
            </div>
          </div>

          {/* Photo strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { src: "/gallery/events/2026-season/948725236_18607830052071603_8060168423583472033_n.jpg", alt: "Club members at a 2026 race event" },
              { src: "/gallery/events/2026-season/948798305_18607826767071603_1049217856917782560_n.jpg", alt: "Race day moment from the 2026 season" },
              { src: "/gallery/events/2026-season/950620014_18607830202071603_8668620733767648055_n.jpg", alt: "Grizzly Bear Running Club at a 2026 race" },
              { src: "/gallery/events/2026-season/950701957_18607830097071603_3171400404867282603_n.jpg", alt: "Club runners after a 2026 season race" },
            ].map((img, i) => (
              <div key={i} className="rounded-xl overflow-hidden shadow-lg">
                <Image src={img.src} alt={img.alt} width={2316} height={3088} className="w-full h-64 md:h-80 object-cover" />
              </div>
            ))}
          </div>

          {/* Numbers + lessons */}
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-white/20 to-white/5 backdrop-blur-sm rounded-xl p-8 text-white space-y-4">
              <h3 className="text-2xl font-bold">The Numbers</h3>
              <p className="text-lg">
                No personal records this year. Our times were second-best, so close but not quite. It wasn&apos;t a PR year, but it was a year with plenty of miles and plenty of heart.
              </p>
            </div>
            <div className="bg-gradient-to-br from-white/20 to-white/5 backdrop-blur-sm rounded-xl p-8 text-white space-y-4">
              <h3 className="text-2xl font-bold">What 2026 Taught Us</h3>
              <ul className="list-disc list-inside space-y-2 text-lg">
                <li><span className="font-semibold">Respect every race.</span> Laredo reminded us that having run a course before doesn&apos;t mean it will be easy. Every start line deserves our full attention.</li>
                <li><span className="font-semibold">Fewer races, more meaningful ones.</span> We learned from last year that more isn&apos;t always better. Three marathons, each chosen on purpose, made every one count.</li>
                <li><span className="font-semibold">Not every race has to be serious.</span> Austin and San Antonio were two completely different experiences, and both were great. Sometimes the best race is the one where you smile the whole way.</li>
                <li><span className="font-semibold">The team is everything.</span> Whether we finished together or had to stop, every race was better because of the people beside us.</li>
              </ul>
            </div>
          </div>

          {/* Thank you / looking ahead */}
          <div className="bg-gradient-to-br from-white/20 to-white/5 backdrop-blur-sm rounded-xl p-8 text-white max-w-4xl mx-auto space-y-4">
            <h3 className="text-2xl font-bold text-center">Thank You</h3>
            <p className="text-lg">
              To our team: thank you for supporting and helping us every step of the way this year, especially on the days that didn&apos;t go to plan. You showed up, cheered loud, and kept us going when the miles got long.
            </p>
            <h3 className="text-2xl font-bold text-center pt-2">Looking Ahead to 2027</h3>
            <p className="text-lg">
              We don&apos;t know yet what next year&apos;s race calendar looks like, and honestly, that&apos;s part of the fun. Wherever the trail takes the Grizzly Bear Running Club, we&apos;ll be running it together. Stay tuned, and if you want to run with us, we&apos;d love to have you.
            </p>
            <p className="text-xl font-bold text-center text-rose-300">
              Thank you for an amazing year, and see y&apos;all next year!
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default GBRC2026YearRecap;
