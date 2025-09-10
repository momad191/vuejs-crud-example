<template>
  <div class="p-6">
    <div class="flex items-center justify-between mb-8">
      <h1 class="text-2xl font-bold">Posts</h1>
      <router-link to="/posts/create" class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded shadow">
        + New Post
      </router-link>
    </div>

    <div class="mb-4 flex gap-2">
      <input v-model="q" @keyup.enter="search" placeholder="Search posts..." class="flex-1 border p-2 rounded" />
      <button @click="search" class="px-4 py-2 bg-gray-800 text-white rounded">Search</button>
      <select v-model.number="limit" @change="changeLimit" class="border p-2 rounded">
        <option :value="5">5</option>
        <option :value="10">10</option>
        <option :value="20">20</option>
      </select>
    </div>

    <div v-if="store.loading" class="text-center py-6">Loading...</div>

    <ul v-else class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 mb-4">
      <li v-for="post in store.posts" :key="post.id" class="bg-white rounded shadow p-4">
        <h2 class="font-semibold text-lg">{{ post.title }}</h2>
        <p class="text-sm text-gray-600 mt-2 line-clamp-3">{{ post.body }}</p>
        <div class="mt-4 flex gap-2">
          <router-link :to="`/posts/${post.id}`" class="text-blue-600 hover:underline">View</router-link>
          <router-link :to="`/posts/${post.id}/edit`" class="text-yellow-600 hover:underline">Edit</router-link>
          <button @click="confirmDelete(post.id)" class="text-red-600 hover:underline">Delete</button>
        </div>
      </li>
    </ul>

    <div class="flex justify-between items-center mt-6">
      <div>Page {{ store.page }} / {{ store.totalPages }}</div>
      <div class="flex gap-2 items-center">
        <button @click="prev" :disabled="store.page <= 1" class="px-3 py-1 border rounded disabled:opacity-50 cursor-pointer hover:bg-amber-500">Prev</button>
        <button @click="next" :disabled="store.page >= store.totalPages" class="px-3 py-1 border rounded disabled:opacity-50 cursor-pointer hover:bg-amber-500">Next</button>
      </div>
    </div>

    <ConfirmModal v-if="showModal" @confirm="deletePost" @cancel="showModal = false" />
  </div>
</template>

<script setup>
import { ref, watch, onMounted } from 'vue'
import { usePostsStore } from '../stores/posts'
import ConfirmModal from '../components/ConfirmModal.vue'

const store = usePostsStore()
const q = ref(store.query)
const limit = ref(store.limit)
const showModal = ref(false)
let toDeleteId = null

onMounted(() => {
  store.fetchPosts()
})

function search() {
  store.fetchPosts({ page: 1, limit: limit.value, query: q.value })
}

function changeLimit() {
  store.fetchPosts({ page: 1, limit: limit.value, query: q.value })
}

function prev() {
  if (store.page > 1) store.fetchPosts({ page: store.page - 1 })
}
function next() {
  if (store.page < store.totalPages) store.fetchPosts({ page: store.page + 1 })
}

function confirmDelete(id) {
  toDeleteId = id
  showModal.value = true
}

async function deletePost() {
  showModal.value = false
  try {
    await store.deletePost(toDeleteId)
    // optionally refetch to ensure pagination correctness
    if (store.posts.length === 0 && store.page > 1) {
      store.fetchPosts({ page: store.page - 1 })
    }
  } catch (err) {
    alert('Delete failed: ' + err.message)
  }
}
</script>
