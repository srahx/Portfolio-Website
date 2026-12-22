"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Send, CheckCircle } from "lucide-react";
import { personalInfo } from "@/data/portfolio";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <section id="contact" className="section-padding relative">
      <div className="relative mx-auto max-w-7xl">
        <SectionHeader
          label="Contact"
          title="Let's Connect"
          description="Have a project in mind or want to collaborate? I'd love to hear from you."
        />

        <div className="grid gap-12 lg:grid-cols-5">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <div className="bg-[#0a0a0a] border border-[#1a1a1a] rounded-[2rem] p-8 h-full">
              <div className="mb-8 overflow-hidden rounded-xl border border-[#1a1a1a] shadow-lg">
                <Image
                  src="/images/outdoor.jpg"
                  alt="Contact Picture"
                  width={600}
                  height={400}
                  className="h-48 w-full object-cover object-top grayscale hover:grayscale-0 transition-all duration-500"
                />
              </div>
              <h3 className="font-display text-xl font-bold text-white">
                Get in Touch
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-gray-400">
                Whether you have a question, a project proposal, or just want to
                say hello — my inbox is always open.
              </p>

              <div className="mt-8 space-y-4">
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="flex items-center gap-3 text-sm text-gray-400 transition-colors hover:text-[#f43f5e]"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#111] border border-[#1a1a1a]">
                    <Mail size={18} className="text-[#8b5cf6]" />
                  </div>
                  {personalInfo.email}
                </a>
                <div className="flex items-center gap-3 text-sm text-gray-400">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#111] border border-[#1a1a1a]">
                    <MapPin size={18} className="text-[#8b5cf6]" />
                  </div>
                  {personalInfo.location}
                </div>
              </div>

              <div className="mt-8 rounded-xl border border-[#1a1a1a] bg-[#111] p-4">
                <p className="text-sm text-gray-400">
                  Currently open to internships, freelance projects, and research
                  collaborations.
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3"
          >
            <div className="bg-[#0a0a0a] border border-[#1a1a1a] rounded-[2rem] p-8 h-full">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-12 text-center"
                >
                  <CheckCircle size={48} className="text-green-400" />
                  <h3 className="mt-4 font-display text-xl font-bold text-white">
                    Message Sent!
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Thank you for reaching out. I&apos;ll get back to you soon.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="name"
                        className="mb-2 block text-sm font-medium text-white"
                      >
                        Name
                      </label>
                      <Input id="name" placeholder="Your name" required />
                    </div>
                    <div>
                      <label
                        htmlFor="email"
                        className="mb-2 block text-sm font-medium text-white"
                      >
                        Email
                      </label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="you@example.com"
                        required
                        className="bg-[#111] border-[#1a1a1a] focus-visible:ring-[#8b5cf6]"
                      />
                    </div>
                  </div>
                  <div>
                    <label
                      htmlFor="subject"
                      className="mb-2 block text-sm font-medium text-white"
                    >
                      Subject
                    </label>
                    <Input id="subject" placeholder="Project inquiry" required className="bg-[#111] border-[#1a1a1a] focus-visible:ring-[#8b5cf6]" />
                  </div>
                  <div>
                    <label
                      htmlFor="message"
                      className="mb-2 block text-sm font-medium text-white"
                    >
                      Message
                    </label>
                    <Textarea
                      id="message"
                      placeholder="Tell me about your project..."
                      required
                      className="bg-[#111] border-[#1a1a1a] focus-visible:ring-[#8b5cf6]"
                    />
                  </div>
                  <Button
                    type="submit"
                    size="lg"
                    className="w-full sm:w-auto bg-[#8b5cf6] hover:bg-[#e11d48] text-black font-semibold rounded-xl"
                    disabled={loading}
                  >
                    {loading ? (
                      "Sending..."
                    ) : (
                      <>
                        Send Message
                        <Send size={16} />
                      </>
                    )}
                  </Button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
