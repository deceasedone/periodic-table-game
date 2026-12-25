type Child = Node | string | false | null | undefined;

/** Adds children in order, leaving out the ones that do not apply. */
export function add<T extends HTMLElement>(node: T, ...children: Child[]): T {
  node.append(...children.filter((c): c is Node | string => Boolean(c)));
  return node;
}

/** Small element builder. Text is always set as text, never as HTML. */
export function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  props: { class?: string; on?: () => void; attrs?: Record<string, string> } = {},
  ...children: Child[]
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (props.class) node.className = props.class;
  if (props.on) node.addEventListener('click', props.on);
  for (const [k, v] of Object.entries(props.attrs ?? {})) node.setAttribute(k, v);
  return add(node, ...children);
}
