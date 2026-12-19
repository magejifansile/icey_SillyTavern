<template>
  <div class="opening-form">
    <div class="form-header">
      <div class="form-title">自定义开场</div>
      <div class="form-subtitle">填写设定，开启这场圣化</div>
    </div>

    <div class="field-group">
      <div class="field-label">叙事模式</div>
      <div class="segmented">
        <button
          v-for="m in 模式选项"
          :key="m"
          type="button"
          class="seg-btn"
          :class="{ active: form.模式 === m }"
          @click="form.模式 = m"
        >
          {{ m }}
        </button>
      </div>
    </div>

    <div class="field-group">
      <div class="field-label">开场剧情</div>
      <select v-model="form.剧情选择" class="input">
        <option v-for="o in 剧情选项" :key="o" :value="o">{{ o }}</option>
        <option value="__custom">自定义</option>
      </select>
      <input
        v-if="form.剧情选择 === '__custom'"
        v-model="form.自定义剧情"
        class="input"
        placeholder="填写任意开场剧情"
      />
    </div>

    <div class="field-group">
      <div class="field-label">开场地点</div>
      <select v-model="form.地点选择" class="input">
        <option v-for="o in 地点选项" :key="o" :value="o">{{ o }}</option>
        <option value="__custom">自定义</option>
      </select>
      <input
        v-if="form.地点选择 === '__custom'"
        v-model="form.自定义地点"
        class="input"
        placeholder="填写任意地点"
      />
    </div>

    <div class="field-group">
      <div class="field-label">区域沦陷程度</div>
      <div class="segmented wrap">
        <button
          v-for="lv in 沦陷选项"
          :key="lv.value"
          type="button"
          class="seg-btn"
          :class="{ active: form.沦陷 === lv.value }"
          @click="form.沦陷 = lv.value"
        >
          {{ lv.value }} {{ lv.label }}
        </button>
      </div>
    </div>

    <div class="field-group">
      <div class="field-label">主角信息</div>
      <input v-model="form.姓名" class="input" placeholder="姓名" />
      <div class="segmented">
        <button
          v-for="g in 性别选项"
          :key="g"
          type="button"
          class="seg-btn"
          :class="{ active: form.性别 === g }"
          @click="form.性别 = g"
        >
          {{ g }}
        </button>
      </div>
      <div class="segmented">
        <button
          v-for="s in 感染状态选项"
          :key="s"
          type="button"
          class="seg-btn"
          :class="{ active: form.感染状态 === s }"
          @click="form.感染状态 = s"
        >
          {{ s }}
        </button>
      </div>
      <input v-model="form.外貌" class="input" placeholder="外貌" />
      <input v-model="form.性癖" class="input" placeholder="性癖" />
    </div>

    <div v-if="form.模式 === '群像小说'" class="field-group">
      <div class="field-label">群像视角</div>
      <input v-model="form.群像视角" class="input" placeholder="填写想观察的视角，如：感染者、幸存者、圣像" />
    </div>

    <button type="button" class="submit-btn" :disabled="submitted" @click="onSubmit">
      {{ submitted ? '已开始' : '开始' }}
    </button>
  </div>
</template>

<script setup lang="ts">
import { useDataStore } from '../store';

const store = useDataStore();

const 模式选项 = ['主角视角', '群像小说'];
const 剧情选项 = ['归家途中', '初次沾染', '猎捕之夜', '围城求生', '异变调查'];
const 地点选项 = ['旧城区巷口', '废弃地铁站', '高层公寓楼道', '商业街', '地下停车场', '医院走廊'];
const 沦陷选项 = [
  { value: 0, label: '传言' },
  { value: 1, label: '局部异象' },
  { value: 2, label: '街区失守' },
  { value: 3, label: '全城圣化' },
  { value: 4, label: '圣域扩张' },
];
const 性别选项 = ['男', '女', '其他'];
const 感染状态选项 = ['感染', '健康'];

const form = reactive({
  模式: '主角视角',
  剧情选择: '归家途中',
  自定义剧情: '',
  地点选择: '旧城区巷口',
  自定义地点: '',
  沦陷: 1,
  姓名: '',
  性别: '女',
  感染状态: '健康',
  外貌: '',
  性癖: '',
  群像视角: '',
});

const submitted = ref(false);

function 剧情() {
  return form.剧情选择 === '__custom' ? form.自定义剧情 : form.剧情选择;
}

function 地点() {
  return form.地点选择 === '__custom' ? form.自定义地点 : form.地点选择;
}

function onSubmit() {
  if (submitted.value) return;

  store.data.世界.叙事模式 = form.模式;
  store.data.世界.开场剧情 = 剧情();
  store.data.世界.当前场景 = 地点();
  store.data.世界.沦陷等级 = form.沦陷;
  store.data.主角.姓名 = form.姓名;
  store.data.主角.性别 = form.性别;
  store.data.主角.外貌 = form.外貌;
  store.data.主角.性癖 = form.性癖;
  store.data.世界.群像视角 = form.模式 === '群像小说' ? form.群像视角 : '';
  store.data.主角.身份 = form.感染状态;
  store.data.主角.SP = form.感染状态 === '感染' ? 1 : 0;
  store.data.主角.阶段 = 0;

  const 等级名 = 沦陷选项.find(l => l.value === form.沦陷)?.label ?? '';
  const 视角行 = form.模式 === '群像小说' ? `\n群像视角：${form.群像视角}` : '';

  const desc = `[自定义开场设定]\n模式：${form.模式}\n开场剧情：${剧情()}\n开场地点：${地点()}\n区域沦陷程度：${form.沦陷}（${等级名}）\n主角：${form.姓名 || '未命名'}，${form.性别}，感染状态：${form.感染状态}，外貌：${form.外貌 || '未填写'}，性癖：${form.性癖 || '未填写'}${视角行}\n请据此展开开场。`;

  submitted.value = true;

  createChatMessages([{ role: 'user', name: form.姓名 || '你', message: desc }]).then(() => {
    triggerSlash('/trigger');
  });
}
</script>

<style scoped>
.opening-form {
  max-width: 520px;
  margin: 0 auto;
  padding: 18px;
  background: var(--c-surface);
  border: 1px solid var(--c-border);
  border-radius: 12px;
  color: var(--c-text);
  font-family: var(--font-body);
  font-size: 14px;
  line-height: 1.5;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.form-header {
  text-align: center;
}

.form-title {
  font-size: 20px;
  font-weight: 700;
  color: var(--c-primary);
  letter-spacing: 2px;
}

.form-subtitle {
  font-size: 12px;
  color: var(--c-text-muted);
  margin-top: 2px;
}

.field-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.field-label {
  font-size: 13px;
  color: var(--c-text-muted);
  font-weight: 600;
}

.input {
  width: 100%;
  padding: 8px 10px;
  background: var(--c-surface-2);
  border: 1px solid var(--c-border);
  border-radius: 8px;
  color: var(--c-text);
  font-family: inherit;
  font-size: 14px;
  outline: none;
}

.input:focus {
  border-color: var(--c-primary);
}

.input::placeholder {
  color: var(--c-text-muted);
}

.segmented {
  display: flex;
  gap: 6px;
}

.segmented.wrap {
  flex-wrap: wrap;
}

.seg-btn {
  flex: 1;
  padding: 7px 8px;
  background: var(--c-surface-2);
  border: 1px solid var(--c-border);
  border-radius: 8px;
  color: var(--c-text-muted);
  font-family: inherit;
  font-size: 13px;
  cursor: pointer;
  transition: all 0.15s ease;
  white-space: nowrap;
}

.seg-btn:hover {
  border-color: var(--c-primary);
  color: var(--c-text);
}

.seg-btn.active {
  background: var(--c-primary);
  border-color: var(--c-primary);
  color: #fff;
  font-weight: 600;
}

.submit-btn {
  width: 100%;
  padding: 11px;
  background: var(--c-accent);
  border: none;
  border-radius: 8px;
  color: #fff;
  font-family: inherit;
  font-size: 15px;
  font-weight: 700;
  letter-spacing: 4px;
  cursor: pointer;
  transition: opacity 0.15s ease;
}

.submit-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>
