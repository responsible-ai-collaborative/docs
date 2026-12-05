import { valueToEstree } from 'estree-util-value-to-estree';

// Gives every heading an id and exports the page's headings as `toc` for the contents rail.
//
// Ids follow incidentdatabase.ai's scheme (the heading text, lowercased, with whitespace
// removed), so links written for the guide there, such as #quickdefinitions, keep working here.
export const slug = (text) => text.toLowerCase().replace(/\s+/g, '');

const textOf = (node) =>
  'value' in node ? node.value : (node.children ?? []).map(textOf).join('');

export default function remarkHeadings() {
  return (tree) => {
    const toc = [];
    const seen = new Map();

    const visit = (node) => {
      if (node.type === 'heading') {
        const text = textOf(node).trim();
        const base = slug(text);
        const count = seen.get(base) ?? 0;
        const id = count ? `${base}-${count}` : base;

        seen.set(base, count + 1);
        node.data = { ...node.data, hProperties: { ...node.data?.hProperties, id } };
        toc.push({ depth: node.depth, text, id });

        return;
      }

      node.children?.forEach(visit);
    };

    visit(tree);

    tree.children.unshift({
      type: 'mdxjsEsm',
      value: '',
      data: {
        estree: {
          type: 'Program',
          sourceType: 'module',
          body: [
            {
              type: 'ExportNamedDeclaration',
              specifiers: [],
              source: null,
              declaration: {
                type: 'VariableDeclaration',
                kind: 'const',
                declarations: [
                  {
                    type: 'VariableDeclarator',
                    id: { type: 'Identifier', name: 'toc' },
                    init: valueToEstree(toc),
                  },
                ],
              },
            },
          ],
        },
      },
    });
  };
}
