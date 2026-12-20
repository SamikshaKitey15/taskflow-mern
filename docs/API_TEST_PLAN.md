# TaskFlow test plan

## Automated API tests

| Scenario | Expected result |
|---|---|
| `GET /api/health` | `200` and `status: ok` |
| Create a valid task | `201` and persisted task |
| Create task with a short title | `400` with field validation error |
| Filter by status and search | Only matching task is returned |
| Update a missing task | `404` |

## Manual UI checks

- Create, edit, complete, and delete a task.
- Search and filter tasks.
- Refresh the browser and confirm data remains in MongoDB.
- Submit an invalid title and confirm inline validation.
- Stop the API and confirm a useful error state appears.
- Check the layout at desktop and mobile widths.
