"use client";

import Image from "next/image";
import {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
  type Ref,
} from "react";
import { ProjectDisclosureItem } from "@/components/project-disclosures";

const propertyLabel = "grid gap-1 text-home-muted";
const propertyPair =
  "grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] items-center gap-2";
const fieldControl =
  "w-full min-w-0 min-h-9.5 rounded-md border px-2.5 py-1.5 text-(color:--home-ink)";
const propertyFieldControl = `${fieldControl} text-[13px]`;
const propertyBorder = "border-[#e2e2e2]";
const propertyRow = "flex items-center justify-between gap-2.5";
const switchTrack = [
  "relative block h-6 w-10 rounded-full border border-[#bcbcbc] bg-[#efefef]",
  "after:absolute after:inset-bs-0.75 after:inset-s-0.75 after:size-4 after:rounded-full after:bg-white after:ring-1 after:ring-black/20 after:content-['']",
  "peer-checked:border-[#ad3e36] peer-checked:bg-[#bd4b43] peer-checked:after:translate-x-4",
  "peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-home-muted",
  "motion-safe:transition-[background-color,border-color,scale] motion-safe:duration-200 motion-safe:ease-(--motion-ease) motion-safe:peer-active:scale-95",
  "motion-safe:after:transition-transform motion-safe:after:duration-200 motion-safe:after:ease-(--motion-ease)",
  "forced-colors:border-[ButtonText] forced-colors:after:bg-[ButtonText]",
].join(" ");
const feedback = "text-[0.8125rem] empty:absolute";
const buttonPress =
  "motion-safe:duration-150 motion-safe:ease-(--motion-ease) motion-safe:enabled:active:scale-[0.975]";
const buttonMotion = `${buttonPress} motion-safe:transition-[scale,background-color,box-shadow]`;
const previewTransition =
  "motion-safe:duration-[220ms] motion-safe:ease-(--motion-ease)";
const playgroundPanel = [
  "grid grid-cols-[minmax(0,1fr)_minmax(15rem,17.5rem)] rounded-portfolio-control border bg-white text-[0.875rem] wrap-anywhere",
  propertyBorder,
  "[&_:is(button,input)]:[font-family:inherit]",
  "[&_:is(button,input):focus-visible]:[outline:2px_solid_var(--playground-focus,var(--home-muted))]!",
  "[&_:is(button,input):focus-visible]:outline-offset-1!",
  "[@media(max-width:44rem)]:grid-cols-[minmax(0,1fr)]",
].join(" ");

const demoButton = [
  buttonPress,
  "motion-safe:transition-[scale,width,min-height,padding,background-color,border-color,color,box-shadow,font-size]",
  "inline-flex w-max min-h-(--button-height) max-w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-transparent px-[var(--button-icon-padding,var(--button-padding))] py-2 font-bold leading-[1.4]",
  "[--button-height:2.625rem] [--button-padding:1rem] [--button-color:var(--demo-primary,var(--primary))] [--button-ink:white]",
  "bg-[var(--button-state-color,var(--button-color))] text-(color:--button-ink)",
  "data-[full-width=true]:w-full",
  "data-[size=Small]:[--button-height:2rem] data-[size=Small]:[--button-padding:0.625rem] data-[size=Small]:py-1.5 data-[size=Small]:text-[0.8125rem]",
  "data-[size=Large]:[--button-height:3.25rem] data-[size=Large]:[--button-padding:1.25rem] data-[size=Large]:py-2.5 data-[size=Large]:text-[1.0625rem]",
  "[&:is(:enabled:hover:not(:active,[data-state=Pressed]),[data-state=Hover]:not(:active))]:[--button-state-color:var(--button-hover,color-mix(in_srgb,var(--button-color),#281912_14%))]",
  "[&:is(:enabled:active,[data-state=Pressed])]:[--button-state-color:var(--button-pressed,color-mix(in_srgb,var(--button-color),#281912_27%))] [&:is(:enabled:active,[data-state=Pressed])]:shadow-[inset_0_2px_3px_#0003]",
  "data-[state=Focus]:outline-3 data-[state=Focus]:outline-offset-2 data-[state=Focus]:outline-[var(--playground-focus,var(--primary))]",
  "data-[state=Disabled]:disabled:cursor-not-allowed data-[state=Disabled]:disabled:border-[var(--demo-disabled-border,#d7d5d5)] data-[state=Disabled]:disabled:[--button-color:var(--demo-disabled,#e7e5e5)] data-[state=Disabled]:disabled:[--button-ink:var(--demo-disabled-ink,#575353)]",
  "data-[state=Loading]:cursor-wait",
].join(" ");

const lessonButton = [
  demoButton,
  "[--demo-primary:#0754f6] [--demo-disabled:#d3d4d7] [--demo-disabled-border:transparent] [--demo-disabled-ink:white] [--playground-focus:#94b8fc] [--demo-blue-ink:#2148ec]",
  "data-[variant=Primary]:[--button-hover:#065bd6] data-[variant=Primary]:[--button-pressed:#0036a6]",
  "data-[variant=Secondary]:[--button-color:#eae6fd] data-[variant=Secondary]:[--button-ink:var(--demo-blue-ink)]",
  "data-[variant=Outline]:[--button-color:white] data-[variant=Outline]:[--button-ink:var(--demo-blue-ink)] data-[variant=Outline]:border-[#7b9ff8]",
  "data-[variant=Ghost]:[--button-color:transparent] data-[variant=Ghost]:[--button-ink:var(--demo-blue-ink)] data-[variant=Ghost]:[--button-hover:#edf3ff] data-[variant=Ghost]:[--button-pressed:#dce8ff]",
  "data-[variant=Danger]:[--button-color:#fd5653]",
  "data-[icon-only=true]:[--button-icon-padding:0px] data-[icon-only=true]:leading-none [&[data-icon-only=true]:not([data-full-width=true])]:w-(--button-height)",
].join(" ");

function useProperties<T extends object>(defaults: T) {
  const [properties, setProperties] = useState(defaults);

  function change<K extends keyof T>(name: K, value: T[K]) {
    setProperties((current) => ({ ...current, [name]: value }));
  }

  return { properties, change, reset: () => setProperties(defaults) };
}

function Playground({
  name,
  preview,
  previewChange,
  previewStatus,
  className = "",
  propertiesClassName = "",
  children,
  onReset,
}: {
  name: string;
  preview: ReactNode;
  previewChange: string;
  previewStatus?: string;
  className?: string;
  propertiesClassName?: string;
  children: ReactNode;
  onReset: () => void;
}) {
  const canvas = useRef<HTMLDivElement>(null);
  const lastPreviewChange = useRef(previewChange);
  const changeAnimation = useRef<Animation | null>(null);

  useLayoutEffect(() => {
    if (lastPreviewChange.current === previewChange) return;
    lastPreviewChange.current = previewChange;

    const surface = canvas.current?.firstElementChild;
    if (
      !surface?.getClientRects().length ||
      matchMedia("(prefers-reduced-motion: reduce)").matches ||
      changeAnimation.current?.playState === "running"
    )
      return;

    changeAnimation.current = surface.animate(
      [
        { opacity: 0.72, translate: "0 3px" },
        { opacity: 1, translate: "0 0" },
      ],
      {
        duration: 220,
        easing: getComputedStyle(surface)
          .getPropertyValue("--motion-ease")
          .trim(),
      },
    );
  }, [previewChange]);

  useEffect(() => () => changeAnimation.current?.cancel(), []);

  return (
    <ProjectDisclosureItem
      title={`ลองปรับ ${name}`}
      className="mbs-5 border-y border-home-line"
    >
      <div
        role="group"
        lang="en"
        aria-label={`${name} playground`}
        className={`${playgroundPanel} ${className}`}
      >
        <div
          ref={canvas}
          aria-label={`${name} preview`}
          role="group"
          className={`grid min-h-56 min-w-0 grid-cols-[minmax(0,1fr)] place-items-center rounded-s-(--radius-control) bg-[#f5f5f6] bg-[radial-gradient(circle,#c8c9cb_1px,transparent_1px)] bg-size-[16px_16px] px-[clamp(0.75rem,3vw,2rem)] *:max-w-full *:min-w-0 motion-safe:[interpolate-size:allow-keywords] [@media(max-width:44rem)]:min-h-44 [@media(max-width:44rem)]:rounded-s-none [@media(max-width:44rem)]:rounded-t-(--radius-control) ${previewStatus === undefined ? "py-[clamp(0.75rem,3vw,2rem)]" : "relative py-8"}`}
        >
          {preview}
          {previewStatus !== undefined && (
            <span
              className="pointer-events-none absolute inset-x-0 inset-bs-2 text-center text-[0.8125rem] tabular-nums"
              role="status"
            >
              {previewStatus}
            </span>
          )}
        </div>
        <div
          className={`grid content-start gap-2.5 border-s p-4 [@media(max-width:44rem)]:border-s-0 [@media(max-width:44rem)]:border-bs ${propertyBorder} ${propertiesClassName}`}
          role="group"
          aria-label={`${name} Properties`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <strong>Properties</strong>
            <button
              type="button"
              className={`${buttonMotion} ${propertyBorder} cursor-pointer rounded-md border bg-white px-2.5 py-1.5 text-(color:--accent-deep) [--playground-focus:var(--home-muted)] hover:bg-(color:--accent-wash)`}
              onClick={onReset}
            >
              Reset
            </button>
          </div>
          {children}
        </div>
      </div>
    </ProjectDisclosureItem>
  );
}

function Choice({
  label,
  value,
  options,
  onChange,
  stacked = false,
}: {
  label: string;
  value: string;
  options: readonly string[];
  onChange: (value: string) => void;
  stacked?: boolean;
}) {
  const id = useId();
  const trigger = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const search = useRef({ text: "", time: 0 });
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const selected = options.indexOf(value);
  const optionId = (index: number) => `${id}-option-${index}`;

  useEffect(() => {
    if (!open) return;

    function reposition() {
      if (trigger.current && list.current)
        positionChoice(trigger.current, list.current);
    }

    window.addEventListener("resize", reposition);
    window.addEventListener("scroll", reposition, true);
    return () => {
      window.removeEventListener("resize", reposition);
      window.removeEventListener("scroll", reposition, true);
    };
  }, [open]);

  useEffect(() => {
    if (open)
      list.current?.children[active]?.scrollIntoView({
        block: "nearest",
        inline: "nearest",
      });
  }, [active, open]);

  function close() {
    list.current?.hidePopover();
    search.current = { text: "", time: 0 };
  }

  function choose(index: number) {
    close();
    if (index !== selected) onChange(options[index]);
  }

  function show(index: number) {
    if (!trigger.current || !list.current) return;
    setActive(index);
    positionChoice(trigger.current, list.current);
    list.current.showPopover();
  }

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    switch (event.key) {
      case "ArrowDown":
      case "ArrowUp": {
        event.preventDefault();
        const step = event.key === "ArrowDown" ? 1 : -1;
        if (open)
          setActive(Math.min(options.length - 1, Math.max(0, active + step)));
        else show(selected);
        break;
      }
      case "Home":
      case "End": {
        event.preventDefault();
        const edge = event.key === "Home" ? 0 : options.length - 1;
        if (open) setActive(edge);
        else show(edge);
        break;
      }
      case "Enter":
      case " ":
        if (open) {
          event.preventDefault();
          choose(active);
        }
        break;
      case "Escape":
        if (open) {
          event.preventDefault();
          close();
        }
        break;
      case "Tab":
        if (open) choose(active);
        break;
      default: {
        if (
          event.key.length !== 1 ||
          event.ctrlKey ||
          event.metaKey ||
          event.altKey
        )
          return;
        const time = Date.now();
        const character = event.key.toLocaleLowerCase();
        const prefix =
          time - search.current.time < 650 ? search.current.text : "";
        const text = prefix === character ? character : prefix + character;
        search.current = { text, time };
        const start = open ? active : selected;
        const ordered = [
          ...options.slice(start + 1),
          ...options.slice(0, start + 1),
        ];
        const match = ordered.find((option) =>
          option.toLocaleLowerCase().startsWith(text),
        );
        if (!match) return;
        event.preventDefault();
        if (open) setActive(options.indexOf(match));
        else show(options.indexOf(match));
      }
    }
  }

  return (
    <div
      className={stacked ? propertyLabel : `${propertyLabel} ${propertyPair}`}
    >
      <label id={`${id}-label`} htmlFor={id}>
        {label}
      </label>
      <button
        ref={trigger}
        id={id}
        type="button"
        role="combobox"
        popoverTarget={`${id}-list`}
        aria-labelledby={`${id}-label`}
        aria-controls={`${id}-list`}
        aria-expanded={open}
        aria-activedescendant={open ? optionId(active) : undefined}
        className={`${propertyFieldControl} ${propertyBorder} ${buttonMotion} flex cursor-pointer items-center justify-between gap-1.5 bg-white text-start hover:bg-[#f7f7f7] aria-expanded:bg-[#f7f7f7]`}
        onClick={() => {
          if (!open && trigger.current && list.current) {
            trigger.current.focus();
            setActive(selected);
            positionChoice(trigger.current, list.current);
          }
        }}
        onBlur={close}
        onKeyDown={onKeyDown}
      >
        <span className="min-w-0">{value}</span>
        <span
          aria-hidden="true"
          className={`size-1.5 shrink-0 border-e border-be motion-safe:transition-transform ${open ? "rotate-225" : "-translate-y-px rotate-45"}`}
        />
      </button>
      <ul
        id={`${id}-list`}
        ref={list}
        role="listbox"
        aria-labelledby={`${id}-label`}
        aria-hidden={!open}
        popover="auto"
        onToggle={(event) => setOpen(event.newState === "open")}
        className={`${propertyBorder} pointer-events-none fixed inset-auto m-0 list-none overflow-y-auto overscroll-contain rounded-lg border bg-white p-1 text-[0.875rem] text-(color:--home-ink) opacity-0 shadow-[0_6px_20px_#15151520] [&:popover-open]:pointer-events-auto [&:popover-open]:opacity-100 motion-safe:translate-y-1 motion-safe:[&:popover-open]:translate-y-0 motion-safe:transition-[opacity,translate,display,overlay] motion-safe:transition-discrete motion-safe:duration-150 motion-safe:ease-(--motion-ease) motion-safe:starting:[&:popover-open]:translate-y-1 motion-safe:starting:[&:popover-open]:opacity-0`}
      >
        {options.map((option, index) => (
          <li
            key={option}
            id={optionId(index)}
            role="option"
            aria-selected={index === selected}
            data-active={index === active}
            className="flex min-h-9 cursor-pointer items-center justify-between gap-2 rounded-md px-2.5 py-1.5 leading-snug hover:bg-(color:--home-wash) aria-selected:font-semibold aria-selected:text-(color:--accent-deep) data-[active=true]:bg-(color:--home-wash)"
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => choose(index)}
          >
            {option}
            {index === selected && <span aria-hidden="true">✓</span>}
          </li>
        ))}
      </ul>
    </div>
  );
}

function positionChoice(trigger: HTMLButtonElement, list: HTMLUListElement) {
  const { top, right, bottom, width } = trigger.getBoundingClientRect();
  const viewport = document.documentElement;
  const gap = 6;
  const below = viewport.clientHeight - bottom - 2 * gap;
  const above = top - 2 * gap;
  const openAbove = below < 240 && above > below;
  const menuWidth = Math.min(
    Math.max(width, 176),
    viewport.clientWidth - 2 * gap,
  );
  Object.assign(list.style, {
    width: `${menuWidth}px`,
    maxHeight: `${Math.min(240, Math.max(0, openAbove ? above : below))}px`,
    left: `${Math.max(gap, Math.min(right - menuWidth, viewport.clientWidth - menuWidth - gap))}px`,
    top: openAbove ? "auto" : `${bottom + gap}px`,
    bottom: openAbove ? `${viewport.clientHeight - top + gap}px` : "auto",
  });
}

function TextProperty({
  label,
  value,
  onChange,
  type = "text",
  stacked = false,
  max,
  step,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: "text" | "password" | "number";
  stacked?: boolean;
  max?: number;
  step?: string;
}) {
  return (
    <label className={stacked ? propertyLabel : `${propertyLabel} ${propertyPair}`}>
      {label}
      <input
        className={`${propertyFieldControl} border-transparent bg-[#f3f3f3] hover:bg-[#ededed] focus:bg-white`}
        type={type}
        value={value}
        min={type === "number" ? 0 : undefined}
        max={max}
        step={step}
        maxLength={100}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
}

function Toggle({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <label className={`${propertyRow} min-h-9 cursor-pointer text-home-muted`}>
      {label}
      <span className="relative shrink-0">
        <input
          className="peer absolute inset-0 z-10 m-0 size-full cursor-pointer opacity-0"
          type="checkbox"
          role="switch"
          checked={checked}
          onChange={(event) => onChange(event.target.checked)}
        />
        <span className={switchTrack} aria-hidden="true" />
      </span>
    </label>
  );
}

function NumericProperty({
  label,
  value,
  min,
  max,
  unit = "px",
  inputRef,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  unit?: string;
  inputRef?: Ref<HTMLInputElement>;
  onChange: (value: number) => void;
}) {
  const [draft, setDraft] = useState<string | null>(null);

  function applyValue() {
    if (draft === null) return;
    const next = Number(draft);
    if (draft.trim() && Number.isFinite(next)) {
      onChange(Math.min(max, Math.max(min, Math.round(next))));
    }
    setDraft(null);
  }

  return (
    <label className={`${propertyLabel} ${propertyPair}`}>
      {label}
      <span className="relative">
        <input
          ref={inputRef}
          className={`${propertyFieldControl} appearance-[textfield] border-transparent bg-[#f3f3f3] tabular-nums hover:bg-[#ededed] focus:bg-white [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none ${unit ? "pe-8" : ""}`}
          type="number"
          inputMode="numeric"
          min={min}
          max={max}
          value={draft ?? value}
          onChange={(event) => setDraft(event.target.value)}
          onBlur={applyValue}
          onKeyDown={(event) => {
            if (event.key === "Enter") applyValue();
            if (event.key === "Escape") setDraft(null);
          }}
        />
        {unit && <span aria-hidden="true" className="pointer-events-none absolute inset-e-2.5 inset-y-0 flex items-center">{unit}</span>}
      </span>
    </label>
  );
}

const icons: Readonly<Record<string, string>> = {
  Plus: "+",
  Check: "✓",
  Arrow: "→",
  Star: "★",
};
const iconOnlyOptions = ["Search", ...Object.keys(icons)];

function ToggleChoice({
  toggleLabel,
  choiceLabel,
  checked,
  value,
  options,
  onToggle,
  onChange,
}: {
  toggleLabel: string;
  choiceLabel: string;
  checked: boolean;
  value: string;
  options: readonly string[];
  onToggle: (value: boolean) => void;
  onChange: (value: string) => void;
}) {
  return (
    <div>
      <Toggle label={toggleLabel} checked={checked} onChange={onToggle} />
      <div
        data-expanded={checked}
        inert={!checked}
        aria-hidden={!checked}
        className="grid grid-rows-[0fr] opacity-0 data-[expanded=true]:grid-rows-[1fr] data-[expanded=true]:opacity-100 motion-safe:transition-[grid-template-rows,opacity] motion-safe:duration-[220ms] motion-safe:ease-(--motion-ease)"
      >
        <div className="-mx-1 min-h-0 overflow-hidden px-1">
          <div className="pt-2.5 pb-1">
            <Choice
              label={choiceLabel}
              value={value}
              options={options}
              onChange={onChange}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

const buttonDefaults = {
  variant: "Primary",
  size: "Medium",
  state: "Default",
  label: "Button",
  leading: false,
  trailing: true,
  leadingIcon: "Plus",
  trailingIcon: "Arrow",
  fullWidth: false,
  iconOnly: false,
  icon: "Search",
};

export function ButtonPlayground() {
  const { properties, change, reset } = useProperties(buttonDefaults);
  const [presses, setPresses] = useState(0);
  const {
    variant,
    size,
    state,
    label,
    leading,
    trailing,
    leadingIcon,
    trailingIcon,
    fullWidth,
    iconOnly,
    icon,
  } = properties;
  const loading = state === "Loading";
  const hasLabel = !iconOnly && label.trim().length > 0;
  const accessibleLabel = iconOnly ? (loading ? "Loading" : icon) : "Demo button";

  return (
    <Playground
      name="Button"
      previewChange={JSON.stringify(properties)}
      previewStatus={presses > 0 ? `Press count ${presses}` : ""}
      onReset={() => {
        reset();
        setPresses(0);
      }}
      preview={
        <div className="grid w-80 grid-cols-[minmax(0,1fr)] justify-items-center gap-2">
          <button
            type="button"
            className={lessonButton}
            data-variant={variant}
            data-size={size}
            data-state={state}
            data-full-width={fullWidth}
            data-icon-only={iconOnly}
            disabled={state === "Disabled" || loading}
            aria-busy={loading}
            aria-label={hasLabel ? undefined : accessibleLabel}
            onClick={() => setPresses((count) => count + 1)}
          >
            {loading ? (
              <span
                className="size-[1em] shrink-0 rounded-full border-2 border-current border-e-transparent motion-safe:animate-spin motion-safe:[animation-duration:750ms]"
                aria-hidden="true"
              />
            ) : iconOnly ? (
              icon === "Search" ? (
                <span
                  className="relative block size-[1em] shrink-0 before:absolute before:start-0 before:top-0 before:size-[0.72em] before:rounded-full before:border-2 before:border-current after:absolute after:start-[0.58em] after:top-[0.58em] after:h-0.5 after:w-[0.42em] after:origin-left after:rotate-45 after:rounded-full after:bg-current"
                  aria-hidden="true"
                />
              ) : (
                <span aria-hidden="true">{icons[icon]}</span>
              )
            ) : leading && <span aria-hidden="true">{icons[leadingIcon]}</span>}
            {hasLabel && <span className="min-w-0">{label}</span>}
            {!iconOnly && trailing && <span aria-hidden="true">{icons[trailingIcon]}</span>}
          </button>
        </div>
      }
    >
      <Choice
        label="Type"
        value={variant}
        options={["Primary", "Secondary", "Outline", "Ghost", "Danger"]}
        onChange={(value) => change("variant", value)}
      />
      <Choice
        label="Size"
        value={size}
        options={["Small", "Medium", "Large"]}
        onChange={(value) => change("size", value)}
      />
      <Choice
        label="State"
        value={state}
        options={[
          "Default",
          "Hover",
          "Pressed",
          "Focus",
          "Disabled",
          "Loading",
        ]}
        onChange={(value) => change("state", value)}
      />
      {!iconOnly && (
        <TextProperty
          label="Text"
          value={label}
          onChange={(value) => change("label", value)}
        />
      )}
      <Toggle
        label="Fill container"
        checked={fullWidth}
        onChange={(value) => change("fullWidth", value)}
      />
      <Toggle
        label="Icon-only"
        checked={iconOnly}
        onChange={(value) => change("iconOnly", value)}
      />
      {iconOnly ? (
        <Choice
          label="Icon"
          value={icon}
          options={iconOnlyOptions}
          onChange={(value) => change("icon", value)}
        />
      ) : (
        <>
          <ToggleChoice
            toggleLabel="Prefix"
            choiceLabel="Prefix Icon"
            checked={leading}
            value={leadingIcon}
            options={Object.keys(icons)}
            onToggle={(value) => change("leading", value)}
            onChange={(value) => change("leadingIcon", value)}
          />
          <ToggleChoice
            toggleLabel="Suffix"
            choiceLabel="Suffix Icon"
            checked={trailing}
            value={trailingIcon}
            options={Object.keys(icons)}
            onToggle={(value) => change("trailing", value)}
            onChange={(value) => change("trailingIcon", value)}
          />
        </>
      )}
    </Playground>
  );
}

const fieldIconPaths = {
  User: "M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2 M14 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z",
  Lock: "M5 10h14v11H5z M8 10V7a4 4 0 0 1 8 0v3 M12 14v3",
  Email: "M3 5h18v14H3z M3 6l9 7 9-7",
  Search: "M16 10a6 6 0 1 1-12 0 6 6 0 0 1 12 0Z M14.5 14.5 21 21",
  Phone: "M7 3H4a1 1 0 0 0-1 1c0 9.4 7.6 17 17 17a1 1 0 0 0 1-1v-3l-5-2-2 2a13 13 0 0 1-7-7l2-2Z",
  Calendar: "M4 5h16v16H4z M4 10h16 M8 3v4 M16 3v4 M8 14h2 M14 14h2",
  Clear: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z M9 9l6 6 M15 9l-6 6",
  Eye: "M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6Z M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z",
  EyeOff: "M3 3l18 18 M10 6.2A12 12 0 0 1 12 6c6.5 0 10 6 10 6a14 14 0 0 1-3 3.4 M6.2 7.8A15 15 0 0 0 2 12s3.5 6 10 6c1.4 0 2.7-.3 3.8-.7 M9 12a3 3 0 0 0 3 3",
  Error: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z M12 7v5 M12 16h.01",
  Success: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z M8 12l3 3 5-6",
  Warning: "M12 3 2 21h20L12 3Z M12 9v5 M12 17h.01",
};
type FieldIconName = keyof typeof fieldIconPaths | "US Flag";
const fieldIconOptions = ["User", "Lock", "Email", "Search", "Phone", "Calendar"];
const prefixIconOptions = ["By Input Type", ...fieldIconOptions, "US Flag"];

function FieldIcon({ name }: { name: FieldIconName }) {
  if (name === "US Flag") {
    return (
      <span
        aria-hidden="true"
        className="-ms-(--input-padding) flex shrink-0 items-center gap-1.5 self-stretch rounded-s-[inherit] bg-[color-mix(in_srgb,var(--input-ink)_4%,transparent)] ps-(--input-padding) pe-2"
      >
        <span className="relative block h-[0.95em] w-[1.3em] overflow-hidden rounded-[1px] bg-[repeating-linear-gradient(to_bottom,#cc263a_0_7.69%,white_7.69%_15.38%)]">
          <span className="absolute start-0 top-0 h-[54%] w-[48%] bg-[#21428c] bg-[radial-gradient(circle,#ffffffb3_0.4px,transparent_0.65px)] bg-size-[2px_2px]" />
        </span>
        <span className="size-[0.35em] -translate-y-px rotate-45 border-e border-be" />
      </span>
    );
  }

  return (
    <svg
      aria-hidden="true"
      className="block size-[1.125em] shrink-0"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={fieldIconPaths[name]} />
    </svg>
  );
}

const fieldPresets: Readonly<
  Record<
    string,
    {
      type: string;
      icon: FieldIconName;
      label: string;
      placeholder: string;
      helper: string;
      error: string;
      example: string;
    }
  >
> = {
  Text: {
    type: "text",
    icon: "User",
    label: "Label",
    placeholder: "Enter your text",
    helper: "Helper text goes here",
    error: "Error message here",
    example: "Input text",
  },
  Password: {
    type: "password",
    icon: "Lock",
    label: "Password",
    placeholder: "Password",
    helper: "Use at least 8 characters.",
    error: "Password must be at least 8 characters.",
    example: "password",
  },
  Email: {
    type: "email",
    icon: "Email",
    label: "Email",
    placeholder: "Enter email",
    helper: "We’ll never share your email.",
    error: "Enter a valid email address.",
    example: "example@email.com",
  },
  Search: {
    type: "search",
    icon: "Search",
    label: "Search",
    placeholder: "Search anything...",
    helper: "Search by product name.",
    error: "Enter at least 2 characters.",
    example: "Product Card",
  },
  Phone: {
    type: "tel",
    icon: "US Flag",
    label: "Phone",
    placeholder: "02 123 4567",
    helper: "Example: 02 123 4567",
    error: "Enter a valid phone number.",
    example: "02 123 4567",
  },
};

const inputStyles = ["Filled", "Outline", "Underline"];
const inputSizes = ["Small", "Medium", "Large"];
const inputStates = [
  "Default",
  "Focus",
  "Filled",
  "Error",
  "Success",
  "Disabled",
  "Skeleton Loading",
  "Empty",
  "Warning",
];

const inputPreview = [
  "grid w-(--input-width) grid-cols-[minmax(0,1fr)] gap-1.5",
  "[@media(width>44rem)]:self-start",
  "[--input-width:20rem] [--input-height:2.5rem] [--input-padding:0.625rem]",
  "data-[size=Small]:[--input-width:16rem] data-[size=Small]:[--input-height:2rem] data-[size=Small]:[--input-padding:0.5rem] data-[size=Small]:text-[0.8125rem]",
  "data-[size=Large]:[--input-width:24rem] data-[size=Large]:[--input-height:3rem] data-[size=Large]:[--input-padding:0.75rem] data-[size=Large]:text-[1rem]",
  "data-[full-width=true]:w-full",
  "[--input-ink:#202350] [--input-muted:#646884] [--input-blue:#104cfe] [--input-error:#f92a39]",
  "[--input-success:#1ea97e] [--input-warning:#ed9b36] [--input-disabled:#ebebef]",
  "text-(color:--input-ink) [--playground-focus:var(--input-blue)]",
].join(" ");

const inputShell = [
  "flex min-h-(--input-height) min-w-0 items-center gap-1.5 rounded-md border px-(--input-padding)",
  "[--input-background:white] [--input-line:#caccd5]",
  "data-[style=Filled]:[--input-background:#f7f7fa] data-[style=Filled]:[--input-line:#e2e3eb]",
  "data-[style=Underline]:rounded-none data-[style=Underline]:border-x-0 data-[style=Underline]:border-t-0 data-[style=Underline]:[--input-background:transparent] data-[style=Underline]:[--input-line:#afb1c0]",
  "data-[state=Focus]:[--input-state-line:var(--input-blue)]",
  "data-[state=Filled]:[--input-state-background:#f1f0fa] data-[state=Filled]:[--input-state-line:#b7b9ca]",
  "data-[state=Error]:[--input-state-line:var(--input-error)]",
  "data-[state=Success]:[--input-state-line:var(--input-success)]",
  "data-[state=Warning]:[--input-state-line:var(--input-warning)] data-[state=Warning]:[--input-state-background:#fff4ec] data-[state=Warning]:text-[#99520d]",
  "data-[state=Disabled]:cursor-not-allowed data-[state=Disabled]:[--input-state-line:#d8d9e1] data-[state=Disabled]:[--input-state-background:var(--input-disabled)]",
  "[&[data-style=Underline][data-state=Disabled]]:[--input-state-background:transparent]",
  "border-[var(--input-state-line,var(--input-line))] bg-[var(--input-state-background,var(--input-background))]",
  "focus-within:border-[var(--input-state-line,var(--input-blue))] focus-within:ring-2 focus-within:ring-[#104cfe45]",
  "motion-safe:transition-[min-height,border-color,background-color,box-shadow]",
  previewTransition,
].join(" ");

const fieldAction = "grid size-6 shrink-0 cursor-pointer place-items-center rounded-sm border-0 bg-transparent p-0 text-inherit [font-size:inherit] enabled:hover:bg-[#104cfe12] disabled:cursor-not-allowed disabled:text-(color:--input-muted)";
const skeletonBar = "rounded-sm bg-[#e5e5ea] motion-safe:animate-pulse";

const inputDefaults = {
  variant: "Email",
  style: "Outline",
  size: "Medium",
  state: "Default",
  showLabel: true,
  showHelper: true,
  showError: true,
  showPrefix: true,
  showSuffix: false,
  prefixIcon: "By Input Type",
  suffixIcon: "Calendar",
  showClear: false,
  showPasswordToggle: true,
  required: false,
  fullWidth: false,
  placeholder: null as string | null,
  value: null as string | null,
};

export function InputPlayground() {
  const { properties, change, reset } = useProperties(inputDefaults);
  const [passwordVisible, setPasswordVisible] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const fieldId = useId();
  const {
    variant, style, size, state, showLabel, showHelper, showError, showPrefix,
    showSuffix, prefixIcon, suffixIcon, showClear, showPasswordToggle, required,
    fullWidth, placeholder, value,
  } = properties;
  const field = fieldPresets[variant];
  const password = field.type === "password";
  const revealPassword = password && showPasswordToggle && passwordVisible;
  const disabled = state === "Disabled";
  const invalid = state === "Error";
  const warning = state === "Warning";
  const empty = state === "Empty";
  const filled = state === "Filled" || state === "Success";
  const sampleValue = warning ? "Out of stock" : filled ? field.example : "";
  const previewValue = value ?? sampleValue;
  const previewPlaceholder =
    placeholder ?? (empty ? "Enter text..." : field.placeholder);
  const label = warning ? "Product code" : field.label;
  const message = invalid
    ? showError && field.error
    : showHelper && !warning && !empty && field.helper;
  const messageId = `${fieldId}-message`;
  const statusIcon =
    invalid ? "Error" : warning ? "Warning" : state === "Success" ? "Success" : undefined;
  const leadingIcon =
    prefixIcon === "By Input Type" ? field.icon : (prefixIcon as FieldIconName);

  return (
    <Playground
      name="Input Field"
      previewChange={JSON.stringify([
        variant, style, size, state, showLabel, showHelper, showError, showPrefix,
        showSuffix, prefixIcon, suffixIcon, showClear, showPasswordToggle, required, fullWidth,
      ])}
      onReset={() => {
        reset();
        setPasswordVisible(false);
      }}
      preview={
        <div className={inputPreview} data-size={size} data-full-width={fullWidth}>
          {state === "Skeleton Loading" ? (
            <div role="status" className="grid gap-1.5">
              <span className="sr-only">Loading input</span>
              <div aria-hidden="true" className={`h-3 w-1/4 ${skeletonBar}`} />
              <div aria-hidden="true" className={`h-(--input-height) w-full ${skeletonBar}`} />
              <div aria-hidden="true" className={`h-3 w-2/3 ${skeletonBar}`} />
            </div>
          ) : (
            <>
              {showLabel && (
                <label className="font-semibold" htmlFor={fieldId}>
                  {label}
                  {required && (
                    <span aria-hidden="true" className="text-[#bd2234]"> *</span>
                  )}
                </label>
              )}
              <div className={inputShell} data-style={style} data-state={state}>
                {showPrefix && <FieldIcon name={leadingIcon} />}
                <input
                  ref={inputRef}
                  className="min-w-0 flex-1 border-0 bg-transparent px-0 py-1.5 leading-snug text-inherit [font-size:inherit] placeholder:text-(color:--input-muted) disabled:cursor-not-allowed disabled:text-(color:--input-muted) [&::-webkit-search-cancel-button]:hidden [&::-ms-reveal]:hidden [--playground-focus:transparent] forced-colors:[--playground-focus:Highlight]"
                  id={fieldId}
                  type={revealPassword ? "text" : field.type}
                  value={previewValue}
                  placeholder={previewPlaceholder}
                  disabled={disabled}
                  required={required}
                  aria-label={showLabel ? undefined : label}
                  aria-invalid={invalid}
                  aria-describedby={message ? messageId : undefined}
                  onChange={(event) => change("value", event.target.value)}
                />
                {showSuffix && <FieldIcon name={suffixIcon as FieldIconName} />}
                {showClear && previewValue !== "" && (
                  <button
                    type="button"
                    className={fieldAction}
                    aria-label="Clear input"
                    disabled={disabled}
                    onClick={() => {
                      inputRef.current?.focus();
                      change("value", "");
                    }}
                  >
                    <FieldIcon name="Clear" />
                  </button>
                )}
                {password && showPasswordToggle && (
                  <button
                    type="button"
                    className={fieldAction}
                    aria-label={revealPassword ? "Hide password" : "Show password"}
                    disabled={disabled}
                    onClick={() => setPasswordVisible((visible) => !visible)}
                  >
                    <FieldIcon name={revealPassword ? "EyeOff" : "Eye"} />
                  </button>
                )}
                {statusIcon && (
                  <span
                    role="img"
                    aria-label={statusIcon}
                    className={`shrink-0 ${invalid ? "text-[#bd2234]" : warning ? "text-[#99520d]" : "text-[#067654]"}`}
                  >
                    <FieldIcon name={statusIcon} />
                  </span>
                )}
              </div>
              {message && (
                <span
                  id={messageId}
                  className={invalid ? "text-[#bd2234]" : "text-(color:--input-blue)"}
                >
                  {message}
                </span>
              )}
            </>
          )}
        </div>
      }
    >
      <Choice
        label="Input Type"
        value={variant}
        options={Object.keys(fieldPresets)}
        onChange={(next) => {
          change("variant", next);
          change("value", null);
          change("placeholder", null);
          setPasswordVisible(false);
        }}
      />
      <Choice
        label="Type Style"
        value={style}
        options={inputStyles}
        onChange={(next) => change("style", next)}
      />
      <Choice
        label="Size"
        value={size}
        options={inputSizes}
        onChange={(next) => change("size", next)}
      />
      <Choice
        label="State"
        value={state}
        options={inputStates}
        onChange={(next) => {
          change("state", next);
          if (next === "Empty" || next === "Warning") change("value", null);
          if (next === "Disabled" || next === "Skeleton Loading") setPasswordVisible(false);
        }}
      />
      <TextProperty
        label="Placeholder"
        value={previewPlaceholder}
        onChange={(next) => change("placeholder", next)}
      />
      <TextProperty
        label="Value"
        value={previewValue}
        type={password && !revealPassword ? "password" : "text"}
        onChange={(next) => change("value", next)}
      />
      <Toggle label="Show Label" checked={showLabel} onChange={(next) => change("showLabel", next)} />
      <Toggle label="Show Helper Text" checked={showHelper} onChange={(next) => change("showHelper", next)} />
      <Toggle label="Show Error Text" checked={showError} onChange={(next) => change("showError", next)} />
      <Toggle label="Required" checked={required} onChange={(next) => change("required", next)} />
      <Toggle label="Fill container" checked={fullWidth} onChange={(next) => change("fullWidth", next)} />
      <ToggleChoice
        toggleLabel="Show Prefix Icon"
        choiceLabel="Prefix Icon"
        checked={showPrefix}
        value={prefixIcon}
        options={prefixIconOptions}
        onToggle={(next) => change("showPrefix", next)}
        onChange={(next) => change("prefixIcon", next)}
      />
      <ToggleChoice
        toggleLabel="Show Suffix Icon"
        choiceLabel="Suffix Icon"
        checked={showSuffix}
        value={suffixIcon}
        options={fieldIconOptions}
        onToggle={(next) => change("showSuffix", next)}
        onChange={(next) => change("suffixIcon", next)}
      />
      <Toggle label="Clear Button" checked={showClear} onChange={(next) => change("showClear", next)} />
      {password && (
        <Toggle
          label="Password Toggle"
          checked={showPasswordToggle}
          onChange={(next) => {
            change("showPasswordToggle", next);
            setPasswordVisible(false);
          }}
        />
      )}
    </Playground>
  );
}

const productPalette = [
  "[--demo-primary:#5e43e7] [--demo-disabled:#d8d8dc] [--demo-disabled-border:#d8d8dc] [--demo-disabled-ink:#444452]",
  "[--playground-focus:var(--demo-primary)]",
].join(" ");

const badgeColors: Readonly<Record<string, string>> = {
  NEW: "bg-[#138054]",
  SALE: "bg-[#c62948]",
  HOT: "bg-[#c34614]",
  LIMITED: "bg-[#6334d2]",
  "BEST SELLER": "bg-[#8239e1]",
};

const productDefaults = {
  layout: "Normal",
  state: "Default",
  theme: "Light",
  stock: "In Stock",
  preview: "Product",
  imageRatio: "Auto",
  title: "CODESMASH Helmet",
  price: "790",
  oldPrice: "990",
  discount: "20",
  rating: "4.8",
  reviewCount: "128",
  badge: "NEW",
  showImage: true,
  showBadge: true,
  showDiscount: false,
  showFavorite: true,
  showRating: true,
  showReviewCount: true,
  showStock: true,
  showShipping: false,
  showCart: true,
};

type ProductProperties = typeof productDefaults;

const productNumberFields = [
  { key: "price", label: "Price (฿)", step: "0.01" },
  { key: "oldPrice", label: "Old Price (฿)", step: "0.01" },
  { key: "discount", label: "Discount %", max: 100, step: "0.1" },
  { key: "rating", label: "Rating", max: 5, step: "0.1" },
  { key: "reviewCount", label: "Review Count", step: "1" },
] as const satisfies readonly {
  key: keyof ProductProperties;
  label: string;
  max?: number;
  step: string;
}[];

const productVisibility = [
  { key: "showDiscount", label: "Show Discount" },
  { key: "showFavorite", label: "Show Favorite Button" },
  { key: "showRating", label: "Show Rating" },
  { key: "showReviewCount", label: "Show Review Count" },
  { key: "showStock", label: "Show Stock Status" },
  { key: "showShipping", label: "Show Free Shipping" },
  { key: "showCart", label: "Show Add to Cart Button" },
] as const;

const helmetSrc = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/case-studies/codesmash/company-helmet-3d.webp`;
const productNumberFormat = new Intl.NumberFormat("en-TH", {
  maximumFractionDigits: 2,
});

function formatProductNumber(value: string, max = Infinity) {
  if (value === "" || !Number.isFinite(Number(value))) return "";
  return productNumberFormat.format(Math.min(max, Math.max(0, Number(value))));
}

const productIconPaths = {
  cart: "M2 3h2l2.4 10h10.7l2-7H5m2 11h.01m9 0h.01",
  box: "M2 7l8-4 8 4v9l-8 4-8-4V7Zm0 0 8 4 8-4m-8 4v9M6 5l8 4",
  truck: "M1 4h11v10H1zm11 4h4l3 3v3h-7m-7 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm10 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z",
  heart: "M10 18.5 3.3 12.1C-1 8 4.1 1.9 8.7 5.9L10 7l1.3-1.1C15.9 1.9 21 8 16.7 12.1Z",
};

function ProductIcon({ name, filled = false }: { name: keyof typeof productIconPaths; filled?: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 22" className="size-4 shrink-0" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d={productIconPaths[name]} />
    </svg>
  );
}

function ProductBadge({ badge }: { badge: string }) {
  return (
    <span className={`me-auto min-w-0 rounded px-1.5 py-0.5 text-[0.625rem] leading-tight font-bold wrap-anywhere text-white ${badgeColors[badge]}`}>
      {badge}
    </span>
  );
}

function ProductRating({ rating, reviewCount }: { rating: string; reviewCount: string }) {
  if (!rating && !reviewCount) return null;

  return (
    <div className="flex flex-wrap items-baseline gap-x-1 text-xs tabular-nums">
      {rating && (
        <span aria-label={`Rating ${rating} out of 5 stars`}>
          <span className="me-0.5 text-[#fdac21]" aria-hidden="true">★</span>
          {rating}
        </span>
      )}
      {reviewCount && (
        <span aria-label={`${reviewCount} reviews`} className="opacity-80">
          {rating ? `(${reviewCount})` : `${reviewCount} reviews`}
        </span>
      )}
    </div>
  );
}

const productSurface = [
  "group/product grid overflow-hidden rounded-xl border border-[#dbd9f2] bg-(--product-surface) text-[#151840] [--product-surface:#fefefe] [--product-image-bg:#f3f3f3]",
  "data-[theme=Dark]:border-[#3c3c46] data-[theme=Dark]:text-white data-[theme=Dark]:[--product-surface:#212125] data-[theme=Dark]:[--product-image-bg:#19191d]",
].join(" ");

function ProductPlaceholder({
  theme,
  preview,
  notified,
  onAction,
}: {
  theme: string;
  preview: string;
  notified: boolean;
  onAction: () => void;
}) {
  if (preview === "Skeleton Loading") {
    return (
      <div className={`${productSurface} w-60 gap-3 p-3`} data-theme={theme} role="status">
        <span className="sr-only">Loading product</span>
        <div className="grid gap-3 group-data-[theme=Dark]/product:[--skeleton-color:#46444d]" aria-hidden="true">
          <div className={`aspect-video ${skeletonBar} bg-(--skeleton-color,#d9dde2)!`} />
          <div className={`h-3 w-4/5 ${skeletonBar} bg-(--skeleton-color,#d9dde2)!`} />
          <div className={`h-3 w-2/5 ${skeletonBar} bg-(--skeleton-color,#d9dde2)!`} />
          <div className={`h-8 ${skeletonBar} bg-(--skeleton-color,#d9dde2)!`} />
        </div>
      </div>
    );
  }

  const empty = preview === "Empty Product";

  return (
    <div className={`${productSurface} w-60 justify-items-center gap-2 p-5 text-center`} data-theme={theme}>
      <span aria-hidden="true" className="grid size-12 place-items-center rounded-full bg-[#f0f3fa] text-[#63749a] group-data-[theme=Dark]/product:bg-white/10 group-data-[theme=Dark]/product:text-[#adb9d1] [&>svg]:size-7">
        <ProductIcon name="box" />
      </span>
      <strong>{empty ? "No products found" : "Out of Stock"}</strong>
      {!empty && <p className="text-xs opacity-80">This product is temporarily unavailable.</p>}
      <button
        type="button"
        className={demoButton}
        data-size="Small"
        data-state={notified && !empty ? "Disabled" : "Default"}
        disabled={notified && !empty}
        onClick={onAction}
      >
        {empty ? "Browse All Products" : "Notify Me"}
      </button>
      {!empty && <span role="status" className={feedback}>{notified && "Notification requested (demo)."}</span>}
    </div>
  );
}

function ProductCard({
  product,
  favorite,
  quantity,
  onFavorite,
  onAdd,
}: {
  product: ProductProperties;
  favorite: boolean;
  quantity: number;
  onFavorite: () => void;
  onAdd: () => void;
}) {
  const {
    layout, state, theme, stock, imageRatio, title, badge, showImage, showBadge,
    showDiscount, showFavorite, showRating, showReviewCount, showStock, showShipping, showCart,
  } = product;
  const soldOut = stock === "Out of Stock";
  const disabled = state === "Disabled";
  const compact = layout === "Compact";
  const horizontal = layout === "Horizontal";
  const sideLayout = compact || horizontal;
  const portrait = imageRatio === "Portrait (4:5)" || (imageRatio === "Auto" && horizontal);
  const showPhotoFavorite = showFavorite && !sideLayout;
  const hasMedia = showImage || showBadge || showPhotoFavorite;
  const price = formatProductNumber(product.price);
  const oldPrice = showDiscount ? formatProductNumber(product.oldPrice) : "";
  const discount = showDiscount ? formatProductNumber(product.discount, 100) : "";
  const rating = showRating ? formatProductNumber(product.rating, 5) : "";
  const reviewCount = showReviewCount ? formatProductNumber(product.reviewCount) : "";
  const photoDiscount = compact && showImage && discount;
  const discountLabel = discount && (
    <span className="rounded bg-[#d62d65] px-1.5 py-0.5 text-[0.625rem] leading-tight font-bold text-white">−{discount}%</span>
  );
  const favoriteButton = showFavorite && (
    <button
      type="button"
      aria-label="Favorite product"
      aria-pressed={favorite}
      disabled={disabled}
      className="grid size-8 shrink-0 cursor-pointer place-items-center rounded-lg border-0 bg-transparent p-0 text-inherit aria-pressed:text-[#e72e5b] group-data-[state=Selected]/product:aria-pressed:text-[#704dff] disabled:cursor-not-allowed [&>svg]:size-5.5"
      onClick={onFavorite}
    >
      <ProductIcon name="heart" filled={favorite} />
    </button>
  );
  const productTitle = (
    <strong className="min-w-0 leading-snug wrap-anywhere whitespace-pre-wrap group-data-[layout=Featured]/product:text-base">{title}</strong>
  );
  const productRating = <ProductRating rating={rating} reviewCount={reviewCount} />;
  const productPrice = (price || oldPrice || (discount && !photoDiscount)) && (
    <div className="flex min-w-0 flex-wrap items-baseline gap-x-2 gap-y-1 tabular-nums">
      {price && <strong>฿{price}</strong>}
      {oldPrice && <del aria-label={`Old price ฿${oldPrice}`} className="text-xs opacity-75">฿{oldPrice}</del>}
      {!photoDiscount && discountLabel}
    </div>
  );
  const cartButton = showCart && (
    <button
      type="button"
      className={`${demoButton} ${compact && !soldOut ? "min-w-8 shrink-0 [--button-icon-padding:0px]" : ""}`}
      data-size="Small"
      data-full-width={!sideLayout}
      data-state={soldOut || disabled ? "Disabled" : "Default"}
      disabled={soldOut || disabled}
      aria-label={compact && !soldOut ? "Add to Cart" : undefined}
      onClick={onAdd}
    >
      {!horizontal && <ProductIcon name="cart" />}
      {soldOut ? "Out of Stock" : !compact && "Add to Cart"}
    </button>
  );

  return (
    <div className="w-full max-w-xl @container">
      <article
        data-layout={layout}
        data-state={state}
        data-theme={theme}
        data-side-media={showImage}
        data-sold-out={soldOut}
        className={[
          productSurface,
          "mx-auto w-60 max-w-full data-[layout=Compact]:w-80 data-[layout=Horizontal]:w-88 data-[layout=Featured]:w-full",
          "data-[layout=Compact]:text-xs data-[layout=Compact]:p-2 @min-[14rem]:data-[layout=Compact]:data-[side-media=true]:grid-cols-[minmax(0,10fr)_minmax(0,11fr)]",
          "data-[layout=Horizontal]:p-2.5 @min-[15rem]:data-[layout=Horizontal]:data-[side-media=true]:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]",
          "@min-[24rem]:data-[layout=Featured]:data-[side-media=true]:grid-cols-[minmax(0,6fr)_minmax(0,5fr)]",
          "data-[state=Selected]:ring-2 data-[state=Selected]:ring-(--demo-primary) data-[state=Hover]:shadow-md data-[state=Default]:hover:shadow-md data-[state=Disabled]:opacity-70",
          "motion-safe:transition-[background-color,border-color,box-shadow,color] motion-safe:duration-200",
        ].join(" ")}
      >
        {hasMedia && (
          <div className={`relative grid min-w-0 place-items-center ${sideLayout && showImage ? "self-center overflow-hidden rounded-lg" : ""}`}>
            {showImage && (
              <Image
                className={`block h-auto w-full bg-(--product-image-bg) object-contain group-data-[state=Disabled]/product:grayscale group-data-[sold-out=true]/product:grayscale ${portrait ? "aspect-4/5" : "aspect-video"}`}
                src={helmetSrc}
                alt=""
                width={240}
                height={240}
                unoptimized
              />
            )}
            {(showBadge || showPhotoFavorite || photoDiscount) && (
              <div className={`flex w-full items-start gap-1 ${sideLayout ? "flex-wrap p-1.5" : "justify-end p-2"} ${showImage ? "absolute inset-x-0 top-0" : ""} ${showImage && showPhotoFavorite ? "pe-10.5" : ""}`}>
                {photoDiscount && discountLabel}
                {showBadge && <ProductBadge badge={badge} />}
                {showPhotoFavorite && (
                  <div
                    className={`grid shrink-0 place-items-center bg-(--product-surface) ${showImage ? "absolute inset-e-0 top-0 size-9.5 rounded-es-2xl" : ""}`}
                  >
                    {favoriteButton}
                  </div>
                )}
              </div>
            )}
          </div>
        )}
        <div className={`min-w-0 ${sideLayout ? "flex flex-col gap-1.5 p-1 ps-2" : "grid content-center gap-2 p-3 group-data-[layout=Featured]/product:p-4"}`}>
          {horizontal ? (
            <div className="flex items-start justify-between gap-1">
              <div className="grid min-w-0 gap-1.5">
                {productTitle}
                {productRating}
              </div>
              {favoriteButton}
            </div>
          ) : compact ? (
            <div className={`relative grid gap-1.5 ${showFavorite ? "min-h-8 pe-8" : ""}`}>
              {productRating}
              {productTitle}
              {showFavorite && <div className="absolute inset-e-0 top-0">{favoriteButton}</div>}
            </div>
          ) : (
            <>
              {productRating}
              {productTitle}
              {productPrice}
            </>
          )}
          {(showStock || showShipping) && (
            <div className="flex flex-wrap gap-x-2 gap-y-1 text-[0.6875rem]">
              {showShipping && <span className="inline-flex items-center gap-1 [&>svg]:text-[#9e6317] group-data-[theme=Dark]/product:[&>svg]:text-[#fdac21]"><ProductIcon name="truck" />Free Shipping</span>}
              {showStock && (
                <span className={soldOut ? "font-semibold opacity-80" : "font-semibold text-[#16754e] group-data-[theme=Dark]/product:text-[#70e1ab]"}>
                  {soldOut ? "Out of Stock" : "✓ In Stock"}
                </span>
              )}
            </div>
          )}
          {sideLayout && (productPrice || showCart) && (
            <div className="mt-auto flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
              {productPrice}
              {cartButton}
            </div>
          )}
          {!sideLayout && cartButton}
          <span role="status" className={feedback}>{showCart && quantity > 0 && `Cart quantity ${quantity}`}</span>
        </div>
      </article>
    </div>
  );
}

export function ProductPlayground() {
  const { properties, change, reset } = useProperties(productDefaults);
  const [quantity, setQuantity] = useState(0);
  const [favorite, setFavorite] = useState<boolean | null>(null);
  const [notified, setNotified] = useState(false);
  const isFavorite = favorite ?? properties.state === "Selected";

  return (
    <Playground
      name="Product Card"
      className={productPalette}
      previewChange={JSON.stringify(properties)}
      onReset={() => {
        reset();
        setQuantity(0);
        setFavorite(null);
        setNotified(false);
      }}
      preview={
        properties.preview === "Product" ? (
          <ProductCard
            product={properties}
            favorite={isFavorite}
            quantity={quantity}
            onFavorite={() => setFavorite(!isFavorite)}
            onAdd={() => setQuantity((count) => count + 1)}
          />
        ) : (
          <ProductPlaceholder
            theme={properties.theme}
            preview={properties.preview}
            notified={notified}
            onAction={() => {
              if (properties.preview === "Empty Product") change("preview", "Product");
              else setNotified(true);
            }}
          />
        )
      }
    >
      <Choice label="Card Style" value={properties.layout} options={["Normal", "Compact", "Horizontal", "Featured"]} onChange={(value) => change("layout", value)} />
      <Choice
        label="State"
        value={properties.state}
        options={["Default", "Hover", "Selected", "Disabled"]}
        onChange={(value) => {
          change("state", value);
          setFavorite(null);
        }}
      />
      <Choice label="Theme" value={properties.theme} options={["Light", "Dark"]} onChange={(value) => change("theme", value)} />
      <Choice label="Stock Status" value={properties.stock} options={["In Stock", "Out of Stock"]} onChange={(value) => change("stock", value)} />
      <Choice label="Preview" value={properties.preview} options={["Product", "Skeleton Loading", "Empty Product", "Out of Stock"]} onChange={(value) => change("preview", value)} />
      <ProjectDisclosureItem title="Product data" className="border-bs border-home-line">
        <div className="grid gap-2.5">
          <TextProperty stacked label="Product Name" value={properties.title} onChange={(value) => change("title", value)} />
          {productNumberFields.map(({ key, label, step, ...limits }) => (
            <TextProperty key={key} label={label} type="number" step={step} {...limits} value={properties[key]} onChange={(value) => change(key, value)} />
          ))}
        </div>
      </ProjectDisclosureItem>
      <ProjectDisclosureItem title="Card elements" initiallyOpen className="border-y border-home-line">
        <div className="grid gap-2.5">
          <ToggleChoice
            toggleLabel="Show Product Image"
            choiceLabel="Image Ratio"
            checked={properties.showImage}
            value={properties.imageRatio}
          options={["Auto", "Landscape (16:9)", "Portrait (4:5)"]}
            onToggle={(value) => change("showImage", value)}
            onChange={(value) => change("imageRatio", value)}
          />
          <ToggleChoice
            toggleLabel="Show Badge"
            choiceLabel="Badge"
            checked={properties.showBadge}
            value={properties.badge}
            options={Object.keys(badgeColors)}
            onToggle={(value) => change("showBadge", value)}
            onChange={(value) => change("badge", value)}
          />
          {productVisibility.map(({ key, label }) => (
            <Toggle key={key} label={label} checked={properties[key]} onChange={(value) => change(key, value)} />
          ))}
        </div>
      </ProjectDisclosureItem>
    </Playground>
  );
}

const layoutPresets = {
  "Navigation Bar": { title: "Brand", titleLabel: "Brand Name", width: 420, padding: 10, gap: 12 },
  "User Profile Card": { title: "Bas Makawat", titleLabel: "Profile Name", width: 308, padding: 16, gap: 16 },
  "Pricing Card": { title: "Pro Plan", titleLabel: "Plan Name", width: 180, padding: 16, gap: 7 },
  "Notification List": { title: "Alex", titleLabel: "Sender Name", width: 288, padding: 12, gap: 12 },
} as const;

const framePresets = [
  { label: "Mobile", width: 420 },
  { label: "Tablet", width: 768 },
  { label: "Desktop", width: 1200 },
];
const framePresetOptions = [...framePresets.map(({ label }) => label), "Custom"];

type LayoutTemplate = keyof typeof layoutPresets;

const initialLayout = layoutPresets["Navigation Bar"];
const layoutDefaults = {
  template: "Navigation Bar" as LayoutTemplate,
  title: initialLayout.title as string,
  width: initialLayout.width as number,
  padding: initialLayout.padding as number,
  gap: initialLayout.gap as number,
  sizing: "Fill Container",
  fixedWidth: 320,
  showMenu: true,
  role: "Senior Product Designer",
  location: "Bangkok, Thailand",
  showLocation: true,
  showMessage: true,
  avatar: "Bas",
  showTags: false,
  price: "29",
  currency: "USD",
  featureCount: 4,
  feature: "Unlimited Projects",
  comparePlans: false,
  message: "Commented on your post",
  timestamp: "2 min ago",
  showAvatar: true,
  showBadge: true,
  online: false,
  unread: true,
};

type LayoutProperties = typeof layoutDefaults;

const layoutSurface = "min-w-0 rounded-xl border border-[#e6e7ef] bg-white shadow-[0_2px_6px_#1718430b]";
const layoutAction = "grid place-items-center rounded-md px-3 py-1 text-center font-semibold";
const layoutPrimaryAction = `${layoutAction} bg-[#5837ec] text-white`;
const layoutTags = ["Product Design", "Prototyping", "Design Systems", "Accessibility"];
const navItems = ["Home", "Products", "Pricing", "About", "Contact"];
const planFeatures = [
  "Analytics", "Export", "AI Feature", "Custom domains", "Private projects",
  "Team permissions", "Activity history", "Shared templates", "Priority support",
];
const notificationSamples = [
  { name: "Jane", message: "Liked your photo", timestamp: "15 min ago", unread: true },
  { name: "Mike", message: "Started following you", timestamp: "1 hr ago", unread: false },
];

function LayoutAvatar({ name, size = 32 }: { name: string; size?: number }) {
  return (
    <Image
      alt=""
      className="shrink-0 rounded-full bg-[#edecf7] object-cover"
      src={`/lessons/figma/auto-layout-${name.toLowerCase()}.webp`}
      width={size}
      height={size}
      unoptimized
    />
  );
}

function LayoutNavigation({ properties }: { properties: LayoutProperties }) {
  const { title, showMenu, padding, gap, width } = properties;
  const [menuOpen, setMenuOpen] = useState(false);
  const menuId = useId();
  const mobile = width < 768;
  const links = width >= 1200 ? navItems : ["Home", "Pricing", "About"];

  return (
    <nav aria-label="Navigation example" className={layoutSurface} style={{ padding }}>
      <div className="flex flex-wrap items-center justify-between" style={{ gap }}>
        <strong className="flex min-w-0 items-center gap-2">
          <span aria-hidden="true" className="grid size-6 shrink-0 place-items-center rounded-lg bg-[#5837ec] text-base text-white">◈</span>
          <span>{title}</span>
        </strong>
        {!mobile && showMenu && (
          <ul className="m-0 flex min-w-0 list-none flex-wrap items-center p-0 text-[0.8125rem] font-semibold" style={{ gap }}>
            {links.map((item) => <li key={item}>{item}</li>)}
          </ul>
        )}
        {!mobile && <div className="flex min-w-0 flex-wrap items-center" style={{ gap }}>
          <label className="flex w-36 max-w-full items-center gap-2 rounded-md border border-[#dfe0eb] px-2 py-1">
            <svg aria-hidden="true" className="size-4 shrink-0 text-[#575b77]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="10.5" cy="10.5" r="5.5" />
              <path d="m15 15 5 5" strokeLinecap="round" />
            </svg>
            <input aria-label="Search navigation example" placeholder="Search…" type="search" className="w-full min-w-0 border-0 bg-transparent text-[0.8125rem]" />
          </label>
          <LayoutAvatar name="Alex" />
        </div>}
        {mobile && showMenu && (
          <button type="button" aria-label="Menu" aria-expanded={menuOpen} aria-controls={menuId} onClick={() => setMenuOpen(!menuOpen)} className={`${buttonMotion} grid size-9 shrink-0 cursor-pointer place-items-center rounded-md border-0 bg-transparent hover:bg-[#f1eeff]`}>
            <svg aria-hidden="true" className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d={menuOpen ? "m6 6 12 12M18 6 6 18" : "M4 6h16M4 12h16M4 18h16"} />
            </svg>
          </button>
        )}
      </div>
      {mobile && showMenu && (
        <div id={menuId} hidden={!menuOpen}>
          <ul className="m-0 flex list-none flex-wrap border-bs border-[#e6e7ef] p-0 pbs-2 text-[0.8125rem] font-semibold" style={{ gap, marginBlockStart: gap }}>
            {navItems.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
      )}
    </nav>
  );
}

function LayoutProfile({ properties }: { properties: LayoutProperties }) {
  const { title, role, location, showLocation, showMessage, avatar, showTags, padding, gap } = properties;
  return (
    <article className={`${layoutSurface} flex flex-col`} style={{ padding, gap }}>
      <div className="flex min-w-0 flex-col items-start @min-[260px]:flex-row" style={{ gap }}>
        {avatar !== "None" && <LayoutAvatar name={avatar} size={72} />}
        <div className="grid min-w-0 gap-1 text-[0.8125rem] leading-snug">
          <strong className="text-lg leading-snug">{title}</strong>
          <span className="text-[#444969]">{role}</span>
          {showLocation && (
            <span className="flex items-start gap-1 text-[#444969]">
              <svg aria-hidden="true" className="mt-px size-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" />
                <circle cx="12" cy="10" r="2.5" />
              </svg>
              {location}
            </span>
          )}
        </div>
      </div>
      {showTags && (
        <ul aria-label="Skills" className="m-0 flex list-none flex-wrap gap-1.5 p-0">
          {layoutTags.map((tag) => <li key={tag} className="max-w-full rounded-full bg-[#f1eeff] px-2 py-1 text-xs text-[#4829c6]">{tag}</li>)}
        </ul>
      )}
      <div className="flex flex-wrap" style={{ gap }}>
        <span className={`${layoutPrimaryAction} min-h-9 min-w-[min(100%,6rem)] flex-[1.1] text-xs`}>Follow</span>
        {showMessage && <span className={`${layoutAction} min-h-9 min-w-[min(100%,6rem)] flex-1 border border-[#d5ccff] bg-white text-xs text-[#4829c6]`}>Message</span>}
      </div>
    </article>
  );
}

function LayoutPlan({ title, price, features, padding, gap }: {
  title: string;
  price: string;
  features: string[];
  padding: number;
  gap: number;
}) {
  return (
    <article className={`${layoutSurface} flex flex-col`} style={{ padding, gap }}>
      <strong className="text-[0.8125rem] leading-snug text-[#4829c6]">{title}</strong>
      <span className="flex flex-wrap items-baseline gap-x-2">
        <strong className="min-w-0 text-[1.625rem] leading-none">{price}</strong>
        <small className="text-[0.6875rem] font-semibold">/ month</small>
      </span>
      <ul className="m-0 flex flex-1 list-none flex-col p-0" style={{ gap }}>
        {features.map((feature, index) => (
          <li key={index} className="flex min-w-0 items-start gap-1.5 text-[0.6875rem] leading-snug">
            <span className="mt-0.5 grid size-3 shrink-0 place-items-center rounded-full bg-[#e1f5eb] text-[0.625rem] font-bold leading-none text-[#168251]" aria-hidden="true">✓</span>
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      <span className={`${layoutPrimaryAction} min-h-7 text-[0.6875rem]`}>Get Started</span>
    </article>
  );
}

function LayoutPricing({ properties }: { properties: LayoutProperties }) {
  const { title, price, currency, feature, featureCount, comparePlans, padding, gap } = properties;
  const formatPrice = new Intl.NumberFormat(currency === "THB" ? "th-TH" : "en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: 2,
    minimumFractionDigits: 0,
  }).format;

  return (
    <div className={`grid auto-rows-fr ${comparePlans ? "grid-cols-[repeat(auto-fit,minmax(min(100%,11rem),1fr))]" : ""}`} style={{ gap }}>
      <LayoutPlan title={title} price={formatPrice(Number(price))} features={[feature, ...planFeatures.slice(0, featureCount - 1)]} padding={padding} gap={gap} />
      {comparePlans && <LayoutPlan title="Starter Plan" price={formatPrice(currency === "THB" ? 199 : 9)} features={["Unlimited Projects", "Analytics"]} padding={padding} gap={gap} />}
    </div>
  );
}

function LayoutNotifications({ properties }: { properties: LayoutProperties }) {
  const { title, message, timestamp, showAvatar, showBadge, online, unread, padding, gap } = properties;
  const notifications = [{ name: title, message, timestamp, unread }, ...notificationSamples];

  return (
    <ul aria-label="Notifications" className={`${layoutSurface} m-0 flex list-none flex-col`} style={{ padding, gap }}>
      {notifications.map((notification, index) => (
        <li
          key={index}
          className="flex min-w-0 items-start justify-between @max-[220px]:flex-wrap"
          style={{ gap }}
        >
          {showAvatar && <LayoutAvatar name={index === 0 ? "Alex" : notification.name} size={38} />}
          <div className="grid min-w-0 flex-1 gap-0.5 text-[0.75rem] leading-tight @max-[220px]:order-last @max-[220px]:basis-full">
            <strong className={`text-[0.8125rem] leading-tight ${notification.unread ? "font-bold" : "font-semibold"}`}>{notification.name}</strong>
            <span>{notification.message}</span>
            <span className="flex flex-wrap items-center gap-x-2 text-[0.625rem] leading-tight text-[#575b77]">
              <span>{notification.timestamp}</span>
              {index === 0 && online && <span className="font-semibold text-[#168251]">● Online</span>}
            </span>
          </div>
          {showBadge && (
            <span aria-label={notification.unread ? "Unread" : "Read"} role="img" className={`mbs-1 size-2.5 shrink-0 rounded-full border border-[#5837ec] ${notification.unread ? "bg-[#5837ec]" : ""}`} />
          )}
        </li>
      ))}
    </ul>
  );
}

const layoutExamples = {
  "Navigation Bar": LayoutNavigation,
  "User Profile Card": LayoutProfile,
  "Pricing Card": LayoutPricing,
  "Notification List": LayoutNotifications,
};

function LayoutPreview({ properties, version }: { properties: LayoutProperties; version: number }) {
  const { template, width, sizing, fixedWidth } = properties;
  const FrameContent = layoutExamples[template];
  const scrollArea = useRef<HTMLDivElement>(null);
  const [availableWidth, setAvailableWidth] = useState(0);
  const isNavigation = template === "Navigation Bar";

  useLayoutEffect(() => {
    const element = scrollArea.current;
    if (!isNavigation || !element) return;
    const observer = new ResizeObserver(([entry]) => setAvailableWidth(entry.contentRect.width));
    observer.observe(element);
    return () => observer.disconnect();
  }, [isNavigation]);

  // Keep the selected navigation viewport intact while fitting large previews into the canvas.
  const zoom = isNavigation && availableWidth ? Math.max(0.55, Math.min(1, availableWidth / width)) : 1;
  const canScroll = isNavigation && availableWidth > 0 && width * zoom > availableWidth + 1;

  return (
    <div className="grid w-full min-w-0 gap-2 text-[#15183d]">
      <div ref={scrollArea} role={canScroll ? "region" : undefined} aria-label={canScroll ? "Scrollable navigation frame" : undefined} tabIndex={canScroll ? 0 : undefined} className="overflow-x-auto rounded-md p-1">
        <div
          className={`@container mx-auto ${isNavigation ? "" : "max-w-full"}`}
          style={{ width, zoom }}
        >
          <div className={`mx-auto max-w-full ${!isNavigation && sizing !== "Hug Contents" ? "@container" : ""}`} style={{ width: sizing === "Hug Contents" ? "fit-content" : sizing === "Fixed Width" ? fixedWidth : "100%" }}>
            <FrameContent key={version} properties={properties} />
          </div>
        </div>
      </div>
      {canScroll && <p className="m-0 text-center text-xs">Scroll to view full frame</p>}
    </div>
  );
}

export function AutoLayoutPlayground() {
  const { properties, change, reset } = useProperties(layoutDefaults);
  const { template, title, width, padding, gap, sizing, fixedWidth } = properties;
  const [previewVersion, setPreviewVersion] = useState(0);
  const frameWidthInput = useRef<HTMLInputElement>(null);
  const device = width >= 1200 ? "Desktop" : width >= 768 ? "Tablet" : "Mobile";

  return (
    <Playground
      name="Auto Layout"
      propertiesClassName="text-[13px] [&_:is(button,input,[role=listbox])]:text-[13px]"
      previewChange={`${template}-${sizing}-${previewVersion}`}
      previewStatus={template === "Navigation Bar" ? `${device} · ${width} px` : undefined}
      onReset={() => {
        reset();
        setPreviewVersion((version) => version + 1);
      }}
      preview={<LayoutPreview properties={properties} version={previewVersion} />}
    >
      <Choice label="Example" value={template} options={Object.keys(layoutPresets)} onChange={(value) => {
        const nextTemplate = value as LayoutTemplate;
        const preset = layoutPresets[nextTemplate];
        change("template", nextTemplate);
        change("title", preset.title);
        change("width", preset.width);
        change("padding", preset.padding);
        change("gap", preset.gap);
      }} />
      <TextProperty label={layoutPresets[template].titleLabel} value={title} onChange={(value) => change("title", value)} />
      {template === "Navigation Bar" && (
        <Choice
          label="Frame Preset"
          value={framePresets.find((preset) => preset.width === width)?.label ?? "Custom"}
          options={framePresetOptions}
          onChange={(value) => {
            const preset = framePresets.find((preset) => preset.label === value);
            if (preset) change("width", preset.width);
            else {
              frameWidthInput.current?.focus();
              frameWidthInput.current?.select();
            }
          }}
        />
      )}
      <NumericProperty label="Frame Width" value={width} min={160} max={1440} inputRef={frameWidthInput} onChange={(value) => change("width", value)} />
      <Choice label="Width Mode" value={sizing} options={["Fill Container", "Hug Contents", "Fixed Width"]} onChange={(value) => change("sizing", value)} />
      {sizing === "Fixed Width" && <NumericProperty label="Fixed Width" value={fixedWidth} min={160} max={640} onChange={(value) => change("fixedWidth", value)} />}
      <NumericProperty label="Padding" value={padding} min={0} max={32} onChange={(value) => change("padding", value)} />
      <NumericProperty label="Gap" value={gap} min={0} max={32} onChange={(value) => change("gap", value)} />
      {template === "Navigation Bar" && (
        <Toggle label="Show Menu" checked={properties.showMenu} onChange={(value) => change("showMenu", value)} />
      )}
      {template === "User Profile Card" && (
        <>
          <TextProperty label="Role" value={properties.role} onChange={(value) => change("role", value)} />
          <Choice label="Avatar" value={properties.avatar} options={["Bas", "Alex", "Jane", "Mike", "None"]} onChange={(value) => change("avatar", value)} />
          <Toggle label="Show Location" checked={properties.showLocation} onChange={(value) => change("showLocation", value)} />
          {properties.showLocation && <TextProperty label="Location" value={properties.location} onChange={(value) => change("location", value)} />}
          <Toggle label="Show Message Button" checked={properties.showMessage} onChange={(value) => change("showMessage", value)} />
          <Toggle label="Show Tags" checked={properties.showTags} onChange={(value) => change("showTags", value)} />
        </>
      )}
      {template === "Pricing Card" && (
        <>
          <TextProperty label="Price" type="number" step="0.01" value={properties.price} onChange={(value) => change("price", value)} />
          <Choice label="Currency" value={properties.currency} options={["USD", "THB"]} onChange={(value) => change("currency", value)} />
          <NumericProperty label="Feature Count" value={properties.featureCount} min={2} max={10} unit="" onChange={(value) => change("featureCount", value)} />
          <TextProperty label="First Feature" value={properties.feature} onChange={(value) => change("feature", value)} />
          <Toggle label="Compare Plans" checked={properties.comparePlans} onChange={(value) => change("comparePlans", value)} />
        </>
      )}
      {template === "Notification List" && (
        <>
          <TextProperty label="Notification Text" value={properties.message} onChange={(value) => change("message", value)} />
          <TextProperty label="Timestamp" value={properties.timestamp} onChange={(value) => change("timestamp", value)} />
          <Toggle label="Show Avatars" checked={properties.showAvatar} onChange={(value) => change("showAvatar", value)} />
          <Toggle label="Show Badges" checked={properties.showBadge} onChange={(value) => change("showBadge", value)} />
          <Toggle label="Online" checked={properties.online} onChange={(value) => change("online", value)} />
          <Toggle label="Unread" checked={properties.unread} onChange={(value) => change("unread", value)} />
        </>
      )}
    </Playground>
  );
}
