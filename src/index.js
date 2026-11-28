import fs from 'node:fs';
import path from 'node:path';
import _ from 'lodash';
import parse from './parsers.js';

const getFormat = (filepath) => path.extname(filepath).slice(1).toLowerCase();

const getData = (filepath) => {
  const fullPath = path.resolve(process.cwd(), filepath);
  const content = fs.readFileSync(fullPath, 'utf-8');
  return parse(content, getFormat(filepath));
};

const buildDiff = (data1, data2) => {
  const keys = _.sortBy(_.union(Object.keys(data1), Object.keys(data2)));

  const lines = keys.flatMap((key) => {
    const hasIn1 = Object.hasOwn(data1, key);
    const hasIn2 = Object.hasOwn(data2, key);

    if (hasIn1 && !hasIn2) {
      return `  - ${key}: ${data1[key]}`;
    }

    if (!hasIn1 && hasIn2) {
      return `  + ${key}: ${data2[key]}`;
    }

    if (data1[key] === data2[key]) {
      return `    ${key}: ${data1[key]}`;
    }

    return [
      `  - ${key}: ${data1[key]}`,
      `  + ${key}: ${data2[key]}`,
    ];
  });

  return `{\n${lines.join('\n')}\n}`;
};

const genDiff = (filepath1, filepath2) => {
  const data1 = getData(filepath1);
  const data2 = getData(filepath2);

  return buildDiff(data1, data2);
};

export default genDiff;