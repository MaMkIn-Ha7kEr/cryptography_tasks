document.addEventListener('DOMContentLoaded', () => {
const inputEl = document.getElementById('inputText');
const outputEl = document.getElementById('outputText');
const shiftEl = document.getElementById('shiftKey');
const encryptBtn = document.getElementById('encryptBtn');
const decryptBtn = document.getElementById('decryptBtn');


const cyrillic = 'абвгдеёжзийклмнопрстуфхцчшщъыьэюя';
const cyrillicUpper = 'АБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ';
const latin = 'abcdefghijklmnopqrstuvwxyz';
const latinUpper = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

function shiftChar(char, shift, alphabet, alphabetUpper) {
    const len = alphabet.length;
    const idx = alphabet.indexOf(char);
    if (idx !== -1) {
        const newIdx = ((idx + shift) % len + len) % len;
        return alphabet[newIdx];
    }
    const idxUpper = alphabetUpper.indexOf(char);
    if (idxUpper !== -1) {
        const newIdx = ((idxUpper + shift) % len + len) % len;
        return alphabetUpper[newIdx];
    }
    return char;
}

function process(isEncrypt) {
    try {
        const text = inputEl.value;
        let shift = parseInt(shiftEl.value, 10);
        
        if (isNaN(shift)) {
            shift = 0;
        }
        
        if (!isEncrypt) {
            shift = -shift;
        }

        shift = shift % 33;

        let result = '';
        for (let i = 0; i < text.length; i++) {
            const char = text[i];
            let newChar = char;

            if (cyrillic.includes(char)) {
                const idx = cyrillic.indexOf(char);
                const newIdx = ((idx + shift) % 33 + 33) % 33;
                newChar = cyrillic[newIdx];
            } else if (cyrillicUpper.includes(char)) {
                const idx = cyrillicUpper.indexOf(char);
                const newIdx = ((idx + shift) % 33 + 33) % 33;
                newChar = cyrillicUpper[newIdx];
            } else if (latin.includes(char)) {
                const idx = latin.indexOf(char);
                const newIdx = ((idx + shift) % 26 + 26) % 26;
                newChar = latin[newIdx];
            } else if (latinUpper.includes(char)) {
                const idx = latinUpper.indexOf(char);
                const newIdx = ((idx + shift) % 26 + 26) % 26;
                newChar = latinUpper[newIdx];
            }
            
            result += newChar;
        }
        outputEl.textContent = result;
    } catch (e) {
        outputEl.textContent = 'Ошибка';
    }
}

encryptBtn.addEventListener('click', () => process(true));
decryptBtn.addEventListener('click', () => process(false));
});