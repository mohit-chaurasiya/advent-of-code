const assert = require("node:assert");
const { describe, it } = require("node:test");
const { sumOfFuelRequirement } = require("../01_day1");

describe("sumOfFuelRequirement", () => {
    it("should return 654", () => {
        assert.strictEqual(sumOfFuelRequirement([1969]), 654);
    });
    it("should return 2", () => {
        assert.strictEqual(sumOfFuelRequirement([14]), 2);
    });
    it("should return 33583", () => {
        assert.strictEqual(sumOfFuelRequirement([100756]), 33583);
    });
});
