const test = require('node:test');
const assert = require('node:assert');

function add(a, b) {
    return a + b;
}

test('Addition test', () => {
    assert.strictEqual(add(10, 20), 30);
});

test('Negative number test', () => {
    assert.strictEqual(add(-5, 5), 0);
});
