import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import {
  ArticleBody,
  ArticleHero,
  Callout,
  ContentSection,
  FaqList,
  ReadNext,
  SourceList,
} from "@/components/page-parts";
import { SOURCES } from "@/lib/content";
import { articleSchema, breadcrumbSchema, faqSchema } from "@/lib/schema";
import { OFFICIAL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Nyelip! Game: How to Play, 4 Routes & Score Tips",
  description:
    "An English guide to NYELIP!, the viral Indonesian browser motorcycle game: how to play on mobile or PC, the four routes, score rules, and the Rp200,000 prize.",
  alternates: {
    canonical: "/en/",
    languages: {
      en: "/en/",
      "id-ID": "/",
      "x-default": "/",
    },
  },
};

const enFaqs = [
  {
    q: "What does “nyelip” mean in English?",
    a: "In Indonesian, nyelip means to slip or weave through a narrow gap. In informal Indonesian it describes someone or a vehicle squeezing through a crowd; it is not an acronym. In this game it describes a motorcycle weaving through traffic; “weave through traffic” is a close English description. NYELIP! is used as a brand name.",
  },
  {
    q: "What is Nyelip! game?",
    a: "NYELIP! is a free browser-based motorcycle game made by Indonesian studio INSYNTIVE. Players weave through traffic, protect their score, and submit it to a city leaderboard. It was popularised by founder Dhany Indraswara in late December 2026.",
  },
  {
    q: "Is Nyelip! free and playable on mobile?",
    a: "Yes. It runs in a mobile or desktop browser at no cost. No app download or mandatory account is required. Touch controls are shown on mobile; use the arrow keys on a computer.",
  },
  {
    q: "How many routes are there?",
    a: "Four: TB Simatupang in Jakarta, Kopo in Bandung, Tunjungan in Surabaya, and Medan–Binjai. Each has its own leaderboard.",
  },
  {
    q: "How does the scoring work?",
    a: "The reported rules start at 12,000 points, lose 30 points per second, subtract 500 for running a red light and 250 for hitting a vehicle, and add 150 for each of 10 rare items. Clean overtakes build a streak bonus. Sidewalk penalties and bonus amounts were not specified in our sources.",
  },
  {
    q: "Who can win the Rp200,000 prize?",
    a: "As of 25 December 2026, the official terms say the prize goes to the all-time No. 1 on the TB Simatupang board as of 31 December 2026. Other routes are not included.",
  },
  {
    q: "Is there an official Nyelip APK?",
    a: "No official APK or Play Store link was listed on the official pages and reports we checked on 25 December 2026. Play in the browser via insyntive.com and avoid APKs from unknown sources.",
  },
];

const scoreRules = [
  ["Starting balance", "12,000 points"],
  ["Time", "−30 points per second"],
  ["Running a red light", "−500"],
  ["Hitting another vehicle", "−250"],
  ["Rare items", "+150 each; 10 per route"],
  ["Clean overtakes", "Bonus, increases in a streak (amount not published)"],
  ["Sidewalk", "Penalty exists; amount not specified in our sources"],
];

export default function EnglishPage() {
  return (
    <div lang="en">
      <JsonLd
        data={[
          articleSchema({
            title: "Nyelip! Game: How to Play, 4 Routes & Score Tips",
            description:
              "An English guide to NYELIP!, the viral Indonesian browser motorcycle game.",
            path: "/en/",
            section: "English guide",
            language: "en",
          }),
          faqSchema(enFaqs),
          breadcrumbSchema([{ name: "English guide", path: "/en/" }]),
        ]}
      />
      <ArticleHero
        crumbs={[{ label: "English guide" }]}
        kicker="Independent fan guide · updated 25 Dec 2026"
        title="Nyelip! Game: How to Play, 4 Routes & Score Tips"
        lead="NYELIP! is the Indonesian browser motorcycle game turning Jakarta traffic into a leaderboard challenge. Here is the fast English guide to playing, routes, scoring, and the prize."
        accent="blue"
        readingTime="5 min read"
      />
      <ArticleBody
        toc={[
          { id: "what", label: "What is Nyelip!?" },
          { id: "routes", label: "The four routes" },
          { id: "how-to-play", label: "How to play" },
          { id: "scoring", label: "Score & prize" },
          { id: "official", label: "Play the official game" },
          { id: "faq", label: "FAQ" },
        ]}
      >
        <Callout tone="info" title="Independent fan guide">
          <p>
            NyelipGuide is not affiliated with INSYNTIVE. We do not host or
            embed the game. Every play button below leads to the official{" "}
            <a
              href={OFFICIAL.tb}
              target="_blank"
              rel="noopener noreferrer"
            >
              insyntive.com
            </a>{" "}
            route page.
          </p>
        </Callout>

        <ContentSection id="what" title="What is Nyelip! game?">
          <p>
            <strong>NYELIP!</strong> is a free browser game made by Indonesian
            technology studio <strong>INSYNTIVE</strong>, founded by Dhany
            Indraswara. The title comes from the Indonesian word for slipping
            or weaving through traffic. Instead of a racetrack, you ride a
            motorcycle between slow-moving cars while protecting a score.
          </p>
          <p>
            It arrived on 22 December 2026 and went viral after being shared on
            X and Threads on 23 December. Within days the game grew from a
            Jakarta route to four cities, each with its own leaderboard. It
            runs on mobile and desktop browsers without a download or
            mandatory registration.
          </p>
        </ContentSection>

        <ContentSection id="routes" title="The four routes">
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>City</th>
                  <th>Route</th>
                  <th>Rp200,000 prize?</th>
                  <th>Official link</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Jakarta</td>
                  <td>TB Simatupang: Lebak Bulus → Pasar Rebo</td>
                  <td>Yes — all-time No. 1</td>
                  <td>
                    <a href={OFFICIAL.tb} target="_blank" rel="noopener noreferrer">
                      Play ↗
                    </a>
                  </td>
                </tr>
                <tr>
                  <td>Bandung</td>
                  <td>Kopo</td>
                  <td>No</td>
                  <td>
                    <a href={OFFICIAL.kopo} target="_blank" rel="noopener noreferrer">
                      Play ↗
                    </a>
                  </td>
                </tr>
                <tr>
                  <td>Surabaya</td>
                  <td>Bundaran Waru → Jalan Tunjungan</td>
                  <td>No</td>
                  <td>
                    <a
                      href={OFFICIAL.surabaya}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Play ↗
                    </a>
                  </td>
                </tr>
                <tr>
                  <td>Medan</td>
                  <td>Medan–Binjai</td>
                  <td>No</td>
                  <td>
                    <a href={OFFICIAL.medan} target="_blank" rel="noopener noreferrer">
                      Play ↗
                    </a>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            The Jakarta route uses OpenStreetMap data and is about 2.3 km long
            inside the game, according to INSYNTIVE&apos;s official page.
          </p>
        </ContentSection>

        <ContentSection id="how-to-play" title="How to play Nyelip!">
          <ol>
            <li>
              <strong>Open an official route.</strong> Pick a city on
              insyntive.com or switch from the route menu inside the game.
            </li>
            <li>
              <strong>Enter a nickname.</strong> Choose a polite name that you
              are happy to show on the leaderboard.
            </li>
            <li>
              <strong>Pick a motorcycle and camera.</strong> Each vehicle has
              four ratings: speed, acceleration, agility, and collision
              resistance. A rear view is easier for beginners.
            </li>
            <li>
              <strong>Press GAS!</strong> On desktop, the up arrow accelerates,
              the down arrow brakes, left and right steer, and V changes the
              camera. Press down again after stopping to reverse. On mobile,
              use the on-screen joystick.
            </li>
            <li>
              <strong>Finish and submit.</strong> Press Kirim Skor to send the
              result to that city&apos;s leaderboard.
            </li>
          </ol>
          <Callout tone="warning" title="Optional eye control">
            <p>
              NYELIP! also offers an optional “Mata” eye-tracking control
              using the front camera. It is not required. The official terms
              say the image is processed on-device and not saved. Users under
              18 need parental permission. Choosing a first-person camera does
              not by itself turn on eye control.
            </p>
          </Callout>
        </ContentSection>

        <ContentSection id="scoring" title="Score rules and the prize">
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Event</th>
                  <th>Effect</th>
                </tr>
              </thead>
              <tbody>
                {scoreRules.map(([event, effect]) => (
                  <tr key={event}>
                    <td>{event}</td>
                    <td>{effect}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            One red light costs as much time-value as 16.7 seconds of riding;
            a collision equals 8.3 seconds. Waiting 10 seconds at a red light
            costs 300 points of time, less than the immediate 500-point
            penalty for running it. Those are derived comparisons, not
            official statements.
          </p>
          <p>
            The official terms we read on 25 December 2026 state that the
            Rp200,000 prize goes to the all-time No. 1 on the TB Simatupang
            board as of 31 December 2026. Scores are replayed on the server;
            impossible scores may be hidden and cheating can lead to removal.
            The game or its leaderboards may change at any time.
          </p>
          <div className="hero-actions" style={{ marginTop: "21px" }}>
            <a
              href={OFFICIAL.tb}
              className="btn btn-primary"
              target="_blank"
              rel="noopener noreferrer"
            >
              Play TB Simatupang <ArrowUpRight />
            </a>
            <Link href="/skor-dan-hadiah/#kalkulator" className="btn btn-secondary">
              Score calculator (Indonesian)
            </Link>
          </div>
        </ContentSection>

        <ContentSection id="official" title="Play the official game">
          <p>
            There is no official download link we could verify. The game is
            designed to run directly in a browser. Avoid APKs or installers
            from unknown sites.
          </p>
          <div className="hero-actions">
            <a
              href={OFFICIAL.tb}
              className="btn btn-primary"
              target="_blank"
              rel="noopener noreferrer"
            >
              Jakarta <ArrowUpRight />
            </a>
            <a
              href={OFFICIAL.kopo}
              className="btn"
              target="_blank"
              rel="noopener noreferrer"
            >
              Bandung <ArrowUpRight />
            </a>
            <a
              href={OFFICIAL.surabaya}
              className="btn"
              target="_blank"
              rel="noopener noreferrer"
            >
              Surabaya <ArrowUpRight />
            </a>
            <a
              href={OFFICIAL.medan}
              className="btn"
              target="_blank"
              rel="noopener noreferrer"
            >
              Medan <ArrowUpRight />
            </a>
          </div>
        </ContentSection>

        <ContentSection id="faq" title="English FAQ">
          <FaqList items={enFaqs} />
        </ContentSection>

        <Callout tone="info" title="Need a landing page like this for your product?">
          <p>
            The maker of this site builds static SEO landing pages and
            microsites, starting at US$149.{" "}
            <Link href="/layanan/en/">See the English service brief →</Link>
          </p>
        </Callout>

        <section className="sources-block" id="sources">
          <h2>Sources</h2>
          <p className="sources-intro">
            Official route pages and Indonesian news reports from 24–25
            December 2026. The official page always takes precedence if terms
            change.
          </p>
          <SourceList
            sources={[
              SOURCES.officialTb,
              SOURCES.officialStats,
              SOURCES.merahputihFitur,
              SOURCES.medcomHow,
              SOURCES.inilahEmpatKota,
            ]}
          />
        </section>

        <ReadNext
          links={[
            {
              href: "/",
              label: "Panduan lengkap (Indonesia)",
              blurb: "Versi utama situs ini dalam bahasa Indonesia.",
              index: "ID",
            },
            {
              href: "/cara-main-game-nyelip/",
              label: "Kontrol lengkap",
              blurb: "Panduan kontrol dan mode Mata dalam bahasa Indonesia.",
              index: "ID",
            },
            {
              href: "/skor-dan-hadiah/",
              label: "Skor & kalkulator",
              blurb: "Aturan poin dan kalkulator dasar.",
              index: "ID",
            },
          ]}
        />
      </ArticleBody>
    </div>
  );
}
