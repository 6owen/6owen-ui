import type { ReactElement } from "react"

export function CrommaBubbleSurface(props: {
  side: "incoming" | "outgoing"
  form: { kind: "capsule"; tail: boolean }
  width: number
  height: number
}): ReactElement
