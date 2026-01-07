import { CalendarData } from './calendarData.js';

/**
 * Calendar class represents a project calendar
 */
export class Calendar {
  static objList = [];

  constructor(params) {
    this.clndrId = params.clndr_id ? parseInt(params.clndr_id.trim()) : null;
    this.defaultFlag = params.default_flag ? params.default_flag.trim() : null;
    this.clndrName = params.clndr_name ? params.clndr_name.trim() : null;
    this.projId = params.proj_id ? params.proj_id.trim() : null;
    this.baseClndrId = params.base_clndr_id ? params.base_clndr_id.trim() : null;
    this.lastChngDate = params.last_chng_date ? params.last_chng_date.trim() : null;
    this.clndrType = params.clndr_type ? params.clndr_type.trim() : null;
    this.dayHrCnt = params.day_hr_cnt ? parseFloat(params.day_hr_cnt) : null;
    this.weekHrCnt = params.week_hr_cnt ? parseFloat(params.week_hr_cnt) : null;
    this.monthHrCnt = params.month_hr_cnt ? parseFloat(params.month_hr_cnt) : null;
    this.yearHrCnt = params.year_hr_cnt ? parseFloat(params.year_hr_cnt) : null;
    this.rsrcPrivate = params.rsrc_private ? params.rsrc_private.trim() : null;
    this.clndrData = params.clndr_data ? params.clndr_data.trim() : null;

    this.workingDays = {};
    this.exceptions = [];
    this.workingHours = [];

    if (this.clndrData) {
      const c = new CalendarData(this.clndrData);
      this.workingDays = c.getDays();
      this.workingHours = c.getWorkPattern();
      this.exceptions = c.getExceptions();
    }

    Calendar.objList.push(this);
  }

  getTsv() {
    return ['%R', this.clndrId, this.defaultFlag, this.clndrName, this.projId,
      this.baseClndrId, this.lastChngDate, this.clndrType, this.dayHrCnt,
      this.weekHrCnt, this.monthHrCnt, this.yearHrCnt, this.rsrcPrivate,
      this.clndrData];
  }

  getId() {
    return this.clndrId;
  }

  static findById(id) {
    const obj = Calendar.objList.filter(x => x.clndrId === id);
    return obj.length > 0 ? obj[0] : null;
  }

  toString() {
    return `${this.clndrName} : ${this.dayHrCnt}\n${this.clndrData}`;
  }
}
