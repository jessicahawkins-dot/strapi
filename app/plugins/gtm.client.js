export default defineNuxtPlugin(() => {
  // Only load GTM in non-dev builds
  if (process.dev) {
    return
  }

  // GTM ID from your provided snippets
  const GTM_ID = 'GTM-WKLL5863'

  // Add GTM script to head
  useHead({
    script: [
      {
        innerHTML: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');`,
        type: 'text/javascript'
      }
    ]
  })

  // Add GTM noscript to body using a different approach
  if (process.client) {
    // Wait for DOM to be ready
    nextTick(() => {
      const noscript = document.createElement('noscript')
      noscript.innerHTML = `<iframe src="https://www.googletagmanager.com/ns.html?id=${GTM_ID}" height="0" width="0" style="display:none;visibility:hidden"></iframe>`
      document.body.insertBefore(noscript, document.body.firstChild)
    })
  }

  // Initialize dataLayer if it doesn't exist
  if (typeof window !== 'undefined') {
    window.dataLayer = window.dataLayer || []
  }
})
