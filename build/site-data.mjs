import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const files = [
  'js/core.js', 'js/data/hardware.js', 'js/data/devices.js', 'js/data/devices-inside.js',
  'js/data/memory-deep.js', 'js/data/gpu-deep.js', 'js/data/examples-more.js', 'js/data/learn.js',
  'js/data/cpu.js', 'js/data/i8086.js', 'js/data/alu.js', 'js/data/logic.js', 'js/data/chips.js',
  'js/data/photos.js', 'js/panel.js'
];

export function loadSiteData(root) {
  const context = vm.createContext({ console });
  for (const file of files) {
    vm.runInContext(fs.readFileSync(path.join(root, file), 'utf8'), context, { filename: file });
  }
  vm.runInContext('linkTree()', context);
  return context;
}
