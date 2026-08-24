import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createExpressRouter } from '../helpers/route.ts';

const router = createExpressRouter();

const currentDirectory = path.dirname(fileURLToPath(import.meta.url));

const directories = fs.readdirSync(currentDirectory, { withFileTypes: true }).filter((entry) => entry.isDirectory());

for (const directory of directories) {
  const directoryPath = path.join(currentDirectory, directory.name);

  const routeFile = fs.readdirSync(directoryPath).find((file) => file.endsWith('.routes.ts') || file.endsWith('.routes.js'));

  if (!routeFile) {
    continue;
  }

  const routePath = path.join(directoryPath, routeFile);
  const routeModule = await import(pathToFileURL(routePath).href);

  if (!routeModule.default) {
    throw new Error(`Invalid route file "${routePath}": expected a default export.`);
  }

  router.use(`/${directory.name}`, routeModule.default);
}

export default router;
