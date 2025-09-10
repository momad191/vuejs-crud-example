<template>
  <div class="min-h-screen flex flex-col bg-gray-100 text-gray-800">
    <!-- Header / Navbar -->
    <header class="bg-blue-600 text-white shadow">
      <div class="container mx-auto flex items-center justify-between p-4">
        <router-link to="/" class="text-xl font-bold hover:opacity-90">
          Vue CRUD App
        </router-link>

        <nav class="flex gap-4">
          <router-link
            to="/"
            class="hover:underline"
            active-class="underline font-semibold"
          >
            Posts
          </router-link>
          <router-link
            to="/posts/create"
            class="hover:underline"
            active-class="underline font-semibold cursor-pointer"
          >
            Create
          </router-link>
        </nav>
      </div>
    </header>

    <!-- Main content -->
    <main class="flex p-6">
      
      <!-- router-view is where matched route components render -->
      <router-view />
    </main>

    <!-- Footer -->
    <footer class="bg-gray-200 text-center p-4 text-sm">
      © 2025 Vue CRUD App – Powered by
      <a href="https://faizads.com" target="_blank" class="text-blue-600 hover:underline">
        faizads.com
      </a>
    </footer>
  </div>
</template>

<script setup>
// no logic needed here, we just render children via <router-view>
</script>
