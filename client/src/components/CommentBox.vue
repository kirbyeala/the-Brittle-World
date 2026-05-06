<script setup>
import { ref, onMounted } from "vue";
import API from "../services/api";
import { notifyError, notifySuccess } from "../services/notyf";
import { useAuthStore } from "../store/auth";

const props = defineProps({ postId: String });

const auth = useAuthStore();
const comments = ref([]);
const text = ref("");
const posting = ref(false);

const fetchComments = async () => {
  try {
    const res = await API.get(`/comments/${props.postId}`);
    comments.value = res.data.data;
  } catch {
    notifyError("Failed to load comments");
  }
};

const addComment = async () => {
  if (!text.value.trim()) return;
  posting.value = true;
  try {
    await API.post("/comments", { text: text.value, post: props.postId });
    text.value = "";
    notifySuccess("Comment added");
    fetchComments();
  } catch (err) {
    notifyError(err.response?.data?.message || "Failed to comment");
  } finally {
    posting.value = false;
  }
};

const getInitial = (name) => (name || "?")[0].toUpperCase();

onMounted(fetchComments);
</script>

<template>
  <section class="comments-section">
    <h3>{{ comments.length }} Comment{{ comments.length !== 1 ? "s" : "" }}</h3>

    <!-- Comment form (only if logged in) -->
    <div v-if="auth.token" class="comment-form">
      <textarea v-model="text" placeholder="Share your thoughts…" />
      <button @click="addComment" :disabled="posting">
        {{ posting ? "Posting…" : "Post Comment" }}
      </button>
    </div>
    <p v-else class="empty-state" style="padding: 20px 0; font-style: normal; font-size:14px;">
      <router-link to="/login" style="color:var(--accent)">Login</router-link> to leave a comment.
    </p>

    <!-- Comments list -->
    <div v-if="comments.length">
      <div v-for="c in comments" :key="c._id" class="comment-item">
        <div class="comment-avatar">{{ getInitial(c.user?.name) }}</div>
        <div class="comment-body">
          <p>{{ c.text }}</p>
          <small>{{ c.user?.name || "Anonymous" }}</small>
        </div>
      </div>
    </div>
    <p v-else class="empty-state">No comments yet. Be the first!</p>
  </section>
</template>
