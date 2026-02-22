<script setup lang="ts">
defineProps<{
  count: number;
}>();
</script>

<template>
  <div class="likes-counter">👍 Лайков: {{ count }}</div>
</template>