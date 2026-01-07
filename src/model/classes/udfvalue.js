/**
 * UDFValue class represents a user-defined field value
 */
export class UDFValue {
  static objList = [];

  constructor(params) {
    this.udfTypeId = params.udf_type_id ? parseInt(params.udf_type_id.trim()) : null;
    this.fkId = params.fk_id ? parseInt(params.fk_id.trim()) : null;
    this.projId = params.proj_id ? parseInt(params.proj_id.trim()) : null;
    this.udfDate = params.udf_date ? params.udf_date.trim() : null;
    this.udfNumber = params.udf_number ? parseFloat(params.udf_number.trim()) : null;
    this.udfText = params.udf_text ? params.udf_text.trim() : null;
    this.udfCodeId = params.udf_code_id ? params.udf_code_id.trim() : null;

    UDFValue.objList.push(this);
  }

  getTsv() {
    return ['%R', this.udfTypeId, this.fkId, this.projId,
      this.udfDate, this.udfNumber, this.udfText, this.udfCodeId];
  }

  toString() {
    return `UDF ${this.udfTypeId}: ${this.udfText || this.udfNumber || this.udfDate}`;
  }
}
