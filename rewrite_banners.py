import re

with open("src/components/Account/BannerPicker.tsx", "r", encoding="utf-8") as f:
    content = f.read()

# We will completely replace the banners array with a new set of purely graphic banners.
new_banners = """const banners: BannerDef[] = [
    // ── MALE THEMES ──────────────────────────────────────────────────────────
    {
        id: 'tech-m-1',
        label: 'Cyber Grid',
        role: 'Tech · Male',
        category: 'tech-male',
        renderStyle: { background: '#0a0a0a', position: 'relative', overflow: 'hidden' },
        renderContent: (
            <div className="absolute inset-0">
                <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'linear-gradient(#00FF41 1px, transparent 1px), linear-gradient(90deg, #00FF41 1px, transparent 1px)', backgroundSize: '15px 15px' }} />
                <div className="absolute bottom-[-20%] left-[-10%] w-[120%] h-[60%] bg-green-500/10 blur-[40px] rounded-full" />
            </div>
        ),
    },
    {
        id: 'tech-m-2',
        label: 'Dark Matter',
        role: 'Tech · Male',
        category: 'tech-male',
        renderStyle: { background: 'radial-gradient(circle at 50% 50%, #1a1a2e 0%, #000 100%)', position: 'relative', overflow: 'hidden' },
        renderContent: (
            <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-[150%] h-[150%] border-4 border-blue-500/10 rounded-full absolute" />
                <div className="w-[100%] h-[100%] border-2 border-blue-400/20 rounded-full absolute" />
                <div className="w-[50%] h-[50%] bg-blue-500/10 blur-xl rounded-full absolute" />
            </div>
        ),
    },
    {
        id: 'tech-m-3',
        label: 'Circuit Layer',
        role: 'Tech · Male',
        category: 'tech-male',
        renderStyle: { background: '#111827', position: 'relative', overflow: 'hidden' },
        renderContent: (
            <div className="absolute inset-0">
                <svg className="absolute w-[200%] h-[200%] -top-1/2 -left-1/2 opacity-20" viewBox="0 0 100 100">
                    <path d="M0,50 L30,50 L40,20 L60,80 L70,50 L100,50" stroke="#f97316" strokeWidth="1" fill="none"/>
                    <circle cx="30" cy="50" r="2" fill="#f97316"/>
                    <circle cx="70" cy="50" r="2" fill="#f97316"/>
                </svg>
                <div className="absolute top-0 right-0 w-24 h-24 bg-orange-500/10 blur-2xl rounded-full" />
            </div>
        ),
    },
    {
        id: 'nontech-m-1',
        label: 'Midnight Velvet',
        role: 'Non-Tech · Male',
        category: 'nontech-male',
        renderStyle: { background: 'linear-gradient(135deg, #1f1c2c 0%, #928dab 100%)', position: 'relative', overflow: 'hidden' },
        renderContent: (
            <div className="absolute inset-0">
                <div className="absolute -left-10 -top-10 w-40 h-40 bg-white/10 rounded-full blur-2xl" />
                <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-black/20 rounded-full blur-2xl" />
                <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/30 to-transparent mix-blend-overlay rotate-[15deg]" />
            </div>
        ),
    },
    {
        id: 'nontech-m-2',
        label: 'Bronze Echo',
        role: 'Non-Tech · Male',
        category: 'nontech-male',
        renderStyle: { background: '#1e1b18', position: 'relative', overflow: 'hidden' },
        renderContent: (
            <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-[120%] h-px bg-amber-600/30 rotate-12" />
                <div className="absolute w-[120%] h-px bg-amber-600/30 -rotate-12" />
                <div className="absolute w-16 h-16 bg-amber-500/5 rounded border border-amber-600/20 rotate-45" />
            </div>
        ),
    },
    {
        id: 'nontech-m-3',
        label: 'Concrete Slate',
        role: 'Non-Tech · Male',
        category: 'nontech-male',
        renderStyle: { background: '#1e293b', position: 'relative', overflow: 'hidden' },
        renderContent: (
            <div className="absolute inset-0 flex items-end">
                <div className="w-1/3 h-1/2 bg-slate-900/40 rounded-tr-3xl" />
                <div className="w-1/3 h-[80%] bg-slate-800/40 rounded-t-3xl" />
                <div className="w-1/3 h-3/4 bg-slate-700/40 rounded-tl-3xl" />
            </div>
        ),
    },
    
    // ── FEMALE THEMES ────────────────────────────────────────────────────────
    {
        id: 'tech-f-1',
        label: 'Aura Hex',
        role: 'Tech · Female',
        category: 'tech-female',
        renderStyle: { background: 'linear-gradient(to right, #4facfe 0%, #00f2fe 100%)', position: 'relative', overflow: 'hidden' },
        renderContent: (
            <div className="absolute inset-0 flex items-center justify-center">
                <div className="absolute w-[150%] h-[150%] bg-white/20 blur-2xl rounded-full" />
                <div className="w-24 h-24 border-4 border-white/50 rounded-tl-xl rounded-br-xl rotate-45" />
                <div className="absolute w-16 h-16 border-2 border-white/30 rounded-tl-xl rounded-br-xl -rotate-45" />
            </div>
        ),
    },
    {
        id: 'tech-f-2',
        label: 'Neon Pink Syntax',
        role: 'Tech · Female',
        category: 'tech-female',
        renderStyle: { background: '#1a0b1c', position: 'relative', overflow: 'hidden' },
        renderContent: (
            <div className="absolute inset-0">
                <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#ff00a0 1px, transparent 1px)', backgroundSize: '15px 15px' }} />
                <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-pink-900/30 to-transparent" />
                <div className="absolute top-1/2 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-pink-400 to-transparent shadow-[0_0_15px_#ff00a0]" />
            </div>
        ),
    },
    {
        id: 'tech-f-3',
        label: 'Soft UI Data',
        role: 'Tech · Female',
        category: 'tech-female',
        renderStyle: { background: '#f8fafc', position: 'relative', overflow: 'hidden' },
        renderContent: (
            <div className="absolute inset-0 overflow-hidden flex items-center justify-around px-4">
                <div className="w-12 h-32 bg-gradient-to-b from-rose-100 to-teal-100 rounded-full opacity-60 mix-blend-multiply" />
                <div className="w-12 h-24 bg-gradient-to-b from-blue-100 to-violet-100 rounded-full opacity-60 mix-blend-multiply translate-y-4" />
                <div className="w-12 h-40 bg-gradient-to-b from-amber-100 to-orange-100 rounded-full opacity-60 mix-blend-multiply -translate-y-4" />
            </div>
        ),
    },
    {
        id: 'nontech-f-1',
        label: 'Rose Gold Minimal',
        role: 'Non-Tech · Female',
        category: 'nontech-female',
        renderStyle: { background: '#f5e6e8', position: 'relative', overflow: 'hidden' },
        renderContent: (
            <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-[200%] h-48 bg-white/40 rotate-[15deg] mix-blend-soft-light" />
                <div className="absolute w-[200%] h-24 bg-[#d5a6bd]/20 -rotate-[10deg] mix-blend-multiply" />
            </div>
        ),
    },
    {
        id: 'nontech-f-2',
        label: 'Earthy Boho',
        role: 'Non-Tech · Female',
        category: 'nontech-female',
        renderStyle: { background: '#e3d5ca', position: 'relative', overflow: 'hidden' },
        renderContent: (
            <div className="absolute inset-0">
                <div className="absolute -left-12 -top-12 w-48 h-48 bg-[#d6ce93] rounded-full mix-blend-multiply opacity-50 blur-xl" />
                <div className="absolute -right-12 -bottom-12 w-64 h-64 bg-[#d5bdaf] rounded-full mix-blend-multiply opacity-50 blur-xl" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 border-[2px] border-white/40 rounded-full" />
            </div>
        ),
    },
    {
        id: 'nontech-f-3',
        label: 'Vibrant Flow',
        role: 'Non-Tech · Female',
        category: 'nontech-female',
        renderStyle: { background: 'linear-gradient(120deg, #f6d365 0%, #fda085 100%)', position: 'relative', overflow: 'hidden' },
        renderContent: (
            <div className="absolute inset-0">
                <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full opacity-40 mix-blend-overlay">
                    <path fill="#fff" d="M0,50 Q25,25 50,50 T100,50 L100,100 L0,100 Z" />
                </svg>
            </div>
        ),
    }
];"""

start_str = "const banners: BannerDef[] = ["
end_str = "];\n"

start_idx = content.find(start_str)
end_idx = content.find(end_str, start_idx) + 2

if start_idx != -1 and end_idx != -1:
    new_content = content[:start_idx] + new_banners + content[end_idx:]
    with open("src/components/Account/BannerPicker.tsx", "w", encoding="utf-8") as f:
        f.write(new_content)
    print("Success replacing banners array")
else:
    print("Could not find banners array")
