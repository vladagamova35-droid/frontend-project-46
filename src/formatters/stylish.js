const spacesCount = 4;
const leftShift = 2;

const getIndent = (depth) => ' '.repeat(depth * spacesCount - leftShift);
const getBracketIndent = (depth) => ' '.repeat(depth * spacesCount - spacesCount);

const stringify = (value, depth) => {
  if (typeof value !== 'object' || value === null) {
    return String(value);
  }

  const currentIndent = ' '.repeat(depth * spacesCount);
  const bracketIndent = getBracketIndent(depth);
  const lines = Object.entries(value).map(
    ([key, val]) => `${currentIndent}${key}: ${stringify(val, depth + 1)}`,
  );

  return `{\n${lines.join('\n')}\n${bracketIndent}}`;
};

const formatStylish = (diffTree) => {
  const iter = (nodes, depth) => {
    const indent = getIndent(depth);
    const bracketIndent = getBracketIndent(depth);

    const lines = nodes.map((node) => {
      switch (node.type) {
        case 'added':
          return `${indent}+ ${node.key}: ${stringify(node.value, depth + 1)}`;
        case 'deleted':
          return `${indent}- ${node.key}: ${stringify(node.value, depth + 1)}`;
        case 'unchanged':
          return `${indent}  ${node.key}: ${stringify(node.value, depth + 1)}`;
        case 'changed':
          return [
            `${indent}- ${node.key}: ${stringify(node.oldValue, depth + 1)}`,
            `${indent}+ ${node.key}: ${stringify(node.newValue, depth + 1)}`,
          ].join('\n');
        case 'nested':
          return `${indent}  ${node.key}: ${iter(node.children, depth + 1)}`;
        default:
          throw new Error(`Unknown node type: ${node.type}`);
      }
    });

    return `{\n${lines.join('\n')}\n${bracketIndent}}`;
  };

  return iter(diffTree, 1);
};

export default formatStylish;