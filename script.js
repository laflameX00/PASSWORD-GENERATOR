function generatePassword(length, includeLowercase, includeUppercase, includeNumbers, includeSymbols) {
    const lowercaseLetters = 'abcdefghijklmnopqrstuvwxyz';
    const uppercaseLetters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const numbers = '0123456789';
    const symbols = "!@#$%^&*()_+=-{}[]|\\:;\"<>,.?/~`";

    let allowedCharacters = '';
    let password = '';
    allowedCharacters += includeLowercase ? lowercaseLetters : '';
    allowedCharacters += includeUppercase ? uppercaseLetters : '';
    allowedCharacters += includeNumbers ? numbers : '';
    allowedCharacters += includeSymbols ? symbols : '';

    if (length <= 0) {
        return 'Invalid length!';
    }
    if (allowedCharacters.length === 0) {
        return 'Please select at least one option!';
    }

    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * allowedCharacters.length);
        password += allowedCharacters[randomIndex];
    }
    return password;
}

// DOM stuff
document.getElementById('generateBtn').addEventListener('click', () => {
    const length = parseInt(document.getElementById('length').value);
    const password = generatePassword(
        length,
        document.getElementById('lowercase').checked,
        document.getElementById('uppercase').checked,
        document.getElementById('numbers').checked,
        document.getElementById('symbols').checked
    );
    document.getElementById('passwordOutput').value = password;
});

document.getElementById('copyBtn').addEventListener('click', () => {
    const output = document.getElementById('passwordOutput');
    if (output.value) {
        navigator.clipboard.writeText(output.value);
        alert('Password copied to clipboard!');
    }
});