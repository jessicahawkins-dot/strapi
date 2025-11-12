<template>
  <div class="grid sm:grid-cols-2 sm:items-center gap-8 h-full">
    <!-- Content Column -->
    <div class="sm:order-1">
      <p class="mb-5 inline-flex items-center gap-1.5 py-1.5 px-3 rounded-md text-xs font-medium bg-gray-100 text-gray-800 dark:bg-neutral-800 dark:text-neutral-200">
        {{ post.category }}
      </p>

      <h2 class="text-2xl font-bold md:text-3xl lg:text-4xl lg:leading-tight text-gray-800 dark:text-neutral-200">
        <NuxtLink 
          :to="`/blog/${post.slug}`"
          class="hover:text-primary focus:outline-none focus:text-primary-300 dark:text-neutral-300 dark:hover:text-white dark:focus:text-white" 
        >
          {{ post.title }}
        </NuxtLink>
      </h2>

      <!-- Avatar -->
      <div class="mt-6 sm:mt-10 flex items-center">
        <div class="shrink-0">
          <img 
            class="size-10 sm:h-14 sm:w-14 rounded-full" 
            :src="post.author.avatar" 
            :alt="post.author.name"
          >
        </div>

        <div class="ms-3 sm:ms-4">
          <p class="sm:mb-1 font-semibold text-gray-800 dark:text-neutral-200">
            {{ post.author.name }}
          </p>
          <p class="text-xs text-gray-500 dark:text-neutral-500">
            {{ post.author.role }}
          </p>
        </div>
      </div>
      <!-- End Avatar -->

      <div class="mt-5">
        <NuxtLink 
          :to="`/blog/${post.slug}`"
          class="inline-flex items-center gap-x-1.5 text-primary decoration-2 hover:text-primary-300 focus:outline-none focus:underline font-medium dark:text-blue-500"
        >
          Read more
          <svg class="shrink-0 size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="m9 18 6-6-6-6"/>
          </svg>
        </NuxtLink>
      </div>
    </div>
    <!-- End Content Column -->

    <!-- Image Column -->
    <div class="sm:order-2">
      <NuxtLink :to="`/blog/${post.slug}`">
        <div class="relative pt-[50%] sm:pt-[100%] rounded-lg">
          <img 
            class="size-full absolute top-0 start-0 object-cover rounded-lg hover:scale-105 transition-transform duration-300" 
            :src="post.image" 
            :alt="post.title"
          >
        </div>
      </NuxtLink>
    </div>
    <!-- End Image Column -->
  </div>
</template>

<script setup>
const props = defineProps({
  post: {
    type: Object,
    required: true,
    validator: (value) => {
      return value.category && 
             value.title && 
             value.slug &&  
             value.image && 
             value.author &&
             value.author.name &&
             value.author.role &&
             value.author.avatar
    }
  }
})

// Debug log
console.log('BlogCard received post:', props.post)
console.log('Slug:', props.post.slug)
console.log('Link will be:', `/blog/${props.post.slug}`)
</script>

<style scoped>
/* Additional custom styles if needed */
</style>