import { afterEach, test } from 'node:test'
import assert from 'node:assert/strict'
import { useState } from 'react'
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import {
  BoaiAgentShell,
  BoaiAgentTemplate,
  BoaiAgentTabs,
  BoaiAgentToggle,
  type BoaiAgentConversation,
  type BoaiAgentPage,
} from '../components/ui/boai-agent-template'

HTMLElement.prototype.scrollTo = function () {}

const conversations: readonly BoaiAgentConversation[] = [
  {
    id: 'alpha', name: 'Source review', description: 'Collect facts for the project', kind: 'core',
    messages: [{ id: 'alpha-1', role: 'assistant', content: 'Initial source notes' }],
  },
  {
    id: 'beta', name: 'Calendar planning', description: 'Outline next week', kind: 'conversation',
    messages: [{ id: 'beta-1', role: 'user', content: 'Initial calendar notes' }],
  },
]

const composer = () => screen.getByRole('textbox', { name: '消息' }) as HTMLTextAreaElement
const chooseConversation = (name: string) => screen.getByRole('button', { name: new RegExp(name) })

afterEach(cleanup)

test('the shell accepts application slots and updates them without requiring the demo', async () => {
  let opened = 0
  const view = render(<BoaiAgentShell
    rail={<nav aria-label="Project navigation">Host navigation</nav>}
    toolbar={<button onClick={() => opened++}>Host action</button>}
    sidebar={<aside aria-label="Project list">Host projects</aside>}
    detail={<aside aria-label="Project inspector">Host inspector</aside>}
  ><h1>Host workspace</h1></BoaiAgentShell>)
  assert.ok(screen.getByRole('navigation', { name: 'Project navigation' }))
  assert.ok(screen.getByRole('complementary', { name: 'Project list' }))
  assert.ok(screen.getByRole('complementary', { name: 'Project inspector' }))
  assert.ok(screen.getByRole('heading', { name: 'Host workspace' }))
  await userEvent.setup().click(screen.getByRole('button', { name: 'Host action' }))
  assert.equal(opened, 1)

  view.rerender(<BoaiAgentShell toolbar={<span>Updated toolbar</span>}><h1>Replacement workspace</h1></BoaiAgentShell>)
  assert.ok(screen.getByText('Updated toolbar'))
  assert.ok(screen.getByRole('heading', { name: 'Replacement workspace' }))
  assert.equal(screen.queryByRole('complementary', { name: 'Project inspector' }), null)
  assert.equal(screen.queryByRole('navigation', { name: 'Project navigation' }), null)
})

test('conversation filtering and selection use host data without changing the active conversation', async () => {
  const user = userEvent.setup()
  render(<BoaiAgentTemplate conversations={conversations} initialConversationId="beta" />)
  assert.ok(screen.getByRole('heading', { name: 'Calendar planning', level: 2 }))
  assert.ok(screen.getByText('Initial calendar notes'))
  assert.equal(chooseConversation('Calendar planning').getAttribute('aria-pressed'), 'true')

  const search = screen.getByRole('textbox', { name: '搜索会话名称' })
  await user.type(search, 'facts')
  assert.ok(chooseConversation('Source review'))
  assert.equal(screen.queryByRole('button', { name: /Calendar planning/ }), null)
  assert.ok(screen.getByText('Initial calendar notes'))
  await user.click(chooseConversation('Source review'))
  assert.ok(screen.getByRole('heading', { name: 'Source review', level: 2 }))
  assert.ok(screen.getByText('Initial source notes'))
  assert.equal(screen.queryByText('Initial calendar notes'), null)

  await user.clear(search)
  await user.type(search, 'unmatched query')
  assert.ok(screen.getByText('没有找到匹配的会话'))
  assert.ok(screen.getByText('Initial source notes'))
  await user.clear(search)
  assert.equal(chooseConversation('Source review').getAttribute('aria-pressed'), 'true')
})

test('drafts, sent messages and clearing records remain isolated between conversations', async () => {
  const user = userEvent.setup()
  const sent: { content: string; conversation: string }[] = []
  render(<BoaiAgentTemplate conversations={conversations} onMessageSend={(content, conversation) => sent.push({ content, conversation: conversation.id })} />)
  await user.type(composer(), 'Unsent source question')
  await user.click(chooseConversation('Calendar planning'))
  assert.equal(composer().value, '')
  await user.type(composer(), 'Calendar follow-up')
  await user.click(screen.getByRole('button', { name: '发送消息' }))
  assert.equal(composer().value, '')
  assert.ok(screen.getByText('Calendar follow-up'))

  await user.click(chooseConversation('Source review'))
  assert.equal(composer().value, 'Unsent source question')
  assert.ok(screen.getByText('Initial source notes'))
  assert.equal(screen.queryByText('Calendar follow-up'), null)
  await user.click(screen.getByRole('button', { name: '发送消息' }))
  assert.equal(composer().value, '')
  assert.ok(screen.getByText('Unsent source question'))

  await user.click(chooseConversation('Calendar planning'))
  assert.ok(screen.getByText('Initial calendar notes'))
  assert.ok(screen.getByText('Calendar follow-up'))
  assert.equal(screen.queryByText('Unsent source question'), null)
  await user.click(screen.getByRole('button', { name: '会话操作' }))
  await user.click(screen.getByRole('button', { name: '清空演示记录' }))
  assert.equal(screen.queryByText('Calendar follow-up'), null)
  await user.click(chooseConversation('Source review'))
  assert.ok(screen.getByText('Unsent source question'))
  assert.deepEqual(sent, [
    { content: 'Calendar follow-up', conversation: 'beta' },
    { content: 'Unsent source question', conversation: 'alpha' },
  ])
})

test('composer blocks empty sends, preserves Shift+Enter and IME drafts, and sends Enter once', async () => {
  const user = userEvent.setup()
  const sent: string[] = []
  render(<BoaiAgentTemplate conversations={conversations} onMessageSend={content => sent.push(content)} />)
  assert.equal((screen.getByRole('button', { name: '发送消息' }) as HTMLButtonElement).disabled, true)
  await user.type(composer(), '   ')
  await user.keyboard('{Enter}')
  assert.deepEqual(sent, [])
  await user.clear(composer())
  await user.type(composer(), 'First line')
  await user.keyboard('{Shift>}{Enter}{/Shift}')
  await user.type(composer(), 'Second line')
  assert.equal(composer().value, 'First line\nSecond line')
  assert.deepEqual(sent, [])
  fireEvent.keyDown(composer(), { key: 'Enter', code: 'Enter', isComposing: true })
  fireEvent.keyDown(composer(), { key: 'Enter', code: 'Enter', keyCode: 229 })
  assert.deepEqual(sent, [])
  assert.equal(composer().value, 'First line\nSecond line')
  await user.keyboard('{Enter}')
  assert.deepEqual(sent, ['First line\nSecond line'])
  assert.equal(composer().value, '')
  await user.keyboard('{Enter}')
  assert.equal(sent.length, 1)
})

test('details can open on either tab, follow the selected conversation, and close independently of the sidebar', async () => {
  const user = userEvent.setup()
  render(<BoaiAgentTemplate conversations={conversations} />)
  assert.equal(screen.queryByRole('complementary', { name: '工作空间详情' }), null)
  await user.click(screen.getByRole('button', { name: '打开详情' }))
  let detail = screen.getByRole('complementary', { name: '工作空间详情' })
  assert.ok(within(detail).getByRole('heading', { name: 'Source review' }))
  await user.click(chooseConversation('Calendar planning'))
  assert.ok(within(detail).getByRole('heading', { name: 'Calendar planning' }))

  const workspaceTab = screen.getByRole('tab', { name: '工作空间' })
  workspaceTab.focus()
  await user.keyboard('{End}')
  assert.equal(screen.getByRole('tab', { name: '资料' }).getAttribute('aria-selected'), 'true')
  assert.ok(within(detail).getByText('工作空间说明.md'))
  await user.keyboard('{Home}')
  assert.equal(workspaceTab.getAttribute('aria-selected'), 'true')
  assert.ok(within(detail).getByText('本地工作空间'))
  await user.click(screen.getAllByRole('button', { name: '关闭详情' })[0])
  assert.equal(screen.queryByRole('complementary', { name: '工作空间详情' }), null)

  await user.click(screen.getByRole('button', { name: '查看会话资料' }))
  detail = screen.getByRole('complementary', { name: '工作空间详情' })
  assert.ok(within(detail).getByText('界面布局.md'))
  await user.click(screen.getByRole('button', { name: '收起侧边栏' }))
  assert.equal(screen.queryByRole('textbox', { name: '搜索会话名称' }), null)
  assert.ok(screen.getByRole('complementary', { name: '工作空间详情' }))
  await user.click(screen.getByRole('button', { name: '展开侧边栏' }))
  assert.equal(chooseConversation('Calendar planning').getAttribute('aria-pressed'), 'true')
})

test('navigation, history and settings retain local edits when returning to conversations', async () => {
  const user = userEvent.setup()
  const pages: BoaiAgentPage[] = []
  render(<BoaiAgentTemplate conversations={conversations} onPageChange={page => pages.push(page)} />)
  await user.type(composer(), 'Draft before navigation')
  const rail = screen.getByRole('navigation', { name: '工作空间导航' })
  await user.click(within(rail).getByRole('button', { name: '日程' }))
  assert.ok(screen.getByText('已启用'))
  const schedule = screen.getByRole('switch', { name: /每日资料整理/ }) as HTMLInputElement
  await user.click(schedule)
  assert.equal(schedule.checked, false)
  assert.ok(screen.getByText('已暂停'))
  await user.click(within(rail).getByRole('button', { name: '资料库' }))
  assert.ok(screen.getByRole('heading', { name: '工作空间说明' }))
  await user.click(within(rail).getByRole('button', { name: '设置' }))
  const workspaceName = screen.getByRole('textbox', { name: /工作空间名称/ })
  await user.clear(workspaceName)
  await user.type(workspaceName, 'Studio workspace')
  await user.selectOptions(screen.getByRole('combobox', { name: /显示模式/ }), 'dark')
  await user.click(within(rail).getByRole('button', { name: '会话' }))
  assert.equal(composer().value, 'Draft before navigation')
  await user.click(screen.getByRole('button', { name: '后退' }))
  assert.equal((screen.getByRole('textbox', { name: /工作空间名称/ }) as HTMLInputElement).value, 'Studio workspace')
  await user.click(screen.getByRole('button', { name: '前进' }))
  assert.equal(composer().value, 'Draft before navigation')
  await user.click(within(rail).getByRole('button', { name: '日程' }))
  assert.equal((screen.getByRole('switch', { name: /每日资料整理/ }) as HTMLInputElement).checked, false)
  assert.deepEqual(pages, ['schedules', 'library', 'settings', 'conversations', 'settings', 'conversations', 'schedules'])
})

test('creating a conversation preserves previous drafts and uses the new conversation in send callbacks', async () => {
  const user = userEvent.setup()
  let recipient: BoaiAgentConversation | undefined
  render(<BoaiAgentTemplate conversations={conversations} onMessageSend={(_, conversation) => { recipient = conversation }} />)
  await user.type(composer(), 'Keep the existing draft')
  await user.click(screen.getByRole('button', { name: '新建会话' }))
  assert.ok(screen.getByRole('heading', { name: '新会话', level: 2 }))
  assert.equal(composer().value, '')
  await user.type(composer(), 'New conversation message')
  await user.click(screen.getByRole('button', { name: '发送消息' }))
  assert.equal(recipient?.name, '新会话')
  assert.ok(recipient?.id)
  assert.ok(!conversations.some(item => item.id === recipient?.id))
  await user.click(chooseConversation('Source review'))
  assert.equal(composer().value, 'Keep the existing draft')
  assert.equal(screen.queryByText('New conversation message'), null)
})

test('controlled switch requests changes without taking ownership of the host value', async () => {
  const user = userEvent.setup()
  const requested: boolean[] = []
  const view = render(<BoaiAgentToggle aria-label="Host notifications" checked={false} onChange={event => requested.push(event.target.checked)} />)
  const toggle = screen.getByRole('switch', { name: 'Host notifications' }) as HTMLInputElement
  toggle.focus()
  await user.keyboard(' ')
  assert.deepEqual(requested, [true])
  assert.equal(toggle.checked, false)
  view.rerender(<BoaiAgentToggle aria-label="Host notifications" checked disabled onChange={event => requested.push(event.target.checked)} />)
  assert.equal(toggle.checked, true)
  await user.click(toggle)
  assert.deepEqual(requested, [true])
})

test('controlled tabs skip disabled items, wrap focus, and expose only the selected linked panel', async () => {
  const user = userEvent.setup()
  const requested: string[] = []
  const items = [
    { value: 'overview', label: 'Overview', content: 'Overview body' },
    { value: 'disabled', label: 'Unavailable', content: 'Unavailable body', disabled: true },
    { value: 'files', label: 'Files', content: 'Files body' },
  ]
  function TabsHarness() {
    const [value, setValue] = useState('overview')
    return <BoaiAgentTabs items={items} value={value} onValueChange={next => { requested.push(next); setValue(next) }} label="Host tabs" />
  }
  render(<TabsHarness />)
  const tabs = within(screen.getByRole('tablist', { name: 'Host tabs' }))
  const overview = tabs.getByRole('tab', { name: 'Overview' })
  const files = tabs.getByRole('tab', { name: 'Files' })
  overview.focus()
  await user.keyboard('{ArrowRight}')
  assert.equal(document.activeElement, files)
  assert.equal(files.getAttribute('aria-selected'), 'true')
  const panel = screen.getByRole('tabpanel', { name: 'Files' })
  assert.equal(files.getAttribute('aria-controls'), panel.id)
  assert.ok(within(panel).getByText('Files body'))
  assert.equal(screen.queryByRole('tabpanel', { name: 'Overview' }), null)
  await user.keyboard('{ArrowRight}')
  assert.equal(document.activeElement, overview)
  await user.keyboard('{ArrowLeft}')
  assert.equal(document.activeElement, files)
  await user.keyboard('{Home}')
  assert.equal(document.activeElement, overview)
  await user.keyboard('{End}')
  assert.equal(document.activeElement, files)
  await user.click(tabs.getByRole('tab', { name: 'Unavailable' }))
  assert.deepEqual(requested, ['files', 'overview', 'files', 'overview', 'files'])
})

test('tab requests leave selection under host control until the value prop changes', async () => {
  const user = userEvent.setup()
  const requested: string[] = []
  const items = [
    { value: 'overview', label: 'Overview', content: 'Host overview' },
    { value: 'files', label: 'Files', content: 'Host files' },
  ]
  const view = render(<BoaiAgentTabs items={items} value="overview" onValueChange={value => requested.push(value)} />)
  await user.click(screen.getByRole('tab', { name: 'Files' }))
  assert.deepEqual(requested, ['files'])
  assert.ok(screen.getByRole('tabpanel', { name: 'Overview' }))
  assert.equal(screen.queryByRole('tabpanel', { name: 'Files' }), null)
  view.rerender(<BoaiAgentTabs items={items} value="files" onValueChange={value => requested.push(value)} />)
  assert.ok(screen.getByRole('tabpanel', { name: 'Files' }))
  assert.equal(screen.queryByRole('tabpanel', { name: 'Overview' }), null)
})
