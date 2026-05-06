<script setup>
import { useAuthStore } from "../store/auth";
import { useRouter } from "vue-router";
import { notifySuccess } from "../services/notyf";

const auth = useAuthStore();
const router = useRouter();

const logout = () => {
  auth.logout();
  notifySuccess("Logged out");
  router.push("/login");
};
</script>

<template>
  <nav class="navbar">
    <span class="navbar-brand" @click="router.push('/')">
      The Brittle<span>World</span>
    </span>

    <div class="navbar-links">
      <router-link to="/">Home</router-link>
      <router-link v-if="auth.token" to="/create">+ Write</router-link>
      <router-link v-if="!auth.token" to="/login">Login</router-link>
      <router-link v-if="!auth.token" to="/register">Register</router-link>
      <button v-if="auth.token" @click="logout">Logout</button>
    </div>
  </nav>
</template>
