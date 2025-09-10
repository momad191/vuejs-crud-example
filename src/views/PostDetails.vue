<template>
  <div class="container mx-auto p-6 max-w-2xl">
    <div class="mb-4 flex justify-between items-start">
      <div>
        <h1 class="text-2xl font-bold mb-1">{{ store.post?.title }}</h1>
        <p class="text-gray-600">{{ store.post?.body }}</p>
      </div>
      <div class="flex flex-col gap-2">
        <router-link :to="`/posts/${id}/edit`" class="text-yellow-600">Edit</router-link>
        <button @click="confirmDelete" class="text-red-600">Delete</button>
      </div>
    </div>

    <section class="mt-6">
      <h2 class="font-semibold mb-2">Comments</h2>
      <div v-if="loadingComments">Loading comments...</div>
      <ul v-else class="space-y-4">
        <li v-for="c in comments" :key="c.id" class="bg-white p-4 rounded shadow">
          <div class="text-sm font-medium">{{ c.name }}</div>
          <div class="text-xs text-gray-500">{{ c.email }}</div>
          <p class="mt-2 text-gray-700">{{ c.body }}</p>
        </li>
      </ul>
    </section>

    <ConfirmModal v-if="showModal" @confirm="deleteAndRedirect" @cancel="showModal=false" />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { usePostsStore } from '../stores/posts'
import api from '../services/api'
import ConfirmModal from '../components/ConfirmModal.vue'

const route = useRoute()
const router = useRouter()
const id = route.params.id
const store = usePostsStore()

const comments = ref([])
const loadingComments = ref(false)
const showModal = ref(false)

onMounted(async () => {
  await store.fetchPost(id)
  await loadComments()
})

async function loadComments() {
  loadingComments.value = true
  try {
    const { data } = await api.get(`/posts/${id}/comments`)
    comments.value = data || []
  } catch (err) {
    console.error(err)
  } finally {
    loadingComments.value = false
  }
}

function confirmDelete() {
  showModal.value = true
}

async function deleteAndRedirect() {
  showModal.value = false
  try {
    await store.deletePost(id)
    router.push({ name: 'Home' })
  } catch (err) {
    alert('Delete failed: ' + err.message)
  }
}
</script>
