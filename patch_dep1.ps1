$f = "src\pages\Finance-Banking\Deposits.tsx"
$c = Get-Content $f -Raw

# 1. Add AlertTriangle to imports
$c = $c.Replace(
    "    TrendingUp, X, Landmark, Banknote, CreditCard, Smartphone, FileText,",
    "    TrendingUp, X, Landmark, Banknote, CreditCard, Smartphone, FileText, AlertTriangle,"
)

# 2. Add showForm + deposits state, convert DATA usages to deposits
$c = $c.Replace(
    "    const [search, setSearch] = useState('');",
    "    const [showForm, setShowForm] = useState(false);`r`n    const [deposits, setDeposits] = useState<Deposit[]>(DATA);`r`n    const [search, setSearch] = useState('');"
)

# 3. All DATA references in filtered/kpis/typeDist/accDist → deposits
$c = $c.Replace("DATA.length", "deposits.length")
$c = $c.Replace("DATA.reduce", "deposits.reduce")
$c = $c.Replace("DATA.filter", "deposits.filter")
$c = $c.Replace("let d = DATA.filter", "let d = deposits.filter")
$c = $c.Replace("new Set(DATA.map", "new Set(deposits.map")

# 4. Remove [], deps for kpis/typeDist/accDist to depend on deposits
$c = $c.Replace("    }, []);`r`n`r`n    const typeDist", "    }, [deposits]);`r`n`r`n    const typeDist")
$c = $c.Replace("    }, []);`r`n`r`n    const accDist", "    }, [deposits]);`r`n`r`n    const accDist")
$c = $c.Replace("    }, []);`r`n`r`n    const filtered", "    }, [deposits]);`r`n`r`n    const filtered")

# 5. Fix filtered deps
$c = $c.Replace(
    "    }, [search, typeF, statusF, accTypeF, sort]);",
    "    }, [deposits, search, typeF, statusF, accTypeF, sort]);"
)

# 6. Wire "New Deposit" button
$c = $c.Replace(
    '    <button className="flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm shadow-emerald-200 dark:shadow-none transition-colors">',
    "    <button onClick={() => setShowForm(v=>!v)} className={cn('flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-xl shadow-sm transition-colors', showForm ? 'bg-slate-100 dark:bg-neutral-800 text-slate-600' : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-200 dark:shadow-none')}>"
)
$c = $c.Replace(
    '        <Banknote size={13} /> New Deposit',
    "        {showForm ? <><X size={13}/> Cancel</> : <><Banknote size={13}/> New Deposit</>}"
)

Set-Content $f $c -NoNewline
Write-Output "Patches applied"
