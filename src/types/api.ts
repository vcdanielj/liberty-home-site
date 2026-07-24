/* ==========================================================================
   Liberty Home Construction — API Types
   Types for API routes, form submissions, and responses
   ========================================================================== */

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface ApiError {
  code: string;
  message: string;
  details?: Record<string, string[]>;
}

export interface RateLimitInfo {
  limit: number;
  remaining: number;
  reset: number;
}

// ── Form Submissions ──────────────────────────────────────────────────────

export interface ContactSubmission {
  name: string;
  phone: string;
  email: string;
  message: string;
  service?: string;
  turnstileToken: string;
}

export interface ReferralSubmission {
  referrerName: string;
  referrerPhone: string;
  referrerEmail: string;
  referredName: string;
  referredPhone: string;
  referredCity: string;
  serviceNeeded: string;
  notes?: string;
  consentConfirmed: boolean;
  turnstileToken: string;
}

export interface EstimateSubmission {
  // Step 1
  serviceType: string;
  // Step 2
  address: string;
  homeType: string;
  yearBuilt?: number;
  // Step 3
  projectSize?: string;
  urgency: string;
  photos?: string[];
  // Step 4
  name: string;
  phone: string;
  email: string;
  preferredContactTime?: string;
  turnstileToken: string;
}

// ── Lead Model (DB) ──────────────────────────────────────────────────────

export interface Lead {
  id: string;
  source: "contact" | "estimate" | "referral";
  name: string;
  phone: string;
  email: string;
  service?: string;
  message?: string;
  status: "new" | "contacted" | "quoted" | "converted" | "lost";
  createdAt: string;
  updatedAt: string;
}
