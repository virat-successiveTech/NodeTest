module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  testMatch: ['**/tests/**/*.test.ts'],
  moduleFileExtensions: ['ts', 'js', 'json'],
  coverageDirectory: 'coverage',
  clearMocks: true,
};


// import { add } from './math';

// describe('add()', () => {
//   it('should return 5 when 2 + 3', () => {
//     expect(add(2, 3)).toBe(5);
//   });

//   it('should return -2 when -1 + -1', () => {
//     expect(add(-1, -1)).toBe(-2);
//   });
// });