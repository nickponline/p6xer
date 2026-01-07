import { Calendar } from './classes/calendar.js';

/**
 * Calendars collection class
 */
export class Calendars {
  constructor() {
    this.index = 0;
    this._calendars = [];
  }

  add(params) {
    this._calendars.push(new Calendar(params));
  }

  getTsv() {
    if (this._calendars.length === 0) return [];

    const tsv = [];
    tsv.push(['%T', 'CALENDAR']);
    tsv.push(['%F', 'clndr_id', 'default_flag', 'clndr_name', 'proj_id',
      'base_clndr_id', 'last_chng_date', 'clndr_type', 'day_hr_cnt',
      'week_hr_cnt', 'month_hr_cnt', 'year_hr_cnt', 'rsrc_private',
      'clndr_data']);
    for (const cal of this._calendars) {
      tsv.push(cal.getTsv());
    }
    return tsv;
  }

  findById(id) {
    const obj = this._calendars.filter(x => x.clndrId === id);
    return obj.length > 0 ? obj[0] : null;
  }

  get count() {
    return this._calendars.length;
  }

  get length() {
    return this._calendars.length;
  }

  [Symbol.iterator]() {
    let index = 0;
    const cals = this._calendars;
    return {
      next() {
        if (index < cals.length) {
          return { value: cals[index++], done: false };
        }
        return { done: true };
      }
    };
  }
}
