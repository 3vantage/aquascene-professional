'use client'

const Partnership = () => {
  return (
    <section id="partnership" className="bg-white section-padding">
      <div className="container-max">
        <div className="text-center mb-12">
          <div className="inline-flex items-center px-4 py-2 bg-aqua-accent/10 text-aqua-accent rounded-full text-sm font-medium mb-4">
            <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
            </svg>
            Official Partnership
          </div>
          
          <h2 className="text-3xl md:text-4xl font-inter font-bold text-gray-900 mb-6">
            Partnered with
            <span className="block text-aqua-accent mt-2">
              Green Aqua Hungary
            </span>
          </h2>
          
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            We&apos;re proud to be the official Bulgarian partner of Green Aqua, Europe&apos;s leading 
            aquascaping retailer and education center. This partnership ensures access to the 
            finest equipment, latest techniques, and world-class expertise.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Partnership Benefits */}
          <div className="space-y-8">
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-aqua-accent rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-inter font-semibold text-gray-900 mb-2">
                    Premium Equipment Access
                  </h3>
                  <p className="text-gray-600">
                    Direct access to Green Aqua&apos;s extensive catalog of professional-grade 
                    aquascaping equipment, plants, and hardscape materials.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-aqua-primary rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-inter font-semibold text-gray-900 mb-2">
                    Expert Training & Certification
                  </h3>
                  <p className="text-gray-600">
                    Our team receives ongoing training and certification from Green Aqua&apos;s 
                    master aquascapers, ensuring the highest standards of service.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-aqua-secondary rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-inter font-semibold text-gray-900 mb-2">
                    Latest Techniques & Trends
                  </h3>
                  <p className="text-gray-600">
                    Stay at the forefront of aquascaping innovation with access to the 
                    latest design techniques and industry trends from Europe&apos;s leaders.
                  </p>
                </div>
              </div>
            </div>

            {/* Partnership Stats */}
            <div className="bg-aqua-light rounded-xl p-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-2xl font-inter font-bold text-aqua-primary">15+</div>
                  <div className="text-sm text-gray-600 mt-1">Years Green Aqua Experience</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-inter font-bold text-aqua-primary">#1</div>
                  <div className="text-sm text-gray-600 mt-1">Aquascaping Retailer in Europe</div>
                </div>
              </div>
            </div>
          </div>

          {/* Green Aqua Branding */}
          <div className="relative">
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-8 text-white">
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 bg-aqua-accent rounded-lg flex items-center justify-center mr-4">
                  <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-2xl font-inter font-bold text-aqua-accent">
                    Green Aqua
                  </h3>
                  <p className="text-white/80">Official Bulgarian Partner</p>
                </div>
              </div>

              <div className="space-y-4">
                <p className="text-white/90 leading-relaxed">
                  Founded in Hungary, Green Aqua has become Europe&apos;s premier destination 
                  for aquascaping enthusiasts and professionals worldwide.
                </p>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/10 rounded-lg p-3 text-center">
                    <div className="text-lg font-semibold">50,000+</div>
                    <div className="text-xs text-white/70">Products Available</div>
                  </div>
                  <div className="bg-white/10 rounded-lg p-3 text-center">
                    <div className="text-lg font-semibold">Global</div>
                    <div className="text-xs text-white/70">Shipping Network</div>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/20">
                  <div className="flex items-center text-sm text-white/80">
                    <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                    </svg>
                    Budapest, Hungary • Founded 2009
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -top-3 -right-3 w-12 h-12 bg-aqua-accent/20 rounded-full"></div>
            <div className="absolute -bottom-3 -left-3 w-8 h-8 bg-aqua-primary/20 rounded-full"></div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Partnership