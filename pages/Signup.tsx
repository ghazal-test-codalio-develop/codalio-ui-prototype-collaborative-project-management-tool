import React from "react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Checkbox } from "../components/ui/checkbox";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";

import { useState } from "react";
import { Link } from "react-router-dom";

export default function Signup() {
    const [form, setForm] = useState({ name: "", email: "", password: "", confirmPassword: "" })
    const [acceptedTerms, setAcceptedTerms] = useState(false)
    const handleSubmit = (event) => {
      event.preventDefault()
      window.alert(`Welcome, ${form.name || "teammate"}! Your demo account has been created.`)
    }
  return (
   <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-8 md:px-6 min-w-0">
          <section className="flex justify-center">
      <Card className="w-full max-w-lg">
      <CardHeader>
      <CardTitle>Create account</CardTitle>
      <CardDescription>Set up your workspace in under a minute.</CardDescription>
      </CardHeader>
      <CardContent>
      <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
      <Label htmlFor="name">Full name</Label>
      <Input id="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
      </div>
      <div className="space-y-2">
      <Label htmlFor="email">Email</Label>
      <Input id="email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
      </div>
      <div className="space-y-2">
      <Label htmlFor="password">Password</Label>
      <Input id="password" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
      </div>
      <div className="space-y-2">
      <Label htmlFor="confirm">Confirm password</Label>
      <Input id="confirm" type="password" value={form.confirmPassword} onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })} required />
      </div>
      <div className="flex items-start gap-2">
      <Checkbox id="terms" checked={acceptedTerms} onCheckedChange={(value) => setAcceptedTerms(value === true)} />
      <Label htmlFor="terms" className="text-sm font-normal text-muted-foreground">I agree to the terms and collaboration guidelines.</Label>
      </div>
      <Button type="submit" className="w-full" disabled={!acceptedTerms}>Create Account</Button>
      <p className="text-center text-sm text-muted-foreground">
      Already have an account? <Link to="/login" className="text-primary underline">Login</Link>
      </p>
      </form>
      </CardContent>
      </Card>
      </section>
      </div>
    </div>
  );
}