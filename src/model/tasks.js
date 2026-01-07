import { Task } from './classes/task.js';
import { TaskPred } from './classes/taskpred.js';
import { TaskActv } from './classes/taskactv.js';

/**
 * Tasks collection class
 */
export class Tasks {
  constructor() {
    this.index = 0;
    this._tasks = [];
  }

  add(params, data) {
    const task = new Task(params, data);
    this._tasks.push(task);
  }

  get activities() {
    return this._tasks;
  }

  get count() {
    return this._tasks.length;
  }

  get hasNoSuccessor() {
    const predTaskIds = TaskPred.objList.map(z => z.predTaskId);
    return this._tasks.filter(x => !predTaskIds.includes(x.taskId));
  }

  get hasNoPredecessor() {
    const taskIds = TaskPred.objList.map(z => z.taskId);
    return this._tasks.filter(x => !taskIds.includes(x.taskId));
  }

  get length() {
    return this._tasks.length;
  }

  get constraints() {
    const lst = this._tasks.map(x => x.constraints).filter(x => x !== null);
    return lst;
  }

  findById(id) {
    const obj = this._tasks.filter(x => x.taskId === id);
    return obj.length > 0 ? obj[0] : [];
  }

  findByCode(code) {
    const obj = this._tasks.filter(x => x.taskCode === code);
    return obj.length > 0 ? obj[0] : [];
  }

  durationGreaterThan(duration) {
    return this._tasks.filter(x =>
      x.targetDrtnHrCnt > duration * (x.calendar?.dayHrCnt || 8)
    );
  }

  floatLessThan(tfloat) {
    const objs = this._tasks.filter(x => x.statusCode !== 'TK_Complete');
    return objs.filter(x =>
      x.totalFloatHrCnt < tfloat * (x.calendar?.dayHrCnt || 8)
    );
  }

  floatGreaterThan(tfloat) {
    const objs = this._tasks.filter(x => x.statusCode !== 'TK_Complete');
    return objs.filter(x =>
      x.totalFloatHrCnt > tfloat * (x.calendar?.dayHrCnt || 8)
    );
  }

  floatWithinRange(float1, float2) {
    if (float1 >= float2) return null;
    const objs = this._tasks.filter(x => x.statusCode !== 'TK_Complete');
    return objs.filter(x => {
      const dayHr = x.calendar?.dayHrCnt || 8;
      return x.totalFloatHrCnt >= float1 * dayHr && x.totalFloatHrCnt <= float2 * dayHr;
    });
  }

  floatWithinRangeExclusive(float1, float2) {
    if (float1 >= float2) return null;
    const objs = this._tasks.filter(x => x.statusCode !== 'TK_Complete');
    return objs.filter(x => {
      const dayHr = x.calendar?.dayHrCnt || 8;
      return x.totalFloatHrCnt > float1 * dayHr && x.totalFloatHrCnt < float2 * dayHr;
    });
  }

  activitiesByStatus(status) {
    return this._tasks.filter(x => x.statusCode === status);
  }

  activitiesByWbsId(id) {
    return this._tasks.filter(x => x.wbsId === id);
  }

  activitiesByActivityCodeId(id) {
    const objs = TaskActv.objList.filter(x => x.actvCodeId === id);
    return objs.map(obj => this.findById(obj.taskId));
  }

  noPredecessors() {
    const taskIds = TaskPred.objList.map(z => z.taskId);
    return this._tasks.filter(x => !taskIds.includes(x.taskId));
  }

  noSuccessors() {
    const predTaskIds = TaskPred.objList.map(z => z.predTaskId);
    return this._tasks.filter(x => !predTaskIds.includes(x.taskId));
  }

  activitiesWithHardConstraints() {
    return this._tasks.filter(x => x.cstrType === 'CS_MEO' || x.cstrType === 'CS_MSO');
  }

  activitiesByType(type) {
    return this._tasks.filter(x => x.cstrType === type);
  }

  getTsv() {
    const tsv = [];
    if (this._tasks.length > 0) {
      tsv.push(['%T', 'TASK']);
      tsv.push(['%F', 'task_id', 'proj_id', 'wbs_id', 'clndr_id', 'phys_complete_pct', 'rev_fdbk_flag',
        'est_wt', 'lock_plan_flag', 'auto_compute_act_flag', 'complete_pct_type', 'task_type',
        'duration_type', 'status_code', 'task_code', 'task_name', 'rsrc_id',
        'total_float_hr_cnt', 'free_float_hr_cnt', 'remain_drtn_hr_cnt', 'act_work_qty',
        'remain_work_qty', 'target_work_qty', 'target_drtn_hr_cnt', 'target_equip_qty',
        'act_equip_qty', 'remain_equip_qty', 'cstr_date', 'act_start_date', 'act_end_date',
        'late_start_date', 'late_end_date', 'expect_end_date', 'early_start_date',
        'early_end_date', 'restart_date', 'reend_date', 'target_start_date', 'target_end_date',
        'rem_late_start_date', 'rem_late_end_date', 'cstr_type', 'priority_type', 'suspend_date',
        'resume_date', 'float_path', 'float_path_order', 'guid', 'tmpl_guid', 'cstr_date2',
        'cstr_type2', 'driving_path_flag', 'act_this_per_work_qty', 'act_this_per_equip_qty',
        'external_early_start_date', 'external_late_end_date', 'create_date', 'update_date',
        'create_user', 'update_user', 'location_id']);
      for (const task of this._tasks) {
        tsv.push(task.getTsv());
      }
    }
    return tsv;
  }

  getByProject(id) {
    return this._tasks.filter(x => x.projId === id);
  }

  [Symbol.iterator]() {
    let index = 0;
    const tasks = this._tasks;
    return {
      next() {
        if (index < tasks.length) {
          return { value: tasks[index++], done: false };
        }
        return { done: true };
      }
    };
  }

  toString() {
    return JSON.stringify(this._tasks.map(x => x.taskCode));
  }
}
