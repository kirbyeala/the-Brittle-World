<script setup>
import { ref } from "vue";
import { useAuthStore } from "../store/auth";
import { useRouter } from "vue-router";
import { notifySuccess, notifyError } from "../services/notyf";

const auth = useAuthStore();
const router = useRouter();

const email = ref("");
const password = ref("");
const loading = ref(false);

const handleLogin = async () => {
  loading.value = true;
  try {
    await auth.login({ email: email.value, password: password.value });
    notifySuccess("Welcome back!");
    router.push("/");
  } catch (err) {
    notifyError(err.response?.data?.message || "Login failed");
  } finally {
    loading.value = false;
  }
};
</script>

<template>
  <div class="auth-wrapper">
    <div class="auth-card page-fade-in">
      <h2>Welcome back</h2>
      <p class="auth-subtitle">Sign in to continue to The Brittle World</p>

      <div class="form-group">
        <label>Email</label>
        <input v-model="email" type="email" placeholder="you@example.com" @keyup.enter="handleLogin" />
      </div>
      <div class="form-group">
        <label>Password</label>
        <input v-model="password" type="password" placeholder="••••••••" @keyup.enter="handleLogin" />
      </div>

      <button @click="handleLogin" :disabled="loading" style="width:100%; margin-top:8px; padding:13px;">
        {{ loading ? "Signing in…" : "Sign In" }}
      </button>

      <p class="auth-footer">
        No account? <router-link to="/register">Register here</router-link>
      </p>
    </div>
  </div>
</template>
