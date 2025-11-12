<template>
  <div class="bg-white">
    <!-- Hero Section -->
    <section class="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 py-24 lg:py-32">
      <div class="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=2000')] bg-cover bg-center opacity-10"></div>
      <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center max-w-3xl mx-auto">
          <SectionBadge text="FAQ" variant="light" />
          <h1 class="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 tracking-tighter">
            Frequently Asked <span class="gradient-text">Questions</span>
          </h1>
          <p class="text-xl text-gray-300 leading-relaxed">
            Everything you need to know about Pay Per Closing. Can't find what you're looking for? Contact our support team.
          </p>
        </div>
      </div>
    </section>

    <!-- FAQ Categories -->
    <section class="py-16 bg-white">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
          <h2 class="text-4xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tighter">
            Quick <span class="gradient-text">Answers</span>
          </h2>
          <p class="text-lg text-gray-600">Browse by category or search for specific topics</p>
        </div>

        <!-- Category Pills -->
        <div class="flex flex-wrap justify-center gap-3 mb-16">
          <button
            v-for="category in categories"
            :key="category"
            @click="selectedCategory = category"
            :class="[
              'px-6 py-3 rounded-full font-medium transition-all duration-200',
              selectedCategory === category 
                ? 'bg-primary text-white shadow-lg shadow-red-500/30' 
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            ]"
          >
            {{ category }}
          </button>
        </div>

        <!-- FAQ Accordion -->
        <div class="space-y-4">
          <div
            v-for="(faq, index) in filteredFaqs"
            :key="index"
            class="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
          >
            <button
              @click="toggleFaq(index)"
              class="w-full px-6 py-5 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
            >
              <span class="text-lg font-semibold text-gray-900 pr-8">{{ faq.question }}</span>
              <ChevronDownIcon 
                :class="[
                  'w-6 h-6 text-primary transition-transform duration-200 flex-shrink-0',
                  openFaqIndex === index ? 'transform rotate-180' : ''
                ]"
              />
            </button>
            <div
              v-show="openFaqIndex === index"
              class="px-6 pb-5 text-gray-600 leading-relaxed"
            >
              {{ faq.answer }}
            </div>
          </div>
        </div>
      </div>
    </section>

  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { ChevronDownIcon, QuestionMarkCircleIcon } from '@heroicons/vue/24/outline'
import SectionBadge from '../components/Elements/SectionBadge.vue'

const selectedCategory = ref('All')
const openFaqIndex = ref(null)

const categories = ['All', 'Getting Started', 'Pricing', 'Features', 'Support']

const faqs = [
  {
    category: 'Getting Started',
    question: 'What is Pay Per Closing?',
    answer: 'Pay Per Closing is a revolutionary real estate platform that allows agents to only pay when they close a deal. No monthly fees, no upfront costs - just a simple commission split when you succeed.'
  },
  {
    category: 'Getting Started',
    question: 'How do I get started?',
    answer: 'Getting started is easy! Simply sign up for a free account, complete your profile, and you\'ll have immediate access to all our tools. No credit card required to start.'
  },
  {
    category: 'Pricing',
    question: 'What are your fees?',
    answer: 'We operate on a pay-per-close model. You only pay a commission split when you successfully close a transaction. There are no monthly fees, setup fees, or hidden costs.'
  },
  {
    category: 'Pricing',
    question: 'Are there any hidden fees?',
    answer: 'Absolutely not. We believe in complete transparency. The only fee you pay is when you close a deal. No monthly subscriptions, no setup fees, no surprises.'
  },
  {
    category: 'Features',
    question: 'What tools are included?',
    answer: 'You get access to our complete suite including CRM, transaction management, marketing tools, lead generation, MLS integration, document storage, and much more. Everything you need to run your business efficiently.'
  },
  {
    category: 'Features',
    question: 'Can I integrate with my existing MLS?',
    answer: 'Yes! We integrate with over 20 major MLS systems across the country. Your listings and data sync seamlessly with our platform.'
  },
  {
    category: 'Features',
    question: 'Is there a mobile app?',
    answer: 'Yes, we have both iOS and Android apps that give you full access to all features on the go. Manage your business from anywhere.'
  },
  {
    category: 'Support',
    question: 'What kind of support do you offer?',
    answer: 'We offer 24/7 email support, live chat during business hours, comprehensive documentation, video tutorials, and webinar training sessions. We\'re here to ensure your success.'
  },
  {
    category: 'Support',
    question: 'Do you offer training?',
    answer: 'Yes! We provide extensive onboarding, regular webinars, video tutorials, and one-on-one coaching sessions to help you get the most out of our platform.'
  },
  {
    category: 'Getting Started',
    question: 'Can I switch from my current brokerage?',
    answer: 'Absolutely! Many of our agents have successfully transitioned from traditional brokerages. We provide a smooth onboarding process and dedicated support to make the switch seamless.'
  },
  {
    category: 'Pricing',
    question: 'What happens if I don\'t close any deals?',
    answer: 'If you don\'t close any deals, you don\'t pay anything. Zero risk. This is what makes our model so powerful - you only invest when you\'re making money.'
  },
  {
    category: 'Features',
    question: 'Can I customize my website?',
    answer: 'Yes! You get a fully customizable agent website with your branding, property listings, and lead capture forms. No technical skills required.'
  }
]

const filteredFaqs = computed(() => {
  if (selectedCategory.value === 'All') {
    return faqs
  }
  return faqs.filter(faq => faq.category === selectedCategory.value)
})

const toggleFaq = (index) => {
  openFaqIndex.value = openFaqIndex.value === index ? null : index
}
</script>