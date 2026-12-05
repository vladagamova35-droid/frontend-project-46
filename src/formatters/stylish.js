const isPlainObject = (value) => typeof value === 'object' && value !== null && !Array.isArray(value);

const getIndent = (depth, spacesCount = 4, leftShift = 0) => {
  const size = Math.max(depth * spacesCount - leftShift, 0);
  return ' '.repeat(size);
};

const stringifyValue = (value, depth, spacesCount = 4) => {
  if (!isPlainObject(value)) {
    if (value === null) {
      return 'null';
    }
    return String(value);
  }

  const currentIndent = getIndent(depth, spacesCount);
  const bracketIndent = getIndent(depth - 1, spacesCount);
  const lines = Object.entries(value).map(
    ([k, v]) => `${currentIndent}${k}: ${stringifyValue(v, depth + 1, spacesCount)}`,
  );

  return ['{', ...lines, `${bracketIndent}}`].join('\n');
};

const formatStylish = (tree) => {
  const spacesCount = 4;
  const signShift = 2;

  const iter = (nodes, depth) => {
    const indent = getIndent(depth, spacesCount);
    const signIndent = getIndent(depth, spacesCount, signShift);
    const bracketIndent = getIndent(depth - 1, spacesCount);

    const lines = nodes.flatMap((node) => {
      switch (node.type) {
        case 'nested':
          return `${indent}${node.key}: ${iter(node.children, depth + 1)}`;
        case 'added':
          return `${signIndent}+ ${node.key}: ${stringifyValue(node.value, depth + 1, spacesCount)}`;
        case 'deleted':
          return `${signIndent}- ${node.key}: ${stringifyValue(node.value, depth + 1, spacesCount)}`;
        case 'unchanged':
          return `${indent}${node.key}: ${stringifyValue(node.value, depth + 1, spacesCount)}`;
        case 'changed':
          return [
            `${signIndent}- ${node.key}: ${stringifyValue(node.oldValue, depth + 1, spacesCount)}`,
            `${signIndent}+ ${node.key}: ${stringifyValue(node.newValue, depth + 1, spacesCount)}`,
          ];
        default:
          throw new Error(`Unknown node type: ${node.type}`);
      }
    });

    return ['{', ...lines, `${bracketIndent}}`].join('\n');
  };

  return iter(tree, 1);
};

export default formatStylish;