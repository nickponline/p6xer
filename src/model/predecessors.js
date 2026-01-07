import { TaskPred } from './classes/taskpred.js';

/**
 * Predecessors collection class
 */
export class Predecessors {
  constructor() {
    this.index = 0;
    this.taskPred = [];
  }

  findById(codeId) {
    const obj = this.taskPred.filter(x => x.taskPredId === codeId);
    return obj.length > 0 ? obj[0] : null;
  }

  getTsv() {
    const tsv = [];
    if (this.taskPred.length > 0) {
      tsv.push(['%T', 'TASKPRED']);
      tsv.push(['%F', 'task_pred_id', 'task_id', 'pred_task_id', 'proj_id', 'pred_proj_id',
        'pred_type', 'lag_hr_cnt', 'comments', 'float_path', 'aref', 'arls']);
      for (const pred of this.taskPred) {
        tsv.push(pred.getTsv());
      }
    }
    return tsv;
  }

  add(params) {
    const pred = new TaskPred(params);
    this.taskPred.push(pred);
  }

  get relations() {
    return this.taskPred;
  }

  get leads() {
    return this.taskPred.filter(x => x.lagHrCnt !== null && x.lagHrCnt < 0);
  }

  get finishToStart() {
    return this.taskPred.filter(x => x.predType === 'PR_FS');
  }

  getSuccessors(actId) {
    return this.taskPred.filter(x => x.predTaskId === actId);
  }

  getPredecessors(actId) {
    return this.taskPred.filter(x => x.taskId === actId);
  }

  get count() {
    return this.taskPred.length;
  }

  get length() {
    return this.taskPred.length;
  }

  [Symbol.iterator]() {
    let index = 0;
    const preds = this.taskPred;
    return {
      next() {
        if (index < preds.length) {
          return { value: preds[index++], done: false };
        }
        return { done: true };
      }
    };
  }
}
