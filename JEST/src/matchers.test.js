//
test('value is truthy', () => {
  expect(true).toBeTruthy();
  expect(1).toBeTruthy();
  expect('hello').toBeTruthy();
});

//
test('value is falsy', () => {
  expect(false).toBeFalsy();
  expect(0).toBeFalsy();
  expect('').toBeFalsy();
  expect(null).toBeFalsy();
  expect(undefined).toBeFalsy();
});
//
test('array contains element', () => {
  const arr = ['apple','banana','orange'];
  expect(arr).toContain('banana');
});

test('string contains substring', () => {
  expect('hello world').toContain('world');
});
//
test('number comparison', () => {
  const num = 15;
  expect(num).toBeGreaterThan(10);
  expect(num).toBeGreaterThan(5);
});

//
test(" to lower than 20", ()=>{

    const number = 15 ;

    expect(number).toBeLessThan(20);
})
