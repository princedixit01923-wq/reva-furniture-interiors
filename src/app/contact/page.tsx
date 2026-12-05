'use client';

import React, { useState } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Instagram,
  Send,
  CheckCircle2,
  Clock,
  ExternalLink,
} from 'lucide-react';
import { useData } from '@/context/DataContext';
import { WhatsAppButton } from '@/components/common/WhatsAppButton';

export default function ContactPage() {
  const { settings, addEnquiry } = useData();

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: 'Complete Home / Villa Furniture Contract',
    message: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;

    addEnquiry({
      name: formData.name,
      phone: formData.phone,
      email: formData.email,
      service: formData.service,
      message: formData.message,
    });

    setIsSubmitted(true);
    setFormData({
      name: '',
      phone: '',
      email: '',
      service: 'Complete Home / Villa Furniture Contract',
      message: '',
    });
  };

  return (
    <div className="bg-[#F6FAF7] min-h-screen py-12">
      {/* Editorial Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="bg-gradient-to-r from-[#EAF5EE] to-[#D5ECDF] rounded-2xl p-8 sm:p-10 border border-[#4D947E]/25">
          <div className="inline-flex items-center gap-2 text-xs font-serif uppercase tracking-[0.25em] text-[#2E6F5E] font-bold mb-2">
            <span>Studio Coordinates &amp; Free Site Visit</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-serif text-[#1B4338] font-medium tracking-tight">
            Connect With REVA
          </h1>
          <p className="mt-3 text-[#2D5E4F] max-w-2xl font-sans text-sm sm:text-base leading-relaxed">
            Visit our Gandhidham studio or book a site measurement survey for your home, bungalow, villa, or office furniture contract.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Direct Coordinates Card */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-gradient-to-br from-[#2E6F5E] to-[#438974] text-white p-8 sm:p-10 rounded-2xl shadow-xl border border-[#D5ECDF]/30 space-y-6">
              <span className="text-xs uppercase tracking-widest text-[#E9D49B] font-semibold block">
                Official Business Information
              </span>

              <h2 className="text-2xl sm:text-3xl font-serif text-white font-medium">
                REVA Furniture &amp; Interiors
              </h2>
              <p className="text-xs italic text-[#E9D49B] font-serif">
                Founder: Mr. Kishor Suthar
              </p>

              <div className="space-y-5 pt-4 text-sm text-[#EBF5EE]">
                <div className="flex items-start gap-4">
                  <MapPin className="w-5 h-5 text-[#E9D49B] shrink-0 mt-1" />
                  <div>
                    <span className="text-xs uppercase tracking-wider text-[#E9D49B] font-semibold block">
                      Studio Address
                    </span>
                    <p className="leading-relaxed">
                      {settings?.contactAddress ||
                        'Plot No. 108, 1st Floor, Sector 5, Gandhidham, Kutch, Gujarat - 370201'}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone className="w-5 h-5 text-[#E9D49B] shrink-0 mt-1" />
                  <div>
                    <span className="text-xs uppercase tracking-wider text-[#E9D49B] font-semibold block">
                      Direct Phone
                    </span>
                    <a
                      href="tel:+918849110111"
                      className="hover:text-[#E9D49B] transition-colors font-semibold block text-base"
                    >
                      +91 88491 10111
                    </a>
                    <a
                      href="tel:+919427719745"
                      className="hover:text-[#E9D49B] transition-colors text-xs text-[#D5ECDF] block mt-0.5"
                    >
                      +91 94277 19745 (Alternate)
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Mail className="w-5 h-5 text-[#E9D49B] shrink-0 mt-1" />
                  <div>
                    <span className="text-xs uppercase tracking-wider text-[#E9D49B] font-semibold block">
                      Official Email
                    </span>
                    <a
                      href={`mailto:${settings?.contactEmail || 'revafurnishers23@gmail.com'}`}
                      className="hover:text-[#E9D49B] transition-colors"
                    >
                      {settings?.contactEmail || 'revafurnishers23@gmail.com'}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Instagram className="w-5 h-5 text-[#E9D49B] shrink-0 mt-1" />
                  <div>
                    <span className="text-xs uppercase tracking-wider text-[#E9D49B] font-semibold block">
                      Instagram Portfolio
                    </span>
                    <a
                      href={`https://instagram.com/${settings?.instagramHandle || 'revaainteriors'}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#E9D49B] transition-colors flex items-center gap-1"
                    >
                      <span>@{settings?.instagramHandle || 'revaainteriors'}</span>
                      <ExternalLink className="w-3.5 h-3.5 opacity-70" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 pt-2 border-t border-white/15">
                  <Clock className="w-5 h-5 text-[#E9D49B] shrink-0 mt-1" />
                  <div className="text-xs text-[#D5ECDF]">
                    <span className="text-[#E9D49B] font-semibold block">Studio Consultation Hours</span>
                    <p>Monday - Saturday: 10:00 AM – 8:30 PM</p>
                    <p>Sunday: By Prior Appointment</p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/15">
                <WhatsAppButton label="Direct WhatsApp Chat" className="w-full justify-center py-3.5" />
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7 bg-white p-8 sm:p-10 rounded-2xl shadow-xl border border-[#4D947E]/25 flex flex-col justify-between">
            {isSubmitted ? (
              <div className="p-10 text-center space-y-4 my-auto bg-[#EAF5EE] rounded-2xl border border-[#4D947E]/30 animate-fadeIn">
                <CheckCircle2 className="w-14 h-14 text-[#2E6F5E] mx-auto" />
                <h3 className="text-2xl font-serif text-[#1B4338] font-semibold">
                  Contract Enquiry Saved
                </h3>
                <p className="text-sm text-gray-700 max-w-md mx-auto">
                  Thank you for contacting REVA Furniture &amp; Interiors. Your consultation request has been received and Mr. Kishor Suthar will get in touch with you shortly.
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="mt-4 px-6 py-2.5 bg-[#2E6F5E] text-[#E9D49B] text-xs font-semibold uppercase tracking-wider rounded-lg"
                >
                  Submit Another Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <span className="text-xs font-serif uppercase tracking-[0.2em] text-[#2E6F5E] font-bold block mb-1">
                    Direct Contract Inquiry
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-serif text-[#1B4338] font-medium">
                    Book a Site Visit &amp; Estimate
                  </h3>
                  <p className="text-xs text-gray-500 mt-1">
                    Submissions are saved directly to our local enquiry desk for Phase 1 review.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase text-gray-700 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Ramesh Patel"
                      className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:outline-none focus:border-[#2E6F5E] text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase text-gray-700 mb-1">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 98250 XXXXX"
                      className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:outline-none focus:border-[#2E6F5E] text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase text-gray-700 mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="name@example.com"
                      className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:outline-none focus:border-[#2E6F5E] text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase text-gray-700 mb-1">
                      Interested Service / Space *
                    </label>
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:outline-none focus:border-[#2E6F5E] text-sm bg-white"
                    >
                      <option value="Complete Home / Villa Furniture Contract">Complete Home / Villa Furniture Contract</option>
                      <option value="Wardrobe & Sofa Work">Wardrobe &amp; Sofa Work</option>
                      <option value="Living Room Furniture">Living Room Furniture</option>
                      <option value="Kids Furniture">Kids Furniture</option>
                      <option value="Dressing Area & Vanity">Dressing Area &amp; Vanity</option>
                      <option value="Terrace Waterproof Sofas">Terrace Waterproof Sofas</option>
                      <option value="Balcony Area Makeover">Balcony Area Makeover</option>
                      <option value="Foyer Area & Entrance">Foyer Area &amp; Entrance</option>
                      <option value="Office Furniture Spaces">Office Furniture Spaces</option>
                      <option value="POP Work & Electrical">POP Work &amp; Electrical</option>
                      <option value="Curtains & Upholstery">Curtains &amp; Upholstery</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase text-gray-700 mb-1">
                    Property Type &amp; Requirements
                  </label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us about your property (e.g. 3BHK flat in Sector 5, villa terrace waterproof seating, kids room bunk bed, or office workstations)..."
                    className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:outline-none focus:border-[#2E6F5E] text-sm"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-gradient-to-r from-[#2E6F5E] to-[#468C77] hover:from-[#215447] hover:to-[#2E6F5E] text-[#E9D49B] font-bold uppercase tracking-widest text-xs rounded-lg transition-all flex items-center justify-center gap-2 shadow-xl hover:shadow-2xl"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Contract Enquiry</span>
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Map Section */}
        <div className="mt-16 bg-white rounded-2xl overflow-hidden border border-[#4D947E]/25 shadow-lg p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h3 className="text-xl font-serif text-[#1B4338] font-semibold">
                Studio Location — Gandhidham, Kutch
              </h3>
              <p className="text-xs text-gray-500">
                Plot No. 108, 1st Floor, Sector 5, Gandhidham, Gujarat 370201
              </p>
            </div>
            <a
              href="https://maps.google.com/?q=Sector+5,+Gandhidham,+Gujarat+370201"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#2E6F5E] hover:underline"
            >
              <span>Open in Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="w-full h-64 sm:h-80 lg:h-96 rounded-xl overflow-hidden border border-gray-200 relative">
            <iframe
              src={
                settings?.googleMapsEmbedUrl ||
                'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14691.54763133857!2d70.123512!3d23.078235!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3950b7b13e9a7e6d%3A0xbcf4c3db5a8a186b!2sSector%205%2C%20Gandhidham%2C%20Gujarat%20370201!5e0!3m2!1sen!2sin!4v1710000000000!5m2!1sen!2sin'
              }
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="REVA Furniture & Interiors Studio Location Map"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
