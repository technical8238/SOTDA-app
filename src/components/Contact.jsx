import { useState } from "react"

const Contact = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    subject: "",
    message: "",
    queryType: ""
  })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
    if (errors[name]) {
      setErrors({ ...errors, [name]: "" })
    }
  }

  const validateForm = () => {
    const newErrors = {}
    if (!formData.fullName.trim()) newErrors.fullName = "Full Name is required"
    if (!formData.email.trim()) {
      newErrors.email = "Email is required"
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid"
    }
    if (!formData.subject.trim()) newErrors.subject = "Subject is required"
    if (!formData.message.trim()) newErrors.message = "Message is required"
    if (!formData.queryType) newErrors.queryType = "Please select a query type"
    return newErrors
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const validationErrors = validateForm()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
    } else {
      console.log("Form submitted:", formData)
      setSubmitted(true)
      setFormData({
        fullName: "",
        email: "",
        subject: "",
        message: "",
        queryType: ""
      })
      setErrors({})
    }
  }

  return (
    <div className="contact-page main-content-wrapper">
      <section className="contact-header ">
        <div className="container">
          <h1 className="text-center mb-4">Contact Us</h1>
          <p className="text-center text-muted">
            Get in touch with the SOTDA team for support, queries, and collaboration opportunities.
          </p>
        </div>
      </section>

      <section className="contact-info py-5">
        <div className="container">
          <div className="row g-4">
            <div className="col-md-4">
              <div className="card h-100 text-center shadow-sm">
                <div className="card-body">
                  <div className="icon mb-3">
                    <i className="fas fa-envelope fa-2x text-primary"></i>
                  </div>
                  <h5 className="card-title">Email</h5>
                  <p className="card-text">technical8238@gmail.com, <br /> support@sotda.com,<br /> info@sotda.com</p>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card h-100 text-center shadow-sm">
                <div className="card-body">
                  <div className="icon mb-3">
                    <i className="fas fa-phone fa-2x text-primary"></i>
                  </div>
                  <h5 className="card-title">Phone</h5>
                  <p className="card-text">+91 8849701206</p>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card h-100 text-center shadow-sm">
                <div className="card-body">
                  <div className="icon mb-3">
                    <i className="fas fa-map-marker-alt fa-2x text-primary"></i>
                  </div>
                  <h5 className="card-title">Address</h5>
                  <p className="card-text">B48, Awadh Residency, <br /> Vadadala Road, Tarsali ,<br /> Vadodara, Gujarat, India
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="contact-form-map py-5 bg-light">
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-6">
              <div className="card shadow">
                <div className="card-body p-4">
                  <h3 className="card-title mb-4">Send us a Message</h3>
                  {submitted && (
                    <div className="alert alert-success" role="alert">
                      Thank you for your message! We'"'"'ll get back to you soon.
                    </div>
                  )}
                  <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                      <label htmlFor="fullName" className="form-label">Full Name *</label>
                      <input
                        type="text"
                        className="form-control"
                        id="fullName"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                      />
                      {errors.fullName && <div className="invalid-feedback">{errors.fullName}</div>}
                    </div>
                    <div className="mb-3">
                      <label htmlFor="email" className="form-label">Email *</label>
                      <input
                        type="email"
                        className="form-control"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                      />
                      {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                    </div>
                    <div className="mb-3">
                      <label htmlFor="queryType" className="form-label">Query Type *</label>
                      <select
                        className="form-select"
                        id="queryType"
                        name="queryType"
                        value={formData.queryType}
                        onChange={handleChange}
                      >
                        <option value="">Select Query Type</option>
                        <option value="student">Student Issue</option>
                        <option value="school">School Support</option>
                        <option value="technical">Technical Issue</option>
                        <option value="general">General Inquiry</option>
                      </select>
                      {errors.queryType && <div className="invalid-feedback">{errors.queryType}</div>}
                    </div>
                    <div className="mb-3">
                      <label htmlFor="subject" className="form-label">Subject *</label>
                      <input
                        type="text"
                        className="form-control"
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                      />
                      {errors.subject && <div className="invalid-feedback">{errors.subject}</div>}
                    </div>
                    <div className="mb-3">
                      <label htmlFor="message" className="form-label">Message *</label>
                      <textarea
                        className="form-control"
                        id="message"
                        name="message"
                        rows="4"
                        value={formData.message}
                        onChange={handleChange}
                      ></textarea>
                      {errors.message && <div className="invalid-feedback">{errors.message}</div>}
                    </div>
                    <button type="submit" className="btn btn-primary">Send Message</button>
                  </form>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="card shadow mb-4">
                <div className="card-body">
                  <h5 className="card-title">Our Location</h5>
                  <div className="map-container">
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3719.0000!2d72.5714!3d21.1702!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e84b0b0b0b0b0%3A0x0!2zMjHCsDEwJzEyLjciTiA3MsKwMzQnMTcuMCJF!5e0!3m2!1sen!2sin!4v1630000000000!5m2!1sen!2sin"
                      width="100%"
                      height="300"
                      style={{ border: 0 }}
                      allowFullScreen=""
                      loading="lazy"
                      title="Gujarat Location"
                    ></iframe>
                  </div>
                </div>
              </div>
              <div className="card shadow">
                <div className="card-body">
                  <h5 className="card-title">Working Hours</h5>
                  <ul className="list-unstyled">
                    <li><strong>Monday to Saturday:</strong> 10 AM – 6 PM</li>
                    <li><strong>Sunday:</strong> Closed</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="schools-section py-5">
        <div className="container">
          <div className="card shadow text-center">
            <div className="card-body">
              <h4 className="card-title">For Schools / Institutes</h4>
              <p className="card-text">
                If you are a school or institute and want to partner with SOTDA, contact us using the form above.
                We'"'"'d love to collaborate and bring career guidance to your students.
              </p>
            </div>
          </div>
        </div>
      </section>

      <a
        href="https://wa.me/919876543210"
        className="whatsapp-float"
        target="_blank"
        rel="noopener noreferrer"
      >
        <i className="fab fa-whatsapp"></i>
      </a>
    </div>
  )
}

export default Contact
