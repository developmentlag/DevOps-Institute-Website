import { useEffect, useRef, useState } from "react";
import axios from "axios";
import Seo from "@/components/Seo";
import GbpPicture from "@/components/GbpPicture";
import { ALUMNI_REELS, getSiteOrigin } from "@/data/site";
import { attributionFormFields } from "@/lib/attribution";
import { trackGenerateLead } from "@/lib/analytics";
import {
  AGENDA,
  BUILD_DAY_ADDRESS,
  BUILD_DAY_CAMPUS_SITE,
  BUILD_DAY_CONFIG,
  BUILD_DAY_COURSE_NAME,
  BUILD_DAY_DATE,
  BUILD_DAY_DATE_ISO,
  BUILD_DAY_DESCRIPTION,
  BUILD_DAY_ENQUIRY_URL,
  BUILD_DAY_FAQS,
  BUILD_DAY_LANDMARK,
  BUILD_DAY_MAPS_URL,
  BUILD_DAY_PATH,
  BUILD_DAY_PHONE_DISPLAY,
  BUILD_DAY_PHONE_TEL,
  BUILD_DAY_RATING,
  BUILD_DAY_TESTIMONIALS,
  BUILD_DAY_TITLE,
  BUILD_DAY_WHATSAPP_LABEL,
  FOR_YOU,
  GALLERY_PHOTOS,
  HERO_PHOTO,
  MENTOR_STRIP,
  ROLE_OPTIONS,
  SEGMENTS,
  TRAINER,
  TRAINER_HELPING_PHOTO,
  BUILD_DAY_WHATSAPP_INTRO,
  buildDayWhatsAppUrl,
  isPaymentCheckout,
  orderedMissions,
  roleFromSegment,
  roleLabel,
  segmentFromSearch,
} from "@/data/buildDay";
import "./AgenticAiBuildDay.css";

function segmentNow() {
  if (typeof window === "undefined") return "general";
  return segmentFromSearch(window.location.search);
}

function pixelParams(segment) {
  return { value: 499, currency: "INR", content_category: segment };
}

function trackPixel(eventName, params) {
  const id = BUILD_DAY_CONFIG.metaPixelId;
  if (!id || typeof window.fbq !== "function") return;
  window.fbq("trackSingle", id, eventName, params);
}

function Check() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20 6 9 17l-5-5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Cross() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M18 6 6 18M6 6l12 12" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

function BookLink({ children, testId, className = "btn" }) {
  const payment = isPaymentCheckout();
  const href = payment ? BUILD_DAY_CONFIG.bookingUrl : "#book";
  return (
    <a
      className={className}
      href={href}
      data-testid={testId}
      onClick={(event) => {
        trackPixel("InitiateCheckout", pixelParams(segmentNow()));
        if (payment) return;
        event.preventDefault();
        document.getElementById("book")?.scrollIntoView({ behavior: "smooth", block: "start" });
      }}
    >
      {children}
    </a>
  );
}

function SectionCta({ testId }) {
  return (
    <div className="section-cta">
      <BookLink testId={testId}>Book My Seat — ₹499</BookLink>
    </div>
  );
}

function RegistrationForm({ segment }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [role, setRole] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(null);
  const sent = useRef(false);

  useEffect(() => {
    setRole(roleFromSegment(segment));
  }, [segment]);

  const submit = (event) => {
    event.preventDefault();
    if (isPaymentCheckout()) return;
    const nameTrimmed = name.trim();
    const phoneTrimmed = phone.trim();
    const phoneDigits = phoneTrimmed.replace(/\D/g, "");
    if (!nameTrimmed || nameTrimmed.length < 2) {
      setError("Please enter your full name.");
      return;
    }
    if (!phoneTrimmed || phoneDigits.length < 10 || !/^[+]?[0-9\s\-()]{10,20}$/.test(phoneTrimmed)) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }
    if (!ROLE_OPTIONS.some((option) => option.value === role)) {
      setError("Please choose your role.");
      return;
    }
    if (sent.current) return;
    sent.current = true;
    setError("");
    const pageUrl = window.location.href;
    const waUrl = buildDayWhatsAppUrl({ name: nameTrimmed, phone: phoneTrimmed, role, pageUrl });
    const currentSegment = segmentNow();
    trackPixel("Purchase", pixelParams(currentSegment));
    const opened = window.open(waUrl, "_blank", "noopener,noreferrer");
    setDone({ waUrl, name: nameTrimmed, opened: Boolean(opened) });
    const message = [BUILD_DAY_WHATSAPP_LABEL, `Role: ${roleLabel(role)}`, `Page: ${pageUrl}`].join("\n");
    axios
      .post(BUILD_DAY_ENQUIRY_URL, {
        name: nameTrimmed,
        phone: phoneTrimmed,
        email: "",
        course: BUILD_DAY_COURSE_NAME,
        message,
        source: BUILD_DAY_PATH,
        ...attributionFormFields(),
      })
      .then(() => {
        try {
          trackGenerateLead({ formSource: BUILD_DAY_PATH, course: BUILD_DAY_COURSE_NAME });
        } catch {
          /* analytics must not block WhatsApp */
        }
      })
      .catch(() => {
        /* WhatsApp is the registration. The enquiry post is the backup copy. */
      });
  };

  if (done) {
    return (
      <div className="form thanks" data-testid="build-day-success">
        <h3>Thank you, {done.name.split(" ")[0]}.</h3>
        <p>
          WhatsApp should be open with your details for {BUILD_DAY_DATE}. We'll confirm your seat there. If it didn't open, use the button below.
        </p>
        <a className="btn" href={done.waUrl} target="_blank" rel="noopener noreferrer" data-testid="build-day-whatsapp-followup">
          Open WhatsApp
        </a>
      </div>
    );
  }

  return (
    <form className="form" data-testid="build-day-form" onSubmit={submit} noValidate>
      <h3>Register your seat</h3>
      <p className="hint">We'll open WhatsApp with your name, phone and role so we can confirm {BUILD_DAY_DATE}.</p>
      <div className="fields">
        <label>
          Name
          <input
            name="name"
            autoComplete="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            data-testid="build-day-name"
            required
          />
        </label>
        <label>
          Phone
          <input
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            data-testid="build-day-phone"
            required
          />
        </label>
        <label>
          Role
          <select name="role" value={role} onChange={(event) => setRole(event.target.value)} data-testid="build-day-role" required>
            <option value="">Select your role</option>
            {ROLE_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
      </div>
      {error ? <p className="error">{error}</p> : null}
      <button className="btn" type="submit" data-testid="build-day-submit">
        Book My Seat — ₹499
      </button>
    </form>
  );
}

function AlumniVideos() {
  const [playing, setPlaying] = useState(null);
  return (
    <div className="reels">
      {ALUMNI_REELS.map((reel) => {
        const poster = `/agentic-ai-build-day/alumni-reel-${reel.id.toLowerCase()}.webp`;
        return (
          <article key={reel.id} className="reel">
            {playing === reel.id ? (
              <video src={reel.src} poster={poster} controls playsInline autoPlay preload="none" width="540" height="960" />
            ) : (
              <button type="button" onClick={() => setPlaying(reel.id)} aria-label={`Play ${reel.title}`}>
                <img src={poster} alt={reel.alt} width="540" height="960" loading="lazy" decoding="async" />
                <span className="reel-copy">
                  <strong>{reel.title}</strong>
                  <span>{reel.role}</span>
                </span>
              </button>
            )}
          </article>
        );
      })}
    </div>
  );
}

export default function AgenticAiBuildDay() {
  const [segment, setSegment] = useState("general");
  const [showBar, setShowBar] = useState(false);
  const payment = isPaymentCheckout();
  const copy = SEGMENTS[segment] || SEGMENTS.general;
  const missions = orderedMissions(segment);
  const origin = getSiteOrigin();
  const pageUrl = `${origin}${BUILD_DAY_PATH}`;

  useEffect(() => {
    window.BUILD_DAY_CONFIG = BUILD_DAY_CONFIG;
    setSegment(segmentNow());
    const id = BUILD_DAY_CONFIG.metaPixelId;
    if (id && typeof window.fbq === "function" && window.__doiPowaiMetaPixel !== id) {
      window.fbq("init", id);
      window.fbq("trackSingle", id, "PageView");
    }
    const onScroll = () => {
      const hero = document.getElementById("hero");
      setShowBar(hero ? hero.getBoundingClientRect().bottom < 1 : window.scrollY > 700);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: BUILD_DAY_TITLE,
        description: BUILD_DAY_DESCRIPTION,
        isPartOf: { "@type": "WebSite", name: "DevOps Institute Mumbai", url: origin },
        primaryImageOfPage: `${origin}${HERO_PHOTO.webp}`,
      },
      {
        "@type": "Event",
        name: "Agentic AI Build Day",
        description: BUILD_DAY_DESCRIPTION,
        startDate: BUILD_DAY_DATE_ISO,
        eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
        eventStatus: "https://schema.org/EventScheduled",
        image: `${origin}${HERO_PHOTO.webp}`,
        url: pageUrl,
        location: {
          "@type": "Place",
          name: "DevOps Institute Mumbai, Thane West",
          telephone: BUILD_DAY_PHONE_DISPLAY,
          address: {
            "@type": "PostalAddress",
            streetAddress: "2nd Floor, Awfis, Kalpataru Prime, Nehru Nagar, Wagle Industrial Estate",
            addressLocality: "Thane West",
            addressRegion: "Maharashtra",
            postalCode: "400604",
            addressCountry: "IN",
          },
        },
        organizer: {
          "@type": "EducationalOrganization",
          name: "DevOps Institute Mumbai",
          legalName: "IVYTECH INSTITUTE LLP",
          url: origin,
          telephone: BUILD_DAY_PHONE_DISPLAY,
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: BUILD_DAY_FAQS.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: { "@type": "Answer", text: faq.a },
        })),
      },
    ],
  };

  return (
    <div className="build-day">
      <Seo
        title={BUILD_DAY_TITLE}
        description={BUILD_DAY_DESCRIPTION}
        image={HERO_PHOTO.webp}
        canonicalPath={BUILD_DAY_PATH}
        jsonLd={jsonLd}
        siteName="DevOps Institute Mumbai"
      />
      {typeof document === "undefined" ? (
        <link
          rel="preload"
          as="image"
          type="image/avif"
          href={HERO_PHOTO.avif}
          imageSrcSet={HERO_PHOTO.avifSrcSet}
          imageSizes="(min-width: 900px) 520px, 100vw"
          fetchPriority="high"
        />
      ) : null}

      <div className="strip">Offline · Thane · {BUILD_DAY_DATE} · 10am–2pm · 35 seats</div>
      <div className="brand">
        <a className="brand-id" href="/">
          <img className="brand-logo" src="/logo-color.png" alt="" width="40" height="40" />
          <span className="brand-name">
            <b>DevOps Institute Mumbai</b>
            <span>DIM Build Club</span>
          </span>
        </a>
        <div className="brand-actions">
          <div className="brand-call">
            <a href={BUILD_DAY_PHONE_TEL} data-testid="build-day-header-call">
              Call<span className="brand-call-number"> {BUILD_DAY_PHONE_DISPLAY}</span>
            </a>
            <a href={BUILD_DAY_WHATSAPP_INTRO} target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a>
          </div>
          <BookLink testId="build-day-header-book" className="btn btn-header">
            Book My Seat — ₹499
          </BookLink>
        </div>
      </div>

      <section className="hero" id="hero">
        <div className="hero-text">
          <div className="eyebrow">
            <i />
            <span>{copy.eyebrow}</span>
          </div>
          <h1>
            Stop being the person AI replaces. <em>Be the person who builds it.</em>
          </h1>
          <p className="sub">{copy.sub}</p>
          <BookLink testId="build-day-book">Book My Seat — ₹499</BookLink>
          <div className="trust">
            <span>
              <a href={BUILD_DAY_RATING.href} target="_blank" rel="noopener noreferrer">
                {BUILD_DAY_RATING.value} from {BUILD_DAY_RATING.count} Google reviews
              </a>
            </span>
            <span>Working agent or your ₹499 back</span>
          </div>
        </div>
        <div className="hero-pic">
          <div className="pic r43">
            <GbpPicture photo={HERO_PHOTO} priority sizes="(min-width: 900px) 520px, 100vw" />
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="wrap">
          <p className="label">How it works</p>
          <h2 className="h2">Three steps. One Sunday.</h2>
          <div className="row" style={{ marginTop: 28 }}>
            <div className="step">
              <div className="num">1</div>
              <h3>Book your seat</h3>
              <p>₹499, takes 30 seconds.</p>
            </div>
            <div className="step">
              <div className="num">2</div>
              <h3>Show up Sunday at 10 with your laptop</h3>
              <p>We send setup steps after you book.</p>
            </div>
            <div className="step">
              <div className="num">3</div>
              <h3>Leave with a working AI agent</h3>
              <p>Running on your machine, yours to keep. Lunch is on us.</p>
            </div>
          </div>
          <SectionCta testId="build-day-after-steps" />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2 className="h2" style={{ marginTop: 0, maxWidth: "18em" }}>
            This isn't a webinar. You won't be watching slides.
          </h2>
          <div className="row" style={{ marginTop: 28, alignItems: "center" }}>
            <div className="points">
              <div className="point">
                <div className="ic">
                  <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
                    <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <rect x="3" y="4" width="18" height="12" rx="2" />
                      <path d="M2 20h20" />
                    </g>
                  </svg>
                </div>
                <div>
                  <h3>You build, you don't just watch.</h3>
                  <p>Laptop open within the first 15 minutes.</p>
                </div>
              </div>
              <div className="point">
                <div className="ic">
                  <Check />
                </div>
                <div>
                  <h3>A trainer next to you.</h3>
                  <p>Stuck? Raise your hand. Someone walks over.</p>
                </div>
              </div>
              <div className="point">
                <div className="ic">
                  <Check />
                </div>
                <div>
                  <h3>One room, three roles.</h3>
                  <p>Testers, support engineers and developers building side by side, the way real AI teams work.</p>
                </div>
              </div>
              <div className="point">
                <div className="ic">
                  <Check />
                </div>
                <div>
                  <h3>You leave with proof.</h3>
                  <p>A working agent you can demo in your next interview.</p>
                </div>
              </div>
            </div>
            <div className="side-pic">
              <div className="pic r43 helping">
                <img
                  src={TRAINER_HELPING_PHOTO.src}
                  alt={TRAINER_HELPING_PHOTO.alt}
                  width={TRAINER_HELPING_PHOTO.width}
                  height={TRAINER_HELPING_PHOTO.height}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
          </div>
          <SectionCta testId="build-day-after-webinar" />
        </div>
      </section>

      <section className="section alt">
        <div className="wrap">
          <p className="label">One room, three missions</p>
          <h2 className="h2" style={{ maxWidth: "20em" }}>
            Everyone builds the core agent. Then you pick your mission.
          </h2>
          <div className="core">
            <b>FIRST HALF · EVERYONE</b>
            <span>Build the same core AI agent together, step by step.</span>
          </div>
          <div className="split" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24">
              <path d="M12 4v16M6 14l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <p className="pick">SECOND HALF · PICK YOUR MISSION</p>
          <div className="row">
            {missions.map((mission) => (
              <article key={mission.id} className={segment === mission.id ? "mission hi" : "mission"}>
                <div className="top">
                  <span className="role">{mission.role}</span>
                  <span className="badge">Your mission</span>
                </div>
                <h3>{mission.title}</h3>
                <ul className="ticks">
                  {mission.points.map((point) => (
                    <li key={point}>
                      <Check />
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="keepup">
            <strong>No prior AI experience needed.</strong> If you've written any script or query in any language, you'll keep up.
          </p>
          <SectionCta testId="build-day-after-missions" />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2 className="h2" style={{ marginTop: 0 }}>
            Is this for you?
          </h2>
          <div className="row" style={{ marginTop: 24 }}>
            <div className="fit">
              <h3>This is for you if</h3>
              <ul className="ticks">
                {FOR_YOU[segment].map((item) => (
                  <li key={item}>
                    <Check />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="nofit">
              <h3>This isn't for you if</h3>
              <ul className="ticks no">
                <li>
                  <Cross />
                  You already build AI agents at work
                </li>
                <li>
                  <Cross />
                  You want a certificate to collect, not a skill to use
                </li>
              </ul>
            </div>
          </div>
          <SectionCta testId="build-day-after-fit" />
        </div>
      </section>

      <section className="section dark">
        <div className="wrap-narrow">
          <p className="label">What happens if you wait</p>
          <p className="wait">AI won't replace testers, support engineers or developers. People who use AI will replace people who don't.</p>
          <p className="wait-sub">You've already seen it in the job listings. The question is which side you're on by your next appraisal.</p>
          <SectionCta testId="build-day-after-wait" />
        </div>
      </section>

      <section className="section">
        <div className="wrap-narrow">
          <p className="label">The day</p>
          <h2 className="h2">
            <time dateTime={BUILD_DAY_DATE_ISO}>{BUILD_DAY_DATE}</time>, 10 AM to 2 PM
          </h2>
          <div className="day">
            {AGENDA.map(([time, label, tag]) => (
              <div className="slot" key={time}>
                <time>{time}</time>
                <span>
                  {tag ? <strong>{label}</strong> : label}
                  {tag ? <span className="tag">{tag}</span> : null}
                </span>
              </div>
            ))}
          </div>
          <SectionCta testId="build-day-after-agenda" />
        </div>
      </section>

      <section className="section alt">
        <div className="wrap-narrow stack">
          <div className="trainer">
            <img
              className="trainer-photo"
              src={`/mentors/${TRAINER.slug}.jpg`}
              alt={`${TRAINER.name} portrait`}
              width="100"
              height="100"
              loading="lazy"
              decoding="async"
            />
            <div>
              <p className="label">Your trainer</p>
              <h2>{TRAINER.name}</h2>
              <p className="bio">{TRAINER.headline}</p>
              <p className="bio">{TRAINER.detail}</p>
              <p className="bio">
                <a href={TRAINER.linkedin} target="_blank" rel="noopener nofollow">
                  {TRAINER.name} on LinkedIn
                </a>
              </p>
            </div>
          </div>
          <div>
            <p className="label">Also on the mentor bench</p>
            <div className="mentor-strip" style={{ marginTop: 10 }}>
              {MENTOR_STRIP.map((mentor) => (
                <a key={mentor.slug} className="mentor-chip" href={mentor.linkedin} target="_blank" rel="noopener nofollow">
                  <img src={`/mentors/${mentor.slug}.jpg`} alt="" width="100" height="100" loading="lazy" decoding="async" />
                  <span>
                    <b>{mentor.name}</b>
                    <span>{mentor.headline}</span>
                  </span>
                </a>
              ))}
            </div>
          </div>
          <p className="note">
            <strong>About the 1:30 slot:</strong> we'll spend 20 minutes on what a career in AI engineering looks like and our full program. If it's not for you, no problem. You still leave with a working agent, everything you built, and a full stomach.
          </p>
          <SectionCta testId="build-day-after-trainer" />
        </div>
      </section>

      <section className="section">
        <div className="promise">
          <div className="seal">
            <span>WORKING AGENT</span>
            <span>OR</span>
            <strong>₹499</strong>
            <span>BACK</span>
          </div>
          <div>
            <p className="label">The walk-out promise</p>
            <h2>If you don't leave with a working agent, we refund your ₹499 before you walk out.</h2>
            <p className="plain">No forms. No questions.</p>
          </div>
        </div>
        <div className="wrap">
          <SectionCta testId="build-day-after-promise" />
        </div>
      </section>

      <section className="section alt">
        <div className="wrap">
          <h2 className="h2" style={{ marginTop: 0 }}>
            From people who sat in this room
          </h2>
          <p className="source-note">
            Published student stories from DevOps Institute classrooms. Names and words are unchanged from this site.
          </p>
          <div className="row" style={{ marginTop: 22 }}>
            {BUILD_DAY_TESTIMONIALS.map((item) => (
              <figure className="quote" key={item.name}>
                <div className="stars" aria-label={`${item.rating} out of 5 stars`}>
                  {"★".repeat(item.rating)}
                </div>
                <blockquote>“{item.quote}”</blockquote>
                <figcaption>
                  <b>{item.name}</b>
                  <br />
                  {item.role} · {item.company}
                </figcaption>
              </figure>
            ))}
          </div>
          <h3 className="h2" style={{ marginTop: 36, fontSize: 28 }}>
            Alumni, on video
          </h3>
          <AlumniVideos />
          <div className="row" style={{ marginTop: 18 }}>
            {GALLERY_PHOTOS.map((photo) => (
              <div className="pic r43" key={photo.id} style={{ flex: "1 1 240px" }}>
                <GbpPicture photo={photo} sizes="(min-width: 900px) 320px, 100vw" />
              </div>
            ))}
          </div>
          <SectionCta testId="build-day-after-stories" />
        </div>
      </section>

      <section className="section">
        <div className="wrap-narrow">
          <h2 className="h2" style={{ margin: "0 0 8px" }}>
            Questions
          </h2>
          {BUILD_DAY_FAQS.map((faq) => (
            <details className="faq" key={faq.q}>
              <summary>
                {faq.q}
                <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </summary>
              <p>
                {faq.a}{" "}
                {faq.q.startsWith("Where") ? (
                  <a href={BUILD_DAY_MAPS_URL} target="_blank" rel="noopener noreferrer">
                    Open in Google Maps
                  </a>
                ) : null}
              </p>
            </details>
          ))}
          <SectionCta testId="build-day-after-faq" />
        </div>
      </section>

      <section className="final dark" id="book">
        <div className="inner">
          <h2>35 seats. One Sunday. One working AI agent.</h2>
          {payment ? <BookLink testId="build-day-pay">Book My Seat — ₹499</BookLink> : <RegistrationForm segment={segment} />}
          <p className="fine">
            {BUILD_DAY_DATE} · 10 AM to 2 PM · Wagle Industrial Estate, Thane West · Lunch included · Working agent or your ₹499 back
          </p>
          <div className="contact-row">
            <a href={BUILD_DAY_PHONE_TEL} data-testid="build-day-call">
              Call {BUILD_DAY_PHONE_DISPLAY}
            </a>
            <a href={BUILD_DAY_WHATSAPP_INTRO} target="_blank" rel="noopener noreferrer" data-testid="build-day-whatsapp">
              WhatsApp {BUILD_DAY_PHONE_DISPLAY}
            </a>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="wrap">
          <span>DevOps Institute Mumbai · IVYTECH INSTITUTE LLP</span>
          <span>
            {BUILD_DAY_ADDRESS}. Landmark: {BUILD_DAY_LANDMARK}.{" "}
            <a href={BUILD_DAY_PHONE_TEL}>{BUILD_DAY_PHONE_DISPLAY}</a>
            {" · "}
            <a href={BUILD_DAY_WHATSAPP_INTRO} target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a>
            {" · "}
            <a href={BUILD_DAY_MAPS_URL} target="_blank" rel="noopener noreferrer">
              Google Maps
            </a>
            {" · "}
            <a href={BUILD_DAY_CAMPUS_SITE}>Thane campus</a>
          </span>
        </div>
      </footer>

      <div className={showBar ? "mbar show" : "mbar"}>
        <span>{BUILD_DAY_DATE} · Thane · ₹499</span>
        <BookLink testId="build-day-sticky-book" className="btn">
          Book My Seat — ₹499
        </BookLink>
      </div>
    </div>
  );
}
