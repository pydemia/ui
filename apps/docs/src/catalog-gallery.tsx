import { useRef, useState } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, Github, Moon, Search, Sun, X } from "lucide-react";
import { writeThemeUrl } from "@pydemia/ui";
import { catalog } from "./catalog";
import { CatalogExamples } from "./catalog-examples";
import { DesignModePicker } from "./components/design-mode-picker";
import { useThemeController } from "./theme/controller";
import "./catalog-gallery.css";

export const catalogThemeOptions = { defaultDesign: "catalog" as const, allowUnreleased: import.meta.env.DEV };
const categories = [...new Set(catalog.map(({ category }) => category))].sort();
const pageSize = 12;

export function CatalogGallery() {
    const theme = useThemeController(catalogThemeOptions);
    const dark = theme.settings.appearance === "dark";
    const base = writeThemeUrl(new URL(import.meta.env.BASE_URL, location.origin), theme.settings, catalogThemeOptions);
    function docsHref(section: string, component?: string) {
        const url = new URL(base);
        if (component) url.searchParams.set("component", component);
        else url.searchParams.set("view", "docs");
        url.hash = section;
        return url.pathname + url.search + url.hash;
    }
    const hrefForComponent = (id: string) => docsHref("components", id);

    const [query, setQuery] = useState("");
    const [category, setCategory] = useState("");
    const [limit, setLimit] = useState(pageSize);
    const searchInput = useRef<HTMLInputElement>(null);
    const term = query.trim().toLowerCase();
    const matches = catalog.filter((entry) => (!category || entry.category === category) &&
        [entry.name, entry.id, entry.category, entry.description].some((value) => value.toLowerCase().includes(term)));

    return <div className="catalog-home">
        <a className="skip-link" href="#gallery-main">본문으로 이동</a>
        <header className="catalog-nav">
            <a href={base.pathname + base.search} className="catalog-brand" aria-label="pydemia UI 홈">
                <span className="catalog-mark" aria-hidden="true" />pydemia <span>UI</span>
            </a>
            <nav aria-label="카탈로그 탐색">
                <a href="#playground">Playground</a>
                <a href="#library">Library</a>
                <a href="#workspaces">Workspaces</a>
            </nav>
            <div className="catalog-tools">
                <DesignModePicker settings={theme.settings} onCommit={theme.commitDesign}
                    getCandidateSettings={theme.previewDesign} allowUnreleased={catalogThemeOptions.allowUnreleased} />
                <a href="https://github.com/pydemia/ui" aria-label="GitHub 저장소"><Github size={18} /></a>
                <button type="button" aria-label={dark ? "라이트 모드로 전환" : "다크 모드로 전환"}
                    onClick={() => theme.setAppearance(dark ? "light" : "dark")}>
                    {dark ? <Sun size={18} /> : <Moon size={18} />}
                </button>
            </div>
        </header>
        <main id="gallery-main">
            {theme.notice && <p role="status">{theme.notice}</p>}
            <header className="catalog-hero">
                <h1>Component<br />Catalog.</h1>
                <img className="catalog-spectrum" src="/catalog/spectrum.svg" alt="" />
                <p><strong>pydemia UI</strong>의 React 컴포넌트 {catalog.length}개를 탐색하고 예제를 직접 조작해 보세요.</p>
                <a href="#playground" className="catalog-jump">예제 둘러보기 <ArrowDown size={15} /></a>
            </header>

            <section id="playground" className="catalog-section" aria-labelledby="playground-title">
                <div className="catalog-section-head">
                    <h2 id="playground-title">Playground</h2>
                    <a href="#library">전체 컴포넌트 <ArrowRight size={15} /></a>
                </div>
                <CatalogExamples hrefForComponent={hrefForComponent} />
            </section>

            <section id="library" className="catalog-section" aria-labelledby="library-title">
                <div className="catalog-section-head"><h2 id="library-title">Component library</h2></div>
                <div className="catalog-filters">
                    <label className="catalog-search">
                        <Search size={19} aria-hidden="true" />
                        <input ref={searchInput} aria-label="컴포넌트 검색" type="search" value={query}
                            onChange={(event) => { setQuery(event.target.value); setLimit(pageSize); }}
                            placeholder="컴포넌트 이름 또는 용도 검색" />
                    </label>
                    {query && <button type="button" className="catalog-clear" aria-label="검색어 지우기"
                        onClick={() => { setQuery(""); setLimit(pageSize); searchInput.current?.focus(); }}><X size={16} /></button>}
                    <select aria-label="컴포넌트 분류" value={category}
                        onChange={(event) => { setCategory(event.target.value); setLimit(pageSize); }}>
                        <option value="">모든 분류</option>
                        {categories.map((name) => <option key={name}>{name}</option>)}
                    </select>
                </div>
                <p className="catalog-count" role="status">{matches.length}개 중 {Math.min(limit, matches.length)}개 표시</p>
                <ul className="catalog-results">
                    {matches.slice(0, limit).map((entry) => <li key={entry.id}>
                        <a href={hrefForComponent(entry.id)}>
                            <small>{entry.category}</small><strong>{entry.name}</strong>
                            <span>{entry.description}</span><ArrowUpRight size={16} aria-hidden="true" />
                        </a>
                    </li>)}
                </ul>
                {matches.length === 0 && <p className="catalog-empty">검색 결과가 없습니다. 다른 검색어나 분류를 선택해 주세요.</p>}
                {matches.length > limit && <button type="button" className="catalog-more" onClick={() => setLimit(limit + pageSize)}>
                    {Math.min(pageSize, matches.length - limit)}개 더 보기 <ArrowDown size={15} /></button>}
            </section>

            <section id="workspaces" className="catalog-section" aria-labelledby="workspaces-title">
                <div className="catalog-section-head"><h2 id="workspaces-title">Workspaces</h2></div>
                <div className="catalog-workspaces">
                    <a href="/v2/"><img src="/catalog/prism.jpg" alt="" loading="lazy" />
                        <div><h3>Studio v2</h3><p>대화, 작업 목록, 그래프 편집</p></div><ArrowUpRight aria-hidden="true" /></a>
                    <a href={docsHref("analytics-example")}><img src="/catalog/amber.jpg" alt="" loading="lazy" />
                        <div><h3>Operations</h3><p>차트, 지표, 데이터 테이블</p></div><ArrowUpRight aria-hidden="true" /></a>
                </div>
                <nav className="catalog-related" aria-label="추가 예제">
                    <a href={docsHref("examples")}>Profile <ArrowUpRight /></a>
                    <a href={docsHref("review-example")}>Review <ArrowUpRight /></a>
                    <a href={docsHref("intake-example")}>Intake <ArrowUpRight /></a>
                    <a href="/flows/">Flows <ArrowUpRight /></a><a href="/prism">PRISM <ArrowUpRight /></a>
                </nav>
            </section>
        </main>
        <footer className="catalog-footer"><strong>pydemia UI</strong><nav aria-label="문서">
            <a href={docsHref("colormap")}>Colormap</a><a href={docsHref("tokens")}>Design tokens</a>
            <a href={docsHref("installation")}>Installation</a></nav></footer>
    </div>;
}
