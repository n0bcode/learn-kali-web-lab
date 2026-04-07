const fs = require('fs');

let content = fs.readFileSync('src/data/vulnerabilities.ts', 'utf8');

// Find where vulnModules starts and ends
const startMatch = 'export const vulnModules: VulnModule[] = [';
const endMatch = '];\n\nexport const owaspTop10_2021';

const startIndex = content.indexOf(startMatch);
const endIndex = content.indexOf(endMatch);

if (startIndex !== -1 && endIndex !== -1) {
  const before = content.slice(0, startIndex);
  const after = content.slice(endIndex + 3); // skip '];\n'
  
  // Insert import at the top
  const importStatement = 'import { vulnModules } from "./modules";\n\n';
  
  // Also export it so other files can use it, but wait, if we import it, we can just re-export it:
  // export { vulnModules } from "./modules";
  
  // Let's replace the whole declaration with export { vulnModules } from "./modules";
  // Wait, if it's already imported, we might just re-export. Let's look at how before ends.
  
  const newContent = before + 'export { vulnModules } from "./modules";\n\n' + 'export const owaspTop10_2021' + after;
  fs.writeFileSync('src/data/vulnerabilities.ts', newContent);
  console.log("Updated vulnerabilities.ts successfully.");
} else {
  console.log("Could not find start or end markers.", startIndex, endIndex);
}
