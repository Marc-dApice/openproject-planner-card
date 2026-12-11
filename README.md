# OpenProject Planner Dashboard

Frontend only. Requires a separately installed and configured OpenProject companion service that authorizes the signed-in Home Assistant account. This repository does not contain the companion service, Home Assistant or OpenProject credentials, household data or site settings.

## Install

In Home Assistant, open Settings → Marketplace → Add from link, add this public repository, choose Dashboard if asked, then install the verified release. Reload Home Assistant to load the frontend module. Marketplace does not configure your OpenProject connection or change project permissions.

Do not expose work notes through shared Home Assistant entities. If no authorized companion is configured, the dashboard must not show task contents or accept writes.

## Roll back

Use Marketplace to uninstall the dashboard resource or install the previous compatible version. This does not delete OpenProject tasks. Stop or disable the separate companion independently if you need to pause synchronization.

## Add the card to a dashboard

Search for **OpenProject Planner** in Add Card. A manual card configuration can use the following example:

    type: custom:openproject-planner-card
    mode: todo

Use mode kanban or timeline for those views. If desired, provide project_labels with local labels for the companion aliases bau, ede and intake. The labels do not change authorization or route tasks.
