
'use client';

import Link from 'next/link';
import 'bootstrap/dist/css/bootstrap.min.css';
import '@fortawesome/fontawesome-free/css/all.min.css';

export default function DealsSection() {
  const deals = [
    {
      id: 1,
      name: 'Smart Watch',
      discount: '-25%',
      price: '$89',
      icon: 'fa-clock',
    },
    {
      id: 2,
      name: 'Laptop',
      discount: '-15%',
      price: '$599',
      icon: 'fa-laptop',
    },
    {
      id: 3,
      name: 'Camera',
      discount: '-40%',
      price: '$249',
      icon: 'fa-camera',
    },
    {
      id: 4,
      name: 'Headphones',
      discount: '-20%',
      price: '$59',
      icon: 'fa-headphones',
    },
    {
      id: 5,
      name: 'Smart Phone',
      discount: '-30%',
      price: '$399',
      icon: 'fa-mobile-alt',
    },
  ];

  return (
    <section>
      <div className="card border-0 shadow-sm">
        <div className="card-body p-0">

          <div className="row g-0">

            {/* Left Countdown Section */}
            <div className="col-lg-3 border-end">
              <div className="p-4 h-100">

                <h4 className="fw-bold">
                  Deals and Offers
                </h4>

                <p className="text-muted">
                  Electronics & Gadgets
                </p>

                <div className="d-flex gap-2 mt-4 flex-wrap">

                  <div className="bg-dark text-white text-center rounded px-3 py-2">
                    <div className="fw-bold">04</div>
                    <small>Days</small>
                  </div>

                  <div className="bg-dark text-white text-center rounded px-3 py-2">
                    <div className="fw-bold">13</div>
                    <small>Hours</small>
                  </div>

                  <div className="bg-dark text-white text-center rounded px-3 py-2">
                    <div className="fw-bold">34</div>
                    <small>Min</small>
                  </div>

                  <div className="bg-dark text-white text-center rounded px-3 py-2">
                    <div className="fw-bold">56</div>
                    <small>Sec</small>
                  </div>

                </div>

              </div>
            </div>

            {/* Products */}
            <div className="col-lg-9">
              <div className="row g-0">

                {deals.map((item) => (
                  <div
                    key={item.id}
                    className="col-6 col-md-4 col-lg"
                  >
                    <Link
                      href={`/products/${item.id}`}
                      className="text-decoration-none text-dark"
                    >
                      <div
                        className="p-4 text-center h-100 border-start"
                        style={{
                          transition: '0.3s',
                          cursor: 'pointer',
                        }}
                      >
                        <div className="mb-3">
                          <i
                            className={`fas ${item.icon} fa-4x text-primary`}
                          ></i>
                        </div>

                        <h6 className="fw-semibold">
                          {item.name}
                        </h6>

                        <small className="text-muted d-block mb-2">
                          {item.price}
                        </small>

                        <span className="badge bg-danger rounded-pill px-3 py-2">
                          {item.discount}
                        </span>
                      </div>
                    </Link>
                  </div>
                ))}

              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

