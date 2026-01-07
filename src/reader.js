import { readFileSync } from 'fs';
import { Data } from './model/classes/data.js';
import { Tasks } from './model/tasks.js';
import { Predecessors } from './model/predecessors.js';
import { Projects } from './model/projects.js';
import { WBSs } from './model/wbss.js';
import { Resources } from './model/resources.js';
import { Accounts } from './model/accounts.js';
import { ActivityCodes } from './model/activitycodes.js';
import { TaskActvs } from './model/taskactvs.js';
import { ActTypes } from './model/acttypes.js';
import { Calendars } from './model/calendars.js';
import { Currencies } from './model/currencies.js';
import { OBSs } from './model/obss.js';
import { RCatTypes } from './model/rcattypes.js';
import { RCatVals } from './model/rcatvals.js';
import { RoleRates } from './model/rolerates.js';
import { Roles } from './model/roles.js';
import { ResourceCurves } from './model/rsrccurves.js';
import { ResourceRates } from './model/rsrcrates.js';
import { ResourceCategories } from './model/rsrccats.js';
import { SchedOptions } from './model/schedoptions.js';
import { ActivityResources } from './model/activityresources.js';
import { UDFTypes } from './model/udftypes.js';
import { UDFValues } from './model/udfvalues.js';
import { PCatTypes } from './model/pcattypes.js';
import { PCatVals } from './model/pcatvals.js';
import { ProjCats } from './model/projcats.js';
import { TaskProcs } from './model/taskprocs.js';
import { FinTmpls } from './model/fintmpls.js';
import { NonWorks } from './model/nonworks.js';
import { writeXER } from './writer.js';

// Reset static object lists to support multiple file reads
import { Calendar } from './model/classes/calendar.js';
import { Task } from './model/classes/task.js';
import { WBS } from './model/classes/wbs.js';
import { TaskPred } from './model/classes/taskpred.js';
import { Resource } from './model/classes/rsrc.js';
import { Account } from './model/classes/account.js';
import { ActivityCode } from './model/classes/activitycode.js';
import { TaskActv } from './model/classes/taskactv.js';
import { ActType } from './model/classes/acttype.js';
import { Currency } from './model/classes/currency.js';
import { OBS } from './model/classes/obs.js';
import { RCatType } from './model/classes/rcattype.js';
import { RCatVal } from './model/classes/rcatval.js';
import { RoleRate } from './model/classes/rolerate.js';
import { Role } from './model/classes/role.js';
import { ResourceCurve } from './model/classes/rsrccurv.js';
import { ResourceRate } from './model/classes/rsrcrate.js';
import { ResourceCat } from './model/classes/rsrcrcat.js';
import { SchedOption } from './model/classes/schedoption.js';
import { UDFType } from './model/classes/udftype.js';
import { UDFValue } from './model/classes/udfvalue.js';
import { PCatType } from './model/classes/pcattype.js';
import { PCatVal } from './model/classes/pcatval.js';
import { ProjCat } from './model/classes/projcat.js';
import { TaskProc } from './model/classes/taskproc.js';
import { FinTmpl } from './model/classes/fintmpl.js';
import { NonWork } from './model/classes/nonwork.js';

/**
 * Reader class is the main parser for XER files
 *
 * @example
 * import { Reader } from 'p6xer';
 * const file = new Reader('file.xer');
 * console.log(file.activities.count);
 */
export class Reader {
  constructor(filename) {
    // Reset all static object lists
    this._resetStaticLists();

    this.file = filename;
    this._tasks = new Tasks();
    this._predecessors = new Predecessors();
    this._projects = new Projects();
    this._wbss = new WBSs();
    this._resources = new Resources();
    this._accounts = new Accounts();
    this._actvcodes = new ActivityCodes();
    this._activitycodes = new TaskActvs();
    this._acttypes = new ActTypes();
    this._calendars = new Calendars();
    this._currencies = new Currencies();
    this._obss = new OBSs();
    this._rcatvals = new RCatVals();
    this._rcattypes = new RCatTypes();
    this._rolerates = new RoleRates();
    this._roles = new Roles();
    this._rsrcurves = new ResourceCurves();
    this._rsrcrates = new ResourceRates();
    this._rsrccats = new ResourceCategories();
    this._schedoptions = new SchedOptions();
    this._activityresources = new ActivityResources();
    this._udftypes = new UDFTypes();
    this._udfvalues = new UDFValues();
    this._pcattypes = new PCatTypes();
    this._pcatvals = new PCatVals();
    this._projpcats = new ProjCats();
    this._taskprocs = new TaskProcs();
    this._fintmpls = new FinTmpls();
    this._nonworks = new NonWorks();
    this._data = new Data();
    this._data.projects = this._projects;
    this._data.wbss = this._wbss;
    this._data.tasks = this._tasks;
    this._data.resources = this._resources;
    this._data.taskresource = this._activityresources;
    this._data.taskactvcodes = this._activitycodes;
    this._data.predecessors = this._predecessors;

    this._parse();
  }

  _resetStaticLists() {
    Calendar.objList = [];
    Task.objList = [];
    WBS.objList = [];
    TaskPred.objList = [];
    Resource.objList = [];
    Account.objList = [];
    ActivityCode.objList = [];
    TaskActv.objList = [];
    ActType.objList = [];
    Currency.objList = [];
    OBS.objList = [];
    RCatType.objList = [];
    RCatVal.objList = [];
    RoleRate.objList = [];
    Role.objList = [];
    ResourceCurve.objList = [];
    ResourceRate.objList = [];
    ResourceCat.objList = [];
    SchedOption.objList = [];
    UDFType.objList = [];
    UDFValue.objList = [];
    PCatType.objList = [];
    PCatVal.objList = [];
    ProjCat.objList = [];
    TaskProc.objList = [];
    FinTmpl.objList = [];
    NonWork.objList = [];
  }

  _parse() {
    const content = readFileSync(this.file, 'utf-8');
    const lines = content.split('\n');

    let currentTable = '';
    let currentHeaders = [];

    for (const line of lines) {
      const row = line.split('\t');

      if (row[0] === '%T') {
        currentTable = row[1];
      } else if (row[0] === '%F') {
        currentHeaders = row.slice(1).map(r => r.trim());
      } else if (row[0] === '%R') {
        const values = row.slice(1);
        const zippedRecord = {};
        for (let i = 0; i < currentHeaders.length; i++) {
          zippedRecord[currentHeaders[i]] = values[i] || '';
        }
        this._createObject(currentTable, zippedRecord);
      }
    }
  }

  _createObject(objectType, params) {
    const type = objectType.trim();

    switch (type) {
      case 'CURRTYPE':
        this._currencies.add(params);
        break;
      case 'ROLES':
        this._roles.add(params);
        break;
      case 'ACCOUNT':
        this._accounts.add(params);
        break;
      case 'ROLERATE':
        this._rolerates.add(params);
        break;
      case 'OBS':
        this._obss.add(params);
        break;
      case 'RCATTYPE':
        this._rcattypes.add(params);
        break;
      case 'UDFTYPE':
        this._udftypes.add(params);
        break;
      case 'RCATVAL':
        this._rcatvals.add(params);
        break;
      case 'PROJECT':
        this._projects.add(params, this._data);
        break;
      case 'CALENDAR':
        this._calendars.add(params);
        break;
      case 'SCHEDOPTIONS':
        this._schedoptions.add(params);
        break;
      case 'PROJWBS':
        this._wbss.add(params, this._data);
        break;
      case 'RSRC':
        this._resources.add(params);
        break;
      case 'RSRCCURVDATA':
        this._rsrcurves.add(params);
        break;
      case 'ACTVTYPE':
        this._acttypes.add(params);
        break;
      case 'PCATTYPE':
        this._pcattypes.add(params);
        break;
      case 'PROJPCAT':
        this._projpcats.add(params);
        break;
      case 'PCATVAL':
        this._pcatvals.add(params);
        break;
      case 'RSRCRATE':
        this._rsrcrates.add(params);
        break;
      case 'RSRCRCAT':
        this._rsrccats.add(params);
        break;
      case 'TASK':
        this._tasks.add(params, this._data);
        break;
      case 'ACTVCODE':
        this._actvcodes.add(params);
        break;
      case 'TASKPRED':
        this._predecessors.add(params);
        break;
      case 'TASKRSRC':
        this._activityresources.add(params, this._data);
        break;
      case 'TASKPROC':
        this._taskprocs.add(params);
        break;
      case 'TASKACTV':
        this._activitycodes.add(params, this._data);
        break;
      case 'UDFVALUE':
        this._udfvalues.add(params);
        break;
      case 'FINTMPL':
        this._fintmpls.add(params);
        break;
      case 'NONWORK':
        this._nonworks.add(params);
        break;
    }
  }

  write(filename) {
    if (!filename) {
      throw new Error('You have to provide the filename');
    }
    writeXER(this, filename);
  }

  summary() {
    console.log('Number of activities:', this.activities.count);
    console.log('Number of relationships:', this.relations.length);
  }

  // Properties
  get projects() { return this._projects; }
  get activities() { return this._tasks; }
  get wbss() { return this._wbss; }
  get relations() { return this._predecessors; }
  get resources() { return this._resources; }
  get accounts() { return this._accounts; }
  get activitycodes() { return this._activitycodes; }
  get actvcodes() { return this._actvcodes; }
  get acttypes() { return this._acttypes; }
  get calendars() { return this._calendars; }
  get currencies() { return this._currencies; }
  get obss() { return this._obss; }
  get rcattypes() { return this._rcattypes; }
  get rcatvals() { return this._rcatvals; }
  get rolerates() { return this._rolerates; }
  get roles() { return this._roles; }
  get resourcecurves() { return this._rsrcurves; }
  get resourcerates() { return this._rsrcrates; }
  get resourcecategories() { return this._rsrccats; }
  get scheduleoptions() { return this._schedoptions; }
  get activityresources() { return this._activityresources; }
  get udfvalues() { return this._udfvalues; }
  get udftypes() { return this._udftypes; }
  get pcattypes() { return this._pcattypes; }
  get pcatvals() { return this._pcatvals; }
  get projpcats() { return this._projpcats; }
  get taskprocs() { return this._taskprocs; }
  get fintmpls() { return this._fintmpls; }
  get nonworks() { return this._nonworks; }
}
