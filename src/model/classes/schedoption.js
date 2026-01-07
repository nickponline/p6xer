/**
 * SchedOption class represents scheduling options for a project
 */
export class SchedOption {
  static objList = [];

  constructor(params) {
    this.schedoptionsId = params.schedoptions_id ? parseInt(params.schedoptions_id.trim()) : null;
    this.projId = params.proj_id ? parseInt(params.proj_id.trim()) : null;
    this.schedOuterDependType = params.sched_outer_depend_type ? params.sched_outer_depend_type.trim() : null;
    this.schedOpenCriticalFlag = params.sched_open_critical_flag ? params.sched_open_critical_flag.trim() : null;
    this.schedLagEarlyStartFlag = params.sched_lag_early_start_flag ? params.sched_lag_early_start_flag.trim() : null;
    this.schedRetainedLogic = params.sched_retained_logic ? params.sched_retained_logic.trim() : null;
    this.schedSetplantoforecast = params.sched_setplantoforecast ? params.sched_setplantoforecast.trim() : null;
    this.schedFloatType = params.sched_float_type ? params.sched_float_type.trim() : null;
    this.schedCalendarOnRelationshipLag = params.sched_calendar_on_relationship_lag ? params.sched_calendar_on_relationship_lag.trim() : null;
    this.schedUseExpectEndFlag = params.sched_use_expect_end_flag ? params.sched_use_expect_end_flag.trim() : null;
    this.schedProgressOverride = params.sched_progress_override ? params.sched_progress_override.trim() : null;
    this.levelFloatThrsCnt = params.level_float_thrs_cnt ? params.level_float_thrs_cnt.trim() : null;
    this.levelOuterAssignFlag = params.level_outer_assign_flag ? params.level_outer_assign_flag.trim() : null;
    this.levelOuterAssignPriority = params.level_outer_assign_priority ? params.level_outer_assign_priority.trim() : null;
    this.levelOverAllocPct = params.level_over_alloc_pct ? params.level_over_alloc_pct.trim() : null;
    this.levelWithinFloatFlag = params.level_within_float_flag ? params.level_within_float_flag.trim() : null;
    this.levelKeepSchedDateFlag = params.level_keep_sched_date_flag ? params.level_keep_sched_date_flag.trim() : null;
    this.levelAllRsrcFlag = params.level_all_rsrc_flag ? params.level_all_rsrc_flag.trim() : null;
    this.schedUseProjectEndDateForFloat = params.sched_use_project_end_date_for_float ? params.sched_use_project_end_date_for_float.trim() : null;
    this.enableMultipleLongestPathCalc = params.enable_multiple_longest_path_calc ? params.enable_multiple_longest_path_calc.trim() : null;
    this.limitMultipleLongestPathCalc = params.limit_multiple_longest_path_calc ? params.limit_multiple_longest_path_calc.trim() : null;
    this.maxMultipleLongestPath = params.max_multiple_longest_path ? params.max_multiple_longest_path.trim() : null;
    this.useTotalFloatMultipleLongestPaths = params.use_total_float_multiple_longest_paths ? params.use_total_float_multiple_longest_paths.trim() : null;
    this.keyActivityForMultipleLongestPaths = params.key_activity_for_multiple_longest_paths ? params.key_activity_for_multiple_longest_paths.trim() : null;
    this.levelPriorityList = params.LevelPriorityList ? params.LevelPriorityList.trim() : null;

    SchedOption.objList.push(this);
  }

  getId() {
    return this.schedoptionsId;
  }

  getTsv() {
    return ['%R', this.schedoptionsId, this.projId, this.schedOuterDependType,
      this.schedOpenCriticalFlag, this.schedLagEarlyStartFlag, this.schedRetainedLogic,
      this.schedSetplantoforecast, this.schedFloatType, this.schedCalendarOnRelationshipLag,
      this.schedUseExpectEndFlag, this.schedProgressOverride, this.levelFloatThrsCnt,
      this.levelOuterAssignFlag, this.levelOuterAssignPriority, this.levelOverAllocPct,
      this.levelWithinFloatFlag, this.levelKeepSchedDateFlag, this.levelAllRsrcFlag,
      this.schedUseProjectEndDateForFloat, this.enableMultipleLongestPathCalc,
      this.limitMultipleLongestPathCalc, this.maxMultipleLongestPath,
      this.useTotalFloatMultipleLongestPaths, this.keyActivityForMultipleLongestPaths,
      this.levelPriorityList];
  }

  static findById(id) {
    const obj = SchedOption.objList.filter(x => x.schedoptionsId === id);
    return obj.length > 0 ? obj[0] : null;
  }

  toString() {
    return `SchedOptions for project ${this.projId}`;
  }
}
