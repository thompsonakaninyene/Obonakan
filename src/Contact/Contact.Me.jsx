
import Headers from "../Header/HeadLine";
import {
  Mail,
  Phone,
  MessageCircle,
  MapPin,
//   Facebook,
//   LinkedinIcon,
//   BriefcaseBusiness,
  ArrowUpRight,
  Code2,
  Wifi,
  Cpu,
  Lightbulb,
  Users,
  Send,
  Globe,
  GraduationCap,
  CheckCircle2
} from "lucide-react";

import "./ContactMe.css";

export default function ContactMe() {
  const whatsappNumber = "2349133914118";
  const email = "akaninyenethompson1@gmail.com";
  const primaryPhone = "09037414831";

  const openWhatsApp = () => {
    const message =
      "Hello Akaninyene, I visited your portfolio and would like to discuss a professional opportunity with you.";

    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const makeCall = () => {
    window.location.href = `tel:${primaryPhone}`;
  };

  const sendEmail = () => {
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(
      "Professional Inquiry"
    )}`;
  };

  const handleFormSubmit = (event) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const name = formData.get("name");
    const senderEmail = formData.get("email");
    const subject = formData.get("subject");
    const message = formData.get("message");

    const emailBody = `
Hello Akaninyene,

My name is ${name}.
My email address is ${senderEmail}.

${message}

Best regards,
${name}
`;

    const mailtoLink = `mailto:${email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(emailBody)}`;

    window.location.href = mailtoLink;
    event.currentTarget.reset();
  };

  return (
    <div className="minna-div">
      <Headers />

      <main className="contact-page">

        {/* HERO SECTION */}
        <section className="contact-hero">
          <div className="hero-content">
            <span className="contact-label">LET'S CONNECT</span>

            <h1>
              Let's Work <span>Together.</span>
            </h1>

            <p>
              Great ideas begin with meaningful conversations. Whether you
              have a project, business idea, collaboration or professional
              opportunity, I would love to hear from you.
            </p>

            <div className="contact-hero-buttons">
              <button
                onClick={openWhatsApp}
                className="primary-contact-btn"
              >
                <MessageCircle size={19} />
                Chat on WhatsApp
                <ArrowUpRight size={17} />
              </button>

              <button
                onClick={sendEmail}
                className="secondary-contact-btn"
              >
                <Mail size={19} />
                Send an Email
              </button>
            </div>
          </div>

          <div className="hero-decoration">
            <div className="decoration-circle">
              <Globe size={75} />
            </div>
            <span>Ideas. Innovation. Impact.</span>
          </div>
        </section>

        {/* AVAILABILITY */}
        <section className="availability-section">
          <div className="availability-status">
            <span className="status-dot"></span>
            Open to Opportunities
          </div>

          <h2>Ready for New Challenges and Opportunities</h2>

          <p>
            I am open to internships, entry-level opportunities, freelance
            projects, technology collaborations and meaningful professional
            relationships.
          </p>

          <div className="availability-tags">
            <span>Internships</span>
            <span>Freelance Projects</span>
            <span>Collaborations</span>
            <span>Professional Networking</span>
          </div>
        </section>

        {/* CONTACT INFORMATION */}
        <section className="contact-information">
          <div className="section-heading">
            <span>GET IN TOUCH</span>
            <h2>Contact Information</h2>
            <p>Choose your preferred communication channel.</p>
          </div>

          <div className="contact-grid">

            <div className="contact-card">
              <div className="contact-icon">
                <MessageCircle size={26} />
              </div>

              <h3>WhatsApp</h3>

              <p>
                Reach out for quick conversations, enquiries and
                collaborations.
              </p>

              <strong>+234 913 391 4118</strong>

              <button onClick={openWhatsApp} className="contact-action">
                Chat with me <ArrowUpRight size={16} />
              </button>
            </div>

            <div className="contact-card">
              <div className="contact-icon">
                <Phone size={26} />
              </div>

              <h3>Phone Calls</h3>

              <p>
                Available for direct communication and professional
                discussions.
              </p>

              <strong>0903 741 4831</strong>

              <small>
                Alternative: 0807 771 2252, 0912 421 7303
              </small>

              <button onClick={makeCall} className="contact-action">
                Call me <ArrowUpRight size={16} />
              </button>
            </div>

            <div className="contact-card">
              <div className="contact-icon">
                <Mail size={26} />
              </div>

              <h3>Email Address</h3>

              <p>
                For formal enquiries, career opportunities and business
                proposals.
              </p>

              <strong className="email-address">{email}</strong>

              <button onClick={sendEmail} className="contact-action">
                Send an email <ArrowUpRight size={16} />
              </button>
            </div>

          </div>
        </section>

        {/* CONTACT FORM */}
        <section className="contact-form-section">
          <div className="section-heading">
            <span>START A CONVERSATION</span>
            <h2>Send Me a Message</h2>
            <p>
              Have something in mind? Share your ideas or enquiries with me.
            </p>
          </div>

          <form className="contact-form" onSubmit={handleFormSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="contact-name">Your Name</label>
                <input
                  type="text"
                  id="contact-name"
                  name="name"
                  placeholder="Enter your full name"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-email">Your Email</label>
                <input
                  type="email"
                  id="contact-email"
                  name="email"
                  placeholder="Enter your email address"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="contact-subject">Subject</label>
              <input
                type="text"
                id="contact-subject"
                name="subject"
                placeholder="What would you like to discuss?"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-message">Your Message</label>
              <textarea
                id="contact-message"
                name="message"
                rows="6"
                placeholder="Write your message here..."
                required
              ></textarea>
            </div>

            <button type="submit" className="submit-contact-btn">
              <Send size={18} />
              Send Message
            </button>

            <p className="form-note">
              <Mail size={15} />
              Your message will open in your default email application.
            </p>
          </form>
        </section>

        {/* SERVICES */}
        <section className="professional-services">
          <div className="section-heading">
            <span>WHAT I CAN OFFER</span>
            <h2>Let's Create Something Valuable</h2>
            <p>
              Areas where my skills, interests and experience can contribute.
            </p>
          </div>

          <div className="services-grid">

            <div className="service-item">
              <Code2 size={28} />
              <h3>Frontend Development</h3>
              <p>
                Creating responsive, user-friendly and engaging web
                applications using modern frontend technologies.
              </p>
            </div>

            <div className="service-item">
              <Wifi size={28} />
              <h3>Telecommunications</h3>
              <p>
                Exploring communication systems, wireless technologies,
                networking and modern telecommunications solutions.
              </p>
            </div>

            <div className="service-item">
              <Cpu size={28} />
              <h3>Emerging Technologies</h3>
              <p>
                Exploring Internet of Things, artificial intelligence and
                innovative technology applications.
              </p>
            </div>

            <div className="service-item">
              <Users size={28} />
              <h3>Collaboration</h3>
              <p>
                Working with individuals and teams to exchange ideas,
                develop solutions and achieve meaningful goals.
              </p>
            </div>

          </div>
        </section>

        {/* WHY WORK WITH ME */}
        <section className="why-me-section">
          <div className="section-heading">
            <span>WHY CONNECT WITH ME?</span>
            <h2>What I Bring to the Table</h2>
          </div>

          <div className="why-me-grid">

            <div className="why-card">
              <Lightbulb size={25} />
              <h3>Creative Thinking</h3>
              <p>
                I approach challenges with curiosity, creativity and a
                willingness to explore innovative solutions.
              </p>
            </div>

            <div className="why-card">
              <CheckCircle2 size={25} />
              <h3>Problem Solving</h3>
              <p>
                I enjoy identifying challenges and developing practical,
                technology-driven solutions.
              </p>
            </div>

            <div className="why-card">
              <GraduationCap size={25} />
              <h3>Continuous Learning</h3>
              <p>
                I remain committed to learning, improving and adapting to
                emerging technologies.
              </p>
            </div>

            <div className="why-card">
              <Users size={25} />
              <h3>Team Collaboration</h3>
              <p>
                I value teamwork, communication, leadership and the
                exchange of meaningful ideas.
              </p>
            </div>

          </div>
        </section>

        {/* TECHNICAL INTERESTS */}
        <section className="interest-section">
          <div className="section-heading">
            <span>MY TECHNICAL INTERESTS</span>
            <h2>Areas I Love Exploring</h2>
            <p>
              Technology is constantly evolving, and I enjoy growing with it.
            </p>
          </div>

          <div className="interest-tags">
            <span>Frontend Development</span>
            <span>React.js</span>
            <span>JavaScript</span>
            <span>Telecommunications</span>
            <span>Computer Networking</span>
            <span>Internet of Things (IoT)</span>
            <span>Artificial Intelligence</span>
            <span>Wireless Communication</span>
            <span>Technology Innovation</span>
          </div>
        </section>

        {/* SOCIAL MEDIA */}
        <section className="social-section">
          <div className="section-heading">
            <span>STAY CONNECTED</span>
            <h2>Find Me Online</h2>
            <p>Let's connect, share ideas and grow professionally.</p>
          </div>

          <div className="social-grid">

            <div className="social-card">
              
              <div>
                <h3>Facebook</h3>
                <p>Akaninyene Thompson</p>
              </div>
            </div>

            <div className="social-card">
              {/* <LinkedinIcon size={28} /> */}
              <div>
                <h3>LinkedIn</h3>
                <a href="https://www.linkedin.com/in/akaninyene-thompson-25065b3a7?utm_source=share_via&utm_content=profile&utm_medium=member_android">LinkedIn account</a>
              </div>
            </div>

          </div>
        </section>

        {/* LOCATION */}
        <section className="location-section">
          <MapPin size={25} />

          <div>
            <h3>My Location</h3>
            <p>
            Behind Micgate Hotel, Larfarge kitchen, Umuchima, Ihiagwa, Owerri West local Government Area.
              Federal University of Technology, Owerri,
              Imo State, Nigeria.
              <p>or</p>
              <p>No.1 oppsite market square, Nto Usoh, Ika Local Government Area, Akwa Ibom State, Nigeria.</p>
            </p>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="contact-footer">
          <h2>Every Great Connection Begins With a Conversation.</h2>

          <p>
            Thank you for visiting my digital space and Engineering Complex. I look forward to
            connecting with you and creating something meaningful.
          </p>

          <button onClick={openWhatsApp} className="footer-contact-btn">
            Let's Talk <ArrowUpRight size={17} />
          </button>

          <div className="footer-bottom">
            <span>
              © {new Date().getFullYear()} Akaninyene Thompson
            </span>

            <span>Obongakan Tech | Built with Passion</span>
          </div>
        </footer>

      </main>
    </div>
  );
}
