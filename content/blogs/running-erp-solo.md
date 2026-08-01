---
title: "Running an ERP for 5 Real Schools, Solo"
date: 2025-03-22
excerpt: What building and maintaining Vidya ERP in production actually looks like — the 2am alerts, the migration scripts, and the pride.
tags: [engineering, production, devops, nodejs]
category: Engineering Stories
cover: https://images.unsplash.com/photo-1523050854058-8df90110c476?auto=format&fit=crop&w=1600&q=80
author: Swapnil
---

There's a difference between "I built a project" and "I built a system that real organizations depend on." Vidya ERP is the latter, and the gap between those two sentences is enormous.

## What Vidya ERP Is

A full institute management system — student records, attendance, fee collection, exam scheduling, report cards, staff management. Everything a school or institute needs to run its day-to-day operations.

I built it solo. Node.js and Firebase on the backend, deployed on AWS EC2. As of today, 5+ real institutes and schools in Nepal run their daily operations on it.

## What "Solo" Actually Means

Solo means there's no one to hand off the on-call to. When the Firestore compound query returns stale attendance data at 8am during roll call, that's my phone ringing. When an institute needs a new report format by Friday, that's my weekend.

```javascript
// The kind of code you write at 2am when an institute
// can't generate report cards for 200 students
async function generateBulkReportCards(instituteId, examId) {
  const students = await getStudentsByInstitute(instituteId);
  const results = await getExamResults(examId);
  
  // Process in batches to avoid Firestore write limits
  const batches = chunk(students, 500);
  for (const batch of batches) {
    const writeBatch = db.batch();
    for (const student of batch) {
      const report = computeReportCard(student, results);
      writeBatch.set(reportRef(student.id, examId), report);
    }
    await writeBatch.commit();
  }
}
```

## Multi-Tenancy Was the Hard Part

Each institute needs isolated data — a school in Kathmandu shouldn't see records from a school in Pokhara. I designed multi-tenancy from day one using Firestore's hierarchical document structure:

```
/institutes/{instituteId}/students/{studentId}
/institutes/{instituteId}/attendance/{recordId}
/institutes/{instituteId}/fees/{feeId}
```

Every query is scoped to the institute. Every security rule checks the institute context. It's simple in concept and relentless in execution — miss one query scope and you've got a data leak.

## Deployment on AWS EC2

The backend runs on AWS EC2 with:
- **PM2** for process management and zero-downtime restarts
- **Nginx** as a reverse proxy with SSL termination
- **Automated daily backups** to S3
- **CloudWatch alarms** for CPU, memory, and API response times

When I push a fix, it deploys through a simple CI/CD pipeline. When something breaks, CloudWatch pages me. This isn't glamorous DevOps — it's the minimum viable infrastructure for "5 schools depend on this."

## What Production Taught Me

1. **Production software has no "done."** There's always one more report format, one more edge case, one more "can you add this field?"
2. **Data migrations are scarier than any new feature.** Changing a schema when 5 institutes have live data keeps you humble.
3. **The best debugging skill is logging.** I can tell you exactly what the attendance service did at 8:14am on any given Tuesday. Because I built the logging that way.

Vidya ERP is my strongest interview asset — not because the code is elegant, but because it's real. Real users, real uptime requirements, real consequences for bugs.

That's production.
