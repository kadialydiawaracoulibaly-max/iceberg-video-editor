const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

const inputDir = path.join(__dirname, "../input");
const outputDir = path.join(__dirname, "../output");

if (!fs.existsSync(inputDir)) fs.mkdirSync(inputDir, { recursive: true });
if (!fs.existsSync(outputDir)) fs.mkdirSync(outputDir, { recursive: true });

console.log("=== ICEBERG VIDEO EDITOR ===");
console.log("Moteur de montage initialisé.");
console.log("Style : documentaire sombre, bleu marine.");
console.log("Format prévu : vertical 1080x1920.");
console.log("En attente des fichiers audio et images.");

console.log("\nDossiers disponibles :");
console.log("- input : fichiers à monter");
console.log("- output : vidéos exportées");
