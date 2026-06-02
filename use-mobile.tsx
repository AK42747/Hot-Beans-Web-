import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { useState } from "react";
import { CheckCircle2, UploadCloud, Leaf } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "sonner";

const formSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  role: z.string({ required_error: "Please select a role to apply for." }),
  portfolio: z.string().url({ message: "Please enter a valid URL." }).optional().or(z.literal("")),
  coverLetter: z.string().min(50, { message: "Please write a bit more about yourself." }),
  sustainability: z.string().min(20, { message: "Please share your thoughts on reducing carbon footprint." }),
  pledge: z.boolean().refine(val => val === true, {
    message: "You must agree to the sustainability pledge.",
  }),
});

export function ApplicationForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      role: "",
      portfolio: "",
      coverLetter: "",
      sustainability: "",
      pledge: false,
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      toast.success("Application submitted successfully!");
    }, 1500);
  }

  if (isSuccess) {
    return (
      <section id="apply" className="py-24 bg-primary/5">
        <div className="container mx-auto px-4 md:px-6 max-w-2xl text-center">
          <div className="w-20 h-20 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <h2 className="text-3xl font-bold mb-4">Application Received!</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Thank you for applying to Hot Beans Web. We've received your application and will be in touch soon. We appreciate your commitment to building a greener web.
          </p>
          <Button onClick={() => { setIsSuccess(false); form.reset(); }} variant="outline" className="rounded-full">
            Submit another application
          </Button>
        </div>
      </section>
    );
  }

  return (
    <section id="apply" className="py-24 bg-card">
      <div className="container mx-auto px-4 md:px-6 max-w-3xl">
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Join the team</h2>
          <p className="text-lg text-muted-foreground">
            Ready to brew some beautiful, sustainable code? Fill out the form below. We read every application carefully.
          </p>
        </div>

        <div className="bg-background rounded-2xl p-6 md:p-10 border shadow-sm">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Full Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Jane Doe" {...field} className="bg-background" />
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
                      <FormLabel>Email Address</FormLabel>
                      <FormControl>
                        <Input placeholder="jane@example.com" type="email" {...field} className="bg-background" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="role"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Role Applying For</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger className="bg-background">
                            <SelectValue placeholder="Select a role" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="junior-frontend">Junior Frontend Developer</SelectItem>
                          <SelectItem value="sustainable-web">Sustainable Web Developer</SelectItem>
                          <SelectItem value="performance-engineer">Web Performance Engineer</SelectItem>
                          <SelectItem value="spontaneous">Spontaneous Application</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="portfolio"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Portfolio / GitHub URL (Optional)</FormLabel>
                      <FormControl>
                        <Input placeholder="https://github.com/..." {...field} className="bg-background" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="coverLetter"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Cover Letter</FormLabel>
                    <FormControl>
                      <Textarea 
                        placeholder="Tell us about yourself, your journey in web development, and why you want to join Hot Beans Web..." 
                        className="min-h-[150px] resize-y bg-background" 
                        {...field} 
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="bg-primary/5 p-6 rounded-xl border border-primary/20">
                <FormField
                  control={form.control}
                  name="sustainability"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center gap-2 text-primary font-semibold mb-3 text-base">
                        <Leaf className="w-4 h-4" /> The Green Question
                      </FormLabel>
                      <FormDescription className="mb-4 text-foreground/80">
                        If you were hired tomorrow, what is one concrete way you would try to reduce the carbon footprint of this very website?
                      </FormDescription>
                      <FormControl>
                        <Textarea 
                          placeholder="I would look into..." 
                          className="min-h-[100px] resize-y bg-background" 
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="border border-dashed border-border rounded-xl p-8 text-center bg-card/50">
                <UploadCloud className="w-8 h-8 mx-auto mb-3 text-muted-foreground" />
                <h3 className="font-medium mb-1">Upload CV / Resume</h3>
                <p className="text-sm text-muted-foreground mb-4">PDF, max 2MB (keep it lean!)</p>
                <Button type="button" variant="outline" size="sm">Choose File</Button>
                {/* Simulated file upload for visual completeness */}
              </div>

              <FormField
                control={form.control}
                name="pledge"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4 shadow-sm bg-card">
                    <FormControl>
                      <Checkbox
                        checked={field.value}
                        onCheckedChange={field.onChange}
                      />
                    </FormControl>
                    <div className="space-y-1 leading-none">
                      <FormLabel className="font-medium cursor-pointer">
                        Sustainability Pledge
                      </FormLabel>
                      <FormDescription>
                        I commit to prioritizing web performance, accessibility, and low-carbon design in my work, respecting the resources required to power the digital world.
                      </FormDescription>
                    </div>
                  </FormItem>
                )}
              />

              <Button type="submit" className="w-full sm:w-auto px-8 rounded-full h-12 text-base" disabled={isSubmitting}>
                {isSubmitting ? "Submitting..." : "Submit Application"}
              </Button>
            </form>
          </Form>
        </div>
      </div>
    </section>
  );
}
