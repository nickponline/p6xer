import { Resource } from './classes/rsrc.js';

/**
 * Resources collection class
 */
export class Resources {
  constructor() {
    this.index = 0;
    this._resources = [];
  }

  add(params) {
    this._resources.push(new Resource(params));
  }

  getTsv() {
    if (this._resources.length === 0) return [];

    const tsv = [];
    tsv.push(['%T', 'RSRC']);
    tsv.push(['%F', 'rsrc_id', 'parent_rsrc_id', 'clndr_id',
      'role_id', 'shift_id', 'user_id', 'pobs_id',
      'guid', 'rsrc_seq_num', 'email_addr', 'employee_code',
      'office_phone', 'other_phone', 'rsrc_name', 'rsrc_short_name',
      'rsrc_title_name', 'def_qty_per_hr', 'cost_qty_type', 'ot_factor',
      'active_flag', 'auto_compute_act_flag', 'def_cost_qty_link_flag',
      'ot_flag', 'curr_id', 'unit_id', 'rsrc_type', 'location_id', 'rsrc_notes',
      'load_tasks_flag', 'level_flag', 'last_checksum']);
    for (const rsrc of this._resources) {
      tsv.push(rsrc.getTsv());
    }
    return tsv;
  }

  findById(id) {
    const obj = this._resources.filter(x => x.rsrcId === id);
    return obj.length > 0 ? obj[0] : null;
  }

  getResourceById(id) {
    return this.findById(id);
  }

  get count() {
    return this._resources.length;
  }

  get length() {
    return this._resources.length;
  }

  [Symbol.iterator]() {
    let index = 0;
    const rsrcs = this._resources;
    return {
      next() {
        if (index < rsrcs.length) {
          return { value: rsrcs[index++], done: false };
        }
        return { done: true };
      }
    };
  }
}
