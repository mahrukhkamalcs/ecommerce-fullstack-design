
'use client';

import 'bootstrap/dist/css/bootstrap.min.css';
import '@fortawesome/fontawesome-free/css/all.min.css';

export default function ServicesSection() {
  const services = [
    {
      title: 'Source from Industry Hubs',
      description:
        'Find trusted suppliers and manufacturers worldwide.',
      icon: 'fa-search',
      bg: '#E3F2FD',
    },
    {
      title: 'Customize Your Products',
      description:
        'Create personalized products according to your needs.',
      icon: 'fa-sliders-h',
      bg: '#FFF3E0',
    },
    {
      title: 'Fast & Reliable Shipping',
      description:
        'Quick delivery solutions with real-time tracking.',
      icon: 'fa-truck',
      bg: '#E8F5E9',
    },
    {
      title: 'Product Monitoring',
      description:
        'Track inventory, pricing, and supplier performance.',
      icon: 'fa-chart-line',
      bg: '#F3E5F5',
    },
  ];

  return (
    <section className="mt-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="fw-bold mb-0">
          Our Extra Services
        </h3>
      </div>

      <div className="row g-4">
        {services.map((service, index) => (
          <div
            className="col-12 col-sm-6 col-lg-3"
            key={index}
          >
            <div
              className="card border-0 shadow-sm h-100"
              style={{
                transition: 'all 0.3s ease',
                cursor: 'pointer',
              }}
            >
              <div
                className="card-body text-center p-4"
              >
                <div
                  className="rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
                  style={{
                    width: '80px',
                    height: '80px',
                    backgroundColor: service.bg,
                  }}
                >
                  <i
                    className={`fas ${service.icon} fa-2x text-primary`}
                  ></i>
                </div>

                <h5 className="fw-bold">
                  {service.title}
                </h5>

                <p className="text-muted small mb-0">
                  {service.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Supplier Regions Section */}
      <div className="mt-5">
        <h3 className="fw-bold mb-4">
          Suppliers by Region
        </h3>

        <div className="row g-3">

          {[
            'United States',
            'Germany',
            'China',
            'Pakistan',
            'United Kingdom',
            'Canada',
            'Australia',
            'Turkey',
          ].map((country, index) => (
            <div
              className="col-6 col-md-3"
              key={index}
            >
              <div className="card border-0 shadow-sm">
                <div className="card-body text-center">

                  <i className="fas fa-globe-americas fa-2x text-primary mb-2"></i>

                  <h6 className="mb-0">
                    {country}
                  </h6>

                </div>
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

