# OpenProject Planner v0.2.3 release checklist

This upgrades the existing `custom:openproject-planner-card` in place. It does not create or replace a dashboard.

- Today groups New, In progress, and Completed today, with other open tasks separated below.
- The card advances a task one status at a time and waits for the companion to confirm.
- With the matching companion and enrolled labels, All is the default filter. Choose Groceries, Appointments, Home, Work, School or Other, plus Hardware only when the authorized worker reports its enrolled capability. New tasks need at least one label and can appear under more than one filter.
- Completed today covers confirmed closes made through the Planner, not closes made directly in OpenProject.
- The current companion can stay in place while upgrading the card. Task labels remain hidden until the matching companion enables them.
- Back up the existing card, companion and settings. Upgrade the card first, then the companion with the six existing label IDs. For rollback, restore the previous companion/settings and verify Quick Add before reverting the card to v0.2.2.

The offline Core 2026.12.2 Marketplace package test used fixture GitHub responses and the exact JavaScript bytes. Browser tests used simulated tasks. Do not use a release branch as a production upgrade before the provider and release checks have passed.
