# Workboard - Design Decisions

## 1. The Three Questions

I designed the dashboard around three questions a production team member would want answered at 10 AM:

1. **What needs my attention right now?** - Overdue jobs, blocked jobs and urgent-priority work..
2. **What deadlines are coming up?** - Jobs due today and upcoming deadlines.
3. **Who is responsible for the work?** - Assigned team members, client and brand.

## 2. Design Decisions

- **Prioritised important work:** Added summary cards for total jobs, overdue jobs, blocked jobs, and jobs due today.
- **Grouped urgent work:** Created a dedicated "Needs your attention" section to make important jobs easier to identify.
- **Simplified the work table:** Grouped job details, client and brand information, status, priority, owners, and due dates into a cleaner layout.
- **Added useful filters:** Users can search jobs and filter by client, status, and priority.
- **Improved navigation:** Added quick navigation for all work, jobs needing attention, blocked jobs, and individual clients.
- **Supported both themes:** Added light and dark modes.
- **Made it responsive:** Designed the dashboard to work on both laptop and mobile screens.

## 3. Data States

The dashboard supports all three required states:

- **Normal:** Displays the original 50 work items.
- **Empty:** Displays an appropriate empty state when there is no data.
- **Overloaded:** Handles 250 work items (5x the original dataset).

All dashboard information and filters use the provided JSON data files.

## 4. AI Tool Usage

I used AI tools to help understand the assignment, plan the dashboard structure, improve the HTML/CSS/JavaScript implementation, and debug issues. I reviewed and tested the implementation locally, including responsive layouts, themes, filters, and all three data states.