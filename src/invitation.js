import React, { useEffect, useMemo, useState } from "react";
import {
  CalendarDays,
  MapPin,
  Menu,
  X,
  Heart,
  Copy,
  Check,
  Camera,
  Clock,
  Mail,
  ChevronDown,
  Flower2,
  ExternalLink,
} from "lucide-react";
import "./styles.css";

// EDIT THESE DETAILS before publishing your invitation.
const WEDDING = {
  date: "2026-12-20T10:00:00+05:30", // Replace with your exact wedding date and local time
  dateLabel: "20 December 2026",
  venue: "Your Wedding Venue",
  address: "Add your full venue address here",
  mapUrl: "https://maps.google.com/?q=Your+Wedding+Venue",
  email: "your-email@example.com",
  // Sample schedule and locations: replace these with your confirmed details.
  events: [
    {
      type: "THE PRE-WEDDING CELEBRATION",
      name: "Pre-Wedding Reception",
      date: "19 December 2026",
      start: "2026-12-19T18:00:00+05:30",
      time: "6:00 PM onwards",
      place: "Pre-Wedding Reception Venue",
      address: "Add the full pre-wedding reception address",
      mapUrl: "https://maps.google.com/?q=Pre-Wedding+Reception+Venue",
      note: "Let the celebrations begin with an evening of laughter and togetherness.",
    },
    {
      type: "THE CEREMONY",
      name: "Wedding Ceremony",
      date: "20 December 2026",
      start: "2026-12-20T10:00:00+05:30",
      time: "10:00 AM onwards",
      place: "Wedding Ceremony Venue",
      address: "Add the full wedding venue address",
      mapUrl: "https://maps.google.com/?q=Wedding+Ceremony+Venue",
      note: "Join us as we make our promises and begin our forever.",
    },
    {
      type: "THE EVENING CELEBRATION",
      name: "Evening Reception",
      date: "20 December 2026",
      start: "2026-12-20T19:00:00+05:30",
      time: "7:00 PM onwards",
      place: "Evening Reception Venue",
      address: "Add the full evening reception address",
      mapUrl: "https://maps.google.com/?q=Evening+Reception+Venue",
      note: "Dinner, music, dancing and memories to last a lifetime.",
    },
  ],
  photos: ["/images/5.jpeg", "/images/4.jpeg", "/images/6.jpeg"],
};

const Invitation = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [lightbox, setLightbox] = useState(null);
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [timeLeft, setTimeLeft] = useState({});

  useEffect(() => {
    const tick = () => {
      const diff = new Date(WEDDING.date).getTime() - Date.now();
      if (diff <= 0)
        return setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      setTimeLeft({
        days: Math.floor(diff / 86400000),
        hours: Math.floor(diff / 3600000) % 24,
        minutes: Math.floor(diff / 60000) % 60,
        seconds: Math.floor(diff / 1000) % 60,
      });
    };
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, []);

  const nav = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };
  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.prompt("Copy your invitation link:", window.location.href);
    }
  };

  const eventCalendarLink = (event) => {
    const start = new Date(event.start);
    const end = new Date(start.getTime() + 3 * 60 * 60 * 1000);
    const fmt = (d) =>
      d
        .toISOString()
        .replace(/[-:]/g, "")
        .replace(/\.\d{3}/, "");
    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(`Onish & Samantha — ${event.name}`)}&dates=${fmt(start)}/${fmt(end)}&details=${encodeURIComponent(event.note)}&location=${encodeURIComponent(event.address)}`;
  };

  return (
    <div className="site-shell">
      <header className="topbar">
        <a
          className="brand"
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            nav("home");
          }}
        >
          O <span>&</span> S
        </a>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {[
            ["Our Story", "story"],
            ["The Celebration", "events"],
            ["Gallery", "gallery"],
          ].map(([label, id]) => (
            <button key={id} onClick={() => nav(id)}>
              {label}
            </button>
          ))}
        </nav>
        <button
          className="menu-toggle"
          aria-label="Toggle menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-wash"></div>
          <div className="hero-content">
            <p className="eyebrow">
              <span></span> A CELEBRATION OF LOVE <span></span>
            </p>
            <p className="script small-script">Together with our families</p>
            <h1>
              Onish <i>&</i>
              <br />
              Samantha
            </h1>
            <p className="hero-sub">
              INVITE YOU TO CELEBRATE THE BEGINNING OF THEIR FOREVER
            </p>
            <div className="hero-date">
              <span></span>
              <strong>{WEDDING.dateLabel}</strong>
              <span></span>
            </div>
            <button className="round-link" onClick={() => nav("story")}>
              Discover our story <ChevronDown size={15} />
            </button>
          </div>
          <div className="hero-side-note">A LOVE STORY · EST. 2022</div>
          <div className="flower flower-one">✿</div>
          <div className="flower flower-two">❀</div>
        </section>

        <section className="countdown section-pad">
          <p className="eyebrow">THE COUNTDOWN BEGINS</p>
          <h2>
            Until we say <em>“I do”</em>
          </h2>
          <div className="timer">
            {[
              ["days", "Days"],
              ["hours", "Hours"],
              ["minutes", "Minutes"],
              ["seconds", "Seconds"],
            ].map(([key, label]) => (
              <div className="time-unit" key={key}>
                <strong>
                  {String(timeLeft[key] ?? "--").padStart(2, "0")}
                </strong>
                <span>{label}</span>
              </div>
            ))}
          </div>
          <p className="muted">Every moment brings us closer to forever.</p>
        </section>

        <section className="story section-pad" id="story">
          <div className="section-heading">
            <p className="eyebrow">HOW IT ALL BEGAN</p>
            <h2>
              Our little <em>love story</em>
            </h2>
            <p className="muted">
              A simple reply. A thousand conversations. One beautiful yes.
            </p>
          </div>
          <div className="story-grid">
            <div className="story-image">
              <img src="/images/3.jpeg" alt="Romantic couple holding hands" />
              <span className="image-caption">And so, our forever began</span>
            </div>
            <div className="timeline">
              <article>
                <span className="timeline-dot">01</span>
                <div>
                  <small>15 AUGUST 2022</small>
                  <h3>The first hello</h3>
                  <p>
                    It all started with a reply to an Instagram story. One
                    little message turned into daily conversations, endless
                    chats and calls we never wanted to end.
                  </p>
                </div>
              </article>
              <article>
                <span className="timeline-dot">02</span>
                <div>
                  <small>DECEMBER 2024</small>
                  <h3>The big question</h3>
                  <p>
                    A question that changed everything — “Will you marry me?”
                    And the answer was a beautiful yes.
                  </p>
                </div>
              </article>
              <article>
                <span className="timeline-dot">03</span>
                <div>
                  <small>DECEMBER 2026</small>
                  <h3>Our forever begins</h3>
                  <p>
                    Now, surrounded by the people we love, we're ready to begin
                    our greatest adventure yet.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="events section-pad" id="events">
          <div className="section-heading">
            <p className="eyebrow">SAVE THE DATE</p>
            <h2>
              Three moments, <em>one forever</em>
            </h2>
            <p className="muted">
              Join us for every chapter of our wedding celebrations.
            </p>
          </div>
          <div className="event-timeline">
            {WEDDING.events.map((event, i) => (
              <article className="event-timeline-item" key={event.name}>
                <div className="event-marker">
                  <span>{String(i + 1).padStart(2, "0")}</span>
                </div>
                <div className="event-panel">
                  <div className="event-panel-top">
                    <p className="eyebrow">{event.type}</p>
                    <span className="event-step">0{i + 1} / 03</span>
                  </div>
                  <h3>{event.name}</h3>
                  <div className="event-meta">
                    <span>
                      <CalendarDays size={16} />
                      {event.date}
                    </span>
                    <span>
                      <Clock size={16} />
                      {event.time}
                    </span>
                  </div>
                  <div className="event-location">
                    <MapPin size={17} />
                    <div>
                      <strong>{event.place}</strong>
                      <small>{event.address}</small>
                    </div>
                  </div>
                  <p className="event-note">{event.note}</p>
                  <div className="event-actions">
                    <a
                      className="event-action-button"
                      href={event.mapUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Get directions <ExternalLink size={13} />
                    </a>
                    <a
                      className="event-action-button"
                      href={eventCalendarLink(event)}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Add to calendar <CalendarDays size={13} />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="gallery section-pad" id="gallery">
          <div className="section-heading">
            <p className="eyebrow">A FEW FAVOURITE MOMENTS</p>
            <h2>
              Frames of <em>forever</em>
            </h2>
            <p className="muted">
              A little glimpse into our happiest chapters.
            </p>
          </div>
          <div className="gallery-grid">
            {WEDDING.photos.map((src, i) => (
              <button
                className={`gallery-photo photo-${i + 1}`}
                key={src}
                onClick={() => setLightbox(src)}
                aria-label={`Open gallery photo ${i + 1}`}
              >
                <img src={src} alt={`Wedding gallery moment ${i + 1}`} />
                <span>
                  <Camera size={17} />
                </span>
              </button>
            ))}
          </div>
          <p className="gallery-hint">Tap a photo to take a closer look</p>
        </section>

        <section className="closing">
          <p className="script">We can't wait to celebrate with you</p>
          <h2>With love,</h2>
          <div className="closing-names">
            Onish <i>&</i> Samantha
          </div>
          <button className="share-button" onClick={copyLink}>
            {copied ? <Check size={15} /> : <Copy size={15} />}{" "}
            {copied ? "Link copied" : "Share this invitation"}
          </button>
        </section>
      </main>
      <footer>
        <span>MADE WITH LOVE</span>
        <Heart size={13} fill="currentColor" />
        <span>ONISH & SAMANTHA · 2026</span>
      </footer>
      {lightbox && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightbox(null)}
        >
          <button className="lightbox-close" aria-label="Close photo">
            <X />
          </button>
          <img
            src={lightbox}
            alt="Enlarged wedding gallery"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
};

export default Invitation;
