/** Build semantic DOM from application-owned controls. All strings become text. */
function element(tag, attribute, value, ...children) {
  const node = document.createElement(tag);
  node.setAttribute(attribute, value);
  for (const child of children.flat()) {
    if (child != null) node.append(child);
  }
  return node;
}
const part = (tag, name, ...children) => element(tag, "data-pyd-v2", name, ...children);
const slot = (tag, name, ...children) => element(tag, "data-pyd-slot", name, ...children);

export const studioWorkspace = (rail, stage) => part("div", "workspace", rail, stage);
export const studioStage = (...children) => part("div", "stage", ...children);
export function studioRail(label, ...controls) {
  const nav = part("nav", "rail", ...controls);
  nav.setAttribute("aria-label", label);
  return nav;
}
export function studioConversation(stream, composer) {
  return part("section", "conversation", slot("div", "stream", stream), composer);
}
export function studioComposer(input, actions) {
  return part("form", "composer", slot("div", "input", input), slot("div", "actions", actions));
}
export const studioTaskList = (...tasks) => part("ul", "task-list", ...tasks);
export function studioTask({ status, body, meta, selected = false }) {
  const row = part("li", "task", slot("div", "status", status), slot("div", "body", body));
  if (meta != null) row.append(slot("div", "meta", meta));
  row.dataset.selected = String(selected);
  return row;
}
export function studioGraphNode({ body, meta, selected = false }) {
  const port = slot("span", "port");
  port.setAttribute("aria-hidden", "true");
  const node = part("button", "graph-node", port, slot("span", "body", body));
  if (meta != null) node.append(slot("span", "meta", meta));
  node.type = "button";
  node.dataset.selected = String(selected);
  node.setAttribute("aria-pressed", String(selected));
  return node;
}
export function studioInspector({ header, body, actions }) {
  const panel = part("aside", "inspector", slot("header", "header", header), slot("div", "body", body));
  if (actions != null) panel.append(slot("footer", "actions", actions));
  return panel;
}
