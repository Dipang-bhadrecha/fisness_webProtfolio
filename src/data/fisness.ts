/** Download links for the Fisness app (phone + Windows). */
export const fisnessLinks = {
  playStore: "https://play.google.com/store/apps/details?id=com.fisness.app",
  /**
   * Windows installer: the newest release's fixed-name file on the public
   * fisness-desktop-releases repo, so it never needs a version bump here.
   * (FishToken uses a Cloudflare redirect, download.fisness.com; this can move
   * behind one too.) The app updates itself after the first install.
   */
  desktopInstaller:
    "https://github.com/Dipang-bhadrecha/fisness-desktop-releases/releases/latest/download/Fisness-Setup.exe",
};
