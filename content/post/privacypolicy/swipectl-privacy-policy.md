---
title: 'SwipeCTL - Privacy Policy'
summary: 'Privacy policy for SwipeCTL, an independent Android app for managing Kubernetes clusters'
date: '2026-12-24T00:00:00+00:00'
---

# Privacy Policy for SwipeCTL

**Effective date:** December 24, 2026

This privacy policy covers the Android app SwipeCTL (`com.porotnikov.swipectl`), developed by Dmitry Porotnikov ("the developer", "I"). SwipeCTL is an independent app for managing Kubernetes clusters. It is not affiliated with or endorsed by the Cloud Native Computing Foundation.

## Summary

- The developer does not receive or collect any of your data through the app. There is no developer server behind it.
- The app has no ads, purchases, analytics, tracking or automatic crash reporting.
- The app talks directly to the clusters you add, and to nothing else.
- Your credentials are kept in encrypted storage on your device.

## 1. Data the App Uses

To do its job, the app accesses the following data:

- **Cluster connections:** the name, server address and certificate of each cluster you add, and the token, client certificate and key, or user name and password used to sign in. You enter them, or the app reads them from a kubeconfig that you choose or paste.
- **Cluster data:** the resources in your cluster, such as nodes, namespaces, pods, workloads, services, config maps, secrets, volumes and events, as well as container logs and CPU and memory usage. What the app can see depends on the permissions of the account you use. The values of secrets stay hidden until you choose to show them.
- **What you enter in the app**, such as changed YAML, replica counts and commands typed in a shell.
- **App settings**, such as theme, language, notification choice, app lock and the last chosen namespace.

The app reads only the file you pick when you import a kubeconfig. It does not ask for access to your location, contacts, camera, microphone, photos or other files.

## 2. Where Data Is Sent

**Your clusters.** The app exchanges the data above with the servers you add, including any changes you make in the app. Like any network request, this reveals your IP address to the server and the networks in between. Whoever runs the cluster may log these requests. If that is a company or a hosting provider, their privacy terms apply.

**The clipboard.** If you copy a log, YAML or a secret's value, it goes to your device's clipboard, where other apps may be able to read it. These can contain sensitive details.

**Email.** If you choose to report a problem, your email app opens with a new message to the developer. It contains the app's version number and recent technical errors, without tokens, server addresses or names from your cluster. You can read and change it first. Nothing is sent unless you send it, and the developer then receives your email address and what you wrote.

Links to websites, such as this policy, open in your browser.

The developer does not sell your data or share it with anyone.

## 3. Background Checks and Notifications

If you turn on notifications, the app contacts your clusters in the background, about every 15 minutes at most, to look for new problems. Notifications are created on your device and do not pass through a push service. They can show the names of clusters, namespaces and workloads to anyone who can see your screen. You can turn them off in the app or in Android settings.

## 4. How Data Is Protected

- Clusters and credentials are kept in encrypted storage on your device.
- Settings, the last chosen namespace and the problems already reported are kept in the app's private storage, which Android keeps separate from other apps. Other cluster data is only held in memory while you use the app.
- The app's data is excluded from Android's cloud backup.
- Connections use HTTPS unless you enter an address that starts with `http://`. The app then warns you that the connection is not encrypted.
- By default, the app only connects to servers with a trusted certificate. You can allow an untrusted certificate for a single server. This makes it easier for others in the same network to intercept the connection, so use it only if you know the server.
- You can mark a cluster as read-only. The app then makes no changes to it.
- You can turn on the app lock, which asks for your fingerprint, face or screen lock. Android performs the check, and the app never receives your biometric data.

## 5. How Long Data Is Kept and How to Delete It

Apart from emails you send, the developer holds none of your data. Emails are kept only as long as needed to deal with your request, and you can ask for them to be deleted. Data on your device stays there until you remove it:

- Removing a cluster deletes its connection, credentials, chosen namespace and reported problems from the device. Settings such as theme and language stay.
- Clearing the app's storage in Android settings, or uninstalling the app, deletes everything the app has stored on the device.

Removing a cluster from the app does not change the cluster, and its credentials stay valid. To end the access, delete the service account or revoke the certificate or token in the cluster.

SwipeCTL does not create accounts for you with the developer or anyone else.

## 6. Children

SwipeCTL is a tool for people who run servers. It is not directed at children, and the developer does not knowingly collect data from them.

## 7. Changes to This Policy

If the app's handling of data changes, this policy will be updated and the effective date above will change.

## 8. Contact

For privacy questions, contact Dmitry Porotnikov at: <dmitry@porotnikov.com>

Please do not include tokens, kubeconfigs or confidential logs.
