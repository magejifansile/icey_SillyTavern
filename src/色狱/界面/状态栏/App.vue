<template>
  <div class="lust-status" :class="{ 'is-warrior': store.data.主角.身份 === '战士' }">
    <div class="bar" @click="expanded = !expanded">
      <span class="identity">
        <i :class="store.data.主角.身份 === '战士' ? 'fa fa-shield' : 'fa fa-ghost'"></i>
        {{ store.data.主角.身份 }}
      </span>
      <span class="loc">
        <i class="fa fa-map-marker"></i>
        {{ store.data.世界.当前层级 }}
      </span>
      <span class="counts">
        <span v-if="负面状态数" class="badge badge-danger">
          <i class="fa fa-exclamation-triangle"></i> {{ 负面状态数 }}
        </span>
        <span v-if="性癖数" class="badge">
          <i class="fa fa-heart"></i> {{ 性癖数 }}
        </span>
      </span>
      <span class="toggle"><i :class="expanded ? 'fa fa-chevron-up' : 'fa fa-chevron-down'"></i></span>
    </div>

    <div v-if="expanded" class="detail">
      <section class="block">
        <h4><i class="fa fa-id-card"></i> 身份属性</h4>
        <div class="attr">
          <span class="label">姓名</span><span class="value">{{ store.data.主角.身份属性.姓名 }}</span>
        </div>
        <div class="attr desc-block">
          <span class="label">描述</span><span class="value">{{ store.data.主角.身份属性.描述 }}</span>
        </div>
      </section>

      <section class="block">
        <h4><i class="fa fa-heart"></i> 性癖</h4>
        <div v-if="_.isEmpty(store.data.主角.性癖)" class="empty">尚未觉醒</div>
        <div v-for="(desc, name) in store.data.主角.性癖" :key="name" class="kv">
          <span class="key">{{ name }}</span>
          <span class="desc">{{ desc }}</span>
        </div>
      </section>

      <section class="block">
        <h4><i class="fa fa-exclamation-triangle"></i> 负面状态</h4>
        <div v-if="_.isEmpty(store.data.主角.负面状态)" class="empty">无</div>
        <div v-for="(desc, name) in store.data.主角.负面状态" :key="name" class="kv">
          <span class="key">{{ name }}</span>
          <span class="desc">{{ desc }}</span>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import _ from 'lodash';
import { useDataStore } from '../store';

const store = useDataStore();
const expanded = ref(false);

const 负面状态数 = computed(() => _.size(store.data.主角.负面状态));
const 性癖数 = computed(() => _.size(store.data.主角.性癖));
</script>

<style lang="scss" scoped>
.lust-status {
  width: 100%;
  max-width: 720px;
  margin: 0 auto;
  background-color: var(--c-background);
  border: 1px solid var(--c-border);
  border-radius: 8px;
  font-family: var(--font-body);
  color: var(--c-text);
  font-size: 13px;
  line-height: 1.4;
  overflow: hidden;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.4);
}

.bar {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 12px;
  cursor: pointer;
  background-color: var(--c-surface);
  user-select: none;
}

.is-warrior .bar {
  border-left: 3px solid var(--c-accent-gold);
}

.lust-status:not(.is-warrior) .bar {
  border-left: 3px solid var(--c-accent-blood);
}

.identity {
  font-weight: bold;
  color: var(--c-primary-soft);
  white-space: nowrap;
}

.loc {
  color: var(--c-text);
  flex: 1;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.counts {
  display: flex;
  gap: 6px;
}

.badge {
  background-color: var(--c-primary);
  color: #fff;
  padding: 2px 8px;
  border-radius: 10px;
  font-size: 11px;
}

.badge-danger {
  background-color: var(--c-accent-blood);
}

.toggle {
  color: var(--c-text-muted);
}

.detail {
  padding: 10px 12px;
  border-top: 1px solid var(--c-border);
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.block h4 {
  color: var(--c-primary-soft);
  font-size: 12px;
  margin-bottom: 6px;
  letter-spacing: 0.5px;
}

.attr {
  display: flex;
  gap: 8px;
  padding: 3px 0;
}

.attr .label {
  color: var(--c-text-muted);
  width: 40px;
  flex-shrink: 0;
}

.attr .value {
  color: var(--c-text);
}

.desc-block {
  align-items: flex-start;
}

.desc-block .value {
  word-break: break-word;
  white-space: pre-wrap;
  line-height: 1.5;
}

.kv {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 4px 8px;
  background-color: var(--c-surface-raised);
  border-radius: 4px;
  margin-bottom: 4px;
}

.kv .key {
  color: var(--c-accent-gold);
  font-weight: bold;
}

.kv .desc {
  color: var(--c-text);
}

.empty {
  color: var(--c-text-muted);
  font-size: 12px;
}
</style>
