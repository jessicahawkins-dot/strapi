<template>
  <div class="space-y-3">
    <div 
      v-for="(status, index) in statuses" 
      :key="index" 
      class="flex items-center space-x-3"
    >
      <!-- Completed -->
      <div 
        v-if="currentIndex > index" 
        class="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0"
      >
        <svg class="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
          <path 
            fill-rule="evenodd" 
            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" 
            clip-rule="evenodd" 
          />
        </svg>
      </div>
      
      <!-- Current (Loading) -->
      <div 
        v-else-if="currentIndex === index" 
        class="w-5 h-5 border-2 border-purple-500 border-t-transparent rounded-full animate-spin flex-shrink-0"
      ></div>
      
      <!-- Pending -->
      <div 
        v-else 
        class="w-5 h-5 bg-slate-700 rounded-full flex-shrink-0"
      ></div>
      
      <!-- Status Text -->
      <p 
        :class="currentIndex >= index ? 'text-white' : 'text-gray-500'" 
        class="text-sm"
      >
        {{ status }}
      </p>
    </div>
  </div>
</template>

<script setup>
defineProps({
  statuses: {
    type: Array,
    required: true
  },
  currentIndex: {
    type: Number,
    default: 0
  }
})
</script>