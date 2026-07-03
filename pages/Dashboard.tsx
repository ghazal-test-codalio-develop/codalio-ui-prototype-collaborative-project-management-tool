import React from "react";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "../components/ui/tabs";

import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

export default function Dashboard() {
    const [search, setSearch] = useState("")
    const [statusFilter, setStatusFilter] = useState("all")
    const sampleTasks = [
      { title: "Wireframe dashboard", status: "todo" },
      { title: "Prepare sprint planning", status: "inprogress" },
      { title: "Review API docs", status: "done" },
      { title: "Update onboarding flow", status: "inprogress" },
    ]
    const filteredCount = useMemo(() => {
      return sampleTasks.filter((task) => {
        const statusMatch = statusFilter === "all" || task.status === statusFilter
        const searchMatch = task.title.toLowerCase().includes(search.toLowerCase())
        return statusMatch && searchMatch
      }).length
    }, [sampleTasks, search, statusFilter])
    const [activeStatus, setActiveStatus] = useState("todo")
    const [tasks, setTasks] = useState([
      { id: "t1", title: "Define MVP scope", owner: "Avery", priority: "High", status: "todo" },
      { id: "t2", title: "Design login screen", owner: "Maya", priority: "Medium", status: "todo" },
      { id: "t3", title: "Integrate notifications", owner: "Liam", priority: "High", status: "inprogress" },
      { id: "t4", title: "QA regression", owner: "Noah", priority: "Low", status: "done" },
    ])
    const visibleTasks = useMemo(() => tasks.filter((task) => task.status === activeStatus), [activeStatus, tasks])
    const moveForward = (taskId) => {
      setTasks((prev) =>
        prev.map((task) => {
          if (task.id !== taskId) return task
          if (task.status === "todo") return { ...task, status: "inprogress" }
          if (task.status === "inprogress") return { ...task, status: "done" }
          return task
        })
      )
    }
  return (
   <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-6 md:px-6 min-w-0">
          <section className="space-y-3">
      <h1 className="text-2xl font-semibold">Overview</h1>
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex w-full flex-col gap-2 md:flex-row">
      <Input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search tasks..." className="md:max-w-xs" />
      <Select value={statusFilter} onValueChange={setStatusFilter}>
      <SelectTrigger className="md:w-[180px]"><SelectValue placeholder="Status" /></SelectTrigger>
      <SelectContent>
      <SelectItem value="all">All statuses</SelectItem>
      <SelectItem value="todo">To Do</SelectItem>
      <SelectItem value="inprogress">In Progress</SelectItem>
      <SelectItem value="done">Done</SelectItem>
      </SelectContent>
      </Select>
      </div>
      <div className="flex gap-2">
      <Button asChild><Link to="/projects/new">Create Project</Link></Button>
      <Button asChild variant="outline"><Link to="/projects/alpha/tasks/new">Add Task</Link></Button>
      </div>
      </div>
      <p className="text-sm text-muted-foreground">Showing {filteredCount} task{filteredCount === 1 ? "" : "s"} matching your filters.</p>
      </section>
  <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {[
      { label: "Open Tasks", value: 18, trend: "+3 this week" },
      { label: "In Progress", value: 7, trend: "2 blocked" },
      { label: "Completed", value: 42, trend: "+11 this week" },
      { label: "Overdue", value: 3, trend: "Needs attention" },
      ].map((metric) => (
      <Card key={metric.label} className="shadow-sm">
      <CardHeader className="flex flex-row items-start justify-between space-y-0">
      <CardTitle className="text-sm text-muted-foreground">{metric.label}</CardTitle>
      <Badge variant={metric.label === "Overdue" ? "destructive" : "secondary"}>{metric.trend}</Badge>
      </CardHeader>
      <CardContent>
      <p className="text-3xl font-semibold">{metric.value}</p>
      </CardContent>
      </Card>
      ))}
      </section>
  <section className="space-y-4">
      <h2 className="text-xl font-semibold">Task board snapshot</h2>
      <Tabs value={activeStatus} onValueChange={setActiveStatus}>
      <TabsList>
      <TabsTrigger value="todo">To Do</TabsTrigger>
      <TabsTrigger value="inprogress">In Progress</TabsTrigger>
      <TabsTrigger value="done">Done</TabsTrigger>
      </TabsList>
      </Tabs>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
      {visibleTasks.map((task) => (
      <Card key={task.id} className="shadow-sm">
      <CardContent className="space-y-3 p-4">
      <div className="flex items-start justify-between gap-3">
      <p className="font-medium">{task.title}</p>
      <Badge variant="outline">{task.priority}</Badge>
      </div>
      <p className="text-sm text-muted-foreground">Owner: {task.owner}</p>
      <Button size="sm" variant="secondary" onClick={() => moveForward(task.id)}>
      {task.status === "done" ? "Done" : "Move forward"}
      </Button>
      </CardContent>
      </Card>
      ))}
      </div>
      </section>
      </div>
    </div>
  );
}