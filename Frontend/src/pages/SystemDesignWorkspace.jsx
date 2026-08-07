import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Excalidraw } from "@excalidraw/excalidraw";
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Save, Share2, Server } from "lucide-react";

// Mock Data structure for the Case Studies
const caseStudyDetails = {
    "cs-1": {
        title: "Design a URL Shortener",
        difficulty: "Easy",
        description: "Design a service like TinyURL that takes a long URL and generates a short, unique alias. When users access the short link, they should be redirected to the original long URL.",
        requirements: [
            "Given a long URL, generate a shorter and unique alias (e.g., bit.ly/3x8D).",
            "When users access a short link, redirect them to the original URL.",
            "The system should be highly available. Redirection is the core feature.",
            "URL redirection should happen in real-time with minimal latency."
        ],
        capacity: [
            "Traffic: 30M new short URLs generated per month.",
            "Reads: 3B redirections per month (100:1 read/write ratio).",
            "Storage: 1.8B records over 5 years. Assuming 500 bytes per record, total storage needed is ~1TB.",
            "Bandwidth: 15 Mbps for writes, 1.5 Gbps for reads."
        ]
    },
    "cs-2": {
        title: "Design Instagram / News Feed",
        difficulty: "Medium",
        description: "Design a photo-sharing application and news feed generation system similar to Instagram.",
        requirements: [
            "Users can upload photos and view photos they have uploaded.",
            "Users can follow other users.",
            "Users can view a timeline (News Feed) consisting of top photos from all the users they follow.",
            "System must be highly read-heavy."
        ],
        capacity: [
            "Traffic: 1M photo uploads per day. 100M views per day.",
            "Storage: Assuming 2MB per photo. 2TB/day. Over 10 years, ~7.3PB of storage.",
            "Bandwidth: 25MB/s incoming, 2.5GB/s outgoing."
        ]
    },
    "cs-3": {
        title: "Design a Chat Application",
        difficulty: "Medium",
        description: "Design a global real-time chat application like WhatsApp or Messenger.",
        requirements: [
            "Support 1-on-1 chatting between users.",
            "Support presence tracking (Online/Offline status).",
            "Messages should be delivered with minimum latency.",
            "Messages shouldn't be lost if a user disconnects.",
            "Support persistent chat history."
        ],
        capacity: [
            "Traffic: 50M Daily Active Users (DAU), each sending 40 messages/day. Total 2B messages/day.",
            "Storage: 2B * 100 bytes = 200 GB/day. ~73 TB/year.",
            "Connections: 50M concurrent WebSockets open."
        ]
    },
    "cs-not-found": {
        title: "Generic System Design",
        difficulty: "Varies",
        description: "Use this blank canvas to design any distributed system layout.",
        requirements: ["Identify functional and non-functional requirements."],
        capacity: ["Estimate Traffic, Storage, and Bandwidth constraints."]
    }
};

export default function SystemDesignWorkspace() {
    const { id } = useParams();
    const navigate = useNavigate();
    const data = caseStudyDetails[id] || caseStudyDetails["cs-not-found"];

    const [excalidrawAPI, setExcalidrawAPI] = useState(null);

    // Provide a dark theme for Excalidraw to match the SaaS look
    const renderExcalidraw = () => {
        return (
            <Excalidraw
                excalidrawAPI={(api) => setExcalidrawAPI(api)}
                theme="dark"
                UIOptions={{
                    canvasActions: { loadScene: false, export: true, saveAsImage: true }
                }}
            />
        );
    };

    return (
        <div className="h-[calc(100vh-4rem)] bg-background flex flex-col overflow-hidden">
            {/* Toolbar Header */}
            <header className="h-14 border-b border-border flex items-center justify-between px-6 bg-card flex-shrink-0 z-10">
                <div className="flex items-center gap-4">
                    <Button variant="ghost" size="icon" onClick={() => navigate("/system-design")} className="text-muted-foreground hover:text-primary">
                        <ArrowLeft className="h-5 w-5" />
                    </Button>
                    <div className="flex items-center gap-2">
                        <Server className="h-4 w-4 text-cyan-500" />
                        <span className="font-bold tracking-tight text-sm">Design Board</span>
                    </div>
                </div>

                <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm" className="h-8 border-border">
                        <Share2 className="h-3 w-3 mr-2" /> Share
                    </Button>
                    <Button variant="default" size="sm" className="h-8 bg-primary text-primary-foreground font-semibold">
                        <Save className="h-3 w-3 mr-2" /> Save Architecture
                    </Button>
                </div>
            </header>

            <div className="flex-1 overflow-hidden p-2">
                <ResizablePanelGroup direction="horizontal" className="h-full gap-2 rounded-xl border border-border shadow-sm overflow-hidden bg-card">
                    {/* Prompt Left Panel */}
                    <ResizablePanel defaultSize={25} minSize={20} className="bg-card flex flex-col h-full">
                        <div className="p-5 border-b border-border bg-secondary/20">
                            <h1 className="text-xl font-bold mb-2">{data.title}</h1>
                            <Badge className={
                                data.difficulty === "Easy" ? "bg-green-500/10 text-green-500 border-green-500/20" :
                                    data.difficulty === "Medium" ? "bg-yellow-500/10 text-yellow-500 border-yellow-500/20" :
                                        "bg-red-500/10 text-red-500 border-red-500/20"
                            }>
                                {data.difficulty}
                            </Badge>
                        </div>
                        <div className="flex-1 overflow-y-auto p-5 custom-scrollbar space-y-6">
                            <section>
                                <h3 className="text-sm font-bold uppercase text-muted-foreground tracking-wider mb-2">Problem Statement</h3>
                                <p className="text-sm leading-relaxed whitespace-pre-wrap text-foreground/90">{data.description}</p>
                            </section>

                            <section>
                                <h3 className="text-sm font-bold uppercase tracking-wider mb-2 text-primary">Requirements</h3>
                                <ul className="list-disc list-inside text-sm space-y-1.5 text-foreground/80">
                                    {data.requirements.map((req, i) => (
                                        <li key={i} className="leading-relaxed">{req}</li>
                                    ))}
                                </ul>
                            </section>

                            <section>
                                <h3 className="text-sm font-bold uppercase tracking-wider mb-2 text-cyan-500">Capacity Estimates</h3>
                                <ul className="list-disc list-inside text-sm space-y-1.5 text-foreground/80">
                                    {data.capacity.map((cap, i) => (
                                        <li key={i} className="leading-relaxed font-mono text-xs">{cap}</li>
                                    ))}
                                </ul>
                            </section>
                        </div>
                    </ResizablePanel>

                    <ResizableHandle className="w-1 bg-border/50 hover:bg-primary transition-colors" />

                    {/* Excalidraw Right Panel */}
                    <ResizablePanel defaultSize={75} minSize={40} className="relative bg-[#121212] overflow-hidden">
                        {renderExcalidraw()}
                    </ResizablePanel>
                </ResizablePanelGroup>
            </div>
        </div>
    );
}
