import { test, afterEach } from "node:test"
import assert from "node:assert/strict"
import { useMemo } from "react"
import { render, screen, cleanup, fireEvent, waitFor, act, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { AssistantRuntimeProvider, useLocalRuntime, SimpleImageAttachmentAdapter, type ChatModelAdapter } from "@assistant-ui/react"
import { CrommaComposer } from "../components/ui/cromma-composer"

function Harness({ adapter, onModeChange }: {adapter: ChatModelAdapter; onModeChange?: (mode: string) => void}) {
  const attachments = useMemo(() => new SimpleImageAttachmentAdapter(), [])
  const runtime = useLocalRuntime(adapter, { adapters: { attachments } })
  return <AssistantRuntimeProvider runtime={runtime}><CrommaComposer onModeChange={onModeChange} /></AssistantRuntimeProvider>
}
afterEach(cleanup)

test("empty content is disabled; Shift+Enter and IME Enter preserve the draft; Enter sends exactly once", async () => {
  const calls: string[] = []
  render(<Harness adapter={{ async run({messages}) { calls.push(messages.at(-1)!.content.map(p => p.type==='text'?p.text:'').join('')); return {content:[{type:'text',text:'local response'}]} } }} />)
  const user = userEvent.setup()
  const input = screen.getByRole('textbox', {name:'消息'})
  assert.equal((screen.getByRole('button',{name:'发送'}) as HTMLButtonElement).disabled,true)
  await user.type(input,'记录体重')
  await user.keyboard('{Shift>}{Enter}{/Shift}')
  assert.equal(calls.length,0)
  assert.ok((input as HTMLTextAreaElement).value.includes('\n'))
  fireEvent.keyDown(input,{key:'Enter',code:'Enter',isComposing:true,keyCode:229})
  assert.equal(calls.length,0)
  await user.type(input,'每日提醒')
  await user.keyboard('{Enter}')
  await waitFor(() => assert.equal(calls.length,1))
  assert.ok(calls[0].includes('记录体重\n每日提醒'))
  await waitFor(() => assert.equal((input as HTMLTextAreaElement).value,''))
})

test("send swaps to cancel, which aborts the actual runtime run", async () => {
  let signal: AbortSignal | undefined
  render(<Harness adapter={{ run({abortSignal}) { signal=abortSignal; return new Promise((resolve,reject)=>{abortSignal.addEventListener('abort',()=>reject(new DOMException('Aborted','AbortError')),{once:true})}) } }} />)
  const user = userEvent.setup()
  await user.type(screen.getByRole('textbox',{name:'消息'}),'测试停止')
  await user.click(screen.getByRole('button',{name:'发送'}))
  await user.click(await screen.findByRole('button',{name:'停止生成'}))
  await waitFor(()=>assert.equal(signal?.aborted,true))
  await screen.findByRole('button',{name:'发送'})
})

test("target menu updates the controlled integration callback", async () => {
  let mode = ''
  render(<Harness adapter={{async run(){return {content:[]}}}} onModeChange={value=>{mode=value}} />)
  const user = userEvent.setup()
  await user.click(screen.getByRole('button',{name:'制作对象：为我制作'}))
  await user.click(await screen.findByRole('menuitemradio',{name:'为团队制作'}))
  assert.equal(mode,'team')
  assert.ok(screen.getByRole('button',{name:'制作对象：为团队制作'}))
})

test("attachment picker stages an image in the runtime and remove clears it", async () => {
  render(<Harness adapter={{async run(){return {content:[]}}}} />)
  const user = userEvent.setup()
  await user.click(screen.getByRole('button',{name:'添加附件'}))
  const picker = document.querySelector<HTMLInputElement>('input[type="file"]')!
  assert.ok(picker)
  const file = new File([new Uint8Array([137,80,78,71])],'reference.png',{type:'image/png'})
  await act(async()=>{fireEvent.change(picker,{target:{files:[file]}})})
  await screen.findByText('reference.png')
  await user.click(screen.getByRole('button',{name:'移除附件'}))
  await waitFor(()=>assert.equal(screen.queryByText('reference.png'),null))
})


test("menu remains inside the isolated preview shadow root", async () => {
  const host = document.createElement('div')
  document.body.appendChild(host)
  const shadow = host.attachShadow({mode:'open'})
  const container = document.createElement('div')
  shadow.appendChild(container)
  const view = render(<Harness adapter={{async run(){return {content:[]}}}} />, {container})
  const queries = within(container)
  const user = userEvent.setup()
  await user.click(queries.getByRole('button',{name:'制作对象：为我制作'}))
  const menu = await queries.findByRole('menu')
  assert.equal(menu.getRootNode(),shadow)
  await user.click(queries.getByRole('menuitemradio',{name:'为团队制作'}))
  assert.ok(queries.getByRole('button',{name:'制作对象：为团队制作'}))
  view.unmount()
  host.remove()
})
