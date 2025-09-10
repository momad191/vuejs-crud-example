<template>
  <div class="container mx-auto p-6 max-w-xl">
    <h1 class="text-2xl font-bold mb-4">{{ isEdit ? 'Edit Post' : 'Create Post' }}</h1>

    <form @submit.prevent="submit" class="bg-white p-6 rounded shadow">
      <label class="block mb-2">
        <span class="text-sm font-medium">Title</span>
        <input v-model="title" class="mt-1 block w-full border p-2 rounded" />
      </label>

      <label class="block mb-2">
        <span class="text-sm font-medium">Body</span>
        <textarea v-model="body" class="mt-1 block w-full border p-2 rounded h-36"></textarea>
      </label>

      <div class="flex gap-2 mt-4">
        <button type="submit" class="px-4 py-2 bg-blue-600 text-white rounded">{{ isEdit ? 'Save' : 'Create' }}</button>
        <router-link to="/" class="px-4 py-2 border rounded">Cancel</router-link>
      </div>
    </form>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { usePostsStore } from '../stores/posts'

const store = usePostsStore()
const route = useRoute()
const router = useRouter()
const id = route.params.id
const isEdit = !!id

const title = ref('')
const body = ref('')

onMounted(async () => {
  if (isEdit) {
    await store.fetchPost(id)
    if (store.post) {
      title.value = store.post.title
      body.value = store.post.body
    }
  }
})

async function submit() {
  if (!title.value.trim()) return alert('Title is required')

  const payload = { title: title.value, body: body.value, userId: 1 }

  try {
    if (isEdit) {
      await store.updatePost(id, payload)
      router.push({ name: 'PostDetails', params: { id } })
    } else {
      const created = await store.createPost(payload)
      router.push({ name: 'PostDetails', params: { id: created.id } })
    }
  } catch (err) {
    alert('Save failed: ' + err.message)
  }
}
</script>
