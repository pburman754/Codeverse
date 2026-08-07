"use client";

import { useState, useEffect } from "react";
import Editor from "@monaco-editor/react";
import { useAuth } from "@/context/AuthContext";
import { API_BASE_URL } from "@/config";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Play, CheckCircle2, RotateCcw, Swords, X, Trophy } from "lucide-react";
import { Progress } from "@/components/ui/progress";

export function BattleArena({ matchData, socket, onLeave }) {
    const { token } = useAuth();
    const { roomId, problemId, opponent } = matchData;
    
    const [problem, setProblem] = useState(null);
    const [boilerplate, setBoilerplate] = useState({});
    const [selectedLanguage, setSelectedLanguage] = useState("python");
    const [code, setCode] = useState("");
    
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [output, setOutput] = useState(null);
    
    const [myProgress, setMyProgress] = useState(0);
    const [opponentProgress, setOpponentProgress] = useState(0);
    const [matchResult, setMatchResult] = useState(null); // { message, isWinner }

    useEffect(() => {
        const fetchProblem = async () => {
            try {
                const response = await fetch(`${API_BASE_URL}/api/problems/${problemId}`);
                if (!response.ok) throw new Error("Failed to fetch problem");
                const data = await response.json();
                setProblem(data);
                setBoilerplate(data.boilerplateCode || {});
                setCode(data.boilerplateCode["python"] || "");
            } catch (error) {
                console.error("Error fetching problem:", error);
            }
        };
        fetchProblem();

        socket.on("opponent_progress", ({ passedCount, totalCount }) => {
            const pct = Math.floor((passedCount / totalCount) * 100);
            setOpponentProgress(pct);
        });

        socket.on("match_over", ({ winnerSocketId, message }) => {
            // If my socket ID matches the winnerSocketId, I won!
            const isWinner = winnerSocketId === socket.id;
            setMatchResult({ message, isWinner });
        });

        return () => {
            socket.off("opponent_progress");
            socket.off("match_over");
        };
    }, [problemId, socket]);

    const handleSubmit = async () => {
        setIsSubmitting(true);
        try {
            const response = await fetch(`${API_BASE_URL}/api/problems/${problemId}/submit`, {
                method: "POST",
                headers: { 
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify({ code, language: selectedLanguage })
            });

            const result = await response.json();
            
            if (result.results) {
                const passedCount = result.results.filter(r => r.passed).length;
                const totalCount = result.results.length;
                const percentage = Math.floor((passedCount / totalCount) * 100);
                
                setMyProgress(percentage);

                // Broadcast progress to opponent
                socket.emit("sync_progress", { roomId, passedCount, totalCount });

                if (result.passed) {
                    socket.emit("match_victory", { roomId });
                }

                setOutput(`Passed ${passedCount}/${totalCount} test cases`);
            }
        } catch (error) {
            console.error("Submit error:", error);
            setOutput("Execution failed");
        } finally {
            setIsSubmitting(false);
        }
    };

    if (!problem) {
        return <div className="flex h-[calc(100vh-4rem)] items-center justify-center p-8 text-muted-foreground animate-pulse">Loading Arena...</div>;
    }

    return (
        <div className="h-[calc(100vh-4rem)] bg-background flex flex-col overflow-hidden">
            {/* Match Header */}
            <header className="h-16 border-b border-border flex items-center justify-between px-6 bg-card flex-shrink-0 animate-in slide-in-from-top duration-500">
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 bg-red-500/10 text-red-500 px-3 py-1.5 rounded-full border border-red-500/20">
                        <Swords className="h-4 w-4" />
                        <span className="font-bold uppercase tracking-wider text-xs">Live Battle</span>
                    </div>
                </div>
                
                {/* Scoreboard */}
                <div className="flex items-center gap-8 w-1/3">
                    <div className="flex-1 flex flex-col items-end gap-1">
                        <span className="text-xs font-bold font-mono text-primary">YOU</span>
                        <Progress value={myProgress} className="h-2 w-full bg-secondary" indicatorColor="bg-primary" />
                    </div>
                    <div className="text-xl font-black italic text-muted-foreground pb-2">VS</div>
                    <div className="flex-1 flex flex-col items-start gap-1">
                        <span className="text-xs font-bold font-mono text-red-500">{opponent?.name?.toUpperCase() || "OPPONENT"}</span>
                        <Progress value={opponentProgress} className="h-2 w-full bg-secondary" indicatorColor="bg-red-500" />
                    </div>
                </div>

                <div>
                    <Button variant="ghost" size="sm" onClick={() => { socket.emit("forfeit_match", { roomId }); onLeave(); }} className="text-muted-foreground hover:text-red-500">
                        <X className="h-4 w-4 mr-2" /> Forfeit
                    </Button>
                </div>
            </header>

            {/* Victory/Defeat Overlay */}
            {matchResult && (
                <div className="absolute inset-0 z-50 bg-background/80 backdrop-blur-sm flex items-center justify-center animate-in fade-in duration-500">
                    <div className="bg-card border border-border rounded-xl p-8 max-w-md w-full text-center shadow-2xl flex flex-col items-center">
                        {matchResult.isWinner ? (
                            <div className="bg-yellow-500/20 p-4 rounded-full mb-4">
                                <Trophy className="h-12 w-12 text-yellow-500" />
                            </div>
                        ) : (
                            <div className="bg-red-500/20 p-4 rounded-full mb-4">
                                <span className="text-4xl">💀</span>
                            </div>
                        )}
                        <h2 className="text-2xl font-black mb-2">{matchResult.isWinner ? "VICTORY!" : "DEFEAT!"}</h2>
                        <p className="text-muted-foreground mb-6">{matchResult.message}</p>
                        <Button className="w-full bg-primary hover:bg-primary/90" onClick={onLeave}>
                            Return to Queue
                        </Button>
                    </div>
                </div>
            )}

            <div className="flex-1 overflow-hidden p-2">
                <ResizablePanelGroup direction="horizontal" className="h-full gap-2">
                    {/* Problem Description */}
                    <ResizablePanel defaultSize={30} minSize={20} className="bg-card rounded-xl border border-border overflow-hidden flex flex-col shadow-sm">
                        <div className="p-4 border-b border-border bg-card">
                            <h1 className="text-xl font-bold mb-2">{problem.title}</h1>
                            <Badge className="bg-yellow-500/10 text-yellow-500 border-yellow-500/20">{problem.difficulty}</Badge>
                        </div>
                        <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
                            <div className="prose prose-invert prose-sm max-w-none">
                                <p className="whitespace-pre-wrap">{problem.description}</p>
                            </div>
                        </div>
                    </ResizablePanel>

                    <ResizableHandle className="w-2 bg-transparent" />

                    {/* Code Editor */}
                    <ResizablePanel defaultSize={70} minSize={30} className="bg-card rounded-xl border border-border overflow-hidden shadow-sm">
                        <div className="h-full flex flex-col">
                            <div className="flex items-center justify-between px-3 py-2 border-b border-border bg-secondary/10">
                                <Select value={selectedLanguage} onValueChange={(val) => { setSelectedLanguage(val); setCode(boilerplate[val]); }}>
                                    <SelectTrigger className="w-[120px] h-8 bg-transparent border-none">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="python">Python</SelectItem>
                                        <SelectItem value="javascript">JavaScript</SelectItem>
                                        <SelectItem value="cpp">C++</SelectItem>
                                        <SelectItem value="java">Java</SelectItem>
                                    </SelectContent>
                                </Select>
                                <Button variant="ghost" size="sm" onClick={() => setCode(boilerplate[selectedLanguage])} className="h-8 w-8 p-0 text-muted-foreground border border-border">
                                    <RotateCcw className="h-4 w-4" />
                                </Button>
                            </div>

                            <div className="flex-1 relative bg-[#1e1e1e]">
                                <Editor
                                    height="100%"
                                    defaultLanguage="python"
                                    language={selectedLanguage === 'cpp' ? 'cpp' : selectedLanguage}
                                    theme="vs-dark"
                                    value={code}
                                    onChange={(v) => setCode(v || "")}
                                    options={{ minimap: { enabled: false }, fontSize: 14 }}
                                />
                            </div>

                            <div className="p-3 border-t border-border bg-card flex justify-between items-center">
                                <span className={output?.includes('Passed') ? 'text-green-500 font-mono text-sm tracking-tight' : 'text-red-500 font-mono text-sm tracking-tight'}>
                                    {output || "Ready"}
                                </span>
                                <Button onClick={handleSubmit} disabled={isSubmitting || matchResult} className="bg-primary text-primary-foreground font-black tracking-wide">
                                    {isSubmitting ? "Testing..." : "SUBMIT"}
                                </Button>
                            </div>
                        </div>
                    </ResizablePanel>
                </ResizablePanelGroup>
            </div>
        </div>
    );
}
