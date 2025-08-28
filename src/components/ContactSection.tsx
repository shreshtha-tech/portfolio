"use client"

import { useState } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Mail, Phone, Github, Send, CheckCircle } from "lucide-react"

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").max(100, "Name must be less than 100 characters"),
  email: z.string().email("Please enter a valid email address"),
  subject: z.string().min(5, "Subject must be at least 5 characters").max(200, "Subject must be less than 200 characters"),
  message: z.string().min(10, "Message must be at least 10 characters").max(2000, "Message must be less than 2000 characters"),
  preferredContact: z.enum(["email", "phone", "any"]).optional(),
  honeypot: z.string().max(0, "Invalid submission"),
})

type FormData = z.infer<typeof formSchema>

interface ContactSectionProps {
  variant?: "default" | "demo"
  onSubmitSuccess?: () => void
  enableRecaptcha?: boolean
  className?: string
}

export default function ContactSection({
  variant = "default",
  onSubmitSuccess,
  enableRecaptcha = false,
  className = ""
}: ContactSectionProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: variant === "demo" ? "Demo Request" : "",
      message: variant === "demo" ? "I'm interested in learning more about your services and would like to schedule a demo." : "",
      preferredContact: "email",
      honeypot: "",
    },
  })

  const onSubmit = async (data: FormData) => {
    if (data.honeypot) {
      toast.error("Invalid submission detected")
      return
    }

    setIsSubmitting(true)

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // In a real app, this would be an actual API call:
      // const response = await fetch('/api/contact', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(data),
      // })
      
      setIsSubmitted(true)
      form.reset()
      toast.success("Message sent successfully! I'll get back to you within 24 hours.")
      
      // Focus management for accessibility
      const confirmation = document.getElementById("contact-confirmation")
      if (confirmation) {
        confirmation.focus()
      }
      
      onSubmitSuccess?.()
    } catch (error) {
      toast.error("Failed to send message. Please try again or contact me directly.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const quickLinks = [
    {
      icon: Mail,
      label: "Email",
      value: "hello@example.com",
      href: "mailto:hello@example.com"
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+1 (555) 123-4567",
      href: "tel:+15551234567"
    },
    {
      icon: Github,
      label: "GitHub",
      value: "github.com/username",
      href: "https://github.com/username"
    }
  ]

  if (isSubmitted) {
    return (
      <div className={`bg-card rounded-lg p-8 ${className}`}>
        <div 
          id="contact-confirmation"
          tabIndex={-1}
          className="text-center"
          aria-live="polite"
        >
          <CheckCircle className="w-12 h-12 text-accent mx-auto mb-4" />
          <h3 className="font-heading text-xl font-semibold mb-2">Message Sent Successfully!</h3>
          <p className="text-muted-foreground mb-4">
            Thank you for reaching out. I'll review your message and get back to you within 24 hours.
          </p>
          <Button
            onClick={() => setIsSubmitted(false)}
            variant="outline"
            className="mt-2"
          >
            Send Another Message
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className={`grid lg:grid-cols-2 gap-8 ${className}`}>
      {/* Left Column - Quick Contact */}
      <div className="bg-card rounded-lg p-6">
        <h3 className="font-heading text-xl font-semibold mb-4">Get In Touch</h3>
        <p className="text-muted-foreground mb-6">
          Ready to start a conversation? Drop me a message using the form, or reach out directly through any of these channels.
        </p>
        
        <div className="space-y-4">
          {quickLinks.map((link) => {
            const IconComponent = link.icon
            return (
              <a
                key={link.label}
                href={link.href}
                className="flex items-center gap-3 p-3 rounded-md hover:bg-secondary transition-colors group"
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
              >
                <div className="flex items-center justify-center w-10 h-10 bg-primary rounded-md group-hover:bg-accent transition-colors">
                  <IconComponent className="w-5 h-5 text-primary-foreground group-hover:text-accent-foreground" />
                </div>
                <div>
                  <div className="font-medium text-sm">{link.label}</div>
                  <div className="text-muted-foreground text-sm">{link.value}</div>
                </div>
              </a>
            )
          })}
        </div>
      </div>

      {/* Right Column - Contact Form */}
      <div className="bg-card rounded-lg p-6">
        <h3 className="font-heading text-xl font-semibold mb-4">
          {variant === "demo" ? "Request a Demo" : "Send a Message"}
        </h3>
        
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            {/* Honeypot field - hidden from users */}
            <FormField
              control={form.control}
              name="honeypot"
              render={({ field }) => (
                <FormItem className="hidden">
                  <FormControl>
                    <Input {...field} tabIndex={-1} autoComplete="off" />
                  </FormControl>
                </FormItem>
              )}
            />

            <div className="grid sm:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Name *</FormLabel>
                    <FormControl>
                      <Input 
                        placeholder="Your name" 
                        {...field} 
                        disabled={isSubmitting}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email *</FormLabel>
                    <FormControl>
                      <Input 
                        type="email" 
                        placeholder="your.email@example.com" 
                        {...field} 
                        disabled={isSubmitting}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="subject"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Subject *</FormLabel>
                  <FormControl>
                    <Input 
                      placeholder="What's this about?" 
                      {...field} 
                      disabled={isSubmitting}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="message"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Message *</FormLabel>
                  <FormControl>
                    <Textarea 
                      placeholder="Tell me more about your project or inquiry..."
                      className="min-h-[120px] resize-none"
                      {...field} 
                      disabled={isSubmitting}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="preferredContact"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Preferred Contact Method</FormLabel>
                  <Select 
                    onValueChange={field.onChange} 
                    defaultValue={field.value}
                    disabled={isSubmitting}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="How should I reach you?" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="email">Email</SelectItem>
                      <SelectItem value="phone">Phone</SelectItem>
                      <SelectItem value="any">Any method works</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button 
              type="submit" 
              className="w-full" 
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin mr-2" />
                  Sending...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4 mr-2" />
                  Send Message
                </>
              )}
            </Button>

            {enableRecaptcha && (
              <p className="text-xs text-muted-foreground text-center">
                This site is protected by reCAPTCHA and the Google{" "}
                <a href="https://policies.google.com/privacy" className="underline hover:no-underline" target="_blank" rel="noopener noreferrer">
                  Privacy Policy
                </a>{" "}
                and{" "}
                <a href="https://policies.google.com/terms" className="underline hover:no-underline" target="_blank" rel="noopener noreferrer">
                  Terms of Service
                </a>{" "}
                apply.
              </p>
            )}
          </form>
        </Form>
      </div>
    </div>
  )
}