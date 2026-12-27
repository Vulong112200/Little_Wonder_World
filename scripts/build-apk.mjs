// Đóng gói bản web thành APK bằng công cụ có sẵn của Android SDK và JDK, không cần Gradle.
//   node scripts/build-apk.mjs           -> build/apk/little-wonder-world.apk
//   node scripts/build-apk.mjs --debug   -> build/apk/little-wonder-world-debug.apk, cho phép DevTools
import { execFileSync } from "node:child_process";
import { randomBytes } from "node:crypto";
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { build } from "vite";

const debug = process.argv.includes("--debug");
const sdk = process.env.ANDROID_HOME ?? path.join(process.env.LOCALAPPDATA ?? "", "Android/Sdk");
const exe = process.platform === "win32" ? ".exe" : "";
const latest = (dir) => readdirSync(path.join(sdk, dir)).sort((a, b) => a.localeCompare(b, "en", { numeric: true })).at(-1);
const tools = path.join(sdk, "build-tools", latest("build-tools"));
const androidJar = path.join(sdk, "platforms", latest("platforms"), "android.jar");
const run = (command, ...args) => execFileSync(command, args, { stdio: ["ignore", "ignore", "inherit"] });

const out = path.resolve("build/apk");
for (const old of ["assets", "classes"]) rmSync(path.join(out, old), { recursive: true, force: true }); // giữ lại APK bản kia
mkdirSync(path.join(out, "classes"), { recursive: true });

await build({ logLevel: "error", build: { outDir: path.join(out, "assets/www"), emptyOutDir: true } });
rmSync(path.join(out, "assets/www/sw.js")); // file đã nằm trong app, không cần service worker

const { version } = JSON.parse(readFileSync("package.json", "utf8"));
const versionCode = execFileSync("git", ["rev-list", "--count", "HEAD"], { encoding: "utf8" }).trim();
const resources = path.join(out, "res.zip");
const raw = path.join(out, "raw.apk");
run(path.join(tools, "aapt2" + exe), "compile", "--dir", "android/res", "-o", resources);
run(path.join(tools, "aapt2" + exe), "link", "-I", androidJar, "--manifest", "android/AndroidManifest.xml",
  "--min-sdk-version", "26", "--target-sdk-version", "35", "--version-code", versionCode, "--version-name", version,
  ...(debug ? ["--debug-mode"] : []), "-o", raw, resources);

run("javac", "--release", "11", "-encoding", "UTF-8", "-Xlint:-options", "-nowarn", "-cp", androidJar, "-d", path.join(out, "classes"),
  "android/java/vn/littlewonderworld/app/MainActivity.java");
const classDir = path.join(out, "classes/vn/littlewonderworld/app");
run("java", "-cp", path.join(tools, "lib/d8.jar"), "com.android.tools.r8.D8", "--release", "--min-api", "26", "--lib", androidJar, "--output", out,
  ...readdirSync(classDir).map((file) => path.join(classDir, file)));
run("jar", "--update", "--no-manifest", "--file", raw, "-C", out, "classes.dex",
  "-C", out, "assets"); // không dùng aapt2 -A: trên Windows nó ghi đường dẫn bằng "\\"

// Khóa ký nằm ngoài git. Mất khóa thì không cập nhật được app đã cài mà giữ tiến độ: hãy sao lưu thư mục này.
const keys = path.resolve("android/signing");
const keystore = path.join(keys, "release.p12");
const passwordFile = path.join(keys, "password.txt");
if (!existsSync(keystore)) {
  mkdirSync(keys, { recursive: true });
  writeFileSync(passwordFile, randomBytes(24).toString("hex"));
  run("keytool", "-genkeypair", "-keystore", keystore, "-storetype", "PKCS12", "-storepass:file", passwordFile, "-alias", "app",
    "-keyalg", "RSA", "-keysize", "3072", "-validity", "18250", "-dname", "CN=Little Wonder World");
  console.log(`Đã tạo khóa ký mới ở ${keys}. Hãy sao lưu thư mục này.`);
}
const aligned = path.join(out, "aligned.apk");
const apk = path.join(out, `little-wonder-world${debug ? "-debug" : ""}.apk`);
run(path.join(tools, "zipalign" + exe), "-f", "-p", "4", raw, aligned);
run("java", "-jar", path.join(tools, "lib/apksigner.jar"), "sign", "--ks", keystore, "--ks-pass", `file:${passwordFile}`, "--out", apk, aligned);
console.log(`${apk} (${(readFileSync(apk).length / 1e6).toFixed(2)} MB), phiên bản ${version} (${versionCode})`);
