// Render in CSS pixels. The DOM reel beneath the canvas also works without WebGL or CORS.
const vertex = `
attribute vec2 corner;
uniform vec2 screen;
uniform vec4 rect;
varying vec2 uv;

void main() {
  uv = corner;
  vec2 p = (rect.xy + corner * rect.zw) / screen;
  gl_Position = vec4(p.x * 2.0 - 1.0, 1.0 - p.y * 2.0, 0.0, 1.0);
}
`

const fragment = `
precision highp float;
varying vec2 uv;
uniform vec4 rect;
uniform float time;
uniform float seed;
uniform float wavePass;
uniform sampler2D still;
uniform vec2 crop;

float hash(vec2 cell) {
  return fract(sin(dot(cell, vec2(12.9898, 78.233))) * 43758.5453);
}

float sweep(float x, float phase) {
  float position = fract(phase);
  float distance = x - mix(-0.18, 1.18, position);
  return exp(-distance * distance * 68.0) * sin(position * 3.14159);
}

vec4 emulsion() {
  vec2 px = uv * rect.zw;
  float axis = uv.x + uv.y * 0.12 + 0.018 * sin(uv.y * 6.5 + time * 1.6);
  float energy = sweep(axis, time / 3.2) + 0.72 * sweep(axis, time / 3.2 + 0.52);
  vec2 grid = (px + vec2(time * 14.0, 0.0)) / 7.4;
  float dot = 1.0 - smoothstep(0.035, 0.18, length(fract(grid) - 0.5));
  float sparkle = 0.52 + 0.48 * sin(time * 3.4 + hash(floor(grid)) * 6.28);
  vec2 dust = (px - vec2(time * 68.0, 4.0 * sin(px.x * 0.012 + time))) / 36.0;
  vec2 cell = floor(dust);
  vec2 center = 0.2 + 0.6 * vec2(hash(cell), hash(cell + 19.0));
  float glint = exp(-32.0 * distance(fract(dust), center)) * pow(hash(cell + 2.0), 3.0);
  float glow = clamp(0.52 * energy + dot * sparkle * (0.14 + energy) + glint, 0.0, 0.95);
  return vec4(mix(vec3(0.12, 0.77, 0.46), vec3(0.76, 1.0, 0.88), min(dot + glint, 1.0)), glow);
}

vec4 frame() {
  const float pad = 14.0;
  vec2 radius = rect.zw * 0.5 - pad;
  vec2 point = (uv - 0.5) * rect.zw;
  vec2 unit = point / radius;
  float angle = atan(unit.y, unit.x);
  float t = time + seed * 3.1;
  vec2 box = abs(point) - radius + 9.0;
  float edge = min(max(box.x, box.y), 0.0) + length(max(box, 0.0)) - 9.0;
  edge += 0.75 * sin(angle * 3.0 + t * 1.8) + 0.47 * sin(angle * 5.0 - t * 2.1);
  if (edge > 13.0) discard;

  float bevel = smoothstep(-24.0, 1.0, edge);
  vec2 lens = unit * mix(0.91, 1.0, clamp(dot(unit, unit) * 0.6, 0.0, 1.0));
  lens += 0.009 * vec2(sin(unit.y * 4.0 + t), cos(unit.x * 3.8 - t)) * (0.4 + bevel);
  vec2 sampleAt = 0.5 + (lens * 0.5) * crop;
  vec2 shift = (unit / max(length(unit), 0.001)) * bevel * bevel * 0.033;
  vec3 photo = texture2D(still, sampleAt).rgb * 0.5
             + texture2D(still, sampleAt + shift).rgb * 0.25
             + texture2D(still, sampleAt - shift).rgb * 0.25;

  // Pick the rim colors from each still and move a fine highlight around the glass.
  vec3 toneA = texture2D(still, vec2(0.28, 0.44)).rgb;
  vec3 toneB = texture2D(still, vec2(0.72, 0.57)).rgb;
  vec3 tone = mix(toneA, toneB, 0.5 + 0.5 * sin(angle - t * 0.9));
  vec3 rim = mix(vec3(0.94, 0.73, 0.47), tone / max(0.32, max(tone.r, max(tone.g, tone.b))), 0.64);
  vec3 pearl = 0.68 + 0.27 * cos(angle - t * 0.86 + vec3(0.0, 2.1, 4.2));
  rim = mix(rim, pearl, 0.32);
  float gloss = exp(-8.0 * dot((unit + vec2(0.32, 0.52)) * vec2(1.0, 2.6),
                              (unit + vec2(0.32, 0.52)) * vec2(1.0, 2.6)));
  float halo = exp(-max(0.0, edge) * 0.32);
  float ring = smoothstep(-12.0, -2.0, edge);
  vec3 color = mix(photo + 0.07 * gloss, rim, max(0.37 * bevel * bevel, ring * 0.92));
  color += vec3(0.14) * ring * pow(0.5 + 0.5 * cos(angle - t * 1.3), 8.0);
  return vec4(color, halo * (1.0 - smoothstep(6.0, 13.0, edge)) * 0.96);
}

void main() {
  if (wavePass > 0.5) gl_FragColor = emulsion();
  else gl_FragColor = frame();
}
`

export function createFilmProjection(canvas: HTMLCanvasElement, sources: readonly string[], repaint: () => void) {
  const gl = canvas.getContext("webgl", {
    alpha: true, depth: false, stencil: false, antialias: false, powerPreference: "low-power",
  })
  if (!gl || sources.length === 0) return null

  const program = gl.createProgram()
  if (!program) return null
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(type)
    if (!shader) {
      gl.deleteProgram(program)
      return null
    }
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
    gl.deleteShader(shader)
  }
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program)
    return null
  }

  const corners = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, corners)
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW)
  gl.useProgram(program)
  const corner = gl.getAttribLocation(program, "corner")
  gl.enableVertexAttribArray(corner)
  gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0)
  gl.enable(gl.BLEND)
  gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA)

  const location = (name: string) => gl.getUniformLocation(program, name)
  const screen = location("screen"), rect = location("rect"), time = location("time")
  const seed = location("seed"), wavePass = location("wavePass"), crop = location("crop")
  gl.uniform1i(location("still"), 0)

  const maximumSize = gl.getParameter(gl.MAX_TEXTURE_SIZE) as number
  let loaded = 0
  let disposed = false
  const frames = sources.map((source) => {
    const image = new Image()
    const texture = gl.createTexture()
    image.crossOrigin = "anonymous"
    image.onload = () => {
      if (disposed || !texture || gl.isContextLost()) return
      if (image.naturalWidth > maximumSize || image.naturalHeight > maximumSize) return
      gl.bindTexture(gl.TEXTURE_2D, texture)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, image)
      loaded++
      if (loaded === sources.length) repaint()
    }
    image.src = source
    return { image, texture }
  })

  return {
    draw(width: number, height: number, offset: number, seconds: number) {
      if (loaded !== frames.length || disposed || gl.isContextLost()) return false
      const ratio = Math.min(window.devicePixelRatio || 1, 1.3)
      const pixelWidth = Math.round(width * ratio), pixelHeight = Math.round(height * ratio)
      if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
        canvas.width = pixelWidth
        canvas.height = pixelHeight
      }
      gl.viewport(0, 0, pixelWidth, pixelHeight)
      gl.clear(gl.COLOR_BUFFER_BIT)
      gl.uniform2f(screen, width, height)
      gl.uniform1f(time, seconds + 1.2)
      gl.uniform1f(wavePass, 1)
      gl.uniform4f(rect, 0, 0, width, height)
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)

      const frameHeight = height - 28
      const frameWidth = frameHeight * 21 / 9
      const step = frameWidth + 22
      const first = Math.floor((offset - 14) / step)
      gl.uniform1f(wavePass, 0)
      for (let index = first; index * step - offset < width + 14; index++) {
        const key = (index % frames.length + frames.length) % frames.length
        const { texture, image } = frames[key]
        const aspect = image.naturalWidth / image.naturalHeight
        gl.bindTexture(gl.TEXTURE_2D, texture)
        gl.uniform2f(crop, Math.min(1, (21 / 9) / aspect), Math.min(1, aspect / (21 / 9)))
        gl.uniform1f(seed, key * 0.43 + 0.17)
        gl.uniform4f(rect, index * step - offset - 14, 0, frameWidth + 28, height)
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
      }
      return true
    },
    dispose() {
      disposed = true
      for (const { image, texture } of frames) {
        image.onload = null
        gl.deleteTexture(texture)
      }
      gl.deleteBuffer(corners)
      gl.deleteProgram(program)
    },
  }
}
