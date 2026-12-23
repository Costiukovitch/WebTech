function spinWords(str) {
    const words = str.split(' ');
    
    const result = words.map(word => {
        if (word.length >= 5) {
            return word.split('').reverse().join('');
        }
        return word;
    });
    
    return result.join(' ');
}


console.log(spinWords("Привет от Legacy"));
// "тевирП от ycageL"

console.log(spinWords("This is a test"));
// "This is a test" 