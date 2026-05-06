<script setup>
import { ref, onMounted } from "vue";
import API from "../services/api";
import PostCard from "../components/PostCard.vue";
import { notifyError } from "../services/notyf";
import { useAuthStore } from "../store/auth";
import { useRouter } from "vue-router";

const posts = ref([]);
const loading = ref(true);
const auth = useAuthStore();
const router = useRouter();

const fetchPosts = async () => {
  try {
    const res = await API.get("/posts");
    posts.value = res.data.data;
  } catch {
    notifyError("Failed to load posts");
  } finally {
    loading.value = false;
  }
};

onMounted(fetchPosts);
</script>

<template>
  <div class="container">
    <header class="page-header flex-between" style="align-items:flex-end;">
      <div>
        <h2>Latest Blogs</h2>
        <p>{{ posts.length }} post{{ posts.length !== 1 ? "s" : "" }} published</p>
      </div>
      <button v-if="auth.token" @click="router.push('/create')">
        + Write Post
      </button>
    </header>

    <div v-if="loading" class="loading-state">
      <p>Loading stories…</p>
    </div>

    <div v-else-if="posts.length" class="posts-grid">
      <PostCard v-for="post in posts" :key="post._id" :post="post" />
    </div>

    <div v-else class="empty-state">
      <p>No posts yet. Be the first to write something.</p>
    </div>
  </div>
</template>
