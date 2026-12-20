# Code0 development log

Complete this document with the real Code0 interactions before submitting the assessment. Do not claim that Code0 performed work unless you actually ran the prompt and reviewed the result in VS Code.

## Setup evidence

- CodeZero extension version:
- VS Code version:
- Date used:
- Agent/provider used:
- Repository added to CodeZero:

## Activity 1 - Repository and architecture understanding

Prompt used:

```text
Understand this TaskFlow MERN repository. Map the frontend components, backend routes, controllers, database model, and the main user workflow. Point out any architectural risks or missing pieces before implementation.
```

Code0 output summary:

```text
Paste a short summary of the actual output here.
```

Independent verification:

```text
List the files you inspected and what you confirmed manually.
```

Final outcome:

```text
Explain what you kept, changed, or rejected.
```

## Activity 2 - API and validation review

Prompt used:

```text
Review the TaskFlow API design and Task Mongoose schema. Check REST endpoint consistency, validation rules, status codes, error handling, and query-filter behavior. Suggest improvements, but do not change files until I approve the plan.
```

Code0 output summary:

```text
Paste the actual output summary here.
```

Independent verification:

```text
Record the API requests, responses, or code paths you checked yourself.
```

Final outcome:

```text
Record the accepted changes and the final result.
```

## Activity 3 - React component and UX review

Prompt used:

```text
Review the React task dashboard for component responsibilities, loading states, empty states, error states, accessibility, and responsive behavior. Identify concrete improvements that preserve the current feature scope.
```

Code0 output summary:

```text
Paste the actual output summary here.
```

Independent verification:

```text
Describe the browser checks you performed at desktop and mobile widths.
```

Final outcome:

```text
Record the final UI improvements.
```

## Activity 4 - Debugging and testing

Prompt used:

```text
Inspect the failing behavior I reproduced: [describe the real error]. Trace the likely cause through the relevant frontend and backend files, propose the smallest safe fix, and suggest a regression test. Do not assume the fix is correct until the test and manual workflow pass.
```

Code0 output summary:

```text
Paste the actual output summary here.
```

Independent verification:

```text
Record the reproduction steps, test command, and result after the fix.
```

Final outcome:

```text
Explain the bug and why the final fix works.
```

## Activity 5 - Final maintainability review

Prompt used:

```text
Perform a final maintainability review of TaskFlow. Check for duplicated logic, unsafe error handling, secret exposure, dead code, unclear naming, and missing documentation. Give me a prioritized checklist; I will make and verify the changes myself.
```

Code0 output summary:

```text
Paste the actual output summary here.
```

Independent verification:

```text
List the final checks and commands you ran.
```

Final outcome:

```text
Summarize the changes accepted before submission.
```
