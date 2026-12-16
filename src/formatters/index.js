import formatStylish from './stylish.js';
import formatPlain from './plain.js';
import formatJson from './json.js';

const formatters = {
  stylish: formatStylish,
  plain: formatPlain,
  json: formatJson,
};

export default (diffTree, formatName = 'stylish') => {
  if (!Object.hasOwn(formatters, formatName)) {
    throw new Error(`Unknown format: ${formatName}`);
  }
  return formatters[formatName](diffTree);
};