const fs = require('fs');
const path = require('path');
const content = fs.readFileSync(path.join(__dirname, './puzzleInput.txt'), 'utf8');

function isInvalidId(id) {
    const idStr = id.toString();
    const length = idStr.length;
    
    // ID must have even length to be a repeated pattern
    if (length % 2 !== 0) return false;
    
    const halfLength = length / 2;
    const firstHalf = idStr.substring(0, halfLength);
    const secondHalf = idStr.substring(halfLength);
    
    // Check if first half equals second half
    return firstHalf === secondHalf;
}

function NumOfInvalidIdsPartOne(content) {
    const ranges = content.split(',');
    let sumOfInvalidIds = 0;
    
    for (const range of ranges) {
        const [minStr, maxStr] = range.split('-');
        const min = parseInt(minStr, 10);
        const max = parseInt(maxStr, 10);
        if (Number.isNaN(min) || Number.isNaN(max)) continue;
        
        // Check all IDs in the range
        for (let id = min; id <= max; id++) {
            if (isInvalidId(id)) {
                sumOfInvalidIds += id;
            }
        }
    }
    return sumOfInvalidIds;
}

function isInvalidIdPartTwo(id) {
    const idStr = id.toString();
    const length = idStr.length;
    
    // Try all possible pattern lengths from 1 to length/2
    for (let patternLength = 1; patternLength <= length / 2; patternLength++) {
        // Check if the ID length is divisible by pattern length
        if (length % patternLength !== 0) continue;
        
        const pattern = idStr.substring(0, patternLength);
        let isRepeated = true;
        
        // Check if the pattern repeats throughout the entire ID
        for (let i = patternLength; i < length; i += patternLength) {
            if (idStr.substring(i, i + patternLength) !== pattern) {
                isRepeated = false;
                break;
            }
        }
        
        // If pattern repeats at least twice (length/patternLength >= 2)
        if (isRepeated && length / patternLength >= 2) {
            return true;
        }
    }
    
    return false;
}

function NumOfInvalidIdsPartTwo(content) {
    const ranges = content.split(',');
    let sumOfInvalidIds = 0;
    
    for (const range of ranges) {
        const [minStr, maxStr] = range.split('-');
        const min = parseInt(minStr, 10);
        const max = parseInt(maxStr, 10);
        if (Number.isNaN(min) || Number.isNaN(max)) continue;
        
        // Check all IDs in the range
        for (let id = min; id <= max; id++) {
            if (isInvalidIdPartTwo(id)) {
                sumOfInvalidIds += id;
            }
        }
    }
    return sumOfInvalidIds;
}

console.log('Part One - Sum of invalid IDs:', NumOfInvalidIdsPartOne(content));
console.log('Part Two - Sum of invalid IDs:', NumOfInvalidIdsPartTwo(content));