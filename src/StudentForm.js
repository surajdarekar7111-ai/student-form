import { useState } from "react";

function StudentForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    gender: "",
    course: "",
    address: ""
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });

    // clear error while typing
    setErrors({
      ...errors,
      [name]: ""
    });

    setSuccess("");
  };
  const handleSubmit = async (e) => {
    e.preventDefault();

    let newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.includes("@")) {
      newErrors.email = "Enter a valid email";
    }

    if (formData.phone.length !== 10) {
      newErrors.phone = "Phone must be 10 digits";
    }

    if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    if (!formData.gender) {
      newErrors.gender = "Select gender";
    }

    if (!formData.course) {
      newErrors.course = "Select course";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    try {
      const response = await fetch(
        "http://localhost:8080/api/student/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const message = await response.text();

      setSuccess(message);

      setFormData({
        name: "",
        email: "",
        phone: "",
        password: "",
        confirmPassword: "",
        gender: "",
        course: "",
        address: ""
      });
    } catch (error) {
      console.error(error);
      alert("Unable to connect to backend.");
    }
  };

  const styles = {
    container: {
      width: "420px",
      margin: "40px auto",
      padding: "25px",
      boxShadow: "0 0 15px rgba(0,0,0,0.2)",
      borderRadius: "10px",
      fontFamily: "Arial",
      backgroundColor: "#fff"
    },
    form: {
      display: "flex",
      flexDirection: "column",
      gap: "10px"
    },
    input: {
      padding: "10px",
      borderRadius: "5px",
      border: "1px solid #ccc",
      outline: "none"
    },
    button: {
      padding: "10px",
      backgroundColor: "green",
      color: "white",
      border: "none",
      borderRadius: "5px",
      cursor: "pointer",
      fontWeight: "bold"
    },
    error: {
      color: "red",
      fontSize: "12px",
      marginTop: "-5px"
    },
    success: {
      color: "green",
      fontSize: "14px",
      fontWeight: "bold"
    }
  };

  return (
    <div style={styles.container}>
      <h2>Student Registration Form</h2>

      {success && <p style={styles.success}>{success}</p>}

      <form onSubmit={handleSubmit} style={styles.form}>

        <input
          name="name"
          placeholder="Name"
          onChange={handleChange}
          value={formData.name}
          style={styles.input}
        />
        <p style={styles.error}>{errors.name}</p>

        <input
          name="email"
          placeholder="Email"
          onChange={handleChange}
          value={formData.email}
          style={styles.input}
        />
        <p style={styles.error}>{errors.email}</p>

        <input
          name="phone"
          placeholder="Phone"
          onChange={handleChange}
          value={formData.phone}
          style={styles.input}
        />
        <p style={styles.error}>{errors.phone}</p>

        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
          value={formData.password}
          style={styles.input}
        />
        <p style={styles.error}>{errors.password}</p>

        <input
          type="password"
          name="confirmPassword"
          placeholder="Confirm Password"
          onChange={handleChange}
          value={formData.confirmPassword}
          style={styles.input}
        />
        <p style={styles.error}>{errors.confirmPassword}</p>

        {/* Gender */}
        <div>
          <label>
            <input
              type="radio"
              name="gender"
              value="male"
              onChange={handleChange}
              checked={formData.gender === "male"}
            />
            Male
          </label>

          <label style={{ marginLeft: "10px" }}>
            <input
              type="radio"
              name="gender"
              value="female"
              onChange={handleChange}
              checked={formData.gender === "female"}
            />
            Female
          </label>
        </div>
        <p style={styles.error}>{errors.gender}</p>

        {/* Course */}
        <select
          name="course"
          onChange={handleChange}
          value={formData.course}
          style={styles.input}
        >
          <option value="">Select Course</option>
          <option value="React">React</option>
          <option value="Java">Java</option>
          <option value="Spring Boot">Spring Boot</option>
        </select>
        <p style={styles.error}>{errors.course}</p>

        <textarea
          name="address"
          placeholder="Address"
          onChange={handleChange}
          value={formData.address}
          style={styles.input}
        />

        <button
          type="submit"
          style={styles.button}
          onMouseEnter={(e) => {
            e.target.style.backgroundColor = "blue";
          }}
          onMouseLeave={(e) => {
            e.target.style.backgroundColor = "green";
          }}
        >
          Register
        </button>
      </form>
    </div>
  );
}

export default StudentForm;