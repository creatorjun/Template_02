import { createHash } from "node:crypto";
import { lstat, mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { deflateRawSync } from "node:zlib";

const root = fileURLToPath(new URL("../", import.meta.url));
const output = path.join(root, "artifacts");
const excluded = new Set([
  "node_modules",
  "dist",
  "artifacts",
  ".git",
  ".DS_Store",
  "__MACOSX",
]);
const sourceDirectories = new Set(["src", "public", "scripts"]);
const sourceFiles =
  /^(?:package(?:-lock)?\.json|index\.html|platform\.json|README\.md|asset-prompts-[\w-]+\.md|\.gitignore|tsconfig(?:\.[\w-]+)?\.json|vite\.config\.[cm]?[jt]s)$/;

async function collect(directory, prefix = "", isSource = false) {
  const entries = [];
  for (const name of (await readdir(directory)).sort()) {
    if (excluded.has(name) || name.startsWith(".env") || name === ".npmrc")
      continue;
    const absolute = path.join(directory, name);
    const metadata = await lstat(absolute);
    const relative = prefix ? `${prefix}/${name}` : name;
    if (metadata.isSymbolicLink())
      throw new Error(`링크는 압축할 수 없습니다: ${relative}`);
    if (
      isSource &&
      !prefix &&
      !(sourceDirectories.has(name) || sourceFiles.test(name))
    )
      continue;
    if (metadata.isDirectory()) {
      entries.push(...(await collect(absolute, relative, isSource)));
    } else if (metadata.isFile()) {
      if (metadata.size > 50 * 1024 * 1024)
        throw new Error(`단일 파일 제한 50 MiB를 초과했습니다: ${relative}`);
      entries.push({ name: relative, content: await readFile(absolute) });
    }
  }
  return entries;
}

const crcTable = Array.from({ length: 256 }, (_, value) => {
  for (let bit = 0; bit < 8; bit += 1)
    value = value & 1 ? 0xedb88320 ^ (value >>> 1) : value >>> 1;
  return value >>> 0;
});

function crc32(content) {
  let crc = 0xffffffff;
  for (const byte of content) crc = crcTable[(crc ^ byte) & 0xff] ^ (crc >>> 8);
  return (crc ^ 0xffffffff) >>> 0;
}

// Dependency-free ZIP writer. Every entry is a regular 0644 file with a
// reproducible timestamp, UTF-8 paths, CRC32, and no enclosing directory.
function archive(files) {
  if (files.length > 20000)
    throw new Error("업로드 파일 수 제한 20,000개를 초과했습니다.");
  const localParts = [];
  const centralParts = [];
  let offset = 0;
  let expandedBytes = 0;
  for (const { name, content } of files) {
    const filename = Buffer.from(name.normalize("NFC"));
    if (filename.length > 240 || name.split("/").length > 20)
      throw new Error(`업로드 경로 제한을 초과했습니다: ${name}`);
    expandedBytes += content.length;
    const compressed = deflateRawSync(content, { level: 9 });
    // The platform rejects entries with a compression ratio above 100:1.
    const useCompression =
      compressed.length < content.length &&
      content.length <= compressed.length * 95;
    const data = useCompression ? compressed : content;
    const method = useCompression ? 8 : 0;
    const checksum = crc32(content);
    const local = Buffer.alloc(30);
    local.writeUInt32LE(0x04034b50, 0);
    local.writeUInt16LE(20, 4);
    local.writeUInt16LE(0x0800, 6);
    local.writeUInt16LE(method, 8);
    local.writeUInt16LE(33, 12); // 1980-01-01
    local.writeUInt32LE(checksum, 14);
    local.writeUInt32LE(data.length, 18);
    local.writeUInt32LE(content.length, 22);
    local.writeUInt16LE(filename.length, 26);
    localParts.push(local, filename, data);

    const central = Buffer.alloc(46);
    central.writeUInt32LE(0x02014b50, 0);
    central.writeUInt16LE(0x0314, 4); // Unix, ZIP 2.0
    central.writeUInt16LE(20, 6);
    central.writeUInt16LE(0x0800, 8);
    central.writeUInt16LE(method, 10);
    central.writeUInt16LE(33, 14);
    central.writeUInt32LE(checksum, 16);
    central.writeUInt32LE(data.length, 20);
    central.writeUInt32LE(content.length, 24);
    central.writeUInt16LE(filename.length, 28);
    central.writeUInt32LE((0o100644 << 16) >>> 0, 38);
    central.writeUInt32LE(offset, 42);
    centralParts.push(central, filename);
    offset += local.length + filename.length + data.length;
  }
  if (expandedBytes > 300 * 1024 * 1024)
    throw new Error("해제 후 파일 크기가 300 MiB를 초과했습니다.");
  const centralDirectory = Buffer.concat(centralParts);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0);
  end.writeUInt16LE(files.length, 8);
  end.writeUInt16LE(files.length, 10);
  end.writeUInt32LE(centralDirectory.length, 12);
  end.writeUInt32LE(offset, 16);
  const result = Buffer.concat([...localParts, centralDirectory, end]);
  if (result.length > 100 * 1024 * 1024)
    throw new Error("ZIP 크기가 업로드 제한 100 MiB를 초과했습니다.");
  return result;
}

await readFile(path.join(root, "dist/index.html")).catch(() => {
  throw new Error(
    "dist/index.html이 없습니다. 먼저 npm run build를 실행해 주세요.",
  );
});
const source = await collect(root, "", true);
for (const required of [
  "index.html",
  "package.json",
  "package-lock.json",
  "platform.json",
]) {
  if (!source.some((entry) => entry.name === required))
    throw new Error(`소스에 필요한 파일이 없습니다: ${required}`);
}
const built = (await collect(path.join(root, "dist"))).filter(
  (entry) => entry.name !== "platform.json",
);
built.push({
  name: "platform.json",
  content: Buffer.from(
    `${JSON.stringify({ schema_version: 1, kind: "static", spa: false }, null, 2)}\n`,
  ),
});
const packages = [
  { name: "onyu-seongsu-source.zip", files: source },
  { name: "onyu-seongsu-static.zip", files: built },
];
await mkdir(output, { recursive: true });
const checksums = [];
for (const { name, files } of packages) {
  const content = archive(
    files.sort((left, right) => left.name.localeCompare(right.name, "en")),
  );
  await writeFile(path.join(output, name), content);
  checksums.push(
    `${createHash("sha256").update(content).digest("hex")}  ${name}`,
  );
  console.log(
    `${name}: ${files.length} files, ${(content.length / 1024 / 1024).toFixed(2)} MiB`,
  );
}
await writeFile(
  path.join(output, "SHA256SUMS.txt"),
  `${checksums.join("\n")}\n`,
);
console.log(`업로드 패키지: ${output}`);
