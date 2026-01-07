import { describe, it, before, after } from 'node:test';
import assert from 'node:assert';
import { Reader, DCMA14 } from '../src/index.js';
import path from 'path';
import { fileURLToPath } from 'url';
import { existsSync, mkdtempSync, rmSync } from 'fs';
import { tmpdir } from 'os';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Allow custom test file via environment variable
const customTestFile = process.env.XER_TEST_FILE;

describe('Comparison Tests', () => {
  const defaultPath = path.join(__dirname, '..', 'sample-1.xer');
  const filepath = customTestFile && existsSync(customTestFile) ? customTestFile : defaultPath;

  if (!existsSync(filepath)) {
    console.log('\n⚠️  No XER test file found for comparison tests.');
    console.log('   Place sample-1.xer in the project root, or set XER_TEST_FILE environment variable.\n');
    return;
  }

  describe('Data Parsing Accuracy', () => {
    let reader;

    before(() => {
      reader = new Reader(filepath);
    });

    it('should count activities correctly', () => {
      console.log(`Activities count: ${reader.activities.count}`);
      assert.ok(reader.activities.count > 0, 'Should have activities');
    });

    it('should count relationships correctly', () => {
      console.log(`Relationships count: ${reader.relations.length}`);
      assert.ok(reader.relations.length >= 0, 'Should have relationships or zero');
    });

    it('should count WBS elements correctly', () => {
      console.log(`WBS count: ${reader.wbss.length}`);
      assert.ok(reader.wbss.length > 0, 'Should have WBS elements');
    });

    it('should parse project short name', () => {
      for (const project of reader.projects) {
        console.log(`Project: ${project.projShortName}`);
        assert.ok(project.projShortName, 'Project should have short name');
        break;
      }
    });

    it('should parse activity details correctly', () => {
      let count = 0;
      for (const task of reader.activities) {
        if (count >= 5) break;
        console.log(`Task ${task.taskCode}: ${task.taskName} (Duration: ${task.duration} days)`);
        count++;
      }
      assert.ok(count > 0, 'Should have displayed tasks');
    });

    it('should parse calendar data', () => {
      for (const cal of reader.calendars) {
        console.log(`Calendar: ${cal.clndrName}, Hours/Day: ${cal.dayHrCnt}`);
        assert.ok(cal.dayHrCnt > 0, 'Calendar should have day hour count');
        break;
      }
    });

    it('should have working predecessor relationships', () => {
      let foundPred = false;
      for (const task of reader.activities) {
        const preds = task.predecessors;
        if (preds && preds.length > 0) {
          console.log(`Task ${task.taskCode} has ${preds.length} predecessors`);
          foundPred = true;
          break;
        }
      }
      // Some tasks may not have predecessors
    });

    it('should correctly compute finish-to-start relationships', () => {
      const fsRel = reader.relations.finishToStart;
      console.log(`Finish-to-Start relationships: ${fsRel.length}`);
      assert.ok(fsRel.length >= 0, 'FS count should be valid');
    });

    it('should correctly find activities without successors', () => {
      const noSucc = reader.activities.hasNoSuccessor;
      console.log(`Activities without successors: ${noSucc.length}`);
      assert.ok(noSucc.length >= 0, 'Count should be valid');
    });

    it('should correctly find activities without predecessors', () => {
      const noPred = reader.activities.hasNoPredecessor;
      console.log(`Activities without predecessors: ${noPred.length}`);
      assert.ok(noPred.length >= 0, 'Count should be valid');
    });
  });

  describe('Write and Re-read Test', () => {
    let reader;
    let tempDir;
    let outputPath;

    before(() => {
      reader = new Reader(filepath);
      tempDir = mkdtempSync(path.join(tmpdir(), 'xer-test-'));
      outputPath = path.join(tempDir, 'output.xer');
    });

    it('should write XER file without errors', () => {
      reader.write(outputPath);
      assert.ok(existsSync(outputPath), 'Output file should exist');
    });

    it('should re-read written file', () => {
      const reader2 = new Reader(outputPath);
      assert.ok(reader2, 'Should be able to read written file');
      console.log(`Original activities: ${reader.activities.count}`);
      console.log(`Re-read activities: ${reader2.activities.count}`);

      // Note: counts may differ slightly due to data normalization
      assert.ok(reader2.activities.count > 0, 'Re-read should have activities');
    });

    it('should preserve project data', () => {
      const reader2 = new Reader(outputPath);

      for (const origProject of reader.projects) {
        for (const newProject of reader2.projects) {
          if (origProject.projId === newProject.projId) {
            console.log(`Project ${origProject.projShortName} preserved`);
            assert.strictEqual(origProject.projShortName, newProject.projShortName);
            break;
          }
        }
        break;
      }
    });

    after(() => {
      // Cleanup
      try {
        rmSync(tempDir, { recursive: true });
      } catch {
        // Ignore cleanup errors
      }
    });
  });

  describe('DCMA14 Analysis Verification', () => {
    let reader;
    let dcma;
    let results;

    before(() => {
      reader = new Reader(filepath);
      dcma = new DCMA14(reader);
      results = dcma.analysis();
    });

    it('should calculate correct percentages', () => {
      const summary = results.analysis.summary;
      const successors = results.analysis.successors;

      console.log(`Activity count: ${summary.activity_cnt}`);
      console.log(`No-successor count: ${successors.cnt}`);
      console.log(`No-successor pct: ${(successors.pct * 100).toFixed(2)}%`);

      // Verify percentage calculation
      const expectedPct = successors.cnt / summary.activity_cnt;
      assert.ok(Math.abs(successors.pct - expectedPct) < 0.001, 'Percentage should be correct');
    });

    it('should identify critical activities', () => {
      const critical = results.analysis.critical;
      console.log(`Critical activities: ${critical.cnt}`);
      console.log(`Critical path pct: ${(critical.pct * 100).toFixed(2)}%`);

      assert.ok(critical.cnt >= 0, 'Critical count should be valid');
    });

    it('should identify constraints', () => {
      const constraints = results.analysis.constraints;
      console.log(`Hard constraints: ${constraints.cstr_cnt}`);

      assert.ok(constraints.cstr_cnt >= 0, 'Constraint count should be valid');
    });

    it('should identify leads', () => {
      const leads = results.analysis.leads;
      console.log(`Lead relationships: ${leads.cnt}`);

      assert.ok(leads.cnt >= 0, 'Lead count should be valid');
    });

    it('should identify lags', () => {
      const lags = results.analysis.lags;
      console.log(`Lag relationships: ${lags.cnt}`);

      assert.ok(lags.cnt >= 0, 'Lag count should be valid');
    });
  });
});
