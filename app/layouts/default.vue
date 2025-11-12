
<template>
  <div class="min-h-screen flex flex-col">
    <Nav />
    <main class="flex-1">
      <slot />
    </main>
    <Footer />
  </div>
</template>

<script setup>
import Footer from './Footer.vue'
import Nav from './Nav.vue';
</script>