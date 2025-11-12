<template>
  <div class="relative bg-slate-800 rounded-xl overflow-hidden" :style="{ height: height }">
    <!-- Google Map Container -->
    <div 
      ref="mapContainer" 
      class="w-full h-full min-h-0"
      :style="{ height: height, minHeight: '300px' }"
    ></div>

    <!-- Loading Overlay -->
    <div v-if="isMapInitializing" class="absolute inset-0 flex items-center justify-center bg-slate-800/80 backdrop-blur-sm z-10">
      <div class="text-center">
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500 mx-auto mb-4"></div>
        <p class="text-gray-400">Loading map...</p>
      </div>
    </div>

    <!-- Zip Code Label -->
    <div v-if="zipCode && !isMapInitializing" class="absolute top-4 left-4 bg-slate-900/80 backdrop-blur px-4 py-2 rounded-lg">
      <p class="text-purple-400 font-semibold">ZIP: {{ zipCode }}</p>
    </div>

    <!-- Status Badge -->
    <div v-if="status && !isMapInitializing" class="absolute top-4 right-4 bg-slate-900/80 backdrop-blur px-4 py-2 rounded-lg">
      <p class="text-green-400 font-semibold flex items-center gap-2">
        <span class="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
        {{ status }}
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, watch, nextTick } from 'vue'

const props = defineProps({
  zipCode: {
    type: String,
    required: true
  },
  height: {
    type: String,
    default: '400px'
  },
  status: {
    type: String,
    default: ''
  }
})

const mapContainer = ref(null)
const map = ref(null)
const marker = ref(null)
const isMapInitializing = ref(false)
const googleMapsLoaded = ref(false)

const getTerritoryData = async (zipCode) => {
  try {
    const config = useRuntimeConfig()
    
    const response = await $fetch(`${config.public.apiUrl}/ppc/register/check-territory`, {
      method: 'GET',
      query: {
        zipcode: zipCode,
        product_key: 'diamond.2'
      }
    })
    
    if (response.territory?.center) {
      return {
        lat: parseFloat(response.territory.center.lat),
        lng: parseFloat(response.territory.center.lng)
      }
    }
    
    return {
      lat: 40.7128,
      lng: -74.0060
    }
  } catch (error) {
    console.error('Failed to fetch territory data:', error)
    return {
      lat: 40.7128,
      lng: -74.0060
    }
  }
}

const loadGoogleMapsScript = () => {
  return new Promise((resolve, reject) => {
    if (window.google?.maps) {
      googleMapsLoaded.value = true
      resolve()
      return
    }

    const config = useRuntimeConfig()
    const apiKey = config.public.googleMapsApiKey
    
    if (!apiKey) {
      reject(new Error('Google Maps API key not configured'))
      return
    }
    
    const script = document.createElement('script')
    script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&libraries=geometry`
    script.async = true
    script.defer = true
    
    script.onload = () => {
      googleMapsLoaded.value = true
      resolve()
    }
    
    script.onerror = () => {
      reject(new Error('Failed to load Google Maps script'))
    }
    
    document.head.appendChild(script)
  })
}

const initializeMap = async () => {
  if (!mapContainer.value) return
  
  isMapInitializing.value = true

  try {
    if (!googleMapsLoaded.value) {
      await loadGoogleMapsScript()
    }

    const coordinates = await getTerritoryData(props.zipCode)
    
    map.value = new google.maps.Map(mapContainer.value, {
      center: coordinates,
      zoom: 12,
      mapTypeControl: false,
      streetViewControl: false,
      fullscreenControl: false,
      zoomControl: true
    })

    marker.value = new google.maps.Marker({
      position: coordinates,
      map: map.value,
      title: `ZIP Code: ${props.zipCode}`,
      icon: {
        path: google.maps.SymbolPath.CIRCLE,
        scale: 12,
        fillColor: '#a855f7',
        fillOpacity: 1,
        strokeColor: '#ffffff',
        strokeWeight: 3
      }
    })
  } catch (error) {
    console.error('Failed to initialize map:', error)
  } finally {
    isMapInitializing.value = false
  }
}

const destroyMap = () => {
  if (marker.value) {
    marker.value.setMap(null)
    marker.value = null
  }
  if (map.value) {
    map.value = null
  }
}

onMounted(async () => {
  await nextTick()
  setTimeout(initializeMap, 500)
})

onUnmounted(() => {
  destroyMap()
})

watch(() => props.zipCode, () => {
  if (props.zipCode) {
    destroyMap()
    initializeMap()
  }
})
</script>

<style scoped>
.animation-delay-300 {
  animation-delay: 300ms;
}
</style>