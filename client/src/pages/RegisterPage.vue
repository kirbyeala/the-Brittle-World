<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import API from "../services/api";
import { notifySuccess, notifyError } from "../services/notyf";

const router = useRouter();

const name = ref("");
const email = ref("");
const password = ref("");
const loading = ref(false);

const handleRegister = async () => {
  loading.value = true;
  try {
    await API.post("/auth/register", {
      name: name.value,
      email: email.value,
      password: password.value,
    });
    notifySuccess("Account created! Please log in.");
    router.push("/login");
  } catch (err) {
    notifyError(err.response?.data?.message || "Registration failed");
  } finally {
    loading.value = false;
  }
};
</script>

<template>
  <div class="auth-wrapper">
    <div class="auth-card page-fade-in">
      <h2>Create account</h2>
      <p class="auth-subtitle">Join The Brittle World community</p>

      <div class="form-group">
        <label>Full Name</label>
        <input v-model="name" placeholder="Your name" />
      </div>
      <div class="form-group">
        <label>Email</label>
        <input v-model="email" type="email" placeholder="you@example.com" />
      </div>
      <div class="form-group">
        <label>Password</label>
        <input v-model="password" type="password" placeholder="Min. 6 characters" @keyup.enter="handleRegister" />
      </div>

      <button @click="handleRegister" :disabled="loading" style="width:100%; margin-top:8px; padding:13px;">
        {{ loading ? "Creating account…" : "Create Account" }}
      </button>

      <p class="auth-footer">
        Already have an account? <router-link to="/login">Sign in</router-link>
      </p>
    </div>
  </div>
</template>
