import type { LayoutSettings } from '@/types/resume'
import { FONT_HEI, FONT_SONG, FONT_YAHEI } from '@/data/fonts'

export const FONTS = { YAHEI: FONT_YAHEI, SONG: FONT_SONG, HEI: FONT_HEI }

/** 构造模板排版参数 */
export function makeLayout(patch: Partial<LayoutSettings> = {}): LayoutSettings {
  return {
    fontFamily: FONT_YAHEI,
    fontSize: 14,
    lineHeight: 1.5,
    moduleSpacing: 10,
    itemSpacing: 6,
    pageMargin: 10,
    themeColor: '#000000',
    titleBold: true,
    ...patch,
  }
}
