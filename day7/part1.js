const intCode = [
  3, 15, 3, 16, 1002, 16, 10, 16, 1, 16, 15, 15, 4, 15, 99, 0, 0,
];

const getParameterValue = (program, address, mode) => {
  const parameter = program[address];

  return mode === 0 ? program[parameter] : parameter;
};

const jumpIfTrue = (memory, modes) => {
  const { program, address } = memory;
  const param1 = getParameterValue(program, address + 1, modes[0]);
  const param2 = getParameterValue(program, address + 2, modes[1]);

  memory.address = param1 !== 0 ? param2 : memory.address + 3;
};

const jumpIfFalse = (memory, modes) => {
  const { program, address } = memory;
  const param1 = getParameterValue(program, address + 1, modes[0]);
  const param2 = getParameterValue(program, address + 2, modes[1]);

  memory.address = param1 === 0 ? param2 : memory.address + 3;
};

const lessThan = (memory, modes) => {
  const { program, address } = memory;
  const param1 = getParameterValue(program, address + 1, modes[0]);
  const param2 = getParameterValue(program, address + 2, modes[1]);
  const destination = program[address + 3];

  program[destination] = param1 < param2 ? 1 : 0;

  memory.address += 4;
};

const equal = (memory, modes) => {
  const { program, address } = memory;
  const param1 = getParameterValue(program, address + 1, modes[0]);
  const param2 = getParameterValue(program, address + 2, modes[1]);
  const destination = program[address + 3];

  program[destination] = param1 === param2 ? 1 : 0;

  memory.address += 4;
};

const add = (memory, modes) => {
  const { program, address } = memory;

  const param1 = getParameterValue(program, address + 1, modes[0]);
  const param2 = getParameterValue(program, address + 2, modes[1]);
  const destination = program[address + 3];

  program[destination] = param1 + param2;
  memory.address += 4;
};

const multiply = (memory, modes) => {
  const { program, address } = memory;

  const param1 = getParameterValue(program, address + 1, modes[0]);
  const param2 = getParameterValue(program, address + 2, modes[1]);
  const destination = program[address + 3];

  program[destination] = param1 * param2;
  memory.address += 4;
};

const input = (memory) => {
  const { program, address } = memory;

  const destination = program[address + 1];

  program[destination] = memory.input.shift();
  memory.address += 2;
};

const output = (memory, modes) => {
  const { program, address } = memory;

  const value = getParameterValue(program, address + 1, modes[0]);

  memory.outputs.push(value);
  memory.address += 2;
};

const halt = (memory) => {
  memory.isHalt = true;
};

const programAlarm = (intcode, ...inputValue) => {
  const program = [...intcode];

  const memory = {
    isHalt: false,
    address: 0,
    program,
    input: inputValue,
    outputs: [],
  };

  const opcode = {
    1: add,
    2: multiply,
    3: input,
    4: output,
    5: jumpIfTrue,
    6: jumpIfFalse,
    7: lessThan,
    8: equal,
    99: halt,
  };

  while (!memory.isHalt) {
    const instruction = memory.program[memory.address];

    const operation = instruction % 100;
    const modes = [
      Math.floor(instruction / 100) % 10,
      Math.floor(instruction / 1000) % 10,
      Math.floor(instruction / 10000) % 10,
    ];

    const execute = opcode[operation];
    if (!execute) return "Error";
    execute(memory, modes);
  }

  return memory.outputs.at(-1);
};

const amplifier = (intCode, inputVal, signal) =>
  programAlarm(intCode, inputVal, signal);

const getSignal = (intCode, input) => {
  const [a, b, c, d, e] = input;

  const OP1 = amplifier(intCode, a, 0);
  const OP2 = amplifier(intCode, b, OP1);
  const OP3 = amplifier(intCode, c, OP2);
  const OP4 = amplifier(intCode, d, OP3);
  const OP5 = amplifier(intCode, e, OP4);

  return OP5;
};

const isValid = (combination) =>
  combination.includes(0) &&
  combination.includes(1) &&
  combination.includes(2) &&
  combination.includes(3) &&
  combination.includes(4);

const getThrusters = (intCode) => {
  const thruster = [];

  for (let i = 1234; i <= 43210; i++) {
    const combination = String(i).padStart(5, 0).split("").map(Number);
    if (isValid(combination)) thruster.push(getSignal(intCode, combination));
  }

  return thruster;
};

const maxThruster = (thruster) => Math.max(...thruster);
const thruster = getThrusters(intCode);

console.log(maxThruster(thruster));
