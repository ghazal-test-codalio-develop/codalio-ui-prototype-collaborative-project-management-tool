import React from "react";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Progress } from "../components/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";

import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

export default function Projects() {
    const [search, setSearch] = useState("")
    const [sortBy, setSortBy] = useState("recent")
    const sample = ["Website Revamp", "Mobile App", "Customer Portal", "Marketing Site"]
    const countLabel = useMemo(() => {
      const matching = sample.filter((project) => project.toLowerCase().includes(search.toLowerCase())).length
      const sortText = sortBy === "recent" ? "recently updated" : sortBy
      return `${matching} project${matching === 1 ? "" : "s"} found · sorted by ${sortText}`
    }, [sample, search, sortBy])
    const projects = [
      { id: "alpha", name: "Website Revamp", description: "Refresh landing and conversion funnels.", progress: 72, health: "On Track", image: "/images/ui-prototype/2125547.jpg" },
      { id: "beta", name: "Mobile App", description: "Sprint for push notifications and onboarding.", progress: 48, health: "At Risk", image: "/images/ui-prototype/2125547.jpg" },
      { id: "gamma", name: "Customer Portal", description: "Deliver searchable knowledge base.", progress: 86, health: "On Track", image: "/images/ui-prototype/2125547.jpg" },
      { id: "delta", name: "Analytics Migration", description: "Switch reporting pipelines and dashboards.", progress: 59, health: "On Track", image: "/images/ui-prototype/2125547.jpg" },
      { id: "epsilon", name: "Internal Wiki", description: "Consolidate process documentation.", progress: 34, health: "At Risk", image: "/images/ui-prototype/2125547.jpg" },
      { id: "zeta", name: "Hiring Pipeline", description: "Coordinate interviews and scorecards.", progress: 67, health: "On Track", image: "/images/ui-prototype/2125547.jpg" },
    ]
  return (
   <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-6 md:px-6 min-w-0">
          <section className="space-y-3">
      <h1 className="text-2xl font-semibold">Projects</h1>
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
      <div className="flex w-full flex-col gap-2 sm:flex-row">
      <Input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search projects" className="sm:max-w-xs" />
      <Select value={sortBy} onValueChange={setSortBy}>
      <SelectTrigger className="sm:w-[200px]"><SelectValue /></SelectTrigger>
      <SelectContent>
      <SelectItem value="recent">Recently updated</SelectItem>
      <SelectItem value="name">Name</SelectItem>
      <SelectItem value="due">Due date</SelectItem>
      </SelectContent>
      </Select>
      </div>
      <Button asChild><Link to="/projects/new">Create Project</Link></Button>
      </div>
      <p className="text-sm text-muted-foreground">{countLabel}</p>
      </section>
  <section className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
      {projects.map((project) => (
      <Card key={project.id} className="overflow-hidden shadow-sm">
      <img src={project.image} alt={project.name} className="h-36 w-full object-cover" />
      <CardHeader>
      <div className="flex items-center justify-between gap-2">
      <CardTitle className="text-lg">{project.name}</CardTitle>
      <Badge variant={project.health === "At Risk" ? "destructive" : "secondary"}>{project.health}</Badge>
      </div>
      <CardDescription>{project.description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
      <div>
      <div className="mb-1 flex justify-between text-sm text-muted-foreground"><span>Progress</span><span>{project.progress}%</span></div>
      <Progress value={project.progress} />
      </div>
      <Button asChild className="w-full"><Link to={`/projects/${project.id}`}>Open Project</Link></Button>
      </CardContent>
      </Card>
      ))}
      </section>
      </div>
    </div>
  );
}