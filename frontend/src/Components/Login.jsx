import { useFormik } from "formik";
import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, Input, Button, Container } from "../components/ui";

export default function Login() {
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validate: (values) => {
      const errors = {};
      if (!values.email) errors.email = "Email is required";
      if (!values.password) errors.password = "Password is required";
      return errors;
    },
    onSubmit: async (values) => {
      try {
        const res = await axios.post("/api/auth/login", {
      email : values.email, 
      password: values.password,
    });
     
        localStorage.setItem("token", res.data.token);
        setMessage("✅ Login successful!");
        navigate("/dashboard"); 
      } catch (err) {
        setMessage(
          `❌ ${
            err.response?.data?.error || "Something went wrong. Try again!"
          }`
        );
      }
    },
  });

  return (
    <div className="min-h-screen bg-base-200 flex items-center justify-center">
      <Container maxWidth="md">
        <Card title="Login" className="max-w-md mx-auto">
          <form onSubmit={formik.handleSubmit} className="space-y-6">
            <Input
              label="Email"
              name="email"
              type="email"
              placeholder="Enter your email"
              value={formik.values.email}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.email && formik.errors.email}
              required
            />

            <Input
              label="Password"
              name="password"
              type="password"
              placeholder="Enter your password"
              value={formik.values.password}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.password && formik.errors.password}
              required
            />

            <Button type="submit" variant="primary" className="w-full">
              Login
            </Button>
          </form>

          {message && (
            <p
              className={`mt-4 text-center ${
                message.startsWith("✅")
                  ? "text-green-600"
                  : "text-red-600"
              }`}
            >
              {message}
            </p>
          )}
        </Card>
      </Container>
    </div>
  );
}
