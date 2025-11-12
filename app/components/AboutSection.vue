<template>
  <section class="bg-white py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
    <div class="max-w-7xl mx-auto">
      <div class="grid lg:grid-cols-2 gap-12 items-center">
        <!-- Left Column - Image and Badges -->
        <div class="relative">
          <!-- Main Image Container -->
          <div class="relative z-10">
            <!-- Decorative Elements -->
            <div class="absolute -top-6 -left-6 w-32 h-32 bg-gradient-to-br from-[#a855f7] to-[#7c3aed] rounded-3xl opacity-20 blur-xl"></div>
            <div class="absolute -bottom-6 -right-6 w-40 h-40 bg-gradient-to-br from-[#7c3aed] to-[#a855f7] rounded-3xl opacity-20 blur-xl"></div>
            
            <!-- Image Frame -->
            <div class="relative bg-gradient-to-br from-[#a855f7] to-[#7c3aed] p-1 rounded-3xl shadow-2xl transform hover:scale-[1.02] transition-transform duration-300">
              <div class="bg-gray-200 rounded-3xl overflow-hidden aspect-[4/5]">
                <!-- Placeholder for image - replace src with actual image -->
                <img 
                  src="https://via.placeholder.com/600x750/e5e7eb/6b7280?text=Your+Photo+Here" 
                  alt="Builder Name" 
                  class="w-full h-full object-cover"
                />
              </div>
            </div>

            <!-- Floating Badge 1 -->
            <div class="absolute -top-4 -right-4 bg-white rounded-2xl shadow-xl p-4 transform rotate-6 hover:rotate-0 transition-transform">
              <div class="flex items-center space-x-2">
                <div class="bg-gradient-to-br from-[#a855f7] to-[#7c3aed] w-10 h-10 rounded-lg flex items-center justify-center">
                  <svg class="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                  </svg>
                </div>
                <div>
                  <p class="text-xs font-semibold text-gray-600">10+ Years</p>
                  <p class="text-xs text-gray-500">Experience</p>
                </div>
              </div>
            </div>

            <!-- Floating Badge 2 -->
            <div class="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-xl p-4 transform -rotate-6 hover:rotate-0 transition-transform">
              <div class="flex items-center space-x-2">
                <div class="bg-gradient-to-br from-[#7c3aed] to-[#a855f7] w-10 h-10 rounded-lg flex items-center justify-center">
                  <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/>
                  </svg>
                </div>
                <div>
                  <p class="text-xs font-semibold text-gray-600">Built by</p>
                  <p class="text-xs text-gray-500">an Agent</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Right Column - Content -->
        <div class="lg:pl-8">
          <!-- Section Label -->
          <p class="text-[#a855f7] font-semibold text-sm uppercase tracking-wide mb-3">
            Meet the Builder
          </p>
          
          <!-- Main Heading -->
          <h2 class="text-4xl md:text-5xl font-bold text-[#1a1a2e] mb-6 leading-tight">
            Built by Someone Who's
            <span class="text-[#a855f7]"> Been There</span>
          </h2>

          <!-- Description -->
          <p class="text-gray-600 text-lg mb-8 leading-relaxed">
            I've been in the trenches with you. From working directly with the biggest tech lead gen companies to partnering with top real estate coaches, I've seen what works and what doesn't.
          </p>

          <!-- Experience Highlights -->
          <div class="space-y-4 mb-8">
            <div class="flex items-start space-x-3">
              <div class="bg-[#a855f7] bg-opacity-10 rounded-lg p-2 flex-shrink-0">
                <svg class="w-5 h-5 text-[#a855f7]" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
                </svg>
              </div>
              <div>
                <h3 class="font-semibold text-[#1a1a2e] mb-1">Big Tech Lead Gen Companies</h3>
                <p class="text-gray-600 text-sm">Worked directly with the industry's largest lead generation platforms, understanding the systems inside and out</p>
              </div>
            </div>

            <div class="flex items-start space-x-3">
              <div class="bg-[#a855f7] bg-opacity-10 rounded-lg p-2 flex-shrink-0">
                <svg class="w-5 h-5 text-[#a855f7]" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
                </svg>
              </div>
              <div>
                <h3 class="font-semibold text-[#1a1a2e] mb-1">Top Real Estate Coaches</h3>
                <p class="text-gray-600 text-sm">Partnered with the biggest names in real estate coaching to build systems that actually convert</p>
              </div>
            </div>

            <div class="flex items-start space-x-3">
              <div class="bg-[#a855f7] bg-opacity-10 rounded-lg p-2 flex-shrink-0">
                <svg class="w-5 h-5 text-[#a855f7]" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
                </svg>
              </div>
              <div>
                <h3 class="font-semibold text-[#1a1a2e] mb-1">Real Agent Experience</h3>
                <p class="text-gray-600 text-sm">Not just a developer—a real estate professional who knows the pain points firsthand</p>
              </div>
            </div>
          </div>

          <!-- The Story -->
          <div class="bg-gradient-to-br from-[#f8f7ff] to-[#faf5ff] p-6 rounded-2xl border border-[#a855f7] border-opacity-20 mb-8">
            <h3 class="font-bold text-[#1a1a2e] mb-3 flex items-center">
              <svg class="w-5 h-5 text-[#a855f7] mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd"/>
              </svg>
              Why I Built This
            </h3>
            <p class="text-gray-700 leading-relaxed">
              I was frustrated with paying massive fees to lead companies while doing all the heavy lifting myself. I knew there had to be a better way—a system that puts agents first and only charges when deals close. That's why I built this platform.
            </p>
          </div>

          <!-- CTA Button -->
          <div class="flex flex-wrap gap-4">
            <button class="bg-gradient-to-r from-[#a855f7] to-[#7c3aed] text-white px-8 py-4 rounded-full font-semibold hover:shadow-lg hover:shadow-purple-500/50 transform hover:scale-105 transition-all">
              Start Your Journey
            </button>
            <button class="border-2 border-[#a855f7] text-[#a855f7] px-8 py-4 rounded-full font-semibold hover:bg-[#a855f7] hover:text-white transition-all">
              Learn More
            </button>
          </div>
        </div>
      </div>

      <!-- Trust Logos Section -->
      <div class="mt-20 pt-12 border-t border-gray-200">
        <p class="text-center text-gray-500 text-sm uppercase tracking-wide mb-8">
          Trusted By Industry Leaders
        </p>
        <div class="flex flex-wrap justify-center items-center gap-8 md:gap-12 opacity-50 grayscale hover:grayscale-0 hover:opacity-100 transition-all">
          <!-- Placeholder for company logos -->
          <div class="bg-gray-300 h-12 w-32 rounded flex items-center justify-center text-gray-600 text-xs font-semibold">
            Company Logo
          </div>
          <div class="bg-gray-300 h-12 w-32 rounded flex items-center justify-center text-gray-600 text-xs font-semibold">
            Company Logo
          </div>
          <div class="bg-gray-300 h-12 w-32 rounded flex items-center justify-center text-gray-600 text-xs font-semibold">
            Company Logo
          </div>
          <div class="bg-gray-300 h-12 w-32 rounded flex items-center justify-center text-gray-600 text-xs font-semibold">
            Company Logo
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
// Component logic here if needed
</script>

<style scoped>
/* Additional custom styles if needed */
</style>