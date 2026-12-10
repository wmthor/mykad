import * as birthplace from './birthplace';
import { generateRandom } from './random';

export type { BirthPlace, MalaysianState, Region } from './birthplace';
export { generateRandom };

export type Gender = 'male' | 'female';

export interface ParsedMyKad {
  /** ISO 8601 calendar date string (`YYYY-MM-DD`). */
  birthDate: string;
  birthPlace: birthplace.BirthPlace;
  gender: Gender;
}

// Check if month/day is on or before max's month/day, disregarding year.
function monthDayIsOnOrBefore(month: number, day: number, max: Date): boolean {
  const maxMonth = max.getMonth() + 1;
  if (month !== maxMonth) return month < maxMonth;
  return day <= max.getDate();
}

function codeToDate(yearStr: string, monthStr: string, dayStr: string): string | null {
  const today = new Date();
  const month = Number(monthStr);
  const day = Number(dayStr);

  if (month < 1 || month > 12 || day < 1 || day > 31) {
    return null;
  }

  const currentYear = today.getFullYear();
  const currentCentury = Math.floor(currentYear / 100) * 100;
  const twoDigitYear = Number(yearStr);

  let fullYear = currentCentury - 100 + twoDigitYear;
  const age = currentYear - fullYear;

  // Assumes holder is under 100 years old.
  if (age > 100 || (age === 100 && monthDayIsOnOrBefore(month, day, today))) {
    fullYear += 100;
  }

  // Validate actual calendar date (e.g. rejects Feb 29 on non-leap years, Apr 31, etc.)
  const check = new Date(Date.UTC(fullYear, month - 1, day));
  if (
    check.getUTCFullYear() !== fullYear ||
    check.getUTCMonth() !== month - 1 ||
    check.getUTCDate() !== day
  ) {
    return null;
  }

  return `${String(fullYear).padStart(4, '0')}-${monthStr}-${dayStr}`;
}

function codeToGender(code: string): Gender {
  return Number(code) % 2 === 0 ? 'female' : 'male';
}

interface ExtractedParts {
  year: string;
  month: string;
  day: string;
  birthPlace: string;
  special: string;
  gender: string;
}

function extractParts(icNum: unknown): ExtractedParts {
  if (typeof icNum !== 'string') {
    throw new Error('Invalid MyKad number format');
  }

  // Strictly requires either both dashes (XXXXXX-XX-XXXX) or no dashes (XXXXXXXXXXXX).
  const regex = /^(\d{2})(\d{2})(\d{2})(-?)(\d{2})\4(\d{3})(\d{1})$/;
  const match = icNum.match(regex);

  if (!match) {
    throw new Error('Invalid MyKad number format');
  }

  return {
    year: match[1],
    month: match[2],
    day: match[3],
    birthPlace: match[5],
    special: match[6],
    gender: match[7],
  };
}

/**
 * Validates a Malaysian Identity Card (MyKad) number.
 *
 * Accepts both formatted (`XXXXXX-XX-XXXX`) and unformatted (`XXXXXXXXXXXX`)
 * numbers. Returns `false` for any invalid input including `null`, `undefined`,
 * and non-string values.
 */
export function isValid(icNum: unknown): boolean {
  let parts: ExtractedParts;

  try {
    parts = extractParts(icNum);
  } catch {
    return false;
  }

  const birthDate = codeToDate(parts.year, parts.month, parts.day);
  return birthDate !== null && birthplace.isValid(parts.birthPlace);
}

/**
 * Parses a MyKad number and extracts birth date (`YYYY-MM-DD`), birth place, and gender.
 *
 * @throws {Error} If the MyKad number format, birth date, or birth place code is invalid.
 */
export function parse(icNum: string): ParsedMyKad {
  const parts = extractParts(icNum);
  const birthDate = codeToDate(parts.year, parts.month, parts.day);

  if (birthDate === null) {
    throw new Error('Invalid birth date');
  }

  return {
    birthDate,
    birthPlace: birthplace.parse(parts.birthPlace),
    gender: codeToGender(parts.gender),
  };
}

/**
 * Formats a MyKad number with dashes (`XXXXXX-XX-XXXX`).
 *
 * @throws {Error} If the MyKad number format is invalid.
 */
export function format(icNum: string): string {
  const parts = extractParts(icNum);
  return `${parts.year}${parts.month}${parts.day}-${parts.birthPlace}-${parts.special}${parts.gender}`;
}

/**
 * Removes dashes from a MyKad number (`XXXXXXXXXXXX`).
 *
 * @throws {Error} If the MyKad number format is invalid.
 */
export function unformat(icNum: string): string {
  const parts = extractParts(icNum);
  return `${parts.year}${parts.month}${parts.day}${parts.birthPlace}${parts.special}${parts.gender}`;
}

const mykad = {
  isValid,
  parse,
  format,
  unformat,
  generateRandom,
};

export default mykad;
