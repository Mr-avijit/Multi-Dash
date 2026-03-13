const fs = require('fs');
const acorn = require('acorn');
const ts = require('typescript');

const code = fs.readFileSync('c:\\Users\\rahul\\Dropbox\\PC (2)\\Downloads\\clean-dashboard-layout (1)\\src\\pages\\AuthPage.tsx', 'utf8');

try {
    const result = ts.transpileModule(code, {
        compilerOptions: { 
            module: ts.ModuleKind.ESNext,
            jsx: ts.JsxEmit.ReactJSX,
            target: ts.ScriptTarget.ESNext
        }
    });
    console.log('TypeScript Transpilation successful');
} catch (e) {
    console.error('TypeScript Error:', e);
}
