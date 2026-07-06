import type { Metadata } from "next";
import PageTransition from "@/components/layout/PageTransition";
import ContactForm from "@/components/contact/ContactForm";
import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact OX Pumps in Coimbatore. Call +91 99449 09904 or email oxpumps@gmail.com for water pump enquiries and support.",
};

const contactInfo = [
  {
    icon: MapPin,
    title: "Address",
    content: (
      <>
        Baba Engg. Works
        <br />
        2/118-F Rajiv Gandhi Nagar
        <br />
        Mylampatti, Coimbatore - 641062
      </>
    ),
  },
  {
    icon: Phone,
    title: "Phone",
    content: (
      <>
        <a href="tel:+919944909904" className="hover:text-ox-red transition-colors block">
          +91 99449 09904
        </a>
        <a href="tel:+917708738001" className="hover:text-ox-red transition-colors block">
          +91 77087 38001
        </a>
      </>
    ),
  },
  {
    icon: Mail,
    title: "Email",
    content: (
      <a
        href="mailto:oxpumps@gmail.com"
        className="hover:text-ox-red transition-colors"
      >
        oxpumps@gmail.com
      </a>
    ),
  },
  {
    icon: Clock,
    title: "Business Hours",
    content: (
      <>
        Mon - Sat: 9:00 AM - 6:00 PM
        <br />
        Sunday: Closed
      </>
    ),
  },
];

export default function ContactPage() {
  const whatsappUrl =
    "https://wa.me/919944909904?text=" +
    encodeURIComponent("Hello OX Pumps! I would like to enquire about your water pumps.");

  return (
    <PageTransition>
      <section className="hero-gradient py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-display font-bold text-4xl sm:text-5xl text-white uppercase mb-4">
            Contact <span className="text-ox-red">Us</span>
          </h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            Get in touch with our team for product enquiries, support, or dealership opportunities.
          </p>
        </div>
      </section>

      <section className="section-padding bg-ox-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Contact Info */}
            <div className="space-y-6">
              {contactInfo.map((info) => (
                <div key={info.title} className="glass-card rounded-2xl p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-ox-navy flex items-center justify-center shrink-0">
                      <info.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-lg text-ox-navy mb-1">
                        {info.title}
                      </h3>
                      <div className="text-ox-gray-600 text-sm leading-relaxed">
                        {info.content}
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 w-full py-4 bg-[#25D366] text-white font-semibold rounded-2xl hover:bg-[#20BD5A] transition-colors shadow-lg shadow-[#25D366]/25"
              >
                <MessageCircle className="w-6 h-6" fill="white" />
                Chat on WhatsApp
              </a>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* Google Maps */}
      <section className="h-[450px] w-full">
        <iframe
          title="OX Pumps Location - Coimbatore"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3916.123456789!2d76.9554!3d11.0168!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sMylampatti%2C%20Coimbatore!5e0!3m2!1sen!2sin!4v1234567890"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="grayscale-[30%] hover:grayscale-0 transition-all duration-500"
        />
      </section>
    </PageTransition>
  );
}
