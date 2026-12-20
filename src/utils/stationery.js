/**
 * Stationery asset display helpers. Option lists come from the API
 * (GET /api/admin/stationery/options); only presentation lives here.
 */
import { localToday } from './crm';

/** Badge tone per operational status. */
export const STATUS_TONE = { active: 'green', maintenance: 'amber', missing: 'red', retired: 'muted' };
/** Badge tone per physical condition. */
export const CONDITION_TONE = { new: 'cyan', good: 'green', fair: 'amber', damaged: 'red' };

/** Short Swahili helpers, one sentence each (same convention as the CRM). */
export const SW_ASSET = {
  condition:  'Hali ya kifaa chenyewe — kipya, kizuri, cha wastani au kimeharibika.',
  status:     'Kinachoendelea na kifaa sasa — kinatumika, kiko matengenezo, hakionekani au kimestaafishwa.',
  tracking:   'Kifaa kimoja kimoja kina namba yake; bidhaa ndogo zinazofanana huhesabiwa kwa idadi.',
  units:      'Kila kifaa kitapata Asset ID na QR yake.',
  stocktake:  'Hakiki kwamba kifaa kipo ofisini.',
  missing:    'Hakijaonekana — kumbukumbu yake haifutwi.',
};

/** What each status means, shown under the status picker. */
export const STATUS_HELP_ASSET = {
  active:      'In use or ready to use.',
  maintenance: 'Away for repair or servicing.',
  missing:     'Could not be found. The record is kept.',
  retired:     'Out of service for good. Not expected during stock-taking.',
};

/** First day of the current month (business timezone): the default stock-take round start. */
export function monthStart() {
  return `${localToday().slice(0, 8)}01`;
}

/** "HP · LaserJet Pro" from brand/model, or ''. */
export const brandModel = a => [a.brand, a.model].filter(Boolean).join(' · ');

/** Builds the print-labels URL for a list of asset ids. */
export const labelsUrl = ids => `/admin/stationery/labels?ids=${ids.join(',')}`;

/** Accepts a typed asset ID or what a handheld scanner types from a QR (the full scan URL). */
export function codeFromInput(text) {
  const m = String(text || '').trim().toUpperCase().match(/CLIX-ST-\d{6,}/);
  return m ? m[0] : null;
}
