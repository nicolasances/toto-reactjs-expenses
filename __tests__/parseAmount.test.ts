import { parseAmount } from '@/utils/parseAmount';

describe('parseAmount', () => {

    it('returns a number for an integer text', () => {
        expect(parseAmount('24')).toBe(24);
    });

    it('accepts a comma as decimal separator', () => {
        expect(parseAmount('24,5')).toBe(24.5);
    });

    it('accepts a dot as decimal separator', () => {
        expect(parseAmount('24.5')).toBe(24.5);
    });

    it('handles a trailing separator while typing', () => {
        expect(parseAmount('24,')).toBe(24);
    });

    it('returns undefined for invalid text', () => {
        expect(parseAmount('abc')).toBeUndefined();
        expect(parseAmount('')).toBeUndefined();
        expect(parseAmount('-3')).toBeUndefined();
    });
});
