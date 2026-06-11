import requests

import pytest


BASE_URL = "http://localhost:8080"

TEST_TOKEN = "abc123"


def test_get_rsvp_data_without_token():
    res = requests.get(f"{BASE_URL}/api/rsvp-data")
    assert res.status_code == 400
    assert "token" in res.json()["error"].lower()
    print("rejected request without token")


def test_get_rsvp_data_with_invalid_token():
    res = requests.get(f"{BASE_URL}/api/rsvp-data?token=123456")
    assert res.status_code == 404
    assert "not found" in res.json()["error"].lower()
    print("rejected invalid token")


def test_get_rsvp_data_with_valid_token():
    res = requests.get(f"{BASE_URL}/api/rsvp-data?token={TEST_TOKEN}")
    assert res.status_code == 200

    data = res.json()
    assert "guest" in data
    assert "members" in data
    assert "existing_rsvp" in data
    print("retrieved guest data successfully")


def test_submit_rsvp_without_token():
    res = requests.post(
        f"{BASE_URL}/api/rsvp",
        json={
            "res": [
                {
                    "guest_id": 1,
                    "guest_member_id": 1,
                    "attending": True,
                    "diet_requirements": "",
                    "allergies": "",
                }
            ]
        },
    )
    assert res.status_code == 400
    print("reject rsvp submission without token")


def test_submit_rsvp_with_valid_token():
    res = requests.post(
        f"{BASE_URL}/api/rsvp?token={TEST_TOKEN}",
        json={
            "responses": [
                {
                    "guest_id": 2,
                    "guest_member_id": 2,
                    "attending": True,
                    "diet_requirements": "test from pytest - diet",
                    "allergies": "test from pytest - allergies",
                }
            ]
        },
    )
    print(f"status: {res.status_code}")
    print(f"response: {res.json()}")
    assert res.status_code == 200
    print("successfully submitted rsvp with token")


def test_submit_speech_message_invalid_chars():
    res = requests.post(
        f"{BASE_URL}/api/speech?token={TEST_TOKEN}",
        json={"wants_to_speak": True, "message": "<script>alert('code')</script>"},
    )
    assert res.status_code == 400
    print("rejected invalid chars in message")


def test_text_field_invalid_chars():
    res = requests.post(
        f"{BASE_URL}/api/rsvp?token={TEST_TOKEN}",
        json={
            "responses": [
                {
                    "guest_id": 2,
                    "guest_member_id": 2,
                    "attending": True,
                    "diet_requirements": "<script>alert('test')</script>",
                    "allergies": "{}[$]<>",
                }
            ]
        },
    )
    assert res.status_code == 400
    print("receted invalid chars in text fields")
