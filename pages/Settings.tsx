import React from "react";
import { Avatar, AvatarFallback } from "../components/ui/avatar";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Switch } from "../components/ui/switch";
import { Textarea } from "../components/ui/textarea";

import { useState } from "react";

export default function Settings() {
    const [profile, setProfile] = useState({
      display_name: "Carla PM",
      email: "carla@collabpm.dev",
      timezone: "UTC-05:00",
      email_notifications: true,
      mention_notifications: true,
    })
    const handleProfileSubmit = (event) => {
      event.preventDefault()
      window.alert("Profile preferences saved")
    }
    const [feedback, setFeedback] = useState("")
    const handleFeedbackSubmit = (event) => {
      event.preventDefault()
      if (!feedback.trim()) return
      window.alert("Thanks for your feedback!")
      setFeedback("")
    }
  return (
   <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-6 md:px-6 min-w-0">
          <section className="max-w-2xl">
      <Card>
      <CardHeader><CardTitle>Profile & preferences</CardTitle></CardHeader>
      <CardContent>
      <form onSubmit={handleProfileSubmit} className="space-y-4">
      <div className="flex items-center gap-3">
      <Avatar className="size-10"><AvatarFallback>CP</AvatarFallback></Avatar>
      <div><p className="font-medium">Carla PM</p><p className="text-sm text-muted-foreground">Workspace administrator</p></div>
      </div>
      <div className="space-y-2"><Label htmlFor="display">Display name</Label><Input id="display" value={profile.display_name} onChange={(event) => setProfile({ ...profile, display_name: event.target.value })} /></div>
      <div className="space-y-2"><Label htmlFor="email">Email</Label><Input id="email" type="email" value={profile.email} onChange={(event) => setProfile({ ...profile, email: event.target.value })} /></div>
      <div className="space-y-2"><Label htmlFor="timezone">Timezone</Label><Input id="timezone" value={profile.timezone} onChange={(event) => setProfile({ ...profile, timezone: event.target.value })} /></div>
      <div className="flex items-center justify-between rounded-lg border p-3">
      <div><p className="font-medium">Email notifications</p><p className="text-sm text-muted-foreground">Get updates on assignments.</p></div>
      <Switch checked={profile.email_notifications} onCheckedChange={(value) => setProfile({ ...profile, email_notifications: value })} />
      </div>
      <div className="flex items-center justify-between rounded-lg border p-3">
      <div><p className="font-medium">Mention notifications</p><p className="text-sm text-muted-foreground">Alert me when someone tags me.</p></div>
      <Switch checked={profile.mention_notifications} onCheckedChange={(value) => setProfile({ ...profile, mention_notifications: value })} />
      </div>
      <Button type="submit">Save Changes</Button>
      </form>
      </CardContent>
      </Card>
      </section>
  <section className="max-w-2xl">
      <Card>
      <CardHeader><CardTitle>Product feedback</CardTitle></CardHeader>
      <CardContent>
      <form onSubmit={handleFeedbackSubmit} className="space-y-3">
      <Textarea value={feedback} onChange={(event) => setFeedback(event.target.value)} placeholder="Share what would make collaboration easier for your team" className="min-h-28" />
      <Button type="submit">Submit Feedback</Button>
      </form>
      </CardContent>
      </Card>
      </section>
      </div>
    </div>
  );
}