/**
 * Q 弹头像的着色器
 *
 * 顶点着色器：抓取点附近顶点随拖拽位移，高斯衰减权重 → 柔软有体积感的皮肤拉伸
 * 片段着色器：UV 空间内的泛红（随网格一起变形）+ alpha 皮肤遮罩 + 捏哪鼓哪的 UV 扭曲
 */

export const avatarVertexShader = /* glsl */ `
uniform vec2 uOffset;    // 弹簧驱动的拖拽位移（归一化，世界空间与网格空间一致）
uniform vec2 uDragUv;    // 固定抓取点（纹理坐标）
uniform float uRadius;   // 影响半径（UV 空间）
uniform float uStrength; // 形变强度 0-1

varying vec2 vUv;
varying float vWeight;   // 到抓取点的高斯权重（片段着色器泛红共用）

void main() {
  vUv = uv;
  // 高斯衰减：越靠近抓取点拉得越远，远处纹丝不动（避免整图平移）
  float w = exp(-pow(distance(uv, uDragUv) / uRadius, 2.0));
  vWeight = w;
  vec3 displaced = position + vec3(uOffset * w * uStrength, 0.0);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(displaced, 1.0);
}
`

export const avatarFragmentShader = /* glsl */ `
uniform sampler2D uMap;       // 头像纹理（透明 PNG）
uniform sampler2D uSkinMask;  // 皮肤区域遮罩（白=皮肤，黑=非皮肤）
uniform vec2 uDragUv;
uniform float uRadius;
uniform float uBlush;         // 泛红强度 0-1
uniform float uBulge;         // UV 扭曲幅度（捏哪鼓哪）
uniform float uHasSkinMask;

varying vec2 vUv;
varying float vWeight;

void main() {
  // 径向 UV 扭曲：像放大镜一样"捏哪鼓哪"（在纹理坐标中计算，与面部一起变形）
  float w = vWeight;
  vec2 dir = normalize(vUv - uDragUv);
  vec2 uv2 = vUv + dir * uBulge * w * 0.25;

  vec4 col = texture2D(uMap, uv2);
  if (col.a < 0.01) discard;

  // 皮肤遮罩：泛红只在皮肤区域出现（不能像浮在屏幕上的红色圆圈）
  float skinMask = 1.0;
  if (uHasSkinMask > 0.5) {
    skinMask = texture2D(uSkinMask, uv2).r;
  }

  // 泛红：向粉红色混合，保留皮肤纹理（mix 而非覆盖）
  float blush = uBlush * w * skinMask;
  vec3 blushColor = vec3(0.96, 0.55, 0.65);
  col.rgb = mix(col.rgb, blushColor, blush);

  gl_FragColor = col;
}
`
