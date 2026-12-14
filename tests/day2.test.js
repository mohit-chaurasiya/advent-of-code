const assert = require("node:assert");
const { describe, it } = require("node:test");
const { programAlarm } = require("../day2/1202_program_alarm_part1");

describe("1202 Program Alarm", () => {
    it("should return [2, 4, 4, 5, 99, 9801]", () => {
        assert.deepStrictEqual(
            programAlarm([2, 4, 4, 5, 99, 0]),
            [2, 4, 4, 5, 99, 9801],
        );
    });
    it("should return [30, 1, 1, 4, 2, 5, 6, 0, 99]", () => {
        assert.deepStrictEqual(
            programAlarm([1, 1, 1, 4, 99, 5, 6, 0, 99]),
            [30, 1, 1, 4, 2, 5, 6, 0, 99],
        );
    });
    it("should return [2, 0, 0, 0, 99]", () => {
        assert.deepStrictEqual(
            programAlarm([1, 0, 0, 0, 99]),
            [2, 0, 0, 0, 99],
        );
    });
});
