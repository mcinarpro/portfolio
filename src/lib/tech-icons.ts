// Maps a technology name to an SVG logo slug in /public/tech.
// Names without a recognizable logo (LINQ, REST Web API, Clean Architecture,
// DevExpress, IIS, WinForms, Windows Server, Responsive Design…) return null
// and render as text only.
const TECH_ICONS: Record<string, string> = {
  "c#": "csharp",
  ".net / .net core": "dotnet",
  ".net core": "dotnet",
  ".net framework": "dotnet",
  "asp.net mvc": "dotnet",
  "entity framework": "dotnet",
  react: "react",
  "next.js": "nextjs",
  typescript: "typescript",
  javascript: "javascript",
  "node.js": "nodejs",
  "tailwind css": "tailwindcss",
  "material ui": "materialui",
  "sql server": "sqlserver",
  postgresql: "postgresql",
  oracle: "oracle",
  "azure cloud": "azure",
  "azure functions": "azure",
  docker: "docker",
  keycloak: "keycloak",
  git: "git",
  bootstrap: "bootstrap",
  jquery: "jquery",
  vercel: "vercel",
};

export function techIconSlug(name: string): string | null {
  return TECH_ICONS[name.toLowerCase().trim()] ?? null;
}
