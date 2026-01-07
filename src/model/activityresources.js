import { TaskRsrc } from './classes/taskrsrc.js';

/**
 * ActivityResources collection class
 */
export class ActivityResources {
  constructor() {
    this._activityresources = [];
  }

  add(params, data) {
    this._activityresources.push(new TaskRsrc(params, data));
  }

  getTsv() {
    if (this._activityresources.length === 0) return [];

    const tsv = [];
    tsv.push(['%T', 'TASKRSRC']);
    tsv.push(['%F', 'taskrsrc_id', 'task_id', 'proj_id', 'cost_qty_link_flag',
      'role_id', 'acct_id', 'rsrc_id', 'pobs_id', 'skill_level',
      'remain_qty', 'target_qty', 'remain_qty_per_hr', 'target_lag_drtn_hr_cnt',
      'target_qty_per_hr', 'act_ot_qty', 'act_reg_qty', 'relag_drtn_hr_cnt',
      'ot_factor', 'cost_per_qty', 'target_cost', 'act_reg_cost', 'act_ot_cost',
      'remain_cost', 'act_start_date', 'act_end_date', 'restart_date',
      'reend_date', 'target_start_date', 'target_end_date', 'rem_late_start_date',
      'rem_late_end_date', 'rollup_dates_flag', 'target_crv', 'remain_crv',
      'actual_crv', 'ts_pend_act_end_flag', 'guid', 'rate_type',
      'act_this_per_cost', 'act_this_per_qty', 'curv_id', 'rsrc_type',
      'cost_per_qty_source_type', 'create_user', 'create_date', 'cbs_id',
      'has_rsrchours', 'taskrsrc_sum_id']);
    for (const ar of this._activityresources) {
      tsv.push(ar.getTsv());
    }
    return tsv;
  }

  findByActivityId(taskId) {
    return this._activityresources.filter(x => x.taskId === taskId);
  }

  get length() {
    return this._activityresources.length;
  }

  [Symbol.iterator]() {
    let index = 0;
    const ars = this._activityresources;
    return {
      next() {
        if (index < ars.length) {
          return { value: ars[index++], done: false };
        }
        return { done: true };
      }
    };
  }
}
