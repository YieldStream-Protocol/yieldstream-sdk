import { toStroops, fromStroops, safeBigNumber } from '../src/utils/math-helpers';

describe('BigNumber Math Helpers', () => {
  it('should accurately convert decimal strings to stroops', () => {
    expect(toStroops("10.50")).toBe("105000000");
    expect(toStroops("0.0000001")).toBe("1");
  });

  it('should accurately convert stroops back to decimal strings', () => {
    expect(fromStroops("105000000")).toBe("10.5000000");
    expect(fromStroops("1")).toBe("0.0000001");
  });

  it('should throw on invalid numerical inputs', () => {
    expect(() => safeBigNumber("invalid")).toThrow();
  });
});