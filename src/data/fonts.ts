/**
 * 简历正文字体库（单一数据源）。
 *
 * 设计约定：
 * - value：统一跨平台的 CSS 字体栈，Windows 字体名在前，macOS/Linux 以同风格系统字体兜底，
 *   保证同一选项在各端渲染出一致的字形风格；
 * - word：导出 Word 时写入文档的字体名（以 Windows/Office 内置字体为准），
 *   避免 Mac 专属字体名（如 Kaiti SC / PingFang SC）导致 Word 端回退为默认字体。
 */
export interface FontOption {
  label: string
  /** CSS font-family 字体栈 */
  value: string
  /** 导出 Word 使用的字体名 */
  word: string
}

const YAHEI = "'Microsoft YaHei', 'PingFang SC', 'Hiragino Sans GB', sans-serif"
const SONG = "'SimSun', 'Songti SC', 'STSong', 'NSimSun', serif"
const HEI = "'SimHei', 'Heiti SC', 'Hiragino Sans GB', 'STHeiti', sans-serif"
const KAI = "'KaiTi', 'Kaiti SC', 'STKaiti', serif"
const SOURCE_HAN =
  "'Source Han Sans SC', 'Noto Sans SC', 'Noto Sans CJK SC', 'PingFang SC', 'Microsoft YaHei', sans-serif"
const DEFAULT =
  "-apple-system, 'Helvetica Neue', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif"

/** 供模板定义引用的常用字体栈 */
export const FONT_YAHEI = YAHEI
export const FONT_SONG = SONG
export const FONT_HEI = HEI

/** 字体选择器的候选字体（与模板默认字体同源） */
export const FONT_FAMILIES: FontOption[] = [
  { label: '微软雅黑', value: YAHEI, word: 'Microsoft YaHei' },
  { label: '宋体', value: SONG, word: 'SimSun' },
  { label: '黑体', value: HEI, word: 'SimHei' },
  { label: '楷体', value: KAI, word: 'KaiTi' },
  { label: '思源黑体', value: SOURCE_HAN, word: 'Source Han Sans SC' },
  { label: '默认字体', value: DEFAULT, word: 'Microsoft YaHei' },
]

/** CSS 泛型字体族（不是具体字体，映射/匹配时应跳过） */
const GENERIC_FAMILIES = new Set([
  'serif',
  'sans-serif',
  'monospace',
  'system-ui',
  'ui-sans-serif',
  'ui-serif',
  'ui-monospace',
])

/** macOS 常见字体名 → Windows/Office 等价字体名 */
const WORD_FONT_ALIASES: Record<string, string> = {
  BlinkMacSystemFont: 'Microsoft YaHei',
  'PingFang SC': 'Microsoft YaHei',
  'Hiragino Sans GB': 'Microsoft YaHei',
  'Heiti SC': 'SimHei',
  STHeiti: 'SimHei',
  'Songti SC': 'SimSun',
  STSong: 'SimSun',
  NSimSun: 'SimSun',
  'Kaiti SC': 'KaiTi',
  STKaiti: 'KaiTi',
}

/** 取字体栈中第一个具体字体名（跳过 -apple-system 与泛型族） */
export function firstFontName(fontFamily: string): string {
  const names = fontFamily
    .split(',')
    .map((s) => s.trim().replace(/^['"]|['"]$/g, ''))
    .filter((n) => n && !n.startsWith('-apple-') && !GENERIC_FAMILIES.has(n))
  return names[0] ?? ''
}

/**
 * 将历史/外部字体栈归一化为字体库中的标准栈。
 * 按首个具体字体名匹配（如 'SimHei' → 黑体），未收录的栈原样返回。
 */
export function normalizeFontFamily(fontFamily?: string): string {
  if (!fontFamily) return FONT_FAMILIES[0].value
  if (FONT_FAMILIES.some((f) => f.value === fontFamily)) return fontFamily
  const first = firstFontName(fontFamily)
  const hit = FONT_FAMILIES.find((f) => firstFontName(f.value) === first)
  return hit ? hit.value : fontFamily
}

/** 选取导出 Word 时可用的字体名（Mac 别名映射为 Windows 等价字体） */
export function wordFontOf(fontFamily?: string): string {
  if (!fontFamily) return FONT_FAMILIES[0].word
  const hit = FONT_FAMILIES.find((f) => f.value === fontFamily)
  if (hit) return hit.word
  for (const raw of fontFamily.split(',')) {
    const name = raw.trim().replace(/^['"]|['"]$/g, '')
    if (!name || name.startsWith('-apple-') || GENERIC_FAMILIES.has(name)) continue
    return WORD_FONT_ALIASES[name] ?? name
  }
  return FONT_FAMILIES[0].word
}
