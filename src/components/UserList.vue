<script setup lang="ts">
import {useFetch} from '../composables/useFetch';
import User from "./User.vue";
import {type User as UserType} from '../types/user';
import {computed, reactive} from "vue";
import LikeCounter from "./LikeCounter.vue";

const {data, loading, error} = useFetch<UserType[]>('https://jsonplaceholder.typicode.com/users');

const users = data;

const likes = reactive<Record<number, boolean>>({});

function handleToggleLike(payload: { id: number; like: boolean }) {
  likes[payload.id] = payload.like;
}

const likeCount = computed(() =>
    Object.values(likes).filter(Boolean).length
);

</script>

<template>
  <div>
    <h1>Top Users</h1>
    <div v-if="loading">Loading...</div>
    <div v-else-if="error">Error</div>
    <template v-else>
      <LikeCounter :count="likeCount"/>
      <div class="user-list">
        <User
            v-for="u in users"
            :key="u.id"
            :user="u"
            @toggle-like="handleToggleLike"
        />
      </div>
    </template>
  </div>
</template>