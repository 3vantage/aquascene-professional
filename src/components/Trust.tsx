'use client'

const Trust = () => {
  return (
    <section id="about" className="bg-gray-50 section-padding">
      <div className="container-max">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-aqua-primary/10 text-aqua-primary rounded-full text-sm font-medium mb-4">
            <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            Trust & Certification
          </div>
          
          <h2 className="text-3xl md:text-4xl font-inter font-bold text-gray-900 mb-6">
            Why Choose Aquascene
          </h2>
          
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Professional credentials, proven expertise, and unwavering commitment to excellence 
            make us Bulgaria&apos;s most trusted aquascaping company.
          </p>
        </div>

        {/* Certifications & Credentials */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="card text-center group">
            <div className="w-16 h-16 bg-aqua-primary text-white rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-aqua-accent transition-colors duration-300">
              <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
            </div>
            <h3 className="text-xl font-inter font-semibold text-gray-900 mb-3">
              Green Aqua Certified
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Official partner with exclusive certification from Europe&apos;s premier aquascaping authority.
            </p>
          </div>

          <div className="card text-center group">
            <div className="w-16 h-16 bg-aqua-primary text-white rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-aqua-accent transition-colors duration-300">
              <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
              </svg>
            </div>
            <h3 className="text-xl font-inter font-semibold text-gray-900 mb-3">
              Fully Insured
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Comprehensive liability and professional indemnity insurance for complete peace of mind.
            </p>
          </div>

          <div className="card text-center group">
            <div className="w-16 h-16 bg-aqua-primary text-white rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-aqua-accent transition-colors duration-300">
              <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-inter font-semibold text-gray-900 mb-3">
              Satisfaction Guarantee
            </h3>
            <p className="text-gray-600 leading-relaxed">
              100% satisfaction guarantee on all our professional services and installations.
            </p>
          </div>
        </div>

        {/* Company Stats */}
        <div className="bg-white rounded-2xl p-8 md:p-12 mb-16">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl md:text-4xl font-inter font-bold text-aqua-primary mb-2">5+</div>
              <div className="text-gray-600 font-medium">Years Experience</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-inter font-bold text-aqua-primary mb-2">100+</div>
              <div className="text-gray-600 font-medium">Projects Completed</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-inter font-bold text-aqua-primary mb-2">100%</div>
              <div className="text-gray-600 font-medium">Client Satisfaction</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-inter font-bold text-aqua-primary mb-2">24h</div>
              <div className="text-gray-600 font-medium">Response Time</div>
            </div>
          </div>
        </div>

        {/* Professional Standards */}
        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-6">
            <h3 className="text-2xl md:text-3xl font-inter font-bold text-gray-900">
              Professional Standards
            </h3>
            <p className="text-lg text-gray-600 leading-relaxed">
              Our commitment to excellence is reflected in every aspect of our work, 
              from initial consultation to ongoing maintenance support.
            </p>

            <div className="space-y-4">
              {[
                {
                  title: "Certified Professionals",
                  description: "All team members are certified through Green Aqua's professional training program"
                },
                {
                  title: "Premium Materials Only",
                  description: "We use only the highest quality equipment and materials from trusted suppliers"
                },
                {
                  title: "Detailed Documentation",
                  description: "Complete project documentation including care instructions and warranty information"
                },
                {
                  title: "Ongoing Support",
                  description: "Lifetime technical support and consultation for all our installed systems"
                }
              ].map((item, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-aqua-primary rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">{item.title}</h4>
                    <p className="text-gray-600 text-sm">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-2xl md:text-3xl font-inter font-bold text-gray-900">
              Our Commitment
            </h3>
            
            <div className="bg-gradient-to-br from-aqua-primary to-aqua-secondary rounded-xl p-8 text-white">
              <div className="space-y-4">
                <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" />
                  </svg>
                </div>
                
                <h4 className="text-xl font-inter font-semibold">
                  Excellence in Every Detail
                </h4>
                
                <p className="text-white/90 leading-relaxed">
                  We believe that exceptional aquascapes are born from attention to detail, 
                  professional expertise, and genuine passion for the art of underwater landscaping.
                </p>
                
                <div className="pt-4 border-t border-white/20">
                  <p className="text-sm text-white/80 italic">
                    &ldquo;Our mission is to create stunning aquatic environments that bring joy, 
                    tranquility, and natural beauty to every space we transform.&rdquo;
                  </p>
                  <p className="text-sm text-white/60 mt-2">
                    — Aquascene Professional Team
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Trust