const fs = require('fs');
const path = require('path');
const content = fs.readFileSync(path.join(__dirname, './puzzleInput.txt'), 'utf8');

function LargestJoltagePartOne(content) {
    const inputs = content.split('\n').map(line => line.trim()).filter(line => line.length > 0);
    let totalJoltage = 0;
    
    for (const input of inputs) {
        const inputStr = input.toString();
        let currentMax = 0;
        
        // Check all possible pairs of batteries (not just adjacent)
        for (let i = 0; i < inputStr.length - 1; i++) {
            for (let j = i + 1; j < inputStr.length; j++) {
                const firstDigit = parseInt(inputStr.charAt(i), 10);
                const secondDigit = parseInt(inputStr.charAt(j), 10);
                const joltage = firstDigit * 10 + secondDigit;
                if (joltage > currentMax) {
                    currentMax = joltage;
                }
            }
        }
        
        totalJoltage += currentMax;
    }

    return totalJoltage;
}

function LargestJoltagePartTwo(content) {
    const inputs = content.split('\n').map(line => line.trim()).filter(line => line.length > 0);
    let totalJoltage = 0n; // Use BigInt for large numbers
    
    for (const input of inputs) {
        const inputStr = input.toString();
        const batteryCount = 12;
        const toRemove = inputStr.length - batteryCount;
        
        // Use a greedy stack-based approach to find the largest number
        // by removing k digits (similar to "Remove K Digits" but for maximum)
        const stack = [];
        let removedCount = 0;
        
        for (let i = 0; i < inputStr.length; i++) {
            const digit = inputStr.charAt(i);
            
            // Remove smaller digits from the stack if we can still remove more
            while (stack.length > 0 && 
                   removedCount < toRemove && 
                   stack[stack.length - 1] < digit) {
                stack.pop();
                removedCount++;
            }
            
            stack.push(digit);
        }
        
        // If we haven't removed enough digits, remove from the end
        while (removedCount < toRemove) {
            stack.pop();
            removedCount++;
        }
        
        const maxJoltageStr = stack.join('');
        totalJoltage += BigInt(maxJoltageStr);
    }
    
    return totalJoltage.toString();
}

console.log('Part One:', LargestJoltagePartOne(content));
console.log('Part Two:', LargestJoltagePartTwo(content));