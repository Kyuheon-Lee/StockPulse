import { describe, expect, it } from 'vitest';
import {
    formatCurrency,
    formatNumber,
    formatSignedCurrency,
    formatSignedPercent,
    getChangeDisplay,
} from './formatters';

describe('formatNumber', () => {
    it('천 단위 구분자와 소수 자릿수를 적용한다', () => {
        expect(formatNumber(1234567.891)).toBe('1,234,567.89');
        expect(formatNumber(15000, 0)).toBe('15,000');
        expect(formatNumber(undefined)).toBe('--');
    });
});

describe('formatCurrency', () => {
    it('USD 통화 형식으로 변환한다', () => {
        expect(formatCurrency(1234.5)).toBe('$1,234.50');
        expect(formatCurrency(10, 0)).toBe('$10');
    });

    it('값이 없거나 NaN이면 --를 반환한다', () => {
        expect(formatCurrency(undefined)).toBe('--');
        expect(formatCurrency(Number.NaN)).toBe('--');
    });
});

describe('부호 포맷', () => {
    it('0 이상이면 +를 붙인다', () => {
        expect(formatSignedCurrency(2.1)).toBe('+$2.10');
        expect(formatSignedCurrency(0)).toBe('+$0.00');
        expect(formatSignedPercent(1.111)).toBe('+1.11%');
    });

    it('음수는 - 부호를 유지한다', () => {
        expect(formatSignedCurrency(-3.4)).toBe('-$3.40');
        expect(formatSignedPercent(-0.82)).toBe('-0.82%');
    });
});

describe('getChangeDisplay', () => {
    it('상승/하락에 맞는 라벨과 톤을 만든다', () => {
        expect(getChangeDisplay(2.1, 1.11)).toEqual({
            label: '+$2.10 (+1.11%)',
            tone: 'up',
        });
        expect(getChangeDisplay(-3.4, -0.82)).toEqual({
            label: '-$3.40 (-0.82%)',
            tone: 'down',
        });
    });

    it('값이 없으면 중립 톤과 --를 반환한다', () => {
        expect(getChangeDisplay(undefined, undefined)).toEqual({
            label: '--',
            tone: 'neutral',
        });
    });
});
