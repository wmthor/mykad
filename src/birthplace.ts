export type Region =
  | 'SOUTHEAST_ASIA'
  | 'BRITISH_ISLES'
  | 'SOVIET_REPUBLIC'
  | 'EAST_ASIA'
  | 'SOUTH_ASIA'
  | 'AFRICA'
  | 'SOUTH_AMERICA'
  | 'NORTH_AMERICA'
  | 'OCEANIA'
  | 'MIDDLE_EAST'
  | 'EUROPE'
  | 'MIDDLE_AMERICA'
  | 'MISCELLANEOUS';

export type MalaysianState =
  | 'JHR'
  | 'KDH'
  | 'KTN'
  | 'MLK'
  | 'NSN'
  | 'PHG'
  | 'PNG'
  | 'PRK'
  | 'PLS'
  | 'SGR'
  | 'TRG'
  | 'SBH'
  | 'SWK'
  | 'KUL'
  | 'LBN'
  | 'PJY'
  | 'UNKNOWN_STATE';

export interface BirthPlace {
  region: Region | null;
  countries: string[];
  state: MalaysianState | null;
}

const REGION_SOUTHEAST_ASIA: Region = 'SOUTHEAST_ASIA';
const REGION_BRITISH_ISLES: Region = 'BRITISH_ISLES';
const REGION_SOVIET_REPUBLIC: Region = 'SOVIET_REPUBLIC';
const REGION_EAST_ASIA: Region = 'EAST_ASIA';
const REGION_SOUTH_ASIA: Region = 'SOUTH_ASIA';
const REGION_AFRICA: Region = 'AFRICA';
const REGION_SOUTH_AMERICA: Region = 'SOUTH_AMERICA';
const REGION_NORTH_AMERICA: Region = 'NORTH_AMERICA';
const REGION_OCEANIA: Region = 'OCEANIA';
const REGION_MIDDLE_EAST: Region = 'MIDDLE_EAST';
const REGION_EUROPE: Region = 'EUROPE';
const REGION_MIDDLE_AMERICA: Region = 'MIDDLE_AMERICA';
const REGION_MISCELLANEOUS: Region = 'MISCELLANEOUS';

const stateCodePairs: Record<MalaysianState, readonly string[]> = {
  JHR: ['01', '21', '22', '24'],
  KDH: ['02', '25', '26', '27'],
  KTN: ['03', '28', '29'],
  MLK: ['04', '30'],
  NSN: ['05', '31', '59'],
  PHG: ['06', '32', '33'],
  PNG: ['07', '34', '35'],
  PRK: ['08', '36', '37', '38'],
  PLS: ['09', '40'],
  SGR: ['10', '41', '42', '43', '44'],
  TRG: ['11', '45', '46'],
  SBH: ['12', '47', '48', '49'],
  SWK: ['13', '50', '51', '52', '53'],
  KUL: ['14', '54', '55', '56', '57'],
  LBN: ['15', '58'],
  PJY: ['16'],
  UNKNOWN_STATE: ['82'],
};

const codeToStateMap = new Map<string, MalaysianState>();
for (const [state, codes] of Object.entries(stateCodePairs) as [MalaysianState, readonly string[]][]) {
  for (const code of codes) {
    codeToStateMap.set(code, state);
  }
}

const countryCodePairs: Record<string, { countries: readonly string[]; region: Region | null }> = {
  '60': { countries: ['BN'], region: REGION_SOUTHEAST_ASIA },
  '61': { countries: ['ID'], region: REGION_SOUTHEAST_ASIA },
  '62': { countries: ['KH'], region: REGION_SOUTHEAST_ASIA },
  '63': { countries: ['LA'], region: REGION_SOUTHEAST_ASIA },
  '64': { countries: ['MM'], region: REGION_SOUTHEAST_ASIA },
  '65': { countries: ['PH'], region: REGION_SOUTHEAST_ASIA },
  '66': { countries: ['SG'], region: REGION_SOUTHEAST_ASIA },
  '67': { countries: ['TH'], region: REGION_SOUTHEAST_ASIA },
  '68': { countries: ['VN'], region: REGION_SOUTHEAST_ASIA },

  '71': { countries: ['FOREIGN_UNKNOWN'], region: null },
  '72': { countries: ['FOREIGN_UNKNOWN'], region: null },

  '74': { countries: ['CN'], region: REGION_EAST_ASIA },
  '75': { countries: ['IN'], region: REGION_SOUTH_ASIA },
  '76': { countries: ['PK'], region: REGION_SOUTH_ASIA },
  '77': { countries: ['SA'], region: REGION_MIDDLE_EAST },
  '78': { countries: ['LK'], region: REGION_SOUTH_ASIA },
  '79': { countries: ['BD'], region: REGION_SOUTH_ASIA },

  '83': {
    countries: [
      'AS', 'AU', 'CX', 'CC', 'CK', 'FJ', 'PF', 'GU', 'HM', 'MH',
      'FM', 'NC', 'NZ', 'NU', 'NF', 'PG', 'TL', 'TK', 'UM', 'WF',
    ],
    region: REGION_OCEANIA,
  },
  '84': {
    countries: [
      'AI', 'AR', 'AW', 'BO', 'BR', 'CL', 'CO', 'EC', 'GF', 'GP',
      'GY', 'PY', 'PE', 'GS', 'ST', 'UY', 'VE',
    ],
    region: REGION_SOUTH_AMERICA,
  },
  '85': {
    countries: [
      'DZ', 'AO', 'BW', 'BI', 'CM', 'CF', 'CG', 'CD', 'DG', 'EG',
      'ER', 'ET', 'GA', 'GM', 'GN', 'KE', 'LR', 'MW', 'ML', 'MR',
      'YT', 'MA', 'MZ', 'NA', 'NE', 'NG', 'RW', 'RE', 'SN', 'SL',
      'SO', 'SD', 'SZ', 'TZ', 'TG', 'TO', 'TN', 'UG', 'ME', 'ZR',
      'ZM', 'ZW',
    ],
    region: REGION_AFRICA,
  },
  '86': {
    countries: [
      'AM', 'AT', 'BE', 'CY', 'DK', 'FO', 'FR', 'FI', 'DE', 'DD',
      'GR', 'VA', 'IT', 'LU', 'MK', 'MT', 'MC', 'NL', 'NO', 'PT',
      'MD', 'SK', 'SI', 'ES', 'SE', 'CH', 'GG', 'JE', 'IM',
    ],
    region: REGION_EUROPE,
  },
  '87': {
    countries: ['GB', 'IE'],
    region: REGION_BRITISH_ISLES,
  },
  '88': {
    countries: ['BH', 'IR', 'IQ', 'PS', 'JO', 'KW', 'OM', 'QA', 'YE', 'SY', 'TR', 'YD'],
    region: REGION_MIDDLE_EAST,
  },
  '89': {
    countries: ['JP', 'KP', 'KR', 'TW'],
    region: REGION_EAST_ASIA,
  },
  '90': {
    countries: [
      'BS', 'BB', 'BZ', 'CR', 'CU', 'DM', 'DO', 'SV', 'GD', 'GT',
      'HT', 'HN', 'JM', 'MQ', 'MX', 'NI', 'PA', 'PR', 'KN', 'LC',
      'VC', 'TT', 'TC', 'VI',
    ],
    region: REGION_MIDDLE_AMERICA,
  },
  '91': {
    countries: ['CA', 'GL', 'AN', 'PM', 'US'],
    region: REGION_NORTH_AMERICA,
  },
  '92': {
    countries: [
      'AL', 'BY', 'BA', 'BG', 'HR', 'CZ', 'CS', 'EE', 'GE', 'HU',
      'LV', 'LT', 'ME', 'PL', 'XK', 'RO', 'RU', 'RS', 'UA',
    ],
    region: REGION_SOVIET_REPUBLIC,
  },
  '93': {
    countries: [
      'AF', 'AD', 'AQ', 'AG', 'AZ', 'BJ', 'BM', 'BT', 'IO', 'BF',
      'CV', 'KY', 'KM', 'DY', 'GQ', 'TF', 'GI', 'GW', 'HK', 'IS',
      'CI', 'KZ', 'KI', 'KG', 'LS', 'LY', 'LI', 'MO', 'MG', 'MV',
      'MU', 'MN', 'MS', 'NR', 'NP', 'MP', 'PW', 'PS', 'PN', 'SH',
      'LC', 'VC', 'WS', 'SM', 'ST', 'SC', 'SB', 'SJ', 'TJ', 'TM',
      'TV', 'HV', 'UZ', 'VU', 'VA', 'VG', 'YU',
    ],
    region: REGION_MISCELLANEOUS,
  },

  '98': { countries: ['STATELESS'], region: null },
  '99': { countries: ['UNSPECIFIED'], region: null },
};

function isMalaysia(code: string): boolean {
  return codeToStateMap.has(code);
}

function isForeign(code: string): boolean {
  return Object.prototype.hasOwnProperty.call(countryCodePairs, code);
}

function parseMalaysia(code: string): BirthPlace {
  return {
    region: REGION_SOUTHEAST_ASIA,
    countries: ['MY'],
    state: codeToStateMap.get(code)!,
  };
}

function parseForeign(code: string): BirthPlace {
  const entry = countryCodePairs[code];
  return {
    region: entry.region,
    countries: [...entry.countries],
    state: null,
  };
}

export function parse(code: string): BirthPlace {
  if (isMalaysia(code)) return parseMalaysia(code);
  if (isForeign(code)) return parseForeign(code);

  throw new Error('Invalid birth place code');
}

export function isValid(code: string): boolean {
  return isMalaysia(code) || isForeign(code);
}
