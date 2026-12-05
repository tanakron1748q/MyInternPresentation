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
const propertyInput = "m-0 cursor-pointer accent-(color:--primary)";
const switchTrack = [
  "relative block h-6 w-10 rounded-full border border-[#bcbcbc] bg-[#efefef]",
  "after:absolute after:inset-bs-0.75 after:inset-s-0.75 after:size-4 after:rounded-full after:bg-white after:ring-1 after:ring-black/20 after:content-['']",
  "peer-checked:border-[#ad3e36] peer-checked:bg-[#bd4b43] peer-checked:after:translate-x-4",
  "peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-home-muted",
  "motion-safe:transition-[background-color,border-color,scale] motion-safe:duration-200 motion-safe:ease-(--motion-ease) motion-safe:peer-active:scale-95",
  "motion-safe:after:transition-transform motion-safe:after:duration-200 motion-safe:after:ease-(--motion-ease)",
  "forced-colors:border-[ButtonText] forced-colors:after:bg-[ButtonText]",
].join(" ");
const disabledControl =
  "disabled:cursor-not-allowed disabled:border-[#d7d5d5] disabled:bg-[#e7e5e5] disabled:text-[#575353]";
const simulatedFocus = "outline-3 outline-offset-2 outline-(color:--primary)";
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
  children,
  onReset,
}: {
  name: string;
  preview: ReactNode;
  previewChange: string;
  previewStatus?: string;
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
        className={playgroundPanel}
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
          className={`grid content-start gap-2.5 border-s p-4 [@media(max-width:44rem)]:border-s-0 [@media(max-width:44rem)]:border-bs ${propertyBorder}`}
          role="group"
          aria-label={`${name} Properties`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <strong>Properties</strong>
            <button
              type="button"
              className={`${buttonMotion} ${propertyBorder} cursor-pointer rounded-md border bg-white px-2.5 py-1.5 text-(color:--accent-deep) hover:bg-(color:--accent-wash)`}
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
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className={`${propertyLabel} ${propertyPair}`}>
      {label}
      <input
        className={`${propertyFieldControl} border-transparent bg-[#f3f3f3] hover:bg-[#ededed] focus:bg-white`}
        value={value}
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

function Slider({
  label,
  value,
  min,
  max,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  onChange: (value: number) => void;
}) {
  return (
    <label className={propertyLabel}>
      <span className={propertyRow}>
        {label}
        <span className="shrink-0 tabular-nums">{value} px</span>
      </span>
      <input
        className={`${propertyInput} w-full`}
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(event) => onChange(event.target.valueAsNumber)}
      />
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
      <Toggle
        label="Fill container"
        checked={fullWidth}
        onChange={(value) => change("fullWidth", value)}
      />
    </Playground>
  );
}

const fieldPresets: Readonly<
  Record<
    string,
    {
      type: string;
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
    label: "Label",
    placeholder: "Enter your text",
    helper: "Helper text goes here",
    error: "Error message here",
    example: "Input text",
  },
  Password: {
    type: "password",
    label: "Password",
    placeholder: "Password",
    helper: "Use at least 8 characters.",
    error: "Password must be at least 8 characters.",
    example: "password",
  },
  Email: {
    type: "email",
    label: "Email",
    placeholder: "Enter email",
    helper: "We’ll never share your email.",
    error: "Enter a valid email address.",
    example: "example@email.com",
  },
  Search: {
    type: "search",
    label: "Search",
    placeholder: "Search anything...",
    helper: "Search by product name.",
    error: "Enter at least 2 characters.",
    example: "Product Card",
  },
  Phone: {
    type: "tel",
    label: "Phone",
    placeholder: "02 123 4567",
    helper: "Example: 02 123 4567",
    error: "Enter a valid phone number.",
    example: "02 123 4567",
  },
};

const inputDefaults = {
  variant: "Email",
  state: "Default",
  showLabel: true,
  showHelper: true,
  showError: true,
  value: null as string | null,
};

export function InputPlayground() {
  const { properties, change, reset } = useProperties(inputDefaults);
  const fieldId = useId();
  const { variant, state, showLabel, showHelper, showError, value } =
    properties;
  const field = fieldPresets[variant];
  const invalid = state === "Error";
  const filled = state === "Filled" || state === "Success";
  const message = invalid
    ? showError && field.error
    : showHelper && field.helper;
  const messageId = `${fieldId}-message`;

  return (
    <Playground
      name="Input Field"
      previewChange={JSON.stringify([
        variant,
        state,
        showLabel,
        showHelper,
        showError,
      ])}
      onReset={reset}
      preview={
        <div className="grid w-80 gap-1.5">
          {showLabel && (
            <label className="font-bold" htmlFor={fieldId}>
              {field.label}
            </label>
          )}
          <input
            className={`${fieldControl} ${state === "Focus" ? simulatedFocus : ""} ${disabledControl} ${previewTransition} border-[#a5a1a0] bg-white text-[1rem] aria-[invalid=true]:border-(color:--primary) data-[state=Filled]:bg-(color:--home-wash) data-[state=Success]:border-[#288052] motion-safe:transition-[background-color,border-color,color,outline-color]`}
            data-state={state}
            id={fieldId}
            type={field.type}
            value={value ?? (filled ? field.example : "")}
            placeholder={field.placeholder}
            disabled={state === "Disabled"}
            aria-label={showLabel ? undefined : field.label}
            aria-invalid={invalid}
            aria-describedby={message ? messageId : undefined}
            onChange={(event) => change("value", event.target.value)}
          />
          {message && (
            <span
              id={messageId}
              className={invalid ? "text-(color:--accent-deep)" : undefined}
            >
              {message}
            </span>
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
        }}
      />
      <Choice
        label="State"
        value={state}
        options={["Default", "Focus", "Filled", "Error", "Success", "Disabled"]}
        onChange={(next) => change("state", next)}
      />
      <Toggle
        label="Show Label"
        checked={showLabel}
        onChange={(next) => change("showLabel", next)}
      />
      <Toggle
        label="Show Helper Text"
        checked={showHelper}
        onChange={(next) => change("showHelper", next)}
      />
      <Toggle
        label="Show Error Text"
        checked={showError}
        onChange={(next) => change("showError", next)}
      />
    </Playground>
  );
}

const badgeColors: Readonly<Record<string, string>> = {
  NEW: "bg-[#d9f1e5] text-[#16462f]",
  SALE: "bg-[#fce1dd] text-[#832416]",
  HOT: "bg-[#fce3d2] text-[#833013]",
  LIMITED: "bg-[#ece3fd] text-[#503181]",
  "BEST SELLER": "bg-[#f9e9ba] text-[#553703]",
};

const productDefaults = {
  layout: "Normal",
  theme: "Light",
  stock: "In Stock",
  title: "CODESMASH Helmet",
  showBadge: true,
  badge: "NEW",
  showRating: true,
  showCart: true,
};

export function ProductPlayground() {
  const { properties, change, reset } = useProperties(productDefaults);
  const [quantity, setQuantity] = useState(0);
  const {
    layout,
    theme,
    stock,
    title,
    showBadge,
    badge,
    showRating,
    showCart,
  } = properties;
  const inStock = stock === "In Stock";
  const imageSrc = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/case-studies/codesmash/company-helmet-3d.webp`;

  return (
    <Playground
      name="Product Card"
      previewChange={JSON.stringify([properties, quantity])}
      onReset={() => {
        reset();
        setQuantity(0);
      }}
      preview={
        <div
          className={`${previewTransition} group/product grid w-60 overflow-hidden rounded-xl border border-home-line bg-white data-[theme=Dark]:border-[#49474e] data-[theme=Dark]:bg-[#25242a] data-[theme=Dark]:text-white data-[theme=Dark]:scheme-dark data-[layout=Compact]:w-42 data-[layout=Featured]:w-84 data-[layout=Horizontal]:w-92 data-[layout=Horizontal]:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] motion-safe:transition-[width,background-color,border-color,color]`}
          data-layout={layout}
          data-theme={theme}
        >
          <div className="relative grid place-items-center bg-[#e9e4e0]">
            <Image
              className="block aspect-[16/10] h-auto w-full object-contain group-data-[layout=Compact]/product:aspect-2/1"
              src={imageSrc}
              alt="CODESMASH Helmet"
              width={240}
              height={240}
              unoptimized
            />
            {showBadge && (
              <span
                className={`absolute inset-bs-2 inset-s-2 rounded-md px-2 py-0.5 text-[0.75rem] font-bold ${badgeColors[badge]}`}
                data-badge={badge}
              >
                {badge}
              </span>
            )}
          </div>
          <div className="grid min-w-0 content-start gap-1.5 p-3">
            <strong className="group-data-[layout=Featured]/product:text-[1.125rem]">
              {title}
            </strong>
            <span>฿790</span>
            {showRating && (
              <span aria-label="Rating 4.8 out of 5 stars">
                <span
                  className="text-[#a36100] group-data-[theme=Dark]/product:text-[#ffca72]"
                  aria-hidden="true"
                >
                  ★
                </span>{" "}
                4.8
              </span>
            )}
            {showCart && (
              <button
                type="button"
                className={demoButton}
                data-variant="Primary"
                data-size="Small"
                data-state={inStock ? "Default" : "Disabled"}
                disabled={!inStock}
                onClick={() => setQuantity((count) => count + 1)}
              >
                {inStock ? "Add to Cart" : "Out of Stock"}
              </button>
            )}
            <span className={feedback} role="status">
              {quantity > 0 && `Cart quantity ${quantity}`}
            </span>
          </div>
        </div>
      }
    >
      <Choice
        label="Card Style"
        value={layout}
        options={["Normal", "Compact", "Horizontal", "Featured"]}
        onChange={(value) => change("layout", value)}
      />
      <Choice
        label="Theme"
        value={theme}
        options={["Light", "Dark"]}
        onChange={(value) => change("theme", value)}
      />
      <Choice
        label="Stock Status"
        value={stock}
        options={["In Stock", "Out of Stock"]}
        onChange={(value) => change("stock", value)}
      />
      <TextProperty
        label="Product Name"
        value={title}
        onChange={(value) => change("title", value)}
      />
      <ToggleChoice
        toggleLabel="Show Badge"
        choiceLabel="Badge"
        checked={showBadge}
        value={badge}
        options={Object.keys(badgeColors)}
        onToggle={(value) => change("showBadge", value)}
        onChange={(value) => change("badge", value)}
      />
      <Toggle
        label="Show Rating"
        checked={showRating}
        onChange={(value) => change("showRating", value)}
      />
      <Toggle
        label="Show Add to Cart Button"
        checked={showCart}
        onChange={(value) => change("showCart", value)}
      />
    </Playground>
  );
}

const layoutPresets: Readonly<
  Record<string, { text: string; details: string; detailsLabel: string }>
> = {
  "Navigation Bar": {
    text: "Brand",
    details: "Home · Products · Pricing · About · Contact",
    detailsLabel: "Show Menu",
  },
  "User Profile Card": {
    text: "Bas Makawat",
    details: "Senior Product Designer · Bangkok, Thailand",
    detailsLabel: "Show Role and Location",
  },
  "Pricing Card": {
    text: "Pro Plan",
    details: "Unlimited Projects · Analytics · Export · AI Feature",
    detailsLabel: "Show Features",
  },
  "Notification List": {
    text: "Alex commented on your post",
    details: "2 min ago",
    detailsLabel: "Show Timestamp",
  },
};

const layoutClasses: Readonly<Record<string, string>> = {
  "Navigation Bar": "flex-wrap items-center justify-between",
  "User Profile Card": "items-center",
  "Pricing Card": "flex-col items-stretch",
  "Notification List": "items-center [@container(max-width:12rem)]:flex-wrap",
};

const layoutDefaults = {
  template: "Navigation Bar",
  text: layoutPresets["Navigation Bar"].text,
  width: 420,
  padding: 16,
  gap: 12,
  sizing: "Fill Container",
  showDetails: true,
};

function LayoutExample({
  template,
  text,
  showDetails,
}: {
  template: string;
  text: string;
  showDetails: boolean;
}) {
  const details = layoutPresets[template].details;

  if (template === "Navigation Bar") {
    return (
      <>
        <strong>{text}</strong>
        {showDetails && (
          <>
            <span className="text-home-muted [@container(max-width:22rem)]:hidden">
              {details}
            </span>
            <details className="hidden [@container(max-width:22rem)]:block">
              <summary className="cursor-pointer text-(color:--accent-deep)">
                Menu
              </summary>
              <span>{details}</span>
            </details>
          </>
        )}
      </>
    );
  }

  if (template === "Pricing Card") {
    return (
      <>
        <strong>{text}</strong>
        <span>$29 / month</span>
        {showDetails && <span>{details}</span>}
        <span className="rounded-md bg-(color:--accent-wash) px-2 py-1 text-center text-(color:--accent-deep)">
          Get Started
        </span>
      </>
    );
  }

  return (
    <>
      <span
        className="grid h-7 flex-[0_0_1.75rem] place-items-center rounded-full bg-[#e8e2ee] font-bold text-[#432b54]"
        aria-hidden="true"
      >
        A
      </span>
      <div
        className={`flex min-w-0 flex-1 flex-col gap-1 ${template === "Notification List" ? "[@container(max-width:12rem)]:basis-full" : ""}`}
      >
        <strong>{text}</strong>
        {showDetails && <small className="text-home-muted">{details}</small>}
      </div>
      {template === "Notification List" && (
        <span className="rounded-md bg-(color:--accent-wash) px-1 py-0.5 text-[0.75rem] font-bold text-(color:--accent-deep)">
          Unread
        </span>
      )}
    </>
  );
}

export function AutoLayoutPlayground() {
  const { properties, change, reset } = useProperties(layoutDefaults);
  const { template, text, width, padding, gap, sizing, showDetails } =
    properties;
  const [previewVersion, setPreviewVersion] = useState(0);

  return (
    <Playground
      name="Auto Layout"
      previewChange={JSON.stringify([
        template,
        text,
        sizing,
        showDetails,
        previewVersion,
      ])}
      onReset={() => {
        reset();
        setPreviewVersion((version) => version + 1);
      }}
      preview={
        <div
          className={`${previewTransition} @container rounded-md border border-dashed border-(color:--primary) p-1.5 motion-safe:transition-[width]`}
          style={{ width }}
        >
          <div
            className={`${previewTransition} flex max-w-full rounded-md border border-home-line bg-white leading-[1.4] motion-safe:transition-[width,padding,gap] ${layoutClasses[template]}`}
            data-template={template}
            style={{
              width: sizing === "Hug Contents" ? "fit-content" : "100%",
              padding,
              gap,
            }}
          >
            <LayoutExample
              key={`${template}-${previewVersion}`}
              template={template}
              text={text}
              showDetails={showDetails}
            />
          </div>
        </div>
      }
    >
      <Choice
        stacked
        label="Example"
        value={template}
        options={Object.keys(layoutPresets)}
        onChange={(value) => {
          change("template", value);
          change("text", layoutPresets[value].text);
        }}
      />
      <TextProperty
        label="Text"
        value={text}
        onChange={(value) => change("text", value)}
      />
      <Choice
        stacked
        label="Width Mode"
        value={sizing}
        options={["Fill Container", "Hug Contents"]}
        onChange={(value) => change("sizing", value)}
      />
      <Slider
        label="Max Frame Width"
        value={width}
        min={160}
        max={640}
        onChange={(value) => change("width", value)}
      />
      <Slider
        label="Padding"
        value={padding}
        min={0}
        max={32}
        onChange={(value) => change("padding", value)}
      />
      <Slider
        label="Gap"
        value={gap}
        min={0}
        max={32}
        onChange={(value) => change("gap", value)}
      />
      <Toggle
        label={layoutPresets[template].detailsLabel}
        checked={showDetails}
        onChange={(value) => change("showDetails", value)}
      />
    </Playground>
  );
}
