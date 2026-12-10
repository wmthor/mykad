import { isValid as isValidBirthplace } from './birthplace';

function randomNumberBetween(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomDate(): Date {
  const today = new Date();
  const start = new Date();
  start.setFullYear(start.getFullYear() - 99);

  return new Date(
    start.getTime() + Math.random() * (today.getTime() - start.getTime())
  );
}

function twoDigitFormat(num: number): string {
  return String(num).padStart(2, '0');
}

function dateToCode(date: Date): string {
  const year = String(date.getFullYear()).slice(-2);
  const month = twoDigitFormat(date.getMonth() + 1);
  const day = twoDigitFormat(date.getDate());

  return year + month + day;
}

function randomBirthplace(): string {
  let randomCode: string;

  do {
    randomCode = twoDigitFormat(randomNumberBetween(1, 99));
  } while (!isValidBirthplace(randomCode));

  return randomCode;
}

function randomSpecialNumber(): string {
  return Array.from({ length: 4 }, () => randomNumberBetween(0, 9)).join('');
}

/**
 * Generates a random valid MyKad number (unformatted, 12 digits).
 */
export function generateRandom(): string {
  return dateToCode(randomDate()) + randomBirthplace() + randomSpecialNumber();
}
