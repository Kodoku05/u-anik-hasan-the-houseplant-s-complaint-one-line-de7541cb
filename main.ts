import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line = "A week without water, but you rotated my pot. Apparently dehydration needs cinematography.";
const outputDir = process.env.OUTPUT_DIR || '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), line, 'utf8');
