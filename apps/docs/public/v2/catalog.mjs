import {
  studioWorkspace, studioRail, studioStage, studioConversation, studioComposer,
  studioTaskList, studioTask, studioGraphNode, studioInspector,
} from "/r/v2/studio.mjs";

function textElement(tag, text, className) {
  const element = document.createElement(tag);
  if (text != null) element.textContent = text;
  if (className) element.className = className;
  return element;
}
function link(label, href) {
  const anchor = textElement("a", label);
  anchor.href = href;
  return anchor;
}
function specimen(id, title, className, ...children) {
  const section = textElement("section", null, "specimen " + className);
  section.id = id;
  const heading = textElement("h2", title);
  heading.id = id + "-title";
  section.setAttribute("aria-labelledby", heading.id);
  section.append(heading, ...children);
  return section;
}

const field = textElement("textarea");
field.setAttribute("aria-label", "예시 메시지");
field.placeholder = "메시지를 입력하세요";
field.rows = 2;
const send = textElement("button", "추가", "action");
send.type = "submit";
send.disabled = true;
field.addEventListener("input", () => { send.disabled = !field.value.trim(); });
const composer = studioComposer(field, [textElement("span", "이 페이지에서만 보입니다.", "hint"), send]);
const messages = textElement("div");
messages.setAttribute("role", "log");
messages.setAttribute("aria-label", "예시 대화");
messages.append(textElement("p", "검토할 작업을 대화에 남겨 보세요."));
const conversation = studioConversation(messages, composer);
composer.addEventListener("submit", event => {
  event.preventDefault();
  const draft = field.value.trim();
  if (!draft) return;
  messages.append(textElement("p", draft));
  field.value = "";
  send.disabled = true;
  const stream = messages.parentElement;
  stream.scrollTop = stream.scrollHeight;
  field.focus();
});

const tasks = [
  { title: "자료 수집", detail: "화면을 구성할 자료와 문구를 모읍니다.", dependency: "시작 작업" },
  { title: "초안 작성", detail: "수집한 자료로 화면 초안을 작성합니다.", dependency: "자료 수집 후" },
  { title: "화면 검토", detail: "초안을 읽고 흐름과 조작 방식을 확인합니다.", dependency: "초안 작성 후" },
];
const rows = [];
const nodes = [];
const checks = [];
const taskCount = textElement("p", "", "task-count");
taskCount.setAttribute("role", "status");
const inspectorTitle = textElement("strong");
const inspectorBody = textElement("span");
const inspector = studioInspector({ header: inspectorTitle, body: inspectorBody });
inspector.setAttribute("aria-label", "선택한 작업 상세");
inspector.setAttribute("aria-live", "polite");

function selectTask(index) {
  tasks.forEach((_, position) => {
    const selected = position === index;
    rows[position].dataset.selected = String(selected);
    rows[position].querySelector("button").setAttribute("aria-pressed", String(selected));
    nodes[position].dataset.selected = String(selected);
    nodes[position].setAttribute("aria-pressed", String(selected));
  });
  inspectorTitle.textContent = tasks[index].title;
  inspectorBody.textContent = tasks[index].detail;
}
function updateCount() {
  taskCount.textContent = checks.filter(input => input.checked).length + " / " + tasks.length + "개 완료";
}
tasks.forEach((task, index) => {
  const select = textElement("button", task.title);
  select.type = "button";
  select.addEventListener("click", () => selectTask(index));
  const checkbox = textElement("input");
  checkbox.type = "checkbox";
  checkbox.setAttribute("aria-label", task.title + " 완료");
  checkbox.addEventListener("change", updateCount);
  checks.push(checkbox);
  rows.push(studioTask({ status: checkbox, body: select, meta: task.dependency }));
  const node = studioGraphNode({ body: task.title, meta: task.dependency });
  node.addEventListener("click", () => selectTask(index));
  nodes.push(node);
});
selectTask(1);
updateCount();

const graph = textElement("div", null, "nodes");
graph.setAttribute("role", "group");
graph.setAttribute("aria-label", "연결된 작업");
graph.append(...nodes);
const sections = [
  specimen("conversation", "대화와 작성창", "conversation-demo", conversation),
  specimen("tasks", "작업 목록", "task-demo", studioTaskList(...rows), taskCount),
  specimen("graph", "작업 관계와 상세", "graph-demo", graph, inspector),
];
const anchors = sections.map(section => link(section.firstElementChild.textContent, "#" + section.id));
const rail = studioRail("컴포넌트 바로가기", textElement("h2", "컴포넌트"), ...anchors);
rail.className = "catalog-nav";
function updateAnchor() {
  const current = location.hash || "#conversation";
  for (const anchor of anchors) {
    if (anchor.hash === current) anchor.setAttribute("aria-current", "location");
    else anchor.removeAttribute("aria-current");
  }
}
updateAnchor();
window.addEventListener("hashchange", updateAnchor);
const examples = textElement("div", null, "examples");
examples.append(...sections);
const sources = textElement("nav", null, "sources");
sources.setAttribute("aria-label", "컴포넌트 소스");
sources.append(link("레지스트리", "/r/v2/registry.json"), link("React 소스", "/r/v2/studio.tsx"),
  link("DOM 소스", "/r/v2/studio.mjs"), link("스타일시트", "/r/v2/studio.css"));
const main = textElement("main");
main.id = "catalog";
main.tabIndex = -1;
main.append(textElement("h1", "Studio v2", "catalog-title"),
  textElement("p", "대화를 작성하고 작업을 선택하며 아홉 개의 공통 컴포넌트를 사용해 보세요.", "catalog-intro"), examples, sources);
const workspace = studioWorkspace(rail, studioStage(main));
workspace.className = "catalog-workspace";
document.getElementById("demo").append(workspace);
