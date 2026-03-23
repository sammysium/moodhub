import type { IUser } from "../icontracts";

const USER_COOKIE_KEY = import.meta.env.VITE_USER_COOKIE_NAME || "moodhub_user_cookie";
;

const getCookie = (name: string): string | null => {
  const match = document.cookie
    .split("; ")
    .find((row) => row.startsWith(`${name}=`));
  return match ? decodeURIComponent(match.split("=")[1]) : null;
};

export const getUserFromCookie = (): IUser | null => {
  const raw = getCookie(USER_COOKIE_KEY);
  if (!raw) return null;

  try {
    return JSON.parse(raw) as IUser;
  } catch {
    return null;
  }
};

export const setUserCookie = (user: IUser, days: number = 30): void => {
  const expires = new Date();
  expires.setDate(expires.getDate() + days);
  document.cookie = `${USER_COOKIE_KEY}=${encodeURIComponent(
    JSON.stringify(user)
  )}; expires=${expires.toUTCString()}; path=/; SameSite=Strict`;
};

export const clearUserCookie = (): void => {
  document.cookie = `${USER_COOKIE_KEY}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
};

export const isAuthenticated = (): boolean => {
  return getUserFromCookie() !== null;
};