'use client';

// src/components/account-menu.tsx
import { PopoverContent as SdkPopoverContent2 } from "@ui-sdk/react/popover";
import { useCallback, useRef as useRef2, useState } from "react";

// src/lib/cn.ts
function cn(...values) {
  return values.filter(Boolean).join(" ");
}

// src/components/popover.tsx
import {
  Popover as SdkPopover,
  PopoverArrow as SdkPopoverArrow,
  PopoverClose as SdkPopoverClose,
  PopoverContent as SdkPopoverContent,
  PopoverDescription as SdkPopoverDescription,
  PopoverTitle as SdkPopoverTitle,
  PopoverTrigger as SdkPopoverTrigger
} from "@ui-sdk/react/popover";

// src/components/popup-bubble.tsx
import { useLayoutEffect, useRef } from "react";

// src/lib/bubble-path.ts
var fmt = (n) => Number(n.toFixed(2));
function beakSegments(sx, sy, tx, ty, nx, ny, hw, ah) {
  const pt = (along, out) => `${fmt(sx + tx * along + nx * out)} ${fmt(sy + ty * along + ny * out)}`;
  return [
    `C ${pt(-0.65 * hw, 0)} ${pt(-0.48 * hw, 0.22 * ah)} ${pt(-0.145 * hw, 0.84 * ah)}`,
    `C ${pt(-0.068 * hw, ah)} ${pt(0.068 * hw, ah)} ${pt(0.145 * hw, 0.84 * ah)}`,
    `C ${pt(0.48 * hw, 0.22 * ah)} ${pt(0.65 * hw, 0)} ${pt(hw, 0)}`
  ].join(" ");
}
function buildBubblePath({
  width,
  height,
  radius,
  side = "top",
  arrow = true,
  arrowOffset,
  arrowWidth = 20,
  arrowHeight = 6.5
}) {
  const w = Math.max(0, width);
  const h = Math.max(0, height);
  if (w === 0 || h === 0)
    return "";
  const r = Math.min(Math.max(0, radius), w / 2, h / 2);
  const isVertical = side === "top" || side === "bottom";
  const edgeLen = isVertical ? w : h;
  const avail = Math.max(0, edgeLen - 2 * r);
  const effW = arrow && arrowHeight > 0 ? Math.min(Math.max(0, arrowWidth), avail) : 0;
  const hasBeak = effW >= 2;
  const hw = effW / 2;
  const ah = hasBeak ? Math.min(arrowHeight, arrowHeight * (effW / Math.max(arrowWidth, 1))) : 0;
  const rawCenter = arrowOffset !== undefined && Number.isFinite(arrowOffset) ? arrowOffset : edgeLen / 2;
  const center = hasBeak ? Math.min(Math.max(rawCenter, r + hw), edgeLen - r - hw) : edgeLen / 2;
  const parts = [`M ${fmt(r)} 0`];
  if (hasBeak && side === "bottom") {
    parts.push(`L ${fmt(center - hw)} 0`);
    parts.push(beakSegments(center, 0, 1, 0, 0, -1, hw, ah));
  }
  parts.push(`L ${fmt(w - r)} 0`);
  if (r > 0)
    parts.push(`A ${fmt(r)} ${fmt(r)} 0 0 1 ${fmt(w)} ${fmt(r)}`);
  if (hasBeak && side === "left") {
    parts.push(`L ${fmt(w)} ${fmt(center - hw)}`);
    parts.push(beakSegments(w, center, 0, 1, 1, 0, hw, ah));
  }
  parts.push(`L ${fmt(w)} ${fmt(h - r)}`);
  if (r > 0)
    parts.push(`A ${fmt(r)} ${fmt(r)} 0 0 1 ${fmt(w - r)} ${fmt(h)}`);
  if (hasBeak && side === "top") {
    parts.push(`L ${fmt(center + hw)} ${fmt(h)}`);
    parts.push(beakSegments(center, h, -1, 0, 0, 1, hw, ah));
  }
  parts.push(`L ${fmt(r)} ${fmt(h)}`);
  if (r > 0)
    parts.push(`A ${fmt(r)} ${fmt(r)} 0 0 1 0 ${fmt(h - r)}`);
  if (hasBeak && side === "right") {
    parts.push(`L 0 ${fmt(center + hw)}`);
    parts.push(beakSegments(0, center, 0, -1, -1, 0, hw, ah));
  }
  parts.push(`L 0 ${fmt(r)}`);
  if (r > 0)
    parts.push(`A ${fmt(r)} ${fmt(r)} 0 0 1 ${fmt(r)} 0`);
  parts.push("Z");
  return parts.join(" ");
}

// src/components/popup-bubble.tsx
import { jsx } from "react/jsx-runtime";
"use client";
var PRESETS = {
  overlay: { arrowWidth: 20, arrowHeight: 6.5 },
  tooltip: { arrowWidth: 14, arrowHeight: 5 }
};
function parseSide(value) {
  if (value === "bottom" || value === "left" || value === "right")
    return value;
  return "top";
}
function parseOffset(raw, edgeLength) {
  const trimmed = raw.trim();
  if (!trimmed)
    return;
  if (trimmed.endsWith("%")) {
    const pct = Number.parseFloat(trimmed);
    return Number.isFinite(pct) ? pct / 100 * edgeLength : undefined;
  }
  const px = Number.parseFloat(trimmed);
  return Number.isFinite(px) ? px : undefined;
}
function PopupBubble({
  tone = "overlay",
  arrow = true,
  arrowWidth,
  arrowHeight
}) {
  const svgRef = useRef(null);
  const pathRef = useRef(null);
  const preset = PRESETS[tone];
  const resolvedArrowWidth = arrowWidth ?? preset.arrowWidth;
  const resolvedArrowHeight = arrowHeight ?? preset.arrowHeight;
  useLayoutEffect(() => {
    const svg = svgRef.current;
    const path = pathRef.current;
    const parent = svg?.parentElement;
    if (!svg || !path || !parent)
      return;
    const sync = () => {
      const width = parent.offsetWidth;
      const height = parent.offsetHeight;
      if (width === 0 || height === 0)
        return;
      const side = parseSide(parent.getAttribute("data-side"));
      const edgeLength = side === "top" || side === "bottom" ? width : height;
      const computed = getComputedStyle(parent);
      const radius = Number.parseFloat(computed.borderTopLeftRadius) || 0;
      const rawOffset = parent.style.getPropertyValue("--within-group-arrow-pos") || parent.style.getPropertyValue("--arrow-offset") || computed.getPropertyValue("--arrow-offset");
      const arrowOffset = parseOffset(rawOffset, edgeLength);
      const d = buildBubblePath({
        width,
        height,
        radius,
        side,
        arrow,
        arrowOffset,
        arrowWidth: resolvedArrowWidth,
        arrowHeight: resolvedArrowHeight
      });
      svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
      path.setAttribute("d", d);
    };
    sync();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(sync) : null;
    ro?.observe(parent);
    const mo = typeof MutationObserver !== "undefined" ? new MutationObserver(sync) : null;
    mo?.observe(parent, {
      attributes: true,
      attributeFilter: ["data-side", "style", "class"]
    });
    return () => {
      ro?.disconnect();
      mo?.disconnect();
    };
  }, [arrow, resolvedArrowWidth, resolvedArrowHeight]);
  return /* @__PURE__ */ jsx("svg", {
    ref: svgRef,
    "aria-hidden": "true",
    "data-slot": "popup-bubble",
    "data-tone": tone,
    "data-arrow": arrow ? "" : undefined,
    className: "within-popup-bubble pointer-events-none absolute inset-0 -z-10 h-full w-full overflow-visible",
    children: /* @__PURE__ */ jsx("path", {
      ref: pathRef,
      vectorEffect: "non-scaling-stroke"
    })
  });
}

// src/components/popover.tsx
import { jsx as jsx2, jsxs, Fragment } from "react/jsx-runtime";
"use client";
function PopoverArrow({ className, ...props }) {
  return /* @__PURE__ */ jsx2(SdkPopoverArrow, {
    className: cn(className),
    ...props
  });
}
function PopoverContent({
  className,
  arrow = true,
  sideOffset,
  collisionPadding = 12,
  arrowPadding = 12,
  children,
  ...props
}) {
  const resolvedSideOffset = sideOffset ?? (arrow ? 10 : 6);
  return /* @__PURE__ */ jsx2(SdkPopoverContent, {
    sideOffset: resolvedSideOffset,
    collisionPadding,
    arrowPadding,
    className: cn("isolate z-50 w-72 overflow-visible overscroll-contain rounded-xl border border-transparent bg-transparent p-4 text-ink", className),
    ...props,
    children: typeof children === "function" ? (state) => /* @__PURE__ */ jsxs(Fragment, {
      children: [
        /* @__PURE__ */ jsx2(PopupBubble, {
          tone: "overlay",
          arrow
        }),
        children(state)
      ]
    }) : /* @__PURE__ */ jsxs(Fragment, {
      children: [
        /* @__PURE__ */ jsx2(PopupBubble, {
          tone: "overlay",
          arrow
        }),
        children
      ]
    })
  });
}
function PopoverTitle({ className, ...props }) {
  return /* @__PURE__ */ jsx2(SdkPopoverTitle, {
    className: cn("text-sm font-medium tracking-[-0.01em] text-ink", className),
    ...props
  });
}
function PopoverDescription({ className, ...props }) {
  return /* @__PURE__ */ jsx2(SdkPopoverDescription, {
    className: cn("mt-1 text-xs leading-relaxed text-ink-muted", className),
    ...props
  });
}

// src/components/separator.tsx
import { Separator as SdkSeparator } from "@ui-sdk/react/separator";
import { jsx as jsx3 } from "react/jsx-runtime";
"use client";
function Separator({ className, ...props }) {
  return /* @__PURE__ */ jsx3(SdkSeparator, {
    className: cn("shrink-0 bg-border data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-4 data-[orientation=vertical]:w-px", className),
    ...props
  });
}

// src/components/account-menu.tsx
import { jsx as jsx4, jsxs as jsxs2, Fragment as Fragment2 } from "react/jsx-runtime";
"use client";
function CheckIcon({ visible }) {
  return /* @__PURE__ */ jsx4("svg", {
    width: "14",
    height: "14",
    viewBox: "0 0 16 16",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.8",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true",
    "data-checked": visible ? "" : undefined,
    className: cn("within-account-check ml-auto shrink-0 text-ink", visible ? "opacity-100 scale-100" : "pointer-events-none opacity-0 scale-50"),
    children: /* @__PURE__ */ jsx4("path", {
      d: "M3.25 8.5 6.4 11.65 12.75 4.75"
    })
  });
}
function HoverGroup({
  children,
  className
}) {
  const groupRef = useRef2(null);
  const [rect, setRect] = useState({
    top: 0,
    height: 0,
    visible: false,
    instant: true
  });
  const moveTo = useCallback((el) => {
    const group = groupRef.current;
    if (!group)
      return;
    const groupBox = group.getBoundingClientRect();
    const itemBox = el.getBoundingClientRect();
    const top = itemBox.top - groupBox.top;
    const height = itemBox.height;
    setRect((prev) => ({
      top,
      height,
      visible: true,
      instant: !prev.visible
    }));
  }, []);
  const hide = useCallback(() => {
    setRect((prev) => prev.visible ? { ...prev, visible: false } : prev);
  }, []);
  return /* @__PURE__ */ jsxs2("div", {
    ref: groupRef,
    onPointerLeave: hide,
    onBlur: (e) => {
      if (!e.currentTarget.contains(e.relatedTarget)) {
        hide();
      }
    },
    className: cn("relative", className),
    children: [
      /* @__PURE__ */ jsx4("div", {
        "aria-hidden": "true",
        "data-visible": rect.visible ? "" : undefined,
        "data-instant": rect.instant ? "" : undefined,
        className: "within-account-hover-pill pointer-events-none absolute inset-x-1 top-0 z-[1] rounded-xl bg-ink/[0.06]",
        style: {
          transform: `translateY(${rect.top}px)`,
          height: `${rect.height}px`,
          opacity: rect.visible ? 1 : 0
        }
      }),
      children({ onItemEnter: moveTo, onItemFocus: moveTo })
    ]
  });
}
var WORKSPACE_ITEMS = [
  { id: "personal", label: "Personal" },
  { id: "studio", label: "Studio" },
  { id: "team", label: "Team" }
];
function AccountMenu({
  initial = "J",
  userLabel = "Account menu",
  workspace: controlledWorkspace,
  defaultWorkspace = "personal",
  onWorkspaceChange,
  onAction,
  open: controlledOpen,
  defaultOpen,
  onOpenChange,
  side = "bottom",
  align = "end",
  disabled = false,
  className
}) {
  const [uncontrolledWorkspace, setUncontrolledWorkspace] = useState(defaultWorkspace);
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen ?? false);
  const workspace = controlledWorkspace ?? uncontrolledWorkspace;
  const isOpen = controlledOpen ?? uncontrolledOpen;
  function handleOpenChange(next) {
    if (controlledOpen === undefined)
      setUncontrolledOpen(next);
    onOpenChange?.(next);
  }
  function selectWorkspace(next) {
    if (controlledWorkspace === undefined)
      setUncontrolledWorkspace(next);
    onWorkspaceChange?.(next);
  }
  function triggerAction(action) {
    onAction?.(action);
    handleOpenChange(false);
  }
  return /* @__PURE__ */ jsxs2(SdkPopover, {
    open: isOpen,
    onOpenChange: handleOpenChange,
    children: [
      /* @__PURE__ */ jsx4(SdkPopoverTrigger, {
        disabled,
        "aria-label": userLabel,
        className: cn("group relative inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-transparent bg-surface p-[2.5px] shadow-control transition-[box-shadow,scale] duration-200 ease-(--within-ease) will-change-[scale] select-none hover:shadow-control-hover enabled:active:scale-(--within-press-scale) enabled:active:duration-75 motion-reduce:active:scale-100 data-open:shadow-[0_0_0_1.5px_var(--within-danger-solid),0_1px_2px_0_oklch(0_0_0/0.10)] data-disabled:cursor-not-allowed data-disabled:opacity-50", className),
        children: /* @__PURE__ */ jsx4("span", {
          className: "inline-flex h-full w-full items-center justify-center rounded-full bg-well text-xs font-semibold leading-none text-ink transition-colors duration-150 group-hover:bg-well-focus",
          children: initial
        })
      }),
      /* @__PURE__ */ jsxs2(SdkPopoverContent2, {
        "data-account-menu": "",
        side,
        align,
        sideOffset: 10,
        alignOffset: align === "center" ? 0 : -12,
        collisionPadding: 12,
        arrowPadding: 16,
        className: "isolate z-50 w-52 overflow-visible rounded-2xl border border-transparent bg-transparent p-0 text-ink",
        children: [
          /* @__PURE__ */ jsx4(PopupBubble, {
            tone: "overlay"
          }),
          /* @__PURE__ */ jsx4(PopoverTitle, {
            className: "sr-only",
            children: userLabel
          }),
          /* @__PURE__ */ jsx4("div", {
            className: "max-h-(--available-height) overscroll-contain overflow-x-hidden overflow-y-auto rounded-[inherit]",
            children: /* @__PURE__ */ jsx4(HoverGroup, {
              children: ({ onItemEnter, onItemFocus }) => /* @__PURE__ */ jsxs2(Fragment2, {
                children: [
                  /* @__PURE__ */ jsx4("div", {
                    className: "flex flex-col p-1",
                    children: WORKSPACE_ITEMS.map((item) => {
                      const active = workspace === item.id;
                      return /* @__PURE__ */ jsxs2("button", {
                        type: "button",
                        "aria-pressed": active,
                        onPointerEnter: (e) => onItemEnter(e.currentTarget),
                        onFocus: (e) => onItemFocus(e.currentTarget),
                        onClick: () => selectWorkspace(item.id),
                        className: "relative z-10 flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-2.5 py-1.5 text-left text-[13px] font-normal tracking-[-0.01em] text-ink transition-transform duration-150 ease-out select-none active:scale-(--within-press-scale) motion-reduce:active:scale-100",
                        children: [
                          /* @__PURE__ */ jsx4("span", {
                            children: item.label
                          }),
                          /* @__PURE__ */ jsx4(CheckIcon, {
                            visible: active
                          })
                        ]
                      }, item.id);
                    })
                  }),
                  /* @__PURE__ */ jsx4(Separator, {
                    className: "relative z-0"
                  }),
                  /* @__PURE__ */ jsxs2("div", {
                    className: "flex flex-col p-1",
                    children: [
                      /* @__PURE__ */ jsx4("button", {
                        type: "button",
                        onPointerEnter: (e) => onItemEnter(e.currentTarget),
                        onFocus: (e) => onItemFocus(e.currentTarget),
                        onClick: () => triggerAction("profile"),
                        className: "relative z-10 flex w-full cursor-pointer items-center rounded-xl px-2.5 py-1.5 text-left text-[13px] font-normal tracking-[-0.01em] text-ink transition-transform duration-150 ease-out select-none active:scale-(--within-press-scale) motion-reduce:active:scale-100",
                        children: "Profile"
                      }),
                      /* @__PURE__ */ jsx4("button", {
                        type: "button",
                        onPointerEnter: (e) => onItemEnter(e.currentTarget),
                        onFocus: (e) => onItemFocus(e.currentTarget),
                        onClick: () => triggerAction("preferences"),
                        className: "relative z-10 flex w-full cursor-pointer items-center rounded-xl px-2.5 py-1.5 text-left text-[13px] font-normal tracking-[-0.01em] text-ink transition-transform duration-150 ease-out select-none active:scale-(--within-press-scale) motion-reduce:active:scale-100",
                        children: "Preferences"
                      })
                    ]
                  }),
                  /* @__PURE__ */ jsx4(Separator, {
                    className: "relative z-0"
                  }),
                  /* @__PURE__ */ jsxs2("div", {
                    className: "flex flex-col p-1",
                    children: [
                      /* @__PURE__ */ jsx4("button", {
                        type: "button",
                        onPointerEnter: (e) => onItemEnter(e.currentTarget),
                        onFocus: (e) => onItemFocus(e.currentTarget),
                        onClick: () => triggerAction("billing"),
                        className: "relative z-10 flex w-full cursor-pointer items-center rounded-xl px-2.5 py-1.5 text-left text-[13px] font-normal tracking-[-0.01em] text-ink transition-transform duration-150 ease-out select-none active:scale-(--within-press-scale) motion-reduce:active:scale-100",
                        children: "Billing"
                      }),
                      /* @__PURE__ */ jsx4("button", {
                        type: "button",
                        onPointerEnter: (e) => onItemEnter(e.currentTarget),
                        onFocus: (e) => onItemFocus(e.currentTarget),
                        onClick: () => triggerAction("help"),
                        className: "relative z-10 flex w-full cursor-pointer items-center rounded-xl px-2.5 py-1.5 text-left text-[13px] font-normal tracking-[-0.01em] text-ink transition-transform duration-150 ease-out select-none active:scale-(--within-press-scale) motion-reduce:active:scale-100",
                        children: "Help"
                      }),
                      /* @__PURE__ */ jsx4("button", {
                        type: "button",
                        onPointerEnter: (e) => onItemEnter(e.currentTarget),
                        onFocus: (e) => onItemFocus(e.currentTarget),
                        onClick: () => triggerAction("signout"),
                        className: "relative z-10 flex w-full cursor-pointer items-center rounded-xl px-2.5 py-1.5 text-left text-[13px] font-normal tracking-[-0.01em] text-ink transition-transform duration-150 ease-out select-none active:scale-(--within-press-scale) motion-reduce:active:scale-100",
                        children: "Sign out"
                      })
                    ]
                  })
                ]
              })
            })
          })
        ]
      })
    ]
  });
}
// src/components/badge.tsx
import { jsx as jsx5 } from "react/jsx-runtime";
var TONE_CLASSES = {
  neutral: "border-transparent bg-surface-raised text-ink-muted shadow-control",
  success: "border-success-edge bg-success-soft text-success-ink",
  warning: "border-warning-edge bg-warning-soft text-warning-ink",
  danger: "border-danger-edge bg-danger-soft text-danger-ink",
  info: "border-info-edge bg-info-soft text-info-ink",
  accent: "border-accent-edge bg-accent-soft text-accent-ink"
};
var SIZE_CLASSES = {
  xs: "px-2 py-0.5 text-[10px]",
  sm: "px-2 py-0.5 text-[11px]"
};
function Badge({
  tone = "neutral",
  size = "sm",
  mono = false,
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx5("span", {
    className: cn("inline-flex items-center gap-1 rounded-full border font-medium leading-tight", TONE_CLASSES[tone], SIZE_CLASSES[size], mono ? "font-mono tabular-nums" : "within-playful", className),
    ...props
  });
}
// src/components/brand.tsx
import { jsx as jsx6 } from "react/jsx-runtime";
var WITHIN_MARK_VIEWBOX = "0 0 407.4 279.4";
var WITHIN_MARK_PATH = "M169.6 278.4C172.3 276.5 175.8 277.1 178.3 274.4C182.9 269.6 184.8 262.7 187 256.7C191 245.6 194.8 234.3 199.5 223.4C201.7 218.3 202.9 212.7 205.4 207.7C206.4 205.6 207.8 203.3 210.4 203.2C212.2 203.1 214.1 204.7 214.9 206.2C216.9 209.9 218.7 213.8 220.4 217.7C225 227.9 229.9 238.1 234.9 248.2C237.2 252.7 239 257.3 241.7 261.7C244.9 267.1 252 271 257.9 267.1C264.4 262.7 266.2 254.2 268.2 247.2C271.7 235.1 275.8 223.2 279.4 211.2C287.5 183.7 296.6 156.5 306 129.4C312.7 110.2 320 90.7 329.4 72.7C339.5 53.2 353.7 32.7 373.9 22.7C378.9 20.2 385.5 18.3 391.1 18.7C394.9 19 400.8 21.2 403.8 17.8C406.4 14.9 404.4 11.2 401.9 8.9C397.2 4.6 390.4 2.8 384.4 1.5C382.1 1 379.2 1.4 376.9 1.4C355.5 1.4 338.1 18 326 34.2C302.3 66 287.3 103 274 140.2C270.4 150.1 267.5 160.2 264 170.2C259.2 183.6 255.6 197.5 251.4 211.2C250.3 214.6 249.6 218.1 248.3 221.4C247.7 222.8 247.5 224.2 245.9 224.9C243.1 226.1 241 220.9 240.3 218.9C237.4 211.1 233.3 203.7 230.8 195.7C228.3 187.7 224.8 179.7 224.4 171.2C224.2 165.5 225.7 159.9 227 154.4C230.4 140.5 237.9 126.1 247.3 115.4C251.1 111.1 255 107.2 259.7 103.8C261.7 102.4 264.1 101.9 265.8 100.1C267.6 98.3 267.9 95.4 265.6 93.8C260.5 90.3 252.7 92.5 247.6 95.1C235.1 101.5 226.8 112.6 218.7 123.7C216.1 127.3 214.5 131.5 212 135.2C211.1 136.5 209 138.1 207.3 137.6C202.8 136.3 200 129.1 197.3 125.7C188.9 115.4 179.1 105.9 166.9 100.4C162.6 98.5 155.4 96.1 150.9 99C147.9 100.9 146.9 104.8 149.3 107.6C150.8 109.3 153.5 110.1 155.4 111.2C157.3 112.2 159.1 113.6 160.9 114.8C166.2 118.3 170.2 123.2 174.6 127.8C180.8 134.2 185.4 142.2 189.4 150.2C193 157.5 196.4 165.6 196.4 173.9C196.3 185.1 191.7 196.8 188 207.2C186.1 212.3 183.6 217.3 181.9 222.4C181 225.1 179.7 229.4 177.1 230.9C175.4 231.9 173.9 230.8 173.1 229.2C171.5 225.9 170.5 222.1 169.5 218.7C164.9 203.3 160.2 187.7 154.4 172.7C142.5 141.2 131.6 109.2 114.5 79.9C109.8 71.8 105.2 63.5 99.5 55.9C95 50 90.2 44.1 84.9 38.9C82.9 36.9 80.4 35.4 78.4 33.4C76.6 31.6 74.3 30.4 72.1 29C57.5 19.2 40.1 15.7 23.1 21.2C17 23.2 9.8 26.3 5.7 31.7C3.3 35 1 41.5 6.4 43.4C9 44.2 12.1 43 14.6 42.4C19.4 41.2 24.4 39.7 29.4 40C49.4 41.3 64.1 53.8 76.1 68.9C90.4 87.1 99.6 109 108.4 130.2C119.5 156.7 129 184.1 137.9 211.4C142.6 225.8 147.4 240.1 152.8 254.2C155 259.9 156.5 266.3 160.2 271.4C161.4 273.2 163.2 275.3 165.1 276.3C166.5 277 168.7 277.2 169.6 278.4M200.6 73.8C198.3 74.3 196 75.1 194.1 76.6C180.7 86.7 190.1 113.4 207.6 109.8C224.1 106.5 223.6 83.1 210.6 75.8C207.7 74.1 204.1 73.1 200.6 73.8z";
var WITHIN_WORDMARK_VIEWBOX = "0 0 352.1 135.2";
var WITHIN_WORDMARK_PATH = "M176.6 1.5C173.8 2.7 170.8 3.5 168.2 5.3C156.9 13 149.9 26 144 38C138.7 48.8 134 60 130.4 71.5C127.7 80.4 124.6 89.1 122 98C121.4 100.2 120.8 106.2 118.5 107.3C117.5 107.7 117 106.5 116.6 105.8C115.5 103.7 114.4 101.5 113.7 99.3C110.6 90.1 106.8 82.5 110 72.8C111.9 66.7 115.1 59.9 119.5 55.3C121.3 53.4 123.1 51.5 125.2 50C126.3 49.2 128 48.9 128.5 47.5C129.4 45.1 126.1 44.1 124.2 44.3C119.9 44.7 116.1 47.4 113 50.3C109.7 53.3 106.3 57.5 104.2 61.5C103.6 62.9 102.5 66 100.5 65.7C98.3 65.4 96.8 61.8 95.5 60.3C91.4 55.5 87.2 51.3 81.5 48.5C79.4 47.5 76 46.3 73.7 47.5C72.3 48.3 71.5 50.3 72.7 51.7C73.7 53 75.8 53.7 77.2 54.7C79.6 56.3 81.7 58.2 83.7 60.3C89.3 65.9 95.2 75.5 95 83.8C94.9 88.9 92.8 94.3 91.1 99C90.1 101.8 89.1 104.9 87.7 107.5C87.2 108.5 86.8 109.7 85.8 110.2C83.6 111.3 82.6 105.4 82.2 104C80.3 96.3 77.7 88.3 74.7 81C68.5 65.8 63.3 50.5 54.9 36.3C51 29.7 46.7 22.9 40.8 17.9C31.6 9.9 16.1 4.9 5.8 14.4C4.2 15.9 1 20.9 5.5 21.3C7.6 21.4 9.4 20.4 11.5 20.1C15.6 19.4 19.6 19.6 23.5 21.3C32.8 25.3 38.8 34.1 43.8 42.5C49 51.4 53 61.1 56.4 70.8C59.9 80.6 63.8 90.3 67 100.3C69.5 107.9 72.1 115.5 74.9 123C76 125.8 77 129.7 79.5 131.7C82.9 134.2 86.5 131.4 88.2 128.5C90 125.6 90.9 122 92 118.8C93.5 114.2 95.4 109.7 97.1 105.3C97.9 103.4 99.4 96.8 102.2 97.4C104.3 97.8 105.6 102.3 106.5 104C109.8 110.5 112.4 117.3 115.9 123.8C117.3 126.4 119.9 129.2 123.2 128C127.8 126.3 128.6 120 129.9 116C133.5 104.5 136.7 92.9 140.6 81.5C143.7 72.8 146.1 63.6 149.4 55C151.3 50.1 153.9 45.2 156.1 40.3C159 33.9 162.2 27.4 166.8 22C171 17.2 176.7 11.4 183.2 10.1C186.1 9.5 188.6 10 191.5 9.7C192.5 9.7 193.6 9.3 193.9 8.2C194.5 5.9 192.4 4 190.5 3.2C187 1.6 184.3 1.3 180.5 1.3C179.3 1.3 177.7 1 176.6 1.5M96.7 35.7C87 38.2 90.9 55.3 100.5 52.7C110.3 50.1 106.6 33.1 96.7 35.7M228 83.3L227.5 83.3C226.9 80.7 227.2 77.9 227.2 75.3L227.2 60C227.2 58 228.1 53.2 226.8 51.6C225.8 50.3 224.2 51.2 223 51.7C220.5 52.9 217.8 54.1 215.2 55.1C214 55.5 212.1 56.2 211.9 57.8C211.7 59.4 213.5 60.7 214.5 61.8C215.5 62.9 215.7 64 215.7 65.5C215.8 80.3 215.7 95.2 215.7 110C215.7 112.7 216.6 117 215.4 119.5C214.5 121.2 210.8 123.3 212.5 125.5C213.4 126.7 215.4 126.3 216.7 126.3C220.9 126.3 225.4 126.8 229.5 126.2C231 126 232 124.8 231.2 123.3C229.7 120.4 227.5 120 227.5 116.3C227.5 107.9 226.1 98.1 228.3 90C229.7 84.8 234.5 81.3 240 82.4C243.7 83.1 246.3 86.9 247.2 90.3C248.9 96.4 248.7 102.9 249 109.3C249.1 111.8 249.7 114.5 249.5 117C249.4 118 249.4 119.4 248.8 120.3C248 121.6 245.5 123.1 246.2 125C246.8 126.5 248.5 126.3 249.7 126.3L260.2 126.3C261.5 126.3 263.5 126.7 264.3 125.5C265.3 123.9 263.6 122.3 262.8 121C261.6 119.2 261.3 117.4 261.1 115.3C260.1 107 261 98.5 258.6 90.5C257.7 87.6 256.1 83.9 253.7 81.9C248.3 77.5 241.4 76.1 234.7 78.3C232.1 79.2 229.2 80.6 228 83.3M279.2 55.1C276.6 55.5 274.2 56.2 272.8 58.8C269.7 64.3 274.9 70.5 280.7 69.9C282.2 69.8 284.1 69.4 285.2 68.5C291.8 63.7 286.9 54.1 279.2 55.1M187.8 66.5C185.5 67.8 186.1 71.3 184.8 73.3C183.5 75.4 181.5 77.4 179 77.9C177 78.3 173 77.4 172.6 80C171.7 85.5 179.2 81.2 179.7 84.8C181.2 95.8 177.3 108.1 181 118.8C184 127.5 195.3 129.5 202.5 124.7C205.2 122.9 207.5 119.3 207.7 116C207.8 115 208.3 113.6 207.4 112.8C206.5 111.9 205.1 112.5 204.5 113.5C202.9 116.5 199.1 120.3 195.2 117.8C192.7 116.3 192.3 113.7 191.9 111C191 104.9 191.7 98.2 191.7 92C191.7 90.2 190.9 85.3 192.1 83.9C192.8 83.1 194.1 83.3 195 83.3L202.5 83.3C204.1 83.3 206.1 83.1 206.2 81C206.3 78.6 204.4 78.3 202.5 78.3L195.2 78.3C194.3 78.3 193.1 78.5 192.3 77.8C191.5 77.2 191.7 75.9 191.7 75C191.7 72.9 192.2 70 191.5 68C191 66.6 189.2 65.7 187.8 66.5M161.7 77.4C158.5 77.8 154.8 80.1 152 81.8C151.1 82.3 149.6 83 149.2 84C148.7 85.5 150.2 86.7 150.9 87.8C152 89.4 152.4 90.8 152.6 92.8C153.7 100.3 152.9 108.9 152.7 116.5C152.7 117.8 152.4 119.5 151.6 120.5C150.7 121.8 148.1 123.6 149.5 125.5C150.4 126.7 152.4 126.3 153.7 126.3C157.7 126.3 162.9 127.1 166.7 126.1C168.3 125.7 168.7 124.4 168 123C166.8 120.9 164.5 120.1 164.3 117.3C163.5 107.5 164.2 97.3 164.2 87.5C164.2 85 165.7 76.8 161.7 77.4M282.7 77.4C279.8 78.4 277 80.2 274.2 81.6C273.2 82.2 271.9 82.6 271.3 83.8C270.3 85.9 273.2 88.1 273.9 90C275 92.7 274.5 96 274.5 98.8C274.5 104.9 275.3 111.7 274.3 117.8C274.1 119.2 273.7 120.4 272.7 121.5C272 122.3 270.6 123.3 271 124.5C271.5 126.5 273.4 126.3 275 126.3L284.7 126.3C286.1 126.3 287.9 126.6 289.2 126C290.3 125.5 290.4 124.2 289.9 123.3C289.2 122 287.7 121.4 287 120.3C286.1 119 286.2 117.5 286.2 116L286.2 85.8C286.2 83.2 287.4 75.9 282.7 77.4M311.5 85C311.3 83.2 312 79 310.6 77.7C309.5 76.8 308.1 77.8 307 78.2C304.3 79.1 298.4 81.1 296.9 83.5C295.7 85.6 299.7 87.6 300.6 89.3C301.6 91.2 301 94.4 301 96.5C301 103.5 301.9 111.1 300.9 118C300.6 120.3 296.5 123 297.2 125C297.8 126.6 299.9 126.3 301.2 126.3L311.7 126.3C312.9 126.3 315 126.7 315.9 125.9C316.9 125.1 316.6 123.9 316 123C314.6 120.9 313 119.8 312.8 117C312.4 111.9 312.7 106.6 312.7 101.5C312.7 97.7 312.4 93.5 313.6 89.8C314.9 85.5 318.9 82 323.5 82.2C327.9 82.4 331 85.7 332.3 89.8C333.8 94.6 333.7 99.6 334 104.5C334.3 109.1 335.1 114 334.7 118.5C334.5 120.9 330.6 122.5 331.4 125C331.8 126.6 333.9 126.3 335.2 126.3L345.7 126.3C346.9 126.3 348.9 126.6 349.8 125.6C351.1 124.1 349.1 122.3 348.2 121.2C345.7 117.9 346.3 112.7 346 108.8C345.3 97.8 345.6 81.7 332.2 78.1C330.4 77.6 328.6 77.3 326.7 77.3C324.6 77.3 321.8 77.5 319.7 78.4C316.1 80 314.4 82.5 311.5 85z";
function WithinMark({ className, ...props }) {
  return /* @__PURE__ */ jsx6("svg", {
    viewBox: WITHIN_MARK_VIEWBOX,
    fill: "currentColor",
    "aria-hidden": "true",
    className: cn("h-6 w-auto shrink-0 select-none", className),
    ...props,
    children: /* @__PURE__ */ jsx6("path", {
      d: WITHIN_MARK_PATH
    })
  });
}
function WithinWordmark({ className, ...props }) {
  return /* @__PURE__ */ jsx6("svg", {
    viewBox: WITHIN_WORDMARK_VIEWBOX,
    fill: "currentColor",
    role: "img",
    "aria-label": "Within",
    className: cn("h-6 w-auto shrink-0 select-none", className),
    ...props,
    children: /* @__PURE__ */ jsx6("path", {
      d: WITHIN_WORDMARK_PATH
    })
  });
}
var DOT_TONE_CLASSES = {
  ink: "bg-ink",
  accent: "bg-accent",
  success: "bg-success-ink",
  warning: "bg-warning-ink",
  danger: "bg-danger-solid",
  info: "bg-info-ink"
};
var DOT_SIZE_CLASSES = {
  xs: "h-1.5 w-1.5",
  sm: "h-2 w-2",
  md: "h-2.5 w-2.5"
};
function WithinDot({
  tone = "ink",
  size = "xs",
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx6("span", {
    "aria-hidden": "true",
    className: cn("inline-block shrink-0 rounded-full", DOT_TONE_CLASSES[tone], DOT_SIZE_CLASSES[size], className),
    ...props
  });
}
// src/components/button.tsx
import { Button as SdkButton } from "@ui-sdk/react/button";
import { jsx as jsx7 } from "react/jsx-runtime";
"use client";
var VARIANT_CLASSES = {
  primary: "border-transparent bg-primary text-primary-fg shadow-primary hover:bg-primary-hover",
  accent: "border-transparent bg-accent text-accent-fg shadow-primary hover:bg-accent-hover",
  secondary: "border-transparent bg-surface-raised text-ink shadow-control hover:shadow-control-hover",
  outline: "border-transparent bg-surface text-ink shadow-control hover:bg-surface-raised hover:shadow-control-hover",
  ghost: "border-transparent bg-transparent text-ink-muted hover:bg-well/75 hover:text-ink",
  pill: "within-playful rounded-full! border-transparent bg-surface-raised text-ink shadow-control hover:shadow-control-hover",
  success: "border-success-edge bg-success-soft text-success-ink hover:brightness-97",
  danger: "border-danger-edge bg-danger-soft text-danger-ink hover:brightness-97",
  warning: "border-warning-edge bg-warning-soft text-warning-ink hover:brightness-97",
  info: "border-info-edge bg-info-soft text-info-ink hover:brightness-97"
};
var SIZE_CLASSES2 = {
  xs: "min-h-7 gap-1.5 rounded-md px-2.5 text-[11px]",
  sm: "min-h-8 gap-1.5 rounded-md px-3 text-[13px]",
  md: "min-h-9 gap-2 rounded-lg px-3.5 text-[13px]"
};
function Button({
  variant = "outline",
  size = "sm",
  staticPress = false,
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx7(SdkButton, {
    className: cn("inline-flex shrink-0 cursor-pointer items-center justify-center border font-medium tracking-[-0.01em] transition-[color,background-color,box-shadow,scale] duration-200 ease-(--within-ease) select-none data-disabled:cursor-not-allowed data-disabled:opacity-50 data-pending:cursor-wait data-pending:opacity-75", !staticPress && "will-change-[scale] enabled:active:scale-(--within-press-scale) enabled:active:duration-75 motion-reduce:active:scale-100", VARIANT_CLASSES[variant], SIZE_CLASSES2[size], className),
    ...props
  });
}
// src/components/card.tsx
import { jsx as jsx8 } from "react/jsx-runtime";
var CARD_VARIANTS = {
  raised: "rounded-xl border border-transparent bg-surface shadow-card",
  well: "rounded-xl border border-border bg-well/65",
  frame: "rounded-2xl border border-transparent bg-surface shadow-frame"
};
function Card({
  interactive = false,
  variant = "raised",
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx8("div", {
    className: cn(CARD_VARIANTS[variant], interactive && "transition-[box-shadow,transform,background-color] duration-200 ease-out hover:shadow-card-hover", className),
    ...props
  });
}
function EmptyState({ className, ...props }) {
  return /* @__PURE__ */ jsx8("div", {
    className: cn("within-playful rounded-xl border border-dashed border-border-strong bg-surface-subtle p-8 text-[13px] font-medium leading-relaxed text-ink-muted", className),
    ...props
  });
}
var ALERT_TONE_CLASSES = {
  danger: "border-danger-edge bg-danger-soft text-danger-ink",
  warning: "border-warning-edge bg-warning-soft text-warning-ink",
  info: "border-info-edge bg-info-soft text-info-ink",
  success: "border-success-edge bg-success-soft text-success-ink"
};
function Alert({ tone = "danger", className, ...props }) {
  return /* @__PURE__ */ jsx8("div", {
    role: "alert",
    className: cn("rounded-lg border px-4 py-3 text-xs leading-relaxed", ALERT_TONE_CLASSES[tone], className),
    ...props
  });
}
// src/components/collapsible.tsx
import {
  Collapsible as SdkCollapsible,
  CollapsiblePanel as SdkCollapsiblePanel,
  CollapsibleTrigger as SdkCollapsibleTrigger,
  createCollapsibleController
} from "@ui-sdk/react/collapsible";
import { jsx as jsx9, jsxs as jsxs3 } from "react/jsx-runtime";
"use client";
function Collapsible({ className, ...props }) {
  return /* @__PURE__ */ jsx9(SdkCollapsible, {
    className: cn('rounded-xl border border-transparent bg-surface shadow-card transition-[scale] duration-200 ease-(--within-ease) will-change-[scale] has-[[data-slot="collapsible-trigger"]:enabled:active]:scale-(--within-press-scale) has-[[data-slot="collapsible-trigger"]:enabled:active]:duration-75 motion-reduce:has-[[data-slot="collapsible-trigger"]:active]:scale-100', className),
    ...props
  });
}
function CollapsibleTrigger({
  className,
  children,
  ...props
}) {
  return /* @__PURE__ */ jsxs3(SdkCollapsibleTrigger, {
    className: cn("group flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3 text-left text-[13px] font-medium tracking-[-0.01em] text-ink transition-colors duration-150 hover:text-ink-muted", className),
    ...props,
    children: [
      /* @__PURE__ */ jsx9("span", {
        className: "min-w-0 flex-1",
        children
      }),
      /* @__PURE__ */ jsx9("svg", {
        viewBox: "0 0 16 16",
        fill: "none",
        className: "h-3.5 w-3.5 shrink-0 text-ink-muted transition-transform duration-200 group-data-open:rotate-180",
        "aria-hidden": "true",
        children: /* @__PURE__ */ jsx9("path", {
          d: "M4.5 6.5L8 10l3.5-3.5",
          stroke: "currentColor",
          strokeWidth: "1.5",
          strokeLinecap: "round",
          strokeLinejoin: "round"
        })
      })
    ]
  });
}
function CollapsiblePanel({
  className,
  children,
  ...props
}) {
  return /* @__PURE__ */ jsx9(SdkCollapsiblePanel, {
    ...props,
    children: /* @__PURE__ */ jsx9("div", {
      className: cn("px-4 pb-3.5 text-[13px] leading-relaxed text-ink-muted", className),
      children
    })
  });
}
// src/components/dialog.tsx
import {
  Dialog as SdkDialog,
  DialogBackdrop as SdkDialogBackdrop,
  DialogClose as SdkDialogClose,
  DialogContent as SdkDialogContent,
  DialogDescription as SdkDialogDescription,
  DialogShortcut as SdkDialogShortcut,
  DialogTitle as SdkDialogTitle,
  DialogTrigger as SdkDialogTrigger
} from "@ui-sdk/react/dialog";
import { jsx as jsx10 } from "react/jsx-runtime";
"use client";
function DialogBackdrop({ className, ...props }) {
  return /* @__PURE__ */ jsx10(SdkDialogBackdrop, {
    className: cn("fixed inset-0 bg-backdrop backdrop-blur-[2px]", className),
    ...props
  });
}
function DialogContent({ className, ...props }) {
  return /* @__PURE__ */ jsx10(SdkDialogContent, {
    className: cn("fixed top-1/2 left-1/2 max-h-[85vh] w-[min(92vw,34rem)] -translate-x-1/2 -translate-y-1/2 overscroll-contain overflow-y-auto rounded-2xl border border-transparent bg-overlay p-6 text-ink shadow-overlay", className),
    ...props
  });
}
function DialogTitle({ className, ...props }) {
  return /* @__PURE__ */ jsx10(SdkDialogTitle, {
    className: cn("text-base font-medium tracking-[-0.015em] text-ink", className),
    ...props
  });
}
function DialogDescription({ className, ...props }) {
  return /* @__PURE__ */ jsx10(SdkDialogDescription, {
    className: cn("mt-1.5 text-[13px] leading-relaxed text-ink-muted", className),
    ...props
  });
}
// src/components/input.tsx
import {
  createInputController,
  Input as SdkInput,
  InputClear as SdkInputClear,
  InputGroup as SdkInputGroup
} from "@ui-sdk/react/input";

// src/components/kbd.tsx
import { jsx as jsx11 } from "react/jsx-runtime";
function Kbd({ className, ...props }) {
  return /* @__PURE__ */ jsx11("kbd", {
    className: cn("inline-flex min-h-4.5 min-w-4.5 items-center justify-center rounded-[5px] border border-transparent bg-surface-raised px-1.5 py-0.5 font-mono text-[10px] font-medium leading-none text-ink-muted shadow-control", className),
    ...props
  });
}

// src/components/input.tsx
import { jsx as jsx12, jsxs as jsxs4 } from "react/jsx-runtime";
"use client";
function Input({ className, ...props }) {
  return /* @__PURE__ */ jsx12(SdkInput, {
    className: cn("w-full rounded-lg border border-border bg-well px-3.5 py-2 text-[13px] text-ink placeholder:text-ink-subtle transition-[background-color,border-color] duration-150 focus:border-border-strong focus:bg-well-focus focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus data-disabled:cursor-not-allowed data-disabled:opacity-50", className),
    ...props
  });
}
function InputGroup({ className, ...props }) {
  return /* @__PURE__ */ jsx12(SdkInputGroup, {
    className: cn("relative flex w-full items-center rounded-lg border border-border bg-well transition-[background-color,border-color] duration-150 focus-within:border-border-strong focus-within:bg-well-focus has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-offset-2 has-[input:focus-visible]:outline-focus data-disabled:opacity-50", className),
    ...props
  });
}
function InputClear({ className, children, ...props }) {
  return /* @__PURE__ */ jsx12(SdkInputClear, {
    className: cn("inline-flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-md text-ink-muted transition-colors duration-150 hover:bg-surface-raised hover:text-ink", className),
    ...props,
    children: children ?? /* @__PURE__ */ jsx12("svg", {
      viewBox: "0 0 16 16",
      fill: "none",
      className: "h-3.5 w-3.5",
      "aria-hidden": "true",
      children: /* @__PURE__ */ jsx12("path", {
        d: "M4.5 4.5l7 7m0-7l-7 7",
        stroke: "currentColor",
        strokeWidth: "1.5",
        strokeLinecap: "round"
      })
    })
  });
}
function SearchInput({
  shortcut,
  clearLabel = "Clear search",
  groupClassName,
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxs4(InputGroup, {
    className: cn("px-3", groupClassName),
    children: [
      /* @__PURE__ */ jsx12(SdkInput, {
        type: "search",
        className: cn("w-full bg-transparent py-2 text-[13px] text-ink placeholder:text-ink-subtle focus:outline-none [&::-webkit-search-cancel-button]:hidden", className),
        ...props
      }),
      /* @__PURE__ */ jsxs4("div", {
        className: "flex shrink-0 items-center gap-1.5 pl-2",
        children: [
          /* @__PURE__ */ jsx12(InputClear, {
            "aria-label": clearLabel
          }),
          shortcut && /* @__PURE__ */ jsx12(Kbd, {
            className: "pointer-events-none",
            children: shortcut
          })
        ]
      })
    ]
  });
}
// src/components/segmented-control.tsx
import {
  createSegmentedControlController,
  SegmentedControl as SdkSegmentedControl,
  SegmentedControlIndicator as SdkSegmentedControlIndicator,
  SegmentedControlItem as SdkSegmentedControlItem
} from "@ui-sdk/react/segmented-control";
import { jsx as jsx13, jsxs as jsxs5 } from "react/jsx-runtime";
"use client";
function SegmentedControl({
  className,
  children,
  ...props
}) {
  return /* @__PURE__ */ jsxs5(SdkSegmentedControl, {
    className: cn("inline-flex items-center rounded-lg border border-border bg-well p-0.5 text-xs data-disabled:opacity-50", className),
    ...props,
    children: [
      /* @__PURE__ */ jsx13(SegmentedControlIndicator, {}),
      children
    ]
  });
}
function SegmentedControlIndicator({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx13(SdkSegmentedControlIndicator, {
    className: cn("rounded-[6px] border border-transparent bg-surface-raised shadow-control", className),
    ...props
  });
}
function SegmentedControlItem({
  size = "sm",
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx13(SdkSegmentedControlItem, {
    className: cn("relative inline-flex cursor-pointer items-center justify-center rounded-[6px] px-2.5 font-medium tracking-[-0.01em] text-ink-muted transition-colors duration-150 select-none hover:text-ink data-checked:text-ink data-disabled:cursor-not-allowed data-disabled:opacity-40", size === "sm" ? "min-h-7 text-xs" : "min-h-8 text-[13px]", className),
    ...props
  });
}
// src/components/select.tsx
import {
  Select as SdkSelect,
  SelectContent as SdkSelectContent,
  SelectItem as SdkSelectItem,
  SelectItemIndicator as SdkSelectItemIndicator,
  SelectLabel as SdkSelectLabel,
  SelectTrigger as SdkSelectTrigger,
  SelectValue as SdkSelectValue
} from "@ui-sdk/react/select";
import { jsx as jsx14, jsxs as jsxs6 } from "react/jsx-runtime";
"use client";
function SelectLabel({ className, ...props }) {
  return /* @__PURE__ */ jsx14(SdkSelectLabel, {
    className: cn("text-xs font-medium text-ink-muted", className),
    ...props
  });
}
function SelectTrigger({ className, children, ...props }) {
  return /* @__PURE__ */ jsxs6(SdkSelectTrigger, {
    className: cn("group inline-flex min-h-8 cursor-pointer items-center justify-between gap-2 rounded-md border border-transparent bg-surface-raised px-3 text-[13px] font-medium tracking-[-0.01em] text-ink shadow-control transition-[box-shadow,background-color,scale] duration-200 ease-(--within-ease) will-change-[scale] hover:shadow-control-hover enabled:active:scale-(--within-press-scale) enabled:active:duration-75 motion-reduce:active:scale-100 data-disabled:cursor-not-allowed data-disabled:opacity-45", className),
    ...props,
    children: [
      /* @__PURE__ */ jsx14("span", {
        className: "truncate",
        children
      }),
      /* @__PURE__ */ jsx14("svg", {
        viewBox: "0 0 16 16",
        fill: "none",
        className: "h-3.5 w-3.5 shrink-0 text-ink-muted transition-transform duration-150 group-data-open:rotate-180",
        "aria-hidden": "true",
        children: /* @__PURE__ */ jsx14("path", {
          d: "M4.5 6.5L8 10l3.5-3.5",
          stroke: "currentColor",
          strokeWidth: "1.5",
          strokeLinecap: "round",
          strokeLinejoin: "round"
        })
      })
    ]
  });
}
function SelectContent({ className, ...props }) {
  return /* @__PURE__ */ jsx14(SdkSelectContent, {
    className: cn("z-50 max-h-72 min-w-(--anchor-width) overscroll-contain overflow-y-auto rounded-lg border border-transparent bg-overlay p-1 text-[13px] text-ink shadow-overlay", className),
    ...props
  });
}
function SelectItem({ className, children, ...props }) {
  return /* @__PURE__ */ jsxs6(SdkSelectItem, {
    className: cn("group flex cursor-pointer items-center justify-between gap-2 rounded-md px-2.5 py-1.5 text-ink-muted outline-none transition-colors duration-100 select-none data-highlighted:bg-well data-highlighted:text-ink data-selected:font-medium data-selected:text-ink data-disabled:cursor-not-allowed data-disabled:opacity-40", className),
    ...props,
    children: [
      /* @__PURE__ */ jsx14("span", {
        className: "truncate",
        children
      }),
      /* @__PURE__ */ jsx14("span", {
        "aria-hidden": "true",
        "data-highlight-indicator": "",
        className: "block h-1.5 w-1.5 shrink-0 rounded-full bg-ink-subtle opacity-0 transition-opacity duration-100 group-data-highlighted:opacity-100 group-data-selected:hidden"
      }),
      /* @__PURE__ */ jsx14(SdkSelectItemIndicator, {
        className: "shrink-0 text-accent",
        children: /* @__PURE__ */ jsx14("span", {
          className: "block h-1.5 w-1.5 rounded-full bg-current",
          "aria-hidden": "true"
        })
      })
    ]
  });
}
// src/components/switch.tsx
import {
  Switch as SdkSwitch,
  SwitchThumb as SdkSwitchThumb
} from "@ui-sdk/react/switch";
import { jsx as jsx15 } from "react/jsx-runtime";
"use client";
function Switch({ className, ...props }) {
  return /* @__PURE__ */ jsx15(SdkSwitch, {
    className: cn("group inline-flex h-6 w-10.5 shrink-0 cursor-pointer items-center rounded-[7.5px] border border-transparent bg-well p-0.5 shadow-well transition-[background-color,border-color,box-shadow] duration-300 ease-(--within-ease) select-none data-checked:bg-primary data-checked:shadow-well-checked data-disabled:cursor-not-allowed data-disabled:opacity-50", className),
    ...props,
    children: /* @__PURE__ */ jsx15(SwitchThumb, {})
  });
}
function SwitchThumb({ className, ...props }) {
  return /* @__PURE__ */ jsx15(SdkSwitchThumb, {
    className: cn("pointer-events-none block h-4.5 w-4.5 rounded-[4.5px] bg-surface shadow-thumb group-data-checked:translate-x-4.5 group-data-checked:bg-primary-fg group-data-checked:shadow-thumb-checked group-enabled:group-active:w-[21px] group-enabled:group-data-checked:group-active:translate-x-[15px] motion-reduce:group-active:w-4.5 motion-reduce:group-data-checked:group-active:translate-x-4.5", className),
    ...props
  });
}
// src/components/tabs.tsx
import {
  createTabsController,
  Tabs as SdkTabs,
  TabsIndicator as SdkTabsIndicator,
  TabsList as SdkTabsList,
  TabsPanel as SdkTabsPanel,
  TabsTab as SdkTabsTab
} from "@ui-sdk/react/tabs";
import { jsx as jsx16, jsxs as jsxs7 } from "react/jsx-runtime";
"use client";
function Tabs({ className, ...props }) {
  return /* @__PURE__ */ jsx16(SdkTabs, {
    className: cn("flex flex-col", className),
    ...props
  });
}
function TabsList({ className, children, ...props }) {
  return /* @__PURE__ */ jsxs7(SdkTabsList, {
    className: cn("inline-flex flex-wrap items-center gap-1 rounded-lg border border-border bg-well p-0.5", className),
    ...props,
    children: [
      children,
      /* @__PURE__ */ jsx16(TabsIndicator, {})
    ]
  });
}
function TabsIndicator({ className, ...props }) {
  return /* @__PURE__ */ jsx16(SdkTabsIndicator, {
    className: cn("rounded-[6px] border border-transparent bg-surface-raised shadow-control", className),
    ...props
  });
}
function TabsTab({ className, ...props }) {
  return /* @__PURE__ */ jsx16(SdkTabsTab, {
    className: cn("inline-flex min-h-8 cursor-pointer items-center gap-2 rounded-[6px] px-3 text-[13px] font-medium tracking-[-0.01em] text-ink-muted transition-colors duration-150 select-none hover:text-ink data-selected:text-ink data-disabled:cursor-not-allowed data-disabled:opacity-45", className),
    ...props
  });
}
function TabsPanel({ className, ...props }) {
  return /* @__PURE__ */ jsx16(SdkTabsPanel, {
    className: cn("outline-none", className),
    ...props
  });
}
// src/components/theme.tsx
import { useCallback as useCallback2, useEffect, useState as useState2 } from "react";
import { jsx as jsx17, jsxs as jsxs8 } from "react/jsx-runtime";
"use client";
var STORAGE_KEY = "within-theme";
var themeListeners = new Set;
var prefListeners = new Set;
function resolveSystemTheme() {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function")
    return "paper";
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "ink" : "paper";
}
function readWithinThemePreference() {
  if (typeof document === "undefined")
    return "paper";
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "ink" || stored === "paper" || stored === "system")
      return stored;
  } catch {}
  const attr = document.documentElement.getAttribute("data-theme");
  if (attr === "ink" || attr === "paper")
    return attr;
  return "paper";
}
function readWithinTheme() {
  if (typeof document === "undefined")
    return "paper";
  const attr = document.documentElement.getAttribute("data-theme");
  if (attr === "ink" || attr === "paper")
    return attr;
  const pref = readWithinThemePreference();
  return pref === "system" ? resolveSystemTheme() : pref;
}
function applyResolvedTheme(resolved) {
  if (typeof document === "undefined")
    return;
  const root = document.documentElement;
  root.setAttribute("data-theme-switching", "");
  if (resolved === "ink") {
    root.setAttribute("data-theme", "ink");
  } else {
    root.removeAttribute("data-theme");
  }
  root.offsetHeight;
  const schedule = typeof globalThis.requestAnimationFrame === "function" ? globalThis.requestAnimationFrame : (cb) => setTimeout(cb, 0);
  schedule(() => {
    root.removeAttribute("data-theme-switching");
  });
  for (const listener of themeListeners) {
    listener(resolved);
  }
}
function applyWithinThemePreference(pref) {
  if (typeof document === "undefined")
    return;
  try {
    window.localStorage.setItem(STORAGE_KEY, pref);
  } catch {}
  const resolved = pref === "system" ? resolveSystemTheme() : pref;
  applyResolvedTheme(resolved);
  for (const listener of prefListeners) {
    listener(pref);
  }
}
function applyWithinTheme(theme) {
  applyWithinThemePreference(theme);
}
function useWithinTheme() {
  const [theme, setThemeState] = useState2("paper");
  const [preference, setPreferenceState] = useState2("paper");
  useEffect(() => {
    const currentPref = readWithinThemePreference();
    const currentTheme = currentPref === "system" ? resolveSystemTheme() : readWithinTheme();
    setPreferenceState(currentPref);
    setThemeState(currentTheme);
    if (currentTheme === "ink") {
      document.documentElement.setAttribute("data-theme", "ink");
    }
    themeListeners.add(setThemeState);
    prefListeners.add(setPreferenceState);
    const mq = typeof window !== "undefined" && typeof window.matchMedia === "function" ? window.matchMedia("(prefers-color-scheme: dark)") : null;
    const onSystemChange = () => {
      if (readWithinThemePreference() === "system") {
        applyResolvedTheme(resolveSystemTheme());
      }
    };
    mq?.addEventListener?.("change", onSystemChange);
    return () => {
      themeListeners.delete(setThemeState);
      prefListeners.delete(setPreferenceState);
      mq?.removeEventListener?.("change", onSystemChange);
    };
  }, []);
  const setTheme = useCallback2((next) => {
    setPreferenceState(next);
    setThemeState(next);
    applyWithinThemePreference(next);
  }, []);
  const setPreference = useCallback2((next) => {
    setPreferenceState(next);
    setThemeState(next === "system" ? resolveSystemTheme() : next);
    applyWithinThemePreference(next);
  }, []);
  return { theme, setTheme, preference, setPreference };
}
function ThemeToggle({ className }) {
  const { theme, setTheme } = useWithinTheme();
  return /* @__PURE__ */ jsxs8(SegmentedControl, {
    "aria-label": "Theme",
    value: theme,
    onValueChange: (next) => {
      if (next === "paper" || next === "ink")
        setTheme(next);
    },
    className,
    children: [
      /* @__PURE__ */ jsx17(SegmentedControlItem, {
        value: "paper",
        children: "Paper"
      }),
      /* @__PURE__ */ jsx17(SegmentedControlItem, {
        value: "ink",
        children: "Ink"
      })
    ]
  });
}
// src/components/toggle.tsx
import {
  Toggle as SdkToggle,
  ToggleGroup as SdkToggleGroup,
  ToggleIcon as SdkToggleIcon
} from "@ui-sdk/react/toggle";
import { jsx as jsx18 } from "react/jsx-runtime";
"use client";
function Toggle({ className, ...props }) {
  return /* @__PURE__ */ jsx18(SdkToggle, {
    className: cn("inline-flex min-h-8 cursor-pointer items-center justify-center gap-1.5 rounded-md border border-transparent bg-surface px-2.5 text-xs font-medium tracking-[-0.01em] text-ink-muted shadow-control transition-[color,background-color,box-shadow,scale] duration-200 ease-(--within-ease) will-change-[scale] select-none hover:text-ink hover:shadow-control-hover enabled:active:scale-(--within-press-scale) enabled:active:duration-75 motion-reduce:active:scale-100 data-pressed:bg-primary data-pressed:text-primary-fg data-pressed:shadow-primary data-disabled:cursor-not-allowed data-disabled:opacity-50", className),
    ...props
  });
}
function ToggleGroup({ className, ...props }) {
  return /* @__PURE__ */ jsx18(SdkToggleGroup, {
    className: cn("inline-flex items-center gap-1.5", className),
    ...props
  });
}
// src/components/tooltip.tsx
import {
  createTooltipController,
  Tooltip as SdkTooltip,
  TooltipArrow as SdkTooltipArrow,
  TooltipContent as SdkTooltipContent,
  TooltipShortcut as SdkTooltipShortcut,
  TooltipTrigger as SdkTooltipTrigger
} from "@ui-sdk/react/tooltip";
import {
  createContext,
  useCallback as useCallback3,
  useContext,
  useEffect as useEffect2,
  useId,
  useLayoutEffect as useLayoutEffect2,
  useMemo,
  useRef as useRef3,
  useState as useState3
} from "react";
import { jsx as jsx19, jsxs as jsxs9, Fragment as Fragment3 } from "react/jsx-runtime";
"use client";
function TooltipArrow({ className, ...props }) {
  return /* @__PURE__ */ jsx19(SdkTooltipArrow, {
    className: cn(className),
    ...props
  });
}
function TooltipShortcut({ className, ...props }) {
  return /* @__PURE__ */ jsx19(SdkTooltipShortcut, {
    className: cn("ml-1.5 inline-flex items-center font-mono text-[10px] opacity-65", className),
    ...props
  });
}
function TooltipContent({
  className,
  arrow = true,
  sideOffset,
  collisionPadding = 10,
  arrowPadding = 10,
  children,
  ...props
}) {
  const resolvedSideOffset = sideOffset ?? (arrow ? 8 : 6);
  return /* @__PURE__ */ jsx19(SdkTooltipContent, {
    sideOffset: resolvedSideOffset,
    collisionPadding,
    arrowPadding,
    className: cn("isolate z-50 overflow-visible rounded-lg border border-transparent bg-transparent px-2.5 py-1.5 text-[11px] font-medium leading-snug text-primary-fg", className),
    ...props,
    children: typeof children === "function" ? (state) => /* @__PURE__ */ jsxs9(Fragment3, {
      children: [
        /* @__PURE__ */ jsx19(PopupBubble, {
          tone: "tooltip",
          arrow
        }),
        children(state)
      ]
    }) : /* @__PURE__ */ jsxs9(Fragment3, {
      children: [
        /* @__PURE__ */ jsx19(PopupBubble, {
          tone: "tooltip",
          arrow
        }),
        children
      ]
    })
  });
}
var TooltipGroupContext = createContext(null);
function TooltipGroup({
  children,
  side = "top",
  align = "center",
  sideOffset,
  alignOffset,
  collisionPadding = 10,
  arrowPadding = 10,
  arrow = true,
  anchor = "trigger",
  delay = 250,
  closeDelay = 100,
  disabled = false,
  contentClassName
}) {
  const [controller] = useState3(() => createTooltipController());
  const triggersRef = useRef3(new Set);
  const contentRef = useRef3(null);
  const isOpenRef = useRef3(false);
  const prevPayloadIdRef = useRef3(null);
  const switchTimerRef = useRef3(null);
  const [activePayload, setActivePayload] = useState3(undefined);
  const [switching, setSwitching] = useState3(false);
  const registerTrigger = useCallback3((el) => {
    triggersRef.current.add(el);
  }, []);
  const unregisterTrigger = useCallback3((el) => {
    triggersRef.current.delete(el);
  }, []);
  const groupAnchor = useMemo(() => {
    if (anchor !== "group")
      return;
    return {
      getBoundingClientRect() {
        let left = Number.POSITIVE_INFINITY;
        let top = Number.POSITIVE_INFINITY;
        let right = Number.NEGATIVE_INFINITY;
        let bottom = Number.NEGATIVE_INFINITY;
        for (const el of triggersRef.current) {
          const r = el.getBoundingClientRect();
          if (r.width === 0 && r.height === 0)
            continue;
          if (r.left < left)
            left = r.left;
          if (r.top < top)
            top = r.top;
          if (r.right > right)
            right = r.right;
          if (r.bottom > bottom)
            bottom = r.bottom;
        }
        if (!Number.isFinite(left)) {
          return {
            left: 0,
            top: 0,
            right: 0,
            bottom: 0,
            width: 0,
            height: 0,
            x: 0,
            y: 0,
            toJSON() {
              return this;
            }
          };
        }
        const width = right - left;
        const height = bottom - top;
        return {
          left,
          top,
          right,
          bottom,
          width,
          height,
          x: left,
          y: top,
          toJSON() {
            return this;
          }
        };
      }
    };
  }, [anchor]);
  const updateGroupArrowPosition = useCallback3(() => {
    if (anchor !== "group")
      return;
    const contentEl = contentRef.current;
    const triggerEl = activePayload?.getTriggerEl();
    if (!contentEl || !triggerEl)
      return;
    const contentRect = contentEl.getBoundingClientRect();
    const triggerRect = triggerEl.getBoundingClientRect();
    if (contentRect.width === 0 && contentRect.height === 0)
      return;
    const resolvedSide = contentEl.getAttribute("data-side") ?? "top";
    const isVertical = resolvedSide === "top" || resolvedSide === "bottom";
    if (isVertical) {
      const target = triggerRect.left + triggerRect.width / 2 - contentRect.left;
      const max = Math.max(arrowPadding, contentRect.width - arrowPadding);
      const clamped = Math.min(Math.max(target, arrowPadding), max);
      contentEl.style.setProperty("--within-group-arrow-pos", `${clamped}px`);
    } else {
      const target = triggerRect.top + triggerRect.height / 2 - contentRect.top;
      const max = Math.max(arrowPadding, contentRect.height - arrowPadding);
      const clamped = Math.min(Math.max(target, arrowPadding), max);
      contentEl.style.setProperty("--within-group-arrow-pos", `${clamped}px`);
    }
  }, [anchor, activePayload, arrowPadding]);
  useLayoutEffect2(() => {
    if (anchor !== "group" || !activePayload)
      return;
    updateGroupArrowPosition();
    const frame = requestAnimationFrame(updateGroupArrowPosition);
    return () => cancelAnimationFrame(frame);
  }, [anchor, activePayload, updateGroupArrowPosition]);
  useEffect2(() => {
    return () => {
      if (switchTimerRef.current)
        clearTimeout(switchTimerRef.current);
    };
  }, []);
  const ctx = useMemo(() => ({ controller, registerTrigger, unregisterTrigger }), [controller, registerTrigger, unregisterTrigger]);
  const resolvedSideOffset = sideOffset ?? (arrow ? 8 : 6);
  return /* @__PURE__ */ jsxs9(TooltipGroupContext.Provider, {
    value: ctx,
    children: [
      children,
      /* @__PURE__ */ jsx19(SdkTooltip, {
        controller,
        delay,
        closeDelay,
        disabled,
        onOpenChange: (open) => {
          isOpenRef.current = open;
          if (!open) {
            prevPayloadIdRef.current = null;
            setSwitching(false);
          }
        },
        onPayloadChange: (rawPayload) => {
          const next = rawPayload;
          const prevId = prevPayloadIdRef.current;
          if (isOpenRef.current && prevId && next && next.id !== prevId) {
            setSwitching(true);
            if (switchTimerRef.current)
              clearTimeout(switchTimerRef.current);
            switchTimerRef.current = setTimeout(() => {
              setSwitching(false);
            }, 220);
          } else {
            setSwitching(false);
          }
          prevPayloadIdRef.current = next?.id ?? null;
          setActivePayload(next);
        },
        children: /* @__PURE__ */ jsx19(SdkTooltipContent, {
          ref: contentRef,
          side,
          align,
          sideOffset: resolvedSideOffset,
          ...alignOffset !== undefined ? { alignOffset } : {},
          collisionPadding,
          arrowPadding,
          ...groupAnchor !== undefined ? { anchor: groupAnchor } : {},
          "data-group-arrow": anchor === "group" ? "" : undefined,
          "data-switching": switching ? "" : undefined,
          className: cn("isolate z-50 overflow-visible rounded-lg border border-transparent bg-transparent px-2.5 py-1.5 text-[11px] font-medium leading-snug text-primary-fg", contentClassName),
          children: (state) => {
            const payload = state.payload;
            return /* @__PURE__ */ jsxs9(Fragment3, {
              children: [
                /* @__PURE__ */ jsx19(PopupBubble, {
                  tone: "tooltip",
                  arrow
                }),
                payload ? /* @__PURE__ */ jsxs9(Fragment3, {
                  children: [
                    payload.content,
                    payload.shortcut ? /* @__PURE__ */ jsx19(TooltipShortcut, {
                      shortcut: payload.shortcut
                    }) : null
                  ]
                }) : null
              ]
            });
          }
        })
      })
    ]
  });
}
function TooltipGroupTrigger({
  tooltip,
  shortcut,
  id: explicitId,
  ref,
  ...props
}) {
  const ctx = useContext(TooltipGroupContext);
  if (!ctx) {
    throw new Error("TooltipGroupTrigger must be used inside a TooltipGroup");
  }
  const generatedId = useId();
  const id = explicitId ?? generatedId;
  const elRef = useRef3(null);
  const setRef = useCallback3((node) => {
    if (elRef.current && elRef.current !== node) {
      ctx.unregisterTrigger(elRef.current);
    }
    elRef.current = node;
    if (node) {
      ctx.registerTrigger(node);
    }
    if (typeof ref === "function") {
      ref(node);
    } else if (ref && "current" in ref) {
      ref.current = node;
    }
  }, [ctx, ref]);
  useEffect2(() => {
    return () => {
      if (elRef.current) {
        ctx.unregisterTrigger(elRef.current);
        elRef.current = null;
      }
    };
  }, [ctx]);
  const payload = useMemo(() => ({
    id,
    content: tooltip,
    shortcut,
    getTriggerEl: () => elRef.current
  }), [id, tooltip, shortcut]);
  return /* @__PURE__ */ jsx19(SdkTooltipTrigger, {
    ref: setRef,
    controller: ctx.controller,
    payload,
    ...props
  });
}
export {
  AccountMenu,
  Alert,
  Badge,
  Button,
  Card,
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
  SdkDialog as Dialog,
  DialogBackdrop,
  SdkDialogClose as DialogClose,
  DialogContent,
  DialogDescription,
  SdkDialogShortcut as DialogShortcut,
  DialogTitle,
  SdkDialogTrigger as DialogTrigger,
  EmptyState,
  Input,
  InputClear,
  InputGroup,
  Kbd,
  SdkPopover as Popover,
  PopoverArrow,
  SdkPopoverClose as PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  SdkPopoverTrigger as PopoverTrigger,
  SearchInput,
  SegmentedControl,
  SegmentedControlIndicator,
  SegmentedControlItem,
  SdkSelect as Select,
  SelectContent,
  SelectItem,
  SdkSelectItemIndicator as SelectItemIndicator,
  SelectLabel,
  SelectTrigger,
  SdkSelectValue as SelectValue,
  Separator,
  Switch,
  SwitchThumb,
  Tabs,
  TabsIndicator,
  TabsList,
  TabsPanel,
  TabsTab,
  ThemeToggle,
  Toggle,
  ToggleGroup,
  SdkToggleIcon as ToggleIcon,
  SdkTooltip as Tooltip,
  TooltipArrow,
  TooltipContent,
  TooltipGroup,
  TooltipGroupTrigger,
  TooltipShortcut,
  SdkTooltipTrigger as TooltipTrigger,
  WITHIN_MARK_PATH,
  WITHIN_MARK_VIEWBOX,
  WITHIN_WORDMARK_PATH,
  WITHIN_WORDMARK_VIEWBOX,
  WithinDot,
  WithinMark,
  WithinWordmark,
  applyWithinTheme,
  applyWithinThemePreference,
  cn,
  createCollapsibleController,
  createInputController,
  createSegmentedControlController,
  createTabsController,
  createTooltipController,
  readWithinTheme,
  readWithinThemePreference,
  useWithinTheme
};
