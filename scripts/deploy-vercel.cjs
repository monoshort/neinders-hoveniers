const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const TOKEN = process.env.VERCEL_TOKEN;
const TEAM_ID = process.env.VERCEL_TEAM_ID || "team_YydYNmRbicDmpOTrYY58LLWx";
const PROJECT_NAME = "neinders-hoveniers";

const FILES = [
  "index.html",
  "vercel.json",
  "css/styles.css",
  "js/main.js",
];

if (!TOKEN) {
  console.error("VERCEL_TOKEN ontbreekt");
  process.exit(1);
}

const files = FILES.map((file) => {
  const fullPath = path.join(ROOT, file);
  const data = fs.readFileSync(fullPath).toString("base64");
  return { file, data, encoding: "base64" };
});

async function deploy() {
  const url = `https://api.vercel.com/v13/deployments?teamId=${TEAM_ID}`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${TOKEN}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      name: PROJECT_NAME,
      files,
      projectSettings: {
        framework: null,
        outputDirectory: null,
      },
      target: "production",
    }),
  });

  const result = await response.json();

  if (!response.ok) {
    console.error(JSON.stringify(result, null, 2));
    process.exit(1);
  }

  const deploymentUrl = result.url ? `https://${result.url}` : "";
  const alias = result.alias?.[0] ? `https://${result.alias[0]}` : deploymentUrl;

  console.log(JSON.stringify({
    id: result.id,
    url: deploymentUrl,
    production: alias,
    readyState: result.readyState,
  }, null, 2));
}

deploy().catch((error) => {
  console.error(error);
  process.exit(1);
});
