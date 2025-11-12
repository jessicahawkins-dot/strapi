<template>
  <div class="bg-slate-800/50 backdrop-blur rounded-xl p-6 border border-slate-700">
    <h3 class="text-white font-semibold mb-4 flex items-center gap-2">
      <svg class="w-5 h-5 text-primary-400" fill="currentColor" viewBox="0 0 20 20">
        <path d="M7 3a1 1 0 000 2h6a1 1 0 100-2H7zM4 7a1 1 0 011-1h10a1 1 0 110 2H5a1 1 0 01-1-1zM2 11a2 2 0 012-2h12a2 2 0 012 2v4a2 2 0 01-2 2H4a2 2 0 01-2-2v-4z" />
      </svg>
      What's Included
    </h3>

    <div class="space-y-3">
      <div 
        v-for="(item, index) in includedItems" 
        :key="index"
        class="flex items-start gap-3 p-3 bg-slate-900/30 rounded-lg hover:bg-slate-900/50 transition-colors"
      >
        <div class="flex-shrink-0 mt-0.5">
          <div class="w-5 h-5 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center">
            <svg class="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
            </svg>
          </div>
        </div>
        <div class="flex-1">
          <p class="text-white text-sm font-medium">{{ item.title }}</p>
          <p class="text-gray-400 text-xs mt-0.5">{{ item.description }}</p>
        </div>
        <div v-if="item.badge" class="flex-shrink-0">
          <span class="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-primary-500/20 text-primary-400 border border-primary-500/30">
            {{ item.badge }}
          </span>
        </div>
      </div>
    </div>

    <!-- Total Value -->
    <div class="mt-6 pt-4 border-t border-slate-700">
      <div class="flex items-center justify-between">
        <div>
          <p class="text-gray-400 text-xs">Total Value</p>
          <p class="text-white text-lg font-bold">${{ totalValue }}</p>
        </div>
        <div class="text-right">
          <p class="text-gray-400 text-xs line-through">${{ originalValue }}</p>
          <p class="text-green-400 text-sm font-semibold">Save ${{ savings }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const includedItems = [
  {
    title: 'Exclusive Territory Rights',
    description: 'No competition in your area',
    badge: 'Premium'
  },
  {
    title: 'AI-Powered Lead Generation',
    description: 'Automated lead qualification & routing',
    badge: 'New'
  },
  {
    title: 'CRM & Deal Pipeline',
    description: 'Track all opportunities in one place'
  },
  {
    title: 'Territory Analytics Dashboard',
    description: 'Real-time performance metrics'
  },
  {
    title: 'Training & Onboarding',
    description: '1-on-1 setup & strategy session',
    badge: '$500 Value'
  },
  {
    title: 'Email & SMS Campaigns',
    description: 'Automated follow-up sequences'
  },
  {
    title: 'Priority Support',
    description: 'Dedicated success manager',
    badge: 'Premium'
  }
]

const totalValue = computed(() => 298)
const originalValue = computed(() => 497)
const savings = computed(() => originalValue.value - totalValue.value)
</script>