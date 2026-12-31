import { defineDocs } from 'fumadocs-mdx/macro';
import { type InferPageType, loader } from 'fumadocs-core/source';
import { lucideIconsPlugin } from 'fumadocs-core/source/lucide-icons';
import { openapi } from '@/lib/openapi';
import type { Folder, Node, Root } from 'fumadocs-core/page-tree';

const docs = defineDocs({ dir: 'content/docs', docs: { async: false } });

const apiSource = await openapi.staticSource({
  baseDir: 'rest-api/reference',
  groupBy: 'tag',
  meta: { folderStyle: 'separator' },
});
for (const file of apiSource.files) {
  if (file.type === 'meta' && file.path === 'rest-api/reference/meta.json') {
    file.data.title = 'REST API Reference';
  }
}

export const source = loader(
  {
    docs: docs.toFumadocsSource(),
    openapi: apiSource,
  },
  { baseUrl: '/docs', plugins: [lucideIconsPlugin(), openapi.loaderPlugin()] },
);

const referencePath = 'rest-api/reference';

function findReference(nodes: Node[]): Folder | undefined {
  for (const node of nodes) {
    if (node.type !== 'folder') continue;
    if (node.$ref?.folder === referencePath) return node;
    const found = findReference(node.children);
    if (found) return found;
  }
}

export function getReferenceTree(): Root {
  const folder = findReference(source.getPageTree().children);
  if (!folder) throw new Error('REST API reference navigation is missing');
  return { name: 'REST API Reference', children: folder.children };
}

export function getGuidesTree(): Root {
  const tree = source.getPageTree();
  function replaceReference(nodes: Node[]): Node[] {
    return nodes.map((node) => {
      if (node.type !== 'folder') return node;
      if (node.$ref?.folder === referencePath) {
        return { type: 'page', name: 'REST API Reference', url: '/docs/rest-api/reference' };
      }
      return { ...node, children: replaceReference(node.children) };
    });
  }
  return { ...tree, children: replaceReference(tree.children) };
}

export function getPageImage(page: InferPageType<typeof source>) {
  const segments = [...page.slugs, 'image.webp'];

  return {
    segments,
    url: `/og/docs/${segments.join('/')}`,
  };
}

export async function getLLMText(page: InferPageType<typeof source>) {
  if (page.type === 'openapi') {
    const schema = page.data.getSchema().bundled;
    const operations = page.data.getOpenAPIPageProps().operations ?? [];
    const details = operations.map(({ method, path }) => ({
      method: method.toUpperCase(),
      path,
      operation: schema.paths?.[path]?.[method],
    }));
    return `# ${page.data.title}\n\n${JSON.stringify(details, null, 2)}`;
  }
  const processed = await page.data.getText('processed');

  return `# ${page.data.title}

${processed}`;
}
