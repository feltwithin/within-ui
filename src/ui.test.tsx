import { afterAll, afterEach, describe, expect, test } from 'bun:test'
import { JSDOM } from 'jsdom'
import { useState } from 'react'

declare global {
  var __UI_SDK_STRICT__: boolean | undefined
}

const dom = new JSDOM('<!doctype html><html><body></body></html>', {
  url: 'http://localhost/',
})

const savedGlobals = new Map<string, PropertyDescriptor | undefined>()
function setGlobal(key: string, value: unknown) {
  if (!savedGlobals.has(key)) {
    savedGlobals.set(key, Object.getOwnPropertyDescriptor(globalThis, key))
  }
  Object.defineProperty(globalThis, key, { value, configurable: true, writable: true })
}

for (const key of Object.getOwnPropertyNames(dom.window)) {
  if (key in globalThis) continue
  setGlobal(key, (dom.window as unknown as Record<string, unknown>)[key])
}
for (const [key, value] of Object.entries({
  window: dom.window,
  document: dom.window.document,
  navigator: dom.window.navigator,
  Event: dom.window.Event,
  CustomEvent: dom.window.CustomEvent,
  AbortController: dom.window.AbortController,
  AbortSignal: dom.window.AbortSignal,
  InputEvent: dom.window.InputEvent,
  MouseEvent: dom.window.MouseEvent,
  KeyboardEvent: dom.window.KeyboardEvent,
  FocusEvent: dom.window.FocusEvent,
  UIEvent: dom.window.UIEvent,
  getComputedStyle: dom.window.getComputedStyle.bind(dom.window),
  requestAnimationFrame: (cb: FrameRequestCallback) => setTimeout(() => cb(performance.now()), 0),
  cancelAnimationFrame: (id: number) => clearTimeout(id),
})) {
  setGlobal(key, value)
}

globalThis.__UI_SDK_STRICT__ = true

dom.window.HTMLElement.prototype.showPopover = function () {}
dom.window.HTMLElement.prototype.hidePopover = function () {}
dom.window.Element.prototype.getAnimations = () => []
dom.window.Element.prototype.scrollIntoView = function () {}
dom.window.Element.prototype.checkVisibility = () => true
dom.window.Element.prototype.getClientRects = () => [] as unknown as DOMRectList
dom.window.document.elementFromPoint = () => null
dom.window.document.elementsFromPoint = () => []
globalThis.ResizeObserver = class {
  observe() {}
  unobserve() {}
  disconnect() {}
}
dom.window.document.head.append(
  Object.assign(dom.window.document.createElement('style'), {
    textContent: '[popover] { display: block !important }',
  }),
)

const { act, cleanup, render, screen } = await import('@testing-library/react')
const { default: userEvent } = await import('@testing-library/user-event')
const { createAgent } = await import('./agent')
const {
  AccountMenu,
  Button,
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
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
  Switch,
  Tabs,
  TabsList,
  TabsPanel,
  TabsTab,
  ThemeToggle,
  Toggle,
  ToggleGroup,
  Tooltip,
  TooltipContent,
  TooltipGroup,
  TooltipGroupTrigger,
  TooltipShortcut,
  TooltipTrigger,
} = await import('./index')

const agent = createAgent()

afterEach(() => {
  cleanup()
})

afterAll(() => {
  for (const [key, desc] of savedGlobals) {
    if (desc) {
      Object.defineProperty(globalThis, key, desc)
    } else {
      delete (globalThis as Record<string, unknown>)[key]
    }
  }
})

describe('@within/ui', () => {
  test('Button runs click handler, supports focusableWhenDisabled, and renders links', async () => {
    const user = userEvent.setup({ document: dom.window.document })
    let clicks = 0
    render(
      <div>
        <Button onClick={() => { clicks += 1 }}>Save</Button>
        <Button disabled focusableWhenDisabled onClick={() => { clicks += 10 }}>
          Locked
        </Button>
        <Button render={<a href="/catalog" />}>Browse</Button>
      </div>,
    )

    await user.click(screen.getByRole('button', { name: 'Save' }))
    expect(clicks).toBe(1)

    const locked = screen.getByRole('button', { name: 'Locked' })
    expect(locked.getAttribute('aria-disabled')).toBe('true')
    await user.click(locked)
    expect(clicks).toBe(1)

    const link = screen.getByRole('link', { name: 'Browse' })
    expect(link.getAttribute('href')).toBe('/catalog')
  })

  test('SearchInput updates value and clears with InputClear', async () => {
    const user = userEvent.setup({ document: dom.window.document })
    function Harness() {
      const [q, setQ] = useState('')
      return (
        <SearchInput
          aria-label="Search catalog"
          value={q}
          onValueChange={setQ}
          shortcut="⌘K"
        />
      )
    }

    render(<Harness />)
    const input = screen.getByRole('searchbox', { name: 'Search catalog' }) as HTMLInputElement
    await user.type(input, 'pricing')
    expect(input.value).toBe('pricing')

    await user.click(screen.getByRole('button', { name: 'Clear search' }))
    expect(input.value).toBe('')
  })

  test('SegmentedControl switches selection via click and skips disabled items', async () => {
    const user = userEvent.setup({ document: dom.window.document })
    function Harness() {
      const [mode, setMode] = useState('full')
      return (
        <SegmentedControl
          aria-label="Playback mode"
          value={mode}
          onValueChange={(next) => next && setMode(next)}
        >
          <SegmentedControlItem value="full">Full</SegmentedControlItem>
          <SegmentedControlItem value="clip" disabled>
            Clip
          </SegmentedControlItem>
          <SegmentedControlItem value="loop">Loop</SegmentedControlItem>
        </SegmentedControl>
      )
    }

    render(<Harness />)
    expect(screen.getByRole('radio', { name: 'Full' }).getAttribute('aria-checked')).toBe('true')

    await user.click(screen.getByRole('radio', { name: 'Clip' }))
    expect(screen.getByRole('radio', { name: 'Full' }).getAttribute('aria-checked')).toBe('true')

    await user.click(screen.getByRole('radio', { name: 'Loop' }))
    expect(screen.getByRole('radio', { name: 'Loop' }).getAttribute('aria-checked')).toBe('true')
  })

  test('Tabs switches visible panel', async () => {
    const user = userEvent.setup({ document: dom.window.document })
    render(
      <Tabs defaultValue="review">
        <TabsList aria-label="Queue filters">
          <TabsTab value="review">Needs review</TabsTab>
          <TabsTab value="published">Published</TabsTab>
        </TabsList>
        <TabsPanel value="review">Pending items</TabsPanel>
        <TabsPanel value="published">Live items</TabsPanel>
      </Tabs>,
    )

    expect(screen.getByText('Pending items')).toBeTruthy()
    await user.click(screen.getByRole('tab', { name: 'Published' }))
    expect(screen.getByText('Live items')).toBeTruthy()
  })

  test('Collapsible toggles panel content and Dialog opens and closes', async () => {
    const user = userEvent.setup({ document: dom.window.document })
    render(
      <div>
        <Collapsible>
          <CollapsibleTrigger>Section transcript</CollapsibleTrigger>
          <CollapsiblePanel>Hero headline copy</CollapsiblePanel>
        </Collapsible>
        <Dialog>
          <DialogTrigger>Open details</DialogTrigger>
          <DialogBackdrop />
          <DialogContent>
            <DialogTitle>Capture details</DialogTitle>
            <DialogDescription>Recorded at 60fps.</DialogDescription>
            <DialogClose>Close details</DialogClose>
          </DialogContent>
        </Dialog>
      </div>,
    )

    await user.click(screen.getByRole('button', { name: 'Section transcript' }))
    const panelCopy = screen.getByText('Hero headline copy')
    expect(panelCopy).toBeTruthy()
    const panelSlot = panelCopy.closest('[data-slot="collapsible-panel"]')
    expect(panelSlot).toBeTruthy()
    expect(panelSlot?.className).toBe('')

    await user.click(screen.getByRole('button', { name: 'Open details' }))
    expect(screen.getByText('Capture details')).toBeTruthy()
    await user.click(screen.getByRole('button', { name: 'Close details' }))
  })

  test('agent bridge discovers and operates @within/ui controls', async () => {
    let published = false

    function AgentHarness() {
      const [query, setQuery] = useState('')
      const [scheme, setScheme] = useState('all')
      const [capture, setCapture] = useState('cap-1')
      return (
        <div>
          <SearchInput
            aria-label="Catalog search"
            value={query}
            onValueChange={setQuery}
          />
          <SegmentedControl
            aria-label="Color scheme"
            value={scheme}
            onValueChange={(next) => next && setScheme(next)}
          >
            <SegmentedControlItem value="all">All</SegmentedControlItem>
            <SegmentedControlItem value="dark">Dark</SegmentedControlItem>
            <SegmentedControlItem value="light">Light</SegmentedControlItem>
          </SegmentedControl>
          <Select
            items={[
              { value: 'cap-1', label: 'Landing scroll' },
              { value: 'cap-2', label: 'Checkout flow' },
            ]}
            value={capture}
            onValueChange={(next) => typeof next === 'string' && setCapture(next)}
          >
            <SelectLabel>Active capture</SelectLabel>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="cap-1">Landing scroll</SelectItem>
              <SelectItem value="cap-2">Checkout flow</SelectItem>
            </SelectContent>
          </Select>
          <Button onClick={() => { published = true }}>Publish capture</Button>
        </div>
      )
    }

    render(<AgentHarness />)

    const snapshot = agent
      .snapshot()
      .filter((entry) => !entry.offPage && entry.component !== 'more')
    for (const entry of snapshot) {
      expect(entry.label).toBeTruthy()
    }
    const labels = snapshot.map((entry) => entry.label)
    expect(labels).toContain('Catalog search')
    expect(labels).toContain('Color scheme')
    expect(labels).toContain('Active capture')
    expect(labels).toContain('Publish capture')

    const result = await agent.act({
      steps: [
        { ref: 'Catalog search', action: 'setValue', args: ['linear'] },
        { ref: 'Color scheme', action: 'setValue', args: ['Dark'] },
        { ref: 'Active capture', action: 'setValue', args: ['Checkout flow'] },
        { ref: 'Publish capture', action: 'press' },
      ],
    })
    expect(result.ok, result.error?.message).toBe(true)
    expect(
      (screen.getByRole('searchbox', { name: 'Catalog search' }) as HTMLInputElement).value,
    ).toBe('linear')
    expect(screen.getByRole('radio', { name: 'Dark' }).getAttribute('aria-checked')).toBe('true')
    expect(published).toBe(true)
  })

  test('Switch, ToggleGroup, Popover, Separator, and ThemeToggle work interactively and via agent bridge', async () => {
    const user = userEvent.setup({ document: dom.window.document })

    function ExtendedHarness() {
      const [localOnly, setLocalOnly] = useState(false)
      const [tags, setTags] = useState<string[]>(['editorial'])
      return (
        <div>
          <label>
            Local only
            <Switch checked={localOnly} onCheckedChange={setLocalOnly} />
          </label>
          <Separator />
          <ToggleGroup
            multiple
            aria-label="Filter tags"
            value={tags}
            onValueChange={setTags}
          >
            <Toggle value="editorial">Editorial</Toggle>
            <Toggle value="tactile">Tactile</Toggle>
          </ToggleGroup>
          <Popover>
            <PopoverTrigger>Inspect tokens</PopoverTrigger>
            <PopoverContent>
              <PopoverTitle>Warm Atelier</PopoverTitle>
              <PopoverDescription>Cotton paper and sumi ink.</PopoverDescription>
              <PopoverClose>Done</PopoverClose>
            </PopoverContent>
          </Popover>
          <ThemeToggle />
          <ThemeToggle />
        </div>
      )
    }

    render(<ExtendedHarness />)

    const sw = screen.getByRole('switch', { name: 'Local only' })
    expect(sw.getAttribute('aria-checked')).toBe('false')
    await user.click(sw)
    expect(sw.getAttribute('aria-checked')).toBe('true')

    const tactile = screen.getByRole('button', { name: 'Tactile' })
    expect(tactile.getAttribute('aria-pressed')).toBe('false')
    await user.click(tactile)
    expect(tactile.getAttribute('aria-pressed')).toBe('true')

    await user.click(screen.getByRole('button', { name: 'Inspect tokens' }))
    const popoverContent = screen.getByText('Warm Atelier').closest('[data-slot="popover-content"]')
    expect(popoverContent?.querySelector('[data-slot="popup-bubble"][data-arrow]')).toBeTruthy()
    await user.click(screen.getByRole('button', { name: 'Done' }))

    const inkRadios = screen.getAllByRole('radio', { name: 'Ink' })
    const paperRadios = screen.getAllByRole('radio', { name: 'Paper' })
    await user.click(inkRadios[0]!)
    expect(dom.window.document.documentElement.getAttribute('data-theme')).toBe('ink')
    expect(inkRadios[1]!.getAttribute('aria-checked')).toBe('true')
    await user.click(paperRadios[1]!)
    expect(dom.window.document.documentElement.getAttribute('data-theme')).toBeNull()
    expect(paperRadios[0]!.getAttribute('aria-checked')).toBe('true')

    const result = await act(() =>
      agent.act({
        steps: [{ ref: 'Local only', action: 'toggle' }],
      }),
    )
    expect(result.ok, result.error?.message).toBe(true)
    expect(sw.getAttribute('aria-checked')).toBe('false')
  })

  test('AccountMenu switches workspace and triggers actions', async () => {
    const user = userEvent.setup({ document: dom.window.document })
    const actions: string[] = []

    render(
      <AccountMenu
        initial="J"
        onAction={(action) => {
          actions.push(action)
        }}
      />,
    )

    await user.click(screen.getByRole('button', { name: 'Account menu' }))
    const accountPanel = screen.getByRole('button', { name: 'Personal' }).closest('[data-account-menu]')
    expect(accountPanel?.querySelector('[data-slot="popup-bubble"][data-arrow]')).toBeTruthy()
    expect(screen.getByRole('button', { name: 'Personal' }).getAttribute('aria-pressed')).toBe('true')

    await user.click(screen.getByRole('button', { name: 'Studio' }))
    expect(screen.getByRole('button', { name: 'Studio' }).getAttribute('aria-pressed')).toBe('true')
    expect(screen.getByRole('button', { name: 'Personal' }).getAttribute('aria-pressed')).toBe('false')

    expect(screen.queryByText('Grid size')).toBeNull()
    expect(screen.queryByText('Socials')).toBeNull()
    expect(screen.queryByRole('radio', { name: 'Dark theme' })).toBeNull()

    await user.click(screen.getByRole('button', { name: 'Preferences' }))
    expect(actions).toEqual(['preferences'])
  })

  test('Tooltip renders directional arrow and TooltipGroup reuses one panel across adjacent triggers', async () => {
    const user = userEvent.setup({ document: dom.window.document })

    render(
      <div>
        <Tooltip defaultOpen>
          <TooltipTrigger>Inspect</TooltipTrigger>
          <TooltipContent side="bottom">
            <span>Quick inspect</span>
            <TooltipShortcut>⌘I</TooltipShortcut>
          </TooltipContent>
        </Tooltip>

        <TooltipGroup anchor="group" side="top" delay={0}>
          <TooltipGroupTrigger tooltip="Open Calendar" id="cal">
            Calendar
          </TooltipGroupTrigger>
          <TooltipGroupTrigger tooltip="Open Mail" id="mail">
            Mail
          </TooltipGroupTrigger>
        </TooltipGroup>
      </div>,
    )

    const singleContent = screen.getByText('Quick inspect').closest('[data-slot="tooltip-content"]')
    expect(singleContent).toBeTruthy()
    const singleBubble = singleContent?.querySelector('[data-slot="popup-bubble"][data-tone="tooltip"][data-arrow]')
    expect(singleBubble).toBeTruthy()

    const calBtn = screen.getByRole('button', { name: 'Calendar' })
    const mailBtn = screen.getByRole('button', { name: 'Mail' })

    await user.hover(calBtn)
    await act(async () => {
      await new Promise((r) => setTimeout(r, 20))
    })

    const calText = screen.getByText('Open Calendar')
    const sharedPanel = calText.closest('[data-slot="tooltip-content"]')
    expect(sharedPanel).toBeTruthy()
    expect(sharedPanel?.hasAttribute('data-open')).toBe(true)
    expect(sharedPanel?.hasAttribute('data-group-arrow')).toBe(true)
    expect(sharedPanel?.querySelector('[data-slot="popup-bubble"][data-tone="tooltip"][data-arrow]')).toBeTruthy()

    await user.hover(mailBtn)
    await act(async () => {
      await new Promise((r) => setTimeout(r, 20))
    })

    const mailText = screen.getByText('Open Mail')
    const samePanel = mailText.closest('[data-slot="tooltip-content"]')
    expect(samePanel).toBe(sharedPanel)
    expect(samePanel?.hasAttribute('data-open')).toBe(true)

    await user.keyboard('{Escape}')
    await act(async () => {
      await new Promise((r) => setTimeout(r, 20))
    })
    expect(sharedPanel?.hasAttribute('data-open')).toBe(false)
  })

  test('SelectItem renders highlight indicator dot for hovered option alongside selected indicator', async () => {
    const user = userEvent.setup({ document: dom.window.document })

    render(
      <Select
        items={[
          { value: 'paper', label: 'Paper Monochrome' },
          { value: 'ink', label: 'Ink High-Contrast' },
          { value: 'split', label: 'Dual Polarity' },
        ]}
        defaultValue="ink"
      >
        <SelectLabel>Palette mode</SelectLabel>
        <SelectTrigger>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="paper">Paper Monochrome</SelectItem>
          <SelectItem value="ink">Ink High-Contrast</SelectItem>
          <SelectItem value="split">Dual Polarity</SelectItem>
        </SelectContent>
      </Select>,
    )

    await user.click(screen.getByRole('combobox', { name: 'Palette mode' }))

    const paper = screen.getByRole('option', { name: 'Paper Monochrome' })
    const ink = screen.getByRole('option', { name: 'Ink High-Contrast' })

    expect(ink.hasAttribute('data-selected')).toBe(true)
    expect(ink.querySelector('[data-slot="select-item-indicator"]')).toBeTruthy()
    expect(paper.querySelector('[data-slot="select-item-indicator"]')).toBeNull()
    expect(paper.querySelector('[data-highlight-indicator]')).toBeTruthy()

    await user.hover(paper)
    expect(paper.hasAttribute('data-highlighted')).toBe(true)
    expect(paper.hasAttribute('data-selected')).toBe(false)
    expect(paper.querySelector('[data-highlight-indicator]')?.getAttribute('aria-hidden')).toBe('true')

    await user.click(paper)
    expect(screen.getByRole('combobox', { name: 'Palette mode' }).textContent).toContain('Paper Monochrome')
  })
})
