# v0.2.3 candidate (not for production)
Updates the existing `custom:openproject-planner-card` in place. No dashboard, card type, or resource URL change is required.

- Today separates New, In progress and Completed today; other open tasks remain separate.
- A quick checkbox advances one status at a time. It waits for the companion to acknowledge the write.
- With task labels enabled in the private companion: filter All by default, or Groceries, Appointments, Home, Work, School or Other. New tasks require at least one tag and can carry several.
- An older companion still supports the existing untagged Quick Add contract. The new tag picker/filter stay hidden rather than pretending to save tags.
- The completion lane shows confirmed closes through the Planner. It does not claim to include closes made directly in OpenProject or older closes without a confirmation. The date is calculated in Australia/Sydney.

Do not upgrade production from this branch. The coordinated private companion candidate must pass staging, including label persistence, scope checks, gateway compatibility, and a rollback rehearsal. This repository remains frontend-only.
