<script setup>
import { ref, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import API from "../services/api";
import { notifySuccess, notifyError } from "../services/notyf";

const route = useRoute();
const router = useRouter();
const postId = route.params.id;
const title = ref("");
const content = ref("");
const loading = ref(false);

const fetchPost = async () => {
  try {
    const res = await API.get(`/posts/${postId}`);
    title.value = res.data.data.title;
    content.value = res.data.data.content;
  } catch {
    notifyError("Failed to load post");
  }
};

const updatePost = async () => {
  loading.value = true;
  try {
    await API.put(`/posts/${postId}`, { title: title.value, content: content.value });
    notifySuccess("Post updated");
    router.push(`/post/${postId}`);
  } catch (err) {
    notifyError(err.response?.data?.message || "Update failed");
  } finally {
    loading.value = false;
  }
};

onMounted(fetchPost);
</script>

<template>
  <div class="container">
    <button class="back-btn" @click="router.push(`/post/${postId}`)">← Back to Post</button>

    <div class="page-header">
      <h2>Edit Post</h2>
      <p>Update your story</p>
    </div>

    <div class="editor-card page-fade-in">
      <div class="form-group">
        <label>Title</label>
        <input v-model="title" type="text" placeholder="Post title…" />
      </div>
      <div class="form-group">
        <label>Content</label>
        <textarea v-model="content" placeholder="Post content…" style="min-height:260px;" />
      </div>

      <div class="flex" style="justify-content:flex-end; margin-top:8px;">
        <button class="btn-outline" @click="router.push(`/post/${postId}`)">Cancel</button>
        <button @click="updatePost" :disabled="loading">
          {{ loading ? "Saving…" : "Save Changes" }}
        </button>
      </div>
    </div>
  </div>
</template>
