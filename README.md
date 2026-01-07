# p6xer

A JavaScript library for parsing and manipulating Oracle Primavera P6 XER files. Full support for reading, writing, and analyzing project schedules with DCMA 14-point schedule quality assessment.

## Features

- **Full XER Parsing** - Read all standard P6 XER file sections including projects, activities, WBS, calendars, resources, and relationships
- **XER Writing** - Export modified schedules back to XER format
- **DCMA 14-Point Analysis** - Comprehensive schedule quality assessment based on Defense Contract Management Agency standards
- **Rich Object Model** - Intuitive API with cross-referenced objects for easy navigation
- **Zero Dependencies** - Pure JavaScript with no external dependencies
- **ES Modules** - Modern JavaScript module syntax

## Installation

```bash
npm install p6xer
```

## Quick Start

```javascript
import { Reader, DCMA14 } from 'p6xer';

// Parse an XER file
const reader = new Reader('project-schedule.xer');

// Access project data
console.log(`Projects: ${reader.projects.length}`);
console.log(`Activities: ${reader.activities.count}`);
console.log(`Relationships: ${reader.relations.length}`);

// Iterate over activities
for (const task of reader.activities) {
  console.log(`${task.taskCode}: ${task.taskName} (${task.duration} days)`);
}

// Run DCMA 14-point analysis
const dcma = new DCMA14(reader);
const results = dcma.analysis();
console.log(`Critical Path Activities: ${results.analysis.critical.cnt}`);

// Write to a new XER file
reader.write('modified-schedule.xer');
```

## API Reference

### Reader

The main class for parsing XER files.

```javascript
import { Reader } from 'p6xer';

const reader = new Reader('schedule.xer');
```

#### Properties

| Property | Type | Description |
|----------|------|-------------|
| `projects` | `Projects` | Collection of all projects in the file |
| `activities` | `Tasks` | Collection of all activities/tasks |
| `wbss` | `WBSs` | Collection of all WBS elements |
| `relations` | `Predecessors` | Collection of all predecessor relationships |
| `calendars` | `Calendars` | Collection of all calendars |
| `resources` | `Resources` | Collection of all resources |
| `accounts` | `Accounts` | Collection of cost accounts |
| `activitycodes` | `TaskActvs` | Activity code assignments |
| `actvcodes` | `ActivityCodes` | Activity code definitions |
| `acttypes` | `ActTypes` | Activity code types |
| `currencies` | `Currencies` | Currency definitions |
| `obss` | `OBSs` | Organizational breakdown structure |
| `roles` | `Roles` | Resource roles |
| `rolerates` | `RoleRates` | Role rate information |
| `resourcerates` | `ResourceRates` | Resource rate information |
| `resourcecurves` | `ResourceCurves` | Resource distribution curves |
| `resourcecategories` | `ResourceCategories` | Resource category assignments |
| `scheduleoptions` | `SchedOptions` | Scheduling options |
| `activityresources` | `ActivityResources` | Resource assignments to activities |
| `udftypes` | `UDFTypes` | User-defined field types |
| `udfvalues` | `UDFValues` | User-defined field values |
| `pcattypes` | `PCatTypes` | Project category types |
| `pcatvals` | `PCatVals` | Project category values |
| `projpcats` | `ProjCats` | Project category assignments |
| `taskprocs` | `TaskProcs` | Activity steps/procedures |
| `fintmpls` | `FinTmpls` | Financial templates |
| `nonworks` | `NonWorks` | Non-work period types |

#### Methods

```javascript
// Print summary to console
reader.summary();

// Write to XER file
reader.write('output.xer');
```

### Task (Activity)

Represents a schedule activity.

```javascript
for (const task of reader.activities) {
  // Basic properties
  console.log(task.taskId);        // Unique ID
  console.log(task.taskCode);      // Activity ID (e.g., "A1000")
  console.log(task.taskName);      // Activity name
  console.log(task.statusCode);    // "TK_NotStart", "TK_Active", "TK_Complete"

  // Dates
  console.log(task.startDate);     // Actual or planned start
  console.log(task.endDate);       // Actual or planned finish
  console.log(task.earlyStartDate);
  console.log(task.earlyEndDate);
  console.log(task.lateStartDate);
  console.log(task.lateEndDate);

  // Duration and float
  console.log(task.duration);           // Duration in days
  console.log(task.targetDrtnHrCnt);    // Target duration in hours
  console.log(task.remainDrtnHrCnt);    // Remaining duration in hours
  console.log(task.totalFloatHrCnt);    // Total float in hours
  console.log(task.freeFloatHrCnt);     // Free float in hours

  // Relationships
  console.log(task.predecessors);  // Array of predecessor relationships
  console.log(task.successors);    // Array of successor relationships

  // Cross-references
  console.log(task.calendar);      // Assigned calendar object
  console.log(task.resources);     // Assigned resources
  console.log(task.activitycodes); // Assigned activity codes
  console.log(task.constraints);   // Constraint info if present
}
```

### Project

Represents a P6 project.

```javascript
for (const project of reader.projects) {
  console.log(project.projId);
  console.log(project.projShortName);
  console.log(project.planStartDate);
  console.log(project.planEndDate);

  // Get project activities
  const activities = project.activities;

  // Get project WBS
  const wbsElements = project.wbss;
}
```

### WBS (Work Breakdown Structure)

```javascript
for (const wbs of reader.wbss) {
  console.log(wbs.wbsId);
  console.log(wbs.wbsShortName);
  console.log(wbs.wbsName);
  console.log(wbs.parentWbsId);

  // Get activities under this WBS
  const activities = wbs.activities;
}
```

### Calendar

```javascript
for (const cal of reader.calendars) {
  console.log(cal.clndrId);
  console.log(cal.clndrName);
  console.log(cal.dayHrCnt);      // Hours per day
  console.log(cal.weekHrCnt);     // Hours per week
  console.log(cal.workingDays);   // Working days configuration
  console.log(cal.exceptions);    // Holiday exceptions
}
```

### Predecessors (Relationships)

```javascript
// All relationships
for (const rel of reader.relations) {
  console.log(rel.taskPredId);
  console.log(rel.taskId);        // Successor activity ID
  console.log(rel.predTaskId);    // Predecessor activity ID
  console.log(rel.predType);      // "PR_FS", "PR_SS", "PR_FF", "PR_SF"
  console.log(rel.lagHrCnt);      // Lag in hours
}

// Filter by type
const fsRelations = reader.relations.finishToStart;
const leads = reader.relations.leads;  // Negative lags

// Get predecessors/successors for a specific activity
const preds = reader.relations.getPredecessors(taskId);
const succs = reader.relations.getSuccessors(taskId);
```

### Tasks Collection Methods

```javascript
const tasks = reader.activities;

// Find activities
const task = tasks.findById(12345);
const task = tasks.findByCode('A1000');

// Filter by status
const completed = tasks.activitiesByStatus('TK_Complete');
const inProgress = tasks.activitiesByStatus('TK_Active');
const notStarted = tasks.activitiesByStatus('TK_NotStart');

// Filter by WBS
const wbsActivities = tasks.activitiesByWbsId(wbsId);

// Filter by float
const critical = tasks.floatLessThan(0);        // Critical path
const nearCritical = tasks.floatLessThan(10);   // Less than 10 days float
const highFloat = tasks.floatGreaterThan(44);   // More than 44 days

// Filter by duration
const longDuration = tasks.durationGreaterThan(20);  // Over 20 days

// Logic checks
const noSuccessors = tasks.hasNoSuccessor;
const noPredecessors = tasks.hasNoPredecessor;
const hardConstraints = tasks.activitiesWithHardConstraints();

// Get all constraints
const constraints = tasks.constraints;
```

### DCMA14 (Schedule Quality Analysis)

Performs DCMA 14-point schedule assessment.

```javascript
import { Reader, DCMA14 } from 'p6xer';

const reader = new Reader('schedule.xer');
const dcma = new DCMA14(reader, {
  durationLimit: 44,  // Flag activities over 44 days (default: 1)
  lagLimit: 0,        // Flag relationships with lag > 0 (default: 0)
  tfLimit: 44         // Flag activities with float > 44 days (default: 0)
});

const results = dcma.analysis();
```

#### Analysis Results Structure

```javascript
{
  analysis: {
    summary: {
      activity_cnt: 381,
      relationship_cnt: 619
    },

    // 1. Missing Predecessors
    predecessors: {
      cnt: 1,
      activities: [...],
      pct: 0.0026
    },

    // 2. Missing Successors
    successors: {
      cnt: 5,
      activities: [...],
      pct: 0.0131
    },

    // 3. Lags
    lags: {
      cnt: 45,
      relations: [...],
      pct: 0.0727
    },

    // 4. Leads (negative lags)
    leads: {
      cnt: 0,
      relations: [...],
      pct: 0
    },

    // 5. Relationship Types
    relations: {
      fs_cnt: 511,
      relationship: [...]
    },

    // 6. Hard Constraints
    constraints: {
      cstr_cnt: 0,
      cstrs: [...]
    },

    // 7. High Float
    totalfloat: {
      cnt: 200,
      activities: [...],
      pct: 0.5249
    },

    // 8. Negative Float
    negativefloat: {
      cnt: 0,
      activities: [...],
      pct: 0
    },

    // 9. High Duration
    duration: {
      cnt: 150,
      activities: [...],
      pct: 0.3937
    },

    // 10. Invalid Dates
    invaliddates: {
      actual_start: [...],
      actual_finish: [...],
      early_start: [...],
      early_finish: [...],
      cnt: 0,
      pct: 0
    },

    // 11. Resources
    resources: {
      activities: [...],
      cnt: 381,
      pct: 1.0
    },

    // 12. Slippage
    slippage: {
      activities: [...],
      cnt: 50,
      pct: 0.1312
    },

    // 13. Critical Path
    critical: {
      activities: [...],
      cnt: 33,
      pct: 0.0866
    }
  }
}
```

## XER File Format

XER files are tab-separated value files exported from Oracle Primavera P6. The format consists of:

- **Header** (`ERMHDR`) - File metadata
- **Table definitions** (`%T`) - Table name markers
- **Field definitions** (`%F`) - Column headers
- **Records** (`%R`) - Data rows
- **End marker** (`%E`) - End of file

### Supported Tables

| Table | Description |
|-------|-------------|
| `CURRTYPE` | Currencies |
| `ROLES` | Resource roles |
| `ACCOUNT` | Cost accounts |
| `ROLERATE` | Role rates |
| `OBS` | Organizational breakdown structure |
| `RCATTYPE` | Resource category types |
| `UDFTYPE` | User-defined field types |
| `RCATVAL` | Resource category values |
| `PROJECT` | Projects |
| `CALENDAR` | Calendars |
| `SCHEDOPTIONS` | Scheduling options |
| `PROJWBS` | WBS elements |
| `RSRC` | Resources |
| `RSRCCURVDATA` | Resource curves |
| `ACTVTYPE` | Activity code types |
| `PCATTYPE` | Project category types |
| `PROJPCAT` | Project category assignments |
| `PCATVAL` | Project category values |
| `RSRCRATE` | Resource rates |
| `RSRCRCAT` | Resource category assignments |
| `TASK` | Activities |
| `ACTVCODE` | Activity codes |
| `TASKPRED` | Predecessor relationships |
| `TASKRSRC` | Resource assignments |
| `TASKPROC` | Activity steps |
| `TASKACTV` | Activity code assignments |
| `UDFVALUE` | User-defined field values |
| `FINTMPL` | Financial templates |
| `NONWORK` | Non-work periods |

## Examples

### Finding Critical Path Activities

```javascript
import { Reader } from 'p6xer';

const reader = new Reader('schedule.xer');

// Method 1: Using float filter
const critical = reader.activities.floatLessThan(0);

// Method 2: Direct filter
const criticalPath = [];
for (const task of reader.activities) {
  if (task.totalFloatHrCnt !== null && task.totalFloatHrCnt <= 0) {
    criticalPath.push(task);
  }
}

console.log(`Critical path has ${criticalPath.length} activities`);
```

### Analyzing Schedule Logic

```javascript
import { Reader } from 'p6xer';

const reader = new Reader('schedule.xer');

// Find activities without predecessors (potential schedule gaps)
const noPreds = reader.activities.hasNoPredecessor;
console.log(`Activities without predecessors: ${noPreds.length}`);
for (const task of noPreds) {
  console.log(`  - ${task.taskCode}: ${task.taskName}`);
}

// Find activities without successors (potential open ends)
const noSuccs = reader.activities.hasNoSuccessor;
console.log(`Activities without successors: ${noSuccs.length}`);

// Analyze relationship types
const allRels = reader.relations.relations;
const fsCount = reader.relations.finishToStart.length;
const ssCount = allRels.filter(r => r.predType === 'PR_SS').length;
const ffCount = allRels.filter(r => r.predType === 'PR_FF').length;
const sfCount = allRels.filter(r => r.predType === 'PR_SF').length;

console.log(`Relationship types:`);
console.log(`  FS: ${fsCount} (${(fsCount/allRels.length*100).toFixed(1)}%)`);
console.log(`  SS: ${ssCount} (${(ssCount/allRels.length*100).toFixed(1)}%)`);
console.log(`  FF: ${ffCount} (${(ffCount/allRels.length*100).toFixed(1)}%)`);
console.log(`  SF: ${sfCount} (${(sfCount/allRels.length*100).toFixed(1)}%)`);
```

### Generating a Schedule Report

```javascript
import { Reader, DCMA14 } from 'p6xer';

const reader = new Reader('schedule.xer');

// Project summary
for (const project of reader.projects) {
  console.log(`\n=== ${project.projShortName} ===`);
  console.log(`Start: ${project.planStartDate}`);
  console.log(`Finish: ${project.planEndDate}`);
}

// Activity summary
const tasks = reader.activities;
const completed = tasks.activitiesByStatus('TK_Complete').length;
const inProgress = tasks.activitiesByStatus('TK_Active').length;
const notStarted = tasks.activitiesByStatus('TK_NotStart').length;

console.log(`\nActivity Status:`);
console.log(`  Complete: ${completed}`);
console.log(`  In Progress: ${inProgress}`);
console.log(`  Not Started: ${notStarted}`);
console.log(`  Total: ${tasks.count}`);

// DCMA Analysis
const dcma = new DCMA14(reader);
const results = dcma.analysis();

console.log(`\nDCMA 14-Point Analysis:`);
console.log(`  Missing Predecessors: ${results.analysis.predecessors.cnt}`);
console.log(`  Missing Successors: ${results.analysis.successors.cnt}`);
console.log(`  Critical Activities: ${results.analysis.critical.cnt}`);
console.log(`  Negative Float: ${results.analysis.negativefloat.cnt}`);
```

### Modifying and Saving

```javascript
import { Reader } from 'p6xer';

const reader = new Reader('input.xer');

// Note: Direct modification of parsed objects is supported
// Changes are preserved when writing

// Write to new file
reader.write('output.xer');
```

## TypeScript Support

This library is written in JavaScript with ES modules. TypeScript users can create declaration files or use JSDoc comments for type hints.

## Requirements

- Node.js 18.0.0 or higher
- ES Module support

### 1.0.0

- Initial release
- Full XER parsing support
- XER writing support
- DCMA 14-point analysis
- 24 model classes
- 20 collection classes
- Comprehensive test suite
