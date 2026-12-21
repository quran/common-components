/*eslint-disable */
const fs = require('fs');
const path = require('path');

const EXCLUDED_DIRS = new Set(['images', 'styles']);

function generateModulesList(libDir = './lib') {
  const entries = fs.readdirSync(libDir);
  const filteredFolders = entries
    .filter((item) => {
      if (item.startsWith('.') || EXCLUDED_DIRS.has(item)) {
        return false;
      }
      return fs.statSync(path.join(libDir, item)).isDirectory();
    })
    .sort();

  const fileContent = filteredFolders
    .map(folder => `exports.${folder} = require('./${folder}').default;`)
    .join('\n');

  fs.writeFileSync(path.join(libDir, 'index.js'), fileContent);
  console.log(`The file was saved! Components: ${filteredFolders.join(', ')}`);
  return filteredFolders;
}

if (require.main === module) {
  generateModulesList();
}

module.exports = { generateModulesList };
/*eslint-enable */
