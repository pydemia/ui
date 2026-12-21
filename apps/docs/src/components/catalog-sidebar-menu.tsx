import { useRef, useState, type ReactNode, type RefObject } from "react";
import { Search, X } from "lucide-react";
import { catalog } from "../catalog";

const categoryOrder = [
    "Foundation", "Framework", "Navigation", "Workflow", "Layout", "Content",
    "Actions", "Inputs", "Selection", "Date & time", "Overlays", "Feedback",
    "Data display", "Data & analytics", "File & media", "Developer tools", "AI & agent",
];
const categories = [...new Set(catalog.map(entry => entry.category))];
export const sidebarGroups = categories.sort((first, second) => {
    const firstIndex = categoryOrder.indexOf(first);
    const secondIndex = categoryOrder.indexOf(second);
    return (firstIndex < 0 ? Infinity : firstIndex) - (secondIndex < 0 ? Infinity : secondIndex)
        || first.localeCompare(second);
}).map(category => ({ category, entries: catalog.filter(entry => entry.category === category) }));

const sectionLinks = [
    { id: "colormap", label: "Colormap" },
    { id: "tokens", label: "Design tokens" },
    { id: "examples", label: "Profile example" },
    { id: "analytics-example", label: "Operations workspace" },
    { id: "review-example", label: "Review workspace" },
    { id: "intake-example", label: "Intake workspace" },
    { id: "installation", label: "Using the source" },
];

function searchKey(text: string) {
    return text.normalize("NFKC").toLowerCase().replace(/[\s_&-]+/g, "");
}

type CatalogSidebarMenuProps = {
    scrollRef: RefObject<HTMLDivElement | null>;
    renderItem: (entry: typeof catalog[number]) => ReactNode;
};

export function CatalogSidebarMenu({ scrollRef, renderItem }: CatalogSidebarMenuProps) {
    const [query, setQuery] = useState("");
    const input = useRef<HTMLInputElement>(null);
    const registryQuery = /^pyd-/i.test(query.trim());
    const term = searchKey(query);
    const matches = (text: string) => searchKey(text).includes(term);
    const groups = term ? sidebarGroups.map(group => matches(group.category) ? group : {
        ...group,
        entries: group.entries.filter(entry => registryQuery
            ? matches(`pyd-${entry.id}`) : [entry.name, entry.id, entry.description].some(matches)),
    }).filter(group => group.entries.length) : sidebarGroups;
    const overview = !term || matches("Overview");
    const links = term ? sectionLinks.filter(link => matches(link.label) || matches(link.id)) : sectionLinks;
    const count = groups.reduce((sum, group) => sum + group.entries.length, 0) + Number(overview) + links.length;

    function updateQuery(value: string) {
        setQuery(value);
        scrollRef.current?.scrollTo({ left: 0, top: 0, behavior: "instant" });
    }

    return <div className="sidebar-panel">
        <div className="sidebar-filter">
            <Search size={16} aria-hidden="true" />
            <input ref={input} type="search" aria-label="사이드바 메뉴 검색" aria-controls="catalog-menu-items"
                placeholder="메뉴 검색" value={query} onChange={event => updateQuery(event.target.value)}
                onKeyDown={event => {
                    if (event.key === "Escape" && query && !event.nativeEvent.isComposing) {
                        event.preventDefault();
                        updateQuery("");
                    }
                }} />
            {query && <button type="button" aria-label="검색어 지우기" onClick={() => {
                updateQuery("");
                input.current?.focus();
            }}><X size={15} aria-hidden="true" /></button>}
        </div>
        <div className="sidebar-inner" ref={scrollRef} id="catalog-menu-items" data-filtered={term ? "" : undefined}>
            {overview && <a href="#overview" className="sidebar-overview">Overview</a>}
            {groups.map(({ category, entries }) => <div className="sidebar-group" key={category}>
                <p className="sidebar-label">{category}</p>
                {entries.map(renderItem)}
            </div>)}
            {links.length > 0 && <div className="sidebar-lower">
                {links.map(link => <a key={link.id} href={`#${link.id}`}>{link.label}</a>)}
            </div>}
            <p role="status" className={count ? "sr-only" : "sidebar-empty"}>
                {term && (count ? `검색 결과 ${count}개` : "검색 결과가 없습니다.")}
            </p>
        </div>
    </div>;
}
