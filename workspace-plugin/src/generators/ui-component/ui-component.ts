import { formatFiles, generateFiles, Tree, names } from '@nx/devkit';
import * as path from 'path';
import { UiComponentGeneratorSchema } from './schema';

export async function uiComponentGenerator(
  tree: Tree,
  options: UiComponentGeneratorSchema,
) {
  const projectRoot = `packages/ui/src/lib`;
  const className = names(options.name).className;

  generateFiles(tree, path.join(__dirname, 'files'), projectRoot, {
    ...options,
    className,
  });

  const indexFile = `packages/ui/src/index.ts`;
  if (tree.exists(indexFile)) {
    const content = tree.read(indexFile, 'utf-8') || '';
    if (!content.includes(`export * from './lib/${className}';`)) {
      tree.write(
        indexFile,
        content.trim() + `\nexport * from './lib/${className}';\n`,
      );
    }
  }

  await formatFiles(tree);
}

export default uiComponentGenerator;
