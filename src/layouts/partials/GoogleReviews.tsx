import { useCallback, useEffect, useRef, useState } from "react";

const googleReviews = [
  {
    name: "Elmin König",
    initials: "EK",
    date: "Google Rezension",
    text: "TOP",
  },
  {
    name: "Cedric Rodriguez",
    initials: "CR",
    date: "Google Rezension",
    text: "Sehr professionelle und unkomplizierte Zusammenarbeit. Meine Website wurde genau nach meinen Vorstellungen umgesetzt und sieht hervorragend aus. Wünsche und Anpassungen wurden schnell umgesetzt, die Kommunikation war stets freundlich und …",
  },
  {
    name: "Monika Smajovic",
    initials: "MS",
    date: "Google Rezension",
    text: "Bisher die beste Qualität und der beste Logo-Druck🥰 Danke🌺",
  },
  {
    name: "Mahir M",
    initials: "MM",
    date: "Google Rezension",
    text: "Ich empfehle die Firma Codepixel aufgrund ihrer kompetenten Beratung und der entsprechenden massgeschneiderten Umsetzung!",
  },
  {
    name: "E. Z.",
    initials: "EZ",
    date: "Google Rezension",
    text: "Das Unternehmen ist sehr empfehlenswert! Nettes Team und die Qualität hat mich überzeugt!",
  },
];

const GOOGLE_REVIEWS_URL =
  "https://maps.app.goo.gl/H9zevi8WLTnGq6Da6?g_st=ic";

// Farben wie bei Google-Profilbildern ohne Foto
const AVATAR_COLORS = ["#1a73e8", "#e8710a", "#188038", "#a142f4", "#d93025", "#12b5cb"];

const GoogleLogo = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
    <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
    <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
    <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
    <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
  </svg>
);

const Stars = ({ size = 18 }: { size?: number }) => (
  <div className="flex gap-0.5" aria-label="5 von 5 Sternen">
    {Array.from({ length: 5 }).map((_, i) => (
      <svg key={i} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
        <path fill="#fbbc04" d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
      </svg>
    ))}
  </div>
);

const GoogleReviews = () => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [page, setPage] = useState(0);
  const [pages, setPages] = useState(1);

  const measure = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const total = Math.max(1, Math.round(el.scrollWidth / el.clientWidth));
    setPages(total);
    setPage(Math.min(total - 1, Math.round(el.scrollLeft / el.clientWidth)));
  }, []);

  const scrollBy = useCallback((dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-review]");
    const step = card ? card.offsetWidth + 16 : el.clientWidth;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
    const atStart = el.scrollLeft <= 4;
    if (dir === 1 && atEnd) el.scrollTo({ left: 0, behavior: "smooth" });
    else if (dir === -1 && atStart) el.scrollTo({ left: el.scrollWidth, behavior: "smooth" });
    else el.scrollBy({ left: dir * step, behavior: "smooth" });
  }, []);

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => scrollBy(1), 5000);
    return () => window.clearInterval(timer);
  }, [paused, scrollBy]);

  return (
    <section className="relative overflow-hidden" aria-labelledby="google-reviews-title">
      <div className="main-container">
        <div className="container">
          <div className="container-padding-y px-1 sm:px-8">
            <div className="mx-auto mb-10 max-w-3xl text-center">
              <span
                className="mb-5 inline-flex rounded-full border px-5 py-2 text-sm font-medium"
                style={{
                  borderColor: "rgba(255, 170, 0, 0.62)",
                  color: "#ffae00",
                  background: "rgba(255, 153, 0, 0.06)",
                }}
              >
                Google Rezensionen
              </span>
              <h2
                id="google-reviews-title"
                className="mb-4 text-3xl font-semibold text-text sm:text-4xl lg:text-5xl"
              >
                Das sagen unsere <span className="heading-script-accent">Kunden</span>
              </h2>
            </div>

            {/* Zusammenfassung wie im Google-Widget */}
            <div className="mb-8 flex flex-wrap items-center justify-center gap-3 text-text">
              <GoogleLogo size={26} />
              <span className="text-lg font-semibold">Ausgezeichnet</span>
              <Stars size={20} />
              <a
                href={GOOGLE_REVIEWS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-gray underline-offset-4 hover:underline"
              >
                Bewertungen auf Google
              </a>
            </div>

            <div
              className="relative"
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              onFocus={() => setPaused(true)}
              onBlur={() => setPaused(false)}
              onTouchStart={() => setPaused(true)}
            >
              <div
                ref={trackRef}
                onScroll={measure}
                className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                aria-label="Google Rezensionen"
              >
                {googleReviews.map((review, index) => (
                  <article
                    key={review.name}
                    data-review
                    className="flex w-[85%] shrink-0 snap-start flex-col rounded-xl bg-white p-5 text-left shadow-[0_1px_3px_rgba(0,0,0,0.3)] sm:w-[calc((100%-1rem)/2)] lg:w-[calc((100%-2rem)/3)]"
                    style={{ fontFamily: "Roboto, Arial, sans-serif", color: "#202124" }}
                  >
                    <div className="mb-3 flex items-center gap-3">
                      <div
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-lg font-medium text-white"
                        style={{ background: AVATAR_COLORS[index % AVATAR_COLORS.length] }}
                        aria-hidden="true"
                      >
                        {review.name.trim().charAt(0)}
                      </div>
                      <div className="min-w-0">
                        <h3 className="m-0 truncate text-[15px] font-medium leading-tight" style={{ color: "#202124" }}>
                          {review.name}
                        </h3>
                        <p className="m-0 text-[13px]" style={{ color: "#70757a" }}>
                          {review.date}
                        </p>
                      </div>
                      <div className="ml-auto">
                        <GoogleLogo size={20} />
                      </div>
                    </div>
                    <Stars size={16} />
                    <p className="mt-3 mb-0 text-[14px] leading-relaxed" style={{ color: "#3c4043" }}>
                      {review.text}
                    </p>
                  </article>
                ))}
              </div>

              <button
                type="button"
                onClick={() => scrollBy(-1)}
                className="absolute top-1/2 -left-2 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white text-xl text-[#202124] shadow-md transition hover:scale-105 sm:flex lg:-left-5"
                aria-label="Vorherige Rezensionen"
              >
                ‹
              </button>
              <button
                type="button"
                onClick={() => scrollBy(1)}
                className="absolute top-1/2 -right-2 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white text-xl text-[#202124] shadow-md transition hover:scale-105 sm:flex lg:-right-5"
                aria-label="Nächste Rezensionen"
              >
                ›
              </button>
            </div>

            {pages > 1 && (
              <div className="mt-6 flex items-center justify-center gap-2" aria-hidden="true">
                {Array.from({ length: pages }).map((_, i) => (
                  <span
                    key={i}
                    className="h-2 rounded-full transition-all duration-300"
                    style={{
                      width: i === page ? "22px" : "8px",
                      background: i === page ? "#ffae00" : "rgba(255,255,255,0.24)",
                    }}
                  />
                ))}
              </div>
            )}

            <div className="mt-7 text-center">
              <a
                href={GOOGLE_REVIEWS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-semibold transition hover:opacity-80"
                style={{ color: "#ffae00" }}
              >
                Alle Rezensionen bei Google ansehen
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GoogleReviews;
