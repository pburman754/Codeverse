import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { LiveProvider, LiveEditor, LiveError, LivePreview } from "react-live";
import { themes } from "prism-react-renderer";
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Play, Layout, TerminalIcon } from "lucide-react";

const projectSnippets = {
    "1": `// E-Commerce Simple Setup
function App() {
  const [cartCount, setCartCount] = React.useState(0);
  
  return (
    <div style={{ padding: '2rem', fontFamily: 'system-ui, sans-serif', color: '#fff', background: '#09090b', minHeight: '100vh' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #333', paddingBottom: '1rem' }}>
        <h1 style={{ margin: 0 }}>CodeVerse Store 🛍️</h1>
        <div style={{ background: '#2563eb', padding: '0.5rem 1rem', borderRadius: '8px', fontWeight: 'bold' }}>
          Cart: {cartCount}
        </div>
      </header>
      
      <div style={{ marginTop: '2rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
        {[1, 2, 3].map(item => (
          <div key={item} style={{ border: '1px solid #333', padding: '1rem', borderRadius: '12px', background: '#18181b' }}>
            <div style={{ height: '100px', background: '#27272a', borderRadius: '8px', marginBottom: '1rem' }} />
            <h3>Awesome Product {item}</h3>
            <p style={{ color: '#a1a1aa' }}>$99.99</p>
            <button 
              onClick={() => setCartCount(c => c + 1)}
              style={{ width: '100%', padding: '0.5rem', background: '#fff', color: '#000', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

render(<App />)`,
    "2": `// Task Management App
function App() {
  const [tasks, setTasks] = React.useState([
    { id: 1, text: "Learn React Live", done: true },
    { id: 2, text: "Build CodeVerse Projects", done: false }
  ]);
  const [input, setInput] = React.useState("");

  const toggle = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, done: !t.done } : t));
  }

  return (
    <div style={{ padding: '2rem', fontFamily: 'system-ui', color: '#fff', background: '#000', minHeight: '100vh' }}>
      <h1 style={{ marginBottom: '2rem' }}>Task Manager ✨</h1>
      
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
        <input 
          value={input} 
          onChange={e => setInput(e.target.value)} 
          placeholder="New Task..." 
          style={{ flex: 1, padding: '0.75rem', background: '#18181b', border: '1px solid #333', color: '#fff', borderRadius: '8px' }}
        />
        <button 
          onClick={() => { if(input) { setTasks([...tasks, { id: Date.now(), text: input, done: false }]); setInput(''); } }}
          style={{ padding: '0.75rem 1.5rem', background: '#2563eb', color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}
        >
          Add
        </button>
      </div>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        {tasks.map((t) => (
          <div key={t.id} style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', background: '#18181b', borderRadius: '8px', border: '1px solid #333' }}>
            <input type="checkbox" checked={t.done} onChange={() => toggle(t.id)} style={{ width: '20px', height: '20px' }} />
            <span style={{ textDecoration: t.done ? 'line-through' : 'none', color: t.done ? '#a1a1aa' : '#fff', fontSize: '1.1rem' }}>
              {t.text}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

render(<App />)`,
    "3": `// Empty Project Starter
function App() {
  return (
    <div style={{ padding: '2rem', fontFamily: 'system-ui', color: '#fff', background: '#09090b', minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
      <h1 style={{ background: 'linear-gradient(to right, #3b82f6, #8b5cf6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', fontSize: '3rem' }}>
        Live React Playground
      </h1>
      <p style={{ color: '#a1a1aa', fontSize: '1.2rem', marginTop: '1rem' }}>
        Edit the code on the left to see hot-reloaded changes here!
      </p>
    </div>
  );
}

render(<App />)`
};

export default function ProjectWorkspace() {
    const { id } = useParams();
    const navigate = useNavigate();
    
    // Fallback to empty project if ID isn't 1 or 2
    const snippet = projectSnippets[id] || projectSnippets["3"];
    const [code, setCode] = useState(snippet);

    return (
        <div className="h-[calc(100vh-4rem)] bg-background flex flex-col overflow-hidden">
            {/* Header */}
            <header className="h-14 border-b border-border flex items-center justify-between px-6 bg-card flex-shrink-0 z-10 w-full">
                <div className="flex items-center gap-4">
                    <Button variant="ghost" size="icon" onClick={() => navigate("/projects")} className="text-muted-foreground hover:text-primary">
                        <ArrowLeft className="h-5 w-5" />
                    </Button>
                    <div className="flex items-center gap-2">
                        <Layout className="h-4 w-4 text-purple-500" />
                        <span className="font-bold tracking-tight text-sm">Web Sandbox</span>
                    </div>
                </div>
                <div>
                    <Button size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold">
                        <Play className="h-3 w-3 mr-2" /> Share Code
                    </Button>
                </div>
            </header>

            <div className="flex-1 overflow-hidden p-2">
                <LiveProvider code={code} noInline={true} theme={themes.vsDark}>
                    <ResizablePanelGroup direction="horizontal" className="h-full gap-2 rounded-xl border border-border shadow-sm overflow-hidden bg-card">
                        
                        {/* IDE Panel */}
                        <ResizablePanel defaultSize={50} minSize={30} className="bg-[#1e1e1e] flex flex-col relative h-full">
                            <div className="h-8 border-b border-[#333] bg-[#2d2d2d] flex items-center px-4">
                                <TerminalIcon className="h-3 w-3 text-muted-foreground mr-2" />
                                <span className="text-xs text-muted-foreground font-mono">App.jsx</span>
                            </div>
                            <div className="flex-1 overflow-y-auto custom-scrollbar relative">
                                <LiveEditor
                                    onChange={setCode}
                                    style={{
                                        fontFamily: '"Fira Code", monospace',
                                        fontSize: 14,
                                        backgroundColor: 'transparent',
                                        minHeight: '100%',
                                        padding: '1rem',
                                    }}
                                />
                            </div>
                        </ResizablePanel>

                        <ResizableHandle className="w-1 bg-border/50 hover:bg-purple-500 transition-colors" />

                        {/* Preview Panel */}
                        <ResizablePanel defaultSize={50} minSize={30} className="bg-black relative overflow-hidden flex flex-col">
                            <div className="h-8 border-b border-[#333] bg-[#1a1a1a] flex items-center px-4 justify-between">
                                <div className="flex gap-1.5">
                                    <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
                                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
                                    <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
                                </div>
                                <span className="text-xs text-muted-foreground font-mono flex items-center gap-2">
                                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" /> Live Preview
                                </span>
                            </div>
                            <div className="flex-1 relative overflow-hidden bg-black text-white">
                                <LivePreview className="w-full h-full overflow-y-auto" />
                                <div className="absolute bottom-4 left-4 right-4 z-50 pointer-events-none">
                                    <LiveError className="bg-red-950/90 border border-red-500/50 text-red-400 p-4 rounded-lg font-mono text-sm shadow-xl whitespace-pre-wrap pointer-events-auto max-h-[200px] overflow-y-auto backdrop-blur-md" />
                                </div>
                            </div>
                        </ResizablePanel>
                    </ResizablePanelGroup>
                </LiveProvider>
            </div>
        </div>
    );
}
