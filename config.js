

window.MYBENCH = {
  site: "https://mybench.spunwave.com",
  repo: "https://github.com/spunwave/mybench",
  downloads: "https://spunwave.com/downloads",
  version: "0.1.0-beta.6",
  status: "Beta",
  products: {
    "mybench-full": "mybench-full",
    "libmybench":   "libmybench",
    "ppk2":         "plugins/ppk2",
    "mybench-ni":   "plugins/mybench-ni"
  },
  files: {
    mac:         { product: "mybench-full", file: "mybench-full-macos-universal.dmg",      label: "macOS",   kind: ".dmg",      note: "macOS 14+ · Apple Silicon & Intel" },
    win:         { product: "mybench-full", file: "mybench-full-windows-x64.exe",          label: "Windows", kind: "Installer", note: "Windows 10 / 11 · x64" },
    appimage:    { product: "mybench-full", file: "mybench-full-linux-x86_64.AppImage",    label: "Linux",   kind: "AppImage",  note: "x86-64 · glibc 2.35+" },
    appimageArm: { product: "mybench-full", file: "mybench-full-linux-aarch64.AppImage",   label: "Linux",   kind: "AppImage",  note: "ARM64 · glibc 2.38+" }
  },

  primary: { mac: "mac", win: "win", linux: "appimage" }
};

["libmybench", "ppk2", "mybench-ni"].forEach(function (p) {
  ["macos-universal", "linux-x86_64", "linux-aarch64", "windows-x64"].forEach(function (s) {
    window.MYBENCH.files[p + "-" + s] = { product: p, file: p + "-" + s + ".tar.gz" };
  });
});
