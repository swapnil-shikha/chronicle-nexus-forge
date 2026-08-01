---
title: "Solving a KYC Race Condition"
date: 2025-06-18
excerpt: The OHO Rooms bug that taught me more about concurrency than any course did.
tags: [engineering, debugging, react-native, firebase]
category: Engineering Stories
cover: https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&w=1600&q=80
author: Swapnil
---

There's a particular kind of bug that doesn't show up in testing. It shows up at 11am on a Tuesday when a property owner in Nepal is trying to verify their KYC, and two Firebase Cloud Functions race each other to update the same document.

This is the story of a concurrency bug in OHO Rooms that taught me more about distributed systems than my entire university syllabus.

## The Setup

OHO Rooms has a KYC verification flow. Property owners submit documents — ID proof, property papers, selfie. A Cloud Function picks up the submission, validates it, and updates the owner's profile with a `kycStatus` field.

Simple enough. Until it isn't.

## The Bug

Two things happen when an owner submits KYC:

1. A Cloud Function triggers on the Firestore write to validate the documents
2. The Super Admin panel can manually approve or reject KYC

The problem: if an admin clicks "Approve" while the automated validation is still running, both write to the same `kycStatus` field. Whoever finishes last wins — and sometimes the automated check overwrites the admin's manual approval with a "pending" status.

```typescript
// The race condition, simplified
// Cloud Function (automated)
await ownerRef.update({ kycStatus: 'validated' });

// Admin panel (manual, happening simultaneously)
await ownerRef.update({ kycStatus: 'approved' });

// Who wins? Depends on timing. That's the bug.
```

## The Fix

Firestore transactions. Instead of blind writes, both paths now use transactions that read the current state before writing:

```typescript
await db.runTransaction(async (transaction) => {
  const doc = await transaction.get(ownerRef);
  const currentStatus = doc.data()?.kycStatus;
  
  // Don't overwrite a manual admin decision
  if (currentStatus === 'approved' || currentStatus === 'rejected') {
    return; // Admin already decided, respect it
  }
  
  transaction.update(ownerRef, { kycStatus: 'validated' });
});
```

The key insight: **status transitions should be state machines, not blind writes.** Once I modeled KYC status as a state machine with valid transitions, the race condition became impossible by design.

## What I Learned

1. **Race conditions hide in the gap between "this works" and "this works under load."** My local testing always had one user. Production has many.
2. **Firestore transactions are your friend.** Any time two processes can write to the same document, use transactions.
3. **State machines prevent entire categories of bugs.** If you model your status fields as state machines with valid transitions, invalid states become structurally impossible.

The bug took 3 days to find and 30 minutes to fix. That ratio is, I've learned, completely normal in production engineering.
