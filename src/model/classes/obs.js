/**
 * OBS class represents an Organizational Breakdown Structure element
 */
export class OBS {
  static objList = [];

  constructor(params) {
    this.obsId = params.obs_id ? parseInt(params.obs_id.trim()) : null;
    this.parentObsId = params.parent_obs_id ? parseInt(params.parent_obs_id.trim()) : null;
    this.guid = params.guid ? params.guid.trim() : null;
    this.seqNum = params.seq_num ? params.seq_num.trim() : null;
    this.obsName = params.obs_name ? params.obs_name.trim() : null;
    this.obsDescr = params.obs_descr ? params.obs_descr.trim() : null;

    OBS.objList.push(this);
  }

  getId() {
    return this.obsId;
  }

  getTsv() {
    return ['%R', this.obsId, this.parentObsId, this.guid,
      this.seqNum, this.obsName, this.obsDescr];
  }

  static findById(id) {
    const obj = OBS.objList.filter(x => x.obsId === id);
    return obj.length > 0 ? obj[0] : null;
  }

  toString() {
    return this.obsName;
  }
}
