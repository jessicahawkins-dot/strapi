<template>
  <div>
    <!-- Hero Section -->
    <div class="max-w-[85rem] px-4 pt-10 sm:px-6 lg:px-8 mx-auto">
      <!-- Category & Read Time -->
      <div class="flex items-center gap-4 mb-6">
        <span class="inline-flex items-center gap-1.5 py-1.5 px-3 rounded-md text-xs font-medium bg-gray-100 text-gray-800 dark:bg-neutral-800 dark:text-neutral-200">
          {{ post.category }}
        </span>
        <span class="text-sm text-gray-500 dark:text-neutral-500">
          {{ post.readTime }} min read
        </span>
      </div>

      <!-- Title -->
      <h1 class="text-3xl font-bold md:text-4xl lg:text-5xl text-gray-800 dark:text-neutral-200 mb-6">
        {{ post.title }}
      </h1>

      <!-- Author & Date -->
      <div class="flex items-center justify-between flex-wrap gap-4 mb-8 pb-8 border-b border-gray-200 dark:border-neutral-700">
        <div class="flex items-center gap-4">
          <img 
            class="size-12 rounded-full" 
            :src="post.author.avatar" 
            :alt="post.author.name"
          >
          <div>
            <p class="font-semibold text-gray-800 dark:text-neutral-200">
              {{ post.author.name }}
            </p>
            <p class="text-sm text-gray-500 dark:text-neutral-500">
              {{ post.author.role }}
            </p>
          </div>
        </div>
        <div class="text-sm text-gray-500 dark:text-neutral-500">
          {{ post.publishedDate }}
        </div>
      </div>

      <!-- Featured Image -->
      <div class="relative w-full h-[400px] md:h-[500px] lg:h-[600px] rounded-xl overflow-hidden mb-10">
        <img 
          class="w-full h-full object-cover" 
          :src="post.featuredImage" 
          :alt="post.title"
        >
      </div>
    </div>

    <!-- Article Content -->
    <div class="max-w-4xl px-4 sm:px-6 lg:px-8 mx-auto">
      <div class="prose prose-lg dark:prose-invert max-w-none">
        <!-- Introduction -->
        <p class="text-xl text-gray-600 dark:text-neutral-400 mb-8">
          {{ post.excerpt }}
        </p>

        <!-- Article Body -->
        <div v-html="post.content"></div>
      </div>

      <!-- Tags -->
      <div class="mt-12 pt-8 border-t border-gray-200 dark:border-neutral-700">
        <h3 class="text-sm font-semibold text-gray-800 dark:text-neutral-200 mb-4">
          Tags
        </h3>
        <div class="flex flex-wrap gap-2">
          <span 
            v-for="tag in post.tags" 
            :key="tag"
            class="inline-flex items-center gap-1.5 py-2 px-3 rounded-md text-sm font-medium bg-gray-100 text-gray-800 dark:bg-neutral-800 dark:text-neutral-200 hover:bg-gray-200 dark:hover:bg-neutral-700 transition-colors cursor-pointer"
          >
            #{{ tag }}
          </span>
        </div>
      </div>

      <!-- Share Section -->
      <div class="mt-8 pt-8 border-t border-gray-200 dark:border-neutral-700">
        <h3 class="text-sm font-semibold text-gray-800 dark:text-neutral-200 mb-4">
          Share this article
        </h3>
        <div class="flex gap-3">
          <button 
            @click="shareOnTwitter"
            class="inline-flex items-center justify-center size-10 rounded-full bg-gray-100 hover:bg-gray-200 dark:bg-neutral-800 dark:hover:bg-neutral-700 transition-colors"
            aria-label="Share on Twitter"
          >
            <svg class="size-5 text-gray-600 dark:text-neutral-400" fill="currentColor" viewBox="0 0 24 24">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
            </svg>
          </button>
          <button 
            @click="shareOnFacebook"
            class="inline-flex items-center justify-center size-10 rounded-full bg-gray-100 hover:bg-gray-200 dark:bg-neutral-800 dark:hover:bg-neutral-700 transition-colors"
            aria-label="Share on Facebook"
          >
            <svg class="size-5 text-gray-600 dark:text-neutral-400" fill="currentColor" viewBox="0 0 24 24">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
            </svg>
          </button>
          <button 
            @click="shareOnLinkedIn"
            class="inline-flex items-center justify-center size-10 rounded-full bg-gray-100 hover:bg-gray-200 dark:bg-neutral-800 dark:hover:bg-neutral-700 transition-colors"
            aria-label="Share on LinkedIn"
          >
            <svg class="size-5 text-gray-600 dark:text-neutral-400" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
            </svg>
          </button>
          <button 
            @click="copyLink"
            class="inline-flex items-center justify-center size-10 rounded-full bg-gray-100 hover:bg-gray-200 dark:bg-neutral-800 dark:hover:bg-neutral-700 transition-colors"
            aria-label="Copy link"
          >
            <svg class="size-5 text-gray-600 dark:text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/>
            </svg>
          </button>
        </div>
      </div>

      <!-- Author Bio -->
      <div class="mt-12 p-6 bg-gray-50 dark:bg-neutral-800 rounded-xl">
        <div class="flex items-start gap-4">
          <img 
            class="size-16 rounded-full flex-shrink-0" 
            :src="post.author.avatar" 
            :alt="post.author.name"
          >
          <div>
            <h3 class="text-lg font-semibold text-gray-800 dark:text-neutral-200 mb-1">
              About {{ post.author.name }}
            </h3>
            <p class="text-sm text-gray-600 dark:text-neutral-400 mb-3">
              {{ post.author.bio }}
            </p>
            <a 
              :href="post.author.profileLink" 
              class="text-sm text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 font-medium"
            >
              View all posts →
            </a>
          </div>
        </div>
      </div>
    </div>

    <!-- Related Posts -->
    <div class="max-w-[85rem] px-4 py-10 sm:px-6 lg:px-8 lg:py-14 mx-auto mt-16">
      <div class="mb-10">
        <h2 class="text-2xl font-bold md:text-3xl text-gray-800 dark:text-neutral-200">
          Related Articles
        </h2>
      </div>

      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        <BlogCard 
          v-for="relatedPost in relatedPosts" 
          :key="relatedPost.id"
          :post="relatedPost"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import BlogCard from '~/components/Elements/BlogCard.vue'

// In a real app, you'd fetch this data based on the route params
const route = useRoute()
const slug = route.params.slug

// Sample post data
const post = ref({
  id: 1,
  slug: 'how-to-get-buy-in-budget',
  title: 'How to get buy-in and budget for direct hiring',
  excerpt: 'Securing buy-in and budget for direct hiring initiatives requires a strategic approach that demonstrates clear ROI and aligns with organizational goals. In this comprehensive guide, we\'ll explore proven strategies to make your case.',
  category: 'Business insight',
  featuredImage: 'https://images.unsplash.com/photo-1606868306217-dbf5046868d2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
  publishedDate: 'March 15, 2024',
  readTime: 8,
  tags: ['Hiring', 'Budget', 'Strategy', 'Leadership'],
  author: {
    name: 'Louise Donadieu',
    role: 'Strategic Marketing Consultant',
    avatar: 'https://images.unsplash.com/photo-1669837401587-f9a4cfe3126e?ixlib=rb-4.0.3&auto=format&fit=facearea&facepad=2&w=320&h=320&q=80',
    bio: 'Louise is a strategic marketing consultant with over 15 years of experience helping organizations build effective hiring strategies and optimize their talent acquisition processes.',
    profileLink: '/author/louise-donadieu'
  },
  content: `
    <h2>Understanding the Challenge</h2>
    <p>Getting stakeholder buy-in for direct hiring initiatives is one of the most common challenges HR and talent acquisition leaders face. Whether you're proposing to build an internal recruiting team or shift from agency-dependent hiring to direct sourcing, the path to approval often feels like an uphill battle.</p>
    
    <p>The key to success lies in presenting a compelling business case that speaks the language of your decision-makers: ROI, efficiency gains, and strategic alignment.</p>

    <h2>Building Your Business Case</h2>
    <p>Start by gathering concrete data about your current hiring costs. This includes:</p>
    <ul>
      <li>Agency fees and placement costs</li>
      <li>Time-to-hire metrics</li>
      <li>Quality of hire indicators</li>
      <li>Candidate experience feedback</li>
    </ul>

    <h3>Calculate the True Cost</h3>
    <p>Many organizations underestimate the total cost of their current hiring approach. When you factor in agency fees (typically 15-25% of first-year salary), extended time-to-hire, and poor retention rates, the numbers often speak for themselves.</p>

    <blockquote>
      <p>"Companies that invest in direct hiring capabilities typically see ROI within 12-18 months, with ongoing cost savings of 40-60% compared to agency-dependent models."</p>
    </blockquote>

    <h2>Presenting Your Proposal</h2>
    <p>When you're ready to present your case, focus on these key elements:</p>

    <h3>1. Start with the Problem</h3>
    <p>Clearly articulate the current challenges and pain points. Use specific examples and data to illustrate the impact on the business.</p>

    <h3>2. Show the Solution</h3>
    <p>Detail your proposed direct hiring approach, including team structure, tools, and processes.</p>

    <h3>3. Demonstrate ROI</h3>
    <p>Present a clear financial model showing projected savings, improved efficiency, and quality improvements.</p>

    <h3>4. Address Concerns Proactively</h3>
    <p>Anticipate objections and prepare thoughtful responses. Common concerns include initial investment costs, time to implement, and potential risks.</p>

    <h2>Implementation Roadmap</h2>
    <p>Include a phased implementation plan that allows for quick wins while building toward the full vision. This reduces perceived risk and allows stakeholders to see results before committing to the full investment.</p>

    <h2>Conclusion</h2>
    <p>Securing buy-in for direct hiring initiatives requires patience, preparation, and persuasion. By building a data-driven business case, addressing concerns proactively, and presenting a clear implementation roadmap, you significantly increase your chances of success.</p>

    <p>Remember: this is not just about getting approval for a hiring initiative—it's about positioning your organization for long-term talent acquisition success.</p>
  `
})

// Related posts
// In pages/blog/[slug].vue - Update the relatedPosts
const relatedPosts = ref([
  {
    slug: 'future-of-remote-work', // ← ADD THIS
    category: 'Technology',
    title: 'The future of remote work and digital collaboration',
    image: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?ixlib=rb-4.0.3&auto=format&fit=crop&w=560&q=80',
    author: {
      name: 'Marcus Chen',
      role: 'Tech Industry Analyst',
      avatar: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?ixlib=rb-4.0.3&auto=format&fit=facearea&facepad=2&w=320&h=320&q=80'
    }
  },
  {
    slug: 'accessible-user-experiences', // ← ADD THIS
    category: 'Design',
    title: 'Creating accessible and inclusive user experiences',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=560&q=80',
    author: {
      name: 'Sarah Williams',
      role: 'UX Design Lead',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=facearea&facepad=2&w=320&h=320&q=80'
    }
  },
  {
    slug: 'authentic-brand-stories', // ← ADD THIS
    category: 'Marketing',
    title: 'Building authentic brand stories that resonate',
    image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?ixlib=rb-4.0.3&auto=format&fit=crop&w=560&q=80',
    author: {
      name: 'Alex Rodriguez',
      role: 'Brand Strategist',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=facearea&facepad=2&w=320&h=320&q=80'
    }
  }
])

// Share functions
const shareOnTwitter = () => {
  const url = window.location.href
  const text = post.value.title
  window.open(`https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`, '_blank')
}

const shareOnFacebook = () => {
  const url = window.location.href
  window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank')
}

const shareOnLinkedIn = () => {
  const url = window.location.href
  window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`, '_blank')
}

const copyLink = async () => {
  try {
    await navigator.clipboard.writeText(window.location.href)
    alert('Link copied to clipboard!')
  } catch (err) {
    console.error('Failed to copy:', err)
  }
}

// SEO Meta tags
useHead({
  title: post.value.title,
  meta: [
    { name: 'description', content: post.value.excerpt },
    { property: 'og:title', content: post.value.title },
    { property: 'og:description', content: post.value.excerpt },
    { property: 'og:image', content: post.value.featuredImage },
    { property: 'og:type', content: 'article' },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: post.value.title },
    { name: 'twitter:description', content: post.value.excerpt },
    { name: 'twitter:image', content: post.value.featuredImage }
  ]
})
</script>

<style scoped>
/* Prose styling for article content */
:deep(.prose) {
  color: inherit;
}

:deep(.prose h2) {
  @apply text-2xl font-bold mt-10 mb-4 text-gray-800 dark:text-neutral-200;
}

:deep(.prose h3) {
  @apply text-xl font-semibold mt-8 mb-3 text-gray-800 dark:text-neutral-200;
}

:deep(.prose p) {
  @apply mb-4 text-gray-600 dark:text-neutral-400 leading-relaxed;
}

:deep(.prose ul) {
  @apply list-disc pl-6 mb-4 text-gray-600 dark:text-neutral-400;
}

:deep(.prose li) {
  @apply mb-2;
}

:deep(.prose blockquote) {
  @apply border-l-4 border-blue-600 pl-6 italic my-6 text-gray-700 dark:text-neutral-300;
}

:deep(.prose a) {
  @apply text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 underline;
}
</style>