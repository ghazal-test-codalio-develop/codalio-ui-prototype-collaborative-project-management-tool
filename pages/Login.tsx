import React from "react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";

import { useState } from "react";
import { Link } from "react-router-dom";

export default function Login() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const handleSubmit = (event) => {
      event.preventDefault()
      window.alert(`Logged in as ${email}`)
    }
  return (
   <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-8 md:px-6 min-w-0">
          <section className="flex justify-center">
      <Card className="w-full max-w-md">
      <CardHeader>
      <CardTitle>Welcome back</CardTitle>
      <CardDescription>Log in to continue managing your team work.</CardDescription>
      </CardHeader>
      <CardContent>
      <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
      <Label htmlFor="email">Email</Label>
      <Input id="email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
      </div>
      <div className="space-y-2">
      <Label htmlFor="password">Password</Label>
      <Input id="password" type="password" value={password} onChange={(event) => setPassword(event.target.value)} required />
      </div>
      <Button type="submit" className="w-full">Login</Button>
      <p className="text-center text-sm text-muted-foreground">
      Need an account? <Link to="/signup" className="text-primary underline">Sign up</Link>
      </p>
      </form>
      </CardContent>
      </Card>
      </section>
      </div>
    </div>
  );
}