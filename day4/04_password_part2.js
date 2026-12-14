const start = 130254;
const end = 678275;
let count = 0;

for (let number = start; number <= end; number++) {
    let temp = number;
    let previousValue = 10;
    let hasEqual = false;
    let isValid = true;
    let digitCount = 0;

    while (temp > 0) {
        let digit = temp % 10;

        if (digit > previousValue) {
            isValid = false;
            break;
        }

        if (digit === previousValue) {
            digitCount++;
        } else {
            if (digitCount === 2) {
                hasEqual = true;
            }
            digitCount = 1;
        }

        previousValue = digit;
        temp = Math.floor(temp / 10);
    }

    if (digitCount === 2) {
        hasEqual = true;
    }

    if (isValid && hasEqual) {
        count++;
    }
}

console.log(count);
