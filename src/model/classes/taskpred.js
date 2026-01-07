/**
 * TaskPred class represents a predecessor relationship
 */
export class TaskPred {
  static objList = [];

  constructor(params) {
    this.taskPredId = params.task_pred_id ? params.task_pred_id.trim() : null;
    this.taskId = params.task_id ? parseInt(params.task_id) : null;
    this.predTaskId = params.pred_task_id ? parseInt(params.pred_task_id) : null;
    this.projId = params.proj_id ? parseInt(params.proj_id.trim()) : null;
    this.predProjId = params.pred_proj_id ? parseInt(params.pred_proj_id.trim()) : null;
    this.predType = params.pred_type ? params.pred_type.trim() : null;
    this.lagHrCnt = params.lag_hr_cnt ? parseFloat(params.lag_hr_cnt.trim()) : null;
    this.floatPath = params.float_path ? params.float_path.trim() : null;
    this.aref = params.aref ? params.aref.trim() : null;
    this.arls = params.arls ? params.arls.trim() : null;
    this.comments = params.comments ? params.comments.trim() : null;

    TaskPred.objList.push(this);
  }

  getId() {
    return this.taskPredId;
  }

  getTsv() {
    return ['%R', this.taskPredId, this.taskId, this.predTaskId, this.projId,
      this.predProjId, this.predType, this.lagHrCnt, this.comments, this.floatPath,
      this.aref, this.arls];
  }

  toString() {
    return `${this.predTaskId} - ${this.predType} -> ${this.taskId} lag: ${this.lagHrCnt}`;
  }
}
