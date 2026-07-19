import { useState, useMemo } from "react";
import { Link } from "wouter";
import { useListJobs, getListJobsQueryKey } from "@workspace/api-client-react";
import { MapPin, PoundSterling, Clock, Search, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function Jobs() {
  const { data: jobs, isLoading } = useListJobs({
    query: { queryKey: getListJobsQueryKey() }
  });

  const [searchTerm, setSearchTerm] = useState("");
  const [locationFilter, setLocationFilter] = useState<string>("all");

  const locations = useMemo(() => {
    if (!jobs) return [];
    const locs = new Set(jobs.map(job => job.location));
    return Array.from(locs).sort();
  }, [jobs]);

  const filteredJobs = useMemo(() => {
    if (!jobs) return [];
    return jobs.filter(job => {
      const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                           job.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesLocation = locationFilter === "all" || job.location === locationFilter;
      return matchesSearch && matchesLocation;
    });
  }, [jobs, searchTerm, locationFilter]);

  return (
    <div className="min-h-screen bg-gray-50 pt-8 pb-24">
      {/* Header */}
      <div className="bg-primary text-primary-foreground py-16 mb-8">
        <div className="container mx-auto px-4 md:px-8 text-center max-w-3xl">
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-6">Available Healthcare Positions</h1>
          <p className="text-lg text-primary-foreground/80 leading-relaxed font-light">
            Browse our current openings across the UK. All positions include Tier 2 Visa sponsorship and full relocation support for qualified candidates.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-8">
        {/* Filters */}
        <Card className="mb-8 border-none shadow-md">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
                <Input 
                  placeholder="Search job titles or keywords..." 
                  className="pl-10 h-12 text-base bg-gray-50 border-gray-200"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <div className="w-full md:w-64 relative">
                <Select value={locationFilter} onValueChange={setLocationFilter}>
                  <SelectTrigger className="h-12 text-base bg-gray-50 border-gray-200">
                    <div className="flex items-center gap-2">
                      <Filter className="w-4 h-4 text-muted-foreground" />
                      <SelectValue placeholder="All Locations" />
                    </div>
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Locations</SelectItem>
                    {locations.map(loc => (
                      <SelectItem key={loc} value={loc}>{loc}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Job List */}
        <div className="space-y-4">
          {isLoading ? (
            // Loading Skeletons
            Array.from({ length: 4 }).map((_, i) => (
              <Card key={i} className="border-none shadow-sm animate-pulse h-48 bg-white">
                <CardContent className="h-full" />
              </Card>
            ))
          ) : filteredJobs.length > 0 ? (
            <>
              <div className="text-sm font-medium text-muted-foreground mb-4 pl-1">
                Showing {filteredJobs.length} position{filteredJobs.length !== 1 ? 's' : ''}
              </div>
              
              {filteredJobs.map((job) => (
                <Card key={job.id} className="border-none shadow-sm hover:shadow-md transition-shadow bg-white overflow-hidden group">
                  <div className="flex flex-col md:flex-row">
                    <div className="p-6 md:p-8 flex-1">
                      <div className="flex flex-wrap gap-2 mb-3">
                        <Badge variant="secondary" className="bg-blue-50 text-primary font-medium hover:bg-blue-100">
                          {job.employment_type}
                        </Badge>
                        {job.visa_sponsorship && (
                          <Badge variant="outline" className="border-secondary text-secondary-foreground bg-secondary/10">
                            Visa Sponsored
                          </Badge>
                        )}
                      </div>
                      
                      <h2 className="font-serif text-2xl font-bold text-primary mb-4 group-hover:text-accent transition-colors">
                        <Link href={`/jobs/${job.id}`}>{job.title}</Link>
                      </h2>
                      
                      <div className="flex flex-wrap gap-y-3 gap-x-8 text-muted-foreground">
                        <div className="flex items-center gap-2">
                          <MapPin className="w-5 h-5 text-primary/50" />
                          <span className="font-medium">{job.location}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <PoundSterling className="w-5 h-5 text-primary/50" />
                          <span>£{job.salary_min.toLocaleString()} - £{job.salary_max.toLocaleString()} / year</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="w-5 h-5 text-primary/50" />
                          <span>{job.hours_per_week} hours / week</span>
                        </div>
                      </div>
                      
                      <p className="mt-6 text-muted-foreground line-clamp-2 max-w-4xl">
                        {job.description}
                      </p>
                    </div>
                    
                    <div className="bg-gray-50/80 p-6 md:p-8 md:w-64 flex flex-col justify-center border-t md:border-t-0 md:border-l border-gray-100">
                      <Link href={`/jobs/${job.id}`} className="w-full">
                        <Button className="w-full h-12 bg-primary hover:bg-primary/90 text-white font-medium">
                          View Details
                        </Button>
                      </Link>
                    </div>
                  </div>
                </Card>
              ))}
            </>
          ) : (
            <Card className="border-none shadow-sm bg-white text-center py-16">
              <CardContent>
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="w-8 h-8 text-muted-foreground/50" />
                </div>
                <h3 className="text-xl font-serif font-bold text-primary mb-2">No positions found</h3>
                <p className="text-muted-foreground mb-6">We couldn't find any jobs matching your current filters.</p>
                <Button 
                  variant="outline" 
                  onClick={() => {
                    setSearchTerm("");
                    setLocationFilter("all");
                  }}
                >
                  Clear Filters
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
