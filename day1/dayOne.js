const fs = require('fs');
const path = require('path');
const content = fs.readFileSync(path.join(__dirname, './puzzleInput.txt'), 'utf8');

function NumOfDialPointsPartOne(content) {
    const lines = content.split('\n');
    let count = 0;
    let start = 50;
    for (const line of lines) {
        const num = parseInt(line.slice(1), 10);
        if (Number.isNaN(num)) continue;
        const prev = start;
        if (line.charAt(0) === 'R') {
            start = (start + num) % 100;
        } else if (line.charAt(0) === 'L') {
            start = (start - num) % 100;
            if (start < 0) start += 100;
        }
        // count only when we landed on 0 from a positive value
        if (prev > 0 && start === 0) {
            count += 1;
        }
    }
    return count;
}

function NumOfDialPointsPartTwo(content) {
    const lines = content.split('\n');
    let count = 0;
    let start = 50;
    for (const line of lines) {
        const num = parseInt(line.slice(1), 10);
        if (Number.isNaN(num)) continue;
        const prev = start;
        const dir = line.charAt(0);
        const sign = dir === 'R' ? 1 : -1;
        const n = num;
        // Find smallest k in [1..n] such that (prev + sign*k) % 100 === 0
        // Solve for k: prev + sign*k ≡ 0 (mod 100) => k ≡ -sign*prev (mod 100)
        // Candidate k0 in 1..100 is ((-sign*prev % 100) + 100) % 100; if it's 0, interpret as 100
        let k0 = ((-sign * prev) % 100 + 100) % 100;
        if (k0 === 0) k0 = 100;
        // If k0 <= n, then we hit zero at k0 and then every +100 clicks
        if (k0 <= n) {
            count += 1 + Math.floor((n - k0) / 100);
        }
        // update position
        let end = prev + sign * n;
        start = end % 100;
        if (start < 0) start += 100;
    }
    return count;
}

console.log(NumOfDialPointsPartOne(content));
console.log(NumOfDialPointsPartTwo(content));