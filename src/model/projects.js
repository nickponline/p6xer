import { Project } from './classes/project.js';

/**
 * Projects collection class
 */
export class Projects {
  constructor() {
    this.index = 0;
    this._projects = [];
  }

  add(params, data) {
    const prj = new Project(params, data);
    this._projects.push(prj);
  }

  getTsv() {
    if (this._projects.length === 0) return [];

    const tsv = [];
    tsv.push(['%T', 'PROJECT']);
    tsv.push(['%F', 'proj_id', 'fy_start_month_num', 'rsrc_self_add_flag',
      'allow_complete_flag', 'rsrc_multi_assign_flag', 'checkout_flag',
      'project_flag', 'step_complete_flag', 'cost_qty_recalc_flag',
      'batch_sum_flag', 'name_sep_char', 'def_complete_pct_type', 'proj_short_name',
      'acct_id', 'orig_proj_id', 'source_proj_id', 'base_type_id', 'clndr_id',
      'sum_base_proj_id', 'task_code_base', 'task_code_step', 'priority_num',
      'wbs_max_sum_level', 'strgy_priority_num', 'last_checksum', 'critical_drtn_hr_cnt',
      'def_cost_per_qty', 'last_recalc_date', 'plan_start_date', 'plan_end_date',
      'scd_end_date', 'add_date', 'last_tasksum_date', 'fcst_start_date', 'def_duration_type',
      'task_code_prefix', 'guid', 'def_qty_type', 'add_by_name', 'web_local_root_path',
      'proj_url', 'def_rate_type', 'add_act_remain_flag', 'act_this_per_link_flag',
      'def_task_type', 'act_pct_link_flag', 'critical_path_type', 'task_code_prefix_flag',
      'def_rollup_dates_flag', 'use_project_baseline_flag', 'rem_target_link_flag',
      'reset_planned_flag', 'allow_neg_act_flag', 'sum_assign_level', 'last_fin_dates_id',
      'last_baseline_update_date', 'cr_external_key', 'apply_actuals_date', 'fintmpl_id', 'location_id',
      'loaded_scope_level', 'export_flag', 'new_fin_dates_id', 'baselines_to_export',
      'baseline_names_to_export', 'next_data_date', 'close_period_flag', 'sum_refresh_date',
      'trsrcsum_loaded', 'sumtask_loaded']);
    for (const prj of this._projects) {
      tsv.push(prj.getTsv());
    }
    return tsv;
  }

  findById(id) {
    const obj = this._projects.filter(x => x.projId === id);
    return obj.length > 0 ? obj[0] : null;
  }

  get length() {
    return this._projects.length;
  }

  [Symbol.iterator]() {
    let index = 0;
    const projects = this._projects;
    return {
      next() {
        if (index < projects.length) {
          return { value: projects[index++], done: false };
        }
        return { done: true };
      }
    };
  }

  toString() {
    return JSON.stringify(this._projects);
  }
}
