import { ColorTranslator } from '../src';
import { COLORS } from './tests.constants';

COLORS.forEach((item): void => {

    describe(`HWB tests for ${item.HWB}`, (): void => {

        const HWB = { ...item.HWBObject };
        const HWBA = { ...item.HWBAObject };
        const HWBPercentages = { ...HWB, W: HWB.W + '%', B: HWB.B + '%' };
        const HWBAPercentages = { ...HWBA, W: HWBA.W + '%', B: HWBA.B + '%', A: '100%' };
        const HWBBigHue = { ...HWB, H: HWB.H + 360 };
        const HWBABigHue = { ...HWBA, H: HWBA.H + 360 };
        const HWBLowHue = { ...HWB, H: HWB.H - 360 };
        const HWBALowHue = { ...HWBA, H: HWBA.H - 360 };
        const options = { decimals: 0 };
        const legacyOptions = { ...options, legacyCSS: true };

        it(`HWB with percentages ${JSON.stringify(HWBPercentages)}`, (): void => {

            expect(ColorTranslator.toRGB(HWBPercentages, options)).toBe(item.RGB);
            expect(ColorTranslator.toRGB(HWBPercentages, legacyOptions)).toBe(item.RGBLegacy);
            expect(ColorTranslator.toRGBObject(HWBPercentages, options)).toEqual(item.RGBObject);

            expect(ColorTranslator.toHWB(HWBPercentages, options)).toBe(item.HWB);
            expect(ColorTranslator.toHWBObject(HWBPercentages, options)).toEqual(item.HWBObject);

            expect(ColorTranslator.toRGB(HWBPercentages)).toMatchSnapshot();
            expect(ColorTranslator.toHWB(HWBPercentages)).toMatchSnapshot();

        });

        it(`HWBA with percentages ${JSON.stringify(HWBAPercentages)}`, (): void => {

            expect(ColorTranslator.toRGBA(HWBAPercentages, options)).toBe(item.RGBA);
            expect(ColorTranslator.toRGBA(HWBAPercentages, legacyOptions)).toBe(item.RGBALegacy);
            expect(ColorTranslator.toRGBAObject(HWBAPercentages, options)).toEqual(item.RGBAObject);

            expect(ColorTranslator.toHWBA(HWBAPercentages, options)).toBe(item.HWBA);
            expect(ColorTranslator.toHWBAObject(HWBAPercentages, options)).toEqual(item.HWBAObject);

            expect(ColorTranslator.toRGBA(HWBAPercentages)).toMatchSnapshot();
            expect(ColorTranslator.toHWB(HWBAPercentages)).toMatchSnapshot();

        });

        it(`HWB big hue ${JSON.stringify(HWBBigHue)}`, (): void => {

            expect(ColorTranslator.toRGB(HWBBigHue, options)).toBe(item.RGB);
            expect(ColorTranslator.toRGB(HWBBigHue, legacyOptions)).toBe(item.RGBLegacy);
            expect(ColorTranslator.toRGBObject(HWBBigHue, options)).toEqual(item.RGBObject);

            expect(ColorTranslator.toHWB(HWBBigHue, options)).toBe(item.HWB);
            expect(ColorTranslator.toHWBObject(HWBBigHue, options)).toEqual(item.HWBObject);

        });

        it(`HWBA big hue ${JSON.stringify(HWBABigHue)}`, (): void => {

            expect(ColorTranslator.toRGBA(HWBABigHue, options)).toBe(item.RGBA);
            expect(ColorTranslator.toRGBA(HWBABigHue, legacyOptions)).toBe(item.RGBALegacy);
            expect(ColorTranslator.toRGBAObject(HWBABigHue, options)).toEqual(item.RGBAObject);

            expect(ColorTranslator.toHWBA(HWBABigHue, options)).toBe(item.HWBA);
            expect(ColorTranslator.toHWBAObject(HWBABigHue, options)).toEqual(item.HWBAObject);

        });

        it(`HWB low hue ${JSON.stringify(HWBLowHue)}`, (): void => {

            expect(ColorTranslator.toRGB(HWBLowHue, options)).toBe(item.RGB);
            expect(ColorTranslator.toRGB(HWBLowHue, legacyOptions)).toBe(item.RGBLegacy);
            expect(ColorTranslator.toRGBObject(HWBLowHue, options)).toEqual(item.RGBObject);

            expect(ColorTranslator.toHWB(HWBLowHue, options)).toBe(item.HWB);
            expect(ColorTranslator.toHWBObject(HWBLowHue, options)).toEqual(item.HWBObject);

        });

        it(`HWBA low hue ${JSON.stringify(HWBALowHue)}`, (): void => {

            expect(ColorTranslator.toRGBA(HWBALowHue, options)).toBe(item.RGBA);
            expect(ColorTranslator.toRGBA(HWBALowHue, legacyOptions)).toBe(item.RGBALegacy);
            expect(ColorTranslator.toRGBAObject(HWBALowHue, options)).toEqual(item.RGBAObject);

            expect(ColorTranslator.toHWBA(HWBALowHue, options)).toBe(item.HWBA);
            expect(ColorTranslator.toHWBAObject(HWBALowHue, options)).toEqual(item.HWBAObject);

        });

    });

});

describe('HWB with a sum of whiteness and blackness of 100% or more', (): void => {

    const options = { decimals: 0 };

    it.each([
        ['hwb(120 60% 40%)', 'rgb(153 153 153)'],
        ['hwb(120 80% 40%)', 'rgb(170 170 170)'],
        ['hwb(76 40% 80%)', 'rgb(85 85 85)'],
        ['hwb(300 100% 100%)', 'rgb(128 128 128)'],
        ['hwb(0 0% 100%)', 'rgb(0 0 0)']
    ])('%s is the gray %s', (hwb: string, rgb: string): void => {
        expect(ColorTranslator.toRGB(hwb, options)).toBe(rgb);
    });

    it('The alpha channel is preserved', (): void => {
        const gray = { R: 170, G: 170, B: 170, A: 0.5 };
        expect(ColorTranslator.toRGBAObject('hwb(120 80% 40% / 0.5)', { decimals: 2 })).toEqual(gray);
        expect(ColorTranslator.toRGBAObject({ H: 120, W: 80, B: 40, A: 0.5 }, { decimals: 2 })).toEqual(gray);
    });

});
