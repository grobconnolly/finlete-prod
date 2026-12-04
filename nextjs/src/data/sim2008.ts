/**
 * 2008 simulator data: MLB pay by season, 2008 to 2026, for the Baseball
 * America Top 100 prospects of 2008. Taken from the company's
 * "Top 100 - 2008" pay sheet. Pay from before 2008 is left out, because the
 * illustration starts in 2008.
 *
 * The sheet has gaps that are shown here as it has them: a blank season is 0.
 * Pending legal sign-off, like the rest of the simulator.
 */
export const SIM_FIRST_YEAR = 2008;

export type SimScenario = {
  id: string;
  name: string;
  meta: string;
  /** MLB pay per season from SIM_FIRST_YEAR, summed across everyone in the scenario. */
  payByYear: readonly number[];
  /** How many equal agreements the investment is spread across. */
  split: number;
};

/** Career pay, 2008 to 2026, for each of the 100, in rank order. */
export const SIM_CLASS_CAREER_PAY: readonly number[] = [
  96_912_313, 141_852_890, 11_607_653, 62_138_145, 45_222_918, 39_471_628, 303_876_410, 9_523_000,
  117_092_093, 250_609_165, 4_325_500, 62_174_958, 174_616_285, 129_992_946, 43_909_738, 580_000,
  77_501_196, 94_722_443, 130_210_764, 493_000, 126_561_000, 86_977_521, 480_000, 0, 4_858_000,
  65_356_344, 588_551, 189_312_596, 0, 49_000_000, 1_857_000, 81_879_200, 481_000, 166_010_613,
  2_387_465, 62_968_051, 16_616_667, 2_900_000, 1_070_284, 480_000, 76_318_635, 480_000, 480_000,
  264_386_759, 720_000, 850_000, 20_951_000, 1_250_000, 62_563, 0, 10_506_994, 50_385_920, 424_000,
  78_436_224, 1_612_000, 14_830_000, 0, 1_891_824, 8_719_700, 0, 1_490_000, 160_655, 5_000_000,
  9_762_500, 23_000_000, 359_199_999, 13_037_948, 0, 1_180_191, 20_800_212, 0, 10_156_000, 850_000,
  16_500_000, 2_723_587, 480_000, 0, 3_603_320, 950_000, 2_654_695, 9_632_303, 0, 217_595, 0,
  119_152, 507_500, 0, 575_000, 6_250_000, 334_699, 5_142_915, 1_645_429, 19_350_340, 2_381_051,
  1_323_879, 507_500, 19_040_800, 0, 5_750_000, 8_687_954,
];

export const SIM_SCENARIOS: readonly SimScenario[] = [
  {
    id: "scherzer",
    name: "Max Scherzer",
    meta: "No. 66 prospect in 2008",
    payByYear: [
      950_000, 1_450_000, 950_000, 600_000, 3_750_000, 6_725_000, 15_525_000, 15_175_000,
      15_100_000, 15_175_000, 15_100_000, 15_100_000, 15_000_000, 15_100_000, 58_333_333,
      58_333_333, 58_333_333, 30_500_000, 18_000_000,
    ],
    split: 1,
  },
  {
    id: "gonzalez",
    name: "Gio Gonzalez",
    meta: "No. 26 prospect in 2008",
    payByYear: [
      0, 405_000, 405_000, 420_000, 3_750_000, 0, 8_500_000, 11_000_000, 12_000_000, 12_000_000,
      12_000_000, 1_709_677, 2_166_667, 1_000_000, 0, 0, 0, 0, 0,
    ],
    split: 1,
  },
  {
    id: "lofgren",
    name: "Chuck Lofgren",
    meta: "No. 71 prospect in 2008",
    payByYear: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    split: 1,
  },
  {
    id: "class",
    name: "All 100 prospects",
    meta: "The whole 2008 Top 100, your money split evenly",
    payByYear: [
      20_188_603, 31_124_425, 38_691_879, 71_007_798, 123_204_683, 197_396_829, 291_316_422,
      342_570_814, 424_563_907, 393_700_990, 366_085_705, 331_475_618, 157_054_314, 271_019_559,
      269_884_716, 190_576_948, 127_580_615, 63_920_917, 30_573_438,
    ],
    split: 100,
  },
];
