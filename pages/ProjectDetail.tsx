import React from "react";
import { Badge } from "../components/ui/badge";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "../components/ui/breadcrumb";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "../components/ui/tabs";

import { useState } from "react";
import { Link, useParams } from "react-router-dom";

export default function ProjectDetail() {
    const { projectId = "alpha" } = useParams()
    const [activeTab, setActiveTab] = useState("Overview")
    const columns = [
      { status: "To Do", tasks: [{ id: "t1", title: "Finalize copy", owner: "Maya" }, { id: "t2", title: "Create QA checklist", owner: "Noah" }] },
      { status: "In Progress", tasks: [{ id: "t3", title: "Refactor navigation", owner: "Avery" }] },
      { status: "Done", tasks: [{ id: "t4", title: "Kickoff alignment", owner: "Carla" }] },
    ]
  return (
   <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-6 md:px-6 min-w-0">
          <section className="space-y-4">
      <Breadcrumb>
      <BreadcrumbList>
      <BreadcrumbItem><BreadcrumbLink asChild><Link to="/projects">Projects</Link></BreadcrumbLink></BreadcrumbItem>
      <BreadcrumbSeparator />
      <BreadcrumbItem><BreadcrumbPage>Project {projectId}</BreadcrumbPage></BreadcrumbItem>
      </BreadcrumbList>
      </Breadcrumb>
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
      <div>
      <h1 className="text-2xl font-semibold">Website Revamp</h1>
      <p className="text-sm text-muted-foreground">Shared roadmap and delivery board for the next release.</p>
      </div>
      <div className="flex items-center gap-2">
      <Badge>In Progress</Badge>
      <Button asChild><Link to={`/projects/${projectId}/tasks/new`}>Add Task</Link></Button>
      </div>
      </div>
      <Tabs value={activeTab} onValueChange={setActiveTab}>
      <TabsList>
      <TabsTrigger value="Overview">Overview</TabsTrigger>
      <TabsTrigger value="Tasks">Tasks</TabsTrigger>
      <TabsTrigger value="Activity">Activity</TabsTrigger>
      </TabsList>
      </Tabs>
      </section>
  <section className="space-y-4">
      <h2 className="text-xl font-semibold">Tasks by status</h2>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
      {columns.map((column) => (
      <Card key={column.status}>
      <CardHeader><CardTitle className="flex items-center justify-between"><span>{column.status}</span><Badge variant="secondary">{column.tasks.length}</Badge></CardTitle></CardHeader>
      <CardContent className="space-y-3">
      {column.tasks.map((task) => (
      <div key={task.id} className="rounded-lg border p-3">
      <p className="font-medium">{task.title}</p>
      <p className="text-sm text-muted-foreground">Owner: {task.owner}</p>
      <Button asChild variant="link" className="h-auto p-0">
      <Link to={`/projects/${projectId}/tasks/${task.id}`}>Open task</Link>
      </Button>
      </div>
      ))}
      </CardContent>
      </Card>
      ))}
      </div>
      </section>
      </div>
    </div>
  );
}