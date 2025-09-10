import { defineStore } from 'pinia'
import api from '../services/api'

export const usePostsStore = defineStore('posts', {
  state: () => ({
    posts: [],
    post: null,
    loading: false,
    error: null,
    page: 1,
    limit: 10,
    total: 0,
    query: ''
  }),
  getters: {
    totalPages: (state) => Math.max(1, Math.ceil(state.total / state.limit))
  },
  actions: {
    async fetchPosts({ page = this.page, limit = this.limit, query = this.query } = {}) {
      this.loading = true
      this.error = null
      try {
        const params = new URLSearchParams()
        params.set('_page', page)
        params.set('_limit', limit)
        if (query) params.set('q', query) // jsonplaceholder supports q= for simple search
        const { data, total } = await api.get(`/posts?${params.toString()}`)
        this.posts = data || []
        this.total = total ? parseInt(total) : (this.posts.length || 0)
        this.page = page
        this.limit = limit
        this.query = query
      } catch (err) {
        this.error = err.message || 'Failed fetching posts'
      } finally {
        this.loading = false
      }
    },

    async fetchPost(id) {
      this.loading = true
      this.error = null
      try {
        const { data } = await api.get(`/posts/${id}`)
        this.post = data
        return data
      } catch (err) {
        this.error = err.message || 'Failed fetching post'
      } finally {
        this.loading = false
      }
    },

    async createPost(payload) {
      this.loading = true
      this.error = null
      try {
        const { data } = await api.post('/posts', payload)
        // JSONPlaceholder returns fake id (e.g., 101). We'll insert locally so UI updates.
        this.posts.unshift(data)
        this.total += 1
        return data
      } catch (err) {
        this.error = err.message || 'Failed creating post'
        throw err
      } finally {
        this.loading = false
      }
    },

    async updatePost(id, payload) {
      this.loading = true
      this.error = null
      try {
        const { data } = await api.put(`/posts/${id}`, payload)
        // update local list if exists
        const idx = this.posts.findIndex(p => p.id == id)
        if (idx !== -1) this.posts.splice(idx, 1, data)
        if (this.post && this.post.id == id) this.post = data
        return data
      } catch (err) {
        this.error = err.message || 'Failed updating post'
        throw err
      } finally {
        this.loading = false
      }
    },

    async patchPost(id, payload) {
      this.loading = true
      this.error = null
      try {
        const { data } = await api.patch(`/posts/${id}`, payload)
        const idx = this.posts.findIndex(p => p.id == id)
        if (idx !== -1) this.posts.splice(idx, 1, { ...this.posts[idx], ...data })
        if (this.post && this.post.id == id) this.post = { ...this.post, ...data }
        return data
      } catch (err) {
        this.error = err.message || 'Failed patching post'
        throw err
      } finally {
        this.loading = false
      }
    },

    async deletePost(id) {
      this.loading = true
      this.error = null
      try {
        await api.delete(`/posts/${id}`)
        // remove from local state
        this.posts = this.posts.filter(p => p.id != id)
        this.total = Math.max(0, this.total - 1)
      } catch (err) {
        this.error = err.message || 'Failed deleting post'
        throw err
      } finally {
        this.loading = false
      }
    }
  }
})
