import { useRouter } from 'vue-router';

export default defineNuxtPlugin((nuxtApp) => {
  if (process.client) {
    // Import Preline and initialize
    import('preline/preline').then(() => {
      // Initial initialization
      if (window.HSStaticMethods) {
        window.HSStaticMethods.autoInit();
        console.log('Preline initialized on load');
      }
    }).catch(err => {
      console.error('Failed to load Preline:', err);
    });

    // Reinitialize on route change
    const router = useRouter();
    
    router.afterEach((to, from) => {
      setTimeout(() => {
        if (window.HSStaticMethods) {
          window.HSStaticMethods.autoInit();
          console.log('Preline re-initialized after route change');
        }
      }, 100);
    });

    // Also reinitialize when page is fully loaded
    nuxtApp.hook('page:finish', () => {
      setTimeout(() => {
        if (window.HSStaticMethods) {
          window.HSStaticMethods.autoInit();
          console.log('Preline re-initialized on page:finish');
        }
      }, 100);
    });

    // Re-initialize after app is mounted
    nuxtApp.hook('app:mounted', () => {
      setTimeout(() => {
        if (window.HSStaticMethods) {
          window.HSStaticMethods.autoInit();
          console.log('Preline re-initialized on app:mounted');
        }
      }, 200);
    });
  }
});

// TypeScript declaration
declare global {
  interface Window {
    HSStaticMethods: {
      autoInit: (components?: string[]) => void;
    }
  }
}