document.addEventListener('DOMContentLoaded', () => {
    const inputEl = document.getElementById('inputText');
    const outputEl = document.getElementById('outputText');
    const keyEl = document.getElementById('keyInput');
    const encryptBtn = document.getElementById('encryptBtn');
    const decryptBtn = document.getElementById('decryptBtn');

    function parseKey(keyStr) {
        const cleanStr = keyStr.replace(/[^0-9(),]/g, '');
        const blocks = [];
        const regex = /\(([^)]*)\)/g;
        let match;

        while ((match = regex.exec(cleanStr)) !== null) {
            const content = match[1];
            if (content.trim() === '') continue;
            
            const parts = content.split(',').map(s => parseInt(s.trim(), 10));
            
            if (parts.some(isNaN)) {
                throw new Error('Неверный формат ключа: содержатся нечисловые значения внутри скобок.');
            }

            const n = parts.length;
            const expectedSet = new Set();
            for (let i = 1; i <= n; i++) expectedSet.add(i);

            const actualSet = new Set(parts);

            if (actualSet.size !== n) {
                throw new Error(`Ошибка в блоке (${parts.join(',')}): обнаружены повторяющиеся числа.`);
            }

            for (const val of actualSet) {
                if (!expectedSet.has(val)) {
                    throw new Error(`Ошибка в блоке (${parts.join(',')}): число ${val} выходит за диапазон 1 - ${n} или набор неполный.`);
                }
            }

            blocks.push(parts);
        }

        if (blocks.length === 0) {
            throw new Error('Ключ пуст или не содержит корректных блоков в скобках.');
        }

        return blocks;
    }

    function process(isEncrypt) {
        outputEl.classList.remove('error');
        try {
            const text = inputEl.value;
            const keyStr = keyEl.value;

            if (!text) {
                outputEl.textContent = '';
                return;
            }

            if (!keyStr) {
                throw new Error('Введите ключ.');
            }

            const blocks = parseKey(keyStr);
            
            let totalKeyLength = 0;
            blocks.forEach(b => totalKeyLength += b.length);

            if (text.length !== totalKeyLength) {
                throw new Error(`Длина текста (${text.length}) не совпадает с суммой длин блоков ключа (${totalKeyLength}).`);
            }

            let result = '';
            let currentIndex = 0;

            for (const block of blocks) {
                const blockSize = block.length;
                const chunk = text.substring(currentIndex, currentIndex + blockSize);
                
                const tempBuffer = new Array(blockSize);

                for (let i = 0; i < blockSize; i++) {
                    const positionIndex = block[i] - 1; 
                    
                    if (isEncrypt) {
                        tempBuffer[positionIndex] = chunk[i];
                    } else {
                        tempBuffer[i] = chunk[positionIndex];
                    }
                }

                result += tempBuffer.join('');
                currentIndex += blockSize;
            }

            outputEl.textContent = result;

        } catch (e) {
            outputEl.textContent = e.message;
            outputEl.classList.add('error');
        }
    }

    encryptBtn.addEventListener('click', () => process(true));
    decryptBtn.addEventListener('click', () => process(false));
});