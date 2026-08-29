import { useEffect, useState } from "react";
import { QRCodeSVG } from "qrcode.react";

const MANAGER_USERNAME = "manager";
const MANAGER_PASSWORD = "NMIT@123";

const BLOCKS = [
  "A",
  "B",
  "C",
  "D",
  "E",
  "F",
  "G",
  "H",
];

function App() {
  const [role, setRole] = useState(null);

  const [student, setStudent] = useState(null);

  const [managerLoggedIn, setManagerLoggedIn] =
    useState(false);

  const [studentPage, setStudentPage] =
    useState("dashboard");

  const [managerPage, setManagerPage] =
    useState("dashboard");

  const [requests, setRequests] = useState(() => {
    const saved = localStorage.getItem(
      "nmit_leave_requests"
    );

    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem(
      "nmit_leave_requests",
      JSON.stringify(requests)
    );
  }, [requests]);

  const logout = () => {
    setRole(null);
    setStudent(null);
    setManagerLoggedIn(false);
    setStudentPage("dashboard");
    setManagerPage("dashboard");
  };

  if (!role) {
    return (
      <RoleSelection
        setRole={setRole}
      />
    );
  }

  if (
    role === "student" &&
    !student
  ) {
    return (
      <StudentLogin
        onLogin={(studentData) => {
          setStudent(studentData);
        }}
        onBack={logout}
      />
    );
  }

  if (
    role === "manager" &&
    !managerLoggedIn
  ) {
    return (
      <ManagerLogin
        onLogin={() =>
          setManagerLoggedIn(true)
        }
        onBack={logout}
      />
    );
  }

  if (role === "student") {
    return (
      <StudentPortal
        student={student}
        requests={requests}
        setRequests={setRequests}
        page={studentPage}
        setPage={setStudentPage}
        logout={logout}
      />
    );
  }

  return (
    <ManagerPortal
      requests={requests}
      setRequests={setRequests}
      page={managerPage}
      setPage={setManagerPage}
      logout={logout}
    />
  );
}

/* =========================================
   ROLE SELECTION
========================================= */

function RoleSelection({ setRole }) {
  return (
    <div className="loginPage">
      <div className="roleContainer">

        <div className="brandLogo">
          N
        </div>

        <h1>NMIT Hostel Portal</h1>

        <p>
          Leave & Outpass Management System
        </p>

        <div className="roleGrid">

          <button
            className="roleCard"
            onClick={() =>
              setRole("student")
            }
          >
            <div className="roleIcon">
              🎓
            </div>

            <h2>
              Student Access
            </h2>

            <p>
              Apply for leave or outpass
              and generate QR passes.
            </p>
          </button>

          <button
            className="roleCard"
            onClick={() =>
              setRole("manager")
            }
          >
            <div className="roleIcon">
              🛡️
            </div>

            <h2>
              Hostel Manager
            </h2>

            <p>
              Review and approve
              student leave requests.
            </p>
          </button>

        </div>
      </div>
    </div>
  );
}

/* =========================================
   STUDENT LOGIN
========================================= */

function StudentLogin({
  onLogin,
  onBack,
}) {
  const [form, setForm] =
    useState({
      name: "",
      usn: "",
      block: "A",
      room: "101",
    });

  const submit = () => {
    if (
      !form.name ||
      !form.usn
    ) {
      alert(
        "Please enter Student Name and USN."
      );

      return;
    }

    onLogin(form);
  };

  return (
    <div className="loginPage">

      <div className="loginBox">

        <button
          className="backButton"
          onClick={onBack}
        >
          ← Back
        </button>

        <div className="brandLogo">
          N
        </div>

        <h1>
          Student Access
        </h1>

        <p>
          Enter your hostel details
        </p>

        <div className="form">

          <Input
            label="Student Name"
            value={form.name}
            onChange={(value) =>
              setForm({
                ...form,
                name: value,
              })
            }
          />

          <Input
            label="USN"
            value={form.usn}
            onChange={(value) =>
              setForm({
                ...form,
                usn: value,
              })
            }
          />

          <Select
            label="Hostel Block"
            value={form.block}
            options={BLOCKS}
            onChange={(value) =>
              setForm({
                ...form,
                block: value,
              })
            }
          />

          <Input
            label="Room Number"
            value={form.room}
            onChange={(value) =>
              setForm({
                ...form,
                room: value,
              })
            }
          />

          <button
            className="primaryButton"
            onClick={submit}
          >
            Continue
          </button>

        </div>
      </div>
    </div>
  );
}

/* =========================================
   MANAGER LOGIN
========================================= */

function ManagerLogin({
  onLogin,
  onBack,
}) {
  const [username, setUsername] =
    useState("");

  const [password, setPassword] =
    useState("");

  const submit = () => {
    if (
      username ===
        MANAGER_USERNAME &&
      password ===
        MANAGER_PASSWORD
    ) {
      onLogin();
    } else {
      alert(
        "Invalid username or password."
      );
    }
  };

  return (
    <div className="loginPage">

      <div className="loginBox">

        <button
          className="backButton"
          onClick={onBack}
        >
          ← Back
        </button>

        <div className="brandLogo">
          N
        </div>

        <h1>
          Hostel Manager Login
        </h1>

        <p>
          Secure management portal
        </p>

        <div className="form">

          <Input
            label="Username"
            value={username}
            onChange={setUsername}
          />

          <label>
            Password

            <input
              type="password"
              value={password}
              onChange={(event) =>
                setPassword(
                  event.target.value
                )
              }
            />
          </label>

          <button
            className="primaryButton"
            onClick={submit}
          >
            Login
          </button>

          <div className="credentials">
            <b>
              Default Manager Login
            </b>

            <p>
              Username:
              <code>
                manager
              </code>
            </p>

            <p>
              Password:
              <code>
                NMIT@123
              </code>
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}

/* =========================================
   STUDENT PORTAL
========================================= */

function StudentPortal({
  student,
  requests,
  setRequests,
  page,
  setPage,
  logout,
}) {
  const myRequests =
    requests.filter(
      (request) =>
        request.usn.toLowerCase() ===
        student.usn.toLowerCase()
    );

  const navigation = [
    {
      id: "dashboard",
      name: "Dashboard",
      icon: "▦",
    },
    {
      id: "apply",
      name: "Apply Leave",
      icon: "📝",
    },
    {
      id: "requests",
      name: "My Requests",
      icon: "📄",
    },
    {
      id: "qr",
      name: "My QR Pass",
      icon: "📱",
    },
  ];

  return (
    <div className="portal">

      <Sidebar
        title="NMIT HOSTEL"
        subtitle="Student Portal"
        navigation={navigation}
        page={page}
        setPage={setPage}
        logout={logout}
        userName={student.name}
      />

      <main className="mainContent">

        {page === "dashboard" && (
          <StudentDashboard
            student={student}
            requests={myRequests}
            setPage={setPage}
          />
        )}

        {page === "apply" && (
          <ApplyLeave
            student={student}
            setRequests={setRequests}
            requests={requests}
            setPage={setPage}
          />
        )}

        {page === "requests" && (
          <StudentRequests
            requests={myRequests}
          />
        )}

        {page === "qr" && (
          <StudentQR
            requests={myRequests}
          />
        )}

      </main>
    </div>
  );
}

/* =========================================
   STUDENT DASHBOARD
========================================= */

function StudentDashboard({
  student,
  requests,
  setPage,
}) {
  const pending =
    requests.filter(
      (request) =>
        request.status ===
        "Pending"
    ).length;

  const approved =
    requests.filter(
      (request) =>
        request.status ===
        "Approved"
    ).length;

  return (
    <div className="content">

      <Header
        title={`Welcome, ${student.name}`}
        text={`USN: ${student.usn} · Block ${student.block} · Room ${student.room}`}
      />

      <div className="stats">

        <StatCard
          icon="📄"
          label="Total Requests"
          value={requests.length}
        />

        <StatCard
          icon="⏳"
          label="Pending"
          value={pending}
        />

        <StatCard
          icon="✅"
          label="Approved"
          value={approved}
        />

        <StatCard
          icon="📱"
          label="QR Passes"
          value={approved}
        />

      </div>

      <div className="grid2">

        <section className="panel">

          <h2>
            Quick Actions
          </h2>

          <button
            className="actionButton"
            onClick={() =>
              setPage("apply")
            }
          >
            📝 Apply for Leave / Outpass
          </button>

          <button
            className="actionButton"
            onClick={() =>
              setPage("qr")
            }
          >
            📱 View QR Outpass
          </button>

        </section>

        <section className="panel">

          <h2>
            Application Rules
          </h2>

          <div className="rule">
            <b>
              🕔 Application Time
            </b>

            <p>
              Leave and Outpass requests
              can only be submitted
              between 5:00 AM and
              8:00 PM.
            </p>
          </div>

          <div className="rule">
            <b>
              🛡️ Manager Approval
            </b>

            <p>
              QR Pass is generated
              only after the Hostel
              Manager approves the
              request.
            </p>
          </div>

          <div className="rule">
            <b>
              📱 Gate Verification
            </b>

            <p>
              Show the generated QR
              code at the hostel gate
              while leaving and
              returning.
            </p>
          </div>

        </section>

      </div>
    </div>
  );
}

/* =========================================
   APPLY LEAVE
========================================= */

function ApplyLeave({
  student,
  setRequests,
  requests,
  setPage,
}) {
  const [form, setForm] =
    useState({
      type: "Outpass",
      reason: "",
      destination: "",
      leaveDate: "",
      exitTime: "",
      returnDate: "",
      returnTime: "",
    });

  const submit = (event) => {
    event.preventDefault();

    const now = new Date();

    const currentHour =
      now.getHours();

    if (
      currentHour < 5 ||
      currentHour >= 20
    ) {
      alert(
        "Leave or Outpass can only be applied between 5:00 AM and 8:00 PM."
      );

      return;
    }

    if (
      !form.reason ||
      !form.destination ||
      !form.leaveDate ||
      !form.exitTime ||
      !form.returnDate ||
      !form.returnTime
    ) {
      alert(
        "Please fill all required fields."
      );

      return;
    }

    const request = {
      id:
        "NMIT-" +
        Date.now(),

      name:
        student.name,

      usn:
        student.usn,

      block:
        student.block,

      room:
        student.room,

      ...form,

      status:
        "Pending",

      appliedAt:
        new Date().toLocaleString(),

      gateStatus:
        "Not Used",
    };

    setRequests([
      request,
      ...requests,
    ]);

    alert(
      "Request submitted successfully. Please wait for Hostel Manager approval."
    );

    setPage("requests");
  };

  return (
    <div className="content">

      <Header
        title="Apply Leave / Outpass"
        text="Submit your request for Hostel Manager approval."
      />

      <form
        className="panel form"
        onSubmit={submit}
      >

        <Select
          label="Request Type"
          value={form.type}
          options={[
            "Outpass",
            "Leave",
          ]}
          onChange={(value) =>
            setForm({
              ...form,
              type: value,
            })
          }
        />

        <Input
          label="Destination"
          value={form.destination}
          onChange={(value) =>
            setForm({
              ...form,
              destination: value,
            })
          }
        />

        <label>
          Reason

          <textarea
            value={form.reason}
            onChange={(event) =>
              setForm({
                ...form,
                reason:
                  event.target.value,
              })
            }
          />
        </label>

        <div className="formGrid">

          <label>
            Leaving Date

            <input
              type="date"
              value={form.leaveDate}
              onChange={(event) =>
                setForm({
                  ...form,
                  leaveDate:
                    event.target.value,
                })
              }
            />
          </label>

          <label>
            Leaving Time

            <input
              type="time"
              value={form.exitTime}
              onChange={(event) =>
                setForm({
                  ...form,
                  exitTime:
                    event.target.value,
                })
              }
            />
          </label>

          <label>
            Return Date

            <input
              type="date"
              value={form.returnDate}
              onChange={(event) =>
                setForm({
                  ...form,
                  returnDate:
                    event.target.value,
                })
              }
            />
          </label>

          <label>
            Return Time

            <input
              type="time"
              value={form.returnTime}
              onChange={(event) =>
                setForm({
                  ...form,
                  returnTime:
                    event.target.value,
                })
              }
            />
          </label>

        </div>

        <div className="timeNotice">
          🕔 Applications are allowed
          only from 5:00 AM to 8:00 PM.
        </div>

        <button
          className="primaryButton"
        >
          Submit Request
        </button>

      </form>
    </div>
  );
}

/* =========================================
   STUDENT REQUESTS
========================================= */

function StudentRequests({
  requests,
}) {
  return (
    <div className="content">

      <Header
        title="My Requests"
        text="Track the status of your Leave and Outpass requests."
      />

      <section className="panel tableWrap">

        <table>

          <thead>
            <tr>
              <th>Type</th>
              <th>Destination</th>
              <th>Leave Date</th>
              <th>Return Date</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>

            {requests.length === 0 ? (
              <tr>
                <td
                  colSpan="5"
                  className="empty"
                >
                  No requests found.
                </td>
              </tr>
            ) : (
              requests.map(
                (request) => (
                  <tr key={request.id}>

                    <td>
                      {request.type}
                    </td>

                    <td>
                      {request.destination}
                    </td>

                    <td>
                      {request.leaveDate}
                    </td>

                    <td>
                      {request.returnDate}
                    </td>

                    <td>
                      <Status
                        value={
                          request.status
                        }
                      />
                    </td>

                  </tr>
                )
              )
            )}

          </tbody>

        </table>

      </section>
    </div>
  );
}

/* =========================================
   STUDENT QR
========================================= */

function StudentQR({
  requests,
}) {
  const approved =
    requests.filter(
      (request) =>
        request.status ===
        "Approved"
    );

  return (
    <div className="content">

      <Header
        title="My QR Outpass"
        text="Show this QR pass at the hostel gate."
      />

      {approved.length === 0 ? (
        <div className="panel emptyQR">

          <div className="emptyIcon">
            📱
          </div>

          <h2>
            No Approved QR Pass
          </h2>

          <p>
            Your QR pass will appear
            here after the Hostel
            Manager approves your
            Leave or Outpass request.
          </p>

        </div>
      ) : (
        <div className="qrGrid">

          {approved.map(
            (request) => {
              const qrData =
                JSON.stringify({
                  id:
                    request.id,
                  student:
                    request.name,
                  usn:
                    request.usn,
                  block:
                    request.block,
                  room:
                    request.room,
                  type:
                    request.type,
                  destination:
                    request.destination,
                  leaveDate:
                    request.leaveDate,
                  exitTime:
                    request.exitTime,
                  returnDate:
                    request.returnDate,
                  returnTime:
                    request.returnTime,
                  status:
                    request.status,
                });

              return (
                <div
                  className="qrCard"
                  key={request.id}
                >

                  <div className="qrHeader">
                    NMIT HOSTEL
                  </div>

                  <h2>
                    Approved Outpass
                  </h2>

                  <QRCodeSVG
                    value={qrData}
                    size={220}
                    level="H"
                  />

                  <div className="qrDetails">

                    <p>
                      <b>Name:</b>{" "}
                      {request.name}
                    </p>

                    <p>
                      <b>USN:</b>{" "}
                      {request.usn}
                    </p>

                    <p>
                      <b>Block:</b>{" "}
                      {request.block}
                    </p>

                    <p>
                      <b>Room:</b>{" "}
                      {request.room}
                    </p>

                    <p>
                      <b>Destination:</b>{" "}
                      {request.destination}
                    </p>

                    <p>
                      <b>Leaving:</b>{" "}
                      {request.leaveDate}{" "}
                      {request.exitTime}
                    </p>

                    <p>
                      <b>Returning:</b>{" "}
                      {request.returnDate}{" "}
                      {request.returnTime}
                    </p>

                  </div>

                  <div className="approvedLabel">
                    ✓ APPROVED BY HOSTEL MANAGER
                  </div>

                </div>
              );
            }
          )}

        </div>
      )}
    </div>
  );
}

/* =========================================
   MANAGER PORTAL
========================================= */

function ManagerPortal({
  requests,
  setRequests,
  page,
  setPage,
  logout,
}) {
  const navigation = [
    {
      id: "dashboard",
      name: "Dashboard",
      icon: "▦",
    },
    {
      id: "pending",
      name: "Pending Requests",
      icon: "⏳",
    },
    {
      id: "all",
      name: "All Requests",
      icon: "📄",
    },
  ];

  return (
    <div className="portal">

      <Sidebar
        title="NMIT HOSTEL"
        subtitle="Manager Portal"
        navigation={navigation}
        page={page}
        setPage={setPage}
        logout={logout}
        userName="Hostel Manager"
      />

      <main className="mainContent">

        {page === "dashboard" && (
          <ManagerDashboard
            requests={requests}
          />
        )}

        {page === "pending" && (
          <ManagerRequests
            requests={requests}
            setRequests={setRequests}
            onlyPending={true}
          />
        )}

        {page === "all" && (
          <ManagerRequests
            requests={requests}
            setRequests={setRequests}
            onlyPending={false}
          />
        )}

      </main>
    </div>
  );
}

/* =========================================
   MANAGER DASHBOARD
========================================= */

function ManagerDashboard({
  requests,
}) {
  const pending =
    requests.filter(
      (request) =>
        request.status ===
        "Pending"
    ).length;

  const approved =
    requests.filter(
      (request) =>
        request.status ===
        "Approved"
    ).length;

  const rejected =
    requests.filter(
      (request) =>
        request.status ===
        "Rejected"
    ).length;

  return (
    <div className="content">

      <Header
        title="Hostel Manager Dashboard"
        text="Review and manage student Leave and Outpass requests."
      />

      <div className="stats">

        <StatCard
          icon="📄"
          label="Total Requests"
          value={requests.length}
        />

        <StatCard
          icon="⏳"
          label="Pending Approval"
          value={pending}
        />

        <StatCard
          icon="✅"
          label="Approved"
          value={approved}
        />

        <StatCard
          icon="❌"
          label="Rejected"
          value={rejected}
        />

      </div>

      <section className="panel">

        <h2>
          Recent Requests
        </h2>

        {requests
          .slice(0, 5)
          .map((request) => (
            <div
              className="requestPreview"
              key={request.id}
            >

              <div>
                <b>
                  {request.name}
                </b>

                <p>
                  {request.usn} ·{" "}
                  {request.type} ·{" "}
                  {request.destination}
                </p>
              </div>

              <Status
                value={
                  request.status
                }
              />

            </div>
          ))}

        {requests.length === 0 && (
          <p className="empty">
            No leave requests yet.
          </p>
        )}

      </section>
    </div>
  );
}

/* =========================================
   MANAGER REQUESTS
========================================= */

function ManagerRequests({
  requests,
  setRequests,
  onlyPending,
}) {
  const filteredRequests =
    onlyPending
      ? requests.filter(
          (request) =>
            request.status ===
            "Pending"
        )
      : requests;

  const updateStatus = (
    id,
    status
  ) => {
    setRequests(
      requests.map(
        (request) =>
          request.id === id
            ? {
                ...request,
                status,
                approvedAt:
                  new Date().toLocaleString(),
              }
            : request
      )
    );
  };

  return (
    <div className="content">

      <Header
        title={
          onlyPending
            ? "Pending Requests"
            : "All Leave Requests"
        }
        text="Review student leave and outpass applications."
      />

      <div className="requestList">

        {filteredRequests.length === 0 ? (
          <div className="panel empty">
            No requests found.
          </div>
        ) : (
          filteredRequests.map(
            (request) => (
              <div
                className="requestCard"
                key={request.id}
              >

                <div className="requestTop">

                  <div>
                    <h2>
                      {request.name}
                    </h2>

                    <p>
                      {request.usn}
                    </p>
                  </div>

                  <Status
                    value={
                      request.status
                    }
                  />

                </div>

                <div className="requestInfo">

                  <div>
                    <span>
                      Type
                    </span>

                    <b>
                      {request.type}
                    </b>
                  </div>

                  <div>
                    <span>
                      Block / Room
                    </span>

                    <b>
                      {request.block} /{" "}
                      {request.room}
                    </b>
                  </div>

                  <div>
                    <span>
                      Destination
                    </span>

                    <b>
                      {request.destination}
                    </b>
                  </div>

                  <div>
                    <span>
                      Leaving
                    </span>

                    <b>
                      {request.leaveDate}{" "}
                      {request.exitTime}
                    </b>
                  </div>

                  <div>
                    <span>
                      Returning
                    </span>

                    <b>
                      {request.returnDate}{" "}
                      {request.returnTime}
                    </b>
                  </div>

                </div>

                <div className="reasonBox">

                  <b>
                    Reason
                  </b>

                  <p>
                    {request.reason}
                  </p>

                </div>

                {request.status ===
                  "Pending" && (
                  <div className="managerActions">

                    <button
                      className="approveButton"
                      onClick={() =>
                        updateStatus(
                          request.id,
                          "Approved"
                        )
                      }
                    >
                      ✓ Approve
                    </button>

                    <button
                      className="rejectButton"
                      onClick={() =>
                        updateStatus(
                          request.id,
                          "Rejected"
                        )
                      }
                    >
                      ✕ Reject
                    </button>

                  </div>
                )}

              </div>
            )
          )
        )}

      </div>
    </div>
  );
}

/* =========================================
   SIDEBAR
========================================= */

function Sidebar({
  title,
  subtitle,
  navigation,
  page,
  setPage,
  logout,
  userName,
}) {
  return (
    <aside className="sidebar">

      <div className="sidebarBrand">

        <div className="sidebarLogo">
          N
        </div>

        <div>
          <b>{title}</b>

          <span>
            {subtitle}
          </span>
        </div>

      </div>

      <nav>

        {navigation.map(
          (item) => (
            <button
              key={item.id}
              className={
                page === item.id
                  ? "selected"
                  : ""
              }
              onClick={() =>
                setPage(item.id)
              }
            >
              <span>
                {item.icon}
              </span>

              {item.name}
            </button>
          )
        )}

      </nav>

      <div className="sidebarBottom">

        <div className="userInfo">
          <div className="avatar">
            {userName.charAt(0)}
          </div>

          <b>
            {userName}
          </b>
        </div>

        <button
          className="logoutButton"
          onClick={logout}
        >
          Logout
        </button>

      </div>

    </aside>
  );
}

/* =========================================
   REUSABLE COMPONENTS
========================================= */

function Header({
  title,
  text,
}) {
  return (
    <div className="pageHeader">
      <h1>{title}</h1>

      <p>{text}</p>
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
}) {
  return (
    <div className="statCard">

      <div className="statIcon">
        {icon}
      </div>

      <p>{label}</p>

      <h2>{value}</h2>

    </div>
  );
}

function Status({
  value,
}) {
  return (
    <span
      className={`status ${value
        .toLowerCase()
        .replace(" ", "-")}`}
    >
      {value}
    </span>
  );
}

function Input({
  label,
  value,
  onChange,
}) {
  return (
    <label>
      {label}

      <input
        value={value}
        onChange={(event) =>
          onChange(
            event.target.value
          )
        }
      />
    </label>
  );
}

function Select({
  label,
  value,
  options,
  onChange,
}) {
  return (
    <label>
      {label}

      <select
        value={value}
        onChange={(event) =>
          onChange(
            event.target.value
          )
        }
      >
        {options.map(
          (option) => (
            <option
              key={option}
              value={option}
            >
              {option}
            </option>
          )
        )}
      </select>
    </label>
  );
}

export default App;