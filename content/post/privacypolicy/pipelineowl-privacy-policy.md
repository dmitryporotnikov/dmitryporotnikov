---
title: 'PipelineOwl - Privacy Policy'
summary: 'Privacy policy for PipelineOwl, an unofficial Android app for watching GitHub Actions'
date: '2026-12-23T00:00:00+00:00'
---

# Privacy Policy for PipelineOwl

**Effective date:** December 23, 2026

This privacy policy covers the Android app PipelineOwl (`com.porotnikov.pipelineowl`), developed by Dmitry Porotnikov ("the developer", "I"). PipelineOwl is an unofficial app for monitoring GitHub Actions. It is not affiliated with or endorsed by GitHub, Inc.

## Summary

- The developer does not receive or collect any of your data through the app. There is no developer server behind it.
- The app has no ads, purchases, analytics, tracking or automatic crash reporting.
- The app talks directly to GitHub. Your access token and GitHub data go between your device and GitHub.
- Your access token is kept in encrypted storage on your device.

## 1. Data the App Uses

To do its job, the app accesses the following data:

- **Access token:** GitHub issues it when you sign in with GitHub, or you create one yourself and enter it. The app uses it for its requests to GitHub. If you sign in with GitHub, you do so on GitHub's website, and the app never sees your password.
- **Account information** from GitHub, such as your user name, name, email address if GitHub provides it, profile picture and plan.
- **Repository and GitHub Actions data**, such as repositories, branches, workflow files, runs, jobs, logs, deployments waiting for review, and usage or billing figures.
- **Secrets and variables of your repositories:** the names of secrets, and the names and values of variables. GitHub never reveals the value of a secret, so the app cannot read it.
- **What you enter in the app**, such as workflow inputs, review comments and variable values.
- **App settings**, such as theme, language, notification choices, app lock and favourite projects.

When you sign in with GitHub, the app asks for the scopes `repo` and `workflow`. GitHub does not offer narrower scopes for everything the app does, so these allow more than the app uses, including access to code in your repositories. The app reads workflow files, but no other code.

The app does not ask for access to your location, contacts, camera, microphone, photos or files.

## 2. Where Data Is Sent

**GitHub.** The app exchanges the data above with GitHub, including any changes you make in the app, such as starting, cancelling or approving a run. Logs and profile pictures are loaded from the storage and image servers that GitHub uses. Like any web request, this reveals your IP address and basic technical information. GitHub's privacy statement applies: <https://docs.github.com/site-policy/privacy-policies/github-privacy-statement>

**The clipboard.** If you copy a log or a sign-in code, it goes to your device's clipboard, where other apps may be able to read it. Logs can contain sensitive details, so check them before you share them.

**Email.** If you choose to report a problem, your email app opens with a new message to the developer. It contains the app's version number in the subject. Nothing is sent unless you send it, and the developer then receives your email address and what you wrote.

Links to websites, such as GitHub or this policy, open in your browser.

The developer does not sell your data or share it with anyone.

## 3. Background Checks and Notifications

If you turn on notifications, the app contacts GitHub in the background, about every 15 minutes at most, to check for finished runs. Notifications are created on your device and do not pass through a push service. They can show workflow and repository names to anyone who can see your screen. You can turn them off in the app or in Android settings.

## 4. How Data Is Protected

- Access tokens and account details are kept in encrypted storage on your device.
- Settings, favourites, recent notices and the last known state of your runs are kept in the app's private storage, which Android keeps separate from other apps.
- The app's data is excluded from Android's cloud backup.
- All connections to GitHub use HTTPS.
- You can turn on the app lock, which asks for your fingerprint, face or screen lock. Android performs the check, and the app never receives your biometric data.

## 5. How Long Data Is Kept and How to Delete It

Apart from emails you send, the developer holds none of your data. Emails are kept only as long as needed to deal with your request, and you can ask for them to be deleted. Data on your device stays there until you remove it:

- Signing out or removing an account deletes its token, account details, favourites, notices and saved run states from the device. Settings such as theme and language stay.
- Clearing the app's storage in Android settings, or uninstalling the app, deletes everything the app has stored on the device.

Removing an account from the app does not cancel its access on GitHub. To do that, open **Settings > Applications > Authorized OAuth Apps** on GitHub and revoke PipelineOwl, or delete the personal access token you created.

PipelineOwl does not create accounts. Your account belongs to GitHub, and you can delete it or the data stored there on GitHub.

## 6. Children

PipelineOwl is a tool for software developers. It is not directed at children, and the developer does not knowingly collect data from them.

## 7. Changes to This Policy

If the app's handling of data changes, this policy will be updated and the effective date above will change.

## 8. Contact

For privacy questions, contact Dmitry Porotnikov at: <dmitry@porotnikov.com>

Please do not include passwords, access tokens or confidential logs.
