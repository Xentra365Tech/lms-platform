import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Maximize2, X } from "lucide-react";
import campusPhoto from "../assets/school/hero-students.jpg";
import culturalPhoto from "../assets/school/news-cultural-nigeria.jpg";
import sportsPhoto from "../assets/school/news-sports.jpg";
import crechePhoto from "../assets/school/division-creche.jpg";
import roboticsPhoto from "../assets/school/news-robotics.jpg";
import sciencePhoto from "../assets/school/division-secondary.jpg";

type GalleryPhoto = {
  id: string;
  album: string;
  title: string;
  caption: string;
  image: string;
};

const ALBUMS = [
  {
    id: "cultural",
    category: "Events",
    title: "Culture & Heritage",
    image: culturalPhoto,
    imageAlt: "Nigerian community gathering in traditional dress",
  },
  {
    id: "sports",
    category: "Sports",
    title: "Sports & Movement",
    image: sportsPhoto,
    imageAlt: "Students racing on a track",
  },
  {
    id: "early-years",
    category: "Early Years",
    title: "Creche & Nursery",
    image: crechePhoto,
    imageAlt: "Teacher playing with young children",
  },
  {
    id: "stem",
    category: "STEM",
    title: "Science & Robotics",
    image: roboticsPhoto,
    imageAlt: "Small robotics model",
  },
];

const HIGHLIGHTS: GalleryPhoto[] = [
  {
    id: "campus-day",
    album: "early-years",
    title: "A School Day Begins",
    caption: "Students walking to school.",
    image: campusPhoto,
  },
  {
    id: "track-race",
    album: "sports",
    title: "Track & Field",
    caption: "A school track race.",
    image: sportsPhoto,
  },
  {
    id: "culture-dance",
    album: "cultural",
    title: "Culture & Heritage",
    caption: "A Nigerian community gathering.",
    image: culturalPhoto,
  },
  {
    id: "early-learning",
    album: "early-years",
    title: "Learning Through Play",
    caption: "A teacher and young learners.",
    image: crechePhoto,
  },
  {
    id: "robotics",
    album: "stem",
    title: "Robotics & Design",
    caption: "A robotics model.",
    image: roboticsPhoto,
  },
  {
    id: "science",
    album: "stem",
    title: "Science in Practice",
    caption: "A teacher guiding a science lesson.",
    image: sciencePhoto,
  },
];

export default function GalleryPage() {
  const [selectedAlbum, setSelectedAlbum] = useState("all");
  const [lightboxPhoto, setLightboxPhoto] = useState<GalleryPhoto | null>(null);
  const dialogRef = useRef<HTMLElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const visibleHighlights =
    selectedAlbum === "all"
      ? HIGHLIGHTS
      : HIGHLIGHTS.filter((photo) => photo.album === selectedAlbum);

  useEffect(() => {
    if (!lightboxPhoto) return;

    const previousFocus = document.activeElement;
    closeButtonRef.current?.focus();

    const handleDialogKeys = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setLightboxPhoto(null);
        return;
      }

      if (event.key !== "Tab" || !dialogRef.current) return;

      const focusableElements = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          "button:not([disabled]), a[href], input:not([disabled]), [tabindex]:not([tabindex='-1'])",
        ),
      );
      if (focusableElements.length === 0) return;

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    window.addEventListener("keydown", handleDialogKeys);
    return () => {
      window.removeEventListener("keydown", handleDialogKeys);
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) {
        previousFocus.focus();
      }
    };
  }, [lightboxPhoto]);

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-10 sm:space-y-10 sm:px-5 sm:py-12">
      <header>
        <p className="text-xs font-semibold text-slate-400">
          <Link to="/" className="hover:text-[#881337]">
            Home
          </Link>{" "}
          / Gallery
        </p>
        <h1 className="mt-2 text-3xl font-extrabold text-slate-900">
          Campus Gallery
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-500">
          Explore moments inspired by school life, learning, sports, and culture.
        </p>
      </header>

      <section aria-labelledby="gallery-albums-heading">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2
            id="gallery-albums-heading"
            className="text-base font-bold text-slate-900"
          >
            Photo Albums
          </h2>
          {selectedAlbum !== "all" && (
            <button
              type="button"
              onClick={() => setSelectedAlbum("all")}
              className="text-xs font-bold text-[#881337] hover:underline"
            >
              Show All Photos
            </button>
          )}
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ALBUMS.map((album) => {
            const active = selectedAlbum === album.id;
            return (
              <button
                key={album.id}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedAlbum(active ? "all" : album.id)}
                className={`overflow-hidden rounded-xl border bg-white text-left transition hover:shadow-sm ${
                  active
                    ? "border-2 border-[#881337]"
                    : "border-slate-200"
                }`}
              >
                <img
                  src={album.image}
                  alt={album.imageAlt}
                  className="aspect-4/3 w-full object-cover"
                />
                <div className="p-3.5">
                  <p className="text-xs font-bold uppercase text-[#881337]">
                    {album.category}
                  </p>
                  <h3 className="mt-1 text-sm font-bold text-slate-900">
                    {album.title}
                  </h3>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="gallery-highlights-heading">
        <h2
          id="gallery-highlights-heading"
          className="text-base font-bold text-slate-900"
        >
          {selectedAlbum === "all" ? "Selected Highlights" : "Album Highlights"}
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibleHighlights.map((photo) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setLightboxPhoto(photo)}
              className="group relative overflow-hidden rounded-xl border border-slate-200 bg-white text-left"
            >
              <img
                src={photo.image}
                alt={photo.title}
                className="aspect-4/3 w-full object-cover transition duration-300 group-hover:scale-105"
              />
              <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-linear-to-t from-black/75 to-transparent px-3.5 pb-3.5 pt-12 text-white">
                <span className="text-sm font-bold">{photo.title}</span>
                <Maximize2 size={16} className="mb-0.5 flex-none" />
              </span>
            </button>
          ))}
        </div>
      </section>

      {lightboxPhoto && (
        <div
          role="presentation"
          onClick={() => setLightboxPhoto(null)}
          className="fixed inset-0 z-50 grid place-items-center bg-black/80 p-3 sm:p-6"
        >
          <section
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="gallery-lightbox-title"
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-4xl overflow-hidden rounded-2xl bg-white shadow-xl"
          >
            <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-4 py-3 sm:px-5">
              <h2
                id="gallery-lightbox-title"
                className="text-sm font-bold text-slate-900"
              >
                {lightboxPhoto.title}
              </h2>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setLightboxPhoto(null)}
                aria-label="Close photo"
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
              >
                <X size={18} />
              </button>
            </div>
            <img
              src={lightboxPhoto.image}
              alt={lightboxPhoto.title}
              className="max-h-[70vh] w-full bg-slate-100 object-contain"
            />
            <div className="px-4 py-3 sm:px-5">
              <p className="text-sm text-slate-700">{lightboxPhoto.caption}</p>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
