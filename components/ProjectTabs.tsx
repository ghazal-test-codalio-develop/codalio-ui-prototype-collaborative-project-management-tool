import { useState } from "react";
import { Tabs, TabsList, TabsTrigger } from "./ui/tabs";
export default function ProjectTabs() {
  const tabs = ["Overview", "Tasks", "Activity"]
  const [activeTab, setActiveTab] = useState("Overview")

  return (
    <div className="w-full">
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          {tabs.map((tab) => (
            <TabsTrigger key={tab} value={tab}>
              {tab}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>
    </div>
  )
}