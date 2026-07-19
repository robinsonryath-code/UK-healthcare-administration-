import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLocation } from "wouter";
import { CheckCircle2, Loader2, ArrowRight } from "lucide-react";
import { useSubmitApplication, useListJobs, getListJobsQueryKey } from "@workspace/api-client-react";

import { applicationSchema, type ApplicationFormValues } from "@/lib/schemas";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormDescription,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/components/ui/use-toast";

interface ApplicationFormProps {
  preselectedJobId?: number;
}

export function ApplicationForm({ preselectedJobId }: ApplicationFormProps) {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [isSuccess, setIsSuccess] = useState(false);

  const { data: jobs, isLoading: isJobsLoading } = useListJobs({
    query: { queryKey: getListJobsQueryKey() },
  });

  const submitApplication = useSubmitApplication();

  const form = useForm<ApplicationFormValues>({
    resolver: zodResolver(applicationSchema),
    defaultValues: {
      full_name: "",
      email: "",
      phone: "",
      nationality: "",
      job_id: preselectedJobId || 0,
      years_experience: undefined,
      cover_message: "",
      has_uk_visa: false,
    },
  });

  const onSubmit = (data: ApplicationFormValues) => {
    submitApplication.mutate(
      { data },
      {
        onSuccess: () => {
          setIsSuccess(true);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        },
        onError: (error) => {
          toast({
            variant: "destructive",
            title: "Application Failed",
            description: error.error || "There was a problem submitting your application. Please try again.",
          });
        },
      }
    );
  };

  if (isSuccess) {
    return (
      <Card className="border-none shadow-xl bg-white/50 backdrop-blur-sm relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-primary via-secondary to-accent" />
        <CardContent className="pt-16 pb-16 px-8 flex flex-col items-center text-center space-y-6">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-4">
            <CheckCircle2 className="w-10 h-10 text-green-600" />
          </div>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary">
            Application Submitted!
          </h2>
          <p className="text-lg text-muted-foreground max-w-md">
            Thank you for applying. Our recruitment team will review your profile and contact you within 2-3 working days regarding the next steps.
          </p>
          <div className="pt-8">
            <Button 
              onClick={() => setLocation("/")}
              variant="outline" 
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground group"
            >
              Return Home
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-none shadow-xl bg-white overflow-hidden">
      <div className="bg-primary px-6 py-8 md:px-10 md:py-10 text-primary-foreground">
        <h2 className="font-serif text-3xl font-bold mb-2">Begin Your Journey</h2>
        <p className="text-primary-foreground/80 text-lg">
          Complete the form below to apply. We sponsor Tier 2 Skilled Worker Visas.
        </p>
      </div>
      <CardContent className="p-6 md:p-10">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <FormField
                control={form.control}
                name="full_name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Full Name (as on passport)</FormLabel>
                    <FormControl>
                      <Input placeholder="John Doe" {...field} className="h-12 bg-gray-50" />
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
                      <Input type="email" placeholder="john@example.com" {...field} className="h-12 bg-gray-50" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Phone Number (with country code)</FormLabel>
                    <FormControl>
                      <Input placeholder="+44 7700 900077" {...field} className="h-12 bg-gray-50" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="nationality"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nationality</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g. Nigerian, Indian, Filipino" {...field} className="h-12 bg-gray-50" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="job_id"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Position Applying For</FormLabel>
                  <Select
                    onValueChange={(val) => field.onChange(parseInt(val, 10))}
                    defaultValue={field.value ? field.value.toString() : undefined}
                    disabled={isJobsLoading}
                  >
                    <FormControl>
                      <SelectTrigger className="h-12 bg-gray-50">
                        <SelectValue placeholder={isJobsLoading ? "Loading jobs..." : "Select a position"} />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {jobs?.map((job) => (
                        <SelectItem key={job.id} value={job.id.toString()}>
                          {job.title} - {job.location}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="years_experience"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Years of Healthcare Experience</FormLabel>
                  <FormControl>
                    <Input 
                      type="number" 
                      placeholder="e.g. 3" 
                      {...field} 
                      value={field.value ?? ""} 
                      className="h-12 bg-gray-50 w-full md:w-1/3" 
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="cover_message"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Why do you want to work in the UK?</FormLabel>
                  <FormDescription>
                    Briefly describe your healthcare background and motivation.
                  </FormDescription>
                  <FormControl>
                    <Textarea 
                      placeholder="I am a registered nurse with 4 years of experience in elderly care..." 
                      className="resize-none h-32 bg-gray-50" 
                      {...field} 
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="has_uk_visa"
              render={({ field }) => (
                <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4 bg-gray-50/50">
                  <FormControl>
                    <Checkbox
                      checked={field.value}
                      onCheckedChange={field.onChange}
                    />
                  </FormControl>
                  <div className="space-y-1 leading-none">
                    <FormLabel className="text-base">
                      I currently hold a valid UK Visa
                    </FormLabel>
                    <FormDescription>
                      Check this box if you already have the right to work in the UK. Leave unchecked if you require Tier 2 sponsorship.
                    </FormDescription>
                  </div>
                </FormItem>
              )}
            />

            <Button 
              type="submit" 
              size="lg" 
              className="w-full h-14 text-lg bg-accent hover:bg-accent/90 text-accent-foreground font-semibold"
              disabled={submitApplication.isPending}
            >
              {submitApplication.isPending ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Submitting Application...
                </>
              ) : (
                "Submit Application"
              )}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
