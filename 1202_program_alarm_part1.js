const intCode = [
    1, 12, 2, 3, 1, 1, 2, 3, 1, 3, 4, 3, 1, 5, 0, 3, 2, 1, 6, 19, 1, 19, 5, 23,
    2, 13, 23, 27, 1, 10, 27, 31, 2, 6, 31, 35, 1, 9, 35, 39, 2, 10, 39, 43, 1,
    43, 9, 47, 1, 47, 9, 51, 2, 10, 51, 55, 1, 55, 9, 59, 1, 59, 5, 63, 1, 63,
    6, 67, 2, 6, 67, 71, 2, 10, 71, 75, 1, 75, 5, 79, 1, 9, 79, 83, 2, 83, 10,
    87, 1, 87, 6, 91, 1, 13, 91, 95, 2, 10, 95, 99, 1, 99, 6, 103, 2, 13, 103,
    107, 1, 107, 2, 111, 1, 111, 9, 0, 99, 2, 14, 0, 0,
];

const add = (interpreter) => {
    const { program, currentIndex } = interpreter;
    const [op1, op2, target] = program.slice(
        currentIndex + 1,
        currentIndex + 4,
    );

    program[target] = program[op1] + program[op2];
    interpreter.currentIndex += 4;

    return interpreter;
};

const multiply = (interpreter) => {
    const { program, currentIndex } = interpreter;
    const [op1, op2, target] = program.slice(
        currentIndex + 1,
        currentIndex + 4,
    );

    program[target] = program[op1] * program[op2];
    interpreter.currentIndex += 4;

    return interpreter;
};

const halt = (interpreter) => {
    return (interpreter.isHalt = true);
};

const programAlarm = (intcode) => {
    const program = [...intcode];

    const interpreter = {
        isHalt: false,
        currentIndex: 0,
        program,
    };

    const opcode = {
        1: add,
        2: multiply,
        99: halt,
    };

    while (!interpreter.isHalt) {
        while (!opcode[interpreter.program[interpreter.currentIndex]]) {
            interpreter.currentIndex += 1;
        }

        opcode[interpreter.program[interpreter.currentIndex]](interpreter);
    }

    return interpreter.program;
};

console.log(programAlarm(intCode));

module.exports = {
    programAlarm,
};
