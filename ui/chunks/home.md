---
type: ui-chunk:chunk
plugin: storage
id: home
title: Unified Storage Capacity and Recovery Evidence
description: Inspect mesh and cloud disk pressure, APFS shared pools, placement plans, safe cache previews, backup automation outcomes, and Drive metadata.
timestamp: "2026-12-30T21:55:00Z"
intents: [check disk pressure, inspect storage capacity, preview storage placement, check backup health, browse drive metadata]
surfaces: [page]
panel: home
operations: [status, home-summary, inventory, mounts, drive-browse, shared-drives, drive-scan, backup-health, pressure, source-file-plan, directory-plan, cross-pool-drill, copy-drill, placement-plan, cleanup-plan, restore-drill]
data: ["pressure:/freeBytes", "pressure:/state", "inventory:/disks"]
---
<section data-design-component="metric" aria-label="Storage capacity and recovery">
  <h2>Storage capacity &amp; recovery evidence</h2>
  <p>Inspect mesh and cloud capacity pools, non-destructive placement plans, cache previews, and backup automation outcomes without mutating files.</p>
</section>
