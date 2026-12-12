# AIESEC in Kandy LB 27.28 form generator

This standalone Google Apps Script project is configured for the 25 approved positions in `../FORM_POSITION_MAP_APPROVAL_27.28.md`. It creates no forms or spreadsheets until a function is run. The website is not modified by this project.

## Source fidelity

- Question wording and required flags come from the supplied 26.27 PDF transcription in `../FORM_POSITION_QUESTION_MAP.md`.
- The 27.28 title and brief description are updated for AIESEC in Kandy.
- The PDF makes Q5 (date), Q8/Q9/Q15 (multiple choice), and Q83 (scale) identifiable. Q40 and Q89 ask applicants to paste a Drive link, so they are text responses rather than upload controls.
- The PDF printout does not show short-answer versus paragraph types for most free-text questions. The generator uses paragraph responses for those prompts; review this in the draft against the original editable form if that distinction matters. Common identifying fields use short text.

## Install and generate the test draft

1. Open [script.google.com](https://script.google.com) while signed in to the Google account that should own the forms.
2. Create a standalone Apps Script project.
3. Replace the default file contents with both `Code.gs` and `FormConfig.gs` from this folder. Keep them as separate `.gs` files in the same project.
4. Save, choose `validateFormConfig` from the function selector, and run it. It should report 25 unique positions and valid question references.
5. Run **`generateTestForm` only**. Google will ask you to authorize Forms access and Script Properties. This creates an unpublished iGV Matching Manager draft and stores its ID so reruns return the same form instead of duplicating it.
6. Open the logged editor URL to inspect the questions and layout. Since the draft is unpublished, it is not accepting responses. Review it and send the edit/preview URL back for approval.

The current Script Property `LB_REMAINING_FORMS_APPROVED=YES` authorizes draft generation. After reviewing the test draft, run `generateRemainingForms`. It creates or reuses all 25 forms as **unpublished drafts**, including the existing iGV Matching Manager test form. It does not publish any form.

## Draft generation, publishing, and tracker

`generateRemainingForms` attaches the forms’ response destinations to one spreadsheet and creates/updates a `Form Directory` tab. The directory contains each position ID, form title, form ID, respondent URL, edit URL, response count, latest response timestamp, and generation timestamp. Respondent URLs remain blank while forms are unpublished; edit URLs are available for draft review.

Only after you explicitly decide to publish, run **`publishAllForms`**. It first checks that all 25 saved drafts exist, then publishes them and fills in their respondent URLs in the tracker. No other function publishes forms. The Forms and Sheets permissions will be requested when these functions first run.

Both generation and publishing are safe to rerun: each position’s form ID is stored in Script Properties and reused, and script locks prevent concurrent runs from creating duplicate forms. `refreshFormTracker` can be run later to refresh response counts and latest-response timestamps. Do not delete the saved Script Properties if you want duplicate prevention to remain effective.

The script does not modify or delete existing Google Forms. It does not wire URLs into the website.
