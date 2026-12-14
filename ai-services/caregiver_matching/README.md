# Caregiver Matching Module

**Version:** V1.1  
**Status:** Implemented – Ready for Integration  
**Method:** Rule-Based Matching  
**Owner:** Pavani – AI/ML Team

## 1. Overview

The Caregiver Matching module identifies and ranks suitable caregivers based on an elderly person's service requirements.

It evaluates caregiver eligibility using mandatory conditions and ranks eligible caregivers using a weighted scoring mechanism.

**Important:** V1.1 uses a rule-based approach. It is not a trained machine learning model.

## 2. Module Structure

```text
caregiver_matching/
│
├── matching.py
└── README.md
```

Test file:

```text
tests/
└── test_matching.py
```

## 3. Matching Workflow

1. Receive a service request and caregiver profiles.
2. Validate the service request.
3. Validate each caregiver profile.
4. Check mandatory eligibility conditions.
5. Exclude caregivers who fail eligibility checks.
6. Calculate suitability scores for eligible caregivers.
7. Rank caregivers by score.
8. Return the matching results in the agreed response structure.

## 4. Mandatory Eligibility Conditions

A caregiver must satisfy all applicable mandatory conditions:

| Condition | Requirement |
|---|---|
| Active status | Caregiver must be active. |
| Verification | Caregiver must be verified. |
| Service | Must provide the requested service. |
| Language | Must support the requested language with at least conversational proficiency. |
| Availability | Must be available for the complete requested time slot. |
| Location | Must serve the requested location. |
| Required qualifications | Must possess all required qualifications. |
| Experience | Must meet the minimum experience requirement. |

Caregivers who fail these conditions are excluded from the eligible results.

## 5. Scoring Mechanism

Eligible caregivers are ranked using the following fixed weights:

| Scoring factor | Weight |
|---|---:|
| Service match | 35 |
| Availability match | 25 |
| Location match | 20 |
| Qualification match | 15 |
| Experience match | 5 |
| **Total** | **100** |

### Scoring explanation

- **Service match:** 35 points when the requested service is supported.
- **Availability match:** 25 points when the complete requested slot is available.
- **Location match:** 20 points when the requested location is served.
- **Qualification match:** Based on the proportion of preferred qualifications matched. If no preferred qualifications are specified, the full qualification score is awarded.
- **Experience match:** Scales according to caregiving experience, with the maximum experience score reached at five years.

Service, availability and location are mandatory eligibility conditions. Therefore, their scores are awarded to caregivers who pass those conditions.

Language compatibility is also a mandatory condition, but it does not have a separate scoring weight.

**Note:** The final score represents suitability for the requested service. It is not a probability of caregiver quality, trustworthiness or safety.

## 6. Caregiver Profile Validation

The module validates caregiver profile structure and values before eligibility evaluation.

Validation includes:

- Required fields and correct data types.
- String caregiver IDs and caregiver names.
- Boolean active and verification flags.
- Valid service, language, qualification and location lists.
- Valid language codes and proficiency levels.
- Valid availability dates and time formats.
- Valid availability time ranges.
- Finite, non-negative experience values.

Supported language codes:

- `te` – Telugu
- `en` – English
- `hi` – Hindi

Supported language proficiency levels:

- `basic`
- `conversational`
- `fluent`
- `native`

Date format: `YYYY-MM-DD`

Time format: `HH:MM` (24-hour format).

## 7. Important Business Rules

1. Only active and verified caregivers can be recommended.
2. Caregivers must meet the complete requested appointment duration.
3. Caregivers must satisfy all required qualifications.
4. Preferred qualifications influence ranking but are not mandatory.
5. Language proficiency must be at least conversational.
6. Duplicate caregiver IDs must not appear multiple times in the ranked results.
7. The module uses exact service-area matching, not GPS-based distance calculations.
8. Backend verification and availability checks remain essential.

## 8. Backend Integration

The expected integration flow is:

**Frontend → Backend → Caregiver Matching AI Module → Backend → Frontend**

### Input

The module receives:

- A service request.
- A collection of caregiver profiles.

The input must follow the agreed V1 service-request and caregiver-profile contracts.

### Output

The matching result follows the agreed response structure, containing:

- `status`
- `total_caregivers`
- `eligible_count`
- `returned_count`
- `matches`
- `excluded`
- `scoring_weights`
- `matching_method`

Each match contains the caregiver ID, caregiver name, suitability score, score breakdown, language and matching reasons.

The matching method is identified as `rule_based`.

### Backend responsibilities

- Retrieve caregiver profiles from the database.
- Pass valid input data to the AI module.
- Receive and return matching results.
- Recheck caregiver availability before confirming a booking.
- Handle booking confirmation and database updates.

The AI module does not directly access or modify the application database.

## 9. Testing

The module has **31 automated test cases** covering:

- Caregiver ranking.
- Language compatibility.
- Availability validation.
- Caregiver verification.
- Required qualifications.
- Invalid request time ranges.
- Case-insensitive language and location matching.
- Top-N recommendation limits.
- Empty caregiver collections.
- Duplicate caregiver IDs.
- Invalid caregiver profiles.
- Invalid dates and times.
- Invalid numerical values, including NaN and infinity.
- Output structure and scoring weights.

**Latest reported test result: 31/31 passed.**

## 10. Current Limitations

- Uses rule-based matching, not a trained ML model.
- Location matching uses exact service-area comparison.
- Does not calculate geographical distance or travel time.
- Does not independently verify caregiver identity or qualifications.
- Does not predict caregiver reliability or suspicious behaviour.
- Does not confirm bookings or reserve appointment slots.

These responsibilities are handled by other platform components or the backend.

## 11. Version Control

**V1.1 is the current baseline.**

Changes to scoring weights, input/output contracts or eligibility rules must be reviewed before implementation because they may affect backend and frontend integration.

Avoid modifying the module without updating its tests and documentation.