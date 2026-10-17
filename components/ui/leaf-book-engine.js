// Extracted from the user-provided Leaf edition. See leaf-book.SOURCES.md.
import { PMREMGenerator, Scene, Color, Mesh, PlaneGeometry, MeshBasicMaterial, RectAreaLight, MeshStandardMaterial, DataTexture, RepeatWrapping, LinearFilter, LinearMipmapLinearFilter, CanvasTexture, MeshPhysicalMaterial, Vector2, BoxGeometry, MathUtils, BufferGeometry, BufferAttribute, DynamicDrawUsage, Euler, WebGLRenderer, SRGBColorSpace, PerspectiveCamera, HemisphereLight, DirectionalLight, Group, Raycaster, Plane, Vector3, Quaternion, ShadowMaterial } from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { RectAreaLightUniformsLib } from "three/addons/lights/RectAreaLightUniformsLib.js";
const STAGING = {
  gallery: {
    label: `Gallery`,
    background: `#f4f4f1`,
    key: 1.5,
    fill: 0.25,
    ambient: 0.35,
    angle: [0.23, 0.38, -0.035],
    light: [-3.8, 5, 7]
  },
  archive: {
    label: `Archive`,
    background: `#e7e4de`,
    key: 1.7,
    fill: 0.12,
    ambient: 0.25,
    angle: [0.35, -0.52, -0.035],
    light: [-5, 2.5, 6]
  },
  night: {
    label: `Night edition`,
    background: `#202222`,
    key: 1.8,
    fill: 0.2,
    ambient: 0.18,
    angle: [0.23, -0.38, -0.02],
    light: [-3, 4.5, 6]
  }
};
function createStudioLighting(e2) {
  RectAreaLightUniformsLib.init();
  let t2 = new PMREMGenerator(e2.renderer),
    n2 = new Scene();
  n2.background = new Color(`#151515`);
  let r2 = [];
  for (let [e3, t3, i2, a2, o2, s2] of [[5, 8, -4, 3, 6, 4], [1.1, 9, 5, 1, 3, 2.5], [7, 2, 0, -5, 4, 0.8]]) {
    let c2 = new Mesh(new PlaneGeometry(e3, t3), new MeshBasicMaterial({
      color: new Color().setScalar(s2),
      side: 2
    }));
    c2.position.set(i2, a2, o2);
    c2.lookAt(0, 0, 0);
    n2.add(c2);
    r2.push(c2);
  }
  e2.studioEnvironment = t2.fromScene(n2, 0.025);
  e2.scene.environment = e2.studioEnvironment.texture;
  r2.forEach(e3 => {
    e3.geometry.dispose();
    e3.material.dispose();
  });
  t2.dispose();
  e2.softbox = new RectAreaLight(16777215, 3.2, 5, 7);
  e2.softbox.position.set(-4, 3, 6);
  e2.softbox.lookAt(0, 0, 0);
  e2.scene.add(e2.softbox);
  e2.rimbox = new RectAreaLight(16777215, 2, 1, 7);
  e2.rimbox.position.set(4, 0, 3);
  e2.rimbox.lookAt(0, 0, 0);
  e2.scene.add(e2.rimbox);
}
function applyStaging(e2, t2) {
  let n2 = STAGING[t2] || STAGING.gallery;
  e2.renderer.toneMappingExposure = 0.72;
  e2.hemisphereLight.color.set(16777215);
  e2.hemisphereLight.groundColor.set(3684403);
  e2.hemisphereLight.intensity = 0.09;
  e2.keyLight.color.set(16777215);
  e2.keyLight.intensity = n2.key * 0.48;
  e2.keyLight.position.set(...n2.light);
  e2.fillLight.color.set(16777215);
  e2.fillLight.intensity = n2.fill * 0.3;
  e2.fillLight.position.set(4, -1, 6);
  e2.floor && (e2.floor.material.opacity = t2 === `night` ? 0.18 : 0.1);
  e2.softbox && (e2.softbox.position.set(...n2.light), e2.softbox.lookAt(0, 0, 0));
}
function createPageEdgeMaterial() {
  let e2 = new MeshStandardMaterial({
    color: 15263197,
    roughness: 0.95
  });
  return e2.onBeforeCompile = e3 => {
    e3.vertexShader = `varying float vLeafEdge;
` + e3.vertexShader.replace(`#include <begin_vertex>`, `#include <begin_vertex>
vLeafEdge = position.z;`);
    e3.fragmentShader = `varying float vLeafEdge;
` + e3.fragmentShader.replace(`#include <color_fragment>`, `#include <color_fragment>
      float frequency = 900.0;
      float footprint = fwidth(vLeafEdge * frequency);
      float lines = sin(vLeafEdge * frequency) * (1.0 - smoothstep(.4, 2.0, footprint));
      diffuseColor.rgb *= .97 + lines * .025;
    `);
  }, e2.customProgramCacheKey = () => `leaf-paper-edge-v1`, e2;
}
var roughnessTextureCache = /* @__PURE__ */new Map();
let activeScenes = 0;
function createRoughnessTexture(t2) {
  if (roughnessTextureCache.has(t2)) return roughnessTextureCache.get(t2);
  let n2 = new Uint8Array(65536);
  for (let e2 = 0; e2 < 128; e2++) for (let r3 = 0; r3 < 128; r3++) {
    let i2 = Math.sin(r3 * 127.1 + e2 * 311.7) * 43758.5453,
      a2 = Math.round((t2 === `laminate` ? 0.8 : 0.93) * 255 - (i2 - Math.floor(i2)) * (t2 === `linen` ? 45 : 20)),
      o2 = (e2 * 128 + r3) * 4;
    n2[o2] = n2[o2 + 1] = n2[o2 + 2] = a2;
    n2[o2 + 3] = 255;
  }
  let r2 = new DataTexture(n2, 128, 128);
  return r2.wrapS = r2.wrapT = RepeatWrapping, r2.repeat.set(8, 10), r2.magFilter = LinearFilter, r2.minFilter = LinearMipmapLinearFilter, r2.generateMipmaps = true, r2.needsUpdate = true, roughnessTextureCache.set(t2, r2), r2;
}
function reliefNormalMap(e2, t2 = 2) {
  let {
      width: n2,
      height: r2
    } = e2,
    o2 = e2.getContext(`2d`).getImageData(0, 0, n2, r2).data,
    s2 = new Uint8Array(n2 * r2 * 4),
    c2 = (e3, t3) => o2[(Math.min(r2 - 1, Math.max(0, t3)) * n2 + Math.min(n2 - 1, Math.max(0, e3))) * 4] / 255;
  for (let e3 = 0; e3 < r2; e3++) for (let r3 = 0; r3 < n2; r3++) {
    let i2 = (c2(r3 - 1, e3) - c2(r3 + 1, e3)) * t2,
      a2 = (c2(r3, e3 - 1) - c2(r3, e3 + 1)) * t2,
      o3 = 1 / Math.sqrt(i2 * i2 + a2 * a2 + 1),
      l3 = (e3 * n2 + r3) * 4;
    s2[l3] = (i2 * o3 * 0.5 + 0.5) * 255;
    s2[l3 + 1] = (a2 * o3 * 0.5 + 0.5) * 255;
    s2[l3 + 2] = (o3 * 0.5 + 0.5) * 255;
    s2[l3 + 3] = 255;
  }
  let l2 = new DataTexture(s2, n2, r2);
  return l2.flipY = true, l2.magFilter = LinearFilter, l2.minFilter = LinearMipmapLinearFilter, l2.generateMipmaps = true, l2.needsUpdate = true, l2;
}
function createCoverMaterial(e2, t2, n2 = e2.coverTexture, r2 = `front`) {
  let i2 = t2.leafMaterial || `linen`,
    a2 = t2.leafFinish || `ink`,
    o2 = t2.leafRelief;
  e2.surfaceTextures ||= {};
  e2.surfaceTextures[r2]?.forEach(e3 => e3.dispose());
  let s2 = o2 ? reliefNormalMap(o2, a2 === `emboss` ? 6 : 3) : null,
    c2 = t2.leafMask ? new CanvasTexture(t2.leafMask) : null;
  e2.surfaceTextures[r2] = [s2, c2].filter(Boolean);
  let l2 = new MeshPhysicalMaterial({
    map: n2,
    roughness: i2 === `laminate` ? 0.28 : 0.9,
    roughnessMap: createRoughnessTexture(i2),
    normalMap: s2,
    normalScale: new Vector2(1, 1),
    metalness: 0,
    envMapIntensity: 0.65,
    sheen: i2 === `linen` ? 0.45 : 0,
    sheenRoughness: 0.85,
    sheenColor: new Color(13091769),
    clearcoat: i2 === `laminate` ? 0.85 : +(a2 === `varnish`),
    clearcoatRoughness: i2 === `laminate` ? 0.18 : 0.12,
    specularIntensity: i2 === `linen` ? 0.35 : 0.7
  });
  return a2 === `varnish` && c2 && (l2.clearcoatMap = c2), a2 === `foil` && c2 && (l2.metalnessMap = c2, l2.metalness = 1, l2.roughness = 0.3), l2;
}
function shadePageMaterial(e2, t2, n2 = false) {
  return n2 ? (e2.onBeforeCompile = e3 => {
    e3.vertexShader = `varying vec3 vLeafNormal; varying vec2 vLeafUv;
` + e3.vertexShader.replace(`#include <begin_vertex>`, `#include <begin_vertex>
vLeafNormal = normalize(normalMatrix * normal); vLeafUv = uv;`);
    e3.fragmentShader = `varying vec3 vLeafNormal; varying vec2 vLeafUv;
` + e3.fragmentShader;
    let n3 = t2 === `right` ? `1.0 - vLeafUv.x` : `vLeafUv.x`;
    e3.fragmentShader = e3.fragmentShader.replace(`#include <opaque_fragment>`, `
      float facing = abs(normalize(vLeafNormal).z);
      float binding = exp(-(${n3}) * 95.0);
      float fold = (1.0 - facing) * .22;
      outgoingLight *= 1.0 - fold - binding * .045;
      #include <opaque_fragment>`);
  }, e2.customProgramCacheKey = () => `leaf-fibre-${t2}-${n2}-v2`, e2.roughnessMap = createRoughnessTexture(`paper`), e2.envMapIntensity = 0.3, e2.specularIntensity = 0.3, e2) : e2;
}
var BINDINGS = {
  hardcover: {
    label: `Hardcover`,
    thickness: 0.065,
    overhang: 0.06,
    radius: 0.016,
    flex: 0,
    spine: 0.052,
    stack: 1
  },
  softcover: {
    label: `Softcover`,
    thickness: 0.017,
    overhang: 0.015,
    radius: 4e-3,
    flex: 0.065,
    spine: 0.028,
    stack: 0.72
  },
  magazine: {
    label: `Magazine`,
    thickness: 7e-3,
    overhang: 6e-3,
    radius: 2e-3,
    flex: 0.13,
    spine: 0.012,
    stack: 0.35
  }
};
function getBinding(e2) {
  return BINDINGS[e2] || BINDINGS.hardcover;
}
function createCoverGeometry(e2, t2, n2) {
  let r2 = getBinding(n2),
    i2 = r2.flex ? new BoxGeometry(e2 + r2.overhang, t2 + r2.overhang * 2, r2.thickness, 64, 16, 1) : new RoundedBoxGeometry(e2 + r2.overhang, t2 + r2.overhang * 2, r2.thickness, 16, r2.radius);
  if (!r2.flex) {
    let t3 = i2.attributes.position;
    for (let n3 = 0; n3 < t3.count; n3++) {
      let i3 = t3.getX(n3) + (e2 + r2.overhang) / 2,
        a3 = t3.getZ(n3),
        o3 = Math.exp(-(((i3 - 0.105) / 0.038) ** 2)) * 6e-3;
      a3 > 0.012 && t3.setZ(n3, a3 - o3);
    }
    t3.needsUpdate = true;
    i2.computeVertexNormals();
  }
  let a2 = i2.attributes.uv,
    o2 = i2.attributes.position;
  for (let n3 of i2.groups.filter(e3 => e3.materialIndex >= 4)) for (let s2 = n3.start; s2 < n3.start + n3.count; s2++) {
    let c2 = i2.index ? i2.index.getX(s2) : s2,
      l2 = o2.getX(c2) / (e2 + r2.overhang) + 0.5;
    a2.setXY(c2, n3.materialIndex === 5 ? 1 - l2 : l2, o2.getY(c2) / (t2 + r2.overhang * 2) + 0.5);
  }
  return a2.needsUpdate = true, i2.userData.restPositions = i2.attributes.position.array.slice(), i2;
}
function updateCoverBend(e2, t2, n2, r2, i2 = false) {
  let a2 = getBinding(r2);
  if (!a2.flex) return;
  let o2 = e2.attributes.position,
    s2 = e2.userData.restPositions,
    c2 = Math.sin(Math.PI * t2);
  for (let e3 = 0; e3 < o2.count; e3++) {
    let t3 = s2[e3 * 3],
      r3 = s2[e3 * 3 + 1],
      l2 = s2[e3 * 3 + 2],
      u2 = MathUtils.clamp((i2 ? n2 / 2 - t3 : t3 + n2 / 2) / n2, 0, 1),
      d2 = a2.flex * n2 * c2 * u2 * u2 * (1 - u2 * 0.45);
    o2.setXYZ(e3, t3, r3, l2 + d2 * (i2 ? 1 : -1));
  }
  o2.needsUpdate = true;
  e2.computeVertexNormals();
}
function createSheetEdge(e2, t2 = 128, n2 = 40) {
  let r2 = [];
  for (let e3 = 0; e3 <= t2; e3++) r2.push(e3);
  for (let e3 = 1; e3 <= n2; e3++) r2.push(e3 * (t2 + 1) + t2);
  for (let e3 = t2 - 1; e3 >= 0; e3--) r2.push(n2 * (t2 + 1) + e3);
  for (let e3 = n2 - 1; e3 > 0; e3--) r2.push(e3 * (t2 + 1));
  let i2 = new BufferGeometry();
  i2.setAttribute(`position`, new BufferAttribute(new Float32Array(r2.length * 6), 3));
  let a2 = [];
  for (let e3 = 0; e3 < r2.length; e3++) {
    let t3 = e3 * 2,
      n3 = (e3 + 1) % r2.length * 2;
    a2.push(t3, n3, t3 + 1, t3 + 1, n3, n3 + 1);
  }
  i2.setIndex(a2);
  i2.userData.rim = r2;
  let o2 = new Mesh(i2, new MeshPhysicalMaterial({
    color: `#e9e7e0`,
    roughness: 0.87,
    side: 2
  }));
  return o2.frustumCulled = false, updateSheetEdge(o2, e2), o2;
}
function updateSheetEdge(e2, t2) {
  let n2 = t2.attributes.position,
    r2 = t2.attributes.normal,
    i2 = e2.geometry.attributes.position;
  e2.geometry.userData.rim.forEach((e3, t3) => {
    for (let a2 = 0; a2 < 2; a2++) {
      let o2 = (a2 - 0.5) * 3e-3;
      i2.setXYZ(t3 * 2 + a2, n2.getX(e3) + r2.getX(e3) * o2, n2.getY(e3) + r2.getY(e3) * o2, n2.getZ(e3) + r2.getZ(e3) * o2);
    }
  });
  i2.needsUpdate = true;
  e2.geometry.computeVertexNormals();
}
var TURN_DURATION = 0.95;
function turnEase(e2) {
  let t2 = Math.min(1, Math.max(0, e2)),
    n2 = 0.8,
    r2 = 1.2 / 2;
  return {
    progress: (t2 - n2 * t2 * t2 / 2) / r2,
    speed: (1 - n2 * t2) / r2
  };
}
var COVER_THICKNESS = 0.065,
  FRONT_OFFSET = 0.16,
  COVER_OVERHANG = 0.06;
FRONT_OFFSET - COVER_THICKNESS / 2 - 2e-3;
function coverBounds(e2, t2, n2 = 4) {
  let r2 = Math.min(1, Math.max(0, e2)),
    i2 = -Math.PI * r2,
    a2 = Math.cos(i2),
    o2 = Math.sin(i2),
    s2 = [];
  for (let e3 of [0, t2 + COVER_OVERHANG]) for (let t3 of [-n2 / 2 - 0.07, n2 / 2 + 0.07]) for (let n3 of [FRONT_OFFSET - COVER_THICKNESS / 2, 0.1925]) s2.push({
    x: e3 * a2 + n3 * o2,
    y: t3,
    z: -e3 * o2 + n3 * a2
  });
  for (let e3 of [0, t2 + 0.075]) for (let t3 of [-n2 / 2 - 0.07, n2 / 2 + 0.07]) for (let n3 of [-0.133, 0.1]) s2.push({
    x: e3,
    y: t3,
    z: n3
  });
  let c2 = Math.min(...s2.map(e3 => e3.x)),
    l2 = Math.max(...s2.map(e3 => e3.x));
  return {
    angle: i2,
    corners: s2,
    centerX: (c2 + l2) / 2,
    minX: c2,
    maxX: l2
  };
}
function fitCoverBounds(e2, t2, n2, r2, i2 = 27, a2 = 11.5, o2 = {
  x: -0.055,
  y: 0,
  z: 0
}) {
  let s2 = coverBounds(e2, t2, n2),
    c2 = Math.tan(i2 * Math.PI / 360),
    l2 = c2 * r2,
    u2 = Math.cos(o2.x),
    d2 = Math.sin(o2.x),
    f2 = 1.16;
  for (let e3 of s2.corners) {
    let t3 = e3.x - s2.centerX,
      n3 = t3 * Math.cos(o2.z) - e3.y * Math.sin(o2.z),
      r3 = t3 * Math.sin(o2.z) + e3.y * Math.cos(o2.z),
      i3 = n3 * Math.cos(o2.y) + e3.z * Math.sin(o2.y),
      p2 = -n3 * Math.sin(o2.y) + e3.z * Math.cos(o2.y),
      m2 = r3 * u2 - p2 * d2,
      h2 = r3 * d2 + p2 * u2,
      g2 = Math.abs(i3) + l2 * 0.84 * h2,
      _2 = Math.abs(m2) + c2 * 0.68 * h2;
    g2 > 1e-8 && (f2 = Math.min(f2, l2 * 0.84 * a2 / g2));
    _2 > 1e-8 && (f2 = Math.min(f2, (c2 * 0.68 * a2 - 0.12) / _2));
  }
  return {
    ...s2,
    scale: Math.max(0.02, f2)
  };
}
var EPSILON = 1e-5,
  CURL_RADIUS_RATIO = 0.2,
  CURL_LENGTH_RATIO = 1.02,
  LANDING_START = 0.86,
  BINDING_CURVE_LENGTH = 0.32,
  BINDING_CURVE_POWER = 5,
  BINDING_CURVE_NORMALIZER = 1 / 6 * (BINDING_CURVE_POWER / 6) ** BINDING_CURVE_POWER,
  clamp = (e2, t2, n2) => Math.min(n2, Math.max(t2, e2)),
  bindingLift = (e2, t2, n2) => {
    let r2 = clamp(e2 / BINDING_CURVE_LENGTH, 0, 1),
      i2 = r2 * (1 - r2) ** BINDING_CURVE_POWER / BINDING_CURVE_NORMALIZER;
    return Math.min(t2, n2) * 0.024 * i2;
  },
  restProfile = (e2, t2, n2) => {
    let r2 = new Float32Array(n2 + 1),
      i2 = new Float32Array(n2 + 1),
      a2 = new Float32Array(n2),
      o2 = e2 / n2;
    for (let s2 = 1; s2 <= n2; s2 += 1) {
      i2[s2] = bindingLift(s2 / n2, e2, t2);
      let c2 = clamp(i2[s2] - i2[s2 - 1], -o2 * 0.98, o2 * 0.98),
        l2 = Math.sqrt(Math.max(0, o2 * o2 - c2 * c2));
      r2[s2] = r2[s2 - 1] + l2;
      a2[s2 - 1] = Math.asin(c2 / o2);
    }
    return {
      x: r2,
      z: i2,
      angles: a2
    };
  },
  settleEase = (e2, t2 = 1) => {
    let n2 = clamp(e2, 0, 1),
      r2 = clamp(t2, 0, 3);
    return r2 * n2 + (3 - 2 * r2) * n2 * n2 + (r2 - 2) * n2 * n2 * n2;
  },
  powerEase = (e2, t2) => 1 - (1 - clamp(e2, 0, 1)) ** t2,
  smoothstep = e2 => {
    let t2 = clamp(e2, 0, 1);
    return t2 * t2 * (3 - 2 * t2);
  },
  smootherstep = e2 => {
    let t2 = clamp(e2, 0, 1);
    return t2 * t2 * t2 * (t2 * (t2 * 6 - 15) + 10);
  },
  CurlingSheet = class {
    constructor(e2, t2, n2 = 42, r2 = 30) {
      this.width = e2;
      this.height = t2;
      this.columns = n2;
      this.rows = r2;
      this.stride = n2 + 1;
      this.count = (n2 + 1) * (r2 + 1);
      this.positions = new Float32Array(this.count * 3);
      this.previousPositions = new Float32Array(this.count * 3);
      this.uvs = new Float32Array(this.count * 2);
      this.restPositions = new Float32Array(this.count * 2);
      this.materialTangents = new Float32Array(n2 * 3);
      let i2 = restProfile(e2, t2, n2);
      this.restProjectedX = i2.x;
      this.restLift = i2.z;
      this.restTangentAngles = i2.angles;
      this.direction = 1;
      this.motionEnergy = 0;
      this.maximumLift = 0;
      let a2 = [];
      for (let i3 = 0; i3 <= r2; i3 += 1) for (let a3 = 0; a3 <= n2; a3 += 1) {
        let o2 = this.index(a3, i3),
          s2 = a3 / n2,
          c2 = i3 / r2;
        this.uvs[o2 * 2] = s2;
        this.uvs[o2 * 2 + 1] = c2;
        this.restPositions[o2 * 2] = e2 * s2;
        this.restPositions[o2 * 2 + 1] = (c2 - 0.5) * t2;
      }
      for (let e3 = 0; e3 < r2; e3 += 1) for (let t3 = 0; t3 < n2; t3 += 1) {
        let n3 = this.index(t3, e3),
          r3 = this.index(t3 + 1, e3),
          i3 = this.index(t3, e3 + 1),
          o2 = this.index(t3 + 1, e3 + 1);
        a2.push(n3, r3, i3, r3, o2, i3);
      }
      this.geometry = new BufferGeometry();
      this.positionAttribute = new BufferAttribute(this.positions, 3).setUsage(DynamicDrawUsage);
      this.geometry.setAttribute(`position`, this.positionAttribute);
      this.geometry.setAttribute(`uv`, new BufferAttribute(this.uvs, 2));
      this.geometry.setIndex(a2);
      this.reset(1);
    }
    index(e2, t2) {
      return t2 * this.stride + e2;
    }
    reset(e2) {
      this.direction = e2;
      for (let t2 = 0; t2 < this.count; t2 += 1) {
        let n2 = t2 * 3,
          r2 = t2 % this.stride;
        this.positions[n2] = e2 * this.restProjectedX[r2];
        this.positions[n2 + 1] = this.restPositions[t2 * 2 + 1];
        this.positions[n2 + 2] = this.restLift[r2];
      }
      this.motionEnergy = 0;
      this.maximumLift = 0;
      this.commitGeometry();
    }
    foldState(e2) {
      let t2 = clamp(e2.grabU ?? 1, 0.2, 1),
        n2 = this.direction * this.width * t2,
        r2 = (clamp(e2.grabV ?? 0.5, 0, 1) - 0.5) * this.height,
        i2,
        a2;
      if (e2.dragging && e2.grabTarget) {
        i2 = e2.grabTarget.x;
        a2 = clamp(e2.grabTarget.y, -this.height * 0.54, this.height * 0.54);
      } else if (e2.releaseStart && e2.target !== null) {
        let t3 = e2.target === 1 ? Math.max(EPSILON, 1 - e2.releaseProgress) : Math.max(EPSILON, e2.releaseProgress),
          o3 = e2.target === 1 ? (e2.progress - e2.releaseProgress) / t3 : (e2.releaseProgress - e2.progress) / t3,
          s3 = e2.target === 0 || e2.speedRamp ? clamp(o3, 0, 1) : smoothstep(o3),
          c3 = e2.target === 1 ? -n2 : n2,
          l3 = r2;
        i2 = e2.releaseStart.x + (c3 - e2.releaseStart.x) * s3;
        a2 = e2.target === 0 ? l3 + (e2.releaseStart.y - l3) * (1 - s3) ** 2 : e2.releaseStart.y + (l3 - e2.releaseStart.y) * s3;
      } else {
        let t3 = e2.speedRamp ? clamp(e2.progress, 0, 1) : smoothstep(e2.progress);
        i2 = n2 * (1 - t3 * 2);
        a2 = r2 + e2.twist * this.height * 0.16 * Math.sin(t3 * Math.PI);
      }
      let o2 = clamp(this.direction * i2, -this.width * t2, this.width * t2);
      i2 = this.direction * o2;
      let s2 = i2 - n2,
        c2 = a2 - r2,
        l2 = this.width * t2 * 2,
        u2 = Math.min(l2, Math.abs(s2)),
        d2 = Math.min(this.height * 0.14, Math.abs(s2) * 0.3, Math.max(0, l2 - u2) * 0.65);
      c2 = clamp(c2, -d2, d2);
      a2 = clamp(r2 + c2, -this.height * 0.5, this.height * 0.5);
      c2 = a2 - r2;
      let f2 = Math.hypot(s2, c2);
      if (f2 > l2) {
        let e3 = l2 / f2;
        s2 *= e3;
        c2 *= e3;
        i2 = n2 + s2;
        a2 = r2 + c2;
        f2 = l2;
      }
      let p2 = clamp(f2 / l2, 0, 1),
        m2 = Math.max(0, l2 - f2),
        h2 = Math.sin(p2 * Math.PI),
        g2 = Math.min(this.width, this.height) * CURL_RADIUS_RATIO * h2,
        _2 = f2 / Math.PI * CURL_LENGTH_RATIO,
        v2 = m2 / Math.PI * CURL_LENGTH_RATIO;
      return {
        grabX: n2,
        grabY: r2,
        targetX: i2,
        targetY: a2,
        distance: f2,
        maximumTravel: l2,
        progress: p2,
        radius: Math.max(0, Math.min(g2, _2, v2))
      };
    }
    step(e2, t2) {
      let n2 = this.foldState(t2);
      if (n2.distance < EPSILON) {
        this.reset(this.direction);
        return;
      }
      let r2 = n2.targetX,
        i2 = n2.targetY,
        a2 = n2.distance,
        o2 = n2.radius,
        s2 = 0;
      if (n2.progress > 0.86) {
        s2 = settleEase((n2.progress - LANDING_START) / 0.14);
        a2 = n2.maximumTravel * LANDING_START;
        let e3 = a2 / n2.distance;
        r2 = n2.grabX + (n2.targetX - n2.grabX) * e3;
        i2 = n2.grabY + (n2.targetY - n2.grabY) * e3;
        let t3 = n2.maximumTravel - a2,
          c3 = Math.sin(LANDING_START * Math.PI);
        o2 = Math.max(0, Math.min(Math.min(this.width, this.height) * CURL_RADIUS_RATIO * c3, a2 / Math.PI * CURL_LENGTH_RATIO, t3 / Math.PI * CURL_LENGTH_RATIO));
      }
      let c2 = (n2.grabX - r2) / a2,
        l2 = (n2.grabY - i2) / a2,
        u2 = -l2,
        d2 = c2,
        f2 = (n2.grabX + r2) * 0.5,
        p2 = (n2.grabY + i2) * 0.5;
      this.previousPositions.set(this.positions);
      for (let e3 = 0; e3 < this.count; e3 += 1) {
        let t3 = e3 * 3,
          r3 = this.direction * this.restPositions[e3 * 2],
          i3 = this.restPositions[e3 * 2 + 1],
          a3 = r3 - f2,
          s3 = i3 - p2,
          m3 = a3 * c2 + s3 * l2,
          h3 = a3 * u2 + s3 * d2,
          g2 = clamp(1 + h3 / this.height * 0.2, 0.82, 1.18),
          _2 = o2 * g2,
          v2 = _2 * Math.PI * 0.5,
          y2 = o2 * 0.1 * clamp(Math.abs(h3) / (this.height * 0.58), 0, 1) ** 1.7 * Math.sin(n2.progress * Math.PI),
          b2,
          x2;
        if (_2 < EPSILON) {
          b2 = m3 <= 0 ? m3 : -m3;
          x2 = 0;
        } else if (m3 <= -v2) {
          b2 = m3;
          x2 = 0;
        } else if (m3 >= v2) {
          b2 = -m3;
          x2 = Math.max(_2 * 0.32, _2 * 2 - y2);
        } else {
          let e4 = (m3 + v2) / _2;
          b2 = -v2 + Math.sin(e4) * _2;
          let t4 = smoothstep((m3 + v2) / Math.max(EPSILON, v2 * 2)),
            n3 = (1 - Math.cos(e4)) * _2 - y2 * t4;
          x2 = Math.max(_2 * 0.1 * t4, n3);
        }
        let S2 = f2 + u2 * h3 + c2 * b2,
          C2 = p2 + d2 * h3 + l2 * b2,
          w2 = smootherstep(this.restPositions[e3 * 2] / this.width);
        this.positions[t3] = S2;
        this.positions[t3 + 1] = i3 + (C2 - i3) * w2;
        this.positions[t3 + 2] = Math.max(0, x2);
      }
      this.applyBindingCurve();
      this.enforceMaterialLength(s2);
      let m2 = 0,
        h2 = 0;
      for (let e3 = 0; e3 < this.count; e3 += 1) {
        let t3 = e3 * 3,
          n3 = this.positions[t3],
          r3 = this.positions[t3 + 1],
          i3 = this.positions[t3 + 2],
          a3 = e3 % this.stride,
          o3 = this.restLift[a3];
        h2 = Math.max(h2, i3 - o3);
        m2 += Math.hypot(n3 - this.previousPositions[t3], r3 - this.previousPositions[t3 + 1], i3 - this.previousPositions[t3 + 2]);
      }
      this.motionEnergy = m2 / this.count / Math.max(e2, 1 / 240);
      this.maximumLift = h2;
      this.commitGeometry();
    }
    applyBindingCurve() {
      for (let e2 = 0; e2 <= this.rows; e2 += 1) {
        let t2 = (e2 / this.rows - 0.5) * this.height,
          n2 = this.index(0, e2) * 3,
          r2 = this.positions[n2],
          i2 = this.positions[n2 + 1] - t2,
          a2 = this.positions[n2 + 2];
        for (let t3 = 0; t3 <= this.columns; t3 += 1) {
          let n3 = this.index(t3, e2) * 3,
            o2 = 1 - smootherstep(t3 / this.columns);
          this.positions[n3] -= r2 * o2;
          this.positions[n3 + 1] -= i2 * o2;
          this.positions[n3 + 2] = Math.max(0, this.positions[n3 + 2] - a2 * o2);
        }
      }
    }
    enforceMaterialLength(e2 = 0) {
      let t2 = this.width / this.columns;
      for (let n2 = 0; n2 <= this.rows; n2 += 1) {
        for (let e3 = 0; e3 < this.columns; e3 += 1) {
          let t3 = this.index(e3, n2) * 3,
            r3 = this.index(e3 + 1, n2) * 3,
            i2 = e3 * 3,
            a2 = this.positions[r3] - this.positions[t3],
            o2 = this.positions[r3 + 1] - this.positions[t3 + 1],
            s2 = this.positions[r3 + 2] - this.positions[t3 + 2],
            c2 = Math.hypot(a2, o2, s2);
          c2 > EPSILON ? (this.materialTangents[i2] = a2 / c2, this.materialTangents[i2 + 1] = o2 / c2, this.materialTangents[i2 + 2] = s2 / c2) : e3 > 0 ? (this.materialTangents[i2] = this.materialTangents[i2 - 3], this.materialTangents[i2 + 1] = this.materialTangents[i2 - 2], this.materialTangents[i2 + 2] = this.materialTangents[i2 - 1]) : (this.materialTangents[i2] = this.direction, this.materialTangents[i2 + 1] = 0, this.materialTangents[i2 + 2] = 0);
        }
        if (e2 > 0) {
          let t3 = -this.direction;
          for (let n3 = 0; n3 < this.columns; n3 += 1) {
            let r3 = n3 * 3,
              i2 = this.materialTangents[r3],
              a2 = this.materialTangents[r3 + 1],
              o2 = this.materialTangents[r3 + 2],
              s2 = Math.hypot(a2, o2),
              c2 = Math.atan2(s2, clamp(i2 * t3, -1, 1)) * (1 - e2),
              l2 = Math.sin(c2);
            this.materialTangents[r3] = t3 * Math.cos(c2);
            this.materialTangents[r3 + 1] = s2 > EPSILON ? a2 / s2 * l2 : 0;
            this.materialTangents[r3 + 2] = s2 > EPSILON ? o2 / s2 * l2 : l2;
          }
        }
        for (let e3 = 0; e3 < this.columns; e3 += 1) {
          let t3 = e3 * 3,
            n3 = this.materialTangents[t3],
            r3 = this.materialTangents[t3 + 1],
            i2 = this.materialTangents[t3 + 2],
            a2 = Math.hypot(n3, r3),
            o2 = a2 > EPSILON ? n3 / a2 : this.direction,
            s2 = a2 > EPSILON ? r3 / a2 : 0,
            c2 = Math.atan2(i2, a2),
            l2 = 1 - smootherstep(Math.abs(c2) / (Math.PI * 0.42)),
            u2 = clamp(c2 + this.restTangentAngles[e3] * l2, -Math.PI * 0.485, Math.PI * 0.485),
            d2 = Math.cos(u2);
          this.materialTangents[t3] = o2 * d2;
          this.materialTangents[t3 + 1] = s2 * d2;
          this.materialTangents[t3 + 2] = Math.sin(u2);
        }
        let r2 = this.index(0, n2) * 3;
        this.positions[r2] = 0;
        this.positions[r2 + 1] = (n2 / this.rows - 0.5) * this.height;
        this.positions[r2 + 2] = 0;
        for (let e3 = 0; e3 < this.columns; e3 += 1) {
          let r3 = this.index(e3, n2) * 3,
            i2 = this.index(e3 + 1, n2) * 3,
            a2 = e3 * 3,
            o2 = this.materialTangents[a2],
            s2 = this.materialTangents[a2 + 1],
            c2 = this.materialTangents[a2 + 2],
            l2 = this.positions[r3 + 2] + c2 * t2;
          if (l2 >= 0) {
            this.positions[i2] = this.positions[r3] + o2 * t2;
            this.positions[i2 + 1] = this.positions[r3 + 1] + s2 * t2;
            this.positions[i2 + 2] = l2;
          } else {
            let e4 = Math.max(EPSILON, Math.hypot(o2, s2)),
              n3 = Math.sqrt(Math.max(0, t2 * t2 - this.positions[r3 + 2] ** 2));
            this.positions[i2] = this.positions[r3] + o2 / e4 * n3;
            this.positions[i2 + 1] = this.positions[r3 + 1] + s2 / e4 * n3;
            this.positions[i2 + 2] = 0;
          }
        }
      }
    }
    freeEdgeCenter() {
      let e2 = this.index(this.columns, Math.round(this.rows / 2)) * 3;
      return {
        x: this.positions[e2],
        y: this.positions[e2 + 1],
        z: this.positions[e2 + 2]
      };
    }
    endpointError(e2 = 1) {
      let t2 = 0;
      for (let n2 = 0; n2 < this.count; n2 += 1) {
        let r2 = n2 * 3,
          i2 = n2 % this.stride,
          a2 = this.direction * this.restProjectedX[i2],
          o2 = e2 === 1 ? -a2 : a2,
          s2 = this.restPositions[n2 * 2 + 1],
          c2 = this.restLift[i2];
        t2 = Math.max(t2, Math.hypot(this.positions[r2] - o2, this.positions[r2 + 1] - s2, this.positions[r2 + 2] - c2));
      }
      return t2;
    }
    metrics() {
      let e2 = true,
        t2 = 1 / 0,
        n2 = -1 / 0,
        r2 = 1 / 0,
        i2 = -1 / 0,
        a2 = 1 / 0,
        o2 = -1 / 0,
        s2 = 0,
        c2 = 1 / 0,
        l2 = 0,
        u2 = 1 / 0,
        d2 = -1 / 0,
        f2 = 0.037;
      for (let p2 = 0; p2 <= this.rows; p2 += 1) for (let m2 = 0; m2 <= this.columns; m2 += 1) {
        let h2 = this.index(m2, p2) * 3,
          g2 = this.positions[h2],
          _2 = this.positions[h2 + 1],
          v2 = this.positions[h2 + 2];
        if (e2 &&= Number.isFinite(g2) && Number.isFinite(_2) && Number.isFinite(v2), t2 = Math.min(t2, g2), n2 = Math.max(n2, g2), r2 = Math.min(r2, _2), i2 = Math.max(i2, _2), a2 = Math.min(a2, v2 + f2), o2 = Math.max(o2, v2 + f2), m2 === 0) {
          let e3 = (p2 / this.rows - 0.5) * this.height;
          s2 = Math.max(s2, Math.hypot(g2, _2 - e3, v2));
        }
        m2 === this.columns && (u2 = Math.min(u2, v2), d2 = Math.max(d2, v2));
        let y2 = (e3, t3) => {
          let n3 = this.index(e3, t3) * 3,
            r3 = Math.hypot(this.positions[n3] - g2, this.positions[n3 + 1] - _2, this.positions[n3 + 2] - v2),
            i3 = (e3 - m2) / this.columns * this.width,
            a3 = (t3 - p2) / this.rows * this.height,
            o3 = r3 / Math.hypot(i3, a3);
          c2 = Math.min(c2, o3);
          l2 = Math.max(l2, o3);
        };
        m2 < this.columns && y2(m2 + 1, p2);
        p2 < this.rows && y2(m2, p2 + 1);
      }
      return {
        finite: e2,
        minimumX: t2,
        maximumX: n2,
        minimumY: r2,
        maximumY: i2,
        minimumZ: a2,
        maximumZ: o2,
        spineError: s2,
        minimumStretch: c2,
        maximumStretch: l2,
        freeEdgeHeightRange: d2 - u2
      };
    }
    commitGeometry() {
      this.positionAttribute.needsUpdate = true;
      this.geometry.computeVertexNormals();
      this.geometry.getAttribute(`normal`).setUsage(DynamicDrawUsage);
      this.geometry.getAttribute(`normal`).needsUpdate = true;
      this.geometry.computeBoundingSphere();
    }
    dispose() {
      this.geometry.dispose();
    }
  },
  PAGE_HEIGHT = 4,
  MAX_STEP = 1 / 30,
  PAGE_Z = 0.035,
  SHADOW_Z = 0.0357,
  TURN_Z = 0.037;
function clampScene(e2, t2, n2) {
  return Math.min(n2, Math.max(t2, e2));
}
function quinticEase(e2) {
  let t2 = clampScene(e2, 0, 1);
  return t2 * t2 * t2 * (t2 * (t2 * 6 - 15) + 10);
}
function blankPage(e2 = 1120, t2 = 1480) {
  let n2 = document.createElement(`canvas`);
  n2.width = e2;
  n2.height = t2;
  let r2 = n2.getContext(`2d`, {
    alpha: false
  });
  return r2.fillStyle = `#f4f1e9`, r2.fillRect(0, 0, e2, t2), n2;
}
function applyRestProfile(e2, t2, n2, r2) {
  let i2 = e2.getAttribute(`uv`),
    a2 = e2.getAttribute(`position`),
    o2 = e2.parameters.widthSegments,
    s2 = restProfile(n2, r2, o2);
  for (let e3 = 0; e3 < i2.count; e3 += 1) {
    let r3 = t2 === `left` ? i2.getX(e3) : 1 - i2.getX(e3),
      c2 = Math.round(r3 * o2),
      l2 = s2.x[c2];
    a2.setX(e3, t2 === `left` ? -n2 / 2 + l2 : n2 / 2 - l2);
    a2.setZ(e3, a2.getZ(e3) + s2.z[c2]);
  }
  return a2.needsUpdate = true, e2.computeVertexNormals(), e2.userData.restPositions = a2.array.slice(), e2;
}
function withBindingEdge(e2, t2) {
  return e2.userData.bindingEdge = t2, e2.vertexColors = false, e2;
}
var LeafBookScene = class {
    constructor(e2, {
      audio: t2,
      onPageChange: n2,
      onInteraction: r2,
      appearance: i2 = null
    } = {}) {
      this.container = e2;
      this.audio = t2;
      this.onPageChange = n2 || (() => {});
      this.onInteraction = r2 || (() => {});
      this.appearance = i2;
      this.pages = [];
      this.textures = [];
      this.flippedTextures = [];
      this.spreadStart = 0;
      this.turn = null;
      this.lastLandingError = null;
      this.lastLandingLayerGap = null;
      this.lastFinalSettleDuration = 0;
      this.pointer = null;
      this.pageWidth = 3;
      this.pageHeight = PAGE_HEIGHT;
      this.shadowSettings = {
        depth: 0.45,
        blur: 0.65
      };
      this.pageGloss = 0.18;
      this.pageLight = false;
      this.isClosed = true;
      this.coverProgress = 0;
      this.coverTransition = null;
      this.coverCanvas = null;
      this.backCoverCanvas = null;
      this.bindingType = `hardcover`;
      this.closedSide = `front`;
      this.rearReveal = 0;
      this.staging = `gallery`;
      this.objectView = false;
      this.viewOffset = {
        x: 0,
        y: 0
      };
      this.editorOpen = false;
      this.editorFrontal = false;
      this.stagedRotation = new Euler(0.19, -0.3, -0.025);
      this.frameId = null;
      this.recording = false;
      this.disposed = false;
      this.renderer = new WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: `high-performance`
      });
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      this.renderer.outputColorSpace = SRGBColorSpace;
      this.renderer.toneMapping = 4;
      this.renderer.toneMappingExposure = 1.02;
      this.renderer.shadowMap.enabled = true;
      this.renderer.shadowMap.type = 3;
      this.renderer.domElement.tabIndex = -1;
      this.renderer.domElement.setAttribute(`aria-hidden`, `true`);
      this.container.appendChild(this.renderer.domElement);
      this.scene = new Scene();
      this.camera = new PerspectiveCamera(27, 1, 0.1, 60);
      this.camera.position.set(0, 0.08, 11.5);
      this.camera.lookAt(0, 0, 0);
      this.hemisphereLight = new HemisphereLight(16777215, 2433823, 1.45);
      this.scene.add(this.hemisphereLight);
      this.keyLight = new DirectionalLight(16776178, 3.2);
      this.keyLight.position.set(-4.2, 5.5, 8);
      this.keyLight.castShadow = true;
      this.keyLight.shadow.mapSize.set(2048, 2048);
      this.keyLight.shadow.camera.near = 1;
      this.keyLight.shadow.camera.far = 24;
      this.keyLight.shadow.bias = -18e-5;
      this.keyLight.shadow.normalBias = 0.018;
      this.scene.add(this.keyLight);
      this.fillLight = new DirectionalLight(14476287, 0.72);
      this.fillLight.position.set(4, -3, 5);
      this.scene.add(this.fillLight);
      createStudioLighting(this);
      applyStaging(this, this.staging);
      this.bookRoot = new Group();
      this.bookRoot.rotation.x = -0.055;
      this.scene.add(this.bookRoot);
      this.appearance?.setupScene?.(this);
      this.raycaster = new Raycaster();
      this.pointerNdc = new Vector2();
      this.dragPlane = new Plane();
      this.dragPlaneNormal = new Vector3();
      this.dragPlanePoint = new Vector3();
      this.dragHit = new Vector3();
      this.bookQuaternion = new Quaternion();
      this.lastFrameTime = performance.now();
      this.resizeObserver = new ResizeObserver(() => this.resize());
      this.resizeObserver.observe(this.container);
      this.bindInput();
      this.resize();
      this.requestRender();
      activeScenes += 1;
    }
    bindInput() {
      let e2 = this.renderer.domElement;
      this.onPointerDown = t2 => {
        if (this.turn || this.coverTransition || t2.button !== 0) return;
        if (this.objectView) {
          this.objectPointer = {
            id: t2.pointerId,
            x: t2.clientX,
            y: t2.clientY
          };
          t2.preventDefault();
          e2.setPointerCapture(t2.pointerId);
          return;
        }
        if (this.editorOpen) return;
        e2.getBoundingClientRect();
        let n2 = this.pointerToBook(t2.clientX, t2.clientY);
        if (!n2 || Math.abs(n2.x) > this.pageWidth * 1.08 || Math.abs(n2.y) > this.pageHeight * 0.56) return;
        if (this.isClosed) {
          n2.x >= 0 && n2.x <= this.pageWidth + 0.06 && this.next();
          return;
        }
        let r2 = n2.x >= 0 ? 1 : -1;
        if (r2 === 1 && this.spreadStart + 2 >= this.pages.length) {
          this.setClosed(true, {
            side: `back`
          });
          return;
        }
        if (r2 === 1 && !this.canNext() || r2 === -1 && !this.canPrevious()) return;
        t2.preventDefault();
        e2.setPointerCapture(t2.pointerId);
        this.container.classList.add(`is-dragging`);
        this.pointer = {
          id: t2.pointerId,
          startX: t2.clientX,
          lastX: t2.clientX,
          lastTime: performance.now(),
          travel: 0,
          direction: r2,
          startBookX: n2.x,
          startBookY: n2.y
        };
        let i2 = clampScene(Math.abs(n2.x) / this.pageWidth, 0.24, 1);
        this.pointer.materialGrabU = i2;
        let a2 = clampScene(n2.y / this.pageHeight + 0.5, 0, 1),
          o2 = r2 * 1 * this.pageWidth;
        this.beginTurn(r2, 0, a2, 1, {
          x: o2,
          y: n2.y
        });
        this.turn.dragging = true;
        this.audio?.startRub(r2);
        this.onInteraction();
      };
      this.onPointerMove = e3 => {
        if (this.objectPointer?.id === e3.pointerId) {
          this.viewOffset.y = clampScene(this.viewOffset.y + (e3.clientX - this.objectPointer.x) * 3e-3, -0.55, 0.55);
          this.viewOffset.x = clampScene(this.viewOffset.x + (e3.clientY - this.objectPointer.y) * 2e-3, -0.18, 0.24);
          this.objectPointer.x = e3.clientX;
          this.objectPointer.y = e3.clientY;
          this.requestRender();
          return;
        }
        if (!this.pointer || !this.turn || e3.pointerId !== this.pointer.id) return;
        let t2 = performance.now(),
          n2 = this.turn.grabU * this.pageWidth,
          r2 = {
            x: this.pointer.startBookX,
            y: this.pointer.startBookY,
            length: n2
          },
          i2 = this.pointerToBook(e3.clientX, e3.clientY, r2);
        if (!i2) return;
        let a2 = {
            x: this.turn.direction * n2,
            y: (this.turn.grabV - 0.5) * this.pageHeight
          },
          o2 = a2.x + (i2.x - this.pointer.startBookX),
          s2 = clampScene(this.turn.direction * o2, -n2, n2),
          c2 = this.turn.direction * s2 - a2.x,
          l2 = i2.y - this.pointer.startBookY,
          u2 = n2 * 2,
          d2 = Math.min(u2, Math.abs(c2)),
          f2 = Math.min(this.pageHeight * 0.14, Math.abs(c2) * 0.3, Math.max(0, u2 - d2) * 0.65),
          p2 = clampScene(l2, -f2, f2);
        p2 = clampScene(a2.y + p2, -this.pageHeight * 0.5, this.pageHeight * 0.5) - a2.y;
        let m2 = Math.hypot(c2, p2);
        if (m2 > u2) {
          let e4 = u2 / m2;
          c2 *= e4;
          p2 *= e4;
          m2 = u2;
        }
        let h2 = a2.x + c2,
          g2 = a2.y + p2,
          _2 = clampScene(m2 / u2, 0, 1),
          v2 = Math.max(8, t2 - this.pointer.lastTime) / 1e3,
          y2 = (_2 - this.turn.progress) / v2;
        this.turn.velocity = this.turn.velocity * 0.58 + y2 * 0.42;
        this.turn.progress = _2;
        this.turn.grabTarget.x = h2;
        this.turn.grabTarget.y = g2;
        this.pointer.travel += Math.abs(e3.clientX - this.pointer.lastX);
        this.pointer.lastX = e3.clientX;
        this.pointer.lastTime = t2;
        let b2 = clampScene((g2 - this.pointer.startBookY) / this.pageHeight * -2.2, -0.9, 0.9);
        this.turn.twist += (b2 - this.turn.twist) * 0.38;
        this.audio?.update(this.turn.progress, this.turn.velocity, this.turn.direction);
        this.requestRender();
      };
      this.onPointerUp = e3 => {
        if (this.objectPointer?.id === e3.pointerId) {
          this.objectPointer = null;
          return;
        }
        if (!this.pointer || !this.turn || e3.pointerId !== this.pointer.id) return;
        let t2 = this.pointer.travel < 7;
        this.turn.releaseStart = {
          ...this.turn.grabTarget
        };
        this.turn.releaseProgress = this.turn.progress;
        this.turn.dragging = false;
        this.turn.target = e3.type !== `pointercancel` && (t2 || this.turn.progress > 0.28 || this.turn.velocity > 0.48) ? 1 : 0;
        t2 && (this.turn.velocity = 0.9);
        this.turn.target === 0 && (this.turn.velocity = Math.min(0, this.turn.velocity));
        this.container.classList.remove(`is-dragging`);
        this.pointer = null;
        this.requestRender();
      };
      e2.addEventListener(`pointerdown`, this.onPointerDown);
      e2.addEventListener(`pointermove`, this.onPointerMove);
      e2.addEventListener(`pointerup`, this.onPointerUp);
      e2.addEventListener(`pointercancel`, this.onPointerUp);
    }
    pointerToBook(e2, t2, n2 = null) {
      let r2 = this.renderer.domElement.getBoundingClientRect();
      this.pointerNdc.set((e2 - r2.left) / r2.width * 2 - 1, -((t2 - r2.top) / r2.height) * 2 + 1);
      this.raycaster.setFromCamera(this.pointerNdc, this.camera);
      this.bookRoot.updateWorldMatrix(true, false);
      this.bookRoot.getWorldQuaternion(this.bookQuaternion);
      this.dragPlaneNormal.set(0, 0, 1).applyQuaternion(this.bookQuaternion).normalize();
      let i2 = 0,
        a2 = null,
        o2 = n2 ? 6 : 1;
      for (let e3 = 0; e3 < o2; e3 += 1) {
        if (this.dragPlanePoint.set(0, 0, i2), this.bookRoot.localToWorld(this.dragPlanePoint), this.dragPlane.setFromNormalAndCoplanarPoint(this.dragPlaneNormal, this.dragPlanePoint), !this.raycaster.ray.intersectPlane(this.dragPlane, this.dragHit)) return null;
        if (a2 = this.bookRoot.worldToLocal(this.dragHit.clone()), n2) {
          let e4 = Math.min(n2.length * 2, Math.hypot(a2.x - n2.x, a2.y - n2.y)) / (n2.length * 2),
            t3 = Math.min(e4, LANDING_START),
            r3 = n2.length * 2 * t3,
            o3 = Math.max(0, n2.length * 2 - r3),
            s2 = Math.min(this.pageWidth, this.pageHeight) * CURL_RADIUS_RATIO * Math.sin(t3 * Math.PI),
            c2 = Math.max(0, Math.min(s2, r3 / Math.PI * CURL_LENGTH_RATIO, o3 / Math.PI * CURL_LENGTH_RATIO)),
            l2 = e4 > 0.86 ? settleEase((e4 - LANDING_START) / (1 - LANDING_START)) : 0;
          i2 = c2 * 2 * (1 - l2);
        }
      }
      return a2;
    }
    makeTexture(e2) {
      let t2 = new CanvasTexture(e2);
      return t2.colorSpace = SRGBColorSpace, t2.anisotropy = Math.min(8, this.renderer.capabilities.getMaxAnisotropy()), t2.minFilter = LinearMipmapLinearFilter, t2.magFilter = LinearFilter, t2.needsUpdate = true, t2;
    }
    makeFlippedTexture(t2) {
      let n2 = t2.clone();
      return n2.wrapS = RepeatWrapping, n2.repeat.x = -1, n2.offset.x = 1, n2.needsUpdate = true, n2;
    }
    clearBook() {
      for (this.appearance?.beforeClearBook?.(this); this.bookRoot.children.length;) this.bookRoot.children.pop().traverse(e2 => {
        e2.geometry?.dispose?.();
        Array.isArray(e2.material) ? e2.material.forEach(e3 => e3.dispose()) : e2.material?.dispose?.();
      });
      this.textures.forEach(e2 => e2.dispose());
      this.flippedTextures.forEach(e2 => e2.dispose());
      this.textures = [];
      this.flippedTextures = [];
      this.blankTexture?.dispose();
      this.flippedBlankTexture?.dispose();
      this.blankTexture = null;
      this.flippedBlankTexture = null;
      this.movingShadow = null;
      this.movingShadowMaterial = null;
      this.coverHinge = null;
      this.closedFront = null;
      this.coverInside = null;
      this.coverInsideMaterial = null;
      this.coverTexture?.dispose();
      this.coverTexture = null;
      this.coverReliefTexture?.dispose();
      this.coverReliefTexture = null;
      this.coverMaskTexture?.dispose();
      this.coverMaskTexture = null;
      this.backCoverTexture?.dispose();
      this.backCoverTexture = null;
      Object.values(this.surfaceTextures || {}).flat().forEach(e2 => e2.dispose());
      this.surfaceTextures = {};
      this.floor &&= (this.floor.removeFromParent(), this.floor.geometry.dispose(), this.floor.material.dispose(), null);
    }
    setAppearance(e2) {
      if (this.turn) return false;
      let t2 = [...this.pages],
        n2 = this.spreadStart;
      return this.appearance?.beforeClearBook?.(this), this.appearance = null, this.clearBook(), this.renderer.toneMappingExposure = 1.02, this.hemisphereLight.color.set(16777215), this.hemisphereLight.groundColor.set(2433823), this.hemisphereLight.intensity = 1.45, this.keyLight.color.set(16776178), this.keyLight.intensity = 3.2, this.keyLight.position.set(-4.2, 5.5, 8), this.fillLight.color.set(14476287), this.fillLight.intensity = 0.72, this.fillLight.position.set(4, -3, 5), this.camera.position.set(0, 0.08, 11.5), this.camera.lookAt(0, 0, 0), this.bookRoot.rotation.set(-0.055, 0, 0), this.bookRoot.position.set(0, 0.12, 0), this.appearance = e2, this.appearance?.setupScene?.(this), t2.length ? (this.setPages(t2), this.spreadStart = n2, this.updateStaticPages(), this.emitPageChange()) : this.resize(), true;
    }
    setShadowSettings({
      depth: e2,
      blur: t2
    } = {}) {
      Number.isFinite(e2) && (this.shadowSettings.depth = clampScene(e2, 0, 1));
      Number.isFinite(t2) && (this.shadowSettings.blur = clampScene(t2, 0, 1));
      this.movingShadowMaterial && (this.movingShadowMaterial.opacity = this.shadowSettings.depth * 0.46, this.movingShadowMaterial.needsUpdate = true);
      let n2 = this.shadowSettings.blur ** 1.25;
      this.keyLight.shadow.radius = 0.65 + n2 * 10.35;
      this.keyLight.shadow.blurSamples = Math.round(8 + n2 * 16);
      this.keyLight.shadow.needsUpdate = true;
      this.requestRender();
    }
    setPageGloss(e2) {
      this.pageGloss = clampScene(Number.isFinite(e2) ? e2 : this.pageGloss, 0, 1);
      let t2 = MathUtils.lerp(0.96, 0.26, this.pageGloss),
        n2 = this.pageGloss * 0.46,
        r2 = MathUtils.lerp(0.9, 0.16, this.pageGloss);
      for (let e3 of [this.leftMaterial, this.rightMaterial, this.turnFrontMaterial, this.turnBackMaterial, this.coverInsideMaterial]) e3 && `roughness` in e3 && (e3.roughness = t2, e3.clearcoat = n2, e3.clearcoatRoughness = r2, e3.needsUpdate = true);
      this.requestRender();
    }
    makePageMaterial(e2, t2, n2) {
      return shadePageMaterial(withBindingEdge(this.pageLight ? new MeshPhysicalMaterial({
        roughness: 0.88,
        metalness: 0,
        map: e2,
        side: t2
      }) : new MeshBasicMaterial({
        map: e2,
        side: t2,
        toneMapped: false
      }), n2), n2, this.pageLight);
    }
    setPageLight(e2) {
      let t2 = !!e2;
      if (this.pageLight === t2 || (this.pageLight = t2, !this.leftPage || !this.rightPage || !this.turnFront || !this.turnBack)) return;
      let n2 = [[`leftMaterial`, this.leftPage, this.leftMaterial.map, this.leftMaterial.side, `right`], [`rightMaterial`, this.rightPage, this.rightMaterial.map, this.rightMaterial.side, `left`], [`turnFrontMaterial`, this.turnFront, this.turnFrontMaterial.map, this.turnFrontMaterial.side, `left`], [`turnBackMaterial`, this.turnBack, this.turnBackMaterial.map, this.turnBackMaterial.side, `left`]];
      this.coverInside && n2.push([`coverInsideMaterial`, this.coverInside, this.pageAt(0), 0, `right`]);
      for (let [e3, t3, r2, i2, a2] of n2) {
        this[e3].dispose();
        this[e3] = this.makePageMaterial(r2, i2, a2);
        t3.material = this[e3];
      }
      this.turnFrontMaterial.shadowSide = 2;
      this.turnBackMaterial.shadowSide = 2;
      this.setPageGloss(this.pageGloss);
      this.movingShadow && (this.movingShadow.visible = !!this.turn && this.pageLight);
      this.requestRender();
    }
    configureShadowCamera() {
      let e2 = this.pageWidth * 1.35 + 0.6,
        t2 = this.pageHeight * 0.8;
      this.keyLight.shadow.camera.left = -e2;
      this.keyLight.shadow.camera.right = e2;
      this.keyLight.shadow.camera.top = t2;
      this.keyLight.shadow.camera.bottom = -t2;
      this.keyLight.shadow.camera.updateProjectionMatrix();
      this.setShadowSettings(this.shadowSettings);
    }
    setPages(e2) {
      e2?.length && (this.turn = null, this.pointer = null, this.audio?.stopRub(), this.container.classList.remove(`is-dragging`), this.isClosed = true, this.closedSide = `front`, this.rearReveal = 0, this.coverProgress = 0, this.coverTransition = null, this.spreadStart = 0, this.closingFromSpread = false, this.objectPointer = null, this.objectView = false, this.viewOffset = {
        x: 0,
        y: 0
      }, this.clearBook(), this.pages = e2, this.pageWidth = PAGE_HEIGHT * (e2[0].width / e2[0].height), this.textures = e2.map(e3 => this.makeTexture(e3)), this.flippedTextures = this.textures.map(e3 => this.makeFlippedTexture(e3)), this.blankTexture = this.makeTexture(blankPage(e2[0].width, e2[0].height)), this.flippedBlankTexture = this.makeFlippedTexture(this.blankTexture), this.buildBook(), this.resize(), this.emitPageChange());
    }
    buildBook() {
      let e2 = this.pageWidth,
        t2 = this.pageHeight,
        n2 = getBinding(this.bindingType),
        r2 = 0.018 - 0.15225 * n2.stack - n2.thickness / 2 - 5e-3;
      this.cover = new Mesh(createCoverGeometry(e2, t2, this.bindingType), Array.from({
        length: 6
      }, () => new MeshPhysicalMaterial({
        color: 1052687,
        roughness: 0.85
      })));
      this.cover.position.set((e2 + n2.overhang) / 2, 0, r2);
      this.cover.castShadow = true;
      this.bookRoot.add(this.cover);
      let i2 = createPageEdgeMaterial(),
        a2 = restProfile(e2, t2, 128).x[128];
      this.leftBlock = new Mesh(new BoxGeometry(a2 - 0.018, t2 - 0.025, 0.105), i2);
      this.leftBlock.position.set(-a2 / 2, 0, -0.035);
      this.rightBlock = this.leftBlock.clone();
      this.rightBlock.material = createPageEdgeMaterial();
      this.rightBlock.position.x = a2 / 2;
      this.bookRoot.add(this.leftBlock, this.rightBlock);
      let o2 = !this.bindingType || this.bindingType === `hardcover` ? FRONT_OFFSET : this.bindingType === `softcover` ? 0.125 : 0.065,
        s2 = o2 - r2,
        c2 = new Mesh(new RoundedBoxGeometry(n2.spine * 2, t2 + n2.overhang * 2, s2, 5, Math.min(n2.spine * 0.5, 0.025)), new MeshPhysicalMaterial({
          color: 4473662,
          roughness: 0.92
        }));
      c2.position.set(6e-3, 0, (o2 + r2) / 2);
      c2.castShadow = true;
      this.bookRoot.add(c2);
      c2.userData.depth = s2;
      c2.userData.backDepth = r2;
      this.bindingSpine = c2;
      let l2 = applyRestProfile(new PlaneGeometry(e2, t2, 128, 1), `right`, e2, t2),
        u2 = applyRestProfile(new PlaneGeometry(e2, t2, 128, 1), `left`, e2, t2);
      this.leftMaterial = this.makePageMaterial(this.pageAt(0), 0, `right`);
      this.rightMaterial = this.makePageMaterial(this.pageAt(1), 0, `left`);
      this.leftPage = new Mesh(l2, this.leftMaterial);
      this.leftPage.position.set(-e2 / 2, 0, PAGE_Z);
      this.rightPage = new Mesh(u2, this.rightMaterial);
      this.rightPage.position.set(e2 / 2, 0, PAGE_Z);
      this.bookRoot.add(this.leftPage, this.rightPage);
      this.leftPacket = new Group();
      this.bookRoot.add(this.leftPacket);
      this.leftPacket.add(this.leftPage, this.leftBlock);
      this.movingShadowMaterial = new ShadowMaterial({
        color: 0,
        opacity: 0.24,
        transparent: true,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: -1,
        polygonOffsetUnits: -1
      });
      this.movingShadow = new Group();
      let d2 = new Mesh(l2.clone(), this.movingShadowMaterial);
      d2.position.set(-e2 / 2, 0, SHADOW_Z);
      d2.receiveShadow = true;
      let f2 = new Mesh(u2.clone(), this.movingShadowMaterial);
      f2.position.set(e2 / 2, 0, SHADOW_Z);
      f2.receiveShadow = true;
      this.movingShadow.add(d2, f2);
      this.movingShadow.visible = false;
      this.bookRoot.add(this.movingShadow);
      this.paper = new CurlingSheet(e2, t2, 128, 40);
      let p2 = this.paper.geometry;
      this.turnFrontMaterial = this.makePageMaterial(this.pageAt(1), 0, `left`);
      this.turnBackMaterial = this.makePageMaterial(this.pageAt(2, true), 1, `left`);
      this.turnFrontMaterial.shadowSide = 2;
      this.turnBackMaterial.shadowSide = 2;
      this.turningPage = new Group();
      this.turnFront = new Mesh(p2, this.turnFrontMaterial);
      this.turnBack = new Mesh(p2, this.turnBackMaterial);
      this.turnFront.castShadow = true;
      this.turningPage.add(this.turnFront, this.turnBack);
      this.sheetEdge = createSheetEdge(p2);
      this.turningPage.add(this.sheetEdge);
      this.turningPage.position.z = TURN_Z;
      this.turningPage.visible = false;
      this.bookRoot.add(this.turningPage);
      this.floor = new Mesh(new PlaneGeometry(20, 14), new ShadowMaterial({
        color: 0,
        opacity: 0.23
      }));
      this.floor.position.z = -0.55;
      this.floor.receiveShadow = true;
      this.scene?.add(this.floor);
      this.configureShadowCamera();
      this.setPageGloss(this.pageGloss);
      this.appearance?.decorateBook?.(this);
      this.buildClosedBook();
      applyStaging(this, this.staging);
      this.updateStaticPages();
    }
    buildClosedBook() {
      let e2 = this.pageWidth,
        t2 = this.pageHeight,
        n2 = getBinding(this.bindingType),
        r2 = !this.bindingType || this.bindingType === `hardcover` ? FRONT_OFFSET : this.bindingType === `softcover` ? 0.125 : 0.065;
      this.frontOffset = r2;
      let i2 = () => new MeshStandardMaterial({
        color: 4013112,
        roughness: 0.85
      });
      this.coverHinge = new Group();
      this.coverHinge.name = `front-cover-spine-hinge`;
      this.coverHinge.position.set(0, 0, 0);
      let a2 = Array.from({
        length: 6
      }, i2);
      a2[4].dispose();
      a2[4] = new MeshBasicMaterial({
        toneMapped: false
      });
      this.closedFront = new Mesh(createCoverGeometry(e2, t2, this.bindingType), a2);
      this.closedFront.position.set((e2 + n2.overhang) / 2, 0, r2);
      this.closedFront.castShadow = true;
      this.coverHinge.add(this.closedFront);
      this.coverInsideMaterial = this.makePageMaterial(this.pageAt(0), 0, `right`);
      this.coverInside = new Mesh(new PlaneGeometry(e2, t2, 64, 8), this.coverInsideMaterial);
      this.coverInside.geometry.userData.restPositions = this.coverInside.geometry.attributes.position.array.slice();
      this.coverInside.position.set(e2 / 2, 0, r2 - n2.thickness / 2 - 2e-3);
      this.coverInside.rotation.y = Math.PI;
      this.coverInside.receiveShadow = true;
      this.coverHinge.add(this.coverInside);
      this.bookRoot.add(this.coverHinge);
      this.setPageGloss(this.pageGloss);
      this.displayedLeftIndex = this.spreadStart;
      this.coverCanvas && this.setCover(this.coverCanvas);
      this.backCoverCanvas && this.setBackCover(this.backCoverCanvas);
      this.updateCover(0);
    }
    setCover(e2) {
      if (this.coverCanvas = e2, !this.closedFront) return;
      this.coverTexture?.dispose();
      this.coverTexture = this.makeTexture(e2);
      this.closedFront.material[4].dispose();
      this.closedFront.material[4] = createCoverMaterial(this, e2);
      let t2 = e2.getContext(`2d`).getImageData(2, 2, 1, 1).data,
        n2 = new Color().setRGB(t2[0] / 255, t2[1] / 255, t2[2] / 255, SRGBColorSpace);
      this.closedFront.material.forEach((e3, t3) => {
        t3 !== 4 && e3.color.copy(n2);
      });
      this.cover.material.forEach((e3, t3) => {
        t3 !== 5 && e3.color.copy(n2);
      });
      this.bindingSpine.material.color.copy(n2).multiplyScalar(0.8);
      this.bindingSpine.material.normalMap = this.closedFront.material[4].normalMap;
      this.bindingSpine.material.roughnessMap = this.closedFront.material[4].roughnessMap;
      this.bindingSpine.material.needsUpdate = true;
      this.requestRender();
    }
    setBackCover(e2) {
      this.backCoverCanvas = e2;
      this.cover && (this.backCoverTexture?.dispose(), this.backCoverTexture = this.makeTexture(e2), this.cover.material[5].dispose(), this.cover.material[5] = createCoverMaterial(this, e2, this.backCoverTexture, `back`), this.requestRender());
    }
    setBinding(e2) {
      return this.turn || this.coverTransition ? false : (this.bindingType = [`hardcover`, `softcover`, `magazine`].includes(e2) ? e2 : `hardcover`, this.pages.length && this.setPages(this.pages.slice()), true);
    }
    showCoverSide(e2) {
      return this.turn || this.coverTransition ? false : (this.closedSide = e2 === `back` ? `back` : `front`, this.isClosed || this.setClosed(true, {
        side: this.closedSide
      }), this.requestRender(), this.emitPageChange(), true);
    }
    setClosed(e2, {
      animate: t2 = true,
      side: n2 = `front`
    } = {}) {
      if (this.turn || this.coverTransition) return false;
      e2 || (this.objectView = false, this.viewOffset = {
        x: 0,
        y: 0
      });
      this.closedSide = e2 && n2 === `back` ? `back` : `front`;
      this.closingFromSpread = e2 && this.spreadStart > 0;
      this.closingFromSpread && (this.closingPacketScale = this.leftBlock.scale.z);
      this.isClosed = !!e2;
      let r2 = +!e2,
        i2 = window.matchMedia(`(prefers-reduced-motion: reduce)`).matches;
      return t2 && !i2 && this.coverProgress !== r2 ? (this.coverTransition = {
        from: this.coverProgress,
        target: r2,
        elapsed: 0,
        duration: 1.05
      }, this.audio?.startRub(e2 ? -1 : 1, `card`)) : (this.coverProgress = r2, e2 && this.closingFromSpread && (this.closingFromSpread = false, this.spreadStart = 0, this.updateStaticPages()), this.updateCover(0)), this.onInteraction(), this.emitPageChange(), this.requestRender(), true;
    }
    updateCover(e2) {
      if (!this.coverHinge) return;
      if (this.coverTransition) {
        let t3 = this.coverTransition;
        t3.elapsed = Math.min(t3.duration, t3.elapsed + e2);
        let n3 = t3.elapsed / t3.duration;
        this.coverProgress = MathUtils.lerp(t3.from, t3.target, quinticEase(n3));
        this.audio?.update(n3, Math.sin(n3 * Math.PI) * 1.3, t3.target ? 1 : -1);
        n3 >= 1 && (this.coverTransition = null, this.audio?.stopRub(), t3.target === 0 && this.closingFromSpread && (this.closingFromSpread = false, this.spreadStart = 0, this.leftPacket.rotation.y = 0, this.leftPacket.position.z = 0, this.updateStaticPages()), this.emitPageChange());
      }
      let t2 = this.coverProgress;
      if (this.coverHinge.rotation.y = coverBounds(t2, this.pageWidth, this.pageHeight).angle, this.bindingSpine) {
        let e3 = this.bindingSpine.userData.depth,
          n3 = this.bindingSpine.userData.backDepth;
        this.bindingSpine.scale.z = MathUtils.lerp(1, 0.25, t2);
        this.bindingSpine.position.z = n3 + e3 * this.bindingSpine.scale.z / 2;
      }
      updateCoverBend(this.closedFront.geometry, t2, this.pageWidth, this.bindingType);
      updateCoverBend(this.coverInside.geometry, t2, this.pageWidth, this.bindingType, true);
      let n2 = this.rightPage.geometry.userData.restPositions;
      if (n2) {
        let e3 = this.rightPage.geometry.attributes.position;
        for (let r2 = 0; r2 < e3.count; r2++) e3.setZ(r2, n2[r2 * 3 + 2] * t2);
        e3.needsUpdate = true;
        this.rightPage.geometry.computeVertexNormals();
      }
      this.updateRightStack(t2);
      this.leftPacket && (this.leftPacket.rotation.y = this.closingFromSpread ? Math.PI * (1 - t2) : 0, this.leftPacket.position.z = this.closingFromSpread ? Math.max(0.04, 0.075 * getBinding(this.bindingType).stack) * (1 - t2) : 0, this.closingFromSpread && (this.leftBlock.scale.z = this.closingPacketScale * MathUtils.lerp(0.25, 1, t2), this.leftBlock.position.z = -0.105 * this.leftBlock.scale.z / 2 + 0.018));
      this.updateStagedView(e2);
      this.syncLeftPacketVisibility();
      this.turningPage && (this.turningPage.visible = !!this.turn && t2 > 0.99);
      this.movingShadow && (this.movingShadow.visible = !!this.turn && this.pageLight && t2 > 0.99);
      this.fitBook();
    }
    setStaging(e2) {
      this.staging = STAGING[e2] ? e2 : `gallery`;
      applyStaging(this, this.staging);
      this.requestRender();
    }
    setObjectView(e2) {
      return e2 && (this.turn || this.coverTransition) ? false : (e2 && !this.isClosed && this.setClosed(true), this.objectView = !!e2, this.viewOffset = {
        x: 0,
        y: 0
      }, this.requestRender(), true);
    }
    setEditor(e2, t2 = false) {
      this.editorOpen = !!e2;
      this.editorFrontal = !!t2;
      this.requestRender();
    }
    updateStagedView(e2) {
      const reduced = window.matchMedia(`(prefers-reduced-motion: reduce)`).matches;
      let t2 = STAGING[this.staging] || STAGING.gallery,
        n2 = quinticEase(this.coverProgress),
        r2 = this.editorFrontal ? 1 : n2,
        i2 = this.isClosed && this.closedSide === `back` && this.coverProgress === 0 ? 1 : 0;
      this.rearReveal = reduced ? i2 : MathUtils.lerp(this.rearReveal || 0, i2, 1 - Math.exp(-Math.max(0.016, e2) * 7));
      Math.abs(this.rearReveal - i2) < 2e-4 && (this.rearReveal = i2);
      let a2 = [MathUtils.lerp(t2.angle[0], -0.055, r2) + (this.viewOffset?.x || 0), t2.angle[1] * (1 - r2) + (this.viewOffset?.y || 0) - Math.PI * this.rearReveal, t2.angle[2] * (1 - r2)],
        o2 = reduced || this.coverTransition ? 1 : 1 - Math.exp(-Math.max(0.016, e2) * 11);
      this.viewAnimating = this.rearReveal !== i2;
      a2.forEach((e3, t3) => {
        let n3 = [`x`, `y`, `z`][t3],
          r3 = this.bookRoot.rotation[n3];
        this.bookRoot.rotation[n3] = Math.abs(r3 - e3) < 2e-4 ? e3 : MathUtils.lerp(r3, e3, o2);
        Math.abs(this.bookRoot.rotation[n3] - e3) > 2e-4 && (this.viewAnimating = true);
      });
    }
    jumpTo(e2) {
      return this.turn || this.coverTransition ? false : (this.rearReveal = 0, this.bookRoot.rotation.set(-0.055, 0, 0), this.setClosed(false, {
        animate: false
      }), this.spreadStart = Math.floor(clampScene(e2, 0, this.pages.length - 1) / 2) * 2, this.updateStaticPages(), this.emitPageChange(), this.requestRender(), true);
    }
    pageAt(e2, t2 = false) {
      let n2 = t2 ? this.flippedTextures : this.textures,
        r2 = t2 ? this.flippedBlankTexture : this.blankTexture;
      return e2 >= 0 && e2 < n2.length ? n2[e2] : r2;
    }
    updateRightStack(e2) {
      if (!this.rightPage || !this.rightBlock || this.baseRightScale == null) return;
      let t2 = getBinding(this.bindingType),
        n2 = Math.max(0, this.frontOffset - t2.thickness / 2 - PAGE_Z - 4e-3),
        r2 = this.displayedLeftIndex === 0 ? n2 * (1 - e2) : 0;
      this.rightPage.position.z = PAGE_Z + r2;
      this.rightBlock.scale.z = this.baseRightScale + r2 / 0.105;
      this.rightBlock.position.z = -0.105 * this.baseRightScale / 2 + 0.018 + r2 / 2;
    }
    setMaterialMap(e2, t2) {
      e2.map !== t2 && (e2.map = t2, e2.needsUpdate = true);
    }
    updateStaticPages() {
      if (!(!this.leftMaterial || !this.rightMaterial)) {
        if (this.setMaterialMap(this.leftMaterial, this.pageAt(this.spreadStart)), this.setMaterialMap(this.rightMaterial, this.pageAt(this.spreadStart + 1)), this.displayedLeftIndex = this.spreadStart, this.leftBlock && this.rightBlock) {
          let e2 = this.spreadStart / Math.max(1, this.pages.length - 1),
            t2 = getBinding(this.bindingType).stack;
          this.leftBlock.scale.z = (0.55 + e2 * 0.9) * t2;
          this.rightBlock.scale.z = (1.45 - e2 * 0.9) * t2;
          this.baseRightScale = this.rightBlock.scale.z;
          this.leftBlock.position.z = -0.105 * this.leftBlock.scale.z / 2 + 0.018;
          this.rightBlock.position.z = -0.105 * this.rightBlock.scale.z / 2 + 0.018;
        }
        this.updateRightStack(this.coverProgress);
        this.syncLeftPacketVisibility();
        this.requestRender();
      }
    }
    syncLeftPacketVisibility() {
      let e2 = this.displayedLeftIndex > 0 && (this.coverProgress === 1 || this.closingFromSpread);
      this.leftPage && (this.leftPage.visible = e2);
      this.leftBlock && (this.leftBlock.visible = e2);
      this.movingShadow?.children[0] && (this.movingShadow.children[0].visible = e2);
    }
    prepareStaticPagesForTurn(e2) {
      this.displayedLeftIndex = e2 === 1 ? this.spreadStart : this.spreadStart - 2;
      this.syncLeftPacketVisibility();
      e2 === 1 ? (this.setMaterialMap(this.leftMaterial, this.pageAt(this.spreadStart)), this.setMaterialMap(this.rightMaterial, this.pageAt(this.spreadStart + 3)), this.turnFrontMaterial.side = 0, this.turnBackMaterial.side = 1, this.setMaterialMap(this.turnFrontMaterial, this.pageAt(this.spreadStart + 1)), this.setMaterialMap(this.turnBackMaterial, this.pageAt(this.spreadStart + 2, true))) : (this.setMaterialMap(this.leftMaterial, this.pageAt(this.spreadStart - 2)), this.setMaterialMap(this.rightMaterial, this.pageAt(this.spreadStart + 1)), this.turnFrontMaterial.side = 1, this.turnBackMaterial.side = 0, this.setMaterialMap(this.turnFrontMaterial, this.pageAt(this.spreadStart, true)), this.setMaterialMap(this.turnBackMaterial, this.pageAt(this.spreadStart - 1)));
      this.turnFrontMaterial.needsUpdate = true;
      this.turnBackMaterial.needsUpdate = true;
    }
    canNext() {
      return !this.turn && !this.coverTransition && (this.isClosed ? this.closedSide !== `back` : this.spreadStart + 2 < this.pages.length);
    }
    canPrevious() {
      return !this.turn && !this.coverTransition && !this.isClosed && this.spreadStart >= 2;
    }
    beginTurn(e2, t2 = 0, n2 = 0.55, r2 = 1, i2 = null) {
      return this.turn || e2 === 1 && !this.canNext() || e2 === -1 && !this.canPrevious() ? false : (this.turn = {
        direction: e2,
        progress: 0,
        velocity: 0,
        target: null,
        twist: t2,
        grabU: r2,
        grabV: n2,
        grabTarget: i2 || {
          x: e2 * this.pageWidth,
          y: (n2 - 0.5) * this.pageHeight
        },
        dragging: false,
        settleTime: 0,
        finalSettle: null,
        speedRamp: null,
        pace: {
          soft: 1.05,
          classic: 1,
          magazine: 0.88,
          card: 1.22
        }[this.audio?.materialName] || 1,
        landing: false,
        landingTime: 0
      }, this.prepareStaticPagesForTurn(e2), this.paper.reset(e2), this.turningPage.position.z = TURN_Z, this.turningPage.visible = true, this.movingShadow.visible = this.pageLight, this.emitPageChange(), this.requestRender(), true);
    }
    flip(e2) {
      if (this.turn || this.coverTransition) return false;
      if (window.matchMedia(`(prefers-reduced-motion: reduce)`).matches) {
        let t2 = this.spreadStart + e2 * 2;
        return t2 < 0 || t2 >= this.pages.length ? false : (this.spreadStart = t2, this.updateStaticPages(), this.emitPageChange(), true);
      }
      return this.beginTurn(e2, e2 * -0.14, 0.78) ? (this.turn.target = 1, this.turn.velocity = 0.7, this.audio?.startRub(e2), this.onInteraction(), true) : false;
    }
    next() {
      return this.isClosed ? this.closedSide === `back` ? this.showCoverSide(`front`) : this.setClosed(false) : this.spreadStart + 2 >= this.pages.length ? this.setClosed(true, {
        side: `back`
      }) : this.flip(1);
    }
    previous() {
      return this.isClosed && this.closedSide === `back` ? this.jumpTo(this.pages.length - 1) : !this.isClosed && this.spreadStart === 0 ? this.setClosed(true) : this.flip(-1);
    }
    updateTurn(e2) {
      if (!this.turn) return;
      let t2 = this.turn;
      if (t2.dragging && this.pointer && performance.now() - this.pointer.lastTime > 34 && (t2.velocity *= Math.exp(-e2 * 20)), !t2.dragging && t2.target === 1 && !t2.landing) {
        if (!t2.speedRamp) {
          let e3 = Math.max(0, 1 - t2.progress),
            n4 = window.matchMedia(`(prefers-reduced-motion: reduce)`).matches;
          t2.speedRamp = {
            elapsed: 0,
            startProgress: t2.progress,
            duration: n4 ? 0.12 : Math.max(0.22, TURN_DURATION * (t2.pace || 1) * Math.sqrt(e3))
          };
        }
        let n3 = t2.speedRamp;
        n3.elapsed = Math.min(n3.duration, n3.elapsed + e2);
        let r3 = turnEase(n3.elapsed / n3.duration),
          i2 = 1 - n3.startProgress;
        t2.progress = n3.startProgress + i2 * r3.progress;
        t2.velocity = i2 * r3.speed / n3.duration;
        t2.twist *= 0.12 ** e2;
        n3.elapsed >= n3.duration && (t2.progress = 1, t2.velocity = 0, t2.twist = 0, t2.landing = true, t2.landingTime = 0);
      } else if (!t2.dragging && t2.target !== null && !t2.landing) {
        let n3 = this.appearance?.turnMotion,
          r3 = n3?.stiffness ?? 88,
          i2 = n3?.damping ?? 18.5,
          a2 = n3?.endSlowStart ?? 0,
          o2 = Math.abs(t2.target - t2.progress),
          s2 = n3?.finalSettleStart,
          c2 = n3?.finalSettleDuration;
        if (!t2.finalSettle && Number.isFinite(s2) && Number.isFinite(c2) && c2 > 0 && o2 <= s2 && o2 > 1e-5 && t2.velocity * (t2.target - t2.progress) > 0) {
          let e3 = t2.target - t2.progress,
            n4 = Math.abs(t2.velocity),
            r4 = Math.max(c2, 3 * Math.abs(e3) / n4);
          t2.finalSettle = {
            elapsed: 0,
            startProgress: t2.progress,
            duration: r4,
            power: n4 * r4 / Math.abs(e3)
          };
        }
        if (t2.finalSettle) {
          let n4 = t2.progress;
          t2.finalSettle.elapsed += e2;
          let r4 = clampScene(t2.finalSettle.elapsed / t2.finalSettle.duration, 0, 1),
            i3 = powerEase(r4, t2.finalSettle.power);
          t2.progress = MathUtils.lerp(t2.finalSettle.startProgress, t2.target, i3);
          t2.velocity = (t2.progress - n4) / Math.max(e2, 1e-4);
          t2.twist *= 0.08 ** e2;
          r4 >= 1 && (t2.progress = t2.target, t2.velocity = 0, t2.twist = 0, t2.landing = true, t2.landingTime = 0);
        } else {
          let s3 = a2 > 0 ? quinticEase(clampScene((a2 - o2) / a2, 0, 1)) : 0,
            c3 = MathUtils.lerp(r3, n3?.endStiffness ?? r3, s3),
            l2 = MathUtils.lerp(i2, n3?.endDamping ?? i2, s3),
            u2 = e2 * (1 + 1.8 * quinticEase(clampScene(((t2.target === 0 ? 1 - clampScene(t2.progress / Math.max(1e-5, t2.releaseProgress ?? t2.progress), 0, 1) : 0) - 0.35) / 0.65, 0, 1))),
            d2 = t2.target === 0 ? Math.max(1, Math.ceil(u2 * 120)) : 1,
            f2 = u2 / d2;
          for (let e3 = 0; e3 < d2; e3 += 1) {
            let e4 = (t2.target - t2.progress) * c3 - t2.velocity * l2;
            t2.velocity += e4 * f2;
            let r4 = n3?.endVelocityLimit;
            if (s3 > 0 && Number.isFinite(r4)) {
              let e5 = n3?.endVelocityEntry ?? r4,
                i3 = MathUtils.lerp(e5, r4, s3);
              t2.velocity = clampScene(t2.velocity, -i3, i3);
            }
            t2.progress = clampScene(t2.progress + t2.velocity * f2, -0.01, 1.01);
          }
          t2.twist *= 0.12 ** e2;
        }
      }
      let n2 = clampScene(t2.progress, 0, 1);
      this.paper.step(e2, t2);
      let r2 = t2.dragging && this.pointer && performance.now() - this.pointer.lastTime > 80 ? 0 : Math.max(Math.abs(t2.velocity), Math.min(4, this.paper.motionEnergy * 0.035));
      if (this.audio?.update(n2, r2, t2.direction), !t2.dragging && t2.target !== null) {
        t2.landing ? (t2.progress = t2.target, t2.velocity = 0, t2.twist = 0, t2.landingTime += e2) : t2.finalSettle || (t2.settleTime = (t2.target !== 0 || this.paper.endpointError(0) < 1e-4) && Math.abs(t2.target - t2.progress) < 4e-3 && Math.abs(t2.velocity) < 0.045 ? t2.settleTime + e2 : 0, t2.settleTime > 0.045 && (t2.landing = true, t2.landingTime = 0, t2.progress = t2.target, t2.velocity = 0, t2.twist = 0));
        let n3 = this.appearance?.turnMotion?.landingHold ?? 0.1;
        if (t2.landing && t2.landingTime > n3) {
          let e3 = t2.target === 1,
            n4 = t2.direction;
          this.lastLandingError = this.paper.endpointError(t2.target);
          this.lastLandingLayerGap = this.turningPage.position.z - PAGE_Z;
          this.lastFinalSettleDuration = t2.finalSettle?.elapsed ?? 0;
          e3 && (this.spreadStart += n4 * 2);
          this.audio?.stopRub();
          this.turn = null;
          this.turningPage.visible = false;
          this.movingShadow.visible = false;
          this.updateStaticPages();
          this.emitPageChange();
        }
      }
    }
    emitPageChange() {
      let e2 = Math.min(this.pages.length, Math.max(1, this.spreadStart + 1));
      this.onPageChange({
        current: e2,
        total: this.pages.length,
        canNext: !(this.isClosed && this.closedSide === `back`),
        canPrevious: !this.isClosed || this.closedSide === `back`,
        isClosed: this.isClosed,
        closedSide: this.closedSide,
        transitioning: !!(this.coverTransition || this.turn),
        spreadStart: this.spreadStart
      });
    }
    resize() {
      let e2 = Math.max(1, this.container.clientWidth),
        t2 = Math.max(1, this.container.clientHeight);
      this.renderer.setSize(e2, t2, false);
      this.camera.aspect = e2 / t2;
      this.camera.updateProjectionMatrix();
      this.fitBook();
      this.requestRender();
    }
    fitBook() {
      let e2 = Math.max(1, this.container.clientWidth),
        t2 = Math.max(1, this.container.clientHeight),
        n2 = this.camera.position.z,
        r2 = this.editorOpen && e2 > 900 ? this.camera.aspect * (e2 - 370) / e2 : this.camera.aspect,
        i2 = fitCoverBounds(this.coverProgress, this.pageWidth, this.pageHeight, r2, this.camera.fov, n2, this.bookRoot.rotation),
        a2 = i2.scale;
      this.bookRoot.scale.setScalar(a2);
      let o2 = new Vector3(i2.centerX, 0, 0).applyEuler(this.bookRoot.rotation).multiplyScalar(-a2);
      this.bookRoot.position.copy(o2);
      this.bookRoot.position.y += e2 < 760 ? 0.25 : 0.12;
      this.editorOpen && e2 > 900 && (this.bookRoot.position.x -= 185 / e2 * 2 * Math.tan(this.camera.fov * Math.PI / 360) * n2 * this.camera.aspect);
      this.appearance?.resize?.(this, {
        width: e2,
        height: t2,
        scale: a2
      });
    }
    animate = () => {
      if (this.disposed) return;
      this.frameId = null;
      let e2 = performance.now(),
        t2 = Math.min(MAX_STEP, (e2 - this.lastFrameTime) / 1e3);
      this.lastFrameTime = e2;
      this.appearance?.update?.(this, t2);
      this.updateCover(t2);
      this.updateTurn(t2);
      this.turn && this.sheetEdge && updateSheetEdge(this.sheetEdge, this.paper.geometry);
      this.renderer.render(this.scene, this.camera);
      this.onRender?.();
      (this.turn || this.coverTransition || this.recording || this.viewAnimating) && this.requestRender();
    };
    requestRender() {
      this.disposed || this.frameId != null || (this.frameId = requestAnimationFrame(this.animate));
    }
    dispose() {
      if (this.disposed) return;
      this.disposed = true;
      cancelAnimationFrame(this.frameId);
      this.resizeObserver.disconnect();
      const canvas = this.renderer.domElement;
      canvas.removeEventListener(`pointerdown`, this.onPointerDown);
      canvas.removeEventListener(`pointermove`, this.onPointerMove);
      canvas.removeEventListener(`pointerup`, this.onPointerUp);
      canvas.removeEventListener(`pointercancel`, this.onPointerUp);
      this.audio?.stopRub();
      this.container.classList.remove(`is-dragging`);
      this.clearBook();
      this.studioEnvironment?.dispose();
      this.keyLight.shadow.dispose();
      this.renderer.dispose();
      this.renderer.forceContextLoss();
      canvas.remove();
      this.pages = [];
      this.coverCanvas = this.backCoverCanvas = null;
      if (--activeScenes === 0) {
        roughnessTextureCache.forEach(texture => texture.dispose());
        roughnessTextureCache.clear();
      }
    }
  },
  SOUND_PRESETS = {
    soft: {
      noiseMix: 0.24,
      rubFrequency: 430,
      rubQ: 0.46,
      rubGain: 0.018,
      tapFrequency: 620,
      tapGain: 0.032,
      settleGain: 0.048,
      settleDuration: 0.34,
      playbackRate: 0.88,
      thump: 6e-3
    },
    classic: {
      noiseMix: 0.48,
      rubFrequency: 820,
      rubQ: 0.62,
      rubGain: 0.026,
      tapFrequency: 1120,
      tapGain: 0.045,
      settleGain: 0.072,
      settleDuration: 0.29,
      playbackRate: 1,
      thump: 0.012
    },
    magazine: {
      noiseMix: 0.08,
      rubFrequency: 1080,
      rubQ: 0.28,
      rubGain: 0.018,
      tapFrequency: 1480,
      tapGain: 0.018,
      settleGain: 0.036,
      settleDuration: 0.2,
      playbackRate: 1.22,
      thump: 0,
      filterType: `lowpass`
    },
    card: {
      noiseMix: 0.34,
      rubFrequency: 360,
      rubQ: 0.54,
      rubGain: 0.021,
      tapFrequency: 520,
      tapGain: 0.052,
      settleGain: 0.082,
      settleDuration: 0.24,
      playbackRate: 0.78,
      thump: 0.035
    }
  },
  clampAudio = (e2, t2, n2) => Math.min(n2, Math.max(t2, e2)),
  LeafBookAudio = class {
    constructor({
      sources: e2 = {}
    } = {}) {
      this.sources = e2;
      this.buffers = /* @__PURE__ */new Map();
      this.loadedSource = null;
      this.context = null;
      this.output = null;
      this.enabled = true;
      this.effectsEnabled = true;
      this.materialName = `classic`;
      this.volume = 0.8;
      this.rub = null;
      this.rubRequest = 0;
      this.previewVoice = null;
      this.lastSpeed = 0;
      this.disposed = false;
      this.abort = new AbortController();
    }
    get material() {
      return SOUND_PRESETS[this.materialName] || SOUND_PRESETS.classic;
    }
    setMaterial(e2) {
      SOUND_PRESETS[e2] && (this.materialName = e2);
    }
    async ensure() {
      if (this.disposed || !this.enabled || !this.effectsEnabled) return false;
      if (!this.context) {
        let e2 = window.AudioContext || window.webkitAudioContext;
        if (!e2) return false;
        this.context = new e2();
        this.output = this.context.createGain();
        this.output.gain.value = this.volume * 0.8;
        this.output.connect(this.context.destination);
      }
      try {
        if (this.context.state === `suspended`) await this.context.resume();
        return !this.disposed && this.enabled && this.context.state === `running`;
      } catch { return false; }
    }
    createNoise(e2 = 1, t2 = this.material.noiseMix) {
      let n2 = Math.floor(this.context.sampleRate * e2),
        r2 = this.context.createBuffer(1, n2, this.context.sampleRate),
        i2 = r2.getChannelData(0),
        a2 = 0;
      for (let e3 = 0; e3 < n2; e3 += 1) {
        let n3 = Math.random() * 2 - 1;
        a2 = a2 * 0.92 + n3 * 0.08;
        let r3 = e3 % 97 == 0 ? n3 * 0.32 : 0;
        i2[e3] = a2 * (1 - t2) + n3 * t2 + r3 * t2;
      }
      return r2;
    }
    createSmoothSweepNoise(e2 = 1) {
      let t2 = Math.floor(this.context.sampleRate * e2),
        n2 = this.context.createBuffer(1, t2, this.context.sampleRate),
        r2 = n2.getChannelData(0),
        i2 = 0;
      for (let e3 = 0; e3 < t2; e3 += 1) {
        let t3 = Math.random() * 2 - 1;
        i2 += (t3 - i2) * 0.11;
        r2[e3] = i2 * 0.92;
      }
      return n2;
    }
    connectVoice(e2, t2, n2, r2) {
      let i2 = this.context.createStereoPanner();
      return i2.pan.value = clampAudio(r2 * 0.28, -1, 1), e2.connect(t2).connect(n2).connect(i2).connect(this.output), i2;
    }
    async tap(e2 = 1, t2 = 0.55) {
      if (!(await this.ensure())) return;
      let n2 = this.material,
        r2 = this.context.currentTime,
        i2 = this.context.createBufferSource();
      i2.buffer = this.createNoise(0.12);
      i2.playbackRate.value = n2.playbackRate * (0.96 + Math.random() * 0.08);
      let a2 = this.context.createBiquadFilter();
      a2.type = `bandpass`;
      a2.frequency.value = n2.tapFrequency;
      a2.Q.value = 0.74 + n2.noiseMix * 0.6;
      let o2 = this.context.createGain(),
        s2 = n2.tapGain * clampAudio(t2, 0.2, 1);
      o2.gain.setValueAtTime(1e-4, r2);
      o2.gain.exponentialRampToValueAtTime(s2, r2 + 6e-3);
      o2.gain.exponentialRampToValueAtTime(1e-4, r2 + 0.085);
      this.connectVoice(i2, a2, o2, e2);
      i2.start(r2);
      i2.stop(r2 + 0.11);
    }
    async startRub(e2 = 1, t2 = this.materialName) {
      let n2 = ++this.rubRequest;
      if (!(await this.ensure()) || this.rub || n2 !== this.rubRequest) return;
      let r2;
      try {
        r2 = await this.loadFoley(t2);
      } catch {
        return;
      }
      if (n2 !== this.rubRequest || !this.enabled) return;
      let i2 = SOUND_PRESETS[t2] || this.material,
        a2 = this.context.currentTime,
        o2 = this.context.createBufferSource();
      o2.buffer = r2;
      o2.loop = true;
      o2.loopStart = 0.035;
      o2.loopEnd = Math.max(0.15, r2.duration * 0.78);
      o2.playbackRate.value = i2.playbackRate * (0.96 + Math.random() * 0.08);
      let s2 = this.context.createBiquadFilter();
      s2.type = `lowpass`;
      s2.frequency.value = 1e4;
      s2.Q.value = i2.rubQ;
      let c2 = this.context.createGain();
      c2.gain.setValueAtTime(1e-4, a2);
      let l2 = this.connectVoice(o2, s2, c2, e2);
      o2.start(a2, 0.035);
      this.rub = {
        source: o2,
        filter: s2,
        gain: c2,
        pan: l2,
        preset: i2
      };
      this.loadedSource = t2;
      this.update(0.02, this.lastSpeed || 0.6, e2);
    }
    async loadFoley(e2) {
      if (!this.buffers.has(e2)) {
        let t2 = this.sources[e2];
        if (!t2 || this.disposed) throw Error(`No paper sound supplied.`);
        this.buffers.set(e2, fetch(t2, { signal: this.abort.signal }).then(e3 => {
          if (!e3.ok) throw Error(`Foley could not load.`);
          return e3.arrayBuffer();
        }).then(e3 => this.context.decodeAudioData(e3)).catch(t3 => {
          throw this.buffers.delete(e2), t3;
        }));
      }
      return this.buffers.get(e2);
    }
    async preload() {
      (await this.ensure()) && (await Promise.allSettled([`soft`, `classic`, `magazine`, `card`].map(e2 => this.loadFoley(e2))));
    }
    update(e2, t2, n2 = 1) {
      if (this.lastSpeed = t2, !this.rub || !this.context || !this.enabled) return;
      let r2 = this.context.currentTime,
        i2 = clampAudio(Math.abs(t2) * 0.7, 0, 1);
      this.rub.preset;
      this.rub.gain.gain.setTargetAtTime(1e-4 + i2 * 0.68, r2, i2 > 0.01 ? 0.025 : 0.018);
      this.rub.filter.frequency.setTargetAtTime(2800 + i2 * 8500, r2, 0.04);
      this.rub.pan.pan.setTargetAtTime(n2 * (1 - e2 * 2) * 0.4, r2, 0.045);
      this.lastSpeed = t2;
    }
    stopRub() {
      if (this.rubRequest += 1, !this.rub || !this.context) return;
      let e2 = this.rub,
        t2 = this.context.currentTime;
      e2.gain.gain.cancelScheduledValues(t2);
      e2.gain.gain.setTargetAtTime(1e-4, t2, 0.025);
      e2.source.stop(t2 + 0.14);
      this.rub = null;
    }
    stopPreview() {
      if (!this.previewVoice || !this.context) return;
      let e2 = this.previewVoice,
        t2 = this.context.currentTime;
      e2.gain.gain.cancelScheduledValues(t2);
      e2.gain.gain.setTargetAtTime(1e-4, t2, 0.015);
      try {
        e2.source.stop(t2 + 0.08);
      } catch {}
      this.previewVoice = null;
    }
    async settle(e2 = 0.6, t2 = 1) {
      if (!(await this.ensure())) return;
      let n2 = this.material,
        r2 = this.context.currentTime,
        i2 = this.context.createBufferSource();
      i2.buffer = this.createNoise(n2.settleDuration);
      i2.playbackRate.value = n2.playbackRate * (0.95 + Math.random() * 0.1);
      let a2 = this.context.createBiquadFilter();
      a2.type = `highpass`;
      a2.frequency.value = Math.max(180, n2.tapFrequency * 0.28);
      let o2 = this.context.createGain(),
        s2 = n2.settleGain * clampAudio(e2, 0.3, 1);
      if (o2.gain.setValueAtTime(1e-4, r2), o2.gain.exponentialRampToValueAtTime(s2, r2 + 0.01), o2.gain.exponentialRampToValueAtTime(1e-4, r2 + n2.settleDuration), this.connectVoice(i2, a2, o2, -t2), i2.start(r2), i2.stop(r2 + n2.settleDuration + 0.02), n2.thump > 0) {
        let t3 = this.context.createOscillator(),
          i3 = this.context.createGain();
        t3.type = `sine`;
        t3.frequency.setValueAtTime(this.materialName === `card` ? 58 : 78, r2);
        t3.frequency.exponentialRampToValueAtTime(42, r2 + 0.09);
        i3.gain.setValueAtTime(n2.thump * clampAudio(e2, 0.3, 1), r2);
        i3.gain.exponentialRampToValueAtTime(1e-4, r2 + 0.12);
        t3.connect(i3).connect(this.output);
        t3.start(r2);
        t3.stop(r2 + 0.13);
      }
    }
    async preview() {
      this.stopRub();
      await this.startRub(1);
      let e2 = this.rubRequest;
      this.update(0.2, 1, 1);
      setTimeout(() => {
        e2 === this.rubRequest && this.stopRub();
      }, 700);
    }
    setEnabled(e2) {
      this.enabled = !!e2;
      this.enabled || (this.stopRub(), this.stopPreview());
    }
    setVolume(e2) {
      this.volume = clampAudio(Number(e2) || 0, 0, 1);
      this.output && this.context && this.output.gain.setTargetAtTime(this.volume * 0.8, this.context.currentTime, 0.02);
    }
    dispose() {
      if (this.disposed) return;
      this.disposed = true;
      this.setEnabled(false);
      this.abort.abort();
      this.buffers.clear();
      this.output?.disconnect();
      this.context?.close().catch(() => {});
    }
  };

export { LeafBookScene, LeafBookAudio, CurlingSheet, fitCoverBounds };
