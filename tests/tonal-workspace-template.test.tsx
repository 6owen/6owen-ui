import { afterEach, test } from 'node:test'
import assert from 'node:assert/strict'
import { useState } from 'react'
import { act, cleanup, render, screen, within, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { TonalWorkspaceTemplate, TonalWorkspaceShell, TonalWorkspaceSidebar, TonalWorkspaceDetail, TonalTabs, TonalTheme, TonalButton, TonalDialog, TonalInput, getTonalTokens, getTonalThemeCss } from '../components/ui/tonal-workspace-template'

HTMLElement.prototype.scrollTo = function () {}
afterEach(cleanup)
async function choose(user: ReturnType<typeof userEvent.setup>, label: string, option: string) {
  await user.click(screen.getByRole('combobox', { name: label, exact: true }))
  await user.click(await screen.findByRole('option', { name: option, exact: true }))
}

test('shared shell preserves host slots, dimensions and scoped VS Code appearance', () => {
  const view = render(<><TonalWorkspaceShell palette="vscode" theme="dark" sidebarWidth={232} detailWidth={300} responsive rail={<button>Host navigation</button>} sidebar={<TonalWorkspaceSidebar aria-label="Host sidebar">List</TonalWorkspaceSidebar>} toolbar={<span>Host toolbar</span>} detail={<TonalWorkspaceDetail aria-label="Host inspector">Inspector</TonalWorkspaceDetail>} detailToolbar={<span>Inspector tab</span>}><h1>Host workspace</h1></TonalWorkspaceShell><TonalTheme palette="vscode" theme="light"><TonalButton>Other action</TonalButton></TonalTheme></>)
  assert.ok(screen.getByRole('navigation', { name: '工作空间导航' }))
  assert.ok(screen.getByRole('complementary', { name: 'Host sidebar' }))
  assert.ok(screen.getByRole('complementary', { name: 'Host inspector' }))
  assert.ok(screen.getByText('Inspector tab'))
  const shell = view.container.querySelector<HTMLElement>('.boai-agent-template')!
  assert.equal(shell.style.getPropertyValue('--boai-agent-list-width'), '232px')
  assert.equal(shell.style.getPropertyValue('--boai-agent-detail-width'), '300px')
  assert.equal(shell.getAttribute('data-boai-responsive'), 'true')
  const roots = view.container.querySelectorAll<HTMLElement>('.tonal-theme')
  assert.equal(roots[0].dataset.tonalAppearance, 'dark')
  assert.equal(roots[1].dataset.tonalAppearance, 'light')
  assert.notEqual(roots[0].style.getPropertyValue('--tonal-bg-app'), roots[1].style.getPropertyValue('--tonal-bg-app'))
  assert.equal(document.documentElement.style.getPropertyValue('--tonal-accent-9'), '')
})

test('theme changes preserve shared workspace drafts, navigation and detail toggles', async () => {
  const user = userEvent.setup()
  const view = render(<TonalWorkspaceTemplate/>)
  await user.type(screen.getByRole('textbox', { name: '消息' }), 'Keep this draft')
  const rail = within(screen.getByRole('navigation', { name: '工作空间导航' }))
  await user.click(rail.getByRole('button', { name: '设置' }))
  await choose(user, '显示模式', '深色')
  const root = view.container.querySelector<HTMLElement>('.tonal-theme')!
  assert.equal(root.dataset.tonalPalette, 'vscode')
  assert.equal(root.dataset.tonalAppearance, 'dark')
  await user.click(rail.getByRole('button', { name: '会话' }))
  assert.equal((screen.getByRole('textbox', { name: '消息' }) as HTMLTextAreaElement).value, 'Keep this draft')
  await user.click(screen.getByRole('button', { name: '打开详情' }))
  assert.ok(screen.getByRole('complementary', { name: '工作空间详情' }))
  await user.click(screen.getAllByRole('button', { name: '关闭详情' })[0])
  assert.equal(screen.queryByRole('complementary', { name: '工作空间详情' }), null)
  await user.click(screen.getByRole('button', { name: '收起侧边栏' }))
  assert.equal(screen.queryByRole('textbox', { name: '搜索会话名称' }), null)
  await user.click(screen.getByRole('button', { name: '展开侧边栏' }))
  assert.ok(screen.getByRole('textbox', { name: '搜索会话名称' }))
})

test('controlled appearance requests changes and waits for host values', async () => {
  const user = userEvent.setup()
  const modes: string[] = []
  const view = render(<TonalWorkspaceTemplate initialPage="settings" palette="vscode" theme="light" onThemeChange={value => modes.push(value)}/>)
  assert.equal(screen.queryByRole('combobox', { name: '颜色主题' }), null)
  assert.ok(within(screen.getByRole('heading', { name: '外观', exact: true }).closest('[data-slot=card]') as HTMLElement).getByText('VS Code', { exact: true }))
  await choose(user, '显示模式', '深色')
  assert.deepEqual(modes, ['dark'])
  const root = view.container.querySelector<HTMLElement>('.tonal-theme')!
  assert.equal(root.dataset.tonalPalette, 'vscode')
  assert.equal(root.dataset.tonalAppearance, 'light')
  view.rerender(<TonalWorkspaceTemplate initialPage="settings" palette="vscode" theme="dark"/>)
  assert.equal(root.dataset.tonalPalette, 'vscode')
  assert.equal(root.dataset.tonalAppearance, 'dark')
  assert.ok(screen.getByRole('combobox', { name: '显示模式', exact: true }).textContent?.includes('深色'))
})

test('Dashboard integrates appearance, controls and tokens with workspace navigation', async () => {
  const user = userEvent.setup()
  const view = render(<TonalWorkspaceTemplate initialPage="dashboard" defaultTheme="dark"/>)
  const rail = within(screen.getByRole('navigation', { name: '工作空间导航' }))
  const sections = () => within(screen.getByRole('navigation', { name: 'Dashboard 分区' }))
  assert.equal(rail.getByRole('button', { name: 'Dashboard' }).getAttribute('aria-current'), 'page')
  assert.equal(screen.queryByRole('group', { name: 'Preview content' }), null)
  assert.ok(screen.getByRole('region', { name: 'Dashboard', exact: true }))
  await choose(user, 'Dashboard 显示模式', '明亮')
  assert.equal(view.container.querySelector<HTMLElement>('.tonal-theme')!.dataset.tonalAppearance, 'light')
  await user.click(sections().getByRole('button', { name: '控件', exact: true }))
  const name = screen.getByRole('textbox', { name: '工作空间名称', exact: true }) as HTMLInputElement
  await user.clear(name)
  await user.type(name, 'My workspace')
  await choose(user, '分类', '研究')
  await user.click(screen.getByRole('button', { name: '打开弹窗' }))
  const dialog = screen.getByRole('dialog', { name: '编辑备注' })
  await user.click(within(dialog).getByRole('button', { name: '保存备注' }))
  await waitFor(() => assert.ok(screen.getByText('备注已保存')))
  await user.click(sections().getByRole('button', { name: '颜色 Token', exact: true }))
  assert.ok(screen.getByRole('heading', { name: '语义 Token' }))
  assert.ok(screen.getByRole('heading', { name: '颜色色阶' }))
  await user.click(rail.getByRole('button', { name: '会话', exact: true }))
  await user.type(screen.getByRole('textbox', { name: '消息' }), 'Keep this dashboard draft')
  await user.click(rail.getByRole('button', { name: 'Dashboard', exact: true }))
  assert.ok(screen.getByRole('heading', { name: '语义 Token' }))
  await user.click(sections().getByRole('button', { name: '控件', exact: true }))
  assert.equal((screen.getByRole('textbox', { name: '工作空间名称', exact: true }) as HTMLInputElement).value, 'My workspace')
  assert.ok(screen.getByRole('combobox', { name: '分类' }).textContent?.includes('研究'))
  await user.click(screen.getByRole('button', { name: '后退' }))
  assert.equal((screen.getByRole('textbox', { name: '消息' }) as HTMLTextAreaElement).value, 'Keep this dashboard draft')
})

test('Dashboard exports both modes and provides a CSS dialog when clipboard access fails', async () => {
  const user = userEvent.setup()
  const originalWrite = navigator.clipboard.writeText
  try {
    navigator.clipboard.writeText = async () => { throw new Error('Clipboard unavailable') }
    render(<TonalWorkspaceTemplate initialPage="dashboard"/>)
    await user.click(screen.getByRole('button', { name: '复制主题', exact: true }))
    const dialog = screen.getByRole('dialog', { name: '主题 CSS' })
    assert.equal((within(dialog).getByRole('textbox', { name: '主题 CSS' }) as HTMLTextAreaElement).value, getTonalThemeCss())
    await user.click(within(dialog).getByRole('button', { name: '关闭弹窗' }))
    navigator.clipboard.writeText = originalWrite
    await user.click(screen.getByRole('button', { name: '复制主题', exact: true }))
    await waitFor(() => assert.ok(screen.getByText('主题 CSS 已复制')))
    assert.equal(await navigator.clipboard.readText(), getTonalThemeCss())
  } finally {
    navigator.clipboard.writeText = originalWrite
  }
})

test('shadcn Dropdown Menu exposes actions and Sonner reports their result', async () => {
  const user = userEvent.setup()
  const view = render(<TonalWorkspaceTemplate initialPage="dashboard"/>)
  await user.click(within(screen.getByRole('navigation', { name: 'Dashboard 分区' })).getByRole('button', { name: '控件', exact: true }))
  await user.click(screen.getByRole('button', { name: '更多操作' }))
  assert.ok(screen.getByRole('menu'))
  await user.click(screen.getByRole('menuitem', { name: '归档' }))
  assert.equal(screen.queryByRole('menu'), null)
  await waitFor(() => assert.ok(within(screen.getByRole('region', { name: /^工作空间通知/ })).getByText('已归档')))
  assert.ok(view.container.querySelector('[data-slot=scroll-area-viewport]')?.classList.contains('scroll-fade'))
  await user.click(screen.getByRole('button', { name: '错误通知' }))
  await waitFor(() => assert.ok(within(screen.getByRole('region', { name: /^工作空间通知/ })).getByText('错误通知')))
})

test('shared application props forward host conversations and message callbacks', async () => {
  const user = userEvent.setup()
  const sent: string[] = []
  render(<TonalWorkspaceTemplate conversations={[{ id: 'host', name: 'Host conversation', description: 'Host data' }]} onMessageSend={(message, conversation) => sent.push(`${conversation.id}:${message}`)}/>)
  assert.ok(screen.getByRole('heading', { name: 'Host conversation', level: 2 }))
  await user.type(screen.getByRole('textbox', { name: '消息' }), 'Hello{Enter}')
  assert.deepEqual(sent, ['host:Hello'])
  assert.ok(screen.getByText('Hello'))
})

test('shadcn Dialog focuses its field, closes with Escape and restores focus', async () => {
  const user = userEvent.setup()
  function Harness() {
    const [open, setOpen] = useState(false)
    return <TonalTheme><TonalButton onClick={() => setOpen(true)}>Edit</TonalButton><TonalDialog open={open} onOpenChange={setOpen} title="Edit notes"><TonalInput autoFocus aria-label="Notes"/></TonalDialog></TonalTheme>
  }
  render(<Harness/>)
  await user.click(screen.getByRole('button', { name: 'Edit' }))
  const dialog = screen.getByRole('dialog', { name: 'Edit notes' })
  assert.ok(document.activeElement === within(dialog).getByRole('textbox', { name: 'Notes' }))
  await user.keyboard('{Escape}')
  assert.equal(screen.queryByRole('dialog'), null)
  await waitFor(() => assert.ok(document.activeElement === screen.getByRole('button', { name: 'Edit' })))
})

test('auto theme responds to ancestor changes while explicit light remains isolated', async () => {
  const view = render(<div data-theme="dark"><TonalTheme><span>Auto</span></TonalTheme><TonalTheme theme="light"><span>Light</span></TonalTheme></div>)
  const roots = view.container.querySelectorAll<HTMLElement>('.tonal-theme')
  await waitFor(() => assert.equal(roots[0].dataset.tonalAppearance, 'dark'))
  assert.equal(roots[1].dataset.tonalAppearance, 'light')
  view.container.firstElementChild!.setAttribute('data-theme', 'light')
  await waitFor(() => assert.equal(roots[0].dataset.tonalAppearance, 'light'))
})

test('keyboard tabs skip disabled items and link each panel', async () => {
  const user = userEvent.setup()
  const changes: string[] = []
  const items = [{ value: 'one', label: 'One', content: 'First' }, { value: 'two', label: 'Two', content: 'Second', disabled: true }, { value: 'three', label: 'Three', content: 'Third' }]
  const view = render(<TonalTabs items={items} value="one" onValueChange={value => changes.push(value)}/>)
  act(() => screen.getByRole('tab', { name: 'One' }).focus())
  await user.keyboard('{ArrowRight}')
  assert.deepEqual(changes, ['three'])
  assert.ok(document.activeElement === screen.getByRole('tab', { name: 'Three' }))
  view.rerender(<TonalTabs items={items} value="three" onValueChange={value => changes.push(value)}/>)
  assert.equal(screen.getByRole('tabpanel').textContent, 'Third')
  assert.equal(screen.getByRole('tab', { name: 'Three' }).getAttribute('aria-controls'), screen.getByRole('tabpanel').id)
  await user.keyboard('{Home}')
  assert.equal(changes.at(-1), 'one')
})

function luminance(color: string) {
  const [r, g, b] = color.slice(1).match(/../g)!.map(hex => parseInt(hex, 16) / 255).map(v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4)
  return .2126 * r + .7152 * g + .0722 * b
}
test('VS Code light and dark keep key text/background pairs at WCAG AA contrast', () => {
  for (const palette of ['vscode'] as const) for (const mode of ['light', 'dark'] as const) {
    const tokens = getTonalTokens(palette, mode)
    const resolve = (name: string): string => { const value = tokens[`--tonal-${name}`]; return value.startsWith('var(') ? resolve(value.slice(12, -1)) : value }
    const pairs = [['text', 'bg-app'], ['text-secondary', 'bg-app'], ['text-secondary', 'bg-surface'], ['text-secondary', 'bg-control'], ['on-action', 'action'], ['on-action', 'action-hover'], ['text-accent', 'bg-accent-soft'], ['text-accent', 'accent-4'], ['text-accent', 'bg-app'], ['text-selected', 'bg-selected'], ...['success', 'warning', 'danger'].flatMap(tone => [[`${tone}-text`, `${tone}-3`], [`${tone}-text`, `${tone}-4`]])]
    for (const [foreground, background] of pairs) {
      const a = luminance(resolve(foreground)), b = luminance(resolve(background))
      const ratio = (Math.max(a, b) + .05) / (Math.min(a, b) + .05)
      assert.ok(ratio >= 4.5, `${palette} ${mode}: ${foreground} on ${background} is ${ratio.toFixed(2)}:1`)
    }
    assert.ok(getTonalThemeCss(palette).includes(`data-tonal-appearance="${mode}"`))
    for (let i = 1; i <= 12; i++) assert.match(tokens[`--tonal-accent-${i}`], /^#[\da-f]{6}$/)
  }
})
