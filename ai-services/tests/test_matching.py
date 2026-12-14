
import pytest

from caregiver_matching.matching import (
    rank_caregivers,
    validate_request,
    validate_caregiver_profile,
    InvalidRequestError,
    WEIGHTS,
)


# ---------------------------------------------------------
# SAMPLE SERVICE REQUEST
# ---------------------------------------------------------

REQUEST = {
    "service_type": "hospital_visit",
    "preferred_language": "te",
    "request_date": "2026-12-15",
    "start_time": "09:00",
    "end_time": "12:00",
    "location": "Amalapuram",
    "required_qualifications": [],
    "preferred_qualifications": [
        "first_aid",
        "elderly_care_training",
    ],
    "min_experience_years": 1,
}


# ---------------------------------------------------------
# SAMPLE CAREGIVER PROFILES
# ---------------------------------------------------------

CAREGIVERS = [
    {
        "caregiver_id": "CG001",
        "name": "Caregiver A",
        "is_active": True,
        "is_verified": True,
        "services": ["hospital_visit", "companionship"],
        "languages": [
            {"code": "te", "name": "Telugu", "proficiency": "native"},
            {"code": "en", "name": "English", "proficiency": "fluent"},
        ],
        "availability": [
            {
                "date": "2026-12-15",
                "start_time": "08:00",
                "end_time": "13:00",
            }
        ],
        "service_areas": ["Amalapuram"],
        "qualifications": [
            "first_aid",
            "elderly_care_training",
        ],
        "experience_years": 5,
    },
    {
        "caregiver_id": "CG002",
        "name": "Caregiver B",
        "is_active": True,
        "is_verified": True,
        "services": ["hospital_visit"],
        "languages": [
            {"code": "hi", "name": "Hindi", "proficiency": "native"},
            {"code": "en", "name": "English", "proficiency": "fluent"},
        ],
        "availability": [
            {
                "date": "2026-12-15",
                "start_time": "08:00",
                "end_time": "13:00",
            }
        ],
        "service_areas": ["Amalapuram"],
        "qualifications": ["first_aid"],
        "experience_years": 4,
    },
    {
        "caregiver_id": "CG003",
        "name": "Caregiver C",
        "is_active": True,
        "is_verified": True,
        "services": ["hospital_visit"],
        "languages": [
            {"code": "te", "name": "Telugu", "proficiency": "conversational"}
        ],
        "availability": [
            {
                "date": "2026-12-15",
                "start_time": "10:00",
                "end_time": "11:00",
            }
        ],
        "service_areas": ["Amalapuram"],
        "qualifications": ["first_aid"],
        "experience_years": 3,
    },
]


# ---------------------------------------------------------
# ORIGINAL TEST CASES
# ---------------------------------------------------------

def test_best_caregiver_is_ranked_first():
    result = rank_caregivers(REQUEST, CAREGIVERS)

    assert result["status"] == "success"
    assert result["matches"][0]["caregiver_id"] == "CG001"
    assert result["matches"][0]["score"] == 100.0


def test_language_mismatch_is_rejected():
    result = rank_caregivers(REQUEST, CAREGIVERS)

    excluded_ids = [
        item["caregiver_id"]
        for item in result["excluded"]
    ]

    assert "CG002" in excluded_ids


def test_incomplete_availability_is_rejected():
    result = rank_caregivers(REQUEST, CAREGIVERS)

    excluded_ids = [
        item["caregiver_id"]
        for item in result["excluded"]
    ]

    assert "CG003" in excluded_ids


def test_unverified_caregiver_is_rejected():
    caregiver = CAREGIVERS[0].copy()
    caregiver["caregiver_id"] = "CG004"
    caregiver["is_verified"] = False

    result = rank_caregivers(REQUEST, [caregiver])

    assert result["eligible_count"] == 0


def test_required_qualification_is_enforced():
    request = REQUEST.copy()
    request["required_qualifications"] = ["nursing"]

    result = rank_caregivers(request, CAREGIVERS)

    assert result["eligible_count"] == 0


def test_invalid_time_range_is_rejected():
    request = REQUEST.copy()
    request["start_time"] = "13:00"
    request["end_time"] = "09:00"

    with pytest.raises(InvalidRequestError):
        validate_request(request)


def test_matching_is_case_insensitive():
    request = REQUEST.copy()
    request["preferred_language"] = "TE"
    request["location"] = "AMALAPURAM"

    result = rank_caregivers(request, [CAREGIVERS[0]])

    assert result["eligible_count"] == 1
    assert (
        result["matches"][0]["caregiver_id"]
        == CAREGIVERS[0]["caregiver_id"]
    )


def test_top_n_limits_recommendations():
    result = rank_caregivers(
        REQUEST,
        [CAREGIVERS[0]],
        top_n=1,
    )

    assert len(result["matches"]) <= 1


def test_empty_caregiver_list():
    result = rank_caregivers(REQUEST, [])

    assert result["eligible_count"] == 0
    assert result["matches"] == []


def test_duplicate_caregiver_ids_are_not_ranked_twice():
    result = rank_caregivers(
        REQUEST,
        [CAREGIVERS[0], CAREGIVERS[0]],
    )

    assert result["eligible_count"] == 1
    assert len(result["matches"]) == 1
    assert len(result["excluded"]) == 1


# ---------------------------------------------------------
# CAREGIVER PROFILE VALIDATION TESTS
# ---------------------------------------------------------

def test_valid_caregiver_profile_has_no_errors():
    errors = validate_caregiver_profile(CAREGIVERS[0])

    assert errors == []


def test_missing_caregiver_id_is_rejected():
    caregiver = CAREGIVERS[0].copy()
    caregiver.pop("caregiver_id")

    errors = validate_caregiver_profile(caregiver)

    assert any("caregiver_id" in error for error in errors)


def test_integer_caregiver_id_is_rejected():
    caregiver = CAREGIVERS[0].copy()
    caregiver["caregiver_id"] = 123

    result = rank_caregivers(REQUEST, [caregiver])

    assert result["eligible_count"] == 0
    assert any(
        "caregiver_id" in reason
        for reason in result["excluded"][0]["reasons"]
    )


def test_empty_caregiver_name_is_rejected():
    caregiver = CAREGIVERS[0].copy()
    caregiver["name"] = "  "

    result = rank_caregivers(REQUEST, [caregiver])

    assert result["eligible_count"] == 0
    assert any(
        "name" in reason.lower()
        for reason in result["excluded"][0]["reasons"]
    )


def test_non_boolean_verification_status_is_rejected():
    caregiver = CAREGIVERS[0].copy()
    caregiver["is_verified"] = "true"

    result = rank_caregivers(REQUEST, [caregiver])

    assert result["eligible_count"] == 0


def test_invalid_services_type_is_rejected():
    caregiver = CAREGIVERS[0].copy()
    caregiver["services"] = "hospital_visit"

    result = rank_caregivers(REQUEST, [caregiver])

    assert result["eligible_count"] == 0
    assert any(
        "services" in reason
        for reason in result["excluded"][0]["reasons"]
    )


def test_invalid_language_proficiency_is_rejected():
    caregiver = CAREGIVERS[0].copy()
    caregiver["languages"] = [
        {
            "code": "te",
            "name": "Telugu",
            "proficiency": "expert",
        }
    ]

    result = rank_caregivers(REQUEST, [caregiver])

    assert result["eligible_count"] == 0
    assert any(
        "proficiency" in reason
        for reason in result["excluded"][0]["reasons"]
    )


def test_missing_language_code_is_rejected():
    caregiver = CAREGIVERS[0].copy()
    caregiver["languages"] = [
        {
            "name": "Telugu",
            "proficiency": "native",
        }
    ]

    result = rank_caregivers(REQUEST, [caregiver])

    assert result["eligible_count"] == 0


def test_invalid_availability_date_is_rejected():
    caregiver = CAREGIVERS[0].copy()
    caregiver["availability"] = [
        {
            "date": "15-12-2026",
            "start_time": "08:00",
            "end_time": "13:00",
        }
    ]

    result = rank_caregivers(REQUEST, [caregiver])

    assert result["eligible_count"] == 0
    assert any(
        "date" in reason
        for reason in result["excluded"][0]["reasons"]
    )


def test_invalid_availability_time_range_is_rejected():
    caregiver = CAREGIVERS[0].copy()
    caregiver["availability"] = [
        {
            "date": "2026-12-15",
            "start_time": "13:00",
            "end_time": "08:00",
        }
    ]

    result = rank_caregivers(REQUEST, [caregiver])

    assert result["eligible_count"] == 0
    assert any(
        "later than" in reason
        for reason in result["excluded"][0]["reasons"]
    )


def test_invalid_qualification_list_is_rejected():
    caregiver = CAREGIVERS[0].copy()
    caregiver["qualifications"] = ["first_aid", ""]

    result = rank_caregivers(REQUEST, [caregiver])

    assert result["eligible_count"] == 0


def test_nan_experience_is_rejected():
    caregiver = CAREGIVERS[0].copy()
    caregiver["experience_years"] = float("nan")

    result = rank_caregivers(REQUEST, [caregiver])

    assert result["eligible_count"] == 0
    assert any(
        "experience_years" in reason
        for reason in result["excluded"][0]["reasons"]
    )


def test_infinite_experience_is_rejected():
    caregiver = CAREGIVERS[0].copy()
    caregiver["experience_years"] = float("inf")

    result = rank_caregivers(REQUEST, [caregiver])

    assert result["eligible_count"] == 0


def test_empty_availability_is_valid_but_caregiver_is_ineligible():
    caregiver = CAREGIVERS[0].copy()
    caregiver["availability"] = []

    errors = validate_caregiver_profile(caregiver)
    result = rank_caregivers(REQUEST, [caregiver])

    assert errors == []
    assert result["eligible_count"] == 0
    assert any(
        "Not available" in reason
        for reason in result["excluded"][0]["reasons"]
    )


# ---------------------------------------------------------
# REQUEST VALIDATION TESTS
# ---------------------------------------------------------

def test_non_padded_time_format_is_rejected():
    request = REQUEST.copy()
    request["start_time"] = "9:00"

    with pytest.raises(InvalidRequestError):
        validate_request(request)


def test_non_standard_date_format_is_rejected():
    request = REQUEST.copy()
    request["request_date"] = "15-12-2026"

    with pytest.raises(InvalidRequestError):
        validate_request(request)


def test_nan_minimum_experience_is_rejected():
    request = REQUEST.copy()
    request["min_experience_years"] = float("nan")

    with pytest.raises(InvalidRequestError):
        validate_request(request)


def test_negative_minimum_experience_is_rejected():
    request = REQUEST.copy()
    request["min_experience_years"] = -1

    with pytest.raises(InvalidRequestError):
        validate_request(request)


# ---------------------------------------------------------
# RESPONSE CONTRACT TESTS
# ---------------------------------------------------------

def test_matching_response_contains_required_fields():
    result = rank_caregivers(REQUEST, CAREGIVERS)

    expected_fields = {
        "status",
        "total_caregivers",
        "eligible_count",
        "returned_count",
        "matches",
        "excluded",
        "scoring_weights",
        "matching_method",
    }

    assert set(result.keys()) == expected_fields


def test_scoring_weights_remain_unchanged():
    assert WEIGHTS == {
        "service_match": 35,
        "availability_match": 25,
        "location_match": 20,
        "qualification_match": 15,
        "experience_match": 5,
    }


def test_non_dictionary_caregiver_is_excluded_without_crashing():
    result = rank_caregivers(REQUEST, [None])

    assert result["eligible_count"] == 0
    assert result["excluded"][0]["caregiver_id"] is None
