const dependencyTree = require('dependency-tree');
const path = require('path');
const chalk = require('chalk');
const archy = require('archy');

module.exports = function() {
  // 1. Generate dependency tree
  const tree = dependencyTree({
    filename: path.join(__dirname, '../index.js'),
    directory: path.join(__dirname, '..'),
    filter: (path) => path.indexOf('node_modules') === -1
  });

  // 2. Convert JSON tree to archy format
  function convertToArchy(name, obj) {
    return {
      label: name,
      nodes: Object.keys(obj).map(key => convertToArchy(path.basename(key), obj[key]))
    };
  }

  const archyTree = convertToArchy('index.js', tree[path.join(__dirname, '../index.js')]);

  // 3. Print tree in yellow
  console.log(chalk.yellow(archy(archyTree)));
};