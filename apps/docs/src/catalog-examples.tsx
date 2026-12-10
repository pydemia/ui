import { useId, useRef, useState, type CSSProperties, type FormEvent, type ReactNode } from "react";
import {
    ArrowRightIcon, Badge, Button, Checkbox, Dialog, DialogClose,
    DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle,
    DialogTrigger, Field, Input, Label, RadioGroup, RadioGroupItem, Slider,
} from "@pydemia/ui";
import "./catalog-examples.css";

type CatalogExamplesProps = {
    hrefForComponent: (id: string) => string;
};

type ComponentLink = readonly [id: string, label: string];

function Specimen({
    title, children, links, hrefForComponent, featured = false,
}: CatalogExamplesProps & {
    title: string;
    children: ReactNode;
    links: readonly ComponentLink[];
    featured?: boolean;
}) {
    const titleId = useId();

    return (
        <article className="catalog-specimen" data-featured={featured || undefined}
            aria-labelledby={titleId}>
            <h3 id={titleId}>{title}</h3>
            <div className="catalog-specimen-board">{children}</div>
            <div className="catalog-specimen-docs">
                {links.map(([id, label]) => (
                    <a key={id} href={hrefForComponent(id)}>
                        {label}<ArrowRightIcon aria-hidden="true" />
                    </a>
                ))}
            </div>
        </article>
    );
}

const themes = ["Light", "Dark", "Auto"] as const;

function NotificationForm(props: CatalogExamplesProps) {
    const checkboxId = useId();
    const themeLabelId = useId();
    const emailRef = useRef<HTMLInputElement>(null);
    const [email, setEmail] = useState("");
    const [updates, setUpdates] = useState(true);
    const [theme, setTheme] = useState("Dark");
    const [emailError, setEmailError] = useState<string>();
    const [confirmation, setConfirmation] = useState("");

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const input = emailRef.current;
        if (!input) return;

        if (!input.validity.valid) {
            setEmailError(input.validity.valueMissing
                ? "이메일 주소를 입력해 주세요."
                : "이메일 주소의 형식을 확인해 주세요.");
            setConfirmation("");
            input.focus();
            return;
        }

        setEmailError(undefined);
        setConfirmation(`저장했습니다. ${email.trim()} · ${updates ? "알림 켜짐" : "알림 꺼짐"} · ${theme}`);
    }

    return (
        <Specimen {...props} featured title="User Form"
            links={[["field", "Field"], ["input", "Input"], ["checkbox", "Checkbox"], ["radio-group", "Radio Group"]]}>
            <div className="catalog-form-ribbon">
                <img src={`${import.meta.env.BASE_URL}catalog/ribbon.jpg`} alt=""
                    width="1536" height="994" loading="lazy" />
            </div>
            <form className="catalog-notification-form" noValidate onSubmit={handleSubmit}>
                <p className="catalog-specimen-copy">이메일 알림과 선호 테마를 설정해 보세요.</p>
                <Field label="이메일" required error={emailError}>
                    {(control) => (
                        <Input {...control} ref={emailRef} type="email" name="email"
                            autoComplete="email" placeholder="name@example.com" required value={email}
                            onChange={(event) => {
                                setEmail(event.currentTarget.value);
                                setEmailError(undefined);
                                setConfirmation("");
                            }} />
                    )}
                </Field>
                <div className="catalog-checkbox-row">
                    <Checkbox id={checkboxId} checked={updates} onCheckedChange={(checked) => {
                        setUpdates(checked === true);
                        setConfirmation("");
                    }} />
                    <Label htmlFor={checkboxId}>이메일로 업데이트 받기</Label>
                </div>
                <div className="catalog-theme-field">
                    <p id={themeLabelId}>선호 테마</p>
                    <RadioGroup className="catalog-theme-options" value={theme}
                        aria-labelledby={themeLabelId} name="preferred-theme" onValueChange={(value) => {
                            setTheme(value);
                            setConfirmation("");
                        }}>
                        {themes.map((option) => (
                            <div className="catalog-checkbox-row" key={option}>
                                <RadioGroupItem id={`${themeLabelId}-${option}`} value={option} />
                                <Label htmlFor={`${themeLabelId}-${option}`}>{option}</Label>
                            </div>
                        ))}
                    </RadioGroup>
                </div>
                <Button type="submit" className="catalog-tactile-button catalog-form-submit">
                    설정 저장
                </Button>
                <p role="status" className="catalog-save-result">{confirmation}</p>
            </form>
        </Specimen>
    );
}

const reviewStates = {
    editing: { label: "작성 중", variant: "outline" },
    draft: { label: "임시 저장", variant: "default" },
    requested: { label: "검토 요청됨", variant: "accent" },
} as const;

function ActionsSpecimen(props: CatalogExamplesProps) {
    const [state, setState] = useState<keyof typeof reviewStates>("editing");
    const status = reviewStates[state];

    return (
        <Specimen {...props} title="Buttons & Status" links={[["button", "Button"], ["badge", "Badge"]]}>
            <div className="catalog-specimen-slot catalog-actions-slot">
                <div className="catalog-actions-status">
                    <p>문서 상태</p>
                    <span role="status">
                        <Badge variant={status.variant}>
                            <span className="catalog-badge-dot" aria-hidden="true" />
                            {status.label}
                        </Badge>
                    </span>
                </div>
                <div className="catalog-action-buttons">
                    <Button className="catalog-tactile-button catalog-primary-button"
                        onClick={() => setState("requested")}>
                        검토 요청
                    </Button>
                    <Button className="catalog-tactile-button" variant="outline"
                        onClick={() => setState("draft")}>
                        임시 저장
                    </Button>
                    <Button variant="ghost" onClick={() => setState("editing")}>
                        초기화
                    </Button>
                </div>
            </div>
        </Specimen>
    );
}

const swatches = {
    Pink: "#f4449c",
    Blue: "#6099d4",
    Teal: "#35d6c6",
    Gradient: "linear-gradient(135deg, #a044f4, #ff8a2c)",
};

type Swatch = keyof typeof swatches;

function SpectrumSpecimen(props: CatalogExamplesProps) {
    const swatchId = useId();
    const [swatch, setSwatch] = useState<Swatch>("Pink");
    const [intensity, setIntensity] = useState(65);

    return (
        <Specimen {...props} title="Range & Color"
            links={[["slider", "Slider"], ["radio-group", "Radio Group"]]}>
            <div className="catalog-specimen-slot catalog-spectrum-slot">
                <div className="catalog-swatch-preview" aria-hidden="true">
                    <div style={{ background: swatches[swatch], opacity: intensity / 100 }} />
                </div>
                <RadioGroup className="catalog-swatches" aria-label="미리보기 색상" value={swatch}
                    onValueChange={(value) => setSwatch(value as Swatch)}>
                    {(Object.keys(swatches) as Swatch[]).map((name) => (
                        <div className="catalog-swatch-option" key={name}>
                            <RadioGroupItem id={`${swatchId}-${name}`} value={name}
                                style={{ "--catalog-swatch": swatches[name] } as CSSProperties} />
                            <Label htmlFor={`${swatchId}-${name}`}>{name}</Label>
                        </div>
                    ))}
                </RadioGroup>
                <div className="catalog-range-label">
                    <span>색상 강도</span>
                    <span>{intensity}%</span>
                </div>
                <Slider className="catalog-demo-slider" aria-label="색상 강도" min={0} max={100}
                    value={[intensity]} onValueChange={([value]) => setIntensity(value)} />
            </div>
        </Specimen>
    );
}

function SettingsSpecimen(props: CatalogExamplesProps) {
    const [open, setOpen] = useState(false);
    const [displayName, setDisplayName] = useState("Studio");
    const [draft, setDraft] = useState(displayName);
    const [saved, setSaved] = useState(false);

    function handleOpenChange(nextOpen: boolean) {
        if (nextOpen) setDraft(displayName);
        setOpen(nextOpen);
    }

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        if (!draft.trim()) return;
        setDisplayName(draft.trim());
        setSaved(true);
        setOpen(false);
    }

    return (
        <Specimen {...props} title="Settings Dialog" links={[["dialog", "Dialog"]]}>
            <Dialog open={open} onOpenChange={handleOpenChange}>
                <div className="catalog-specimen-slot catalog-settings-slot">
                    <div>
                        <p className="catalog-settings-label">작업 공간 이름</p>
                        <p className="catalog-settings-name">{displayName}</p>
                    </div>
                    <DialogTrigger asChild>
                        <Button className="catalog-tactile-button" variant="outline">설정 열기</Button>
                    </DialogTrigger>
                    <p className="catalog-save-result" role="status">{saved ? "이름을 저장했습니다." : ""}</p>
                </div>
                <DialogContent className="catalog-example-dialog">
                    <DialogHeader>
                        <DialogTitle>작업 공간 설정</DialogTitle>
                        <DialogDescription>이 예제에서 사용할 작업 공간의 이름을 바꿉니다.</DialogDescription>
                    </DialogHeader>
                    <form onSubmit={handleSubmit}>
                        <Field label="작업 공간 이름" required>
                            {(control) => <Input {...control} required value={draft} maxLength={40}
                                onChange={(event) => setDraft(event.currentTarget.value)} />}
                        </Field>
                        <DialogFooter>
                            <DialogClose asChild>
                                <Button variant="outline">취소</Button>
                            </DialogClose>
                            <Button type="submit" disabled={!draft.trim()}>저장</Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>
        </Specimen>
    );
}

export function CatalogExamples(props: CatalogExamplesProps) {
    return (
        <div className="catalog-examples">
            <NotificationForm {...props} />
            <ActionsSpecimen {...props} />
            <SpectrumSpecimen {...props} />
            <SettingsSpecimen {...props} />
        </div>
    );
}
