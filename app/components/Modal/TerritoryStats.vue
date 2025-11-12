<template>
  <div class="grid grid-cols-3 gap-4 max-w-lg mx-auto">
    <div class="bg-slate-800 rounded-xl p-4">
      <p class="text-purple-400 text-2xl font-bold">{{ estimatedLeads }}</p>
      <p class="text-gray-400 text-xs mt-1">Est. Leads</p>
    </div>
    <div class="bg-slate-800 rounded-xl p-4">
      <p class="text-purple-400 text-2xl font-bold">{{ population }}K</p>
      <p class="text-gray-400 text-xs mt-1">Population</p>
    </div>
    <div class="bg-slate-800 rounded-xl p-4">
      <p class="text-purple-400 text-2xl font-bold">${{ avgIncome }}K</p>
      <p class="text-gray-400 text-xs mt-1">Avg Income</p>
    </div>
  </div>
</template>

<script setup>
defineProps({
  estimatedLeads: {
    type: Number,
    default: 0
  },
  population: {
    type: Number,
    default: 0
  },
  avgIncome: {
    type: Number,
    default: 0
  }
})
</script>