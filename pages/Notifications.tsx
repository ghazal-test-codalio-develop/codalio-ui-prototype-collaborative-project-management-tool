import React from "react";
import { Avatar, AvatarFallback } from "../components/ui/avatar";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "../components/ui/tabs";

import { useMemo, useState } from "react";

export default function Notifications() {
    const [activeFilter, setActiveFilter] = useState("all")
    const markAllRead = () => {
      window.alert("All notifications marked as read")
    }
    const [notificationFilter] = useState("all")
    const [notifications, setNotifications] = useState([
      { id: "n1", type: "assignments", actor: "Maya", title: "New task assigned", message: "Design sign-up empty state", read: false },
      { id: "n2", type: "mentions", actor: "Avery", title: "You were mentioned", message: "Can you review acceptance criteria?", read: false },
      { id: "n3", type: "assignments", actor: "Carla", title: "Deadline changed", message: "Website revamp moved to Friday", read: true },
    ])
    const filteredNotifications = useMemo(() => {
      if (notificationFilter === "all") return notifications
      return notifications.filter((item) => item.type === notificationFilter)
    }, [notificationFilter, notifications])
    const toggleRead = (id) => {
      setNotifications((prev) => prev.map((item) => (item.id === id ? { ...item, read: !item.read } : item)))
    }
  return (
   <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-6 md:px-6 min-w-0">
          <section className="space-y-3">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
      <h1 className="text-2xl font-semibold">Notifications</h1>
      <Button variant="outline" onClick={markAllRead}>Mark all read</Button>
      </div>
      <Tabs value={activeFilter} onValueChange={setActiveFilter}>
      <TabsList>
      <TabsTrigger value="all">All</TabsTrigger>
      <TabsTrigger value="assignments">Assignments</TabsTrigger>
      <TabsTrigger value="mentions">Mentions</TabsTrigger>
      </TabsList>
      </Tabs>
      </section>
  <section className="space-y-3">
      {filteredNotifications.length === 0 ? (
      <Card><CardContent className="p-6 text-sm text-muted-foreground">You're all caught up!</CardContent></Card>
      ) : (
      filteredNotifications.map((item) => (
      <Card key={item.id} className={item.read ? "" : "border-primary/40"}>
      <CardContent className="flex flex-col gap-3 p-4 sm:flex-row sm:items-start sm:justify-between">
      <div className="flex min-w-0 gap-3">
      <Avatar><AvatarFallback>{item.actor.slice(0, 2).toUpperCase()}</AvatarFallback></Avatar>
      <div className="space-y-1">
      <div className="flex items-center gap-2">
      <p className="font-medium">{item.title}</p>
      {!item.read ? <Badge>New</Badge> : null}
      </div>
      <p className="text-sm text-muted-foreground">{item.message}</p>
      </div>
      </div>
      <div className="flex gap-2">
      <Button size="sm" variant="outline" onClick={() => toggleRead(item.id)}>
      {item.read ? "Mark unread" : "Mark read"}
      </Button>
      <Button size="sm" variant="ghost">Open</Button>
      </div>
      </CardContent>
      </Card>
      ))
      )}
      </section>
      </div>
    </div>
  );
}