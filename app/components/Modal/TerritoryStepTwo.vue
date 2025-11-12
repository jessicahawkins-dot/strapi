<template>
  <div class="p-8 md:p-12">
    <div class="text-center mb-8">
      <h2 class="text-3xl md:text-4xl font-bold text-white mb-3 tracking-tight">
        Checking <span class="text-purple-500">Territory</span>
      </h2>
      <p class="text-gray-400 text-lg">
        Analyzing market data for {{ zipCode }}
      </p>
    </div>

    <!-- Territory Map Visualization -->
    <TerritoryMap 
      :zip-code="zipCode"
      height="400px"
      class="mb-6"
    />

    <!-- Loading Progress -->
    <LoadingProgress 
      :statuses="checkingStatuses" 
      :current-index="currentCheckIndex"
    />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import TerritoryMap from './TerritoryMap.vue'
import LoadingProgress from './LoadingProgress.vue'

const props = defineProps({
  zipCode: {
    type: String,
    required: true
  },
  checkDuration: {
    type: Number,
    default: 800 // milliseconds per step
  }
})

const emit = defineEmits(['complete'])

const currentCheckIndex = ref(0)
const isLoading = ref(true)
const error = ref('')

const checkingStatuses = [
  'Analyzing market data...',
  'Checking territory boundaries...',
  'Verifying availability...',
  'Calculating opportunity metrics...'
]

const fetchTerritoryData = async () => {
  try {
    isLoading.value = true
    error.value = ''
    
    const config = useRuntimeConfig()
    const response = await $fetch(`${config.public.apiUrl}/ppc/register/check-territory`, {
      method: 'GET',
      query: {
        zipcode: props.zipCode,
        product_key: 'diamond.2'
      }
    })
    
    let territoryData
    if (response.territory && response.territory !== null) {
      territoryData = {
        avgHomePrice: response.territory.homeValue || 0,
        population: response.territory.population || 0,
        avgCommission: response.territory.commission || 0,
        status: 'available'
      }
    } else {
      territoryData = {
        avgHomePrice: 250000,
        population: 15000,
        avgCommission: 2500,
        status: 'available'
      }
    }
    return territoryData
  } catch (err) {
    error.value = ''
    
    return {
      avgHomePrice: 250000,
      population: 15000,
      avgCommission: 2500,
      status: 'available'
    }
  } finally {
    isLoading.value = false
  }
}

onMounted(async () => {
  const checkInterval = setInterval(() => {
    currentCheckIndex.value++
    
    if (currentCheckIndex.value >= checkingStatuses.length) {
      clearInterval(checkInterval)
      
      fetchTerritoryData().then(territoryData => {
        emit('complete', territoryData)
      })
    }
  }, props.checkDuration)
})
</script>