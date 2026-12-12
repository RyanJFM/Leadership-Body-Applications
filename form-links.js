/*
 * Central mapping for the approved form inventory.
 * Copy each exact Respondent URL from Form Directory into the matching field
 * after publication. Blank strings are deliberate: no respondent URL has been
 * supplied or verified, so the Apply control remains disabled.
 */
window.positionForms = [
  { positionId: 'igv_matching_manager', department: 'iGV', position: 'Matching Manager', respondentUrl: '' },
  { positionId: 'igv_ir_manager', department: 'iGV', position: 'IR Manager', respondentUrl: '' },
  { positionId: 'igv_vd_team_leader', department: 'iGV', position: 'VD Team Leader', respondentUrl: '' },
  { positionId: 'igv_opportunity_expansion_tl', department: 'iGV', position: 'Opportunity Expansion TL', respondentUrl: '' },
  { positionId: 'igv_matching_team_leader', department: 'iGV', position: 'Matching Team Leader', respondentUrl: '' },
  { positionId: 'igv_ir_team_leader', department: 'iGV', position: 'IR Team Leader', respondentUrl: '' },

  { positionId: 'ogv_b2c_manager', department: 'oGV', position: 'B2C Manager', respondentUrl: '' },
  { positionId: 'ogv_b2b_team_leader', department: 'oGV', position: 'B2B Team Leader', respondentUrl: '' },
  { positionId: 'ogv_cxp_team_leader', department: 'oGV', position: 'CXP Team Leader', respondentUrl: '' },
  { positionId: 'ogv_ir_team_leader', department: 'oGV', position: 'IR Team Leader', respondentUrl: '' },
  { positionId: 'ogv_physical_outreach_tl', department: 'oGV', position: 'Physical Outreach Team Leader', respondentUrl: '' },
  { positionId: 'ogv_digital_marketing_tl', department: 'oGV', position: 'Digital Marketing Team Leader', respondentUrl: '' },

  { positionId: 'igt_b2b_manager', department: 'iGT', position: 'B2B Manager', respondentUrl: '' },
  { positionId: 'igt_matching_manager', department: 'iGT', position: 'Matching Manager', respondentUrl: '' },
  { positionId: 'igt_ir_manager', department: 'iGT', position: 'IR Manager', respondentUrl: '' },
  { positionId: 'igt_vd_specialist', department: 'iGT', position: 'VD Specialist', respondentUrl: '' },
  { positionId: 'igt_b2b_team_leader', department: 'iGT', position: 'B2B Team Leader', respondentUrl: '' },
  { positionId: 'igt_matching_team_leader', department: 'iGT', position: 'Matching Team Leader', respondentUrl: '' },

  { positionId: 'ogt_campaign_manager', department: 'oGT', position: 'Campaign Manager', respondentUrl: '' },
  { positionId: 'ogt_digital_campaign_tl', department: 'oGT', position: 'Digital Campaign TL', respondentUrl: '' },
  { positionId: 'ogt_cr_tl_ogte', department: 'oGT', position: 'CR Team Leader (oGTe)', respondentUrl: '' },
  { positionId: 'ogt_cr_tl_ogta', department: 'oGT', position: 'CR Team Leader (oGTa)', respondentUrl: '' },

  { positionId: 'prim_internal_ir_tl', department: 'PR & IM', position: 'Internal IR TL', respondentUrl: '' },
  { positionId: 'prim_external_ir_tl', department: 'PR & IM', position: 'External IR TL', respondentUrl: '' },
  { positionId: 'prim_media_presenter', department: 'PR & IM', position: 'Media Presenter', respondentUrl: '' }
];

