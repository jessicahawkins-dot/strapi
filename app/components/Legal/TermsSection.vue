<template>
  <div>
    <template v-if="isFrom=='signupPpc'">
      <iframe
          ref="termsConditionsRef"
          id="termsConditions"
          scrolling="yes"
          width="100%"
          height="160"
          @load="onIframeLoad"
      ></iframe>
    </template>
    <template v-else>
      <div  class="section hj-overlay pb-large wf-section">
        <div class="container-3 w-container">
          <div class="columns-align-center w-row">
            <div class="partner-column-1 w-col w-col-12">
              <div>
                <p class="wow animate__animated animate__fadeInLeft" data-wow-duration="1s" data-wow-delay=".7s"><div v-html="terms.body"></div></p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { useRuntimeConfig } from '#app'

const props = defineProps({
  type: {
    required: true,
    type: String,
    validator(value) {
      // The value must match one of these strings
      return ['privacy', 'terms', 'lead', 'images'].includes(value)
    }
  },
  platform: {
    required: false,
    type: String,
    default: 'ppc',
    validator(value) {
      return ['ppc', 'nxlead'].includes(value)
    }
  },
  isFrom: {
    required: true,
    type: String
  }
})

const emit = defineEmits(['scroll-status'])

const config = useRuntimeConfig()

// Reactive state
const terms = ref({ body: '' })
const termsDisabled = ref(true)
const termsConditionsRef = ref(null)

// Computed
const title = computed(() => {
  const types = ['terms', 'lead', 'images']
  return types.includes(props.type) ? 'Terms Of Service' : 'Privacy Policy'
})

// Methods
const getIframeContent = async () => {
  const {  doc } = await $fetch(`${config.public.manageUrl}/api/doc/${props.type}`, {
    params: { platform: props.platform }
  })
  terms.value.body = doc.body
  putIframeContent()
}

const putIframeContent = () => {
  try {
    setTimeout(() => {
      // Put content in a iframe
      if (termsConditionsRef.value && termsConditionsRef.value.contentWindow) {
        const iframeDoc = termsConditionsRef.value.contentWindow.document
        iframeDoc.open()
        iframeDoc.write(`<html><body>${terms.value.body}</body></html>`)
        iframeDoc.close()
      }
    }, 1000)
  } catch (error) {
    console.error('Error loading iframe content:', error)
  }
}

const onIframeLoad = () => {
  setTimeout(() => {
    if (termsConditionsRef.value && termsConditionsRef.value.contentWindow) {
      termsConditionsRef.value.contentWindow.addEventListener('scroll', handleScroll)
    }
  }, 1000)
}

const handleScroll = () => {
  if (termsConditionsRef.value && termsConditionsRef.value.contentWindow) {
    const iframeDoc = termsConditionsRef.value.contentWindow.document
    const scrollTop = iframeDoc.documentElement.scrollTop || iframeDoc.body.scrollTop
    const scrollHeight = iframeDoc.documentElement.scrollHeight || iframeDoc.body.scrollHeight
    const clientHeight = iframeDoc.documentElement.clientHeight
    termsDisabled.value = (scrollHeight - scrollTop) > 400
    emit('scroll-status', termsDisabled.value)
  }
}

// Lifecycle hooks
onMounted(() => {
  getIframeContent()
})

onBeforeUnmount(() => {
  if (termsConditionsRef.value && termsConditionsRef.value.contentWindow) {
    termsConditionsRef.value.contentWindow.removeEventListener('scroll', handleScroll)
  }
})
</script>
<style>

#termsConditions {
  width: 100%;
  border: 1px solid #ddd;
  margin-top: 12.8px;
  padding: 6.4px 8px;
  font-size: 13.008px;
}
</style>
