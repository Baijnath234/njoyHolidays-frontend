/**
 * API Configuration
 * Centralized API URLs and headers
 * Update these URLs via .env (VITE_*) when your backend changes
 */

export const API_CONFIG = {
  // Base URLs for different services
  BASE_URL: import.meta.env.VITE_API_BASE_URL || "http://localhost:8081",
  PACKAGES_API_URL:
    import.meta.env.VITE_PACKAGES_API_URL ||
    import.meta.env.VITE_API_BASE_URL ||
    "http://localhost:8081",
  FLIGHT_API_URL:
    import.meta.env.VITE_FLIGHT_API_URL || "https://sky-scrapper.p.rapidapi.com",

  // API Keys (configured via environment variables)
  RAPIDAPI_KEY: import.meta.env.VITE_RAPIDAPI_KEY || "YOUR_RAPIDAPI_KEY",
  RAPIDAPI_HOST:
    import.meta.env.VITE_RAPIDAPI_HOST || "sky-scrapper.p.rapidapi.com",

  // Form submission endpoint
  FORM_ENDPOINT:
    import.meta.env.VITE_FORM_ENDPOINT || "https://formspree.io/f/your-form-id",
};

export const API_ENDPOINTS = {
  // Auth endpoints
  AUTH: {
    LOGIN: "/api/auth/login",
    LOGOUT: "/api/auth/logout",
    FORGOT_PASSWORD: "/api/auth/forgot-password",
    RESET_PASSWORD: "/api/auth/reset-password",
    REGISTER: "/api/auth/register",
  },

  // Flight endpoints
  FLIGHTS: {
    SEARCH: "/api/v2/flights/searchFlightsComplete",
  },

  // Booking endpoints
  BOOKINGS: {
    CREATE: "/api/bookings",
    GET_ALL: "/api/bookings",
    GET_ONE: "/api/bookings/:id",
    UPDATE: "/api/bookings/:id",
    DELETE: "/api/bookings/:id",
  },

  // Trips endpoints
  TRIPS: {
    GET_ALL: "/api/trips",
    GET_ONE: "/api/trips/:id",
    CREATE: "/api/trips",
    UPDATE: "/api/trips/:id",
    DELETE: "/api/trips/:id",
  },

  // Packages/Tours endpoints (from packages API)
  PACKAGES: {
    GET_ALL: "/api/packages/getAllTourPackage",
    GET_ONE: "/api/packages/:id",
    CREATE: "/api/packages/tourPackage",
    UPDATE: "/api/packages/:id",
    DELETE: "/api/packages/:id",
  },

  // Users endpoints
  USERS: {
    GET_ALL: "/api/users",
    GET_ONE: "/api/users/:id",
    CREATE: "/api/users",
    UPDATE: "/api/users/:id",
    DELETE: "/api/users/:id",
  },

  // Employee ERP (Attendance & Working Reports)
  ERP: {
    ATTENDANCE: "/api/erp/attendance",
    ATTENDANCE_DELETE: "/api/erp/attendance/:id",
    REPORTS: "/api/erp/reports",
    REPORT_REVIEW: "/api/erp/reports/:id/review",
    REPORT_DELETE: "/api/erp/reports/:id",
  },
};

export const getFullUrl = (
  endpoint: string,
  baseUrl: string = API_CONFIG.BASE_URL,
): string => {
  return `${baseUrl}${endpoint}`;
};
