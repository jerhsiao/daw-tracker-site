# Logic Pro Tracker

Logic Pro Tracker records Logic Pro sessions, project changes, plugin use, and bounces on your Mac. It stores the data in `~/Library/Application Support/com.dawtracker.app/tracker.db`. Tracking works offline, without telemetry or cloud sync.

## Setup

1. Open Tracker and go to **Settings > Library Source**. Tracker suggests folders based on existing project paths and common Logic locations under `~/Music`.
2. Select your Logic projects folder and run a scan. The scan also indexes project `Bounces/` folders.
3. Leave Tracker running and open a project in Logic. Enable macOS Automation access for reliable project, playback, and recording detection. Basic tracking still works without it.

Tracker reads the current BPM, key, and time signature from `Alternatives/000/MetaData.plist` in `.logicx` bundles. Compatibility depends on the bundle structure and project-adjacent `Bounces/` folders. Legacy project formats are unsupported.

## Sessions

Tracker checks Logic every five seconds and captures snapshots periodically and when you save. On first launch, placeholders appear while data loads.

With inactive-time tracking enabled, time counts as inactive once system input has been idle for the configured threshold and Logic is neither playing nor recording. Set the threshold in seconds or minutes, from 30 seconds to two hours. The default is five minutes. Settings also lets you start hidden in the Dock, open the window with Logic, quit when Logic closes, or hide the window to the Dock when it closes.

## Reports

**Overview** shows total, work, and inactive time. It includes Time Tracked, Most Time Tracked, and Project Progress charts. Optional charts cover bounces over time, activity by date, and time-weighted plugin use. Filter by folder, stage, work mode, or date range (7, 30, or 90 days, all dates, or a custom range).

Plugins, Library, and Deliverables each have **Tracked Projects** and **All Projects** views. Switching to All Projects resets the date range to All. You can then choose another range.

| View | Date used for filtering, in order of availability |
| --- | --- |
| Plugins | `file_modified_at`, `last_opened_at`, `created_at` |
| Library | `file_modified_at`, `last_opened_at`, latest snapshot capture, `created_at` |
| Deliverables | Bounce modification time, then capture time |

**Plugins** ranks plugins and compares use by folder and stage. Filter by folder, stage, and date. To correct a category, drag the plugin or right-click to move or remove it. Save or cancel the batch of edits.

**Library** lists BPM, key, time signature, track count, size, and modification date. Search, sort, or page through the table and filter by folder, stage, key, time signature, or BPM range. Charts show distributions and top projects. Use All Projects to return a project to the tracked list.

**Deliverables** lists recent bounces with playback, duration, date, size, and links to each project. Rows include folder, stage, key, BPM, and time signature. Add or edit tags inline, or right-click to remove one. Filter by folder, stage, date, key, or tag, change the sort order, and compare counts by folder, stage, or tag. The list starts with 50 rows. Select **Load more** for the next batch.

Switching project views can rescan bounces and update the list and charts. Tracker limits repeated scans during rapid switching. Folder and stage filters update the view directly. **Refresh** rescans the current scope.

**Project Detail** shows time tracked, track and audio file counts, progress over time, bounce playback and tags, notes, and session history. Set the project stage here. The last-opened line includes file size and project age.

BPM, key, time signature, and sample rate appear beside the project title. Each field shows up to three values and `+N` for additional values. Use the information button to add or remove BPM, key, and time signature values. Detected values remain read-only. Library filters and distributions include manual values alongside detected values. Deliverables uses both for its key filter and row labels. Both views mark fields with additional values as `<value> (multiple)`.

## Build the product site

From the repository root, run `npm ci` and `npm run dev` for local development. Use `npm run build` to generate the site in `dist/`. The site's `/download` page has the macOS installer, system requirements, and installation instructions.
