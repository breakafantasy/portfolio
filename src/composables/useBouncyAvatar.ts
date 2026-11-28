import { ref, onMounted, onBeforeUnmount, type Ref } from 'vue'
import { Spring2D } from './useSpring'
import { avatarVertexShader, avatarFragmentShader } from '../three/shaders/avatar'
import type * as THREE from 'three'

/**
 * Q 弹捏脸头像
 *
 * 完整规格实现：
 * 1. 透明 PNG 作 WebGL 纹理，细分网格；按下记录纹理坐标作固定抓取点，
 *    拖动时附近顶点随鼠标移动，高斯平滑衰减（柔软有体积感的皮肤拉伸，非整图平移）
 * 2. 松手带阻尼弹簧回弹、轻微摆动归位；支持快速拖拽、连续抓取、中途再拉；pointer capture
 * 3. 只要发生拖拽变形，抓取点附近逐渐泛红，回弹时达到最红再缓慢消退；
 *    新拖拽替换上一处红晕；泛红在 UV 空间计算、保留皮肤纹理、受 alpha+皮肤遮罩限制
 * 4. 按拉扯状态切换表情（正常/惊讶/吃痛），同轮廓纹理切换
 * 5. 待机与普通鼠标移动不触发红晕；松手/失焦/切标签页正确清理状态
 *
 * 降级：WebGL 不可用 / reduced-motion / 低内存 → 静态图片
 */

export interface BouncyAvatarOptions {
  /** 头像图片路径（透明 PNG），width:height 须一致 */
  normal: string
  /** 惊讶表情（同轮廓），缺省用 normal */
  surprised?: string
  /** 吃痛表情（同轮廓），缺省用 normal */
  pain?: string
  /** 皮肤遮罩（白=皮肤），缺省只用 alpha */
  skinMask?: string
  /** 弹簧刚度（软糖 80 / 果冻 180 / 橡胶 400） */
  stiffness?: number
  /** 弹簧阻尼 */
  damping?: number
}

interface DragState {
  active: boolean
  startX: number
  startY: number
  startUvX: number
  startUvY: number
  maxPull: number
}

export function useBouncyAvatar(container: Ref<HTMLElement | null>, opts: BouncyAvatarOptions) {
  const failed = ref(false) // WebGL 失败 → 回退静态图
  let renderer: THREE.WebGLRenderer | null = null
  let scene: THREE.Scene | null = null
  let camera: THREE.OrthographicCamera | null = null
  let mesh: THREE.Mesh | null = null
  let uniforms: Record<string, THREE.IUniform> | null = null
  let normalTex: THREE.Texture | null = null
  let surprisedTex: THREE.Texture | null = null
  let painTex: THREE.Texture | null = null

  const spring = new Spring2D(0, 0, {
    stiffness: opts.stiffness ?? 180,
    damping: opts.damping ?? 9,
  })

  const drag: DragState = {
    active: false,
    startX: 0,
    startY: 0,
    startUvX: 0,
    startUvY: 0,
    maxPull: 0,
  }

  let blush = 0 // 泛红 0-1
  let phase: 'idle' | 'dragging' | 'release' = 'idle'
  let rafId = 0
  let lastT = 0
  let inView = true
  let running = false
  let resizeObs: ResizeObserver | null = null
  let viewObs: IntersectionObserver | null = null
  let cleanupFns: Array<() => void> = []

  const MAX_PULL = 0.32 // 位移限幅（UV 空间），防网格撕裂
  const RADIUS = 0.34 // 影响半径（UV 空间）
  const BULGE = 0.14 // UV 扭曲幅度

  // ============ 渲染循环 ============
  function loop(t: number) {
    if (!running) return
    const dt = Math.min((t - lastT) / 1000, 0.05)
    lastT = t

    if (drag.active) {
      // 拖拽中：target = 指针位移，弹簧紧跟
      const px = (drag.startX + 0) - 0 // 占位（offset 在 pointermove 里直接写 target）
      void px
    }

    const { x, y } = spring.step(dt)
    if (uniforms) {
      uniforms.uOffset.value.set(x, y)
      // 泛红时序：拖拽中缓慢积累 → 回弹时达到最红 → 缓慢消退
      if (phase === 'dragging') {
        blush = Math.min(1, blush + dt * 0.9)
      } else if (phase === 'release') {
        blush = Math.max(0, blush - dt * 0.12)
      } else {
        blush = Math.max(0, blush - dt * 0.5)
      }
      uniforms.uBlush.value = blush
      // 形变强度：拖拽中随拉力；回弹中随剩余位移衰减（变形与摆动同步消失）
      if (drag.active) {
        uniforms.uStrength.value = Math.min(drag.maxPull / MAX_PULL, 1)
      } else {
        const len = Math.hypot(x, y)
        uniforms.uStrength.value = Math.min(len / MAX_PULL, 0.6)
      }
    }
    renderer!.render(scene!, camera!)

    // 静止检测：弹簧归位 + 无泛红 + 无拖拽 → 暂停循环省电
    if (!drag.active && spring.settled && blush <= 0.001 && phase === 'idle') {
      running = false
      rafId = 0
      return
    }
    rafId = requestAnimationFrame(loop)
  }

  function wake() {
    if (!running && renderer) {
      running = true
      lastT = performance.now()
      rafId = requestAnimationFrame(loop)
    }
  }

  // ============ 指针事件 ============
  function uvFromPointer(e: PointerEvent): { ux: number; uy: number } {
    const rect = (container.value as HTMLElement).getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width // 0..1 从左到右
    const y = 1 - (e.clientY - rect.top) / rect.height // 1..0 从上到下（UV 原点在左下）
    return { ux: x, uy: y }
  }

  function onPointerDown(e: PointerEvent) {
    if (e.button !== 0 && e.pointerType === 'mouse') return
    e.preventDefault()
    const { ux, uy } = uvFromPointer(e)
    // 只抓头像区域内的点
    if (ux < -0.05 || ux > 1.05 || uy < -0.05 || uy > 1.05) return

    drag.active = true
    drag.startX = e.clientX
    drag.startY = e.clientY
    drag.startUvX = ux
    drag.startUvY = uy
    drag.maxPull = 0
    phase = 'dragging'
    blush = 0 // 新拖拽替换上一处红晕
    if (uniforms) {
      uniforms.uDragUv.value.set(ux, uy)
    }
    // pointer capture：鼠标移出头像仍能完成拖拽
    try {
      ;(container.value as HTMLElement).setPointerCapture(e.pointerId)
    } catch {
      /* 某些移动端场景不支持 */
    }
    wake()
  }

  function onPointerMove(e: PointerEvent) {
    if (!drag.active) return // 待机和普通鼠标移动不触发任何变化
    const rect = (container.value as HTMLElement).getBoundingClientRect()
    // 位移：像素 → 归一化（与网格空间一致，正 Y 向上）
    let ox = (e.clientX - drag.startX) / rect.width
    let oy = -(e.clientY - drag.startY) / rect.height
    // 限幅，防网格翻折/裂缝
    const len = Math.hypot(ox, oy)
    if (len > MAX_PULL) {
      ox = (ox / len) * MAX_PULL
      oy = (oy / len) * MAX_PULL
    }
    drag.maxPull = Math.max(drag.maxPull, len)
    spring.setTarget(ox, oy)
    // 表情：拉得用力 → 惊讶（只在跨阈值时切换纹理）
    if (uniforms && surprisedTex) {
      const strong = len > 0.12
      const isSurprised = uniforms.uMap.value === surprisedTex
      if (strong && !isSurprised) uniforms.uMap.value = surprisedTex
      else if (!strong && isSurprised) uniforms.uMap.value = normalTex
    }
    wake()
  }

  function onPointerUp(e: PointerEvent) {
    if (!drag.active) return
    drag.active = false
    phase = 'release'
    // 松手：弹簧回到原位（围绕原始位置回弹、轻微摆动后归位）
    spring.setTarget(0, 0)
    // 表情：拉扯得狠 → 吃痛（回弹期间保持）
    if (uniforms) {
      const strong = drag.maxPull > 0.12
      uniforms.uMap.value = strong && painTex ? painTex : normalTex
      uniforms.uDragUv.value.set(drag.startUvX, drag.startUvY)
    }
    try {
      ;(container.value as HTMLElement).releasePointerCapture(e.pointerId)
    } catch {
      /* noop */
    }
    // 回弹结束时回到待机表情
    const checkSettle = () => {
      if (spring.settled) {
        phase = 'idle'
        if (uniforms) uniforms.uMap.value = normalTex
      } else {
        setTimeout(checkSettle, 120)
      }
    }
    setTimeout(checkSettle, 150)
    wake()
  }

  function onPointerCancel() {
    // 完整清理：不留残影
    if (!drag.active && phase === 'idle') return
    drag.active = false
    phase = 'idle'
    spring.snapTo(0, 0)
    blush = 0
    if (uniforms) {
      uniforms.uMap.value = normalTex
      uniforms.uBlush.value = 0
    }
  }

  function onVisibilityChange() {
    if (document.hidden) {
      onPointerCancel()
      running = false
      if (rafId) cancelAnimationFrame(rafId)
      rafId = 0
    }
  }

  function onBlur() {
    onPointerCancel()
  }

  // ============ 初始化 ============
  async function init() {
    const el = container.value
    if (!el) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const nav = navigator as unknown as { deviceMemory?: number }
    const lowMemory = nav.deviceMemory ? nav.deviceMemory < 4 : false
    if (reducedMotion || lowMemory) {
      failed.value = true // 降级为静态图
      return
    }

    try {
      const THREE = await import('three')
      const loader = new THREE.TextureLoader()

      // 纹理（透明 PNG 保 alpha）
      normalTex = await loader.loadAsync(opts.normal)
      normalTex.colorSpace = THREE.SRGBColorSpace
      surprisedTex = opts.surprised ? await loader.loadAsync(opts.surprised) : null
      if (surprisedTex) surprisedTex.colorSpace = THREE.SRGBColorSpace
      painTex = opts.pain ? await loader.loadAsync(opts.pain) : null
      if (painTex) painTex.colorSpace = THREE.SRGBColorSpace

      // 皮肤遮罩（可选）
      let skinMaskTex: THREE.Texture | null = null
      if (opts.skinMask) {
        skinMaskTex = await loader.loadAsync(opts.skinMask)
        skinMaskTex.colorSpace = THREE.NoColorSpace
      }

      const aspect = el.clientWidth / el.clientHeight

      uniforms = {
        uMap: { value: normalTex },
        uSkinMask: { value: skinMaskTex ?? normalTex },
        uHasSkinMask: { value: skinMaskTex ? 1 : 0 },
        uOffset: { value: new THREE.Vector2(0, 0) },
        uDragUv: { value: new THREE.Vector2(0.5, 0.5) },
        uRadius: { value: RADIUS },
        uStrength: { value: 0 },
        uBlush: { value: 0 },
        uBulge: { value: BULGE },
      }

      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
      renderer.setSize(el.clientWidth, el.clientHeight)
      renderer.setClearColor(0x000000, 0)
      el.appendChild(renderer.domElement)

      scene = new THREE.Scene()
      // 正交相机：平面占满容器（y 范围 0.5 ~ -0.5，x 按宽高比）
      camera = new THREE.OrthographicCamera(
        -aspect / 2,
        aspect / 2,
        0.5,
        -0.5,
        0.1,
        10,
      )
      camera.position.z = 1

      const geometry = new THREE.PlaneGeometry(aspect, 1, 48, 48)
      const material = new THREE.ShaderMaterial({
        vertexShader: avatarVertexShader,
        fragmentShader: avatarFragmentShader,
        uniforms,
        transparent: true,
      })
      mesh = new THREE.Mesh(geometry, material)
      scene.add(mesh)

      // 容器尺寸变化 → 更新画布
      resizeObs = new ResizeObserver(() => {
        if (!renderer || !camera || !mesh) return
        const w = el.clientWidth
        const h = el.clientHeight
        if (w === 0 || h === 0) return
        renderer.setSize(w, h)
        const a = w / h
        camera.left = -a / 2
        camera.right = a / 2
        camera.updateProjectionMatrix()
        mesh.geometry.dispose()
        mesh.geometry = new THREE.PlaneGeometry(a, 1, 48, 48)
      })
      resizeObs.observe(el)

      // 视口管理：离开视口暂停渲染
      viewObs = new IntersectionObserver((entries) => {
        inView = entries[0]?.isIntersecting ?? true
        if (inView) {
          wake()
        } else {
          running = false
          if (rafId) cancelAnimationFrame(rafId)
          rafId = 0
        }
      })
      viewObs.observe(el)

      // 事件
      el.addEventListener('pointerdown', onPointerDown)
      el.addEventListener('pointermove', onPointerMove)
      el.addEventListener('pointerup', onPointerUp)
      el.addEventListener('pointercancel', onPointerCancel)
      window.addEventListener('blur', onBlur)
      document.addEventListener('visibilitychange', onVisibilityChange)

      renderer.render(scene, camera)
    } catch (err) {
      console.warn('[avatar] WebGL 初始化失败，回退静态图', err)
      failed.value = true
    }
  }

  onMounted(init)

  onBeforeUnmount(() => {
    running = false
    if (rafId) cancelAnimationFrame(rafId)
    resizeObs?.disconnect()
    viewObs?.disconnect()
    const el = container.value
    if (el) {
      el.removeEventListener('pointerdown', onPointerDown)
      el.removeEventListener('pointermove', onPointerMove)
      el.removeEventListener('pointerup', onPointerUp)
      el.removeEventListener('pointercancel', onPointerCancel)
    }
    window.removeEventListener('blur', onBlur)
    document.removeEventListener('visibilitychange', onVisibilityChange)
    cleanupFns.forEach((fn) => fn())
    if (mesh) {
      mesh.geometry.dispose()
      ;(mesh.material as THREE.ShaderMaterial).dispose()
    }
    normalTex?.dispose()
    surprisedTex?.dispose()
    painTex?.dispose()
    renderer?.dispose()
    renderer?.domElement.remove()
  })

  return { failed, spring, phase }
}
