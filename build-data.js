import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const novelDir = path.resolve(__dirname, '../novel');
const outputFile = path.resolve(__dirname, 'src/data/chapters.json');

const volumes = [
  { id: 1, name: '第一卷：初入江湖', dir: 'volume1', start: 1, end: 80 },
  { id: 2, name: '第二卷：幽灵之网', dir: 'volume2', start: 81, end: 180 },
  { id: 3, name: '第三卷：暗流涌动', dir: 'volume3', start: 181, end: 240 },
  { id: 4, name: '第四卷：深渊凝视', dir: 'volume4', start: 241, end: 260 },
  { id: 5, name: '第五卷：终局之战', dir: 'volume5', start: 261, end: 370 },
];

function extractTitle(content) {
  const match = content.match(/^#\s+(.+)/m);
  return match ? match[1].trim() : '未知标题';
}

function buildChapters() {
  const chapters = [];

  for (const volume of volumes) {
    const volumeDir = path.join(novelDir, volume.dir);
    
    for (let i = volume.start; i <= volume.end; i++) {
      const filename = `chapter_${String(i).padStart(3, '0')}.md`;
      const filepath = path.join(volumeDir, filename);
      
      if (!fs.existsSync(filepath)) {
        console.warn(`Warning: ${filepath} not found, skipping.`);
        continue;
      }
      
      const content = fs.readFileSync(filepath, 'utf-8');
      const title = extractTitle(content);
      
      chapters.push({
        id: i,
        title,
        volume: volume.id,
        volumeName: volume.name,
        content,
      });
    }
  }

  return chapters;
}

function main() {
  console.log('🔍 Scanning novel chapters...');
  
  const chapters = buildChapters();

  // Safety guard: if the novel source is missing (e.g. standalone deploy repo
  // without ../novel), do NOT overwrite an existing chapters.json with empty data.
  if (chapters.length === 0) {
    if (fs.existsSync(outputFile)) {
      console.warn('⚠️  No chapters found (novel source missing). Keeping existing chapters.json.');
      return;
    }
    throw new Error('No chapters found and no existing chapters.json to fall back on.');
  }

  // Ensure output directory exists
  const outputDir = path.dirname(outputFile);
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }
  
  // Write JSON
  fs.writeFileSync(outputFile, JSON.stringify({ volumes, chapters }, null, 0));
  
  console.log(`✅ Built ${chapters.length} chapters into ${outputFile}`);
  console.log(`   Volumes: ${volumes.map(v => `${v.name}(${v.start}-${v.end})`).join(', ')}`);
}

main();
