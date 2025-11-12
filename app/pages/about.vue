<template>
  <div class="bg-white">
    <!-- Hero Section -->
    <section class="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 py-24 lg:py-32">
      <div class="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=2000')] bg-cover bg-center opacity-10"></div>
      <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center max-w-5xl mx-auto">
          <SectionBadge text="About Us" variant="light" />
          <h1 class="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 tracking-tighter">
            Revolutionizing Real Estate, <br />One <span class="gradient-text">Deal at a Time</span>
          </h1>
          <p class="text-xl text-gray-300 leading-relaxed">
            We're on a mission to empower real estate professionals with tools that eliminate upfront costs and maximize success. Because your success is our success.
          </p>
        </div>
      </div>
    </section>

    <!-- Mission & Vision Section -->
    <section class="py-24 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid lg:grid-cols-2 gap-16 items-center">
          <!-- Image -->
          <div class="order-2 lg:order-1 relative group">
            <div class="absolute -inset-4 bg-gradient-to-r from-red-500 to-primary rounded-3xl opacity-20 blur-2xl group-hover:opacity-30 transition-opacity"></div>
            <img src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=800" alt="Team Meeting" class="relative rounded-2xl shadow-2xl group-hover:shadow-red-500/20 transition-shadow">
          </div>
          <!-- Content -->
          <div class="order-1 lg:order-2">
            <SectionBadge text="Our Story" />
            <h2 class="text-5xl md:text-6xl font-bold text-gray-900 mb-6 tracking-tighter">
              Built by <span class="text-primary">Agents,</span> for Agents
            </h2>
            <p class="text-lg text-gray-600 mb-6 leading-relaxed">
              Founded in 2011, Pay Per Closing was born from a simple frustration: why should agents pay hefty monthly fees when they're not closing deals? Our founders, veteran real estate professionals themselves, knew there had to be a better way.
            </p>
            <p class="text-lg text-gray-600 leading-relaxed">
              Today, we've helped over 50,000 agents build thriving businesses without the burden of monthly overhead. We've proven that when you align your success with ours, everyone wins.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Values Section -->
    <section class="py-24 bg-gray-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center max-w-2xl mx-auto mb-16">
          <SectionBadge text="Our Values" />
          <h2 class="text-5xl md:text-6xl font-bold text-gray-900 mb-4 tracking-tighter">
            What Drives Us <span class="text-primary">Forward</span>
          </h2>
          <p class="text-lg text-gray-600">
            These core principles guide every decision we make and every feature we build.
          </p>
        </div>

        <div class="grid md:grid-cols-3 gap-8">
          <!-- Value 1 - Elevated -->
          <div class="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2 duration-300">
            <div class="w-16 h-16 bg-gradient-to-br from-red-500 to-primary rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-red-500/30">
              <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
            </div>
            <h3 class="text-xl font-bold text-gray-900 mb-3">Zero Risk Philosophy</h3>
            <p class="text-gray-600">
              You shouldn't pay unless you're getting paid. Our pay-per-close model ensures your investment only happens when you succeed.
            </p>
          </div>

          <!-- Value 2 - Elevated -->
          <div class="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2 duration-300 md:mt-8">
            <div class="w-16 h-16 bg-gradient-to-br from-red-500 to-primary rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-red-500/30">
              <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
              </svg>
            </div>
            <h3 class="text-xl font-bold text-gray-900 mb-3">Innovation First</h3>
            <p class="text-gray-600">
              We're constantly evolving our platform with cutting-edge features that keep you ahead of the competition.
            </p>
          </div>

          <!-- Value 3 - Elevated -->
          <div class="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2 duration-300">
            <div class="w-16 h-16 bg-gradient-to-br from-red-500 to-primary rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-red-500/30">
              <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
              </svg>
            </div>
            <h3 class="text-xl font-bold text-gray-900 mb-3">Community Focus</h3>
            <p class="text-gray-600">
              We believe in building a supportive community where agents help each other grow and succeed together.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Stats Section -->
    <section class="py-24 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <h2 class="text-5xl md:text-6xl font-bold text-gray-900 mb-4 tracking-tighter">
            Our Impact in <span class="text-primary">Numbers</span>
          </h2>
          <p class="text-lg text-gray-600">
            Real results from real agents across the country
          </p>
        </div>

        <div class="grid md:grid-cols-4 gap-8">
          <div class="text-center p-6 bg-gradient-to-br from-red-50 to-white rounded-2xl shadow-md hover:shadow-lg transition-shadow">
            <div class="text-6xl font-bold bg-gradient-to-r from-primary to-red-500 bg-clip-text text-transparent mb-2">50K+</div>
            <div class="text-gray-600 font-medium">Active Agents</div>
          </div>
          <div class="text-center p-6 bg-gradient-to-br from-red-50 to-white rounded-2xl shadow-md hover:shadow-lg transition-shadow">
            <div class="text-6xl font-bold bg-gradient-to-r from-primary to-red-500 bg-clip-text text-transparent mb-2">13+</div>
            <div class="text-gray-600 font-medium">Years in Business</div>
          </div>
          <div class="text-center p-6 bg-gradient-to-br from-red-50 to-white rounded-2xl shadow-md hover:shadow-lg transition-shadow">
            <div class="text-6xl font-bold bg-gradient-to-r from-primary to-red-500 bg-clip-text text-transparent mb-2">20</div>
            <div class="text-gray-600 font-medium">MLS Systems</div>
          </div>
          <div class="text-center p-6 bg-gradient-to-br from-red-50 to-white rounded-2xl shadow-md hover:shadow-lg transition-shadow">
            <div class="text-6xl font-bold bg-gradient-to-r from-primary to-red-500 bg-clip-text text-transparent mb-2">10K+</div>
            <div class="text-gray-600 font-medium">Monthly Closings</div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <CtaSection />
  </div>
</template>

<script setup>
import SectionBadge from '../components/Elements/SectionBadge.vue'
import CtaSection from '../components/CtaSection.vue';
</script>