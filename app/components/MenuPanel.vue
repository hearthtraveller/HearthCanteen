<script setup lang="ts">
import type { WindowMenu } from '#shared/types/menu'

defineProps<{ menu: WindowMenu }>()
</script>

<template>
  <article class="menu-panel">
    <header>
      <h2>{{ menu.name }}</h2>
      <span>{{ menu.meals.length }}款套餐</span>
    </header>
    <ul>
      <li v-for="meal in menu.meals" :key="meal.id">
        <div>
          <h3>{{ meal.name }}</h3>
          <p>{{ meal.description }}</p>
        </div>
        <strong>¥{{ (meal.priceCents / 100).toFixed(2) }}</strong>
      </li>
    </ul>
  </article>
</template>
