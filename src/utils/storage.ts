import { DEFAULT_EBOOKS, DEFAULT_INSTITUTE_DATA } from '../data/defaultData';
import { EbookItem, InstituteData } from '../types';

const STORAGE_KEY = 'jit_home_data_v2';
const EBOOKS_STORAGE_KEY = 'jit_ebooks_v3';

export function loadInstituteData(): InstituteData {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return DEFAULT_INSTITUTE_DATA;
    }
    const parsed = JSON.parse(raw) as Partial<InstituteData>;
    return normalizeData(parsed);
  } catch {
    return DEFAULT_INSTITUTE_DATA;
  }
}

export function normalizeData(parsed: Partial<InstituteData>): InstituteData {
  return {
    branding: {
      customLogoUrl: parsed.branding?.customLogoUrl ?? DEFAULT_INSTITUTE_DATA.branding.customLogoUrl,
      instituteName:
        parsed.branding?.instituteName?.trim() || DEFAULT_INSTITUTE_DATA.branding.instituteName,
      instituteSubtitle:
        parsed.branding?.instituteSubtitle?.trim() ||
        DEFAULT_INSTITUTE_DATA.branding.instituteSubtitle,
    },
    hero: {
      headline: parsed.hero?.headline?.trim() || DEFAULT_INSTITUTE_DATA.hero.headline,
      subheadline: parsed.hero?.subheadline?.trim() || DEFAULT_INSTITUTE_DATA.hero.subheadline,
      primaryCtaText:
        parsed.hero?.primaryCtaText?.trim() || DEFAULT_INSTITUTE_DATA.hero.primaryCtaText,
      secondaryCtaText:
        parsed.hero?.secondaryCtaText?.trim() || DEFAULT_INSTITUTE_DATA.hero.secondaryCtaText,
      trustItems:
        Array.isArray(parsed.hero?.trustItems) && parsed.hero.trustItems.length > 0
          ? parsed.hero.trustItems
          : DEFAULT_INSTITUTE_DATA.hero.trustItems,
      mediaType: parsed.hero?.mediaType === 'video' ? 'video' : 'image',
      heroImageUrl: parsed.hero?.heroImageUrl?.trim() || DEFAULT_INSTITUTE_DATA.hero.heroImageUrl,
      heroVideoUrl: parsed.hero?.heroVideoUrl?.trim() || DEFAULT_INSTITUTE_DATA.hero.heroVideoUrl,
      mediaCaption: parsed.hero?.mediaCaption?.trim() || DEFAULT_INSTITUTE_DATA.hero.mediaCaption,
    },
    portals:
      Array.isArray(parsed.portals) && parsed.portals.length > 0
        ? parsed.portals.map((p, idx) => {
            const fallback =
              DEFAULT_INSTITUTE_DATA.portals[idx] ?? DEFAULT_INSTITUTE_DATA.portals[0];
            const rawUrl = p.url?.trim() || fallback.url;
            const migratedUrl =
              p.id === 'test-knowledge' &&
              rawUrl === 'https://jitcomputer.ct.ws/test-your-knowledge/'
                ? fallback.url
                : rawUrl;
            return {
              id: p.id || fallback.id,
              title: p.title?.trim() || fallback.title,
              description: p.description?.trim() ?? fallback.description,
              url: migratedUrl,
            };
          })
        : DEFAULT_INSTITUTE_DATA.portals,
    campusShowcase: {
      sectionTitle:
        parsed.campusShowcase?.sectionTitle?.trim() ||
        DEFAULT_INSTITUTE_DATA.campusShowcase.sectionTitle,
      storefrontImageUrl:
        parsed.campusShowcase?.storefrontImageUrl?.trim() ||
        DEFAULT_INSTITUTE_DATA.campusShowcase.storefrontImageUrl,
      locationBadge:
        parsed.campusShowcase?.locationBadge?.trim() ||
        DEFAULT_INSTITUTE_DATA.campusShowcase.locationBadge,
      bentoCards:
        Array.isArray(parsed.campusShowcase?.bentoCards) &&
        parsed.campusShowcase.bentoCards.length > 0
          ? parsed.campusShowcase.bentoCards.map((card, idx) => ({
              id: card.id || `bento-${idx + 1}`,
              title:
                card.title?.trim() ||
                DEFAULT_INSTITUTE_DATA.campusShowcase.bentoCards[idx % 4].title,
              subtitle:
                card.subtitle?.trim() ??
                DEFAULT_INSTITUTE_DATA.campusShowcase.bentoCards[idx % 4].subtitle,
              icon:
                card.icon || DEFAULT_INSTITUTE_DATA.campusShowcase.bentoCards[idx % 4].icon,
              imageUrl: card.imageUrl?.trim() || '',
              cardStyle:
                card.cardStyle === 'white-elevated' || card.cardStyle === 'navy-gradient'
                  ? card.cardStyle
                  : DEFAULT_INSTITUTE_DATA.campusShowcase.bentoCards[idx % 4].cardStyle,
            }))
          : DEFAULT_INSTITUTE_DATA.campusShowcase.bentoCards,
      welcomeHeading:
        parsed.campusShowcase?.welcomeHeading?.trim() ||
        DEFAULT_INSTITUTE_DATA.campusShowcase.welcomeHeading,
      welcomeDescription:
        parsed.campusShowcase?.welcomeDescription?.trim() ||
        DEFAULT_INSTITUTE_DATA.campusShowcase.welcomeDescription,
      ratingText:
        parsed.campusShowcase?.ratingText?.trim() ||
        DEFAULT_INSTITUTE_DATA.campusShowcase.ratingText,
      ctaLabel:
        parsed.campusShowcase?.ctaLabel?.trim() ||
        DEFAULT_INSTITUTE_DATA.campusShowcase.ctaLabel,
    },
    features: Array.isArray(parsed.features) ? parsed.features : DEFAULT_INSTITUTE_DATA.features,
    contact: {
      phone: parsed.contact?.phone?.trim() || DEFAULT_INSTITUTE_DATA.contact.phone,
      whatsappNumber:
        parsed.contact?.whatsappNumber?.trim() ||
        parsed.contact?.phone?.trim() ||
        DEFAULT_INSTITUTE_DATA.contact.whatsappNumber,
      email: parsed.contact?.email?.trim() || DEFAULT_INSTITUTE_DATA.contact.email,
      address:
        !parsed.contact?.address?.trim() ||
        parsed.contact.address.trim() ===
          'JIT Computer Training Institute (Jharna Institute of Technology), Main Campus'
          ? DEFAULT_INSTITUTE_DATA.contact.address
          : parsed.contact.address.trim(),
      timings:
        !parsed.contact?.timings?.trim() ||
        parsed.contact.timings.trim() === 'Mon–Sat, 8:00 AM – 7:00 PM'
          ? DEFAULT_INSTITUTE_DATA.contact.timings
          : parsed.contact.timings.trim(),
      googleMapsUrl:
        parsed.contact?.googleMapsUrl?.trim() || DEFAULT_INSTITUTE_DATA.contact.googleMapsUrl,
      mapQuery: parsed.contact?.mapQuery?.trim() || DEFAULT_INSTITUTE_DATA.contact.mapQuery,
      facebookUrl: parsed.contact?.facebookUrl?.trim() || DEFAULT_INSTITUTE_DATA.contact.facebookUrl,
      instagramUrl:
        parsed.contact?.instagramUrl?.trim() || DEFAULT_INSTITUTE_DATA.contact.instagramUrl,
      youtubeUrl: parsed.contact?.youtubeUrl?.trim() || DEFAULT_INSTITUTE_DATA.contact.youtubeUrl,
    },
    courses: Array.isArray(parsed.courses) ? parsed.courses : DEFAULT_INSTITUTE_DATA.courses,
    gallery: Array.isArray(parsed.gallery)
      ? parsed.gallery.map((g) => ({
          id: g.id,
          mediaType: g.mediaType === 'video' ? 'video' : 'image',
          mediaUrl: g.mediaUrl || '',
          caption: g.caption || '',
          category: g.category || 'Classroom',
          addedAt: g.addedAt || new Date().toISOString().slice(0, 10),
        }))
      : DEFAULT_INSTITUTE_DATA.gallery,
    reviews: Array.isArray(parsed.reviews) ? parsed.reviews : DEFAULT_INSTITUTE_DATA.reviews,
    notices: Array.isArray(parsed.notices) ? parsed.notices : DEFAULT_INSTITUTE_DATA.notices,
    customSections: Array.isArray(parsed.customSections)
      ? parsed.customSections
      : DEFAULT_INSTITUTE_DATA.customSections,
    certificates: Array.isArray(parsed.certificates)
      ? parsed.certificates
      : DEFAULT_INSTITUTE_DATA.certificates,
    enquiries: Array.isArray(parsed.enquiries) ? parsed.enquiries : DEFAULT_INSTITUTE_DATA.enquiries,
  };
}

export function saveInstituteData(data: InstituteData): boolean {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    return true;
  } catch {
    return false;
  }
}

export function resetInstituteData(): InstituteData {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage removal errors
  }
  return DEFAULT_INSTITUTE_DATA;
}

export function formatPhoneForWhatsApp(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  if (digits.length === 10) return `91${digits}`;
  return digits || '918961260151';
}

export function buildWhatsAppUrl(message: string, phone = '8961260151'): string {
  const waNumber = formatPhoneForWhatsApp(phone);
  return `https://wa.me/${waNumber}?text=${encodeURIComponent(message)}`;
}

export function buildStructuredInquiryMessage(params: {
  name: string;
  phone: string;
  course: string;
  message?: string;
}): string {
  const note = params.message?.trim() || 'Please share course fees and batch timings.';
  return [
    'Hello JIT Computer Training Institute, I would like to inquire/apply:',
    `- Name: ${params.name}`,
    `- Phone: ${params.phone}`,
    `- Course: ${params.course}`,
    `- Message: ${note}`,
  ].join('\n');
}

export function buildGoogleMapsEmbedUrl(mapQuery: string): string {
  const trimmed = mapQuery.trim();
  if (!trimmed) {
    return 'https://maps.google.com/maps?q=JIT%20Computer%20Training%20Institute,%2083/1%20Dhara%20Para%20Road,%20Tutepara%20Rd,%20Barasat,%20Kolkata,%20West%20Bengal%20700124&t=&z=16&ie=UTF8&iwloc=&output=embed';
  }
  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }
  return `https://maps.google.com/maps?q=${encodeURIComponent(trimmed)}&t=&z=16&ie=UTF8&iwloc=&output=embed`;
}

/**
 * Extracts YouTube video ID from watch, youtu.be, shorts, or embed URLs.
 */
export function extractYouTubeId(url: string): string | null {
  if (!url) return null;
  const trimmed = url.trim();
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/shorts\/)([A-Za-z0-9_-]{11})/,
  ];
  for (const regex of patterns) {
    const match = trimmed.match(regex);
    if (match && match[1]) {
      return match[1];
    }
  }
  return null;
}

export function getYouTubeEmbedUrl(url: string): string | null {
  const id = extractYouTubeId(url);
  return id ? `https://www.youtube.com/embed/${id}?rel=0` : null;
}

export function getYouTubeThumbnailUrl(url: string): string | null {
  const id = extractYouTubeId(url);
  return id ? `https://img.youtube.com/vi/${id}/hqdefault.jpg` : null;
}

export function compressImageFile(file: File, maxWidth = 900, quality = 0.74): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read the selected image file.'));
    reader.onload = () => {
      const result = reader.result;
      if (typeof result !== 'string') {
        reject(new Error('Invalid image data.'));
        return;
      }

      const img = new Image();
      img.onerror = () => reject(new Error('Unsupported or corrupted image file.'));
      img.onload = () => {
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const targetWidth = Math.max(1, Math.round(img.width * scale));
        const targetHeight = Math.max(1, Math.round(img.height * scale));

        const canvas = document.createElement('canvas');
        canvas.width = targetWidth;
        canvas.height = targetHeight;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(result);
          return;
        }
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, targetWidth, targetHeight);
        ctx.drawImage(img, 0, 0, targetWidth, targetHeight);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.src = result;
    };
    reader.readAsDataURL(file);
  });
}

export function readVideoFileAsDataUrl(file: File, maxBytes = 3 * 1024 * 1024): Promise<string> {
  return new Promise((resolve, reject) => {
    if (file.size > maxBytes) {
      reject(
        new Error(
          'Video file exceeds 3 MB browser storage limit. Use a YouTube link or direct MP4 URL instead.'
        )
      );
      return;
    }
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read the video file.'));
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Invalid video file data.'));
      }
    };
    reader.readAsDataURL(file);
  });
}

export function validateImportedData(rawJson: string): InstituteData | null {
  try {
    const parsed = JSON.parse(rawJson) as Partial<InstituteData>;
    if (!parsed || typeof parsed !== 'object') return null;
    return normalizeData(parsed);
  } catch {
    return null;
  }
}

const LEGACY_EBOOK_FOLDER_URL =
  'https://drive.google.com/drive/folders/1dXe6N7wnTDPQ4yfQAZ5Hecg0qQZr1iXL';

export function normalizeEbooks(items: unknown): EbookItem[] {
  if (!Array.isArray(items)) return DEFAULT_EBOOKS;
  return items
    .filter((item): item is Partial<EbookItem> => Boolean(item && typeof item === 'object'))
    .map((item, idx) => {
      const id = typeof item.id === 'string' && item.id.trim() ? item.id.trim() : `ebook-${idx + 1}`;
      const title =
        typeof item.title === 'string' && item.title.trim()
          ? item.title.trim()
          : 'Untitled E-Book';
      const isDefaultSpiritualBook =
        id === 'ebook-call-of-the-soul' ||
        id === 'ebook-tantra-mantra-meditation' ||
        title.toLowerCase() === 'the call of the soul' ||
        title.toLowerCase() === 'tantra, mantra & meditation';
      const defaultAuthor = isDefaultSpiritualBook ? DEFAULT_EBOOKS[0].author : '';
      const author =
        typeof item.author === 'string' && item.author.trim()
          ? item.author.trim()
          : defaultAuthor;
      const rawBuyNowUrl =
        typeof item.buyNowUrl === 'string' && item.buyNowUrl.trim()
          ? item.buyNowUrl.trim()
          : DEFAULT_EBOOKS[0].buyNowUrl;
      const buyNowUrl =
        rawBuyNowUrl === LEGACY_EBOOK_FOLDER_URL ? DEFAULT_EBOOKS[0].buyNowUrl : rawBuyNowUrl;

      return {
        id,
        title,
        author,
        coverImageUrl: typeof item.coverImageUrl === 'string' ? item.coverImageUrl.trim() : '',
        buyNowUrl,
      };
    });
}

export function loadEbooks(): EbookItem[] {
  try {
    const raw = window.localStorage.getItem(EBOOKS_STORAGE_KEY);
    if (!raw) return DEFAULT_EBOOKS;
    const parsed = JSON.parse(raw);
    return normalizeEbooks(parsed);
  } catch {
    return DEFAULT_EBOOKS;
  }
}

export function saveEbooks(ebooks: EbookItem[]): boolean {
  try {
    window.localStorage.setItem(EBOOKS_STORAGE_KEY, JSON.stringify(ebooks));
    return true;
  } catch {
    return false;
  }
}

