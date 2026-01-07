/**
 * CalendarData class parses calendar data strings from XER files
 */
export class CalendarData {
  constructor(text) {
    this.text = text;
    this.data = {};
    this.workingDays = {};
    this.exceptions = [];

    // Parse calendar data
    const cal2 = [];
    const calMatches = text.match(/\(\d\|\|\d+\(\)/g) || [];

    for (const c of calMatches) {
      const c2 = c.split('||')[1];
      cal2.push(c2.split('()')[0]);
    }

    const val = text.trim().split(/\(\d\|\|\d+\(\)/);

    for (let c = 0; c < cal2.length; c++) {
      if (c >= 1) {
        this.data[cal2[c]] = val[c + 1] || '';
      } else {
        this.data[cal2[c]] = '';
      }
    }

    this.exceptions = this.getExceptions();
    this.workingDays = this.getDays();
  }

  xlDateToDatetime(xldate) {
    const baseDate = new Date(1899, 11, 30);
    return new Date(baseDate.getTime() + xldate * 24 * 60 * 60 * 1000);
  }

  getWorkPattern() {
    const dayName = {
      1: 'Sunday', 2: 'Monday', 3: 'Tuesday', 4: 'Wednesday',
      5: 'Thursday', 6: 'Friday', 7: 'Saturday'
    };

    const tx = this.text.split('(0||VIEW(ShowTotal|N)())');
    if (tx.length < 1) return [];

    const pattern = /\(\d\|\|\d\(\)\(/g;
    const days = tx[0].split(pattern);
    const dys = this.text.match(pattern) || [];

    const lstDow = [];
    const daysSlice = days.slice(1);

    for (let i = 0; i < daysSlice.length && i < dys.length; i++) {
      const day = daysSlice[i];
      const d = dys[i];
      const dow = parseInt(d.replace('(0||', '').replace(')', '').replace('(', ''));

      const starts = (day.match(/s\|\d\d:\d\d/g) || []);
      const finishes = (day.match(/f\|\d\d:\d\d/g) || []);

      const dayDict = {
        DayOfWeek: dayName[dow],
        WorkTimes: [],
        ifc: null
      };

      for (let j = 0; j < starts.length; j++) {
        const s = starts[j].replace('s|', '');
        const f = finishes[j] ? finishes[j].replace('f|', '') : null;
        dayDict.WorkTimes.push({ Start: s, Finish: f });
      }

      lstDow.push(dayDict);
    }

    return lstDow;
  }

  getExceptions() {
    const baseDate = new Date(1899, 11, 30);
    const excepDates = this.text.match(/\d{5,}/g) || [];
    const exceptions = [];

    for (const exc of excepDates) {
      const delta = parseInt(exc);
      const excDate = new Date(baseDate.getTime() + delta * 24 * 60 * 60 * 1000);
      exceptions.push(excDate);
    }

    return exceptions;
  }

  getDays() {
    if (!this.data || Object.keys(this.data).length === 0) {
      return {};
    }

    const first = this.text.match(/\(\d\|\|\d\(\)(.*?)\)\)/g) || [];
    const days = {};

    for (let i = 0; i < first.length; i++) {
      let x = first[i];
      x = x.replace(/\(/g, '').replace(/\)/g, '').replace(/ /g, '').trim();
      const key = String(i + 1);
      days[key] = x.length > 1;
    }

    this.workingDays = days;
    return this.workingDays;
  }
}
