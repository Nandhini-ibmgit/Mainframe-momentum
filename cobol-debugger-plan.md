# COBOL Debugger Website - Implementation Plan

## Project Overview
A standalone web application that helps developers debug COBOL programs by automatically generating DISPLAY statements for paragraphs and variable tracking.

## Core Features

### 1. Input Section
- **File Upload**: Accept COBOL program files (.txt, .cbl, .cob)
- **Variable Input**: Text field to specify the variable name to debug
- **Validation**: Check for valid COBOL syntax and variable existence

### 2. Processing Engine
- **COBOL Parser**: Identify all paragraphs and their locations
- **Variable Analyzer**: Find all occurrences of the specified variable
- **DISPLAY Generator**: Create appropriate DISPLAY statements

### 3. Output Section
- **Grouped Display**: Show DISPLAY statements organized by type
  - Paragraph entry DISPLAY statements
  - Variable usage DISPLAY statements
- **Line-by-Line View**: Show insertion points with line numbers
- **Download Feature**: Generate and download modified COBOL file

## Technical Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    COBOL Debugger Website                    │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌─────────────────┐         ┌──────────────────┐          │
│  │  Input Section  │         │  Output Section  │          │
│  ├─────────────────┤         ├──────────────────┤          │
│  │ • File Upload   │         │ • Grouped View   │          │
│  │ • Variable Name │────────▶│ • Line View      │          │
│  │ • Process Btn   │         │ • Download Btn   │          │
│  └─────────────────┘         └──────────────────┘          │
│         │                              ▲                     │
│         │                              │                     │
│         ▼                              │                     │
│  ┌──────────────────────────────────────────┐              │
│  │        Processing Engine (JavaScript)     │              │
│  ├──────────────────────────────────────────┤              │
│  │ 1. COBOL Parser                          │              │
│  │    - Identify paragraphs                 │              │
│  │    - Extract paragraph names             │              │
│  │                                           │              │
│  │ 2. Variable Analyzer                     │              │
│  │    - Find variable declarations          │              │
│  │    - Track variable usage                │              │
│  │    - Identify modification points        │              │
│  │                                           │              │
│  │ 3. DISPLAY Statement Generator           │              │
│  │    - Paragraph entry displays            │              │
│  │    - Variable tracking displays          │              │
│  │    - Proper COBOL formatting             │              │
│  └──────────────────────────────────────────┘              │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

## COBOL Parsing Strategy

### Paragraph Detection
- Pattern: `^[A-Z0-9-]+\.$` (paragraph names end with period)
- Identify PROCEDURE DIVISION paragraphs
- Track line numbers for insertion points

### Variable Usage Detection
- Search for variable in:
  - MOVE statements
  - COMPUTE statements
  - IF conditions
  - PERFORM statements
  - DISPLAY statements (existing)
  - Any arithmetic operations

### DISPLAY Statement Format
```cobol
DISPLAY 'PARAGRAPH-NAME: VARIABLE-NAME = ' VARIABLE-NAME
```

## File Structure

```
cobol-debugger/
├── index.html              # Main HTML structure
├── styles.css              # Styling (mainframe theme)
├── script.js               # Core JavaScript logic
├── cobol-parser.js         # COBOL parsing utilities
└── sample-cobol.txt        # Sample COBOL program for testing
```

## Implementation Details

### HTML Structure
```html
- Header with title and description
- Input Section
  ├── File upload area (drag & drop support)
  ├── Variable name input field
  └── Process button
- Output Section (initially hidden)
  ├── Tabs: Grouped View | Line-by-Line View
  ├── Display statements output area
  └── Download button
- Footer with credits
```

### CSS Styling
- Professional mainframe/terminal theme
- Green/amber text on dark background (classic mainframe look)
- Monospace fonts for code display
- Responsive design for mobile/tablet
- Smooth transitions and animations

### JavaScript Functionality

#### 1. File Upload Handler
```javascript
- Accept file input
- Read file content
- Validate COBOL syntax
- Store in memory for processing
```

#### 2. COBOL Parser
```javascript
parseCobolProgram(content) {
  - Split into lines
  - Identify PROCEDURE DIVISION
  - Extract paragraph names and line numbers
  - Return structured data
}
```

#### 3. Variable Analyzer
```javascript
analyzeVariable(content, variableName) {
  - Search for variable occurrences
  - Identify context (MOVE, IF, COMPUTE, etc.)
  - Track line numbers
  - Return usage locations
}
```

#### 4. DISPLAY Generator
```javascript
generateDisplayStatements(paragraphs, variableUsage) {
  - Create paragraph entry displays
  - Create variable tracking displays
  - Format according to COBOL standards
  - Return grouped and line-ordered arrays
}
```

#### 5. File Generator
```javascript
generateModifiedCobol(original, displays) {
  - Insert DISPLAY statements at correct positions
  - Maintain proper indentation
  - Preserve original formatting
  - Return modified content
}
```

## Output Format Examples

### Grouped View
```
=== PARAGRAPH ENTRY DISPLAYS ===
DISPLAY 'ENTERING PARAGRAPH: MAIN-PROCESS'
DISPLAY 'ENTERING PARAGRAPH: CALCULATE-TOTAL'
DISPLAY 'ENTERING PARAGRAPH: PRINT-REPORT'

=== VARIABLE TRACKING DISPLAYS ===
DISPLAY 'MAIN-PROCESS: WS-COUNTER = ' WS-COUNTER
DISPLAY 'CALCULATE-TOTAL: WS-COUNTER = ' WS-COUNTER
DISPLAY 'PRINT-REPORT: WS-COUNTER = ' WS-COUNTER
```

### Line-by-Line View
```
Line 45: DISPLAY 'ENTERING PARAGRAPH: MAIN-PROCESS'
Line 52: DISPLAY 'MAIN-PROCESS: WS-COUNTER = ' WS-COUNTER
Line 78: DISPLAY 'ENTERING PARAGRAPH: CALCULATE-TOTAL'
Line 85: DISPLAY 'CALCULATE-TOTAL: WS-COUNTER = ' WS-COUNTER
```

## Error Handling

1. **Invalid File Format**: Alert user if file is not COBOL
2. **Variable Not Found**: Warn if variable doesn't exist in code
3. **No Paragraphs Found**: Alert if PROCEDURE DIVISION is missing
4. **Empty File**: Validate file has content
5. **Invalid Variable Name**: Check COBOL naming conventions

## Testing Strategy

1. Create sample COBOL programs with various structures
2. Test with different variable types (numeric, alphanumeric)
3. Test edge cases (variable in comments, strings)
4. Verify DISPLAY statement formatting
5. Test download functionality across browsers

## Future Enhancements (Optional)

- Support for multiple variables at once
- Syntax highlighting in output
- Copy to clipboard functionality
- Support for COBOL copybooks
- Variable data type detection
- Conditional DISPLAY generation (only in specific paragraphs)

## Timeline Estimate

- HTML Structure: 30 minutes
- CSS Styling: 45 minutes
- File Upload Logic: 30 minutes
- COBOL Parser: 1.5 hours
- Variable Analyzer: 1 hour
- DISPLAY Generator: 1 hour
- Output Display: 45 minutes
- Download Feature: 30 minutes
- Testing & Refinement: 1 hour

**Total Estimated Time**: 7-8 hours

## Success Criteria

✓ User can upload COBOL program file
✓ User can specify variable to debug
✓ System identifies all paragraphs correctly
✓ System finds all variable usage locations
✓ Generated DISPLAY statements are syntactically correct
✓ Output is displayed in both grouped and line-by-line views
✓ Modified COBOL file can be downloaded
✓ Website is responsive and user-friendly
✓ Error handling works for edge cases

---

**Ready for Implementation**: This plan provides a complete roadmap for building the COBOL debugger website. The next step is to switch to Code mode to implement the solution.