// author: William C. Canin
import fs from "fs";
import kleur from "kleur";
import path from "path";
import { fileURLToPath } from "url";

// Recreate functionality to get package.json
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const packageJsonPath = path.resolve(__dirname, "..", "..", "package.json");
const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, "utf8"));

function showMenu() {
  const projectName = packageJson.name;
  const projectHomePage = packageJson.homepage;
  const projectVersion = packageJson.version;
  const projectDescription = packageJson.description;

  const menuText = `
  ${kleur.cyan(projectName)} - v${projectVersion}
  ${kleur.green("-------------------------------------------------------------")}
  ${kleur.cyan(projectDescription)}

  Use ${kleur.white("npm run <command> <options>")} to perform a task.

  ${kleur.underline("Commands:")}              ${kleur.underline("Description:")}

  install ------------------ Install '${projectName}' dependencies
  new:draft ---------------- Create a draft for a Blog
  new:page ----------------- Create a page for the website
  new:product -------------- Create a new product for the website
  new:doc ------------------ Create a new documentation for product
  list:products ------------ Make a list of existing products
  list:posts --------------- Make a list of existing posts
     options: [-- --tag=<TAG_NAME> | -- --date=<YYYY-MM-DD>]
  post:draft --------------- Opens a selector to move drafts to posts
  build -------------------- Compile the website
  serve -------------------- Create a website preview server
  minify:files ------------- Minimize all files (Note: The 'build' command already does this)
  clean:cache -------------- Remove cache Jekyll
  clean:all ---------------- Remove ALL dependencies and builds from the website
  commit ------------------- Automatic commit (Perform the commit with date and time)
  push --------------------- Automatic push on git (Perform the commit with date and time)
  help --------------------- Print this menu

  ${kleur.gray(`© ${projectName} 2026 - ${projectHomePage}`)}
  `;

  console.log(menuText);
}

showMenu();
