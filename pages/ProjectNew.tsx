import React from "react";
import { Button } from "../components/ui/button";
import { Calendar } from "../components/ui/calendar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "../components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Textarea } from "../components/ui/textarea";

import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";
import { useState } from "react";

export default function ProjectNew() {
    const [deadline, setDeadline] = useState()
    const [form, setForm] = useState({ name: "", description: "", owner: "", visibility: "Team" })
    const handleSubmit = (event) => {
      event.preventDefault()
      window.alert(`Project \"${form.name || "Untitled"}\" created in preview`)
    }
  return (
   <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-6 md:px-6 min-w-0">
          <section className="max-w-2xl">
      <Card>
      <CardHeader>
      <CardTitle>Create new project</CardTitle>
      <CardDescription>Capture essentials and invite your team later.</CardDescription>
      </CardHeader>
      <CardContent>
      <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2"><Label htmlFor="name">Project name</Label><Input id="name" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} required /></div>
      <div className="space-y-2"><Label htmlFor="description">Description</Label><Textarea id="description" value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} /></div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <div className="space-y-2">
      <Label>Owner</Label>
      <Select value={form.owner} onValueChange={(value) => setForm({ ...form, owner: value })}>
      <SelectTrigger><SelectValue placeholder="Select owner" /></SelectTrigger>
      <SelectContent><SelectItem value="carla">Carla</SelectItem><SelectItem value="avery">Avery</SelectItem><SelectItem value="maya">Maya</SelectItem></SelectContent>
      </Select>
      </div>
      <div className="space-y-2">
      <Label>Visibility</Label>
      <Select value={form.visibility} onValueChange={(value) => setForm({ ...form, visibility: value })}>
      <SelectTrigger><SelectValue /></SelectTrigger>
      <SelectContent><SelectItem value="Team">Team</SelectItem><SelectItem value="Private">Private</SelectItem></SelectContent>
      </Select>
      </div>
      </div>
      <div className="space-y-2">
      <Label>Deadline</Label>
      <Popover>
      <PopoverTrigger asChild>
      <Button type="button" variant="outline" className="w-full justify-start text-left font-normal">
      <CalendarIcon className="mr-2 size-4" />
      {deadline ? format(deadline, "PPP") : "Set a deadline"}
      </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="start">
      <Calendar mode="single" selected={deadline} onSelect={setDeadline} />
      </PopoverContent>
      </Popover>
      </div>
      <Button type="submit">Create Project</Button>
      </form>
      </CardContent>
      </Card>
      </section>
      </div>
    </div>
  );
}