import { createTreeWithEmptyWorkspace } from '@nx/devkit/testing';
import { Tree } from '@nx/devkit';

import { uiComponentGenerator } from './ui-component';
import { UiComponentGeneratorSchema } from './schema';

describe('ui-component generator', () => {
  let tree: Tree;
  const options: UiComponentGeneratorSchema = { name: 'test' };

  beforeEach(() => {
    tree = createTreeWithEmptyWorkspace();
    tree.write('packages/ui/src/index.ts', '');
  });

  it('should run successfully', async () => {
    await uiComponentGenerator(tree, options);
    expect(tree.exists('packages/ui/src/lib/Test.tsx')).toBe(true);
    expect(tree.exists('packages/ui/src/lib/Test.spec.tsx')).toBe(true);
  });

  it('should export the component from the ui index', async () => {
    await uiComponentGenerator(tree, options);
    const content = tree.read('packages/ui/src/index.ts', 'utf-8');
    expect(content).toContain("export * from './lib/Test';");
  });
});
