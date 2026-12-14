const assert = require("node:assert");
const { describe, it } = require("node:test");
const { sumOfFuelRequirement } = require("../day1/01_day1");
const { sumOfFuelRequirementSeparetly } = require("../day1/02_day1");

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

describe("sumOfFuelRequirement separtely", () => {
    it("should return 966", () => {
        assert.strictEqual(sumOfFuelRequirementSeparetly([1969]), 966);
    });
    it("should return 2", () => {
        assert.strictEqual(sumOfFuelRequirementSeparetly([14]), 2);
    });
    it("should return 33583", () => {
        assert.strictEqual(sumOfFuelRequirementSeparetly([100756]), 50346);
    });
});
