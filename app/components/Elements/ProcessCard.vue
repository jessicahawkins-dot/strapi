<script setup>
defineProps({
  icon: {
    type: Object,
    required: true
  },
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  }
})
</script>

<template>
  <div class="w-full px-4 md:w-1/2 lg:w-1/3">
    <div
      class="mb-9 rounded-[20px] bg-gray-100 p-10 shadow-lg hover:shadow-lg md:px-7 xl:px-10 dark:bg-dark-2"
    >
      <div
        class="mb-8 flex h-[70px] w-[70px] items-center justify-center rounded-2xl bg-primary"
      >
        <component :is="icon" class="h-8 w-8 text-white" aria-hidden="true" />
      </div>
      <h4
        class="mb-[14px] text-2xl font-semibold text-gray-800"
      >
        {{ title }}
      </h4>
      <p class="text-body-color dark:text-dark-6">
        {{ description }}
      </p>
    </div>
  </div>
</template>