import { createRouter, createWebHistory } from 'vue-router'

import PostsList from '../views/PostsList.vue'
import PostDetails from '../views/PostDetails.vue'
import PostForm from '../views/PostForm.vue'

const routes = [
  { path: '/', name: 'Home', component: PostsList },
  { path: '/posts/create', name: 'PostCreate', component: PostForm },
  { path: '/posts/:id', name: 'PostDetails', component: PostDetails, props: true },
  { path: '/posts/:id/edit', name: 'PostEdit', component: PostForm, props: true }
]

export default createRouter({
  history: createWebHistory(),
  routes
})
