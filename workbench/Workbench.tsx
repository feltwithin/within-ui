import {
  AccountMenu,
  Alert,
  Avatar,
  Badge,
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  Button,
  Card,
  CardStack,
  Checkbox,
  CheckboxGroup,
  CheckboxRow,
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
  ConfirmDialog,
  createToaster,
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
  EmptyState,
  Field,
  FieldDescription,
  FieldLabel,
  FileUpload,
  FormattingBar,
  FormRow,
  IconButton,
  Input,
  Kbd,
  LayeredCard,
  Menu,
  MenuCheckboxItem,
  MenuContent,
  MenuGroup,
  MenuGroupLabel,
  MenuItem,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuTrigger,
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
  ProgressBar,
  ProgressRing,
  ResizableSidebar,
  SearchInput,
  SegmentedControl,
  SegmentedControlItem,
  Select,
  SelectContent,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
  Separator,
  SettingsSidebar,
  SettingsSidebarGroup,
  SettingsSidebarItem,
  SettingsSidebarNav,
  SettingsSidebarPanel,
  SortableTree,
  type SortableTreeItemData,
  StackedProgressBar,
  StatusBanner,
  Switch,
  Tabs,
  TabsList,
  TabsPanel,
  TabsTab,
  Textarea,
  Toast,
  ToastAction,
  ToastDescription,
  ToastRegion,
  ToastTitle,
  Toggle,
  ToggleGroup,
  ToolbarButton,
  ToolbarSeparator,
  Tooltip,
  TooltipContent,
  TooltipGroup,
  TooltipGroupTrigger,
  TooltipShortcut,
  TooltipTrigger,
  useWithinTheme,
  WITHIN_MARK_PATH,
  WITHIN_MARK_VIEWBOX,
  WITHIN_WORDMARK_PATH,
  WITHIN_WORDMARK_VIEWBOX,
  WithinDot,
  WithinMark,
  WithinWordmark,
  type AlertTone,
  type BadgeTone,
  type ButtonVariant,
  type WithinDotTone,
} from '../src/index'
import { useState, type ReactNode } from 'react'

type ViewMode = 'paper' | 'ink' | 'split'

const SURFACE_SWATCHES = [
  { name: 'Canvas', token: '--within-canvas', bg: 'bg-canvas' },
  { name: 'Surface', token: '--within-surface', bg: 'bg-surface' },
  { name: 'Raised', token: '--within-surface-raised', bg: 'bg-surface-raised' },
  { name: 'Well', token: '--within-well', bg: 'bg-well' },
  { name: 'Primary', token: '--within-primary-bg', bg: 'bg-primary', invert: true },
  { name: 'Accent', token: '--within-accent', bg: 'bg-accent', invert: true },
]

const BUTTON_VARIANTS: { variant: ButtonVariant; label: string }[] = [
  { variant: 'primary', label: 'Primary' },
  { variant: 'secondary', label: 'Secondary' },
  { variant: 'outline', label: 'Outline' },
  { variant: 'accent', label: 'Accent' },
  { variant: 'pill', label: 'Pill' },
  { variant: 'ghost', label: 'Ghost' },
  { variant: 'success', label: 'Success' },
  { variant: 'warning', label: 'Warning' },
  { variant: 'danger', label: 'Danger' },
  { variant: 'info', label: 'Info' },
]

const BADGE_TONES: BadgeTone[] = ['neutral', 'accent', 'success', 'warning', 'danger', 'info']
const DOT_TONES: WithinDotTone[] = ['ink', 'accent', 'success', 'warning', 'danger', 'info']
const ALERT_TONES: { tone: AlertTone; label: string }[] = [
  { tone: 'info', label: 'Metadata note or quiet status update.' },
  { tone: 'success', label: 'Capture verified and ready for catalog.' },
  { tone: 'warning', label: 'Pending review before publishing.' },
  { tone: 'danger', label: 'Action failed or requires destructive confirmation.' },
]

function BentoTile({
  title,
  meta,
  className = '',
  children,
}: {
  title: string
  meta: string
  className?: string
  children: ReactNode
}) {
  return (
    <Card className={`flex flex-col gap-3.5 p-4 ${className}`}>
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-xs font-medium tracking-[-0.01em] text-ink">{title}</h3>
        <span className="font-mono text-[10px] text-ink-subtle">{meta}</span>
      </div>
      {children}
    </Card>
  )
}

function GridGroup({
  title,
  meta,
  compact,
  children,
}: {
  title: string
  meta?: string
  compact: boolean
  children: ReactNode
}) {
  return (
    <section className="space-y-2.5">
      <div className="flex items-baseline justify-between gap-2 px-0.5">
        <h2 className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-ink-subtle">
          {title}
        </h2>
        {meta && <span className="font-mono text-[10px] text-ink-subtle/80">{meta}</span>}
      </div>
      <div className={compact ? 'grid grid-cols-1 gap-3' : 'grid grid-cols-1 gap-3 lg:grid-cols-12'}>
        {children}
      </div>
    </section>
  )
}

const BRAND_SVG_SNIPPETS = {
  wordmark: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${WITHIN_WORDMARK_VIEWBOX}" fill="currentColor"><path d="${WITHIN_WORDMARK_PATH}" /></svg>`,
  mark: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${WITHIN_MARK_VIEWBOX}" fill="currentColor"><path d="${WITHIN_MARK_PATH}" /></svg>`,
} as const

interface DemoStackCard {
  id: string
  tag: string
  front: string
  back: string
  recall: number
}

const INITIAL_TREE: (SortableTreeItemData & { count: number })[] = [
  { id: 'algorithms', label: 'Algorithms', depth: 0, count: 14 },
  { id: 'graphs', label: 'Graph Theory', depth: 1, count: 6 },
  { id: 'systems', label: 'Distributed Systems', depth: 0, count: 9 },
  { id: 'chemistry', label: 'Organic Chemistry', depth: 0, count: 12 },
]

const INITIAL_STACK_CARDS: DemoStackCard[] = [
  {
    id: 'card-1',
    tag: 'Algorithms',
    front: 'Time complexity of Dijkstra with a binary heap?',
    back: 'O((V + E) log V) — each vertex is extracted once and each edge relaxes at most once.',
    recall: 92,
  },
  {
    id: 'card-2',
    tag: 'Systems',
    front: 'Why must a Raft leader hold all committed entries?',
    back: 'The election restriction ensures log completeness so committed entries are never overwritten.',
    recall: 74,
  },
  {
    id: 'card-3',
    tag: 'Chemistry',
    front: 'Which hybridization yields a 109.5° bond angle?',
    back: 'sp³ hybridization — four equivalent orbitals pointing to tetrahedron vertices.',
    recall: 61,
  },
  {
    id: 'card-4',
    tag: 'Design',
    front: 'How do tactile surfaces read cleanly in Paper and Ink?',
    back: 'Crisp hairline rings paired with tight drops rather than wide, blurry shadows.',
    recall: 88,
  },
]

function WorkbenchGrid({
  disabled,
  compact,
  copiedToken,
  onCopyToken,
}: {
  disabled: boolean
  compact: boolean
  copiedToken: string | null
  onCopyToken: (token: string) => void
}) {
  const [toaster] = useState(() => createToaster())
  const [search, setSearch] = useState('')
  const [text, setText] = useState('Monochrome Paper')
  const [notes, setNotes] = useState('Quiet, layered surfaces with clear hierarchy.')
  const [codeText, setCodeText] = useState('.card {\n  font-family: var(--within-font-sans);\n  line-height: 1.5;\n}')
  const [voice, setVoice] = useState('paper')
  const [density, setDensity] = useState('editorial')
  const [sizeSeg, setSizeSeg] = useState('all')
  const [tags, setTags] = useState<string[]>(['paper', 'tactile'])
  const [checkedFlags, setCheckedFlags] = useState<string[]>(['bury', 'fuzz'])
  const [goalPct, setGoalPct] = useState(72)
  const [localFirst, setLocalFirst] = useState(true)
  const [quietMotion, setQuietMotion] = useState(false)
  const [menuPinned, setMenuPinned] = useState(true)
  const [menuSort, setMenuSort] = useState('due')
  const [lastMenuAction, setLastMenuAction] = useState('idle')
  const [confirmCount, setConfirmCount] = useState(0)
  const [showBanner, setShowBanner] = useState(false)
  const [tree, setTree] = useState(INITIAL_TREE)
  const [stackCards, setStackCards] = useState(INITIAL_STACK_CARDS)
  const [dndLog, setDndLog] = useState('Drag sidebar rows to reorder/nest, or drag a card onto a deck.')
  const [copiedAsset, setCopiedAsset] = useState<'wordmark' | 'mark' | null>(null)

  function simulatePending() {
    return new Promise<void>((resolve) => {
      window.setTimeout(resolve, 900)
    })
  }

  async function copyBrandSvg(asset: 'wordmark' | 'mark') {
    try {
      await navigator.clipboard.writeText(BRAND_SVG_SNIPPETS[asset])
      setCopiedAsset(asset)
      window.setTimeout(() => setCopiedAsset(null), 1200)
    } catch {}
  }

  return (
    <div className="space-y-8">
      <GridGroup title="Foundations" meta="brand · tokens · type" compact={compact}>
        <BentoTile
          title="Brand Kit"
          meta="wordmark · symbol · polarity · assets"
          className={compact ? '' : 'lg:col-span-12'}
        >
          <div className={compact ? 'grid grid-cols-1 gap-3' : 'grid grid-cols-1 gap-3 lg:grid-cols-12'}>
            <div
              className={`flex flex-col justify-between gap-4 rounded-xl border border-border bg-surface-subtle p-4 ${
                compact ? '' : 'lg:col-span-7'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.06em] text-ink-subtle">
                  01 / Primary Wordmark
                </span>
                <span className="font-mono text-[10px] text-ink-subtle">2.60:1 · currentColor</span>
              </div>

              <div className="flex min-h-[124px] items-center justify-center rounded-lg border border-dashed border-border-strong bg-surface px-6 py-8">
                <WithinWordmark className="h-14 text-ink sm:h-16" />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] text-ink-muted">
                  Integrated W-figure wordmark. Keep clearspace equal to the dot height.
                </span>
                <div className="flex flex-wrap items-center gap-1.5">
                  <Button
                    variant="secondary"
                    size="xs"
                    disabled={disabled}
                    onClick={() => copyBrandSvg('wordmark')}
                  >
                    {copiedAsset === 'wordmark' ? 'Copied SVG' : 'Copy SVG'}
                  </Button>
                  <Button
                    variant="outline"
                    size="xs"
                    render={<a href="/brand/within-wordmark.svg" download="within-wordmark.svg" />}
                  >
                    SVG
                  </Button>
                  <Button
                    variant="outline"
                    size="xs"
                    render={<a href="/brand/within-wordmark.png" download="within-wordmark.png" />}
                  >
                    PNG
                  </Button>
                </div>
              </div>
            </div>

            <div
              className={`flex flex-col justify-between gap-4 rounded-xl border border-border bg-surface-subtle p-4 ${
                compact ? '' : 'lg:col-span-5'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.06em] text-ink-subtle">
                  02 / Symbol Mark
                </span>
                <span className="font-mono text-[10px] text-ink-subtle">1.46:1 · icon / favicon</span>
              </div>

              <div className="flex min-h-[124px] items-center justify-center rounded-lg border border-dashed border-border-strong bg-surface px-6 py-7">
                <WithinMark className="h-16 text-ink" />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] text-ink-muted">
                  Standalone mark for favicons, avatars, and tight chrome.
                </span>
                <div className="flex flex-wrap items-center gap-1.5">
                  <Button
                    variant="secondary"
                    size="xs"
                    disabled={disabled}
                    onClick={() => copyBrandSvg('mark')}
                  >
                    {copiedAsset === 'mark' ? 'Copied SVG' : 'Copy SVG'}
                  </Button>
                  <Button
                    variant="outline"
                    size="xs"
                    render={<a href="/brand/within-mark.svg" download="within-mark.svg" />}
                  >
                    SVG
                  </Button>
                  <Button
                    variant="outline"
                    size="xs"
                    render={<a href="/brand/within-mark.png" download="within-mark.png" />}
                  >
                    PNG
                  </Button>
                </div>
              </div>
            </div>
          </div>

          <div className={compact ? 'grid grid-cols-1 gap-3' : 'grid grid-cols-1 gap-3 md:grid-cols-3'}>
            <div className="flex flex-col justify-between gap-3 rounded-xl border border-black/10 bg-[#fafafa] p-4 text-[#171717]">
              <div className="flex items-center justify-between font-mono text-[10px] text-[#737373]">
                <span>Paper Polarity</span>
                <span>#171717 on #fafafa</span>
              </div>
              <div className="flex items-center justify-between gap-4 py-2">
                <WithinWordmark className="h-8 text-[#171717]" />
                <WithinMark className="h-7 text-[#171717]" />
              </div>
              <div className="flex items-center gap-2 font-mono text-[10px] text-[#737373]">
                <a
                  href="/brand/within-wordmark-paper.svg"
                  download="within-wordmark-paper.svg"
                  className="underline decoration-black/20 underline-offset-2 hover:text-[#171717]"
                >
                  wordmark-paper.svg
                </a>
                <span>·</span>
                <a
                  href="/brand/within-mark-paper.svg"
                  download="within-mark-paper.svg"
                  className="underline decoration-black/20 underline-offset-2 hover:text-[#171717]"
                >
                  mark-paper.svg
                </a>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-3 rounded-xl border border-white/12 bg-[#080808] p-4 text-[#fafafa]">
              <div className="flex items-center justify-between font-mono text-[10px] text-[#a3a3a3]">
                <span>Ink Polarity</span>
                <span>#fafafa on #080808</span>
              </div>
              <div className="flex items-center justify-between gap-4 py-2">
                <WithinWordmark className="h-8 text-[#fafafa]" />
                <WithinMark className="h-7 text-[#fafafa]" />
              </div>
              <div className="flex items-center gap-2 font-mono text-[10px] text-[#a3a3a3]">
                <a
                  href="/brand/within-wordmark-ink.svg"
                  download="within-wordmark-ink.svg"
                  className="underline decoration-white/25 underline-offset-2 hover:text-[#fafafa]"
                >
                  wordmark-ink.svg
                </a>
                <span>·</span>
                <a
                  href="/brand/within-wordmark-ink.png"
                  download="within-wordmark-ink.png"
                  className="underline decoration-white/25 underline-offset-2 hover:text-[#fafafa]"
                >
                  wordmark-ink.png
                </a>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-3 rounded-xl border border-border bg-surface-subtle p-4">
              <div className="flex items-center justify-between font-mono text-[10px] text-ink-subtle">
                <span>App Icons & Scale</span>
                <span>min 16px mark · 20px wordmark</span>
              </div>
              <div className="flex items-end gap-3 py-1">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#080808] text-[#fafafa] shadow-card">
                  <WithinMark className="h-6 text-[#fafafa]" />
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-black/10 bg-[#fafafa] text-[#171717] shadow-card">
                  <WithinMark className="h-5 text-[#171717]" />
                </div>
                <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary text-primary-fg">
                  <WithinMark className="h-4 text-primary-fg" />
                </div>
                <div className="flex h-6 w-6 items-center justify-center rounded border border-border bg-surface text-ink">
                  <WithinMark className="h-3 text-ink" />
                </div>
              </div>
              <div className="flex items-center justify-between font-mono text-[10px] text-ink-subtle">
                <span>Monochrome only · no outlines or gradients</span>
                <a
                  href="/brand/within-favicon.svg"
                  download="within-favicon.svg"
                  className="underline decoration-border-strong underline-offset-2 hover:text-ink"
                >
                  favicon.svg
                </a>
              </div>
            </div>
          </div>
        </BentoTile>

        <BentoTile
          title="Surfaces & Tokens"
          meta="click to copy var()"
          className={compact ? '' : 'lg:col-span-12'}
        >
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
            {SURFACE_SWATCHES.map((swatch) => (
              <button
                key={swatch.token}
                type="button"
                onClick={() => onCopyToken(swatch.token)}
                className="group cursor-pointer text-left"
              >
                <div
                  className={`flex h-12 items-end justify-between rounded-lg border border-transparent p-2 shadow-card transition-[box-shadow,scale] duration-150 ease-out group-hover:shadow-card-hover group-active:scale-(--within-press-scale) motion-reduce:group-active:scale-100 ${swatch.bg}`}
                >
                  <span
                    className={`font-mono text-[10px] ${
                      swatch.invert ? 'text-primary-fg/85' : 'text-ink-subtle'
                    }`}
                  >
                    {copiedToken === swatch.token ? 'Copied' : swatch.name}
                  </span>
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      swatch.invert ? 'bg-primary-fg/80' : 'bg-ink/35'
                    }`}
                  />
                </div>
              </button>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-border pt-2.5 text-xs">
            <span className="text-ink">ink primary</span>
            <span className="text-ink-muted">ink-muted secondary</span>
            <span className="text-ink-subtle">ink-subtle metadata</span>
            <span className="ml-auto inline-flex items-center gap-2 font-mono text-[10px] text-ink-subtle">
              <span className="h-2.5 w-2.5 rounded-sm border border-border bg-surface" />
              border
              <span className="h-2.5 w-2.5 rounded-sm border border-border-strong bg-surface" />
              border-strong
            </span>
          </div>
        </BentoTile>

        <BentoTile
          title="Typography"
          meta="Recoleta · Allo · JetBrains Mono"
          className={compact ? '' : 'lg:col-span-12'}
        >
          <div className={`grid items-baseline gap-5 ${compact ? 'grid-cols-1' : 'sm:grid-cols-3'}`}>
            <div>
              <div className="font-mono text-[10px] text-ink-subtle">
                Display · Recoleta 500–600 · 32px+
              </div>
              <p className="within-display mt-1.5 text-[2rem] text-ink">Quiet tactile craft.</p>
            </div>
            <div>
              <div className="font-mono text-[10px] text-ink-subtle">
                Headings &amp; Nav · Allo 600 · ROND 12
              </div>
              <p className="within-heading mt-1.5 text-lg text-ink">
                Clear hierarchy without serif clutter.
              </p>
            </div>
            <div>
              <div className="font-mono text-[10px] text-ink-subtle">
                Body &amp; Dense UI · Allo 400 · ROND 8
              </div>
              <p className="mt-1.5 text-[0.9375rem] leading-[1.55] text-ink-muted text-pretty">
                Restrained roundness grounds Recoleta and keeps dense software crisp and legible.
              </p>
            </div>
          </div>

          <div
            className={`grid items-start gap-5 border-t border-border pt-4 ${compact ? 'grid-cols-1' : 'sm:grid-cols-3'}`}
          >
            <div>
              <div className="font-mono text-[10px] text-ink-subtle">
                Playful Accents · Allo 500–700 · ROND 80
              </div>
              <div className="mt-2 flex flex-wrap items-center gap-1.5">
                <Badge tone="accent">New release</Badge>
                <Badge tone="success">Ready</Badge>
                <Badge tone="info">Tip</Badge>
                <span className="within-playful text-xs font-semibold text-ink-muted">
                  Softness saved for accents.
                </span>
              </div>
            </div>
            <div>
              <div className="font-mono text-[10px] text-ink-subtle">
                Data &amp; Metrics · Allo tnum · ROND 8
              </div>
              <div className="within-data mt-1.5 space-y-0.5 text-sm font-medium leading-[1.45] text-ink">
                <div>18.96:1 Paper · 18.89:1 Ink</div>
                <div className="text-ink-muted">$1,240.00 · 00:42.8s · 99.94%</div>
              </div>
            </div>
            <div>
              <div className="font-mono text-[10px] text-ink-subtle">Mono · Tabular</div>
              <p className="mt-1.5 font-mono text-xs leading-[1.55] tabular-nums text-ink-muted">
                canvas oklch(0.985 0 0) · 18.96:1
                <br />
                ink oklch(0.135 0 0) · 18.89:1
              </p>
            </div>
          </div>
        </BentoTile>
      </GridGroup>

      <GridGroup title="Actions" meta="buttons · icons · toolbar" compact={compact}>
        <BentoTile
          title="Buttons"
          meta="10 variants · 3 sizes · pending"
          className={compact ? '' : 'lg:col-span-7'}
        >
          <div className="flex flex-wrap items-center gap-1.5">
            {BUTTON_VARIANTS.map(({ variant, label }) => (
              <Button
                key={variant}
                variant={variant}
                size="sm"
                disabled={disabled}
                focusableWhenDisabled
              >
                {label}
              </Button>
            ))}
          </div>
          <Separator />
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <Button variant="primary" size="xs" disabled={disabled} focusableWhenDisabled>
                XS
              </Button>
              <Button variant="primary" size="sm" disabled={disabled} focusableWhenDisabled>
                SM
              </Button>
              <Button variant="primary" size="md" disabled={disabled} focusableWhenDisabled>
                MD
              </Button>
              <Button
                variant="secondary"
                size="sm"
                disabled={disabled}
                focusableWhenDisabled
                pendingAnnouncement="Running action"
                onClick={simulatePending}
              >
                <span data-show="idle">Test pending</span>
                <span data-show="pending">Working…</span>
              </Button>
            </div>
            <Button variant="secondary" size="xs" disabled focusableWhenDisabled>
              Disabled
            </Button>
          </div>
        </BentoTile>

        <BentoTile
          title="Icon Buttons & Formatting Toolbar"
          meta="sizes · shapes · roving tabindex"
          className={compact ? '' : 'lg:col-span-5'}
        >
          <div className="flex flex-wrap items-center gap-2">
            <IconButton aria-label="Add item" size="xs" variant="outline" disabled={disabled}>
              +
            </IconButton>
            <IconButton aria-label="Edit item" size="sm" variant="secondary" disabled={disabled}>
              ✎
            </IconButton>
            <IconButton
              aria-label="More options"
              size="md"
              variant="outline"
              shape="round"
              disabled={disabled}
            >
              ⋯
            </IconButton>
            <IconButton aria-label="Delete item" size="sm" variant="danger" disabled={disabled}>
              ×
            </IconButton>
          </div>
          <Separator />
          <FormattingBar aria-label="Note formatting" disabled={disabled}>
            <Toggle aria-label="Bold" className="min-h-7 px-2 text-xs">
              B
            </Toggle>
            <Toggle aria-label="Italic" className="min-h-7 px-2 text-xs italic">
              I
            </Toggle>
            <Toggle aria-label="Underline" className="min-h-7 px-2 text-xs underline">
              U
            </Toggle>
            <ToolbarSeparator />
            <ToolbarButton>Math</ToolbarButton>
            <ToolbarButton>Cloze</ToolbarButton>
            <ToolbarSeparator />
            <ToolbarButton>Attach</ToolbarButton>
          </FormattingBar>
        </BentoTile>
      </GridGroup>

      <GridGroup title="Forms & Inputs" meta="inputs · selection · upload" compact={compact}>
        <BentoTile
          title="Text Inputs & Select"
          meta="well · focus · clear · select"
          className={compact ? '' : 'lg:col-span-6'}
        >
          <SearchInput
            aria-label="Search workbench"
            value={search}
            onValueChange={setSearch}
            placeholder="Search tokens, components, or states…"
            shortcut="⌘K"
            disabled={disabled}
          />
          <div className="grid gap-2.5 sm:grid-cols-2">
            <Input
              aria-label="Filled input"
              value={text}
              onValueChange={setText}
              disabled={disabled}
            />
            <Input aria-label="Empty input" placeholder="Empty placeholder state…" disabled={disabled} />
          </div>
          <Select
            items={[
              { value: 'paper', label: 'Paper Monochrome' },
              { value: 'ink', label: 'Ink High-Contrast' },
              { value: 'split', label: 'Dual Polarity' },
            ]}
            value={voice}
            onValueChange={(v) => typeof v === 'string' && setVoice(v)}
            disabled={disabled}
          >
            <SelectLabel className="sr-only">Palette mode</SelectLabel>
            <SelectTrigger className="min-h-9 w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="paper">Paper Monochrome</SelectItem>
              <SelectItem value="ink">Ink High-Contrast</SelectItem>
              <SelectItem value="split">Dual Polarity</SelectItem>
            </SelectContent>
          </Select>
        </BentoTile>

        <BentoTile
          title="Textarea & Form Rows"
          meta="autoResize · code · rows"
          className={compact ? '' : 'lg:col-span-6'}
        >
          <div className="grid gap-3 sm:grid-cols-2">
            <Field name="wb-notes" disabled={disabled}>
              <FieldLabel>Description</FieldLabel>
              <Textarea autoResize rows={2} value={notes} onValueChange={setNotes} />
              <FieldDescription>Grows automatically with content.</FieldDescription>
            </Field>
            <Field name="wb-code" disabled={disabled}>
              <FieldLabel>Template CSS</FieldLabel>
              <Textarea variant="code" rows={3} value={codeText} onValueChange={setCodeText} />
            </Field>
          </div>
          <div className="divide-y divide-border rounded-xl border border-border px-3">
            <FormRow
              label="Daily goal"
              description="Target completion percentage"
              htmlFor={compact ? undefined : 'wb-goal'}
              control={
                <Input
                  id={compact ? undefined : 'wb-goal'}
                  type="number"
                  disabled={disabled}
                  className="within-data w-20 text-right"
                  value={String(goalPct)}
                  onValueChange={(v) => setGoalPct(Math.max(0, Math.min(100, Number(v) || 0)))}
                />
              }
            />
            <FormRow
              label="Inline checkbox"
              control={<Checkbox aria-label="Inline checkbox" defaultChecked disabled={disabled} />}
            />
          </div>
        </BentoTile>

        <BentoTile
          title="Switches & Checkboxes"
          meta="boolean · grouped rows"
          className={compact ? '' : 'lg:col-span-6'}
        >
          <div className="space-y-2.5">
            <label className="flex cursor-pointer items-center justify-between gap-3 text-xs">
              <span>
                <span className="block font-medium text-ink">Checked switch</span>
                <span className="block text-[11px] text-ink-muted">Active primary fill & thumb</span>
              </span>
              <Switch checked={localFirst} onCheckedChange={setLocalFirst} disabled={disabled} />
            </label>
            <Separator />
            <label className="flex cursor-pointer items-center justify-between gap-3 text-xs">
              <span>
                <span className="block font-medium text-ink">Unchecked switch</span>
                <span className="block text-[11px] text-ink-muted">Track contrast on surface</span>
              </span>
              <Switch checked={quietMotion} onCheckedChange={setQuietMotion} disabled={disabled} />
            </label>
          </div>

          <div className="rounded-xl border border-border bg-surface-subtle p-1.5">
            <CheckboxGroup
              aria-label="Deck flags"
              value={checkedFlags}
              onValueChange={setCheckedFlags}
              disabled={disabled}
            >
              <CheckboxRow
                value="bury"
                label="Bury related siblings"
                description="Hold sibling cards until the next day."
              />
              <CheckboxRow
                value="fuzz"
                label="Fuzz review intervals"
                trailing={<Badge size="xs">FSRS</Badge>}
              />
            </CheckboxGroup>
          </div>
        </BentoTile>

        <BentoTile
          title="Segmented & Toggles"
          meta="sliding indicator · multi-select"
          className={compact ? '' : 'lg:col-span-6'}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <SegmentedControl
              aria-label="Density"
              value={density}
              onValueChange={(next) => next && setDensity(next)}
              disabled={disabled}
            >
              <SegmentedControlItem value="editorial">Editorial</SegmentedControlItem>
              <SegmentedControlItem value="compact">Compact</SegmentedControlItem>
              <SegmentedControlItem value="studio">Studio</SegmentedControlItem>
            </SegmentedControl>

            <SegmentedControl
              aria-label="Scheme filter"
              value={sizeSeg}
              onValueChange={(next) => next && setSizeSeg(next)}
              disabled={disabled}
            >
              <SegmentedControlItem value="all">All</SegmentedControlItem>
              <SegmentedControlItem value="dark">Dark</SegmentedControlItem>
              <SegmentedControlItem value="light">Light</SegmentedControlItem>
            </SegmentedControl>
          </div>

          <Separator />

          <ToggleGroup
            multiple
            aria-label="Traits"
            value={tags}
            onValueChange={setTags}
            disabled={disabled}
          >
            <Toggle value="paper">Paper</Toggle>
            <Toggle value="tactile">Tactile</Toggle>
            <Toggle value="mono">Mono</Toggle>
            <Toggle value="local">Local</Toggle>
          </ToggleGroup>
        </BentoTile>

        <BentoTile
          title="File Upload"
          meta="dropzone · paste · browse"
          className={compact ? '' : 'lg:col-span-12'}
        >
          <FileUpload
            multiple
            disabled={disabled}
            prompt="Drop .apkg, .csv, or media files here"
            hint="Or paste directly from your clipboard"
            browseLabel="Browse files"
          />
        </BentoTile>
      </GridGroup>

      <GridGroup title="Dialogs & Overlays" meta="modals · menus · popovers · tooltips" compact={compact}>
        <BentoTile
          title="Dialogs"
          meta={`modal · confirm · confirmed: ${confirmCount}`}
          className={compact ? '' : 'lg:col-span-4'}
        >
          <div className="flex flex-wrap items-center gap-2">
            <Dialog>
              <DialogTrigger render={<Button variant="secondary" size="sm" disabled={disabled} />}>
                Dialog
              </DialogTrigger>
              <DialogBackdrop />
              <DialogContent>
                <DialogTitle>Modal surface check</DialogTitle>
                <DialogDescription>
                  Verify backdrop dim, focus trap, Escape dismiss, and button hierarchy.
                </DialogDescription>
                <div className="mt-4 flex items-center justify-end gap-2">
                  <DialogClose render={<Button variant="ghost" size="sm" />}>Cancel</DialogClose>
                  <DialogClose render={<Button variant="primary" size="sm" />}>Confirm</DialogClose>
                </div>
              </DialogContent>
            </Dialog>

            <ConfirmDialog
              trigger={
                <Button variant="danger" size="sm" disabled={disabled}>
                  ConfirmDialog
                </Button>
              }
              title="Delete this deck?"
              description="This permanently removes 128 cards and their review history."
              confirmLabel="Delete"
              onConfirm={() => setConfirmCount((c) => c + 1)}
            />
          </div>
          <p className="text-[11px] leading-relaxed text-ink-muted">
            Standard modal dialogs and destructive alert-dialog confirmations with focus trapping.
          </p>
        </BentoTile>

        <BentoTile
          title="Menus"
          meta={`action: ${lastMenuAction}`}
          className={compact ? '' : 'lg:col-span-4'}
        >
          <div className="flex flex-wrap items-center gap-2">
            <Menu onAction={(v) => setLastMenuAction(v)}>
              <MenuTrigger
                render={<Button variant="secondary" size="sm" disabled={disabled} className="group" />}
              >
                <span>Dropdown menu</span>
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  className="h-3.5 w-3.5 shrink-0 text-ink-muted transition-transform duration-150 group-data-open:rotate-180"
                  aria-hidden="true"
                >
                  <path
                    d="M4.5 6.5L8 10l3.5-3.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </MenuTrigger>
              <MenuContent>
                <MenuGroup>
                  <MenuGroupLabel>Actions</MenuGroupLabel>
                  <MenuItem value="rename" shortcut="mod+r">
                    Rename
                  </MenuItem>
                  <MenuItem value="duplicate" shortcut="mod+d">
                    Duplicate
                  </MenuItem>
                  <MenuCheckboxItem
                    value="pin"
                    checked={menuPinned}
                    onCheckedChange={setMenuPinned}
                    closeOnSelect={false}
                  >
                    Pin to sidebar
                  </MenuCheckboxItem>
                </MenuGroup>
                <MenuSeparator />
                <MenuRadioGroup value={menuSort} onValueChange={setMenuSort}>
                  <MenuGroupLabel>Sort order</MenuGroupLabel>
                  <MenuRadioItem value="due">Due first</MenuRadioItem>
                  <MenuRadioItem value="alpha">Alphabetical</MenuRadioItem>
                </MenuRadioGroup>
                <MenuSeparator />
                <MenuItem value="delete" tone="danger">
                  Delete deck
                </MenuItem>
              </MenuContent>
            </Menu>

            <AccountMenu disabled={disabled} align="start" />
          </div>
          <p className="text-[11px] leading-relaxed text-ink-muted">
            Action menus with checkbox, radio, and danger items alongside the account menu.
          </p>
        </BentoTile>

        <BentoTile
          title="Popovers & Tooltips"
          meta="elevation · grouped"
          className={compact ? '' : 'lg:col-span-4'}
        >
          <div className="flex flex-wrap items-center gap-2">
            <Popover>
              <PopoverTrigger render={<Button variant="secondary" size="xs" disabled={disabled} />}>
                Popover
              </PopoverTrigger>
              <PopoverContent sideOffset={8}>
                <PopoverTitle>Floating overlay</PopoverTitle>
                <PopoverDescription>
                  Uses --within-overlay with crisp hairline border and layered drop.
                </PopoverDescription>
                <div className="mt-3 flex items-center justify-between gap-2">
                  <TooltipGroup anchor="group" side="top" delay={180} contentClassName="min-w-[104px] text-center">
                    <div className="inline-flex items-center gap-1">
                      <TooltipGroupTrigger
                        tooltip="Copy link"
                        shortcut="mod+c"
                        render={<Button variant="ghost" size="xs" />}
                      >
                        Copy
                      </TooltipGroupTrigger>
                      <TooltipGroupTrigger
                        tooltip="Share view"
                        shortcut="mod+shift+s"
                        render={<Button variant="ghost" size="xs" />}
                      >
                        Share
                      </TooltipGroupTrigger>
                    </div>
                  </TooltipGroup>
                  <PopoverClose render={<Button variant="primary" size="xs" />}>Done</PopoverClose>
                </div>
              </PopoverContent>
            </Popover>

            <Tooltip>
              <TooltipTrigger render={<Button variant="pill" size="xs" disabled={disabled} />}>
                Tooltip
              </TooltipTrigger>
              <TooltipContent>
                <span>Quick inspect</span>
                <TooltipShortcut>⌘I</TooltipShortcut>
              </TooltipContent>
            </Tooltip>

            <TooltipGroup
              anchor="group"
              side="top"
              align="start"
              delay={180}
              contentClassName="w-56 p-3"
            >
              <div className="inline-flex items-center gap-0.5 rounded-full bg-well p-0.5 shadow-control">
                <TooltipGroupTrigger
                  disabled={disabled}
                  tooltip={
                    <div className="space-y-0.5">
                      <div className="text-[12px] font-semibold">Capture timeline</div>
                      <div className="text-[11px] font-normal opacity-75">
                        Inspect scroll cadence, pauses, and keyframes in one view.
                      </div>
                    </div>
                  }
                  render={
                    <button
                      type="button"
                      aria-label="Capture timeline"
                      className="inline-flex h-6 items-center rounded-full px-2 text-[11px] font-medium text-ink-muted transition-colors hover:bg-surface-raised hover:text-ink disabled:opacity-50"
                    />
                  }
                >
                  Timeline
                </TooltipGroupTrigger>
                <TooltipGroupTrigger
                  disabled={disabled}
                  tooltip={
                    <div className="space-y-0.5">
                      <div className="text-[12px] font-semibold">Design tokens</div>
                      <div className="text-[11px] font-normal opacity-75">
                        Compare Paper and Ink surfaces, hairlines, and elevation.
                      </div>
                    </div>
                  }
                  render={
                    <button
                      type="button"
                      aria-label="Design tokens"
                      className="inline-flex h-6 items-center rounded-full px-2 text-[11px] font-medium text-ink-muted transition-colors hover:bg-surface-raised hover:text-ink disabled:opacity-50"
                    />
                  }
                >
                  Tokens
                </TooltipGroupTrigger>
              </div>
            </TooltipGroup>
          </div>
          <p className="text-[11px] leading-relaxed text-ink-muted">
            Anchored floating popovers, single tooltips, and shared-delay tooltip groups.
          </p>
        </BentoTile>
      </GridGroup>

      <GridGroup title="Navigation & Disclosure" meta="breadcrumbs · tabs · disclosure · sidebar" compact={compact}>
        <BentoTile
          title="Breadcrumb & Collapsible"
          meta="path · disclosure"
          className={compact ? '' : 'lg:col-span-6'}
        >
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink asButton onPress={() => setLastMenuAction('crumb:decks')}>
                  Decks
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink asButton onPress={() => setLastMenuAction('crumb:systems')}>
                  Systems
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Raft Consensus</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          <Separator />

          <Collapsible disabled={disabled}>
            <CollapsibleTrigger>Collapsible disclosure panel</CollapsibleTrigger>
            <CollapsiblePanel>
              Smooth height animation backed by @ui-sdk/react collapsible state.
            </CollapsiblePanel>
          </Collapsible>
        </BentoTile>

        <BentoTile
          title="Tabs"
          meta="horizontal panels"
          className={compact ? '' : 'lg:col-span-6'}
        >
          <Tabs defaultValue="states">
            <TabsList aria-label="Workbench tabs">
              <TabsTab value="states" disabled={disabled}>
                States
              </TabsTab>
              <TabsTab value="motion" disabled={disabled}>
                Motion
              </TabsTab>
              <TabsTab value="agents" disabled={disabled}>
                Agents
              </TabsTab>
            </TabsList>
            <TabsPanel value="states" className="pt-2.5 text-xs leading-relaxed text-ink-muted">
              Inspect idle, hover, focus-visible, active, checked, pending, and disabled without
              leaving the viewport.
            </TabsPanel>
            <TabsPanel value="motion" className="pt-2.5 text-xs leading-relaxed text-ink-muted">
              Ease-out <code className="font-mono text-[11px] text-ink">cubic-bezier(0.23, 1, 0.32, 1)</code>{' '}
              at 150–240ms with reduced-motion fallback.
            </TabsPanel>
            <TabsPanel value="agents" className="pt-2.5 text-xs leading-relaxed text-ink-muted">
              All interactive controls expose semantic roles via{' '}
              <code className="font-mono text-[11px] text-ink">@within/ui/agent</code>.
            </TabsPanel>
          </Tabs>
        </BentoTile>

        <BentoTile
          title="Vertical Tabs & SettingsSidebar"
          meta="orientation=vertical · grouped"
          className={compact ? '' : 'lg:col-span-12'}
        >
          <SettingsSidebar defaultValue="general">
            <SettingsSidebarNav aria-label="Settings sections" className={compact ? 'w-40' : 'w-52'}>
              <SettingsSidebarGroup label="Workspace">
                <SettingsSidebarItem value="general" disabled={disabled}>
                  General
                </SettingsSidebarItem>
                <SettingsSidebarItem
                  value="scheduling"
                  disabled={disabled}
                  trailing={<Badge size="xs">FSRS</Badge>}
                >
                  Scheduling
                </SettingsSidebarItem>
              </SettingsSidebarGroup>
              <SettingsSidebarGroup label="Account" divided>
                <SettingsSidebarItem value="profile" disabled={disabled}>
                  Profile
                </SettingsSidebarItem>
              </SettingsSidebarGroup>
            </SettingsSidebarNav>
            <SettingsSidebarPanel
              value="general"
              className="flex-1 rounded-xl border border-border bg-surface-subtle p-4 text-xs leading-relaxed text-ink-muted"
            >
              General workspace preferences: Paper/Ink polarity, keyboard shortcuts, and audio cues.
            </SettingsSidebarPanel>
            <SettingsSidebarPanel
              value="scheduling"
              className="flex-1 rounded-xl border border-border bg-surface-subtle p-4 text-xs leading-relaxed text-ink-muted"
            >
              FSRS target retention, daily new/review limits, and sibling burying.
            </SettingsSidebarPanel>
            <SettingsSidebarPanel
              value="profile"
              className="flex-1 rounded-xl border border-border bg-surface-subtle p-4 text-xs leading-relaxed text-ink-muted"
            >
              Connected devices, CLI sessions, and collection exports.
            </SettingsSidebarPanel>
          </SettingsSidebar>
        </BentoTile>
      </GridGroup>

      <GridGroup title="Data Display" meta="badges · avatars · cards · empty state" compact={compact}>
        <BentoTile
          title="Badges, Dots, Kbd & Avatars"
          meta="6 tones · 4 avatar sizes"
          className={compact ? '' : 'lg:col-span-6'}
        >
          <div className="flex flex-wrap items-center gap-1.5">
            {BADGE_TONES.map((tone) => (
              <Badge key={tone} tone={tone} size="sm">
                <WithinDot tone={tone === 'neutral' ? 'ink' : tone} size="xs" />
                {tone}
              </Badge>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {BADGE_TONES.map((tone) => (
              <Badge key={`${tone}-xs`} tone={tone} size="xs" mono className="uppercase">
                {tone}
              </Badge>
            ))}
          </div>
          <Separator />
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              {DOT_TONES.map((tone) => (
                <WithinDot key={tone} tone={tone} size="sm" />
              ))}
            </div>
            <div className="flex items-center gap-1">
              <Kbd>⌘</Kbd>
              <Kbd>K</Kbd>
              <Kbd>/</Kbd>
            </div>
            <div className="flex items-center gap-2">
              <Avatar name="Ada Lovelace" size="xs" />
              <Avatar name="Grace Hopper" size="sm" />
              <Avatar name="Alan Turing" size="md" />
              <Avatar name="Donald Knuth" size="lg" />
            </div>
          </div>
        </BentoTile>

        <BentoTile
          title="Cards & Empty State"
          meta="raised · well · frame"
          className={compact ? '' : 'lg:col-span-6'}
        >
          <div className="grid grid-cols-3 gap-2">
            <Card variant="raised" interactive className="p-2.5">
              <div className="text-[11px] font-medium text-ink">Raised</div>
              <div className="text-[10px] text-ink-subtle">Hoverable</div>
            </Card>
            <Card variant="well" className="p-2.5">
              <div className="text-[11px] font-medium text-ink">Well</div>
              <div className="text-[10px] text-ink-subtle">Recessed</div>
            </Card>
            <Card variant="frame" className="p-2.5">
              <div className="text-[11px] font-medium text-ink">Frame</div>
              <div className="text-[10px] text-ink-subtle">Deep shadow</div>
            </Card>
          </div>

          <EmptyState className="p-3.5 text-center text-xs">
            Empty state container with dashed border-strong on surface-subtle.
          </EmptyState>
        </BentoTile>
      </GridGroup>

      <GridGroup title="Feedback & Status" meta="alerts · toasts · banners · progress" compact={compact}>
        <BentoTile
          title="Alerts"
          meta="4 tones"
          className={compact ? '' : 'lg:col-span-6'}
        >
          <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
            {ALERT_TONES.map(({ tone, label }) => (
              <Alert key={tone} tone={tone} className="px-3 py-2 text-[11px]">
                {label}
              </Alert>
            ))}
          </div>
        </BentoTile>

        <BentoTile
          title="Toasts & Status Banner"
          meta="live notifications"
          className={compact ? '' : 'lg:col-span-6'}
        >
          <div className="flex flex-wrap items-center gap-2">
            <Button
              variant="secondary"
              size="xs"
              disabled={disabled}
              onClick={() =>
                toaster('Card suspended', {
                  description: 'Restorable from the deck browser.',
                  action: { label: 'Undo', onAction: () => toaster.success('Restored card') },
                })
              }
            >
              Trigger Toast
            </Button>
            <Button
              variant="outline"
              size="xs"
              disabled={disabled}
              onClick={() => toaster.success('Synced 42 reviews')}
            >
              Success Toast
            </Button>
            <Button
              variant="outline"
              size="xs"
              disabled={disabled}
              onClick={() => setShowBanner((v) => !v)}
            >
              {showBanner ? 'Hide StatusBanner' : 'Show StatusBanner'}
            </Button>
          </div>
          <StatusBanner
            open={showBanner}
            floating={false}
            action={
              <button
                type="button"
                onClick={() => setShowBanner(false)}
                className="cursor-pointer underline underline-offset-2 opacity-85 hover:opacity-100"
              >
                Dismiss
              </button>
            }
          >
            Card undone · restored to front of queue
          </StatusBanner>
          <ToastRegion toaster={toaster}>
            {() => (
              <Toast>
                <div className="min-w-0 flex-1">
                  <ToastTitle />
                  <ToastDescription />
                </div>
                <ToastAction />
              </Toast>
            )}
          </ToastRegion>
        </BentoTile>

        <BentoTile
          title="Progress"
          meta="linear · stacked · ring"
          className={compact ? '' : 'lg:col-span-12'}
        >
          <div className={compact ? 'grid grid-cols-1 gap-4' : 'grid grid-cols-1 items-center gap-5 sm:grid-cols-2'}>
            <div className="space-y-3">
              <ProgressBar label="Daily goal" value={goalPct} showValue />
              <StackedProgressBar
                aria-label="Memory breakdown"
                size="md"
                segments={[
                  { value: 52, tone: 'success', label: 'Mastered' },
                  { value: 24, tone: 'info', label: 'Reviewing' },
                  { value: 14, tone: 'warning', label: 'Learning' },
                  { value: 10, tone: 'danger', label: 'Lapsed' },
                ]}
              />
            </div>
            <div className="flex flex-wrap items-center gap-4 sm:justify-end">
              <ProgressRing value={goalPct} size={34} strokeWidth={3} aria-label="Goal ring">
                <span className="within-data text-[10px] font-medium text-ink">{goalPct}</span>
              </ProgressRing>
              <ProgressRing value={92} size={26} strokeWidth={3} tone="success" aria-label="High recall" />
              <ProgressRing empty size={26} strokeWidth={3} aria-label="New card" />
            </div>
          </div>
        </BentoTile>
      </GridGroup>

      <GridGroup title="Workspace & Drag-and-Drop" meta="resizable · tree · stack · layered" compact={compact}>
        <BentoTile
          title="ResizableSidebar · SortableTree · CardStack & LayeredCard"
          meta="drag · nest · swipe · drop"
          className={compact ? '' : 'lg:col-span-12'}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
            <span>{dndLog}</span>
            <Button
              variant="ghost"
              size="xs"
              onClick={() => {
                setTree(INITIAL_TREE)
                setStackCards(INITIAL_STACK_CARDS)
                setDndLog('Reset sidebar tree and card stack.')
              }}
            >
              Reset playground
            </Button>
          </div>

          <div className="h-[380px] overflow-hidden rounded-xl border border-border bg-canvas">
            <ResizableSidebar
              defaultSize={compact ? '190px' : '240px'}
              minSize="160px"
              maxSize="320px"
              collapsible
              handleLabel="Resize demo sidebar"
              sidebar={
                <div className="flex h-full flex-col gap-2 overflow-y-auto p-2.5">
                  <div className="flex items-center justify-between px-1">
                    <span className="font-mono text-[10px] uppercase tracking-[0.05em] text-ink-subtle">
                      Decks
                    </span>
                    <IconButton
                      aria-label="Add demo deck"
                      size="xs"
                      disabled={disabled}
                      onClick={() => {
                        const n = tree.length + 1
                        setTree((prev) => [
                          ...prev,
                          { id: `deck-${n}`, label: `Deck ${n}`, depth: 0, count: 0 },
                        ])
                      }}
                    >
                      +
                    </IconButton>
                  </div>
                  <SortableTree
                    aria-label="Demo decks"
                    items={tree}
                    onMove={({ sourceId, targetId, position, nextItems }) => {
                      setTree(nextItems)
                      setDndLog(`Moved "${sourceId}" ${position} "${targetId}".`)
                    }}
                    onExternalDrop={(targetId, payload) => {
                      const name =
                        typeof payload === 'object' && payload !== null && 'title' in payload
                          ? String((payload as { title: string }).title)
                          : 'Card'
                      setTree((prev) =>
                        prev.map((d) => (d.id === targetId ? { ...d, count: d.count + 1 } : d)),
                      )
                      setDndLog(`Dropped "${name}" onto "${targetId}".`)
                    }}
                    renderItem={(item, { handleProps, isGrabbed }) => (
                      <div className="flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-xs text-ink hover:bg-well/70">
                        <span
                          {...handleProps}
                          className="inline-flex h-5 w-4 shrink-0 cursor-grab items-center justify-center rounded text-ink-subtle hover:text-ink active:cursor-grabbing"
                          title="Drag or press Space to reorder"
                        >
                          ⋮⋮
                        </span>
                        <span className="min-w-0 flex-1 truncate font-medium">
                          {item.label}
                          {isGrabbed && (
                            <span className="ml-1 text-[10px] text-ink-subtle">(moving)</span>
                          )}
                        </span>
                        <Badge size="xs" mono>
                          {item.count}
                        </Badge>
                      </div>
                    )}
                  />
                </div>
              }
            >
              <div
                className={`grid h-full gap-4 overflow-y-auto p-4 ${
                  compact ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-[minmax(0,1fr)_210px]'
                }`}
              >
                <div className="flex flex-col gap-2.5">
                  <div className="flex items-center justify-between text-xs text-ink-muted">
                    <span>CardStack (drag to swipe, drop onto a deck, or press ← / →)</span>
                    <Badge size="xs" mono>
                      {stackCards.length} left
                    </Badge>
                  </div>
                  <div className="pt-2">
                    <CardStack
                      aria-label="Demo card stack"
                      items={stackCards}
                      getKey={(c) => c.id}
                      getLabel={(c) => c.front}
                      className="h-[245px]"
                      onSwipe={(card, dir) => setDndLog(`Swiped "${card.tag}" card ${dir}.`)}
                      onCycle={(_card, next) => setStackCards(next)}
                      onDropTarget={(card, targetId) => {
                        setStackCards((prev) => prev.filter((c) => c.id !== card.id))
                        setTree((prev) =>
                          prev.map((d) => (d.id === targetId ? { ...d, count: d.count + 1 } : d)),
                        )
                        setDndLog(`Moved "${card.tag}" card from stack into "${targetId}".`)
                      }}
                      empty={
                        <EmptyState className="w-full p-5 text-center text-xs">
                          Stack empty — click Reset playground to restore cards.
                        </EmptyState>
                      }
                      renderItem={(card, { isTop }) => (
                        <div className="flex h-full flex-col justify-between gap-2.5">
                          <div className="flex items-center justify-between gap-2">
                            <Badge tone="info" size="xs">
                              {card.tag}
                            </Badge>
                            <div className="flex items-center gap-1.5">
                              <ProgressRing
                                value={card.recall}
                                size={18}
                                strokeWidth={2.5}
                                aria-label="Recall"
                              />
                              <span className="within-data text-[11px] text-ink-muted">
                                {card.recall}%
                              </span>
                            </div>
                          </div>
                          <div className="space-y-1.5">
                            <p className="text-sm font-medium leading-snug text-ink">{card.front}</p>
                            <Separator />
                            <p className="text-xs leading-relaxed text-ink-muted">{card.back}</p>
                          </div>
                          <div className="flex items-center justify-between text-[10px] text-ink-subtle">
                            <span>{isTop ? 'Drag to swipe or drop on sidebar' : 'Queued next'}</span>
                            <Kbd>← / →</Kbd>
                          </div>
                        </div>
                      )}
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2.5">
                  <span className="text-xs text-ink-muted">Draggable LayeredCard</span>
                  <LayeredCard
                    layers={3}
                    draggablePayload={{ id: 'layered-1', title: 'Red-Black Trees' }}
                    onDragPayloadStart={() =>
                      setDndLog('Dragging "Red-Black Trees" — drop onto any sidebar deck.')
                    }
                    footer={
                      <div className="flex items-center justify-between gap-2">
                        <span className="truncate text-xs font-medium text-ink">Red-Black Trees</span>
                        <Badge tone="success" size="xs" mono>
                          94%
                        </Badge>
                      </div>
                    }
                  >
                    <p className="text-xs font-medium text-ink">What are the 5 invariants?</p>
                    <p className="mt-1.5 text-[11px] leading-relaxed text-ink-muted">
                      Root is black, red nodes have black children, equal black-height on all paths…
                    </p>
                  </LayeredCard>
                </div>
              </div>
            </ResizableSidebar>
          </div>
        </BentoTile>
      </GridGroup>
    </div>
  )
}

export function Workbench() {
  const { theme, setTheme } = useWithinTheme()
  const [split, setSplit] = useState(false)
  const [allDisabled, setAllDisabled] = useState(false)
  const [copiedToken, setCopiedToken] = useState<string | null>(null)

  const viewMode: ViewMode = split ? 'split' : theme

  function handleViewMode(next: string | null) {
    if (next === 'split') {
      setSplit(true)
    } else if (next === 'paper' || next === 'ink') {
      setSplit(false)
      setTheme(next)
    }
  }

  async function copyToken(token: string) {
    try {
      await navigator.clipboard.writeText(`var(${token})`)
      setCopiedToken(token)
      window.setTimeout(() => setCopiedToken(null), 1200)
    } catch {}
  }

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <header className="sticky top-0 z-30 border-b border-border bg-canvas/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-2 text-sm">
              <WithinWordmark className="h-6" />
            </span>
            <Separator orientation="vertical" />
            <Badge size="xs" mono>
              UI Workbench
            </Badge>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <SegmentedControl
              aria-label="Workbench view mode"
              value={viewMode}
              onValueChange={handleViewMode}
            >
              <SegmentedControlItem value="paper">Paper</SegmentedControlItem>
              <SegmentedControlItem value="ink">Ink</SegmentedControlItem>
              <SegmentedControlItem value="split">Split</SegmentedControlItem>
            </SegmentedControl>

            <Toggle pressed={allDisabled} onPressedChange={setAllDisabled}>
              Disabled
            </Toggle>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1440px] px-4 py-5 pb-16 sm:px-6">
        {split ? (
          <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
            <section
              data-theme="paper"
              className="rounded-2xl border border-border bg-canvas p-4 text-ink"
            >
              <div className="mb-3 flex items-center justify-between px-1">
                <span className="text-xs font-medium text-ink">Paper</span>
                <span className="font-mono text-[10px] text-ink-subtle">light · #fafafa</span>
              </div>
              <WorkbenchGrid
                disabled={allDisabled}
                compact
                copiedToken={copiedToken}
                onCopyToken={copyToken}
              />
            </section>

            <section
              data-theme="ink"
              className="rounded-2xl border border-border bg-canvas p-4 text-ink"
            >
              <div className="mb-3 flex items-center justify-between px-1">
                <span className="text-xs font-medium text-ink">Ink</span>
                <span className="font-mono text-[10px] text-ink-subtle">dark · #080808</span>
              </div>
              <WorkbenchGrid
                disabled={allDisabled}
                compact
                copiedToken={copiedToken}
                onCopyToken={copyToken}
              />
            </section>
          </div>
        ) : (
          <WorkbenchGrid
            disabled={allDisabled}
            compact={false}
            copiedToken={copiedToken}
            onCopyToken={copyToken}
          />
        )}
      </main>
    </div>
  )
}
