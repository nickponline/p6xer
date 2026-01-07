import { TaskProc } from './classes/taskproc.js';

/**
 * TaskProcs collection class
 */
export class TaskProcs {
  constructor() {
    this._taskprocs = [];
  }

  add(params) {
    this._taskprocs.push(new TaskProc(params));
  }

  getTsv() {
    if (this._taskprocs.length === 0) return [];

    const tsv = [];
    tsv.push(['%T', 'TASKPROC']);
    tsv.push(['%F', 'proc_id', 'task_id', 'proj_id', 'seq_num',
      'proc_name', 'complete_flag', 'proc_wt', 'complete_pct', 'proc_descr']);
    for (const tp of this._taskprocs) {
      tsv.push(tp.getTsv());
    }
    return tsv;
  }

  findByActivityId(taskId) {
    return this._taskprocs.filter(x => x.taskId === taskId);
  }

  get length() {
    return this._taskprocs.length;
  }

  [Symbol.iterator]() {
    let index = 0;
    const tps = this._taskprocs;
    return {
      next() {
        if (index < tps.length) {
          return { value: tps[index++], done: false };
        }
        return { done: true };
      }
    };
  }
}
