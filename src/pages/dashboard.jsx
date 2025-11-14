import React from "react";

export default function Dashboard({ shrink }) {
  const data = {
    user: { name: "Grace Stanley", avatar: "https://randomuser.me/api/portraits/women/44.jpg" },
    tasks: 3,
    lessons: [
      { name: "Introduction to programming", score: 95.4 },
      { name: "Algorithms structures", score: 86.3 },
      { name: "Object program.", score: 64.7 },
      { name: "Database prog.", score: 84.2 },
      { name: "Web develop.", score: 41.5 },
      { name: "Mobile applic.", score: 41.5 },
      { name: "Machine learning", score: 74.4 },
    ],
    linkedTeachers: [
      { name: "Mary Johnson", role: "mentor", subject: "Science" },
      { name: "James Brown", role: "teacher", subject: "Foreign Language" },
    ],
    schedule: [
      { time: "09:45 - 10:30", name: "Electronics lesson" },
      { time: "11:00 - 11:45", name: "Electronics lesson" },
      { time: "12:00 - 12:45", name: "Robotics lesson" },
      { time: "13:45 - 14:30", name: "C++ lesson" },
    ],
    upcomingEvents: [
      { title: "Robot Fest", date: "08 Dec 2023", time: "09:00" },
      { title: "Webinar - Minecraft Tools", date: "21 Dec 2023", time: "11:00" },
    ],
  };

  return (
    <div
      style={{
        fontFamily: "Inter, sans-serif",
        background: "#f4f7fc",
        minHeight: "100vh",
        display: "flex",
        transition: "all 0.3s ease",
      }}
    >
      {/* Main container shifts based on sidebar width */}
      <main
        style={{
          flex: 1,
          paddingTop: "90px", // space for navbar
          paddingLeft: shrink ? "100px" : "260px", // adjusts with sidebar
          paddingRight: "40px",
          paddingBottom: "40px",
          transition: "padding-left 0.3s ease",
        }}
      >
        {/* Header */}
        <header
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 24,
          }}
        >
          <h1 style={{ fontWeight: 700, fontSize: 28, margin: 0 }}>
            Dashboard for Student
          </h1>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <span style={{ fontWeight: 600 }}>{data.user.name}</span>
            <img
              src={data.user.avatar}
              alt="avatar"
              style={{ width: 40, height: 40, borderRadius: "50%" }}
            />
          </div>
        </header>

        {/* Main Content */}
        <section
          style={{
            display: "flex",
            gap: 24,
            flexWrap: "wrap",
          }}
        >
          {/* Left Section */}
          <div
            style={{
              flex: "1.5",
              display: "flex",
              flexDirection: "column",
              gap: 24,
              minWidth: 340,
            }}
          >
            {/* Greeting */}
            <div
              style={{
                background: "#fff",
                borderRadius: 18,
                padding: 22,
                boxShadow: "0 1px 2px #e8eefd",
              }}
            >
              <h2 style={{ fontWeight: 600, margin: 0 }}>
                Hello {data.user.name.split(" ")[0]}!
              </h2>
              <p style={{ fontSize: 17, margin: "10px 0 0" }}>
                You have <b>{data.tasks} new tasks.</b> Let’s start!
              </p>
              <a
                href="#!"
                style={{
                  color: "#3D57D1",
                  textDecoration: "underline",
                  fontWeight: 500,
                }}
              >
                Review it
              </a>
            </div>

            {/* Performance */}
            <div
              style={{
                background: "#fff",
                borderRadius: 18,
                padding: 22,
                boxShadow: "0 1px 2px #e8eefd",
              }}
            >
              <h3 style={{ fontWeight: 600, margin: "0 0 20px" }}>
                Performance
              </h3>
              <div
                style={{
                  display: "flex",
                  gap: 10,
                  flexWrap: "wrap",
                }}
              >
                {data.lessons.map((lesson) => (
                  <div
                    key={lesson.name}
                    style={{
                      background: "#e6edfb",
                      padding: 10,
                      borderRadius: 12,
                      minWidth: 95,
                      textAlign: "center",
                    }}
                  >
                    <div style={{ fontWeight: 700, fontSize: 22 }}>
                      {lesson.score}
                    </div>
                    <div style={{ fontSize: 12, marginTop: 4 }}>
                      {lesson.name}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Linked Teachers */}
            <div
              style={{
                background: "#fff",
                borderRadius: 18,
                padding: 22,
                boxShadow: "0 1px 2px #e8eefd",
              }}
            >
              <h3 style={{ fontWeight: 600, margin: "0 0 16px" }}>
                Linked Teachers
              </h3>
              <ul style={{ padding: 0, margin: 0, listStyle: "none" }}>
                {data.linkedTeachers.map((t) => (
                  <li key={t.name} style={{ marginBottom: 12 }}>
                    <b>{t.name}</b>
                    <span style={{ color: "#888" }}>
                      {" "}
                      ({t.role}, {t.subject})
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Section */}
          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              gap: 24,
              minWidth: 300,
            }}
          >
            {/* Calendar */}
            <div
              style={{
                background: "#fff",
                borderRadius: 18,
                padding: 22,
                boxShadow: "0 1px 2px #e8eefd",
              }}
            >
              <h3 style={{ fontWeight: 600, margin: "0 0 18px" }}>Calendar</h3>
              <ul style={{ padding: 0, listStyle: "none", margin: 0 }}>
                {data.schedule.map((event, idx) => (
                  <li
                    key={idx}
                    style={{
                      padding: "12px 0",
                      borderBottom:
                        idx !== data.schedule.length - 1
                          ? "1px solid #eee"
                          : "none",
                    }}
                  >
                    <span
                      style={{
                        background: "#3D57D1",
                        color: "#fff",
                        borderRadius: 9,
                        fontSize: 13,
                        padding: "2px 12px",
                        marginRight: 10,
                      }}
                    >
                      {event.name}
                    </span>
                    <span style={{ color: "#888" }}>{event.time}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Upcoming Events */}
            <div
              style={{
                background: "#fff",
                borderRadius: 18,
                padding: 22,
                boxShadow: "0 1px 2px #e8eefd",
              }}
            >
              <h3 style={{ fontWeight: 600, margin: "0 0 16px" }}>
                Upcoming Events
              </h3>
              <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                {data.upcomingEvents.map((ev, idx) => (
                  <li key={idx} style={{ marginBottom: 18 }}>
                    <span style={{ fontWeight: 500 }}>{ev.title}</span>
                    <div style={{ color: "#888", fontSize: 13 }}>
                      {ev.date} {ev.time}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
