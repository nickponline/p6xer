/**
 * UDFType class represents a user-defined field type
 */
export class UDFType {
  static objList = [];

  constructor(params) {
    this.udfTypeId = params.udf_type_id ? parseInt(params.udf_type_id.trim()) : null;
    this.tableName = params.table_name ? params.table_name.trim() : null;
    this.udfTypeName = params.udf_type_name ? params.udf_type_name.trim() : null;
    this.udfTypeLabel = params.udf_type_label ? params.udf_type_label.trim() : null;
    this.logicalDataType = params.logical_data_type ? params.logical_data_type.trim() : null;
    this.superFlag = params.super_flag ? params.super_flag.trim() : null;
    this.indicatorExpression = params.indicator_expression ? params.indicator_expression.trim() : null;
    this.summaryIndicatorExpression = params.summary_indicator_expression ? params.summary_indicator_expression.trim() : null;

    UDFType.objList.push(this);
  }

  getId() {
    return this.udfTypeId;
  }

  getTsv() {
    return ['%R', this.udfTypeId, this.tableName, this.udfTypeName,
      this.udfTypeLabel, this.logicalDataType, this.superFlag,
      this.indicatorExpression, this.summaryIndicatorExpression];
  }

  static findById(id) {
    const obj = UDFType.objList.filter(x => x.udfTypeId === id);
    return obj.length > 0 ? obj[0] : null;
  }

  toString() {
    return this.udfTypeName;
  }
}
