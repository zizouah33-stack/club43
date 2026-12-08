import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { useLocation } from 'react-router-dom';

const SESSION_KEY = 'elmassar-homepage-announcements-seen';

const ANNOUNCEMENTS = [
  {
    image: '/WhatsApp_Image_2026-12-08_at_10.48.12.jpeg',
    href: 'https://ctfmila.dpdns.org/',
    alt: 'إعلان المسابقة الولائية للأمن السيبراني تحدي المسار',
  },
  {
    image: '/Inspiring_Moubtakir_E-Learning_Platform.png',
    href: 'https://mobtakirdz.dpdns.org/',
    alt: 'إعلان منصة مبتكر للتعلم',
  },
] as const;

const EXCLUDED_PATHS = ['/login', '/reset-password', '/join', '/account', '/setup'];

function canShowOnPath(pathname: string) {
  return pathname === '/' && !EXCLUDED_PATHS.some((path) => pathname.startsWith(path));
}

export default function HomepageAnnouncements() {
  const { pathname } = useLocation();
  const [announcementIndex, setAnnouncementIndex] = useState<number | null>(null);

  useEffect(() => {
    if (!canShowOnPath(pathname) || sessionStorage.getItem(SESSION_KEY)) return;
    setAnnouncementIndex(0);
  }, [pathname]);

  const closeAnnouncement = () => {
    if (announcementIndex === null) return;
    if (announcementIndex < ANNOUNCEMENTS.length - 1) {
      setAnnouncementIndex(announcementIndex + 1);
      return;
    }
    sessionStorage.setItem(SESSION_KEY, '1');
    setAnnouncementIndex(null);
  };

  const currentAnnouncement = announcementIndex === null ? null : ANNOUNCEMENTS[announcementIndex];

  return (
    <AnimatePresence>
      {currentAnnouncement && canShowOnPath(pathname) && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-center justify-center overflow-y-auto bg-[#061426]/80 p-4 backdrop-blur-sm sm:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          role="dialog"
          aria-modal="true"
          aria-label="إعلان من نادي المسار"
        >
          <motion.div
            className="relative flex max-h-[calc(100svh-2rem)] max-w-[min(94vw,900px)] items-center justify-center sm:max-h-[calc(100svh-4rem)]"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
          >
            <button
              type="button"
              onClick={closeAnnouncement}
              className="absolute -right-2 -top-2 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/70 bg-navy text-white shadow-xl transition hover:scale-105 hover:bg-blue focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/60"
              aria-label={announcementIndex === 0 ? 'إغلاق الإعلان الأول' : 'إغلاق الإعلان'}
            >
              <X size={22} strokeWidth={2.5} />
            </button>
            <a
              href={currentAnnouncement.href}
              className="block max-h-[calc(100svh-2rem)] overflow-hidden rounded-2xl bg-navy shadow-2xl shadow-black/40 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-gold sm:max-h-[calc(100svh-4rem)]"
              aria-label={`فتح ${currentAnnouncement.alt}`}
            >
              <img
                src={currentAnnouncement.image}
                alt={currentAnnouncement.alt}
                className="block max-h-[calc(100svh-2rem)] w-auto max-w-[94vw] object-contain sm:max-h-[calc(100svh-4rem)] sm:max-w-[min(90vw,900px)]"
              />
            </a>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
