/**
 * 弹簧物理模拟（Q 弹头像的核心）
 * 半隐式欧拉积分：acc = -k*(x - target) - c*v
 * 欠阻尼（c 较小）时自然产生 overshoot 回弹 = Q 弹感
 */

export interface SpringState {
  /** 当前位置 */
  x: number
  /** 当前速度 */
  v: number
}

export interface SpringOptions {
  /** 刚度：越大回弹越快越硬（软糖 80 / 果冻 180 / 橡胶 400） */
  stiffness?: number
  /** 阻尼：越小越"Q"（摆动越多）；0.6~1.2 是临界/欠阻尼区 */
  damping?: number
  /** 质量 */
  mass?: number
}

const DEFAULTS = { stiffness: 180, damping: 9, mass: 1 }

export class Spring {
  state: SpringState
  target: number
  private k: number
  private c: number
  private m: number

  constructor(initial = 0, opts: SpringOptions = {}) {
    this.state = { x: initial, v: 0 }
    this.target = initial
    this.k = opts.stiffness ?? DEFAULTS.stiffness
    this.c = opts.damping ?? DEFAULTS.damping
    this.m = opts.mass ?? DEFAULTS.mass
  }

  /** 半隐式欧拉步进（dt 秒） */
  step(dt: number): number {
    const { x, v } = this.state
    const acc = (-this.k * (x - this.target) - this.c * v) / this.m
    // 积分步长上限，防止大 dt 爆掉
    const h = Math.min(dt, 1 / 30)
    const v2 = v + acc * h
    const x2 = x + v2 * h
    this.state.x = x2
    this.state.v = v2
    return x2
  }

  /** 是否基本静止（用于暂停渲染循环省电） */
  get settled(): boolean {
    return Math.abs(this.state.x - this.target) < 0.01 && Math.abs(this.state.v) < 0.02
  }

  /** 立即打断（拖拽中再次抓取时调用） */
  snapTo(value: number) {
    this.state.x = value
    this.state.v = 0
    this.target = value
  }

  setTarget(value: number) {
    this.target = value
  }
}

/**
 * 二维弹簧（x/y 两个独立弹簧打包）
 */
export class Spring2D {
  sx: Spring
  sy: Spring

  constructor(initialX = 0, initialY = 0, opts: SpringOptions = {}) {
    this.sx = new Spring(initialX, opts)
    this.sy = new Spring(initialY, opts)
  }

  step(dt: number): { x: number; y: number } {
    return { x: this.sx.step(dt), y: this.sy.step(dt) }
  }

  get settled(): boolean {
    return this.sx.settled && this.sy.settled
  }

  snapTo(x: number, y: number) {
    this.sx.snapTo(x)
    this.sy.snapTo(y)
  }

  setTarget(x: number, y: number) {
    this.sx.setTarget(x)
    this.sy.setTarget(y)
  }
}
