
"""
ElderCare - Intelligent Caregiver Matching Engine

Version: 1.1
Approach: Explainable rule-based recommendation

Responsibilities:
1. Validate service requests.
2. Validate caregiver profile structure and values.
3. Filter caregivers using mandatory eligibility conditions.
4. Calculate weighted suitability scores.
5. Rank eligible caregivers.
6. Return explanations for recommendations and exclusions.

Expected date format: YYYY-MM-DD
Expected time format: HH:MM (24-hour)
"""

from __future__ import annotations

import math
import re
from datetime import date, time
from typing import Any


# ---------------------------------------------------------
# CONFIGURATION
# ---------------------------------------------------------

WEIGHTS = {
    "service_match": 35,
    "availability_match": 25,
    "location_match": 20,
    "qualification_match": 15,
    "experience_match": 5,
}

PROFICIENCY_LEVELS = {
    "basic": 1,
    "conversational": 2,
    "fluent": 3,
    "native": 4,
}

DEFAULT_MIN_LANGUAGE_PROFICIENCY = "conversational"
MAX_EXPERIENCE_SCORE_YEARS = 5

DATE_PATTERN = re.compile(r"^\d{4}-\d{2}-\d{2}$")
TIME_PATTERN = re.compile(r"^\d{2}:\d{2}$")


# ---------------------------------------------------------
# CUSTOM EXCEPTIONS
# ---------------------------------------------------------

class MatchingError(Exception):
    """Base exception for caregiver matching errors."""


class InvalidRequestError(MatchingError):
    """Raised when a service request is invalid."""


# ---------------------------------------------------------
# NORMALIZATION AND VALIDATION HELPERS
# ---------------------------------------------------------

def normalize_text(value: Any) -> str:
    """Normalize text for case-insensitive comparisons."""

    if not isinstance(value, str):
        return ""

    return " ".join(value.strip().casefold().split())


def normalize_string_list(value: Any, field_name: str) -> set[str]:
    """Validate a list of non-empty strings and return normalized values."""

    if not isinstance(value, list):
        raise InvalidRequestError(f"'{field_name}' must be a list.")

    normalized = set()

    for item in value:
        if not isinstance(item, str) or not item.strip():
            raise InvalidRequestError(
                f"Every item in '{field_name}' must be a non-empty string."
            )

        normalized.add(normalize_text(item))

    return normalized


def parse_date(value: Any, field_name: str) -> date:
    """Parse only the agreed YYYY-MM-DD date format."""

    if not isinstance(value, str) or not DATE_PATTERN.fullmatch(value):
        raise ValueError(f"'{field_name}' must use YYYY-MM-DD format.")

    parsed = date.fromisoformat(value)

    if parsed.isoformat() != value:
        raise ValueError(f"'{field_name}' must use YYYY-MM-DD format.")

    return parsed


def parse_time(value: Any, field_name: str) -> time:
    """Parse only the agreed HH:MM 24-hour time format."""

    if not isinstance(value, str) or not TIME_PATTERN.fullmatch(value):
        raise ValueError(f"'{field_name}' must use HH:MM format.")

    parsed = time.fromisoformat(value)

    if parsed.isoformat(timespec="minutes") != value:
        raise ValueError(f"'{field_name}' must use HH:MM format.")

    return parsed



def is_finite_non_negative_number(value: Any) -> bool:
    """Return whether a value is a finite, non-negative number."""

    if (
        isinstance(value, bool)
        or not isinstance(value, (int, float))
        or value < 0
    ):
        return False

    try:
        return math.isfinite(value)
    except OverflowError:
        return False



# ---------------------------------------------------------
# REQUEST VALIDATION
# ---------------------------------------------------------

def validate_request(request: dict[str, Any]) -> dict[str, Any]:
    """
    Validate and normalize the elderly person's service request.

    Required fields:
        service_type
        preferred_language
        request_date
        start_time
        end_time
        location

    Optional fields:
        required_qualifications
        preferred_qualifications
        min_experience_years
    """

    if not isinstance(request, dict):
        raise InvalidRequestError("Request must be a dictionary.")

    required_fields = [
        "service_type",
        "preferred_language",
        "request_date",
        "start_time",
        "end_time",
        "location",
    ]

    for field in required_fields:
        if field not in request:
            raise InvalidRequestError(
                f"Missing required request field: '{field}'."
            )

    service_type = normalize_text(request["service_type"])
    language = normalize_text(request["preferred_language"])
    location = normalize_text(request["location"])

    if not service_type or not language or not location:
        raise InvalidRequestError(
            "Service type, language and location cannot be empty."
        )

    try:
        requested_date = parse_date(request["request_date"], "request_date")
        start = parse_time(request["start_time"], "start_time")
        end = parse_time(request["end_time"], "end_time")
    except (TypeError, ValueError):
        raise InvalidRequestError(
            "Invalid date or time. Use YYYY-MM-DD and HH:MM formats."
        ) from None

    if start >= end:
        raise InvalidRequestError(
            "Requested end time must be later than start time."
        )

    try:
        required_qualifications = normalize_string_list(
            request.get("required_qualifications", []),
            "required_qualifications",
        )
        preferred_qualifications = normalize_string_list(
            request.get("preferred_qualifications", []),
            "preferred_qualifications",
        )
    except InvalidRequestError as exc:
        raise InvalidRequestError(str(exc)) from None

    min_experience = request.get("min_experience_years", 0)

    if not is_finite_non_negative_number(min_experience):
        raise InvalidRequestError(
            "min_experience_years must be a finite, non-negative number."
        )

    return {
        "service_type": service_type,
        "preferred_language": language,
        "request_date": requested_date,
        "start_time": start,
        "end_time": end,
        "location": location,
        "required_qualifications": required_qualifications,
        "preferred_qualifications": preferred_qualifications,
        "min_experience_years": min_experience,
    }


# ---------------------------------------------------------
# CAREGIVER PROFILE VALIDATION
# ---------------------------------------------------------

def validate_caregiver_profile(
    caregiver: dict[str, Any],
) -> list[str]:
    """
    Validate the structure and values of one caregiver profile.

    Returns:
        An empty list if the profile is structurally valid.
        Otherwise, a list containing all detected validation errors.

    Empty services, languages, availability, service_areas and
    qualifications lists are structurally valid. They may still
    make a caregiver ineligible for a particular request.
    """

    if not isinstance(caregiver, dict):
        return ["Invalid caregiver record: expected an object."]

    errors = []

    required_fields = [
        "caregiver_id",
        "name",
        "is_active",
        "is_verified",
        "services",
        "languages",
        "availability",
        "service_areas",
        "qualifications",
        "experience_years",
    ]

    for field in required_fields:
        if field not in caregiver:
            errors.append(f"Missing required caregiver field: '{field}'.")

    caregiver_id = caregiver.get("caregiver_id")
    if (
        not isinstance(caregiver_id, str)
        or not caregiver_id.strip()
    ):
        errors.append("caregiver_id must be a non-empty string.")

    name = caregiver.get("name")
    if not isinstance(name, str) or not name.strip():
        errors.append("Caregiver name must be a non-empty string.")

    for field in ("is_active", "is_verified"):
        if field in caregiver and not isinstance(caregiver[field], bool):
            errors.append(f"'{field}' must be a Boolean value.")

    # Validate list-based profile fields.
    list_fields = (
        "services",
        "service_areas",
        "qualifications",
    )

    for field in list_fields:
        if field not in caregiver:
            continue

        try:
            normalize_string_list(caregiver[field], f"caregiver.{field}")
        except InvalidRequestError as exc:
            errors.append(str(exc))

    # Validate language records.
    if "languages" in caregiver:
        languages = caregiver["languages"]

        if not isinstance(languages, list):
            errors.append("'caregiver.languages' must be a list.")
        else:
            for index, language in enumerate(languages):
                prefix = f"caregiver.languages[{index}]"

                if not isinstance(language, dict):
                    errors.append(f"{prefix} must be an object.")
                    continue

                code = language.get("code")
                name = language.get("name")
                proficiency = normalize_text(language.get("proficiency"))

                if not isinstance(code, str) or not code.strip():
                    errors.append(f"{prefix}.code must be a non-empty string.")

                if not isinstance(name, str) or not name.strip():
                    errors.append(f"{prefix}.name must be a non-empty string.")

                if proficiency not in PROFICIENCY_LEVELS:
                    errors.append(
                        f"{prefix}.proficiency must be one of: "
                        + ", ".join(PROFICIENCY_LEVELS)
                        + "."
                    )

    # Validate availability records.
    if "availability" in caregiver:
        availability = caregiver["availability"]

        if not isinstance(availability, list):
            errors.append("'caregiver.availability' must be a list.")
        else:
            for index, slot in enumerate(availability):
                prefix = f"caregiver.availability[{index}]"

                if not isinstance(slot, dict):
                    errors.append(f"{prefix} must be an object.")
                    continue

                try:
                    slot_date = parse_date(
                        slot.get("date"), f"{prefix}.date"
                    )
                    slot_start = parse_time(
                        slot.get("start_time"), f"{prefix}.start_time"
                    )
                    slot_end = parse_time(
                        slot.get("end_time"), f"{prefix}.end_time"
                    )

                    if slot_start >= slot_end:
                        errors.append(
                            f"{prefix}.end_time must be later than start_time."
                        )

                    # Keep the parsed date referenced to ensure validation
                    # has completed; availability matching parses it again.
                    _ = slot_date

                except (TypeError, ValueError) as exc:
                    errors.append(str(exc))

    # Validate experience.
    if "experience_years" in caregiver:
        experience = caregiver["experience_years"]

        if not is_finite_non_negative_number(experience):
            errors.append(
                "experience_years must be a finite, non-negative number."
            )

    return errors


# ---------------------------------------------------------
# LANGUAGE COMPATIBILITY
# ---------------------------------------------------------

def check_language_compatibility(
    caregiver: dict[str, Any],
    preferred_language: str,
    minimum_proficiency: str = DEFAULT_MIN_LANGUAGE_PROFICIENCY,
) -> tuple[bool, str]:
    """
    Check caregiver language compatibility using standardized codes.

    Example:
        preferred_language = "te"

        languages = [
            {
                "code": "te",
                "name": "Telugu",
                "proficiency": "native"
            }
        ]
    """

    minimum_proficiency = normalize_text(minimum_proficiency)

    if minimum_proficiency not in PROFICIENCY_LEVELS:
        raise InvalidRequestError(
            f"Unsupported minimum language proficiency: {minimum_proficiency}"
        )

    languages = caregiver.get("languages", [])

    if not isinstance(languages, list):
        return False, "Invalid caregiver language information."

    required_level = PROFICIENCY_LEVELS[minimum_proficiency]
    preferred_code = normalize_text(preferred_language)

    for language in languages:
        if not isinstance(language, dict):
            continue

        language_code = normalize_text(language.get("code"))
        proficiency = normalize_text(language.get("proficiency"))

        if language_code != preferred_code:
            continue

        caregiver_level = PROFICIENCY_LEVELS.get(proficiency, 0)

        if caregiver_level >= required_level:
            return True, (
                f"Language match: {language['name']} ({proficiency})."
            )

    return False, (
        f"Caregiver does not meet the minimum "
        f"{minimum_proficiency} proficiency in language "
        f"'{preferred_code}'."
    )


# ---------------------------------------------------------
# AVAILABILITY CHECK
# ---------------------------------------------------------

def check_availability(
    caregiver: dict[str, Any],
    requested_date: date,
    requested_start: time,
    requested_end: time,
) -> tuple[bool, str]:
    """
    Check whether the caregiver is available for the entire
    requested time slot on the requested date.

    Profile validation is performed before this function is
    called by the main matching flow.
    """

    availability = caregiver.get("availability", [])

    if not isinstance(availability, list):
        return False, "Invalid availability information."

    for slot in availability:
        if not isinstance(slot, dict):
            continue

        slot_date = date.fromisoformat(slot["date"])
        slot_start = time.fromisoformat(slot["start_time"])
        slot_end = time.fromisoformat(slot["end_time"])

        if (
            slot_date == requested_date
            and slot_start <= requested_start
            and slot_end >= requested_end
        ):
            return True, "Available for the complete requested time slot."

    return False, "Not available for the complete requested time slot."


# ---------------------------------------------------------
# ELIGIBILITY FILTER
# ---------------------------------------------------------

def check_eligibility(
    caregiver: dict[str, Any],
    request: dict[str, Any],
) -> tuple[bool, list[str]]:
    """
    Apply mandatory caregiver eligibility conditions.

    A caregiver must pass profile validation and every
    request-specific eligibility condition to be ranked.
    """

    profile_errors = validate_caregiver_profile(caregiver)

    if profile_errors:
        return False, profile_errors

    reasons = []

    if caregiver["is_active"] is not True:
        reasons.append("Caregiver is not active.")

    if caregiver["is_verified"] is not True:
        reasons.append("Caregiver is not verified.")

    services = normalize_string_list(
        caregiver["services"],
        "caregiver.services",
    )

    if request["service_type"] not in services:
        reasons.append("Required service is not offered.")

    language_ok, language_reason = check_language_compatibility(
        caregiver,
        request["preferred_language"],
    )

    if not language_ok:
        reasons.append(language_reason)

    available, availability_reason = check_availability(
        caregiver,
        request["request_date"],
        request["start_time"],
        request["end_time"],
    )

    if not available:
        reasons.append(availability_reason)

    service_areas = normalize_string_list(
        caregiver["service_areas"],
        "caregiver.service_areas",
    )

    if request["location"] not in service_areas:
        reasons.append(
            "Requested location is outside the caregiver's service area."
        )

    qualifications = normalize_string_list(
        caregiver["qualifications"],
        "caregiver.qualifications",
    )

    missing_qualifications = (
        request["required_qualifications"] - qualifications
    )

    if missing_qualifications:
        reasons.append(
            "Missing required qualifications: "
            + ", ".join(sorted(missing_qualifications))
        )

    experience = caregiver["experience_years"]

    if experience < request["min_experience_years"]:
        reasons.append("Does not meet minimum experience requirement.")

    return len(reasons) == 0, reasons


# ---------------------------------------------------------
# SUITABILITY SCORING
# ---------------------------------------------------------

def calculate_score(
    caregiver: dict[str, Any],
    request: dict[str, Any],
) -> dict[str, Any]:
    """
    Calculate a transparent suitability score out of 100.

    This score is a rule-based ranking score.
    It is NOT a probability of caregiver quality or safety.
    """

    score_breakdown = {}
    explanations = []

    # 1. Service match: 35 points
    # Guaranteed by mandatory eligibility filtering.
    score_breakdown["service_match"] = WEIGHTS["service_match"]
    explanations.append("Provides the requested service.")

    # 2. Availability: 25 points
    score_breakdown["availability_match"] = (
        WEIGHTS["availability_match"]
    )
    explanations.append("Available for the requested appointment.")

    # 3. Location: 20 points
    # Exact service-area match is required.
    score_breakdown["location_match"] = WEIGHTS["location_match"]
    explanations.append("Serves the requested location.")

    # 4. Preferred qualifications: 15 points
    caregiver_qualifications = normalize_string_list(
        caregiver["qualifications"],
        "caregiver.qualifications",
    )

    preferred = request["preferred_qualifications"]

    if preferred:
        matched = caregiver_qualifications & preferred

        qualification_score = (
            len(matched) / len(preferred)
        ) * WEIGHTS["qualification_match"]

        if matched:
            explanations.append(
                "Preferred qualifications matched: "
                + ", ".join(sorted(matched))
            )
    else:
        qualification_score = WEIGHTS["qualification_match"]
        explanations.append(
            "No additional preferred qualifications specified."
        )

    score_breakdown["qualification_match"] = round(
        qualification_score, 2
    )

    # 5. Experience: 5 points
    experience = caregiver["experience_years"]

    experience_ratio = min(
        experience / MAX_EXPERIENCE_SCORE_YEARS,
        1.0,
    )

    experience_score = (
        experience_ratio * WEIGHTS["experience_match"]
    )

    score_breakdown["experience_match"] = round(
        experience_score, 2
    )

    explanations.append(
        f"{experience} years of caregiving experience."
    )

    total_score = round(sum(score_breakdown.values()), 2)

    return {
        "score": total_score,
        "score_breakdown": score_breakdown,
        "reasons": explanations,
    }


# ---------------------------------------------------------
# MAIN MATCHING ENGINE
# ---------------------------------------------------------

def rank_caregivers(
    request: dict[str, Any],
    caregivers: list[dict[str, Any]],
    top_n: int = 5,
) -> dict[str, Any]:
    """
    Return ranked eligible caregivers and excluded caregivers.

    Args:
        request: Elderly person's care request.
        caregivers: List of caregiver profiles.
        top_n: Maximum number of recommendations.

    Returns:
        A result dictionary containing matches, exclusions,
        scoring weights and matching method.
    """

    normalized_request = validate_request(request)

    if not isinstance(caregivers, list):
        raise InvalidRequestError(
            "Caregivers must be provided as a list."
        )

    if (
        isinstance(top_n, bool)
        or not isinstance(top_n, int)
        or top_n < 1
    ):
        raise InvalidRequestError(
            "top_n must be a positive integer."
        )

    matches = []
    excluded = []
    seen_ids = set()

    for caregiver in caregivers:

        if not isinstance(caregiver, dict):
            excluded.append({
                "caregiver_id": None,
                "reasons": ["Invalid caregiver record: expected an object."],
            })
            continue

        caregiver_id = caregiver.get("caregiver_id")

        # IDs must be non-empty strings and unique.
        if (
            not isinstance(caregiver_id, str)
            or not caregiver_id.strip()
        ):
            excluded.append({
                "caregiver_id": caregiver_id,
                "reasons": [
                    "caregiver_id must be a non-empty string."
                ],
            })
            continue

        normalized_id = caregiver_id.strip()

        if normalized_id in seen_ids:
            excluded.append({
                "caregiver_id": caregiver_id,
                "reasons": ["Duplicate caregiver ID."],
            })
            continue

        seen_ids.add(normalized_id)

        eligible, reasons = check_eligibility(
            caregiver,
            normalized_request,
        )

        if not eligible:
            excluded.append({
                "caregiver_id": caregiver_id,
                "reasons": reasons,
            })
            continue

        scoring = calculate_score(
            caregiver,
            normalized_request,
        )

        matches.append({
            "caregiver_id": caregiver_id,
            "caregiver_name": caregiver["name"].strip(),
            "score": scoring["score"],
            "score_breakdown": scoring["score_breakdown"],
            "language": normalized_request["preferred_language"],
            "reasons": scoring["reasons"],
        })

    # Highest score first; caregiver ID provides deterministic tie-breaking.
    matches.sort(
        key=lambda item: (
            -item["score"],
            item["caregiver_id"].casefold(),
        )
    )

    return {
        "status": "success",
        "total_caregivers": len(caregivers),
        "eligible_count": len(matches),
        "returned_count": min(len(matches), top_n),
        "matches": matches[:top_n],
        "excluded": excluded,
        "scoring_weights": WEIGHTS.copy(),
        "matching_method": "rule_based",
    }
