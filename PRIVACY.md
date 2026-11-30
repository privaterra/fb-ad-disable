# Privacy policy

**FB Ad Disable & Privacy Hardener** (fb-ad-disable), the Chrome extension and userscript in this repository.
Last updated: 30 November 2026.

## In short

- The extension works only on Facebook's own settings pages, in your browser, while you are logged in, and clicks the same controls you would click by hand.
- It has **no server**. It does not send anything to the developer or to anyone else. It contains no analytics, no tracking, no ads and no code loaded from the internet.
- What it reads and writes is kept **in your browser only**, and you can delete it at any time.

## What the extension reads

While a run is in progress, the extension reads the text of the Facebook settings pages it opens, in order to find the controls to click and to report what it did. That includes:

- the names of settings and their current values (for example "Only me", "Not allowed");
- the names of advertisers listed under your ad preferences, and what Facebook shows about each one (category, description, number of followers, website, whether it uploaded a list);
- the names of the ad topics Facebook lists for you;
- the names of the accounts shown on Accounts Center pages that list your accounts (for example your Facebook name and Instagram username), where a setting is kept per account;
- when a step fails, a short extract of the text on screen at that moment, with email addresses and long numbers removed, so that you can see why.

It does not read your posts, messages, friends list, photos or browsing history, and it does not read your password or any other login information. It does not run on any site other than `www.facebook.com`, `web.facebook.com` and `accountscenter.facebook.com`.

## What the extension stores, and where

Everything is stored in your browser's storage for the extension (`chrome.storage.local`), or in your userscript manager's storage if you use the userscript:

| What | Why | Kept until |
| --- | --- | --- |
| The run in progress: chosen options, the current step, the log, the results so far | So a run can continue after Facebook reloads the page | The next run replaces it |
| The database of processed advertisers and ad topics (the details listed above, the result and the time) | So later runs can skip what is already done (option "Remember processed advertisers and ad topics") | You click **Forget them** in the menu, or remove the extension |
| Run history: when each task last ran and how it ended | Shown in the menu as "Last run …" | You remove the extension |
| Your chosen options | So the menu opens with them next time | You remove the extension |

If you paste the script into the DevTools console instead of installing it, this data is stored in the browser storage of the Facebook site itself (`localStorage` and `sessionStorage` of `facebook.com`), because a pasted script has no storage of its own.

Removing the extension from `chrome://extensions` deletes everything it stored.

## Files you choose to save

The menu and the report have buttons to **save the log**, **export CSV** files of advertisers and ad topics, **copy** the report or log to your clipboard, and **export** a backup file of your settings, database and history. Nothing is saved or copied unless you click one of these buttons. The files go where you save them; the extension does not send them anywhere. A backup file you import is checked, and only the fields the extension knows are kept.

## What is sent, and to whom

- **To the developer: nothing.** There is no server and no telemetry.
- **To Facebook:** only what any visit to its settings pages sends. The extension opens Facebook pages in your tab and clicks settings controls; Facebook receives those page loads and setting changes exactly as if you had made them yourself.
- **To third parties: nothing.** The data is not sold, shared, transferred or used for advertising, profiling or credit decisions.

## Permissions

| Permission | Used for |
| --- | --- |
| Access to `www.facebook.com`, `web.facebook.com` and `accountscenter.facebook.com` | Running the script on Facebook's settings pages, and only there. |
| `storage` | Keeping the run in progress, the database, the run history and your options, as described above. |
| `activeTab` and `scripting` | When you click the toolbar icon on a Facebook tab that was open before the extension was installed, loading the script into that tab so its menu can open. |

## Limited Use

The use of information received by this extension complies with the [Chrome Web Store User Data Policy](https://developer.chrome.com/docs/webstore/program-policies/user-data-faq), including the Limited Use requirements. Data is used only to provide the extension's single purpose, changing your own Facebook ad and privacy settings for you, and the features shown in its menu and report. It is never transferred to anyone, never used for advertising, and never read by a person other than you.

## Children

The extension is meant for people who manage their own Facebook account. It collects nothing from anyone.

## Changes to this policy

Changes are published in this file, in the repository, and listed in the [changelog](CHANGELOG.md). The date at the top says when it last changed.

## Contact

Questions or concerns: open an issue at <https://github.com/privaterra/fb-ad-disable/issues>. Security reports: see [SECURITY.md](SECURITY.md).

This extension is not affiliated with or endorsed by Meta Platforms, Inc.
