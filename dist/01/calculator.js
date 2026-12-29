"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function deriveFinalPrice(inputPrice) {
    const finalPrice = inputPrice + inputPrice * 0.19;
    const outputEl = document.getElementById('final-price');
    if (outputEl) {
        outputEl.textContent = 'Final Price: ' + finalPrice + ' €';
    }
}
const formEl = document.querySelector('form');
formEl?.addEventListener('submit', function (event) {
    event.preventDefault();
    const fd = new FormData(this);
    const inputPrice = Number(fd.get('price'));
    deriveFinalPrice(inputPrice);
});
//# sourceMappingURL=calculator.js.map