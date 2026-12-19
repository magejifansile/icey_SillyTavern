<template>
  <div class="opening-form">
    <h2 class="title">踏入色狱</h2>
    <p class="sub">选择你的身份，写下你的过去</p>

    <div class="field">
      <label>身份</label>
      <div class="identity-options">
        <label class="option" :class="{ active: form.身份 === '战士' }">
          <input type="radio" value="战士" v-model="form.身份" />
          <i class="fa fa-shield"></i>
          <span class="opt-title">战士</span>
          <span class="opt-desc">受祝福的凡人战士，在色狱侵蚀的凡间奋起</span>
        </label>
        <label class="option" :class="{ active: form.身份 === '普通灵魂' }">
          <input type="radio" value="普通灵魂" v-model="form.身份" />
          <i class="fa fa-ghost"></i>
          <span class="opt-title">普通灵魂</span>
          <span class="opt-desc">因罪堕入色狱的灵魂，从受刑开始</span>
        </label>
      </div>
    </div>

    <div class="field">
      <label>姓名</label>
      <input v-model="form.姓名" placeholder="你的名字" />
    </div>
    <div class="field">
      <label>外貌</label>
      <input v-model="form.外貌" placeholder="外貌特征" />
    </div>
    <div class="field">
      <label>技能</label>
      <input v-model="form.技能" placeholder="你擅长什么" />
    </div>

    <button class="submit" :disabled="!can_submit" @click="submit">
      <i class="fa fa-arrow-down"></i> 踏入地狱
    </button>
  </div>
</template>

<script setup lang="ts">
import { createChatMessages } from '@types/function/chat_message';
import { triggerSlash } from '@types/function/slash';
import { useDataStore } from '../store';

const store = useDataStore();

const form = reactive({
  身份: '战士' as '战士' | '普通灵魂',
  姓名: '',
  外貌: '',
  技能: '',
});

const can_submit = computed(() => form.姓名.trim() !== '');

function submit() {
  store.data.主角.身份 = form.身份;
  store.data.主角.身份属性.姓名 = form.姓名;
  store.data.主角.身份属性.外貌 = form.外貌 || '未定';
  store.data.主角.身份属性.技能 = form.技能 || '未定';
  store.data.世界.当前层级 = form.身份 === '战士' ? '凡间' : '色狱外围';

  const desc = `我选择了身份：${form.身份}。姓名：${form.姓名}。外貌：${form.外貌 || '未定'}。技能：${form.技能 || '未定'}。`;

  createChatMessages([{ role: 'user', name: form.姓名, message: desc }]).then(() => {
    triggerSlash('/trigger');
  });
}
</script>

<style lang="scss" scoped>
.opening-form {
  width: 100%;
  max-width: 560px;
  margin: 0 auto;
  background-color: var(--c-background);
  border: 1px solid var(--c-border);
  border-radius: 10px;
  padding: 20px;
  font-family: var(--font-body);
  color: var(--c-text);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
}

.title {
  color: var(--c-primary-soft);
  text-align: center;
  letter-spacing: 2px;
}

.sub {
  color: var(--c-text-muted);
  text-align: center;
  font-size: 12px;
  margin-bottom: 16px;
}

.field {
  margin-bottom: 14px;
}

.field label {
  display: block;
  color: var(--c-text-muted);
  font-size: 12px;
  margin-bottom: 6px;
}

.field input {
  width: 100%;
  padding: 8px 10px;
  background-color: var(--c-surface);
  border: 1px solid var(--c-border);
  border-radius: 6px;
  color: var(--c-text);
  font-family: var(--font-body);
  outline: none;
}

.field input:focus {
  border-color: var(--c-primary);
}

.identity-options {
  display: flex;
  gap: 10px;
}

.option {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 12px;
  background-color: var(--c-surface);
  border: 1px solid var(--c-border);
  border-radius: 8px;
  cursor: pointer;
  transition: border-color 0.2s;
}

.option.active {
  border-color: var(--c-primary);
  background-color: var(--c-surface-raised);
}

.option input {
  display: none;
}

.option i {
  color: var(--c-primary-soft);
  font-size: 18px;
}

.opt-title {
  font-weight: bold;
}

.opt-desc {
  font-size: 11px;
  color: var(--c-text-muted);
}

.submit {
  width: 100%;
  padding: 10px;
  background-color: var(--c-primary);
  color: #fff;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-family: var(--font-body);
  font-size: 14px;
  letter-spacing: 1px;
}

.submit:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.submit:not(:disabled):hover {
  background-color: var(--c-primary-soft);
}
</style>
