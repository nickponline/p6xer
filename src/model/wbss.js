import { WBS } from './classes/wbs.js';

/**
 * WBSs collection class
 */
export class WBSs {
  constructor() {
    this.index = 0;
    this._wbss = [];
  }

  add(params, data) {
    const wbs = new WBS(params, data);
    this._wbss.push(wbs);
  }

  getTsv() {
    if (this._wbss.length === 0) return [];

    const tsv = [];
    tsv.push(['%T', 'PROJWBS']);
    tsv.push(['%F', 'wbs_id', 'proj_id', 'obs_id', 'seq_num', 'est_wt',
      'proj_node_flag', 'sum_data_flag', 'status_code', 'wbs_short_name',
      'wbs_name', 'phase_id', 'parent_wbs_id', 'ev_user_pct', 'ev_etc_user_value',
      'orig_cost', 'indep_remain_total_cost', 'ann_dscnt_rate_pct', 'dscnt_period_type',
      'indep_remain_work_qty', 'anticip_start_date', 'anticip_end_date', 'ev_compute_type',
      'ev_etc_compute_type', 'guid', 'tmpl_guid', 'plan_open_state']);
    for (const wbs of this._wbss) {
      tsv.push(wbs.getTsv());
    }
    return tsv;
  }

  findById(id) {
    const obj = this._wbss.filter(x => x.wbsId === id);
    return obj.length > 0 ? obj[0] : null;
  }

  getByProject(id) {
    return this._wbss.filter(x => x.projId === id);
  }

  get length() {
    return this._wbss.length;
  }

  [Symbol.iterator]() {
    let index = 0;
    const wbss = this._wbss;
    return {
      next() {
        if (index < wbss.length) {
          return { value: wbss[index++], done: false };
        }
        return { done: true };
      }
    };
  }

  toString() {
    return JSON.stringify(this._wbss.map(x => x.wbsName));
  }
}
