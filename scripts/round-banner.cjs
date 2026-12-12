const sharp = require("sharp");
(async () => {
  const img = sharp("assets/og-image.jpg");
  const {width,height} = await img.metadata();
  const mask = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><rect width="${width}" height="${height}" rx="28" fill="white"/></svg>`);
  await img.ensureAlpha().composite([{input:mask,blend:"dest-in"}]).png().toFile("assets/og-image.png");
})().catch(e=>{console.error(e);process.exitCode=1;});
