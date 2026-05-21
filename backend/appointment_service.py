appointments = []

def check_availability(doctor, time):

    for appointment in appointments:

        if (
            appointment["doctor"] == doctor
            and appointment["time"] == time
        ):
            return False

    return True


def book_appointment(doctor, date, time):

    if not check_availability(doctor, time):

        return {
            "success": False,
            "message": "Slot unavailable"
        }

    appointment = {
        "doctor": doctor,
        "date": date,
        "time": time,
        "status": "booked"
    }

    appointments.append(appointment)

    return {
        "success": True,
        "appointment": appointment
    }


def get_all_appointments():

    return appointments