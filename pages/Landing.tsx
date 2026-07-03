import React from "react";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";

import { Bell, ListChecks, MessageSquare, UserPlus } from "lucide-react";
import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-8 md:px-6 min-w-0">
          <section className="grid grid-cols-1 gap-6 rounded-xl bg-primary p-8 text-primary-foreground shadow-md lg:grid-cols-2 lg:items-center">
      <div>
      <Badge variant="secondary" className="bg-primary-foreground/15 text-primary-foreground">Collaborative Project Management</Badge>
      <h1 className="mt-4 text-3xl font-semibold leading-tight md:text-4xl">Manage projects together, without the chaos</h1>
      <p className="mt-3 max-w-xl text-primary-foreground/90">Plan work, assign tasks, track progress, and collaborate in one clear workspace.</p>
      <div className="mt-6 flex flex-wrap gap-3">
      <Button asChild variant="secondary">
      <Link to="/signup">Start Free</Link>
      </Button>
      <Button asChild variant="outline" className="border-primary-foreground/40 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground">
      <Link to="/dashboard">View Dashboard</Link>
      </Button>
      </div>
      </div>
      <img
      src="/images/ui-prototype/2847508.jpg"
      alt="Team collaborating around a table"
      className="h-64 w-full rounded-lg object-cover"
      />
      </section>
  <section className="space-y-4">
      <h2 className="text-2xl font-semibold text-foreground">Built for fast-moving teams</h2>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      {[
      { title: "Task Assignment", description: "Assign owners, priorities, and due dates in seconds.", icon: UserPlus },
      { title: "Status Tracking", description: "Track To Do, In Progress, and Done with clarity.", icon: ListChecks },
      { title: "Comments & Mentions", description: "Collaborate directly on tasks with @mentions.", icon: MessageSquare },
      { title: "Notifications", description: "Stay updated on assignments and mentions.", icon: Bell },
      ].map((feature) => (
      <Card key={feature.title} className="shadow-sm">
      <CardHeader>
      <feature.icon className="mb-2 size-5 text-primary" />
      <CardTitle>{feature.title}</CardTitle>
      <CardDescription>{feature.description}</CardDescription>
      </CardHeader>
      <CardContent />
      </Card>
      ))}
      </div>
      </section>
  <section>
      <Card className="border bg-card shadow-sm">
      <CardContent className="flex flex-col gap-4 p-6 md:flex-row md:items-center md:justify-between">
      <h3 className="text-xl font-semibold">Bring your team’s work into one place</h3>
      <Button asChild>
      <Link to="/projects/new">Create Your First Project</Link>
      </Button>
      </CardContent>
      </Card>
      </section>
      </div>
    </div>
  );
}