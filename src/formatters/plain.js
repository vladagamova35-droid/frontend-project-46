const isObject = (value) => value !== null && typeof value === 'object';

const formatValue = (value) => {
  if (isObject(value)) {
    return '[complex value]';
  }
  if (typeof value === 'string') {
    return `'${value}'`;
  }
  return String(value);
};

const buildPath = (ancestry, key) => (ancestry ? `${ancestry}.${key}` : key);

const formatPlain = (tree, ancestry = '') => {
  const lines = tree.flatMap((node) => {
    const currentPath = buildPath(ancestry, node.key);

    switch (node.type) {
      case 'nested':
        return formatPlain(node.children, currentPath);

      case 'added':
        return `Property '${currentPath}' was added with value: ${formatValue(node.value)}`;

      case 'deleted':
        return `Property '${currentPath}' was removed`;

      case 'changed':
        return `Property '${currentPath}' was updated. From ${formatValue(node.oldValue)} to ${formatValue(node.newValue)}`;

      case 'unchanged':
        return [];

      default:
        throw new Error(`Unknown node type: '${node.type}'`);
    }
  });

  return lines.join('\n');
};

export default formatPlain;