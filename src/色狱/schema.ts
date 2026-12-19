export const Schema = z.object({
  主角: z.object({
    身份: z.enum(['战士', '普通灵魂']),
    身份属性: z.object({
      姓名: z.string(),
      外貌: z.string(),
      技能: z.string(),
    }),
    性癖: z.record(z.string().describe('性癖'), z.string()),
    负面状态: z.record(z.string().describe('状态'), z.string()),
  }),
  世界: z.object({
    当前层级: z.enum([
      '色狱外围',
      '肉壁通道',
      '底层大厅',
      '乳汁回廊',
      '束缚画廊',
      '足艺之间',
      '口欲之间',
      '骑乘之间',
      '放荡诱惑之厅',
      '镜华宫',
      '梦淫回廊',
      '魅魔空域',
      '顶层行宫',
      '淫狱',
      '凡间',
    ]),
  }),
});

export type Schema = z.output<typeof Schema>;
