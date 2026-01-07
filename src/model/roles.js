import { Role } from './classes/role.js';

/**
 * Roles collection class
 */
export class Roles {
  constructor() {
    this._roles = [];
  }

  add(params) {
    this._roles.push(new Role(params));
  }

  getTsv() {
    if (this._roles.length === 0) return [];

    const tsv = [];
    tsv.push(['%T', 'ROLES']);
    tsv.push(['%F', 'role_id', 'parent_role_id', 'seq_num',
      'role_short_name', 'role_name', 'resp_type', 'pobs_id',
      'def_cost_qty_link_flag', 'cost_qty_type', 'role_descr', 'guid']);
    for (const role of this._roles) {
      tsv.push(role.getTsv());
    }
    return tsv;
  }

  findById(id) {
    const obj = this._roles.filter(x => x.roleId === id);
    return obj.length > 0 ? obj[0] : null;
  }

  get length() {
    return this._roles.length;
  }

  [Symbol.iterator]() {
    let index = 0;
    const roles = this._roles;
    return {
      next() {
        if (index < roles.length) {
          return { value: roles[index++], done: false };
        }
        return { done: true };
      }
    };
  }
}
