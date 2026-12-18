// Lets plain stylesheet imports like `import "./globals.css"` type-check under TypeScript 6,
// which checks side-effect imports by default. Next.js only declares `*.module.css`.
declare module "*.css";
