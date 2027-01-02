/**
 * @param {string} s
 * @return {number}
 */
var secondHighest = function(s) {
    let first = -1;
    let second = -1;

    for (let i = 0; i < s.length; i++) {
        const char = s[i];

        if (char >= '0' && char <= '9') {
            const num = Number(char);

            if (num > first) {
                second = first;
                first = num;
            } else if (num > second && num !== first) {
                second = num;
            }
        }
    }

    return second;
};

console.log(secondHighest("dfa12321afd")); 