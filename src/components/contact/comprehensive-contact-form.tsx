"use client"

import React from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { MapPin, Phone, Mail, Linkedin, Github } from "lucide-react";
import { motion } from "motion/react";

const ComprehensiveContactForm = () => {
  return (
    <section className="relative mx-2.5 mt-2.5 rounded-t-2xl rounded-b-[36px] bg-[var(--background)] py-32 lg:mx-4">
      <div className="container max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-center text-4xl font-semibold tracking-tight lg:text-5xl text-[var(--foreground)]">
            Get In Touch
          </h1>
          <p className="mt-4 text-center leading-snug font-medium text-[var(--muted-foreground)] lg:mx-auto">
            Let's discuss opportunities and collaborations. I'm always interested in 
            connecting with fellow developers, potential collaborators, and exploring new projects.
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 md:mt-14 lg:mt-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-[var(--card)] p-6 rounded-lg border border-[var(--border)] hover:shadow-lg transition-shadow"
          >
            <div className="flex items-center gap-3 mb-3">
              <MapPin className="h-5 w-5 text-[var(--primary)]" />
              <h2 className="font-semibold text-[var(--foreground)]">Location</h2>
            </div>
            <p className="text-[var(--muted-foreground)] text-sm">
              Kanpur, Uttar Pradesh
              <br />
              India
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-[var(--card)] p-6 rounded-lg border border-[var(--border)] hover:shadow-lg transition-shadow"
          >
            <div className="flex items-center gap-3 mb-3">
              <Phone className="h-5 w-5 text-[var(--primary)]" />
              <h2 className="font-semibold text-[var(--foreground)]">Phone</h2>
            </div>
            <a
              href="tel:+919118600339"
              className="text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors text-sm"
            >
              +91-9118600339
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="bg-[var(--card)] p-6 rounded-lg border border-[var(--border)] hover:shadow-lg transition-shadow"
          >
            <div className="flex items-center gap-3 mb-3">
              <Mail className="h-5 w-5 text-[var(--primary)]" />
              <h2 className="font-semibold text-[var(--foreground)]">Email</h2>
            </div>
            <a
              href="mailto:sg26.tech@gmail.com"
              className="text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors text-sm break-all"
            >
              sg26.tech@gmail.com
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-[var(--card)] p-6 rounded-lg border border-[var(--border)] hover:shadow-lg transition-shadow"
          >
            <div className="flex items-center gap-3 mb-3">
              <Linkedin className="h-5 w-5 text-[var(--primary)]" />
              <h2 className="font-semibold text-[var(--foreground)]">LinkedIn</h2>
            </div>
            <a
              href="https://linkedin.com/in/shreshtha-gupta"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors text-sm break-words"
            >
              shreshtha-gupta
            </a>
          </motion.div>
        </div>

        <DashedLine className="my-12" />
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mx-auto"
        >
          <h2 className="text-lg font-semibold text-[var(--foreground)]">Send me a message</h2>
          <form className="mt-8 space-y-5">
            <div className="space-y-2">
              <Label className="text-[var(--foreground)]">Name</Label>
              <Input 
                placeholder="Your full name" 
                className="bg-[var(--card)] border-[var(--border)] text-[var(--foreground)] placeholder:text-[var(--muted-foreground)]"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-[var(--foreground)]">Email</Label>
              <Input 
                placeholder="your.email@example.com" 
                type="email" 
                className="bg-[var(--card)] border-[var(--border)] text-[var(--foreground)] placeholder:text-[var(--muted-foreground)]"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-[var(--foreground)]">Subject</Label>
              <Input 
                placeholder="What's this about?" 
                className="bg-[var(--card)] border-[var(--border)] text-[var(--foreground)] placeholder:text-[var(--muted-foreground)]"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-[var(--foreground)]">Message</Label>
              <Textarea
                placeholder="Tell me about your project, collaboration idea, or just say hello!"
                className="min-h-[120px] resize-none bg-[var(--card)] border-[var(--border)] text-[var(--foreground)] placeholder:text-[var(--muted-foreground)]"
              />
            </div>
            <div className="flex justify-end">
              <Button 
                size="lg" 
                type="submit" 
                className="bg-[var(--primary)] hover:bg-[var(--primary)]/90 text-[var(--primary-foreground)]"
              >
                Send Message
              </Button>
            </div>
          </form>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-12 flex justify-center gap-6"
        >
          <a
            href="https://github.com/shreshtha-gupta"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 bg-[var(--card)] border border-[var(--border)] rounded-lg hover:bg-[var(--accent)]/10 hover:border-[var(--accent)] transition-all"
          >
            <Github className="h-5 w-5 text-[var(--foreground)]" />
            <span className="text-[var(--foreground)]">GitHub</span>
          </a>
          <a
            href="https://linkedin.com/in/shreshtha-gupta"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 bg-[var(--card)] border border-[var(--border)] rounded-lg hover:bg-[var(--accent)]/10 hover:border-[var(--accent)] transition-all"
          >
            <Linkedin className="h-5 w-5 text-[var(--foreground)]" />
            <span className="text-[var(--foreground)]">LinkedIn</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
};

interface DashedLineProps {
  orientation?: "horizontal" | "vertical";
  className?: string;
}

const DashedLine = ({
  orientation = "horizontal",
  className,
}: DashedLineProps) => {
  const isHorizontal = orientation === "horizontal";

  return (
    <div
      className={cn(
        "relative text-muted-foreground",
        isHorizontal ? "h-px w-full" : "h-full w-px",
        className
      )}
    >
      <div
        className={cn(
          isHorizontal
            ? [
                "h-px w-full",
                "bg-[repeating-linear-gradient(90deg,transparent,transparent_4px,currentColor_4px,currentColor_10px)]",
                "[mask-image:linear-gradient(90deg,transparent,black_25%,black_75%,transparent)]",
              ]
            : [
                "h-full w-px",
                "bg-[repeating-linear-gradient(180deg,transparent,transparent_4px,currentColor_4px,currentColor_8px)]",
                "[mask-image:linear-gradient(180deg,transparent,black_25%,black_75%,transparent)]",
              ]
        )}
      />
    </div>
  );
};

export { ComprehensiveContactForm };