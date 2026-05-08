# Security Specification - Student Portal

## Data Invariants
1. **User Identity Isolation**: A student can only view and modify their own PII (email, address, contact).
2. **Role Integrity**: A user cannot upgrade their own role (e.g., student to registrar).
3. **Enrollment Validity**: A student can only enroll in courses that exist in the catalog.
4. **Grade Immutability**: Once a grade is 'posted', only a registrar (or specific admin) can modify it. Students can never modify grades.
5. **Relational Sync**: Enrollment records must link to valid `userId` and `termId`.

## The "Dirty Dozen" Payloads

1. **Identity Theft (Write)**: A student tries to update another student's profile.
2. **Role Escalation**: A student tries to set their role to 'registrar' during profile update.
3. **Ghost Course**: A student tries to enroll in a course ID that doesn't exist in the catalog.
4. **Self-Grading**: A student tries to create or update their own grade record.
5. **PII Leak (Read)**: A student tries to fetch another student's private profile details.
6. **Time Travel**: A student tries to modify the `submittedAt` timestamp of their enrollment to a past date.
7. **Junk ID Poisoning**: Trying to create a collection with a document ID containing malicious scripts or over-sized strings.
8. **Shadow Field Injection**: Adding an `isAdmin: true` field to a user document that doesn't have it in the schema.
9. **Terminal State Bypass**: A professor tries to change a 'posted' grade back to 'draft' to bypass audit logs.
10. **Orphaned Enrollment**: A student tries to submit enrollment for an inactive academic term.
11. **Denial of Wallet**: A student tries to upload a 1MB string to a field that should only be 20 characters.
12. **Blind List Query**: A student tries to list ALL enrollments without filtering by their own `userId`.

## Test Runner (Conceptual)
The `firestore.rules.test.ts` would verify these scenarios. (Implementation skipped for brevity in this step, focusing on rules creation next).
