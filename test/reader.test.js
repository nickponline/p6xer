import { describe, it, before } from 'node:test';
import assert from 'node:assert';
import { Reader, DCMA14 } from '../src/index.js';
import path from 'path';
import { fileURLToPath } from 'url';
import { existsSync } from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const testFiles = [
  'sample-1.xer',
  'sample-2.xer',
  'sample-3.xer'
];

// Check if any test files exist
const availableFiles = testFiles.filter(f => existsSync(path.join(__dirname, '..', f)));

if (availableFiles.length === 0) {
  console.log('\n⚠️  No XER test files found.');
  console.log('   To run tests, place .xer files in the project root directory.');
  console.log('   Expected files: sample-1.xer, sample-2.xer, sample-3.xer');
  console.log('   Or set XER_TEST_FILE environment variable to specify a custom path.\n');
}

// Allow custom test file via environment variable
const customTestFile = process.env.XER_TEST_FILE;
if (customTestFile && existsSync(customTestFile)) {
  availableFiles.push(customTestFile);
}

describe('XER Parser', () => {
  describe('Reader', () => {
    for (const filename of availableFiles) {
      const filepath = filename.includes(path.sep) ? filename : path.join(__dirname, '..', filename);

      if (!existsSync(filepath)) {
        continue;
      }

      describe(`File: ${filename}`, () => {
        let reader;

        before(() => {
          reader = new Reader(filepath);
        });

        it('should parse the file without errors', () => {
          assert.ok(reader, 'Reader should be created');
        });

        it('should have projects', () => {
          assert.ok(reader.projects.length > 0, 'Should have at least one project');
        });

        it('should have activities', () => {
          assert.ok(reader.activities.count > 0, 'Should have at least one activity');
        });

        it('should have WBS elements', () => {
          assert.ok(reader.wbss.length > 0, 'Should have at least one WBS');
        });

        it('should have calendars', () => {
          assert.ok(reader.calendars.length > 0, 'Should have at least one calendar');
        });

        it('activities should have valid task codes', () => {
          for (const task of reader.activities) {
            assert.ok(task.taskCode, 'Task should have a task code');
            break; // Just check first one
          }
        });

        it('activities should have start/end dates', () => {
          let foundWithDates = false;
          for (const task of reader.activities) {
            if (task.startDate || task.endDate) {
              foundWithDates = true;
              break;
            }
          }
          assert.ok(foundWithDates, 'At least one task should have dates');
        });

        it('should parse predecessors', () => {
          assert.ok(reader.relations, 'Relations should exist');
        });

        it('WBS elements should have names', () => {
          for (const wbs of reader.wbss) {
            assert.ok(wbs.wbsName, 'WBS should have a name');
            break; // Just check first one
          }
        });

        it('calendars should have day hour count', () => {
          for (const cal of reader.calendars) {
            assert.ok(cal.dayHrCnt > 0, 'Calendar should have day hour count');
            break; // Just check first one
          }
        });
      });
    }
  });

  describe('DCMA14 Analysis', () => {
    for (const filename of availableFiles) {
      const filepath = filename.includes(path.sep) ? filename : path.join(__dirname, '..', filename);

      if (!existsSync(filepath)) {
        continue;
      }

      describe(`File: ${filename}`, () => {
        let reader;
        let dcma;
        let results;

        before(() => {
          reader = new Reader(filepath);
          dcma = new DCMA14(reader);
          results = dcma.analysis();
        });

        it('should perform DCMA14 analysis', () => {
          assert.ok(results, 'Results should exist');
          assert.ok(results.analysis, 'Analysis should exist');
        });

        it('should have summary data', () => {
          assert.ok(results.analysis.summary, 'Summary should exist');
          assert.ok(results.analysis.summary.activity_cnt >= 0, 'Activity count should exist');
          assert.ok(results.analysis.summary.relationship_cnt >= 0, 'Relationship count should exist');
        });

        it('should analyze successors', () => {
          assert.ok(results.analysis.successors, 'Successors analysis should exist');
          assert.ok(typeof results.analysis.successors.cnt === 'number', 'Count should be a number');
          assert.ok(typeof results.analysis.successors.pct === 'number', 'Percentage should be a number');
        });

        it('should analyze predecessors', () => {
          assert.ok(results.analysis.predecessors, 'Predecessors analysis should exist');
          assert.ok(typeof results.analysis.predecessors.cnt === 'number', 'Count should be a number');
        });

        it('should analyze lags', () => {
          assert.ok(results.analysis.lags, 'Lags analysis should exist');
          assert.ok(Array.isArray(results.analysis.lags.relations), 'Relations should be an array');
        });

        it('should analyze leads', () => {
          assert.ok(results.analysis.leads, 'Leads analysis should exist');
        });

        it('should analyze total float', () => {
          assert.ok(results.analysis.totalfloat, 'Total float analysis should exist');
        });

        it('should analyze critical path', () => {
          assert.ok(results.analysis.critical, 'Critical path analysis should exist');
        });

        it('should analyze invalid dates', () => {
          assert.ok(results.analysis.invaliddates, 'Invalid dates analysis should exist');
        });

        it('should analyze resources', () => {
          assert.ok(results.analysis.resources, 'Resources analysis should exist');
        });
      });
    }
  });

  describe('Cross-references', () => {
    if (availableFiles.length === 0) {
      return;
    }

    const firstFile = availableFiles[0];
    const filepath = firstFile.includes(path.sep) ? firstFile : path.join(__dirname, '..', firstFile);

    if (!existsSync(filepath)) {
      return;
    }

    let reader;

    before(() => {
      reader = new Reader(filepath);
    });

    it('activities should reference calendars', () => {
      let foundWithCalendar = false;
      for (const task of reader.activities) {
        if (task.calendar) {
          foundWithCalendar = true;
          assert.ok(task.calendar.clndrId, 'Calendar should have ID');
          break;
        }
      }
      // Not all files may have calendar references
    });

    it('activities should have computed duration', () => {
      for (const task of reader.activities) {
        if (task.targetDrtnHrCnt) {
          assert.ok(typeof task.duration === 'number', 'Duration should be a number');
          break;
        }
      }
    });

    it('projects should return activities', () => {
      for (const project of reader.projects) {
        const activities = project.activities;
        assert.ok(Array.isArray(activities), 'Activities should be an array');
        break;
      }
    });
  });

  describe('Summary functionality', () => {
    if (availableFiles.length === 0) {
      return;
    }

    const firstFile = availableFiles[0];
    const filepath = firstFile.includes(path.sep) ? firstFile : path.join(__dirname, '..', firstFile);

    if (!existsSync(filepath)) {
      return;
    }

    it('should call summary without error', () => {
      const reader = new Reader(filepath);
      // Redirect console.log to suppress output during test
      const originalLog = console.log;
      console.log = () => {};
      try {
        reader.summary();
      } finally {
        console.log = originalLog;
      }
    });
  });
});
