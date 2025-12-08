import { Link } from "react-router-dom";
import { MapPin, FileText, Bell, Calendar, History, Navigation, IndianRupee, Clock, CheckCircle, Smartphone, Users, Plane } from "lucide-react";
import { Button } from "@/components/ui/button";

const farmerFeatures = [
  { icon: Calendar, text: "Book drone spray services instantly" },
  { icon: MapPin, text: "Track pilot location in real time" },
  { icon: FileText, text: "Access digital spray reports" },
  { icon: Bell, text: "Get booking notifications" },
  { icon: History, text: "View complete spray history" },
];

const pilotFeatures = [
  { icon: CheckCircle, text: "Accept spray requests nearby" },
  { icon: Navigation, text: "Navigate to farm locations" },
  { icon: FileText, text: "Record & submit spray data" },
  { icon: IndianRupee, text: "Track your earnings" },
  { icon: Clock, text: "Manage your availability" },
];

export function AppDownloadSection() {
  return (
    <section className="py-24 bg-background overflow-hidden">
      <div className="container">
        <div className="text-center mb-16">
          <span className="inline-block text-sm font-semibold text-primary uppercase tracking-wider mb-4">
            Mobile Apps
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Farm operations, now{" "}
            <span className="text-accent">inside your phone</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Two powerful apps designed for farmers and drone pilots - making precision agriculture accessible to everyone.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Farmer App Section */}
          <div className="bg-gradient-to-br from-primary/5 to-primary/10 rounded-3xl p-8 border border-primary/20">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-14 h-14 rounded-2xl bg-primary flex items-center justify-center">
                <Users className="w-7 h-7 text-primary-foreground" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-foreground">For Farmers</h3>
                <p className="text-muted-foreground text-sm">Atomik Farmer App</p>
              </div>
            </div>

            <p className="text-muted-foreground mb-6">
              Book drone spray services, track progress, and manage your farm operations seamlessly from your smartphone.
            </p>

            <div className="space-y-3 mb-8">
              {farmerFeatures.map((feature) => (
                <div
                  key={feature.text}
                  className="flex items-center gap-3 p-3 bg-background rounded-xl border border-border"
                >
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-sm font-medium text-foreground">{feature.text}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <Button variant="default" size="lg" asChild className="flex-1">
                <Link to="/download">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.523 15.341a.91.91 0 0 0-.545.258c-.133.132-.254.294-.363.487a3.976 3.976 0 0 0-.294.643 4.4 4.4 0 0 0-.182.705c-.034.213-.054.405-.063.576a2.23 2.23 0 0 0 .018.402.666.666 0 0 0 .09.267c.045.07.108.113.19.127a.575.575 0 0 0 .309-.054c.11-.05.228-.127.353-.228.125-.102.254-.223.386-.363.133-.14.263-.296.39-.467.127-.17.248-.351.363-.545.114-.193.217-.392.308-.596a4.1 4.1 0 0 0 .218-.576c.05-.177.082-.334.1-.471a1.57 1.57 0 0 0 .008-.336.575.575 0 0 0-.081-.236.356.356 0 0 0-.182-.154.592.592 0 0 0-.281-.045c-.12.008-.257.044-.409.108a2.24 2.24 0 0 0-.333.153zM3.018 15.1l4.318 7.478c.11.193.276.29.5.29h8.327c.224 0 .39-.097.5-.29l4.318-7.478c.11-.19.11-.39 0-.58L16.664 7.04a.57.57 0 0 0-.5-.29H7.836a.57.57 0 0 0-.5.29L3.018 14.52c-.11.19-.11.39 0 .58z"/>
                  </svg>
                  Download Android
                </Link>
              </Button>
              <Button variant="outline" size="lg" disabled className="flex-1 opacity-60">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                </svg>
                iOS Coming Soon
              </Button>
            </div>
          </div>

          {/* Pilot App Section */}
          <div className="bg-gradient-to-br from-secondary/5 to-secondary/10 rounded-3xl p-8 border border-secondary/20">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-14 h-14 rounded-2xl bg-secondary flex items-center justify-center">
                <Plane className="w-7 h-7 text-secondary-foreground" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-foreground">For Pilots</h3>
                <p className="text-muted-foreground text-sm">Atomik Pilot App</p>
              </div>
            </div>

            <p className="text-muted-foreground mb-6">
              Accept spray requests, navigate to locations, record data, and track your earnings - all in one powerful app.
            </p>

            <div className="space-y-3 mb-8">
              {pilotFeatures.map((feature) => (
                <div
                  key={feature.text}
                  className="flex items-center gap-3 p-3 bg-background rounded-xl border border-border"
                >
                  <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-5 h-5 text-secondary" />
                  </div>
                  <span className="text-sm font-medium text-foreground">{feature.text}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <Button variant="secondary" size="lg" asChild className="flex-1">
                <Link to="/download">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.523 15.341a.91.91 0 0 0-.545.258c-.133.132-.254.294-.363.487a3.976 3.976 0 0 0-.294.643 4.4 4.4 0 0 0-.182.705c-.034.213-.054.405-.063.576a2.23 2.23 0 0 0 .018.402.666.666 0 0 0 .09.267c.045.07.108.113.19.127a.575.575 0 0 0 .309-.054c.11-.05.228-.127.353-.228.125-.102.254-.223.386-.363.133-.14.263-.296.39-.467.127-.17.248-.351.363-.545.114-.193.217-.392.308-.596a4.1 4.1 0 0 0 .218-.576c.05-.177.082-.334.1-.471a1.57 1.57 0 0 0 .008-.336.575.575 0 0 0-.081-.236.356.356 0 0 0-.182-.154.592.592 0 0 0-.281-.045c-.12.008-.257.044-.409.108a2.24 2.24 0 0 0-.333.153zM3.018 15.1l4.318 7.478c.11.193.276.29.5.29h8.327c.224 0 .39-.097.5-.29l4.318-7.478c.11-.19.11-.39 0-.58L16.664 7.04a.57.57 0 0 0-.5-.29H7.836a.57.57 0 0 0-.5.29L3.018 14.52c-.11.19-.11.39 0 .58z"/>
                  </svg>
                  Download Android
                </Link>
              </Button>
              <Button variant="outline" size="lg" disabled className="flex-1 opacity-60">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                </svg>
                iOS Coming Soon
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
