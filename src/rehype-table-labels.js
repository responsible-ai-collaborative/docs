// Labels every body cell with its column heading (data-label="…"), so on narrow screens a
// table can stack each row into a block and still say which column each value came from.
// Handles tables written as JSX in MDX as well as Markdown tables.

const isJsx = (node) => node.type === 'mdxJsxFlowElement' || node.type === 'mdxJsxTextElement';

const nameOf = (node) => (isJsx(node) ? node.name : node.type === 'element' ? node.tagName : null);

const childrenNamed = (node, name) => (node.children ?? []).filter((child) => nameOf(child) === name);

const textOf = (node) =>
  node.type === 'text' ? node.value : (node.children ?? []).map(textOf).join('');

function setLabel(cell, label) {
  if (isJsx(cell)) {
    cell.attributes.push({ type: 'mdxJsxAttribute', name: 'data-label', value: label });
  } else {
    cell.properties = { ...cell.properties, dataLabel: label };
  }
}

function labelTable(table) {
  const [head] = childrenNamed(table, 'thead');
  const [headRow] = head ? childrenNamed(head, 'tr') : [];

  if (!headRow) return;

  const labels = childrenNamed(headRow, 'th').map((cell) => textOf(cell).trim());

  for (const body of childrenNamed(table, 'tbody')) {
    for (const row of childrenNamed(body, 'tr')) {
      childrenNamed(row, 'td').forEach((cell, index) => {
        if (labels[index]) setLabel(cell, labels[index]);
      });
    }
  }
}

export default function rehypeTableLabels() {
  return (tree) => {
    const visit = (node) => {
      if (nameOf(node) === 'table') labelTable(node);
      node.children?.forEach(visit);
    };

    visit(tree);
  };
}
