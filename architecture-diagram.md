# COBOL Debugger - System Architecture

## High-Level Flow Diagram

```
┌─────────────────────────────────────────────────────────────────────┐
│                         USER INTERACTION                             │
└─────────────────────────────────────────────────────────────────────┘
                                  │
                                  ▼
┌─────────────────────────────────────────────────────────────────────┐
│                          INPUT PHASE                                 │
├─────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  ┌──────────────────────┐         ┌──────────────────────┐         │
│  │   Upload COBOL File  │         │  Enter Variable Name │         │
│  │   (.txt/.cbl/.cob)   │         │   (e.g., WS-COUNTER) │         │
│  └──────────────────────┘         └──────────────────────┘         │
│              │                                 │                     │
│              └─────────────┬───────────────────┘                     │
│                            │                                         │
│                            ▼                                         │
│                  ┌──────────────────┐                               │
│                  │  Validate Input  │                               │
│                  └──────────────────┘                               │
│                            │                                         │
└────────────────────────────┼─────────────────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────────┐
│                       PROCESSING PHASE                               │
├─────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  Step 1: Parse COBOL Program                                        │
│  ┌────────────────────────────────────────────────────────┐        │
│  │ • Identify PROCEDURE DIVISION                          │        │
│  │ • Extract all paragraph names (ending with .)          │        │
│  │ • Record line numbers for each paragraph               │        │
│  └────────────────────────────────────────────────────────┘        │
│                            │                                         │
│                            ▼                                         │
│  Step 2: Analyze Variable Usage                                     │
│  ┌────────────────────────────────────────────────────────┐        │
│  │ • Search for variable in MOVE statements               │        │
│  │ • Search for variable in COMPUTE statements            │        │
│  │ • Search for variable in IF conditions                 │        │
│  │ • Search for variable in arithmetic operations         │        │
│  │ • Record line numbers for each occurrence              │        │
│  └────────────────────────────────────────────────────────┘        │
│                            │                                         │
│                            ▼                                         │
│  Step 3: Generate DISPLAY Statements                                │
│  ┌────────────────────────────────────────────────────────┐        │
│  │ Type A: Paragraph Entry Displays                       │        │
│  │   Format: DISPLAY 'ENTERING PARAGRAPH: [NAME]'         │        │
│  │                                                         │        │
│  │ Type B: Variable Tracking Displays                     │        │
│  │   Format: DISPLAY '[PARA]: [VAR] = ' [VAR]            │        │
│  └────────────────────────────────────────────────────────┘        │
│                            │                                         │
│                            ▼                                         │
│  Step 4: Create Modified COBOL File                                 │
│  ┌────────────────────────────────────────────────────────┐        │
│  │ • Insert DISPLAY statements at correct positions       │        │
│  │ • Maintain proper COBOL indentation (column 12+)       │        │
│  │ • Preserve original code structure                     │        │
│  └────────────────────────────────────────────────────────┘        │
│                            │                                         │
└────────────────────────────┼─────────────────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────────┐
│                         OUTPUT PHASE                                 │
├─────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  ┌─────────────────────────────────────────────────────────┐       │
│  │              DISPLAY ON WEBPAGE                          │       │
│  ├─────────────────────────────────────────────────────────┤       │
│  │                                                           │       │
│  │  Tab 1: Grouped View                                     │       │
│  │  ┌────────────────────────────────────────────┐         │       │
│  │  │ === PARAGRAPH ENTRY DISPLAYS ===           │         │       │
│  │  │ DISPLAY 'ENTERING PARAGRAPH: MAIN-PROCESS' │         │       │
│  │  │ DISPLAY 'ENTERING PARAGRAPH: CALC-TOTAL'   │         │       │
│  │  │                                             │         │       │
│  │  │ === VARIABLE TRACKING DISPLAYS ===         │         │       │
│  │  │ DISPLAY 'MAIN: WS-COUNTER = ' WS-COUNTER   │         │       │
│  │  │ DISPLAY 'CALC: WS-COUNTER = ' WS-COUNTER   │         │       │
│  │  └────────────────────────────────────────────┘         │       │
│  │                                                           │       │
│  │  Tab 2: Line-by-Line View                                │       │
│  │  ┌────────────────────────────────────────────┐         │       │
│  │  │ Line 45: DISPLAY 'ENTERING PARAGRAPH: ...' │         │       │
│  │  │ Line 52: DISPLAY 'MAIN: WS-COUNTER = ' ... │         │       │
│  │  │ Line 78: DISPLAY 'ENTERING PARAGRAPH: ...' │         │       │
│  │  └────────────────────────────────────────────┘         │       │
│  │                                                           │       │
│  └─────────────────────────────────────────────────────────┘       │
│                            │                                         │
│                            ▼                                         │
│  ┌─────────────────────────────────────────────────────────┐       │
│  │           DOWNLOAD MODIFIED FILE                         │       │
│  │  [Download Button] → modified-program.cbl                │       │
│  └─────────────────────────────────────────────────────────┘       │
│                                                                       │
└─────────────────────────────────────────────────────────────────────┘
```

## Data Flow Example

### Input
```cobol
PROCEDURE DIVISION.
MAIN-PROCESS.
    MOVE 0 TO WS-COUNTER.
    PERFORM CALCULATE-TOTAL.
    STOP RUN.

CALCULATE-TOTAL.
    ADD 1 TO WS-COUNTER.
    DISPLAY WS-COUNTER.
```

### Processing
1. **Paragraphs Found**: MAIN-PROCESS (line 2), CALCULATE-TOTAL (line 7)
2. **Variable Usage**: WS-COUNTER at lines 3, 4, 8, 9

### Output (Modified Code)
```cobol
PROCEDURE DIVISION.
MAIN-PROCESS.
    DISPLAY 'ENTERING PARAGRAPH: MAIN-PROCESS'.
    MOVE 0 TO WS-COUNTER.
    DISPLAY 'MAIN-PROCESS: WS-COUNTER = ' WS-COUNTER.
    PERFORM CALCULATE-TOTAL.
    STOP RUN.

CALCULATE-TOTAL.
    DISPLAY 'ENTERING PARAGRAPH: CALCULATE-TOTAL'.
    ADD 1 TO WS-COUNTER.
    DISPLAY 'CALCULATE-TOTAL: WS-COUNTER = ' WS-COUNTER.
    DISPLAY WS-COUNTER.
```

## Component Breakdown

### 1. HTML Components
- File upload dropzone
- Variable input field
- Process button
- Tab navigation (Grouped/Line-by-Line)
- Output display areas
- Download button

### 2. JavaScript Modules
- `fileHandler.js` - File upload and reading
- `cobolParser.js` - Parse COBOL structure
- `variableAnalyzer.js` - Track variable usage
- `displayGenerator.js` - Create DISPLAY statements
- `fileGenerator.js` - Build modified file
- `uiController.js` - Manage UI updates

### 3. CSS Styling
- Mainframe terminal theme
- Responsive grid layout
- Tab switching animations
- Code syntax highlighting
- Download button styling

## Error Handling Flow

```
Input Validation
    │
    ├─→ File empty? → Show error
    ├─→ Not COBOL? → Show error
    ├─→ No variable name? → Show error
    │
    ▼
Parse COBOL
    │
    ├─→ No PROCEDURE DIVISION? → Show warning
    ├─→ No paragraphs found? → Show warning
    │
    ▼
Analyze Variable
    │
    ├─→ Variable not found? → Show warning
    ├─→ No usage found? → Show info
    │
    ▼
Generate Output
    │
    └─→ Success → Display results
```

---

This architecture ensures a clean separation of concerns and makes the system easy to maintain and extend.