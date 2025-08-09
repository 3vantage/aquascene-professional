'use client'

const Services = () => {
  const services = [
    {
      icon: (
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
          <path d="M4 3a2 2 0 100 4h12a2 2 0 100-4H4z" />
          <path fillRule="evenodd" d="M3 8a1 1 0 011-1h12a1 1 0 011 1v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8zm8 1a1 1 0 00-1 1v2a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 00-1-1h-2z" clipRule="evenodd" />
        </svg>
      ),
      title: "Custom Aquarium Design",
      description: "Bespoke aquascape designs tailored to your space, preferences, and lifestyle. From concept sketches to detailed planning, we create unique underwater landscapes.",
      features: [
        "3D design visualization",
        "Space planning & optimization",
        "Plant & fish selection",
        "Lighting design",
        "Equipment specification"
      ],
      price: "Starting from €500"
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd" />
        </svg>
      ),
      title: "Professional Installation",
      description: "Expert setup and installation of your aquascape using professional techniques and premium materials. We handle everything from substrate to final plant placement.",
      features: [
        "Complete system setup",
        "Water chemistry optimization",
        "Professional hardscaping",
        "Plant installation",
        "Equipment configuration"
      ],
      price: "Starting from €800"
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
        </svg>
      ),
      title: "Maintenance Services",
      description: "Ongoing care and maintenance to keep your aquascape thriving. Regular service visits ensure optimal water quality, plant health, and system performance.",
      features: [
        "Weekly/monthly visits",
        "Water quality testing",
        "Plant trimming & care",
        "Equipment maintenance",
        "Health monitoring"
      ],
      price: "From €80/month"
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
          <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z" />
        </svg>
      ),
      title: "Expert Consultation",
      description: "Professional guidance and advice for your aquascaping projects. Whether you're planning a new setup or troubleshooting existing issues, our experts provide solutions.",
      features: [
        "One-on-one consultations",
        "Problem diagnosis",
        "Setup optimization",
        "Species recommendations",
        "Technique training"
      ],
      price: "€100/session"
    }
  ]

  return (
    <section id="services" className="bg-gray-50 section-padding">
      <div className="container-max">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-aqua-primary/10 text-aqua-primary rounded-full text-sm font-medium mb-4">
            <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
            </svg>
            Professional Services
          </div>
          
          <h2 className="text-3xl md:text-4xl font-inter font-bold text-gray-900 mb-6">
            Complete Aquascaping Solutions
          </h2>
          
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            From initial concept to ongoing care, we provide comprehensive aquascaping services 
            that transform your vision into a thriving aquatic ecosystem.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {services.map((service, index) => (
            <div key={index} className="card group hover:shadow-2xl transition-all duration-300">
              <div className="flex items-start space-x-4 mb-6">
                <div className="w-16 h-16 bg-aqua-primary text-white rounded-xl flex items-center justify-center group-hover:bg-aqua-accent transition-colors duration-300">
                  {service.icon}
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-inter font-semibold text-gray-900 mb-2">
                    {service.title}
                  </h3>
                  <p className="text-aqua-accent font-semibold text-lg">
                    {service.price}
                  </p>
                </div>
              </div>

              <p className="text-gray-600 mb-6 leading-relaxed">
                {service.description}
              </p>

              <div className="space-y-3">
                <h4 className="font-semibold text-gray-900 text-sm uppercase tracking-wide">
                  What&apos;s Included:
                </h4>
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-gray-600">
                      <svg className="w-4 h-4 text-aqua-primary mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Service Process */}
        <div className="bg-white rounded-2xl p-8 md:p-12">
          <div className="text-center mb-12">
            <h3 className="text-2xl md:text-3xl font-inter font-bold text-gray-900 mb-4">
              Our Professional Process
            </h3>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              A systematic approach ensuring exceptional results for every project
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Consultation",
                description: "We discuss your vision, space, and requirements in detail"
              },
              {
                step: "02", 
                title: "Design",
                description: "Create custom 3D designs and detailed project plans"
              },
              {
                step: "03",
                title: "Installation",
                description: "Professional setup using premium materials and techniques"
              },
              {
                step: "04",
                title: "Support",
                description: "Ongoing maintenance and expert care for long-term success"
              }
            ].map((process, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-aqua-primary text-white rounded-full flex items-center justify-center text-xl font-inter font-bold mx-auto mb-4">
                  {process.step}
                </div>
                <h4 className="text-lg font-inter font-semibold text-gray-900 mb-2">
                  {process.title}
                </h4>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {process.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Services