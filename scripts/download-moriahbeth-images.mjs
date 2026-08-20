/**
 * Downloads curated Unsplash CDN images for MoriahBeth (no API key required).
 * Usage: node scripts/download-moriahbeth-images.mjs
 */
import fs from "fs";
import path from "path";
import https from "https";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");
const PUBLIC = path.join(ROOT, "public");

function unsplash(id, w = 1200) {
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;
}

const ASSETS = [
  // Hero collage
  { file: "hero/hero-1.jpg", url: unsplash("photo-1616486338812-3dadae4b4ace", 1600) },
  { file: "hero/hero-float-1.jpg", url: unsplash("photo-1586023492125-27b2c045efd7", 800) },
  { file: "hero/hero-float-2.jpg", url: unsplash("photo-1556228578-8c89e6adf883", 800) },
  { file: "hero/hero-float-3.jpg", url: unsplash("photo-1618221195710-dd6b41faaea6", 800) },

  // Categories
  { file: "categories/electronics.jpg", url: unsplash("photo-1518770660439-4636190af475", 1000) },
  { file: "categories/home-kitchen.jpg", url: unsplash("photo-1556911221-bff31c812bea", 1000) },
  { file: "categories/bathroom.jpg", url: unsplash("photo-1552320884-9c4fef4ef589", 1000) },
  { file: "categories/educational-toys.jpg", url: unsplash("photo-1587654780291-39c9404d746b", 1000) },
  { file: "categories/pet-supplies.jpg", url: unsplash("photo-1587300003388-59208cc962cb", 1000) },
  { file: "categories/beauty.jpg", url: unsplash("photo-1596462502278-27bfdc403348", 1000) },
  { file: "categories/sports-outdoors.jpg", url: unsplash("photo-1551632811-561732d1e306", 1000) },
  { file: "categories/office-supplies.jpg", url: unsplash("photo-1497366216548-37526070297c", 1000) },
  { file: "categories/fashion-accessories.jpg", url: unsplash("photo-1483985988355-763728e1935b", 1000) },
  { file: "categories/baby-products.jpg", url: unsplash("photo-1515488042361-ee00e0ddd4e4", 1000) },
  { file: "categories/toys-games.jpg", url: unsplash("photo-1566576912321-d58ddd7a6088", 1000) },
  { file: "categories/health-wellness.jpg", url: unsplash("photo-1544367567-0f2fcb009e0b", 1000) },
  { file: "categories/travel.jpg", url: unsplash("photo-1488646953014-85cb44e25828", 1000) },
  { file: "categories/storage.jpg", url: unsplash("photo-1558618666-fcd25c85cd64", 1000) },
  { file: "categories/lighting.jpg", url: unsplash("photo-1507473885765-e6ed057f782c", 1000) },

  // Banners
  { file: "banners/featured.jpg", url: unsplash("photo-1615874959474-d609969a20ed", 1400) },
  { file: "banners/about.jpg", url: unsplash("photo-1600210492486-724fe5c67fb0", 1400) },
  { file: "banners/kitchen-mood.jpg", url: unsplash("photo-1556912172-45b7abe8b7e1", 1000) },
  { file: "banners/essential-home.jpg", url: unsplash("photo-1616486338812-3dadae4b4ace", 1200) },
  { file: "banners/essential-workspace.jpg", url: unsplash("photo-1593062096033-9a2c725ec262", 1200) },
  { file: "banners/essential-family.jpg", url: unsplash("photo-1476703993599-0035a21b17a9", 1200) },
  { file: "banners/essential-weekend.jpg", url: unsplash("photo-1501785888041-af3ef285b470", 1200) },
  { file: "banners/essential-routine.jpg", url: unsplash("photo-1545205597-3d9d02c29597", 1200) },
  { file: "banners/collection-mornings.jpg", url: unsplash("photo-1495474472287-4d71bcdd2085", 1200) },
  { file: "banners/collection-spaces.jpg", url: unsplash("photo-1586023492125-27b2c045efd7", 1200) },
  { file: "banners/collection-workdays.jpg", url: unsplash("photo-1497215842964-222b430dc094", 1200) },
  { file: "banners/collection-weekend.jpg", url: unsplash("photo-1469854523086-cc02fe5c67fb0", 1200) },
  { file: "banners/collection-upgrades.jpg", url: unsplash("photo-1441986300917-64674bd600d8", 1200) },

  // Products — new catalog
  { file: "products/cast-iron-skillet-1.jpg", url: unsplash("photo-1556910103-1c02745aae4d", 1000) },
  { file: "products/cast-iron-skillet-2.jpg", url: unsplash("photo-1574484284002-952d92456975", 1000) },
  { file: "products/linen-pillow-duo-1.jpg", url: unsplash("photo-1584100936595-c0654b55a2e2", 1000) },
  { file: "products/linen-pillow-duo-2.jpg", url: unsplash("photo-1631049307264-da0ec9d70304", 1000) },
  { file: "products/modular-desk-tray-1.jpg", url: unsplash("photo-1518455027359-f3f8164ba6bd", 1000) },
  { file: "products/modular-desk-tray-2.jpg", url: unsplash("photo-1497215728101-856f4ea42174", 1000) },
  { file: "products/softshell-packing-cubes-1.jpg", url: unsplash("photo-1553062407-98eeb64c6a62", 1000) },
  { file: "products/softshell-packing-cubes-2.jpg", url: unsplash("photo-1565026057447-bc90a3dceb87", 1000) },
  { file: "products/insulated-day-tumbler-1.jpg", url: unsplash("photo-1602143407151-7111542de6e8", 1000) },
  { file: "products/insulated-day-tumbler-2.jpg", url: unsplash("photo-1523362628745-0c100150b504", 1000) },
  { file: "products/arc-softglow-lamp-1.jpg", url: unsplash("photo-1507473885765-e6ed057f782c", 1000) },
  { file: "products/arc-softglow-lamp-2.jpg", url: unsplash("photo-1513506003901-1e6a229e2d15", 1000) },
  { file: "products/foldaway-picnic-blanket-1.jpg", url: unsplash("photo-1478131143081-80f7f84ca84a", 1000) },
  { file: "products/foldaway-picnic-blanket-2.jpg", url: unsplash("photo-1506905925346-21bda4d32df4", 1000) },
  { file: "products/collapsible-cooler-tote-1.jpg", url: unsplash("photo-1523381210434-271e8be1f444", 1000) },
  { file: "products/collapsible-cooler-tote-2.jpg", url: unsplash("photo-1553062407-98eeb64c6a62", 1000) },
  { file: "products/pet-travel-bottle-1.jpg", url: unsplash("photo-1583511655857-d19b40a7a54e", 1000) },
  { file: "products/pet-travel-bottle-2.jpg", url: unsplash("photo-1601758228041-f3b2795255f1", 1000) },
  { file: "products/clay-face-ritual-1.jpg", url: unsplash("photo-1556228720-195a672e8a03", 1000) },
  { file: "products/clay-face-ritual-2.jpg", url: unsplash("photo-1570172619644-df0cb7bf0a08", 1000) },
  { file: "products/silk-sleep-mask-1.jpg", url: unsplash("photo-1540555700478-4be289fbecef", 1000) },
  { file: "products/silk-sleep-mask-2.jpg", url: unsplash("photo-1515377905703-c4788e51af15", 1000) },
  { file: "products/cedar-diffuser-set-1.jpg", url: unsplash("photo-1608571423902-eed4a5ad8108", 1000) },
  { file: "products/cedar-diffuser-set-2.jpg", url: unsplash("photo-1602928304326-77944778e0e8", 1000) },
  { file: "products/watercolor-studio-kit-1.jpg", url: unsplash("photo-1513364776144-60967b0f800f", 1000) },
  { file: "products/watercolor-studio-kit-2.jpg", url: unsplash("photo-1460661419201-fd4cecdf8a8b", 1000) },
  { file: "products/magnetic-cable-kit-1.jpg", url: unsplash("photo-1593640408182-31c70c8268f5", 1000) },
  { file: "products/magnetic-cable-kit-2.jpg", url: unsplash("photo-1527443224154-c4a3942d3acf", 1000) },
  { file: "products/nightstand-charge-pad-1.jpg", url: unsplash("photo-1583394838336-acd9777362a6", 1000) },
  { file: "products/nightstand-charge-pad-2.jpg", url: unsplash("photo-1556656793-08538906a9f8", 1000) },
  { file: "products/compact-document-scanner-1.jpg", url: unsplash("photo-1586281380349-632531db7ed4", 1000) },
  { file: "products/compact-document-scanner-2.jpg", url: unsplash("photo-1454165804606-c3d57bc86b40", 1000) },
  { file: "products/under-sink-bin-set-1.jpg", url: unsplash("photo-1584622781867-64310d52060f", 1000) },
  { file: "products/under-sink-bin-set-2.jpg", url: unsplash("photo-1558618666-fcd25c85cd64", 1000) },
  { file: "products/bamboo-cutting-boards-1.jpg", url: unsplash("photo-1556909114-f6e7ad7d3136", 1000) },
  { file: "products/bamboo-cutting-boards-2.jpg", url: unsplash("photo-1590794056226-79ef3a8147e3", 1000) },
  { file: "products/canvas-weekend-tote-1.jpg", url: unsplash("photo-1590874103328-eac38a67437f", 1000) },
  { file: "products/canvas-weekend-tote-2.jpg", url: unsplash("photo-1548036328-c9fa89d128fa", 1000) },
  { file: "products/soft-play-mat-1.jpg", url: unsplash("photo-1515488042361-ee00e0ddd4e4", 1000) },
  { file: "products/soft-play-mat-2.jpg", url: unsplash("photo-1503454537195-1dcabb73ffb9", 1000) },
  { file: "products/family-strategy-box-1.jpg", url: unsplash("photo-1611195974226-a0d4f0e3c0e3", 1000) },
  { file: "products/family-strategy-box-2.jpg", url: unsplash("photo-1606166180150-ede9d8c4d5c0", 1000) },
  { file: "products/shower-shelf-rail-1.jpg", url: unsplash("photo-1620626011761-996317b8d101", 1000) },
  { file: "products/shower-shelf-rail-2.jpg", url: unsplash("photo-1584622650111-993a426fbf0a", 1000) },
  { file: "products/desk-planner-set-1.jpg", url: unsplash("photo-1484480974693-6ca0a06f95f9", 1000) },
  { file: "products/desk-planner-set-2.jpg", url: unsplash("photo-1506784983877-45594efa4cbe", 1000) },
  { file: "products/trail-socks-pack-1.jpg", url: unsplash("photo-1586350977771-b3b0abd50c82", 1000) },
  { file: "products/trail-socks-pack-2.jpg", url: unsplash("photo-1556906781-9a412961c28c", 1000) },
  { file: "products/baby-muslin-wraps-1.jpg", url: unsplash("photo-1522771930-78848d929f90", 1000) },
  { file: "products/baby-muslin-wraps-2.jpg", url: unsplash("photo-1519689680058-324335c77eba", 1000) },
  { file: "products/building-adventure-set-1.jpg", url: unsplash("photo-1587654780291-39c9404d746b", 1000) },
  { file: "products/building-adventure-set-2.jpg", url: unsplash("photo-1566576912321-d58ddd7a6088", 1000) },
  { file: "products/stem-circuit-lab-1.jpg", url: unsplash("photo-1581091226825-a6a2a5aee158", 1000) },
  { file: "products/stem-circuit-lab-2.jpg", url: unsplash("photo-1516321318423-f06f85e504b3", 1000) },
];

function download(url, dest) {
  return new Promise((resolve, reject) => {
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    const file = fs.createWriteStream(dest);
    https
      .get(url, { headers: { "User-Agent": "MoriahBethImageBot/1.0" } }, (res) => {
        if (res.statusCode && res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
          file.close();
          try {
            fs.unlinkSync(dest);
          } catch {}
          return download(res.headers.location, dest).then(resolve).catch(reject);
        }
        if (res.statusCode !== 200) {
          file.close();
          try {
            fs.unlinkSync(dest);
          } catch {}
          return reject(new Error(`HTTP ${res.statusCode}`));
        }
        res.pipe(file);
        file.on("finish", () => file.close(() => resolve()));
      })
      .on("error", (err) => {
        file.close();
        try {
          fs.unlinkSync(dest);
        } catch {}
        reject(err);
      });
  });
}

async function main() {
  let ok = 0;
  let fail = 0;
  const failed = [];
  for (const asset of ASSETS) {
    const dest = path.join(PUBLIC, asset.file);
    try {
      await download(asset.url, dest);
      const size = fs.statSync(dest).size;
      if (size < 2000) throw new Error(`too small (${size})`);
      console.log(`✓ ${asset.file}`);
      ok++;
    } catch (err) {
      console.warn(`✗ ${asset.file}: ${err.message}`);
      failed.push(asset.file);
      fail++;
    }
  }
  console.log(`\nDone. ${ok} downloaded, ${fail} failed.`);
  if (failed.length) console.log("Failed:", failed.join(", "));
}

main();
