// off-days.ts
export type JalaliFixedHoliday = { m: number; d: number; label: string };

export const FIXED_SOLAR_JALALI_HOLIDAYS: JalaliFixedHoliday[] = [
    { m: 0, d: 1, label: "نوروز (۱ فروردین)" },
    { m: 0, d: 2, label: "نوروز (۲ فروردین)" },
    { m: 0, d: 3, label: "نوروز (۳ فروردین)" },
    { m: 0, d: 4, label: "نوروز (۴ فروردین)" },
    { m: 0, d: 12, label: "روز جمهوری اسلامی (۱۲ فروردین)" },
    { m: 0, d: 13, label: "روز طبیعت (۱۳ فروردین)" },
    { m: 2, d: 14, label: "رحلت امام خمینی (۱۴ خرداد)" },
    { m: 2, d: 15, label: "قیام ۱۵ خرداد" },
    { m: 10, d: 22, label: "۲۲ بهمن" },
    { m: 11, d: 29, label: "ملی شدن صنعت نفت (۲۹ اسفند)" }
];

// Optional: year-specific *lunar* holidays (Gregorian ISO in Asia/Tehran)
export const LUNAR_HOLIDAYS_BY_ISO: Record<string, string> = {
    // "2025-03-31": "عید فطر",
    // "2025-04-01": "تعطیلی عید فطر",
    // ...
};

export type IranOffDayOptions = {
    includeFridays?: boolean;
    extraIsoOffDates?: string[];
};

// Helper: normalize Persian/Arabic digits → Latin
function normalizeDigits(s: string): string {
    const map: Record<string, string> = {
        "۰":"0","۱":"1","۲":"2","۳":"3","۴":"4","۵":"5","۶":"6","۷":"7","۸":"8","۹":"9",
        "٠":"0","١":"1","٢":"2","٣":"3","٤":"4","٥":"5","٦":"6","٧":"7","٨":"8","٩":"9"
    };
    return s.replace(/[۰-۹٠-٩]/g, d => map[d]);
}

// Get a numeric value from dateLib.format using any of the provided tokens
function getNumberToken(
    dateLib: { format?: (d: Date, f: string) => string },
    date: Date,
    tokens: string[]
): number | null {
    if (!dateLib.format) return null;
    for (const t of tokens) {
        try {
            const raw = dateLib.format(date, t);
            if (raw) {
                const n = parseInt(normalizeDigits(raw), 10);
                if (!Number.isNaN(n)) return n;
            }
        } catch {
            // try next token
        }
    }
    return null;
}

/** Gregorian ISO (YYYY-MM-DD) in Asia/Tehran */
export function toIranIso(date: Date): string {
    return new Intl.DateTimeFormat("en-CA", {
        timeZone: "Asia/Tehran",
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
    }).format(date); // e.g. "2025-03-31"
}

/** Main checker: is this date an off-day in Iran? */
export function isIranOffDay(
    date: Date,
    dateLib: {
        format?: (d: Date, f: string) => string; // from react-day-picker/persian DateLib
        getYear?: (d: Date) => number;           // not required here
    },
    opts: IranOffDayOptions = {}
): boolean {
    const { includeFridays = true, extraIsoOffDates = [] } = opts;

    // 1) Friday?
    // Try ISO weekday tokens first: 'i' (ISO 1..7) or 'e' (local 1..7)
    const isoDow = getNumberToken(dateLib, date, ["i", "e"]);
    if (includeFridays) {
        if (isoDow === 5) return true; // Friday in ISO numbering
        // Fallback if tokens aren't available: use JS weekday (may differ by TZ, but better than crash)
        if (isoDow == null) {
            const jsDow = date.getDay(); // 0..6; Friday = 5
            if (jsDow === 5) return true;
        }
    }

    // 2) Fixed Solar-Jalali holidays (need Jalali month/day)
    const jMonth = getNumberToken(dateLib, date, ["M"]); // 1..12
    const jDay   = getNumberToken(dateLib, date, ["d"]); // 1..31
    if (jMonth != null && jDay != null) {
        const jm0 = jMonth - 1; // convert to 0-based
        if (FIXED_SOLAR_JALALI_HOLIDAYS.some(h => h.m === jm0 && h.d === jDay)) {
            return true;
        }
    }

    // 3) Lunar holidays by ISO (Gregorian dates in Iran time)
    const iso = toIranIso(date);
    if (LUNAR_HOLIDAYS_BY_ISO[iso]) return true;
    if (extraIsoOffDates.includes(iso)) return true;

    return false;
}
