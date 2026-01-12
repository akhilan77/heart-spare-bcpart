import hre from "hardhat";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const logPath = path.join(__dirname, "..", ".cursor", "debug.log");

function safeLog(logObj) {
  try {
    const logDir = path.dirname(logPath);
    if (!fs.existsSync(logDir)) {
      fs.mkdirSync(logDir, { recursive: true });
    }
    fs.appendFileSync(logPath, JSON.stringify(logObj)+'\n');
  } catch(e) {
    // Fallback: try to write to current directory
    try {
      fs.appendFileSync(path.join(process.cwd(), 'debug.log'), JSON.stringify(logObj)+'\n');
    } catch(e2) {}
  }
  try {
    fetch('http://127.0.0.1:7242/ingest/687ba0e2-41d5-488d-a1f8-cfd4fa78f5f1',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(logObj)}).catch(()=>{});
  } catch(e) {}
}

// #region agent log
try {
  safeLog({location:'deploy.js:top-level',message:'module loaded, hre import check',data:{hreExists:typeof hre!=='undefined',hreType:typeof hre,hreKeys:hre?Object.keys(hre).slice(0,30):null,hasEthers:hre?.ethers!==undefined},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'B'});
} catch(e) {
  try {
    const logDir = path.dirname(logPath);
    if (!fs.existsSync(logDir)) {
      fs.mkdirSync(logDir, { recursive: true });
    }
    fs.appendFileSync(logPath, JSON.stringify({location:'deploy.js:top-level',message:'top-level error',data:{error:e?.message,stack:e?.stack},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'B'})+'\n');
  } catch(e2) {}
}
// #endregion

async function main() {
  console.log("Starting deployment...");
  const { ethers } = await hre.network.connect();
  
  // #region agent log
  safeLog({location:'deploy.js:main',message:'hre object structure',data:{hreExists:typeof hre!=='undefined',hreType:typeof hre,hreKeys:hre?Object.keys(hre).slice(0,50):null},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'B'});
  // #endregion
  
  // #region agent log
  safeLog({location:'deploy.js:main',message:'ethers import check',data:{ethersExists:ethers!==undefined,ethersType:typeof ethers,hasGetContractFactory:typeof ethers?.getContractFactory==='function',hreEthersExists:hre?.ethers!==undefined},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'A'});
  // #endregion

  const Vault = await ethers.getContractFactory("DonationVault");
  const vault = await Vault.deploy();
  await vault.waitForDeployment();
  const vaultAddress = await vault.getAddress();
  console.log("DonationVault deployed at:", vaultAddress);

  const Campaign = await ethers.getContractFactory("CampaignContract");
  const campaign = await Campaign.deploy(vaultAddress);
  await campaign.waitForDeployment();
  const campaignAddress = await campaign.getAddress();
  console.log("CampaignContract deployed at:", campaignAddress);

  const linkTx = await vault.setCampaignContract(campaignAddress);
  await linkTx.wait();
  console.log("DonationVault linked to CampaignContract");

  const Badge = await ethers.getContractFactory("BadgeContract");
  const badge = await Badge.deploy();
  await badge.waitForDeployment();
  const badgeAddress = await badge.getAddress();
  console.log("BadgeContract deployed at:", badgeAddress);

  console.log("Deployment complete.");
}

main()
  .then(() => {
    safeLog({location:'deploy.js:main-then',message:'deployment succeeded',data:{},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'A'});
    process.exit(0);
  })
  .catch((error) => {
    safeLog({location:'deploy.js:main-catch',message:'deployment failed',data:{errorMessage:error?.message,errorStack:error?.stack,errorName:error?.name},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'A'});
    console.error("Deployment failed:", error);
    process.exit(1);
  });
