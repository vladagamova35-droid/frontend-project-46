import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import genDiff from '../src/index.js';

const getFixturePath = (filename) => path.join(import.meta.dirname, '..', '__fixtures__', filename);
const readFile = (filename) => fs
    .readFileSync(getFixturePath(filename), 'utf-8')
    .replaceAll('\r\n', '\n')
    .trimEnd()

describe('genDiff', () => {
  it('compares flat JSON files', () => {
    const filepath1 = getFixturePath('file1.json');
    const filepath2 = getFixturePath('file2.json');
    const expected = readFile('expected_flat.txt');

    expect(genDiff(filepath1, filepath2)).toBe(expected);
  });
});
