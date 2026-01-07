/**
 * DCMA 14-point analysis for project schedule quality assessment
 *
 * Performs a comprehensive analysis of a project schedule based on the
 * Defense Contract Management Agency (DCMA) 14-point assessment criteria.
 *
 * @param {Reader} programme - The project programme/schedule to analyze
 * @param {number} durationLimit - Threshold for activity duration analysis (default: 1)
 * @param {number} lagLimit - Threshold for relationship lag analysis (default: 0)
 * @param {number} tfLimit - Threshold for total float analysis (default: 0)
 */
export class DCMA14 {
  constructor(programme, durationLimit = 1, lagLimit = 0, tfLimit = 0) {
    this.count = 0;
    this.programme = programme;
    this.durLimit = durationLimit;
    this.lagLimit = lagLimit;
    this.tfLimit = tfLimit;
    this.results = { analysis: {} };
  }

  /**
   * Perform the complete DCMA 14-point analysis
   * @returns {object} Analysis results containing all 14 assessment points
   */
  analysis() {
    this.activityCount = this.programme.activities.length;
    this.relationCount = this.programme.relations.length;

    this.results.analysis.summary = {
      activity_cnt: this.activityCount,
      relationship_cnt: this.relationCount
    };

    // 1.1 Successors
    this.noSuccessors = this.chkSuccessors();
    this.noSuccessorsCnt = this.noSuccessors.length;
    this.results.analysis.successors = {
      cnt: this.noSuccessorsCnt,
      activities: this.noSuccessors.map(x => this.getActivity(x.taskId)),
      pct: this.noSuccessorsCnt / this.activityCount
    };

    // 1.2 Predecessors
    this.noPredecessors = this.chkPredecessors();
    this.noPredecessorsCnt = this.noPredecessors.length;
    this.results.analysis.predecessors = {
      cnt: this.noPredecessorsCnt,
      activities: this.noPredecessors.map(x => this.getActivity(x.taskId)),
      pct: this.noPredecessorsCnt / this.activityCount
    };

    // 2 Lags
    this.lags = this.programme.relations.relations.filter(x =>
      x.lagHrCnt !== null && x.lagHrCnt > this.lagLimit
    );
    this.results.analysis.lags = {
      cnt: this.lags.length,
      relations: this.lags.map(x => ({
        successor: this.getActivity(x.taskId),
        predecessor: this.getActivity(x.predTaskId),
        type: x.predType,
        lag: Math.floor((x.lagHrCnt || 0) / 8.0)
      })),
      pct: this.lags.length / this.relationCount
    };

    // 3 Leads
    this.leads = this.programme.relations.leads;
    this.results.analysis.leads = {
      cnt: this.leads.length,
      relations: this.leads.map(x => ({
        successor: this.getActivity(x.taskId),
        predecessor: this.getActivity(x.predTaskId),
        type: x.predType,
        lag: Math.floor((x.lagHrCnt || 0) / 8.0)
      })),
      pct: this.leads.length / this.relationCount
    };

    // 4 Relationships
    this.fsRel = this.programme.relations.finishToStart;
    this.results.analysis.relations = {
      fs_cnt: this.fsRel.length,
      relationship: this.fsRel.map(x => ({
        successor: this.getActivity(x.taskId),
        predecessor: this.getActivity(x.predTaskId),
        type: x.predType,
        lag: Math.floor((x.lagHrCnt || 0) / 8.0)
      }))
    };

    // 5 Constraints
    const hardConstraints = ['CS_MANDFIN', 'CS_MANDSTART'];
    this.constraints = this.programme.activities.activities.filter(x =>
      x.cstrType && hardConstraints.includes(x.cstrType)
    );
    this.results.analysis.constraints = {
      cstr_cnt: this.constraints.length,
      cstrs: this.constraints.map(x => this.getActivity(x.taskId))
    };

    // 6 Large Total Float
    this.totalfloat = this.programme.activities.activities.filter(x =>
      x.totalFloatHrCnt !== null && x.totalFloatHrCnt / 8.0 > this.tfLimit
    );
    this.results.analysis.totalfloat = {
      cnt: this.totalfloat.length,
      activities: this.totalfloat.map(x => this.getActivity(x.taskId)),
      pct: this.totalfloat.length / this.activityCount
    };

    // 7 Negative Total Float
    this.negativefloat = this.programme.activities.activities.filter(x =>
      x.totalFloatHrCnt !== null && x.totalFloatHrCnt / 8.0 < 0
    );
    this.results.analysis.negativefloat = {
      cnt: this.negativefloat.length,
      activities: this.negativefloat.map(x => this.getActivity(x.taskId)),
      pct: this.negativefloat.length / this.activityCount
    };

    // 8 Durations
    this.duration = this.programme.activities.activities.filter(x =>
      x.duration > this.durLimit
    );
    this.results.analysis.duration = {
      cnt: this.duration.length,
      activities: this.duration.map(x => this.getActivity(x.taskId)),
      pct: this.duration.length / this.activityCount
    };

    // 9 Check for Invalid Dates
    const dataDate = {};
    for (const x of this.programme.projects) {
      if (x.lastRecalcDate && x.lastRecalcDate.trim()) {
        try {
          dataDate[String(x.projId)] = new Date(x.lastRecalcDate.replace(' ', 'T'));
        } catch {
          dataDate[String(x.projId)] = new Date();
        }
      } else {
        dataDate[String(x.projId)] = new Date();
      }
    }

    this.invalidactualstart = this.programme.activities.activities.filter(x =>
      x.actStartDate !== null && x.actStartDate > dataDate[String(x.projId)]
    );
    this.invalidactualfinish = this.programme.activities.activities.filter(x =>
      x.actEndDate !== null && x.actEndDate > dataDate[String(x.projId)]
    );
    this.invalidearlystart = this.programme.activities.activities.filter(x =>
      x.earlyStartDate !== null && x.earlyStartDate < dataDate[String(x.projId)]
    );
    this.invalidearlyfinish = this.programme.activities.activities.filter(x =>
      x.earlyEndDate !== null && x.earlyEndDate < dataDate[String(x.projId)]
    );

    const invalidCnt = this.invalidactualfinish.length + this.invalidactualstart.length +
      this.invalidearlystart.length + this.invalidearlyfinish.length;

    this.results.analysis.invaliddates = {
      actual_start: this.invalidactualstart.map(x => this.getActivity(x.taskId)),
      actual_finish: this.invalidactualfinish.map(x => this.getActivity(x.taskId)),
      early_start: this.invalidearlystart.map(x => this.getActivity(x.taskId)),
      early_finish: this.invalidearlyfinish.map(x => this.getActivity(x.taskId)),
      cnt: invalidCnt,
      pct: invalidCnt / this.activityCount
    };

    // 10 Check Resource Assignments
    const noResources = [];
    const tasksIds = this.programme.activities.activities.map(x => x.taskId);
    for (const tId of tasksIds) {
      const assignments = this.programme.activityresources.findByActivityId(tId);
      if (assignments.length === 0) {
        noResources.push(tId);
      }
    }
    this.results.analysis.resources = {
      activities: noResources.map(x => this.getActivity(x)),
      cnt: noResources.length,
      pct: noResources.length / this.activityCount
    };

    // 11 Slippage from Target
    this.actualendslippage = this.programme.activities.activities.filter(x =>
      x.actEndDate !== null && x.targetEndDate !== null && x.actEndDate > x.targetEndDate
    );
    this.earlyendslippage = this.programme.activities.activities.filter(x =>
      x.earlyEndDate !== null && x.targetEndDate !== null && x.earlyEndDate > x.targetEndDate
    );
    const slipped = [...this.actualendslippage, ...this.earlyendslippage];
    this.results.analysis.slippage = {
      activities: slipped.map(x => ({
        id: x.taskCode,
        name: x.taskName,
        early_finish: x.earlyEndDate ? x.earlyEndDate.toISOString() : null,
        planned_finish: x.targetEndDate ? x.targetEndDate.toISOString() : null
      })),
      cnt: slipped.length,
      pct: slipped.length / this.activityCount
    };

    // 12 & 13 Critical Path
    const critical = this.programme.activities.activities.filter(x =>
      x.totalFloatHrCnt !== null && x.totalFloatHrCnt <= 0
    );
    this.results.analysis.critical = {
      activities: critical.map(x => this.getActivity(x.taskId)),
      cnt: critical.length,
      pct: critical.length / this.activityCount
    };

    return this.results;
  }

  /**
   * Check for activities with no successors
   * @returns {Array} Activities that have no successor relationships
   */
  chkSuccessors() {
    return this.programme.activities.hasNoSuccessor;
  }

  /**
   * Check for activities with no predecessors
   * @returns {Array} Activities that have no predecessor relationships
   */
  chkPredecessors() {
    return this.programme.activities.hasNoPredecessor;
  }

  /**
   * Get activity information by ID
   * @param {number} id - Activity ID to retrieve
   * @returns {object|null} Activity information including id, name, duration, and total float
   */
  getActivity(id) {
    const activity = this.programme.activities.findById(id);
    if (Array.isArray(activity) && activity.length === 0) {
      return null;
    }
    return {
      id: activity.taskCode,
      name: activity.taskName,
      duration: activity.duration,
      tf: activity.totalFloatHrCnt ? activity.totalFloatHrCnt / 8.0 : 0
    };
  }
}
