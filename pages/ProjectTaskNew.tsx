import React from "react";
import { Button } from "../components/ui/button";
import { Calendar } from "../components/ui/calendar";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "../components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Textarea } from "../components/ui/textarea";

import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";
import { useState } from "react";
import { useParams } from "react-router-dom";

export default function ProjectTaskNew() {
    const { projectId = "alpha" } = useParams()
    const [dueDate, setDueDate] = useState()
    const [form, setForm] = useState({ title: "", description: "", assignee: "", priority: "Medium", status: "To Do" })
    const handleSubmit = (event) => {
      event.preventDefault()
      window.alert(`Task created for project ${projectId}`)
    }
  return (
   <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-6 md:px-6 min-w-0">
          <section className="max-w-2xl">
      <Card>
      <CardHeader><CardTitle>Add task</CardTitle></CardHeader>
      <CardContent>
      <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2"><Label htmlFor="title">Title</Label><Input id="title" value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} required /></div>
      <div className="space-y-2"><Label htmlFor="description">Description</Label><Textarea id="description" value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} /></div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <div className="space-y-2">
      <Label>Assignee</Label>
      <Select value={form.assignee} onValueChange={(value) => setForm({ ...form, assignee: value })}>
      <SelectTrigger><SelectValue placeholder="Choose assignee" /></SelectTrigger>
      <SelectContent><SelectItem value="avery">Avery</SelectItem><SelectItem value="maya">Maya</SelectItem><SelectItem value="noah">Noah</SelectItem></SelectContent>
      </Select>
      </div>
      <div className="space-y-2">
      <Label>Priority</Label>
      <Select value={form.priority} onValueChange={(value) => setForm({ ...form, priority: value })}>
      <SelectTrigger><SelectValue /></SelectTrigger>
      <SelectContent><SelectItem value="Low">Low</SelectItem><SelectItem value="Medium">Medium</SelectItem><SelectItem value="High">High</SelectItem></SelectContent>
      </Select>
      </div>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <div className="space-y-2">
      <Label>Status</Label>
      <Select value={form.status} onValueChange={(value) => setForm({ ...form, status: value })}>
      <SelectTrigger><SelectValue /></SelectTrigger>
      <SelectContent><SelectItem value="To Do">To Do</SelectItem><SelectItem value="In Progress">In Progress</SelectItem><SelectItem value="Done">Done</SelectItem></SelectContent>
      </Select>
      </div>
      <div className="space-y-2">
      <Label>Due date</Label>
      <Popover>
      <PopoverTrigger asChild>
      <Button type="button" variant="outline" className="w-full justify-start text-left font-normal">
      <CalendarIcon className="mr-2 size-4" />
      {dueDate ? format(dueDate, "PPP") : "Pick a date"}
      </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="start">
      <Calendar mode="single" selected={dueDate} onSelect={setDueDate} />
      </PopoverContent>
      </Popover>
      </div>
      </div>
      <Button type="submit">Create Task</Button>
      </form>
      </CardContent>
      </Card>
      </section>
      </div>
    </div>
  );
}