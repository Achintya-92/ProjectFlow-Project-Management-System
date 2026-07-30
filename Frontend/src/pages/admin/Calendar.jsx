import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import { useEffect, useState } from "react";
import { API_URL } from "../../config/api";

function Calendar() {
const [events, setEvents] = useState([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState("");


useEffect(() => {
  const fetchCalendarEvents = async () => {
    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      const response = await fetch(
       `${API_URL}/calendar`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message);
      }

      setEvents(data.events);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  fetchCalendarEvents();
}, []);


if (loading) {
  return (
    <div className="flex justify-center items-center h-screen">
      Loading Calendar...
    </div>
  );
}

if (error) {
  return (
    <div className="text-center text-red-500 mt-10">
      {error}
    </div>
  );
}

  return (
    <section className="min-h-screen bg-slate-100 py-10">

      <div className="max-w-7xl mx-auto px-6">

        <div className="mb-8">

          <h1 className="text-4xl font-bold">
            Calendar
          </h1>

          <p className="text-slate-500 mt-2">
            View all project deadlines, meetings and tasks.
          </p>

        </div>

        <div className="bg-white rounded-2xl shadow-xl p-6">

          <FullCalendar
            plugins={[
              dayGridPlugin,
              timeGridPlugin,
              interactionPlugin,
            ]}
            initialView="dayGridMonth"
            headerToolbar={{
              left: "prev,next today",
              center: "title",
              right: "dayGridMonth,timeGridWeek,timeGridDay",
            }}
            editable
            selectable
            weekends
            events={events}
            height="80vh"
          />

        </div>

      </div>

    </section>
  );
}

export default Calendar;