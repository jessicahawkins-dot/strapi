<template>
  <div class="p-8 md:p-12 text-center">
    <!-- Success Animation -->
    <div class="mb-6 flex justify-center">
      <div class="relative">
        <div class="w-24 h-24 bg-green-500/20 rounded-full absolute animate-ping"></div>
        <div class="w-24 h-24 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center shadow-2xl shadow-green-500/50 relative">
          <svg class="w-12 h-12 text-white animate-scale-in" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
          </svg>
        </div>
      </div>
    </div>

    <h2 class="text-3xl md:text-4xl font-bold text-white mb-3">
      Territory <span class="text-green-500">Available!</span>
    </h2>
    
    <p class="text-gray-400 text-lg mb-8">
      Great news! The {{ zipCode }} territory is available and ready for you to claim.
    </p>

    <!-- Territory Stats -->
    <TerritoryStats
      :estimated-leads="territoryData.estimatedLeads"
      :population="territoryData.population"
      :avg-income="territoryData.avgIncome"
      class="mb-8"
    />

    <!-- Checkout Button -->
    <button
      @click="emit('checkout')"
      class="w-full max-w-md mx-auto px-6 py-4 bg-gradient-to-r from-purple-600 to-purple-500 text-white font-semibold rounded-xl hover:from-purple-700 hover:to-purple-600 transition-all duration-300 shadow-lg hover:shadow-purple-500/50 hover:scale-105"
    >
      Claim Territory Now
    </button>
  </div>
</template>

<script setup>
import TerritoryStats from './TerritoryStats.vue';

defineProps({
  zipCode: {
    type: String,
    required: true
  },
  territoryData: {
    type: Object,
    required: true,
    default: () => ({
      estimatedLeads: 0,
      population: 0,
      avgIncome: 0
    })
  }
})

const emit = defineEmits(['checkout'])
</script>

<style scoped>
@keyframes scale-in {
  0% {
    transform: scale(0);
  }
  50% {
    transform: scale(1.1);
  }
  100% {
    transform: scale(1);
  }
}

.animate-scale-in {
  animation: scale-in 0.5s ease-out;
}
</style>