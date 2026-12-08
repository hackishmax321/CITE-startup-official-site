"use client";

import ContactForm from "@/components/forms/ContactForm";
import React, { useState } from "react";

function ContactInfo() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Contact Us Section */}
      <section
        id="contact"
        className="mt-20 rounded-2xl theme-card border border-primary/20 p-8 md:p-12"
      >
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-primary">
            Get In Touch
          </span>

          <h2 className="mt-3 text-3xl font-bold md:text-4xl">
            Have a Project in Mind?
          </h2>

          <p className="mt-4 text-muted">
            Let&apos;s discuss your ideas and build something great together.
            Feel free to contact us for project inquiries or collaborations.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-5 sm:flex-row">
            {/* Phone */}
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-primary/10 p-3 text-primary">
                <span>☎</span>
              </div>
              <div className="text-left">
                <p className="text-sm text-muted">Phone / WhatsApp</p>
                <p className="font-semibold">+94 (Sri Lanka)</p>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-primary/10 p-3 text-primary">
                <span>✉</span>
              </div>
              <div className="text-left">
                <p className="text-sm text-muted">Email</p>
                <a
                  href="mailto:ishangayantha98@gmail.com"
                  className="font-semibold transition hover:text-primary"
                >
                  ishangayantha98@gmail.com
                </a>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setOpen(true)}
            className="mt-8 inline-flex rounded-lg bg-primary px-7 py-3 font-semibold text-black transition hover:opacity-90"
          >
            Contact Us →
          </button>
        </div>
      </section>

      {/* Contact Form Modal */}
      <ContactForm open={open} onClose={() => setOpen(false)} />
    </>
  );
}

export default ContactInfo;