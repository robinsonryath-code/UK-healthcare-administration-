import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { AlertCircle } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-gray-50 py-20 px-4">
      <div className="text-center max-w-md">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-red-100 text-accent mb-8">
          <AlertCircle className="w-10 h-10" />
        </div>
        
        <h1 className="font-serif text-4xl md:text-5xl font-bold text-primary mb-4">
          Page Not Found
        </h1>
        
        <p className="text-lg text-muted-foreground mb-8">
          The page you are looking for doesn't exist or has been moved. Let's get you back on track.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/">
            <Button size="lg" className="w-full sm:w-auto h-12 bg-primary hover:bg-primary/90 text-white">
              Return Home
            </Button>
          </Link>
          <Link href="/jobs">
            <Button size="lg" variant="outline" className="w-full sm:w-auto h-12 border-primary text-primary hover:bg-primary hover:text-white">
              View Available Jobs
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
