import { writeFileSync } from 'fs';

/**
 * Writes an XER file from a Reader object
 * @param {Reader} r - The reader object containing parsed data
 * @param {string} filename - The output filename
 */
export function writeXER(r, filename) {
  const rows = [];

  // Header
  const header = ['ERMHDR', '8.0', '2021-11-02', 'Project', 'admin',
    'Primavera', 'Admin', 'dbxDatabaseNoName', 'Project Management', 'U.K.'];
  rows.push(header);

  // Write each section
  const sections = [
    r.currencies,
    r.fintmpls,
    r.nonworks,
    r.obss,
    r.pcattypes,
    r.resourcecurves,
    r.udftypes,
    r.accounts,
    r.pcatvals,
    r.projects,
    r.calendars,
    r.projpcats,
  ];

  for (const section of sections) {
    const tsv = section.getTsv();
    if (tsv && tsv.length > 0) {
      rows.push(...tsv);
    }
  }

  // Schedoptions - only write if exists and has data
  try {
    if (r.scheduleoptions && r.scheduleoptions.length > 0) {
      const schedTsv = r.scheduleoptions.getTsv();
      if (schedTsv && schedTsv.length > 0) {
        rows.push(...schedTsv);
      }
    }
  } catch {
    // Skip SCHEDOPTIONS if not present or cannot be accessed
  }

  const remainingSections = [
    r.wbss,
    r.resources,
    r.acttypes,
    r.resourcerates,
    r.activities,
    r.actvcodes,
    r.relations,
    r.taskprocs,
    r.activityresources,
    r.activitycodes,
    r.udfvalues,
  ];

  for (const section of remainingSections) {
    const tsv = section.getTsv();
    if (tsv && tsv.length > 0) {
      rows.push(...tsv);
    }
  }

  // End marker
  rows.push(['%E']);

  // Convert to TSV and write
  const output = rows.map(row => row.map(v => v ?? '').join('\t')).join('\n');
  writeFileSync(filename, output, 'utf-8');
}
