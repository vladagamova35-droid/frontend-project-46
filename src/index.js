import fs from 'node:fs';
import path from 'node:path';
import parse from './parsers.js';
import buildDiffTree from './buildDiffTree.js';
import format from './formatters/index.js';

const getData = (filepath) => {
  const fullPath = path.resolve(process.cwd(), filepath);
  const content = fs.readFileSync(fullPath, 'utf-8');
  const extension = path.extname(fullPath).slice(1).toLowerCase();

  return parse(content, extension);
};

const genDiff = (filepath1, filepath2, formatName = 'stylish') => {
  const data1 = getData(filepath1);
  const data2 = getData(filepath2);
  const tree = buildDiffTree(data1, data2);

  return format(tree, formatName);
};

export default genDiff;