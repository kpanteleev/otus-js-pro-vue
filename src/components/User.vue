<script setup lang="ts">
import {useToggle} from '../composables/useToggle';
import type {User} from '../types/user';

const props = defineProps<{
  user: User;
}>();

const emit = defineEmits<{
  (e: 'toggle-like', payload: { id: number; like: boolean }): void;
}>();

const {value: like, toggle} = useToggle(false);

function onToggle() {
  toggle();
  emit('toggle-like', {
    id: props.user.id,
    like: like.value,
  });
}
</script>

<template>
  <div class="user-list__item">
    <div class="user-list__item-name-area">ID{{ user.id }} - {{ user.name }}</div>
    <div class="user-list__item-name-button">
      <button @click="onToggle">
        {{ like ? '👎' : '👍' }}
      </button>
    </div>
  </div>
</template>

<style scoped></style>
