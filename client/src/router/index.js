import { createRouter, createWebHistory } from "vue-router";

import LoginPage from "../pages/LoginPage.vue";
import RegisterPage from "../pages/RegisterPage.vue";
import HomePage from "../pages/HomePage.vue";
import PostPage from "../pages/PostPage.vue";
import CreatePostPage from "../pages/CreatePostPage.vue";
import EditPostPage from "../pages/EditPostPage.vue";

const routes = [
  { path: "/", component: HomePage },
  { path: "/login", component: LoginPage },
  { path: "/register", component: RegisterPage },
  { path: "/post/:id", component: PostPage },
  { path: "/edit/:id", component: EditPostPage },
  { path: "/create", component: CreatePostPage }
];

export default createRouter({
  history: createWebHistory(),
  routes
});