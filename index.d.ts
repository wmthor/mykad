/**
 * Malaysian state codes returned by parse() for Malaysian-born individuals.
 */
export type MalaysianState =
	| "JHR"
	| "KDH"
	| "KTN"
	| "MLK"
	| "NSN"
	| "PHG"
	| "PNG"
	| "PRK"
	| "PLS"
	| "SGR"
	| "TRG"
	| "SBH"
	| "SWK"
	| "KUL"
	| "LBN"
	| "PJY"
	| "UNKNOWN_STATE";

/**
 * Region classifications for birth place.
 */
export type Region =
	| "SOUTHEAST_ASIA"
	| "BRITISH_ISLES"
	| "SOVIET_REPUBLIC"
	| "EAST_ASIA"
	| "SOUTH_ASIA"
	| "AFRICA"
	| "SOUTH_AMERICA"
	| "NORTH_AMERICA"
	| "OCEANIA"
	| "MIDDLE_EAST"
	| "EUROPE"
	| "MIDDLE_AMERICA"
	| "MISCELLANEOUS";

export type Gender = "male" | "female";

/**
 * Birth place information returned by parse().
 *
 * For Malaysian-born individuals, `state` is a MalaysianState code and
 * `country` is `"MY"`. For foreign-born, `state` is `null` and `country`
 * is an ISO 3166-1 alpha-2 code (or pipe-separated list for regional codes).
 */
export interface BirthPlace {
	region: Region | null;
	country: string;
	state: MalaysianState | null;
}

/**
 * Parsed MyKad data returned by parse().
 */
export interface ParsedMyKad {
	birthDate: Date;
	birthPlace: BirthPlace;
	gender: Gender;
}

/**
 * Validates a Malaysian Identity Card (MyKad) number.
 *
 * Accepts both formatted (`XXXXXX-XX-XXXX`) and unformatted (`XXXXXXXXXXXX`)
 * numbers. Returns `false` for any invalid input including `null`, `undefined`,
 * and non-string values.
 *
 * @param icNum - The MyKad number to validate.
 * @returns `true` if the MyKad number is valid, `false` otherwise.
 */
export function isValid(icNum: string): boolean;

/**
 * Parses a MyKad number and extracts birth date, birth place, and gender.
 *
 * @param icNum - A valid MyKad number (formatted or unformatted).
 * @returns Parsed data containing birth date, birth place, and gender.
 * @throws {Error} If the MyKad number format is invalid.
 */
export function parse(icNum: string): ParsedMyKad;

/**
 * Formats a MyKad number with dashes (`XXXXXX-XX-XXXX`).
 *
 * @param icNum - A valid MyKad number (formatted or unformatted).
 * @returns The formatted MyKad number.
 * @throws {Error} If the MyKad number format is invalid.
 */
export function format(icNum: string): string;

/**
 * Removes dashes from a MyKad number (`XXXXXXXXXXXX`).
 *
 * @param icNum - A valid MyKad number (formatted or unformatted).
 * @returns The unformatted MyKad number.
 * @throws {Error} If the MyKad number format is invalid.
 */
export function unformat(icNum: string): string;

/**
 * Generates a random valid MyKad number (unformatted, 12 digits).
 *
 * @returns A randomly generated valid MyKad number.
 */
export function generateRandom(): string;
