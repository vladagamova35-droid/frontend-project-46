const isPlainObject = (value) => typeof value === 'object' && value !== null && !Array.isArray(value);

const buildDiffTree = (data1, data2) => {
  const keys = Array.from(new Set([...Object.keys(data1), ...Object.keys(data2)])).sort();

  return keys.map((key) => {
    const hasKey1 = Object.hasOwn(data1, key);
    const hasKey2 = Object.hasOwn(data2, key);
    const val1 = data1[key];
    const val2 = data2[key];

    if (!hasKey1) {
      return { key, type: 'added', value: val2 };
    }
    if (!hasKey2) {
      return { key, type: 'deleted', value: val1 };
    }
    if (isPlainObject(val1) && isPlainObject(val2)) {
      return { key, type: 'nested', children: buildDiffTree(val1, val2) };
    }
    if (Object.is(val1, val2)) {
      return { key, type: 'unchanged', value: val1 };
    }
    return {
      key,
      type: 'changed',
      oldValue: val1,
      newValue: val2,
    };
  });
};

export default buildDiffTree;