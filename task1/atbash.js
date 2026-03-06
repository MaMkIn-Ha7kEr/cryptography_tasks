document.addEventListener('DOMContentLoaded', () => {
    const inputEl = document.getElementById('inputText');
    const outputEl = document.getElementById('outputText');
    const encryptBtn = document.getElementById('encryptBtn');
    const decryptBtn = document.getElementById('decryptBtn');

    const cyrillicLower = 'абвгдеёжзийклмнопрстуфхцчшщъыьэюя';
    const cyrillicUpper = 'АБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ';
    const latinLower = 'abcdefghijklmnopqrstuvwxyz';
    const latinUpper = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

    function transform(text) {
        if (!text) return '';
        let result = '';
        for (let i = 0; i < text.length; i++) {
            const char = text[i];
            let idx;

            idx = cyrillicLower.indexOf(char);
            if (idx !== -1) {
                result += cyrillicLower[cyrillicLower.length - 1 - idx];
                continue;
            }

            idx = cyrillicUpper.indexOf(char);
            if (idx !== -1) {
                result += cyrillicUpper[cyrillicUpper.length - 1 - idx];
                continue;
            }

            idx = latinLower.indexOf(char);
            if (idx !== -1) {
                result += latinLower[latinLower.length - 1 - idx];
                continue;
            }

            idx = latinUpper.indexOf(char);
            if (idx !== -1) {
                result += latinUpper[latinUpper.length - 1 - idx];
                continue;
            }

            result += char;
        }
        return result;
    }

    function handleAction() {
        try {
            const text = inputEl.value;
            outputEl.textContent = transform(text);
        } catch (e) {
            outputEl.textContent = 'Ошибка обработки';
        }
    }

    encryptBtn.addEventListener('click', handleAction);
    decryptBtn.addEventListener('click', handleAction);
});