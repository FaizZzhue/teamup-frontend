export const DEFAULT_API_BASE_URL = 'http://localhost:3000/api';
export const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || DEFAULT_API_BASE_URL).replace(/\/+$/, '');
export const REQUEST_TIMEOUT_MS = 15000;
export const TOKEN_STORAGE_KEY = 'teamup_jwt_token';
export const THEME_STORAGE_KEY = 'teamup_theme';
export const SIDEBAR_STORAGE_KEY = 'teamup_sidebar_collapsed';
