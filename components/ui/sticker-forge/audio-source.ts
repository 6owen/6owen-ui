/*
[INPUT]: 浏览器可读取的音频 URL 与 fetch/FileReader 能力。
[OUTPUT]: 可供 Web Audio 解码的 ArrayBuffer，并处理 data/blob/http source。
[POS]: 从 CatsJuice/sticker-forge `068caa49` 基于 MIT 许可移植的音频加载 helper。

[PROTOCOL]:
1. 一旦本文件变化，必须同步更新 Header、LICENSE.md 与所属 `.folder.md`。
2. 更新后必须检查 PeelAudioEngine 的加载与取消合同。
*/

export async function loadAudioSource(
  src: string,
  signal?: AbortSignal,
): Promise<ArrayBuffer> {
  const response = await fetch(src, { signal })
  if (!response.ok) {
    throw new Error(`Peel audio request failed with ${response.status}.`)
  }
  return response.arrayBuffer()
}
