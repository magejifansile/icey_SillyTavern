export const Schema = z.object({
  世界: z.object({
    叙事模式: z.enum(['主角视角', '群像小说']).prefault('主角视角'),
    开场剧情: z.string().prefault(''),
    群像视角: z.string().prefault(''),
    沦陷等级: z.coerce.number().prefault(0).transform((value) => _.clamp(value, 0, 4)),
    当前区域: z.string().prefault(''),
    当前场景: z.string().prefault(''),
    当前时段: z.string().prefault(''),
  }).prefault({}),
  主角: z.object({
    姓名: z.string().prefault(''),
    性别: z.string().prefault(''),
    外貌: z.string().prefault(''),
    性癖: z.string().prefault(''),
    身份: z.enum(['感染者', '猎物', '幸存者', '旁观者']).or(z.literal('待初始化')).prefault('待初始化'),
    SP: z.coerce.number().prefault(0).transform((value) => _.clamp(value, 0, 100)),
    阶段: z.coerce.number().prefault(0).transform((value) => _.clamp(value, 0, 4)),
  }).prefault({}),
  出场角色: z.record(
    z.string().describe('角色名'),
    z.object({
      类型: z.enum(['圣像', '感染者', '幸存者', '男性']),
      变种: z.enum(['普通', '踏祷', '衔尾', '圣座']),
      SP: z.coerce.number().transform((value) => _.clamp(value, 0, 100)),
      状态: z.string(),
    }),
  ).prefault({}),
}).prefault({});

export type Schema = z.output<typeof Schema>;
