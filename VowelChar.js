   let wordNumber = prompt('Write a number?',).toLowerCase();
        let startNum = 0;


        function vowel() {
            for (let char of wordNumber) {
                if (char == "a" || char === "e" || char === "i" || char === "o" || char === "u") {
                    startNum = startNum + 1;
                }
            }
            return startNum;
        }
        console.log(vowel())