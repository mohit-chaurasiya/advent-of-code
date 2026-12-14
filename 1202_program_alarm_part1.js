const intCode = [
    1, 12, 2, 3, 1, 1, 2, 3, 1, 3, 4, 3, 1, 5, 0, 3, 2, 1, 6, 19, 1, 19, 5, 23,
    2, 13, 23, 27, 1, 10, 27, 31, 2, 6, 31, 35, 1, 9, 35, 39, 2, 10, 39, 43, 1,
    43, 9, 47, 1, 47, 9, 51, 2, 10, 51, 55, 1, 55, 9, 59, 1, 59, 5, 63, 1, 63,
    6, 67, 2, 6, 67, 71, 2, 10, 71, 75, 1, 75, 5, 79, 1, 9, 79, 83, 2, 83, 10,
    87, 1, 87, 6, 91, 1, 13, 91, 95, 2, 10, 95, 99, 1, 99, 6, 103, 2, 13, 103,
    107, 1, 107, 2, 111, 1, 111, 9, 0, 99, 2, 14, 0, 0,
];

const add = (memory) => {
    const { program, address } = memory;
    const [param1, param2, param3] = program.slice(address + 1, address + 4);

    program[param3] = program[param1] + program[param2];
    memory.address += 4;

    return memory;
};

const multiply = (memory) => {
    const { program, address } = memory;
    const [param1, param2, param3] = program.slice(address + 1, address + 4);

    program[param3] = program[param1] * program[param2];
    memory.address += 4;

    return memory;
};

const halt = (memory) => {
    return (memory.isHalt = true);
};

const programAlarm = (intcode) => {
    const program = [...intcode];

    const memory = {
        isHalt: false,
        address: 0,
        program,
    };

    const opcode = {
        1: add,
        2: multiply,
        99: halt,
    };

    while (!memory.isHalt) {
        const instructionPointer = opcode[memory.program[memory.address]];
        while (!instructionPointer) {
            memory.address += 1;
        }

        opcode[memory.program[memory.address]](memory);
    }

    return memory.program;
};

// console.log(programAlarm(intCode));

module.exports = {
    programAlarm,
};
