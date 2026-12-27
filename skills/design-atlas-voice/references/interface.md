# Interface copy

Buttons, labels, errors, empty states, toasts, notifications, tooltips and onboarding. People read interface text in passing, while doing something else. Every word costs attention.

## Length

| Kind | Limit | Notes |
|---|---|---|
| Button, menu item | 2 to 4 words, about 30 characters | Verb plus object: "Save invoice", "Delete 3 files". |
| Title, heading | Under 60 characters | Says what the screen is for. |
| Toast, snackbar | One sentence, under 90 characters | What happened. Add an action ("Undo") when one exists. |
| Tooltip | One sentence, two at most | Only for what the label cannot say. |
| Error | One or two sentences | What happened and what to do next. |
| Empty state | One or two sentences and one action | What will appear here and how to add the first one. |
| Push notification | The key fact in the first 45 characters | Android shows one line collapsed. |

Leave room for translation: short labels can double in length and long strings grow about 30% (Microsoft, IBM and SAP localisation guidance).

## Rules

- **Buttons name the result.** "Save changes", "Send invoice", "Create project". Avoid "OK", "Submit", "Yes" when a verb is clearer. Use the same verb for the same action everywhere.
- **Errors sit next to the problem, say what happened and how to fix it, and keep what the user typed.** No blame, no codes unless support needs them, no "Oops". "Choose a password with at least 8 characters", not "Invalid password" (Nielsen Norman Group error-message guidelines; Apple Human Interface Guidelines).
- **Say what the user can do, not what the system did.** "Couldn't save because the connection dropped. Your changes are still here, so try again." beats "An error occurred while processing your request."
- **No please, sorry or successfully.** "Saved." is enough. Save "sorry" for real harm, like lost data.
- **No exclamation marks.** A completed task is not a celebration unless it is a real milestone.
- **Empty states give one next step.** "No projects yet. Create one to start." Never show "No results" while data is still loading.
- **Help appears in context, when needed.** Upfront tutorials are skipped and forgotten; put a short hint next to the step that needs it (Nielsen Norman Group, onboarding tutorials).
- **Confirmations ask the real question.** "Delete 12 photos?" with "Delete" and "Cancel", not "Are you sure?" with "Yes" and "No".
- **Saying no is neutral.** "No thanks" or "Not now", never "No thanks, I prefer to pay more". The way out is named as plainly as the way in: "Cancel plan", not "Manage preferences" (Nielsen Norman Group, deceptive patterns).
- **Loading says what is happening and roughly how long.** "Sending invoice… usually a few seconds."
- **Don't explain the obvious.** A search field does not need "Type here to search". A labelled button does not need a tooltip, or a sentence below it, repeating the label.
- **Name sections after what they hold.** On a work screen "Storage" and "Backups" beat "Room to breathe" and "Sleep well tonight": people scan headings to find a thing. Keep the wit for marketing.

## Tone by moment

Voice is the product's fixed personality. Tone shifts with the reader's state (Mailchimp content style guide, Intuit content design).

| Moment | Tone | Example |
|---|---|---|
| Success | Short, calm | "Saved." |
| Error | Direct, helpful, never cute | "Card declined. Try another card or contact your bank." |
| Waiting | Factual | "Uploading 3 of 12…" |
| Destructive | Precise | "Delete this project and its 48 tasks? This can't be undone." |
| First use | Warm, still brief | "Add your first client to send an invoice." |

## Rewrites

| Generic | Respectful |
|---|---|
| Oops! Something went wrong :( Please try again later. | Couldn't load your invoices. Check your connection and retry. |
| Yay! You did it!! 🎉 | Invoice sent. |
| Looks like you haven't added anything yet. Let's get started on your journey! | No clients yet. Add one to send your first invoice. |
| Simply click the button below to get started. It's super easy! | Create your first project. |
| Successfully saved your changes. | Changes saved. |
| ¡Ups! Ha ocurrido un error inesperado. Por favor, inténtalo de nuevo. | No se pudo guardar. Revisa tu conexión y vuelve a intentarlo. |
