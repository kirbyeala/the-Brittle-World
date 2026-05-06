<script setup>
import { useRouter } from "vue-router";

const props = defineProps({ post: Object });
const router = useRouter();

const goToPost = () => router.push(`/post/${props.post._id}`);

const getInitial = (name) => (name || "?")[0].toUpperCase();

const truncate = (text, max = 120) =>
  text && text.length > max ? text.slice(0, max).trimEnd() + "…" : text;
</script>

<template>
  <article class="post-card page-fade-in" @click="goToPost">
    <h3 class="post-card-title">{{ post.title }}</h3>
    <p class="post-card-excerpt">{{ truncate(post.content) }}</p>
    <div class="post-card-meta">
      <span class="post-card-author">
        <span class="avatar-sm">{{ getInitial(post.author?.name) }}</span>
        {{ post.author?.name || "Unknown" }}
      </span>
    </div>
  </article>
</template>
