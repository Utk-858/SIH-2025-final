import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Smartphone, Bot, ServerCog } from "lucide-react";

export function HowItWorks() {
  const steps = [
    {
      icon: <Smartphone className="h-10 w-10 text-primary" />,
      title: "1. Guided Capture",
      description: "Step-by-step recording of tests with timers, AR overlays, and voice prompts in 10+ languages via the mobile app."
    },
    {
      icon: <Bot className="h-10 w-10 text-primary" />,
      title: "2. On-Device Verification",
      description: "Our TALENTSCAN-AI agent runs locally to extract keypoints, count reps, and detect cheating without an internet connection."
    },
    {
      icon: <ServerCog className="h-10 w-10 text-primary" />,
      title: "3. Secure Sync & Audit",
      description: "Encrypted results are synced to Firebase. Cloud Functions verify data integrity before storing it for analysis."
    }
  ];

  return (
    <section id="how-it-works" className="w-full py-12 md:py-24 lg:py-32 bg-secondary scroll-mt-20">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">How It Works</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              A simple, secure, and scalable process from capture to insight.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-3 lg:max-w-none mt-12">
          {steps.map((step, index) => (
            <Card key={index} className="flex flex-col items-center text-center p-6 transition-transform transform hover:-translate-y-2">
              <CardHeader className="items-center">
                {step.icon}
                <CardTitle className="mt-4">{step.title}</CardTitle>
              </CardHeader>
              <CardDescription>{step.description}</CardDescription>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
