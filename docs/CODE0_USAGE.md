# Code0 development log

This log records the Code0 activities used during TaskFlow development. Every recommendation was independently reviewed against the repository and verified with tests or build checks before submission.

## Setup evidence

- Extension: CodeZero in VS Code
- Agent/provider: GitHub Copilot CLI
- Repository: `SamikshaKitey15/taskflow-mern`
- Working repository: `C:\Users\vinay\Documents\Frigga`
- Public repository: `https://github.com/SamikshaKitey15/taskflow-mern`

## Activity 1 - Repository understanding and architecture review

Prompt used:

```text
Understand this TaskFlow MERN repository. Map the frontend components, backend routes, controllers, database model, validation utilities, test suite, and the main user workflow. Identify where task creation, filtering, MongoDB persistence, and error handling are implemented. List the verification commands and identify any architectural risks or missing pieces. Do not modify files.
```

Code0 output summary:

- Mapped `client/src/main.jsx` to `App.jsx`, the reusable React components, and the centralized API service.
- Mapped Express app setup, task routes, controllers, Mongoose model, database connection, validation utility, async handler, and error middleware.
- Traced task creation from `TaskForm.jsx` through `App.jsx`, `taskApi.create()`, `POST /api/tasks`, and `createTask()`.
- Traced filtering from `FilterBar.jsx` through query serialization to `listTasks()` with status, priority, and case-insensitive title search.
- Identified the existing Jest/Supertest/MongoDB Memory Server test suite and the main verification commands.

Independent verification:

- Inspected the files named in the response and followed the create, list, update, and delete paths manually.
- Ran `npm test` and `npm run build` from the repository root.
- Confirmed that the repository had a public GitHub remote and a clean-clone setup path.

Final outcome:

The architecture was retained because the frontend service layer and backend separation were clear and maintainable. The review informed the later accessibility and regression-test work.

## Activity 2 - API, database, and validation review

Prompt used:

```text
Review the TaskFlow backend and MongoDB integration. Check the Task schema, CRUD endpoints, HTTP status codes, invalid ID handling, centralized error handling, query filtering, and test coverage. Identify P0, P1, P2, and P3 issues with specific file names. Do not modify files.
```

Code0 output summary:

- Found no critical backend or MongoDB security issue in the reviewed code.
- Confirmed invalid task IDs are rejected before database queries.
- Identified that raw search text was used as a regular expression and could be improved by escaping user input.
- Identified that CastError handling, list-filter validation, empty PATCH payloads, pagination, and several GET/DELETE edge cases could receive additional coverage.
- Confirmed that the existing model validation, async error forwarding, database connection, and core CRUD tests were sound.

Independent verification:

- Opened `server/src/controllers/taskController.js`, `server/src/middleware/errorHandler.js`, `server/src/utils/validateTask.js`, and `server/tests/taskRoutes.test.js`.
- Confirmed the current API response contracts and the existing invalid-ID guard.
- Accepted the repeated-delete gap as the highest-value focused regression test for the assessment window; deferred broader scope items as documented limitations/future hardening.

Final outcome:

The review provided a prioritized engineering backlog without expanding the project beyond the assessment scope. The repeated-delete regression test was added and passed.

## Activity 3 - Frontend accessibility and responsive improvements

Prompt used:

```text
Improve the TaskFlow frontend without changing the API contract. Limit changes to TaskForm.jsx, FilterBar.jsx, TaskCard.jsx, and styles.css. Add explicit labels, validation associations, focus management, keyboard-friendly controls, visible focus states, comfortable control targets, reduced-motion support, and narrow-screen stacking. First create a plan and do not modify files until the plan is approved. Verify with npm run build.
```

Code0 output summary:

- Created a plan with four tasks covering the task form, filter/task-card accessibility, responsive/focus styling, and build verification.
- Added explicit labels and validation associations to the task form.
- Improved filter and task-card labeling and action affordances.
- Added visible keyboard focus, reduced-motion support, larger targets, and responsive stacking.
- Preserved API payloads, routes, state shape, dependencies, and visual direction.
- Reported that `npm run build` passed; manual assistive-technology checks remained a human verification item.

Independent verification:

- Reviewed the diff in all four affected frontend files.
- Confirmed no API or dependency changes were introduced.
- Ran `npm run build` successfully after the changes.
- Reviewed the responsive CSS and control labels manually.

Final outcome:

The accessibility improvements were merged into `main` and pushed to the public repository. Manual browser checks remain part of the final demonstration checklist.

## Activity 4 - Repeated-delete regression test

Prompt used:

```text
Identify one important missing TaskFlow API regression test. Add only a focused test for repeated deletion: create a task, delete it successfully, delete the same ID again, and verify a 404 response with the existing Task not found contract. Do not change production code unless the test exposes a real bug. Run npm test after implementation.
```

Code0 output summary:

- Created a two-task plan: add the repeated-delete API test and run the API test suite.
- Added a test that asserts the first DELETE returns 200 and the second DELETE returns 404 with `Task not found`.
- Made no production-code changes.
- Reported the complete suite passing with 1 suite and 7 tests.

Independent verification:

- Reviewed `server/tests/taskRoutes.test.js` and confirmed the new test exercises the same ID twice.
- Ran `npm test` independently after merging the test.
- Confirmed the existing error-handler log is expected for the 404 case.

Final outcome:

The repeated-delete behavior is now protected by an automated regression test and is included in the submitted repository.

## Activity 5 - Final maintainability review

Prompt used:

```text
Perform a final maintainability review of TaskFlow. Check secret exposure, environment handling, error handling, API consistency, React component responsibilities, unused code, naming, README completeness, test coverage, and deployment risks. Give me a prioritized checklist without modifying files.
```

Code0 output summary:

- Flagged authentication as required before exposing the API publicly.
- Flagged preserving form input after a failed create as a reliability improvement.
- Recommended literal/bounded search, filter validation, clearer environment setup, pagination, and additional API edge-case tests.
- Found no obvious unused frontend components or high-impact naming issues.
- Found no common committed secret assignments or credential-bearing MongoDB URIs in the reviewed repository files.

Independent verification:

- Reviewed the final README and `.env.example` handling.
- Ran `git status`, `npm test`, `npm run build`, and `git remote -v`.
- Confirmed the public repository and `main` branch were up to date.

Final outcome:

The assessment scope was kept stable and the limitations are documented. Authentication, advanced hardening, pagination, and team features are explicitly listed as future improvements rather than being represented as completed functionality.
