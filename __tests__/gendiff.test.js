import { fileURLToPath } from 'node:url';
import path from 'node:path';
import fs from 'node:fs';
import { describe, test, expect } from 'vitest';
import genDiff from '../src/index.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const getFixturePath = (filename) => path.join(__dirname, '..', '__fixtures__', filename);
const readFixture = (filename) => fs.readFileSync(getFixturePath(filename), 'utf-8').replace(/\r\n/g, '\n').trim();

describe('gendiff', () => {
  const expectedStylish = readFixture('expected_stylish.txt');
  const expectedPlain = readFixture('expected_plain.txt');
  const expectedJson = readFixture('expected_json.txt');

  const filePairs = [
    ['file1.json', 'file2.json'],
    ['file1.yml', 'file2.yml'],
  ];

  test.each(filePairs)('compares nested %s and %s with default and stylish format', (file1, file2) => {
    const filepath1 = getFixturePath(file1);
    const filepath2 = getFixturePath(file2);

    expect(genDiff(filepath1, filepath2)).toBe(expectedStylish);
    expect(genDiff(filepath1, filepath2, 'stylish')).toBe(expectedStylish);
  });

  test.each(filePairs)('compares nested %s and %s with plain formatter', (file1, file2) => {
    const filepath1 = getFixturePath(file1);
    const filepath2 = getFixturePath(file2);

    expect(genDiff(filepath1, filepath2, 'plain')).toBe(expectedPlain);
  });

  test.each(filePairs)('compares nested %s and %s with json formatter', (file1, file2) => {
    const filepath1 = getFixturePath(file1);
    const filepath2 = getFixturePath(file2);

    const actual = genDiff(filepath1, filepath2, 'json');
    expect(actual).toBe(expectedJson);
    expect(() => JSON.parse(actual)).not.toThrow();
  });

  test('throws error for unsupported format', () => {
    const file1 = getFixturePath('file1.json');
    const unsupported = getFixturePath('file1.txt');

    expect(() => genDiff(file1, unsupported)).toThrow();
  });
});