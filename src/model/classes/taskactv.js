/**
 * TaskActv class represents an activity code assignment to a task
 */
export class TaskActv {
  static objList = [];

  constructor(params, data = null) {
    this.taskId = params.task_id ? parseInt(params.task_id.trim()) : null;
    this.actvCodeTypeId = params.actv_code_type_id ? parseInt(params.actv_code_type_id.trim()) : null;
    this.actvCodeId = params.actv_code_id ? parseInt(params.actv_code_id.trim()) : null;
    this.projId = params.proj_id ? parseInt(params.proj_id.trim()) : null;
    this.data = data;

    TaskActv.objList.push(this);
  }

  getTsv() {
    return ['%R', this.taskId, this.actvCodeTypeId, this.actvCodeId, this.projId];
  }

  toString() {
    return `${this.taskId} -> ${this.actvCodeId}`;
  }
}
