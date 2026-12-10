import * as React from "react";

type Content = React.ReactNode;

export function StudioWorkspace({ rail, children, ...props }: React.ComponentProps<"div"> & { rail: Content }) {
  return <div {...props} data-pyd-v2="workspace">{rail}{children}</div>;
}

export function StudioRail(props: React.ComponentProps<"nav">) {
  return <nav {...props} data-pyd-v2="rail" />;
}

export function StudioStage(props: React.ComponentProps<"div">) {
  return <div {...props} data-pyd-v2="stage" />;
}

export function StudioConversation({ children, composer, ...props }: React.ComponentProps<"section"> & { composer: Content }) {
  return <section {...props} data-pyd-v2="conversation">
    <div data-pyd-slot="stream">{children}</div>
    {composer}
  </section>;
}

export function StudioComposer({ children, actions, ...props }: React.ComponentProps<"form"> & { actions: Content }) {
  return <form {...props} data-pyd-v2="composer">
    <div data-pyd-slot="input">{children}</div>
    <div data-pyd-slot="actions">{actions}</div>
  </form>;
}

export function StudioTaskList(props: React.ComponentProps<"ul">) {
  return <ul {...props} data-pyd-v2="task-list" />;
}

type TaskProps = React.ComponentProps<"li"> & { status: Content; meta?: Content; selected?: boolean };
export function StudioTask({ status, children, meta, selected, ...props }: TaskProps) {
  return <li {...props} data-pyd-v2="task" data-selected={selected}>
    <div data-pyd-slot="status">{status}</div>
    <div data-pyd-slot="body">{children}</div>
    {meta != null && <div data-pyd-slot="meta">{meta}</div>}
  </li>;
}

type NodeProps = React.ComponentProps<"button"> & { meta?: Content; selected?: boolean };
export function StudioGraphNode({ children, meta, selected, ...props }: NodeProps) {
  return <button type="button" {...props} data-pyd-v2="graph-node" data-selected={selected} aria-pressed={selected}>
    <span aria-hidden="true" data-pyd-slot="port" />
    <span data-pyd-slot="body">{children}</span>
    {meta != null && <span data-pyd-slot="meta">{meta}</span>}
  </button>;
}

type InspectorProps = React.ComponentProps<"aside"> & { header: Content; actions?: Content };
export function StudioInspector({ header, children, actions, ...props }: InspectorProps) {
  return <aside {...props} data-pyd-v2="inspector">
    <header data-pyd-slot="header">{header}</header>
    <div data-pyd-slot="body">{children}</div>
    {actions != null && <footer data-pyd-slot="actions">{actions}</footer>}
  </aside>;
}
