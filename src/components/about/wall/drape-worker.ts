import { drape, type Sheet } from './drape'

addEventListener('message', ({ data }: MessageEvent<Sheet>) => {
  const made = drape(data)
  postMessage(made, { transfer: made.frames.map(({ buffer }) => buffer) })
})
