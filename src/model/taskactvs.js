import { TaskActv } from './classes/taskactv.js';

/**
 * TaskActvs collection class (activity code assignments)
 */
export class TaskActvs {
  constructor() {
    this._taskactvs = [];
  }

  add(params, data) {
    this._taskactvs.push(new TaskActv(params, data));
  }

  getTsv() {
    if (this._taskactvs.length === 0) return [];

    const tsv = [];
    tsv.push(['%T', 'TASKACTV']);
    tsv.push(['%F', 'task_id', 'actv_code_type_id', 'actv_code_id', 'proj_id']);
    for (const ta of this._taskactvs) {
      tsv.push(ta.getTsv());
    }
    return tsv;
  }

  findByActivityId(taskId) {
    return this._taskactvs.filter(x => x.taskId === taskId);
  }

  get length() {
    return this._taskactvs.length;
  }

  [Symbol.iterator]() {
    let index = 0;
    const tas = this._taskactvs;
    return {
      next() {
        if (index < tas.length) {
          return { value: tas[index++], done: false };
        }
        return { done: true };
      }
    };
  }
}
