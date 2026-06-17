import React, { useState } from "react";
import {
  format,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  addDays,
  isToday,
} from "date-fns";
import style from "./BookingCalendar.module.css";
import logo from "/Utilities/IMG/Raise_logo_2-removebg-preview.png";

export default function BookingCalendar() {
  const today = new Date();
  const [selectedDate, setSelectedDate] = useState(null);
  const [step, setStep] = useState("calendar"); 
  const [selectedTime, setSelectedTime] = useState(null);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    company: "",
    contractors: "",
    fundingStatus: "",
  });

  
  const timeslots = [
    "10:15 am", "10:45 am", "11:15 am", "11:45 am",
    "12:15 pm", "12:45 pm", "1:15 pm", "1:45 pm",
    "2:15 pm", "4:00 pm", "4:30 pm"
  ];


  const weekStart = startOfWeek(today, { weekStartsOn: 0 });
  const weekEnd = endOfWeek(today, { weekStartsOn: 0 });

  
  const disabledDays = [0, 3, 6];

  
  const monthStart = startOfMonth(today);
  const monthEnd = endOfMonth(today);

  const monthDates = [];
  let day = startOfWeek(monthStart, { weekStartsOn: 0 });
  while (day <= endOfWeek(monthEnd, { weekStartsOn: 0 })) {
    monthDates.push(day);
    day = addDays(day, 1);
  }

  
  const isFormComplete = Object.values(formData).every((v) => v.trim() !== "");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className={style.bookingContainer}>
      
      <div className={style.rightSide}>
        {step === "calendar" && (
          <>
           <div className={style.border}>
            <div className={style.logocontainer}><img src={logo} alt="" className={style.logo} />
            <p>Intro to Raise</p></div>
            <div className={style.calendarHeader}>
              <div className="arrowr disabled">
                ◀
                <div className="tooltip">
                  No available dates in {format(addDays(monthStart, -1), "MMMM")}
                </div>
              </div>
              <h3 className={style.white}>{format(today, "MMMM yyyy")}</h3>
              <div className="arrowr disabled">
                ▶
                <div className="tooltip">
                  No available dates in {format(addDays(monthEnd, 1), "MMMM")}
                </div>
              </div>
            </div>
            <div className={style.daysHeader}>
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
             <div key={day} className={style.dayName}>{day}</div>
             ))}
            </div>
          
            <div className={style.calendarGrid}>
              {monthDates.map((date, idx) => {
                const isDisabled =
                  disabledDays.includes(date.getDay()) ||
                  date < weekStart ||
                  date > weekEnd ||
                  date.getMonth() !== today.getMonth();

                return (
                  <div
                    key={idx}
                    disabled={isDisabled}
                    onClick={() => {
                      setSelectedDate(date);
                      setStep("times");
                    }}
                    className={`day-button ${
                      isDisabled ? "disabled-day" : "active-day"
                    } ${isToday(date) ? "today" : ""}`}
                  >
                    {format(date, "d")}
                  </div>
                );
              })}
            </div></div>
          </>
        )}

        {/* Step 1: Timeslots Popup */}
        {step === "times" && (
          <div className={style.popup}>
            <h3>Meeting Duration</h3>
            <div className={style.durationBox}>30 mins</div>

            <h4>
              What time works best?
              <br />
              <span className={style.subtitle}>
                Showing times for {format(selectedDate, "MMMM d, yyyy")}
              </span>
            </h4>

            <div className={style.timesGrid}>
              {timeslots.map((time) => (
                <button
                  key={time}
                  className={style.timeButton}
                  onClick={() => {
                    setSelectedTime(time);
                    setStep("form");
                  }}
                >
                  {time}
                </button>
              ))}
            </div>

            <button className={style.backButton} onClick={() => setStep("calendar")}>
              Back
            </button>
          </div>
        )}

       
        {step === "form" && (
          <div className={style.popup}>
            <h3>Your Information</h3>
            <p className={style.dateInfo}>
              {format(selectedDate, "MMMM d, yyyy")} at {selectedTime}
              <button className={style.editLink} onClick={() => setStep("times")}>
                Edit
              </button>
            </p>

            <p className={style.location}>📍 Microsoft Teams</p>

            <form>
              <input type="text" name="firstName" placeholder="First name" onChange={handleChange} />
              <input type="text" name="lastName" placeholder="Last name" onChange={handleChange} />
              <input type="email" name="email" placeholder="Your email address" onChange={handleChange} />
              <input type="tel" name="phone" placeholder="Phone number" onChange={handleChange} />
              <input type="text" name="company" placeholder="Company name" onChange={handleChange} />
              <input type="number" name="contractors" placeholder="Number of current contractors" onChange={handleChange} />

              <select name="fundingStatus" onChange={handleChange}>
                <option value="">Funding Status</option>
                <option value="use">I currently use a finance provider</option>
                <option value="dont">I don't use a finance provider</option>
              </select>
            </form>

            <div className={style.formButtons}>
              <button className={style.backButton} onClick={() => setStep("times")}>
                Back
              </button>
              <button
                disabled={!isFormComplete}
                className={`confirm-button ${!isFormComplete ? "disabled" : ""}`}
                onClick={() =>
                  alert(
                    "✅ Your meeting time has been approved!\nMicrosoft Teams link: https://teams.microsoft.com/meeting-link"
                  )
                }
              >
                Confirm
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
