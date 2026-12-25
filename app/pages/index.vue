<script setup lang="ts">
import type { WindowMenu } from '#shared/types/menu'

const { data, status, error, refresh } = await useFetch<WindowMenu[]>('/api/menu')
const selected = ref<number | null>(null)

const menus = computed(() =>
  (data.value ?? []).filter(menu => selected.value === null || menu.id === selected.value),
)
</script>

<template>
  <div>
    <section class="hero">
      <div>
        <span class="sample">示例菜单</span>
        <h1>午餐吃什么？</h1>
        <p>按窗口查看套餐，取餐时在窗口结算。</p>
      </div>
      <img src="/lunch.svg" alt="" width="360" height="192">
    </section>

    <section aria-label="套餐菜单" aria-live="polite">
      <p v-if="status === 'pending'" class="notice">正在读取菜单…</p>
      <div v-else-if="error" class="notice">
        菜单暂时无法加载
        <button type="button" @click="refresh()">重试</button>
      </div>
      <p v-else-if="!data?.length" class="notice">暂无可查看的套餐。</p>
      <template v-else>
        <div class="filters" role="group" aria-label="按窗口筛选">
          <button type="button" :aria-pressed="selected === null" @click="selected = null">
            全部窗口
          </button>
          <button
            v-for="menu in data"
            :key="menu.id"
            type="button"
            :aria-pressed="selected === menu.id"
            @click="selected = menu.id"
          >
            {{ menu.name }}
          </button>
        </div>
        <div class="menus">
          <MenuPanel v-for="menu in menus" :key="menu.id" :menu="menu" />
        </div>
      </template>
    </section>
  </div>
</template>
