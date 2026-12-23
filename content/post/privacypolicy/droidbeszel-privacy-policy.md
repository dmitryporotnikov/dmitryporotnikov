---
title: 'DroidBeszel - Privacy Policy'
summary: 'Privacy policy for DroidBeszel, an unofficial Android client for Beszel'
date: '2026-12-17T00:00:00+00:00'
---

# Privacy Policy for DroidBeszel

**Effective date:** December 23, 2026

This privacy policy covers the Android app DroidBeszel (`com.porotnikov.droidbeszel`), developed by Dmitry Porotnikov ("the developer", "I"). DroidBeszel is an unofficial client for Beszel, a server monitoring tool. It is not affiliated with the Beszel project.

## Summary

- The developer does not collect any of your data, and receives only what you choose to send by email. There is no developer server behind the app.
- The app has no ads, analytics, tracking or automatic crash reporting.
- The app talks to the Beszel hub that you choose. Your sign-in details and monitoring data go between your device and that hub.
- The app also asks GitHub for the latest Beszel version number. No account or hub data is included in that request.

## 1. Data the App Uses

To do its job, the app accesses the following data:

- **Sign-in details:** your email address or username, your password, and one-time codes if your hub asks for them. The app sends them to your hub to sign you in. It does not save your password or one-time codes.
- **Session token:** your hub issues it after you sign in, and the app uses it to keep you signed in.
- **Hub details:** the name and address of each hub you add.
- **Account information** from your hub, such as your email address and role.
- **Monitoring data** from your hub, such as system names and addresses, performance figures, containers and their logs, services, disks and alerts.
- **App settings**, such as theme, language, units, pinned systems and dismissed alerts.

The app does not ask for access to your location, contacts, camera, microphone, photos or files.

## 2. Where Data Is Sent

**Your Beszel hub.** The app exchanges the data above with the hub you set up, including any changes you make in the app. The hub is run by you or by someone else you have chosen, not by the developer. Whoever runs it decides how it stores and uses data. If the hub is behind a service such as Cloudflare, traffic also passes through that service.

**GitHub.** The app contacts `api.github.com` to find the latest Beszel release, so it can show when updates are available. Like any web request, this reveals your IP address and basic technical information to GitHub. It does not include your hub address, sign-in details or monitoring data. GitHub's privacy statement applies: <https://docs.github.com/site-policy/privacy-policies/github-privacy-statement>

**Your sign-in provider.** If you sign in through an external provider that your hub offers (OAuth), the provider's page opens inside the app. What you enter there goes to that provider under its own privacy policy. The page may store cookies on your device.

**Email.** If you choose to report a problem, your email app opens with a new message to the developer. It contains the app's version number and the app log: technical details of recent errors, in which the app tries to replace web addresses, email addresses, host names and tokens. This cannot catch everything, so check the message before you send it. Nothing is sent unless you send it, and the developer then receives your email address and the message. If there is no email app, the app offers to share the text instead.

**Apps you share with.** If you use a share or copy action, for example for a system summary or container logs, the content goes to the app you pick or to the clipboard. Before sharing container logs, the app filters them in the same way. Copied text may not be filtered, so check it before you send it.

Links to websites, such as your hub or beszel.dev, open in your browser.

The developer does not sell your data or share it with anyone.

## 3. Background Checks, Notifications and Widgets

While you are signed in, the app may contact your hub in the background, about every 15 minutes at most, to check for alerts and refresh home screen widgets. Notifications are created on your device and do not pass through a push service. Notifications and widgets can show system names, figures and alerts to anyone who can see your screen. You can turn off notifications in the app or in Android settings, and remove widgets at any time.

## 4. How Data Is Protected

- Session tokens are kept in encrypted storage on your device.
- Hub names and addresses, settings and the values shown in widgets are kept in the app's private storage, which Android keeps separate from other apps.
- The app's data is excluded from Android's cloud backup.
- Requests to GitHub use HTTPS. Connections to your hub are encrypted when its address uses HTTPS.

The app also supports hubs that use plain HTTP, which is common on home networks. HTTP is not encrypted, so others on the network could read what is sent, including your password. The app uses HTTPS unless you choose HTTP or enter an address that starts with "http://". Use HTTP only on a network you trust.

For hubs with a self-signed certificate, you can allow an untrusted certificate. The connection is then still encrypted, but the app cannot check that it is talking to your hub, so someone who can intercept the connection could read what is sent. This is off unless you turn it on for a hub.

## 5. How Long Data Is Kept and How to Delete It

Apart from emails you send, the developer holds none of your data. Emails are kept only as long as needed to deal with your request, and you can ask for them to be deleted. Data on your device stays there until you remove it:

- Signing out deletes the session token for that hub and clears the widget data. The hub's name and address stay, so you can sign in again.
- Removing a hub from the app deletes its name, address and session token. Some settings, such as pinned systems, may remain.
- Version 1.0 could save Cloudflare Access credentials. Newer versions no longer use them and delete them when the app starts.
- Clearing the app's storage in Android settings, or uninstalling the app, deletes everything the app has stored on the device.
- The app log is kept only in memory and is gone when the app closes.

DroidBeszel does not create accounts. Your account belongs to your Beszel hub. To delete it or the data stored there, contact whoever runs the hub.

## 6. Children

DroidBeszel is a tool for people who manage servers. It is not directed at children, and the developer does not knowingly collect data from them.

## 7. Changes to This Policy

If the app's handling of data changes, this policy will be updated and the effective date above will change.

## 8. Contact

For privacy questions, contact Dmitry Porotnikov at: <dmitry@porotnikov.com>

Please do not include passwords, tokens or hub addresses.
