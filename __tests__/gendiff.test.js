import { describe, test, expect } from 'vitest';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import genDiff from '../src/index.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const getFixturePath = (filename) => path.join(__dirname, '..', '__fixtures__', filename);

const expectedFlatDiff = [
  '{',
  '  - follow: false',
  '    host: hexlet.io',
  '  - proxy: 123.234.53.22',
  '  - timeout: 50',
  '  + timeout: 20',
  '  + verbose: true',
  '}',
].join('\n');

describe('gendiff flat files', () => {
  test('compares flat JSON files', () => {
    const file1 = getFixturePath('file1.json');
    const file2 = getFixturePath('file2.json');

    expect(genDiff(file1, file2)).toBe(expectedFlatDiff);
  });

  test('compares flat YAML (.yml) files', () => {
    const file1 = getFixturePath('file1.yml');
    const file2 = getFixturePath('file2.yml');

    expect(genDiff(file1, file2)).toBe(expectedFlatDiff);
  });

  test('throws error for unsupported format', () => {
    const file1 = getFixturePath('file1.json');
    const unsupported = getFixturePath('file1.txt');

    expect(() => genDiff(file1, unsupported)).toThrow();
  });
});