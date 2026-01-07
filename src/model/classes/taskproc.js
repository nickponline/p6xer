/**
 * TaskProc class represents activity steps/procedures
 */
export class TaskProc {
  static objList = [];

  constructor(params) {
    this.procId = params.proc_id ? parseInt(params.proc_id.trim()) : null;
    this.taskId = params.task_id ? parseInt(params.task_id.trim()) : null;
    this.projId = params.proj_id ? parseInt(params.proj_id.trim()) : null;
    this.seqNum = params.seq_num ? params.seq_num.trim() : null;
    this.procName = params.proc_name ? params.proc_name.trim() : null;
    this.completeFlag = params.complete_flag ? params.complete_flag.trim() : null;
    this.procWt = params.proc_wt ? params.proc_wt.trim() : null;
    this.completePct = params.complete_pct ? params.complete_pct.trim() : null;
    this.procDescr = params.proc_descr ? params.proc_descr.trim() : null;

    TaskProc.objList.push(this);
  }

  getId() {
    return this.procId;
  }

  getTsv() {
    return ['%R', this.procId, this.taskId, this.projId, this.seqNum,
      this.procName, this.completeFlag, this.procWt, this.completePct, this.procDescr];
  }

  static findByActivityId(taskId) {
    return TaskProc.objList.filter(x => x.taskId === taskId);
  }

  toString() {
    return this.procName;
  }
}
