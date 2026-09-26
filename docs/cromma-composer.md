# Cromma Composer

An assistant-ui composer using the capsule surface from the Cromma homepage. The existing site framework is unchanged; this component is registered under **Chat Input → Cromma Composer**.

## Install

With the component library running locally:

```sh
npx shadcn@latest add http://127.0.0.1:4173/r/cromma-composer.json
```

The registry includes the composer, the Cromma Button it composes, their styles and utility function. A React application with Tailwind CSS v4 is required.

## Runtime integration

The component consumes the nearest `AssistantRuntimeProvider`. It does not create a runtime or select an AI service. Use your existing assistant-ui runtime, or connect a `ChatModelAdapter` with `useLocalRuntime`:

```tsx
"use client"

import { useMemo } from "react"
import {
  AssistantRuntimeProvider,
  CompositeAttachmentAdapter,
  SimpleImageAttachmentAdapter,
  SimpleTextAttachmentAdapter,
  useLocalRuntime,
  type ChatModelAdapter,
} from "@assistant-ui/react"
import { CrommaComposer } from "@/components/ui/cromma-composer"

export function ChatInput({ adapter }: { adapter: ChatModelAdapter }) {
  const attachments = useMemo(() => new CompositeAttachmentAdapter([
    new SimpleImageAttachmentAdapter(),
    new SimpleTextAttachmentAdapter(),
  ]), [])
  const runtime = useLocalRuntime(adapter, { adapters: { attachments } })
  return (
    <AssistantRuntimeProvider runtime={runtime}>
      <CrommaComposer />
    </AssistantRuntimeProvider>
  )
}
```

Supply an adapter that calls your backend and respects `abortSignal`. Without an attachment adapter, assistant-ui disables the attachment control. Configure accepted formats according to your backend.

## Props

| Prop | Purpose |
| --- | --- |
| `placeholder` | Input placeholder; defaults to the text in the reference screenshot. |
| `modes` | Array of `{ value, label }` target choices. Pass `[]` to hide the selector. |
| `mode` / `onModeChange` | Controlled target selection. The host uses this value when preparing its model request. |
| `defaultMode` | Initial uncontrolled target selection. |
| `className` | Layout styles for the outer wrapper. |
| Remaining props | Forwarded to `ComposerPrimitive.Root`. |

The component uses `ComposerPrimitive.Input`, `Send`, `Cancel`, `AddAttachment`, `Attachments`, and `AttachmentDropzone`. Attachment names/removal use `AttachmentPrimitive`; the mode selector uses Base UI Menu.

Desktop Enter sends; Shift+Enter inserts a newline. Enter during IME composition does not send. Touch Enter inserts a newline. The send control is gated by assistant-ui state and switches to a cancel control while running.

The preview's local adapter acknowledges a request after a short delay so cancellation can be tested. It does not call an AI service. It stages images and text attachments locally.

## Visual source

- https://cromma.ai/ — public hero `form` and its stylesheet, matching the supplied screenshot.
- 3rem capsule radius with squircle corners; gradient surface and menu shadow tokens from Cromma.
- Internal surface inherits the outer corner shape and border radius.
- `.dark` or `[data-theme="dark"]` on an ancestor switches the theme.
- The example heading is preview content, outside the reusable composer.

## References and checks

- https://www.assistant-ui.com/docs/primitives/composer
- https://www.assistant-ui.com/docs/guides/attachments
- https://www.assistant-ui.com/docs/runtimes/custom/local-runtime

`npm run test:composer` exercises send gating, newline/IME behavior, cancellation, target selection, attachments, and menu rendering inside the isolated preview. `npm run check:components` checks the component types.
