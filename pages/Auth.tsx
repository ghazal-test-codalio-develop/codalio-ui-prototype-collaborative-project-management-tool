import React from "react";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";

import { useState } from "react";
import { Link } from "react-router-dom";

export default function Auth() {
    const [activeTab, setActiveTab] = useState("login")
  return (
   <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-8 md:px-6 min-w-0">
          <section className="flex justify-center">
      <div className="w-full max-w-md space-y-4">
      <h1 className="text-center text-2xl font-semibold">Authenticate</h1>
      <Tabs value={activeTab} onValueChange={setActiveTab}>
      <TabsList className="grid w-full grid-cols-2">
      <TabsTrigger value="login">Login</TabsTrigger>
      <TabsTrigger value="signup">Sign Up</TabsTrigger>
      </TabsList>
      <TabsContent value="login">
      <Card>
      <CardContent className="space-y-4 p-6">
      <p className="text-sm text-muted-foreground">Access your workspace and continue tracking team progress.</p>
      <Button asChild className="w-full">
      <Link to="/login">Continue to Login</Link>
      </Button>
      </CardContent>
      </Card>
      </TabsContent>
      <TabsContent value="signup">
      <Card>
      <CardContent className="space-y-4 p-6">
      <p className="text-sm text-muted-foreground">Create a new account and start organizing projects with your team.</p>
      <Button asChild className="w-full">
      <Link to="/signup">Create Account</Link>
      </Button>
      </CardContent>
      </Card>
      </TabsContent>
      </Tabs>
      </div>
      </section>
      </div>
    </div>
  );
}