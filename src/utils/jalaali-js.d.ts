// src/types/jalaali-js.d.ts
declare module "jalaali-js" {
  export interface JalaaliDate {
    jy: number;
    jm: number;
    jd: number;
  }

  export interface GregorianDate {
    gy: number;
    gm: number;
    gd: number;
  }

  export type ToJalaaliFn = {
    (date: Date): JalaaliDate;
    (gy: number, gm: number, gd: number): JalaaliDate;
  };

  export const toJalaali: ToJalaaliFn;
  export function toGregorian(jy: number, jm: number, jd: number): GregorianDate;
  export function isLeapJalaaliYear(jy: number): boolean;
  export function jalaaliMonthLength(jy: number, jm: number): number;

  const _default: {
    toJalaali: ToJalaaliFn;
    toGregorian: typeof toGregorian;
    isLeapJalaaliYear: typeof isLeapJalaaliYear;
    jalaaliMonthLength: typeof jalaaliMonthLength;
  };
  export default _default;
}
