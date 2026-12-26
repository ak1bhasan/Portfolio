import type { CaseStudy } from '../types/portfolio'
import { featuredProjects } from './projects'

const zenflowGallery = featuredProjects[0].gallery
const compilecraftGallery = featuredProjects[1].gallery

export const caseStudies: Record<string, CaseStudy> = {
  zenflow: {
    slug: 'zenflow',
    path: '/projects/zenflow',
    name: 'ZenFlow',
    subtitle: 'Full-stack student productivity and multi-currency expense workspace',
    label: 'Case study · Team project',
    projectType: 'Full-stack web application',
    role: 'Backend contributor (Django REST Framework)',
    overview:
      'ZenFlow is a web app for tasks, calendars, multi-currency expense tracking, monthly budgets and scheduled reminders. It uses a Next.js App Router frontend, a Django REST Framework API and a PostgreSQL database.',
    metaDescription:
      'Case study of ZenFlow, a team productivity and multi-currency finance platform built with Next.js, TypeScript, Django REST Framework and PostgreSQL.',
    problem: [
      'Students often split coursework deadlines, budgets and expense logs across separate apps. Checking what is due today and whether monthly spending is within budget means switching between tools that do not share data.',
      'ZenFlow brings tasks, calendar events, reminders and budget alerts into one dashboard.',
    ],
    gallery: zenflowGallery,
    galleryTone: 'light',
    keyFeatures: [
      {
        group: 'Productivity and scheduling',
        items: [
          'Dashboard combining open tasks, weekly completion charts, upcoming reminders and monthly budget status.',
          'Task management with priorities, categories, optional due times and overdue tracking.',
          'Interactive FullCalendar views (Month, Week, Day, List) with range-filtered events and drag-and-drop rescheduling.',
          'Keyboard-driven global search indexing tasks, calendar events, expenses and workspace settings.',
        ],
      },
      {
        group: 'Personal finance and multi-currency tracking',
        items: [
          'Expense ledger with category, payment method, currency, date range and amount filters.',
          'Monthly spending limits with per-category allocations and configurable warning thresholds (50/75/90/100%).',
          'Server-side analytics endpoint supplying Recharts views by category, month, day and payment method.',
          'Original-currency storage with client-side display conversion using cached exchange rates and built-in fallback rates.',
        ],
      },
      {
        group: 'Reminders and authentication',
        items: [
          'Scheduled reminders supporting in-app, email or combined delivery via Celery Beat and a notification bell.',
          'Email/password registration with 6-digit OTP verification, Google OAuth 2.0 sign-in and single-use password recovery.',
          'httpOnly JWT cookie sessions with CSRF double-submit protection, refresh-token rotation and Argon2 password hashing.',
        ],
      },
    ],
    architecture: {
      summary:
        'ZenFlow separates its Next.js frontend from its Django REST Framework API. Browser requests pass through Next.js same-origin proxy handlers to the Django backend (`Views -> Serializers -> Services -> Models`), which uses PostgreSQL for storage and Redis with Celery for scheduled reminders.',
      diagram: [
        'Next.js App Router (React 19 / TypeScript)',
        '  └── Same-origin proxy (/api/*, /media/*)',
        '        └── Django REST Framework (Views -> Serializers -> Services -> Models)',
        '              ├── PostgreSQL (Supabase)',
        '              └── Redis + Celery Beat (scheduled reminder dispatch)',
      ].join('\n'),
      layers: [
        {
          name: 'Frontend workspace (`frontend/`)',
          detail:
            'Next.js 16 App Router with domain-specific hooks (`use-tasks`, `use-expenses`, `use-budget`, `use-events`, `use-reminders`, `use-analytics-summary`), Recharts, FullCalendar and centralized `AuthContext`.',
        },
        {
          name: 'Same-origin proxy (`frontend/src/app/api/`)',
          detail:
            'Forwards `/api/*` and `/media/*` requests to the Django upstream and rewrites `Set-Cookie` attributes so session cookies remain first-party across separate hosting domains.',
        },
        {
          name: 'Django REST API (`backend/`)',
          detail:
            'Modular Django apps for `users`, `tasks`, `events`, `expenses`, `budget`, `analytics` and `reminders`, secured by SimpleJWT httpOnly cookies, CSRF checks and Argon2 hashing.',
        },
        {
          name: 'Background workers & storage',
          detail:
            'PostgreSQL stores user records and transactions; Celery Beat and Redis handle periodic reminder dispatch and shared throttle caching.',
        },
      ],
    },
    techStack: [
      {
        layer: 'Frontend',
        items: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS v4', 'Recharts', 'FullCalendar'],
      },
      {
        layer: 'Backend',
        items: ['Python 3.13', 'Django 6.0', 'Django REST Framework', 'SimpleJWT', 'Argon2', 'Celery 5'],
      },
      {
        layer: 'Data & infrastructure',
        items: ['PostgreSQL (Supabase)', 'Redis', 'Docker Compose', 'GitHub Actions', 'Vercel', 'Render'],
      },
    ],
    contributions: {
      intro:
        'ZenFlow is a team project built alongside a companion Flutter client. I worked mainly on the Django REST Framework backend, authentication and reminder scheduling, along with proxy routing and mobile UI fixes.',
      teamScope: [
        'Overall product direction, Next.js UI design system, calendar/expense interfaces and companion Flutter mobile repository.',
        'Collaborative sprint reviews and feature integration across frontend and backend branches.',
      ],
      personal: [
        'Implemented the server-side analytics summary endpoint (`/api/analytics/summary/`) and integrated dashboard event range filtering and budget alerts.',
        'Built scheduled reminder delivery and email notification tasks using Celery Beat.',
        'Updated authentication flows, password recovery links, CSRF/CORS origin checks and same-origin proxy routing for production deployments.',
        'Added task due-time support, backend health check probe, Docker Compose local stack, automated backend tests and the GitHub Actions PostgreSQL CI pipeline.',
        'Fixed targeted UI issues including mobile touch-target overlaps, insights chart legend wrapping and due-time input formatting.',
      ],
    },
    challenges: [
      {
        title: 'First-party httpOnly cookies across separate hosting domains',
        challenge:
          'Hosting the Next.js frontend on `vercel.app` and the Django API on `onrender.com` makes API cookies third-party, causing Safari ITP and strict browsers to drop session cookies after login.',
        solution:
          'Routed `/api/*` and `/media/*` through Next.js App Router same-origin proxy handlers, normalizing upstream paths and rewriting cookie domain/SameSite attributes so sessions remain first-party.',
      },
      {
        title: 'Reliable reminder dispatch without blocking API requests',
        challenge:
          'Due reminders needed to trigger in-app notifications and emails on schedule without blocking API requests.',
        solution:
          'Moved reminder execution to a Celery Beat schedule with configurable intervals, email retry limits, a health check endpoint and backend tests.',
      },
    ],
    decisions: [
      {
        title: 'Store expenses in original currency, convert on the client',
        detail:
          'Recording each transaction in its native currency avoids permanently baking fluctuating exchange rates into stored records, while client-side conversion with cached rates and fallback values keeps display switching responsive.',
      },
      {
        title: 'Server-side aggregation for spending analytics',
        detail:
          'Computing monthly, daily, category and payment-method totals in `/api/analytics/summary/` keeps chart rendering predictable instead of fetching and reducing full transaction histories in the browser.',
      },
      {
        title: 'Cookie-based JWT sessions with CSRF protection',
        detail:
          'Storing access and refresh tokens in `httpOnly`, `Secure` cookies keeps them inaccessible to client-side JavaScript, and refresh-token rotation with blacklisting reduces the window for token reuse.',
      },
    ],
    limitations: [
      'Expired entries in SimpleJWT’s outstanding and blacklist tables require a scheduled `flushexpiredtokens` maintenance job to stay pruned.',
      'Shared rate-limit throttling across multiple Gunicorn workers depends on configuring `CACHE_URL` or `REDIS_URL`; without it, counters remain per worker.',
      'Frontend deploy-preview subdomains are intentionally excluded from trusted CORS/CSRF origins and stay logged out unless pointed to a separate preview API.',
    ],
    futureImprovements: [
      'Serve both frontend and API under a single custom domain (e.g., `app.` and `api.`) to remove the proxy hop while keeping cookies first-party.',
      'Expand automated end-to-end coverage across the full browser authentication and budget alert flows.',
    ],
    githubUrl: 'https://github.com/ak1bhasan/ZenFlow',
    liveDemoUrl: 'https://zenflowbd.vercel.app/',
  },
  compilecraft: {
    slug: 'compilecraft',
    path: '/projects/compilecraft',
    name: 'CompileCraft',
    subtitle: 'Multi-language educational compiler pipeline, TAC virtual machine and Electron IDE',
    label: 'Case study · Individual project',
    projectType: 'Systems software & desktop IDE',
    role: 'Sole author (compiler, VM and desktop IDE)',
    overview:
      'CompileCraft is an educational compiler built in C11, Flex and Bison for subsets of C, C++ and Java. Rather than wrapping `gcc`, `g++` or `javac`, it implements its own lexer, LALR(1) parser, shared AST, six-rule semantic analyzer, Three-Address Code (TAC) generator and virtual machine inside an Electron desktop IDE.',
    metaDescription:
      'Case study of CompileCraft, an educational C, C++ and Java compiler built with C, Flex, Bison, a custom TAC virtual machine and an Electron desktop IDE.',
    problem: [
      'Production compilers hide their intermediate stages, so students see only final output or error messages without seeing the tokens, syntax trees, scopes or IR generated along the way.',
      'I built CompileCraft for a Compiler Construction course to display each stage side by side: Flex tokens, the AST, scoped symbol tables, Three-Address Code and program output.',
    ],
    gallery: compilecraftGallery,
    galleryTone: 'dark',
    keyFeatures: [
      {
        group: 'Multi-language compiler pipeline',
        items: [
          'Dedicated Flex lexers and conflict-free Bison LALR(1) parsers (`-Werror=conflicts-sr -Werror=conflicts-rr`) for C, C++ and Java subsets.',
          'Unified `AstNode` tree built directly in Bison semantic actions, normalizing loops and language-specific I/O (`printf`/`scanf`, `cin`/`cout`, `Scanner`/`System.out`).',
          'Hash-table scoped Symbol Table and six-rule Semantic Analyzer catching undeclared variables, redeclarations, exited-scope references, type mismatches and invalid I/O signatures.',
          'Three-Address Code (TAC) generator producing temporaries (`t1, t2, ...`), labels (`L1, L2, ...`) and typed I/O opcodes.',
        ],
      },
      {
        group: 'Custom TAC Virtual Machine',
        items: [
          'In-memory C runtime executing `TacList` instructions with tagged `int`, `float`, `bool` and `string` values.',
          'Runtime safety traps for divide/modulo-by-zero, uninitialized variable reads and infinite loops (capped at 1,000,000 execution steps).',
          'Streaming interactive `stdin`/`stdout`/`stderr` support including chained C++ `cin` and Java `Scanner` reads.',
        ],
      },
      {
        group: 'Electron desktop IDE',
        items: [
          'Monaco Editor with multi-tab editing, Light/Dark themes, resizable panels and persistent disk workspaces.',
          'Live stage inspector panels for Tokens, AST, Symbol Table, TAC and clickable Errors/Problems diagnostics.',
          'Interactive Program Output console with Enter-to-submit input, Send EOF and Stop controls.',
        ],
      },
    ],
    architecture: {
      summary:
        'CompileCraft uses separate C compiler and virtual machine binaries. The Electron interface runs `bin/compilecraft.exe` through an IPC bridge (`contextIsolation: true`, `nodeIntegration: false`, `sandbox: true`) and displays the compiler output.',
      diagram: [
        'Source Code (.c / .cpp / .java)',
        '  -> Lexical Analysis (Flex)',
        '  -> Syntax Analysis (Bison LALR(1))',
        '  -> Shared AST (src/ast/)',
        '  -> Scoped Symbol Table & 6-Rule Semantic Analysis (src/symbol_table/, src/semantic/)',
        '  -> Three-Address Code Generation (src/tac/)',
        '  -> Custom TAC Virtual Machine (src/vm/) -> Interactive Console Output',
      ].join('\n'),
      layers: [
        {
          name: 'Desktop IDE UI (`frontend/src/`)',
          detail:
            'React, TypeScript and Monaco Editor host managing editor tabs, workspace trees, theme settings and Tokens/AST/Symbol Table/TAC/Errors views.',
        },
        {
          name: 'Electron host (`frontend/electron/`)',
          detail:
            'Exposes a restricted `window.compilecraft` bridge (`contextIsolation: true`, `nodeIntegration: false`, `sandbox: true`) and spawns `bin/compilecraft.exe` with `shell: false`.',
        },
        {
          name: 'Language front ends (`C_Compiler/`, `CPP_Compiler/`, `Java_Compiler/`)',
          detail:
            'Independent Flex and Bison front ends routed by extension from `src/main.c`, validating bounded headers/imports and lowering into the same AST nodes.',
        },
        {
          name: 'Shared middle end & TAC VM (`src/`)',
          detail:
            'Unified C11 modules for AST ownership, scoped symbol lookup, semantic validation, TAC lowering and in-memory VM execution.',
        },
      ],
    },
    techStack: [
      {
        layer: 'Compiler & VM',
        items: ['C11 (GCC / MSYS2 UCRT64)', 'Flex', 'GNU Bison', 'GNU Make'],
      },
      {
        layer: 'Desktop IDE',
        items: ['Electron', 'React', 'TypeScript', 'Monaco Editor', 'Vite', 'Tailwind CSS'],
      },
      {
        layer: 'Verification',
        items: ['C unit tests', 'Python CLI & VM regression suites', 'Node.js Electron CDP E2E tests'],
      },
    ],
    contributions: {
      intro:
        'CompileCraft is an individual project. I designed and implemented the multi-language compiler front ends, shared middle end, TAC virtual machine, Electron desktop IDE and automated regression suites.',
      personal: [
        'Authored the Flex lexers, conflict-free Bison LALR(1) grammars and header/import validation rules for the C, C++ and Java subsets.',
        'Built the shared C11 AST representation, hash-table scoped Symbol Table, six-rule Semantic Analyzer and TAC IR generator.',
        'Implemented the custom TAC Virtual Machine with tagged runtime values, error traps, interactive stdin/stdout streaming and a 1,000,000-step guard.',
        'Built the Electron, React, TypeScript and Monaco desktop IDE with workspace persistence, stage inspector panels and sandboxed IPC execution.',
        'Added Python compiler/VM regression tests and 7 Electron CDP end-to-end test suites covering workspace management, diagnostics and interactive execution.',
      ],
    },
    challenges: [
      {
        title: 'Sharing one middle end across three distinct language front ends',
        challenge:
          'C (`printf`/`scanf`), C++ (`cout`/`cin`) and Java (`System.out`/`Scanner`) have different surface syntax and entry points, which could easily lead to duplicating semantic checks and IR generation three times.',
        solution:
          'Normalized language-specific declarations, loops and I/O statements into one unified `AstNode` representation during Bison parsing so a single Symbol Table, Semantic Analyzer, TAC generator and VM serve all three languages.',
      },
      {
        title: 'Streaming interactive console I/O safely from Electron to native binaries',
        challenge:
          'Running student programs with interactive input (`scanf`, `cin`, `Scanner`) from a desktop UI risks shell injection, deadlocks on waiting stdin or runaway infinite loops.',
        solution:
          'Spawned `bin/compilecraft.exe` directly with `shell: false` behind a `contextBridge` API, streaming `stdin`/`stdout`/`stderr` over IPC with Send EOF and Stop controls plus a 1,000,000-step VM cap.',
      },
    ],
    decisions: [
      {
        title: 'Direct AST construction in Bison actions',
        detail:
          'Building the normalized `AstNode` tree directly during parsing avoids maintaining a redundant full concrete parse tree while keeping the inspector readable for learners.',
      },
      {
        title: 'In-memory TAC Virtual Machine instead of native code generation',
        detail:
          'Executing linearized `TacList` instructions in a custom C runtime keeps behavior deterministic across student exercises and makes runtime traps (divide-by-zero, uninitialized reads, step limits) straightforward to report.',
      },
      {
        title: 'Bounded educational subsets with explicit diagnostics',
        detail:
          'Permitting common standard headers (`<stdio.h>`, `<iostream>`, `java.util.Scanner`) while rejecting unsupported headers, macros (`#define`) and unimplemented library calls keeps the Bison grammars free of shift/reduce and reduce/reduce conflicts and keeps diagnostics consistent.',
      },
    ],
    limitations: [
      'Implements bounded educational subsets rather than full ISO C, ISO C++ or Java (no user-defined functions, structs/classes, templates, pointers, general arrays, `switch`, `break`/`continue` or `#define` macros).',
      'Logical `&&` and `||` operators currently lower to eager TAC evaluation rather than short-circuit control-flow branching (`DEC-07`).',
      'Compiler diagnostics report source line numbers without column numbers, and the bottom Terminal tab is a read-only CLI trace rather than an interactive shell.',
      'The Electron IDE currently runs from source/launcher (`run_ide.bat`) rather than a packaged standalone installer.',
    ],
    futureImprovements: [
      'Upgrade `&&` and `||` TAC lowering from eager evaluation to short-circuit branching.',
      'Extend the shared IR and language front ends with user-defined functions, general arrays, `switch` and `break`/`continue`.',
      'Package a standalone desktop installer bundling `bin/compilecraft.exe` and Electron assets.',
      'Consolidate IDE analysis and execution invocations to reduce repeated compilation passes per run.',
    ],
    githubUrl: 'https://github.com/ak1bhasan/CompileCraft',
  },
}

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies[slug]
}
