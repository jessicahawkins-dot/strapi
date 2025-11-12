<template>
  <div class="bg-slate-800/50 backdrop-blur rounded-xl p-6 border border-slate-700">
    <h3 class="text-white font-semibold mb-4 flex items-center gap-2">
      <svg class="w-5 h-5 text-primary-400" fill="currentColor" viewBox="0 0 20 20">
        <path fill-rule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clip-rule="evenodd" />
      </svg>
      Your Territory
    </h3>

    <!-- Zip Code Badge -->
    <div class="mb-4">
      <div class="inline-flex items-center gap-2 bg-gradient-to-r from-rose-400/20 via-primary-400/20 to-primary-600/20 border border-primary-500/30 rounded-full px-4 py-2">
        <svg class="w-4 h-4 text-primary-400" fill="currentColor" viewBox="0 0 20 20">
          <path fill-rule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clip-rule="evenodd" />
        </svg>
        <span class="text-white font-bold text-lg">{{ territoryData.zipCode }}</span>
      </div>
    </div>

    <!-- Territory Stats - Inline Grid -->
    <div class="grid grid-cols-3 gap-2">
      <div class="text-center p-3 bg-slate-900/50 rounded-lg border border-slate-700/50">
        <div class="w-8 h-8 bg-primary-500/20 rounded-lg flex items-center justify-center mx-auto mb-2">
          <svg class="w-4 h-4 text-primary-400" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
          </svg>
        </div>
        <p class="text-white font-bold text-lg">{{ territoryData.estimatedLeads }}</p>
        <p class="text-gray-400 text-xs mt-1">Leads</p>
      </div>

      <div class="text-center p-3 bg-slate-900/50 rounded-lg border border-slate-700/50">
        <div class="w-8 h-8 bg-primary-500/20 rounded-lg flex items-center justify-center mx-auto mb-2">
          <svg class="w-4 h-4 text-primary-400" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clip-rule="evenodd" />
          </svg>
        </div>
        <p class="text-white font-bold text-lg">{{ territoryData.population }}K</p>
        <p class="text-gray-400 text-xs mt-1">Population</p>
      </div>

      <div class="text-center p-3 bg-slate-900/50 rounded-lg border border-slate-700/50">
        <div class="w-8 h-8 bg-primary-500/20 rounded-lg flex items-center justify-center mx-auto mb-2">
          <svg class="w-4 h-4 text-primary-400" fill="currentColor" viewBox="0 0 20 20">
            <path d="M8.433 7.418c.155-.103.346-.196.567-.267v1.698a2.305 2.305 0 01-.567-.267C8.07 8.34 8 8.114 8 8c0-.114.07-.34.433-.582zM11 12.849v-1.698c.22.071.412.164.567.267.364.243.433.468.433.582 0 .114-.07.34-.433.582a2.305 2.305 0 01-.567.267z" />
            <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.48.32 1.054.545 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.51 1.31c.562.649 1.413 1.076 2.353 1.253V15a1 1 0 102 0v-.092a4.535 4.535 0 001.676-.662C13.398 13.766 14 12.991 14 12c0-.99-.602-1.765-1.324-2.246A4.535 4.535 0 0011 9.092V7.151c.391.127.68.317.843.504a1 1 0 101.511-1.31c-.563-.649-1.413-1.076-2.354-1.253V5z" clip-rule="evenodd" />
          </svg>
        </div>
        <p class="text-white font-bold text-lg">${{ territoryData.avgIncome }}K</p>
        <p class="text-gray-400 text-xs mt-1">Avg Income</p>
      </div>
    </div>

    <!-- Market Potential Badge -->
    <div class="mt-4 p-3 bg-gradient-to-r from-green-500/10 to-emerald-500/10 border border-green-500/20 rounded-lg">
      <div class="flex items-center gap-2">
        <svg class="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
          <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
        </svg>
        <div>
          <p class="text-green-400 text-sm font-semibold">High Market Potential</p>
          <p class="text-green-300/70 text-xs">This territory has strong growth indicators</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  territoryData: {
    type: Object,
    required: true,
    default: () => ({
      zipCode: '90210',
      estimatedLeads: 300,
      population: 35,
      avgIncome: 85
    })
  }
})
</script>