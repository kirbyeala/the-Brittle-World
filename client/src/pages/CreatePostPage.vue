<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import API from "../services/api";
import { notifySuccess, notifyError } from "../services/notyf";

const router = useRouter();
const title = ref("");
const content = ref("");
const loading = ref(false);

const createPost = async () => {
  if (!title.value.trim() || !content.value.trim()) {
    notifyError("Title and content are required");
    return;
  }
  loading.value = true;
  try {
    await API.post("/posts", { title: title.value, content: content.value });
    notifySuccess("Post published!");
    router.push("/");
  } catch (err) {
    notifyError(err.response?.data?.message || "Failed to create post");
  } finally {
    loading.value = false;
  }
};
</script>

<template>
  <div class="container">
    <button class="back-btn" @click="router.push('/')">← Back</button>

    <div class="page-header">
      <h2>Write a Post</h2>
      <p>Share your thoughts with the world</p>
    </div>

    <div class="editor-card page-fade-in">
      <div class="form-group">
        <label>Title</label>
        <input v-model="title" type="text" placeholder="Give your story a title…" />
      </div>
      <div class="form-group">
        <label>Content</label>
        <textarea v-model="content" placeholder="Write your story here…" style="min-height:260px;" />
      </div>

      <div class="flex" style="justify-content:flex-end; margin-top:8px;">
        <button class="btn-outline" @click="router.push('/')">Cancel</button>
        <button @click="createPost" :disabled="loading">
          {{ loading ? "Publishing…" : "Publish Post" }}
        </button>
      </div>
    </div>
  </div>
</template>
