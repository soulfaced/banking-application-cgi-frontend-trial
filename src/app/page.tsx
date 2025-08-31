import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Landmark, Smartphone, ShieldCheck, Bot } from 'lucide-react';
import Logo from '@/components/logo';

export default function Home() {
  const features = [
    {
      icon: <Landmark className="h-8 w-8 text-primary" />,
      title: 'Easy Account Management',
      description: 'Open savings or term accounts in minutes. Manage your finances with a clear and simple interface.',
    },
    {
      icon: <Smartphone className="h-8 w-8 text-primary" />,
      title: 'Seamless Transactions',
      description: 'Deposit, withdraw, and transfer funds effortlessly. Your balance updates in real-time, anytime, anywhere.',
    },
    {
      icon: <Bot className="h-8 w-8 text-primary" />,
      title: 'AI-Powered Insights',
      description: 'Get smart summaries of your spending patterns and savings trends to make informed financial decisions.',
    },
    {
      icon: <ShieldCheck className="h-8 w-8 text-primary" />,
      title: 'Secure & Reliable',
      description: 'Your security is our priority. We use top-tier encryption and security protocols to protect your data.',
    },
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-sm">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
          <Logo />
          <div className="space-x-2">
            <Button variant="ghost" asChild>
              <Link href="/login">Log In</Link>
            </Button>
            <Button asChild>
              <Link href="/signup">Sign Up</Link>
            </Button>
          </div>
        </div>
      </header>
      <main className="flex-1">
        <section className="container mx-auto px-4 py-16 text-center md:py-24 lg:py-32">
          <h1 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
            Your Financial Future,{' '}
            <span className="text-primary">Redefined.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground md:text-xl">
            Experience modern banking with Web Bank. Secure, intuitive, and
            designed for you.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Button size="lg" asChild>
              <Link href="/signup">Get Started</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="#features">Learn More</Link>
            </Button>
          </div>
        </section>

        <section id="features" className="bg-secondary py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
                Features Built for You
              </h2>
              <p className="mt-4 text-muted-foreground">
                Everything you need to manage your finances effectively.
              </p>
            </div>
            <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="rounded-lg border bg-card p-6 text-center shadow-sm"
                >
                  <div className="flex justify-center">{feature.icon}</div>
                  <h3 className="mt-4 text-xl font-semibold text-card-foreground">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="container mx-auto grid items-center gap-8 px-4 py-16 md:grid-cols-2 md:py-24">
          <div className="order-2 md:order-1">
            <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              Take Control of Your Money
            </h2>
            <p className="mt-4 text-muted-foreground">
              Our intuitive platform makes it easy to track your accounts,
              manage beneficiaries, and stay on top of your financial goals.
            </p>
            <Button className="mt-6" asChild>
              <Link href="/signup">Create an Account</Link>
            </Button>
          </div>
          <div className="order-1 md:order-2">
            <Image
              src="https://picsum.photos/600/400"
              alt="Web Bank Dashboard"
              width={600}
              height={400}
              className="rounded-lg shadow-xl"
              data-ai-hint="dashboard finance"
            />
          </div>
        </section>
      </main>

      <footer className="border-t bg-secondary">
        <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 py-6 sm:flex-row">
          <Logo />
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Web Bank. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
