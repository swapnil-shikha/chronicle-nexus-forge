---
title: "Push Notifications Are Harder Than They Look"
date: 2025-05-10
excerpt: The OHO Rooms notification system, and what broke first. Spoiler — it was Xiaomi.
tags: [engineering, react-native, firebase, mobile]
category: Engineering Stories
cover: https://images.unsplash.com/photo-1611532736597-de2d4265fba3?auto=format&fit=crop&w=1600&q=80
author: Swapnil
---

Every tutorial makes push notifications look simple. Set up Firebase Cloud Messaging, get a token, send a message. Three steps. Done.

In production, push notifications on Android are one of the most unpredictable systems I've worked with. Here's what I learned building the notification system for OHO Rooms.

## The Plan

OHO Rooms needs notifications for:
- Booking confirmations
- Status updates (approved, rejected, payment received)
- New property listings matching a renter's search criteria
- Admin alerts for pending KYC verifications

Firebase Cloud Messaging (FCM) handles the delivery. A Cloud Function triggers on relevant Firestore writes and sends the appropriate notification.

## What Broke First

**Xiaomi phones.** On MIUI, the OS aggressively kills background processes to save battery. FCM relies on a persistent connection — and MIUI cuts it. Result: notifications arrive 4 hours late, or not at all.

This isn't a Firebase bug. It's an Android OEM "optimization" that breaks a core platform API.

```typescript
// The notification sender - this part was easy
async function sendBookingNotification(userId: string, booking: Booking) {
  const token = await getUserFCMToken(userId);
  if (!token) return;

  await admin.messaging().send({
    token,
    notification: {
      title: 'Booking Confirmed! 🏠',
      body: `Your booking for ${booking.propertyName} is confirmed.`,
    },
    data: {
      type: 'booking_confirmed',
      bookingId: booking.id,
      deepLink: `/bookings/${booking.id}`,
    },
    android: {
      priority: 'high', // This helps... sometimes
    },
  });
}
```

## The OEM Problem

Different Android manufacturers break push notifications differently:

| OEM | Behavior | Workaround |
|---|---|---|
| **Xiaomi (MIUI)** | Kills background FCM service | High-priority data messages + user prompt to whitelist |
| **Samsung (One UI)** | "Sleeping apps" delays notifications | Exclude from battery optimization |
| **Huawei (EMUI)** | Completely blocks unless whitelisted | HMS Push Kit fallback + whitelist instructions |
| **OnePlus (OxygenOS)** | Aggressive doze mode | High-priority channels |

## The Solutions

1. **High-priority data messages** instead of notification messages. Data messages give you more control over delivery and display.

2. **In-app notification center.** Don't rely solely on push. Build a notification center inside the app that syncs from Firestore. If the push doesn't arrive, the user still sees it when they open the app.

3. **User education.** On first launch, detect the OEM and show a one-time prompt explaining how to whitelist the app for battery optimization. It's ugly, but it works.

4. **Server-side notification logging.** Log every notification sent, with delivery status. When a user says "I never got the notification," you can check the logs instead of guessing.

## What I Learned

1. **Android is not one platform.** It's a dozen different platforms wearing the same trench coat. Every OEM customization can break something.
2. **Push notifications need a fallback.** In-app notification center + push is more reliable than push alone.
3. **"It works on my phone" is meaningless.** Test on at least 3 different OEM devices before calling it done.
4. **User experience > technical elegance.** Asking users to whitelist your app feels hacky. But a notification that never arrives feels worse.

The notification system now works reliably across most devices. It took three iterations, a lot of OEM-specific debugging, and the humbling realization that "send a push notification" is actually one of the harder problems in mobile development.

Nobody tells you this in the tutorials.
