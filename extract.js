import fs from "fs";

const content = fs.readFileSync("src/data/vulnerabilities.ts", "utf-8");

// The regex to match each tool object
const toolRegex = /\{\s*name:\s*"([^"]+)"[\s\S]*?example:\s*`[\s\S]*?`,?\s*\}/g;

let match;
let newIndexExports = `export { nmapTool } from "./nmap";\nexport { gobusterTool } from "./gobuster";\n`;

let newArrayContent = content;
const toolsExtracted = [];

while ((match = toolRegex.exec(content)) !== null) {
  const fullMatch = match[0];
  const rawName = match[1];

  // Create export variable name
  let camelName = rawName
    .replace(/[^a-zA-Z0-9]+(.)/g, (m, chr) => chr.toUpperCase())
    .replace(/[^a-zA-Z0-9]/g, "");
  let exportName =
    camelName.charAt(0).toLowerCase() + camelName.slice(1) + "Tool";

  if (rawName === "Recon-ng") exportName = "reconNgTool";
  if (rawName === "theHarvester") exportName = "theHarvesterTool";
  if (rawName === "John the Ripper") exportName = "johnTheRipperTool";
  if (rawName === "OWASP ZAP") exportName = "owaspZapTool";

  // File name
  let fileName = rawName.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  fileName = fileName.replace(/^-+|-+$/g, ""); // Trim dashes

  // Write tool file
  const fileContent = `import type { KaliTool } from "../vulnerabilities";\n\nexport const ${exportName}: KaliTool = ${fullMatch};\n`;
  fs.writeFileSync(`src/data/kali-tools/${fileName}.ts`, fileContent);

  // Update exports and list
  newIndexExports += `export { ${exportName} } from "./${fileName}";\n`;
  toolsExtracted.push(exportName);

  // Replace inline object with variable in array content
  newArrayContent = newArrayContent.replace(fullMatch, exportName);
}

fs.writeFileSync("src/data/kali-tools/index.ts", newIndexExports);

// Update imports in vulnerabilities.ts
const allTools = ["nmapTool", "gobusterTool", ...toolsExtracted];
const importStatement = `import {\n  ${allTools.join(",\n  ")}\n} from "./kali-tools";`;

newArrayContent = newArrayContent.replace(
  /import \{ nmapTool, gobusterTool \} from "\.\/kali-tools";/,
  importStatement
);

fs.writeFileSync("src/data/vulnerabilities.ts", newArrayContent);

console.log(`Extraction complete! Extracted ${toolsExtracted.length} tools.`);
