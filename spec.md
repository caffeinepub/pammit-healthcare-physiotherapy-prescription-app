# Specification

## Summary
**Goal:** Simplify the patient intake form to three required fields and upgrade the prescription engine to generate fully detailed physiotherapy protocols with specific exercises, modalities, and session planning.

**Planned changes:**
- Reduce the patient intake form to only three required fields: patient name, age, and symptoms (all other fields made optional or removed from required flow)
- Upgrade the backend Motoko prescription engine to produce detailed prescriptions from just name, age, and symptoms, including: diagnosis impression, named exercises with sets/reps/duration, physiotherapy modalities with parameters, session count, session frequency per week, and total treatment duration in weeks
- Expand condition-to-protocol mapping to cover at least 10 conditions (e.g., low back pain, neck pain, knee osteoarthritis, shoulder impingement, frozen shoulder, sciatica, plantar fasciitis, post-fracture rehab, post-surgical rehab, sports injuries) with a general fallback for unrecognized symptoms
- Update the prescription card display to show dedicated sections for "Recommended Exercises" (with specific parameters), "Physiotherapy Modalities" (with usage details), and session planning details, formatted for readability and print

**User-visible outcome:** Clinic staff can generate a full, detailed physiotherapy prescription by entering only a patient's name, age, and symptoms. The resulting prescription card clearly lists specific exercises, modalities with parameters, and a complete session plan.
