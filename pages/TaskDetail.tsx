import React from "react";
import { Avatar, AvatarFallback } from "../components/ui/avatar";
import { Badge } from "../components/ui/badge";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "../components/ui/breadcrumb";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Separator } from "../components/ui/separator";
import { Textarea } from "../components/ui/textarea";

import { useState } from "react";
import { Link, useParams } from "react-router-dom";

export default function TaskDetail() {
    const { projectId = "alpha", taskId = "task-1" } = useParams()
    const [status, setStatus] = useState("In Progress")
    const [priority, setPriority] = useState("High")
    const [draft, setDraft] = useState("")
    const [comments, setComments] = useState([
      { id: "c1", author: "Carla", message: "Please include API assumptions before planning.", mention: "avery" },
      { id: "c2", author: "Avery", message: "Got it, sharing updated notes by EOD.", mention: null },
    ])
    const handleSubmit = (event) => {
      event.preventDefault()
      if (!draft.trim()) return
      setComments((prev) => [{ id: `c${prev.length + 1}`, author: "You", message: draft, mention: null }, ...prev])
      setDraft("")
    }
  return (
   <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-6 md:px-6 min-w-0">
          <section className="space-y-4">
      <Breadcrumb>
      <BreadcrumbList>
      <BreadcrumbItem><BreadcrumbLink asChild><Link to="/projects">Projects</Link></BreadcrumbLink></BreadcrumbItem>
      <BreadcrumbSeparator />
      <BreadcrumbItem><BreadcrumbLink asChild><Link to={`/projects/${projectId}`}>Project</Link></BreadcrumbLink></BreadcrumbItem>
      <BreadcrumbSeparator />
      <BreadcrumbItem><BreadcrumbPage>Task {taskId}</BreadcrumbPage></BreadcrumbItem>
      </BreadcrumbList>
      </Breadcrumb>
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
      <div>
      <h1 className="text-2xl font-semibold">Finalize sprint backlog</h1>
      <p className="text-sm text-muted-foreground">Task #{taskId} · Keep work visible and accountable.</p>
      </div>
      <div className="flex items-center gap-2">
      <Badge>{priority}</Badge>
      <Badge variant="secondary">{status}</Badge>
      </div>
      </div>
      <div className="flex flex-wrap gap-2">
      <Select value={status} onValueChange={setStatus}>
      <SelectTrigger className="w-[180px]"><SelectValue /></SelectTrigger>
      <SelectContent>
      <SelectItem value="To Do">To Do</SelectItem>
      <SelectItem value="In Progress">In Progress</SelectItem>
      <SelectItem value="Done">Done</SelectItem>
      </SelectContent>
      </Select>
      <Select value={priority} onValueChange={setPriority}>
      <SelectTrigger className="w-[180px]"><SelectValue /></SelectTrigger>
      <SelectContent>
      <SelectItem value="Low">Low</SelectItem>
      <SelectItem value="Medium">Medium</SelectItem>
      <SelectItem value="High">High</SelectItem>
      </SelectContent>
      </Select>
      <Button variant="outline" onClick={() => window.alert("Changes synced in preview")}>Save changes</Button>
      </div>
      </section>
  <section className="grid grid-cols-1 gap-4 lg:grid-cols-3">
      <Card className="lg:col-span-2">
      <CardHeader><CardTitle>Task details</CardTitle></CardHeader>
      <CardContent className="space-y-4 text-sm text-muted-foreground">
      <p>Align engineering and design on stories, acceptance criteria, and release scope before sprint kickoff.</p>
      <Separator />
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      <div><p className="font-medium text-foreground">Due date</p><p>Mar 28, 2026</p></div>
      <div><p className="font-medium text-foreground">Project</p><p>Website Revamp</p></div>
      <div><p className="font-medium text-foreground">Estimate</p><p>8 points</p></div>
      <div><p className="font-medium text-foreground">Reporter</p><p>Carla PM</p></div>
      </div>
      </CardContent>
      </Card>
      <Card>
      <CardHeader><CardTitle>Assignee</CardTitle></CardHeader>
      <CardContent className="flex items-center gap-3">
      <Avatar><AvatarFallback>AM</AvatarFallback></Avatar>
      <div><p className="font-medium">Avery Moore</p><p className="text-sm text-muted-foreground">Frontend Engineer</p></div>
      </CardContent>
      </Card>
      </section>
  <section className="space-y-4">
      <h2 className="text-xl font-semibold">Comments</h2>
      <Card>
      <CardContent className="space-y-4 p-4">
      {comments.map((comment) => (
      <div key={comment.id} className="flex gap-3 rounded-lg border p-3">
      <Avatar><AvatarFallback>{comment.author.slice(0, 2).toUpperCase()}</AvatarFallback></Avatar>
      <div className="min-w-0 flex-1 space-y-2">
      <div className="flex flex-wrap items-center gap-2">
      <p className="font-medium">{comment.author}</p>
      {comment.mention ? <Badge variant="secondary">@{comment.mention}</Badge> : null}
      </div>
      <p className="text-sm text-muted-foreground">{comment.message}</p>
      </div>
      </div>
      ))}
      <form onSubmit={handleSubmit} className="space-y-3">
      <Textarea value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="Add a comment and @mention teammates" />
      <Button type="submit">Post Comment</Button>
      </form>
      </CardContent>
      </Card>
      </section>
      </div>
    </div>
  );
}