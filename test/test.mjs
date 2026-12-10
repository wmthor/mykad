import { expect } from 'chai';

import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const mykad = require('../dist');

describe('MyKad', () => {
  describe('#isValid()', () => {
    it('should return true for valid unformatted MyKad number', () => {
      expect(mykad.isValid('910401052331')).to.be.true;
      expect(mykad.isValid('000401052331')).to.be.true;
    });

    it('should return true for valid formatted MyKad number', () => {
      expect(mykad.isValid('910223-08-1274')).to.be.true;
      expect(mykad.isValid('000223-08-1274')).to.be.true;
    });

    it('should return false for half-dashed MyKad numbers', () => {
      expect(mykad.isValid('910401-052331')).to.be.false;
      expect(mykad.isValid('91040105-2331')).to.be.false;
    });

    it('should return true for leap year birth date', () => {
      expect(mykad.isValid('000229-08-1274')).to.be.true;
      expect(mykad.isValid('040229-08-1274')).to.be.true;
    });

    it('should return false for non-leap year Feb 29', () => {
      expect(mykad.isValid('010229-08-1274')).to.be.false;
      expect(mykad.isValid('990229-08-1274')).to.be.false;
    });

    it('should return false for invalid input', () => {
      expect(mykad.isValid('loooool')).to.be.false;
    });

    it('should return false for MyKad with too many numbers', () => {
      expect(mykad.isValid('27812121293451')).to.be.false;
    });

    it('should return false for MyKad with too little numbers', () => {
      expect(mykad.isValid('8705')).to.be.false;
    });

    it('should return false for MyKad with invalid date of birth', () => {
      expect(mykad.isValid('110234013324')).to.be.false;
      expect(mykad.isValid('110200013324')).to.be.false;
    });

    it('should return false for MyKad with invalid month of birth', () => {
      expect(mykad.isValid('541324013324')).to.be.false;
      expect(mykad.isValid('540024013324')).to.be.false;
    });

    it('should return false for MyKad with invalid month and date of birth', () => {
      expect(mykad.isValid('541352013324')).to.be.false;
      expect(mykad.isValid('540000013324')).to.be.false;
    });

    it('should return false for MyKad with invalid place of births', () => {
      const invalidBirthPlaceCodes = [
        '00', '17', '18', '19', '20', '39', '69', '70',
        '73', '80', '81', '94', '95', '96', '97',
      ];

      const results = invalidBirthPlaceCodes.map(code => mykad.isValid(`560714${code}3094`));
      expect(results).to.not.include(true);
    });

    it('should return false for empty string', () => {
      expect(mykad.isValid('')).to.be.false;
    });

    it('should return false for null input', () => {
      expect(mykad.isValid(null)).to.be.false;
    });

    it('should return false for undefined input', () => {
      expect(mykad.isValid(undefined)).to.be.false;
    });

    it('should return false for non-string input', () => {
      expect(mykad.isValid(111111011111)).to.be.false;
      expect(mykad.isValid({})).to.be.false;
      expect(mykad.isValid([])).to.be.false;
    });
  });

  describe('#parse()', () => {
    it('should return correct data object for valid MyKad numbers', () => {
      const numDataPairs = {
        '460911021389': {
          birthDate: '1946-09-11',
          birthPlace: { region: 'SOUTHEAST_ASIA', countries: ['MY'], state: 'KDH' },
          gender: 'male',
        },
        '001103049627': {
          birthDate: '2000-11-03',
          birthPlace: { region: 'SOUTHEAST_ASIA', countries: ['MY'], state: 'MLK' },
          gender: 'male',
        },
        '880527637345': {
          birthDate: '1988-05-27',
          birthPlace: { region: 'SOUTHEAST_ASIA', countries: ['LA'], state: null },
          gender: 'male',
        },
        '440807724018': {
          birthDate: '1944-08-07',
          birthPlace: { region: null, countries: ['FOREIGN_UNKNOWN'], state: null },
          gender: 'female',
        },
        '921105789014': {
          birthDate: '1992-11-05',
          birthPlace: { region: 'SOUTH_ASIA', countries: ['LK'], state: null },
          gender: 'female',
        },
        '640101829913': {
          birthDate: '1964-01-01',
          birthPlace: { region: 'SOUTHEAST_ASIA', countries: ['MY'], state: 'UNKNOWN_STATE' },
          gender: 'male',
        },
        '850215902166': {
          birthDate: '1985-02-15',
          birthPlace: {
            region: 'MIDDLE_AMERICA',
            countries: [
              'BS', 'BB', 'BZ', 'CR', 'CU', 'DM', 'DO', 'SV', 'GD', 'GT', 'HT', 'HN',
              'JM', 'MQ', 'MX', 'NI', 'PA', 'PR', 'KN', 'LC', 'VC', 'TT', 'TC', 'VI',
            ],
            state: null,
          },
          gender: 'female',
        },
        '880717932209': {
          birthDate: '1988-07-17',
          birthPlace: {
            region: 'MISCELLANEOUS',
            countries: [
              'AF', 'AD', 'AQ', 'AG', 'AZ', 'BJ', 'BM', 'BT', 'IO', 'BF', 'CV', 'KY', 'KM', 'DY', 'GQ', 'TF', 'GI', 'GW', 'HK',
              'IS', 'CI', 'KZ', 'KI', 'KG', 'LS', 'LY', 'LI', 'MO', 'MG', 'MV', 'MU', 'MN', 'MS', 'NR', 'NP', 'MP', 'PW', 'PS',
              'PN', 'SH', 'LC', 'VC', 'WS', 'SM', 'ST', 'SC', 'SB', 'SJ', 'TJ', 'TM', 'TV', 'HV', 'UZ', 'VU', 'VA', 'VG', 'YU',
            ],
            state: null,
          },
          gender: 'male',
        },
        '890405983319': {
          birthDate: '1989-04-05',
          birthPlace: { region: null, countries: ['STATELESS'], state: null },
          gender: 'male',
        },
        '931030990123': {
          birthDate: '1993-10-30',
          birthPlace: { region: null, countries: ['UNSPECIFIED'], state: null },
          gender: 'male',
        },
      };

      Object.keys(numDataPairs).forEach(key => {
        const data = mykad.parse(key);
        expect(data).to.deep.equal(numDataPairs[key]);
      });
    });

    it('should parse a baby born today as current year, not 100 years ago', () => {
      const today = new Date();
      const yyyy = String(today.getFullYear());
      const yy = yyyy.slice(-2);
      const mm = String(today.getMonth() + 1).padStart(2, '0');
      const dd = String(today.getDate()).padStart(2, '0');
      const parsed = mykad.parse(`${yy}${mm}${dd}011234`);
      expect(parsed.birthDate).to.equal(`${yyyy}-${mm}-${dd}`);
    });

    it('should throw error for invalid birth date', () => {
      expect(() => mykad.parse('990231011234')).to.throw(Error);
      expect(() => mykad.parse('991301011234')).to.throw(Error);
    });

    it('should not have empty or duplicate countries in code 88', () => {
      const parsed = mykad.parse('900101881234');
      expect(parsed.birthPlace.countries).to.not.include('');
      expect(new Set(parsed.birthPlace.countries).size).to.equal(parsed.birthPlace.countries.length);
    });

    it('should return correct data object for valid formatted MyKad number', () => {
      const parsedData = mykad.parse('460911-02-1389');
      expect(parsedData).to.deep.equal({
        birthDate: '1946-09-11',
        birthPlace: { region: 'SOUTHEAST_ASIA', countries: ['MY'], state: 'KDH' },
        gender: 'male',
      });
    });

    it('should throw error for MyKad number with wrong format', () => {
      expect(() => mykad.parse('1910401052331')).to.throw(Error);
      expect(() => mykad.parse('910401-052331')).to.throw(Error);
      expect(() => mykad.parse('91040105-2331')).to.throw(Error);
    });

    it('should throw error for invalid input', () => {
      expect(() => mykad.parse('lololz')).to.throw(Error);
    });

    it('should throw error for invalid birth place codes', () => {
      const invalidBirthPlaceCodes = ['00', '17', '18', '19', '20', '39', '69', '70', '73', '80', '81', '94', '95', '96', '97'];

      invalidBirthPlaceCodes.forEach(code => {
        const icNum = `460911-${code}-1389`;
        expect(() => mykad.parse(icNum)).to.throw(Error);
      });
    });
  });

  describe('#format()', () => {
    it('should return formatted MyKad number', () => {
      expect(mykad.format('670822073459')).to.equal('670822-07-3459');
    });

    it('should return formatted MyKad number (when already formatted)', () => {
      expect(mykad.format('670822-07-3459')).to.equal('670822-07-3459');
    });

    it('should throw error for invalid or half-dashed MyKad number', () => {
      expect(() => mykad.format('67a642019435')).to.throw(Error);
      expect(() => mykad.format('670822-073459')).to.throw(Error);
    });
  });

  describe('#unformat()', () => {
    it('should return unformatted MyKad number', () => {
      expect(mykad.unformat('450312-09-4387')).to.equal('450312094387');
    });

    it('should do nothing for unformatted MyKad number', () => {
      expect(mykad.unformat('450312094387')).to.equal('450312094387');
    });

    it('should throw error for invalid or half-dashed MyKad number', () => {
      expect(() => mykad.unformat('95303132094287')).to.throw(Error);
      expect(() => mykad.unformat('45031209-4387')).to.throw(Error);
    });
  });

  describe('#generateRandom()', () => {
    it('should return multiple valid randomized MyKad numbers', () => {
      for (let i = 0; i < 100; i++) {
        const randomNo = mykad.generateRandom();
        expect(randomNo).to.have.lengthOf(12);
        expect(mykad.isValid(randomNo)).to.be.true;
      }
    });
  });
});
