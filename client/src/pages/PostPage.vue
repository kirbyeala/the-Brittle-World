<script setup>
import { useRoute, useRouter } from "vue-router";
import { ref, onMounted, computed } from "vue";
import API from "../services/api";
import { notifyError, notifySuccess } from "../services/notyf";
import CommentBox from "../components/CommentBox.vue";
import { useAuthStore } from "../store/auth";

const route = useRoute();
const router = useRouter();
const auth = useAuthStore();
const postId = route.params.id;
const post = ref(null);
const loading = ref(true);

const isOwner = computed(() => {
  if (!auth.user || !post.value?.author) return false;
  return post.value.author._id?.toString() === auth.user.id?.toString();
});

const isAdmin = computed(() => auth.user?.role === "admin");
const canEdit = computed(() => isOwner.value);
const canDelete = computed(() => isOwner.value || isAdmin.value);

const fetchPost = async () => {
  try {
    const res = await API.get(`/posts/${postId}`);
    post.value = res.data.data;
  } catch {
    notifyError("Failed to load post");
  } finally {
    loading.value = false;
  }
};

const deletePost = async () => {
  if (!confirm("Delete this post?")) return;
  try {
    await API.delete(`/posts/${postId}`);
    notifySuccess("Post deleted");
    router.push("/");
  } catch (err) {
    notifyError(err.response?.data?.message || "Delete failed");
  }
};

const goBack = () => {
  window.history.length > 1 ? router.back() : router.push("/");
};

onMounted(fetchPost);
</script>

<template>
  <div class="container">
    <button class="back-btn" @click="goBack">← Back</button>

    <div v-if="loading" class="loading-state">Loading…</div>

    <template v-else-if="post">
      <article class="page-fade-in">
        <header class="article-header">
          <div style="margin-bottom:14px;">
            <span class="tag">Article</span>
          </div>
          <h1 class="article-title">{{ post.title }}</h1>
          <div class="article-meta">
            <span class="post-card-author">
              <span class="avatar-sm">{{ (post.author?.name || "?")[0].toUpperCase() }}</span>
              {{ post.author?.name || "Unknown" }}
            </span>
          </div>
        </header>

        <div class="article-body" style="margin-bottom: 32px;">
          <p>{{ post.content }}</p>
        </div>

        <div v-if="canEdit || canDelete" class="flex" style="padding-top:16px; border-top:1px solid var(--border);">
          <button v-if="canEdit" class="btn-outline" @click="router.push(`/edit/${postId}`)">
            ✏ Edit Post
          </button>
          <button v-if="canDelete" class="btn-danger" @click="deletePost">
            🗑 Delete
          </button>
        </div>
      </article>

      <CommentBox :postId="post._id" />
    </template>

    <div v-else class="empty-state">Post not found.</div>
  </div>
</template>
