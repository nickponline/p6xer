/**
 * WBS class represents a Work Breakdown Structure element
 */
export class WBS {
  static objList = [];

  constructor(params, data = null) {
    this.wbsId = params.wbs_id ? parseInt(params.wbs_id.trim()) : null;
    this.projId = params.proj_id ? parseInt(params.proj_id.trim()) : null;
    this.obsId = params.obs_id ? params.obs_id.trim() : '';
    this.seqNum = params.seq_num ? params.seq_num.trim() : '';
    this.estWt = params.est_wt || '';
    this.projNodeFlag = params.proj_node_flag ? params.proj_node_flag.trim() : '';
    this.sumDataFlag = params.sum_data_flag ? params.sum_data_flag.trim() : '';
    this.statusCode = params.status_code ? params.status_code.trim() : '';
    this.wbsShortName = params.wbs_short_name ? params.wbs_short_name.trim() : '';
    this.wbsName = params.wbs_name ? params.wbs_name.trim() : '';
    this.phaseId = params.phase_id ? params.phase_id.trim() : '';
    this.parentWbsId = params.parent_wbs_id ? parseInt(params.parent_wbs_id) : null;
    this.evUserPct = params.ev_user_pct ? params.ev_user_pct.trim() : '';
    this.evEtcUserValue = params.ev_etc_user_value ? params.ev_etc_user_value.trim() : '';
    this.origCost = params.orig_cost ? params.orig_cost.trim() : '';
    this.indepRemainTotalCost = params.indep_remain_total_cost ? params.indep_remain_total_cost.trim() : '';
    this.annDscntRatePct = params.ann_dscnt_rate_pct ? params.ann_dscnt_rate_pct.trim() : '';
    this.dscntPeriodType = params.dscnt_period_type ? params.dscnt_period_type.trim() : '';
    this.indepRemainWorkQty = params.indep_remain_work_qty ? params.indep_remain_work_qty.trim() : '';
    this.anticipStartDate = params.anticip_start_date ? params.anticip_start_date.trim() : '';
    this.anticipEndDate = params.anticip_end_date ? params.anticip_end_date.trim() : '';
    this.evComputeType = params.ev_compute_type ? params.ev_compute_type.trim() : '';
    this.evEtcComputeType = params.ev_etc_compute_type ? params.ev_etc_compute_type.trim() : '';
    this.guid = params.guid ? params.guid.trim() : '';
    this.tmplGuid = params.tmpl_guid ? params.tmpl_guid.trim() : '';
    this.planOpenState = params.plan_open_state ? params.plan_open_state.trim() : null;
    this.data = data;

    WBS.objList.push(this);
  }

  getId() {
    return this.wbsId;
  }

  getTsv() {
    return ['%R', this.wbsId, this.projId, this.obsId, this.seqNum, this.estWt,
      this.projNodeFlag, this.sumDataFlag, this.statusCode, this.wbsShortName,
      this.wbsName, this.phaseId, this.parentWbsId, this.evUserPct, this.evEtcUserValue,
      this.origCost, this.indepRemainTotalCost, this.annDscntRatePct, this.dscntPeriodType,
      this.indepRemainWorkQty, this.anticipStartDate, this.anticipEndDate, this.evComputeType,
      this.evEtcComputeType, this.guid, this.tmplGuid, this.planOpenState];
  }

  static getJson() {
    const rootNodes = WBS.objList.filter(x => WBS.findById(x.parentWbsId) === null);
    const json = {};
    for (const node of rootNodes) {
      json.node = node;
      json.level = 0;
      json.childs = [];
      json.childs.push(WBS.getChilds(node, 0));
    }
    return json;
  }

  static getChilds(node, level) {
    const nodesLst = WBS.objList.filter(x => x.parentWbsId === node.wbsId);
    const nod = {};
    for (const n of nodesLst) {
      nod.node = n;
      nod.level = level + 1;
      const children = WBS.getChilds(n, level + 1);
      nod.childs = [];
      nod.childs.push(children);
    }
    return nod;
  }

  static findById(id) {
    const obj = WBS.objList.filter(x => x.wbsId === id);
    return obj.length > 0 ? obj[0] : null;
  }

  static findByProjectId(projectId) {
    return WBS.objList.filter(v => v.projId === projectId);
  }

  get activities() {
    return this.data.tasks.activitiesByWbsId(this.wbsId);
  }

  toString() {
    return this.wbsName;
  }
}
