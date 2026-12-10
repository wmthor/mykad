import * as birthplace from './birthplace';
import { generateRandom } from './random';

export type { BirthPlace, MalaysianState, Region } from './birthplace';
export { generateRandom };

export type Gender = 'male' | 'female';

export interface ParsedMyKad {
  birthDate: Date;
  birthPlace: birthplace.BirthPlace;
  gender: Gender;
}

// Check if month/day is on or before max's month/day, disregarding year.
function monthDayIsOnOrBefore(date: Date, max: Date): boolean {
  const monthDiff = date.getMonth() - max.getMonth();
  if (monthDiff !== 0) return monthDiff < 0;
  return date.getDate() <= max.getDate();
}

function codeToDate(yearStr: string, monthStr: string, dayStr: string): Date | null {
  const today = new Date();
  const month = Number(monthStr);
  const day = Number(dayStr);

  // Prevents the date from being set to 29th February 1900.
  // Special case as 29th February 2000 is a valid date.
  const year =
    yearStr === '00'
      ? Number(String(today.getFullYear()).slice(0, 2) + '00')
      : Number(yearStr);

  const birthDate = new Date(year, month - 1, day);
  const age = today.getFullYear() - birthDate.getFullYear();

  // Works for now. Update this in year 2099.
  // For same year, checks if date has passed (or is today).
  if (age > 100 || (age === 100 && monthDayIsOnOrBefore(birthDate, today))) {
    birthDate.setFullYear(birthDate.getFullYear() + 100);
  }

  // Check valid date.
  return birthDate.getDate() === day && birthDate.getMonth() === month - 1
    ? birthDate
    : null;
}

function codeToGender(code: string): Gender {
  return Number(code) % 2 === 0 ? 'female' : 'male';
}

function extractParts(icNum: unknown): RegExpMatchArray {
  if (typeof icNum !== 'string') {
    throw new Error('Invalid MyKad number format');
  }

  const regex = /^(\d{2})(\d{2})(\d{2})-?(\d{2})-?(\d{3})(\d{1})$/;
  const parts = icNum.match(regex);

  if (!parts) {
    throw new Error('Invalid MyKad number format');
  }

  return parts;
}

/**
 * Validates a Malaysian Identity Card (MyKad) number.
 *
 * Accepts both formatted (`XXXXXX-XX-XXXX`) and unformatted (`XXXXXXXXXXXX`)
 * numbers. Returns `false` for any invalid input including `null`, `undefined`,
 * and non-string values.
 */
export function isValid(icNum: unknown): boolean {
  let parts: RegExpMatchArray;

  try {
    parts = extractParts(icNum);
  } catch {
    return false;
  }

  const birthDate = codeToDate(parts[1], parts[2], parts[3]);
  return birthDate !== null && birthplace.isValid(parts[4]);
}

/**
 * Parses a MyKad number and extracts birth date, birth place, and gender.
 *
 * @throws {Error} If the MyKad number format, birth date, or birth place code is invalid.
 */
export function parse(icNum: string): ParsedMyKad {
  const parts = extractParts(icNum);
  const birthDate = codeToDate(parts[1], parts[2], parts[3]);

  if (birthDate === null) {
    throw new Error('Invalid birth date');
  }

  return {
    birthDate,
    birthPlace: birthplace.parse(parts[4]),
    gender: codeToGender(parts[6]),
  };
}

/**
 * Formats a MyKad number with dashes (`XXXXXX-XX-XXXX`).
 *
 * @throws {Error} If the MyKad number format is invalid.
 */
export function format(icNum: string): string {
  const parts = extractParts(icNum);
  return `${parts[1]}${parts[2]}${parts[3]}-${parts[4]}-${parts[5]}${parts[6]}`;
}

/**
 * Removes dashes from a MyKad number (`XXXXXXXXXXXX`).
 *
 * @throws {Error} If the MyKad number format is invalid.
 */
export function unformat(icNum: string): string {
  const formatted = format(icNum);
  return formatted.replace(/-/g, '');
}

const mykad = {
  isValid,
  parse,
  format,
  unformat,
  generateRandom,
};

export default mykad;
