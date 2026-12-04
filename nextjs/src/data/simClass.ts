/**
 * Simulator data: MLB pay by season for a Top 100 prospects list from 2012.
 * Taken from the company's "Top 100 - 2012" pay sheet.
 *
 * Seasons through SIM_LAST_PAID_YEAR have been paid. Later seasons are what
 * the sheet lists under current contracts: not paid yet, and the page says so
 * wherever it counts them. Pay from before 2012 is left out, because the
 * illustration starts in 2012.
 *
 * Each list runs to the last season with any pay, and at least to
 * SIM_LAST_PAID_YEAR.
 *
 * Pending legal sign-off, like the rest of the simulator.
 */
export const SIM_FIRST_YEAR = 2012;
/** The last season that has been played and paid. */
export const SIM_LAST_PAID_YEAR = 2026;

export type SimScenario = {
  id: string;
  name: string;
  meta: string;
  /** MLB pay per season from SIM_FIRST_YEAR, summed across everyone in the scenario. */
  payByYear: readonly number[];
  /** How many equal agreements the investment is spread across. */
  split: number;
};

/** Pay from 2012 on, paid and under contract, for each of the 100, in rank order. */
export const SIM_CLASS_CAREER_PAY: readonly number[] = [
  52_611_852, 363_629_629, 479_075_833, 41_324_301, 24_607_916, 485_310_896, 54_865_029,
  78_899_590, 103_383_079, 28_036_852, 327_222_046, 1_184_325, 1_299_360, 29_627_500, 6_396_720,
  6_868_632, 557_334, 34_720_097, 81_233_776, 15_045_711, 8_198_479, 288_638_340, 33_482_744,
  54_799_750, 55_245_570, 3_175_000, 276_627_240, 241_005_242, 69_550_993, 45_474_569, 5_531_714,
  382_565_428, 203_825, 16_497_793, 229_685_613, 12_049_038, 134_591_111, 29_320_822, 27_800_000,
  123_257_076, 29_383_341, 7_152_081, 628_850, 10_852_890, 559_958, 500_000, 58_585_332, 71_038,
  17_672_352, 1_727_316, 140_492_249, 2_434_148, 38_030_115, 26_974_289, 89_658_272, 3_002_915,
  2_316_483, 11_634_931, 181_935, 730_069, 1_887_294, 162_632_493, 4_273_000, 163_158, 62_898_066,
  6_912_598, 52_659_148, 100_914_259, 65_983_247, 185_395_296, 38_371_269, 70_452_149, 1_622_816,
  37_751_804, 9_432_487, 352_780_366, 49_068_646, 2_102_830, 1_116_456, 0, 3_601_810, 65_695_155,
  1_216_832, 187_216_590, 126_780_796, 1_675_286, 1_989_400, 2_519_024, 23_750_000, 49_971_790,
  6_369_278, 6_475_176, 1_879_164, 1_374_304, 57_818_904, 1_379_209, 88_736, 1_153_295, 314_684,
  36_213_500,
];

export const SIM_SCENARIOS: readonly SimScenario[] = [
  {
    id: "machado",
    name: "Manny Machado",
    meta: "No. 6 prospect in 2012",
    payByYear: [
      112_786, 520_000, 519_000, 548_000, 5_000_000, 11_500_000, 15_999_999, 30_000_000,
      11_111_111, 30_000_000, 30_000_000, 23_000_000, 13_000_000, 13_000_000, 21_000_000,
      40_000_000, 40_000_000, 40_000_000, 40_000_000, 40_000_000, 40_000_000, 40_000_000,
    ],
    split: 1,
  },
  {
    id: "richards",
    name: "Garrett Richards",
    meta: "No. 67 prospect in 2012",
    payByYear: [
      480_000, 495_000, 520_000, 3_200_000, 6_425_000, 6_850_000, 7_300_000, 7_000_000, 3_889_148,
      11_000_000, 5_500_000, 0, 0, 0, 0,
    ],
    split: 1,
  },
  {
    id: "syndergaard",
    name: "Noah Syndergaard",
    meta: "No. 95 prospect in 2012",
    payByYear: [
      0, 0, 0, 410_437, 535_375, 605_500, 2_975_000, 6_000_000, 3_592_592, 9_700_000, 21_000_000,
      13_000_000, 0, 0, 0,
    ],
    split: 1,
  },
  {
    id: "spangenberg",
    name: "Cory Spangenberg",
    meta: "No. 81 prospect in 2012",
    payByYear: [
      0, 0, 76_502, 508_500, 517_700, 545_000, 1_700_000, 238_724, 0, 0, 15_384, 0, 0, 0, 0,
    ],
    split: 1,
  },
  {
    id: "class",
    name: "All 100 prospects",
    meta: "The whole 2012 Top 100, your money split evenly",
    payByYear: [
      26_429_139, 35_766_489, 55_408_042, 84_911_916, 153_961_459, 271_723_749, 389_234_992,
      529_746_472, 249_847_201, 671_420_112, 673_283_471, 634_653_634, 538_595_122, 497_793_594,
      420_764_312, 331_700_000, 226_116_666, 170_616_666, 164_116_668, 118_333_333, 75_333_333,
      75_333_333, 10_333_333, 10_333_333, 10_333_333, 10_333_333, 10_333_333, 10_333_333,
      10_333_333, 10_333_333, 2_333_337,
    ],
    split: 100,
  },
];
