function checkPalindrome(word) {
    const cleanWord = word.toLowerCase().replaceAll(' ', '');
    const reversedWord = cleanWord.split('').reverse().join('');

    if (cleanWord === reversedWord) {
        console.log(`Слово ${word} является палиндромом`);
    } else {
        console.log(`Слово ${word} не является палиндромом`);
    }
}

// Проверка примеров
checkPalindrome('Довод');
checkPalindrome('Сантимент');