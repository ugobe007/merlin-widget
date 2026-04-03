/**
 * Merlin Widget — TypeScript Types
 * https://merlinenergy.net/widget
 */

/** Supported industries */
export type Industry =
  | "hotel"
  | "carwash"
  | "hospital"
  | "apartment"
  | "datacenter"
  | "manufacturing"
  | "school"
  | "retail"
  | "ev";

/** Widget configuration options */
export interface MerlinWidgetConfig {
  /** Target industry — pre-fills questions and optimizes calculations */
  industry: Industry;

  /** UI color theme */
  theme?: "light" | "dark";

  /** Primary brand color (hex, e.g. '#3ecf8e') */
  primaryColor?: string;

  /** Your logo URL — displayed in the widget header */
  logo?: string;

  /** Hide the "Powered by Merlin" attribution footer */
  hideAttribution?: boolean;

  /** Called when user completes a quote */
  onQuoteGenerated?: (quote: QuoteResult) => void;

  /** Called on API or validation error */
  onError?: (error: { message: string; code?: string }) => void;
}

/** Quote result from TrueQuote™ API */
export interface QuoteResult {
  /** Battery energy storage system size in kilowatt-hours */
  bessKWh: number;

  /** Solar array size in kilowatts */
  solarKW: number;

  /** Financial projections */
  savings: {
    /** Annual utility savings in dollars */
    annual: number;
    /** Monthly utility savings in dollars */
    monthly: number;
  };

  /** Cost breakdown */
  costs: {
    /** Total system cost before incentives */
    total: number;
    /** Cost after IRA 2022 Investment Tax Credit (30%+) */
    afterITC: number;
    /** Federal ITC amount */
    itcAmount: number;
  };

  /** Financial metrics */
  financials: {
    /** Simple payback period in years */
    paybackYears: number;
    /** Net present value over 25 years */
    npv25Year: number;
    /** Internal rate of return */
    irr: number;
  };

  /** GOD Score — Merlin's composite quality score (0–100) */
  godScore: number;
}

/** Iframe URL builder options */
export interface EmbedUrlOptions {
  industry: Industry;
  color?: string;   // hex without #
  theme?: "light" | "dark";
  logo?: string;    // URL-encoded
  state?: string;   // 2-letter US state
  utmSource?: string;
}

/**
 * Build a Merlin embed URL with the given options.
 *
 * @example
 * const url = buildEmbedUrl({ industry: 'hotel', color: '1a73e8', state: 'TX' });
 * // → 'https://merlinenergy.net/v8?industry=hotel&color=1a73e8&state=TX&theme=light'
 */
export function buildEmbedUrl(options: EmbedUrlOptions): string {
  const base = "https://merlinenergy.net/v8";
  const params = new URLSearchParams();

  params.set("industry", options.industry);
  if (options.color) params.set("color", options.color);
  if (options.theme) params.set("theme", options.theme);
  if (options.logo) params.set("logo", options.logo);
  if (options.state) params.set("state", options.state);
  if (options.utmSource) params.set("utm_source", options.utmSource);

  return `${base}?${params.toString()}`;
}

/**
 * Generate a ready-to-paste HTML iframe snippet.
 *
 * @example
 * const html = buildIframeSnippet({ industry: 'hospital', color: 'ef4444', theme: 'dark' });
 */
export function buildIframeSnippet(options: EmbedUrlOptions): string {
  const url = buildEmbedUrl(options);
  const color = options.color ? `#${options.color}` : "#3ecf8e";
  return `<iframe
  src="${url}"
  width="100%"
  height="820"
  frameborder="0"
  style="border-radius: 12px; border: 2px solid ${color};"
  allow="geolocation"
  title="Merlin Energy Savings Calculator"
  loading="lazy"
></iframe>`;
}
