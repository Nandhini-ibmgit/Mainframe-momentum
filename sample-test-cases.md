# COBOL Debugger - Test Cases and Sample Programs

## Sample COBOL Program for Testing

### Sample 1: Basic COBOL Program with Counter Variable

```cobol
       IDENTIFICATION DIVISION.
       PROGRAM-ID. SAMPLE-PROGRAM.
       AUTHOR. TEST-USER.
       
       ENVIRONMENT DIVISION.
       
       DATA DIVISION.
       WORKING-STORAGE SECTION.
       01  WS-COUNTER           PIC 9(4) VALUE 0.
       01  WS-TOTAL             PIC 9(6) VALUE 0.
       01  WS-AVERAGE           PIC 9(4)V99 VALUE 0.
       01  WS-INDEX             PIC 9(2) VALUE 1.
       
       PROCEDURE DIVISION.
       MAIN-PROCESS.
           DISPLAY 'PROGRAM STARTED'.
           MOVE 0 TO WS-COUNTER.
           PERFORM INITIALIZE-VALUES.
           PERFORM CALCULATE-TOTAL.
           PERFORM COMPUTE-AVERAGE.
           PERFORM PRINT-RESULTS.
           STOP RUN.
       
       INITIALIZE-VALUES.
           MOVE 0 TO WS-COUNTER.
           MOVE 0 TO WS-TOTAL.
           MOVE 1 TO WS-INDEX.
       
       CALCULATE-TOTAL.
           PERFORM VARYING WS-INDEX FROM 1 BY 1 UNTIL WS-INDEX > 10
               ADD WS-INDEX TO WS-TOTAL
               ADD 1 TO WS-COUNTER
           END-PERFORM.
       
       COMPUTE-AVERAGE.
           IF WS-COUNTER > 0
               COMPUTE WS-AVERAGE = WS-TOTAL / WS-COUNTER
           ELSE
               MOVE 0 TO WS-AVERAGE
           END-IF.
       
       PRINT-RESULTS.
           DISPLAY 'TOTAL: ' WS-TOTAL.
           DISPLAY 'COUNTER: ' WS-COUNTER.
           DISPLAY 'AVERAGE: ' WS-AVERAGE.
```

### Expected Output for Variable: WS-COUNTER

#### Grouped View Output:
```
=== PARAGRAPH ENTRY DISPLAYS ===
DISPLAY 'ENTERING PARAGRAPH: MAIN-PROCESS'
DISPLAY 'ENTERING PARAGRAPH: INITIALIZE-VALUES'
DISPLAY 'ENTERING PARAGRAPH: CALCULATE-TOTAL'
DISPLAY 'ENTERING PARAGRAPH: COMPUTE-AVERAGE'
DISPLAY 'ENTERING PARAGRAPH: PRINT-RESULTS'

=== VARIABLE TRACKING DISPLAYS ===
DISPLAY 'MAIN-PROCESS: WS-COUNTER = ' WS-COUNTER
DISPLAY 'INITIALIZE-VALUES: WS-COUNTER = ' WS-COUNTER
DISPLAY 'CALCULATE-TOTAL: WS-COUNTER = ' WS-COUNTER
DISPLAY 'COMPUTE-AVERAGE: WS-COUNTER = ' WS-COUNTER
DISPLAY 'PRINT-RESULTS: WS-COUNTER = ' WS-COUNTER
```

#### Line-by-Line View Output:
```
Line 15: DISPLAY 'ENTERING PARAGRAPH: MAIN-PROCESS'
Line 17: DISPLAY 'MAIN-PROCESS: WS-COUNTER = ' WS-COUNTER
Line 24: DISPLAY 'ENTERING PARAGRAPH: INITIALIZE-VALUES'
Line 25: DISPLAY 'INITIALIZE-VALUES: WS-COUNTER = ' WS-COUNTER
Line 29: DISPLAY 'ENTERING PARAGRAPH: CALCULATE-TOTAL'
Line 32: DISPLAY 'CALCULATE-TOTAL: WS-COUNTER = ' WS-COUNTER
Line 35: DISPLAY 'ENTERING PARAGRAPH: COMPUTE-AVERAGE'
Line 36: DISPLAY 'COMPUTE-AVERAGE: WS-COUNTER = ' WS-COUNTER
Line 42: DISPLAY 'ENTERING PARAGRAPH: PRINT-RESULTS'
Line 44: DISPLAY 'PRINT-RESULTS: WS-COUNTER = ' WS-COUNTER
```

## Test Cases

### Test Case 1: Valid COBOL File with Variable
- **Input**: Sample COBOL program above
- **Variable**: WS-COUNTER
- **Expected**: All paragraphs identified, all WS-COUNTER usages found
- **Status**: ✓ Should Pass

### Test Case 2: Variable Not Found
- **Input**: Sample COBOL program
- **Variable**: NON-EXISTENT-VAR
- **Expected**: Warning message "Variable NON-EXISTENT-VAR not found in program"
- **Status**: ✓ Should Show Warning

### Test Case 3: No PROCEDURE DIVISION
- **Input**: COBOL file with only DATA DIVISION
- **Variable**: WS-COUNTER
- **Expected**: Error message "No PROCEDURE DIVISION found"
- **Status**: ✓ Should Show Error

### Test Case 4: Empty File
- **Input**: Empty file
- **Variable**: WS-COUNTER
- **Expected**: Error message "File is empty"
- **Status**: ✓ Should Show Error

### Test Case 5: No Paragraphs
- **Input**: COBOL with PROCEDURE DIVISION but no paragraph names
- **Variable**: WS-COUNTER
- **Expected**: Warning "No paragraphs found"
- **Status**: ✓ Should Show Warning

### Test Case 6: Variable in Comments
- **Input**: COBOL with variable name in comments
```cobol
      * This is WS-COUNTER in a comment
       MOVE 0 TO WS-COUNTER.
```
- **Variable**: WS-COUNTER
- **Expected**: Should NOT detect variable in comment line
- **Status**: ✓ Should Ignore Comments

### Test Case 7: Multiple Variables
- **Input**: Sample COBOL program
- **Variable**: WS-TOTAL
- **Expected**: All WS-TOTAL usages found
- **Status**: ✓ Should Pass

### Test Case 8: Variable in Different Contexts
```cobol
       MOVE 5 TO WS-COUNTER.           * Assignment
       ADD 1 TO WS-COUNTER.            * Arithmetic
       IF WS-COUNTER > 10              * Condition
       COMPUTE WS-COUNTER = WS-COUNTER + 1  * Compute
       DISPLAY WS-COUNTER.             * Display
```
- **Expected**: All 5 usages detected
- **Status**: ✓ Should Pass

## Edge Cases to Handle

1. **Case Sensitivity**: COBOL is case-insensitive
   - WS-COUNTER = ws-counter = Ws-Counter
   
2. **Hyphenated Variables**: Common in COBOL
   - WS-COUNTER, WS-TOTAL-AMOUNT, etc.
   
3. **Column Formatting**: COBOL has specific column rules
   - Columns 1-6: Sequence numbers
   - Column 7: Indicator (*, /, -)
   - Columns 8-11: Area A (Division, Section, Paragraph names)
   - Columns 12-72: Area B (Statements)
   
4. **Comments**: Lines starting with * in column 7
   
5. **Continuation Lines**: Lines with - in column 7

## Sample COBOL Program 2: Employee Processing

```cobol
       IDENTIFICATION DIVISION.
       PROGRAM-ID. EMP-PROCESS.
       
       DATA DIVISION.
       WORKING-STORAGE SECTION.
       01  WS-EMPLOYEE-COUNT    PIC 9(4) VALUE 0.
       01  WS-SALARY-TOTAL      PIC 9(8)V99 VALUE 0.
       01  WS-CURRENT-SALARY    PIC 9(6)V99.
       
       PROCEDURE DIVISION.
       START-PROCESSING.
           MOVE 0 TO WS-EMPLOYEE-COUNT.
           PERFORM READ-EMPLOYEES.
           PERFORM CALCULATE-TOTALS.
           STOP RUN.
       
       READ-EMPLOYEES.
           PERFORM VARYING WS-EMPLOYEE-COUNT FROM 1 BY 1 
                   UNTIL WS-EMPLOYEE-COUNT > 100
               PERFORM PROCESS-EMPLOYEE
           END-PERFORM.
       
       PROCESS-EMPLOYEE.
           MOVE 50000 TO WS-CURRENT-SALARY.
           ADD WS-CURRENT-SALARY TO WS-SALARY-TOTAL.
       
       CALCULATE-TOTALS.
           DISPLAY 'TOTAL EMPLOYEES: ' WS-EMPLOYEE-COUNT.
           DISPLAY 'TOTAL SALARY: ' WS-SALARY-TOTAL.
```

### Expected for Variable: WS-EMPLOYEE-COUNT

```
=== PARAGRAPH ENTRY DISPLAYS ===
DISPLAY 'ENTERING PARAGRAPH: START-PROCESSING'
DISPLAY 'ENTERING PARAGRAPH: READ-EMPLOYEES'
DISPLAY 'ENTERING PARAGRAPH: PROCESS-EMPLOYEE'
DISPLAY 'ENTERING PARAGRAPH: CALCULATE-TOTALS'

=== VARIABLE TRACKING DISPLAYS ===
DISPLAY 'START-PROCESSING: WS-EMPLOYEE-COUNT = ' WS-EMPLOYEE-COUNT
DISPLAY 'READ-EMPLOYEES: WS-EMPLOYEE-COUNT = ' WS-EMPLOYEE-COUNT
DISPLAY 'CALCULATE-TOTALS: WS-EMPLOYEE-COUNT = ' WS-EMPLOYEE-COUNT
```

## Validation Rules

### File Validation
- ✓ File must not be empty
- ✓ File must have .txt, .cbl, or .cob extension
- ✓ File size should be reasonable (< 5MB)

### Variable Name Validation
- ✓ Must not be empty
- ✓ Should follow COBOL naming conventions (alphanumeric + hyphens)
- ✓ Maximum 30 characters
- ✓ Cannot start with a number

### COBOL Structure Validation
- ✓ Should have PROCEDURE DIVISION
- ✓ Should have at least one paragraph
- ✓ Paragraph names should end with period

## Success Metrics

1. **Accuracy**: 100% of paragraphs detected correctly
2. **Completeness**: All variable usages found
3. **Format**: Generated DISPLAY statements are syntactically correct
4. **Performance**: Process files up to 10,000 lines in < 2 seconds
5. **Usability**: Clear error messages for all failure cases

---

These test cases will ensure the COBOL debugger works correctly across various scenarios.